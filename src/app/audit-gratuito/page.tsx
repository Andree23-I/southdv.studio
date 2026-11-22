"use client";

import Link from "next/link";
import { ArrowLeft, Zap, ShieldCheck, Clock, CheckCircle2, ArrowRight } from "lucide-react";
import SpeedAuditLeadMagnet from "@/components/SpeedAuditLeadMagnet";

export default function AuditGratuitoPage() {
  return (
    <div className="pt-24 pb-28 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 bg-transparent text-black font-mono">
      {/* Back Link */}
      <div className="mb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-600 hover:text-black transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>← Torna alla Home</span>
        </Link>
      </div>

      {/* Main Lead Magnet Form Card */}
      <SpeedAuditLeadMagnet />

      {/* Comparison & Educational Breakdown */}
      <div className="mt-14 pt-10 border-t-2 border-zinc-200">
        <h2 className="text-2xl sm:text-3xl font-black text-black tracking-tight mb-6">
          Perché la velocità da smartphone decide se vendi o se perdi clienti:
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 border-2 border-black glass-card shadow-[4px_4px_0px_0px_#000000]">
            <div className="text-3xl font-black text-[#f4212e] mb-2">&gt; 3 Secondi</div>
            <h3 className="text-sm font-black text-black uppercase mb-1">Abbandono Immediato</h3>
            <p className="text-xs text-zinc-600 leading-relaxed">
              Il 53% degli utenti che cerca da smartphone chiude la scheda se il sito non si apre entro tre secondi.
            </p>
          </div>

          <div className="p-6 border-2 border-black glass-card shadow-[4px_4px_0px_0px_#1c9cf0]">
            <div className="text-3xl font-black text-[#1c9cf0] mb-2">Google Index</div>
            <h3 className="text-sm font-black text-black uppercase mb-1">Penalizzazione SEO</h3>
            <p className="text-xs text-zinc-600 leading-relaxed">
              Google posiziona più in alto nelle ricerche locali chi rispetta i Core Web Vitals e carica istantaneamente.
            </p>
          </div>

          <div className="p-6 border-2 border-black glass-card shadow-[4px_4px_0px_0px_#000000]">
            <div className="text-3xl font-black text-emerald-600 mb-2">0.2 Secondi</div>
            <h3 className="text-sm font-black text-black uppercase mb-1">Lo Standard Next.js</h3>
            <p className="text-xs text-zinc-600 leading-relaxed">
              I siti realizzati da southdv.studio si aprono in tempo zero senza caricamenti visibili né blocchi.
            </p>
          </div>
        </div>

        {/* Alternative CTA to Custom Draft */}
        <div className="mt-12 p-6 border-2 border-black bg-zinc-50 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-[4px_4px_0px_0px_#000000]">
          <div>
            <div className="text-sm font-black text-black uppercase">Non hai ancora nessun sito web?</div>
            <p className="text-xs text-zinc-600 mt-0.5">
              Puoi richiedere direttamente una bozza reale del tuo nuovo sito a costo zero.
            </p>
          </div>

          <Link
            href="/richiedi-bozza"
            className="inline-flex items-center gap-2 px-5 py-3 bg-black hover:bg-zinc-800 text-white text-xs font-black uppercase tracking-wider border-2 border-black shadow-[2px_2px_0px_0px_#1c9cf0] shrink-0"
          >
            <span>Configura Nuova Bozza</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
