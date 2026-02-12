"use client";

import { MotionValue, useMotionValueEvent } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface TransformerScrollCanvasProps {
    scrollYProgress: MotionValue<number>;
    totalFrames: number;
    sequencePath: string;
    fileExtension?: string;
}

export default function TransformerScrollCanvas({
    scrollYProgress,
    totalFrames = 192,
    sequencePath,
    fileExtension = "webp",
}: TransformerScrollCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);
    const currentFrameRef = useRef(0);

    // Preload images
    useEffect(() => {
        let loadedCount = 0;
        const loadedImages: HTMLImageElement[] = [];

        const loadImages = async () => {
            for (let i = 1; i <= totalFrames; i++) {
                const img = new Image();
                const paddedIndex = i.toString().padStart(3, "0");
                img.src = `${sequencePath}/${paddedIndex}.${fileExtension}`;
                img.onload = () => {
                    loadedCount++;
                    if (loadedCount === totalFrames) {
                        setIsLoaded(true);
                    }
                };
                img.onerror = () => {
                    loadedCount++; // Count it anyway to avoid hanging
                    if (loadedCount === totalFrames) setIsLoaded(true);
                };
                loadedImages[i - 1] = img;
            }
            setImages(loadedImages);
        };

        loadImages();
    }, [totalFrames, sequencePath]);

    // Draw function
    const drawFrame = (index: number) => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");
        const img = images[index];

        if (!canvas || !ctx || !img) return;

        const { width, height } = canvas;
        const { naturalWidth, naturalHeight } = img;

        // Clear canvas
        ctx.clearRect(0, 0, width, height);

        // Calculate aspect ratio for object-fit: contain
        const scale = Math.min(width / naturalWidth, height / naturalHeight);
        const drawWidth = naturalWidth * scale;
        const drawHeight = naturalHeight * scale;
        const offsetX = (width - drawWidth) / 2;
        const offsetY = (height - drawHeight) / 2;

        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    // Handle Resize
    useEffect(() => {
        const handleResize = () => {
            const canvas = canvasRef.current;
            if (canvas) {
                const dpr = window.devicePixelRatio || 1;
                canvas.width = window.innerWidth * dpr;
                canvas.height = window.innerHeight * dpr;

                // Scale context
                const ctx = canvas.getContext("2d");
                if (ctx) ctx.scale(dpr, dpr);

                // Adjust style width/height
                canvas.style.width = `${window.innerWidth}px`;
                canvas.style.height = `${window.innerHeight}px`;

                // Redraw current frame
                if (isLoaded) {
                    drawFrame(currentFrameRef.current);
                }
            }
        };

        window.addEventListener("resize", handleResize);
        handleResize(); // Initial sizing

        return () => window.removeEventListener("resize", handleResize);
    }, [isLoaded, images]);

    // Sync with scroll
    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (!isLoaded || images.length === 0) return;

        // Map 0-1 to 0-(totalFrames-1)
        const frameIndex = Math.min(
            totalFrames - 1,
            Math.floor(latest * totalFrames)
        );

        if (frameIndex !== currentFrameRef.current) {
            currentFrameRef.current = frameIndex;
            // Use requestAnimationFrame for smoother performance if needed, 
            // but direct draw is usually fine for scroll sync unless very heavy.
            requestAnimationFrame(() => drawFrame(frameIndex));
        }
    });

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 h-full w-full bg-base-dark object-contain"
        />
    );
}
