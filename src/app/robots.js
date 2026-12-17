import { SITE } from '@/shared/config/site';

export default function robots() {
  return { rules: { userAgent: '*', allow: '/' }, sitemap: `${SITE.url}/sitemap.xml` };
}
