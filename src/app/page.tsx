"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import ParallaxScrollSection from "@/components/ParallaxScrollSection";
import InteractiveStepForm from "@/components/InteractiveStepForm";
import { AdjustableGlassDashboard } from "@/components/ui/adjustable-glass-dashboard";
import {
  ArrowUpRight,
  ArrowRight,
  Mail,
  Check,
  Sparkles,
} from "lucide-react";

const marqueeItems = [
  "NEXT.JS 15",
  "ACQUISTO UNA TANTUM",
  "ZERO CANONI OBBLIGATORI",
  "CODICE PROPRIETARIO 100%",
  "CONSEGNA BOZZA IN 7 GIORNI",
  "OPZIONE ABBONAMENTO ALL-INCLUSIVE",
  "E-COMMERCE SENZA COMMISSIONI",
  "CARICAMENTO ISTANTANEO",
  "STUDIO SALERNO",
];

const oneTimeServices = [
  {
    num: "01",
    title: "Vetrina Ready",
    price: "640€",
    period: "una tantum",
    tagColor: "bg-[#1c9cf0]",
    tagline: "Per freelance, bar, ristoranti e attività locali",
    description:
      "Sito One-Page pronto chiavi in mano. Zero abbonamenti o canoni: paghi una volta sola ed è tuo per sempre.",
    features: [
      "Zero canoni mensili obbligatori",
      "Sito One-Page ultra-veloce con tecnologia Next.js",
      "Consegna del codice sorgente completo al 100%",
      "Setup hosting gratuito e dominio configurato",
    ],
    href: "/prezzi",
  },
  {
    num: "02",
    title: "Business Pro",
    price: "1.040€",
    period: "una tantum",
    highlight: true,
    tagColor: "bg-[#1c9cf0]",
    tagline: "Per studi medici, legali, consulenti e aziende",
    description:
      "Fino a 7-8 pagine strutturate con servizi, chi siamo e casi studio. Posizionamento SEO Google e recensioni verificate.",
    features: [
      "Tutto ciò che include Vetrina Ready",
      "Fino a 7-8 pagine personalizzate",
      "Ottimizzazione SEO locale Google Maps",
      "30 giorni di assistenza tecnica inclusi",
    ],
    href: "/prezzi",
  },
  {
    num: "03",
    title: "E-Commerce Store",
    price: "1.640€",
    period: "una tantum",
    tagColor: "bg-[#f4212e]",
    tagline: "Per negozi e brand che vogliono vendere online in autonomia",
    description:
      "Store e-commerce completo di proprietà con pagamenti Stripe / Apple Pay e zero commissioni sul fatturato.",
    features: [
      "Tutto ciò che include Business Pro",
      "Zero commissioni trattenute sulle vendite (0%)",
      "Pannello autonomo per gestire ordini e catalogo",
      "60 giorni di assistenza tecnica prioritaria",
    ],
    href: "/prezzi",
  },
];

const services = [
  {
    num: "01",
    title: "Vetrina Smart",
    price: "59,99€",
    period: "/ al mese",
    tagColor: "bg-[#1c9cf0]",
    tagline: "Per ristoranti, bar, attività locali e freelance",
    description:
      "Sito moderno da 1 a 3 pagine o One-Page fluida. Form contatti rapido, mappa interattiva e caricamento istantaneo.",
    features: [
      "Zero anticipo: vedi prima la bozza online",
      "Hosting Cloud ultra-veloce e dominio inclusi",
      "Certificato di sicurezza HTTPS / SSL",
      "1 sessione di modifiche mensili inclusa",
    ],
    href: "/prezzi",
  },
  {
    num: "02",
    title: "Vetrina Pro",
    price: "79,99€",
    period: "/ al mese",
    highlight: true,
    tagColor: "bg-[#1c9cf0]",
    tagline: "Per studi legali, medici, consulenti e PMI",
    description:
      "Fino a 7-8 pagine strutturate con servizi, chi siamo, casi studio, recensioni Google certificate e ottimizzazione SEO locale.",
    features: [
      "Tutto ciò che include Vetrina Smart",
      "Fino a 7-8 pagine con sezione Blog/News",
      "SEO Locale per Google Maps & Search Console",
      "2 ore di modifiche incluse ogni mese",
    ],
    href: "/prezzi",
  },
  {
    num: "03",
    title: "E-Commerce",
    price: "109,99€",
    period: "/ al mese",
    tagColor: "bg-[#f4212e]",
    tagline: "Per negozi e brand che vogliono vendere online",
    description:
      "Piattaforma e-commerce completa con carrello rapido 1-step, pagamenti Apple Pay / carte via Stripe e zero commissioni sul fatturato.",
    features: [
      "Tutto ciò che include Vetrina Pro",
      "Catalogo prodotti e categorie illimitato",
      "Zero commissioni sulle vendite",
      "Notifiche ordini automatiche via Email",
    ],
    href: "/prezzi",
  },
];

