import { SHOW_BLOG } from '@/shared/config/navigation';
import SectionHeading from '@/shared/components/ui/SectionHeading';

// The live site shows only the heading because no posts are published yet.
export default function LatestBlog({ heading }) {
  if (!SHOW_BLOG) return null;
  return (
    <section className="pb-6 pt-8 md:pt-12">
      <div className="wrap"><SectionHeading {...heading} center /></div>
    </section>
  );
}
