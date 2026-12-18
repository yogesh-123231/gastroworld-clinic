import Button from './Button';

export default function CtaBand({ title, button, href = '/appointments/' }) {
  return (
    <section className="bg-slate py-10 md:py-16">
      <div className="wrap flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
        <h2 className="max-w-2xl text-[24px] leading-relaxed text-white md:text-[30px]">{title}</h2>
        {button && <Button href={href} className="shrink-0">{button}</Button>}
      </div>
    </section>
  );
}
