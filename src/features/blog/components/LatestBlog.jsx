import SectionHeading from '@/shared/components/ui/SectionHeading';

// The live site shows only the heading because no posts are published yet.
export default function LatestBlog({ heading }) {
  return (
    <section className="pb-6 pt-8 md:pt-12">
      <div className="wrap"><SectionHeading {...heading} center /></div>
    </section>
  );
}
