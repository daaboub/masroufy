<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreExpenseRequest;
use App\Models\Category;
use App\Models\Expense;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class ExpenseController extends Controller
{
    /**
     * Display a listing of expenses.
     */
    public function index(): Response
    {
        $expenses = Auth::user()
            ->expenses()
            ->with('category:id,name,icon')
            ->latest('expense_date')
            ->paginate(15);

        return Inertia::render('expenses/index', [
            'expenses' => $expenses,
        ]);
    }

    /**
     * Show the form for creating a new expense.
     */
    public function create(): Response
    {
        $categories = Auth::user()
            ->categories()
            ->select('id', 'name', 'icon')
            ->orderBy('name')
            ->get();

        return Inertia::render('expenses/create', [
            'categories' => $categories,
        ]);
    }

    /**
     * Store a newly created expense in storage.
     */
    public function store(StoreExpenseRequest $request): RedirectResponse
    {
        $validated = $request->validated();

        Auth::user()->expenses()->create([
            'name' => $validated['name'],
            'category_id' => $validated['category_id'],
            'amount' => $validated['amount'],
            'expense_date' => $validated['expense_date'],
            'notes' => $validated['notes'] ?? null,
        ]);

        return redirect()
            ->route('expenses.index')
            ->with('success', 'Expense recorded successfully.');
    }

    /**
     * Show the form for editing an expense.
     */
    public function edit(Expense $expense): Response
    {
        // Ensure user owns the expense
        if ($expense->user_id !== Auth::id()) {
            abort(403);
        }

        $categories = Auth::user()
            ->categories()
            ->select('id', 'name', 'icon')
            ->orderBy('name')
            ->get();

        return Inertia::render('expenses/edit', [
            'expense' => $expense,
            'categories' => $categories,
        ]);
    }

    /**
     * Update the specified expense in storage.
     */
    public function update(StoreExpenseRequest $request, Expense $expense): RedirectResponse
    {
        // Ensure user owns the expense
        if ($expense->user_id !== Auth::id()) {
            abort(403);
        }

        $validated = $request->validated();

        $expense->update([
            'name' => $validated['name'],
            'category_id' => $validated['category_id'],
            'amount' => $validated['amount'],
            'expense_date' => $validated['expense_date'],
            'notes' => $validated['notes'] ?? null,
        ]);

        return redirect()
            ->route('expenses.index')
            ->with('success', 'Expense updated successfully.');
    }

    /**
     * Remove the specified expense from storage.
     */
    public function destroy(Expense $expense): RedirectResponse
    {
        // Ensure user owns the expense
        if ($expense->user_id !== Auth::id()) {
            abort(403);
        }

        $expense->delete();

        return redirect()
            ->route('expenses.index')
            ->with('success', 'Expense deleted successfully.');
    }
}
