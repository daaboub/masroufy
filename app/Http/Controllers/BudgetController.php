<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreBudgetRequest;
use App\Models\Budget;
use App\Models\Category;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class BudgetController extends Controller
{
    /**
     * Display a listing of budgets.
     */
    public function index(Request $request): Response
    {
        $user = $request->user();
        
        $budgets = Budget::where('user_id', $user->id)
            ->with('category')
            ->orderBy('month', 'desc')
            ->get()
            ->map(function ($budget) {
                return [
                    'id' => $budget->id,
                    'amount' => (float) $budget->amount,
                    'month' => $budget->month,
                    'category_id' => $budget->category_id,
                    'category_name' => $budget->category?->translated_name,
                    'category_icon' => $budget->category?->icon,
                    'is_global' => $budget->is_global,
                    'spent' => $budget->spent,
                    'remaining' => $budget->remaining,
                    'percentage' => $budget->percentage,
                    'status' => $budget->status,
                    'difference' => $budget->difference,
                    'result' => $budget->result,
                ];
            });
        
        return Inertia::render('budgets/index', [
            'budgets' => $budgets,
        ]);
    }

    /**
     * Show the form for creating a new budget.
     */
    public function create(Request $request): Response
    {
        $categories = Category::where('user_id', $request->user()->id)->get();
        
        return Inertia::render('budgets/create', [
            'categories' => $categories,
        ]);
    }

    /**
     * Store a newly created budget.
     */
    public function store(StoreBudgetRequest $request): RedirectResponse
    {
        $validated = $request->validated();
        
        // Check if budget already exists for this month and category
        $existingBudget = Budget::where('user_id', $request->user()->id)
            ->where('month', $validated['month'])
            ->where('category_id', $validated['category_id'] ?? null)
            ->first();
        
        if ($existingBudget) {
            // Update existing budget
            $existingBudget->update(['amount' => $validated['amount']]);
        } else {
            // Create new budget
            $request->user()->budgets()->create($validated);
        }
        
        return redirect()->route('budgets.index');
    }

    /**
     * Show the form for editing a budget.
     */
    public function edit(Request $request, Budget $budget): Response
    {
        // Ensure user owns the budget
        if ($budget->user_id !== $request->user()->id) {
            abort(403);
        }

        $categories = Category::where('user_id', $request->user()->id)->get();
        
        return Inertia::render('budgets/edit', [
            'budget' => $budget,
            'categories' => $categories,
        ]);
    }

    /**
     * Update the specified budget.
     */
    public function update(StoreBudgetRequest $request, Budget $budget): RedirectResponse
    {
        // Ensure user owns the budget
        if ($budget->user_id !== $request->user()->id) {
            abort(403);
        }

        $validated = $request->validated();

        $budget->update([
            'amount' => $validated['amount'],
            'month' => $validated['month'],
            'category_id' => $validated['category_id'] ?? null,
        ]);
        
        return redirect()->route('budgets.index');
    }

    /**
     * Remove the specified budget.
     */
    public function destroy(Request $request, Budget $budget): RedirectResponse
    {
        // Ensure user owns the budget
        if ($budget->user_id !== $request->user()->id) {
            abort(403);
        }
        
        $budget->delete();
        
        return redirect()->route('budgets.index');
    }
}
