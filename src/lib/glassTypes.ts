export interface GlassConfig {
  preset: string;
  blur: number; // px (0 - 40)
  opacity: number; // 0.05 - 0.95
  saturation: number; // % (80 - 220)
  tint: string; // hex color e.g. "#ffffff" | "#1c9cf0"
  tintStrength: number; // 0 - 0.55
  edgeLighting: boolean;
  edgeIntensity: number; // 0 - 1
  borderRadius: number; // px (0 - 28)
}

export interface GlassPreset {
  id: string;
  label: string;
  description: string;
  config: GlassConfig;
}

export const DEFAULT_GLASS_CONFIG: GlassConfig = {
  preset: "frost-studio",
  blur: 18,
  opacity: 0.72,
  saturation: 145,
  tint: "#1c9cf0",
  tintStrength: 0.08,
  edgeLighting: true,
  edgeIntensity: 0.75,
  borderRadius: 16,
};

export const GLASS_PRESETS: GlassPreset[] = [
  {
    id: "frost-studio",
    label: "Frost Studio",
    description: "Vetro satinato bilanciato con leggera sfumatura ciano southdv.",
    config: DEFAULT_GLASS_CONFIG,
  },
  {
    id: "crystal-clear",
    label: "Crystal Clear",
    description: "Alta trasparenza con riflesso speculare netto sui bordi.",
    config: {
      preset: "crystal-clear",
      blur: 12,
      opacity: 0.48,
      saturation: 165,
      tint: "#ffffff",
      tintStrength: 0.14,
      edgeLighting: true,
      edgeIntensity: 0.95,
      borderRadius: 20,
    },
  },
  {
    id: "ocean-cyan",
    label: "Ocean Cyan",
    description: "Tinta brand #1c9cf0 più marcata con saturazione elevata.",
    config: {
      preset: "ocean-cyan",
      blur: 24,
      opacity: 0.65,
      saturation: 185,
      tint: "#1c9cf0",
      tintStrength: 0.22,
      edgeLighting: true,
      edgeIntensity: 0.85,
      borderRadius: 18,
    },
  },
  {
    id: "brutalist-frosted",
    label: "Neo Brutalist",
    description: "Angoli vivi e satinatura compatta ad alta leggibilità.",
    config: {
      preset: "brutalist-frosted",
      blur: 14,
      opacity: 0.88,
      saturation: 120,
      tint: "#f8fafc",
      tintStrength: 0.1,
      edgeLighting: false,
      edgeIntensity: 0.2,
      borderRadius: 4,
    },
  },
];

export function hexToRgbString(hex: string): string {
  const cleaned = hex.replace("#", "").trim();
  const full =
    cleaned.length === 3
      ? cleaned
          .split("")
          .map((c) => c + c)
          .join("")
      : cleaned;

  if (!/^[0-9a-fA-F]{6}$/.test(full)) {
    return "28, 156, 240";
  }

  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  return `${r}, ${g}, ${b}`;
}

function clamp(val: number, min: number, max: number): number {
  if (!Number.isFinite(val)) return min;
  return Math.min(max, Math.max(min, val));
}

export function sanitizeGlassConfig(input: Partial<GlassConfig> | null | undefined): GlassConfig {
  const base = DEFAULT_GLASS_CONFIG;
  if (!input || typeof input !== "object") {
    return { ...base };
  }

  const validHex =
    typeof input.tint === "string" && /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(input.tint.trim())
      ? input.tint.trim()
      : base.tint;

  return {
    preset: typeof input.preset === "string" && input.preset.trim() ? input.preset.trim() : "custom",
    blur: Math.round(clamp(Number(input.blur ?? base.blur), 0, 40)),
    opacity: Number(clamp(Number(input.opacity ?? base.opacity), 0.05, 0.95).toFixed(2)),
    saturation: Math.round(clamp(Number(input.saturation ?? base.saturation), 80, 220)),
    tint: validHex,
    tintStrength: Number(clamp(Number(input.tintStrength ?? base.tintStrength), 0, 0.55).toFixed(2)),
    edgeLighting: typeof input.edgeLighting === "boolean" ? input.edgeLighting : base.edgeLighting,
    edgeIntensity: Number(clamp(Number(input.edgeIntensity ?? base.edgeIntensity), 0, 1).toFixed(2)),
    borderRadius: Math.round(clamp(Number(input.borderRadius ?? base.borderRadius), 0, 28)),
  };
}
