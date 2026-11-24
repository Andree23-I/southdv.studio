import fs from "fs";
import path from "path";
import { getSupabaseClient } from "./supabase";
import {
  SubscriptionItem,
  INITIAL_DEMO_SUBSCRIPTIONS,
} from "./subscriptionTypes";

export * from "./subscriptionTypes";

const DATA_FILE = path.join(process.cwd(), "src", "data", "subscriptions.json");

function getLocalSubscriptions(): SubscriptionItem[] {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const content = fs.readFileSync(DATA_FILE, "utf-8");
      const parsed = JSON.parse(content);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    } else {
      // Initialize with demo data
      const dir = path.dirname(DATA_FILE);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      fs.writeFileSync(
        DATA_FILE,
        JSON.stringify(INITIAL_DEMO_SUBSCRIPTIONS, null, 2),
        "utf-8"
      );
      return INITIAL_DEMO_SUBSCRIPTIONS;
    }
  } catch (err) {
    console.error("Error reading local subscriptions.json:", err);
  }
  return INITIAL_DEMO_SUBSCRIPTIONS;
}

function writeLocalSubscriptions(items: SubscriptionItem[]): void {
  try {
    const dir = path.dirname(DATA_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(items, null, 2), "utf-8");
  } catch (err) {
    console.error("Error writing local subscriptions.json:", err);
  }
}

/**
 * Fetch all subscriptions.
 * Prioritizes Supabase (table or admin_settings fallback), merges with local storage.
 */
export async function getSubscriptions(): Promise<{
  subscriptions: SubscriptionItem[];
  isCloud: boolean;
}> {
  const localList = getLocalSubscriptions();
  const supabase = getSupabaseClient();

  if (!supabase) {
    return { subscriptions: localList, isCloud: false };
  }

  try {
    // 1. Try dedicated `subscriptions` table
    const { data: tableData, error: tableError } = await supabase
      .from("subscriptions")
      .select("*")
      .order("created_at", { ascending: false });

    if (!tableError && Array.isArray(tableData) && tableData.length > 0) {
      // Map db snake_case to camelCase if necessary
      const mapped = tableData.map((row: any) => ({
        id: row.id,
        clientName: row.client_name ?? row.clientName,
        businessName: row.business_name ?? row.businessName ?? "",
        email: row.email,
        phone: row.phone ?? "",
        domain: row.domain ?? "",
        plan: row.plan,
        billingCycle: (row.billing_cycle ?? row.billingCycle ?? "mensile") as any,
        amount: Number(row.amount ?? 0),
        startDate: row.start_date ?? row.startDate ?? "",
        renewalDate: row.renewal_date ?? row.renewalDate ?? "",
        paymentMethod: (row.payment_method ?? row.paymentMethod ?? "Bonifico") as any,
        status: (row.status ?? "Attivo") as any,
        autoRenew: row.auto_renew ?? row.autoRenew ?? true,
        notes: row.notes ?? "",
        createdAt: row.created_at ?? row.createdAt,
        updatedAt: row.updated_at ?? row.updatedAt,
      }));
      writeLocalSubscriptions(mapped);
      return { subscriptions: mapped, isCloud: true };
    }

    // 2. Fallback to `admin_settings` key "subscriptions"
    const { data: settingsData, error: settingsError } = await supabase
      .from("admin_settings")
      .select("value")
      .eq("key", "subscriptions")
      .maybeSingle();

    if (!settingsError && settingsData?.value && Array.isArray(settingsData.value)) {
      writeLocalSubscriptions(settingsData.value);
      return { subscriptions: settingsData.value as SubscriptionItem[], isCloud: true };
    }

    // If Supabase is connected but empty, initialize it with local data
    if (localList.length > 0) {
      await supabase.from("admin_settings").upsert(
        {
          key: "subscriptions",
          value: localList,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "key" }
      );
    }

    return { subscriptions: localList, isCloud: true };
  } catch (err) {
    console.error("Error getting subscriptions:", err);
    return { subscriptions: localList, isCloud: false };
  }
}

/**
 * Save / Upsert a single subscription.
 */
export async function saveSubscription(
  item: SubscriptionItem
): Promise<{ success: boolean; isCloud: boolean }> {
  const localList = getLocalSubscriptions();
  const existingIndex = localList.findIndex((s) => s.id === item.id);
  const now = new Date().toISOString();

  const itemToSave: SubscriptionItem = {
    ...item,
    updatedAt: now,
    createdAt: item.createdAt || now,
  };

  let updatedList: SubscriptionItem[];
  if (existingIndex >= 0) {
    updatedList = [...localList];
    updatedList[existingIndex] = itemToSave;
  } else {
    updatedList = [itemToSave, ...localList];
  }

  writeLocalSubscriptions(updatedList);

  const supabase = getSupabaseClient();
  let isCloud = false;

  if (supabase) {
    try {
      // 1. Try dedicated table first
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
        // Fallback to admin_settings
        const { error: settingsError } = await supabase.from("admin_settings").upsert(
          {
            key: "subscriptions",
            value: updatedList,
            updated_at: now,
          },
          { onConflict: "key" }
        );
        if (!settingsError) isCloud = true;
      }
    } catch (err) {
      console.error("Error saving subscription to Supabase:", err);
    }
  }

  return { success: true, isCloud };
}

/**
 * Delete a subscription by id.
 */
export async function deleteSubscription(
  id: string
): Promise<{ success: boolean; isCloud: boolean }> {
  const localList = getLocalSubscriptions();
  const updatedList = localList.filter((s) => s.id !== id);
  writeLocalSubscriptions(updatedList);

  const supabase = getSupabaseClient();
  let isCloud = false;

  if (supabase) {
    try {
      // Try table delete
      await supabase.from("subscriptions").delete().eq("id", id);
      // Also update admin_settings fallback
      await supabase.from("admin_settings").upsert(
        {
          key: "subscriptions",
          value: updatedList,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "key" }
      );
      isCloud = true;
    } catch (err) {
      console.error("Error deleting subscription from Supabase:", err);
    }
  }

  return { success: true, isCloud };
}

/**
 * Calculates key subscription metrics.
 */
export function calculateSubscriptionMetrics(items: SubscriptionItem[]) {
  const now = new Date();
  const thirtyDaysLater = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);

  let activeCount = 0;
  let renewingCount = 0;
  let suspendedCount = 0;
  let cancelledCount = 0;
  let mrr = 0;

  for (const item of items) {
    if (item.status === "Attivo") {
      activeCount++;
      const monthlyAmount =
        item.billingCycle === "annuale" ? item.amount / 12 : item.amount;
      mrr += monthlyAmount;
    } else if (item.status === "In Rinnovo") {
      renewingCount++;
      const monthlyAmount =
        item.billingCycle === "annuale" ? item.amount / 12 : item.amount;
      mrr += monthlyAmount;
    } else if (item.status === "In Sospeso") {
      suspendedCount++;
    } else if (item.status === "Cancellato") {
      cancelledCount++;
    }

    // Check if renewal is within 30 days
    if (item.renewalDate) {
      const renDate = new Date(item.renewalDate);
      if (renDate >= now && renDate <= thirtyDaysLater) {
        // counted as upcoming renewal
      }
    }
  }

  const arr = mrr * 12;

  return {
    total: items.length,
    activeCount,
    renewingCount,
    suspendedCount,
    cancelledCount,
    mrr: Math.round(mrr * 100) / 100,
    arr: Math.round(arr * 100) / 100,
  };
}
