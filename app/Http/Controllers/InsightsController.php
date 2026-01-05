<?php

namespace App\Http\Controllers;

use App\Models\Budget;
use App\Models\Category;
use App\Models\Expense;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Inertia\Inertia;

class InsightsController extends Controller
{
    public function index()
    {
        $now = Carbon::now();
        $currentMonth = $now->copy()->startOfMonth();
        $lastMonth = $now->copy()->subMonth()->startOfMonth();
        $lastMonthEnd = $now->copy()->subMonth()->endOfMonth();

        // Get current month expenses
        $currentMonthExpenses = Expense::where('user_id', auth()->id())
            ->whereMonth('expense_date', $now->month)
            ->whereYear('expense_date', $now->year)
            ->get();

        // Get last month expenses
        $lastMonthExpenses = Expense::where('user_id', auth()->id())
            ->whereMonth('expense_date', $lastMonth->month)
            ->whereYear('expense_date', $lastMonth->year)
            ->get();

        $currentMonthTotal = $currentMonthExpenses->sum('amount');
        $lastMonthTotal = $lastMonthExpenses->sum('amount');

        $insights = [];

        // 1. Category breakdown insights
        $categoryInsights = $this->getCategoryInsights($currentMonthExpenses, $currentMonthTotal);
        $insights = array_merge($insights, $categoryInsights);

        // 2. Month-over-month comparison by category
        $comparisonInsights = $this->getComparisonInsights($currentMonthExpenses, $lastMonthExpenses);
        $insights = array_merge($insights, $comparisonInsights);

        // 3. Budget alerts
        $budgetInsights = $this->getBudgetInsights($now);
        $insights = array_merge($insights, $budgetInsights);

        // 4. Overall spending health
        $healthInsights = $this->getHealthInsights($currentMonthTotal, $lastMonthTotal, $now);
        $insights = array_merge($insights, $healthInsights);

        // 5. Spending patterns
        $patternInsights = $this->getPatternInsights($currentMonthExpenses);
        $insights = array_merge($insights, $patternInsights);

        return Inertia::render('insights/index', [
            'insights' => $insights,
            'summary' => [
                'current_month_total' => $currentMonthTotal,
                'last_month_total' => $lastMonthTotal,
                'month_change_percentage' => $lastMonthTotal > 0 
                    ? round((($currentMonthTotal - $lastMonthTotal) / $lastMonthTotal) * 100, 1) 
                    : 0,
                'total_expenses_count' => $currentMonthExpenses->count(),
            ],
        ]);
    }

    private function getCategoryInsights($expenses, $total): array
    {
        if ($total <= 0) {
            return [];
        }

        $insights = [];
        $categoryTotals = $expenses->groupBy('category_id')->map(function ($items) {
            return [
                'total' => $items->sum('amount'),
                'category' => $items->first()->category,
            ];
        })->sortByDesc('total');

        // Top spending categories
        foreach ($categoryTotals->take(3) as $categoryId => $data) {
            if ($data['category']) {
                $percentage = round(($data['total'] / $total) * 100, 1);
                if ($percentage >= 10) {
                    $insights[] = [
                        'type' => 'category_breakdown',
                        'category' => $data['category']->name,
                        'category_ar' => $data['category']->name_ar,
                        'category_fr' => $data['category']->name_fr,
                        'icon' => $this->getCategoryEmoji($data['category']->name),
                        'percentage' => $percentage,
                        'amount' => $data['total'],
                        'severity' => $percentage > 40 ? 'warning' : 'info',
                    ];
                }
            }
        }

        return $insights;
    }

