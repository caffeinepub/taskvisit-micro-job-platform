import HeroSection from '../components/marketing/sections/HeroSection';
import FeaturesSection from '../components/marketing/sections/FeaturesSection';
import HowItWorksSection from '../components/marketing/sections/HowItWorksSection';
import StatsSection from '../components/marketing/sections/StatsSection';
import TestimonialsSection from '../components/marketing/sections/TestimonialsSection';
import FaqSection from '../components/marketing/sections/FaqSection';
import FinalCtaSection from '../components/marketing/sections/FinalCtaSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <StatsSection />
      <TestimonialsSection />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
