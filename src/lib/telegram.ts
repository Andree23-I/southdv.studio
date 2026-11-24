import { LeadEmailData, sendCustomEmail } from "./mailer";
import { getSupabaseClient } from "./supabase";
import { getPricing, savePricing, PricingConfig, DEFAULT_PRICING } from "./pricing";
import fs from "fs";
import path from "path";

export interface LeadRecord {
  id: string;
  name: string;
  business: string;
  email: string;
  phone?: string | null;
  plan: string;
  date?: string;
  status: "Nuovo" | "In Lavorazione" | "Bozza Pronta" | "Completato" | string;
  notes?: string;
  created_at?: string;
}

function escapeHtml(str: string = ""): string {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function getTelegramConfig() {
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  return { botToken, chatId };
}

export function formatLeadCard(lead: Partial<LeadRecord>) {
  const cleanPhone = lead.phone ? lead.phone.replace(/[^0-9]/g, "") : null;
  const phoneFormatted = cleanPhone
    ? cleanPhone.startsWith("39")
      ? cleanPhone
      : "39" + cleanPhone
    : null;

  const whatsappLink = phoneFormatted ? `https://wa.me/${phoneFormatted}` : null;

  let statusEmoji = "🆕";
  if (lead.status === "In Lavorazione") statusEmoji = "🟡";
  if (lead.status === "Bozza Pronta") statusEmoji = "🎨";
  if (lead.status === "Completato") statusEmoji = "✅";

  const leadShortId = (lead.id || "").replace("lead-", "").slice(-6);

  const lines = [
    `📌 <b>RICHIESTA BOZZA #${escapeHtml(leadShortId)}</b>`,
    "━━━━━━━━━━━━━━━━━━━━━━",
    `👤 <b>Cliente:</b> ${escapeHtml(lead.name || "N/D")}`,
    `🏢 <b>Attività:</b> ${escapeHtml(lead.business || "Non specificata")}`,
    `📱 <b>Telefono:</b> <code>${escapeHtml(lead.phone || "Non fornito")}</code>`,
    `✉️ <b>Email:</b> ${escapeHtml(lead.email || "N/D")}`,
    `💰 <b>Piano:</b> ${escapeHtml(lead.plan || "Bozza Personalizzata")}`,
    `🏷️ <b>Stato:</b> ${statusEmoji} <b>${escapeHtml(lead.status || "Nuovo")}</b>`,
  ];

  if (lead.notes) {
    lines.push(`📝 <b>Dettagli:</b> <i>${escapeHtml(lead.notes)}</i>`);
  }
  if (lead.date || lead.created_at) {
    lines.push(`📅 <b>Data:</b> ${(lead.date || lead.created_at || "").slice(0, 10)}`);
  }

  const inlineKeyboard: any[][] = [];

  // Row 1: WhatsApp (Only valid HTTPS URLs allowed by Telegram!)
  if (whatsappLink) {
    inlineKeyboard.push([{ text: "💬 Scrivi su WhatsApp", url: whatsappLink }]);
  }

  // Row 2: Status toggles
  const leadId = lead.id || "";
  inlineKeyboard.push([
    { text: "🟡 In Lavoro", callback_data: `st:${leadId}:In Lavorazione` },
    { text: "🎨 Bozza Pronta", callback_data: `st:${leadId}:Bozza Pronta` },
    { text: "✅ Completa", callback_data: `st:${leadId}:Completato` },
  ]);

  // Row 3: Navigation
  inlineKeyboard.push([
    { text: "📋 Tutte le Richieste", callback_data: "list:0" },
    { text: "🟡 Solo da Lavorare", callback_data: "filter:pending:0" },
  ]);

  // Row 4: Delete single lead (triggers confirmation check)
  if (leadId) {
    inlineKeyboard.push([
      { text: "🗑️ Elimina Questa Richiesta", callback_data: `del_one:prompt:${leadId}` },
    ]);
  }

  return {
    text: lines.join("\n"),
    reply_markup: { inline_keyboard: inlineKeyboard },
  };
}

export async function sendTelegramNotification(
  lead: LeadEmailData
): Promise<{ success: boolean; error?: string }> {
  const { botToken, chatId } = getTelegramConfig();
  if (!botToken || !chatId) {
    return { success: false, error: "Telegram bot token o chat ID non configurati." };
  }

  try {
    const card = formatLeadCard({
      ...lead,
      status: "Nuovo",
    });

    const response = await fetch(
      `https://api.telegram.org/bot${botToken}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: card.text,
          parse_mode: "HTML",
          reply_markup: card.reply_markup,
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

export async function sendTelegramMessage(
  text: string,
  replyMarkup?: any
): Promise<any> {
  const { botToken, chatId } = getTelegramConfig();
  if (!botToken || !chatId) return null;

  try {
    const res = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: "HTML",
        reply_markup: replyMarkup,
        disable_web_page_preview: true,
      }),
    });
    return await res.json();
  } catch (e) {
    console.error("sendTelegramMessage error:", e);
    return null;
  }
}

export async function editTelegramMessage(
  messageId: number,
  text: string,
  replyMarkup?: any
): Promise<any> {
  const { botToken, chatId } = getTelegramConfig();
  if (!botToken || !chatId) return null;

  try {
    const res = await fetch(
      `https://api.telegram.org/bot${botToken}/editMessageText`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          message_id: messageId,
          text,
          parse_mode: "HTML",
          reply_markup: replyMarkup,
          disable_web_page_preview: true,
        }),
      }
    );
    return await res.json();
  } catch (e) {
    console.error("editTelegramMessage error:", e);
    return null;
  }
}

export async function answerTelegramCallback(
  callbackQueryId: string,
  text: string,
  showAlert: boolean = false
): Promise<any> {
  const { botToken } = getTelegramConfig();
  if (!botToken) return null;

  try {
    await fetch(`https://api.telegram.org/bot${botToken}/answerCallbackQuery`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        callback_query_id: callbackQueryId,
        text,
        show_alert: showAlert,
      }),
    });
  } catch (e) {
    console.error("answerTelegramCallback error:", e);
  }
}

export async function sendOrEditMessage(
  messageId: number | undefined,
  text: string,
  replyMarkup?: any
): Promise<any> {
  if (messageId) {
    const res = await editTelegramMessage(messageId, text, replyMarkup);
    if (res && res.ok) {
      return res;
    }
  }
  return await sendTelegramMessage(text, replyMarkup);
}

export async function clearRecentTelegramMessages(
  fromMessageId: number,
  count: number = 80
): Promise<void> {
  const { botToken, chatId } = getTelegramConfig();
  if (!botToken || !chatId) return;

  const messageIds: number[] = [];
  for (let id = fromMessageId; id >= Math.max(1, fromMessageId - count); id--) {
    messageIds.push(id);
  }

  // Attempt delete in batches of 50
  for (let i = 0; i < messageIds.length; i += 50) {
    const batch = messageIds.slice(i, i + 50);
    try {
      const res = await fetch(`https://api.telegram.org/bot${botToken}/deleteMessages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          message_ids: batch,
        }),
      });
      const data = await res.json();
      if (!data.ok) {
        // Fallback: delete each message individually
        await Promise.allSettled(
          batch.map((mid) =>
            fetch(`https://api.telegram.org/bot${botToken}/deleteMessage`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ chat_id: chatId, message_id: mid }),
            })
          )
        );
      }
    } catch {
      // ignore
    }
  }
}

function parsePrice(str: string = ""): number {
  const clean = str.replace(/[€\s]/g, "").replace(/\./g, "").replace(",", ".");
  return parseFloat(clean) || 0;
}

function formatPrice(num: number, isDecimal: boolean = false): string {
  if (isDecimal) {
    return num.toFixed(2).replace(".", ",") + "€";
  }
  const rounded = Math.max(0, Math.round(num));
  if (rounded >= 1000) {
    const s = rounded.toString();
    return s.slice(0, -3) + "." + s.slice(-3) + "€";
  }
  return rounded.toString() + "€";
}

export async function getPlanCounts(): Promise<{ smart: number; pro: number; ecom: number }> {
  const supabase = getSupabaseClient();
  if (supabase) {
    try {
      const { data } = await supabase
        .from("admin_settings")
        .select("value")
        .eq("key", "plan_counts")
        .maybeSingle();
      if (data?.value) {
        return {
          smart: Number(data.value.smart) || 0,
          pro: Number(data.value.pro) || 0,
          ecom: Number(data.value.ecom) || 0,
        };
      }
    } catch {}
  }
  return { smart: 0, pro: 0, ecom: 0 };
}

export async function savePlanCounts(counts: { smart: number; pro: number; ecom: number }): Promise<void> {
  const supabase = getSupabaseClient();
  if (supabase) {
    try {
      await supabase.from("admin_settings").upsert(
        { key: "plan_counts", value: counts, updated_at: new Date().toISOString() },
        { onConflict: "key" }
      );
    } catch {}
  }
}

