import Hero from "@/components/sections/Hero";
import FeaturedListings from "@/components/sections/FeaturedListings";
import WhyUs from "@/components/sections/WhyUs";
import Neighborhoods from "@/components/sections/Neighborhoods";
import Testimonials from "@/components/sections/Testimonials";
import CTA from "@/components/sections/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedListings />
      <WhyUs />
      <Neighborhoods />
      <Testimonials />
      <CTA />
    </>
  );
}
