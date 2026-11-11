"use client";

import { useEffect } from "react";
import {
  DEFAULT_GLASS_CONFIG,
  GlassConfig,
  hexToRgbString,
  sanitizeGlassConfig,
} from "@/lib/glassTypes";

export function applyGlassCssVariables(config: GlassConfig) {
  if (typeof document === "undefined") return;
  const safe = sanitizeGlassConfig(config);
  const root = document.documentElement;
  const tintRgb = hexToRgbString(safe.tint);

  root.style.setProperty("--glass-blur", `${safe.blur}px`);
  root.style.setProperty("--glass-opacity", `${safe.opacity}`);
  root.style.setProperty("--glass-saturation", `${safe.saturation}%`);
  root.style.setProperty("--glass-tint", safe.tint);
  root.style.setProperty("--glass-tint-rgb", tintRgb);
  root.style.setProperty("--glass-tint-strength", `${safe.tintStrength}`);
  root.style.setProperty(
    "--glass-edge-opacity",
    safe.edgeLighting ? `${Math.min(0.95, 0.3 + safe.edgeIntensity * 0.65).toFixed(2)}` : "0"
  );
  root.style.setProperty("--glass-radius", `${safe.borderRadius}px`);
}

export default function GlassStyleSync() {
  useEffect(() => {
    applyGlassCssVariables(DEFAULT_GLASS_CONFIG);

    fetch("/api/glass", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (data?.glass) {
          applyGlassCssVariables(data.glass);
        }
      })
      .catch(() => {});

    const onUpdated = (ev: Event) => {
      const detail = (ev as CustomEvent<GlassConfig>).detail;
      if (detail) {
        applyGlassCssVariables(detail);
      }
    };

    window.addEventListener("southdv-glass-updated", onUpdated);
    return () => window.removeEventListener("southdv-glass-updated", onUpdated);
  }, []);

  return null;
}
