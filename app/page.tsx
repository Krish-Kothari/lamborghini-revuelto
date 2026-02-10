"use client";

import React, { useRef } from "react";
import { useScroll } from "framer-motion";
import Navbar from "@/components/Navbar";
import ZondaScrollCanvas from "@/components/ZondaScrollCanvas";
import ZondaExperience from "@/components/ZondaExperience";

export default function Home() {
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <main className="bg-pagani-black min-h-screen">
      <Navbar />

      {/* 
        Scroll Container: 500vh height to allow for long scrolling.
        The content inside is sticky.
      */}
      <section ref={containerRef} className="h-[500vh] relative">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          {/* Background Canvas */}
          <div className="absolute inset-0 z-0">
            <ZondaScrollCanvas
              scrollYProgress={scrollYProgress}
              totalFrames={181}
              imageFolderPath="/images/Lamborghini-sequence/"
            />
          </div>

          {/* Foreground HUD Experience */}
          <div className="absolute inset-0 z-10 pointer-events-none">
            {/* Pass pointer-events-auto to interactive elements inside Experience if needed */}
            <ZondaExperience scrollYProgress={scrollYProgress} />
          </div>
        </div>
      </section>

      {/* Footer / Extra Content placeholder to show end of experience */}
      <footer className="h-screen bg-pagani-black flex items-center justify-center text-white z-20 relative border-t border-white/10">
        <div className="text-center">
          <h2 className="text-4xl font-orbitron mb-4">CONFIGURE YOURS</h2>
          <button className="px-8 py-3 border border-bright-gold text-bright-gold hover:bg-bright-gold hover:text-black transition-colors font-rajdhani uppercase tracking-widest">
            Start Configuration
          </button>
        </div>
      </footer>
    </main>
  );
}
