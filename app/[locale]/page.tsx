import {setRequestLocale} from 'next-intl/server';
import RetroPage from '@/components/retro/RetroPage';

export default function Home({params: {locale}}: {params: {locale: string}}) {
  setRequestLocale(locale);
  return <RetroPage />;
}
