import HomeContact from '@/features/contact/components/HomeContact';
import CaseStudyPreview from '@/features/case-studies/components/CaseStudyPreview';
import StatsBand from '@/features/stats/components/StatsBand';
import TestimonialSection from '@/features/testimonials/components/TestimonialSection';
import LatestBlog from '@/features/blog/components/LatestBlog';
import data from '../data/home.json';
import AboutClinic from './AboutClinic';
import HeroSlider from './HeroSlider';
import JourneyBanner from './JourneyBanner';
import Specialist from './Specialist';
import TopServices from './TopServices';
import WhyChooseUs from './WhyChooseUs';

export default function HomePage() {
  return (
    <>
      <HeroSlider slides={data.slides} />
      <AboutClinic about={data.about} />
      <TopServices heading={data.servicesHeading} services={data.services} />
      <WhyChooseUs heading={data.featuresHeading} features={data.features} />
      <Specialist specialist={data.specialist} />
      <JourneyBanner {...data.journey} />
      <TestimonialSection heading={data.testimonialHeading} />
      <CaseStudyPreview heading={data.caseHeading} />
      <StatsBand />
      <LatestBlog heading={data.blogHeading} />
      <HomeContact heading={data.contactHeading} />
    </>
  );
}
