import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/sections/Footer";
import Hero from "@/components/sections/Hero";
import MarketSnapshot from "@/components/sections/MarketSnapshot";
import About from "@/components/sections/About";
import Philosophy from "@/components/sections/Philosophy";
import Education from "@/components/sections/Education";
import Community from "@/components/sections/Community";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <MarketSnapshot />
        <About />
        <Philosophy />
        <Education />
        <Community />
      </main>
      <Footer />
    </>
  );
}
