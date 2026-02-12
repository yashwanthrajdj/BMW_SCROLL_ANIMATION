"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { type MotionValue, useMotionValueEvent } from "framer-motion";

interface ZondaScrollCanvasProps {
    scrollYProgress: MotionValue<number>;
    totalFrames: number;
    imageFolderPath: string;
}

export default function ZondaScrollCanvas({
    scrollYProgress,
    totalFrames,
    imageFolderPath,
}: ZondaScrollCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const imagesRef = useRef<HTMLImageElement[]>([]);
    const [loadProgress, setLoadProgress] = useState(0);
    const [imagesLoaded, setImagesLoaded] = useState(false);
    const currentFrameRef = useRef(0);
    const rafRef = useRef<number | null>(null);

    // Preload all images eagerly
    useEffect(() => {
        const images: HTMLImageElement[] = new Array(totalFrames);
        let loadedCount = 0;

        for (let i = 0; i < totalFrames; i++) {
            const img = new Image();
            img.decoding = "async";
            img.src = `${imageFolderPath}/${i + 1}.jpg`;

            img.onload = () => {
                loadedCount++;
                setLoadProgress(Math.round((loadedCount / totalFrames) * 100));
                if (loadedCount === totalFrames) {
                    imagesRef.current = images;
                    setImagesLoaded(true);
                }
            };
            img.onerror = () => {
                loadedCount++;
                setLoadProgress(Math.round((loadedCount / totalFrames) * 100));
                if (loadedCount === totalFrames) {
                    imagesRef.current = images;
                    setImagesLoaded(true);
                }
            };
            images[i] = img;
        }
    }, [totalFrames, imageFolderPath]);

    // Draw function — object-fit: cover + High-DPI + quality image smoothing
    const drawFrame = useCallback((frameIndex: number) => {
        const canvas = canvasRef.current;
        const img = imagesRef.current[frameIndex];
        if (!canvas || !img || !img.naturalWidth) return;

        const ctx = canvas.getContext("2d", { alpha: false });
        if (!ctx) return;

        const dpr = window.devicePixelRatio || 1;
        const displayWidth = canvas.clientWidth;
        const displayHeight = canvas.clientHeight;

        // Resize canvas buffer for Retina/4K — only when dimensions change
        const bufferWidth = Math.round(displayWidth * dpr);
        const bufferHeight = Math.round(displayHeight * dpr);

        if (canvas.width !== bufferWidth || canvas.height !== bufferHeight) {
            canvas.width = bufferWidth;
            canvas.height = bufferHeight;
        }

        // High-quality image rendering
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";

        // Object-fit: COVER logic (fills entire canvas, crops excess)
        const imgAspect = img.naturalWidth / img.naturalHeight;
        const canvasAspect = displayWidth / displayHeight;

        let sx = 0, sy = 0, sw = img.naturalWidth, sh = img.naturalHeight;

        if (imgAspect > canvasAspect) {
            // Image is wider than canvas — crop sides
            sw = img.naturalHeight * canvasAspect;
            sx = (img.naturalWidth - sw) / 2;
        } else {
            // Image is taller than canvas — crop top/bottom
            sh = img.naturalWidth / canvasAspect;
            sy = (img.naturalHeight - sh) / 2;
        }

        // Draw directly at buffer resolution (no scale transform needed)
        ctx.drawImage(img, sx, sy, sw, sh, 0, 0, bufferWidth, bufferHeight);
    }, []);

    // Handle resize
    useEffect(() => {
        const handleResize = () => {
            if (imagesLoaded) {
                drawFrame(currentFrameRef.current);
            }
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, [imagesLoaded, drawFrame]);

    // Draw first frame when ready
    useEffect(() => {
        if (imagesLoaded) {
            drawFrame(0);
        }
    }, [imagesLoaded, drawFrame]);

    // Scroll → frame mapping with RAF batching
    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (!imagesLoaded) return;

        const frameIndex = Math.min(
            Math.floor(latest * (totalFrames - 1)),
            totalFrames - 1
        );

        if (frameIndex !== currentFrameRef.current) {
            currentFrameRef.current = frameIndex;

            if (rafRef.current !== null) {
                cancelAnimationFrame(rafRef.current);
            }
            rafRef.current = requestAnimationFrame(() => {
                drawFrame(frameIndex);
                rafRef.current = null;
            });
        }
    });

    return (
        <>
            <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full"
                style={{
                    display: imagesLoaded ? "block" : "none",
                    imageRendering: "auto",
                }}
            />

            {/* Loading overlay with progress */}
            {!imagesLoaded && (
                <div className="absolute inset-0 flex flex-col items-center justify-center loading-overlay">
                    <div className="w-16 h-16 border border-pagani-gold/30 rotate-45 flex items-center justify-center mb-8">
                        <div className="w-8 h-8 border border-pagani-gold/60 rotate-0 animate-pulse-gold" />
                    </div>
                    <div className="text-pagani-gold text-[11px] tracking-[0.3em] font-[var(--font-orbitron)] animate-pulse-gold">
                        LOADING SEQUENCE
                    </div>

                    {/* Progress bar */}
                    <div className="mt-4 w-48 h-[2px] bg-carbon-gray/50 relative overflow-hidden">
                        <div
                            className="absolute inset-y-0 left-0 bg-gradient-to-r from-pagani-gold to-bright-gold transition-all duration-200"
                            style={{ width: `${loadProgress}%` }}
                        />
                    </div>
                    <div className="mt-2 text-steel/50 text-[10px] tracking-[0.2em] font-[var(--font-orbitron)]">
                        {loadProgress}%
                    </div>
                </div>
            )}
        </>
    );
}
