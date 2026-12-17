'use client';
import { useState } from 'react';

export default function Accordion({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div>
      {items.map((item, i) => (
        <div key={item.q} className="border-b border-[#eee]">
          <h3>
            <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)} className={`flex w-full items-center justify-between gap-4 py-4 text-left text-[18px] ${open === i ? 'text-brand' : 'text-ink'}`}>
              {item.q}
              <span aria-hidden="true">{open === i ? '−' : '+'}</span>
            </button>
          </h3>
          {open === i && <div className="rich pb-2" dangerouslySetInnerHTML={{ __html: item.a }} />}
        </div>
      ))}
    </div>
  );
}