const featuredProjects = [
  {
    id: "iacolareandrea",
    title: "iacolareandrea.eu",
    category: "Personal Portfolio & Dev",
    categoryBadgeColor: "bg-[#1c9cf0] text-white",
    image: "/images/iacolareandrea_showcase.jpg",
    description:
      "Sito portfolio e vetrina professionale per software engineer. Architettura moderna, showcase progetti e navigazione ad alte prestazioni.",
    link: "https://iacolareandrea.eu",
  },
  {
    id: "fotoextracolor",
    title: "Foto Extracolor",
    category: "Studio Fotografico & Stampa",
    categoryBadgeColor: "bg-[#1c9cf0] text-white",
    image: "/images/fotoextracolor_showcase.jpg",
    description:
      "Piattaforma digitale per laboratorio fotografico e stampe d'autore. Presentazione servizi per eventi, shooting e contatto rapido via email.",
    link: "/portfolio/fotoextracolor",
  },
  {
    id: "bistrot-vesuvio",
    title: "Bistrot & Lounge Salerno",
    category: "Ristorazione & Food",
    categoryBadgeColor: "bg-[#f4212e] text-white",
    image: "/images/demo_food_restaurant.jpg",
    description:
      "Menu digitale con QR Code dinamico, prenotazione tavoli rapida e visualizzazione istantanea da smartphone.",
    link: "/portfolio/osteria-del-mare",
  },
];

const processSteps = [
  {
    num: "01",
    title: "Consulenza e zero anticipo",
    desc: "Ci racconti la tua attività via email o per telefono. Ci invii il logo e qualche foto: non ti chiediamo nessun anticipo per iniziare.",
    shadowColor: "shadow-[4px_4px_0px_0px_#1c9cf0]",
  },
  {
    num: "02",
    title: "Bozza reale in 7 giorni",
    desc: "Ti inviamo un link privato da aprire direttamente dal tuo cellulare. Navighi sul tuo nuovo sito, lo provi e ci dici cosa perfezionare.",
    shadowColor: "shadow-[4px_4px_0px_0px_#1c9cf0]",
  },
  {
    num: "03",
    title: "Pubblicazione e gestione continua",
    desc: "Se il risultato ti convince, colleghiamo il tuo dominio. Il canone mensile copre server, sicurezza e tutte le modifiche che ti serviranno.",
    shadowColor: "shadow-[4px_4px_0px_0px_#f4212e]",
  },
];

