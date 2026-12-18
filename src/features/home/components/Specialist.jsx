import Button from '@/shared/components/ui/Button';
import SectionHeading from '@/shared/components/ui/SectionHeading';
import DoctorCard from '@/features/doctor/components/DoctorCard';

export default function Specialist({ specialist }) {
  return (
    <section className="pb-5 md:pb-8 pt-14 md:pt-[90px]">
      <div className="mx-auto grid w-full max-w-[1126px] items-center gap-8 md:gap-12 px-[15px] lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading {...specialist} tone="blue" />
          <Button href="/dr-manoj-kolhe/" className="mt-8 hover:bg-[#5B5B5E]">Read More</Button>
        </div>
        <DoctorCard />
      </div>
    </section>
  );
}
