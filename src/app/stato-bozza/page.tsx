"use client";

import { Suspense, useEffect, useState, useCallback } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Check,
  Clock,
  Cog,
  Globe,
  MessageCircle,
  Palette,
  RefreshCw,
  Rocket,
  Search,
  AlertTriangle,
  ClipboardList,
} from "lucide-react";

interface LeadStatusData {
  id: string;
  name: string;
  business: string;
  plan: string;
  status: string;
  created_at: string;
  previewUrl: string | null;
}

const STEPS = [
  {
    key: "received",
    title: "Richiesta Ricevuta & Analisi",
    description:
      "Abbiamo ricevuto i tuoi dati e stiamo analizzando il settore, i colori e gli obiettivi della tua attività.",
    icon: ClipboardList,
  },
  {
    key: "in_progress",
    title: "Sviluppo & Design in Corso",
    description:
      "I nostri sviluppatori stanno realizzando la struttura, il layout responsive e il codice Next.js su misura.",
    icon: Cog,
  },
  {
    key: "ready",
    title: "Bozza Reale Pronta",
    description:
      "La tua anteprima navigabile è pronta! Puoi testarla direttamente dal cellulare o dal computer.",
    icon: Palette,
  },
  {
    key: "published",
    title: "Pubblicazione & Dominio Attivo",
    description:
      "Il sito è online sul tuo dominio definitivo, ottimizzato per Google e pronto a ricevere clienti.",
    icon: Rocket,
  },
];

function getActiveStepIndex(status: string): number {
  const normalized = (status || "").toLowerCase().trim();
  if (normalized === "completato") return 3;
  if (normalized === "bozza pronta") return 2;
  if (normalized === "in lavorazione") return 1;
  return 0; // "Nuovo" or fallback
}

function getStatusBadgeStyle(status: string) {
  const normalized = (status || "").toLowerCase().trim();
  if (normalized === "completato") {
    return {
      label: "✅ Pubblicato & Completato",
      className: "bg-emerald-400 text-black",
    };
  }
  if (normalized === "bozza pronta") {
    return {
      label: "🎨 Bozza Pronta da Provare",
      className: "bg-[#1c9cf0] text-white",
    };
  }
  if (normalized === "in lavorazione") {
    return {
      label: "⚙️ Sviluppo in Corso",
      className: "bg-amber-300 text-black",
    };
  }
  return {
    label: "📋 Richiesta Ricevuta",
    className: "bg-zinc-200 text-black",
  };
}

function StatoBozzaContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const leadId = searchParams.get("id")?.trim() || "";

  const [manualCode, setManualCode] = useState("");
  const [data, setData] = useState<LeadStatusData | null>(null);
  const [loading, setLoading] = useState<boolean>(Boolean(leadId));
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);

  const fetchStatus = useCallback(
    async (silent = false) => {
      if (!leadId) {
        setLoading(false);
        setData(null);
        setError(null);
        return;
      }
      if (!silent) {
        setLoading(true);
      } else {
        setRefreshing(true);
      }
      setError(null);

      try {
        const res = await fetch(`/api/stato-bozza?id=${encodeURIComponent(leadId)}`, {
          cache: "no-store",
        });
        const json = await res.json();
        if (!res.ok) {
          throw new Error(json.error || "Impossibile trovare la bozza richiesta.");
        }
        setData(json);
        setLastUpdated(
          new Date().toLocaleTimeString("it-IT", {
            hour: "2-digit",
            minute: "2-digit",
          })
        );
      } catch (err: any) {
        setError(err.message || "Errore durante il caricamento dello stato.");
        if (!silent) setData(null);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [leadId]
  );

  useEffect(() => {
    fetchStatus(false);
  }, [fetchStatus]);

  // Light real-time polling every 15 seconds while viewing a lead
  useEffect(() => {
    if (!leadId) return;
    const interval = setInterval(() => {
      fetchStatus(true);
    }, 15000);
    return () => clearInterval(interval);
  }, [leadId, fetchStatus]);

  const handleManualSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = manualCode.trim();
    if (!cleaned) return;
    router.push(`/stato-bozza?id=${encodeURIComponent(cleaned)}`);
  };

  const activeStepIndex = data ? getActiveStepIndex(data.status) : 0;
  const badge = data ? getStatusBadgeStyle(data.status) : null;

  const whatsappMessage = data
    ? `Ciao southdv.studio! Vi scrivo per la mia bozza "${data.business}" (Codice: ${data.id}).`
    : "Ciao southdv.studio! Vorrei informazioni sullo stato della mia bozza.";
  const whatsappUrl = `https://wa.me/393476648008?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div className="pt-20 pb-28 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-transparent text-black font-mono">
      {/* Back Link */}
      <div className="mb-8 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-600 hover:text-black transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Torna alla Home</span>
        </Link>

        {leadId && (
          <button
            type="button"
            onClick={() => fetchStatus(true)}
            disabled={refreshing || loading}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-zinc-100 border-2 border-black shadow-[2px_2px_0px_0px_#000000] text-[11px] font-black uppercase tracking-wider transition-all disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`} />
            <span>Aggiorna</span>
          </button>
        )}
      </div>

      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="inline-block px-3 py-1 text-xs font-mono font-black uppercase bg-[#1c9cf0] text-white border border-black shadow-[2px_2px_0px_0px_#000000]">
          ✦ Tracking Stato Bozza
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-black tracking-tight mt-3">
          Avanzamento del Tuo Sito Web
        </h1>
        <p className="mt-3 text-zinc-700 text-xs sm:text-sm leading-relaxed">
          Segui in tempo reale ogni fase di realizzazione della tua bozza: dall&apos;analisi iniziale fino alla pubblicazione online.
        </p>
      </div>

      {/* Case 1: No ID in URL -> Search Form */}
      {!leadId && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-2 border-black glass-card shadow-[8px_8px_0px_0px_#000000] p-6 sm:p-10 max-w-xl mx-auto"
        >
          <h2 className="text-xl font-black text-black mb-2">
            Inserisci il tuo Codice Bozza
          </h2>
          <p className="text-xs text-zinc-600 mb-6 leading-relaxed">
            Trovi il codice (es. <span className="font-bold text-black">lead-1794521840872</span>) nell&apos;email di conferma o nella schermata finale dopo aver inviato la richiesta.
          </p>

          <form onSubmit={handleManualSearch} className="space-y-4">
            <div>
              <label className="block text-xs font-black uppercase mb-1.5 text-black">
                Codice Identificativo Bozza
              </label>
              <div className="relative">
                <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-zinc-500" />
                <input
                  type="text"
                  required
                  placeholder="es. lead-1794521840872"
                  value={manualCode}
                  onChange={(e) => setManualCode(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-zinc-50 border-2 border-black text-sm focus:outline-none focus:bg-white focus:border-[#1c9cf0] shadow-[2px_2px_0px_0px_#000000]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#1c9cf0] hover:bg-[#1a8cd8] text-white text-xs font-black uppercase tracking-wider border-2 border-black shadow-[4px_4px_0px_0px_#000000] hover:shadow-[1px_1px_0px_0px_#000000] hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
            >
              <span>Verifica Stato Bozza</span>
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-zinc-200 text-center">
            <p className="text-xs text-zinc-600 mb-3">
              Non hai ancora richiesto una bozza gratuita?
            </p>
            <Link
              href="/richiedi-bozza"
              className="inline-block px-5 py-2.5 bg-black text-white text-xs font-black uppercase tracking-wider border-2 border-black shadow-[3px_3px_0px_0px_#1c9cf0]"
            >
              Richiedi Bozza in 7 Giorni →
            </Link>
          </div>
        </motion.div>
      )}

      {/* Case 2: Loading Skeleton */}
      {leadId && loading && (
        <div className="border-2 border-black glass-card shadow-[8px_8px_0px_0px_#000000] p-6 sm:p-10 space-y-6 animate-pulse">
          <div className="flex flex-col sm:flex-row justify-between gap-4 pb-6 border-b-2 border-black">
            <div className="space-y-2">
              <div className="h-4 w-32 bg-zinc-300 border border-black" />
              <div className="h-8 w-64 bg-zinc-300 border border-black" />
              <div className="h-4 w-48 bg-zinc-200" />
            </div>
            <div className="h-9 w-44 bg-zinc-300 border border-black" />
          </div>
          <div className="space-y-4">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-20 bg-zinc-100 border-2 border-black" />
            ))}
          </div>
        </div>
      )}

      {/* Case 3: Error State */}
      {leadId && !loading && error && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="border-2 border-black bg-white shadow-[8px_8px_0px_0px_#f4212e] p-6 sm:p-10 text-center max-w-xl mx-auto"
        >
          <div className="inline-flex items-center justify-center w-14 h-14 bg-[#f4212e] text-white border-2 border-black shadow-[3px_3px_0px_0px_#000000] mb-4">
            <AlertTriangle className="w-7 h-7" />
          </div>
          <h2 className="text-2xl font-black text-black mb-2">
            Codice Bozza Non Trovato
          </h2>
          <p className="text-xs sm:text-sm text-zinc-600 mb-6 leading-relaxed">
            {error} Verifica che il codice <span className="font-bold text-black">{leadId}</span> sia scritto correttamente oppure contattaci su WhatsApp.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/stato-bozza"
              className="w-full sm:w-auto px-6 py-3 bg-black text-white text-xs font-black uppercase tracking-wider border-2 border-black shadow-[3px_3px_0px_0px_#000000]"
            >
              Inserisci un altro codice
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#22c55e] text-black text-xs font-black uppercase tracking-wider border-2 border-black shadow-[3px_3px_0px_0px_#000000]"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Scrivici su WhatsApp</span>
            </a>
          </div>
        </motion.div>
      )}

      {/* Case 4: Lead Found -> Timeline */}
      {leadId && !loading && !error && data && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          {/* Client Info Header Card */}
          <div className="border-2 border-black glass-card shadow-[8px_8px_0px_0px_#000000] p-6 sm:p-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b-2 border-black">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="px-2 py-0.5 bg-black text-white text-[10px] font-black uppercase tracking-wider">
                    ID: {data.id}
                  </span>
                  <span className="px-2 py-0.5 bg-zinc-100 border border-black text-[10px] font-bold text-zinc-700 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    Richiesta del{" "}
                    {new Date(data.created_at).toLocaleDateString("it-IT", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-black tracking-tight">
                  {data.business}
                </h2>
                <p className="text-xs sm:text-sm text-zinc-600 mt-1">
                  Referente: <span className="font-bold text-black">{data.name}</span> • Piano:{" "}
                  <span className="font-bold text-[#1c9cf0]">{data.plan}</span>
                </p>
              </div>

              {badge && (
                <div className="shrink-0">
                  <span
                    className={`inline-block px-4 py-2 text-xs font-black uppercase tracking-wider border-2 border-black shadow-[3px_3px_0px_0px_#000000] ${badge.className}`}
                  >
                    {badge.label}
                  </span>
                  {lastUpdated && (
                    <div className="text-[10px] text-zinc-500 mt-1.5 md:text-right">
                      Aggiornato alle {lastUpdated} (live)
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* 4-Step Animated Neo-Brutalist Timeline */}
            <div className="mt-8 space-y-4">
              {STEPS.map((step, index) => {
                const Icon = step.icon;
                const isCompleted = index < activeStepIndex || (index === 3 && activeStepIndex === 3);
                const isCurrent = index === activeStepIndex && activeStepIndex < 3;
                const isStepDoneOrCurrent = index <= activeStepIndex;

                return (
                  <motion.div
                    key={step.key}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.08 }}
                    className={`relative p-4 sm:p-5 border-2 border-black transition-all ${
                      isCompleted
                        ? "bg-emerald-50 shadow-[4px_4px_0px_0px_#000000]"
                        : isCurrent
                        ? "bg-white shadow-[5px_5px_0px_0px_#1c9cf0] ring-2 ring-[#1c9cf0]"
                        : "bg-zinc-50 opacity-65"
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      {/* Step Icon Box */}
                      <div
                        className={`shrink-0 w-11 h-11 border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_#000000] ${
                          isCompleted
                            ? "bg-emerald-400 text-black"
                            : isCurrent
                            ? "bg-[#1c9cf0] text-white"
                            : "bg-zinc-200 text-zinc-500"
                        }`}
                      >
                        {isCompleted ? (
                          <Check className="w-6 h-6 stroke-[3]" />
                        ) : (
                          <Icon className={`w-5 h-5 ${isCurrent && index === 1 ? "animate-spin" : ""}`} />
                        )}
                      </div>

                      {/* Step Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-[10px] font-black uppercase tracking-wider text-zinc-500">
                            Fase 0{index + 1}
                          </span>
                          <span
                            className={`text-[10px] font-black uppercase px-2 py-0.5 border border-black ${
                              isCompleted
                                ? "bg-emerald-400 text-black"
                                : isCurrent
                                ? "bg-[#1c9cf0] text-white"
                                : "bg-zinc-200 text-zinc-600"
                            }`}
                          >
                            {isCompleted
                              ? "Completata"
                              : isCurrent
                              ? "In Corso Ora"
                              : "In Attesa"}
                          </span>
                        </div>

                        <h3 className="text-base sm:text-lg font-black text-black mt-1">
                          {step.title}
                        </h3>
                        <p className="text-xs text-zinc-700 mt-1 leading-relaxed">
                          {step.description}
                        </p>

                        {/* Step 3 Special CTA when Bozza Pronta or Completato */}
                        {index === 2 && isStepDoneOrCurrent && (
                          <div className="mt-4 pt-3 border-t border-black/15">
                            {data.previewUrl ? (
                              <a
                                href={data.previewUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1c9cf0] hover:bg-[#1a8cd8] text-white text-xs font-black uppercase tracking-wider border-2 border-black shadow-[3px_3px_0px_0px_#000000] hover:shadow-[1px_1px_0px_0px_#000000] hover:translate-x-[1px] hover:translate-y-[1px] transition-all"
                              >
                                <Globe className="w-4 h-4" />
                                <span>🌐 Prova la tua Bozza</span>
                              </a>
                            ) : (
                              <div className="inline-flex flex-wrap items-center gap-2 text-xs font-bold text-black bg-amber-100 border border-black px-3 py-2">
                                <span>
                                  La tua bozza è pronta! Controlla la tua email o scrivici su WhatsApp per ricevere subito il link privato.
                                </span>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* WhatsApp Support Banner */}
          <div className="border-2 border-black bg-white shadow-[6px_6px_0px_0px_#000000] p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-black text-black">
                Hai domande o vuoi inviare foto/logo per la bozza?
              </h3>
              <p className="text-xs text-zinc-600 mt-1">
                Scrivici direttamente su WhatsApp indicando il tuo codice bozza (<span className="font-bold text-black">{data.id}</span>).
              </p>
            </div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#22c55e] hover:bg-[#16a34a] text-black font-mono text-xs font-black uppercase tracking-wider border-2 border-black shadow-[4px_4px_0px_0px_#000000] hover:shadow-[1px_1px_0px_0px_#000000] hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
            >
              <MessageCircle className="w-4 h-4 stroke-[2.5]" />
              <span>Contattaci su WhatsApp</span>
            </a>
          </div>
        </motion.div>
      )}
    </div>
  );
}

export default function StatoBozzaPage() {
  return (
    <Suspense
      fallback={
        <div className="pt-32 pb-28 text-center font-mono">
          <div className="inline-block p-4 border-2 border-black bg-white shadow-[4px_4px_0px_0px_#000000] text-xs font-bold uppercase">
            Caricamento stato bozza...
          </div>
        </div>
      }
    >
      <StatoBozzaContent />
    </Suspense>
  );
}
