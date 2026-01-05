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

interface Category {
    id: number;
    name: string;
    name_ar?: string;
    name_fr?: string;
    icon?: string;
}

interface EditCategoryProps {
    category: Category;
}

export default function EditCategory({ category }: EditCategoryProps) {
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
            title: t('categories.edit_category'),
            href: `/categories/${category.id}/edit`,
        },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={t('categories.edit_category')} />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <div className="mx-auto w-full max-w-2xl">
                    <Card>
                        <CardHeader>
                            <CardTitle>{t('categories.edit_category')}</CardTitle>
                            <CardDescription>
                                {t('common.required_fields_note')}
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <CategoryForm category={category} />
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}
