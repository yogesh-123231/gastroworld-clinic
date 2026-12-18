import { useRef, useState } from 'react';
import { validateForm } from '@/shared/lib/formValidation';

const success = {
  contact: 'Thank you! Your contact request has been sent. The clinic will follow up with you.',
  appointment: 'Your appointment request has been submitted. Our team will contact you shortly.',
  subscribe: 'Thank you! Your subscription request has been received.',
};

async function post(url, data) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data),
      signal: controller.signal,
      redirect: 'error',
    });
    if (!response.ok) throw new Error(response.status === 429 ? 'rate-limit' : 'failed');
    return await response.json();
  } finally {
    clearTimeout(timer);
  }
}

export default function useFormSubmit(type, source) {
  const [status, setStatus] = useState({ state: 'idle', message: '' });
  const busy = useRef(false);

  async function onSubmit(event) {
    event.preventDefault();
    if (busy.current) return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    if (source) data.source = source;
    const error = validateForm(type, data);
    if (error) return setStatus({ state: 'error', message: error });

    busy.current = true;
    setStatus({ state: 'loading', message: 'Sending...' });
    try {
      const key = process.env.WEB3FORMS_ACCESS_KEY;
      if (!key) throw new Error('unconfigured');
      const result = await post('/api/' + type + '/', data);
      if (result.ok !== true || !result.payload) throw new Error('invalid');
      const receipt = await post('https://api.web3forms.com/submit', { ...result.payload, access_key: key });
      if (receipt.success !== true) throw new Error('failed');
      form.reset();
      setStatus({ state: 'ok', message: success[type] });
    } catch (error) {
      setStatus({ state: 'error', message: error.message === 'rate-limit'
        ? 'Too many requests. Please wait a few minutes before trying again.'
        : 'Unable to send right now. Please try again or call the clinic.' });
    } finally {
      busy.current = false;
    }
  }

  return { status, onSubmit, sending: status.state === 'loading' };
}
