import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import BudgetForm from '@/components/budgets/budget-form';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, type Category } from '@/types';
import { Head } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';

interface BudgetCreateProps {
    categories: Category[];
}

export default function BudgetCreate({ categories }: BudgetCreateProps) {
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
            title: t('budgets.new_budget'),
            href: '/budgets/create',
        },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={t('budgets.create_budget')} />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <div className="mx-auto w-full max-w-2xl">
                    <Card>
                        <CardHeader>
                            <CardTitle>{t('budgets.create_budget')}</CardTitle>
                            <CardDescription>
                                {t('budgets.manage_budgets')}
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <BudgetForm categories={categories} />
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}
