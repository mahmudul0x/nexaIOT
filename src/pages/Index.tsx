import HeroSlider from "@/components/home/HeroSlider";
import LogoMarquee from "@/components/home/LogoMarquee";
import WhatWeDo from "@/components/home/WhatWeDo";
import ServicesGrid from "@/components/home/ServicesGrid";
import StatsBar from "@/components/home/StatsBar";
import WhyNexa from "@/components/home/WhyNexa";
import Testimonials from "@/components/home/Testimonials";
import CtaBanner from "@/components/home/CtaBanner";

const Index = () => {
  return (
    <>
      <HeroSlider />
      <LogoMarquee />
      <WhatWeDo />
      <ServicesGrid />
      <StatsBar />
      <WhyNexa />
      <Testimonials />
      <CtaBanner />
    </>
  );
};

export default Index;
