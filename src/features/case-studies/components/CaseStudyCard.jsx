import Image from 'next/image';
import Link from 'next/link';

export default function CaseStudyCard({ title, category, image, href }) {
  return (
    <Link href={href} className="case-card relative block overflow-hidden rounded-[3px]">
      <Image src={image} alt={title} width={600} height={600} className="aspect-square h-auto w-full object-cover" />
      <span aria-hidden="true" className="absolute inset-0 bg-body opacity-0" />
      <span aria-hidden="true" className="case-plus absolute right-[30px] top-[30px] grid h-[60px] w-[60px] place-items-center opacity-0">
        <span className="ion-plus-round grid h-[54px] w-[54px] place-items-center rounded-[3px] bg-link text-white hover:bg-ink" />
      </span>
      <div className="absolute inset-x-[30px] -bottom-[15px] bg-white opacity-0">
        <p className="font-heading text-[14px] uppercase text-link">{category}</p>
        <h3 className="text-[20px] hover:text-link">{title}</h3>
      </div>
    </Link>
  );
}
