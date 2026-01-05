import BudgetForm from '@/components/budgets/budget-form';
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

interface Budget {
    id: number;
    amount: number;
    month: string;
    category_id: number | null;
}

interface EditBudgetProps {
    budget: Budget;
    categories: Category[];
}

export default function EditBudget({ budget, categories }: EditBudgetProps) {
    const { t } = useTranslation();

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: t('nav.dashboard'),
            href: '/dashboard',
        },
        {
            title: t('nav.budgets'),
            href: '/budgets',
        },
        {
            title: t('budgets.edit_budget'),
            href: `/budgets/${budget.id}/edit`,
        },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={t('budgets.edit_budget')} />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <div className="mx-auto w-full max-w-2xl">
                    <Card>
                        <CardHeader>
                            <CardTitle>{t('budgets.edit_budget')}</CardTitle>
                            <CardDescription>
                                {t('common.required_fields_note')}
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <BudgetForm categories={categories} budget={budget} />
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}
