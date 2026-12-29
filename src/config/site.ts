export const SITE = {
  name: 'Wagner Caetano',
  title: 'Wagner Caetano - Senior Software Engineer',
  jobTitle: 'Senior Software Engineer',
  description:
    'Senior Software Engineer at CI&T focused on Java backends, high-traffic BFFs and performance. Portfolio, open source projects, studies and technical blog.',
  locale: 'en_US',
  defaultImage: '/og-image.jpg',
  defaultImageAlt: 'Wagner Caetano, Senior Software Engineer: portfolio and technical blog',
  sameAs: [
    'https://github.com/WagnerCaetano',
    'https://www.linkedin.com/in/wagner-caetano/',
  ],
  /**
   * Google Search Console "HTML tag" verification token (the `content` value only).
   * It is public by design. While empty, no verification tag is rendered.
   */
  googleSiteVerification: '',
};

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/**
 * Site-relative path -> path including the configured `base`, if any.
 * Page URLs get a trailing slash: the host redirects the slashless form.
 */
export function withBase(path = '/'): string {
  const [, pathname, suffix] = path.match(/^([^?#]*)(.*)$/)!;
  const normalized = `/${pathname.replace(/^\/+/, '')}`;
  const isFile = /\.[a-z0-9]+$/i.test(normalized);
  const slashed = isFile || normalized.endsWith('/') ? normalized : `${normalized}/`;
  return `${base}${slashed}${suffix}`;
}

/** Site-relative path -> absolute URL. Absolute URLs pass through unchanged. */
export function absoluteURL(path: string, site: URL | undefined): string {
  return /^https?:\/\//.test(path) ? path : new URL(withBase(path), site).href;
}
