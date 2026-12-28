"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronDown, ArrowUpRight, Check, Sparkles, ShieldCheck, Zap } from "lucide-react";

interface Plan {
  id: string;
  num: string;
  name: string;
  priceMonthly: string;
  priceYearly: string;
  tagline: string;
  tagColor: string;
  description: string;
  highlight?: boolean;
  shadowColor: string;
  features: string[];
}

interface OneTimePlan {
  id: string;
  num: string;
  name: string;
  price: string;
  tagline: string;
  tagColor: string;
  description: string;
  highlight?: boolean;
  shadowColor: string;
  features: string[];
}

const subscriptionPlans: Plan[] = [
  {
    id: "smart",
    num: "01",
    name: "Vetrina Smart",
    priceMonthly: "29,99€",
    priceYearly: "21,99€",
    tagColor: "bg-[#1c9cf0]",
    shadowColor: "shadow-[6px_6px_0px_0px_#000000]",
    tagline: "Per bar, ristoranti, attività locali e freelance",
    description:
      "La presenza online essenziale, chiara e leggibile da smartphone. Mostra orari, contatti, menu e fatti trovare dai clienti.",
    features: [
      "Zero anticipo: vedi prima la bozza funzionante",
      "Sito fino a 3 pagine o One-Page dinamica",
      "Hosting Cloud & certificato SSL HTTPS inclusi",
      "Dominio personalizzato (.it o .com) incluso",
      "Modulo contatti rapido integrato",
      "Integrazione Google Maps e scheda attività",
      "1 ora di modifiche/aggiornamenti al mese (extra a preventivo)",
      "Assistenza tecnica entro 24-48 ore lavorative",
    ],
  },
  {
    id: "pro",
    num: "02",
    name: "Vetrina Pro",
    priceMonthly: "49,99€",
    priceYearly: "41,99€",
    highlight: true,
    tagColor: "bg-[#1c9cf0]",
    shadowColor: "shadow-[6px_6px_0px_0px_#1c9cf0]",
    tagline: "Per studi medici, avvocati, consulenti e PMI",
    description:
      "Per aziende che hanno bisogno di una struttura completa con servizi, casi studio, blog e posizionamento organico su Google.",
    features: [
      "Tutto ciò che include Vetrina Smart",
      "Fino a 7-8 pagine strutturate",
      "Sezione News / Articoli / Casi Studio",
      "Ottimizzazione SEO locale per Google Maps",
      "Integrazione recensioni Google verificate",
      "Google Search Console & statistiche visite",
      "2 ore di modifiche/aggiornamenti al mese (extra a preventivo)",
      "Assistenza prioritaria entro 24 ore lavorative",
    ],
  },
  {
    id: "ecommerce",
    num: "03",
    name: "E-Commerce",
    priceMonthly: "89,99€",
    priceYearly: "81,99€",
    tagColor: "bg-[#f4212e]",
    shadowColor: "shadow-[6px_6px_0px_0px_#000000]",
    tagline: "Per negozi e brand che vogliono vendere online",
    description:
      "Negozio online con carrello rapido e pagamenti digitali. 0% commissioni trattenute da southdv.studio (restano le commissioni standard del circuito di pagamento, es. Stripe).",
    features: [
      "Tutto ciò che include Vetrina Pro",
      "Catalogo prodotti e categorie illimitato",
      "0% commissioni studio (escluse fee Stripe / circuito)",
      "Pagamenti con Carte, Stripe, Apple Pay",
      "Carrello rapido ottimizzato per smartphone",
      "Pannello di controllo facile per nuovi prodotti",
      "Gestione codici promo, sconti e spedizioni",
      "Notifica automatica nuovi ordini via Email",
      "Supporto tecnico prioritario (risposta in 24h lavorative)",
    ],
  },
];

