import stats from '../data/stats.json';

export default function StatsBand() {
  return (
    <section className="bg-brand py-10 text-white">
      <div className="wrap-wide grid gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="border-l border-white/20 pl-8 md:pl-11">
            <span className="mb-4 flex h-[100px] w-[100px] items-center justify-center bg-white/10">
              <span className={`${s.icon} text-[52px]`} aria-hidden="true" />
            </span>
            <p className="font-heading text-[48px] font-bold leading-none">{s.value}<span className="ml-1 text-[36px]">{s.suffix}</span></p>
            <p className="mt-2 font-heading text-[14px] font-bold uppercase">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