    private function getComparisonInsights($currentExpenses, $lastExpenses): array
    {
        $insights = [];

        $currentByCategory = $currentExpenses->groupBy('category_id')->map(fn($items) => $items->sum('amount'));
        $lastByCategory = $lastExpenses->groupBy('category_id')->map(fn($items) => $items->sum('amount'));

        foreach ($currentByCategory as $categoryId => $currentTotal) {
            $lastTotal = $lastByCategory->get($categoryId, 0);
            
            if ($lastTotal > 0) {
                $changePercentage = round((($currentTotal - $lastTotal) / $lastTotal) * 100, 1);
                
                // Only show significant changes (>15%)
                if (abs($changePercentage) >= 15) {
                    $category = Category::find($categoryId);
                    if ($category) {
                        $insights[] = [
                            'type' => 'month_comparison',
                            'category' => $category->name,
                            'category_ar' => $category->name_ar,
                            'category_fr' => $category->name_fr,
                            'icon' => $this->getCategoryEmoji($category->name),
                            'change_percentage' => $changePercentage,
                            'current_amount' => $currentTotal,
                            'last_amount' => $lastTotal,
                            'direction' => $changePercentage > 0 ? 'increase' : 'decrease',
                            'severity' => $changePercentage > 30 ? 'warning' : ($changePercentage < -20 ? 'success' : 'info'),
                        ];
                    }
                }
            }
        }

        // Sort by absolute change percentage
        usort($insights, fn($a, $b) => abs($b['change_percentage']) <=> abs($a['change_percentage']));

        return array_slice($insights, 0, 3);
    }

    private function getBudgetInsights(Carbon $now): array
    {
        $insights = [];
        $currentMonthStr = $now->format('Y-m');

        $budgets = Budget::where('user_id', auth()->id())
            ->where('month', $currentMonthStr)
            ->with('category')
            ->get();

        $exceededCount = 0;
        $warningCount = 0;

        foreach ($budgets as $budget) {
            $percentage = $budget->percentage;
            
            if ($percentage >= 100) {
                $exceededCount++;
                $categoryName = $budget->category ? $budget->category->name : 'Global';
                $insights[] = [
                    'type' => 'budget_exceeded',
                    'category' => $categoryName,
                    'category_ar' => $budget->category ? $budget->category->name_ar : null,
                    'category_fr' => $budget->category ? $budget->category->name_fr : null,
                    'icon' => '🔴',
                    'percentage' => $percentage,
                    'exceeded_by' => $budget->spent - $budget->amount,
                    'severity' => 'danger',
                ];
            } elseif ($percentage >= 80) {
                $warningCount++;
            }
        }

        // Add warning insight if multiple budgets are at risk
        if ($warningCount > 0 && $exceededCount === 0) {
            $insights[] = [
                'type' => 'budget_warning',
                'icon' => '⚠️',
                'count' => $warningCount,
                'severity' => 'warning',
            ];
        }

        // Check for consistently exceeded budgets (last 3 months)
        $consistentlyExceeded = $this->getConsistentlyExceededBudgets($now);
        foreach ($consistentlyExceeded as $categoryData) {
            $insights[] = [
                'type' => 'frequent_exceed',
                'category' => $categoryData['name'],
                'category_ar' => $categoryData['name_ar'],
                'category_fr' => $categoryData['name_fr'],
                'icon' => '🔴',
                'times_exceeded' => $categoryData['times'],
                'severity' => 'danger',
            ];
        }

        return $insights;
    }

    private function getConsistentlyExceededBudgets(Carbon $now): array
    {
        $exceeded = [];
        
        // Check last 3 months
        for ($i = 0; $i < 3; $i++) {
            $month = $now->copy()->subMonths($i)->format('Y-m');
            $budgets = Budget::where('user_id', auth()->id())
                ->where('month', $month)
                ->with('category')
                ->get();

            foreach ($budgets as $budget) {
                if ($budget->percentage >= 100 && $budget->category) {
                    $key = $budget->category_id;
                    if (!isset($exceeded[$key])) {
                        $exceeded[$key] = [
                            'name' => $budget->category->name,
                            'name_ar' => $budget->category->name_ar,
                            'name_fr' => $budget->category->name_fr,
                            'times' => 0,
                        ];
                    }
                    $exceeded[$key]['times']++;
                }
            }
        }

        // Only return categories exceeded 2+ times
        return array_filter($exceeded, fn($data) => $data['times'] >= 2);
    }

