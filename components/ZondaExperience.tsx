"use client";

import React, { useMemo } from "react";
import { MotionValue, useTransform, motion, AnimatePresence } from "framer-motion";
import { carData } from "@/data/carData";

interface ZondaExperienceProps {
    scrollYProgress: MotionValue<number>;
}

export default function ZondaExperience({ scrollYProgress }: ZondaExperienceProps) {
    // Define phases based on scroll progress
    // 0-33% Hero, 33-66% Design, 66-100% Engine

    // Opacity transforms for seamless transitions
    // Hero: Fade in 0-5%, stay 5-25%, fade out 25-30%
    const heroOpacity = useTransform(scrollYProgress, [0, 0.05, 0.25, 0.30], [0, 1, 1, 0]);
    const heroY = useTransform(scrollYProgress, [0, 0.30], [20, -50]);
    const heroPointerEvents = useTransform(scrollYProgress, (v) => (v < 0.30 ? "auto" : "none"));

    // Design: Fade in 33-38%, stay 38-58%, fade out 58-63%
    const designOpacity = useTransform(scrollYProgress, [0.33, 0.38, 0.58, 0.63], [0, 1, 1, 0]);
    const designY = useTransform(scrollYProgress, [0.33, 0.63], [50, -50]);
    const designPointerEvents = useTransform(scrollYProgress, (v) => (v > 0.30 && v < 0.63 ? "auto" : "none"));


    // Engine: Fade in 66-71%, stay until end
    const engineOpacity = useTransform(scrollYProgress, [0.66, 0.71, 0.95, 1], [0, 1, 1, 1]);
    const engineY = useTransform(scrollYProgress, [0.66, 1], [50, 0]);
    const enginePointerEvents = useTransform(scrollYProgress, (v) => (v > 0.63 ? "auto" : "none"));

    return (
        <div className="absolute inset-0 pointer-events-none w-full h-full flex items-center justify-center p-6 md:p-12">
            {/* HERO SECTION */}
            <motion.div
                style={{ opacity: heroOpacity, y: heroY, pointerEvents: heroPointerEvents }}
                className="absolute w-full h-full flex flex-col justify-between py-24"
            >
                <div className="space-y-2">
                    <h2 className="text-pagani-gold text-sm tracking-[0.3em] font-orbitron uppercase opacity-80">
                        Automobili Lamborghini
                    </h2>
                    <h1 className="text-6xl md:text-8xl font-black font-orbitron uppercase tracking-tighter leading-none">
                        {carData.hero.title}
                    </h1>
                </div>

                <div className="flex justify-between items-end border-t border-white/20 pt-8 mt-auto">
                    <div>
                        <p className="text-sm font-rajdhani uppercase tracking-widest text-gray-400">Starting At</p>
                        <p className="text-4xl font-orbitron text-white">{carData.hero.price}</p>
                    </div>
                    <button className="bg-bright-gold text-pagani-black px-8 py-3 font-orbitron font-bold uppercase tracking-widest hover:bg-white transition-colors">
                        {carData.hero.cta}
                    </button>
                </div>
            </motion.div>

            {/* DESIGN SECTION */}
            <motion.div
                style={{ opacity: designOpacity, y: designY, pointerEvents: designPointerEvents }}
                className="absolute left-0 md:left-24 max-w-xl mx-auto md:mx-0 backdrop-blur-sm bg-black/20 p-8 border-l-2 border-pagani-gold"
            >
                <h3 className="text-4xl font-orbitron uppercase mb-4 text-bright-gold">{carData.design.title}</h3>
                <p className="text-xl font-rajdhani leading-relaxed text-gray-200">
                    {carData.design.text}
                </p>

                {/* Decorative HUD Elements */}
                <div className="flex gap-2 mt-6">
                    <div className="h-1 w-12 bg-pagani-gold"></div>
                    <div className="h-1 w-4 bg-pagani-gold/50"></div>
                    <div className="h-1 w-2 bg-pagani-gold/20"></div>
                </div>
            </motion.div>

            {/* ENGINE SECTION */}
            <motion.div
                style={{ opacity: engineOpacity, y: engineY, pointerEvents: enginePointerEvents }}
                className="absolute right-0 md:right-24 text-right max-w-xl mx-auto md:mx-0"
            >
                <div className="border-r-2 border-pagani-gold pr-8 py-4 bg-gradient-to-l from-pagani-black/80 to-transparent">
                    <h3 className="text-4xl font-orbitron uppercase mb-6 text-bright-gold">{carData.engine.title}</h3>
                    <div className="space-y-6">
                        <div>
                            <p className="text-xs font-rajdhani uppercase tracking-[0.2em] text-gray-400 mb-1">Powertrain</p>
                            <div className="text-2xl font-orbitron">{carData.engine.specs.engine}</div>
                        </div>
                        <div>
                            <p className="text-xs font-rajdhani uppercase tracking-[0.2em] text-gray-400 mb-1">Combined Power</p>
                            <div className="text-5xl font-orbitron text-white">{carData.engine.specs.power}</div>
                        </div>
                    </div>
                </div>

                {/* Decorative HUD Elements */}
                <div className="flex justify-end gap-2 mt-4 pr-8">
                    <div className="h-1 w-24 bg-pagani-gold"></div>
                    <div className="h-1 w-2 bg-pagani-gold"></div>
                </div>
            </motion.div>
        </div>
    );
}
