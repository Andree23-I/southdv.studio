"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import InteractiveStepForm from "@/components/InteractiveStepForm";
import SpeedAuditLeadMagnet from "@/components/SpeedAuditLeadMagnet";
import { DEFAULT_PRICING, PricingConfig } from "@/lib/pricingTypes";
import {
  ArrowUpRight,
  ArrowRight,
  Check,
  Sparkles,
  Smartphone,
  MapPin,
  ShieldCheck,
  Utensils,
  Briefcase,
  ShoppingBag,
  Globe,
} from "lucide-react";

const marqueeItems = [
  "SITI CHIARI DA SMARTPHONE",
  "BOZZA IN 24-48 ORE LAVORATIVE",
  "CONSEGNA IN 7 GIORNI",
  "ZERO ANTICIPO INIZIALE",
  "CODICE DI PROPRIETÀ O ABBONAMENTO",
  "STUDIO WEB A SALERNO",
];

const clientBenefits = [
  {
    icon: Smartphone,
    title: "Pensato per chi ti cerca dal telefono",
    desc: "Menu, servizi, orari e pulsante per chiamare o scrivere sempre in evidenza: chi apre il sito da smartphone trova subito quello che cerca.",
  },
  {
    icon: MapPin,
    title: "Fatti trovare a Salerno e dintorni",
    desc: "Struttura pulita, collegata a Google Maps e alla tua scheda attività per trasformare le ricerche locali in telefonate e richieste concrete.",
  },
  {
    icon: ShieldCheck,
    title: "Costi e tempi chiari fin dal giorno uno",
    desc: "Vedi prima una bozza navigabile senza anticipo. Scegli se acquistare il sito una tantum o attivare il canone mensile con limiti e condizioni trasparenti.",
  },
];

const sectorLinks = [
  {
    href: "/siti-web-ristoranti-salerno",
    icon: Utensils,
    title: "Ristoranti, Pizzerie e Bar",
    desc: "Menu leggibile da smartphone senza PDF, orari chiari e prenotazioni dirette senza commissioni.",
    cta: "Vedi la soluzione per ristoranti",
  },
  {
    href: "/siti-web-studi-professionali-salerno",
    icon: Briefcase,
    title: "Studi Professionali",
    desc: "Pagine ordinate per specializzazione, profilo professionisti e moduli di contatto rapidi.",
    cta: "Vedi la soluzione per studi",
  },
  {
    href: "/ecommerce-salerno",
    icon: ShoppingBag,
    title: "Negozi & E-Commerce",
    desc: "Catalogo prodotti e pagamenti online con Stripe: 0% commissioni trattenute dallo studio.",
    cta: "Vedi la soluzione e-commerce",
  },
];

const featuredProjects = [
  {
    id: "fotoextracolor",
    title: "Foto Extracolor",
    category: "Local Business",
    categoryBadgeColor: "bg-[#1c9cf0] text-white",
    image: "/images/fotoextracolor_showcase.jpg",
    description:
      "Sito web per laboratorio fotografico e stampe d'autore. Presentazione servizi per eventi, shooting e contatto rapido.",
    link: "https://fotoextracolor.com",
  },
  {
    id: "iacolareandrea",
    title: "andreaiacolare.eu",
    category: "Professionisti",
    categoryBadgeColor: "bg-[#1c9cf0] text-white",
    image: "/images/iacolareandrea_showcase.jpg",
    description:
      "Sito portfolio e vetrina professionale per consulente IT e software engineer. Progetti in evidenza e contatto diretto.",
    link: "https://andreaiacolare.eu",
  },
];

const processSteps = [
  {
    num: "01",
    title: "Ci racconti la tua attività",
    desc: "Compili il modulo guidato o ci scrivi con nome attività, servizi principali ed eventuali foto o menu. Nessun anticipo richiesto.",
  },
  {
    num: "02",
    title: "Bozza reale in 24-48 ore lavorative",
    desc: "Prepariamo un link privato da aprire dal tuo telefono per provare la struttura e i contenuti reali, e ci segnali eventuali correzioni.",
  },
  {
    num: "03",
    title: "Messa online in 7 giorni",
    desc: "Dopo la tua approvazione pubblichiamo sul tuo dominio entro 7 giorni. In abbonamento sono incluse le ore di modifiche previste dal piano.",
  },
];

