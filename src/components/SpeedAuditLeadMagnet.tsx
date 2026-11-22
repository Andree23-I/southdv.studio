"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Zap,
  Globe,
  Phone,
  Mail,
  Building,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Clock,
  Sparkles,
  AlertCircle,
} from "lucide-react";

export default function SpeedAuditLeadMagnet() {
  const [siteUrl, setSiteUrl] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [contactChannel, setContactChannel] = useState<"whatsapp" | "email">("whatsapp");
  const [contactValue, setContactValue] = useState("");
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!siteUrl.trim()) {
      setErrorMessage("Inserisci il link del tuo sito web o della tua pagina social.");
      return;
    }
    if (!contactValue.trim()) {
      setErrorMessage(
        contactChannel === "whatsapp"
          ? "Inserisci il tuo numero WhatsApp per ricevere il report."
          : "Inserisci la tua email per ricevere il report."
      );
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const isEmail = contactChannel === "email" || contactValue.includes("@");
      const payload = {
        name: businessName.trim() || "Richiesta Audit",
        business: businessName.trim() || siteUrl.trim(),
        email: isEmail ? contactValue.trim() : "audit-richiesta@southdvstudio.eu",
        phone: !isEmail ? contactValue.trim() : null,
        category: "Audit Inbound",
        plan: "Audit Gratuito Velocità",
        hasExistingSite: siteUrl.trim(),
        contactPreference: contactChannel === "whatsapp" ? "WhatsApp" : "Email",
        notes: `Richiesta Audit Gratuito Velocità Google PageSpeed per: ${siteUrl.trim()} - Canale preferito: ${contactChannel.toUpperCase()}`,
      };

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || "Errore durante l'invio della richiesta.");
      }

      setIsSuccess(true);
    } catch (err: any) {
      setErrorMessage(err.message || "Si è verificato un errore di connessione.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="border-2 border-black glass-card p-6 sm:p-10 shadow-[6px_6px_0px_0px_#000000] relative overflow-hidden font-mono">
      {/* Decorative Corner Badge */}
      <div className="absolute top-0 right-0 bg-[#f4212e] text-white text-[10px] font-black uppercase px-3 py-1 border-b-2 border-l-2 border-black shadow-sm flex items-center gap-1.5">
        <Zap className="w-3 h-3 fill-current" />
        <span>100% Gratuito</span>
      </div>

      <div className="max-w-3xl">
        <span className="inline-block px-2.5 py-1 text-xs font-mono font-black uppercase bg-[#1c9cf0] text-white border border-black shadow-[2px_2px_0px_0px_#000000] mb-3">
          ✦ Test Gratuito di Performance & Velocità
        </span>

        <h3 className="text-2xl sm:text-4xl font-black text-black tracking-tight leading-tight">
          Il tuo sito sta perdendo clienti da cellulare? Scoprilo subito.
        </h3>

        <p className="mt-3 text-xs sm:text-sm text-zinc-700 leading-relaxed">
          Più del <strong>53% degli utenti</strong> abbandona un sito se impiega oltre 3 secondi ad aprirsi su smartphone. 
          Inserisci il link della tua attività: ti inviamo gratuitamente un <strong>report con i dati ufficiali di Google PageSpeed</strong> e 3 consigli immediati per velocizzarlo.
        </p>
      </div>

      <AnimatePresence mode="wait">
        {!isSuccess ? (
          <motion.form
            key="audit-form"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className="mt-8 space-y-4"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Field 1: Website URL */}
              <div>
                <label className="block text-xs font-black uppercase mb-1.5 text-black">
                  Link del tuo sito web o pagina social *
                </label>
                <div className="relative">
                  <Globe className="absolute left-3.5 top-3.5 w-4 h-4 text-zinc-500" />
                  <input
                    type="text"
                    required
                    placeholder="es. www.tuosito.it (o link Instagram)"
                    value={siteUrl}
                    onChange={(e) => setSiteUrl(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-zinc-50 border-2 border-black text-sm focus:outline-none focus:bg-white focus:border-[#1c9cf0] shadow-[2px_2px_0px_0px_#000000]"
                  />
                </div>
              </div>

              {/* Field 2: Business Name */}
              <div>
                <label className="block text-xs font-black uppercase mb-1.5 text-black">
                  Nome della tua attività / Studio (Opzionale)
                </label>
                <div className="relative">
                  <Building className="absolute left-3.5 top-3.5 w-4 h-4 text-zinc-500" />
                  <input
                    type="text"
                    autoComplete="organization"
                    placeholder="es. Ristorante Da Mario, Studio Rossi..."
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-zinc-50 border-2 border-black text-sm focus:outline-none focus:bg-white focus:border-[#1c9cf0] shadow-[2px_2px_0px_0px_#000000]"
                  />
                </div>
              </div>
            </div>

            {/* Field 3: Channel Choice + Contact Value */}
            <div className="pt-2">
              <label className="block text-xs font-black uppercase mb-1.5 text-black">
                Dove preferisci ricevere il report gratuito? *
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setContactChannel("whatsapp")}
                    className={`flex-1 py-3 px-3 border-2 border-black text-xs font-bold text-center flex items-center justify-center gap-1.5 transition-all ${
                      contactChannel === "whatsapp"
                        ? "bg-black text-white shadow-[2px_2px_0px_0px_#1c9cf0]"
                        : "bg-white hover:bg-zinc-50 text-black shadow-[1px_1px_0px_0px_#000000]"
                    }`}
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setContactChannel("email")}
                    className={`flex-1 py-3 px-3 border-2 border-black text-xs font-bold text-center flex items-center justify-center gap-1.5 transition-all ${
                      contactChannel === "email"
                        ? "bg-black text-white shadow-[2px_2px_0px_0px_#1c9cf0]"
                        : "bg-white hover:bg-zinc-50 text-black shadow-[1px_1px_0px_0px_#000000]"
                    }`}
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Email</span>
                  </button>
                </div>

                <div className="sm:col-span-2 relative">
                  {contactChannel === "whatsapp" ? (
                    <>
                      <Phone className="absolute left-3.5 top-3.5 w-4 h-4 text-zinc-500" />
                      <input
                        type="tel"
                        required
                        inputMode="tel"
                        autoComplete="tel"
                        placeholder="Il tuo numero WhatsApp (es. +39 340 1234567)"
                        value={contactValue}
                        onChange={(e) => setContactValue(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-zinc-50 border-2 border-black text-sm focus:outline-none focus:bg-white focus:border-[#1c9cf0] shadow-[2px_2px_0px_0px_#000000]"
                      />
                    </>
                  ) : (
                    <>
                      <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-zinc-500" />
                      <input
                        type="email"
                        required
                        inputMode="email"
                        autoComplete="email"
                        placeholder="La tua email ufficiale (es. info@tuosito.it)"
                        value={contactValue}
                        onChange={(e) => setContactValue(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-zinc-50 border-2 border-black text-sm focus:outline-none focus:bg-white focus:border-[#1c9cf0] shadow-[2px_2px_0px_0px_#000000]"
                      />
                    </>
                  )}
                </div>
              </div>
            </div>

            {errorMessage && (
              <div className="p-3 bg-red-100 border-2 border-red-600 text-[#f4212e] text-xs font-bold flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Submit Button */}
            <div className="pt-3 flex flex-col sm:flex-row items-center justify-between gap-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#1c9cf0] hover:bg-[#1a8cd8] text-white text-xs sm:text-sm font-black uppercase tracking-wider border-2 border-black shadow-[4px_4px_0px_0px_#000000] hover:shadow-[1px_1px_0px_0px_#000000] hover:translate-x-[2px] hover:translate-y-[2px] disabled:opacity-50 transition-all cursor-pointer"
              >
                <span>{isSubmitting ? "Invio in corso..." : "Richiedi Audit Gratuito ⚡"}</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </button>

              <div className="flex items-center gap-4 text-[11px] text-zinc-600 font-mono">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Zero spam
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#1c9cf0]" /> Risposta in 24h
                </span>
                <span className="flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-[#f4212e]" /> 0€ sempre
                </span>
              </div>
            </div>
          </motion.form>
        ) : (
          <motion.div
            key="audit-success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-8 p-6 bg-emerald-50 border-2 border-emerald-600 shadow-[4px_4px_0px_0px_#059669] space-y-3"
          >
            <div className="flex items-center gap-2 text-emerald-800 font-black text-lg">
              <CheckCircle2 className="w-6 h-6 text-emerald-600" />
              <span>Richiesta Ricevuta con Successo!</span>
            </div>
            <p className="text-xs sm:text-sm text-emerald-900 leading-relaxed font-mono">
              Abbiamo preso in carico la verifica per <strong>{siteUrl}</strong>.
              I nostri sviluppatori eseguiranno il test di velocità con gli standard ufficiali di Google e ti invieranno il report personalizzato su <strong>{contactChannel === "whatsapp" ? "WhatsApp" : "Email"}</strong> entro 24 ore.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  setIsSuccess(false);
                  setSiteUrl("");
                  setContactValue("");
                }}
                className="text-xs font-bold uppercase underline text-emerald-800 hover:text-emerald-950"
              >
                ← Vuoi analizzare un altro sito?
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