export async function formatPlansOverview() {
  const { pricing } = await getPricing();
  const counts = await getPlanCounts();

  const smartPrice = parsePrice(pricing.subscription.find((s) => s.id === "sub-smart")?.priceMonthly || "59,99");
  const proPrice = parsePrice(pricing.subscription.find((s) => s.id === "sub-pro")?.priceMonthly || "79,99");
  const ecomPrice = parsePrice(pricing.subscription.find((s) => s.id === "sub-ecommerce")?.priceMonthly || "109,99");

  const mrr = Math.round(
    counts.smart * smartPrice + counts.pro * proPrice + counts.ecom * ecomPrice
  );
  const totalSubs = counts.smart + counts.pro + counts.ecom;

  const lines = [
    "💰 <b>GESTIONE PIANI & LISTINO PREZZI</b>",
    "━━━━━━━━━━━━━━━━━━━━━━",
    "<i>Modificando i prezzi qui, si aggiornano in tempo reale su tutto il sito (Home, Prezzi e Modulo).</i>",
    "",
    "✦ <b>PIANI UNA TANTUM (Acquisto Diretto):</b>",
    ...pricing.oneTime.map(
      (p, i) => `<b>${i + 1}. ${escapeHtml(p.name)}:</b> <code>${escapeHtml(p.price)}</code>`
    ),
    "",
    "✦ <b>FORMULA ABBONAMENTO (Mensile / Annuale):</b>",
    ...pricing.subscription.map(
      (s, i) =>
        `<b>${i + 1}. ${escapeHtml(s.name)}:</b> <code>${escapeHtml(s.priceMonthly)}</code> / <code>${escapeHtml(s.priceYearly)}</code>`
    ),
    "",
    "━━━━━━━━━━━━━━━━━━━━━━",
    `👥 <b>Abbonati Attivi:</b> Smart: <b>${counts.smart}</b> | Pro: <b>${counts.pro}</b> | Ecom: <b>${counts.ecom}</b>`,
    `📈 <b>Totale Abbonati:</b> <b>${totalSubs}</b>`,
    `💵 <b>MRR Ricorrente Stimato:</b> ~<b>${mrr}€/mese</b>`,
    "",
    "<i>Tocca un piano qui sotto per modificarne il prezzo:</i>",
  ];

  const keyboard: any[][] = [];

  // One time plans
  pricing.oneTime.forEach((p) => {
    keyboard.push([
      { text: `🛒 ${p.name} (${p.price})`, callback_data: `plan:view:${p.id}` },
    ]);
  });

  // Subscription plans
  pricing.subscription.forEach((s) => {
    keyboard.push([
      { text: `🔄 ${s.name} (${s.priceMonthly})`, callback_data: `plan:view:${s.id}` },
    ]);
  });

  // Manage subscriber counts & reset
  keyboard.push([
    { text: "👥 Gestisci Conteggio Abbonati", callback_data: "plan:counts:view" },
  ]);
  keyboard.push([
    { text: "🔄 Ripristina Listino Default", callback_data: "plan:reset:prompt" },
    { text: "🏠 Menu Principale", callback_data: "menu:show" },
  ]);

  return { text: lines.join("\n"), reply_markup: { inline_keyboard: keyboard } };
}

export function formatPlanDetail(planId: string, pricing: PricingConfig) {
  const oneTime = pricing.oneTime.find((p) => p.id === planId);
  const sub = pricing.subscription.find((p) => p.id === planId);

  if (oneTime) {
    const lines = [
      `🛒 <b>PIANO UNA TANTUM: ${escapeHtml(oneTime.name)}</b>`,
      "━━━━━━━━━━━━━━━━━━━━━━",
      `💰 <b>Prezzo di Vendita:</b> <code>${escapeHtml(oneTime.price)}</code> (${escapeHtml(oneTime.period || "una tantum")})`,
      `🏷️ <b>Tagline:</b> <i>${escapeHtml(oneTime.tagline || "")}</i>`,
      "",
      `📝 <b>Descrizione:</b>\n${escapeHtml(oneTime.description || "")}`,
      "",
      `✨ <b>Funzionalità principali:</b>\n` +
        (oneTime.features || []).map((f) => `• ${escapeHtml(f)}`).join("\n"),
      "",
      "👇 <i>Regola il prezzo con un tocco:</i>",
    ];

    const keyboard: any[][] = [
      [
        { text: "-100€", callback_data: `plan:adj:${planId}:price:-100` },
        { text: "-50€", callback_data: `plan:adj:${planId}:price:-50` },
        { text: "+50€", callback_data: `plan:adj:${planId}:price:50` },
        { text: "+100€", callback_data: `plan:adj:${planId}:price:100` },
      ],
      [
        { text: "-20€", callback_data: `plan:adj:${planId}:price:-20` },
        { text: "-10€", callback_data: `plan:adj:${planId}:price:-10` },
        { text: "+10€", callback_data: `plan:adj:${planId}:price:10` },
        { text: "+20€", callback_data: `plan:adj:${planId}:price:20` },
      ],
      [
        { text: "↩️ Torna a Tutti i Piani", callback_data: "plans:overview" },
      ],
    ];

    return { text: lines.join("\n"), reply_markup: { inline_keyboard: keyboard } };
  }

  if (sub) {
    const lines = [
      `🔄 <b>PIANO ABBONAMENTO: ${escapeHtml(sub.name)}</b>`,
      "━━━━━━━━━━━━━━━━━━━━━━",
      `📅 <b>Canone Mensile:</b> <code>${escapeHtml(sub.priceMonthly)}</code>`,
      `📆 <b>Canone Annuale:</b> <code>${escapeHtml(sub.priceYearly)}</code>`,
      `🏷️ <b>Tagline:</b> <i>${escapeHtml(sub.tagline || "")}</i>`,
      "",
      `📝 <b>Descrizione:</b>\n${escapeHtml(sub.description || "")}`,
      "",
      `✨ <b>Funzionalità incluse:</b>\n` +
        (sub.features || []).map((f) => `• ${escapeHtml(f)}`).join("\n"),
      "",
      "👇 <i>Regola i canoni con un tocco:</i>",
    ];

    const keyboard: any[][] = [
      [
        { text: "Mese -10€", callback_data: `plan:adj:${planId}:monthly:-10` },
        { text: "Mese -5€", callback_data: `plan:adj:${planId}:monthly:-5` },
        { text: "Mese +5€", callback_data: `plan:adj:${planId}:monthly:5` },
        { text: "Mese +10€", callback_data: `plan:adj:${planId}:monthly:10` },
      ],
      [
        { text: "Anno -10€", callback_data: `plan:adj:${planId}:yearly:-10` },
        { text: "Anno -5€", callback_data: `plan:adj:${planId}:yearly:-5` },
        { text: "Anno +5€", callback_data: `plan:adj:${planId}:yearly:5` },
        { text: "Anno +10€", callback_data: `plan:adj:${planId}:yearly:10` },
      ],
      [
        { text: "↩️ Torna a Tutti i Piani", callback_data: "plans:overview" },
      ],
    ];

    return { text: lines.join("\n"), reply_markup: { inline_keyboard: keyboard } };
  }

  return null;
}

export async function formatSubscribersView() {
  const counts = await getPlanCounts();
  const { pricing } = await getPricing();

  const smartPrice = parsePrice(pricing.subscription.find((s) => s.id === "sub-smart")?.priceMonthly || "59,99");
  const proPrice = parsePrice(pricing.subscription.find((s) => s.id === "sub-pro")?.priceMonthly || "79,99");
  const ecomPrice = parsePrice(pricing.subscription.find((s) => s.id === "sub-ecommerce")?.priceMonthly || "109,99");

  const mrr = Math.round(
    counts.smart * smartPrice + counts.pro * proPrice + counts.ecom * ecomPrice
  );
  const totalSubs = counts.smart + counts.pro + counts.ecom;

  const lines = [
    "👥 <b>GESTIONE ABBONATI ATTIVI</b>",
    "━━━━━━━━━━━━━━━━━━━━━━",
    `🟢 <b>Vetrina Smart:</b> ${counts.smart} clienti attivi`,
    `🟡 <b>Vetrina Pro:</b> ${counts.pro} clienti attivi`,
    `🟣 <b>E-Commerce:</b> ${counts.ecom} clienti attivi`,
    "━━━━━━━━━━━━━━━━━━━━━━",
    `📈 <b>Totale Abbonati:</b> ${totalSubs}`,
    `💵 <b>Entrate Mensili Ricorrenti (MRR):</b> ~${mrr}€/mese`,
    "",
    "<i>Usa i tasti per aumentare o ridurre i clienti attivi:</i>",
  ];

  const keyboard: any[][] = [
    [
      { text: "➖ Smart", callback_data: "plan:count:smart:-1" },
      { text: `Smart: ${counts.smart}`, callback_data: "noop" },
      { text: "➕ Smart", callback_data: "plan:count:smart:1" },
    ],
    [
      { text: "➖ Pro", callback_data: "plan:count:pro:-1" },
      { text: `Pro: ${counts.pro}`, callback_data: "noop" },
      { text: "➕ Pro", callback_data: "plan:count:pro:1" },
    ],
    [
      { text: "➖ Ecom", callback_data: "plan:count:ecom:-1" },
      { text: `Ecom: ${counts.ecom}`, callback_data: "noop" },
      { text: "➕ Ecom", callback_data: "plan:count:ecom:1" },
    ],
    [
      { text: "↩️ Torna ai Piani", callback_data: "plans:overview" },
      { text: "🏠 Menu", callback_data: "menu:show" },
    ],
  ];

  return { text: lines.join("\n"), reply_markup: { inline_keyboard: keyboard } };
}

// =========================================================================
// OUTREACH: CONTATTA AZIENDE & INVIO EMAIL (Modelli & Handler)
// =========================================================================

export interface OutreachTemplate {
  id: string;
  name: string;
  category: string;
  subject: string;
  body: (lead: any) => string;
}

