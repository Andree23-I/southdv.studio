"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, Sparkles } from "lucide-react";

interface Project {
  id: string;
  client: string;
  category: "Local Business" | "E-Commerce" | "Ristorazione" | "Professionisti";
  categoryBadge: string;
  image: string;
  plan: string;
  description: string;
  tags: string[];
  link?: string;
}

const projects: Project[] = [
  {
    id: "iacolareandrea",
    client: "iacolareandrea.eu",
    category: "Professionisti",
    categoryBadge: "bg-[#1c9cf0] text-white",
    image: "/images/iacolareandrea_showcase.jpg",
    plan: "Vetrina Pro (79,99€)",
    description:
      "Sito portfolio e vetrina professionale per software engineer e consulente IT. Architettura headless ultra-veloce, visualizzazione progetti e contatto diretto.",
    tags: ["Personal Portfolio", "Next.js", "Ultra-Fast 0.3s"],
    link: "https://iacolareandrea.eu",
  },
  {
    id: "fotoextracolor",
    client: "Foto Extracolor",
    category: "Local Business",
    categoryBadge: "bg-[#1c9cf0] text-white",
    image: "/images/fotoextracolor_showcase.jpg",
    plan: "Vetrina Pro (79,99€)",
    description:
      "Piattaforma digitale per laboratorio fotografico e stampe d'autore. Presentazione servizi per matrimoni ed eventi, catalogo fotolibri e contatto rapido via email.",
    tags: ["Studio Fotografico", "Stampa Professionale", "Contatto Rapido"],
    link: "/portfolio/fotoextracolor",
  },
  {
    id: "osteria-del-mare",
    client: "Bistrot & Lounge Salerno",
    category: "Ristorazione",
    categoryBadge: "bg-[#f4212e] text-white",
    image: "/images/demo_food_restaurant.jpg",
    plan: "Vetrina Smart (59,99€)",
    description:
      "Esperienza culinaria moderna: menu serale dinamico tramite QR Code, prenotazione rapida e galleria fotografica ad alta fedeltà.",
    tags: ["Menu QR Smart", "Prenotazione Rapida", "Mobile 0.3s"],
  },
  {
    id: "studio-legale",
    client: "Apex Studio Legale Associato",
    category: "Professionisti",
    categoryBadge: "bg-[#1c9cf0] text-white",
    image: "/images/hero_showcase_devices.jpg",
    plan: "Vetrina Pro (79,99€)",
    description:
      "Sito istituzionale con prenotazione consulenze, recensioni Google certificate e posizionamento organico per il ramo civile e societario.",
    tags: ["Form Pre-Consulenza", "Google Maps", "SEO Locale"],
  },
  {
    id: "ceramiche-vietri",
    client: "Ceramiche Artistiche Vietri",
    category: "E-Commerce",
    categoryBadge: "bg-[#1c9cf0] text-white",
    image: "/images/demo_ecommerce.jpg",
    plan: "E-Commerce (109,99€)",
    description:
      "Store per la vendita di ceramiche artigianali della Costiera con spedizioni tracciate in tutto il mondo e pagamenti Apple Pay / carte senza commissioni.",
    tags: ["Zero Commissioni", "Apple Pay & Stripe", "Gestione Magazzino"],
  },
  {
    id: "clinica-dentale",
    client: "Clinica Dentale Dott. De Rosa",
    category: "Local Business",
    categoryBadge: "bg-[#f4212e] text-white",
    image: "/images/hero_showcase_devices.jpg",
    plan: "Vetrina Pro (79,99€)",
    description:
      "Piattaforma sanitaria orientata alla fiducia: recensioni Google verificate, presentazione del team medico e modulo per richiedere la prima visita.",
    tags: ["Richiesta Prima Visita", "Recensioni Certificate", "Layout Medico"],
  },
];

