import HeroSection from '@/components/sections/HeroSection';
import ServicesSection from '@/components/sections/ServicesSection';
import UsedBikesSection from '@/components/sections/UsedBikesSection';
import BrandsSection from '@/components/sections/BrandsSection';
import AboutSection from '@/components/sections/AboutSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import ContactSection from '@/components/sections/ContactSection';

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ServicesSection />
      <UsedBikesSection />
      <BrandsSection />
      <AboutSection />
      <TestimonialsSection />
      <ContactSection />
    </main>
  );
}
