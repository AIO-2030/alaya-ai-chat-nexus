import React from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export const LanguageSwitcher: React.FC = () => {
  const { i18n, t } = useTranslation();
  const current = i18n.language.startsWith('zh') ? 'zh' : 'en';

  const onChangeLang = (lng: 'en' | 'zh') => {
    i18n.changeLanguage(lng);
    try {
      localStorage.setItem('lang', lng);
    } catch {}
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="bg-secondary/40 border-border text-foreground hover:bg-secondary/60 backdrop-blur-sm px-3"
        >
          {current === 'zh' ? t('common.langShortZH') : t('common.langShortEN')}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-40 bg-card/95 backdrop-blur-xl border-border">
        <DropdownMenuItem onClick={() => onChangeLang('en')} className="text-foreground hover:bg-secondary/60 py-2">
          {t('common.languageEnglish')}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => onChangeLang('zh')} className="text-foreground hover:bg-secondary/60 py-2">
          {t('common.languageChinese')}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default LanguageSwitcher;
