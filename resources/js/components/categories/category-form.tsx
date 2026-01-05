import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import InputError from '@/components/input-error';
import ArabicKeyboard from '@/components/ui/arabic-keyboard';
import { useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { Loader2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface Category {
    id: number;
    name: string;
    name_ar?: string;
    name_fr?: string;
    icon?: string;
}

interface CategoryFormProps {
    category?: Category;
    onSuccess?: () => void;
}

interface CategoryFormData {
    name: string;
    name_ar: string;
    name_fr: string;
    icon: string;
}

export default function CategoryForm({ category, onSuccess }: CategoryFormProps) {
    const { t } = useTranslation();
    const isEditing = !!category;

    const { data, setData, post, put, processing, errors, reset } = useForm<CategoryFormData>({
        name: category?.name || '',
        name_ar: category?.name_ar || '',
        name_fr: category?.name_fr || '',
        icon: category?.icon || '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        if (isEditing) {
            put(`/categories/${category.id}`, {
                onSuccess: () => {
                    onSuccess?.();
                },
            });
        } else {
            post('/categories', {
                onSuccess: () => {
                    reset();
                    onSuccess?.();
                },
            });
        }
    };

    return (
        <form onSubmit={submit} className="space-y-6">
            <div className="grid gap-4">
                {/* Name Field (English) */}
                <div className="space-y-2">
                    <Label htmlFor="name">{t('categories.category_name')} *</Label>
                    <Input
                        id="name"
                        type="text"
                        placeholder={t('categories.category_name_placeholder')}
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        aria-invalid={!!errors.name}
                        disabled={processing}
                    />
                    <InputError message={errors.name} />
                </div>

                {/* Name Field (Arabic) */}
                <div className="space-y-2">
                    <Label htmlFor="name_ar">{t('categories.category_name_ar')}</Label>
                    <div className="flex gap-2">
                        <Input
                            id="name_ar"
                            type="text"
                            dir="rtl"
                            placeholder={t('categories.category_name_ar_placeholder')}
                            value={data.name_ar}
                            onChange={(e) => setData('name_ar', e.target.value)}
                            aria-invalid={!!errors.name_ar}
                            disabled={processing}
                        />
                        <ArabicKeyboard
                            onKeyPress={(char) => setData('name_ar', data.name_ar + char)}
                            onBackspace={() => setData('name_ar', data.name_ar.slice(0, -1))}
                            disabled={processing}
                        />
                    </div>
                    <InputError message={errors.name_ar} />
                </div>

                {/* Name Field (French) */}
                <div className="space-y-2">
                    <Label htmlFor="name_fr">{t('categories.category_name_fr')}</Label>
                    <Input
                        id="name_fr"
                        type="text"
                        placeholder={t('categories.category_name_fr_placeholder')}
                        value={data.name_fr}
                        onChange={(e) => setData('name_fr', e.target.value)}
                        aria-invalid={!!errors.name_fr}
                        disabled={processing}
                    />
                    <InputError message={errors.name_fr} />
                </div>

                {/* Icon Field */}
                <div className="space-y-2">
                    <Label htmlFor="icon">{t('categories.icon')}</Label>
                    <Input
                        id="icon"
                        type="text"
                        placeholder={t('categories.icon_placeholder')}
                        value={data.icon}
                        onChange={(e) => setData('icon', e.target.value)}
                        aria-invalid={!!errors.icon}
                        disabled={processing}
                    />
                    <InputError message={errors.icon} />
                    <p className="text-muted-foreground text-xs">
                        {t('categories.icon_help')}
                    </p>
                </div>
            </div>

            <div className="flex justify-end">
                <Button type="submit" disabled={processing}>
                    {processing && <Loader2 className="me-2 h-4 w-4 animate-spin" />}
                    {processing ? t('common.saving') : isEditing ? t('common.save') : t('categories.save_category')}
                </Button>
            </div>
        </form>
    );
}
