"use client";

import { use, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  ExternalLink,
  Mail,
  CheckCircle2,
  Sparkles,
  Layers,
  ShieldCheck,
  Zap,
} from "lucide-react";
import type { ProjectItem } from "@/lib/projects";

const defaultProjects: ProjectItem[] = [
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
    featuredInHome: true,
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
    featuredInHome: true,
    link: "https://fotoextracolor.com",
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
    featuredInHome: true,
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
    featuredInHome: false,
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
    featuredInHome: false,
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
    featuredInHome: false,
  },
];

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = use(params);
  const projectId = resolvedParams.id;

  const [projectList, setProjectList] = useState<ProjectItem[]>(defaultProjects);
  const [project, setProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    fetch("/api/projects")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setProjectList(data);
          const found = data.find((p: ProjectItem) => p.id === projectId);
          if (found) setProject(found);
        }
      })
      .catch(() => {});
  }, [projectId]);

  useEffect(() => {
    const found = projectList.find((p) => p.id === projectId);
    if (found) setProject(found);
  }, [projectList, projectId]);

  const activeProject =
    project || projectList.find((p) => p.id === projectId) || null;

  if (!activeProject) {
    return (
      <div className="pt-32 pb-28 max-w-4xl mx-auto px-4 text-center font-mono">
        <div className="p-8 border-2 border-black bg-white shadow-[6px_6px_0px_0px_#000000]">
          <h1 className="text-2xl font-black mb-3">Progetto non trovato</h1>
          <p className="text-zinc-600 text-sm mb-6">
            Il lavoro che stai cercando potrebbe essere stato aggiornato o spostato.
          </p>
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#1c9cf0] text-white font-bold text-xs uppercase border-2 border-black shadow-[3px_3px_0px_0px_#000000]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Torna a tutti i progetti</span>
          </Link>
        </div>
      </div>
    );
  }

  const liveUrl =
    activeProject.link && activeProject.link !== `/portfolio/${activeProject.id}`
      ? activeProject.link
      : activeProject.client.includes(".") && !activeProject.client.includes(" ")
      ? `https://${activeProject.client}`
      : null;

  return (
    <div className="pt-20 pb-28 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 bg-transparent text-black font-mono">
      <title>southdv.studio | Sviluppo Web ad Abbonamento Mensile</title>
      {/* Back Link */}
      <div className="mb-8">
        <Link
          href="/portfolio"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-600 hover:text-black transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>← Torna a tutti i progetti web</span>
        </Link>
      </div>

      {/* Main Showcase Header */}
      <div className="border-2 border-black bg-white shadow-[8px_8px_0px_0px_#000000] p-6 sm:p-10 mb-10">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2">
            <span
              className={`text-xs font-black uppercase px-3 py-1 border border-black shadow-[2px_2px_0px_0px_#000000] ${
                activeProject.categoryBadge || "bg-[#1c9cf0] text-white"
              }`}
            >
              ✦ {activeProject.category}
            </span>
            <span className="text-xs font-bold px-2.5 py-1 bg-zinc-100 text-black border border-black">
              {activeProject.plan}
            </span>
          </div>

          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1c9cf0] hover:bg-[#1a8cd8] text-white text-xs font-black uppercase tracking-wider border-2 border-black shadow-[3px_3px_0px_0px_#000000] hover:shadow-[1px_1px_0px_0px_#000000] hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Visita Sito Web Live</span>
            </a>
          )}
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-black tracking-tight mb-4">
          {activeProject.client}: Sviluppo Sito Web e Piattaforma Digitale
        </h1>

        <p className="text-base sm:text-lg text-zinc-700 leading-relaxed max-w-3xl mb-8">
          {activeProject.description}
        </p>

        {/* Feature Tags */}
        <div className="flex flex-wrap gap-2 pt-4 border-t-2 border-zinc-200">
          {activeProject.tags.map((tag, idx) => (
            <span
              key={idx}
              className="px-3 py-1 bg-zinc-50 border border-black text-xs font-bold text-zinc-800"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>

      {/* Large Showcase Image Preview */}
      <div className="border-2 border-black bg-white shadow-[8px_8px_0px_0px_#1c9cf0] p-4 sm:p-6 mb-12">
        <div className="relative aspect-[16/10] overflow-hidden border-2 border-black bg-zinc-100">
          <Image
            src={activeProject.image}
            alt={`Sito web ${activeProject.client} - Sviluppo in Next.js per ${activeProject.category} a Salerno e online`}
            fill
            unoptimized
            className="object-cover"
          />
        </div>

        {liveUrl && (
          <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 p-4 bg-zinc-50 border-2 border-black">
            <div className="flex items-center gap-3">
              <Zap className="w-5 h-5 text-[#1c9cf0] shrink-0" />
              <div>
                <div className="text-xs font-black uppercase">Sito Web Attivo e Navigabile</div>
                <div className="text-xs text-zinc-600 break-all">{liveUrl}</div>
              </div>
            </div>
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3 bg-black hover:bg-[#1c9cf0] text-white text-xs font-black uppercase tracking-wider border-2 border-black shadow-[3px_3px_0px_0px_#000000] transition-all"
            >
              <span>Apri Pagina</span>
              <ArrowUpRight className="w-4 h-4 stroke-[3]" />
            </a>
          </div>
        )}
      </div>

      {/* Highlights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="p-6 border-2 border-black bg-white shadow-[4px_4px_0px_0px_#000000]">
          <Layers className="w-5 h-5 text-[#1c9cf0] mb-3" />
          <h3 className="text-base font-black uppercase mb-1">Architettura Next.js</h3>
          <p className="text-xs text-zinc-600 leading-relaxed">
            Codice pulito senza plugin pesanti, tempi di caricamento istantanei e responsive design perfetto per smartphone.
          </p>
        </div>

        <div className="p-6 border-2 border-black bg-white shadow-[4px_4px_0px_0px_#000000]">
          <ShieldCheck className="w-5 h-5 text-[#f4212e] mb-3" />
          <h3 className="text-base font-black uppercase mb-1">Manutenzione Inclusa</h3>
          <p className="text-xs text-zinc-600 leading-relaxed">
            Hosting cloud veloce, certificati SSL automatici, backup quotidiani e modifiche mensili comprese nel canone fisso.
          </p>
        </div>

        <div className="p-6 border-2 border-black bg-white shadow-[4px_4px_0px_0px_#000000]">
          <Sparkles className="w-5 h-5 text-[#1c9cf0] mb-3" />
          <h3 className="text-base font-black uppercase mb-1">Zero Anticipo</h3>
          <p className="text-xs text-zinc-600 leading-relaxed">
            Creiamo una bozza reale del sito su misura per te prima che tu debba spendere un solo euro.
          </p>
        </div>
      </div>

      {/* CTA Section */}
      <div className="p-8 sm:p-12 border-2 border-black bg-[#1c9cf0] text-white shadow-[8px_8px_0px_0px_#000000] flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <span className="inline-block px-2.5 py-1 text-xs font-black uppercase bg-black text-white border border-white mb-3">
            ✦ Vuoi un risultato simile?
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            Creiamo la bozza per la tua attività: sito moderno e ultra-veloce
          </h2>
          <p className="text-white/90 text-xs sm:text-sm mt-2 max-w-xl">
            Inviaci logo e qualche foto: ti prepariamo un link privato in 7 giorni senza nessun costo iniziale.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
          <Link
            href={`/richiedi-bozza?settore=${encodeURIComponent(activeProject.category)}`}
            className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-white hover:bg-zinc-100 text-black text-xs font-black uppercase tracking-wider border-2 border-black shadow-[4px_4px_0px_0px_#000000] hover:shadow-[1px_1px_0px_0px_#000000] hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
          >
            <Sparkles className="w-4 h-4" />
            <span>Richiedi Bozza Gratuita</span>
          </Link>

          <Link
            href="/prezzi"
            className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-black hover:bg-zinc-900 text-white text-xs font-black uppercase tracking-wider border-2 border-white shadow-[4px_4px_0px_0px_#000000] transition-all"
          >
            <span>Vedi Tutti i Piani</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
