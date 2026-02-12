import Hero from "@/components/hero";
import WhatWeDo from "@/components/whatWeDo";
import Services from "@/components/services";
import Tradelines from "@/components/tradelines";
import Testimonials from "@/components/testimonials";
import FAQ from "@/components/faq";
import Footer from "@/components/footer";

const page = () => {
  return (
    <div>
      <Hero />
      <WhatWeDo />
      <Services />
      <Tradelines />
      <Testimonials />
      <FAQ />
      {/* <Footer /> */}
    </div>
  );
};

export default page;