    private function getHealthInsights(float $currentTotal, float $lastTotal, Carbon $now): array
    {
        $insights = [];

        // Overall spending trend
        if ($lastTotal > 0) {
            $changePercentage = round((($currentTotal - $lastTotal) / $lastTotal) * 100, 1);

            if ($changePercentage <= -10) {
                $insights[] = [
                    'type' => 'spending_decreased',
                    'icon' => '🟢',
                    'change_percentage' => abs($changePercentage),
                    'saved_amount' => $lastTotal - $currentTotal,
                    'severity' => 'success',
                ];
            } elseif ($changePercentage >= 20) {
                $insights[] = [
                    'type' => 'spending_increased',
                    'icon' => '📈',
                    'change_percentage' => $changePercentage,
                    'extra_amount' => $currentTotal - $lastTotal,
                    'severity' => 'warning',
                ];
            }
        }

        // Check if all budgets are under control
        $currentMonthStr = $now->format('Y-m');
        $budgets = Budget::where('user_id', auth()->id())
            ->where('month', $currentMonthStr)
            ->get();

        if ($budgets->count() > 0) {
            $allUnderControl = $budgets->every(fn($b) => $b->percentage < 80);
            if ($allUnderControl) {
                $insights[] = [
                    'type' => 'good_control',
                    'icon' => '🟢',
                    'severity' => 'success',
                ];
            }
        }

        return $insights;
    }

    private function getPatternInsights($expenses): array
    {
        $insights = [];

        if ($expenses->count() < 5) {
            return $insights;
        }

        // Average expense amount
        $avgAmount = $expenses->avg('amount');
        $highExpenses = $expenses->filter(fn($e) => $e->amount > $avgAmount * 2);

        if ($highExpenses->count() >= 2) {
            $insights[] = [
                'type' => 'high_expenses_detected',
                'icon' => '💰',
                'count' => $highExpenses->count(),
                'avg_amount' => round($avgAmount, 2),
                'severity' => 'info',
            ];
        }

        // Weekend vs weekday spending
        $weekendTotal = $expenses->filter(function ($e) {
            $day = Carbon::parse($e->expense_date)->dayOfWeek;
            return $day === 0 || $day === 6;
        })->sum('amount');

        $weekdayTotal = $expenses->filter(function ($e) {
            $day = Carbon::parse($e->expense_date)->dayOfWeek;
            return $day >= 1 && $day <= 5;
        })->sum('amount');

        $weekdayCount = 5;
        $weekendCount = 2;
        
        if ($weekdayTotal > 0 && $weekendTotal > 0) {
            $weekdayAvg = $weekdayTotal / $weekdayCount;
            $weekendAvg = $weekendTotal / $weekendCount;

            if ($weekendAvg > $weekdayAvg * 1.5) {
                $insights[] = [
                    'type' => 'weekend_spending_high',
                    'icon' => '📅',
                    'weekend_avg' => round($weekendAvg, 2),
                    'weekday_avg' => round($weekdayAvg, 2),
                    'severity' => 'info',
                ];
            }
        }

        return $insights;
    }

    private function getCategoryEmoji(string $categoryName): string
    {
        $emojiMap = [
            'food' => '🍔',
            'alimentation' => '🍔',
            'transport' => '🚗',
            'housing' => '🏠',
            'logement' => '🏠',
            'entertainment' => '🎮',
            'loisirs' => '🎮',
            'shopping' => '🛍️',
            'health' => '🏥',
            'santé' => '🏥',
            'education' => '📚',
            'utilities' => '💡',
            'services' => '💡',
            'travel' => '✈️',
            'voyage' => '✈️',
            'subscriptions' => '📱',
            'abonnements' => '📱',
            'other' => '📦',
            'autre' => '📦',
        ];

        $lowerName = strtolower($categoryName);
        
        foreach ($emojiMap as $key => $emoji) {
            if (str_contains($lowerName, $key)) {
                return $emoji;
            }
        }

        return '📊';
    }
}
