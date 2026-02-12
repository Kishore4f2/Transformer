"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";

export default function Navbar() {
    const { scrollY } = useScroll();
    const [isScrolled, setIsScrolled] = useState(false);

    useMotionValueEvent(scrollY, "change", (latest) => {
        setIsScrolled(latest > 50);
    });

    return (
        <motion.nav
            className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 transition-colors duration-500 ${isScrolled ? "bg-base-dark/80 backdrop-blur-md" : "bg-transparent"
                }`}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
        >
            <div className="flex items-center gap-2">
                <div className="h-2 w-2 bg-accent-metal rounded-full" />
                <span className="font-orbitron font-bold tracking-widest text-sm text-white/90">
                    TRANSFORMER SHOWCASE
                </span>
            </div>

            <button className="group relative overflow-hidden rounded-full border border-white/20 px-6 py-2 text-xs font-bold tracking-wider text-white transition-all hover:border-accent-metal hover:text-accent-metal">
                <span className="relative z-10">INQUIRE</span>
                <div className="absolute inset-0 -z-0 bg-white/5 opacity-0 transition-opacity group-hover:opacity-100" />
            </button>
        </motion.nav>
    );
}
