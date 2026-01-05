import { Heart } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function LandingFooter() {
    const { t } = useTranslation();
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-zinc-900 dark:bg-black text-white py-12 lg:py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                    {/* Logo & Tagline */}
                    <div className="text-center lg:text-start">
                        <div className="flex items-center justify-center lg:justify-start gap-2 mb-3">
                            <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-lg">M</span>
                            </div>
                            <span className="font-bold text-xl">{t('app_name')}</span>
                        </div>
                        <p className="text-zinc-400 text-sm max-w-md">
                            {t('landing.footer.tagline')}
                        </p>
                    </div>

                    {/* Made with love */}
                    <div className="flex items-center gap-1 text-zinc-400 text-sm">
                        <span>{t('landing.footer.made_with')}</span>
                        <Heart className="w-4 h-4 text-red-500 fill-red-500 animate-pulse" />
                        <span>{t('landing.footer.in')}</span>
                        <span className="ml-1">🇲🇦</span>
                    </div>
                </div>

                {/* Divider */}
                <div className="border-t border-zinc-800 mt-8 pt-8">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-zinc-500">
                        <p>© {currentYear} {t('app_name')}. All rights reserved.</p>
                        <div className="flex items-center gap-6">
                            <a href="#" className="hover:text-white transition-colors">Privacy</a>
                            <a href="#" className="hover:text-white transition-colors">Terms</a>
                            <a href="#" className="hover:text-white transition-colors">Contact</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
