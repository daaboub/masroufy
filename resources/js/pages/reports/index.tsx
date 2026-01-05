import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import {
    ArrowDown,
    ArrowUp,
    Calendar,
    Download,
    FileSpreadsheet,
    FileText,
    TrendingDown,
    TrendingUp,
} from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

interface CategoryBreakdown {
    category_name: string;
    category_name_ar: string | null;
    category_name_fr: string | null;
    category_icon: string | null;
    total: number;
    count: number;
    percentage: number;
}

interface BudgetOverview {
    category_name: string | null;
    category_name_ar: string | null;
    category_name_fr: string | null;
    category_icon: string | null;
    is_global: boolean;
    budgeted: number;
    spent: number;
    difference: number;
    percentage: number;
    status: 'ok' | 'warning' | 'exceeded';
}

interface ReportData {
    month: string;
    month_name: string;
    total_expenses: number;
    transaction_count: number;
    prev_month_total: number;
    month_change: number;
    category_breakdown: CategoryBreakdown[];
    budgets: BudgetOverview[];
}

interface ReportsIndexProps {
    reportData: ReportData;
    availableMonths: string[];
}

export default function ReportsIndex({ reportData, availableMonths }: ReportsIndexProps) {
    const { t, i18n } = useTranslation();
    const currentLang = i18n.language;
    const [selectedMonth, setSelectedMonth] = useState(reportData.month);
    const [isExporting, setIsExporting] = useState(false);

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: t('reports.title'),
            href: '/reports',
        },
    ];

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat(currentLang === 'ar' ? 'ar-MA' : currentLang === 'fr' ? 'fr-MA' : 'en-MA', {
            style: 'decimal',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }).format(amount) + ' DH';
    };

    const getCategoryName = (item: { category_name: string | null; category_name_ar: string | null; category_name_fr: string | null }) => {
        if (currentLang === 'ar' && item.category_name_ar) return item.category_name_ar;
        if (currentLang === 'fr' && item.category_name_fr) return item.category_name_fr;
        return item.category_name || t('common.uncategorized');
    };

    const getMonthLabel = (monthStr: string) => {
        const [year, month] = monthStr.split('-');
        const date = new Date(parseInt(year), parseInt(month) - 1, 1);
        
        const monthName = date.toLocaleDateString(
            currentLang === 'ar' ? 'ar-MA' : currentLang === 'fr' ? 'fr-FR' : 'en-US',
            { month: 'long', year: 'numeric' }
        );
        
        return monthName;
    };

    const handleMonthChange = (value: string) => {
        setSelectedMonth(value);
        window.location.href = `/reports?month=${value}`;
    };

    const handleExportPdf = () => {
        setIsExporting(true);
        window.location.href = `/reports/pdf?month=${selectedMonth}`;
        setTimeout(() => setIsExporting(false), 2000);
    };

    const handleExportExcel = () => {
        setIsExporting(true);
        window.location.href = `/reports/excel?month=${selectedMonth}`;
        setTimeout(() => setIsExporting(false), 2000);
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'exceeded':
                return 'text-red-600 bg-red-100 dark:text-red-400 dark:bg-red-900/30';
            case 'warning':
                return 'text-yellow-600 bg-yellow-100 dark:text-yellow-400 dark:bg-yellow-900/30';
            default:
                return 'text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/30';
        }
    };

    const getStatusLabel = (status: string) => {
        switch (status) {
            case 'exceeded':
                return t('reports.status.exceeded');
            case 'warning':
                return t('reports.status.warning');
            default:
                return t('reports.status.ok');
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={t('reports.title')} />

            <div className="flex h-full flex-1 flex-col gap-6 p-4 md:p-6">
                {/* Header with Month Selector and Export Buttons */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">{t('reports.title')}</h1>
                        <p className="text-muted-foreground">{t('reports.description')}</p>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                        {/* Month Selector */}
                        <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                            <Select value={selectedMonth} onValueChange={handleMonthChange}>
                                <SelectTrigger className="w-48">
                                    <SelectValue placeholder={t('reports.select_month')} />
                                </SelectTrigger>
                                <SelectContent>
                                    {availableMonths.map((month) => (
                                        <SelectItem key={month} value={month}>
                                            {getMonthLabel(month)}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        {/* Export Buttons */}
                        <div className="flex gap-2">
                            <Button
                                variant="outline"
                                onClick={handleExportPdf}
                                disabled={isExporting}
                                className="gap-2"
                            >
                                <FileText className="h-4 w-4" />
                                {t('reports.export_pdf')}
                            </Button>
                            <Button
                                variant="default"
                                onClick={handleExportExcel}
                                disabled={isExporting}
                                className="gap-2"
                            >
                                <FileSpreadsheet className="h-4 w-4" />
                                {t('reports.export_excel')}
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Summary Cards */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
                    <Card>
                        <CardHeader className="pb-2">
                            <CardDescription>{t('reports.total_expenses')}</CardDescription>
                            <CardTitle className="text-2xl">{formatCurrency(reportData.total_expenses)}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center gap-1 text-sm">
                                {reportData.month_change > 0 ? (
                                    <>
                                        <ArrowUp className="h-4 w-4 text-red-500" />
                                        <span className="text-red-500">+{reportData.month_change}%</span>
                                    </>
                                ) : reportData.month_change < 0 ? (
                                    <>
                                        <ArrowDown className="h-4 w-4 text-green-500" />
                                        <span className="text-green-500">{reportData.month_change}%</span>
                                    </>
                                ) : (
                                    <span className="text-muted-foreground">{t('reports.no_change')}</span>
                                )}
                                <span className="text-muted-foreground">{t('reports.vs_last_month')}</span>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="pb-2">
                            <CardDescription>{t('reports.transactions')}</CardDescription>
                            <CardTitle className="text-2xl">{reportData.transaction_count}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground">
                                {t('reports.this_month')}
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="pb-2">
                            <CardDescription>{t('reports.previous_month')}</CardDescription>
                            <CardTitle className="text-2xl">{formatCurrency(reportData.prev_month_total)}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground">
                                {t('reports.comparison')}
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="pb-2">
                            <CardDescription>{t('reports.categories_used')}</CardDescription>
                            <CardTitle className="text-2xl">{reportData.category_breakdown.length}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground">
                                {t('reports.active_categories')}
                            </p>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    {/* Category Breakdown */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                📊 {t('reports.category_breakdown')}
                            </CardTitle>
                            <CardDescription>{t('reports.category_breakdown_desc')}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            {reportData.category_breakdown.length > 0 ? (
                                <div className="space-y-4">
                                    {reportData.category_breakdown.map((cat, index) => (
                                        <div key={index} className="space-y-2">
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-2">
                                                    <span>{cat.category_icon || '📦'}</span>
                                                    <span className="font-medium">{getCategoryName(cat)}</span>
                                                </div>
                                                <div className="text-right">
                                                    <span className="font-semibold">{formatCurrency(cat.total)}</span>
                                                    <span className="text-muted-foreground text-sm ms-2">
                                                        ({cat.percentage}%)
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="h-2 bg-muted rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-primary rounded-full transition-all"
                                                    style={{ width: `${cat.percentage}%` }}
                                                />
                                            </div>
                                            <p className="text-xs text-muted-foreground">
                                                {cat.count} {t('reports.transactions_count')}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="flex flex-col items-center justify-center py-8 text-center">
                                    <Download className="h-12 w-12 text-muted-foreground mb-2" />
                                    <p className="text-muted-foreground">{t('reports.no_data')}</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Budgets Overview */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                💰 {t('reports.budgets_overview')}
                            </CardTitle>
                            <CardDescription>{t('reports.budgets_overview_desc')}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            {reportData.budgets.length > 0 ? (
                                <div className="space-y-4">
                                    {reportData.budgets.map((budget, index) => (
                                        <div key={index} className="p-3 rounded-lg border">
                                            <div className="flex items-center justify-between mb-2">
                                                <div className="flex items-center gap-2">
                                                    <span>{budget.category_icon || '🌐'}</span>
                                                    <span className="font-medium">
                                                        {budget.is_global 
                                                            ? t('reports.global_budget') 
                                                            : getCategoryName(budget)}
                                                    </span>
                                                </div>
                                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(budget.status)}`}>
                                                    {getStatusLabel(budget.status)}
                                                </span>
                                            </div>
                                            <div className="flex justify-between text-sm mb-2">
                                                <span className="text-muted-foreground">
                                                    {formatCurrency(budget.spent)} / {formatCurrency(budget.budgeted)}
                                                </span>
                                                <span className={budget.percentage > 100 ? 'text-red-500' : 'text-muted-foreground'}>
                                                    {budget.percentage}%
                                                </span>
                                            </div>
                                            <div className="h-2 bg-muted rounded-full overflow-hidden">
                                                <div
                                                    className={`h-full rounded-full transition-all ${
                                                        budget.status === 'exceeded' 
                                                            ? 'bg-red-500' 
                                                            : budget.status === 'warning' 
                                                                ? 'bg-yellow-500' 
                                                                : 'bg-green-500'
                                                    }`}
                                                    style={{ width: `${Math.min(budget.percentage, 100)}%` }}
                                                />
                                            </div>
                                            <p className={`text-xs mt-1 ${budget.difference >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                                {budget.difference >= 0 
                                                    ? t('reports.remaining', { amount: formatCurrency(budget.difference) })
                                                    : t('reports.exceeded_by', { amount: formatCurrency(Math.abs(budget.difference)) })}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="flex flex-col items-center justify-center py-8 text-center">
                                    <TrendingUp className="h-12 w-12 text-muted-foreground mb-2" />
                                    <p className="text-muted-foreground">{t('reports.no_budgets')}</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}
