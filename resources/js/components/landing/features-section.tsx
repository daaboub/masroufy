import {
    BarChart3,
    Bell,
    FileSpreadsheet,
    Lightbulb,
    Receipt,
    Tags,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

const features = [
    {
        key: 'track',
        icon: Receipt,
        gradient: 'from-blue-500 to-cyan-500',
        bgGradient: 'from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/30',
    },
    {
        key: 'categories',
        icon: Tags,
        gradient: 'from-purple-500 to-pink-500',
        bgGradient: 'from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30',
    },
    {
        key: 'statistics',
        icon: BarChart3,
        gradient: 'from-orange-500 to-amber-500',
        bgGradient: 'from-orange-50 to-amber-50 dark:from-orange-950/30 dark:to-amber-950/30',
    },
    {
        key: 'budgets',
        icon: Bell,
        gradient: 'from-green-500 to-emerald-500',
        bgGradient: 'from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30',
    },
    {
        key: 'insights',
        icon: Lightbulb,
        gradient: 'from-indigo-500 to-violet-500',
        bgGradient: 'from-indigo-50 to-violet-50 dark:from-indigo-950/30 dark:to-violet-950/30',
    },
    {
        key: 'export',
        icon: FileSpreadsheet,
        gradient: 'from-teal-500 to-cyan-500',
        bgGradient: 'from-teal-50 to-cyan-50 dark:from-teal-950/30 dark:to-cyan-950/30',
    },
];

export default function FeaturesSection() {
    const { t } = useTranslation();

    return (
        <section id="features" className="py-24 lg:py-32 bg-white dark:bg-zinc-950">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-zinc-900 dark:text-white mb-4">
                        {t('landing.features.title')}{' '}
                        <span className="bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
                            {t('landing.features.title_highlight')}
                        </span>
                    </h2>
                    <p className="text-lg text-zinc-600 dark:text-zinc-400">
                        {t('landing.features.subtitle')}
                    </p>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {features.map((feature) => {
                        const Icon = feature.icon;
                        return (
                            <div
                                key={feature.key}
                                className={`group relative p-6 lg:p-8 rounded-2xl bg-gradient-to-br ${feature.bgGradient} border border-zinc-200 dark:border-zinc-800 hover:border-transparent hover:shadow-xl transition-all duration-300`}
                            >
                                {/* Icon */}
                                <div
                                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                                >
                                    <Icon className="w-7 h-7 text-white" />
                                </div>

                                {/* Title */}
                                <h3 className="text-xl font-semibold text-zinc-900 dark:text-white mb-3">
                                    {t(`landing.features.list.${feature.key}.title`)}
                                </h3>

                                {/* Description */}
                                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                                    {t(`landing.features.list.${feature.key}.description`)}
                                </p>

                                {/* Hover Effect */}
                                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
