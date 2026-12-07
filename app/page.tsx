import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import OurWork from "@/components/OurWork";
import Clients from "@/components/Clients";
import About from "@/components/About";
import Spotlight from "@/components/Spotlight";
import Testimonial from "@/components/Testimonial";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export default function Home() {
  return (
    <SmoothScroll>
      <main className="relative bg-[#0a0a0a] min-h-screen">
        <Navbar />
        <Hero />
        <OurWork />
        <Clients />
        <About />
        <Spotlight />
        <Testimonial />
        <Footer />
        <WhatsAppFloat />
      </main>
    </SmoothScroll>
  );
}
