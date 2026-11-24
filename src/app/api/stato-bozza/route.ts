import { NextResponse } from "next/server";
import { getSupabaseClient } from "@/lib/supabase";
import fs from "fs";
import path from "path";

export const dynamic = "force-dynamic";

const LOCAL_LEADS_FILE = path.join(process.cwd(), "src", "data", "leads_submissions.json");

function extractPreviewUrl(notes?: string | null): string | null {
  if (!notes) return null;
  const urlMatch = notes.match(/https?:\/\/[^\s|"'<>]+/i);
  return urlMatch ? urlMatch[0] : null;
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id")?.trim();

    if (!id) {
      return NextResponse.json(
        { error: "Codice bozza mancante." },
        { status: 400 }
      );
    }

    let leadData: {
      id: string;
      name: string;
      business: string;
      plan: string;
      status: string;
      created_at: string;
      notes?: string | null;
    } | null = null;

    const supabase = getSupabaseClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("leads")
        .select("id, name, business, plan, status, created_at, notes")
        .eq("id", id)
        .maybeSingle();

      if (!error && data) {
        leadData = data;
      }
    }

    // Fallback to local file in dev if not found in Supabase
    if (!leadData && fs.existsSync(LOCAL_LEADS_FILE)) {
      try {
        const raw = fs.readFileSync(LOCAL_LEADS_FILE, "utf-8");
        const localLeads = JSON.parse(raw);
        if (Array.isArray(localLeads)) {
          const found = localLeads.find((l: any) => l.id === id);
          if (found) {
            leadData = {
              id: found.id,
              name: found.name,
              business: found.business || "Non specificato",
              plan: found.plan || "Bozza Personalizzata",
              status: found.status || "Nuovo",
              created_at: found.created_at || new Date().toISOString(),
              notes: found.notes || null,
            };
          }
        }
      } catch {
        // Ignore local parse errors
      }
    }

    if (!leadData) {
      return NextResponse.json(
        { error: "Nessuna bozza trovata con questo codice." },
        { status: 404 }
      );
    }

    const previewUrl = extractPreviewUrl(leadData.notes);

    return NextResponse.json(
      {
        id: leadData.id,
        name: leadData.name,
        business: leadData.business,
        plan: leadData.plan,
        status: leadData.status || "Nuovo",
        created_at: leadData.created_at,
        previewUrl,
      },
      {
        headers: {
          "Cache-Control": "no-store, max-age=0",
        },
      }
    );
  } catch (error) {
    console.error("API /api/stato-bozza error:", error);
    return NextResponse.json(
      { error: "Errore interno durante il recupero dello stato." },
      { status: 500 }
    );
  }
}
