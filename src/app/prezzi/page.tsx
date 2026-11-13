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
    priceMonthly: "59,99€",
    priceYearly: "53,00€",
    tagColor: "bg-[#1c9cf0]",
    shadowColor: "shadow-[6px_6px_0px_0px_#000000]",
    tagline: "Per bar, ristoranti, attività locali e freelance",
    description:
      "La presenza online essenziale, elegante e veloce. Mostra orari, contatti, menu e fatti trovare subito dai clienti.",
    features: [
      "Zero anticipo: vedi prima la bozza funzionante",
      "Sito fino a 3 pagine o One-Page dinamica",
      "Hosting Cloud ultra-veloce su tecnologia Edge",
      "Dominio (.it o .com) + Certificato SSL HTTPS inclusi",
      "Modulo contatti rapido integrato",
      "Integrazione Google Maps e scheda attività",
      "1 intervento di modifiche al mese compreso",
      "Assistenza tecnica diretta con il developer",
    ],
  },
  {
    id: "pro",
    num: "02",
    name: "Vetrina Pro",
    priceMonthly: "79,99€",
    priceYearly: "69,00€",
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
      "2 ore di modifiche incluse ogni mese",
      "Assistenza prioritaria entro poche ore",
    ],
  },
  {
    id: "ecommerce",
    num: "03",
    name: "E-Commerce",
    priceMonthly: "109,99€",
    priceYearly: "95,00€",
    tagColor: "bg-[#f4212e]",
    shadowColor: "shadow-[6px_6px_0px_0px_#000000]",
    tagline: "Per negozi e brand che vogliono vendere online",
    description:
      "Un vero negozio online moderno con carrello istantaneo e pagamenti digitali. Nessuna percentuale trattenuta sulle vendite.",
    features: [
      "Tutto ciò che include Vetrina Pro",
      "Catalogo prodotti e categorie illimitato",
      "Zero commissioni trattenute sulle vendite",
      "Pagamenti con Carte, Stripe, Apple Pay, PayPal",
      "Carrello ultra-rapido ottimizzato per smartphone",
      "Pannello di controllo facile per nuovi prodotti",
      "Gestione codici promo, sconti e spedizioni",
      "Notifica automatica nuovi ordini via Email",
      "Supporto tecnico dedicato 7 giorni su 7",
    ],
  },
];

const oneTimePlans: OneTimePlan[] = [
  {
    id: "onetime-ready",
    num: "01",
    name: "Vetrina Ready",
    price: "599,99€",
    tagColor: "bg-[#1c9cf0]",
    shadowColor: "shadow-[6px_6px_0px_0px_#000000]",
    tagline: "Per freelance, bar e negozi che vogliono un sito pronto",
    description:
      "Sito One-Page chiavi in mano con codice proprietario. Nessun abbonamento: paghi una volta sola ed è tuo per sempre.",
    features: [
      "Zero canoni mensili o annuali obbligatori",
      "Sito One-Page ultra-veloce con tecnologia Next.js",
      "Grafica personalizzata su misura per il tuo brand",
      "Modulo contatti rapido e integrazione WhatsApp/Email",
      "Integrazione Google Maps e orari attività",
      "Consegna del codice sorgente completo al 100%",
      "Setup iniziale hosting gratuito e configurazione dominio",
      "14 giorni di supporto e affiancamento post-lancio",
    ],
  },
  {
    id: "onetime-pro",
    num: "02",
    name: "Business Pro",
    price: "999,99€",
    highlight: true,
    tagColor: "bg-[#1c9cf0]",
    shadowColor: "shadow-[6px_6px_0px_0px_#1c9cf0]",
    tagline: "Per studi medici, avvocati, consulenti e aziende",
    description:
      "Piattaforma multi-pagina completa per posizionarsi autorevolmente su Google e convertire i visitatori in clienti.",
    features: [
      "Tutto ciò che include Vetrina Ready",
      "Fino a 7-8 pagine strutturate (Servizi, Chi Siamo, Casi Studio)",
      "Ottimizzazione SEO locale per farsi trovare su Google",
      "Integrazione recensioni Google verificate",
      "Configurazione Google Search Console & Analytics",
      "Design personalizzato ad alto impatto grafico",
      "Proprietà totale di dominio, server e file sorgente",
      "30 giorni di assistenza e supporto tecnico inclusi",
    ],
  },
  {
    id: "onetime-ecommerce",
    num: "03",
    name: "E-Commerce Store",
    price: "1.999,99€",
    tagColor: "bg-[#f4212e]",
    shadowColor: "shadow-[6px_6px_0px_0px_#000000]",
    tagline: "Per negozi e brand che vogliono vendere online in autonomia",
    description:
      "Piattaforma e-commerce completa con pagamenti Stripe e carrello ultra-rapido. Zero commissioni sul fatturato.",
    features: [
      "Tutto ciò che include Business Pro",
      "Catalogo prodotti e categorie illimitato",
      "Zero commissioni trattenute sulle vendite (0%)",
      "Pagamenti digitali con Stripe, Carte e Apple Pay",
      "Carrello rapido 1-step ottimizzato per smartphone",
      "Pannello autonomo per gestire ordini, magazzino e prezzi",
      "Gestione sconti, coupon promozionali e costi di spedizione",
      "Video-guida formativa per la gestione autonoma",
      "60 giorni di assistenza tecnica prioritaria inclusi",
    ],
  },
];

