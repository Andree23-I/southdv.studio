import { Resend } from "resend";
import nodemailer from "nodemailer";

export interface LeadEmailData {
  id?: string;
  name: string;
  business?: string;
  email: string;
  phone?: string | null;
  plan?: string;
  category?: string;
  hasExistingSite?: string;
  assetsReady?: string;
  contactPreference?: string;
  notes?: string;
  date?: string;
}

export async function sendLeadNotification(lead: LeadEmailData): Promise<{ success: boolean; error?: string }> {
  const recipient = "management@southdvstudio.eu";
  const senderEmail = process.env.EMAIL_FROM || process.env.SMTP_USER || "management@southdvstudio.eu";
  const subject = `🔔 Nuova Richiesta Bozza: ${lead.business || lead.name} (${lead.plan || "Bozza"})`;

  // Clean WhatsApp number if phone is provided
  const cleanPhone = lead.phone ? lead.phone.replace(/[^0-9]/g, "") : null;
  const whatsappUrl = cleanPhone
    ? `https://wa.me/${cleanPhone.startsWith("39") ? cleanPhone : "39" + cleanPhone}`
    : null;

  const htmlContent = `
<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="UTF-8">
  <title>${subject}</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f4f4f5; margin: 0; padding: 24px; color: #09090b; }
    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border: 3px solid #09090b; box-shadow: 6px 6px 0px #09090b; border-radius: 12px; overflow: hidden; }
    .header { background: #09090b; color: #ffffff; padding: 24px; }
    .badge { display: inline-block; background: #1c9cf0; color: #ffffff; font-size: 11px; font-weight: 800; padding: 4px 10px; border-radius: 4px; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 8px; }
    .title { font-size: 24px; font-weight: 900; margin: 0; }
    .content { padding: 24px; }
    .table { width: 100%; border-collapse: collapse; margin-top: 16px; margin-bottom: 24px; }
    .table td { padding: 12px 14px; border-bottom: 1px solid #e4e4e7; font-size: 14px; vertical-align: top; }
    .table td.label { font-weight: 800; color: #71717a; width: 35%; text-transform: uppercase; font-size: 11px; letter-spacing: 0.5px; }
    .table td.value { font-weight: 600; color: #09090b; }
    .cta-box { background: #f8fafc; border: 2px solid #09090b; border-radius: 8px; padding: 16px; margin-top: 20px; text-align: center; }
    .btn { display: inline-block; padding: 12px 24px; font-weight: 800; font-size: 14px; text-decoration: none; border-radius: 6px; border: 2px solid #09090b; box-shadow: 3px 3px 0px #09090b; margin: 6px; }
    .btn-email { background: #1c9cf0; color: #ffffff !important; }
    .btn-wa { background: #22c55e; color: #ffffff !important; }
    .footer { padding: 16px; font-size: 12px; color: #71717a; text-align: center; border-top: 1px solid #e4e4e7; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="badge">southdv.studio • Nuovo Lead</div>
      <h1 class="title">Nuova Richiesta di Bozza</h1>
    </div>
    
    <div class="content">
      <p style="font-size: 15px; line-height: 1.5; margin-top: 0;">
        Hai ricevuto una nuova richiesta dal sito <strong>southdvstudio.eu</strong>. Ecco tutti i dettagli:
      </p>

      <table class="table">
        <tr>
          <td class="label">Attività / Business</td>
          <td class="value"><strong style="font-size: 16px; color: #1c9cf0;">${lead.business || "Non specificato"}</strong></td>
        </tr>
        <tr>
          <td class="label">Referente</td>
          <td class="value"><strong>${lead.name}</strong></td>
        </tr>
        <tr>
          <td class="label">Email Cliente</td>
          <td class="value"><a href="mailto:${lead.email}" style="color: #1c9cf0; text-decoration: none; font-weight: 700;">${lead.email}</a></td>
        </tr>
        <tr>
          <td class="label">Telefono / WhatsApp</td>
          <td class="value">${lead.phone ? `<a href="tel:${lead.phone}" style="color: #09090b; text-decoration: none;">${lead.phone}</a>` : "Non fornito"}</td>
        </tr>
        <tr>
          <td class="label">Piano Richiesto</td>
          <td class="value"><span style="background: #f1f5f9; padding: 3px 8px; border-radius: 4px; font-weight: 800;">${lead.plan || "Bozza Gratuita"}</span></td>
        </tr>
        ${lead.category ? `
        <tr>
          <td class="label">Categoria / Settore</td>
          <td class="value">${lead.category}</td>
        </tr>` : ""}
        ${lead.hasExistingSite ? `
        <tr>
          <td class="label">Sito Web Attuale</td>
          <td class="value">${lead.hasExistingSite}</td>
        </tr>` : ""}
        ${lead.assetsReady ? `
        <tr>
          <td class="label">Materiale Pronto (Logo/Foto)</td>
          <td class="value">${lead.assetsReady}</td>
        </tr>` : ""}
        ${lead.contactPreference ? `
        <tr>
          <td class="label">Preferenza Contatto</td>
          <td class="value">${lead.contactPreference}</td>
        </tr>` : ""}
        ${lead.notes ? `
        <tr>
          <td class="label">Note & Dettagli</td>
          <td class="value" style="white-space: pre-wrap; line-height: 1.4;">${lead.notes}</td>
        </tr>` : ""}
        <tr>
          <td class="label">Ricevuto il</td>
          <td class="value">${new Date().toLocaleString("it-IT", { timeZone: "Europe/Rome" })}</td>
        </tr>
      </table>

      <div class="cta-box">
        <p style="font-weight: 800; margin-top: 0; margin-bottom: 12px; font-size: 13px; text-transform: uppercase;">Azioni Rapide:</p>
        <a href="mailto:${lead.email}?subject=Risposta%20alla%20tua%20richiesta%20per%20${encodeURIComponent(lead.business || 'il tuo sito')}%20-%20southdv.studio" class="btn btn-email">
          ✉️ Rispondi via Email
        </a>
        ${whatsappUrl ? `
        <a href="${whatsappUrl}" target="_blank" class="btn btn-wa">
          💬 Apri Chat WhatsApp
        </a>` : ""}
      </div>
    </div>

    <div class="footer">
      southdv.studio • Notifica automatica generata dal server
    </div>
  </div>
</body>
</html>
  `;

  // 1. Try Resend if RESEND_API_KEY is configured
  if (process.env.RESEND_API_KEY) {
    try {
      const resend = new Resend(process.env.RESEND_API_KEY);
      const res = await resend.emails.send({
        from: senderEmail.includes("@") ? senderEmail : "onboarding@resend.dev",
        to: recipient,
        subject,
        html: htmlContent,
        replyTo: lead.email,
      });

      if (res.error) {
        console.error("Resend error:", res.error);
        return { success: false, error: res.error.message };
      }
      return { success: true };
    } catch (err: any) {
      console.error("Resend exception:", err);
      return { success: false, error: err.message };
    }
  }

  // 2. Try SMTP if SMTP_USER or SMTP_HOST is configured (e.g. Aruba or Gmail)
  if (process.env.SMTP_USER && process.env.SMTP_PASS) {
    try {
      const host = process.env.SMTP_HOST || "smtps.aruba.it";
      const port = Number(process.env.SMTP_PORT) || 465;
      const secure = port === 465;

      const transporter = nodemailer.createTransport({
        host,
        port,
        secure,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
        tls: {
          rejectUnauthorized: false,
        },
        connectionTimeout: 10000,
      });

      await transporter.sendMail({
        from: `"${process.env.EMAIL_FROM_NAME || "southdv.studio"}" <${process.env.SMTP_USER}>`,
        to: recipient,
        replyTo: lead.email,
        subject,
        html: htmlContent,
      });

      return { success: true };
    } catch (err: any) {
      console.error("Nodemailer SMTP exception:", err);
      return { success: false, error: err.message };
    }
  }

  console.warn(
    "⚠️ Nessuna configurazione email attiva (imposta RESEND_API_KEY oppure SMTP_USER + SMTP_PASS nelle variabili d'ambiente)."
  );
  return {
    success: false,
    error: "Configurazione email non ancora impostata sul server.",
  };
}

