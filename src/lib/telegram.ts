import { LeadEmailData } from "./mailer";

export async function sendTelegramNotification(
  lead: LeadEmailData
): Promise<{ success: boolean; error?: string }> {
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!botToken || !chatId) {
    // Non configurato nelle variabili d'ambiente, salta silenziosamente
    return { success: false, error: "Telegram bot token o chat ID non configurati." };
  }

  try {
    const cleanPhone = lead.phone ? lead.phone.replace(/[^0-9]/g, "") : null;
    const phoneFormatted = cleanPhone
      ? cleanPhone.startsWith("39")
        ? cleanPhone
        : "39" + cleanPhone
      : null;

    const whatsappLink = phoneFormatted
      ? `https://wa.me/${phoneFormatted}`
      : null;

    const lines: string[] = [
      "🔥 *NUOVA RICHIESTA BOZZA SU SOUTHDV.STUDIO*",
      "━━━━━━━━━━━━━━━━━━━━━━",
      `👤 *Nome:* ${lead.name || "N/D"}`,
      `🏢 *Attività:* ${lead.business || "Non specificata"}`,
      `✉️ *Email:* ${lead.email || "N/D"}`,
      `📱 *Telefono:* ${lead.phone || "Non fornito"}`,
      `💰 *Piano:* ${lead.plan || "Bozza Personalizzata"}`,
    ];

    if (lead.category) {
      lines.push(`🎯 *Settore:* ${lead.category}`);
    }
    if (lead.hasExistingSite) {
      lines.push(`🌐 *Ha già un sito:* ${lead.hasExistingSite}`);
    }
    if (lead.assetsReady) {
      lines.push(`📦 *Materiale pronto:* ${lead.assetsReady}`);
    }
    if (lead.contactPreference) {
      lines.push(`💬 *Preferenza contatto:* ${lead.contactPreference}`);
    }
    if (lead.notes) {
      lines.push(`📝 *Note/Dettagli:* ${lead.notes}`);
    }

    lines.push("━━━━━━━━━━━━━━━━━━━━━━");
    if (whatsappLink) {
      lines.push(`👉 [Apri chat WhatsApp con il cliente](${whatsappLink})`);
    }

    const text = lines.join("\n");

    const response = await fetch(
      `https://api.telegram.org/bot${botToken}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: text,
          parse_mode: "Markdown",
          disable_web_page_preview: true,
        }),
      }
    );

    const result = await response.json();
    if (!response.ok || !result.ok) {
      console.error("Errore invio notifica Telegram:", result);
      return { success: false, error: result.description || "Errore API Telegram" };
    }

    return { success: true };
  } catch (err: any) {
    console.error("Eccezione durante invio Telegram:", err);
    return { success: false, error: err?.message || "Errore sconosciuto" };
  }
}
