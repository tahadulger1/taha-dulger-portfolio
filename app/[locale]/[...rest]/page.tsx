import {setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';

/** Bilinmeyen adresler Next.js'in İngilizce sayfası yerine kendi 404 sayfamıza düşsün. */
export default function UnknownPage({params: {locale}}: {params: {locale: string}}) {
  setRequestLocale(locale);
  notFound();
}
