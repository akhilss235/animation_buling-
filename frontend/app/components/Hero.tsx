'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loadedCount, setLoadedCount] = useState(0);
  const [isReady, setIsReady] = useState(false);

  const totalFrames = 51;

  // 1. Preload Animation Frames
  useEffect(() => {
    let loaded = 0;
    const tempImages: HTMLImageElement[] = [];

    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image();
      const frameNum = String(i).padStart(3, '0');
      img.src = `/image/herosection/ezgif-frame-${frameNum}.png`;
      img.onload = () => {
        loaded++;
        setLoadedCount(loaded);
        if (loaded === totalFrames) {
          setImages(tempImages);
          setIsReady(true);
        }
      };
      tempImages.push(img);
    }
  }, []);

  // 2. Track Scroll Position
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Map scroll progress [0, 1] to frame index [1, 51]
  const frameIndex = useTransform(scrollYProgress, [0, 1], [1, totalFrames]);

  // 3. Canvas Painting with Cover Ratio
  const drawImageToCanvas = (img: HTMLImageElement) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;
    const imgWidth = img.width;
    const imgHeight = img.height;

    const canvasRatio = canvasWidth / canvasHeight;
    const imgRatio = imgWidth / imgHeight;

    let drawWidth = canvasWidth;
    let drawHeight = canvasHeight;
    let offsetX = 0;
    let offsetY = 0;

    // Cover calculation
    if (imgRatio > canvasRatio) {
      drawWidth = canvasHeight * imgRatio;
      offsetX = (canvasWidth - drawWidth) / 2;
    } else {
      drawHeight = canvasWidth / imgRatio;
      offsetY = (canvasHeight - drawHeight) / 2;
    }

    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  };

  // Resize canvas to fill viewport
  useEffect(() => {
    if (!isReady || images.length === 0) return;

    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      
      // Re-draw current frame on resize
      const currentProgress = scrollYProgress.get();
      const currentIdx = Math.max(
        0,
        Math.min(totalFrames - 1, Math.floor(currentProgress * (totalFrames - 1)))
      );
      const img = images[currentIdx];
      if (img) drawImageToCanvas(img);
    };

    window.addEventListener('resize', handleResize);
    handleResize(); // Initial call

    return () => window.removeEventListener('resize', handleResize);
  }, [isReady, images]);

  // Draw frame on scroll change
  useMotionValueEvent(frameIndex, 'change', (latest) => {
    if (images.length === 0) return;
    const idx = Math.max(0, Math.min(totalFrames - 1, Math.floor(latest) - 1));
    const img = images[idx];
    if (img) drawImageToCanvas(img);
  });

  // 4. Transform Scroll for Dynamic Text Corners
  // Feature 1: Top-Left (Visible from 5% to 25% scroll)
  const opacity1 = useTransform(scrollYProgress, [0.0, 0.05, 0.22, 0.28], [0, 1, 1, 0]);
  const y1 = useTransform(scrollYProgress, [0.0, 0.05, 0.22, 0.28], [25, 0, 0, -25]);

  // Feature 2: Bottom-Right (Visible from 33% to 53% scroll)
  const opacity2 = useTransform(scrollYProgress, [0.28, 0.33, 0.50, 0.56], [0, 1, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.28, 0.33, 0.50, 0.56], [25, 0, 0, -25]);

  // Feature 3: Top-Right (Visible from 61% to 81% scroll)
  const opacity3 = useTransform(scrollYProgress, [0.56, 0.61, 0.78, 0.84], [0, 1, 1, 0]);
  const y3 = useTransform(scrollYProgress, [0.56, 0.61, 0.78, 0.84], [25, 0, 0, -25]);

  // Feature 4: Bottom-Left (Visible from 87% to 98% scroll)
  const opacity4 = useTransform(scrollYProgress, [0.82, 0.87, 0.98, 1.0], [0, 1, 1, 0]);
  const y4 = useTransform(scrollYProgress, [0.82, 0.87, 0.98, 1.0], [25, 0, 0, -25]);

  // Down Scroll indicator opacity (Fades out quickly)
  const scrollIndicatorOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0]);

  // Loading Screen
  if (!isReady) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-[#0D0D0D]">
        <div className="flex flex-col items-center gap-4 px-6 text-center">
          <span className="text-xs font-semibold tracking-[0.3em] text-gold uppercase">
            Aura Architecture
          </span>
          <h2 className="text-xl md:text-2xl font-bold tracking-widest text-white uppercase">
            Loading Immersive Walkthrough
          </h2>
          <div className="w-48 h-[1px] bg-white/5 relative overflow-hidden mt-2">
            <div
              className="absolute left-0 top-0 h-full bg-gold transition-all duration-300"
              style={{ width: `${(loadedCount / totalFrames) * 100}%` }}
            />
          </div>
          <span className="text-[10px] font-mono text-gray-500 mt-1">
            {Math.floor((loadedCount / totalFrames) * 100)}%
          </span>
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative h-[400vh] bg-[#0d0d0d]" id="immersive-hero-container">
      {/* Sticky Canvas Container */}
      <div className="sticky top-0 h-screen w-full overflow-hidden z-0 bg-[#0d0d0d]">
        <canvas ref={canvasRef} className="w-full h-full block object-cover" />
        
        {/* Soft Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-[#0D0D0D]/60 pointer-events-none z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D0D]/30 via-transparent to-[#0D0D0D]/30 pointer-events-none z-10" />

        {/* --- SCROLL-LINKED TEXT CORNERS --- */}

        {/* Feature 1: TOP-LEFT */}
        <motion.div
          style={{ opacity: opacity1, y: y1 }}
          className="absolute top-[18%] left-6 md:left-16 max-w-sm flex flex-col gap-2 pointer-events-none z-20"
        >
          <div className="flex items-center gap-2">
            <span className="w-5 h-px bg-gold"></span>
            <span className="text-[10px] font-bold tracking-[0.3em] text-gold uppercase">01 / Concept</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white uppercase tracking-tight leading-none">
            Aura Villa I
          </h2>
          <p className="text-xs md:text-sm text-gray-400 font-light leading-relaxed mt-1">
            A structural statement in raw concrete and glass. Structured as a series of cascading monoliths integrated directly into the shoreline cliffs.
          </p>
        </motion.div>

        {/* Feature 2: BOTTOM-RIGHT */}
        <motion.div
          style={{ opacity: opacity2, y: y2 }}
          className="absolute bottom-[18%] right-6 md:right-16 max-w-sm flex flex-col gap-2 pointer-events-none z-20 text-right items-end"
        >
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold tracking-[0.3em] text-gold uppercase">02 / Sourcing</span>
            <span className="w-5 h-px bg-gold"></span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white uppercase tracking-tight leading-none">
            Travertine Wall
          </h2>
          <p className="text-xs md:text-sm text-gray-400 font-light leading-relaxed mt-1">
            Hand-procured stone slabs form a protective structural perimeter, framing clean shadow gaps and establishing a sovereign architectural stance.
          </p>
        </motion.div>

        {/* Feature 3: TOP-RIGHT */}
        <motion.div
          style={{ opacity: opacity3, y: y3 }}
          className="absolute top-[18%] right-6 md:right-16 max-w-sm flex flex-col gap-2 pointer-events-none z-20 text-right items-end"
        >
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold tracking-[0.3em] text-gold uppercase">03 / Orientation</span>
            <span className="w-5 h-px bg-gold"></span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white uppercase tracking-tight leading-none">
            Aegean Horizon
          </h2>
          <p className="text-xs md:text-sm text-gray-400 font-light leading-relaxed mt-1">
            Slabs of frameless sliding glass merge the indoor living space with the horizon, capturing and diffusing seasonal solar paths.
          </p>
        </motion.div>

        {/* Feature 4: BOTTOM-LEFT */}
        <motion.div
          style={{ opacity: opacity4, y: y4 }}
          className="absolute bottom-[18%] left-6 md:left-16 max-w-sm flex flex-col gap-2 pointer-events-none z-20"
        >
          <div className="flex items-center gap-2">
            <span className="w-5 h-px bg-gold"></span>
            <span className="text-[10px] font-bold tracking-[0.3em] text-gold uppercase">04 / Ownership</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white uppercase tracking-tight leading-none">
            Exclusive Estate
          </h2>
          <p className="text-xs md:text-sm text-gray-400 font-light leading-relaxed mt-1">
            A rare residential masterpiece available for private client acquisition. Includes fully-furnished bespoke walnut installations and art curation.
          </p>
        </motion.div>

        {/* Scroll down indicator */}
        <motion.div
          style={{ opacity: scrollIndicatorOpacity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50 pointer-events-none z-20"
        >
          <span className="text-[9px] font-bold tracking-[0.3em] uppercase">Scroll to Explore</span>
          <svg className="w-4 h-4 animate-bounce text-gold" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3"></path>
          </svg>
        </motion.div>
      </div>
    </div>
  );
}
