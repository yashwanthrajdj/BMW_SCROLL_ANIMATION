"use client";

import { type MotionValue, motion, useTransform } from "framer-motion";
import { heroData, designData, engineData } from "@/data/carData";

interface ZondaExperienceProps {
    scrollYProgress: MotionValue<number>;
}

export default function ZondaExperience({
    scrollYProgress,
}: ZondaExperienceProps) {
    // ─── HERO PHASE (0% – 33%) ───
    const heroOpacity = useTransform(scrollYProgress, [0, 0.04, 0.24, 0.32], [0, 1, 1, 0]);
    const heroY = useTransform(scrollYProgress, [0, 0.04, 0.24, 0.32], [50, 0, 0, -80]);
    const heroScale = useTransform(scrollYProgress, [0.24, 0.32], [1, 0.95]);
    const heroBlur = useTransform(scrollYProgress, [0.24, 0.32], [0, 4]);

    // ─── DESIGN PHASE (33% – 66%) ───
    const designOpacity = useTransform(scrollYProgress, [0.29, 0.38, 0.56, 0.64], [0, 1, 1, 0]);
    const designY = useTransform(scrollYProgress, [0.29, 0.38, 0.56, 0.64], [80, 0, 0, -80]);
    const designX = useTransform(scrollYProgress, [0.29, 0.38], [-30, 0]);

    // ─── ENGINE PHASE (66% – 100%) ───
    const engineOpacity = useTransform(scrollYProgress, [0.61, 0.70, 0.92, 1.0], [0, 1, 1, 1]);
    const engineY = useTransform(scrollYProgress, [0.61, 0.70, 0.92, 1.0], [80, 0, 0, 0]);
    const engineX = useTransform(scrollYProgress, [0.61, 0.70], [30, 0]);

    // ─── Ambient effects ───
    const vignetteOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.5, 0.7, 0.6]);
    const scanlineY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
    const scrollPercent = useTransform(scrollYProgress, [0, 1], [0, 100]);

    const hudParallax = useTransform(scrollYProgress, [0, 1], [0, -150]);
    const hudParallax2 = useTransform(scrollYProgress, [0, 1], [0, -80]);

    return (
        <div className="absolute inset-0 pointer-events-none z-10 film-grain">

            {/* Dark vignette */}
            <motion.div
                style={{ opacity: vignetteOpacity }}
                className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,10,0.7)_100%)]"
            />

            {/* Top + bottom gradient bars */}
            <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black/50 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black/60 to-transparent" />

            {/* HUD Scan Line */}
            <motion.div
                style={{ top: scanlineY }}
                className="absolute left-0 right-0 h-[2px]"
            >
                <div className="w-full h-full bg-gradient-to-r from-transparent via-bmw-blue/15 to-transparent" />
                <div className="w-full h-8 bg-gradient-to-b from-bmw-blue/5 to-transparent -mt-1" />
            </motion.div>

            {/* ════════════ HERO ════════════ */}
            <motion.div
                style={{
                    opacity: heroOpacity,
                    y: heroY,
                    scale: heroScale,
                    filter: useTransform(heroBlur, (v) => `blur(${v}px)`),
                }}
                className="absolute inset-0 flex flex-col items-center justify-center px-6"
            >
                {/* M tri-stripe accent */}
                <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 1.5, delay: 1, ease: [0.16, 1, 0.3, 1] }}
                    className="flex w-24 h-[2px] mb-8 origin-center"
                >
                    <div className="flex-1 bg-[#003D7A]" />
                    <div className="flex-1 bg-[#E2001A]" />
                    <div className="flex-1 bg-[#1A73D4]" />
                </motion.div>

                {/* Subtitle */}
                <motion.div
                    initial={{ opacity: 0, letterSpacing: "0.8em" }}
                    animate={{ opacity: 1, letterSpacing: "0.4em" }}
                    transition={{ duration: 1.2, delay: 0.6 }}
                    className="flex items-center gap-3 mb-5"
                >
                    <span className="text-bmw-blue/40 text-xs font-[var(--font-orbitron)]">[</span>
                    <span className="text-bmw-blue/80 text-[10px] tracking-[0.4em] font-[var(--font-orbitron)] font-light">
                        {heroData.subtitle}
                    </span>
                    <span className="text-bmw-blue/40 text-xs font-[var(--font-orbitron)]">]</span>
                </motion.div>

                {/* Main title */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="text-gradient-blue text-7xl sm:text-8xl md:text-9xl lg:text-[160px] font-black font-[var(--font-orbitron)] tracking-tighter leading-none text-center"
                >
                    {heroData.title}
                </motion.h1>

                {/* Tagline */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 1.2 }}
                    className="mt-5 text-warm-white/50 text-sm md:text-base tracking-[0.2em] font-light text-center max-w-md"
                >
                    {heroData.tagline}
                </motion.p>

                {/* Price card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.5 }}
                    className="mt-10 flex flex-col items-center gap-5"
                >
                    <div className="relative px-8 py-3 border border-bmw-blue/20">
                        <span className="absolute -top-2 left-4 bg-bmw-black px-2 text-bmw-blue/50 text-[8px] tracking-[0.3em] font-[var(--font-orbitron)]">
                            STARTING FROM
                        </span>
                        <span className="text-shimmer text-3xl md:text-4xl font-bold font-[var(--font-orbitron)]">
                            {heroData.price}
                        </span>
                        <span className="absolute top-0 left-0 w-3 h-3 border-t border-l border-bright-blue/50" />
                        <span className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-bright-blue/50" />
                    </div>

                    <button className="pointer-events-auto group relative px-10 py-3.5 border border-bmw-blue/40 text-bmw-blue text-[10px] tracking-[0.35em] font-semibold font-[var(--font-orbitron)] hover:border-bright-blue/60 transition-all duration-500 cursor-pointer overflow-hidden">
                        <span className="absolute inset-0 bg-bmw-blue/0 group-hover:bg-bmw-blue/10 transition-all duration-500" />
                        <span className="relative z-10">{heroData.cta}</span>
                        <span className="absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-bright-blue/60" />
                        <span className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-bright-blue/60" />
                        <span className="absolute top-0 right-0 w-2.5 h-2.5 border-t border-r border-bright-blue/30" />
                        <span className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b border-l border-bright-blue/30" />
                    </button>
                </motion.div>

                {/* Scroll indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2, duration: 1 }}
                    className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
                >
                    <span className="text-steel/40 text-[8px] tracking-[0.4em] uppercase font-[var(--font-orbitron)]">
                        Scroll to explore
                    </span>
                    <div className="relative w-5 h-9 border border-steel/20 rounded-full">
                        <motion.div
                            animate={{ y: [2, 14, 2] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute left-1/2 -translate-x-1/2 top-1 w-1 h-2 bg-bmw-blue/50 rounded-full"
                        />
                    </div>
                </motion.div>
            </motion.div>

            {/* ════════════ DESIGN ════════════ */}
            <motion.div
                style={{ opacity: designOpacity, y: designY, x: designX }}
                className="absolute inset-0 flex items-center px-6 md:px-16 lg:px-24"
            >
                <div className="max-w-2xl">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="w-12 h-[1px] bg-gradient-to-r from-bmw-blue/60 to-transparent" />
                        <span className="text-bmw-blue/60 text-[9px] tracking-[0.35em] font-[var(--font-orbitron)] font-light">
                            {designData.label}
                        </span>
                    </div>

                    <h2 className="text-gradient-blue text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black font-[var(--font-orbitron)] leading-[1.05] whitespace-pre-line tracking-tight">
                        {designData.title}
                    </h2>

                    <div className="mt-7 pl-5 border-l border-bmw-blue/20">
                        <p className="text-warm-white/50 text-sm md:text-[15px] leading-[1.8] max-w-lg">
                            {designData.description}
                        </p>
                    </div>

                    <div className="mt-10 grid grid-cols-2 gap-3">
                        {designData.highlights.map((item, i) => (
                            <div key={item.label} className="relative glass-card px-5 py-4 group">
                                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-bmw-blue/30 via-transparent to-bmw-blue/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                <span className="text-bmw-blue/40 text-[8px] tracking-[0.35em] font-[var(--font-orbitron)] block mb-1.5">
                                    {item.label}
                                </span>
                                <span className="text-warm-white text-sm font-semibold tracking-wider font-[var(--font-rajdhani)]">
                                    {item.value}
                                </span>
                                <span className="absolute top-2 right-3 text-bmw-blue/10 text-[9px] font-[var(--font-orbitron)]">
                                    0{i + 1}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.div>

            {/* ════════════ ENGINE ════════════ */}
            <motion.div
                style={{ opacity: engineOpacity, y: engineY, x: engineX }}
                className="absolute inset-0 flex items-center justify-end px-6 md:px-16 lg:px-24"
            >
                <div className="max-w-xl text-right">
                    <div className="flex items-center justify-end gap-4 mb-8">
                        <span className="text-bmw-blue/60 text-[9px] tracking-[0.35em] font-[var(--font-orbitron)] font-light">
                            {engineData.label}
                        </span>
                        <div className="w-12 h-[1px] bg-gradient-to-l from-bmw-blue/60 to-transparent" />
                    </div>

                    <h2 className="text-gradient-blue text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black font-[var(--font-orbitron)] leading-[1.05] whitespace-pre-line tracking-tight">
                        {engineData.title}
                    </h2>

                    <div className="mt-7 pr-5 border-r border-bmw-blue/20 ml-auto max-w-md">
                        <p className="text-warm-white/50 text-sm md:text-[15px] leading-[1.8]">
                            {engineData.description}
                        </p>
                    </div>

                    <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {engineData.specs.map((spec) => (
                            <div key={spec.label} className="relative glass-card px-4 py-4 text-left group">
                                <span className="text-bmw-blue/35 text-[7px] tracking-[0.3em] font-[var(--font-orbitron)] block mb-2">
                                    {spec.label}
                                </span>
                                <span className="text-bright-blue text-xl font-bold font-[var(--font-orbitron)]">
                                    {spec.value}
                                </span>
                                <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-bmw-blue/20 to-transparent group-hover:via-bmw-blue/40 transition-all duration-500" />
                            </div>
                        ))}
                    </div>
                </div>
            </motion.div>

            {/* ═══ HUD DECORATIONS ═══ */}
            <motion.div
                style={{ y: hudParallax2 }}
                className="absolute top-28 left-6 md:left-12 opacity-20"
            >
                <div className="relative w-8 h-8">
                    <div className="absolute top-0 left-0 w-3 h-[1px] bg-bmw-blue" />
                    <div className="absolute top-0 left-0 w-[1px] h-3 bg-bmw-blue" />
                    <div className="absolute bottom-0 right-0 w-3 h-[1px] bg-bmw-blue" />
                    <div className="absolute bottom-0 right-0 w-[1px] h-3 bg-bmw-blue" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 bg-bmw-blue/60 rounded-full" />
                </div>
            </motion.div>

            <motion.div
                style={{ y: hudParallax }}
                className="absolute bottom-28 right-6 md:right-12 opacity-20"
            >
                <div className="relative w-8 h-8">
                    <div className="absolute top-0 left-0 w-3 h-[1px] bg-bmw-blue" />
                    <div className="absolute top-0 left-0 w-[1px] h-3 bg-bmw-blue" />
                    <div className="absolute bottom-0 right-0 w-3 h-[1px] bg-bmw-blue" />
                    <div className="absolute bottom-0 right-0 w-[1px] h-3 bg-bmw-blue" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 bg-bmw-blue/60 rounded-full" />
                </div>
            </motion.div>

            <motion.div
                style={{ y: hudParallax2 }}
                className="hidden md:flex absolute left-6 md:left-12 top-1/2 -translate-y-1/2 flex-col gap-8 opacity-15"
            >
                {["M.ACTIVE", "DSC OFF", "48.13°N", "11.58°E"].map((item) => (
                    <span
                        key={item}
                        className="text-bmw-blue text-[7px] tracking-[0.25em] font-[var(--font-orbitron)] -rotate-90 origin-center whitespace-nowrap"
                    >
                        {item}
                    </span>
                ))}
            </motion.div>

            <div className="hidden md:block absolute right-6 md:right-12 top-1/2 -translate-y-1/2 opacity-10">
                <div className="w-[1px] h-32 bg-gradient-to-b from-transparent via-bmw-blue to-transparent" />
            </div>

            {/* Scroll progress */}
            <div className="absolute bottom-6 right-6 md:right-12 flex items-center gap-3 opacity-30">
                <motion.span className="text-bmw-blue text-[9px] font-[var(--font-orbitron)] tabular-nums">
                    <motion.span>{useTransform(scrollPercent, (v) => `${Math.round(v as number)}%`)}</motion.span>
                </motion.span>
                <div className="w-12 h-[2px] bg-carbon-dark relative overflow-hidden">
                    <motion.div
                        style={{ scaleX: scrollYProgress }}
                        className="absolute inset-y-0 left-0 w-full bg-bmw-blue origin-left"
                    />
                </div>
            </div>
        </div>
    );
}
