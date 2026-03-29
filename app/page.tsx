import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import Expertise from "@/components/sections/Expertise";
import Werkwijze from "@/components/sections/Werkwijze";
import Realisaties from "@/components/sections/Realisaties";
import Pricing from "@/components/sections/Pricing";
import USP from "@/components/sections/USP";
import ServiceArea from "@/components/sections/ServiceArea";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Expertise />
      <Werkwijze />
      <Realisaties />
      <Pricing />
      <USP />
      <ServiceArea />
      <FAQ />
      <Contact />
    </>
  );
}
