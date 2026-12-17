// Bordered card with a centred icon, used for "Why Choose Us" and treatment approaches.
export default function IconCard({ icon, title, text, whyChooseUs = false }) {
  const cardStyle = whyChooseUs
    ? 'border border-transparent px-[calc(1.5rem-1px)] py-[calc(1.75rem-1px)] transition-[background-color,border-color,border-radius,box-shadow] duration-300 ease-[ease] hover:bg-band hover:border-brand hover:rounded-[2px] hover:shadow-[0_0_2px_rgba(0,0,0,0.5)]'
    : 'group px-6 py-7';

  return (
    <div className={`h-full bg-white text-center shadow-card ${cardStyle}`}>
      <span className={`${icon} mx-auto mb-3 block w-fit transition-transform duration-300 hover:scale-110 text-[46px] leading-none text-brand`} aria-hidden="true" />
      <h3 className="group-hover:text-[#6EC1E4] mb-4 text-[18px] text-brand">{title}</h3>
      <p>{text}</p>
    </div>
  );
}
