"use client";

import { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import Navbar from "@/components/Navbar";
import ZondaScrollCanvas from "@/components/ZondaScrollCanvas";
import ZondaExperience from "@/components/ZondaExperience";
import SpecsGrid from "@/components/SpecsGrid";
import Features from "@/components/Features";
import Footer from "@/components/Footer";

export default function Home() {
    const containerRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    return (
        <main className="bg-bmw-black">
            <Navbar />

            {/* ═══ SCROLL SEQUENCE (Locked for 600vh) ═══ */}
            <section ref={containerRef} className="h-[600vh] relative">
                <div className="sticky top-0 h-screen w-full overflow-hidden">
                    <ZondaScrollCanvas
                        scrollYProgress={scrollYProgress}
                        totalFrames={224}
                        imageFolderPath="/images/zonda-sequence"
                    />
                    <ZondaExperience scrollYProgress={scrollYProgress} />
                </div>
            </section>

            {/* ═══ Cinematic transition ═══ */}
            <div className="relative h-32 bg-gradient-to-b from-transparent via-bmw-black to-bmw-black z-20">
                <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
                    <div className="w-[1px] h-12 bg-gradient-to-b from-transparent to-bmw-blue/30" />
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="w-2 h-2 border border-bmw-blue/40 rotate-45"
                    />
                </div>
            </div>

            {/* ═══ REST OF SITE ═══ */}
            <div className="relative z-20 bg-bmw-black">
                <SpecsGrid />

                <div className="max-w-[1400px] mx-auto px-6 md:px-16 lg:px-24">
                    <div className="divider-blue" />
                </div>

                <Features />

                <div className="max-w-[1400px] mx-auto px-6 md:px-16 lg:px-24">
                    <div className="divider-blue" />
                </div>

                <Footer />
            </div>
        </main>
    );
}
