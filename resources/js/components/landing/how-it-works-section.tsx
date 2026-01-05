import { BarChart2, PiggyBank, Plus } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const steps = [
    {
        key: 'step1',
        icon: Plus,
        color: 'bg-blue-500',
        lineColor: 'from-blue-500 to-purple-500',
    },
    {
        key: 'step2',
        icon: BarChart2,
        color: 'bg-purple-500',
        lineColor: 'from-purple-500 to-green-500',
    },
    {
        key: 'step3',
        icon: PiggyBank,
        color: 'bg-green-500',
        lineColor: '',
    },
];

export default function HowItWorksSection() {
    const { t, i18n } = useTranslation();
    const isRTL = i18n.language === 'ar';

    return (
        <section id="how-it-works" className="py-24 lg:py-32 bg-gradient-to-b from-zinc-50 to-white dark:from-zinc-900 dark:to-zinc-950">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-zinc-900 dark:text-white mb-4">
                        {t('landing.how_it_works.title')}{' '}
                        <span className="bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
                            {t('landing.how_it_works.title_highlight')}
                        </span>
                    </h2>
                    <p className="text-lg text-zinc-600 dark:text-zinc-400">
                        {t('landing.how_it_works.subtitle')}
                    </p>
                </div>

                {/* Steps */}
                <div className="relative">
                    {/* Connection Line (Desktop) */}
                    <div className="hidden lg:block absolute top-24 left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-blue-500 via-purple-500 to-green-500" />

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
                        {steps.map((step, index) => {
                            const Icon = step.icon;
                            return (
                                <div key={step.key} className="relative">
                                    {/* Mobile Connection Line */}
                                    {index < steps.length - 1 && (
                                        <div className={`lg:hidden absolute top-full left-1/2 w-0.5 h-8 bg-gradient-to-b ${step.lineColor}`} />
                                    )}

                                    <div className="flex flex-col items-center text-center">
                                        {/* Step Number */}
                                        <div className="relative mb-8">
                                            <div className={`w-20 h-20 ${step.color} rounded-2xl flex items-center justify-center shadow-lg shadow-${step.color}/25 transform hover:scale-110 transition-transform duration-300`}>
                                                <Icon className="w-10 h-10 text-white" />
                                            </div>
                                            <div className="absolute -top-3 -right-3 w-8 h-8 bg-white dark:bg-zinc-900 rounded-lg border-2 border-zinc-200 dark:border-zinc-700 flex items-center justify-center text-sm font-bold text-zinc-900 dark:text-white shadow">
                                                {t(`landing.how_it_works.steps.${step.key}.number`)}
                                            </div>
                                        </div>

                                        {/* Content */}
                                        <h3 className="text-xl font-semibold text-zinc-900 dark:text-white mb-3">
                                            {t(`landing.how_it_works.steps.${step.key}.title`)}
                                        </h3>
                                        <p className="text-zinc-600 dark:text-zinc-400 max-w-sm leading-relaxed">
                                            {t(`landing.how_it_works.steps.${step.key}.description`)}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
