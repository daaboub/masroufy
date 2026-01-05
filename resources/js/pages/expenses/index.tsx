import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, type Expense, type PaginatedData } from '@/types';
import { Head, Link, router } from '@inertiajs/react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface ExpenseIndexProps {
    expenses: PaginatedData<Expense>;
}

export default function ExpenseIndex({ expenses }: ExpenseIndexProps) {
    const { t, i18n } = useTranslation();

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: t('nav.dashboard'),
            href: '/dashboard',
        },
        {
            title: t('nav.expenses'),
            href: '/expenses',
        },
    ];

    const formatCurrency = (amount: string) => {
        return new Intl.NumberFormat(i18n.language, {
            style: 'currency',
            currency: 'MAD',
        }).format(parseFloat(amount));
    };

    const formatDate = (date: string) => {
        return new Date(date).toLocaleDateString(i18n.language, {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
    };

    const handleDelete = (id: number) => {
        router.delete(`/expenses/${id}`);
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={t('expenses.title')} />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">{t('expenses.title')}</h1>
                        <p className="text-muted-foreground">
                            {t('expenses.track_manage_expenses')}
                        </p>
                    </div>
                    <Button asChild>
                        <Link href="/expenses/create">
                            <Plus className="me-2 h-4 w-4" />
                            {t('expenses.new_expense')}
                        </Link>
                    </Button>
                </div>

                {expenses.data.length === 0 ? (
                    <Card>
                        <CardContent className="flex flex-col items-center justify-center py-16">
                            <p className="text-muted-foreground mb-4">
                                {t('expenses.no_expenses')}
                            </p>
                            <Button asChild>
                                <Link href="/expenses/create">
                                    <Plus className="me-2 h-4 w-4" />
                                    {t('expenses.add_first_expense')}
                                </Link>
                            </Button>
                        </CardContent>
                    </Card>
                ) : (
                    <Card>
                        <CardHeader>
                            <CardTitle>{t('expenses.recent_expenses')}</CardTitle>
                            <CardDescription>
                                {t('expenses.showing_expenses', { from: expenses.from, to: expenses.to, total: expenses.total })}
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="divide-y">
                                {expenses.data.map((expense) => (
                                    <div
                                        key={expense.id}
                                        className="flex items-center justify-between py-4 first:pt-0 last:pb-0"
                                    >
                                        <div className="flex items-center gap-4">
                                            {expense.category?.icon && (
                                                <span className="text-2xl">
                                                    {expense.category.icon}
                                                </span>
                                            )}
                                            <div>
                                                <p className="font-medium">
                                                    {expense.translated_name}
                                                </p>
                                                <p className="text-muted-foreground text-sm">
                                                    {expense.category?.translated_name ?? t('common.uncategorized')}
                                                    {expense.notes && ` • ${expense.notes}`}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <div className="text-end">
                                                <p className="font-semibold">
                                                    {formatCurrency(expense.amount)}
                                                </p>
                                                <p className="text-muted-foreground text-sm">
                                                    {formatDate(expense.expense_date)}
                                                </p>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <Button variant="ghost" size="icon" asChild>
                                                    <Link href={`/expenses/${expense.id}/edit`}>
                                                        <Pencil className="h-4 w-4" />
                                                    </Link>
                                                </Button>
                                                <AlertDialog>
                                                    <AlertDialogTrigger asChild>
                                                        <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                                                            <Trash2 className="h-4 w-4" />
                                                        </Button>
                                                    </AlertDialogTrigger>
                                                    <AlertDialogContent>
                                                        <AlertDialogHeader>
                                                            <AlertDialogTitle>{t('common.confirm_delete')}</AlertDialogTitle>
                                                            <AlertDialogDescription>
                                                                {t('expenses.delete_confirm')}
                                                            </AlertDialogDescription>
                                                        </AlertDialogHeader>
                                                        <AlertDialogFooter>
                                                            <AlertDialogCancel>{t('common.cancel')}</AlertDialogCancel>
                                                            <AlertDialogAction
                                                                onClick={() => handleDelete(expense.id)}
                                                                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                                            >
                                                                {t('common.delete')}
                                                            </AlertDialogAction>
                                                        </AlertDialogFooter>
                                                    </AlertDialogContent>
                                                </AlertDialog>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>
        </AppLayout>
    );
}
