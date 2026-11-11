import fs from "fs/promises";
import path from "path";
import { getSupabaseClient } from "./supabase";
import {
  DEFAULT_GLASS_CONFIG,
  GlassConfig,
  sanitizeGlassConfig,
} from "./glassTypes";

export type { GlassConfig } from "./glassTypes";
export { DEFAULT_GLASS_CONFIG, GLASS_PRESETS } from "./glassTypes";

const GLASS_FILE = path.join(process.cwd(), "src", "data", "glass.json");
const SETTINGS_KEY = "glass_config";

export async function getGlassConfig(): Promise<{
  glass: GlassConfig;
  isCloud: boolean;
}> {
  const supabase = getSupabaseClient();

  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("admin_settings")
        .select("value")
        .eq("key", SETTINGS_KEY)
        .single();

      if (!error && data && data.value && typeof data.value === "object") {
        return {
          glass: sanitizeGlassConfig(data.value as Partial<GlassConfig>),
          isCloud: true,
        };
      }
    } catch (e) {
      console.error("Supabase read glass error:", e);
    }
  }

  try {
    const raw = await fs.readFile(GLASS_FILE, "utf-8");
    const parsed = JSON.parse(raw) as Partial<GlassConfig>;
    return {
      glass: sanitizeGlassConfig(parsed),
      isCloud: Boolean(supabase),
    };
  } catch {
    return {
      glass: { ...DEFAULT_GLASS_CONFIG },
      isCloud: Boolean(supabase),
    };
  }
}

export async function saveGlassConfig(config: GlassConfig): Promise<{
  success: boolean;
  glass: GlassConfig;
  isCloud: boolean;
}> {
  const supabase = getSupabaseClient();
  const sanitized = sanitizeGlassConfig(config);
  let cloudSaved = false;

  try {
    const dir = path.dirname(GLASS_FILE);
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(GLASS_FILE, JSON.stringify(sanitized, null, 2), "utf-8");
  } catch (e) {
    console.warn("Local file glass save skipped/failed (normal on Vercel):", e);
  }

  if (supabase) {
    try {
      const { error } = await supabase.from("admin_settings").upsert(
        {
          key: SETTINGS_KEY,
          value: sanitized,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "key" }
      );
      if (!error) {
        cloudSaved = true;
      } else {
        console.error("Supabase save glass error:", error);
      }
    } catch (e) {
      console.error("Supabase save glass exception:", e);
    }
  }

  return {
    success: true,
    glass: sanitized,
    isCloud: cloudSaved,
  };
}
