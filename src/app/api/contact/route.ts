import { NextResponse } from "next/server";
import { getSupabaseClient } from "@/lib/supabase";
import { sendLeadNotification } from "@/lib/mailer";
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

    // Send immediate email notification to management@southdvstudio.eu
    let emailSent = false;
    let emailError: string | null = null;
    try {
      const emailRes = await sendLeadNotification({
        ...leadRecord,
        category,
        hasExistingSite,
        assetsReady,
        contactPreference,
        notes,
      });
      emailSent = emailRes.success;
      if (!emailRes.success) {
        emailError = emailRes.error || "Email not sent";
        console.warn("Avviso invio email lead:", emailRes.error);
      }
    } catch (mailErr: any) {
      emailError = mailErr?.message || "Eccezione durante invio email";
      console.error("Errore imprevisto invio email notifica:", mailErr);
    }

    return NextResponse.json({
      success: true,
      id: leadId,
      savedToCloud,
      emailSent,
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
