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
import ArabicKeyboard from '@/components/ui/arabic-keyboard';
import { Category } from '@/types';
import { useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { Loader2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface Expense {
    id: number;
    name: string;
    name_ar?: string;
    name_fr?: string;
    amount: number;
    category_id: number;
    expense_date: string;
    notes?: string;
}

interface ExpenseFormProps {
    categories: Category[];
    expense?: Expense;
    onSuccess?: () => void;
}

interface ExpenseFormData {
    name: string;
    name_ar: string;
    name_fr: string;
    amount: string;
    category_id: string;
    expense_date: string;
    notes: string;
}

export default function ExpenseForm({ categories, expense, onSuccess }: ExpenseFormProps) {
    const { t } = useTranslation();
    const isEditing = !!expense;

    const { data, setData, post, put, processing, errors, reset } = useForm<ExpenseFormData>({
        name: expense?.name || '',
        name_ar: expense?.name_ar || '',
        name_fr: expense?.name_fr || '',
        amount: expense?.amount?.toString() || '',
        category_id: expense?.category_id?.toString() || '',
        expense_date: expense?.expense_date || new Date().toISOString().split('T')[0],
        notes: expense?.notes || '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        if (isEditing) {
            put(`/expenses/${expense.id}`, {
                onSuccess: () => {
                    onSuccess?.();
                },
            });
        } else {
            post('/expenses', {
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
                {/* Name Field (English) */}
                <div className="space-y-2">
                    <Label htmlFor="name">{t('expenses.expense_name')} *</Label>
                    <Input
                        id="name"
                        type="text"
                        placeholder={t('expenses.expense_name_placeholder')}
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        aria-invalid={!!errors.name}
                        disabled={processing}
                    />
                    <InputError message={errors.name} />
                </div>

                {/* Name Field (Arabic) */}
                <div className="space-y-2">
                    <Label htmlFor="name_ar">{t('expenses.expense_name_ar')}</Label>
                    <div className="flex gap-2">
                        <Input
                            id="name_ar"
                            type="text"
                            dir="rtl"
                            placeholder={t('expenses.expense_name_ar_placeholder')}
                            value={data.name_ar}
                            onChange={(e) => setData('name_ar', e.target.value)}
                            aria-invalid={!!errors.name_ar}
                            disabled={processing}
                        />
                        <ArabicKeyboard
                            onKeyPress={(char) => setData('name_ar', data.name_ar + char)}
                            onBackspace={() => setData('name_ar', data.name_ar.slice(0, -1))}
                            disabled={processing}
                        />
                    </div>
                    <InputError message={errors.name_ar} />
                </div>

                {/* Name Field (French) */}
                <div className="space-y-2 sm:col-span-2">
                    <Label htmlFor="name_fr">{t('expenses.expense_name_fr')}</Label>
                    <Input
                        id="name_fr"
                        type="text"
                        placeholder={t('expenses.expense_name_fr_placeholder')}
                        value={data.name_fr}
                        onChange={(e) => setData('name_fr', e.target.value)}
                        aria-invalid={!!errors.name_fr}
                        disabled={processing}
                    />
                    <InputError message={errors.name_fr} />
                </div>

                {/* Amount Field */}
                <div className="space-y-2">
                    <Label htmlFor="amount">{t('expenses.amount')} *</Label>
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

                {/* Category Field */}
                <div className="space-y-2">
                    <Label htmlFor="category_id">{t('expenses.category')} *</Label>
                    <Select
                        value={data.category_id}
                        onValueChange={(value) => setData('category_id', value)}
                        disabled={processing}
                    >
                        <SelectTrigger id="category_id" aria-invalid={!!errors.category_id}>
                            <SelectValue placeholder={t('expenses.select_category')} />
                        </SelectTrigger>
                        <SelectContent>
                            {categories.map((category) => (
                                <SelectItem key={category.id} value={String(category.id)}>
                                    {category.icon && <span className="me-2">{category.icon}</span>}
                                    {category.translated_name}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    <InputError message={errors.category_id} />
                </div>

                {/* Date Field */}
                <div className="space-y-2">
                    <Label htmlFor="expense_date">{t('expenses.date')} *</Label>
                    <Input
                        id="expense_date"
                        type="date"
                        value={data.expense_date}
                        onChange={(e) => setData('expense_date', e.target.value)}
                        max={new Date().toISOString().split('T')[0]}
                        aria-invalid={!!errors.expense_date}
                        disabled={processing}
                    />
                    <InputError message={errors.expense_date} />
                </div>

                {/* Notes Field */}
                <div className="space-y-2 sm:col-span-2">
                    <Label htmlFor="notes">{t('expenses.notes_optional')}</Label>
                    <Input
                        id="notes"
                        type="text"
                        placeholder={t('expenses.notes_placeholder')}
                        value={data.notes}
                        onChange={(e) => setData('notes', e.target.value)}
                        aria-invalid={!!errors.notes}
                        disabled={processing}
                    />
                    <InputError message={errors.notes} />
                </div>
            </div>

            <div className="flex justify-end">
                <Button type="submit" disabled={processing}>
                    {processing && <Loader2 className="me-2 h-4 w-4 animate-spin" />}
                    {processing ? t('common.saving') : isEditing ? t('common.save') : t('expenses.save_expense')}
                </Button>
            </div>
        </form>
    );
}
