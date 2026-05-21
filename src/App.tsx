import { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Services from "./components/Services";
import Transformations from "./components/Transformations";
import Blog from "./components/Blog";
import Gallery from "./components/Gallery";
import Booking from "./components/Booking";
import InfoAndFAQ from "./components/InfoAndFAQ";
import Footer from "./components/Footer";

export default function App() {
  const [activeSection, setActiveSection] = useState("hero");
  const [preselectedProgramId, setPreselectedProgramId] = useState<string | undefined>(undefined);

  const handleScrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setActiveSection(sectionId);
    }
  };

  const handleSelectProgram = (programId: string) => {
    setPreselectedProgramId(programId);
    handleScrollToSection("booking-section");
  };

  // Intersection Observer to automatically trigger active states on header during vertical scroll
  useEffect(() => {
    const sections = ["hero", "programs", "transformations", "blog", "gallery", "connect"];
    
    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, {
      rootMargin: "-30% 0px -50% 0px", // Trigger when section crosses middle third of viewport
    });

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  return (
    <div className="bg-black text-zinc-100 min-h-screen">
      {/* Brand Navigation Shell */}
      <Header onScrollToSection={handleScrollToSection} activeSection={activeSection} />
      
      {/* Dynamic Content Streams */}
      <main>
        <Hero onScrollToSection={handleScrollToSection} />
        <Stats />
        <Services onSelectProgram={handleSelectProgram} />
        <Transformations onScrollToSection={handleScrollToSection} />
        <Blog onScrollToSection={handleScrollToSection} />
        <Gallery />
        <Booking 
          preselectedProgramId={preselectedProgramId} 
          onClearPreselected={() => setPreselectedProgramId(undefined)} 
        />
        <InfoAndFAQ />
      </main>
      
      {/* Footer Details */}
      <Footer onScrollToSection={handleScrollToSection} />
    </div>
  );
}
