import { Button } from '@/components/ui/button';
import { register } from '@/routes';
import { Link } from '@inertiajs/react';
import { ArrowRight, Check, Clock, CreditCard, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function CtaSection() {
    const { t, i18n } = useTranslation();
    const isRTL = i18n.language === 'ar';

    const features = [
        { key: 'free', icon: Sparkles },
        { key: 'no_card', icon: CreditCard },
        { key: 'setup', icon: Clock },
    ];

    return (
        <section className="py-24 lg:py-32 bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-800 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0">
                <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-400/10 rounded-full blur-3xl" />
            </div>

            {/* Grid Pattern Overlay */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0" style={{
                    backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
                    backgroundSize: '40px 40px'
                }} />
            </div>

            <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                {/* Title */}
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
                    {t('landing.cta.title')}
                </h2>

                {/* Subtitle */}
                <p className="text-lg sm:text-xl text-indigo-100 mb-10 max-w-2xl mx-auto leading-relaxed">
                    {t('landing.cta.subtitle')}
                </p>

                {/* CTA Button */}
                <Button
                    asChild
                    size="lg"
                    className="bg-white text-indigo-600 hover:bg-indigo-50 text-lg px-10 py-7 rounded-xl shadow-2xl shadow-black/20 hover:shadow-xl transition-all duration-300 group font-semibold"
                >
                    <Link href={register()}>
                        {t('landing.cta.button')}
                        <ArrowRight className={`w-5 h-5 ${isRTL ? 'mr-2 rotate-180' : 'ml-2'} group-hover:translate-x-1 transition-transform`} />
                    </Link>
                </Button>

                {/* Features */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-10">
                    {features.map((feature) => {
                        const Icon = feature.icon;
                        return (
                            <div key={feature.key} className="flex items-center gap-2 text-indigo-100">
                                <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                                    <Check className="w-3 h-3 text-white" />
                                </div>
                                <span className="text-sm font-medium">{t(`landing.cta.features.${feature.key}`)}</span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
