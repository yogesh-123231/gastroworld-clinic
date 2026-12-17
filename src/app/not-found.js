import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="py-28 text-center">
      <h1 className="text-[56px]">404</h1>
      <p className="mb-6">The page you are looking for could not be found.</p>
      <Link href="/" className="btn">Back to Home</Link>
    </div>
  );
}
