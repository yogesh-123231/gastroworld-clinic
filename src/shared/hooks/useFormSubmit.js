import { useState } from 'react';

// Posts a form to an API route. Success is shown only when the server confirms the mail was sent.
export default function useFormSubmit(url) {
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  async function onSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus({ state: 'loading', message: '' });
    try {
      const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        form.reset();
        setStatus({ state: 'ok', message: 'Thank you. Your message has been sent.' });
      } else {
        setStatus({ state: 'error', message: json.error || 'Message could not be sent. Please call us instead.' });
      }
    } catch {
      setStatus({ state: 'error', message: 'Message could not be sent. Please try again or call us.' });
    }
  }

  return { status, onSubmit, sending: status.state === 'loading' };
}
