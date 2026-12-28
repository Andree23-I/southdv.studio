"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Store,
  Utensils,
  Briefcase,
  ShoppingBag,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Send,
  ShieldCheck,
  Clock,
  Euro,
  FileCode2,
  HelpCircle,
  Mail,
  User,
  Phone,
  Building,
  Check,
  Copy,
  ExternalLink,
} from "lucide-react";

const CATEGORIES = [
  { id: "Local Business", label: "Attività Locale / Negozio", icon: Store, color: "bg-[#1c9cf0]" },
  { id: "Ristorazione", label: "Ristorante / Bar / Pizzeria", icon: Utensils, color: "bg-[#f4212e]" },
  { id: "Professionisti", label: "Studio Legale / Medico / Consulente", icon: Briefcase, color: "bg-[#1c9cf0]" },
  { id: "E-Commerce", label: "E-Commerce / Negozio Online", icon: ShoppingBag, color: "bg-[#1c9cf0]" },
  { id: "Altro", label: "Altro / Startup", icon: Sparkles, color: "bg-black" },
];

const SUBSCRIPTION_PLANS = [
  {
    id: "Vetrina Smart (29,99€/m)",
    name: "Vetrina Smart",
    price: "29,99€",
    subtext: "/ al mese",
    desc: "Sito 1-3 sezioni, hosting, dominio e 1h di modifiche/mese incluse",
    badge: "Essenziale",
    highlight: false,
  },
  {
    id: "Vetrina Pro (49,99€/m)",
    name: "Vetrina Pro",
    price: "49,99€",
    subtext: "/ al mese",
    desc: "Fino a 8 pagine, SEO locale Google Maps, recensioni e 2h modifiche/mese",
    badge: "Consigliato",
    highlight: true,
  },
  {
    id: "E-Commerce (89,99€/m)",
    name: "E-Commerce",
    price: "89,99€",
    subtext: "/ al mese",
    desc: "Store con pagamenti Stripe/Apple Pay: 0% commissioni studio (escluse fee Stripe)",
    badge: "Per Vendere",
    highlight: false,
  },
  {
    id: "Consigliatemi voi (Abbonamento)",
    name: "Consigliatemi Voi",
    price: "Personalizzato",
    subtext: "",
    desc: "Valuteremo noi la soluzione ad abbonamento più adatta in base alle tue esigenze",
    badge: "Bozza su Misura",
    highlight: false,
  },
];

const ONETIME_PLANS = [
  {
    id: "Vetrina Ready (299,99€ Una Tantum)",
    name: "Vetrina Ready",
    price: "299,99€",
    subtext: "una tantum",
    desc: "Sito One-Page chiavi in mano, codice proprietario (rinnovo dominio/hosting a carico cliente)",
    badge: "Senza Abbonamento",
    highlight: false,
  },
  {
    id: "Business Pro (599,99€ Una Tantum)",
    name: "Business Pro",
    price: "599,99€",
    subtext: "una tantum",
    desc: "Fino a 8 pagine, SEO locale, recensioni Google, codice consegnato al 100%",
    badge: "Consigliato",
    highlight: true,
  },
  {
    id: "E-Commerce Store (899,99€ Una Tantum)",
    name: "E-Commerce Store",
    price: "899,99€",
    subtext: "una tantum",
    desc: "Store di proprietà, Stripe, 0% commissioni studio (escluse fee Stripe)",
    badge: "Negozio Autonomo",
    highlight: false,
  },
  {
    id: "Consigliatemi voi (Una Tantum)",
    name: "Consigliatemi Voi",
    price: "Personalizzato",
    subtext: "",
    desc: "Valuteremo noi la soluzione chiavi in mano più adatta alle tue esigenze",
    badge: "Preventivo Libero",
    highlight: false,
  },
];

interface InteractiveStepFormProps {
  initialPlan?: string;
  initialCategory?: string;
}

