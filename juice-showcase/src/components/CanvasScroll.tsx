"use client";

import { useEffect, useRef, useState } from "react";

const FRAME_COUNT = 160;

export default function CanvasScroll() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [loadedFrames, setLoadedFrames] = useState(0);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Preload images
    let loadedCount = 0;
    const imgArray: HTMLImageElement[] = [];

    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      const paddedIndex = String(i).padStart(4, "0");
      img.src = `/images/sequence/frame-${paddedIndex}.png`;
      img.onload = () => {
        loadedCount++;
        setLoadedFrames(loadedCount);
        if (loadedCount === FRAME_COUNT) {
          setIsLoaded(true);
        }
      };
      imgArray.push(img);
    }
    setImages(imgArray);
  }, []);

  useEffect(() => {
    if (!isLoaded || images.length === 0) return;

    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    // Set canvas dimensions relative to window
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      drawFrame(0);
    };

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    // Draw a specific frame
    function drawFrame(frameIndex: number) {
      if (!canvas || !context || !images[frameIndex]) return;

      const img = images[frameIndex];
      
      // Calculate aspect ratio to cover the screen
      const canvasRatio = canvas.width / canvas.height;
      const imgRatio = img.width / img.height;
      
      let renderWidth = canvas.width;
      let renderHeight = canvas.height;
      let offsetX = 0;
      let offsetY = 0;

      if (canvasRatio > imgRatio) {
        // Canvas is wider than image
        renderHeight = canvas.width / imgRatio;
        offsetY = (canvas.height - renderHeight) / 2;
      } else {
        // Canvas is taller than image
        renderWidth = canvas.height * imgRatio;
        offsetX = (canvas.width - renderWidth) / 2;
      }

      context.clearRect(0, 0, canvas.width, canvas.height);
      context.drawImage(img, offsetX, offsetY, renderWidth, renderHeight);
    }

    // Scroll handler
    const handleScroll = () => {
      requestAnimationFrame(() => {
        const scrollTop = document.documentElement.scrollTop;
        const maxScrollTop = document.documentElement.scrollHeight - window.innerHeight;
        
        // Ensure scrollFraction is between 0 and 1
        const scrollFraction = Math.min(Math.max(scrollTop / maxScrollTop, 0), 1);
        
        // Map to frame index (0 to FRAME_COUNT - 1)
        const frameIndex = Math.min(
          FRAME_COUNT - 1,
          Math.floor(scrollFraction * FRAME_COUNT)
        );
        
        drawFrame(frameIndex);
      });
    };

    window.addEventListener("scroll", handleScroll);
    
    // Initial draw
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [isLoaded, images]);

  return (
    <>
      {/* Loading Screen */}
      <div
        className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-deep-black transition-opacity duration-1000 ${
          isLoaded ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <h2 className="text-brand-gold font-light tracking-widest uppercase mb-4">
          Cold-Pressing
        </h2>
        <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-brand-gold transition-all duration-300 ease-out"
            style={{ width: `${(loadedFrames / FRAME_COUNT) * 100}%` }}
          />
        </div>
        <p className="text-white/50 text-sm mt-4 font-mono">
          {Math.round((loadedFrames / FRAME_COUNT) * 100)}%
        </p>
      </div>

      {/* Pinned Canvas */}
      <div className="fixed inset-0 w-full h-full -z-10 bg-deep-black">
        <canvas ref={canvasRef} className="w-full h-full" />
      </div>
    </>
  );
}
