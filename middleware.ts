import { geolocation, next, rewrite } from '@vercel/functions';

export const config = {
  matcher: ['/', '/privacidad', '/privacidad/', '/terminos', '/terminos/'],
};

const ES_REWRITES: Record<string, string> = {
  '/': '/es/',
  '/privacidad': '/es/privacidad/',
  '/privacidad/': '/es/privacidad/',
  '/terminos': '/es/terminos/',
  '/terminos/': '/es/terminos/',
};

export default function middleware(request: Request) {
  const url = new URL(request.url);
  const target = ES_REWRITES[url.pathname];

  if (!target) {
    return next();
  }

  const { country } = geolocation(request);

  if (country === 'ES') {
    return rewrite(new URL(target, request.url));
  }

  return next();
}
