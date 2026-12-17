import Link from 'next/link';

export default function Button({ href, children, className = '' }) {
  return (
    <Link href={href} className={`btn ${className}`}>
      {children} <span className="ion-plus-round text-[11px]" aria-hidden="true" />
    </Link>
  );
}
