'use client';
import { useState } from 'react';
import useFormSubmit from '@/shared/hooks/useFormSubmit';
import { FormStatus, Honeypot } from '@/shared/components/ui/FormParts';

export default function ContactForm() {
  const { status, onSubmit, sending } = useFormSubmit('/api/contact/');
  const [length, setLength] = useState(0);
  return (
    <form onSubmit={onSubmit} onReset={() => setLength(0)} className="space-y-3 text-center text-head">
      <Honeypot />
      <label className="block">First Name *<input className="field mt-1" name="name" placeholder="E.g. John" required /></label>
      <label className="block">Email Address *<input className="field mt-1" name="email" type="email" placeholder="E.g. john@doe.com" required /></label>
      <label className="block">Phone Number<input className="field mt-1" name="phone" type="tel" placeholder="E.g. +1 3004005000" /></label>
      <label className="block">Subject<input className="field mt-1" name="subject" /></label>
      <label className="block">Message <span className="text-muted">{length} / 180</span>
        <textarea className="field mt-1" name="message" rows={2} maxLength={180} placeholder="Enter your message..." onChange={(e) => setLength(e.target.value.length)} required />
      </label>
      <button className="btn !normal-case" disabled={sending}>Send Message</button>
      <FormStatus status={status} />
    </form>
  );
}
