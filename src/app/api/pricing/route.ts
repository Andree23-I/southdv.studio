import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getPricing, savePricing, PricingConfig, DEFAULT_PRICING } from "@/lib/pricing";
import { isUserAdmin } from "@/lib/adminAuth";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const data = await getPricing();
    return NextResponse.json(data);
  } catch (err) {
    return NextResponse.json({ pricing: DEFAULT_PRICING, isCloud: false });
  }
}

export async function POST(req: Request) {
  const isAdmin = await isUserAdmin();
  if (!isAdmin) {
    return NextResponse.json({ error: "Accesso non autorizzato" }, { status: 401 });
  }

  try {
    const body = await req.json();
    if (!body || !Array.isArray(body.oneTime) || !Array.isArray(body.subscription)) {
      return NextResponse.json(
        { error: "Formato dati non valido: attesi array oneTime e subscription" },
        { status: 400 }
      );
    }

    const pricingPayload: PricingConfig = {
      oneTime: body.oneTime,
      subscription: body.subscription,
    };

    const res = await savePricing(pricingPayload);
    revalidatePath("/", "layout");
    revalidatePath("/");
    revalidatePath("/prezzi");
    return NextResponse.json({ success: true, pricing: pricingPayload, isCloud: res.isCloud });
  } catch (error) {
    console.error("Pricing POST error:", error);
    return NextResponse.json({ error: "Errore durante il salvataggio dei prezzi" }, { status: 500 });
  }
}
