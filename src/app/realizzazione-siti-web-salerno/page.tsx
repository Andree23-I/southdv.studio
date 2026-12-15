import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Check, MapPin, Sparkles } from "lucide-react";
import { getPricing } from "@/lib/pricing";
import { getProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Realizzazione Siti Web a Salerno in Next.js | southdv.studio",
  description:
    "Cerchi chi sviluppa siti web a Salerno? Con southdv.studio hai una bozza in 24-48h, consegna in 7 giorni, zero anticipo e codice Next.js da 599,99€.",
  keywords: [
    "realizzazione siti web Salerno",
    "sviluppo siti web Salerno",
    "creazione siti web Salerno",
    "siti web Next.js Salerno",
    "e-commerce Salerno",
    "web agency Salerno",
    "realizzazione siti internet Salerno",
  ],
  alternates: {
    canonical: "/realizzazione-siti-web-salerno",
  },
  openGraph: {
    type: "website",
    locale: "it_IT",
    url: "https://southdvstudio.eu/realizzazione-siti-web-salerno",
    siteName: "southdv.studio",
    title: "Realizzazione Siti Web a Salerno in Next.js | southdv.studio",
    description:
      "Cerchi chi sviluppa siti web a Salerno? Con southdv.studio hai una bozza in 24-48h, consegna in 7 giorni, zero anticipo e codice Next.js da 599,99€.",
    images: [
      {
        url: "/images/hero_showcase_devices.jpg",
        width: 1200,
        height: 630,
        alt: "Realizzazione Siti Web a Salerno in Next.js - southdv.studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Realizzazione Siti Web a Salerno in Next.js | southdv.studio",
    description:
      "Cerchi chi sviluppa siti web a Salerno? Con southdv.studio hai una bozza in 24-48h, consegna in 7 giorni, zero anticipo e codice Next.js da 599,99€.",
    images: ["/images/hero_showcase_devices.jpg"],
  },
};

const salernoFaqs = [
  {
    q: "Quanto costa realizzare un sito web a Salerno con southdv.studio?",
    a: "Con southdv.studio la realizzazione di un sito web a Salerno parte da 599,99€ una tantum per un sito vetrina One-Page in Next.js (codice sorgente 100% di proprietà), 999,99€ una tantum per un sito aziendale fino a 7-8 pagine con SEO locale e 1.999,99€ una tantum per un e-commerce senza commissioni sulle vendite. In alternativa puoi scegliere l'abbonamento all-inclusive da 59,99€ a 109,99€ al mese, senza costi di attivazione né anticipo.",
  },
  {
    q: "In quanto tempo viene sviluppato e consegnato il sito web?",
    a: "Ricevi una prima bozza reale e navigabile entro 24-48 ore dalla richiesta, senza pagare alcun anticipo. Una volta approvata l'anteprima e applicate eventuali rifiniture su testi e immagini, southdv.studio completa lo sviluppo, la configurazione SEO e la messa online definitiva sul tuo dominio entro 7 giorni.",
  },
  {
    q: "Perché sviluppate i siti in Next.js invece che in WordPress?",
    a: "Sviluppiamo in Next.js perché garantisce tempi di caricamento inferiori a 0,5 secondi su mobile, elimina i rallentamenti causati da plugin e page builder di WordPress e azzera i rischi legati ad aggiornamenti continui o vulnerabilità dei temi. Inoltre, Next.js genera pagine HTML pulite e veloci che migliorano i Core Web Vitals di Google e facilitano l'indicizzazione nei motori di ricerca AI.",
  },
  {
    q: "Chi gestisce dominio, hosting e manutenzione dopo la messa online?",
    a: "Dipende dalla formula scelta. Con l'acquisto una tantum ricevi il 100% del codice sorgente, configuriamo gratuitamente dominio e hosting a tuo nome e non hai nessun canone obbligatorio verso di noi (con 30 o 60 giorni di assistenza tecnica inclusa nei piani Business Pro ed E-Commerce). Con la formula in abbonamento, invece, hosting Cloud, dominio, certificato SSL, sicurezza e da 1 a 2 ore mensili di modifiche ai contenuti sono interamente inclusi.",
  },
  {
    q: "Il sito include l'ottimizzazione SEO locale per farsi trovare su Google a Salerno?",
    a: "Sì. I siti multipagina e gli e-commerce realizzati da southdv.studio includono l'ottimizzazione SEO locale per Salerno e provincia: gerarchia semantica H1-H3, velocità mobile elevata, integrazione con Google Maps e Google Business Profile, recensioni Google verificate e dati strutturati Schema.org utili sia per Google sia per la citazione nei motori AI.",
  },
];

const nextVsWpPoints = [
  {
    num: "01",
    title: "Caricamento istantaneo sotto i 0,5 secondi da smartphone",
    desc: "Quando un cliente cerca un ristorante, uno studio o un negozio a Salerno dal telefono, ogni secondo di attesa fa perdere contatti. A differenza di WordPress, che interroga un database a ogni visita e carica script superflui, Next.js pre-genera le pagine e serve contenuto statico ottimizzato con punteggi Core Web Vitals ai massimi livelli.",
  },
  {
    num: "02",
    title: "Zero plugin fragili, zero aggiornamenti che bloccano il sito",
    desc: "Un sito WordPress richiede aggiornamenti costanti di temi e plugin di terze parti per evitare falle di sicurezza o errori visivi. Con il codice proprietario in Next.js non dipendi da componenti esterni instabili: l'interfaccia è scritta su misura, resta sicura nel tempo e non si rompe al primo aggiornamento del server.",
  },
  {
    num: "03",
    title: "Struttura pulita per Google, Google Maps e motori AI",
    desc: "Google e i motori di ricerca basati su AI (ChatGPT Search, Perplexity, Google AI Overviews) premiano i siti con HTML semantico pulito, tempi di risposta rapidi e dati strutturati leggibili al primo passaggio. Ogni progetto nasce con gerarchia semantica nativa e markup Schema.org locale integrato nel codice.",
  },
];

const localTargets = [
  {
    num: "01",
    badge: "B2B & Consulenza",
    title: "PMI, studi professionali, medici e consulenti",
    desc: "Siti multipagina strutturati per presentare servizi, team, certificazioni e casi studio in modo chiaro. Progettati per studi legali, medici, commercialisti, architetti e aziende di Salerno e provincia che vogliono intercettare ricerche locali ad alta intenzione.",
  },
  {
    num: "02",
    badge: "Territorio & Hospitality",
    title: "Ristoranti, bar, attività locali e settore ricettivo",
    desc: "Pagine rapide da aprire in mobilità tra Salerno centro, Costiera Amalfitana e Cilento: menu digitali leggibili senza PDF pesanti, mappa interattiva, orari aggiornati, recensioni Google verificate e tasti rapidi per prenotazioni o contatti.",
  },
  {
    num: "03",
    badge: "Vendita Diretta",
    title: "Negozi fisici e brand pronti per l'e-commerce 0%",
    desc: "Store online su misura con catalogo prodotti, gestione autonoma degli ordini e pagamenti rapidi con carte, Stripe e Apple Pay. A differenza dei marketplace o di piattaforme a commissione, southdv.studio trattiene lo 0% sulle tue vendite.",
  },
];

const workSteps = [
  {
    num: "01",
    title: "Briefing rapido e zero anticipo iniziale",
    desc: "Ci racconti la tua attività a Salerno o in provincia e ci invii logo, testi o foto di base. Non chiediamo nessun anticipo per iniziare a sviluppare il tuo progetto.",
  },
  {
    num: "02",
    title: "Bozza funzionante sul tuo telefono entro 24-48 ore",
    desc: "Entro 24-48 ore ti inviamo un link privato reale, navigabile da smartphone e desktop. Testi design, velocità e struttura prima di prendere qualsiasi impegno economico.",
  },
  {
    num: "03",
    title: "Rifinitura, SEO locale e messa online in 7 giorni",
    desc: "Applichiamo le tue correzioni, colleghiamo il dominio, configuriamo certificato SSL e dati strutturati locali. Entro 7 giorni dall'approvazione il sito è online.",
  },
];

export default async function RealizzazioneSitiWebSalernoPage() {
  const [{ pricing }, projects] = await Promise.all([
    getPricing(),
    getProjects(),
  ]);

  const featuredProjects = projects.filter((p) => p.featuredInHome !== false).slice(0, 3);
  const oneTimePlans = pricing.oneTime || [];
  const subPlans = pricing.subscription || [];

  const jsonLdSalerno = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://southdvstudio.eu",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Realizzazione Siti Web a Salerno",
            item: "https://southdvstudio.eu/realizzazione-siti-web-salerno",
          },
        ],
      },
      {
        "@type": "Service",
        name: "Realizzazione e Sviluppo Siti Web a Salerno in Next.js",
        serviceType: "Sviluppo Siti Web ed E-Commerce",
        provider: {
          "@id": "https://southdvstudio.eu/#organization",
        },
        areaServed: [
          { "@type": "City", name: "Salerno" },
          { "@type": "AdministrativeArea", name: "Provincia di Salerno" },
          { "@type": "AdministrativeArea", name: "Campania" },
        ],
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "EUR",
          lowPrice: "59.99",
          highPrice: "1999.99",
          offerCount: oneTimePlans.length + subPlans.length,
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: salernoFaqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <div className="relative bg-transparent text-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSalerno) }}
      />

      {/* HERO SECTION */}
      <section className="relative pt-20 pb-20 sm:pt-28 sm:pb-24 border-b-2 border-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 border-2 border-black bg-[#1c9cf0] text-white font-mono text-xs font-black uppercase tracking-wider shadow-[3px_3px_0px_0px_#000000] mb-8">
              <MapPin className="w-3.5 h-3.5" />
              <span>Salerno &amp; Provincia · Studio Web Next.js</span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-black tracking-tight leading-[1.08]">
              Realizzazione Siti Web a{" "}
              <span className="bg-[#1c9cf0] text-white px-2 py-0.5 inline-block my-1 border-2 border-black shadow-[4px_4px_0px_0px_#000000]">
                Salerno
              </span>{" "}
              su Misura in Next.js
            </h1>

            <p className="mt-8 text-base sm:text-xl text-zinc-700 font-mono max-w-3xl leading-relaxed">
              Progettiamo siti web ed e-commerce ad alte prestazioni per aziende, professionisti e attività locali di Salerno e provincia. Ricevi una bozza funzionante in 24-48 ore a zero anticipo, scegli tra acquisto una tantum o abbonamento mensile e vai online in 7 giorni.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link
                href="/richiedi-bozza"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#1c9cf0] hover:bg-[#1a8cd8] text-white font-mono text-sm font-black uppercase tracking-wider border-2 border-black shadow-[4px_4px_0px_0px_#000000] hover:shadow-[1px_1px_0px_0px_#000000] hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
              >
                <Sparkles className="w-4 h-4" />
                <span>Richiedi Bozza in 24-48h</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </Link>

              <Link
                href="/prezzi"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-black font-mono text-sm font-bold uppercase tracking-wider border-2 border-black shadow-[4px_4px_0px_0px_#000000] hover:shadow-[1px_1px_0px_0px_#000000] hover:translate-x-[3px] hover:translate-y-[3px] hover:bg-zinc-100 transition-all"
              >
                <span>Vedi Listino Trasparente</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="mt-16 pt-10 border-t-2 border-zinc-200 grid grid-cols-2 md:grid-cols-4 gap-6 font-mono">
            <div className="p-5 border-2 border-black glass-card shadow-[4px_4px_0px_0px_#000000] hover:shadow-[4px_4px_0px_0px_#1c9cf0] transition-all">
              <div className="text-3xl sm:text-4xl font-black text-black">24-48h</div>
              <div className="text-xs text-[#1c9cf0] mt-1 font-bold uppercase tracking-wider">
                Bozza Funzionante
              </div>
            </div>
            <div className="p-5 border-2 border-black glass-card shadow-[4px_4px_0px_0px_#000000] hover:shadow-[4px_4px_0px_0px_#1c9cf0] transition-all">
              <div className="text-3xl sm:text-4xl font-black text-black">7 Giorni</div>
              <div className="text-xs text-[#1c9cf0] mt-1 font-bold uppercase tracking-wider">
                Consegna Online
              </div>
            </div>
            <div className="p-5 border-2 border-black glass-card shadow-[4px_4px_0px_0px_#000000] hover:shadow-[4px_4px_0px_0px_#1c9cf0] transition-all">
              <div className="text-3xl sm:text-4xl font-black text-black">0€</div>
              <div className="text-xs text-[#1c9cf0] mt-1 font-bold uppercase tracking-wider">
                Anticipo Iniziale
              </div>
            </div>
            <div className="p-5 border-2 border-black glass-card shadow-[4px_4px_0px_0px_#000000] hover:shadow-[4px_4px_0px_0px_#1c9cf0] transition-all">
              <div className="text-3xl sm:text-4xl font-black text-black">&lt;0.5s</div>
              <div className="text-xs text-zinc-600 mt-1 font-bold uppercase tracking-wider">
                Velocità Next.js
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEXT.JS VS WORDPRESS */}
      <section className="py-20 sm:py-24 border-b-2 border-black glass-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <span className="inline-block px-2.5 py-1 text-xs font-mono font-black uppercase bg-[#1c9cf0] text-white border border-black shadow-[2px_2px_0px_0px_#000000]">
              ✦ Architettura Web Moderna
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-black tracking-tight mt-3">
              Sviluppo siti web a Salerno: perché Next.js batte i classici siti lenti in WordPress
            </h2>
            <p className="mt-4 text-sm sm:text-base text-zinc-700 font-mono leading-relaxed">
              Molte attività a Salerno lavorano ancora con template WordPress appesantiti da decine di plugin. In southdv.studio sviluppiamo esclusivamente in Next.js per dare alla tua azienda velocità reale, sicurezza e visibilità organica su Google e sui motori AI.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {nextVsWpPoints.map((item) => (
              <div
                key={item.num}
                className="p-8 border-2 border-black glass-card shadow-[4px_4px_0px_0px_#000000] hover:shadow-[6px_6px_0px_0px_#1c9cf0] transition-all"
              >
                <div className="font-mono text-4xl font-black text-[#1c9cf0] mb-4">
                  /{item.num}
                </div>
                <h3 className="text-xl font-black text-black mb-3">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-700 font-mono leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TARGET LOCALI SALERNO */}
      <section className="py-20 sm:py-24 border-b-2 border-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <span className="inline-block px-2.5 py-1 text-xs font-mono font-black uppercase bg-[#1c9cf0] text-white border border-black shadow-[2px_2px_0px_0px_#000000]">
              ✦ Salerno e Provincia
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-black tracking-tight mt-3">
              A chi si rivolge la nostra creazione siti web a Salerno e provincia
            </h2>
            <p className="mt-4 text-sm sm:text-base text-zinc-700 font-mono leading-relaxed">
              Affianchiamo professionisti, attività locali e imprese di Salerno città, Costiera Amalfitana, Agro Nocerino-Sarnese e Piana del Sele con siti progettati per generare contatti e vendite dirette.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {localTargets.map((target) => (
              <div
                key={target.num}
                className="p-8 border-2 border-black glass-card shadow-[6px_6px_0px_0px_#000000] hover:shadow-[8px_8px_0px_0px_#1c9cf0] transition-all"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-sm font-bold text-zinc-400">
                    /{target.num}
                  </span>
                  <span className="px-2.5 py-0.5 text-[10px] font-mono font-black uppercase bg-[#1c9cf0] text-white border border-black shadow-[2px_2px_0px_0px_#000000]">
                    {target.badge}
                  </span>
                </div>
                <h3 className="text-xl font-black text-black mb-3">
                  {target.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-700 font-mono leading-relaxed">
                  {target.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESSO 24-48H -> 7 GIORNI */}
      <section className="py-20 sm:py-24 border-b-2 border-black glass-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <span className="inline-block px-2.5 py-1 text-xs font-mono font-black uppercase bg-[#1c9cf0] text-white border border-black shadow-[2px_2px_0px_0px_#000000]">
              ✦ Metodo Diretto
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-black tracking-tight mt-3">
              Come lavoriamo: dalla bozza in 24-48 ore al sito online in 7 giorni
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {workSteps.map((step) => (
              <div
                key={step.num}
                className="p-8 border-2 border-black glass-card shadow-[4px_4px_0px_0px_#000000] hover:shadow-[6px_6px_0px_0px_#1c9cf0] transition-all"
              >
                <div className="font-mono text-4xl font-black text-[#1c9cf0] mb-4">
                  /{step.num}
                </div>
                <h3 className="text-xl font-black text-black mb-3">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-700 font-mono leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING TRASPARENTE */}
      <section className="py-20 sm:py-24 border-b-2 border-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-3xl">
              <span className="inline-block px-2.5 py-1 text-xs font-mono font-black uppercase bg-[#1c9cf0] text-white border border-black shadow-[2px_2px_0px_0px_#000000]">
                ✦ Listino Chiaro
              </span>
              <h2 className="text-3xl sm:text-5xl font-black text-black tracking-tight mt-3">
                Prezzi trasparenti per siti web a Salerno: una tantum o abbonamento
              </h2>
            </div>
            <Link
              href="/prezzi"
              className="inline-flex items-center gap-2 text-sm font-mono font-bold text-black hover:text-[#1c9cf0] transition-colors shrink-0"
            >
              <span>Confronta tutte le specifiche</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="space-y-14">
            <div>
              <h3 className="text-2xl font-black text-black mb-6 font-mono">
                Formula Una Tantum — Codice 100% tuo, zero canoni obbligatori
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {oneTimePlans.map((plan) => (
                  <div
                    key={plan.id}
                    className={`p-8 border-2 border-black glass-card flex flex-col justify-between transition-all ${
                      plan.highlight
                        ? "shadow-[6px_6px_0px_0px_#1c9cf0]"
                        : "shadow-[6px_6px_0px_0px_#000000]"
                    }`}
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
                      <h4 className="text-2xl font-black text-black mb-2">
                        {plan.name}
                      </h4>
                      <div className="flex items-baseline gap-1.5 font-mono mb-4 py-3 border-y-2 border-zinc-200">
                        <span className="text-4xl font-black text-black">
                          {plan.price}
                        </span>
                        <span className="text-xs text-zinc-500">una tantum</span>
                      </div>
                      <p className="font-mono text-xs text-[#1c9cf0] font-bold mb-3">
                        {plan.tagline}
                      </p>
                      <p className="text-sm text-zinc-700 font-mono leading-relaxed mb-6">
                        {plan.description}
                      </p>
                      <ul className="space-y-2.5 text-xs text-zinc-700 font-mono mb-8 border-t-2 border-zinc-200 pt-4">
                        {(plan.features || []).map((feat, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <Check className="w-4 h-4 text-[#1c9cf0] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      href={`/richiedi-bozza?piano=${encodeURIComponent(plan.name)}`}
                      className="w-full inline-flex items-center justify-center gap-2 py-3 bg-black text-white hover:bg-[#1c9cf0] font-mono text-xs font-black uppercase tracking-wider border-2 border-black shadow-[3px_3px_0px_0px_#000000] transition-all"
                    >
                      <span>Richiedi Bozza {plan.name}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-black text-black mb-6 font-mono">
                Formula Abbonamento Mensile — Hosting, dominio e modifiche inclusi
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {subPlans.map((plan) => (
                  <div
                    key={plan.id}
                    className={`p-8 border-2 border-black glass-card flex flex-col justify-between transition-all ${
                      plan.highlight
                        ? "shadow-[6px_6px_0px_0px_#1c9cf0]"
                        : "shadow-[6px_6px_0px_0px_#000000]"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="font-mono text-sm font-bold text-zinc-400">
                          /{plan.num}
                        </span>
                        {plan.highlight && (
                          <span className="px-2.5 py-0.5 text-[10px] font-mono font-black uppercase bg-[#1c9cf0] text-white border border-black shadow-[2px_2px_0px_0px_#000000]">
                            Consigliato
                          </span>
                        )}
                      </div>
                      <h4 className="text-2xl font-black text-black mb-2">
                        {plan.name}
                      </h4>
                      <div className="flex items-baseline gap-1.5 font-mono mb-4 py-3 border-y-2 border-zinc-200">
                        <span className="text-4xl font-black text-black">
                          {plan.priceMonthly}
                        </span>
                        <span className="text-xs text-zinc-500">/ al mese</span>
                      </div>
                      <p className="font-mono text-xs text-[#1c9cf0] font-bold mb-3">
                        {plan.tagline}
                      </p>
                      <p className="text-sm text-zinc-700 font-mono leading-relaxed mb-6">
                        {plan.description}
                      </p>
                      <ul className="space-y-2.5 text-xs text-zinc-700 font-mono mb-8 border-t-2 border-zinc-200 pt-4">
                        {(plan.features || []).map((feat, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <Check className="w-4 h-4 text-[#1c9cf0] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      href={`/richiedi-bozza?piano=${encodeURIComponent(plan.name)}`}
                      className="w-full inline-flex items-center justify-center gap-2 py-3 bg-black text-white hover:bg-[#1c9cf0] font-mono text-xs font-black uppercase tracking-wider border-2 border-black shadow-[3px_3px_0px_0px_#000000] transition-all"
                    >
                      <span>Richiedi Bozza {plan.name}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROGETTI REALIZZATI */}
      {featuredProjects.length > 0 && (
        <section className="py-20 sm:py-24 border-b-2 border-black glass-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div>
                <span className="inline-block px-2.5 py-1 text-xs font-mono font-black uppercase bg-[#f4212e] text-white border border-black shadow-[2px_2px_0px_0px_#000000]">
                  ✦ Casi Studio Reali
                </span>
                <h2 className="text-3xl sm:text-5xl font-black text-black tracking-tight mt-3">
                  Progetti web sviluppati da southdv.studio
                </h2>
              </div>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 text-sm font-mono font-bold text-black hover:text-[#1c9cf0] transition-colors"
              >
                <span>Esplora tutto il portfolio</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredProjects.map((project) => {
                const projectUrl = project.link || `/portfolio/${project.id}`;
                const isExternal = projectUrl.startsWith("http");

                return (
                  <div
                    key={project.id}
                    className="group border-2 border-black glass-card overflow-hidden shadow-[6px_6px_0px_0px_#000000] hover:shadow-[8px_8px_0px_0px_#1c9cf0] transition-all flex flex-col justify-between"
                  >
                    <div>
                      <a
                        href={projectUrl}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        className="block relative aspect-[16/10] overflow-hidden bg-zinc-100 border-b-2 border-black"
                      >
                        <Image
                          src={project.image}
                          alt={`Sito web ${project.client} - ${project.category} sviluppato da southdv.studio`}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          unoptimized
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute top-3 left-3">
                          <span
                            className={`font-mono text-[10px] font-black uppercase px-2.5 py-1 border border-black shadow-[2px_2px_0px_0px_#000000] ${
                              project.categoryBadge || "bg-[#1c9cf0] text-white"
                            }`}
                          >
                            {project.category}
                          </span>
                        </div>
                      </a>

                      <div className="p-6">
                        <h3 className="text-xl font-black text-black">
                          {project.client}
                        </h3>
                        <p className="mt-2 text-xs sm:text-sm text-zinc-700 font-mono leading-relaxed">
                          {project.description}
                        </p>
                      </div>
                    </div>

                    <div className="p-6 pt-0">
                      <a
                        href={projectUrl}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-black hover:bg-[#1c9cf0] text-white font-mono text-xs font-black uppercase tracking-wider border-2 border-black shadow-[3px_3px_0px_0px_#000000] transition-all"
                      >
                        <span>{isExternal ? `Visita ${project.client}` : "Apri Case Study"}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 stroke-[3]" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* FAQ LOCALI E AI SEARCH */}
      <section id="faq-salerno" className="py-20 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <span className="inline-block px-2.5 py-1 text-xs font-mono font-black uppercase bg-[#1c9cf0] text-white border border-black shadow-[2px_2px_0px_0px_#000000]">
              ✦ Domande Frequenti
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-black tracking-tight mt-3">
              FAQ sullo sviluppo siti web a Salerno
            </h2>
          </div>

          <div className="space-y-6">
            {salernoFaqs.map((faq, idx) => (
              <div
                key={idx}
                className="p-6 sm:p-8 border-2 border-black glass-card shadow-[4px_4px_0px_0px_#000000]"
              >
                <h3 className="text-lg sm:text-xl font-black text-black mb-3">
                  {faq.q}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-700 font-mono leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 pt-10 border-t-2 border-zinc-200">
            <h2 className="text-lg font-black text-black font-mono uppercase mb-4">
              Approfondimenti per settore a Salerno
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
              <Link
                href="/siti-web-ristoranti-salerno"
                className="p-4 border-2 border-black glass-card hover:shadow-[4px_4px_0px_0px_#1c9cf0] transition-all font-bold flex items-center justify-between"
              >
                <span>Siti Web Ristoranti Salerno</span>
                <ArrowUpRight className="w-4 h-4 text-[#1c9cf0] shrink-0" />
              </Link>
              <Link
                href="/siti-web-studi-professionali-salerno"
                className="p-4 border-2 border-black glass-card hover:shadow-[4px_4px_0px_0px_#1c9cf0] transition-all font-bold flex items-center justify-between"
              >
                <span>Siti Web Studi Professionali</span>
                <ArrowUpRight className="w-4 h-4 text-[#1c9cf0] shrink-0" />
              </Link>
              <Link
                href="/ecommerce-salerno"
                className="p-4 border-2 border-black glass-card hover:shadow-[4px_4px_0px_0px_#1c9cf0] transition-all font-bold flex items-center justify-between"
              >
                <span>E-Commerce Salerno 0% Comm.</span>
                <ArrowUpRight className="w-4 h-4 text-[#1c9cf0] shrink-0" />
              </Link>
            </div>
          </div>

          <div className="mt-14 p-8 border-2 border-black glass-card shadow-[6px_6px_0px_0px_#1c9cf0] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-black text-black">
                Vuoi vedere l&apos;anteprima del tuo sito prima di pagare?
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-zinc-700 font-mono leading-relaxed">
                Compila la richiesta in 30 secondi: ricevi una bozza navigabile in 24-48 ore senza anticipo.
              </p>
            </div>
            <Link
              href="/richiedi-bozza"
              className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#1c9cf0] hover:bg-[#1a8cd8] text-white font-mono text-xs font-black uppercase tracking-wider border-2 border-black shadow-[4px_4px_0px_0px_#000000] hover:shadow-[1px_1px_0px_0px_#000000] hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
            >
              <Sparkles className="w-4 h-4" />
              <span>Richiedi Bozza 0€</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
