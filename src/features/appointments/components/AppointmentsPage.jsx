import Image from 'next/image';
import PageBanner from '@/shared/components/layout/PageBanner';
import AppointmentForm from './AppointmentForm';
import data from '../data/page.json';

export default function AppointmentsPage() {
  return (
    <>
      <PageBanner title="Appointments" />
      <section className="py-10 md:py-16">
        <div className="wrap">
          <div className="mx-auto mb-8 md:mb-12 max-w-4xl text-center">
            <h2 className="mb-4 text-[26px] md:text-[30px]">{data.title}</h2>
            <p className="mobile-copy">{data.text}</p>
          </div>
          <div className={data.image ? 'grid items-end gap-6 md:gap-10 lg:grid-cols-2' : 'mx-auto max-w-[650px]'}>
            <div className="border border-[#ddd] p-6 md:p-8"><AppointmentForm /></div>
            {data.image && <Image src={data.image} alt="Doctor holding patient files" width={600} height={800} className="mx-auto h-auto max-h-[700px] w-auto max-w-full" />}
          </div>
        </div>
      </section>
    </>
  );
}
