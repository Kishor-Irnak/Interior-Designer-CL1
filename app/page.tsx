import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import OurWork from "@/components/OurWork";
import Clients from "@/components/Clients";
import About from "@/components/About";
import Spotlight from "@/components/Spotlight";
import Testimonial from "@/components/Testimonial";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <OurWork />
      <Clients />
      <About />
      <Spotlight />
      <Testimonial />
      <Footer />
    </main>
  );
}