export default function InteractiveStepForm({
  initialPlan,
  initialCategory,
}: InteractiveStepFormProps) {
  const [currentStep, setCurrentStep] = useState(1);

  // Form State
  const [category, setCategory] = useState<string>(initialCategory || "Local Business");
  const [businessName, setBusinessName] = useState<string>("");
  const [hasExistingSite, setHasExistingSite] = useState<string>("Parto completamente da zero");

  const isSubscriptionInitial = Boolean(
    initialPlan &&
      (initialPlan.includes("/m") ||
        initialPlan.includes("Smart") ||
        initialPlan.includes("Abbonamento") ||
        initialPlan.includes("29,99") ||
        initialPlan.includes("49,99") ||
        initialPlan.includes("89,99") ||
        initialPlan.includes("59,99") ||
        initialPlan.includes("79,99") ||
        initialPlan.includes("109,99"))
  );
  const [planType, setPlanType] = useState<"onetime" | "subscription">(
    isSubscriptionInitial ? "subscription" : "onetime"
  );
  const [plan, setPlan] = useState<string>(
    initialPlan || (isSubscriptionInitial ? "Vetrina Pro (49,99€/m)" : "Business Pro (599,99€ Una Tantum)")
  );
  const [subscriptionPlansList, setSubscriptionPlansList] = useState(SUBSCRIPTION_PLANS);
  const [oneTimePlansList, setOneTimePlansList] = useState(ONETIME_PLANS);

  useEffect(() => {
    fetch("/api/pricing", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (data?.pricing?.oneTime) {
          setOneTimePlansList((prev) =>
            prev.map((op, idx) => {
              const cloudP = data.pricing.oneTime[idx];
              if (!cloudP) return op;
              return {
                ...op,
                id: `${cloudP.name} (${cloudP.price} Una Tantum)`,
                name: cloudP.name,
                price: cloudP.price,
              };
            })
          );
        }
        if (data?.pricing?.subscription) {
          setSubscriptionPlansList((prev) =>
            prev.map((sp, idx) => {
              const cloudS = data.pricing.subscription[idx];
              if (!cloudS) return sp;
              return {
                ...sp,
                id: `${cloudS.name} (${cloudS.priceMonthly}/m)`,
                name: cloudS.name,
                price: `${cloudS.priceMonthly}/m`,
              };
            })
          );
        }
      })
      .catch(() => {});
  }, []);
  const [assetsReady, setAssetsReady] = useState<string>("Ho solo il logo o qualche foto");
  const [notes, setNotes] = useState<string>("");

  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [contactPreference, setContactPreference] = useState<string>("WhatsApp");

  // Submission Status
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submittedLeadId, setSubmittedLeadId] = useState<string | null>(null);
  const [copiedTracking, setCopiedTracking] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Validation
  const [step1Error, setStep1Error] = useState<string | null>(null);
  const [step3Error, setStep3Error] = useState<string | null>(null);

  const handleNextStep = () => {
    if (currentStep === 1) {
      if (!businessName.trim()) {
        setStep1Error("Inserisci il nome della tua attività o del tuo brand per continuare.");
        return;
      }
      setStep1Error(null);
      setCurrentStep(2);
    } else if (currentStep === 2) {
      setCurrentStep(3);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setStep3Error("Inserisci il tuo Nome e Cognome.");
      return;
    }
    if (!email.trim() || !email.includes("@") || !email.includes(".")) {
      setStep3Error("Inserisci un indirizzo email valido dove inviare la bozza.");
      return;
    }
    setStep3Error(null);
    setErrorMessage(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          business: businessName.trim(),
          email: email.trim(),
          phone: phone.trim() || null,
          category,
          plan,
          hasExistingSite,
          assetsReady,
          contactPreference,
          notes: notes.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Errore durante l'invio della richiesta.");
      }

      setSubmittedLeadId(data.id || null);
      setCopiedTracking(false);
      setIsSuccess(true);
    } catch (err: any) {
      setErrorMessage(err.message || "Si è verificato un errore. Riprova più tardi.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setIsSuccess(false);
    setSubmittedLeadId(null);
    setCopiedTracking(false);
    setCurrentStep(1);
    setBusinessName("");
    setName("");
    setEmail("");
    setPhone("");
    setNotes("");
  };

  return (
    <div className="w-full max-w-3xl mx-auto font-mono">
      {/* Box Container Neo-Brutalist */}
      <div className="border-2 border-black glass-card shadow-[8px_8px_0px_0px_#000000] p-6 sm:p-10 relative">
        {/* Progress Header */}
        {!isSuccess && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-3 text-xs font-black uppercase tracking-wider">
              <span className="flex items-center gap-2">
                <span className="px-2 py-0.5 bg-[#1c9cf0] text-white border border-black shadow-[2px_2px_0px_0px_#000000]">
                  ✦ Step {currentStep} di 3
                </span>
                <span className="text-zinc-600 hidden sm:inline">
                  {currentStep === 1 && "La tua Attività"}
                  {currentStep === 2 && "Dettagli & Obiettivo"}
                  {currentStep === 3 && "Dove Inviare la Bozza"}
                </span>
              </span>
              <span className="text-zinc-500 font-bold">
                {currentStep === 1 && "33% Completato"}
                {currentStep === 2 && "66% Completato"}
                {currentStep === 3 && "Quasi Fatto (100%)"}
              </span>
            </div>

            {/* Custom Neo-Brutalist Progress Bar */}
            <div className="h-3 w-full bg-zinc-100 border-2 border-black overflow-hidden relative">
              <motion.div
                className="h-full bg-[#1c9cf0]"
                initial={{ width: "33%" }}
                animate={{
                  width:
                    currentStep === 1 ? "33%" : currentStep === 2 ? "66%" : "100%",
                }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
              />
            </div>
          </div>
        )}

        {/* =========================================================================
            SUCCESS SCREEN
           ========================================================================= */}
        {isSuccess ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="py-8 text-center"
          >
            <div className="inline-flex items-center justify-center w-20 h-20 bg-emerald-400 border-2 border-black shadow-[4px_4px_0px_0px_#000000] mb-6">
              <Check className="w-10 h-10 text-black stroke-[3]" />
            </div>

            <div className="inline-block px-3 py-1 bg-black text-white font-mono text-xs font-black uppercase tracking-wider mb-3">
              ✦ Richiesta Ricevuta con Successo!
            </div>

            <h2 className="text-3xl sm:text-4xl font-black text-black tracking-tight mb-4">
              Grazie {name}, ci mettiamo subito al lavoro!
            </h2>

            <p className="text-zinc-700 font-mono text-sm sm:text-base leading-relaxed max-w-xl mx-auto mb-8">
              Abbiamo registrato la richiesta per <span className="font-black text-black underline">{businessName}</span> ({plan}).
              Il nostro team preparerà una <span className="font-bold text-[#1c9cf0]">bozza reale e navigabile</span> e ti invierà il link privato entro 7 giorni a:
              <br />
              <span className="inline-block mt-2 font-black text-black bg-zinc-100 px-3 py-1 border border-black">
                {email}
              </span>
            </p>

            {/* Tracking Link Box */}
            {submittedLeadId && (
              <div className="max-w-xl mx-auto mb-8 p-5 border-2 border-black bg-[#f8fafc] shadow-[4px_4px_0px_0px_#1c9cf0] text-left">
                <div className="text-xs font-black uppercase tracking-wider text-black mb-1.5">
                  ✦ Segui lo stato della tua bozza in tempo reale:
                </div>
                <p className="text-[11px] text-zinc-600 mb-3">
                  Salva questo link privato per controllare in ogni momento a che punto è il tuo sito web:
                </p>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                  <div className="flex-1 px-3 py-2 bg-white border-2 border-black text-xs font-bold text-black truncate select-all">
                    https://southdvstudio.eu/stato-bozza?id={submittedLeadId}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(
                        `https://southdvstudio.eu/stato-bozza?id=${submittedLeadId}`
                      );
                      setCopiedTracking(true);
                      setTimeout(() => setCopiedTracking(false), 2500);
                    }}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-white hover:bg-zinc-100 text-black text-xs font-black uppercase border-2 border-black shadow-[2px_2px_0px_0px_#000000] shrink-0"
                  >
                    {copiedTracking ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600 stroke-[3]" />
                        <span>Copiato!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copia Link</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="mt-3">
                  <a
                    href={`/stato-bozza?id=${encodeURIComponent(submittedLeadId)}`}
                    className="inline-flex items-center gap-1.5 text-xs font-black text-[#1c9cf0] hover:underline"
                  >
                    <span>Apri pagina Tracking Stato Bozza</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            )}

            {/* Reassurance Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-xl mx-auto mb-8 text-left text-xs">
              <div className="p-3 border border-black bg-zinc-50 flex items-center gap-2">
                <Euro className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="font-bold">Zero anticipo</span>
              </div>
              <div className="p-3 border border-black bg-zinc-50 flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#1c9cf0] shrink-0" />
                <span className="font-bold">Bozza in 7 giorni</span>
              </div>
              <div className="p-3 border border-black bg-zinc-50 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#f4212e] shrink-0" />
                <span className="font-bold">Nessun vincolo</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="/"
                className="w-full sm:w-auto px-8 py-3.5 bg-black hover:bg-zinc-800 text-white font-mono text-xs font-black uppercase tracking-wider border-2 border-black shadow-[3px_3px_0px_0px_#000000] transition-all"
              >
                Torna alla Homepage
              </a>
              <button
                type="button"
                onClick={resetForm}
                className="w-full sm:w-auto px-6 py-3.5 bg-white hover:bg-zinc-100 text-black font-mono text-xs font-bold uppercase tracking-wider border-2 border-black transition-all"
              >
                Invia un&apos;altra richiesta
              </button>
            </div>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit}>
            <AnimatePresence mode="wait">
              {/* =========================================================================
                  STEP 1: LA TUA ATTIVITÀ
                 ========================================================================= */}
              {currentStep === 1 && (
                <motion.div
                  key="step-1"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="text-2xl font-black text-black tracking-tight">
                      1. Di che tipo di attività si tratta?
                    </h3>
                    <p className="text-xs text-zinc-600 mt-1">
                      Seleziona il settore che meglio descrive il tuo progetto:
                    </p>
                  </div>

                  {/* Sector Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {CATEGORIES.map((cat) => {
                      const Icon = cat.icon;
                      const isSelected = category === cat.id;

                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => setCategory(cat.id)}
                          className={`p-3.5 border-2 border-black text-left flex items-center gap-3 transition-all ${
                            isSelected
                              ? "bg-[#1c9cf0] text-white shadow-[4px_4px_0px_0px_#000000] translate-x-[-1px] translate-y-[-1px]"
                              : "bg-zinc-50 hover:bg-zinc-100 text-black shadow-[2px_2px_0px_0px_#000000]"
                          }`}
                        >
                          <div
                            className={`p-2 border border-black ${
                              isSelected ? "bg-white text-black" : "bg-white text-zinc-800"
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                          </div>
                          <span className="text-xs font-bold uppercase tracking-wider">
                            {cat.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Business Name Input */}
                  <div>
                    <label className="block text-xs font-black uppercase mb-1.5 text-black">
                      Nome della tua attività o del tuo brand *
                    </label>
                    <div className="relative">
                      <Building className="absolute left-3.5 top-3.5 w-4 h-4 text-zinc-500" />
                      <input
                        type="text"
                        required
                        autoComplete="organization"
                        placeholder="es. Foto Extracolor, Ristorante Da Mario, Avv. Rossi..."
                        value={businessName}
                        onChange={(e) => {
                          setBusinessName(e.target.value);
                          if (step1Error) setStep1Error(null);
                        }}
                        className="w-full pl-10 pr-4 py-3 bg-zinc-50 border-2 border-black text-sm focus:outline-none focus:bg-white focus:border-[#1c9cf0] shadow-[2px_2px_0px_0px_#000000]"
                      />
                    </div>
                  </div>

                  {/* Existing Website Radio */}
                  <div>
                    <label className="block text-xs font-black uppercase mb-1.5 text-black">
                      Hai già un sito web esistente?
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[
                        "No, parto completamente da zero",
                        "Sì, voglio rifarlo da zero con voi",
                      ].map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setHasExistingSite(opt)}
                          className={`p-3 border-2 border-black text-xs font-bold text-left transition-all ${
                            hasExistingSite === opt
                              ? "bg-black text-white shadow-[3px_3px_0px_0px_#1c9cf0]"
                              : "bg-white hover:bg-zinc-50 text-black shadow-[2px_2px_0px_0px_#000000]"
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  {step1Error && (
                    <div className="p-3 bg-red-100 border-2 border-red-600 text-[#f4212e] text-xs font-bold">
                      ⚠ {step1Error}
                    </div>
                  )}

                  {/* Next Step Button */}
                  <div className="pt-4 flex justify-end">
                    <button
                      type="button"
                      onClick={handleNextStep}
                      className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#1c9cf0] hover:bg-[#1a8cd8] text-white text-xs font-black uppercase tracking-wider border-2 border-black shadow-[4px_4px_0px_0px_#000000] hover:shadow-[1px_1px_0px_0px_#000000] hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
                    >
                      <span>Avanti: Scegli il Piano</span>
                      <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* =========================================================================
                  STEP 2: DETTAGLI & PIANO
                 ========================================================================= */}
              {currentStep === 2 && (
                <motion.div
                  key="step-2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="text-2xl font-black text-black tracking-tight">
                      2. Quale piano o formula ti interessa?
                    </h3>
                    <p className="text-xs text-zinc-600 mt-1">
                      Scegli se preferisci l&apos;abbonamento all-inclusive con modifiche mensili oppure l&apos;acquisto una tantum a corpo unico:
                    </p>
                  </div>

                  {/* Plan Type Selector */}
                  <div className="flex flex-col sm:flex-row gap-2 p-1 border-2 border-black bg-zinc-100 text-xs shadow-[2px_2px_0px_0px_#000000]">
                    <button
                      type="button"
                      onClick={() => {
                        setPlanType("onetime");
                        setPlan(oneTimePlansList[1]?.id || "Business Pro (599,99€ Una Tantum)");
                      }}
                      className={`px-3.5 py-2 font-bold uppercase transition-all ${
                        planType === "onetime"
                          ? "bg-black text-white shadow-[2px_2px_0px_0px_#1c9cf0] font-black"
                          : "text-zinc-600 hover:text-black"
                      }`}
                    >
                      ✦ Acquisto Una Tantum (In Evidenza)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPlanType("subscription");
                        setPlan(subscriptionPlansList[1]?.id || "Vetrina Pro (49,99€/m)");
                      }}
                      className={`px-3.5 py-2 font-bold uppercase transition-all ${
                        planType === "subscription"
                          ? "bg-[#1c9cf0] text-white shadow-[2px_2px_0px_0px_#000000] font-black"
                          : "text-zinc-600 hover:text-black"
                      }`}
                    >
                      ✦ Formula Abbonamento (Tutto Incluso)
                    </button>
                  </div>

                  {/* Plans Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {(planType === "subscription" ? subscriptionPlansList : oneTimePlansList).map((p) => {
                      const isSelected = plan === p.id;

                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => setPlan(p.id)}
                          className={`p-4 border-2 border-black text-left flex flex-col justify-between transition-all ${
                            isSelected
                              ? "bg-white border-black shadow-[4px_4px_0px_0px_#1c9cf0] ring-2 ring-[#1c9cf0]"
                              : "bg-zinc-50 hover:bg-zinc-100 text-black shadow-[2px_2px_0px_0px_#000000]"
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between mb-1.5">
                              <span className="text-sm font-black text-black">
                                {p.name}
                              </span>
                              <span
                                className={`text-[10px] font-black uppercase px-2 py-0.5 border border-black ${
                                  p.highlight
                                    ? "bg-[#1c9cf0] text-white"
                                    : "bg-zinc-200 text-black"
                                }`}
                              >
                                {p.badge}
                              </span>
                            </div>
                            <div className="text-lg font-black text-[#1c9cf0] mb-1">
                              {p.price}
                              {p.subtext && (
                                <span className="text-[10px] text-zinc-500 font-normal">
                                  {" "}
                                  {p.subtext}
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-zinc-600 leading-relaxed">
                              {p.desc}
                            </p>
                          </div>

                          <div className="mt-3 pt-2 border-t border-zinc-200 flex items-center justify-end">
                            <span className="text-[10px] font-bold text-black flex items-center gap-1">
                              {isSelected ? (
                                <span className="text-emerald-600 font-black flex items-center gap-1">
                                  <Check className="w-3.5 h-3.5 stroke-[3]" /> Selezionato
                                </span>
                              ) : (
                                "Clicca per selezionare"
                              )}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Materials Ready Question */}
                  <div>
                    <label className="block text-xs font-black uppercase mb-1.5 text-black">
                      Hai già materiale pronto (foto, testi, logo)?
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {[
                        "Ho già logo e foto pronti",
                        "Ho solo il logo o qualche foto",
                        "Non ho nulla, mi serve una mano",
                      ].map((item) => (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setAssetsReady(item)}
                          className={`p-2.5 border-2 border-black text-[11px] font-bold text-left transition-all ${
                            assetsReady === item
                              ? "bg-black text-white shadow-[2px_2px_0px_0px_#1c9cf0]"
                              : "bg-white hover:bg-zinc-50 text-black shadow-[1px_1px_0px_0px_#000000]"
                          }`}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Optional Notes */}
                  <div>
                    <label className="block text-xs font-black uppercase mb-1.5 text-black flex items-center justify-between">
                      <span>Dettagli o preferenze particolari (Opzionale)</span>
                      <span className="text-zinc-500 font-normal text-[10px]">
                        es. colori desiderati, concorrenti di riferimento
                      </span>
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Raccontaci brevemente cosa vorresti comunicare sul sito o se hai un sito web di riferimento che ti piace..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full p-3 bg-zinc-50 border-2 border-black text-xs focus:outline-none focus:bg-white focus:border-[#1c9cf0] shadow-[2px_2px_0px_0px_#000000]"
                    />
                  </div>

                  {/* Navigation Buttons */}
                  <div className="pt-4 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={handlePrevStep}
                      className="inline-flex items-center gap-1.5 px-5 py-3 bg-white hover:bg-zinc-100 text-black text-xs font-bold uppercase tracking-wider border-2 border-black shadow-[2px_2px_0px_0px_#000000] transition-all"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Indietro</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleNextStep}
                      className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#1c9cf0] hover:bg-[#1a8cd8] text-white text-xs font-black uppercase tracking-wider border-2 border-black shadow-[4px_4px_0px_0px_#000000] hover:shadow-[1px_1px_0px_0px_#000000] hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
                    >
                      <span>Avanti: I Tuoi Recapiti</span>
                      <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* =========================================================================
                  STEP 3: RECAPITI PER LA BOZZA GRATUITA
                 ========================================================================= */}
              {currentStep === 3 && (
                <motion.div
                  key="step-3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="text-2xl font-black text-black tracking-tight">
                      3. Dove ti inviamo la bozza privata del sito?
                    </h3>
                    <p className="text-xs text-zinc-600 mt-1">
                      Ti invieremo un link privato per provarlo direttamente dal cellulare. Zero anticipo.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-black uppercase mb-1.5 text-black">
                        Nome & Cognome *
                      </label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-3.5 w-4 h-4 text-zinc-500" />
                        <input
                          type="text"
                          required
                          autoComplete="name"
                          placeholder="es. Mario Rossi"
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            if (step3Error) setStep3Error(null);
                          }}
                          className="w-full pl-10 pr-4 py-3 bg-zinc-50 border-2 border-black text-sm focus:outline-none focus:bg-white focus:border-[#1c9cf0] shadow-[2px_2px_0px_0px_#000000]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-black uppercase mb-1.5 text-black">
                        Email Ufficiale * (Per ricevere il link)
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-zinc-500" />
                        <input
                          type="email"
                          required
                          inputMode="email"
                          autoComplete="email"
                          placeholder="es. info@tuodominio.it"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (step3Error) setStep3Error(null);
                          }}
                          className="w-full pl-10 pr-4 py-3 bg-zinc-50 border-2 border-black text-sm focus:outline-none focus:bg-white focus:border-[#1c9cf0] shadow-[2px_2px_0px_0px_#000000]"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-black uppercase mb-1.5 text-black flex items-center justify-between">
                        <span>Telefono / WhatsApp</span>
                        <span className="text-zinc-500 font-normal text-[10px]">
                          {contactPreference === "WhatsApp" ? "Consigliato per link immediato" : "Opzionale"}
                        </span>
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-3.5 w-4 h-4 text-zinc-500" />
                        <input
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          placeholder="es. +39 340 1234567"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 bg-zinc-50 border-2 border-black text-sm focus:outline-none focus:bg-white focus:border-[#1c9cf0] shadow-[2px_2px_0px_0px_#000000]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-black uppercase mb-1.5 text-black">
                        Canale preferito per ricevere il link:
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {["WhatsApp", "Email", "Telefono"].map((pref) => (
                          <button
                            key={pref}
                            type="button"
                            onClick={() => setContactPreference(pref)}
                            className={`py-3 px-1 border-2 border-black text-xs font-bold text-center transition-all ${
                              contactPreference === pref
                                ? "bg-black text-white shadow-[2px_2px_0px_0px_#1c9cf0]"
                                : "bg-white hover:bg-zinc-50 text-black shadow-[1px_1px_0px_0px_#000000]"
                            }`}
                          >
                            {pref}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Summary Box */}
                  <div className="p-4 bg-zinc-50 border-2 border-black text-xs space-y-1">
                    <div className="font-black uppercase text-black mb-1">
                      ✦ Riepilogo Bozza:
                    </div>
                    <div className="text-zinc-700">
                      • Attività: <span className="font-bold text-black">{businessName || "Da definire"}</span> ({category})
                    </div>
                    <div className="text-zinc-700">
                      • Piano selezionato: <span className="font-bold text-black">{plan}</span>
                    </div>
                    <div className="text-emerald-600 font-bold mt-2">
                      ✔ 0€ anticipo iniziale · Consegna bozza in 7 giorni · Nessun vincolo
                    </div>
                  </div>

                  {step3Error && (
                    <div className="p-3 bg-red-100 border-2 border-red-600 text-[#f4212e] text-xs font-bold">
                      ⚠ {step3Error}
                    </div>
                  )}

                  {errorMessage && (
                    <div className="p-3 bg-red-100 border-2 border-red-600 text-[#f4212e] text-xs font-bold">
                      ⚠ {errorMessage}
                    </div>
                  )}

                  {/* Navigation Buttons */}
                  <div className="pt-4 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={handlePrevStep}
                      disabled={isSubmitting}
                      className="inline-flex items-center gap-1.5 px-5 py-3 bg-white hover:bg-zinc-100 text-black text-xs font-bold uppercase tracking-wider border-2 border-black shadow-[2px_2px_0px_0px_#000000] disabled:opacity-50 transition-all"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Indietro</span>
                    </button>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center gap-2 px-8 py-4 bg-[#1c9cf0] hover:bg-[#1a8cd8] text-white text-xs font-black uppercase tracking-wider border-2 border-black shadow-[4px_4px_0px_0px_#000000] hover:shadow-[1px_1px_0px_0px_#000000] hover:translate-x-[2px] hover:translate-y-[2px] disabled:opacity-70 transition-all cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent animate-spin rounded-full" />
                          <span>Invio in corso...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4 stroke-[2.5]" />
                          <span>Invia Richiesta Bozza (Zero Anticipo)</span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        )}
      </div>
    </div>
  );
}
