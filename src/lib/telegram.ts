import { LeadEmailData } from "./mailer";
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

export function getMainMenu() {
  const text = [
    "👋 <b>Pannello di Controllo southdv.studio</b>",
    "━━━━━━━━━━━━━━━━━━━━━━",
    "Da qui puoi gestire tutte le richieste arrivate, i piani d'acquisto e il listino prezzi.",
    "",
    "Scegli un'opzione qui sotto:",
  ].join("\n");

  const reply_markup = {
    inline_keyboard: [
      [{ text: "📋 Tutte le Richieste Passate", callback_data: "list:0" }],
      [{ text: "🟡 Solo Richieste da Lavorare", callback_data: "filter:pending:0" }],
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
