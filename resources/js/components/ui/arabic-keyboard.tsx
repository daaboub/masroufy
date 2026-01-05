import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Keyboard } from 'lucide-react';
import { useState } from 'react';

interface ArabicKeyboardProps {
    onKeyPress: (char: string) => void;
    onBackspace: () => void;
    disabled?: boolean;
}

const arabicKeys = [
    // Row 1
    ['ض', 'ص', 'ث', 'ق', 'ف', 'غ', 'ع', 'ه', 'خ', 'ح', 'ج', 'د'],
    // Row 2
    ['ش', 'س', 'ي', 'ب', 'ل', 'ا', 'ت', 'ن', 'م', 'ك', 'ط'],
    // Row 3
    ['ئ', 'ء', 'ؤ', 'ر', 'لا', 'ى', 'ة', 'و', 'ز', 'ظ'],
    // Row 4 - Special characters
    ['آ', 'أ', 'إ', 'ذ', ' ', '،', '.'],
];

export default function ArabicKeyboard({ onKeyPress, onBackspace, disabled }: ArabicKeyboardProps) {
    const [isOpen, setIsOpen] = useState(false);

    const handleKeyClick = (char: string) => {
        onKeyPress(char);
    };

    return (
        <Popover open={isOpen} onOpenChange={setIsOpen}>
            <PopoverTrigger asChild>
                <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    className="shrink-0"
                    disabled={disabled}
                    title="لوحة مفاتيح عربية"
                >
                    <Keyboard className="h-4 w-4" />
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-2" align="start" side="bottom">
                <div className="flex flex-col gap-1" dir="rtl">
                    {arabicKeys.map((row, rowIndex) => (
                        <div key={rowIndex} className="flex justify-center gap-1">
                            {row.map((key, keyIndex) => (
                                <Button
                                    key={keyIndex}
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    className={`${key === ' ' ? 'w-20' : 'w-8 h-8'} p-0 text-lg font-arabic`}
                                    onClick={() => handleKeyClick(key)}
                                >
                                    {key === ' ' ? '␣' : key}
                                </Button>
                            ))}
                        </div>
                    ))}
                    <div className="flex justify-center gap-1 mt-1">
                        <Button
                            type="button"
                            variant="destructive"
                            size="sm"
                            className="px-4"
                            onClick={onBackspace}
                        >
                            ⌫ حذف
                        </Button>
                    </div>
                </div>
            </PopoverContent>
        </Popover>
    );
}