/**
 * Invia un'email a un'azienda o cliente (usato dal bot Telegram e dal CRM)
 */
export async function sendCustomEmail({
  to,
  subject,
  message,
  companyName,
}: {
  to: string;
  subject: string;
  message: string;
  companyName?: string;
}): Promise<{ success: boolean; error?: string }> {
  if (!to || !subject || !message) {
    return { success: false, error: "Destinatario, oggetto e messaggio sono obbligatori." };
  }

  const senderEmail = process.env.EMAIL_FROM || process.env.SMTP_USER || "management@southdvstudio.eu";
  const htmlContent = `
<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="UTF-8">
  <title>${subject}</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #0f172a; }
    .container { max-width: 620px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1); }
    .header { background: #090a0c; color: #ffffff; padding: 24px; border-bottom: 3px solid #1c9cf0; }
    .brand { font-size: 18px; font-weight: 900; letter-spacing: -0.5px; }
    .brand span { color: #1c9cf0; }
    .content { padding: 28px; font-size: 15px; line-height: 1.6; color: #334155; white-space: pre-wrap; }
    .footer { padding: 20px; font-size: 12px; color: #64748b; background: #f8fafc; text-align: center; border-top: 1px solid #e2e8f0; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="brand">southdv<span>.studio</span></div>
    </div>
    <div class="content">${message}</div>
    <div class="footer">
      <p style="margin: 0 0 6px 0;"><strong>southdv.studio</strong> — Web Design & Sviluppo Moderno ad Alte Prestazioni</p>
      <p style="margin: 0;">Salerno • <a href="https://southdvstudio.eu" style="color: #1c9cf0; text-decoration: none;">southdvstudio.eu</a></p>
    </div>
  </div>
</body>
</html>
  `;

  // 1. Resend
  if (process.env.RESEND_API_KEY) {
    try {
      const resend = new Resend(process.env.RESEND_API_KEY);
      const res = await resend.emails.send({
        from: senderEmail.includes("@") ? senderEmail : "onboarding@resend.dev",
        to,
        subject,
        text: message,
        html: htmlContent,
      });

      if (res.error) {
        return { success: false, error: res.error.message };
      }
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err.message };
    }
  }

  // 2. SMTP (Aruba o custom)
  if (process.env.SMTP_USER && process.env.SMTP_PASS) {
    try {
      const host = process.env.SMTP_HOST || "smtps.aruba.it";
      const port = Number(process.env.SMTP_PORT) || 465;
      const secure = port === 465;

      const transporter = nodemailer.createTransport({
        host,
        port,
        secure,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
        tls: {
          rejectUnauthorized: false,
        },
        connectionTimeout: 10000,
      });

      await transporter.sendMail({
        from: `"${process.env.EMAIL_FROM_NAME || "southdv.studio"}" <${process.env.SMTP_USER}>`,
        to,
        subject,
        text: message,
        html: htmlContent,
      });

      return { success: true };
    } catch (err: any) {
      console.error("Nodemailer SMTP exception:", err);
      return { success: false, error: err.message };
    }
  }

  return {
    success: false,
    error: "Configurazione SMTP non attiva (.env con SMTP_USER e SMTP_PASS). Puoi comunque usare 'Apri in Gmail Web'!",
  };
}

