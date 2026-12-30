import createMiddleware from 'next-intl/middleware';
import {routing} from './i18n/routing';

export default createMiddleware(routing);

export const config = {
  // Dosya uzantılı yollar, API ve Next.js iç yolları dışında her şey (örn. /cv)
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)']
};
