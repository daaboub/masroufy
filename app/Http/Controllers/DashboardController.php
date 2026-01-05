<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Expense;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(Request $request): Response
    {
        $user = $request->user();
        $now = Carbon::now();
        $today = Carbon::today();
        
        // Today expenses
        $todayExpenses = Expense::where('user_id', $user->id)
            ->whereDate('expense_date', $today->toDateString())
            ->sum('amount');
        
        // Current month expenses
        $currentMonthExpenses = Expense::where('user_id', $user->id)
            ->whereMonth('expense_date', $now->month)
            ->whereYear('expense_date', $now->year)
            ->sum('amount');
        
        // Last month expenses (for comparison)
        $lastMonth = $now->copy()->subMonth();
        $lastMonthExpenses = Expense::where('user_id', $user->id)
            ->whereMonth('expense_date', $lastMonth->month)
            ->whereYear('expense_date', $lastMonth->year)
            ->sum('amount');
        
        // This week expenses
        $startOfWeek = $now->copy()->startOfWeek();
        $endOfWeek = $now->copy()->endOfWeek();
        $thisWeekExpenses = Expense::where('user_id', $user->id)
            ->whereBetween('expense_date', [$startOfWeek->toDateString(), $endOfWeek->toDateString()])
            ->sum('amount');
        
        // Total expenses (all time)
        $totalExpenses = Expense::where('user_id', $user->id)->sum('amount');
        
        // Total number of expenses
        $expenseCount = Expense::where('user_id', $user->id)->count();
        
        // Number of categories
        $categoryCount = Category::where('user_id', $user->id)->count();
        
        // Expenses by category (current month) - ordered by highest total
        $expensesByCategory = Expense::where('user_id', $user->id)
            ->whereMonth('expense_date', $now->month)
            ->whereYear('expense_date', $now->year)
            ->selectRaw('category_id, SUM(amount) as total')
            ->groupBy('category_id')
            ->orderByDesc('total')
            ->with('category')
            ->get()
            ->map(function ($item) use ($currentMonthExpenses) {
                $percentage = $currentMonthExpenses > 0 
                    ? round(($item->total / $currentMonthExpenses) * 100, 1) 
                    : 0;
                return [
                    'category_id' => $item->category_id,
                    'category_name' => $item->category?->translated_name ?? 'Uncategorized',
                    'category_icon' => $item->category?->icon,
                    'total' => (float) $item->total,
                    'percentage' => $percentage,
                ];
            });
        
        // Recent expenses (last 5)
        $recentExpenses = Expense::where('user_id', $user->id)
            ->with('category')
            ->orderBy('expense_date', 'desc')
            ->orderBy('created_at', 'desc')
            ->limit(5)
            ->get();
        
        // Monthly trend (last 6 months)
        $monthlyTrend = collect();
        for ($i = 5; $i >= 0; $i--) {
            $month = $now->copy()->subMonths($i);
            $total = Expense::where('user_id', $user->id)
                ->whereMonth('expense_date', $month->month)
                ->whereYear('expense_date', $month->year)
                ->sum('amount');
            
            $monthlyTrend->push([
                'month' => $month->format('M'),
                'month_full' => $month->format('F Y'),
                'total' => (float) $total,
            ]);
        }
        
        // Calculate percentage change from last month
        $monthlyChange = $lastMonthExpenses > 0 
            ? (($currentMonthExpenses - $lastMonthExpenses) / $lastMonthExpenses) * 100 
            : ($currentMonthExpenses > 0 ? 100 : 0);
        
        return Inertia::render('dashboard', [
            'stats' => [
                'currentMonthExpenses' => (float) $currentMonthExpenses,
                'lastMonthExpenses' => (float) $lastMonthExpenses,
                'thisWeekExpenses' => (float) $thisWeekExpenses,
                'todayExpenses' => (float) $todayExpenses,
                'totalExpenses' => (float) $totalExpenses,
                'expenseCount' => $expenseCount,
                'categoryCount' => $categoryCount,
                'monthlyChange' => round($monthlyChange, 1),
            ],
            'expensesByCategory' => $expensesByCategory,
            'recentExpenses' => $recentExpenses,
            'monthlyTrend' => $monthlyTrend,
        ]);
    }
}
