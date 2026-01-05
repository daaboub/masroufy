import {
    CtaSection,
    FeaturesSection,
    HeroSection,
    HowItWorksSection,
    LandingFooter,
    LandingHeader,
    TargetUsersSection,
} from '@/components/landing';
import { type SharedData } from '@/types';
import { Head, usePage } from '@inertiajs/react';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

export default function Welcome({
    canRegister = true,
}: {
    canRegister?: boolean;
}) {
    const { auth } = usePage<SharedData>().props;
    const { i18n } = useTranslation();

    // Ensure document direction is set correctly
    useEffect(() => {
        const isRTL = i18n.language === 'ar';
        document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
        document.documentElement.lang = i18n.language;
    }, [i18n.language]);

    return (
        <>
            <Head title="Masroufy - Take Control of Your Expenses">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link
                    href="https://fonts.bunny.net/css?family=cairo:400,500,600,700,800&display=swap"
                    rel="stylesheet"
                />
                <meta name="description" content="The smart way to track spending, set budgets, and achieve your financial goals. Simple, powerful, and free to start." />
            </Head>

            <div className="min-h-screen bg-white dark:bg-zinc-950 font-[Cairo]">
                {/* Header */}
                <LandingHeader isAuthenticated={!!auth.user} />

                {/* Main Content */}
                <main>
                    {/* Hero Section */}
                    <HeroSection />

                    {/* Features Section */}
                    <FeaturesSection />

                    {/* How It Works Section */}
                    <HowItWorksSection />

                    {/* Target Users Section */}
                    <TargetUsersSection />

                    {/* Call to Action Section */}
                    <CtaSection />
                </main>

                {/* Footer */}
                <LandingFooter />
            </div>
        </>
    );
}
