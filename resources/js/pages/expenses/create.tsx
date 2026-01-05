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

interface CreateExpenseProps {
    categories: Category[];
}

export default function CreateExpense({ categories }: CreateExpenseProps) {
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
            title: t('expenses.new_expense'),
            href: '/expenses/create',
        },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={t('expenses.new_expense')} />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <div className="mx-auto w-full max-w-2xl">
                    <Card>
                        <CardHeader>
                            <CardTitle>{t('expenses.record_new_expense')}</CardTitle>
                            <CardDescription>
                                {t('common.required_fields_note')}
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ExpenseForm categories={categories} />
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}
