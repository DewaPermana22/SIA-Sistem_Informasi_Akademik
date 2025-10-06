import { Navbar } from "@/components/moleculs/navbar";
import AboutSection from "./home/about-section";
import HeroSection from "./home/hero-section"
import SectionKerjaSama from "./home/kerjasama-section";
import PendidikSection from "./home/pendidik-section";
import Footer from "@/components/moleculs/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <SectionKerjaSama />
      <AboutSection />
      <PendidikSection />
      <Footer />
    </>
  );
}
