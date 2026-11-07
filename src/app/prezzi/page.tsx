"use client";

import { useState } from "react";
import { ChevronDown, Mail, ArrowUpRight, Check } from "lucide-react";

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

const plans: Plan[] = [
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

const faqs = [
  {
    q: "Come funziona esattamente il 'Zero Anticipo'?",
    a: "Non ti chiediamo né carte di credito né acconti prima di iniziare. Ci racconti la tua attività via email o per telefono, ti prepariamo una bozza reale del sito su un link provvisorio entro 7 giorni. Se il risultato ti piace, procediamo con la pubblicazione sul tuo dominio e si attiva la quota mensile. Se non ti piace, non ci devi nulla.",
  },
  {
    q: "Cosa succede dopo i primi 12 mesi?",
    a: "Continui a pagare lo stesso identico canone concordato, che comprende il rinnovo del dominio, l'hosting veloce, la sicurezza e le modifiche ordinarie. Dopo 12 mesi, se rinnovi, hai anche diritto a un restyling grafico completo del sito per mantenerlo aggiornato.",
  },
  {
    q: "L'hosting e il dominio sono inclusi nel canone?",
    a: "Sì, assolutamente. Non dovrai pagare bollettini o fatture annuali ad Aruba o Register. Registriamo o colleghiamo il dominio a tuo nome, configuriamo i DNS e gestiamo l'infrastruttura server su tecnologia moderna senza costi nascosti.",
  },
  {
    q: "Come funzionano le modifiche mensili incluse?",
    a: "Basta inviarci un'email: 'Ciao, dobbiamo cambiare l'orario del sabato e aggiungere questo piatto al menu' (con foto allegata). Entro 24 ore lavorative la modifica è online. Non riceverai mai fatture a sorpresa per piccoli interventi.",
  },
  {
    q: "Posso mantenere il mio dominio già esistente?",
    a: "Certamente. Se possiedi già un dominio lo colleghiamo ai nostri server senza alcuna interruzione di visibilità per i tuoi clienti attuali.",
  },
  {
    q: "C'è un vincolo o posso disdire quando voglio?",
    a: "Puoi recedere in qualunque momento con un semplice preavviso di 30 giorni via email, senza penali né costi di chiusura.",
  },
];

export default function PrezziPage() {
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="pt-20 pb-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-transparent text-black">
      {/* Header Neo-Brutalist */}
      <div className="max-w-3xl mb-14">
        <span className="inline-block px-2.5 py-1 text-xs font-mono font-black uppercase bg-[#1c9cf0] text-white border border-black shadow-[2px_2px_0px_0px_#000000]">
          ✦ Prezzi Trasparenti
        </span>
        <h1 className="text-4xl sm:text-6xl font-black text-black tracking-tight mt-3">
          Piani Semplici & Zero Anticipo
        </h1>
        <p className="mt-4 text-zinc-700 font-mono text-sm sm:text-base leading-relaxed">
          Sviluppo, hosting ultra-veloce, dominio personalizzato e modifiche
          continue: tutto compreso in un unico canone chiaro.
        </p>

        {/* Billing Switcher */}
        <div className="mt-8 inline-flex items-center gap-2 p-1 border-2 border-black bg-zinc-100 font-mono text-xs">
          <button
            onClick={() => setBilling("monthly")}
            className={`px-5 py-2 font-black uppercase tracking-wider transition-all ${
              billing === "monthly"
                ? "bg-[#1c9cf0] text-white shadow-[2px_2px_0px_0px_#000000]"
                : "text-zinc-600 hover:text-black"
            }`}
          >
            Fatturazione Mensile
          </button>
          <button
            onClick={() => setBilling("yearly")}
            className={`px-5 py-2 font-black uppercase tracking-wider transition-all ${
              billing === "yearly"
                ? "bg-[#1c9cf0] text-white shadow-[2px_2px_0px_0px_#000000]"
                : "text-zinc-600 hover:text-black"
            }`}
          >
            Annuale (-15%)
          </button>
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24 items-stretch">
        {plans.map((plan) => {
          const price =
            billing === "monthly" ? plan.priceMonthly : plan.priceYearly;

          return (
            <div
              key={plan.id}
              className={`p-8 border-2 border-black bg-white flex flex-col justify-between ${plan.shadowColor} transition-all`}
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
                <a
                  href={`mailto:info@southdv.studio?subject=Attivazione%20Piano%20"${encodeURIComponent(
                    plan.name
                  )}"%20a%20${encodeURIComponent(price)}/mese`}
                  className={`w-full inline-flex items-center justify-center gap-2 py-3 px-6 font-mono text-xs font-black uppercase tracking-wider border-2 border-black transition-all ${
                    plan.highlight
                      ? "bg-[#1c9cf0] hover:bg-[#1a8cd8] text-white shadow-[4px_4px_0px_0px_#000000] hover:shadow-[1px_1px_0px_0px_#000000] hover:translate-x-[2px] hover:translate-y-[2px]"
                      : "bg-white text-black shadow-[4px_4px_0px_0px_#000000] hover:bg-black hover:text-white hover:shadow-[1px_1px_0px_0px_#000000] hover:translate-x-[2px] hover:translate-y-[2px]"
                  }`}
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Scegli {plan.name}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* FAQ Accordion Section */}
      <div id="faq" className="max-w-4xl mx-auto pt-10 border-t-2 border-black">
        <div className="mb-12">
          <span className="inline-block px-2.5 py-1 text-xs font-mono font-black uppercase bg-[#1c9cf0] text-white border border-black shadow-[2px_2px_0px_0px_#000000]">
            ✦ Domande Frequenti
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-black tracking-tight mt-3">
            Tutto quello che c&apos;è da sapere
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="border-2 border-black bg-white shadow-[4px_4px_0px_0px_#000000] transition-all"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-mono text-sm sm:text-base font-bold text-black focus:outline-none"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#1c9cf0] shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-zinc-700 font-mono leading-relaxed border-t-2 border-zinc-200 pt-3">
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
