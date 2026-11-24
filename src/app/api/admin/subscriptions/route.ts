import { NextResponse } from "next/server";
import { isUserAdmin } from "@/lib/adminAuth";
import {
  getSubscriptions,
  saveSubscription,
  deleteSubscription,
  calculateSubscriptionMetrics,
  SubscriptionItem,
} from "@/lib/subscriptions";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET() {
  const isAdmin = await isUserAdmin();
  if (!isAdmin) {
    return NextResponse.json({ error: "Non autorizzato" }, { status: 401 });
  }

  try {
    const { subscriptions, isCloud } = await getSubscriptions();
    const metrics = calculateSubscriptionMetrics(subscriptions);

    return NextResponse.json({
      subscriptions,
      metrics,
      isCloud,
    });
  } catch (error) {
    console.error("GET /api/admin/subscriptions error:", error);
    return NextResponse.json(
      { error: "Errore nel caricamento degli abbonamenti" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  const isAdmin = await isUserAdmin();
  if (!isAdmin) {
    return NextResponse.json({ error: "Non autorizzato" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { subscription } = body as { subscription?: SubscriptionItem };

    if (!subscription || !subscription.id || !subscription.clientName) {
      return NextResponse.json(
        { error: "Dati abbonamento incompleti (id o nome mancante)" },
        { status: 400 }
      );
    }

    const result = await saveSubscription(subscription);

    return NextResponse.json({
      success: true,
      isCloud: result.isCloud,
      subscription,
    });
  } catch (error) {
    console.error("POST /api/admin/subscriptions error:", error);
    return NextResponse.json(
      { error: "Errore durante il salvataggio dell'abbonamento" },
      { status: 500 }
    );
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

    if (!id) {
      return NextResponse.json({ error: "ID mancante" }, { status: 400 });
    }

    const result = await deleteSubscription(id);

    return NextResponse.json({
      success: true,
      isCloud: result.isCloud,
      deletedId: id,
    });
  } catch (error) {
    console.error("DELETE /api/admin/subscriptions error:", error);
    return NextResponse.json(
      { error: "Errore durante l'eliminazione dell'abbonamento" },
      { status: 500 }
    );
  }
}
