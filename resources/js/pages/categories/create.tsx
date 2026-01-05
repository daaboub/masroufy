import CategoryForm from '@/components/categories/category-form';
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
import { useTranslation } from 'react-i18next';

export default function CreateCategory() {
    const { t } = useTranslation();

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: t('nav.dashboard'),
            href: '/dashboard',
        },
        {
            title: t('nav.categories'),
            href: '/categories',
        },
        {
            title: t('categories.new_category'),
            href: '/categories/create',
        },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={t('categories.new_category')} />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <div className="mx-auto w-full max-w-2xl">
                    <Card>
                        <CardHeader>
                            <CardTitle>{t('categories.create_new_category')}</CardTitle>
                            <CardDescription>
                                {t('common.required_fields_note')}
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <CategoryForm />
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}
