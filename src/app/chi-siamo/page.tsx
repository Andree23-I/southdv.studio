import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin, Sparkles, Clock, ShieldCheck, Code2, Globe } from "lucide-react";

export const metadata: Metadata = {
  title: "Chi Siamo | Andrea Iacolare — Dev | southdv.studio",
  description:
    "Conosci Andrea Iacolare, developer di southdv.studio a Salerno. Parli direttamente con chi progetta e sviluppa il tuo sito web: bozza in 24-48 ore lavorative, sito completo in 7 giorni.",
  alternates: {
    canonical: "/chi-siamo",
  },
  openGraph: {
    type: "website",
    locale: "it_IT",
    url: "https://southdvstudio.eu/chi-siamo",
    siteName: "southdv.studio",
    title: "Chi Siamo | Andrea Iacolare — Dev | southdv.studio",
    description:
      "Studio indipendente di sviluppo web a Salerno guidato da Andrea Iacolare (Dev). Contatto diretto, zero anticipo, bozza in 24-48 ore lavorative.",
    images: [
      {
        url: "/images/hero_showcase_devices.jpg",
        width: 1200,
        height: 630,
        alt: "southdv.studio — Andrea Iacolare Dev",
      },
    ],
  },
};

const jsonLdAbout = {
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
          name: "Chi Siamo",
          item: "https://southdvstudio.eu/chi-siamo",
        },
      ],
    },
    {
      "@type": "AboutPage",
      name: "Chi Siamo — southdv.studio",
      url: "https://southdvstudio.eu/chi-siamo",
      mainEntity: {
        "@type": "Person",
        name: "Andrea Iacolare",
        jobTitle: "Developer",
        url: "https://andreaiacolare.eu",
        worksFor: {
          "@id": "https://southdvstudio.eu/#organization",
        },
      },
    },
  ],
};

const principles = [
  {
    icon: Code2,
    title: "Parli direttamente con chi sviluppa",
    desc: "Nessun filtro commerciale o passaggi tra più reparti: dalla prima idea alla pubblicazione ti interfacci direttamente con Andrea Iacolare.",
  },
  {
    icon: Clock,
    title: "Tempi chiari fin dall'inizio",
    desc: "Bozza navigabile entro 24-48 ore lavorative senza anticipo. Dopo la tua approvazione, il sito completo va online entro 7 giorni.",
  },
  {
    icon: ShieldCheck,
    title: "Nessuna sorpresa su costi e condizioni",
    desc: "Listino pubblico, differenza chiara tra acquisto una tantum e abbonamento, e limiti di assistenza spiegati prima di iniziare.",
  },
];

export default function ChiSiamoPage() {
  return (
    <div className="pt-20 pb-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-transparent text-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdAbout) }}
      />

      {/* Header */}
      <div className="max-w-3xl mb-14">
        <span className="inline-block px-2.5 py-1 text-xs font-mono font-black uppercase bg-[#1c9cf0] text-white border border-black shadow-[2px_2px_0px_0px_#000000]">
          ✦ Chi Siamo
        </span>
        <h1 className="text-4xl sm:text-6xl font-black text-black tracking-tight mt-3 leading-[1.08]">
          Chi c&apos;è dietro southdv<span className="text-[#1c9cf0]">.studio</span>
        </h1>
        <p className="mt-5 text-zinc-700 font-mono text-sm sm:text-base leading-relaxed">
          southdv.studio è uno studio indipendente di sviluppo web con sede a Salerno, fondato e seguito direttamente da <strong>Andrea Iacolare</strong>. Aiutiamo attività locali, ristoranti, studi professionali e negozi a presentarsi online in modo chiaro, leggibile da smartphone e senza costi nascosti.
        </p>
      </div>

      {/* Founder Card */}
      <div className="p-8 sm:p-12 border-2 border-black bg-white shadow-[8px_8px_0px_0px_#1c9cf0] mb-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="space-y-4 max-w-2xl">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-bold text-zinc-600">
            <MapPin className="w-4 h-4 text-[#1c9cf0]" />
            <span>Salerno, Campania — Italia</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-black tracking-tight">
            Andrea Iacolare <span className="text-[#1c9cf0]">— Dev</span>
          </h2>
          <p className="text-sm sm:text-base text-zinc-700 font-mono leading-relaxed">
            Sviluppatore web. Progetto e realizzo siti vetrina ed e-commerce moderni partendo dalle esigenze concrete del cliente: chiarezza su telefono, facilità di contatto e tempi certi di consegna.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0 lg:min-w-[260px]">
          <Link
            href="/richiedi-bozza"
            className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#1c9cf0] hover:bg-[#1a8cd8] text-white font-mono text-xs font-black uppercase tracking-wider border-2 border-black shadow-[4px_4px_0px_0px_#000000] hover:shadow-[1px_1px_0px_0px_#000000] hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
          >
            <Sparkles className="w-4 h-4" />
            <span>Richiedi Bozza Gratuita</span>
          </Link>
          <a
            href="https://andreaiacolare.eu"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-between gap-4 px-5 py-3.5 bg-white hover:bg-zinc-50 text-black border-2 border-black shadow-[4px_4px_0px_0px_#000000] hover:shadow-[1px_1px_0px_0px_#1c9cf0] hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
          >
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-[#1c9cf0]/15 border border-[#1c9cf0] text-[#1c9cf0] flex items-center justify-center shrink-0">
                <Globe className="w-4 h-4" />
              </span>
              <div className="text-left leading-tight">
                <span className="block text-xs font-black tracking-tight">Vedi il portfolio</span>
                <span className="block text-[11px] font-mono text-zinc-500">andreaiacolare.eu</span>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-[#1c9cf0] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
          </a>
        </div>
      </div>

      {/* How we work principles */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {principles.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="p-8 border-2 border-black glass-card shadow-[5px_5px_0px_0px_#000000]"
            >
              <div className="w-11 h-11 bg-[#1c9cf0] text-white border-2 border-black flex items-center justify-center mb-5 shadow-[2px_2px_0px_0px_#000000]">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-black text-black mb-3">{item.title}</h3>
              <p className="text-xs sm:text-sm text-zinc-700 font-mono leading-relaxed">
                {item.desc}
              </p>
            </div>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <div className="p-8 sm:p-10 border-2 border-black bg-zinc-50 shadow-[6px_6px_0px_0px_#000000] flex flex-col sm:flex-row sm:items-center justify-between gap-6 font-mono">
        <div>
          <h2 className="text-2xl font-black text-black">
            Vuoi vedere prima un esempio concreto per la tua attività?
          </h2>
          <p className="text-xs sm:text-sm text-zinc-700 mt-2 max-w-xl leading-relaxed">
            Raccontami la tua attività: preparo una bozza navigabile in 24-48 ore lavorative senza anticipo, oppure guarda prima i lavori pubblicati.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 shrink-0">
          <Link
            href="/portfolio"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-white hover:bg-zinc-100 text-black text-xs font-bold uppercase tracking-wider border-2 border-black transition-all"
          >
            <span>Vedi Portfolio</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/richiedi-bozza"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#1c9cf0] hover:bg-[#1a8cd8] text-white text-xs font-black uppercase tracking-wider border-2 border-black shadow-[3px_3px_0px_0px_#000000] transition-all"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Inizia Senza Anticipo</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
