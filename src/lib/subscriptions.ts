import fs from "fs";
import path from "path";
import { getSupabaseClient } from "./supabase";
import { SubscriptionItem } from "./subscriptionTypes";

export * from "./subscriptionTypes";

const DATA_FILE = path.join(process.cwd(), "src", "data", "subscriptions.json");

function getLocalSubscriptions(): SubscriptionItem[] {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const content = fs.readFileSync(DATA_FILE, "utf-8");
      const parsed = JSON.parse(content);
      if (Array.isArray(parsed)) {
        return parsed.filter(
          (s: any) => s && s.id !== "sub-1" && s.id !== "sub-2" && s.id !== "sub-3"
        );
      }
    }
  } catch (err) {
    // ignore
  }
  return [];
}

function writeLocalSubscriptions(items: SubscriptionItem[]): void {
  try {
    const dir = path.dirname(DATA_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    const cleanItems = items.filter(
      (s) => s && s.id !== "sub-1" && s.id !== "sub-2" && s.id !== "sub-3"
    );
    fs.writeFileSync(DATA_FILE, JSON.stringify(cleanItems, null, 2), "utf-8");
  } catch (err) {
    // on read-only environments (e.g. Vercel), ignore local write
  }
}

/**
 * Fetch all subscriptions from Supabase.
 */
export async function getSubscriptions(): Promise<{
  subscriptions: SubscriptionItem[];
  isCloud: boolean;
}> {
  const supabase = getSupabaseClient();

  if (!supabase) {
    return { subscriptions: getLocalSubscriptions(), isCloud: false };
  }

  try {
    // 1. Dedicated `subscriptions` table in Supabase
    const { data: tableData, error: tableError } = await supabase
      .from("subscriptions")
      .select("*")
      .order("created_at", { ascending: false });

    if (!tableError && Array.isArray(tableData)) {
      const mapped: SubscriptionItem[] = tableData
        .filter((row: any) => row.id !== "sub-1" && row.id !== "sub-2" && row.id !== "sub-3")
        .map((row: any) => ({
          id: String(row.id),
          clientName: row.client_name ?? row.clientName ?? "",
          businessName: row.business_name ?? row.businessName ?? "",
          email: row.email ?? "",
          phone: row.phone ?? "",
          domain: row.domain ?? "",
          plan: row.plan ?? "",
          billingCycle: (row.billing_cycle ?? row.billingCycle ?? "mensile") as any,
          amount: Number(row.amount ?? 0),
          startDate: row.start_date ?? row.startDate ?? "",
          renewalDate: row.renewal_date ?? row.renewalDate ?? "",
          paymentMethod: (row.payment_method ?? row.paymentMethod ?? "Bonifico") as any,
          status: (row.status ?? "Attivo") as any,
          autoRenew: row.auto_renew !== false,
          notes: row.notes ?? "",
          createdAt: row.created_at ?? row.createdAt,
          updatedAt: row.updated_at ?? row.updatedAt,
        }));

      writeLocalSubscriptions(mapped);
      return { subscriptions: mapped, isCloud: true };
    }

    if (tableError) {
      console.warn("Table 'subscriptions' query error:", tableError.message);
    }

    // 2. Fallback to `admin_settings` key "subscriptions"
    const { data: settingsData, error: settingsError } = await supabase
      .from("admin_settings")
      .select("value")
      .eq("key", "subscriptions")
      .maybeSingle();

    if (!settingsError && settingsData?.value && Array.isArray(settingsData.value)) {
      const cleanList = (settingsData.value as SubscriptionItem[]).filter(
        (s) => s && s.id !== "sub-1" && s.id !== "sub-2" && s.id !== "sub-3"
      );
      writeLocalSubscriptions(cleanList);
      return { subscriptions: cleanList, isCloud: true };
    }

    return { subscriptions: [], isCloud: true };
  } catch (err) {
    console.error("Error getting subscriptions from Supabase:", err);
    return { subscriptions: getLocalSubscriptions(), isCloud: false };
  }
}

/**
 * Save / Upsert a single subscription.
 */
export async function saveSubscription(
  item: SubscriptionItem
): Promise<{ success: boolean; isCloud: boolean }> {
  const supabase = getSupabaseClient();
  const now = new Date().toISOString();

  const itemToSave: SubscriptionItem = {
    ...item,
    id: String(item.id || `sub-${Date.now()}`),
    clientName: item.clientName.trim(),
    businessName: item.businessName?.trim() || "",
    email: item.email.trim(),
    phone: item.phone?.trim() || "",
    domain: item.domain?.trim() || "",
    plan: item.plan || "Vetrina Smart (59,99€/mese)",
    billingCycle: item.billingCycle || "mensile",
    amount: Number(item.amount) || 0,
    startDate: item.startDate || now.split("T")[0],
    renewalDate: item.renewalDate || "",
    paymentMethod: item.paymentMethod || "Bonifico",
    status: item.status || "Attivo",
    autoRenew: item.autoRenew !== false,
    notes: item.notes?.trim() || "",
    createdAt: item.createdAt || now,
    updatedAt: now,
  };

  let isCloud = false;

  if (supabase) {
    try {
      // 1. Upsert into Supabase `subscriptions` table
      const { error: tableError } = await supabase.from("subscriptions").upsert(
        {
          id: itemToSave.id,
          client_name: itemToSave.clientName,
          business_name: itemToSave.businessName,
          email: itemToSave.email,
          phone: itemToSave.phone,
          domain: itemToSave.domain,
          plan: itemToSave.plan,
          billing_cycle: itemToSave.billingCycle,
          amount: itemToSave.amount,
          start_date: itemToSave.startDate,
          renewal_date: itemToSave.renewalDate,
          payment_method: itemToSave.paymentMethod,
          status: itemToSave.status,
          auto_renew: itemToSave.autoRenew,
          notes: itemToSave.notes,
          updated_at: now,
        },
        { onConflict: "id" }
      );

      if (!tableError) {
        isCloud = true;
      } else {
        console.error("Supabase table 'subscriptions' upsert error:", tableError);
      }

      // 2. Also keep admin_settings key "subscriptions" in sync as clean backup
      const { data: currentSettings } = await supabase
        .from("admin_settings")
        .select("value")
        .eq("key", "subscriptions")
        .maybeSingle();

      let currentList: SubscriptionItem[] = [];
      if (currentSettings?.value && Array.isArray(currentSettings.value)) {
        currentList = (currentSettings.value as SubscriptionItem[]).filter(
          (s) => s && s.id !== "sub-1" && s.id !== "sub-2" && s.id !== "sub-3"
        );
      }

      const existIdx = currentList.findIndex((s) => s.id === itemToSave.id);
      if (existIdx >= 0) {
        currentList[existIdx] = itemToSave;
      } else {
        currentList = [itemToSave, ...currentList];
      }

      const { error: settingsError } = await supabase.from("admin_settings").upsert(
        {
          key: "subscriptions",
          value: currentList,
          updated_at: now,
        },
        { onConflict: "key" }
      );

      if (!settingsError) isCloud = true;
    } catch (err) {
      console.error("Error saving subscription to Supabase:", err);
    }
  }

  // Update local file for development
  const localList = getLocalSubscriptions();
  const existIdx = localList.findIndex((s) => s.id === itemToSave.id);
  let updatedLocal: SubscriptionItem[];
  if (existIdx >= 0) {
    updatedLocal = [...localList];
    updatedLocal[existIdx] = itemToSave;
  } else {
    updatedLocal = [itemToSave, ...localList];
  }
  writeLocalSubscriptions(updatedLocal);

  return { success: true, isCloud };
}

/**
 * Delete a subscription by id.
 */
export async function deleteSubscription(
  id: string
): Promise<{ success: boolean; isCloud: boolean }> {
  const supabase = getSupabaseClient();
  let isCloud = false;

  if (supabase) {
    try {
      // 1. Delete from dedicated table
      const { error: tableError } = await supabase
        .from("subscriptions")
        .delete()
        .eq("id", id);

      if (!tableError) isCloud = true;

      // 2. Also delete from admin_settings
      const { data: currentSettings } = await supabase
        .from("admin_settings")
        .select("value")
        .eq("key", "subscriptions")
        .maybeSingle();

      if (currentSettings?.value && Array.isArray(currentSettings.value)) {
        const filtered = (currentSettings.value as SubscriptionItem[]).filter(
          (s) => s && s.id !== id && s.id !== "sub-1" && s.id !== "sub-2" && s.id !== "sub-3"
        );
        await supabase.from("admin_settings").upsert(
          {
            key: "subscriptions",
            value: filtered,
            updated_at: new Date().toISOString(),
          },
          { onConflict: "key" }
        );
      }
    } catch (err) {
      console.error("Error deleting subscription from Supabase:", err);
    }
  }

  const localList = getLocalSubscriptions();
  const updatedLocal = localList.filter((s) => s.id !== id);
  writeLocalSubscriptions(updatedLocal);

  return { success: true, isCloud };
}
