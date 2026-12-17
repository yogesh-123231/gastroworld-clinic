import { handle } from '@/shared/lib/mail';

export const POST = (request) => handle(request, { required: ['email'], subject: 'Newsletter signup' });
