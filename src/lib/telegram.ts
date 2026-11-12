import { LeadEmailData } from "./mailer";
import { getSupabaseClient } from "./supabase";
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

export function getMainMenu() {
  const text = [
    "👋 <b>Pannello di Controllo southdv.studio</b>",
    "━━━━━━━━━━━━━━━━━━━━━━",
    "Da qui puoi gestire tutte le richieste di bozza arrivate sul sito, passate e future.",
    "",
    "Scegli un'opzione qui sotto:",
  ].join("\n");

  const reply_markup = {
    inline_keyboard: [
      [{ text: "📋 Tutte le Richieste Passate", callback_data: "list:0" }],
      [{ text: "🟡 Solo Richieste da Lavorare", callback_data: "filter:pending:0" }],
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
