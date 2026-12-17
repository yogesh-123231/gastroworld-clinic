import { SERVICES } from '@/features/services';
import { SITE } from '@/shared/config/site';

const PAGES = ['', 'about-us', 'dr-manoj-kolhe', 'case-studies', 'portfolio/timely-intervention-2', 'blogs', 'faq', 'contact-us', 'appointments'];

export default function sitemap() {
  return [...PAGES, ...Object.keys(SERVICES)].map((p) => ({ url: `${SITE.url}/${p}${p ? '/' : ''}` }));
}
