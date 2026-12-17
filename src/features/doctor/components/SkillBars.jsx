export default function SkillBars({ skills }) {
  return (
    <div className="mt-6 space-y-5">
      {skills.map((s) => (
        <div key={s.label}>
          <p className="mb-1 text-head">{s.label} {s.value}%</p>
          <div className="h-3 bg-[#7FCBEA]"><div className="h-full bg-brand/70" style={{ width: `${s.value}%` }} /></div>
        </div>
      ))}
    </div>
  );
}
