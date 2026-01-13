import BgGradient from "@/components/common/BgGradient";
import HowItWorksSection from "@/components/home/HowItWorksSection";
import DemoSection from "@/components/home/DemoSection";
import HeroSection from "@/components/home/HeroSection";
import PricingSection from "@/components/home/PricingSection";
import CTASection from "@/components/home/CTASection";


export default function Home() {
  return (
    <div className='w-full relative'>
      <BgGradient />
      <div className="flex flex-col">
        <HeroSection />
        <DemoSection />
        <HowItWorksSection />
        <PricingSection />
        <CTASection />
      </div>


    </div>
  );
}
