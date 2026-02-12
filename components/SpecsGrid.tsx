"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { specsGridData } from "@/data/carData";

export default function SpecsGrid() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <section ref={ref} className="relative py-28 md:py-36 px-6 md:px-16 lg:px-24 overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-bmw-blue/[0.03] rounded-full blur-[120px]" />

            <div className="max-w-[1400px] mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-14 h-[1px] bg-gradient-to-r from-bmw-blue/60 to-transparent" />
                        <span className="text-bmw-blue/50 text-[9px] tracking-[0.35em] font-[var(--font-orbitron)]">
                            TECHNICAL SPECIFICATIONS
                        </span>
                    </div>

                    <h2 className="text-gradient-blue text-4xl md:text-6xl font-black font-[var(--font-orbitron)] tracking-tight leading-tight">
                        BUILT WITHOUT
                        <br />
                        <span className="text-warm-white/90">COMPROMISE</span>
                    </h2>

                    <div className="mt-4 flex w-20 h-[2px]">
                        <div className="flex-1 bg-[#003D7A]" />
                        <div className="flex-1 bg-[#E2001A]" />
                        <div className="flex-1 bg-[#1A73D4]" />
                    </div>
                </motion.div>

                <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
                    {specsGridData.map((spec, i) => (
                        <motion.div
                            key={spec.title}
                            initial={{ opacity: 0, y: 50 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{
                                duration: 0.7,
                                delay: i * 0.08,
                                ease: [0.16, 1, 0.3, 1],
                            }}
                            className="glass-card p-7 md:p-8 group relative overflow-hidden"
                        >
                            <div className="absolute top-0 left-0 w-0 h-[2px] bg-gradient-to-r from-bmw-blue to-bright-blue group-hover:w-full transition-all duration-700 ease-out" />
                            <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-bmw-blue/[0.03] rounded-full blur-2xl group-hover:bg-bmw-blue/[0.07] transition-all duration-700" />

                            <div className="relative z-10">
                                <span className="text-3xl mb-5 block filter grayscale group-hover:grayscale-0 transition-all duration-500">
                                    {spec.icon}
                                </span>

                                <span className="text-bmw-blue/40 text-[8px] tracking-[0.35em] font-[var(--font-orbitron)] block mb-4">
                                    {spec.title}
                                </span>

                                <div className="flex items-baseline gap-2 mb-4">
                                    <span className="text-bright-blue text-5xl md:text-6xl font-bold font-[var(--font-orbitron)] leading-none">
                                        {spec.value}
                                    </span>
                                    <span className="text-bmw-blue/60 text-xs tracking-[0.15em] font-[var(--font-orbitron)]">
                                        {spec.unit}
                                    </span>
                                </div>

                                <div className="w-8 h-[1px] bg-bmw-blue/20 mb-3 group-hover:w-12 transition-all duration-500" />

                                <p className="text-warm-white/40 text-xs md:text-[13px] leading-relaxed">
                                    {spec.description}
                                </p>
                            </div>

                            <span className="absolute top-0 left-0 w-3 h-3 border-t border-l border-bmw-blue/20 group-hover:border-bmw-blue/50 group-hover:w-4 group-hover:h-4 transition-all duration-500" />
                            <span className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-bmw-blue/20 group-hover:border-bmw-blue/50 group-hover:w-4 group-hover:h-4 transition-all duration-500" />
                            <span className="absolute bottom-3 right-4 text-bmw-blue/10 text-[8px] font-[var(--font-orbitron)]">
                                SPEC.0{i + 1}
                            </span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
