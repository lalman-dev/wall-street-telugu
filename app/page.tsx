import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/sections/Footer";
import FloatingWhatsApp from "@/components/layout/FloatingWhatsApp";
import ScrollProgress from "@/components/ui/ScrollProgress";
import Cursor from "@/components/ui/Cursor";
import Hero from "@/components/sections/Hero";
import Credibility from "@/components/sections/Credibility";
import MarketStory from "@/components/sections/MarketStory";
import MarketSnapshot from "@/components/sections/MarketSnapshot";
import About from "@/components/sections/About";
import Philosophy from "@/components/sections/Philosophy";
import Performance from "@/components/sections/Performance";
import Services from "@/components/sections/Services";
import Platforms from "@/components/sections/Platforms";
import Testimonials from "@/components/sections/Testimonials";
import Education from "@/components/sections/Education";
import Support from "@/components/sections/Support";
import Community from "@/components/sections/Community";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <Credibility />
        <MarketStory />
        <MarketSnapshot />
        <About />
        <Philosophy />
        <Performance />
        <Services />
        <Platforms />
        <Testimonials />
        <Education />
        <Support />
        <Community />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
