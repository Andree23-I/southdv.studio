import { NextResponse } from "next/server";
import { getSupabaseClient } from "@/lib/supabase";
import { sendLeadNotification, sendClientTrackingEmail } from "@/lib/mailer";
import { sendTelegramNotification } from "@/lib/telegram";
import fs from "fs";
import path from "path";

const LOCAL_LEADS_FILE = path.join(process.cwd(), "src", "data", "leads_submissions.json");

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      name,
      business,
      email,
      phone,
      category,
      plan,
      hasExistingSite,
      assetsReady,
      contactPreference,
      notes,
    } = body;

    if (!name || !email) {
      return NextResponse.json(
        { error: "Nome ed Email sono obbligatori." },
        { status: 400 }
      );
    }

    const leadId = "lead-" + Date.now();
    const today = new Date().toISOString().split("T")[0];

    const notesSummary = [
      category ? `Settore: ${category}` : null,
      hasExistingSite ? `Sito attuale: ${hasExistingSite}` : null,
      assetsReady ? `Materiale: ${assetsReady}` : null,
      contactPreference ? `Preferenza contatto: ${contactPreference}` : null,
      notes ? `Dettagli: ${notes}` : null,
    ]
      .filter(Boolean)
      .join(" | ");

    const leadRecord = {
      id: leadId,
      name: name.trim(),
      business: business ? business.trim() : "Non specificato",
      email: email.trim(),
      phone: phone ? phone.trim() : null,
      plan: plan || "Vetrina Pro (79,99€)",
      date: today,
      status: "Nuovo",
      notes: notesSummary,
      created_at: new Date().toISOString(),
    };

    let savedToCloud = false;
    const supabase = getSupabaseClient();

    if (supabase) {
      try {
        const { error } = await supabase.from("leads").insert([leadRecord]);
        if (!error) {
          savedToCloud = true;
        } else {
          console.error("Supabase leads insert error:", error);
        }
      } catch (err) {
        console.error("Supabase exception:", err);
      }
    }

    // Always keep a local copy when running on a writable disk
    try {
      const dir = path.dirname(LOCAL_LEADS_FILE);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      let existing: any[] = [];
      if (fs.existsSync(LOCAL_LEADS_FILE)) {
        try {
          existing = JSON.parse(fs.readFileSync(LOCAL_LEADS_FILE, "utf-8"));
        } catch {
          existing = [];
        }
      }
      existing.unshift(leadRecord);
      fs.writeFileSync(LOCAL_LEADS_FILE, JSON.stringify(existing, null, 2), "utf-8");
    } catch {
      // Ignored if on read-only serverless environment
    }

    // Send immediate email & Telegram notifications
    let emailSent = false;
    let emailError: string | null = null;
    let telegramSent = false;

    const leadPayload = {
      ...leadRecord,
      category,
      hasExistingSite,
      assetsReady,
      contactPreference,
      notes,
    };

    try {
      const [emailRes, clientEmailRes, telegramRes] = await Promise.allSettled([
        sendLeadNotification(leadPayload),
        sendClientTrackingEmail(leadPayload),
        sendTelegramNotification(leadPayload),
      ]);

      if (emailRes.status === "fulfilled") {
        emailSent = emailRes.value.success;
        if (!emailRes.value.success) {
          emailError = emailRes.value.error || "Email non inviata";
        }
      }

      if (clientEmailRes.status === "fulfilled" && !clientEmailRes.value.success) {
        console.warn("Client tracking email warning:", clientEmailRes.value.error);
      }

      if (telegramRes.status === "fulfilled") {
        telegramSent = telegramRes.value.success;
      }
    } catch (notifErr: any) {
      console.error("Errore durante invio notifiche:", notifErr);
    }

    return NextResponse.json({
      success: true,
      id: leadId,
      trackingUrl: `https://southdvstudio.eu/stato-bozza?id=${leadId}`,
      savedToCloud,
      emailSent,
      telegramSent,
      emailError,
      message: "Richiesta bozza ricevuta con successo!",
    });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "Errore interno durante l'elaborazione della richiesta." },
      { status: 500 }
    );
  }
}
