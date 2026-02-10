"use client";

import React, { useRef, useEffect, useState } from "react";
import { MotionValue, useMotionValueEvent } from "framer-motion";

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
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [imagesLoaded, setImagesLoaded] = useState(false);
    const [currentFrame, setCurrentFrame] = useState(0);

    // Preload images
    useEffect(() => {
        let loadedCount = 0;
        const loadedImages: HTMLImageElement[] = [];

        for (let i = 1; i <= totalFrames; i++) {
            // ezgif-frame-001.jpg format
            const fileName = `ezgif-frame-${i.toString().padStart(3, "0")}.jpg`;
            const img = new Image();
            img.src = `${imageFolderPath}${fileName}`;
            img.onload = () => {
                loadedCount++;
                if (loadedCount === totalFrames) {
                    setImagesLoaded(true);
                }
            };
            loadedImages.push(img);
        }
        setImages(loadedImages);
    }, [totalFrames, imageFolderPath]);

    // Render canvas
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas || !imagesLoaded || images.length === 0) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        // Handle high density displays
        const dpr = window.devicePixelRatio || 1;

        const drawFrame = (frameIndex: number) => {
            if (!images[frameIndex]) return;

            const img = images[frameIndex];
            const canvasWidth = canvas.width;
            const canvasHeight = canvas.height;
            const imgWidth = img.width;
            const imgHeight = img.height;

            // Object fit: contain
            const scale = Math.min(canvasWidth / imgWidth, canvasHeight / imgHeight);
            const x = (canvasWidth / 2) - (imgWidth / 2) * scale;
            const y = (canvasHeight / 2) - (imgHeight / 2) * scale;

            ctx.clearRect(0, 0, canvasWidth, canvasHeight);
            // Smooth scaling
            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = "high";

            ctx.drawImage(img, x, y, imgWidth * scale, imgHeight * scale);
        };

        // Set canvas dimensions based on window (fullscreen cover as background mostly, but component says generic canvas)
        // The design implies it covers the screen.
        const updateSize = () => {
            // We want the canvas to fill its parent
            const parent = canvas.parentElement;
            if (parent) {
                canvas.width = parent.clientWidth * dpr;
                canvas.height = parent.clientHeight * dpr;
                canvas.style.width = `${parent.clientWidth}px`;
                canvas.style.height = `${parent.clientHeight}px`;

                // Draw immediately after resize
                drawFrame(currentFrame);
            }
        };

        updateSize();
        window.addEventListener("resize", updateSize);

        // Initial draw
        drawFrame(currentFrame);

        return () => window.removeEventListener("resize", updateSize);
    }, [imagesLoaded, images, currentFrame]); // Re-run when currentFrame changes is okay if it's performant enough, but better to trigger draw from the scroll handler directly if possible.

    // Sync scroll to frame
    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (!imagesLoaded) return;
        // Map 0-1 to 0-(totalFrames-1)
        const frameIndex = Math.min(
            totalFrames - 1,
            Math.floor(latest * totalFrames)
        );
        // Only update state if changed to avoid excessive re-renders/loop
        if (frameIndex !== currentFrame) {
            setCurrentFrame(frameIndex);
        }
    });

    // Optimization: Instead of full react cycle for `currentFrame`, we could use a Ref for currently drawn frame and draw in the event handler (requestAnimationFrame). 
    // But for logic simplicity in React, state is fine as long as 180 frames isn't too jittery. 
    // With 180 frames sequence, it's basically a video scrub.

    return (
        <canvas
            ref={canvasRef}
            className="block w-full h-full object-contain"
            aria-label="Lamborghini Revuelto 360 view"
        />
    );
}
