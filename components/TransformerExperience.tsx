"use client";

import { MotionValue, motion, useTransform } from "framer-motion";
import { transformerData } from "@/data/transformerData";

interface TransformerExperienceProps {
    scrollYProgress: MotionValue<number>;
}

export default function TransformerExperience({
    scrollYProgress,
}: TransformerExperienceProps) {
    // Phase 1: Hero (0 - 0.3)
    const heroOpacity = useTransform(scrollYProgress, [0, 0.2, 0.3], [1, 1, 0]);
    const heroY = useTransform(scrollYProgress, [0, 0.3], [0, -50]);

    // Phase 2: Transformation (0.3 - 0.75)
    const transOpacity = useTransform(
        scrollYProgress,
        [0.25, 0.35, 0.7, 0.8],
        [0, 1, 1, 0]
    );

    // Phase 3: Arrival (0.75 - 1.0)
    const arrivalOpacity = useTransform(scrollYProgress, [0.75, 0.85], [0, 1]);
    const arrivalY = useTransform(scrollYProgress, [0.75, 0.85], [50, 0]);

    return (
        <div className="pointer-events-none fixed inset-0 z-10 flex h-full w-full flex-col justify-between p-8 md:p-12">
            {/* PHASE 1: HERO */}
            <motion.div
                style={{ opacity: heroOpacity, y: heroY }}
                className="absolute inset-0 flex flex-col justify-end p-12 md:p-24"
            >
                <h1 className="font-orbitron text-6xl md:text-8xl font-black uppercase leading-none tracking-tighter text-white">
                    {transformerData.phases.hero.title}
                </h1>
                <p className="mt-4 font-rajdhani text-xl text-neutral-400">
                    {transformerData.phases.hero.subtitle}
                </p>
            </motion.div>

            {/* PHASE 2: TRANSFORMATION HUD */}
            <motion.div
                style={{ opacity: transOpacity }}
                className="absolute right-12 top-1/2 -translate-y-1/2 text-right"
            >
                {transformerData.phases.transformation.map((line, i) => (
                    <div
                        key={i}
                        className="flex items-center justify-end gap-4 overflow-hidden py-1"
                    >
                        <div className={`h-[1px] w-12 bg-accent-metal/50 ${i % 2 === 0 ? 'w-24' : 'w-8'}`} />
                        <span className="font-rajdhani text-lg font-bold tracking-widest text-accent-metal">
                            {line}
                        </span>
                    </div>
                ))}
                {/* Dynamic Frame Counter simulated visually */}
                <div className="mt-8 border-t border-white/10 pt-4">
                    <div className="text-4xl font-orbitron font-bold text-white/20">SYSTEM ACTIVE</div>
                </div>
            </motion.div>

            {/* PHASE 3: ARRIVAL */}
            <motion.div
                style={{ opacity: arrivalOpacity, y: arrivalY }}
                className="absolute inset-0 flex flex-col items-center justify-center text-center"
            >
                <h2 className="font-orbitron text-5xl md:text-7xl font-bold uppercase tracking-tight text-white">
                    {transformerData.phases.arrival.statement}
                </h2>
                <p className="mt-6 font-rajdhani text-lg tracking-[0.2em] text-accent-metal">
                    {transformerData.phases.arrival.signature}
                </p>
                <div className="mt-12 pointer-events-auto">
                    <a href="#" className="inline-block border border-white/20 bg-white/5 px-8 py-3 font-orbitron text-sm font-bold uppercase tracking-widest text-white transition-colors hover:bg-accent-metal hover:border-accent-metal">
                        {transformerData.phases.arrival.cta}
                    </a>
                </div>
            </motion.div>

            {/* Static HUD corners */}
            <div className="absolute top-8 left-8 h-4 w-4 border-l border-t border-white/30" />
            <div className="absolute top-8 right-8 h-4 w-4 border-r border-t border-white/30" />
            <div className="absolute bottom-8 left-8 h-4 w-4 border-l border-b border-white/30" />
            <div className="absolute bottom-8 right-8 h-4 w-4 border-r border-b border-white/30" />
        </div>
    );
}
