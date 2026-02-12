"use client";

import { useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const { scrollY } = useScroll();

    useMotionValueEvent(scrollY, "change", (latest) => {
        setScrolled(latest > 50);
    });

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${scrolled
                    ? "glass border-b border-bmw-blue/10"
                    : "bg-transparent"
                }`}
        >
            {/* M Tri-Color stripe at very top */}
            <div className="h-[2px] w-full flex">
                <div className="flex-1 bg-[#003D7A]" />
                <div className="flex-1 bg-[#E2001A]" />
                <div className="flex-1 bg-[#1A73D4]" />
            </div>

            <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex items-center justify-between h-16 md:h-20">
                {/* Logo */}
                <a href="#" className="flex items-center gap-3 group">
                    <div className="relative w-9 h-9 rounded-full border border-bmw-blue/50 flex items-center justify-center group-hover:border-bright-blue/80 transition-all duration-500">
                        <span className="text-bmw-blue text-[10px] font-black font-[var(--font-orbitron)] group-hover:text-bright-blue transition-colors duration-500">
                            BMW
                        </span>
                    </div>
                    <div className="flex flex-col leading-none">
                        <span className="text-[12px] tracking-[0.3em] text-bmw-blue font-bold font-[var(--font-orbitron)] group-hover:text-bright-blue transition-colors duration-500">
                            M4
                        </span>
                        <span className="text-[8px] tracking-[0.25em] text-steel/60 font-light mt-0.5">
                            COMPETITION
                        </span>
                    </div>
                </a>

                {/* Center line */}
                <div className="hidden lg:flex items-center gap-6 flex-1 mx-12">
                    <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-bmw-blue/15 to-transparent" />
                </div>

                {/* Nav Links + CTA */}
                <div className="flex items-center gap-6 md:gap-8">
                    <div className="hidden md:flex items-center gap-7">
                        {["M MODELS", "HERITAGE", "CONFIGURE"].map((link, i) => (
                            <motion.a
                                key={link}
                                href="#"
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.8 + i * 0.1, duration: 0.5 }}
                                className="relative text-[10px] tracking-[0.25em] text-steel/70 hover:text-bmw-blue transition-colors duration-300 font-medium font-[var(--font-rajdhani)] group"
                            >
                                {link}
                                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-bmw-blue group-hover:w-full transition-all duration-300" />
                            </motion.a>
                        ))}
                    </div>

                    <div className="hidden md:block w-[1px] h-5 bg-bmw-blue/20" />

                    <motion.button
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.2, duration: 0.5 }}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        className="relative px-5 py-2 text-bmw-blue text-[10px] tracking-[0.3em] font-semibold font-[var(--font-orbitron)] cursor-pointer group overflow-hidden"
                    >
                        <span className="absolute inset-0 border border-bmw-blue/40 group-hover:border-bmw-blue/70 transition-all duration-500" />
                        <span className="absolute inset-0 bg-bmw-blue/0 group-hover:bg-bmw-blue/10 transition-all duration-500" />
                        <span className="absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-bright-blue/70 group-hover:w-3 group-hover:h-3 transition-all duration-300" />
                        <span className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-bright-blue/70 group-hover:w-3 group-hover:h-3 transition-all duration-300" />
                        <span className="relative z-10">INQUIRE</span>
                    </motion.button>
                </div>
            </div>
        </motion.nav>
    );
}
