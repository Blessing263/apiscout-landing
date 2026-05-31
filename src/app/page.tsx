import { HeroSection } from '@/components/marketing/hero-section';
import { AudienceSplit } from '@/components/marketing/audience-split';
import { ProductShowcase } from '@/components/marketing/product-showcase';
import { WhyApiScout } from '@/components/marketing/why-apiscout';
import { HowItWorks } from '@/components/marketing/how-it-works';
import { CtaSection } from '@/components/marketing/cta-section';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AudienceSplit />
      <ProductShowcase />
      <WhyApiScout />
      <HowItWorks />
      <CtaSection />
    </>
  );
}
