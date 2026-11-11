import { NextRequest, NextResponse } from "next/server";
import { isUserAdmin } from "@/lib/adminAuth";
import { getGlassConfig, saveGlassConfig } from "@/lib/glass";
import { sanitizeGlassConfig } from "@/lib/glassTypes";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const { glass, isCloud } = await getGlassConfig();
    return NextResponse.json(
      { glass, isCloud },
      { headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  } catch (error) {
    console.error("Error reading glass config:", error);
    return NextResponse.json(
      { error: "Errore nel caricamento delle impostazioni glass" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const admin = await isUserAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Non autorizzato" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const sanitized = sanitizeGlassConfig(body);
    const result = await saveGlassConfig(sanitized);

    return NextResponse.json({
      success: result.success,
      glass: result.glass,
      isCloud: result.isCloud,
    });
  } catch (error) {
    console.error("Error saving glass config:", error);
    return NextResponse.json(
      { error: "Errore nel salvataggio delle impostazioni glass" },
      { status: 500 }
    );
  }
}
