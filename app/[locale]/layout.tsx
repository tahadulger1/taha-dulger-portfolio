import type {Metadata, Viewport} from 'next';
import {NextIntlClientProvider} from 'next-intl';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {use} from 'react';
import {profile, type Locale} from '@/content';
import {routing} from '@/i18n/routing';
import '../globals.css';

type Props = {children: React.ReactNode; params: Promise<{locale: string}>};

const isLocale = (value: string): value is Locale => (routing.locales as readonly string[]).includes(value);

export function generateStaticParams() {
  return routing.locales.map((locale) => ({locale}));
}

export const viewport: Viewport = {themeColor: '#4fa8f5'};

export async function generateMetadata({params}: Omit<Props, 'children'>): Promise<Metadata> {
  const {locale} = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({locale, namespace: 'Meta'});
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

  return {
    metadataBase: new URL(host ? `https://${host}` : 'http://localhost:3000'),
    title: t('title'),
    description: profile.summary[locale],
    alternates: {
      canonical: locale === routing.defaultLocale ? '/' : `/${locale}`,
      languages: {tr: '/', en: '/en'}
    }
  };
}

export default function LocaleLayout({children, params}: Props) {
  const {locale} = use(params);
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);

  return (
    // data-scroll-behavior: sayfa değişirken yumuşak kaydırma devre dışı kalır
    <html lang={locale} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        {/* Metinler sunucuda çizilir; tarayıcıya yalnızca dil bilgisi gider. */}
        <NextIntlClientProvider locale={locale} messages={null}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
