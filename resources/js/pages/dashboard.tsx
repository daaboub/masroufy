import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import { type BreadcrumbItem, type Expense } from '@/types';
import { Head, Link } from '@inertiajs/react';
import {
    ArrowDownRight,
    ArrowUpRight,
    CreditCard,
    DollarSign,
    Plus,
    Receipt,
    Tags,
    TrendingUp,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface DashboardStats {
    currentMonthExpenses: number;
    lastMonthExpenses: number;
    thisWeekExpenses: number;
    todayExpenses: number;
    totalExpenses: number;
    expenseCount: number;
    categoryCount: number;
    monthlyChange: number;
}

interface ExpenseByCategory {
    category_id: number;
    category_name: string;
    category_icon: string | null;
    total: number;
    percentage: number;
}

interface MonthlyTrend {
    month: string;
    month_full: string;
    total: number;
}

interface DashboardProps {
    stats: DashboardStats;
    expensesByCategory: ExpenseByCategory[];
    recentExpenses: Expense[];
    monthlyTrend: MonthlyTrend[];
}

export default function Dashboard({
    stats,
    expensesByCategory,
    recentExpenses,
    monthlyTrend,
}: DashboardProps) {
    const { t, i18n } = useTranslation();

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: t('nav.dashboard'),
            href: dashboard().url,
        },
    ];

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat(i18n.language, {
            style: 'currency',
            currency: 'MAD',
            minimumFractionDigits: 2,
        }).format(amount);
    };

    const formatDate = (date: string) => {
        return new Date(date).toLocaleDateString(i18n.language, {
            month: 'short',
            day: 'numeric',
        });
    };

    // Calculate max for the bar chart
    const maxMonthlyTotal = Math.max(...monthlyTrend.map((m) => m.total), 1);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={t('dashboard.title')} />
            <div className="flex h-full flex-1 flex-col gap-6 p-4">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            {t('dashboard.welcome')}
                        </h1>
                        <p className="text-muted-foreground">
                            {t('dashboard.overview')}
                        </p>
                    </div>
                    <Button asChild>
                        <Link href="/expenses/create">
                            <Plus className="me-2 h-4 w-4" />
                            {t('dashboard.add_expense')}
                        </Link>
                    </Button>
                </div>

                {/* Stats Cards */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    {/* This Month */}
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                {t('dashboard.this_month')}
                            </CardTitle>
                            <DollarSign className="text-muted-foreground h-4 w-4" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {formatCurrency(stats.currentMonthExpenses)}
                            </div>
                            <p className="text-muted-foreground flex items-center text-xs">
                                {stats.monthlyChange >= 0 ? (
                                    <ArrowUpRight className="me-1 h-4 w-4 text-red-500" />
                                ) : (
                                    <ArrowDownRight className="me-1 h-4 w-4 text-green-500" />
                                )}
                                <span
                                    className={
                                        stats.monthlyChange >= 0
                                            ? 'text-red-500'
                                            : 'text-green-500'
                                    }
                                >
                                    {Math.abs(stats.monthlyChange)}%
                                </span>
                                <span className="ms-1">{t('dashboard.vs_last_month')}</span>
                            </p>
                        </CardContent>
                    </Card>

                    {/* This Week */}
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                {t('dashboard.this_week')}
                            </CardTitle>
                            <CreditCard className="text-muted-foreground h-4 w-4" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {formatCurrency(stats.thisWeekExpenses)}
                            </div>
                            <p className="text-muted-foreground text-xs">
                                {t('dashboard.today')}: {formatCurrency(stats.todayExpenses)}
                            </p>
                        </CardContent>
                    </Card>

                    {/* Total Transactions */}
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                {t('dashboard.total_transactions')}
                            </CardTitle>
                            <Receipt className="text-muted-foreground h-4 w-4" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.expenseCount}</div>
                            <p className="text-muted-foreground text-xs">
                                {t('dashboard.total_expenses')}:{' '}
                                {formatCurrency(stats.totalExpenses)}
                            </p>
                        </CardContent>
                    </Card>

                    {/* Categories */}
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                {t('dashboard.categories_count')}
                            </CardTitle>
                            <Tags className="text-muted-foreground h-4 w-4" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.categoryCount}</div>
                            <p className="text-muted-foreground text-xs">
                                <Link
                                    href="/categories"
                                    className="hover:underline"
                                >
                                    {t('dashboard.view_all')}
                                </Link>
                            </p>
                        </CardContent>
                    </Card>
                </div>

                {/* Charts and Recent */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                    {/* Monthly Trend Chart */}
                    <Card className="lg:col-span-4">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <TrendingUp className="h-5 w-5" />
                                {t('dashboard.monthly_trend')}
                            </CardTitle>
                            <CardDescription>
                                {t('dashboard.overview')}
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            {monthlyTrend.some((m) => m.total > 0) ? (
                                <div className="flex h-[200px] items-end gap-2">
                                    {monthlyTrend.map((month) => (
                                        <div
                                            key={month.month}
                                            className="flex flex-1 flex-col items-center gap-2"
                                        >
                                            <div
                                                className="bg-primary w-full rounded-t transition-all hover:opacity-80"
                                                style={{
                                                    height: `${(month.total / maxMonthlyTotal) * 160}px`,
                                                    minHeight: month.total > 0 ? '8px' : '0',
                                                }}
                                                title={`${month.month_full}: ${formatCurrency(month.total)}`}
                                            />
                                            <span className="text-muted-foreground text-xs">
                                                {month.month}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="flex h-[200px] items-center justify-center">
                                    <p className="text-muted-foreground">
                                        {t('dashboard.no_data')}
                                    </p>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Expenses by Category */}
                    <Card className="lg:col-span-3">
                        <CardHeader>
                            <CardTitle>{t('dashboard.expenses_by_category')}</CardTitle>
                            <CardDescription>{t('dashboard.this_month')}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            {expensesByCategory.length > 0 ? (
                                <div className="space-y-4">
                                    {expensesByCategory.map((cat, index) => (
                                        <div key={cat.category_id} className="space-y-2">
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-2">
                                                    <span className="text-muted-foreground text-xs font-medium">
                                                        #{index + 1}
                                                    </span>
                                                    {cat.category_icon && (
                                                        <span>{cat.category_icon}</span>
                                                    )}
                                                    <span className="text-sm font-medium">
                                                        {cat.category_name}
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <span className="text-muted-foreground text-xs">
                                                        {cat.percentage}%
                                                    </span>
                                                    <span className="text-sm font-semibold">
                                                        {formatCurrency(cat.total)}
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="bg-secondary h-2 overflow-hidden rounded-full">
                                                <div
                                                    className="bg-primary h-full rounded-full transition-all"
                                                    style={{ width: `${cat.percentage}%` }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="flex h-[150px] items-center justify-center">
                                    <p className="text-muted-foreground">
                                        {t('dashboard.no_data')}
                                    </p>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Recent Expenses */}
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                            <CardTitle>{t('dashboard.recent_expenses')}</CardTitle>
                            <CardDescription>
                                {t('expenses.track_manage_expenses')}
                            </CardDescription>
                        </div>
                        <Button variant="outline" size="sm" asChild>
                            <Link href="/expenses">{t('dashboard.view_all')}</Link>
                        </Button>
                    </CardHeader>
                    <CardContent>
                        {recentExpenses.length > 0 ? (
                            <div className="divide-y">
                                {recentExpenses.map((expense) => (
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
                                                    {expense.category?.translated_name ??
                                                        t('common.uncategorized')}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="text-end">
                                            <p className="font-semibold">
                                                {formatCurrency(parseFloat(expense.amount))}
                                            </p>
                                            <p className="text-muted-foreground text-sm">
                                                {formatDate(expense.expense_date)}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center py-8">
                                <p className="text-muted-foreground mb-4">
                                    {t('dashboard.no_expenses_yet')}
                                </p>
                                <Button asChild>
                                    <Link href="/expenses/create">
                                        <Plus className="me-2 h-4 w-4" />
                                        {t('dashboard.add_expense')}
                                    </Link>
                                </Button>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
