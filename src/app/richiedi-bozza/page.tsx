"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Sparkles, CheckCircle2, ShieldCheck, Clock, Zap } from "lucide-react";
import InteractiveStepForm from "@/components/InteractiveStepForm";

function StepFormContent() {
  const searchParams = useSearchParams();
  const requestedPlan = searchParams.get("piano");
  const requestedCategory = searchParams.get("settore");

  let initialPlan = "Business Pro (599,99€ Una Tantum)";
  if (requestedPlan?.toLowerCase().includes("smart") || requestedPlan === "29" || requestedPlan === "59") {
    initialPlan = "Vetrina Smart (29,99€/m)";
  } else if (requestedPlan?.toLowerCase().includes("vetrina pro") || requestedPlan === "49" || requestedPlan === "79") {
    initialPlan = "Vetrina Pro (49,99€/m)";
  } else if (requestedPlan?.toLowerCase().includes("ecom") || requestedPlan === "89" || requestedPlan === "109") {
    initialPlan = requestedPlan?.toLowerCase().includes("store")
      ? "E-Commerce Store (899,99€ Una Tantum)"
      : "E-Commerce (89,99€/m)";
  } else if (requestedPlan?.toLowerCase().includes("ready")) {
    initialPlan = "Vetrina Ready (299,99€ Una Tantum)";
  } else if (requestedPlan) {
    initialPlan = requestedPlan;
  }

  let initialCategory = "Local Business";
  if (requestedCategory) {
    initialCategory = requestedCategory;
  }

  return (
    <div className="pt-20 pb-28 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 bg-transparent text-black font-mono">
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

      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="inline-block px-3 py-1 text-xs font-mono font-black uppercase bg-[#1c9cf0] text-white border border-black shadow-[2px_2px_0px_0px_#000000]">
          ✦ Preventivo & Bozza Reale
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-black tracking-tight mt-3">
          Richiedi la Bozza Gratuita del Tuo Sito Web in 24-48 Ore
        </h1>
        <p className="mt-4 text-zinc-700 text-xs sm:text-sm leading-relaxed">
          Nessuna email complicata da scrivere e zero messaggi invasivi su WhatsApp.
          Rispondi a 3 semplici domande: ti inviamo un link privato per provare il tuo nuovo sito web direttamente dal cellulare.
        </p>
      </div>

      {/* Interactive Step Form */}
      <InteractiveStepForm
        initialPlan={initialPlan}
        initialCategory={initialCategory}
      />

      {/* Guarantees Ribbon */}
      <div className="mt-14 pt-10 border-t-2 border-zinc-200 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-5 border-2 border-black glass-card shadow-[4px_4px_0px_0px_#000000]">
          <div className="text-2xl font-black text-black mb-1">0€ Anticipo</div>
          <p className="text-xs text-zinc-600 leading-relaxed">
            Non chiediamo nessun pagamento per preparare la prima bozza. Decidi solo dopo aver navigato sul sito.
          </p>
        </div>

        <div className="p-5 border-2 border-black glass-card shadow-[4px_4px_0px_0px_#1c9cf0]">
          <div className="text-2xl font-black text-black mb-1">24-48 Ore</div>
          <p className="text-xs text-zinc-600 leading-relaxed">
            Prepariamo una bozza navigabile entro 24-48 ore lavorative. Dopo la tua approvazione il sito va online in 7 giorni.
          </p>
        </div>

        <div className="p-5 border-2 border-black glass-card shadow-[4px_4px_0px_0px_#f4212e]">
          <div className="text-2xl font-black text-black mb-1">Nessun Vincolo</div>
          <p className="text-xs text-zinc-600 leading-relaxed">
            Se la proposta non soddisfa le tue aspettative, amici come prima senza nessun costo o penale.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function RichiediBozzaPage() {
  return (
    <Suspense
      fallback={
        <div className="pt-32 pb-28 text-center font-mono">
          <div className="inline-block p-4 border-2 border-black bg-white shadow-[4px_4px_0px_0px_#000000] text-xs font-bold uppercase">
            Caricamento modulo...
          </div>
        </div>
      }
    >
      <StepFormContent />
    </Suspense>
  );
}
