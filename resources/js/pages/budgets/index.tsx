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
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router } from '@inertiajs/react';
import { AlertTriangle, CheckCircle, Pencil, Plus, Trash2, XCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface Budget {
    id: number;
    amount: number;
    month: string;
    category_id: number | null;
    category_name: string | null;
    category_icon: string | null;
    is_global: boolean;
    spent: number;
    remaining: number;
    percentage: number;
    status: 'ok' | 'warning' | 'exceeded';
    difference: number;
    result: 'saved' | 'over_budget' | 'on_track';
}

interface BudgetIndexProps {
    budgets: Budget[];
}

export default function BudgetIndex({ budgets }: BudgetIndexProps) {
    const { t, i18n } = useTranslation();

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: t('nav.dashboard'),
            href: '/dashboard',
        },
        {
            title: t('nav.budgets'),
            href: '/budgets',
        },
    ];

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat(i18n.language, {
            style: 'currency',
            currency: 'MAD',
            minimumFractionDigits: 2,
        }).format(amount);
    };

    const formatMonth = (month: string) => {
        const [year, monthNum] = month.split('-');
        const date = new Date(parseInt(year), parseInt(monthNum) - 1);
        return date.toLocaleDateString(i18n.language, {
            year: 'numeric',
            month: 'long',
        });
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'exceeded':
                return <XCircle className="h-5 w-5 text-red-500" />;
            case 'warning':
                return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
            default:
                return <CheckCircle className="h-5 w-5 text-green-500" />;
        }
    };

    const getStatusText = (status: string) => {
        switch (status) {
            case 'exceeded':
                return t('budgets.status_exceeded');
            case 'warning':
                return t('budgets.status_warning');
            default:
                return t('budgets.status_ok');
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'exceeded':
                return 'bg-red-500';
            case 'warning':
                return 'bg-yellow-500';
            default:
                return 'bg-green-500';
        }
    };

    const getFeedbackMessage = (budget: Budget) => {
        const categoryName = budget.is_global 
            ? t('budgets.global_budget') 
            : budget.category_name;
        const amountFormatted = formatCurrency(Math.abs(budget.difference));

        if (budget.result === 'saved') {
            return budget.is_global
                ? t('budgets.feedback_saved_global', { amount: amountFormatted })
                : t('budgets.feedback_saved', { amount: amountFormatted, category: categoryName });
        }
        
        if (budget.result === 'over_budget') {
            return budget.is_global
                ? t('budgets.feedback_exceeded_global', { amount: amountFormatted })
                : t('budgets.feedback_exceeded', { amount: amountFormatted, category: categoryName });
        }
        
        return budget.is_global
            ? t('budgets.feedback_on_track_global')
            : t('budgets.feedback_on_track', { category: categoryName });
    };

    const deleteBudget = (id: number) => {
        router.delete(`/budgets/${id}`);
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={t('budgets.title')} />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">{t('budgets.title')}</h1>
                        <p className="text-muted-foreground">
                            {t('budgets.manage_budgets')}
                        </p>
                    </div>
                    <Button asChild>
                        <Link href="/budgets/create">
                            <Plus className="me-2 h-4 w-4" />
                            {t('budgets.new_budget')}
                        </Link>
                    </Button>
                </div>

                {budgets.length === 0 ? (
                    <Card>
                        <CardContent className="flex flex-col items-center justify-center py-16">
                            <p className="text-muted-foreground mb-4">
                                {t('budgets.no_budgets')}
                            </p>
                            <Button asChild>
                                <Link href="/budgets/create">
                                    <Plus className="me-2 h-4 w-4" />
                                    {t('budgets.create_first_budget')}
                                </Link>
                            </Button>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {budgets.map((budget) => (
                            <Card key={budget.id} className="relative">
                                <CardHeader className="pb-3">
                                    <div className="flex items-start justify-between">
                                        <div className="flex items-center gap-3">
                                            {budget.is_global ? (
                                                <span className="text-2xl">🌐</span>
                                            ) : budget.category_icon ? (
                                                <span className="text-2xl">{budget.category_icon}</span>
                                            ) : null}
                                            <div>
                                                <CardTitle className="text-lg">
                                                    {budget.is_global
                                                        ? t('budgets.global_budget')
                                                        : budget.category_name}
                                                </CardTitle>
                                                <CardDescription>
                                                    {formatMonth(budget.month)}
                                                </CardDescription>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            {getStatusIcon(budget.status)}
                                            <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
                                                <Link href={`/budgets/${budget.id}/edit`}>
                                                    <Pencil className="h-4 w-4" />
                                                </Link>
                                            </Button>
                                            <AlertDialog>
                                                <AlertDialogTrigger asChild>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="h-8 w-8 text-muted-foreground hover:text-destructive"
                                                    >
                                                        <Trash2 className="h-4 w-4" />
                                                    </Button>
                                                </AlertDialogTrigger>
                                                <AlertDialogContent>
                                                    <AlertDialogHeader>
                                                        <AlertDialogTitle>
                                                            {t('budgets.delete_budget')}
                                                        </AlertDialogTitle>
                                                        <AlertDialogDescription>
                                                            {t('common.delete')}?
                                                        </AlertDialogDescription>
                                                    </AlertDialogHeader>
                                                    <AlertDialogFooter>
                                                        <AlertDialogCancel>
                                                            {t('common.cancel')}
                                                        </AlertDialogCancel>
                                                        <AlertDialogAction
                                                            onClick={() => deleteBudget(budget.id)}
                                                            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                                        >
                                                            {t('common.delete')}
                                                        </AlertDialogAction>
                                                    </AlertDialogFooter>
                                                </AlertDialogContent>
                                            </AlertDialog>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-3">
                                        {/* Progress Bar */}
                                        <div className="space-y-2">
                                            <div className="flex justify-between text-sm">
                                                <span className="text-muted-foreground">
                                                    {t('budgets.spent')}: {formatCurrency(budget.spent)}
                                                </span>
                                                <span className="font-medium">
                                                    {budget.percentage}%
                                                </span>
                                            </div>
                                            <div className="bg-secondary h-3 overflow-hidden rounded-full">
                                                <div
                                                    className={`h-full rounded-full transition-all ${getStatusColor(budget.status)}`}
                                                    style={{ width: `${Math.min(budget.percentage, 100)}%` }}
                                                />
                                            </div>
                                        </div>

                                        {/* Budget Details */}
                                        <div className="flex justify-between pt-2 text-sm">
                                            <div>
                                                <span className="text-muted-foreground">
                                                    {t('budgets.remaining')}:
                                                </span>
                                                <span className="ms-1 font-semibold">
                                                    {formatCurrency(budget.remaining)}
                                                </span>
                                            </div>
                                            <div>
                                                <span className="text-muted-foreground">
                                                    {t('budgets.of')}
                                                </span>
                                                <span className="ms-1 font-semibold">
                                                    {formatCurrency(budget.amount)}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Budget vs Actual Comparison */}
                                        <div className="border-t pt-3 mt-3">
                                            <p className="text-xs font-medium text-muted-foreground mb-2">
                                                {t('budgets.budget_comparison')}
                                            </p>
                                            <div className="grid grid-cols-3 gap-2 text-xs">
                                                <div className="text-center">
                                                    <p className="text-muted-foreground">{t('budgets.planned')}</p>
                                                    <p className="font-semibold">{formatCurrency(budget.amount)}</p>
                                                </div>
                                                <div className="text-center">
                                                    <p className="text-muted-foreground">{t('budgets.actual')}</p>
                                                    <p className="font-semibold">{formatCurrency(budget.spent)}</p>
                                                </div>
                                                <div className="text-center">
                                                    <p className="text-muted-foreground">{t('budgets.difference')}</p>
                                                    <p className={`font-semibold ${
                                                        budget.difference > 0 
                                                            ? 'text-green-600 dark:text-green-400' 
                                                            : budget.difference < 0 
                                                                ? 'text-red-600 dark:text-red-400' 
                                                                : ''
                                                    }`}>
                                                        {budget.difference > 0 ? '+' : ''}{formatCurrency(budget.difference)}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Feedback Message */}
                                        <div className={`rounded-lg p-3 text-sm ${
                                            budget.result === 'saved'
                                                ? 'bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400'
                                                : budget.result === 'over_budget'
                                                    ? 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400'
                                                    : 'bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'
                                        }`}>
                                            {getFeedbackMessage(budget)}
                                        </div>

                                        {/* Status Badge */}
                                        <div className="pt-2">
                                            <span
                                                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
                                                    budget.status === 'exceeded'
                                                        ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                                                        : budget.status === 'warning'
                                                        ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                                                        : 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                                                }`}
                                            >
                                                {getStatusIcon(budget.status)}
                                                {getStatusText(budget.status)}
                                            </span>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
