"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { footerData } from "@/data/carData";

export default function Footer() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    return (
        <footer ref={ref} className="relative border-t border-bmw-blue/10 bg-bmw-black overflow-hidden">
            {/* M stripe at top */}
            <div className="h-[2px] w-full flex">
                <div className="flex-1 bg-[#003D7A]" />
                <div className="flex-1 bg-[#E2001A]" />
                <div className="flex-1 bg-[#1A73D4]" />
            </div>

            <div className="max-w-[1400px] mx-auto px-6 md:px-16 lg:px-24 py-20 md:py-24 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
                    {/* Brand */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.7 }}
                        className="md:col-span-5"
                    >
                        <div className="flex items-center gap-3 mb-5">
                            <div className="relative w-9 h-9 rounded-full border border-bmw-blue/50 flex items-center justify-center">
                                <span className="text-bmw-blue text-[10px] font-black font-[var(--font-orbitron)]">
                                    BMW
                                </span>
                            </div>
                            <span className="text-bmw-blue text-[11px] tracking-[0.35em] font-semibold font-[var(--font-orbitron)]">
                                {footerData.brand}
                            </span>
                        </div>
                        <p className="text-warm-white/30 text-sm leading-relaxed max-w-xs">
                            {footerData.tagline}
                        </p>
                        <div className="mt-6 flex w-16 h-[2px]">
                            <div className="flex-1 bg-[#003D7A]/50" />
                            <div className="flex-1 bg-[#E2001A]/50" />
                            <div className="flex-1 bg-[#1A73D4]/50" />
                        </div>
                    </motion.div>

                    {/* Links */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.1 }}
                        className="md:col-span-3"
                    >
                        <span className="text-bmw-blue/40 text-[8px] tracking-[0.35em] font-[var(--font-orbitron)] block mb-7">
                            NAVIGATION
                        </span>
                        <div className="flex flex-col gap-4">
                            {footerData.links.map((link) => (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    className="group flex items-center gap-3 text-warm-white/40 text-sm hover:text-bmw-blue transition-colors duration-300 tracking-wider"
                                >
                                    <span className="w-0 h-[1px] bg-bmw-blue group-hover:w-3 transition-all duration-300" />
                                    {link.label}
                                </a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Newsletter */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="md:col-span-4"
                    >
                        <span className="text-bmw-blue/40 text-[8px] tracking-[0.35em] font-[var(--font-orbitron)] block mb-7">
                            STAY INFORMED
                        </span>
                        <p className="text-warm-white/30 text-sm mb-5 leading-relaxed">
                            Register for exclusive updates on BMW M Performance.
                        </p>
                        <div className="relative flex">
                            <input
                                type="email"
                                placeholder="Your email"
                                className="flex-1 bg-carbon-dark/40 border border-bmw-blue/15 px-4 py-3 text-warm-white text-sm focus:outline-none focus:border-bmw-blue/40 transition-colors placeholder:text-steel/30 font-[var(--font-rajdhani)]"
                            />
                            <button className="px-6 py-3 bg-bmw-blue/8 border border-bmw-blue/30 border-l-0 text-bmw-blue text-[9px] tracking-[0.25em] font-[var(--font-orbitron)] hover:bg-bmw-blue/15 transition-all duration-300 cursor-pointer">
                                SEND
                            </button>
                        </div>
                    </motion.div>
                </div>

                {/* Bottom */}
                <div className="mt-20 pt-6 border-t border-bmw-blue/8 flex flex-col md:flex-row items-center justify-between gap-4">
                    <span className="text-warm-white/20 text-[10px] tracking-[0.1em] font-[var(--font-rajdhani)]">
                        {footerData.legal}
                    </span>
                    <div className="flex items-center gap-8">
                        {["Privacy", "Terms", "Cookies"].map((item) => (
                            <a
                                key={item}
                                href="#"
                                className="text-warm-white/20 text-[10px] tracking-[0.15em] hover:text-bmw-blue/60 transition-colors duration-300 font-[var(--font-rajdhani)]"
                            >
                                {item}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
