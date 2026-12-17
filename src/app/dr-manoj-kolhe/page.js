import DoctorPage from '@/features/doctor/components/DoctorPage';
import data from '@/features/doctor/data/page.json';
import { toMetadata } from '@/shared/lib/metadata';

export const metadata = toMetadata(data.meta);

export default function Page() {
  return <DoctorPage />;
}
