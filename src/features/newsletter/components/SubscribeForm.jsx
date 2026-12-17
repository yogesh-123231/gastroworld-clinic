'use client';
import useFormSubmit from '@/shared/hooks/useFormSubmit';
import { FormStatus, Honeypot } from '@/shared/components/ui/FormParts';

export default function SubscribeForm() {
  const { status, onSubmit, sending } = useFormSubmit('/api/subscribe/');
  return (
    <form onSubmit={onSubmit} className="space-y-2">
      <Honeypot />
      <label htmlFor="subscribe-email" className="block">Email Address <span className="text-brand">*</span></label>
      <div className="flex rounded-full border border-[#32325d] bg-white p-1">
        <input id="subscribe-email" type="email" name="email" required placeholder="Email Address" className="min-w-0 flex-1 bg-transparent px-4 text-[14px] outline-none" />
        <button disabled={sending} aria-label="Subscribe" className="h-10 w-10 shrink-0 rounded-full bg-brand hover:bg-ink text-white disabled:opacity-60">→</button>
      </div>
      <FormStatus status={status} />
    </form>
  );
}
