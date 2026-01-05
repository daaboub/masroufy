import { Button } from '@/components/ui/button';
import { register } from '@/routes';
import { Link } from '@inertiajs/react';
import { ArrowRight, Play, TrendingUp, Users, Wallet } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function HeroSection() {
    const { t, i18n } = useTranslation();
    const isRTL = i18n.language === 'ar';

    return (
        <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-zinc-950 dark:via-zinc-900 dark:to-indigo-950" />
            
            {/* Decorative Elements */}
            <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-400/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl animate-pulse delay-1000" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-indigo-400/10 to-purple-400/10 rounded-full blur-3xl" />

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
                <div className="text-center max-w-4xl mx-auto">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 text-sm font-medium mb-8 animate-fade-in">
                        <Wallet className="w-4 h-4" />
                        <span>{t('landing.cta.features.free')}</span>
                    </div>

                    {/* Main Title */}
                    <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-zinc-900 dark:text-white mb-6 leading-tight">
                        {t('landing.hero.title')}{' '}
                        <span className="bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
                            {t('landing.hero.title_highlight')}
                        </span>
                    </h1>

                    {/* Subtitle */}
                    <p className="text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 mb-10 max-w-2xl mx-auto leading-relaxed">
                        {t('landing.hero.subtitle')}
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
                        <Button
                            asChild
                            size="lg"
                            className="w-full sm:w-auto bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-lg px-8 py-6 rounded-xl shadow-lg shadow-indigo-500/25 hover:shadow-xl hover:shadow-indigo-500/30 transition-all duration-300 group"
                        >
                            <Link href={register()}>
                                {t('landing.hero.cta_primary')}
                                <ArrowRight className={`w-5 h-5 ${isRTL ? 'mr-2 rotate-180' : 'ml-2'} group-hover:translate-x-1 transition-transform`} />
                            </Link>
                        </Button>
                        <Button
                            asChild
                            variant="outline"
                            size="lg"
                            className="w-full sm:w-auto text-lg px-8 py-6 rounded-xl border-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all duration-300 group"
                        >
                            <a href="#how-it-works">
                                <Play className={`w-5 h-5 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                                {t('landing.hero.cta_secondary')}
                            </a>
                        </Button>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-2xl mx-auto">
                        <div className="flex flex-col items-center p-4">
                            <div className="flex items-center gap-2 text-3xl font-bold text-zinc-900 dark:text-white mb-1">
                                <Users className="w-6 h-6 text-indigo-500" />
                                <span>10K+</span>
                            </div>
                            <span className="text-sm text-zinc-600 dark:text-zinc-400">{t('landing.hero.stats.users')}</span>
                        </div>
                        <div className="flex flex-col items-center p-4">
                            <div className="flex items-center gap-2 text-3xl font-bold text-zinc-900 dark:text-white mb-1">
                                <TrendingUp className="w-6 h-6 text-purple-500" />
                                <span>1M+</span>
                            </div>
                            <span className="text-sm text-zinc-600 dark:text-zinc-400">{t('landing.hero.stats.transactions')}</span>
                        </div>
                        <div className="flex flex-col items-center p-4">
                            <div className="flex items-center gap-2 text-3xl font-bold text-zinc-900 dark:text-white mb-1">
                                <Wallet className="w-6 h-6 text-green-500" />
                                <span>500K+</span>
                            </div>
                            <span className="text-sm text-zinc-600 dark:text-zinc-400">{t('landing.hero.stats.savings')}</span>
                        </div>
                    </div>
                </div>

                {/* Hero Image / Dashboard Preview */}
                <div className="mt-16 relative">
                    <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent dark:from-zinc-950 z-10 pointer-events-none" />
                    <div className="relative mx-auto max-w-5xl">
                        <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl shadow-zinc-900/10 dark:shadow-black/30 border border-zinc-200 dark:border-zinc-800 overflow-hidden">
                            {/* Browser Bar */}
                            <div className="flex items-center gap-2 px-4 py-3 bg-zinc-100 dark:bg-zinc-800 border-b border-zinc-200 dark:border-zinc-700">
                                <div className="flex gap-1.5">
                                    <div className="w-3 h-3 rounded-full bg-red-400" />
                                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                                    <div className="w-3 h-3 rounded-full bg-green-400" />
                                </div>
                                <div className="flex-1 mx-4">
                                    <div className="bg-white dark:bg-zinc-900 rounded-lg px-4 py-1.5 text-sm text-zinc-500 dark:text-zinc-400 text-center">
                                        masroufy.app/dashboard
                                    </div>
                                </div>
                            </div>
                            {/* Dashboard Preview */}
                            <div className="p-6 bg-gradient-to-br from-zinc-50 to-zinc-100 dark:from-zinc-900 dark:to-zinc-950">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                                    <div className="bg-white dark:bg-zinc-800 rounded-xl p-4 shadow-sm">
                                        <div className="text-sm text-zinc-500 dark:text-zinc-400 mb-1">Total</div>
                                        <div className="text-2xl font-bold text-zinc-900 dark:text-white">2,450.00 DH</div>
                                        <div className="text-sm text-green-500 mt-1">↓ 12% vs last month</div>
                                    </div>
                                    <div className="bg-white dark:bg-zinc-800 rounded-xl p-4 shadow-sm">
                                        <div className="text-sm text-zinc-500 dark:text-zinc-400 mb-1">Budget</div>
                                        <div className="text-2xl font-bold text-zinc-900 dark:text-white">3,000.00 DH</div>
                                        <div className="h-2 bg-zinc-200 dark:bg-zinc-700 rounded-full mt-2">
                                            <div className="h-full w-[82%] bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full" />
                                        </div>
                                    </div>
                                    <div className="bg-white dark:bg-zinc-800 rounded-xl p-4 shadow-sm">
                                        <div className="text-sm text-zinc-500 dark:text-zinc-400 mb-1">Remaining</div>
                                        <div className="text-2xl font-bold text-green-500">550.00 DH</div>
                                        <div className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">18% of budget</div>
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="bg-white dark:bg-zinc-800 rounded-xl p-4 shadow-sm h-32">
                                        <div className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-3">Categories</div>
                                        <div className="flex gap-2">
                                            {['🍔', '🚗', '🏠', '🛒', '💡'].map((emoji, i) => (
                                                <div key={i} className="w-10 h-10 bg-zinc-100 dark:bg-zinc-700 rounded-lg flex items-center justify-center text-lg">
                                                    {emoji}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="bg-white dark:bg-zinc-800 rounded-xl p-4 shadow-sm h-32">
                                        <div className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-3">Trend</div>
                                        <div className="flex items-end gap-1 h-16">
                                            {[40, 60, 45, 80, 55, 70, 50].map((height, i) => (
                                                <div
                                                    key={i}
                                                    className="flex-1 bg-gradient-to-t from-indigo-500 to-purple-500 rounded-t"
                                                    style={{ height: `${height}%` }}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
