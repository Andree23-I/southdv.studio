"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { VaporizeAnimationText } from "./ui/vaporize-animation-text";

export default function Preloader() {
  const [mounted, setMounted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  const finishLoading = useCallback(() => {
    setIsLoading(false);
    if (typeof document !== "undefined") {
      document.body.style.overflow = "";
    }
  }, []);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    // 1. Lock scroll during preloader
    if (isLoading) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isLoading, mounted]);

  // 2. Guaranteed safety timeout: NEVER stays on screen longer than 2.1s
  useEffect(() => {
    if (!mounted) return;
    const safetyTimer = setTimeout(() => {
      finishLoading();
    }, 2100);

    return () => clearTimeout(safetyTimer);
  }, [finishLoading, mounted]);

  // 3. Smooth progress bar 0 -> 100% in 1.8s
  useEffect(() => {
    if (!mounted || !isLoading) return;
    const startTime = performance.now();
    const duration = 1800;

    let frameId: number;
    const updateProgress = () => {
      const elapsed = performance.now() - startTime;
      const current = Math.min(100, Math.floor((elapsed / duration) * 100));
      setProgress(current);
      if (current < 100 && isLoading) {
        frameId = requestAnimationFrame(updateProgress);
      }
    };

    frameId = requestAnimationFrame(updateProgress);
    return () => cancelAnimationFrame(frameId);
  }, [isLoading, mounted]);

  if (!mounted) return null;

  return (
    <AnimatePresence mode="wait">
      {isLoading && (
        <motion.div
          key="site-preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.45, ease: "easeOut" },
          }}
          className="fixed inset-0 z-[999999] bg-white flex flex-col items-center justify-center p-4 select-none"
        >
          {/* Subtle Cyber Neo-Grid Background */}
          <div className="absolute inset-0 pointer-events-none neo-grid opacity-30" />

          {/* Skip Button in Top Right */}
          <button
            onClick={finishLoading}
            aria-label="Salta animazione"
            className="absolute top-6 right-6 font-mono text-xs uppercase tracking-widest text-zinc-500 hover:text-[#1c9cf0] hover:border-[#1c9cf0] transition-colors border border-zinc-300 px-3 py-1.5 bg-white/90 cursor-pointer"
          >
            SALTA [ESC]
          </button>

          {/* Vaporize Animation Text - Fullscreen Viewport Canvas */}
          <VaporizeAnimationText
            texts={["southdv.studio"]}
            fontSize={74}
            fontWeight={900}
            color="#000000"
            direction="left-to-right"
            vaporizeDuration={1250}
            waitDuration={550}
            onComplete={finishLoading}
          />

          {/* Neo-brutalist Loading Indicator at Bottom */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.3 }}
            className="absolute bottom-12 sm:bottom-16 z-20 flex flex-col items-center gap-2.5 w-full max-w-xs px-4 pointer-events-none"
          >
            {/* Neo Progress Bar */}
            <div className="w-full h-2 bg-zinc-100 border border-zinc-300 overflow-hidden relative">
              <div
                className="h-full bg-[#1c9cf0] transition-all duration-75 ease-linear shadow-[0_0_8px_#1c9cf0]"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Status info */}
            <div className="w-full flex items-center justify-between font-mono text-[11px] text-zinc-600 uppercase tracking-wider">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1c9cf0] animate-pulse" />
                INITIALIZING STUDIO
              </span>
              <span className="text-[#1c9cf0] font-bold">{progress}%</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
