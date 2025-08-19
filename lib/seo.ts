export const SITE_URL = 'https://www.example.com';

export function canonicalFor(pathname: string): string {
  const path = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `${SITE_URL}${path}`;
}



