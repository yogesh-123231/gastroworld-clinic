'use client';
import Link from 'next/link'; import Image from 'next/image'; import { usePathname, useRouter } from 'next/navigation';
import { useState, useRef, useEffect } from 'react';
import { NAV } from '@/shared/config/navigation';

const Chevron = ({ open }) => (<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" className={`transition-transform ${open ? 'rotate-180' : ''}`}><path d="M1 3.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.3" /></svg>);
const linkCls = 'font-heading font-semibold text-[14px] uppercase leading-none';
const isActive = (path, href) => (href === '/' ? path === '/' : path.startsWith(href));

// Top-level item. Submenu opens on hover, click of the chevron, or keyboard focus.
function Top({ it, path }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const active = isActive(path, it.href);
  useEffect(() => { setOpen(false); }, [path]);
  if (!it.children) return <li><Link href={it.href} className={`${linkCls} block px-[10px] py-2 ${active ? 'text-link' : 'text-ink hover:text-link'}`}>{it.label}</Link></li>;
  const wide = it.children.some((c) => c.children);
  return (
    <li ref={ref} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)} onBlur={(e) => { if (!ref.current.contains(e.relatedTarget)) setOpen(false); }}
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <div className="flex items-center">
        <Link href={it.href} className={`${linkCls} block pl-[10px] py-2 ${active ? 'text-link' : 'text-ink hover:text-link'}`}>{it.label}</Link>
        <button type="button" aria-label={`Toggle ${it.label} menu`} aria-expanded={open} onClick={() => setOpen(!open)} className="px-2 py-2 text-ink"><Chevron open={open} /></button>
      </div>
      <div className={`${open ? 'block' : 'hidden'} absolute top-full z-50 pt-3 ${wide ? 'right-0' : 'left-0'}`}>
        <ul className={`bg-white shadow-card rounded-[3px] py-3 ${wide ? 'w-[min(640px,calc(100vw-32px))] grid grid-cols-2 gap-x-6 px-5' : 'w-[240px]'} max-h-[calc(100vh-110px)] overflow-auto`}>
          {it.children.map((c) => (
            <li key={c.href} className={wide ? 'mb-3' : ''}>
              <Link href={c.href} className={`block px-2 py-1.5 font-heading font-semibold text-[14px] ${isActive(path, c.href) && !c.children ? 'text-link' : 'text-ink hover:text-link'}`}>{c.label}</Link>
              {c.children && <ul className="border-l border-[#eee] ml-2">{c.children.map((g) => (
                <li key={g.href}><Link href={g.href} className={`block pl-3 pr-2 py-1 text-[13px] font-body ${isActive(path, g.href) ? 'text-link' : 'text-body hover:text-link'}`}>{g.label}</Link></li>))}</ul>}
            </li>))}
        </ul>
      </div>
    </li>
  );
}
function Drawer({ path, close }) {
  const [openKey, setOpenKey] = useState(null);
  return (
    <nav aria-label="Mobile" className="lg:hidden absolute left-0 top-full w-full bg-white shadow-card max-h-[calc(100vh-90px)] overflow-auto border-t border-[#eee]">
      <ul className="px-4 py-2">
        {NAV.map((it) => (
          <li key={it.href} className="border-b border-[#f0f0f0]">
            <div className="flex items-center justify-between">
              <Link href={it.href} onClick={close} className={`${linkCls} block py-4 flex-1 ${isActive(path, it.href) ? 'text-link' : 'text-ink'}`}>{it.label}</Link>
              {it.children && <button aria-label={`Toggle ${it.label}`} aria-expanded={openKey === it.href} className="p-3" onClick={() => setOpenKey(openKey === it.href ? null : it.href)}><Chevron open={openKey === it.href} /></button>}
            </div>
            {it.children && openKey === it.href && (
              <ul className="pb-2 pl-3">{it.children.map((c) => (
                <li key={c.href}><Link href={c.href} onClick={close} className="block py-2 font-heading font-semibold text-[14px] text-ink">{c.label}</Link>
                  {c.children && <ul className="pl-3 border-l border-[#eee]">{c.children.map((g) => <li key={g.href}><Link href={g.href} onClick={close} className="block py-1.5 text-[13px] text-body">{g.label}</Link></li>)}</ul>}
                </li>))}</ul>)}
          </li>))}
      </ul>
      <div className="px-4 pb-4"><Link href="/appointments/" onClick={close} className="btn !bg-link w-full text-center">Make Appointment</Link></div>
    </nav>
  );
}
export default function Header() {
  const path = usePathname() || '/'; const router = useRouter();
  const [drawer, setDrawer] = useState(false); const [search, setSearch] = useState(false); const [q, setQ] = useState('');
  useEffect(() => { setDrawer(false); setSearch(false); }, [path]);
  const onSearch = (e) => { e.preventDefault(); if (q.trim()) router.push(`/search/?q=${encodeURIComponent(q.trim())}`); };
  return (
    <header className="bg-white relative z-40 h-[90px]">
      <div className="mx-auto max-w-wide px-[15px] h-full flex items-center justify-between gap-4">
        <Link href="/" className="shrink-0"><Image src="/images/brand/logo.webp" alt="Gastroworld Clinic – Gut Liver Clinic & Endoscopy Center" width={210} height={49} style={{ width: 210, height: 'auto' }} priority /></Link>
        <nav aria-label="Main" className="hidden lg:block ml-auto"><ul className="flex items-center">{NAV.map((it) => <Top key={it.href} it={it} path={path} />)}</ul></nav>
        <div className="flex items-center gap-3 lg:gap-5">
          <button type="button" aria-label="Search" aria-expanded={search} onClick={() => setSearch(!search)} className="text-ink p-1">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg></button>
          <Link href="/appointments/" className="hidden xl:inline-flex items-center gap-3 bg-link text-white font-heading font-semibold text-[14px] uppercase px-[30px] h-[52px] rounded-[3px]">Make Appointment <span className="text-[20px] leading-none">+</span></Link>
          <button type="button" aria-label="Menu" aria-expanded={drawer} className="lg:hidden p-1 text-ink" onClick={() => setDrawer(!drawer)}>
            <svg width="26" height="26" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" fill="none">{drawer ? <path d="M5 5l14 14M19 5L5 19" /> : <path d="M3 6h18M3 12h18M3 18h18" />}</svg></button>
        </div>
      </div>
      {search && (<form onSubmit={onSearch} role="search" className="absolute left-0 top-full w-full bg-white shadow-card py-4 z-50"><div className="mx-auto max-w-wrap px-4 flex gap-2">
        <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search..." aria-label="Search" className="flex-1 border border-[#ddd] rounded-[3px] px-4 py-3 text-[14px]" /><button className="btn">Search</button></div></form>)}
      {drawer && <Drawer path={path} close={() => setDrawer(false)} />}
    </header>
  );
}
