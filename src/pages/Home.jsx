import Hero from "../components/Hero";
import About from "../components/About";
import Services from "../components/Services";
import Pricing from "../components/Pricing";
import Contact from "../components/Contact";
import StructuredData from "../components/StructuredData";

export default function Home() {
  return (
    <>
      <StructuredData />
      <Hero />
      <Services />
      <Pricing />
      <About />
      <Contact />
    </>
  );
}
