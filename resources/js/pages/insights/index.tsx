import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { ArrowDown, ArrowUp, Lightbulb, TrendingDown, TrendingUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';

type InsightType =
    | 'category_breakdown'
    | 'month_comparison'
    | 'budget_exceeded'
    | 'budget_warning'
    | 'frequent_exceed'
    | 'spending_decreased'
    | 'spending_increased'
    | 'good_control'
    | 'high_expenses_detected'
    | 'weekend_spending_high';

type Severity = 'success' | 'warning' | 'danger' | 'info';

interface Insight {
    type: InsightType;
    icon: string;
    severity: Severity;
    category?: string;
    category_ar?: string | null;
    category_fr?: string | null;
    percentage?: number;
    amount?: number;
    change_percentage?: number;
    current_amount?: number;
    last_amount?: number;
    direction?: 'increase' | 'decrease';
    exceeded_by?: number;
    count?: number;
    times_exceeded?: number;
    saved_amount?: number;
    extra_amount?: number;
    avg_amount?: number;
    weekend_avg?: number;
    weekday_avg?: number;
}

interface Summary {
    current_month_total: number;
    last_month_total: number;
    month_change_percentage: number;
    total_expenses_count: number;
}

interface InsightsIndexProps {
    insights: Insight[];
    summary: Summary;
}

export default function InsightsIndex({ insights, summary }: InsightsIndexProps) {
    const { t, i18n } = useTranslation();
    const currentLang = i18n.language;

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: t('insights.title'),
            href: '/insights',
        },
    ];

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat(currentLang === 'ar' ? 'ar-MA' : currentLang === 'fr' ? 'fr-MA' : 'en-MA', {
            style: 'decimal',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }).format(amount) + ' DH';
    };

    const getCategoryName = (insight: Insight) => {
        if (currentLang === 'ar' && insight.category_ar) return insight.category_ar;
        if (currentLang === 'fr' && insight.category_fr) return insight.category_fr;
        return insight.category || '';
    };

    const getSeverityClasses = (severity: Severity) => {
        switch (severity) {
            case 'success':
                return 'bg-green-50 border-green-200 dark:bg-green-950/30 dark:border-green-800';
            case 'warning':
                return 'bg-yellow-50 border-yellow-200 dark:bg-yellow-950/30 dark:border-yellow-800';
            case 'danger':
                return 'bg-red-50 border-red-200 dark:bg-red-950/30 dark:border-red-800';
            case 'info':
            default:
                return 'bg-blue-50 border-blue-200 dark:bg-blue-950/30 dark:border-blue-800';
        }
    };

    const getSeverityTextClasses = (severity: Severity) => {
        switch (severity) {
            case 'success':
                return 'text-green-800 dark:text-green-200';
            case 'warning':
                return 'text-yellow-800 dark:text-yellow-200';
            case 'danger':
                return 'text-red-800 dark:text-red-200';
            case 'info':
            default:
                return 'text-blue-800 dark:text-blue-200';
        }
    };

    const renderInsightMessage = (insight: Insight) => {
        const categoryName = getCategoryName(insight);

        switch (insight.type) {
            case 'category_breakdown':
                return t('insights.messages.category_breakdown', {
                    category: categoryName,
                    percentage: insight.percentage,
                });

            case 'month_comparison':
                if (insight.direction === 'increase') {
                    return t('insights.messages.category_increased', {
                        category: categoryName,
                        percentage: Math.abs(insight.change_percentage || 0),
                    });
                } else {
                    return t('insights.messages.category_decreased', {
                        category: categoryName,
                        percentage: Math.abs(insight.change_percentage || 0),
                    });
                }

            case 'budget_exceeded':
                return t('insights.messages.budget_exceeded', {
                    category: categoryName,
                    amount: formatCurrency(insight.exceeded_by || 0),
                });

            case 'budget_warning':
                return t('insights.messages.budget_warning', {
                    count: insight.count,
                });

            case 'frequent_exceed':
                return t('insights.messages.frequent_exceed', {
                    category: categoryName,
                });

            case 'spending_decreased':
                return t('insights.messages.spending_decreased', {
                    percentage: insight.change_percentage,
                    amount: formatCurrency(insight.saved_amount || 0),
                });

            case 'spending_increased':
                return t('insights.messages.spending_increased', {
                    percentage: insight.change_percentage,
                    amount: formatCurrency(insight.extra_amount || 0),
                });

            case 'good_control':
                return t('insights.messages.good_control');

            case 'high_expenses_detected':
                return t('insights.messages.high_expenses', {
                    count: insight.count,
                });

            case 'weekend_spending_high':
                return t('insights.messages.weekend_spending', {
                    weekend: formatCurrency(insight.weekend_avg || 0),
                    weekday: formatCurrency(insight.weekday_avg || 0),
                });

            default:
                return '';
        }
    };

    const successInsights = insights.filter(i => i.severity === 'success');
    const warningInsights = insights.filter(i => i.severity === 'warning');
    const dangerInsights = insights.filter(i => i.severity === 'danger');
    const infoInsights = insights.filter(i => i.severity === 'info');

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={t('insights.title')} />
            <div className="flex h-full flex-1 flex-col gap-6 p-4">
                {/* Header */}
                <div className="flex items-center gap-3">
                    <div className="rounded-full bg-purple-100 p-3 dark:bg-purple-900/30">
                        <Lightbulb className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold">{t('insights.title')}</h1>
                        <p className="text-muted-foreground">{t('insights.subtitle')}</p>
                    </div>
                </div>

                {/* Summary Cards */}
                <div className="grid gap-4 md:grid-cols-3">
                    <Card>
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-muted-foreground">{t('insights.this_month')}</p>
                                    <p className="text-2xl font-bold">{formatCurrency(summary.current_month_total)}</p>
                                </div>
                                <div className="rounded-full bg-blue-100 p-3 dark:bg-blue-900/30">
                                    <TrendingUp className="h-5 w-5 text-blue-600" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-muted-foreground">{t('insights.last_month')}</p>
                                    <p className="text-2xl font-bold">{formatCurrency(summary.last_month_total)}</p>
                                </div>
                                <div className="rounded-full bg-gray-100 p-3 dark:bg-gray-800">
                                    <TrendingDown className="h-5 w-5 text-gray-600" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-muted-foreground">{t('insights.change')}</p>
                                    <div className="flex items-center gap-2">
                                        <p className={`text-2xl font-bold ${summary.month_change_percentage > 0 ? 'text-red-600' : summary.month_change_percentage < 0 ? 'text-green-600' : ''}`}>
                                            {summary.month_change_percentage > 0 ? '+' : ''}{summary.month_change_percentage}%
                                        </p>
                                    </div>
                                </div>
                                <div className={`rounded-full p-3 ${summary.month_change_percentage > 0 ? 'bg-red-100 dark:bg-red-900/30' : 'bg-green-100 dark:bg-green-900/30'}`}>
                                    {summary.month_change_percentage > 0 ? (
                                        <ArrowUp className="h-5 w-5 text-red-600" />
                                    ) : (
                                        <ArrowDown className="h-5 w-5 text-green-600" />
                                    )}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* No insights message */}
                {insights.length === 0 && (
                    <Card>
                        <CardContent className="flex flex-col items-center justify-center p-12 text-center">
                            <Lightbulb className="h-12 w-12 text-muted-foreground mb-4" />
                            <h3 className="text-lg font-semibold mb-2">{t('insights.no_insights')}</h3>
                            <p className="text-muted-foreground">{t('insights.no_insights_desc')}</p>
                        </CardContent>
                    </Card>
                )}

                {/* Danger Insights (Most Important) */}
                {dangerInsights.length > 0 && (
                    <Card className="border-red-200 dark:border-red-800">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-red-700 dark:text-red-400">
                                <span>🚨</span>
                                {t('insights.alerts')}
                            </CardTitle>
                            <CardDescription>{t('insights.alerts_desc')}</CardDescription>
                        </CardHeader>
                        <CardContent className="flex flex-col gap-3">
                            {dangerInsights.map((insight, index) => (
                                <div
                                    key={index}
                                    className={`flex items-start gap-3 rounded-lg border p-4 ${getSeverityClasses(insight.severity)}`}
                                >
                                    <span className="text-2xl">{insight.icon}</span>
                                    <p className={`text-base font-medium ${getSeverityTextClasses(insight.severity)}`}>
                                        {renderInsightMessage(insight)}
                                    </p>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                )}

                {/* Warning Insights */}
                {warningInsights.length > 0 && (
                    <Card className="border-yellow-200 dark:border-yellow-800">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-yellow-700 dark:text-yellow-400">
                                <span>⚠️</span>
                                {t('insights.warnings')}
                            </CardTitle>
                            <CardDescription>{t('insights.warnings_desc')}</CardDescription>
                        </CardHeader>
                        <CardContent className="flex flex-col gap-3">
                            {warningInsights.map((insight, index) => (
                                <div
                                    key={index}
                                    className={`flex items-start gap-3 rounded-lg border p-4 ${getSeverityClasses(insight.severity)}`}
                                >
                                    <span className="text-2xl">{insight.icon}</span>
                                    <p className={`text-base font-medium ${getSeverityTextClasses(insight.severity)}`}>
                                        {renderInsightMessage(insight)}
                                    </p>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                )}

                {/* Success Insights */}
                {successInsights.length > 0 && (
                    <Card className="border-green-200 dark:border-green-800">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-green-700 dark:text-green-400">
                                <span>✅</span>
                                {t('insights.achievements')}
                            </CardTitle>
                            <CardDescription>{t('insights.achievements_desc')}</CardDescription>
                        </CardHeader>
                        <CardContent className="flex flex-col gap-3">
                            {successInsights.map((insight, index) => (
                                <div
                                    key={index}
                                    className={`flex items-start gap-3 rounded-lg border p-4 ${getSeverityClasses(insight.severity)}`}
                                >
                                    <span className="text-2xl">{insight.icon}</span>
                                    <p className={`text-base font-medium ${getSeverityTextClasses(insight.severity)}`}>
                                        {renderInsightMessage(insight)}
                                    </p>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                )}

                {/* Info Insights */}
                {infoInsights.length > 0 && (
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <span>💡</span>
                                {t('insights.observations')}
                            </CardTitle>
                            <CardDescription>{t('insights.observations_desc')}</CardDescription>
                        </CardHeader>
                        <CardContent className="flex flex-col gap-3">
                            {infoInsights.map((insight, index) => (
                                <div
                                    key={index}
                                    className={`flex items-start gap-3 rounded-lg border p-4 ${getSeverityClasses(insight.severity)}`}
                                >
                                    <span className="text-2xl">{insight.icon}</span>
                                    <p className={`text-base font-medium ${getSeverityTextClasses(insight.severity)}`}>
                                        {renderInsightMessage(insight)}
                                    </p>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                )}
            </div>
        </AppLayout>
    );
}
