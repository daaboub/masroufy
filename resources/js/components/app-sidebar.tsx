import LanguageDropdown from '@/components/language-dropdown';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import { type NavItem } from '@/types';
import { Link } from '@inertiajs/react';
import { BookOpen, FileText, Folder, LayoutGrid, Lightbulb, PiggyBank, Receipt, Tags } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import AppLogo from './app-logo';

export function AppSidebar() {
    const { t, i18n } = useTranslation();
    const isRTL = i18n.language === 'ar';

    const mainNavItems: NavItem[] = [
        {
            title: t('nav.dashboard'),
            href: dashboard(),
            icon: LayoutGrid,
        },
        {
            title: t('nav.expenses'),
            href: '/expenses',
            icon: Receipt,
        },
        {
            title: t('nav.categories'),
            href: '/categories',
            icon: Tags,
        },
        {
            title: t('nav.budgets'),
            href: '/budgets',
            icon: PiggyBank,
        },
        {
            title: t('nav.insights'),
            href: '/insights',
            icon: Lightbulb,
        },
        {
            title: t('nav.reports'),
            href: '/reports',
            icon: FileText,
        },
    ];

    const footerNavItems: NavItem[] = [
        // {
        //     title: t('nav.repository'),
        //     href: 'https://github.com/laravel/react-starter-kit',
        //     icon: Folder,
        // },
        // {
        //     title: t('nav.documentation'),
        //     href: 'https://laravel.com/docs/starter-kits#react',
        //     icon: BookOpen,
        // },
    ];

    return (
        <Sidebar collapsible="icon" variant="inset" side={isRTL ? 'right' : 'left'}>
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <div className="flex items-center justify-center py-2">
                    <LanguageDropdown />
                </div>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
