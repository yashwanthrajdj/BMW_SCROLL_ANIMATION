"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { featuresData } from "@/data/carData";

export default function Features() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-60px" });

    return (
        <section ref={ref} className="relative py-28 md:py-36 px-6 md:px-16 lg:px-24 overflow-hidden">
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-bmw-blue/[0.02] rounded-full blur-[150px]" />

            <div className="max-w-[1400px] mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-14 h-[1px] bg-gradient-to-r from-bmw-blue/60 to-transparent" />
                        <span className="text-bmw-blue/50 text-[9px] tracking-[0.35em] font-[var(--font-orbitron)]">
                            ENGINEERING HIGHLIGHTS
                        </span>
                    </div>

                    <h2 className="text-gradient-blue text-4xl md:text-6xl font-black font-[var(--font-orbitron)] tracking-tight leading-tight">
                        PRECISION
                        <br />
                        <span className="text-warm-white/90">ENGINEERED</span>
                    </h2>

                    <div className="mt-4 flex w-20 h-[2px]">
                        <div className="flex-1 bg-[#003D7A]" />
                        <div className="flex-1 bg-[#E2001A]" />
                        <div className="flex-1 bg-[#1A73D4]" />
                    </div>
                </motion.div>

                <div className="mt-16 space-y-4">
                    {featuresData.map((feature, i) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, x: -50 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{
                                duration: 0.8,
                                delay: i * 0.12,
                                ease: [0.16, 1, 0.3, 1],
                            }}
                            className="group relative overflow-hidden"
                        >
                            <div className="relative border border-bmw-blue/8 hover:border-bmw-blue/25 transition-all duration-600">
                                <div className="absolute inset-0 bg-gradient-to-r from-bmw-blue/[0.04] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                                <div className="relative z-10 flex flex-col md:flex-row md:items-center p-6 md:p-8 gap-6">
                                    <div className="flex-1 flex gap-5">
                                        <div className="flex-shrink-0 flex flex-col items-center gap-2">
                                            <span className="text-bmw-blue/20 text-3xl font-black font-[var(--font-orbitron)]">
                                                0{i + 1}
                                            </span>
                                            <div className="w-[1px] h-8 bg-gradient-to-b from-bmw-blue/20 to-transparent" />
                                        </div>

                                        <div>
                                            <h3 className="text-warm-white text-base md:text-lg font-bold font-[var(--font-orbitron)] tracking-wider mb-2 group-hover:text-bright-blue transition-colors duration-500">
                                                {feature.title}
                                            </h3>
                                            <p className="text-warm-white/40 text-sm leading-[1.7] max-w-2xl">
                                                {feature.description}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex-shrink-0 relative border border-bmw-blue/15 px-7 py-5 min-w-[150px] text-center group-hover:border-bmw-blue/30 transition-all duration-500">
                                        <span className="text-bright-blue text-3xl md:text-4xl font-bold font-[var(--font-orbitron)] block leading-none">
                                            {feature.stat}
                                        </span>
                                        <span className="text-bmw-blue/40 text-[8px] tracking-[0.25em] font-[var(--font-orbitron)] mt-2 block">
                                            {feature.statLabel}
                                        </span>
                                        <div className="absolute inset-0 bg-bmw-blue/0 group-hover:bg-bmw-blue/[0.04] transition-all duration-500" />
                                        <span className="absolute top-0 left-0 w-2 h-2 border-t border-l border-bright-blue/40" />
                                        <span className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-bright-blue/40" />
                                    </div>
                                </div>

                                <div className="h-[1px] bg-carbon-dark/50">
                                    <motion.div
                                        initial={{ scaleX: 0 }}
                                        animate={isInView ? { scaleX: 1 } : {}}
                                        transition={{
                                            duration: 1.5,
                                            delay: i * 0.12 + 0.3,
                                            ease: [0.16, 1, 0.3, 1],
                                        }}
                                        className="h-full bg-gradient-to-r from-bmw-blue/50 via-bright-blue/30 to-transparent origin-left"
                                    />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
