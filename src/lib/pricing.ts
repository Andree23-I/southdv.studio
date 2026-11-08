import fs from "fs";
import path from "path";
import { getSupabaseClient } from "./supabase";
import { PricingConfig, DEFAULT_PRICING } from "./pricingTypes";

export * from "./pricingTypes";

const DATA_FILE = path.join(process.cwd(), "src", "data", "pricing.json");

function getLocalPricing(): PricingConfig {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const content = fs.readFileSync(DATA_FILE, "utf-8");
      const parsed = JSON.parse(content);
      if (parsed && Array.isArray(parsed.oneTime) && Array.isArray(parsed.subscription)) {
        return parsed;
      }
    }
  } catch (err) {
    console.error("Error reading local pricing.json:", err);
  }
  return DEFAULT_PRICING;
}

export async function getPricing(): Promise<{ pricing: PricingConfig; isCloud: boolean }> {
  const supabase = getSupabaseClient();
  const localConfig = getLocalPricing();

  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("admin_settings")
        .select("value")
        .eq("key", "pricing_plans")
        .maybeSingle();

      if (!error && data?.value && Array.isArray(data.value.oneTime) && Array.isArray(data.value.subscription)) {
        return { pricing: data.value as PricingConfig, isCloud: true };
      }
    } catch (err) {
      console.error("Error fetching pricing from Supabase:", err);
    }
  }

  return { pricing: localConfig, isCloud: false };
}

export async function savePricing(pricing: PricingConfig): Promise<{ success: boolean; isCloud: boolean }> {
  const supabase = getSupabaseClient();
  let isCloud = false;

  // 1. Save to local file if writable
  try {
    const dir = path.dirname(DATA_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(pricing, null, 2), "utf-8");
  } catch (err) {
    console.error("Error saving local pricing.json:", err);
  }

  // 2. Save to Supabase admin_settings
  if (supabase) {
    try {
      const { error } = await supabase.from("admin_settings").upsert(
        {
          key: "pricing_plans",
          value: pricing,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "key" }
      );

      if (!error) {
        isCloud = true;
      } else {
        console.error("Supabase upsert pricing error:", error);
      }
    } catch (err) {
      console.error("Error saving pricing to Supabase:", err);
    }
  }

  return { success: true, isCloud };
}
