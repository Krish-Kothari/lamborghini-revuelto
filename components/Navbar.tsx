"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 flex justify-between items-center",
                scrolled
                    ? "bg-pagani-black/80 backdrop-blur-md border-b border-white/10"
                    : "bg-transparent"
            )}
        >
            <div className="flex items-center gap-2">
                {/* Logo placeholder or text if no asset provided. User didn't provide logo asset in description but "Logo left" is required. I'll use text for now. */}
                <span className="text-2xl font-bold tracking-widest uppercase font-orbitron text-white">
                    LAMBORGHINI
                </span>
            </div>

            <button className="px-6 py-2 border border-white/20 text-sm font-rajdhani font-bold tracking-[0.2em] uppercase hover:bg-white hover:text-pagani-black transition-colors duration-300">
                Inquire
            </button>
        </nav>
    );
}
