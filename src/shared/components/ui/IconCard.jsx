// Bordered card with a centred icon, used for "Why Choose Us" and treatment approaches.
export default function IconCard({ icon, title, text }) {
  return (
    <div className="h-full bg-white px-6 py-7 text-center shadow-card">
      <span className={`${icon} mb-3 block text-[46px] leading-none text-brand`} aria-hidden="true" />
      <h3 className="mb-4 text-[18px] text-brand">{title}</h3>
      <p>{text}</p>
    </div>
  );
}
