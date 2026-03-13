import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import Projects from "@/components/Projects";
import Technologies from "@/components/Technologies";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-[#121212] min-h-screen">
      {/* 
        The canvas and overlay need to be positioned relative to each other 
        They both track the same 500vh scroll space.
      */}
      <div className="relative w-full">
        <ScrollyCanvas />
        <Overlay />
      </div>

      {/* Projects section naturally follows after the 500vh scroll region ends */}
      <Projects />
      
      {/* Technologies Marquee Row */}
      <Technologies />

      {/* Testimonials */}
      <Testimonials />
      
      {/* Contact and Info */}
      <Contact />

      {/* Footer */}
      <Footer />
    </main>
  );
}
