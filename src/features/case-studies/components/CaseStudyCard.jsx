import Image from 'next/image';
import Link from 'next/link';

export default function CaseStudyCard({ title, category, image, href }) {
  return (
    <Link href={href} className="group block">
      <div className="overflow-hidden"><Image src={image} alt={title} width={600} height={600} className="aspect-square h-auto w-full object-cover transition group-hover:scale-105" /></div>
      <p className="mt-3 font-heading text-[14px] text-link">{category}</p>
      <h3 className="text-[20px]">{title}</h3>
    </Link>
  );
}
