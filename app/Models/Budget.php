<?php

namespace App\Models;

use Carbon\Carbon;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Budget extends Model
{
    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'user_id',
        'category_id',
        'amount',
        'month',
    ];

    /**
     * The accessors to append to the model's array form.
     *
     * @var array<int, string>
     */
    protected $appends = ['spent', 'remaining', 'percentage', 'status', 'is_global', 'difference', 'result'];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'amount' => 'decimal:2',
        ];
    }

    /**
     * Get the user that owns the budget.
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Get the category of the budget (nullable for global budget).
     */
    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }

    /**
     * Check if this is a global budget (no category).
     */
    public function getIsGlobalAttribute(): bool
    {
        return is_null($this->category_id);
    }

    /**
     * Calculate the total spent for this budget.
     */
    public function getSpentAttribute(): float
    {
        $monthDate = Carbon::createFromFormat('Y-m', $this->month);
        
        $query = Expense::where('user_id', $this->user_id)
            ->whereMonth('expense_date', $monthDate->month)
            ->whereYear('expense_date', $monthDate->year);
        
        // If category budget, filter by category
        if (!$this->is_global) {
            $query->where('category_id', $this->category_id);
        }
        
        return (float) $query->sum('amount');
    }

    /**
     * Calculate the remaining amount.
     */
    public function getRemainingAttribute(): float
    {
        return max(0, (float) $this->amount - $this->spent);
    }

    /**
     * Calculate the percentage used.
     */
    public function getPercentageAttribute(): float
    {
        if ((float) $this->amount <= 0) {
            return 0;
        }
        
        return round(($this->spent / (float) $this->amount) * 100, 1);
    }

    /**
     * Get the budget status (ok, warning, exceeded).
     */
    public function getStatusAttribute(): string
    {
        $percentage = $this->percentage;
        
        if ($percentage >= 100) {
            return 'exceeded';
        }
        
        if ($percentage >= 80) {
            return 'warning';
        }
        
        return 'ok';
    }

    /**
     * Calculate the difference between planned and actual.
     * Positive = savings, Negative = overspending.
     */
    public function getDifferenceAttribute(): float
    {
        return (float) $this->amount - $this->spent;
    }

    /**
     * Get the result type: saved, over_budget, or on_track.
     */
    public function getResultAttribute(): string
    {
        $difference = $this->difference;
        
        if ($difference > 0 && $this->spent > 0) {
            return 'saved';
        }
        
        if ($difference < 0) {
            return 'over_budget';
        }
        
        return 'on_track';
    }
}