export const OUTREACH_TEMPLATES: OutreachTemplate[] = [
  {
    id: "food",
    name: "🍕 Ristorazione & Food (Menu QR)",
    category: "Ristorazione",
    subject: "Bozza reale gratuita per il sito web di {{businessName}} a Salerno",
    body: (l: any) => `Gentile titolare di ${l.name || l.business},

vi contatto dopo aver ammirato la cura della vostra cucina e le ottime recensioni della vostra attività a Salerno (${l.zone || "Salerno"}).

Navigando da smartphone per consultare il vostro menu e le opzioni di prenotazione, ho notato che ${l.pain_point || "non è presente un menu digitale immediato ma solo profili social"}. Molti residenti e turisti cercano da Google piatti e prezzi prima di venire a cena.

Con il nostro studio (southdv.studio — sviluppo web moderno a Salerno) realizziamo siti web ultra-veloci (0.3s) dedicati alla ristorazione, con:
• Menu digitale interattivo istantaneo senza PDF lenti da scaricare
• Tasto diretto 'Prenota Tavolo' o ordini su WhatsApp in 1 tap
• Zero percentuali o commissioni trattenute sui vostri clienti

Vorremmo dimostrarvi il valore in anteprima: prepariamo per voi una bozza reale del vostro nuovo sito web entro 24–48 ore, navigabile direttamente da cellulare.

• 0€ di anticipo e nessun impegno
• Nessun vincolo di acquisto: se non vi convince, amici come prima

Potete dare uno sguardo ai nostri lavori e richiedere l'anteprima qui:
👉 https://southdvstudio.eu/richiedi-bozza

Cordiali saluti,
Team southdv.studio — Web Design a Salerno
Sito: https://southdvstudio.eu
Email: management@southdvstudio.eu`,
  },
  {
    id: "wedding",
    name: "📸 Fotografi & Wedding (Portfolio)",
    category: "Fotografi & Wedding",
    subject: "Bozza reale gratuita portfolio fotografico {{businessName}}",
    body: (l: any) => `Gentile ${l.name || l.business},

complimenti sinceri per la qualità degli scatti e per lo storytelling visivo che traspare dai vostri reportage a Salerno e in Costiera.

Ho notato che attualmente vi affidate principalmente a profili social. Le coppie e i clienti ad alto budget cercano su Google una vetrina digitale proprietaria con gallerie fotografiche ultra-rapide e fluide da smartphone.

Con southdv.studio realizziamo siti portfolio ad alte prestazioni (PageSpeed 100/100).

Vi prepariamo una bozza reale navigabile del vostro nuovo sito in 24-48 ore, a costo zero e senza alcun vincolo di acquisto.

Se vi fa piacere dare un'occhiata: https://southdvstudio.eu/richiedi-bozza

Buona giornata e buona luce!
Team southdv.studio
https://southdvstudio.eu`,
  },
  {
    id: "beauty",
    name: "💈 Barber & Beauty (Listino Servizi)",
    category: "Barber & Beauty",
    subject: "Bozza sito web e listino servizi per {{businessName}}",
    body: (l: any) => `Gentile team di ${l.name || l.business},

complimenti per lo stile e per il lavoro che fate con il vostro salone a Salerno (${l.zone || "Salerno"})!

Chi cerca saloni o barbieri in zona vuole consultare subito prezzi, trattamenti e orari prima di prenotare.

Con southdv.studio realizziamo siti one-page ultra-rapidi con listino trattamenti chiaro e pulsante WhatsApp 'Prenota Appuntamento' in 1 click.

Vi prepariamo gratuitamente una bozza reale del vostro nuovo sito in 24-48 ore, provabile da smartphone. Zero anticipo e nessun vincolo.

Date uno sguardo qui: https://southdvstudio.eu/richiedi-bozza

Buon lavoro e a presto!
Team southdv.studio`,
  },
  {
    id: "health",
    name: "🩺 Salute & Fisioterapia (Fiducia)",
    category: "Salute & Fisioterapia",
    subject: "Bozza sito web orientato alla fiducia per {{businessName}}",
    body: (l: any) => `Gentile ${l.name || l.business},

per uno studio specialistico e sanitario, la presenza su Google è il principale fattore di fiducia e rassicurazione per i pazienti sul territorio.

Abbiamo notato che ${l.pain_point || "attualmente non disponete di un portale web dedicato alle prenotazioni"}.

Con southdv.studio realizziamo siti web medici certificati:
• Presentazione del team e dei trattamenti
• Modulo di richiesta prima visita o contatto rapido
• Recensioni Google verificate ben visibili

Vi offriamo la preparazione gratuita di una bozza reale del vostro nuovo sito in 24-48 ore.

Info e portfolio: https://southdvstudio.eu/richiedi-bozza

Cordiali saluti,
Team southdv.studio`,
  },
  {
    id: "fitness",
    name: "🏋️ Fitness & Palestre (Prenotazioni)",
    category: "Fitness & CrossFit",
    subject: "Bozza sito web e prova gratuita per {{businessName}}",
    body: (l: any) => `Ciao team di ${l.name || l.business}!

complimenti per l'energia e la community che avete creato a Salerno (${l.zone || "Salerno"}).

Chi cerca un box o una palestra da smartphone vuole subito vedere: orari dei corsi, abbonamenti e prenotare una lezione di prova gratuita.

Con southdv.studio realizziamo siti ad alte prestazioni con pulsante diretto 'Prenota Prova Gratuita' su WhatsApp.

Vi prepariamo gratuitamente una bozza navigabile del vostro nuovo sito entro 48 ore, provabile dal cellulare. Zero anticipo.

Per vedere qualche esempio: https://southdvstudio.eu/richiedi-bozza

A presto e buon allenamento!
Team southdv.studio`,
  },
  {
    id: "standard",
    name: "⚡ Proposta Generale Bozza Gratuita",
    category: "Generale",
    subject: "Proposta bozza reale sito web per {{businessName}} — southdv.studio",
    body: (l: any) => `Gentile ${l.name || l.business},

vi contattiamo dallo studio southdv.studio (sviluppo web moderno ad alte prestazioni a Salerno).

Abbiamo esaminato la vostra presenza online e riteniamo che la vostra attività meriti una vetrina digitale professionale, ultra-rapida (0.3s) e ottimizzata per acquisire nuovi clienti da Google e smartphone.

Vi proponiamo la realizzazione a nostro carico di una prima bozza reale e navigabile del vostro nuovo sito web entro 24-48 ore, a costo zero e senza alcun vincolo d'acquisto.

Se vi fa piacere valutare l'anteprima: https://southdvstudio.eu/richiedi-bozza

Restiamo a disposizione per qualsiasi domanda.

Cordiali saluti,
Team southdv.studio
https://southdvstudio.eu`,
  },
  {
    id: "renewal_reminder",
    name: "⏰ Avviso Rinnovo Abbonamento",
    category: "Abbonamenti",
    subject: "Avviso rinnovo abbonamento {{plan}} — {{businessName}}",
    body: (l: any) => `Gentile ${l.client_name || l.name || l.business},

ti contattiamo da southdv.studio in merito al tuo piano di abbonamento attivo per ${l.business_name || l.business || l.name}${l.domain ? ` (${l.domain})` : ""}.

Ti ricordiamo che il rinnovo per il periodo successivo è previsto a breve (${l.renewal_date || "prossimi giorni"}).

Riepilogo abbonamento:
• Servizio: ${l.plan || "Hosting & Manutenzione Cloud"}
• Canone: ${l.amount ? `${l.amount}€` : "Concordato"} (${l.billing_cycle || "mensile"})
• Rinnovo automatico: ${l.auto_renew !== false ? "Attivo" : "Non attivo"}

Tutti i servizi (hosting cloud ultra-veloce, backup periodici e sicurezza 24/7) rimangono regolarmente attivi.

Per qualsiasi modifica o chiarimento puoi rispondere direttamente a questa email.

Un cordiale saluto,
Team southdv.studio — https://southdvstudio.eu`,
  },
  {
    id: "monthly_report",
    name: "📊 Report Mensile Prestazioni",
    category: "Abbonamenti",
    subject: "Report mensile prestazioni e sicurezza {{businessName}} — southdv.studio",
    body: (l: any) => `Gentile ${l.client_name || l.name || l.business},

ecco l'aggiornamento mensile sullo stato del tuo sito ${l.business_name || l.business || l.name}${l.domain ? ` (${l.domain})` : ""}:

✅ Velocità: <0.5s su smartphone
✅ SSL e Sicurezza: Attivi e monitorati
✅ Backup: Eseguiti con successo
✅ Uptime server: 99.98%

Il tuo sito è sempre al 100% delle prestazioni.

Buon lavoro e a presto!
Team southdv.studio`,
  },
];

export async function formatOutreachMenu() {
  const supabase = getSupabaseClient();
  let pendingCount = 0;
  let withEmailCount = 0;
  let totalCount = 0;
  let subsCount = 0;

  if (supabase) {
    const { data: leads } = await supabase.from("crm_leads").select("id, status, email");
    if (leads && Array.isArray(leads)) {
      totalCount = leads.length;
      pendingCount = leads.filter((l) => l.status === "da_contattare").length;
      withEmailCount = leads.filter((l) => l.email && l.email.includes("@")).length;
    }

    const { count: sCount } = await supabase.from("subscriptions").select("*", { count: "exact", head: true });
    subsCount = sCount || 0;
  }

  const lines = [
    "🏢 <b>CONTATTA AZIENDE & INVIO EMAIL</b>",
    "━━━━━━━━━━━━━━━━━━━━━━",
    "Da qui puoi gestire l'outreach commerciale e inviare email professionali con 1 tap dal bot.",
    "",
    "📊 <b>Stato Pipeline Attività:</b>",
    `• 📌 <b>Da contattare:</b> ${pendingCount} attività`,
    `• ✉️ <b>Con email registrata:</b> ${withEmailCount} attività`,
    `• 👥 <b>Clienti Abbonati (MRR):</b> ${subsCount} clienti`,
    `• 🏆 <b>Totale in database:</b> ${totalCount} attività`,
    "",
    "Scegli quale gruppo di contatti visualizzare:",
  ];

  const keyboard: any[][] = [
    [{ text: "📌 Aziende da Contattare", callback_data: "outreach:list:pending:0" }],
    [{ text: "📋 Tutte le Attività Catalogate", callback_data: "outreach:list:all:0" }],
    [{ text: "👥 Email ad Abbonati (MRR)", callback_data: "outreach:subs:0" }],
    [{ text: "🏠 Menu Principale", callback_data: "menu:show" }],
  ];

  return { text: lines.join("\n"), reply_markup: { inline_keyboard: keyboard } };
}