export default function HomePage() {
  const [homeProjects, setHomeProjects] = useState(featuredProjects);
  const [serviceTab, setServiceTab] = useState<"onetime" | "subscription">("onetime");
  const [oneTimeList, setOneTimeList] = useState(oneTimeServices);
  const [subscriptionList, setSubscriptionList] = useState(services);

  useEffect(() => {
    fetch("/api/pricing", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (data?.pricing?.oneTime) {
          setOneTimeList((prev) =>
            prev.map((svc, idx) => {
              const cloudP = data.pricing.oneTime[idx];
              return cloudP ? { ...svc, price: cloudP.price, title: cloudP.name || svc.title } : svc;
            })
          );
        }
        if (data?.pricing?.subscription) {
          setSubscriptionList((prev) =>
            prev.map((svc, idx) => {
              const cloudS = data.pricing.subscription[idx];
              return cloudS
                ? { ...svc, price: cloudS.priceMonthly, title: cloudS.name || svc.title }
                : svc;
            })
          );
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    fetch("/api/projects")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          const featured = data.filter((p: any) => p.featuredInHome !== false);
          if (featured.length > 0) {
            setHomeProjects(
              featured.slice(0, 6).map((p: any) => ({
                id: p.id,
                title: p.client || p.title,
                category: p.category,
                categoryBadgeColor: p.categoryBadge || "bg-[#1c9cf0] text-white",
                image: p.image,
                description: p.description,
                link:
                  p.link ||
                  (p.client?.includes(".") && !p.client.includes(" ")
                    ? `https://${p.client}`
                    : `/portfolio/${p.id}`),
              }))
            );
          }
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div className="relative bg-transparent text-black">
      <title>southdv.studio | Sviluppo Web ad Abbonamento Mensile</title>
      {/* =========================================================================
          HERO SECTION (NEO-BRUTALISM THEME BY @SERAFIMCLOUD)
         ========================================================================= */}
      <section className="relative pt-20 pb-20 sm:pt-28 sm:pb-28 border-b-2 border-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            {/* Tag Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 border-2 border-black bg-[#1c9cf0] text-white font-mono text-xs font-black uppercase tracking-wider shadow-[3px_3px_0px_0px_#000000] mb-8">
              <span>✦ Sviluppo Web Professionale · Codice Proprietario o Abbonamento</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-black tracking-tight leading-[1.08]">
              Il tuo nuovo sito web. <br />
              <span className="bg-[#1c9cf0] text-white px-2 py-0.5 inline-block my-1 border-2 border-black shadow-[4px_4px_0px_0px_#000000]">
                Tuo al 100%. Da {oneTimeList[0]?.price || "640€"}.
              </span> <br />
              <span className="text-[#1c9cf0]">Zero canoni obbligatori.</span>
            </h1>

            {/* Lead text */}
            <p className="mt-8 text-base sm:text-xl text-zinc-700 font-mono max-w-2xl leading-relaxed">
              Dimentica i preventivi gonfiati da agenzia e le brutte sorprese.
              Creiamo il sito moderno per la tua attività in Next.js: codice 100% tuo chiavi in mano con acquisto una tantum, oppure in formula all-inclusive a canone fisso. Bozza reale in 7 giorni senza nessun anticipo.
            </p>

            {/* Action Buttons */}
            <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a
                href="#richiedi-bozza"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#1c9cf0] hover:bg-[#1a8cd8] text-white font-mono text-sm font-black uppercase tracking-wider border-2 border-black shadow-[4px_4px_0px_0px_#000000] hover:shadow-[1px_1px_0px_0px_#000000] hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
              >
                <Sparkles className="w-4 h-4" />
                <span>Richiedi Bozza Gratuita</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </a>

              <Link
                href="/portfolio"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-black font-mono text-sm font-bold uppercase tracking-wider border-2 border-black shadow-[4px_4px_0px_0px_#000000] hover:shadow-[1px_1px_0px_0px_#000000] hover:translate-x-[3px] hover:translate-y-[3px] hover:bg-zinc-100 transition-all"
              >
                <span>Guarda i Siti Realizzati</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Metric Boxes */}
          <div className="mt-16 pt-10 border-t-2 border-zinc-200 grid grid-cols-2 md:grid-cols-4 gap-6 font-mono">
            <div className="p-5 border-2 border-black glass-card shadow-[4px_4px_0px_0px_#000000] hover:shadow-[4px_4px_0px_0px_#1c9cf0] transition-all">
              <div className="text-3xl sm:text-4xl font-black text-black">0€</div>
              <div className="text-xs text-[#1c9cf0] mt-1 font-bold uppercase tracking-wider">
                Anticipo Iniziale
              </div>
            </div>
            <div className="p-5 border-2 border-black glass-card shadow-[4px_4px_0px_0px_#000000] hover:shadow-[4px_4px_0px_0px_#1c9cf0] transition-all">
              <div className="text-3xl sm:text-4xl font-black text-black">7 Giorni</div>
              <div className="text-xs text-[#1c9cf0] mt-1 font-bold uppercase tracking-wider">
                Consegna Media
              </div>
            </div>
            <div className="p-5 border-2 border-black glass-card shadow-[4px_4px_0px_0px_#000000] hover:shadow-[4px_4px_0px_0px_#1c9cf0] transition-all">
              <div className="text-3xl sm:text-4xl font-black text-black">100%</div>
              <div className="text-xs text-[#1c9cf0] mt-1 font-bold uppercase tracking-wider">
                Proprietà del Codice
              </div>
            </div>
            <div className="p-5 border-2 border-black glass-card shadow-[4px_4px_0px_0px_#000000] hover:shadow-[4px_4px_0px_0px_#1c9cf0] transition-all">
              <div className="text-3xl sm:text-4xl font-black text-black">&lt;0.5s</div>
              <div className="text-xs text-zinc-600 mt-1 font-bold uppercase tracking-wider">
                Velocità Mobile
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          NEO-BRUTALIST MARQUEE RIBBON
         ========================================================================= */}
      <div className="border-b-2 border-black bg-[#1c9cf0] text-white py-3 overflow-hidden font-mono font-black text-sm tracking-widest uppercase">
        <div className="marquee-container animate-marquee flex items-center gap-8 whitespace-nowrap">
          <div className="marquee-content flex items-center gap-8">
            {marqueeItems.map((item, idx) => (
              <span key={idx} className="flex items-center gap-8">
                <span>{item}</span>
                <span className="text-white/60">■</span>
              </span>
            ))}
          </div>
          <div className="marquee-content flex items-center gap-8">
            {marqueeItems.map((item, idx) => (
              <span key={`dup-${idx}`} className="flex items-center gap-8">
                <span>{item}</span>
                <span className="text-white/60">■</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* =========================================================================
          SERVICES SECTION (NEO-BRUTALIST CARDS)
         ========================================================================= */}
      <section id="servizi" className="py-20 sm:py-28 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="inline-block px-2.5 py-1 text-xs font-mono font-black uppercase bg-[#1c9cf0] text-white border border-black shadow-[2px_2px_0px_0px_#000000]">
                ✦ Le Nostre Soluzioni
              </span>
              <h2 className="text-3xl sm:text-5xl font-black text-black tracking-tight mt-3">
                Piani di Sviluppo Web: Una Tantum o Abbonamento
              </h2>
            </div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 font-mono">
              <div className="inline-flex p-1 border-2 border-black bg-zinc-100 text-xs shadow-[3px_3px_0px_0px_#000000]">
                <button
                  type="button"
                  onClick={() => setServiceTab("onetime")}
                  className={`px-3.5 py-2 font-bold uppercase transition-all ${
                    serviceTab === "onetime"
                      ? "bg-black text-white shadow-[2px_2px_0px_0px_#1c9cf0] font-black"
                      : "text-zinc-600 hover:text-black"
                  }`}
                >
                  ✦ Acquisto Una Tantum (In Evidenza)
                </button>
                <button
                  type="button"
                  onClick={() => setServiceTab("subscription")}
                  className={`px-3.5 py-2 font-bold uppercase transition-all ${
                    serviceTab === "subscription"
                      ? "bg-[#1c9cf0] text-white shadow-[2px_2px_0px_0px_#000000] font-black"
                      : "text-zinc-600 hover:text-black"
                  }`}
                >
                  ✦ Formula Abbonamento
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {(serviceTab === "onetime" ? oneTimeList : subscriptionList).map((svc) => (
              <div
                key={svc.num}
                className={`p-8 border-2 border-black glass-card flex flex-col justify-between transition-all ${
                  svc.highlight
                    ? "shadow-[6px_6px_0px_0px_#1c9cf0] hover:shadow-[8px_8px_0px_0px_#1c9cf0]"
                    : "shadow-[6px_6px_0px_0px_#000000] hover:shadow-[8px_8px_0px_0px_#1c9cf0]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-sm font-bold text-zinc-400">
                      /{svc.num}
                    </span>
                    {svc.highlight && (
                      <span className="px-2.5 py-0.5 text-[10px] font-mono font-black uppercase bg-[#1c9cf0] text-white border border-black shadow-[2px_2px_0px_0px_#000000]">
                        Più Richiesto
                      </span>
                    )}
                  </div>

                  <h3 className="text-2xl font-black text-black mb-2">
                    {svc.title}
                  </h3>

                  <div className="flex items-baseline gap-1.5 font-mono mb-4 py-3 border-y-2 border-zinc-200">
                    <span className="text-4xl font-black text-black">
                      {svc.price}
                    </span>
                    <span className="text-xs text-zinc-500">{svc.period}</span>
                  </div>

                  <p className="font-mono text-xs text-[#1c9cf0] font-bold mb-3">
                    {svc.tagline}
                  </p>
                  <p className="text-sm text-zinc-700 font-mono leading-relaxed mb-6">
                    {svc.description}
                  </p>

                  <ul className="space-y-2.5 text-xs text-zinc-700 font-mono mb-8 border-t-2 border-zinc-200 pt-4">
                    {svc.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#1c9cf0] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={svc.href}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 bg-black text-white hover:bg-[#1c9cf0] hover:text-white font-mono text-xs font-black uppercase tracking-wider border-2 border-black shadow-[3px_3px_0px_0px_#000000] transition-all"
                >
                  <span>Dettagli Piano {svc.title}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          OSMO SUPPLY PARALLAX SCROLLING TEXT (BETWEEN SERVIZI & PROCESSO)
         ========================================================================= */}
      <ParallaxScrollSection />

      {/* =========================================================================
          FEATURED PROJECTS (NEO-BRUTALIST GALLERY)
         ========================================================================= */}
      <section className="py-20 border-t-2 border-black glass-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <span className="inline-block px-2.5 py-1 text-xs font-mono font-black uppercase bg-[#f4212e] text-white border border-black shadow-[2px_2px_0px_0px_#000000]">
                ✦ Casi Studio & Concept
              </span>
              <h2 className="text-3xl sm:text-5xl font-black text-black tracking-tight mt-3">
                Ultimi Siti Web Realizzati e Casi Studio
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 text-sm font-mono font-bold text-black hover:text-[#1c9cf0] transition-colors"
            >
              <span>Esplora tutti i progetti nel Portfolio</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {homeProjects.map((p: any) => {
              const projectUrl =
                p.link ||
                (p.title?.includes(".") && !p.title?.includes(" ")
                  ? `https://${p.title}`
                  : `/portfolio/${p.id}`);
              const isExternal = projectUrl.startsWith("http");

              return (
                <div
                  key={p.id}
                  className="group border-2 border-black glass-card overflow-hidden shadow-[6px_6px_0px_0px_#000000] hover:shadow-[8px_8px_0px_0px_#1c9cf0] hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all flex flex-col justify-between"
                >
                  <div>
                    {/* Clickable Image */}
                    <a
                      href={projectUrl}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="block relative aspect-[16/10] overflow-hidden bg-zinc-100 border-b-2 border-black cursor-pointer"
                    >
                      <Image
                        src={p.image}
                        alt={`Screenshot e showcase del sito web ${p.title} - ${p.category} realizzato da southdv.studio`}
                        fill
                        unoptimized
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3">
                        <span className={`font-mono text-[10px] font-black uppercase px-2.5 py-1 border border-black shadow-[2px_2px_0px_0px_#000000] ${p.categoryBadgeColor}`}>
                          {p.category}
                        </span>
                      </div>
                      <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity bg-black/85 text-white font-mono text-[10px] font-bold px-2 py-1 flex items-center gap-1 border border-white">
                        <span>{isExternal ? "Apri Sito" : "Apri Pagina"}</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </div>
                    </a>

                    {/* Clickable Title & Description */}
                    <div className="p-6">
                      <a
                        href={projectUrl}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        className="group/title inline-flex items-center gap-1.5 hover:text-[#1c9cf0] transition-colors"
                      >
                        <h3 className="text-xl font-black text-black group-hover/title:text-[#1c9cf0] transition-colors">
                          {p.title}
                        </h3>
                        <ArrowUpRight className="w-4 h-4 opacity-40 group-hover/title:opacity-100 group-hover/title:text-[#1c9cf0] transition-all" />
                      </a>
                      <p className="mt-2 text-xs sm:text-sm text-zinc-700 font-mono leading-relaxed">
                        {p.description}
                      </p>
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="p-6 pt-0 space-y-2">
                    <a
                      href={projectUrl}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-black hover:bg-[#1c9cf0] text-white font-mono text-xs font-black uppercase tracking-wider border-2 border-black shadow-[3px_3px_0px_0px_#000000] hover:shadow-[1px_1px_0px_0px_#000000] hover:translate-x-[1px] hover:translate-y-[1px] transition-all"
                    >
                      <span>{isExternal ? `Visita ${p.title}` : `Case Study ${p.title}`}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 stroke-[3]" />
                    </a>

                    <Link
                      href={`/richiedi-bozza?settore=${encodeURIComponent(p.category)}`}
                      className="w-full inline-flex items-center justify-center gap-2 py-2 px-4 bg-white hover:bg-zinc-100 text-black font-mono text-[11px] font-bold uppercase tracking-wider border border-black transition-all"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Richiedi Bozza per {p.category}</span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          WORK PROCESS (3 STEPS)
         ========================================================================= */}
      <section id="processo" className="py-20 sm:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t-2 border-black scroll-mt-24">
        <div className="max-w-2xl mb-16">
          <span className="inline-block px-2.5 py-1 text-xs font-mono font-black uppercase bg-[#1c9cf0] text-white border border-black shadow-[2px_2px_0px_0px_#000000]">
            ✦ Come Lavoriamo
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-black tracking-tight mt-3">
            Online in 3 Semplici Passaggi: Dalla Bozza Gratuita al Lancio
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {processSteps.map((step) => (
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
      </section>

      {/* =========================================================================
          STUDIO WORKSPACE GLASS SHOWCASE (ADJUSTABLE GLASS DASHBOARD)
         ========================================================================= */}
      <section className="py-16 sm:py-24 border-t-2 border-black relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="inline-block px-2.5 py-1 text-xs font-mono font-black uppercase bg-black text-white border border-black shadow-[2px_2px_0px_0px_#1c9cf0]">
              ✦ Dashboard Operativa
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-black tracking-tight mt-3">
              Monitora Progetti, Obiettivi e Performance in Tempo Reale
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-zinc-700 font-mono leading-relaxed">
              Ogni progetto consegnato include pannelli moderni, statistiche esportabili e interfacce vetro configurabili direttamente dalla nostra area studio.
            </p>
          </div>

          <AdjustableGlassDashboard />
        </div>
      </section>

      {/* =========================================================================
          INTERACTIVE STEP FORM SECTION (ZERO ANTICIPO BOZZA WIZARD)
         ========================================================================= */}
      <section id="richiedi-bozza" className="py-20 sm:py-28 border-t-2 border-black glass-surface scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block px-3 py-1 text-xs font-mono font-black uppercase bg-[#1c9cf0] text-white border border-black shadow-[2px_2px_0px_0px_#000000]">
              ✦ Inizia Subito Online
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-black tracking-tight mt-3">
              Configura la Bozza Reale del Tuo Sito Web in 7 Giorni
            </h2>
            <p className="mt-4 text-zinc-700 font-mono text-sm sm:text-base leading-relaxed">
              Zero email complicate da inviare e nessun contatto invasivo su WhatsApp.
              Compila il modulo guidato in 30 secondi: creiamo il tuo sito reale e ti inviamo il link privato per provarlo.
            </p>
          </div>

          <InteractiveStepForm />
        </div>
      </section>
    </div>
  );
}
