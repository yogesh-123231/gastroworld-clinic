import AppointmentsPage from '@/features/appointments/components/AppointmentsPage';
import data from '@/features/appointments/data/page.json';
import { toMetadata } from '@/shared/lib/metadata';

export const metadata = toMetadata(data.meta);

export default function Page() {
  return <AppointmentsPage />;
}