export async function formatOutreachList(mode: "pending" | "all", page: number = 0) {
  const supabase = getSupabaseClient();
  const pageSize = 5;

  if (!supabase) {
    return {
      text: "⚠️ Database Supabase non configurato.",
      reply_markup: { inline_keyboard: [[{ text: "🏠 Menu", callback_data: "menu:show" }]] },
    };
  }

  let query = supabase.from("crm_leads").select("*", { count: "exact" });
  if (mode === "pending") {
    query = query.eq("status", "da_contattare");
  }
  query = query.order("created_at", { ascending: true });

  const from = page * pageSize;
  const to = from + pageSize - 1;
  const { data: leads, count } = await query.range(from, to);

  const total = count || 0;
  const totalPages = Math.ceil(total / pageSize) || 1;

  const title =
    mode === "pending"
      ? `📌 <b>AZIENDE DA CONTATTARE</b> (${total} tot)`
      : `📋 <b>TUTTE LE AZIENDE CATALOGATE</b> (${total} tot)`;

  const lines = [
    title,
    "━━━━━━━━━━━━━━━━━━━━━━",
    `Pagina ${page + 1} di ${totalPages}`,
    "",
    "<i>Tocca un'azienda per aprire la scheda, comporre l'email o aprire Gmail/WhatsApp:</i>",
  ];

  const keyboard: any[][] = [];

  if (leads && leads.length > 0) {
    for (const lead of leads) {
      const hasEmail = Boolean(lead.email && lead.email.includes("@"));
      const icon = hasEmail ? "✉️" : "⚠️";
      const name = (lead.name || "Azienda").slice(0, 22);
      const cat = (lead.category || "").slice(0, 10);
      keyboard.push([
        {
          text: `${icon} ${name}${cat ? ` (${cat})` : ""}`,
          callback_data: `outreach:lead:${lead.id}`,
        },
      ]);
    }
  } else {
    lines.push("<i>Nessuna azienda trovata in questa lista.</i>");
  }

  // Pagination buttons
  const navRow: any[] = [];
  if (page > 0) {
    navRow.push({ text: "⬅️ Prec", callback_data: `outreach:list:${mode}:${page - 1}` });
  }
  if (page + 1 < totalPages) {
    navRow.push({ text: "Succ ➡️", callback_data: `outreach:list:${mode}:${page + 1}` });
  }
  if (navRow.length > 0) {
    keyboard.push(navRow);
  }

  // Back rows
  keyboard.push([
    { text: "↩️ Menu Contatta", callback_data: "outreach:menu" },
    { text: "🏠 Menu", callback_data: "menu:show" },
  ]);

  return { text: lines.join("\n"), reply_markup: { inline_keyboard: keyboard } };
}

