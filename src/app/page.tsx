import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Timeline from "@/components/Timeline";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import BackgroundAuroras from "@/components/BackgroundAuroras";
import IntroDoors from "@/components/IntroDoors";
import PixelBackground from "@/components/PixelBackground";

export default function Home() {
  return (
    <>
      {/* Gaming gate doors intro transition */}
      <IntroDoors />

      {/* Custom Cursor Followers */}
      <CustomCursor />

      {/* Floating Auroras in the background */}
      <BackgroundAuroras />

      {/* Interactive pixel background */}
      <PixelBackground />

      {/* Navigation bar */}
      <Navbar />

      {/* Main content grid */}
      <main className="flex-1 w-full relative z-10">
        <Hero />
        <About />
        <Skills />
        <Timeline />
        <Projects />
        <Contact />
      </main>

      {/* Footer copyright */}
      <Footer />
    </>
  );
}
