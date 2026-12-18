import { validateForm } from './formValidation';

const subjects = {
  homepage: 'Homepage Enquiry',
  contact: 'Contact Enquiry',
  appointment: 'Appointment Request',
  subscribe: 'Newsletter Subscription Request',
};

const fail = (status, error = 'Unable to send right now. Please try again later.') =>
  Response.json({ ok: false, error }, { status });

async function readBody(request) {
  const reader = request.body.getReader();
  const decoder = new TextDecoder('utf-8', { fatal: true });
  let text = '';
  let size = 0;
  while (true) {
    const { value, done } = await reader.read();
    if (done) return JSON.parse(text + decoder.decode());
    size += value.byteLength;
    if (size > 8192) {
      await reader.cancel();
      throw new RangeError();
    }
    text += decoder.decode(value, { stream: true });
  }
}

// Free Web3Forms submissions must originate in the browser. Only return
// approved fields. In particular, never forward clinical free text.
export async function handle(request, type) {
  const origin = request.headers.get('origin');
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== request.headers.get('host') ||
      request.headers.get('sec-fetch-site') === 'cross-site') return fail(403);
  if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') return fail(415);
  let data;
  try {
    data = await readBody(request);
  } catch (error) {
    return fail(error instanceof RangeError ? 413 : 400);
  }
  const error = validateForm(type, data);
  if (error) return fail(400, error);
  if (!process.env.WEB3FORMS_ACCESS_KEY) return fail(503);

  const source = type === 'contact' && data.source === 'homepage' ? 'homepage' : type;
  const payload = {
    subject: 'GastroWorld Clinic - New ' + subjects[source],
    from_name: 'GastroWorld Clinic Website',
    'Form Source': subjects[source],
    email: data.email.trim(),
    botcheck: false,
  };
  if (data.name) payload[type === 'appointment' ? 'Patient Name' : 'Name'] = data.name.trim();
  if (data.phone?.trim()) payload.Phone = data.phone.trim();
  if (type === 'appointment') {
    payload['Preferred Date'] = data.date;
    if (data.hours) payload['Preferred Time'] = data.hours + ':' + data.minutes.padStart(2, '0') + ' ' + data.ampm;
  }
  return Response.json({ ok: true, payload }, { headers: { 'Cache-Control': 'no-store' } });
}
