<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreCategoryRequest;
use App\Models\Category;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class CategoryController extends Controller
{
    /**
     * Display a listing of categories.
     */
    public function index(): Response
    {
        $categories = Auth::user()
            ->categories()
            ->withCount('expenses')
            ->orderBy('name')
            ->get();

        return Inertia::render('categories/index', [
            'categories' => $categories,
        ]);
    }

    /**
     * Show the form for creating a new category.
     */
    public function create(): Response
    {
        return Inertia::render('categories/create');
    }

    /**
     * Store a newly created category in storage.
     */
    public function store(StoreCategoryRequest $request): RedirectResponse
    {
        $validated = $request->validated();

        Auth::user()->categories()->create([
            'name' => $validated['name'],
            'icon' => $validated['icon'] ?? null,
        ]);

        return redirect()
            ->route('categories.index')
            ->with('success', 'Category created successfully.');
    }

    /**
     * Show the form for editing a category.
     */
    public function edit(Category $category): Response
    {
        // Ensure user owns the category
        if ($category->user_id !== Auth::id()) {
            abort(403);
        }

        return Inertia::render('categories/edit', [
            'category' => $category,
        ]);
    }

    /**
     * Update the specified category in storage.
     */
    public function update(StoreCategoryRequest $request, Category $category): RedirectResponse
    {
        // Ensure user owns the category
        if ($category->user_id !== Auth::id()) {
            abort(403);
        }

        $validated = $request->validated();

        $category->update([
            'name' => $validated['name'],
            'name_ar' => $validated['name_ar'] ?? null,
            'name_fr' => $validated['name_fr'] ?? null,
            'icon' => $validated['icon'] ?? null,
        ]);

        return redirect()
            ->route('categories.index')
            ->with('success', 'Category updated successfully.');
    }

    /**
     * Remove the specified category from storage.
     */
    public function destroy(Category $category): RedirectResponse
    {
        // Ensure user owns the category
        if ($category->user_id !== Auth::id()) {
            abort(403);
        }

        // Check if category has expenses
        if ($category->expenses()->count() > 0) {
            return redirect()
                ->route('categories.index')
                ->with('error', 'Cannot delete category with expenses.');
        }

        $category->delete();

        return redirect()
            ->route('categories.index')
            ->with('success', 'Category deleted successfully.');
    }
}