/**
 * Invia email di conferma al cliente con il link per seguire lo stato della bozza
 */
export async function sendClientTrackingEmail(lead: LeadEmailData): Promise<{ success: boolean; error?: string }> {
  if (!lead.email || !lead.id) {
    return { success: false, error: "Email o ID bozza mancanti." };
  }

  const trackingUrl = `https://southdvstudio.eu/stato-bozza?id=${encodeURIComponent(lead.id)}`;
  const senderEmail = process.env.EMAIL_FROM || process.env.SMTP_USER || "management@southdvstudio.eu";
  const subject = `✅ Richiesta Bozza Ricevuta: segui lo stato di ${lead.business || "il tuo sito"} | southdv.studio`;

  const htmlContent = `
<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="UTF-8">
  <title>${subject}</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f4f4f5; margin: 0; padding: 24px; color: #09090b; }
    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border: 3px solid #09090b; box-shadow: 6px 6px 0px #09090b; overflow: hidden; }
    .header { background: #09090b; color: #ffffff; padding: 24px; border-bottom: 3px solid #1c9cf0; }
    .badge { display: inline-block; background: #1c9cf0; color: #ffffff; font-size: 11px; font-weight: 800; padding: 4px 10px; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 8px; }
    .title { font-size: 22px; font-weight: 900; margin: 0; }
    .content { padding: 24px; font-size: 15px; line-height: 1.6; color: #18181b; }
    .tracking-box { background: #f8fafc; border: 2px solid #09090b; padding: 18px; margin: 20px 0; text-align: center; }
    .code { display: inline-block; background: #e4e4e7; border: 1px solid #09090b; padding: 4px 10px; font-family: monospace; font-weight: 800; font-size: 13px; margin-bottom: 12px; }
    .btn { display: inline-block; padding: 14px 26px; background: #1c9cf0; color: #ffffff !important; font-weight: 900; font-size: 14px; text-decoration: none; border: 2px solid #09090b; box-shadow: 4px 4px 0px #09090b; text-transform: uppercase; }
    .footer { padding: 16px; font-size: 12px; color: #71717a; text-align: center; border-top: 1px solid #e4e4e7; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="badge">southdv.studio • Tracking Bozza</div>
      <h1 class="title">Abbiamo ricevuto la tua richiesta!</h1>
    </div>
    <div class="content">
      <p>Ciao <strong>${lead.name}</strong>,</p>
      <p>
        grazie per aver richiesto una bozza gratuita per <strong>${lead.business || "la tua attività"}</strong> (${lead.plan || "Bozza Personalizzata"}).
        Il nostro team è già al lavoro per preparare la tua anteprima reale entro 7 giorni, senza alcun anticipo o vincolo.
      </p>
      <div class="tracking-box">
        <div style="font-size: 12px; font-weight: 800; text-transform: uppercase; margin-bottom: 8px;">Il tuo Codice Bozza:</div>
        <div class="code">${lead.id}</div>
        <br />
        <a href="${trackingUrl}" target="_blank" class="btn">
          Segui Stato Bozza in Tempo Reale →
        </a>
      </div>
      <p style="font-size: 13px; color: #52525b;">
        Puoi aprire il link qui sopra in qualsiasi momento per vedere l'avanzamento dei lavori e provare subito la tua bozza appena sarà pronta.
      </p>
    </div>
    <div class="footer">
      <strong>southdv.studio</strong> • <a href="https://southdvstudio.eu" style="color: #1c9cf0; text-decoration: none;">southdvstudio.eu</a>
    </div>
  </div>
</body>
</html>
  `;

  if (process.env.RESEND_API_KEY) {
    try {
      const resend = new Resend(process.env.RESEND_API_KEY);
      const res = await resend.emails.send({
        from: senderEmail.includes("@") ? senderEmail : "onboarding@resend.dev",
        to: lead.email,
        subject,
        html: htmlContent,
      });
      if (res.error) {
        return { success: false, error: res.error.message };
      }
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err.message };
    }
  }

  if (process.env.SMTP_USER && process.env.SMTP_PASS) {
    try {
      const host = process.env.SMTP_HOST || "smtps.aruba.it";
      const port = Number(process.env.SMTP_PORT) || 465;
      const secure = port === 465;

      const transporter = nodemailer.createTransport({
        host,
        port,
        secure,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
        tls: { rejectUnauthorized: false },
        connectionTimeout: 10000,
      });

      await transporter.sendMail({
        from: `"${process.env.EMAIL_FROM_NAME || "southdv.studio"}" <${process.env.SMTP_USER}>`,
        to: lead.email,
        subject,
        html: htmlContent,
      });
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err.message };
    }
  }

  return { success: false, error: "Configurazione email non attiva sul server." };
}
