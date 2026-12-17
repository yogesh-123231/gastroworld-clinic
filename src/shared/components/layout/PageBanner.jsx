import Link from 'next/link';

export default function PageBanner({ title, parent }) {
  return (
    <div className="bg-band py-14 md:py-24">
      <div className="wrap">
        <h1 className="mb-6 text-[32px] md:text-[44px]">{title}</h1>
        <nav aria-label="Breadcrumb" className="rounded-[3px] bg-[#E9ECEF] px-5 py-3 text-[14px]">
          <Link href="/" className="text-link">Home</Link>
          {parent && <> / <Link href={parent.href} className="text-link">{parent.label}</Link></>} / <span>{title}</span>
        </nav>
      </div>
    </div>
  );
}