const oneTimePlans: OneTimePlan[] = [
  {
    id: "onetime-ready",
    num: "01",
    name: "Vetrina Ready",
    price: "299,99€",
    tagColor: "bg-[#1c9cf0]",
    shadowColor: "shadow-[6px_6px_0px_0px_#000000]",
    tagline: "Per freelance, bar e negozi che vogliono un sito pronto",
    description:
      "Sito One-Page chiavi in mano con codice proprietario. Nessun canone di gestione obbligatorio (rinnovo dominio ed eventuale hosting a pagamento a carico del cliente).",
    features: [
      "Zero canoni di gestione obbligatori",
      "Sito One-Page ottimizzato per smartphone",
      "Grafica personalizzata per la tua attività",
      "Modulo contatti rapido e integrazione WhatsApp/Email",
      "Integrazione Google Maps e orari attività",
      "Consegna del codice sorgente completo al 100%",
      "Setup iniziale hosting gratuito e configurazione dominio",
      "14 giorni di supporto post-lancio inclusi",
    ],
  },
  {
    id: "onetime-pro",
    num: "02",
    name: "Business Pro",
    price: "599,99€",
    highlight: true,
    tagColor: "bg-[#1c9cf0]",
    shadowColor: "shadow-[6px_6px_0px_0px_#1c9cf0]",
    tagline: "Per studi medici, avvocati, consulenti e aziende",
    description:
      "Piattaforma multi-pagina completa per posizionarsi su Google e convertire i visitatori in richieste concrete.",
    features: [
      "Tutto ciò che include Vetrina Ready",
      "Fino a 7-8 pagine strutturate (Servizi, Chi Siamo, Casi Studio)",
      "Ottimizzazione SEO locale per Google Maps",
      "Integrazione recensioni Google verificate",
      "Configurazione Google Search Console & Analytics",
      "Design personalizzato e leggibile da mobile",
      "Proprietà totale di dominio, account hosting e file sorgente",
      "30 giorni di assistenza tecnica inclusi",
    ],
  },
  {
    id: "onetime-ecommerce",
    num: "03",
    name: "E-Commerce Store",
    price: "899,99€",
    tagColor: "bg-[#f4212e]",
    shadowColor: "shadow-[6px_6px_0px_0px_#000000]",
    tagline: "Per negozi e brand che vogliono vendere online in autonomia",
    description:
      "Piattaforma e-commerce completa con pagamenti Stripe e carrello rapido. 0% commissioni trattenute da southdv.studio (restano le commissioni standard del circuito di pagamento).",
    features: [
      "Tutto ciò che include Business Pro",
      "Catalogo prodotti e categorie illimitato",
      "0% commissioni studio (escluse fee Stripe / circuito)",
      "Pagamenti digitali con Stripe, Carte e Apple Pay",
      "Carrello rapido ottimizzato per smartphone",
      "Pannello autonomo per gestire ordini, catalogo e prezzi",
      "Gestione sconti, coupon promozionali e spedizioni",
      "Guida pratica per la gestione autonoma",
      "60 giorni di assistenza tecnica prioritaria inclusi",
    ],
  },
];

const faqs = [
  {
    q: "Qual è la differenza tra l'Abbonamento e l'Acquisto Una Tantum?",
    a: "Con l'Acquisto Una Tantum (da 299,99€) compri il sito chiavi in mano una volta sola: il codice sorgente è di tua proprietà, non hai canoni di gestione obbligatori e restano a tuo carico solo il rinnovo annuale del dominio ed eventuali piani hosting a pagamento. Con la Formula Abbonamento (da 29,99€/mese) hai zero anticipo e nel canone sono inclusi hosting cloud, dominio, sicurezza e le ore mensili di modifiche indicate nel piano.",
  },
  {
    q: "Come funziona esattamente il 'Zero Anticipo'?",
    a: "Non ti chiediamo carte di credito o acconti prima di iniziare. Ci invii i dati della tua attività e prepariamo una bozza navigabile su un link provvisorio entro 24-48 ore lavorative. Se il risultato ti convince, procediamo con la messa online sul tuo dominio entro 7 giorni dall'approvazione. Se non ti convince, non ci devi nulla.",
  },
  {
    q: "Se scelgo l'Acquisto Una Tantum, quali costi ricorrenti restano?",
    a: "Ti assistiamo gratuitamente nella configurazione iniziale dell'hosting (ad esempio su piani cloud gratuiti per siti vetrina standard, quando rientrano nei limiti del provider) e nel collegamento del dominio. Il rinnovo annuale del dominio e gli eventuali costi di upgrade hosting o servizi terzi restano a carico del cliente.",
  },
  {
    q: "Per l'e-commerce ci sono davvero zero commissioni?",
    a: "southdv.studio non trattiene alcuna percentuale sul tuo fatturato (0%). Restano sempre applicabili le normali commissioni bancarie e di transazione del prestatore di pagamento scelto (ad esempio Stripe o circuiti carte).",
  },
  {
    q: "L'hosting e il dominio sono inclusi nel canone ad abbonamento?",
    a: "Sì. Nel canone mensile o annuale dell'abbonamento sono compresi la gestione dell'hosting cloud, il certificato SSL/HTTPS e il rinnovo del dominio standard (.it o .com).",
  },
  {
    q: "Come funzionano le modifiche mensili incluse nell'abbonamento?",
    a: "Ogni piano ha un monte ore definito: 1 ora al mese su Vetrina Smart e 2 ore al mese su Vetrina Pro ed E-Commerce. Per piccoli aggiornamenti (testi, orari, piatti del menu, foto) rispondiamo entro 24-48 ore lavorative. Eventuali ore extra o nuove funzionalità fuori dal monte ore mensile vengono concordate e preventivate prima.",
  },
  {
    q: "Posso mantenere il mio dominio già esistente?",
    a: "Certamente, sia per l'abbonamento sia per l'acquisto una tantum. Se possiedi già un dominio lo colleghiamo coordinando il passaggio DNS senza interruzioni.",
  },
];