export async function formatOutreachLeadCard(leadId: string) {
  const supabase = getSupabaseClient();
  if (!supabase) return null;

  const { data: lead } = await supabase.from("crm_leads").select("*").eq("id", leadId).single();
  if (!lead) return null;

  const hasEmail = Boolean(lead.email && lead.email.includes("@"));
  const cleanPhone = (lead.phone || lead.mobile || "").replace(/[^0-9]/g, "");
  const waPhone = cleanPhone
    ? cleanPhone.startsWith("39")
      ? cleanPhone
      : "39" + cleanPhone
    : null;

  let statusEmoji = "📌";
  if (lead.status === "contattato") statusEmoji = "🚀";
  if (lead.status === "interessato") statusEmoji = "💬";
  if (lead.status === "bozza_inviata") statusEmoji = "🎨";
  if (lead.status === "chiuso") statusEmoji = "🏆";

  const lines = [
    `🏢 <b>${escapeHtml(lead.name)}</b>`,
    "━━━━━━━━━━━━━━━━━━━━━━",
    `📍 <b>Zona:</b> ${escapeHtml(lead.zone || "Salerno")} (${escapeHtml(lead.address || "N/D")})`,
    `🏷️ <b>Settore:</b> ${escapeHtml(lead.category || "Generale")}`,
    `✉️ <b>Email:</b> ${hasEmail ? `<code>${escapeHtml(lead.email)}</code>` : "⚠️ <i>Nessuna email registrata</i>"}`,
    `📱 <b>Telefono:</b> <code>${escapeHtml(lead.phone || lead.mobile || "N/D")}</code>`,
    `📊 <b>Stato:</b> ${statusEmoji} <b>${escapeHtml(lead.status)}</b> (Priorità: ${escapeHtml(lead.priority || "Media")})`,
    `💰 <b>Valore stimato:</b> ${lead.estimated_value || 799}€`,
  ];

  if (lead.pain_point) {
    lines.push(`💡 <b>Criticità:</b> <i>${escapeHtml(lead.pain_point)}</i>`);
  }
  if (lead.hook) {
    lines.push(`🎯 <b>Gancio/Pitch:</b> <i>${escapeHtml(lead.hook)}</i>`);
  }

  lines.push("", "<i>Scegli come contattare questa attività:</i>");

  const keyboard: any[][] = [];

  // Row 1: Email Template selector (if email is present)
  if (hasEmail) {
    keyboard.push([
      { text: "✉️ Scegli Template & Invia Email", callback_data: `outreach:tmpls:${lead.id}` },
    ]);
  }

  // Row 2: WhatsApp & Quick Gmail Web
  const commRow: any[] = [];
  if (waPhone) {
    const waUrl = `https://wa.me/${waPhone}?text=${encodeURIComponent(
      `Salve ${lead.name}! Vi contatto da southdv.studio in merito al vostro nuovo sito web...`
    )}`;
    commRow.push({ text: "💬 WhatsApp", url: waUrl });
  }
  if (hasEmail) {
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      lead.email
    )}&su=${encodeURIComponent(`Bozza reale gratuita per ${lead.name} — southdv.studio`)}`;
    commRow.push({ text: "🌐 Gmail Web", url: gmailUrl });
  }
  if (commRow.length > 0) {
    keyboard.push(commRow);
  }

  // Row 3: Advance Status to "contattato" if still "da_contattare"
  if (lead.status === "da_contattare") {
    keyboard.push([
      { text: "🚀 Segna come Contattato", callback_data: `outreach:st:${lead.id}:contattato` },
    ]);
  } else {
    keyboard.push([
      { text: "📌 Riporta a Da Contattare", callback_data: `outreach:st:${lead.id}:da_contattare` },
    ]);
  }

  // Row 4: Navigation
  keyboard.push([
    { text: "↩️ Torna alle Aziende", callback_data: "outreach:list:pending:0" },
    { text: "🏠 Menu", callback_data: "menu:show" },
  ]);

  return { text: lines.join("\n"), reply_markup: { inline_keyboard: keyboard } };
}

export async function formatOutreachTemplatesMenu(leadId: string) {
  const supabase = getSupabaseClient();
  if (!supabase) return null;

  const { data: lead } = await supabase.from("crm_leads").select("*").eq("id", leadId).single();
  if (!lead) return null;

  const lines = [
    `✉️ <b>SCEGLI TEMPLATE EMAIL PER:</b>`,
    `🏢 <b>${escapeHtml(lead.name)}</b> (<code>${escapeHtml(lead.email)}</code>)`,
    "━━━━━━━━━━━━━━━━━━━━━━",
    "Seleziona il modello personalizzato in base al settore dell'attività:",
  ];

  const keyboard: any[][] = [];

  keyboard.push([
    { text: "🍕 Ristorazione & Food", callback_data: `outreach:prev:${lead.id}:food` },
    { text: "📸 Fotografi & Wedding", callback_data: `outreach:prev:${lead.id}:wedding` },
  ]);
  keyboard.push([
    { text: "💈 Barber & Beauty", callback_data: `outreach:prev:${lead.id}:beauty` },
    { text: "🩺 Salute & Medica", callback_data: `outreach:prev:${lead.id}:health` },
  ]);
  keyboard.push([
    { text: "🏋️ Fitness & Palestre", callback_data: `outreach:prev:${lead.id}:fitness` },
    { text: "⚡ Proposta Generale", callback_data: `outreach:prev:${lead.id}:standard` },
  ]);

  keyboard.push([
    { text: "↩️ Scheda Azienda", callback_data: `outreach:lead:${lead.id}` },
    { text: "🏠 Menu", callback_data: "menu:show" },
  ]);

  return { text: lines.join("\n"), reply_markup: { inline_keyboard: keyboard } };
}

export async function formatOutreachPreview(leadId: string, tmplId: string) {
  const supabase = getSupabaseClient();
  if (!supabase) return null;

  const { data: lead } = await supabase.from("crm_leads").select("*").eq("id", leadId).single();
  if (!lead) return null;

  const tmpl = OUTREACH_TEMPLATES.find((t) => t.id === tmplId) || OUTREACH_TEMPLATES[5];
  const subject = tmpl.subject.replace(/{{businessName}}/g, lead.name);
  const bodyText = tmpl.body(lead);

  const snippet = bodyText.length > 500 ? bodyText.slice(0, 500) + "...\n[Continua nell'email completa]" : bodyText;

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    lead.email
  )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;

  const lines = [
    "📝 <b>ANTEPRIMA EMAIL DA INVIARE</b>",
    "━━━━━━━━━━━━━━━━━━━━━━",
    `🏢 <b>Azienda:</b> ${escapeHtml(lead.name)}`,
    `✉️ <b>Destinatario:</b> <code>${escapeHtml(lead.email)}</code>`,
    `📌 <b>Oggetto:</b> <i>${escapeHtml(subject)}</i>`,
    "━━━━━━━━━━━━━━━━━━━━━━",
    `<code>${escapeHtml(snippet)}</code>`,
    "━━━━━━━━━━━━━━━━━━━━━━",
    "<i>Scegli se inviare subito con server SMTP Aruba oppure aprire la bozza in Gmail Web:</i>",
  ];

  const keyboard: any[][] = [
    [
      {
        text: "⚡ INVIA SUBITO CON ARUBA / SMTP",
        callback_data: `outreach:send:${lead.id}:${tmpl.id}`,
      },
    ],
    [
      {
        text: "🌐 Apri Bozza in Gmail Web",
        url: gmailUrl,
      },
    ],
    [
      { text: "↩️ Cambia Template", callback_data: `outreach:tmpls:${lead.id}` },
      { text: "🏢 Scheda Azienda", callback_data: `outreach:lead:${lead.id}` },
    ],
  ];

  return { text: lines.join("\n"), reply_markup: { inline_keyboard: keyboard } };
}

export async function executeOutreachSend(leadId: string, tmplId: string) {
  const supabase = getSupabaseClient();
  if (!supabase) return { ok: false, error: "Database non connesso" };

  const { data: lead } = await supabase.from("crm_leads").select("*").eq("id", leadId).single();
  if (!lead || !lead.email) {
    return { ok: false, error: "Email dell'azienda non presente" };
  }

  const tmpl = OUTREACH_TEMPLATES.find((t) => t.id === tmplId) || OUTREACH_TEMPLATES[5];
  const subject = tmpl.subject.replace(/{{businessName}}/g, lead.name);
  const message = tmpl.body(lead);

  const sendRes = await sendCustomEmail({
    to: lead.email,
    subject,
    message,
    companyName: lead.name,
  });

  if (!sendRes.success) {
    return { ok: false, error: sendRes.error || "Errore durante l'invio SMTP" };
  }

  // Update lead status in Supabase to 'contattato'
  const newHistory = Array.isArray(lead.history) ? [...lead.history] : [];
  newHistory.unshift({
    id: `log-tg-${Date.now()}`,
    date: new Date().toISOString(),
    channel: "Email",
    action: `Email inviata via bot Telegram (${tmpl.name})`,
    note: `Oggetto: ${subject}`,
  });

  await supabase
    .from("crm_leads")
    .update({
      status: "contattato",
      history: newHistory,
      last_contact_date: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })
    .eq("id", lead.id);

  return {
    ok: true,
    lead,
    subject,
  };
}

export async function formatOutreachSubsList(page: number = 0) {
  const supabase = getSupabaseClient();
  const pageSize = 5;

  if (!supabase) {
    return {
      text: "⚠️ Database Supabase non configurato.",
      reply_markup: { inline_keyboard: [[{ text: "🏠 Menu", callback_data: "menu:show" }]] },
    };
  }

  const from = page * pageSize;
  const to = from + pageSize - 1;

  const { data: subs, count } = await supabase
    .from("subscriptions")
    .select("*", { count: "exact" })
    .order("created_at", { ascending: false })
    .range(from, to);

  const total = count || 0;
  const totalPages = Math.ceil(total / pageSize) || 1;

  const lines = [
    `👥 <b>EMAIL AD ABBONATI (MRR)</b> (${total} tot)`,
    "━━━━━━━━━━━━━━━━━━━━━━",
    `Pagina ${page + 1} di ${totalPages}`,
    "",
    "<i>Scegli un cliente abbonato per inviare avviso di rinnovo o report:</i>",
  ];

  const keyboard: any[][] = [];

  if (subs && subs.length > 0) {
    for (const sub of subs) {
      const name = (sub.business_name || sub.client_name || "Abbonato").slice(0, 24);
      keyboard.push([
        {
          text: `💳 ${name} (${sub.plan ? sub.plan.slice(0, 14) : "Abbonamento"})`,
          callback_data: `outreach:sub:${sub.id}`,
        },
      ]);
    }
  } else {
    lines.push("<i>Nessun abbonato registrato finora.</i>");
  }

  const navRow: any[] = [];
  if (page > 0) navRow.push({ text: "⬅️ Prec", callback_data: `outreach:subs:${page - 1}` });
  if (page + 1 < totalPages) navRow.push({ text: "Succ ➡️", callback_data: `outreach:subs:${page + 1}` });
  if (navRow.length > 0) keyboard.push(navRow);

  keyboard.push([
    { text: "↩️ Menu Contatta", callback_data: "outreach:menu" },
    { text: "🏠 Menu", callback_data: "menu:show" },
  ]);

  return { text: lines.join("\n"), reply_markup: { inline_keyboard: keyboard } };
}

export async function formatOutreachSubCard(subId: string) {
  const supabase = getSupabaseClient();
  if (!supabase) return null;

  const { data: sub } = await supabase.from("subscriptions").select("*").eq("id", subId).single();
  if (!sub) return null;

  const lines = [
    `👥 <b>CLIENTE ABBONATO: ${escapeHtml(sub.business_name || sub.client_name)}</b>`,
    "━━━━━━━━━━━━━━━━━━━━━━",
    `👤 <b>Referente:</b> ${escapeHtml(sub.client_name)}`,
    `✉️ <b>Email:</b> <code>${escapeHtml(sub.email)}</code>`,
    `📱 <b>Telefono:</b> <code>${escapeHtml(sub.phone || "N/D")}</code>`,
    `🌐 <b>Dominio:</b> ${sub.domain || "N/D"}`,
    `📦 <b>Piano:</b> ${escapeHtml(sub.plan)}`,
    `💶 <b>Canone:</b> ${sub.amount}€ (${sub.billing_cycle || "mensile"})`,
    `📅 <b>Prossimo Rinnovo:</b> ${sub.renewal_date || "N/D"}`,
    `🏷️ <b>Stato:</b> ${escapeHtml(sub.status || "Attivo")}`,
    "",
    "<i>Scegli quale email inviare a questo abbonato:</i>",
  ];

  const keyboard: any[][] = [
    [
      { text: "⏰ Avviso Rinnovo Imminente", callback_data: `outreach:sub_prev:${sub.id}:renewal_reminder` },
    ],
    [
      { text: "📊 Report Mensile Prestazioni", callback_data: `outreach:sub_prev:${sub.id}:monthly_report` },
    ],
    [
      { text: "↩️ Torna agli Abbonati", callback_data: "outreach:subs:0" },
      { text: "🏠 Menu", callback_data: "menu:show" },
    ],
  ];

  return { text: lines.join("\n"), reply_markup: { inline_keyboard: keyboard } };
}

export async function formatOutreachSubPreview(subId: string, tmplId: string) {
  const supabase = getSupabaseClient();
  if (!supabase) return null;

  const { data: sub } = await supabase.from("subscriptions").select("*").eq("id", subId).single();
  if (!sub) return null;

  const tmpl = OUTREACH_TEMPLATES.find((t) => t.id === tmplId) || OUTREACH_TEMPLATES[6];
  const subject = tmpl.subject.replace(/{{businessName}}/g, sub.business_name || sub.client_name).replace(/{{plan}}/g, sub.plan || "Abbonamento");
  const bodyText = tmpl.body(sub);

  const snippet = bodyText.length > 500 ? bodyText.slice(0, 500) + "...\n[Continua nell'email completa]" : bodyText;

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    sub.email
  )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;

  const lines = [
    "📝 <b>ANTEPRIMA EMAIL PER ABBONATO</b>",
    "━━━━━━━━━━━━━━━━━━━━━━",
    `👤 <b>Cliente:</b> ${escapeHtml(sub.business_name || sub.client_name)}`,
    `✉️ <b>Destinatario:</b> <code>${escapeHtml(sub.email)}</code>`,
    `📌 <b>Oggetto:</b> <i>${escapeHtml(subject)}</i>`,
    "━━━━━━━━━━━━━━━━━━━━━━",
    `<code>${escapeHtml(snippet)}</code>`,
    "━━━━━━━━━━━━━━━━━━━━━━",
  ];

  const keyboard: any[][] = [
    [
      { text: "⚡ INVIA SUBITO CON ARUBA / SMTP", callback_data: `outreach:sub_send:${sub.id}:${tmpl.id}` },
    ],
    [
      { text: "🌐 Apri in Gmail Web", url: gmailUrl },
    ],
    [
      { text: "↩️ Scheda Abbonato", callback_data: `outreach:sub:${sub.id}` },
      { text: "🏠 Menu", callback_data: "menu:show" },
    ],
  ];

  return { text: lines.join("\n"), reply_markup: { inline_keyboard: keyboard } };
}

export async function executeOutreachSubSend(subId: string, tmplId: string) {
  const supabase = getSupabaseClient();
  if (!supabase) return { ok: false, error: "Database non connesso" };

  const { data: sub } = await supabase.from("subscriptions").select("*").eq("id", subId).single();
  if (!sub || !sub.email) return { ok: false, error: "Email non trovata" };

  const tmpl = OUTREACH_TEMPLATES.find((t) => t.id === tmplId) || OUTREACH_TEMPLATES[6];
  const subject = tmpl.subject.replace(/{{businessName}}/g, sub.business_name || sub.client_name).replace(/{{plan}}/g, sub.plan || "Abbonamento");
  const message = tmpl.body(sub);

  const sendRes = await sendCustomEmail({
    to: sub.email,
    subject,
    message,
    companyName: sub.business_name || sub.client_name,
  });

  if (!sendRes.success) {
    return { ok: false, error: sendRes.error || "Errore invio SMTP" };
  }

  return { ok: true, sub, subject };
}

export function getMainMenu() {
  const text = [
    "👋 <b>Pannello di Controllo southdv.studio</b>",
    "━━━━━━━━━━━━━━━━━━━━━━",
    "Da qui puoi gestire le richieste arrivate, contattare le aziende via email, i piani e gli abbonati.",
    "",
    "Scegli un'opzione qui sotto:",
  ].join("\n");

  const reply_markup = {
    inline_keyboard: [
      [{ text: "🏢 Contatta Aziende", callback_data: "outreach:menu" }],
      [{ text: "📋 Tutte le Richieste Passate", callback_data: "list:0" }],
      [{ text: "🟡 Solo Richieste da Lavorare", callback_data: "filter:pending:0" }],
      [{ text: "👥 Abbonati & MRR", callback_data: "subs:overview" }],
      [{ text: "💰 Piani & Listino Prezzi", callback_data: "plans:overview" }],
      [{ text: "📊 Statistiche & Conteggi", callback_data: "stats:0" }],
      [
        { text: "🧹 Pulisci Chat", callback_data: "chat:clear" },
        { text: "🗑️ Elimina Tutte", callback_data: "del_all:prompt" },
      ],
    ],
  };

  return { text, reply_markup };
}

/**
 * Handles incoming webhook updates from Telegram (messages and button clicks)
 */
export async function handleTelegramWebhook(update: any) {
  const { chatId } = getTelegramConfig();
  if (!chatId) return { ok: false, error: "No chatId" };

  const supabase = getSupabaseClient();

  // 1. Handle Callback Query (Button click)
  if (update.callback_query) {
    const cq = update.callback_query;
    const fromId = String(cq.from?.id || "");
    if (fromId !== String(chatId)) {
      await answerTelegramCallback(cq.id, "Non autorizzato.", true);
      return { ok: false, error: "Unauthorized" };
    }

    const data: string = cq.data || "";
    const messageId = cq.message?.message_id;

    // A. Update Lead Status
    if (data.startsWith("st:")) {
      const parts = data.split(":");
      const leadId = parts[1];
      const newStatus = parts[2];

      if (supabase && leadId && newStatus) {
        await supabase.from("leads").update({ status: newStatus }).eq("id", leadId);

        // Fetch updated lead to re-render card
        const { data: updatedLead } = await supabase
          .from("leads")
          .select("*")
          .eq("id", leadId)
          .single();

        await answerTelegramCallback(cq.id, `✅ Stato: ${newStatus}`);

        if (updatedLead && messageId) {
          const card = formatLeadCard(updatedLead);
          await editTelegramMessage(messageId, card.text, card.reply_markup);
        }
      } else {
        await answerTelegramCallback(cq.id, "Errore salvataggio.", true);
      }
      return { ok: true };
    }

    // B. View single lead
    if (data.startsWith("view:")) {
      const leadId = data.replace("view:", "");
      if (supabase && leadId) {
        const { data: lead } = await supabase
          .from("leads")
          .select("*")
          .eq("id", leadId)
          .single();

        if (lead) {
          const card = formatLeadCard(lead);
          await answerTelegramCallback(cq.id, `Caricata richiesta di ${lead.name}`);
          await sendOrEditMessage(messageId, card.text, card.reply_markup);
        } else {
          await answerTelegramCallback(cq.id, "Richiesta non trovata.", true);
        }
      } else {
        await answerTelegramCallback(cq.id, "Database non disponibile.", true);
      }
      return { ok: true };
    }

    // C. Delete Single Lead - Confirmation Prompt
    if (data.startsWith("del_one:prompt:")) {
      const leadId = data.replace("del_one:prompt:", "");
      let leadInfo = `ID #${escapeHtml(leadId)}`;
      if (supabase && leadId) {
        const { data: lead } = await supabase
          .from("leads")
          .select("*")
          .eq("id", leadId)
          .single();
        if (lead) {
          leadInfo = [
            `👤 <b>Cliente:</b> ${escapeHtml(lead.name || "N/D")}`,
            `🏢 <b>Attività:</b> ${escapeHtml(lead.business || "Non specificata")}`,
            `📱 <b>Telefono:</b> <code>${escapeHtml(lead.phone || "Non fornito")}</code>`,
            `✉️ <b>Email:</b> ${escapeHtml(lead.email || "N/D")}`,
            `💰 <b>Piano:</b> ${escapeHtml(lead.plan || "Bozza")}`,
          ].join("\n");
        }
      }

      const promptText = [
        "⚠️ <b>CONFERMA ELIMINAZIONE RICHIESTA</b>",
        "━━━━━━━━━━━━━━━━━━━━━━",
        "Vuoi davvero eliminare definitivamente questa richiesta?",
        "",
        leadInfo,
        "",
        "🚨 <i>Questa operazione è definitiva e non potrà essere annullata.</i>",
      ].join("\n");

      const promptKeyboard = [
        [{ text: "❌ SÌ, ELIMINA DEFINITIVAMENTE", callback_data: `del_one:confirm:${leadId}` }],
        [{ text: "↩️ Annulla (Torna alla Scheda)", callback_data: `view:${leadId}` }],
      ];

      await answerTelegramCallback(cq.id, "Verifica richiesta");
      await sendOrEditMessage(messageId, promptText, { inline_keyboard: promptKeyboard });
      return { ok: true };
    }

    // D. Delete Single Lead - Confirmed Execution
    if (data.startsWith("del_one:confirm:")) {
      const leadId = data.replace("del_one:confirm:", "");
      if (supabase && leadId) {
        await supabase.from("leads").delete().eq("id", leadId);
      }
      try {
        const localFile = path.join(process.cwd(), "src", "data", "leads_submissions.json");
        if (fs.existsSync(localFile)) {
          const local = JSON.parse(fs.readFileSync(localFile, "utf-8"));
          const filtered = local.filter((l: any) => l.id !== leadId);
          fs.writeFileSync(localFile, JSON.stringify(filtered, null, 2), "utf-8");
        }
      } catch {}

      await answerTelegramCallback(cq.id, "Richiesta eliminata definitivamente.", true);

      const successText = [
        "🗑️ <b>RICHIESTA ELIMINATA</b>",
        "━━━━━━━━━━━━━━━━━━━━━━",
        "La richiesta è stata eliminata definitivamente dal database.",
      ].join("\n");

      const successKeyboard = [
        [{ text: "📋 Tutte le Richieste", callback_data: "list:0" }],
        [{ text: "🏠 Menu Principale", callback_data: "menu:show" }],
      ];

      await sendOrEditMessage(messageId, successText, { inline_keyboard: successKeyboard });
      return { ok: true };
    }

    // E. Delete All Leads - Confirmation Prompt
    if (data === "del_all:prompt") {
      let totalCount = 0;
      if (supabase) {
        const { count } = await supabase.from("leads").select("*", { count: "exact", head: true });
        totalCount = count || 0;
      }

      const promptText = [
        "⚠️ <b>ATTENZIONE: ELIMINAZIONE TOTALE</b>",
        "━━━━━━━━━━━━━━━━━━━━━━",
        `Stai per eliminare definitivamente <b>TUTTE LE RICHIESTE</b> (${totalCount} presenti nel database).`,
        "",
        "🚨 <b>Questa operazione è IRREVERSIBILE.</b> Tutti i dati storici dei clienti andranno persi per sempre.",
        "",
        "Sei assolutamente sicuro di voler procedere?",
      ].join("\n");

      const promptKeyboard = [
        [{ text: "❌ SÌ, ELIMINA TUTTE LE RICHIESTE", callback_data: "del_all:confirm" }],
        [{ text: "↩️ Annulla (Torna Indietro)", callback_data: "menu:show" }],
      ];

      await answerTelegramCallback(cq.id, "Verifica eliminazione totale", true);
      await sendOrEditMessage(messageId, promptText, { inline_keyboard: promptKeyboard });
      return { ok: true };
    }

    // F. Delete All Leads - Confirmed Execution
    if (data === "del_all:confirm") {
      if (supabase) {
        await supabase.from("leads").delete().neq("id", "0");
      }
      try {
        const localFile = path.join(process.cwd(), "src", "data", "leads_submissions.json");
        if (fs.existsSync(localFile)) {
          fs.writeFileSync(localFile, JSON.stringify([], null, 2), "utf-8");
        }
      } catch {}

      await answerTelegramCallback(cq.id, "Tutte le richieste sono state eliminate.", true);

      const successText = [
        "🗑️ <b>DATABASE AZZERATO</b>",
        "━━━━━━━━━━━━━━━━━━━━━━",
        "Tutte le richieste sono state eliminate con successo dal database.",
        "Il registro dei lead è ora completamente vuoto.",
      ].join("\n");

      const successKeyboard = [
        [{ text: "🏠 Menu Principale", callback_data: "menu:show" }],
      ];

      await sendOrEditMessage(messageId, successText, { inline_keyboard: successKeyboard });
      return { ok: true };
    }

    // G. Show Main Menu
    if (data === "menu:show") {
      const menu = getMainMenu();
      await answerTelegramCallback(cq.id, "Menu Principale");
      await sendOrEditMessage(messageId, menu.text, menu.reply_markup);
      return { ok: true };
    }

    // H. List leads (with pagination)
    if (data.startsWith("list:") || data.startsWith("filter:")) {
      const isFilterPending = data.startsWith("filter:pending");
      const pageStr = data.split(":").pop() || "0";
      const page = parseInt(pageStr, 10) || 0;
      const pageSize = 5;

      if (supabase) {
        let query = supabase
          .from("leads")
          .select("*", { count: "exact" })
          .order("created_at", { ascending: false });

        if (isFilterPending) {
          query = query.in("status", ["Nuovo", "In Lavorazione"]);
        }

        const from = page * pageSize;
        const to = from + pageSize - 1;
        const { data: leads, count } = await query.range(from, to);

        const totalCount = count || (leads ? leads.length : 0);
        const totalPages = Math.ceil(totalCount / pageSize);

        if (!leads || leads.length === 0) {
          await answerTelegramCallback(cq.id, "Nessuna richiesta trovata.");
          await sendOrEditMessage(
            messageId,
            "📭 <b>Nessuna richiesta presente nel database.</b>\n\nNon ci sono richieste in questa categoria.",
            {
              inline_keyboard: [
                [{ text: "🏠 Menu Principale", callback_data: "menu:show" }],
              ],
            }
          );
          return { ok: true };
        }

        const lines = [
          isFilterPending
            ? `🟡 <b>RICHIESTE DA LAVORARE (Pagina ${page + 1}/${Math.max(1, totalPages)})</b>`
            : `📋 <b>TUTTE LE RICHIESTE RICEVUTE (Pagina ${page + 1}/${Math.max(1, totalPages)})</b>`,
          "━━━━━━━━━━━━━━━━━━━━━━",
        ];

        const keyboard: any[][] = [];

        leads.forEach((l: any, i: number) => {
          let emoji = "🆕";
          if (l.status === "In Lavorazione") emoji = "🟡";
          if (l.status === "Bozza Pronta") emoji = "🎨";
          if (l.status === "Completato") emoji = "✅";

          lines.push(
            `<b>${from + i + 1}.</b> ${emoji} <b>${escapeHtml(l.name || "N/D")}</b> — ${escapeHtml(l.business || "Attività")}\n` +
            `    📱 <code>${escapeHtml(l.phone || "No tel")}</code> • ${escapeHtml(l.plan || "Bozza")}\n` +
            `    Stato: <b>${escapeHtml(l.status || "Nuovo")}</b>`
          );

          // Add a direct button to manage this specific lead
          keyboard.push([
            { text: `👉 Gestisci: ${l.name}`, callback_data: `view:${l.id}` }
          ]);
        });

        // Pagination buttons
        const navRow: any[] = [];
        const baseKey = isFilterPending ? "filter:pending" : "list";
        if (page > 0) {
          navRow.push({ text: "⬅️ Precedenti", callback_data: `${baseKey}:${page - 1}` });
        }
        if (page + 1 < totalPages) {
          navRow.push({ text: "Successive ➡️", callback_data: `${baseKey}:${page + 1}` });
        }
        if (navRow.length > 0) {
          keyboard.push(navRow);
        }

        keyboard.push([
          { text: "📊 Statistiche", callback_data: "stats:0" },
          { text: "🏠 Menu", callback_data: "menu:show" },
        ]);

        keyboard.push([
          { text: "🗑️ Elimina Tutte le Richieste", callback_data: "del_all:prompt" },
        ]);

        await answerTelegramCallback(cq.id, `Pagina ${page + 1}`);
        await sendOrEditMessage(messageId, lines.join("\n\n"), { inline_keyboard: keyboard });
      } else {
        await answerTelegramCallback(cq.id, "Database non disponibile.", true);
      }
      return { ok: true };
    }

    // I. Stats
    if (data.startsWith("stats")) {
      if (supabase) {
        const { data: allLeads } = await supabase.from("leads").select("status");
        const list = allLeads || [];
        const countNuovi = list.filter((l) => l.status === "Nuovo").length;
        const countInLavoro = list.filter((l) => l.status === "In Lavorazione").length;
        const countBozza = list.filter((l) => l.status === "Bozza Pronta").length;
        const countCompletati = list.filter((l) => l.status === "Completato").length;

        const text = [
          "📊 <b>STATISTICHE RICHIESTE BOZZA</b>",
          "━━━━━━━━━━━━━━━━━━━━━━",
          `🆕 <b>Nuovi da contattare:</b> ${countNuovi}`,
          `🟡 <b>In lavorazione:</b> ${countInLavoro}`,
          `🎨 <b>Bozze pronte da presentare:</b> ${countBozza}`,
          `✅ <b>Progetti completati:</b> ${countCompletati}`,
          "━━━━━━━━━━━━━━━━━━━━━━",
          `📈 <b>Totale richieste nel database:</b> ${list.length}`,
        ].join("\n");

        await answerTelegramCallback(cq.id, "Statistiche caricate");
        await sendOrEditMessage(messageId, text, {
          inline_keyboard: [
            [{ text: "🟡 Vedi da lavorare", callback_data: "filter:pending:0" }],
            [{ text: "📋 Vedi tutte le richieste", callback_data: "list:0" }],
            [{ text: "🏠 Menu Principale", callback_data: "menu:show" }],
            [{ text: "🗑️ Elimina Tutte le Richieste", callback_data: "del_all:prompt" }],
          ],
        });
      }
      return { ok: true };
    }

    // J. Clear Chat
    if (data === "chat:clear") {
      await answerTelegramCallback(cq.id, "🧹 Pulizia chat in corso...");
      if (messageId) {
        await clearRecentTelegramMessages(messageId, 80);
      }
      const menu = getMainMenu();
      await sendTelegramMessage(
        "🧹 <b>Chat ripulita con successo!</b>\n\nEcco il tuo pannello di controllo:",
        menu.reply_markup
      );
      return { ok: true };
    }

    // K. Plans Overview
    if (data === "plans:overview") {
      const overview = await formatPlansOverview();
      await answerTelegramCallback(cq.id, "Listino Prezzi");
      await sendOrEditMessage(messageId, overview.text, overview.reply_markup);
      return { ok: true };
    }

    // L. View Single Plan
    if (data.startsWith("plan:view:")) {
      const planId = data.replace("plan:view:", "");
      const { pricing } = await getPricing();
      const detail = formatPlanDetail(planId, pricing);
      if (detail) {
        await answerTelegramCallback(cq.id, "Scheda Piano");
        await sendOrEditMessage(messageId, detail.text, detail.reply_markup);
      } else {
        await answerTelegramCallback(cq.id, "Piano non trovato.", true);
      }
      return { ok: true };
    }

    // M. Adjust Plan Price
    if (data.startsWith("plan:adj:")) {
      const parts = data.split(":");
      const planId = parts[2];
      const field = parts[3];
      const delta = parseFloat(parts[4]) || 0;

      const { pricing } = await getPricing();
      let updatedPrice = "";

      const oneTime = pricing.oneTime.find((p) => p.id === planId);
      if (oneTime && field === "price") {
        const cur = parsePrice(oneTime.price);
        const next = Math.max(10, cur + delta);
        oneTime.price = formatPrice(next, false);
        updatedPrice = oneTime.price;
      }

      const sub = pricing.subscription.find((s) => s.id === planId);
      if (sub) {
        if (field === "monthly") {
          const cur = parsePrice(sub.priceMonthly);
          const next = Math.max(5, cur + delta);
          sub.priceMonthly = formatPrice(next, true);
          updatedPrice = sub.priceMonthly;
        } else if (field === "yearly") {
          const cur = parsePrice(sub.priceYearly);
          const next = Math.max(5, cur + delta);
          sub.priceYearly = formatPrice(next, true);
          updatedPrice = sub.priceYearly;
        }
      }

      await savePricing(pricing);
      await answerTelegramCallback(cq.id, `✅ Prezzo aggiornato: ${updatedPrice}`);

      const detail = formatPlanDetail(planId, pricing);
      if (detail && messageId) {
        await editTelegramMessage(messageId, detail.text, detail.reply_markup);
      }
      return { ok: true };
    }

    // N. Manage Active Subscribers View
    if (data === "plan:counts:view") {
      const view = await formatSubscribersView();
      await answerTelegramCallback(cq.id, "Gestione Abbonati");
      await sendOrEditMessage(messageId, view.text, view.reply_markup);
      return { ok: true };
    }

    // O. Update Active Subscribers Count
    if (data.startsWith("plan:count:")) {
      const parts = data.split(":");
      const key = parts[2];
      const delta = parseInt(parts[3], 10) || 0;
      const counts = await getPlanCounts();

      if (key === "smart") counts.smart = Math.max(0, counts.smart + delta);
      if (key === "pro") counts.pro = Math.max(0, counts.pro + delta);
      if (key === "ecom") counts.ecom = Math.max(0, counts.ecom + delta);

      await savePlanCounts(counts);
      await answerTelegramCallback(cq.id, `Aggiornato: ${counts[key as keyof typeof counts]}`);

      const view = await formatSubscribersView();
      if (messageId) {
        await editTelegramMessage(messageId, view.text, view.reply_markup);
      }
      return { ok: true };
    }

    // P. Reset Pricing to Defaults - Prompt
    if (data === "plan:reset:prompt") {
      const promptText = [
        "⚠️ <b>CONFERMA RIPRISTINO LISTINO PREZZI</b>",
        "━━━━━━━━━━━━━━━━━━━━━━",
        "Vuoi davvero ripristinare il listino prezzi predefinito del sito?",
        "",
        "I prezzi torneranno ai valori standard:",
        "• Vetrina Ready: 599,99€",
        "• Business Pro: 999,99€",
        "• E-Commerce Store: 1.999,99€",
        "• Vetrina Smart: 59,99€ / 49,99€",
        "• Vetrina Pro: 79,99€ / 69,99€",
        "• E-Commerce: 109,99€ / 99,99€",
      ].join("\n");

      const promptKeyboard = [
        [{ text: "❌ SÌ, RIPRISTINA DEFAULT", callback_data: "plan:reset:confirm" }],
        [{ text: "↩️ Annulla", callback_data: "plans:overview" }],
      ];

      await answerTelegramCallback(cq.id, "Conferma ripristino");
      await sendOrEditMessage(messageId, promptText, { inline_keyboard: promptKeyboard });
      return { ok: true };
    }

    // Q. Reset Pricing to Defaults - Confirmed
    if (data === "plan:reset:confirm") {
      await savePricing(DEFAULT_PRICING);
      await answerTelegramCallback(cq.id, "Listino ripristinato con successo!", true);
      const overview = await formatPlansOverview();
      await sendOrEditMessage(messageId, overview.text, overview.reply_markup);
      return { ok: true };
    }

    // ----------------------------------------------------
    // OUTREACH: CONTATTA AZIENDE & INVIO EMAIL
    // ----------------------------------------------------
    if (data === "outreach:menu") {
      const menu = await formatOutreachMenu();
      await answerTelegramCallback(cq.id, "Contatta Aziende");
      await sendOrEditMessage(messageId, menu.text, menu.reply_markup);
      return { ok: true };
    }

    if (data.startsWith("outreach:list:")) {
      const parts = data.split(":");
      const mode = (parts[2] || "pending") as "pending" | "all";
      const page = parseInt(parts[3] || "0", 10) || 0;
      const list = await formatOutreachList(mode, page);
      await answerTelegramCallback(cq.id, "Elenco Aziende");
      await sendOrEditMessage(messageId, list.text, list.reply_markup);
      return { ok: true };
    }

    if (data.startsWith("outreach:lead:")) {
      const leadId = data.replace("outreach:lead:", "");
      const card = await formatOutreachLeadCard(leadId);
      if (card) {
        await answerTelegramCallback(cq.id, "Scheda Azienda");
        await sendOrEditMessage(messageId, card.text, card.reply_markup);
      } else {
        await answerTelegramCallback(cq.id, "Azienda non trovata", true);
      }
      return { ok: true };
    }

    if (data.startsWith("outreach:tmpls:")) {
      const leadId = data.replace("outreach:tmpls:", "");
      const tmpls = await formatOutreachTemplatesMenu(leadId);
      if (tmpls) {
        await answerTelegramCallback(cq.id, "Scegli Modello Email");
        await sendOrEditMessage(messageId, tmpls.text, tmpls.reply_markup);
      } else {
        await answerTelegramCallback(cq.id, "Errore", true);
      }
      return { ok: true };
    }

    if (data.startsWith("outreach:prev:")) {
      const parts = data.split(":");
      const leadId = parts[2];
      const tmplId = parts[3];
      const prev = await formatOutreachPreview(leadId, tmplId);
      if (prev) {
        await answerTelegramCallback(cq.id, "Anteprima Email");
        await sendOrEditMessage(messageId, prev.text, prev.reply_markup);
      } else {
        await answerTelegramCallback(cq.id, "Errore anteprima", true);
      }
      return { ok: true };
    }

    if (data.startsWith("outreach:send:")) {
      const parts = data.split(":");
      const leadId = parts[2];
      const tmplId = parts[3];

      await answerTelegramCallback(cq.id, "Invio email in corso...");
      const res = await executeOutreachSend(leadId, tmplId);

      if (res.ok && res.lead) {
        const successText = [
          "✅ <b>EMAIL INVIATA CON SUCCESSO!</b>",
          "━━━━━━━━━━━━━━━━━━━━━━",
          `🏢 <b>Azienda:</b> ${escapeHtml(res.lead.name)}`,
          `✉️ <b>Destinatario:</b> <code>${escapeHtml(res.lead.email)}</code>`,
          `📌 <b>Oggetto:</b> <i>${escapeHtml(res.subject)}</i>`,
          `🏷️ <b>Stato Pipeline:</b> 🚀 <b>Contattato</b>`,
          `📅 <b>Data Invio:</b> ${new Date().toLocaleString("it-IT", { timeZone: "Europe/Rome" })}`,
          "",
          "<i>L'attività è stata automaticamente aggiornata a 'Contattato' nel CRM!</i>",
        ].join("\n");

        const keyboard = [
          [{ text: "➡️ Prossima Azienda da Contattare", callback_data: "outreach:list:pending:0" }],
          [{ text: "🏢 Scheda Azienda", callback_data: `outreach:lead:${leadId}` }],
          [{ text: "🏠 Menu Principale", callback_data: "menu:show" }],
        ];

        await sendOrEditMessage(messageId, successText, { inline_keyboard: keyboard });
      } else {
        const errorText = [
          "⚠️ <b>INVIO EMAIL NON COMPLETATO</b>",
          "━━━━━━━━━━━━━━━━━━━━━━",
          `<b>Dettaglio:</b> <code>${escapeHtml(res.error || "Errore sconosciuto")}</code>`,
          "",
          "Puoi comunque inviare l'email immediatamente aprendo la bozza in Gmail Web:",
        ].join("\n");

        const tmpl = OUTREACH_TEMPLATES.find((t) => t.id === tmplId) || OUTREACH_TEMPLATES[5];
        const subject = tmpl.subject.replace(/{{businessName}}/g, "Azienda");
        const bodyText = tmpl.body({ name: "Azienda" });
        const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
          "info@azienda.it"
        )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;

        const keyboard = [
          [{ text: "🌐 Apri in Gmail Web", url: gmailUrl }],
          [{ text: "↩️ Torna alla Scheda", callback_data: `outreach:lead:${leadId}` }],
          [{ text: "🏠 Menu", callback_data: "menu:show" }],
        ];

        await sendOrEditMessage(messageId, errorText, { inline_keyboard: keyboard });
      }
      return { ok: true };
    }

    if (data.startsWith("outreach:st:")) {
      const parts = data.split(":");
      const leadId = parts[2];
      const newStatus = parts[3];

      if (supabase && leadId && newStatus) {
        await supabase
          .from("crm_leads")
          .update({ status: newStatus, updated_at: new Date().toISOString() })
          .eq("id", leadId);

        await answerTelegramCallback(cq.id, `✅ Stato: ${newStatus}`);
        const card = await formatOutreachLeadCard(leadId);
        if (card) {
          await sendOrEditMessage(messageId, card.text, card.reply_markup);
        }
      }
      return { ok: true };
    }

    // Subscriptions Outreach
    if (data.startsWith("outreach:subs:") || data === "subs:overview") {
      const pageStr = data.includes(":") ? data.split(":").pop() || "0" : "0";
      const page = parseInt(pageStr, 10) || 0;
      const list = await formatOutreachSubsList(page);
      await answerTelegramCallback(cq.id, "Abbonati MRR");
      await sendOrEditMessage(messageId, list.text, list.reply_markup);
      return { ok: true };
    }

    if (data.startsWith("outreach:sub:")) {
      const subId = data.replace("outreach:sub:", "");
      const card = await formatOutreachSubCard(subId);
      if (card) {
        await answerTelegramCallback(cq.id, "Scheda Abbonato");
        await sendOrEditMessage(messageId, card.text, card.reply_markup);
      } else {
        await answerTelegramCallback(cq.id, "Abbonato non trovato", true);
      }
      return { ok: true };
    }

    if (data.startsWith("outreach:sub_prev:")) {
      const parts = data.split(":");
      const subId = parts[2];
      const tmplId = parts[3];
      const prev = await formatOutreachSubPreview(subId, tmplId);
      if (prev) {
        await answerTelegramCallback(cq.id, "Anteprima Email");
        await sendOrEditMessage(messageId, prev.text, prev.reply_markup);
      }
      return { ok: true };
    }

    if (data.startsWith("outreach:sub_send:")) {
      const parts = data.split(":");
      const subId = parts[2];
      const tmplId = parts[3];
      await answerTelegramCallback(cq.id, "Invio email in corso...");
      const res = await executeOutreachSubSend(subId, tmplId);
      if (res.ok && res.sub) {
        const successText = [
          "✅ <b>EMAIL INVIATA ALL'ABBONATO!</b>",
          "━━━━━━━━━━━━━━━━━━━━━━",
          `👤 <b>Cliente:</b> ${escapeHtml(res.sub.business_name || res.sub.client_name)}`,
          `✉️ <b>Destinatario:</b> <code>${escapeHtml(res.sub.email)}</code>`,
          `📌 <b>Oggetto:</b> <i>${escapeHtml(res.subject)}</i>`,
          `📅 <b>Data Invio:</b> ${new Date().toLocaleString("it-IT", { timeZone: "Europe/Rome" })}`,
        ].join("\n");

        const keyboard = [
          [{ text: "👥 Torna agli Abbonati", callback_data: "outreach:subs:0" }],
          [{ text: "🏠 Menu Principale", callback_data: "menu:show" }],
        ];
        await sendOrEditMessage(messageId, successText, { inline_keyboard: keyboard });
      } else {
        await answerTelegramCallback(cq.id, res.error || "Errore invio", true);
      }
      return { ok: true };
    }

    // No-op for informational buttons
    if (data === "noop") {
      await answerTelegramCallback(cq.id, "");
      return { ok: true };
    }

    return { ok: true };
  }

  // 2. Handle Text Messages & Commands
  if (update.message) {
    const msg = update.message;
    const fromId = String(msg.from?.id || "");
    if (fromId !== String(chatId)) {
      return { ok: false, error: "Unauthorized user" };
    }

    const text = (msg.text || "").trim();

    if (text === "/start" || text === "/menu" || text === "/aiuto") {
      const menu = getMainMenu();
      await sendTelegramMessage(menu.text, menu.reply_markup);
      return { ok: true };
    }

    if (text === "/pulisci" || text === "/clear" || text === "/cancella") {
      await clearRecentTelegramMessages(msg.message_id, 80);
      const menu = getMainMenu();
      await sendTelegramMessage(
        "🧹 <b>Chat ripulita con successo!</b>\n\nEcco il tuo pannello di controllo:",
        menu.reply_markup
      );
      return { ok: true };
    }

    if (text === "/piani" || text === "/prezzi" || text === "/listino") {
      const overview = await formatPlansOverview();
      await sendTelegramMessage(overview.text, overview.reply_markup);
      return { ok: true };
    }

    if (text === "/abbonati" || text === "/mrr") {
      const view = await formatSubscribersView();
      await sendTelegramMessage(view.text, view.reply_markup);
      return { ok: true };
    }

    if (text === "/contatta" || text === "/aziende" || text === "/outreach" || text === "/email") {
      const menu = await formatOutreachMenu();
      await sendTelegramMessage(menu.text, menu.reply_markup);
      return { ok: true };
    }

    if (text.startsWith("/prezzo")) {
      const parts = text.split(" ").filter(Boolean);
      if (parts.length < 3) {
        const guide = [
          "ℹ️ <b>Come impostare un prezzo personalizzato:</b>",
          "━━━━━━━━━━━━━━━━━━━━━━",
          "Sintassi per piani Una Tantum:",
          "<code>/prezzo &lt;id-piano&gt; &lt;prezzo&gt;</code>",
          "<i>Es:</i> <code>/prezzo onetime-ready 700€</code>",
          "",
          "Sintassi per piani in Abbonamento:",
          "<code>/prezzo &lt;id-piano&gt; &lt;mese&gt; &lt;anno&gt;</code>",
          "<i>Es:</i> <code>/prezzo sub-smart 64,99€ 54,99€</code>",
          "",
          "ID Piani disponibili:",
          "• <code>onetime-ready</code> (Vetrina Ready)",
          "• <code>onetime-pro</code> (Business Pro)",
          "• <code>onetime-ecommerce</code> (E-Commerce Store)",
          "• <code>sub-smart</code> (Vetrina Smart)",
          "• <code>sub-pro</code> (Vetrina Pro)",
          "• <code>sub-ecommerce</code> (E-Commerce)",
        ].join("\n");
        await sendTelegramMessage(guide);
        return { ok: true };
      }

      const planId = parts[1];
      const val1 = parts[2];
      const val2 = parts[3];

      const { pricing } = await getPricing();
      const oneTime = pricing.oneTime.find((p) => p.id === planId);
      const sub = pricing.subscription.find((s) => s.id === planId);

      if (oneTime) {
        oneTime.price = val1.includes("€") ? val1 : val1 + "€";
        await savePricing(pricing);
        await sendTelegramMessage(`✅ <b>Prezzo ${oneTime.name} aggiornato a:</b> <code>${oneTime.price}</code>`);
        const detail = formatPlanDetail(planId, pricing);
        if (detail) await sendTelegramMessage(detail.text, detail.reply_markup);
        return { ok: true };
      }

      if (sub) {
        sub.priceMonthly = val1.includes("€") ? val1 : val1 + "€";
        if (val2) {
          sub.priceYearly = val2.includes("€") ? val2 : val2 + "€";
        }
        await savePricing(pricing);
        await sendTelegramMessage(
          `✅ <b>Prezzi ${sub.name} aggiornati:</b> <code>${sub.priceMonthly}</code> (mese) / <code>${sub.priceYearly}</code> (anno)`
        );
        const detail = formatPlanDetail(planId, pricing);
        if (detail) await sendTelegramMessage(detail.text, detail.reply_markup);
        return { ok: true };
      }

      await sendTelegramMessage(`⚠️ Piano con ID <code>${escapeHtml(planId)}</code> non trovato.`);
      return { ok: true };
    }

    if (text === "/leads" || text === "/richieste") {
      return await handleTelegramWebhook({
        callback_query: {
          id: "cmd_" + Date.now(),
          from: msg.from,
          data: "list:0",
          message: msg,
        },
      });
    }

    if (text === "/stats" || text === "/statistiche") {
      return await handleTelegramWebhook({
        callback_query: {
          id: "cmd_" + Date.now(),
          from: msg.from,
          data: "stats:0",
          message: msg,
        },
      });
    }
  }

  return { ok: true };
}
