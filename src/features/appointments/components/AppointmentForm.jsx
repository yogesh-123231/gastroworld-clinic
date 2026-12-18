'use client';
import useFormSubmit from '@/shared/hooks/useFormSubmit';
import { FormStatus, Honeypot } from '@/shared/components/ui/FormParts';

export default function AppointmentForm() {
  const { status, onSubmit, sending } = useFormSubmit('appointment');
  return (
    <form method="post" aria-busy={sending} onSubmit={onSubmit} className="space-y-4 text-head">
      <Honeypot />
      <p className="text-sm text-muted">Only your contact details and requested date and time are emailed. Please leave out medical details.</p>
      <label className="block">Patient Name<input className="field" name="name" maxLength={120} placeholder="E.g. John Doe" required /></label>
      <label className="block">Email Address<input className="field" name="email" maxLength={254} type="email" placeholder="E.g. john@doe.com" required /></label>
      <label className="block">Phone Number<input className="field" name="phone" maxLength={40} type="tel" placeholder="E.g. +1 300 400 5000" required /></label>
      <fieldset>
        <legend>Is This Your first Visit To Our Clinic</legend>
        <label className="mr-6"><input type="radio" name="firstVisit" value="Yes" /> Yes</label>
        <label><input type="radio" name="firstVisit" value="No" /> No</label>
      </fieldset>
      <label className="block">Appointment Date *<input className="field" type="date" name="date" required /></label>
      <fieldset className="grid grid-cols-3 gap-3">
        <legend>Time</legend>
        <label>Hours<input className="field" type="number" min="1" max="12" name="hours" placeholder="E.g. 08" /></label>
        <label>Minutes<input className="field" type="number" min="0" max="59" name="minutes" placeholder="E.g. 00" /></label>
        <label>AM/PM<select className="field" name="ampm"><option>AM</option><option>PM</option></select></label>
      </fieldset>
      <label className="block">Please describe the reason for this visit<textarea className="field" rows={3} name="reason" maxLength={1000} /></label>
      <button className="btn" disabled={sending}>{sending ? 'Sending...' : 'Send Message'}</button>
      <FormStatus status={status} />
    </form>
  );
}