export default function PrezziPage() {
  const [pricingModel, setPricingModel] = useState<"onetime" | "subscription">("onetime");
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [currentOneTimePlans, setCurrentOneTimePlans] = useState(oneTimePlans);
  const [currentSubPlans, setCurrentSubPlans] = useState(subscriptionPlans);

  useEffect(() => {
    fetch("/api/pricing", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (data?.pricing?.oneTime) {
          setCurrentOneTimePlans((prev) =>
            prev.map((p, idx) => {
              const cloudP = data.pricing.oneTime[idx];
              return cloudP ? { ...p, price: cloudP.price, name: cloudP.name || p.name } : p;
            })
          );
        }
        if (data?.pricing?.subscription) {
          setCurrentSubPlans((prev) =>
            prev.map((s, idx) => {
              const cloudS = data.pricing.subscription[idx];
              return cloudS
                ? {
                    ...s,
                    priceMonthly: cloudS.priceMonthly,
                    priceYearly: cloudS.priceYearly,
                    name: cloudS.name || s.name,
                  }
                : s;
            })
          );
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div className="pt-20 pb-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-transparent text-black">
      {/* Header Neo-Brutalist */}
      <div className="max-w-3xl mb-14">
        <span className="inline-block px-2.5 py-1 text-xs font-mono font-black uppercase bg-[#1c9cf0] text-white border border-black shadow-[2px_2px_0px_0px_#000000]">
          ✦ Listino Prezzi Trasparente
        </span>
        <h1 className="text-4xl sm:text-6xl font-black text-black tracking-tight mt-3">
          Listino Prezzi Sviluppo Siti Web: Tariffe Chiare e Senza Sorprese
        </h1>
        <p className="mt-4 text-zinc-700 font-mono text-sm sm:text-base leading-relaxed">
          Scegli la formula che preferisci: in primo piano l&apos;<strong>acquisto una tantum</strong> per avere il sito pronto chiavi in mano di tua proprietà al 100% senza canoni obbligatori, oppure la formula <strong>abbonamento all-inclusive</strong> con hosting e modifiche continue incluse.
        </p>

        {/* Macro Model Switcher */}
        <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 font-mono">
          <div className="inline-flex p-1 border-2 border-black bg-zinc-100 text-xs shadow-[3px_3px_0px_0px_#000000]">
            <button
              type="button"
              onClick={() => setPricingModel("onetime")}
              className={`px-4 py-2.5 font-black uppercase tracking-wider transition-all ${
                pricingModel === "onetime"
                  ? "bg-black text-white shadow-[2px_2px_0px_0px_#1c9cf0]"
                  : "text-zinc-600 hover:text-black"
              }`}
            >
              ✦ Acquisto Una Tantum (In Evidenza)
            </button>
            <button
              type="button"
              onClick={() => setPricingModel("subscription")}
              className={`px-4 py-2.5 font-black uppercase tracking-wider transition-all ${
                pricingModel === "subscription"
                  ? "bg-[#1c9cf0] text-white shadow-[2px_2px_0px_0px_#000000]"
                  : "text-zinc-600 hover:text-black"
              }`}
            >
              ✦ Formula Abbonamento (Tutto Incluso)
            </button>
          </div>

          {/* Sub-Toggle Monthly / Yearly for subscription */}
          {pricingModel === "subscription" && (
            <div className="inline-flex p-1 border-2 border-black bg-white text-xs shadow-[2px_2px_0px_0px_#000000]">
              <button
                type="button"
                onClick={() => setBilling("monthly")}
                className={`px-3 py-1.5 font-bold uppercase transition-all ${
                  billing === "monthly"
                    ? "bg-zinc-200 text-black border border-black font-black"
                    : "text-zinc-500 hover:text-black"
                }`}
              >
                Mensile
              </button>
              <button
                type="button"
                onClick={() => setBilling("yearly")}
                className={`px-3 py-1.5 font-bold uppercase transition-all ${
                  billing === "yearly"
                    ? "bg-[#1c9cf0] text-white border border-black font-black"
                    : "text-zinc-500 hover:text-black"
                }`}
              >
                Annuale (-15%)
              </button>
            </div>
          )}
        </div>
      </div>

      {/* =========================================================================
          PRICING CARDS: SUBSCRIPTION PLANS
         ========================================================================= */}
      {pricingModel === "subscription" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24 items-stretch">
          {currentSubPlans.map((plan) => {
            const price = billing === "monthly" ? plan.priceMonthly : plan.priceYearly;

            return (
              <div
                key={plan.id}
                className={`p-8 border-2 border-black glass-card flex flex-col justify-between ${plan.shadowColor} transition-all`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-sm font-bold text-zinc-400">
                      /{plan.num}
                    </span>
                    {plan.highlight && (
                      <span className="px-2.5 py-0.5 text-[10px] font-mono font-black uppercase bg-[#1c9cf0] text-white border border-black shadow-[2px_2px_0px_0px_#000000]">
                        Più Richiesto
                      </span>
                    )}
                  </div>

                  <h3 className="text-2xl font-black text-black mb-2">
                    {plan.name}
                  </h3>
                  <p className="font-mono text-xs text-[#1c9cf0] font-bold mb-4">
                    {plan.tagline}
                  </p>

                  <div className="flex items-baseline gap-2 py-4 mb-6 border-y-2 border-zinc-200 font-mono">
                    <span className="text-4xl sm:text-5xl font-black text-black">
                      {price}
                    </span>
                    <span className="text-xs text-zinc-500">/ al mese</span>
                  </div>

                  <p className="text-xs sm:text-sm text-zinc-700 font-mono leading-relaxed mb-6">
                    {plan.description}
                  </p>

                  <ul className="space-y-2.5 text-xs text-zinc-700 font-mono mb-8 border-t-2 border-zinc-200 pt-4">
                    {plan.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#1c9cf0] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4">
                  <Link
                    href={`/richiedi-bozza?piano=${encodeURIComponent(plan.name)}`}
                    className={`w-full inline-flex items-center justify-center gap-2 py-3 px-6 font-mono text-xs font-black uppercase tracking-wider border-2 border-black transition-all ${
                      plan.highlight
                        ? "bg-[#1c9cf0] hover:bg-[#1a8cd8] text-white shadow-[4px_4px_0px_0px_#000000] hover:shadow-[1px_1px_0px_0px_#000000] hover:translate-x-[2px] hover:translate-y-[2px]"
                        : "bg-white text-black shadow-[4px_4px_0px_0px_#000000] hover:bg-black hover:text-white hover:shadow-[1px_1px_0px_0px_#000000] hover:translate-x-[2px] hover:translate-y-[2px]"
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Richiedi Bozza per {plan.name}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* =========================================================================
          PRICING CARDS: ONE-TIME PURCHASE PLANS (SITO DI PROPRIETÀ)
         ========================================================================= */}
      {pricingModel === "onetime" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24 items-stretch">
          {currentOneTimePlans.map((plan) => (
            <div
              key={plan.id}
              className={`p-8 border-2 border-black glass-card flex flex-col justify-between ${plan.shadowColor} transition-all`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-sm font-bold text-zinc-400">
                    /{plan.num}
                  </span>
                  <span className="px-2.5 py-0.5 text-[10px] font-mono font-black uppercase bg-black text-white border border-black shadow-[2px_2px_0px_0px_#000000]">
                    Una Tantum
                  </span>
                </div>

                <h3 className="text-2xl font-black text-black mb-2">
                  {plan.name}
                </h3>
                <p className="font-mono text-xs text-[#1c9cf0] font-bold mb-4">
                  {plan.tagline}
                </p>

                <div className="flex items-baseline gap-2 py-4 mb-6 border-y-2 border-zinc-200 font-mono">
                  <span className="text-4xl sm:text-5xl font-black text-black">
                    {plan.price}
                  </span>
                  <span className="text-xs text-zinc-500 font-bold uppercase tracking-wider">
                    pagamento unico
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-zinc-700 font-mono leading-relaxed mb-6">
                  {plan.description}
                </p>

                <ul className="space-y-2.5 text-xs text-zinc-700 font-mono mb-8 border-t-2 border-zinc-200 pt-4">
                  {plan.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4">
                <Link
                  href={`/richiedi-bozza?piano=${encodeURIComponent(`${plan.name} (${plan.price} Una Tantum)`)}`}
                  className={`w-full inline-flex items-center justify-center gap-2 py-3 px-6 font-mono text-xs font-black uppercase tracking-wider border-2 border-black transition-all ${
                    plan.highlight
                      ? "bg-[#1c9cf0] hover:bg-[#1a8cd8] text-white shadow-[4px_4px_0px_0px_#000000] hover:shadow-[1px_1px_0px_0px_#000000] hover:translate-x-[2px] hover:translate-y-[2px]"
                      : "bg-white text-black shadow-[4px_4px_0px_0px_#000000] hover:bg-black hover:text-white hover:shadow-[1px_1px_0px_0px_#000000] hover:translate-x-[2px] hover:translate-y-[2px]"
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Richiedi Bozza per {plan.name} Una Tantum</span>
                  <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Comparison Banner */}
      <div className="mb-20 p-8 sm:p-10 border-2 border-black bg-zinc-50 shadow-[6px_6px_0px_0px_#000000] flex flex-col md:flex-row items-start md:items-center justify-between gap-6 font-mono">
        <div>
          <span className="text-xs font-black uppercase text-[#1c9cf0]">
            ✦ Non sai quale formula scegliere?
          </span>
          <h3 className="text-xl sm:text-2xl font-black text-black mt-1">
            Abbonamento vs Acquisto Una Tantum
          </h3>
          <p className="text-xs sm:text-sm text-zinc-600 mt-2 max-w-xl leading-relaxed">
            Se preferisci delegare hosting, dominio e piccoli aggiornamenti mensili (1–2 ore incluse in base al piano), scegli l&apos;<strong>Abbonamento</strong>. Se invece vuoi possedere il codice sorgente e gestire rinnovi e modifiche in autonomia, scegli l&apos;<strong>Acquisto Una Tantum</strong>.
          </p>
        </div>
        <Link
          href="/richiedi-bozza"
          className="shrink-0 inline-flex items-center gap-2 px-6 py-3.5 bg-black hover:bg-zinc-800 text-white text-xs font-black uppercase tracking-wider border-2 border-black shadow-[3px_3px_0px_0px_#1c9cf0] transition-all"
        >
          <Sparkles className="w-4 h-4" />
          <span>Configura la Bozza</span>
        </Link>
      </div>

      {/* FAQ Accordion Section */}
      <div id="faq" className="max-w-4xl mx-auto pt-10 border-t-2 border-black font-mono">
        <div className="mb-12">
          <span className="inline-block px-2.5 py-1 text-xs font-black uppercase bg-[#1c9cf0] text-white border border-black shadow-[2px_2px_0px_0px_#000000]">
            ✦ Domande Frequenti
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-black tracking-tight mt-3">
            Domande Frequenti su Costi, Hosting e Proprietà del Sito Web
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="border-2 border-black glass-card shadow-[4px_4px_0px_0px_#000000] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full text-left p-5 flex items-center justify-between gap-4 transition-colors hover:bg-zinc-50"
                >
                  <span className="font-black text-sm sm:text-base text-black">
                    {faq.q}
                  </span>
                  <div
                    className={`p-1 border border-black transition-transform ${
                      isOpen ? "rotate-180 bg-[#1c9cf0] text-white" : "bg-zinc-100"
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-2 text-xs sm:text-sm text-zinc-700 leading-relaxed border-t border-zinc-200">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
