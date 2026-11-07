import { NextResponse } from "next/server";
import { getSupabaseClient } from "@/lib/supabase";
import { isUserAdmin } from "@/lib/adminAuth";

export async function GET() {
  const isAdmin = await isUserAdmin();
  if (!isAdmin) {
    return NextResponse.json({ error: "Non autorizzato" }, { status: 401 });
  }

  const supabase = getSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ leads: [], plans: { smart: 0, pro: 0, ecom: 0 }, isCloud: false });
  }

  try {
    const { data: leadsData } = await supabase
      .from("leads")
      .select("*")
      .order("created_at", { ascending: false });

    const { data: plansData } = await supabase
      .from("admin_settings")
      .select("*")
      .eq("key", "plan_counts")
      .single();

    return NextResponse.json({
      leads: leadsData || [],
      plans: plansData?.value || { smart: 0, pro: 0, ecom: 0 },
      isCloud: true,
    });
  } catch (e) {
    return NextResponse.json({ leads: [], plans: { smart: 0, pro: 0, ecom: 0 }, isCloud: false });
  }
}

export async function POST(req: Request) {
  const isAdmin = await isUserAdmin();
  if (!isAdmin) {
    return NextResponse.json({ error: "Non autorizzato" }, { status: 401 });
  }

  const supabase = getSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ success: true, savedLocally: true });
  }

  try {
    const body = await req.json();
    const { leads, plans } = body;

    if (Array.isArray(leads)) {
      // Upsert leads
      if (leads.length > 0) {
        await supabase.from("leads").upsert(leads, { onConflict: "id" });
        const ids = leads.map((l: any) => l.id);
        await supabase.from("leads").delete().not("id", "in", `("${ids.join('","')}")`);
      } else {
        await supabase.from("leads").delete().neq("id", "0");
      }
    }

    if (plans) {
      await supabase.from("admin_settings").upsert(
        { key: "plan_counts", value: plans, updated_at: new Date().toISOString() },
        { onConflict: "key" }
      );
    }

    return NextResponse.json({ success: true, isCloud: true });
  } catch (e) {
    console.error("Error saving leads/plans to Supabase:", e);
    return NextResponse.json({ error: "Errore durante il salvataggio" }, { status: 500 });
  }
}
