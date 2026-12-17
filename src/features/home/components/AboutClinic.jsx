import Button from '@/shared/components/ui/Button';
import SectionHeading from '@/shared/components/ui/SectionHeading';
import DoctorCard from '@/features/doctor/components/DoctorCard';

export default function AboutClinic({ about }) {
  return (
    <section className="py-[100px]">
      <div className="wrap-wide grid items-center gap-12 lg:grid-cols-2 lg:gap-[90px]">
        <DoctorCard />
        <div>
          <SectionHeading {...about} tone="blue" />
          <Button href="/about-us/" className="mt-8">Read More</Button>
        </div>
      </div>
    </section>
  );
}
