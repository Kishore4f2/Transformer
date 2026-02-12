"use client";

import { useScroll } from "framer-motion";
import { useRef } from "react";
import Navbar from "@/components/Navbar";
import TransformerScrollCanvas from "@/components/TransformerScrollCanvas";
import TransformerExperience from "@/components/TransformerExperience";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <main className="bg-base-dark min-h-screen">
      <Navbar />

      {/* SCROLL SEQUENCE CONTAINER */}
      <section ref={containerRef} className="relative h-[500vh]">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <TransformerScrollCanvas
            scrollYProgress={scrollYProgress}
            totalFrames={192}
            sequencePath="/images/transformer-sequence"
            fileExtension="webp"
          />
          <TransformerExperience scrollYProgress={scrollYProgress} />
        </div>
      </section>

      {/* POST-SEQUENCE CONTENT */}
      <div className="relative z-20 bg-base-dark py-24 px-6 md:px-12 text-center">
        <h3 className="font-orbitron text-2xl mb-8">TECHNICAL SPECIFICATIONS</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="p-6 border border-white/10 bg-white/5">
            <h4 className="font-orbitron text-accent-metal mb-2">RENDER ENGINE</h4>
            <p className="font-rajdhani text-neutral-400">Canvas 2D Context<br />Hardware Accelerated</p>
          </div>
          <div className="p-6 border border-white/10 bg-white/5">
            <h4 className="font-orbitron text-accent-metal mb-2">SEQUENCE</h4>
            <p className="font-rajdhani text-neutral-400">192 Frames<br />High-Fidelity output</p>
          </div>
          <div className="p-6 border border-white/10 bg-white/5">
            <h4 className="font-orbitron text-accent-metal mb-2">INTERACTION</h4>
            <p className="font-rajdhani text-neutral-400">Scroll-driven<br />Framer Motion Physics</p>
          </div>
        </div>

        <footer className="mt-24 pt-12 border-t border-white/10 text-neutral-500 font-rajdhani">
          <p>© 2024 TRANSFORMER SHOWCASE. ALL SYSTEMS NOMINAL.</p>
        </footer>
      </div>
    </main>
  );
}
