"use client";

import React, { useEffect, useRef, useState, useMemo } from "react";

export interface VaporizeAnimationTextProps {
  texts?: string[];
  color?: string;
  fontFamily?: string;
  fontSize?: number;
  fontWeight?: number | string;
  direction?: "left-to-right" | "right-to-left";
  spread?: number;
  vaporizeDuration?: number;
  waitDuration?: number;
  className?: string;
  onComplete?: () => void;
}

interface Particle {
  x: number;
  y: number;
  originalX: number;
  originalY: number;
  size: number;
  color: string;
  opacity: number;
  velocityX: number;
  velocityY: number;
  speed: number;
  turbulence: number;
}

export function VaporizeAnimationText({
  texts = ["southdv.studio"],
  color = "#000000",
  fontFamily = "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  fontSize = 68,
  fontWeight = 900,
  direction = "left-to-right",
  spread = 4,
  vaporizeDuration = 1200,
  waitDuration = 600,
  className = "",
  onComplete,
}: VaporizeAnimationTextProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animFrameRef = useRef<number | null>(null);
  const [animationState, setAnimationState] = useState<"waiting" | "vaporizing">("waiting");
  const vaporizeProgressRef = useRef(0);
  const onCompleteCalledRef = useRef(false);
  const textBoundsRef = useRef<{ minX: number; maxX: number }>({ minX: 0, maxX: 800 });

  const textToRender = texts[0] || "southdv.studio";

  const config = useMemo(
    () => ({
      color,
      font: {
        fontFamily,
        fontSize,
        fontWeight,
      },
      animation: {
        vaporizeDuration,
        waitDuration,
      },
      direction,
      spread,
    }),
    [color, fontFamily, fontSize, fontWeight, direction, spread, vaporizeDuration, waitDuration]
  );

  useEffect(() => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      if (onComplete && !onCompleteCalledRef.current) {
        onCompleteCalledRef.current = true;
        onComplete();
      }
      return;
    }

    let isDestroyed = false;
    let logicalW = typeof window !== "undefined" ? window.innerWidth : 800;
    let logicalH = typeof window !== "undefined" ? window.innerHeight : 600;
    let calculatedFontSize = config.font.fontSize;

    // Fullscreen viewport canvas scaling (No box borders, no clipping!)
    const updateCanvasSize = () => {
      if (!canvasRef.current) return;
      const dpr = typeof window !== "undefined" ? Math.min(window.devicePixelRatio || 1, 2) : 1;
      const w = typeof window !== "undefined" ? window.innerWidth : 800;
      const h = typeof window !== "undefined" ? window.innerHeight : 600;
      logicalW = w;
      logicalH = h;

      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
    };

    const updateFontSize = () => {
      calculatedFontSize = config.font.fontSize;
      if (logicalW < 640) {
        calculatedFontSize = Math.max(26, Math.min(config.font.fontSize, Math.floor(logicalW / (textToRender.length * 0.65))));
      } else if (logicalW < 1024) {
        calculatedFontSize = Math.max(38, Math.min(config.font.fontSize, Math.floor(logicalW / (textToRender.length * 0.6))));
      }
    };

    updateFontSize();
    updateCanvasSize();

    const fontString = `${config.font.fontWeight} ${calculatedFontSize}px ${config.font.fontFamily}`;

    // Sample dense particles from text centered in the whole viewport
    const createParticles = () => {
      ctx.clearRect(0, 0, logicalW, logicalH);
      ctx.fillStyle = config.color;
      ctx.font = fontString;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const centerX = logicalW / 2;
      const centerY = logicalH / 2 - 20;
      ctx.fillText(textToRender, centerX, centerY);

      const dpr = typeof window !== "undefined" ? Math.min(window.devicePixelRatio || 1, 2) : 1;
      const metrics = ctx.measureText(textToRender);
      const textWidth = metrics.width;
      const startX = Math.max(0, centerX - textWidth / 2 - 12);
      const endX = Math.min(logicalW, centerX + textWidth / 2 + 12);
      const startY = Math.max(0, centerY - calculatedFontSize - 10);
      const endY = Math.min(logicalH, centerY + calculatedFontSize + 10);

      textBoundsRef.current = { minX: startX, maxX: endX };

      const scanX = Math.floor(startX * dpr);
      const scanY = Math.floor(startY * dpr);
      const scanW = Math.ceil((endX - startX) * dpr);
      const scanH = Math.ceil((endY - startY) * dpr);

      let imgDataObj;
      try {
        imgDataObj = ctx.getImageData(scanX, scanY, scanW, scanH);
      } catch {
        if (onComplete && !onCompleteCalledRef.current) {
          onCompleteCalledRef.current = true;
          onComplete();
        }
        return;
      }

      const data = imgDataObj.data;
      const newParticles: Particle[] = [];
      const step = logicalW < 768 ? Math.max(3, Math.floor(2.8 * dpr)) : Math.max(2, Math.floor(2.4 * dpr));

      for (let py = 0; py < scanH; py += step) {
        for (let px = 0; px < scanW; px += step) {
          const index = (py * scanW + px) * 4;
          const alpha = data[index + 3];

          if (alpha > 45) {
            const logicalX = startX + px / dpr;
            const logicalY = startY + py / dpr;
            const isAccent = Math.random() > 0.82;

            newParticles.push({
              x: logicalX,
              y: logicalY,
              originalX: logicalX,
              originalY: logicalY,
              size: 2.4,
              color: isAccent ? "#1c9cf0" : "#000000",
              opacity: alpha / 255,
              velocityX: 0,
              velocityY: 0,
              speed: 0,
              turbulence: Math.random() * 0.4 + 0.1,
            });
          }
        }
      }

      particlesRef.current = newParticles;
      ctx.clearRect(0, 0, logicalW, logicalH);
    };

    createParticles();

    let lastTime = performance.now();

    const animate = (timestamp: number) => {
      if (isDestroyed) return;
      const deltaTime = Math.min((timestamp - lastTime) / 1000, 0.1);
      lastTime = timestamp;

      ctx.clearRect(0, 0, logicalW, logicalH);

      const centerX = logicalW / 2;
      const centerY = logicalH / 2 - 20;

      if (animationState === "waiting") {
        ctx.fillStyle = config.color;
        ctx.font = fontString;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(textToRender, centerX, centerY);
      } else {
        vaporizeProgressRef.current += deltaTime * (100 / (config.animation.vaporizeDuration / 1000));
        const progress = Math.min(100, vaporizeProgressRef.current);

        const bounds = textBoundsRef.current;
        const totalSpan = Math.max(20, bounds.maxX - bounds.minX + 25);
        const waveX = bounds.minX + (totalSpan * progress) / 100;

        for (let i = 0; i < particlesRef.current.length; i++) {
          const p = particlesRef.current[i];
          const shouldVaporize = p.originalX <= waveX;

          if (shouldVaporize) {
            if (p.speed === 0) {
              p.speed = Math.random() * config.spread + 2.5;
              const angle = -(Math.random() * Math.PI * 0.7 + 0.15); // Disperse upwards
              p.velocityX = Math.cos(angle) * p.speed + 0.8;
              p.velocityY = Math.sin(angle) * p.speed;
            }

            // Natural smoke float with ample room to disperse into the open void
            p.velocityY -= 0.06;
            p.velocityX *= 0.985;
            p.velocityY *= 0.985;
            p.velocityX += (Math.random() - 0.5) * p.turbulence;

            p.x += p.velocityX;
            p.y += p.velocityY;

            // Fade out smoothly into air
            p.opacity -= deltaTime * 1.3;

            if (p.opacity > 0.01) {
              ctx.fillStyle = p.color;
              ctx.globalAlpha = Math.max(0, p.opacity);
              ctx.fillRect(p.x, p.y, p.size, p.size);
            }
          } else {
            // Intact letters - preserve text color on light/white background
            ctx.fillStyle = config.color;
            ctx.globalAlpha = 1;
            ctx.fillRect(p.originalX, p.originalY, p.size, p.size);
          }
        }

        ctx.globalAlpha = 1;

        if (progress >= 100) {
          if (onComplete && !onCompleteCalledRef.current) {
            onCompleteCalledRef.current = true;
            onComplete();
            return;
          }
        }
      }

      animFrameRef.current = requestAnimationFrame(animate);
    };

    const timer = setTimeout(() => {
      if (!isDestroyed) {
        setAnimationState("vaporizing");
      }
    }, config.animation.waitDuration);

    animFrameRef.current = requestAnimationFrame(animate);

    const handleResize = () => {
      updateFontSize();
      updateCanvasSize();
      createParticles();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      isDestroyed = true;
      clearTimeout(timer);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener("resize", handleResize);
    };
  }, [config, textToRender, animationState, onComplete]);

  return (
    <div
      ref={containerRef}
      className={`fixed inset-0 w-screen h-screen pointer-events-none overflow-hidden ${className}`}
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}
