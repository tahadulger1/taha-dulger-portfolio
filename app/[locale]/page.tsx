import {useTranslations} from 'next-intl';
import {setRequestLocale} from 'next-intl/server';
import {use} from 'react';
import CafeScreen from '@/components/CafeScreen';
import ModeGate from '@/components/ModeGate';
import RetroPage from '@/components/retro/RetroPage';
import type {Locale} from '@/content';
import {modeScript} from '@/lib/mode';

export default function Home({params}: {params: Promise<{locale: string}>}) {
  const locale = use(params).locale as Locale;
  setRequestLocale(locale);
  const t = useTranslations('Cafe');

  return (
    <>
      <script dangerouslySetInnerHTML={{__html: modeScript}} />
      <ModeGate locale={locale} cafe={<CafeScreen />} skipLabel={t('skip')}>
        <RetroPage />
      </ModeGate>
    </>
  );
}
