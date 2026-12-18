export default function SectionHeading({ eyebrow, title, text = [], center = false, tone = 'red', as: Tag = 'h2', className = '' }) {
  const tones = { red: 'bg-[#FEEFF1]', blue: 'bg-[#D3E9FB]' };
  return (
    <div className={`${center ? 'mx-auto max-w-3xl text-center' : 'max-md:text-center'} ${className}`}>
      {eyebrow && <span className={`mb-4 inline-block rounded-[3px] px-2 py-1 font-heading text-[14px] font-bold uppercase leading-tight text-brand ${tones[tone]}`}>{eyebrow}</span>}
      {title && <Tag className="mb-4 text-[26px] md:text-[30px]">{title}</Tag>}
      {text.map((t) => <p key={t} className={`mb-4 ${center ? '' : 'max-md:text-left'}`}>{t}</p>)}
    </div>
  );
}
