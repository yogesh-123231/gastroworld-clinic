import { handle } from '@/shared/lib/mail';

export const POST = (request) => handle(request, { required: ['name', 'email', 'phone', 'date'], subject: 'Appointment request' });
