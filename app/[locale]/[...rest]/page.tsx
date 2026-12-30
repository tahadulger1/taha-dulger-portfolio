import {setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {use} from 'react';

/** Bilinmeyen adresler Next.js'in İngilizce sayfası yerine kendi 404 sayfamıza düşsün. */
export default function UnknownPage({params}: {params: Promise<{locale: string}>}) {
  const {locale} = use(params);
  setRequestLocale(locale);
  notFound();
}
