import { handle } from '@/shared/lib/mail';

export const POST = (request) => handle(request, { required: ['name', 'email', 'message'], subject: 'Website contact form' });
