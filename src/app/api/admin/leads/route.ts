import { NextResponse } from "next/server";
import { getSupabaseClient } from "@/lib/supabase";
import { isUserAdmin } from "@/lib/adminAuth";
import fs from "fs";
import path from "path";

const LOCAL_LEADS_FILE = path.join(process.cwd(), "src", "data", "leads_submissions.json");

function getLocalSubmissions(): any[] {
  try {
    if (fs.existsSync(LOCAL_LEADS_FILE)) {
      const data = fs.readFileSync(LOCAL_LEADS_FILE, "utf-8");
      return JSON.parse(data);
    }
  } catch (e) {
    // ignore
  }
  return [];
}

export async function GET() {
  const isAdmin = await isUserAdmin();
  if (!isAdmin) {
    return NextResponse.json({ error: "Non autorizzato" }, { status: 401 });
  }

  const supabase = getSupabaseClient();
  const localLeads = getLocalSubmissions();

  if (!supabase) {
    return NextResponse.json({
      leads: localLeads,
      plans: { smart: 0, pro: 0, ecom: 0 },
      isCloud: false,
    });
  }

  try {
    const { data: leadsData, error: leadsError } = await supabase
      .from("leads")
      .select("*")
      .order("created_at", { ascending: false });

    const { data: plansData } = await supabase
      .from("admin_settings")
      .select("*")
      .eq("key", "plan_counts")
      .maybeSingle();

    let allLeads = Array.isArray(leadsData) ? leadsData : [];

    // If local has leads not in Supabase yet (e.g. offline dev), merge them
    if (localLeads.length > 0) {
      const existingIds = new Set(allLeads.map((l: any) => l.id));
      for (const loc of localLeads) {
        if (!existingIds.has(loc.id)) {
          allLeads.push(loc);
        }
      }
      allLeads.sort((a: any, b: any) => {
        const da = new Date(a.created_at || a.date).getTime();
        const db = new Date(b.created_at || b.date).getTime();
        return db - da;
      });
    }

    return NextResponse.json({
      leads: allLeads,
      plans: plansData?.value || { smart: 0, pro: 0, ecom: 0 },
      isCloud: !leadsError,
    });
  } catch (e) {
    console.error("GET /api/admin/leads error:", e);
    return NextResponse.json({
      leads: localLeads,
      plans: { smart: 0, pro: 0, ecom: 0 },
      isCloud: false,
    });
  }
}

export async function POST(req: Request) {
  const isAdmin = await isUserAdmin();
  if (!isAdmin) {
    return NextResponse.json({ error: "Non autorizzato" }, { status: 401 });
  }

  const supabase = getSupabaseClient();
  try {
    const body = await req.json();
    const { lead, leads, plans } = body;

    if (supabase) {
      // 1. Single lead update/upsert
      if (lead && lead.id) {
        await supabase.from("leads").upsert([lead], { onConflict: "id" });
      }

      // 2. Multiple leads upsert (NEVER destructive wipe!)
      if (Array.isArray(leads) && leads.length > 0) {
        await supabase.from("leads").upsert(leads, { onConflict: "id" });
      }

      // 3. Plans update
      if (plans) {
        await supabase.from("admin_settings").upsert(
          { key: "plan_counts", value: plans, updated_at: new Date().toISOString() },
          { onConflict: "key" }
        );
      }
    }

    return NextResponse.json({ success: true, isCloud: Boolean(supabase) });
  } catch (e) {
    console.error("POST /api/admin/leads error:", e);
    return NextResponse.json({ error: "Errore durante il salvataggio" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const isAdmin = await isUserAdmin();
  if (!isAdmin) {
    return NextResponse.json({ error: "Non autorizzato" }, { status: 401 });
  }

  try {
    const url = new URL(req.url);
    const id = url.searchParams.get("id");
    const deleteAll = url.searchParams.get("all") === "true";

    const supabase = getSupabaseClient();

    if (deleteAll) {
      if (supabase) {
        await supabase.from("leads").delete().neq("id", "0");
      }
      try {
        if (fs.existsSync(LOCAL_LEADS_FILE)) {
          fs.writeFileSync(LOCAL_LEADS_FILE, JSON.stringify([], null, 2), "utf-8");
        }
      } catch {}
      return NextResponse.json({ success: true, all: true });
    }

    if (!id) {
      return NextResponse.json({ error: "ID mancante" }, { status: 400 });
    }

    if (supabase) {
      await supabase.from("leads").delete().eq("id", id);
    }

    // Also remove from local file if present
    try {
      if (fs.existsSync(LOCAL_LEADS_FILE)) {
        const local = JSON.parse(fs.readFileSync(LOCAL_LEADS_FILE, "utf-8"));
        const filtered = local.filter((l: any) => l.id !== id);
        fs.writeFileSync(LOCAL_LEADS_FILE, JSON.stringify(filtered, null, 2), "utf-8");
      }
    } catch {
      // ignore
    }

    return NextResponse.json({ success: true, id });
  } catch (e) {
    console.error("DELETE /api/admin/leads error:", e);
    return NextResponse.json({ error: "Errore durante l'eliminazione" }, { status: 500 });
  }
}
