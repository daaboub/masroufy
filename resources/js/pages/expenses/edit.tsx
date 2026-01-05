import ExpenseForm from '@/components/expenses/expense-form';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, type Category } from '@/types';
import { Head } from '@inertiajs/react';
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

interface EditExpenseProps {
    expense: Expense;
    categories: Category[];
}

export default function EditExpense({ expense, categories }: EditExpenseProps) {
    const { t } = useTranslation();

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: t('nav.dashboard'),
            href: '/dashboard',
        },
        {
            title: t('nav.expenses'),
            href: '/expenses',
        },
        {
            title: t('expenses.edit_expense'),
            href: `/expenses/${expense.id}/edit`,
        },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={t('expenses.edit_expense')} />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <div className="mx-auto w-full max-w-2xl">
                    <Card>
                        <CardHeader>
                            <CardTitle>{t('expenses.edit_expense')}</CardTitle>
                            <CardDescription>
                                {t('common.required_fields_note')}
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ExpenseForm categories={categories} expense={expense} />
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}