const categories = [
  "Tutti",
  "Local Business",
  "Ristorazione",
  "Professionisti",
  "E-Commerce",
] as const;

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState<string>("Tutti");
  const [projectList, setProjectList] = useState<Project[]>(projects);

  useEffect(() => {
    fetch("/api/projects")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setProjectList(data);
        }
      })
      .catch(() => {});
  }, []);

  const filtered =
    activeCategory === "Tutti"
      ? projectList
      : projectList.filter((p) => p.category === activeCategory);

  return (
    <div className="pt-20 pb-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-transparent text-black">
      <title>southdv.studio | Sviluppo Web ad Abbonamento Mensile</title>
      {/* Header Neo-Brutalist */}
      <div className="max-w-3xl mb-14">
        <span className="inline-block px-2.5 py-1 text-xs font-mono font-black uppercase bg-[#1c9cf0] text-white border border-black shadow-[2px_2px_0px_0px_#000000]">
          ✦ Portfolio & Showcase
        </span>
        <h1 className="text-4xl sm:text-6xl font-black text-black tracking-tight mt-3">
          Portfolio Siti Web Realizzati da southdv.studio
        </h1>
        <p className="mt-4 text-zinc-700 font-mono text-sm sm:text-base leading-relaxed">
          Esplora i nostri progetti realizzati per attività locali, ristoranti e
          professionisti. Ogni sito è sviluppato con codice moderno e orientato ai risultati.
        </p>
      </div>

      {/* Filter Tabs in Neo-Brutalist Buttons */}
      <div className="flex flex-wrap gap-2.5 mb-14">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 font-mono text-xs font-black uppercase tracking-wider border-2 border-black transition-all ${
              activeCategory === cat
                ? "bg-[#1c9cf0] text-white shadow-[3px_3px_0px_0px_#000000]"
                : "bg-white text-black shadow-[3px_3px_0px_0px_#e5e7eb] hover:shadow-[3px_3px_0px_0px_#000000] hover:bg-zinc-100 hover:translate-x-[-1px] hover:translate-y-[-1px]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((item) => {
          const projectUrl =
            item.link ||
            (item.client?.includes(".") && !item.client?.includes(" ")
              ? `https://${item.client}`
              : `/portfolio/${item.id}`);
          const isExternal = projectUrl.startsWith("http");

          return (
            <div
              key={item.id}
              className="group border-2 border-black glass-card shadow-[6px_6px_0px_0px_#000000] hover:shadow-[8px_8px_0px_0px_#1c9cf0] hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all flex flex-col justify-between overflow-hidden"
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
                    src={item.image}
                    alt={`Screenshot e showcase del sito web ${item.client} - Categoria ${item.category}`}
                    fill
                    unoptimized
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <span className={`font-mono text-[10px] font-black uppercase px-2.5 py-1 border border-black shadow-[2px_2px_0px_0px_#000000] ${item.categoryBadge}`}>
                      {item.category}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3">
                    <span className="font-mono text-[10px] font-bold px-2 py-0.5 bg-white text-black border border-black">
                      {item.plan}
                    </span>
                  </div>
                  <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity bg-black/85 text-white font-mono text-[10px] font-bold px-2 py-1 flex items-center gap-1 border border-white">
                    <span>{isExternal ? "Apri Sito" : "Apri Pagina"}</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </div>
                </a>

                {/* Clickable Title & Details */}
                <div className="p-6">
                  <a
                    href={projectUrl}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className="group/title inline-flex items-center gap-1.5 hover:text-[#1c9cf0] transition-colors"
                  >
                    <h3 className="text-xl font-black text-black group-hover/title:text-[#1c9cf0] transition-colors">
                      {item.client}
                    </h3>
                    <ArrowUpRight className="w-4 h-4 opacity-40 group-hover/title:opacity-100 group-hover/title:text-[#1c9cf0] transition-all" />
                  </a>
                  <p className="mt-2 text-xs sm:text-sm text-zinc-700 font-mono leading-relaxed">
                    {item.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5 font-mono text-[10px]">
                    {item.tags.map((t, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 bg-zinc-100 text-zinc-700 border border-zinc-300"
                      >
                        #{t}
                      </span>
                    ))}
                  </div>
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
                  <span>{isExternal ? `Visita ${item.client}` : `Case Study ${item.client}`}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 stroke-[3]" />
                </a>

                <Link
                  href={`/richiedi-bozza?settore=${encodeURIComponent(item.category)}`}
                  className="w-full inline-flex items-center justify-center gap-2 py-2 px-4 bg-white hover:bg-zinc-100 text-black font-mono text-[11px] font-bold uppercase tracking-wider border border-black transition-all"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Richiedi Bozza per {item.category}</span>
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer Banner */}
      <div className="mt-20 p-8 sm:p-12 border-2 border-black bg-zinc-50 shadow-[6px_6px_0px_0px_#1c9cf0] flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-black text-black">
            Hai un&apos;attività o un brand? Realizziamo la tua bozza reale senza anticipo
          </h2>
          <p className="text-zinc-700 font-mono text-xs sm:text-sm mt-1 max-w-xl">
            Sviluppiamo soluzioni personalizzate per ogni tipologia di business.
            Scrivici via email e ti prepariamo una bozza dedicata.
          </p>
        </div>
        <Link
          href="/richiedi-bozza"
          className="shrink-0 inline-flex items-center gap-2 px-6 py-3 bg-[#1c9cf0] hover:bg-[#1a8cd8] text-white font-mono text-xs font-black uppercase tracking-wider border-2 border-black shadow-[3px_3px_0px_0px_#000000] hover:shadow-[1px_1px_0px_0px_#000000] hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
        >
          <Sparkles className="w-4 h-4" />
          <span>Richiedi Bozza Gratuita</span>
        </Link>
      </div>
    </div>
  );
}
