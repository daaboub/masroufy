import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import InputError from '@/components/input-error';
import { Category } from '@/types';
import { useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { Loader2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface Budget {
    id: number;
    amount: number;
    month: string;
    category_id: number | null;
}

interface BudgetFormProps {
    categories: Category[];
    budget?: Budget;
    onSuccess?: () => void;
}

interface BudgetFormData {
    amount: string;
    month: string;
    category_id: string;
}

export default function BudgetForm({ categories, budget, onSuccess }: BudgetFormProps) {
    const { t } = useTranslation();
    const isEditing = !!budget;
    
    // Get current month in YYYY-MM format
    const currentMonth = new Date().toISOString().slice(0, 7);
    
    const { data, setData, post, put, processing, errors, reset } = useForm<BudgetFormData>({
        amount: budget?.amount?.toString() || '',
        month: budget?.month || currentMonth,
        category_id: budget?.category_id?.toString() || '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        if (isEditing) {
            put(`/budgets/${budget.id}`, {
                onSuccess: () => {
                    onSuccess?.();
                },
            });
        } else {
            post('/budgets', {
                onSuccess: () => {
                    reset();
                    onSuccess?.();
                },
            });
        }
    };

    return (
        <form onSubmit={submit} className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
                {/* Amount Field */}
                <div className="space-y-2">
                    <Label htmlFor="amount">{t('budgets.amount')} *</Label>
                    <Input
                        id="amount"
                        type="number"
                        step="0.01"
                        min="0.01"
                        placeholder="0.00"
                        value={data.amount}
                        onChange={(e) => setData('amount', e.target.value)}
                        aria-invalid={!!errors.amount}
                        disabled={processing}
                    />
                    <InputError message={errors.amount} />
                </div>

                {/* Month Field */}
                <div className="space-y-2">
                    <Label htmlFor="month">{t('budgets.month')} *</Label>
                    <Input
                        id="month"
                        type="month"
                        value={data.month}
                        onChange={(e) => setData('month', e.target.value)}
                        aria-invalid={!!errors.month}
                        disabled={processing}
                    />
                    <InputError message={errors.month} />
                </div>

                {/* Category Field (Optional) */}
                <div className="space-y-2 sm:col-span-2">
                    <Label htmlFor="category_id">{t('budgets.category_optional')}</Label>
                    <Select
                        value={data.category_id}
                        onValueChange={(value) => setData('category_id', value === 'global' ? '' : value)}
                        disabled={processing}
                    >
                        <SelectTrigger id="category_id" aria-invalid={!!errors.category_id}>
                            <SelectValue placeholder={t('budgets.select_category')} />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="global">
                                🌐 {t('budgets.global_budget')}
                            </SelectItem>
                            {categories.map((category) => (
                                <SelectItem key={category.id} value={String(category.id)}>
                                    {category.icon && <span className="me-2">{category.icon}</span>}
                                    {category.translated_name}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    <InputError message={errors.category_id} />
                    <p className="text-muted-foreground text-xs">
                        {t('budgets.select_category')}
                    </p>
                </div>
            </div>

            <div className="flex justify-end">
                <Button type="submit" disabled={processing}>
                    {processing && <Loader2 className="me-2 h-4 w-4 animate-spin" />}
                    {processing ? t('common.saving') : isEditing ? t('common.save') : t('budgets.save_budget')}
                </Button>
            </div>
        </form>
    );
}
