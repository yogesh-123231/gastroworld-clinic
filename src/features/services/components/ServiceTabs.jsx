'use client';
import { useState } from 'react';
import Image from 'next/image';
import Button from '@/shared/components/ui/Button';

export default function ServiceTabs({ tabs }) {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div role="tablist" className="flex flex-col justify-center md:flex-row md:flex-wrap md:border-b border-[#dee2e6]">
        {tabs.map((tab, i) => (
          <button key={tab.label} id={`tab-${i}`} role="tab" type="button" aria-selected={active === i} aria-controls={`panel-${i}`} onClick={() => setActive(i)}
            className={`flex items-center gap-2 border-b max-md:w-full max-md:justify-center max-md:text-center max-md:border-[#dee2e6] md:-mb-px md:border px-5 py-3 ${active === i ? 'md:border-[#dee2e6] md:border-b-white text-brand' : 'md:border-transparent text-link'}`}>
            <span className={tab.icon} aria-hidden="true" />{tab.label}
          </button>
        ))}
      </div>
      {tabs.map((tab, i) => (
        <div key={tab.label} id={`panel-${i}`} role="tabpanel" aria-labelledby={`tab-${i}`} hidden={active !== i} className="pt-6 md:pt-10">
          <div className="grid items-center gap-6 md:gap-10 lg:grid-cols-2">
            {tab.image && <Image src={tab.image} alt={tab.title} width={800} height={800} className={`h-auto w-full rounded-[3px] ${tab.reverse ? 'lg:order-2' : ''}`} />}
            <div>
              <h3 className="max-md:text-center mb-4 text-[26px]">{tab.title}</h3>
              <div className="rich max-md:px-2" dangerouslySetInnerHTML={{ __html: tab.html }} />
              {tab.href && <Button href={tab.href} className="mt-4">Read More</Button>}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
