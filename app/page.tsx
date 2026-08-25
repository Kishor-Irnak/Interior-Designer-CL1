import Hero from "@/components/Hero";
import OurWork from "@/components/OurWork";
import Clients from "@/components/Clients";
import About from "@/components/About";
import Spotlight from "@/components/Spotlight";
import Services from "@/components/Services";
import Testimonial from "@/components/Testimonial";

export default function Home() {
  return (
    <main>
      <Hero />
      <OurWork />
      <Clients />
      <About />
      <Spotlight />
      <Testimonial />
    </main>
  );
}
