import data from '../data/list.json';
import CaseStudyCard from './CaseStudyCard';

export default function CaseStudyGrid() {
  return (
    <div className="grid gap-5 md:gap-8 md:grid-cols-2 lg:grid-cols-4">
      {data.items.map((item) => <CaseStudyCard key={item.href} {...item} />)}
    </div>
  );
}