function mapPricingToCards(pricing: PricingConfig) {
  const oneTimeCards = pricing.oneTime.map((p) => ({
    num: p.num,
    title: p.name,
    price: p.price,
    period: p.period || "una tantum",
    highlight: Boolean(p.highlight),
    tagline: p.tagline || "",
    description: p.description || "",
    features: p.features || [],
    href: `/richiedi-bozza?piano=${encodeURIComponent(`${p.name} (${p.price} Una Tantum)`)}`,
  }));

  const subscriptionCards = pricing.subscription.map((s) => ({
    num: s.num,
    title: s.name,
    price: s.priceMonthly,
    period: "/ al mese",
    highlight: Boolean(s.highlight),
    tagline: s.tagline || "",
    description: s.description || "",
    features: s.features || [],
    href: `/richiedi-bozza?piano=${encodeURIComponent(`${s.name} (${s.priceMonthly}/m)`)}`,
  }));

  return { oneTimeCards, subscriptionCards };
}

export default function HomePage() {
  const initialCards = mapPricingToCards(DEFAULT_PRICING);
  const [homeProjects, setHomeProjects] = useState(featuredProjects);
  const [serviceTab, setServiceTab] = useState<"onetime" | "subscription">("onetime");
  const [oneTimeList, setOneTimeList] = useState(initialCards.oneTimeCards);
  const [subscriptionList, setSubscriptionList] = useState(initialCards.subscriptionCards);

  useEffect(() => {
    fetch("/api/pricing", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (data?.pricing?.oneTime && data?.pricing?.subscription) {
          const mapped = mapPricingToCards(data.pricing);
          setOneTimeList(mapped.oneTimeCards);
          setSubscriptionList(mapped.subscriptionCards);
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

  const startingOneTime = oneTimeList[0]?.price || DEFAULT_PRICING.oneTime[0].price;
  const startingSub = subscriptionList[0]?.price || DEFAULT_PRICING.subscription[0].priceMonthly;

  return (
    <div className="relative bg-transparent text-black">
      {/* =========================================================================
          1. HERO: BENEFICIO + ANTEPRIMA CONCRETA ABOVE THE FOLD
         ========================================================================= */}
      <section className="relative pt-14 pb-16 sm:pt-20 sm:pb-24 border-b-2 border-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 border-2 border-black bg-[#1c9cf0] text-white font-mono text-xs font-black uppercase tracking-wider shadow-[3px_3px_0px_0px_#000000] mb-6">
                <span>✦ Studio Web a Salerno · Zero Anticipo</span>
              </div>

              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-black text-black tracking-tight leading-[1.08]">
                Il sito web della tua attività,{" "}
                <span className="bg-[#1c9cf0] text-white px-2 py-0.5 inline-block my-1 border-2 border-black shadow-[4px_4px_0px_0px_#000000]">
                  chiaro da telefono
                </span>{" "}
                e pronto a portarti contatti.
              </h1>

              <p className="mt-6 text-base sm:text-lg text-zinc-700 font-mono max-w-2xl leading-relaxed">
                Realizziamo siti web per ristoranti, attività locali, professionisti e negozi a Salerno e in tutta Italia.
                Ricevi una <strong>bozza navigabile in 24-48 ore lavorative</strong> senza anticipo.
                Da <strong>{startingOneTime} una tantum</strong> oppure <strong>{startingSub}/mese</strong>.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <a
                  href="#richiedi-bozza"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#1c9cf0] hover:bg-[#1a8cd8] text-white font-mono text-sm font-black uppercase tracking-wider border-2 border-black shadow-[4px_4px_0px_0px_#000000] hover:shadow-[1px_1px_0px_0px_#000000] hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Richiedi Bozza Gratuita</span>
                  <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                </a>

                <Link
                  href="/portfolio"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-white text-black font-mono text-sm font-bold uppercase tracking-wider border-2 border-black shadow-[4px_4px_0px_0px_#000000] hover:shadow-[1px_1px_0px_0px_#000000] hover:translate-x-[3px] hover:translate-y-[3px] hover:bg-zinc-100 transition-all"
                >
                  <span>Guarda un Esempio</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-4 font-mono max-w-xl">
                <div className="p-3.5 border-2 border-black glass-card shadow-[3px_3px_0px_0px_#000000]">
                  <div className="text-xl sm:text-2xl font-black text-black">0€</div>
                  <div className="text-[11px] text-[#1c9cf0] font-bold uppercase mt-0.5">
                    Anticipo
                  </div>
                </div>
                <div className="p-3.5 border-2 border-black glass-card shadow-[3px_3px_0px_0px_#000000]">
                  <div className="text-xl sm:text-2xl font-black text-black">24-48h</div>
                  <div className="text-[11px] text-[#1c9cf0] font-bold uppercase mt-0.5">
                    Bozza Iniziale
                  </div>
                </div>
                <div className="p-3.5 border-2 border-black glass-card shadow-[3px_3px_0px_0px_#000000]">
                  <div className="text-xl sm:text-2xl font-black text-black">7 gg</div>
                  <div className="text-[11px] text-[#1c9cf0] font-bold uppercase mt-0.5">
                    Online
                  </div>
                </div>
              </div>
            </div>

            {/* Concrete Real Work Preview Above the Fold */}
            <div className="lg:col-span-5">
              <div className="border-2 border-black glass-card shadow-[8px_8px_0px_0px_#1c9cf0] overflow-hidden">
                <div className="flex items-center justify-between px-4 py-2.5 border-b-2 border-black bg-zinc-100 font-mono text-[11px] font-bold">
                  <span className="truncate">Esempio reale: fotoextracolor.com</span>
                  <span className="px-2 py-0.5 bg-[#1c9cf0] text-white border border-black text-[10px] uppercase font-black shrink-0 ml-2">
                    Online
                  </span>
                </div>
                <a
                  href="https://fotoextracolor.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block relative aspect-[16/10] bg-zinc-100 overflow-hidden group"
                >
                  <Image
                    src="/images/fotoextracolor_showcase.jpg"
                    alt="Anteprima del sito web reale Foto Extracolor realizzato da southdv.studio"
                    fill
                    priority
                    unoptimized
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </a>
                <div className="p-4 flex items-center justify-between gap-4 border-t-2 border-black bg-white font-mono">
                  <div className="text-xs text-zinc-700 leading-snug">
                    <strong className="text-black block">Foto Extracolor</strong>
                    Laboratorio fotografico · Local Business
                  </div>
                  <a
                    href="https://fotoextracolor.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 inline-flex items-center gap-1 px-3 py-2 bg-black hover:bg-[#1c9cf0] text-white text-[11px] font-black uppercase border-2 border-black transition-colors"
                  >
                    <span>Apri</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Compact Marquee Ribbon */}
      <div className="border-b-2 border-black bg-[#1c9cf0] text-white py-2.5 overflow-hidden font-mono font-black text-xs tracking-widest uppercase">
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
          2. PROGETTI REALIZZATI & PERCORSI PER SETTORE
         ========================================================================= */}
      <section className="py-16 sm:py-24 glass-surface border-b-2 border-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="inline-block px-2.5 py-1 text-xs font-mono font-black uppercase bg-[#f4212e] text-white border border-black shadow-[2px_2px_0px_0px_#000000]">
                ✦ Lavori Online
              </span>
              <h2 className="text-3xl sm:text-5xl font-black text-black tracking-tight mt-3">
                Progetti reali online
              </h2>
              <p className="mt-3 text-sm text-zinc-700 font-mono max-w-2xl leading-relaxed">
                Questi sono i progetti attualmente pubblicati nel nostro portfolio. Per altri settori prepariamo bozze su misura prima di qualsiasi pagamento.
              </p>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 text-sm font-mono font-bold text-black hover:text-[#1c9cf0] transition-colors"
            >
              <span>Vedi tutto il portfolio</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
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
                    <a
                      href={projectUrl}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="block relative aspect-[16/10] overflow-hidden bg-zinc-100 border-b-2 border-black cursor-pointer"
                    >
                      <Image
                        src={p.image}
                        alt={`Anteprima del sito web ${p.title} - ${p.category}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        loading="lazy"
                        unoptimized
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3">
                        <span className={`font-mono text-[10px] font-black uppercase px-2.5 py-1 border border-black shadow-[2px_2px_0px_0px_#000000] ${p.categoryBadgeColor}`}>
                          {p.category}
                        </span>
                      </div>
                    </a>

                    <div className="p-6">
                      <a
                        href={projectUrl}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        className="group/title inline-flex items-center gap-1.5 hover:text-[#1c9cf0] transition-colors"
                      >
                        <h3 className="text-2xl font-black text-black group-hover/title:text-[#1c9cf0] transition-colors">
                          {p.title}
                        </h3>
                        <ArrowUpRight className="w-4 h-4 opacity-50 group-hover/title:opacity-100 group-hover/title:text-[#1c9cf0] transition-all" />
                      </a>
                      <p className="mt-2 text-xs sm:text-sm text-zinc-700 font-mono leading-relaxed">
                        {p.description}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 pt-0 flex flex-col sm:flex-row gap-3">
                    <a
                      href={projectUrl}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-black hover:bg-[#1c9cf0] text-white font-mono text-xs font-black uppercase tracking-wider border-2 border-black shadow-[3px_3px_0px_0px_#000000] transition-all"
                    >
                      <span>{isExternal ? `Visita ${p.title}` : `Apri progetto`}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 stroke-[3]" />
                    </a>

                    <Link
                      href={`/richiedi-bozza?settore=${encodeURIComponent(p.category)}`}
                      className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-white hover:bg-zinc-100 text-black font-mono text-xs font-bold uppercase tracking-wider border-2 border-black transition-all"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Richiedi un esempio</span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Direct paths for target sectors */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {sectorLinks.map((sec) => {
              const Icon = sec.icon;
              return (
                <Link
                  key={sec.href}
                  href={sec.href}
                  className="group p-6 border-2 border-black bg-white shadow-[4px_4px_0px_0px_#000000] hover:shadow-[6px_6px_0px_0px_#1c9cf0] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 bg-[#1c9cf0] text-white border-2 border-black flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-black text-black mb-2">{sec.title}</h3>
                    <p className="text-xs text-zinc-700 font-mono leading-relaxed">{sec.desc}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-zinc-200 inline-flex items-center gap-1.5 font-mono text-xs font-black text-[#1c9cf0] group-hover:underline">
                    <span>{sec.cta}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. BENEFICI CONCRETI PER IL CLIENTE
         ========================================================================= */}
      <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <span className="inline-block px-2.5 py-1 text-xs font-mono font-black uppercase bg-[#1c9cf0] text-white border border-black shadow-[2px_2px_0px_0px_#000000]">
            ✦ Cosa cambia per la tua attività
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-black tracking-tight mt-3">
            Meno gergo tecnico, più chiarezza per i tuoi clienti
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {clientBenefits.map((b) => {
            const Icon = b.icon;
            return (
              <div
                key={b.title}
                className="p-8 border-2 border-black glass-card shadow-[5px_5px_0px_0px_#000000]"
              >
                <div className="w-11 h-11 bg-[#1c9cf0] text-white border-2 border-black flex items-center justify-center mb-5 shadow-[2px_2px_0px_0px_#000000]">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-black text-black mb-3">{b.title}</h3>
                <p className="text-xs sm:text-sm text-zinc-700 font-mono leading-relaxed">
                  {b.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* =========================================================================
          4. PREZZI E COSTI RICORRENTI CHIARI
         ========================================================================= */}
      <section id="servizi" className="py-16 sm:py-24 border-t-2 border-black glass-surface scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="inline-block px-2.5 py-1 text-xs font-mono font-black uppercase bg-[#1c9cf0] text-white border border-black shadow-[2px_2px_0px_0px_#000000]">
                ✦ Listino Trasparente
              </span>
              <h2 className="text-3xl sm:text-5xl font-black text-black tracking-tight mt-3">
                Prezzi chiari, una tantum o abbonamento
              </h2>
            </div>
            <div className="inline-flex p-1 border-2 border-black bg-zinc-100 text-xs font-mono shadow-[3px_3px_0px_0px_#000000]">
              <button
                type="button"
                onClick={() => setServiceTab("onetime")}
                className={`px-3.5 py-2 font-bold uppercase transition-all ${
                  serviceTab === "onetime"
                    ? "bg-black text-white shadow-[2px_2px_0px_0px_#1c9cf0] font-black"
                    : "text-zinc-600 hover:text-black"
                }`}
              >
                Una Tantum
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
                Abbonamento
              </button>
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
                        Consigliato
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
                  <span>Richiedi bozza per {svc.title}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-8 p-5 border-2 border-black bg-white font-mono text-xs text-zinc-700 leading-relaxed flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p>
              <strong>Note sui costi ricorrenti:</strong> nell&apos;<strong>Una Tantum</strong> il rinnovo annuale del dominio ed eventuali piani hosting a pagamento restano a carico del cliente dopo la configurazione iniziale. Per gli <strong>e-commerce</strong>, southdv.studio trattiene lo 0% di commissioni sulle vendite; restano applicabili le normali commissioni del circuito di pagamento (es. Stripe).
            </p>
            <Link
              href="/prezzi"
              className="shrink-0 inline-flex items-center gap-1.5 font-black uppercase text-[#1c9cf0] hover:underline"
            >
              <span>Listino e FAQ</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. PROCESSO DI LAVORO (3 PASSAGGI)
         ========================================================================= */}
      <section id="processo" className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <span className="inline-block px-2.5 py-1 text-xs font-mono font-black uppercase bg-[#1c9cf0] text-white border border-black shadow-[2px_2px_0px_0px_#000000]">
            ✦ Come Lavoriamo
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-black tracking-tight mt-3">
            Dalla richiesta al sito online in 3 passaggi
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
          6. RICHIESTA BOZZA & AUDIT GRATUITO
         ========================================================================= */}
      <section id="richiedi-bozza" className="py-16 sm:py-24 border-t-2 border-black glass-surface scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-3 py-1 text-xs font-mono font-black uppercase bg-[#1c9cf0] text-white border border-black shadow-[2px_2px_0px_0px_#000000]">
              ✦ Inizia Senza Anticipo
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-black tracking-tight mt-3">
              Richiedi una bozza del tuo sito
            </h2>
            <p className="mt-4 text-zinc-700 font-mono text-sm sm:text-base leading-relaxed">
              Compila il modulo in 30 secondi: prepariamo un&apos;anteprima navigabile entro 24-48 ore lavorative, senza impegno e senza anticipo.
            </p>
          </div>

          <InteractiveStepForm />
        </div>
      </section>

      <section id="audit-gratuito" className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t-2 border-black scroll-mt-24">
        <SpeedAuditLeadMagnet />
      </section>

      {/* =========================================================================
          7. CHI SIAMO
         ========================================================================= */}
      <section id="chi-siamo" className="py-16 sm:py-20 border-t-2 border-black glass-surface scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-10 border-2 border-black bg-white shadow-[6px_6px_0px_0px_#1c9cf0] flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <span className="inline-block px-2.5 py-1 text-xs font-mono font-black uppercase bg-[#1c9cf0] text-white border border-black shadow-[2px_2px_0px_0px_#000000]">
                ✦ Chi c&apos;è dietro southdv.studio
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-black tracking-tight mt-3">
                Andrea Iacolare <span className="text-[#1c9cf0]">— Dev</span>
              </h2>
              <p className="mt-3 text-xs sm:text-sm text-zinc-700 font-mono leading-relaxed">
                Parli direttamente con chi progetta e sviluppa il tuo sito a Salerno, senza intermediari.
                Bozza navigabile in 24-48 ore lavorative e sito completo online in 7 giorni dall&apos;approvazione.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Link
                href="/chi-siamo"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#1c9cf0] hover:bg-[#1a8cd8] text-white font-mono text-xs font-black uppercase tracking-wider border-2 border-black shadow-[4px_4px_0px_0px_#000000] hover:shadow-[1px_1px_0px_0px_#000000] hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
              >
                <span>Chi Siamo</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </Link>
              <a
                href="https://andreaiacolare.eu"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-between gap-3 px-4 py-2.5 bg-white hover:bg-zinc-50 text-black border-2 border-black shadow-[4px_4px_0px_0px_#000000] hover:shadow-[1px_1px_0px_0px_#1c9cf0] hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-full bg-[#1c9cf0]/15 border border-[#1c9cf0] text-[#1c9cf0] flex items-center justify-center shrink-0">
                    <Globe className="w-3.5 h-3.5" />
                  </span>
                  <div className="text-left leading-tight">
                    <span className="block text-xs font-black tracking-tight">Vedi il portfolio</span>
                    <span className="block text-[10px] font-mono text-zinc-500">andreaiacolare.eu</span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-[#1c9cf0] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
