import { notFound } from 'next/navigation';
import { SERVICES } from '@/features/services';
import ServiceDetail from '@/features/services/components/ServiceDetail';
import ServiceOverview from '@/features/services/components/ServiceOverview';
import { toMetadata } from '@/shared/lib/metadata';

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(SERVICES).map((slug) => ({ slug }));
}

export function generateMetadata({ params }) {
  const service = SERVICES[params.slug];
  return service ? toMetadata(service.data.meta) : {};
}

export default function ServicePage({ params }) {
  const service = SERVICES[params.slug];
  if (!service) notFound();
  const Template = service.kind === 'overview' ? ServiceOverview : ServiceDetail;
  return <Template data={service.data} name={service.name} />;
}
