import {useTranslations} from 'next-intl';
import Hen from '@/components/desktop/Hen';
import {Link} from '@/i18n/routing';

export default function NotFound() {
  const t = useTranslations('NotFound');
  return (
    <main className="grid min-h-screen place-items-center bg-[#eef3f8] p-6 font-[family-name:var(--font-retro)] text-base leading-relaxed text-[#1b1b2a]">
      <div className="max-w-md border-t-[6px] border-[#000080] bg-white p-8 text-center">
        <Hen className="mx-auto w-36" mood="shocked" />
        <p className="mt-4 font-bold text-[#a00000]">404</p>
        <h1 className="text-2xl font-bold text-[#000080]">{t('title')}</h1>
        <p className="mt-2">{t('text')}</p>
        <p className="mt-4 flex flex-wrap justify-center gap-x-6">
          <Link href="/" className="py-2.5 text-[#0000c8] underline">
            {t('home')}
          </Link>
          <Link href="/cv" className="py-2.5 text-[#0000c8] underline">
            {t('cv')}
          </Link>
        </p>
      </div>
    </main>
  );
}
