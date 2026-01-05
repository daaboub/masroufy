import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { supportedLanguages, type LanguageCode } from '@/i18n';
import { Languages } from 'lucide-react';
import { HTMLAttributes, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

export default function LanguageDropdown({
    className = '',
    ...props
}: HTMLAttributes<HTMLDivElement>) {
    const { i18n } = useTranslation();

    const currentLanguage = supportedLanguages.find(
        (lang) => lang.code === i18n.language
    ) || supportedLanguages[0];

    const changeLanguage = (code: LanguageCode) => {
        i18n.changeLanguage(code);
        
        // Update document direction for RTL languages
        const lang = supportedLanguages.find((l) => l.code === code);
        if (lang) {
            document.documentElement.dir = lang.dir;
            document.documentElement.lang = code;
        }
    };

    // Set initial direction based on current language
    useEffect(() => {
        document.documentElement.dir = currentLanguage.dir;
        document.documentElement.lang = currentLanguage.code;
    }, [currentLanguage]);

    return (
        <div className={className} {...props}>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-9 w-9 rounded-md"
                    >
                        <Languages className="h-5 w-5" />
                        <span className="sr-only">Change language</span>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    {supportedLanguages.map((lang) => (
                        <DropdownMenuItem
                            key={lang.code}
                            onClick={() => changeLanguage(lang.code)}
                            className={
                                i18n.language === lang.code
                                    ? 'bg-accent'
                                    : ''
                            }
                        >
                            <span className="flex items-center gap-2">
                                {lang.nativeName}
                            </span>
                        </DropdownMenuItem>
                    ))}
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    );
}
