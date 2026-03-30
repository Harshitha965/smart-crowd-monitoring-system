import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/landing/HeroSection';
import { HowItWorksSection } from '@/components/landing/HowItWorksSection';
import { FeaturesSection } from '@/components/landing/FeaturesSection';
import { DemoPreviewSection } from '@/components/landing/DemoPreviewSection';
import { TechStackSection } from '@/components/landing/TechStackSection';


const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <HowItWorksSection />
      <FeaturesSection />
      <DemoPreviewSection />
      <TechStackSection />
      
    </div>
  );
};

export default Index;
