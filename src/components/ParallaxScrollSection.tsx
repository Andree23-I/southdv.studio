"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { DEFAULT_PRICING, PricingConfig } from "@/lib/pricingTypes";

export default function ParallaxScrollSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [subSmartPrice, setSubSmartPrice] = useState(
    DEFAULT_PRICING.subscription?.[0]?.priceMonthly || "59,99€"
  );

  useEffect(() => {
    let mounted = true;
    fetch("/api/pricing", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (mounted && data?.pricing?.subscription?.[0]?.priceMonthly) {
          setSubSmartPrice(data.pricing.subscription[0].priceMonthly);
        }
      })
      .catch(() => {});

    const onPricingUpdated = (ev: Event) => {
      const detail = (ev as CustomEvent<PricingConfig>).detail;
      if (mounted && detail?.subscription?.[0]?.priceMonthly) {
        setSubSmartPrice(detail.subscription[0].priceMonthly);
      }
    };

    window.addEventListener("southdv-pricing-updated", onPricingUpdated);
    return () => {
      mounted = false;
      window.removeEventListener("southdv-pricing-updated", onPricingUpdated);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  // Layered parallax horizontal offsets moving in opposite directions
  const xLeft1 = useTransform(smoothProgress, [0, 1], ["0%", "-35%"]);
  const xRight = useTransform(smoothProgress, [0, 1], ["-35%", "0%"]);
  const xLeft2 = useTransform(smoothProgress, [0, 1], ["-5%", "-40%"]);

  return (
    <section
      ref={containerRef}
      className="py-14 sm:py-20 border-y-2 border-black glass-surface overflow-hidden relative select-none font-mono font-black tracking-tighter"
    >
      {/* Background subtle neo grid accent */}
      <div className="absolute inset-0 pointer-events-none neo-grid opacity-30" />

      <div className="flex flex-col gap-3 sm:gap-5 relative z-10">
        {/* ROW 1: Black text gliding left */}
        <motion.div
          style={{ x: xLeft1, willChange: "transform" }}
          className="flex whitespace-nowrap text-4xl sm:text-7xl md:text-8xl text-black uppercase transform-gpu"
        >
          <span className="flex items-center gap-6 pr-6">
            <span>CODICE MODERNO</span>
            <span className="text-[#1c9cf0]">✦</span>
            <span>VELOCITÀ ISTANTANEA</span>
            <span className="text-[#1c9cf0]">✦</span>
            <span>ZERO ANTICIPO</span>
            <span className="text-[#f4212e]">✦</span>
            <span>NEXT.JS 15</span>
            <span className="text-[#1c9cf0]">✦</span>
            <span>SALERNO</span>
            <span className="text-[#1c9cf0]">✦</span>
            <span>CODICE MODERNO</span>
            <span className="text-[#1c9cf0]">✦</span>
            <span>VELOCITÀ ISTANTANEA</span>
            <span className="text-[#1c9cf0]">✦</span>
            <span>ZERO ANTICIPO</span>
            <span className="text-[#f4212e]">✦</span>
          </span>
        </motion.div>

        {/* ROW 2: High-contrast Twitter Blue bar gliding right */}
        <motion.div
          style={{ x: xRight, willChange: "transform" }}
          className="flex whitespace-nowrap text-4xl sm:text-7xl md:text-8xl uppercase transform-gpu"
        >
          <span className="flex items-center gap-6 pr-6 text-[#1c9cf0]">
            <span className="bg-[#1c9cf0] text-white px-4 py-0.5 border-2 border-black shadow-[4px_4px_0px_0px_#000000]">
              DA {subSmartPrice.toUpperCase()} AL MESE
            </span>
            <span className="text-black">■</span>
            <span>HOSTING CLOUD INCLUSO</span>
            <span className="text-black">■</span>
            <span className="bg-[#f4212e] text-white px-4 py-0.5 border-2 border-black shadow-[4px_4px_0px_0px_#000000]">
              NESSUN VINCOLO
            </span>
            <span className="text-black">■</span>
            <span>ASSISTENZA CONTINUA</span>
            <span className="text-black">■</span>
            <span className="bg-[#1c9cf0] text-white px-4 py-0.5 border-2 border-black shadow-[4px_4px_0px_0px_#000000]">
              DA {subSmartPrice.toUpperCase()} AL MESE
            </span>
            <span className="text-black">■</span>
            <span>HOSTING CLOUD INCLUSO</span>
            <span className="text-black">■</span>
          </span>
        </motion.div>

        {/* ROW 3: Twitter Blue text gliding left */}
        <motion.div
          style={{ x: xLeft2, willChange: "transform" }}
          className="flex whitespace-nowrap text-4xl sm:text-7xl md:text-8xl text-[#1c9cf0] uppercase transform-gpu"
        >
          <span className="flex items-center gap-6 pr-6">
            <span>SOUTHDV.STUDIO</span>
            <span className="text-[#f4212e]">✦</span>
            <span>E-COMMERCE REALE</span>
            <span className="text-black">✦</span>
            <span>RISPOSTA IN 15 MINUTI</span>
            <span className="text-[#1c9cf0]">✦</span>
            <span>100% MOBILE FIRST</span>
            <span className="text-[#f4212e]">✦</span>
            <span>SOUTHDV.STUDIO</span>
            <span className="text-[#f4212e]">✦</span>
            <span>E-COMMERCE REALE</span>
            <span className="text-black">✦</span>
            <span>RISPOSTA IN 15 MINUTI</span>
            <span className="text-[#1c9cf0]">✦</span>
          </span>
        </motion.div>
      </div>
    </section>
  );
}
