'use client';
import { useState } from 'react';
import useFormSubmit from '@/shared/hooks/useFormSubmit';
import { FormStatus, Honeypot } from '@/shared/components/ui/FormParts';

export default function ContactForm({ source = 'contact' }) {
  const { status, onSubmit, sending } = useFormSubmit('contact', source);
  const [length, setLength] = useState(0);
  return (
    <form method="post" aria-busy={sending} onSubmit={onSubmit} onReset={() => setLength(0)} className="space-y-3 text-center text-head">
      <Honeypot />
      <p className="text-sm text-muted">Only your contact details are emailed for follow-up. Subject and message are excluded. Please leave out medical details.</p>
      <label className="block">First Name *<input className="field mt-1" name="name" maxLength={120} placeholder="E.g. John" required /></label>
      <label className="block">Email Address *<input className="field mt-1" name="email" maxLength={254} type="email" placeholder="E.g. john@doe.com" required /></label>
      <label className="block">Phone Number<input className="field mt-1" name="phone" maxLength={40} type="tel" placeholder="E.g. +1 3004005000" /></label>
      <label className="block">Subject<input className="field mt-1" name="subject" maxLength={160} /></label>
      <label className="block">Message <span className="text-muted">{length} / 180</span>
        <textarea className="field mt-1" name="message" rows={2} maxLength={180} placeholder="Enter your message..." onChange={(e) => setLength(e.target.value.length)} required />
      </label>
      <button className="btn !normal-case" disabled={sending}>{sending ? 'Sending...' : 'Send Message'}</button>
      <FormStatus status={status} />
    </form>
  );
}
