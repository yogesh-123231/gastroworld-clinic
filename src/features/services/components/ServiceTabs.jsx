'use client';
import { useState } from 'react';
import Image from 'next/image';
import Button from '@/shared/components/ui/Button';

export default function ServiceTabs({ tabs }) {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div role="tablist" className="flex flex-wrap justify-center border-b border-[#dee2e6]">
        {tabs.map((tab, i) => (
          <button key={tab.label} id={`tab-${i}`} role="tab" type="button" aria-selected={active === i} aria-controls={`panel-${i}`} onClick={() => setActive(i)}
            className={`-mb-px flex items-center gap-2 border px-5 py-3 ${active === i ? 'border-[#dee2e6] border-b-white text-brand' : 'border-transparent text-link'}`}>
            <span className={tab.icon} aria-hidden="true" />{tab.label}
          </button>
        ))}
      </div>
      {tabs.map((tab, i) => (
        <div key={tab.label} id={`panel-${i}`} role="tabpanel" aria-labelledby={`tab-${i}`} hidden={active !== i} className="pt-10">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            {tab.image && <Image src={tab.image} alt={tab.title} width={800} height={800} className={`h-auto w-full rounded-[3px] ${tab.reverse ? 'lg:order-2' : ''}`} />}
            <div>
              <h3 className="mb-4 text-[26px]">{tab.title}</h3>
              <div className="rich" dangerouslySetInnerHTML={{ __html: tab.html }} />
              {tab.href && <Button href={tab.href} className="mt-4">Read More</Button>}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
