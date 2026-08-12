import Navbar from "../../components/landing/Navbar";
import Hero from "../../components/landing/Hero";
import Features from "../../components/landing/Features";
import TrustedStats from "../../components/landing/TrustedStats";
import Services from "../../components/landing/Services";
import HowItWorks from "../../components/landing/HowItWorks";
import Testimonials from "../../components/landing/Testimonials";
import Faq from "../../components/landing/Faq";
import CTA from "../../components/landing/CTA";
import Bottom from "../../components/landing/Bottom";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <TrustedStats />
        <Services />
        <HowItWorks />
        <Testimonials />
        <Faq />
        <CTA />
        <Bottom />
    </>
  );
}

export default Home;