const faqs = [
  {
    q: "Qual è la differenza tra l'Abbonamento e l'Acquisto Una Tantum?",
    a: "Con l'Acquisto Una Tantum (da 599,99€) compri il sito chiavi in mano una volta sola: il codice sorgente è al 100% di tua proprietà, non hai canoni mensili obbligatori e puoi ospitarlo dove preferisci. Con la Formula Abbonamento (da 59,99€/mese) hai ZERO anticipo e nel canone fisso sono inclusi hosting cloud, sicurezza e ore di modifiche continue ogni mese.",
  },
  {
    q: "Come funziona esattamente il 'Zero Anticipo' sull'abbonamento?",
    a: "Non ti chiediamo né carte di credito né acconti prima di iniziare. Ci racconti la tua attività via email o per telefono, ti prepariamo una bozza reale del sito su un link provvisorio entro 7 giorni. Se il risultato ti piace, procediamo con la pubblicazione sul tuo dominio e si attiva la quota mensile. Se non ti piace, non ci devi nulla.",
  },
  {
    q: "Se scelgo l'Acquisto Una Tantum, dove risiederà il sito?",
    a: "Ti assistiamo gratuitamente nel configurare l'hosting (ad esempio su piattaforme cloud moderne e veloci come Vercel, che offre piani gratuiti per la maggior parte dei siti vetrina) oppure sul tuo provider preferito. Ti consegniamo il codice sorgente completo e sarai autonomo al 100%.",
  },
  {
    q: "Cosa succede dopo i primi 12 mesi di abbonamento?",
    a: "Continui a pagare lo stesso identico canone concordato, che comprende il rinnovo del dominio, l'hosting veloce, la sicurezza e le modifiche ordinarie. Dopo 12 mesi, se rinnovi, hai anche diritto a un restyling grafico completo del sito per mantenerlo aggiornato.",
  },
  {
    q: "L'hosting e il dominio sono inclusi nel canone ad abbonamento?",
    a: "Sì, assolutamente. Non dovrai pagare bollettini o fatture annuali ad Aruba o Register. Registriamo o colleghiamo il dominio a tuo nome, configuriamo i DNS e gestiamo l'infrastruttura server su tecnologia moderna senza costi nascosti.",
  },
  {
    q: "Come funzionano le modifiche mensili incluse nell'abbonamento?",
    a: "Basta inviarci una richiesta: 'Ciao, dobbiamo cambiare l'orario del sabato e aggiungere questo piatto al menu'. Entro 24 ore lavorative la modifica è online. Non riceverai mai fatture a sorpresa per piccoli interventi.",
  },
  {
    q: "Posso mantenere il mio dominio già esistente?",
    a: "Certamente, sia per l'abbonamento sia per l'acquisto una tantum. Se possiedi già un dominio lo colleghiamo senza alcuna interruzione di visibilità per i tuoi clienti attuali.",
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
      <title>southdv.studio | Sviluppo Web ad Abbonamento Mensile</title>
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
            Se non vuoi pensieri tecnici e desideri modifiche continue ogni mese a costo zero, scegli l&apos;<strong>Abbonamento</strong>. Se invece vuoi possedere il codice e gestire il sito in completa autonomia, scegli l&apos;<strong>Acquisto Una Tantum</strong>.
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
