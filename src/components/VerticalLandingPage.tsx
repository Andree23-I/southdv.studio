import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Check, MapPin, Sparkles } from "lucide-react";
import { getPricing } from "@/lib/pricing";
import { getProjects } from "@/lib/projects";
import { VERTICAL_LANDINGS, VerticalLandingData } from "@/data/verticalLandings";

export default async function VerticalLandingPage({
  data,
}: {
  data: VerticalLandingData;
}) {
  const [{ pricing }, projects] = await Promise.all([
    getPricing(),
    getProjects(),
  ]);

  const oneTimePlan = pricing.oneTime?.[data.recommendedOneTimeIndex] || pricing.oneTime?.[0];
  const subPlan = pricing.subscription?.[data.recommendedSubIndex] || pricing.subscription?.[0];
  const featuredProjects = projects.filter((p) => p.featuredInHome !== false).slice(0, 2);

  const otherVerticals = Object.values(VERTICAL_LANDINGS).filter(
    (v) => v.slug !== data.slug
  );

  const jsonLd = {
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
            name: "Realizzazione Siti Web Salerno",
            item: "https://southdvstudio.eu/realizzazione-siti-web-salerno",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: data.breadcrumbLabel,
            item: `https://southdvstudio.eu/${data.slug}`,
          },
        ],
      },
      {
        "@type": "Service",
        name: data.serviceName,
        serviceType: data.serviceType,
        provider: {
          "@id": "https://southdvstudio.eu/#organization",
        },
        areaServed: [
          { "@type": "City", name: "Salerno" },
          { "@type": "AdministrativeArea", name: "Provincia di Salerno" },
          { "@type": "AdministrativeArea", name: "Campania" },
        ],
        offers: [
          oneTimePlan && {
            "@type": "Offer",
            name: `${oneTimePlan.name} (Una Tantum)`,
            price: oneTimePlan.price.replace(/[^\d,.]/g, "").replace(".", "").replace(",", "."),
            priceCurrency: "EUR",
            url: `https://southdvstudio.eu/${data.slug}`,
          },
          subPlan && {
            "@type": "Offer",
            name: `${subPlan.name} (Abbonamento Mensile)`,
            price: subPlan.priceMonthly.replace(/[^\d,.]/g, "").replace(".", "").replace(",", "."),
            priceCurrency: "EUR",
            url: `https://southdvstudio.eu/${data.slug}`,
          },
        ].filter(Boolean),
      },
      {
        "@type": "FAQPage",
        mainEntity: data.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a,
          },
        })),
      },
    ],
  };

  return (
    <div className="relative bg-transparent text-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* HERO SECTION */}
      <section className="relative pt-16 pb-20 sm:pt-24 sm:pb-24 border-b-2 border-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-2 font-mono text-xs text-zinc-600"
          >
            <Link href="/" className="hover:text-[#1c9cf0] transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link
              href="/realizzazione-siti-web-salerno"
              className="hover:text-[#1c9cf0] transition-colors"
            >
              Siti Web Salerno
            </Link>
            <span>/</span>
            <span className="font-bold text-black">{data.breadcrumbLabel}</span>
          </nav>

          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 border-2 border-black bg-[#1c9cf0] text-white font-mono text-xs font-black uppercase tracking-wider shadow-[3px_3px_0px_0px_#000000] mb-8">
              <MapPin className="w-3.5 h-3.5" />
              <span>{data.heroBadge}</span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-black tracking-tight leading-[1.08]">
              {data.h1Prefix}
              <span className="bg-[#1c9cf0] text-white px-2 py-0.5 inline-block my-1 border-2 border-black shadow-[4px_4px_0px_0px_#000000]">
                {data.h1Highlight}
              </span>
              {data.h1Suffix}
            </h1>

            <p className="mt-8 text-base sm:text-xl text-zinc-700 font-mono max-w-3xl leading-relaxed">
              {data.subtitle}
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link
                href={`/richiedi-bozza?settore=${encodeURIComponent(data.formSectorParam)}`}
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#1c9cf0] hover:bg-[#1a8cd8] text-white font-mono text-sm font-black uppercase tracking-wider border-2 border-black shadow-[4px_4px_0px_0px_#000000] hover:shadow-[1px_1px_0px_0px_#000000] hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
              >
                <Sparkles className="w-4 h-4" />
                <span>Richiedi Bozza in 24-48h</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </Link>

              <Link
                href="/audit-gratuito"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-black font-mono text-sm font-bold uppercase tracking-wider border-2 border-black shadow-[4px_4px_0px_0px_#000000] hover:shadow-[1px_1px_0px_0px_#000000] hover:translate-x-[3px] hover:translate-y-[3px] hover:bg-zinc-100 transition-all"
              >
                <span>Testa il Tuo Sito Attuale Gratis</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="mt-16 pt-10 border-t-2 border-zinc-200 grid grid-cols-2 md:grid-cols-4 gap-6 font-mono">
            <div className="p-5 border-2 border-black glass-card shadow-[4px_4px_0px_0px_#000000]">
              <div className="text-3xl sm:text-4xl font-black text-black">24-48h</div>
              <div className="text-xs text-[#1c9cf0] mt-1 font-bold uppercase tracking-wider">
                Bozza Funzionante
              </div>
            </div>
            <div className="p-5 border-2 border-black glass-card shadow-[4px_4px_0px_0px_#000000]">
              <div className="text-3xl sm:text-4xl font-black text-black">7 Giorni</div>
              <div className="text-xs text-[#1c9cf0] mt-1 font-bold uppercase tracking-wider">
                Consegna Online
              </div>
            </div>
            <div className="p-5 border-2 border-black glass-card shadow-[4px_4px_0px_0px_#000000]">
              <div className="text-3xl sm:text-4xl font-black text-black">0€</div>
              <div className="text-xs text-[#1c9cf0] mt-1 font-bold uppercase tracking-wider">
                Anticipo Iniziale
              </div>
            </div>
            <div className="p-5 border-2 border-black glass-card shadow-[4px_4px_0px_0px_#000000]">
              <div className="text-3xl sm:text-4xl font-black text-black">
                {data.fourthMetricValue}
              </div>
              <div className="text-xs text-zinc-600 mt-1 font-bold uppercase tracking-wider">
                {data.fourthMetricLabel}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PAIN POINTS & SOLUZIONE */}
      <section className="py-20 sm:py-24 border-b-2 border-black glass-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <span className="inline-block px-2.5 py-1 text-xs font-mono font-black uppercase bg-[#1c9cf0] text-white border border-black shadow-[2px_2px_0px_0px_#000000]">
              {data.problemsBadge}
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-black tracking-tight mt-3">
              {data.problemsH2}
            </h2>
            <p className="mt-4 text-sm sm:text-base text-zinc-700 font-mono leading-relaxed">
              {data.problemsIntro}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {data.painPoints.map((item) => (
              <div
                key={item.num}
                className="p-8 border-2 border-black glass-card shadow-[6px_6px_0px_0px_#000000] hover:shadow-[8px_8px_0px_0px_#1c9cf0] transition-all"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-sm font-bold text-zinc-400">
                    /{item.num}
                  </span>
                  <span className="px-2.5 py-0.5 text-[10px] font-mono font-black uppercase bg-[#1c9cf0] text-white border border-black shadow-[2px_2px_0px_0px_#000000]">
                    {item.badge}
                  </span>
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

      {/* COMPARISON TABLE */}
      <section className="py-20 sm:py-24 border-b-2 border-black">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <span className="inline-block px-2.5 py-1 text-xs font-mono font-black uppercase bg-[#1c9cf0] text-white border border-black shadow-[2px_2px_0px_0px_#000000]">
              {data.comparisonBadge}
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-black tracking-tight mt-3">
              {data.comparisonH2}
            </h2>
          </div>

          <div className="overflow-x-auto border-2 border-black glass-card shadow-[6px_6px_0px_0px_#000000]">
            <table className="w-full text-left border-collapse font-mono text-xs sm:text-sm">
              <thead>
                <tr className="border-b-2 border-black bg-black text-white">
                  <th className="p-4 font-black uppercase">Aspetto</th>
                  <th className="p-4 font-black uppercase text-zinc-300">
                    {data.comparisonTraditionalHeader}
                  </th>
                  <th className="p-4 font-black uppercase bg-[#1c9cf0] text-white">
                    {data.comparisonSouthdvHeader}
                  </th>
                </tr>
              </thead>
              <tbody>
                {data.comparisonRows.map((row, idx) => (
                  <tr
                    key={idx}
                    className="border-b border-zinc-200 last:border-b-0"
                  >
                    <td className="p-4 font-black text-black">{row.feature}</td>
                    <td className="p-4 text-zinc-600">{row.traditional}</td>
                    <td className="p-4 font-bold text-black bg-[#1c9cf0]/5">
                      {row.southdv}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* PIANI CONSIGLIATI */}
      <section className="py-20 sm:py-24 border-b-2 border-black glass-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-3xl">
              <span className="inline-block px-2.5 py-1 text-xs font-mono font-black uppercase bg-[#1c9cf0] text-white border border-black shadow-[2px_2px_0px_0px_#000000]">
                {data.pricingBadge}
              </span>
              <h2 className="text-3xl sm:text-5xl font-black text-black tracking-tight mt-3">
                {data.pricingH2}
              </h2>
              <p className="mt-4 text-sm sm:text-base text-zinc-700 font-mono leading-relaxed">
                {data.pricingIntro}
              </p>
            </div>
            <Link
              href="/prezzi"
              className="inline-flex items-center gap-2 text-sm font-mono font-bold text-black hover:text-[#1c9cf0] transition-colors shrink-0"
            >
              <span>Vedi tutti i 6 piani nel listino</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl">
            {oneTimePlan && (
              <div className="p-8 border-2 border-black glass-card shadow-[6px_6px_0px_0px_#000000] flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs font-black uppercase text-zinc-500">
                      Formula Una Tantum
                    </span>
                    <span className="px-2.5 py-0.5 text-[10px] font-mono font-black uppercase bg-black text-white border border-black">
                      Codice 100% Tuo
                    </span>
                  </div>
                  <h3 className="text-2xl font-black text-black mb-2">
                    {oneTimePlan.name}
                  </h3>
                  <div className="flex items-baseline gap-1.5 font-mono mb-4 py-3 border-y-2 border-zinc-200">
                    <span className="text-4xl font-black text-black">
                      {oneTimePlan.price}
                    </span>
                    <span className="text-xs text-zinc-500">una tantum</span>
                  </div>
                  <p className="text-sm text-zinc-700 font-mono leading-relaxed mb-6">
                    {oneTimePlan.description}
                  </p>
                  <ul className="space-y-2.5 text-xs text-zinc-700 font-mono mb-8 border-t-2 border-zinc-200 pt-4">
                    {(oneTimePlan.features || []).map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#1c9cf0] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/richiedi-bozza?settore=${encodeURIComponent(data.formSectorParam)}`}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 bg-black text-white hover:bg-[#1c9cf0] font-mono text-xs font-black uppercase tracking-wider border-2 border-black shadow-[3px_3px_0px_0px_#000000] transition-all"
                >
                  <span>Richiedi Bozza {oneTimePlan.name}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                </Link>
              </div>
            )}

            {subPlan && (
              <div className="p-8 border-2 border-black glass-card shadow-[6px_6px_0px_0px_#1c9cf0] flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs font-black uppercase text-[#1c9cf0]">
                      Formula Abbonamento
                    </span>
                    <span className="px-2.5 py-0.5 text-[10px] font-mono font-black uppercase bg-[#1c9cf0] text-white border border-black shadow-[2px_2px_0px_0px_#000000]">
                      Zero Anticipo
                    </span>
                  </div>
                  <h3 className="text-2xl font-black text-black mb-2">
                    {subPlan.name}
                  </h3>
                  <div className="flex items-baseline gap-1.5 font-mono mb-4 py-3 border-y-2 border-zinc-200">
                    <span className="text-4xl font-black text-black">
                      {subPlan.priceMonthly}
                    </span>
                    <span className="text-xs text-zinc-500">
                      / al mese ({subPlan.priceYearly} annuale)
                    </span>
                  </div>
                  <p className="text-sm text-zinc-700 font-mono leading-relaxed mb-6">
                    {subPlan.description}
                  </p>
                  <ul className="space-y-2.5 text-xs text-zinc-700 font-mono mb-8 border-t-2 border-zinc-200 pt-4">
                    {(subPlan.features || []).map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#1c9cf0] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/richiedi-bozza?settore=${encodeURIComponent(data.formSectorParam)}`}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 bg-[#1c9cf0] text-white hover:bg-[#1a8cd8] font-mono text-xs font-black uppercase tracking-wider border-2 border-black shadow-[3px_3px_0px_0px_#000000] transition-all"
                >
                  <span>Richiedi Bozza {subPlan.name}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CASI STUDIO REALI */}
      {featuredProjects.length > 0 && (
        <section className="py-20 sm:py-24 border-b-2 border-black">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <span className="inline-block px-2.5 py-1 text-xs font-mono font-black uppercase bg-[#f4212e] text-white border border-black shadow-[2px_2px_0px_0px_#000000]">
                  ✦ Casi Studio
                </span>
                <h2 className="text-3xl sm:text-4xl font-black text-black tracking-tight mt-3">
                  Siti web già online realizzati da southdv.studio
                </h2>
              </div>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 text-sm font-mono font-bold text-black hover:text-[#1c9cf0] transition-colors"
              >
                <span>Apri il portfolio completo</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {featuredProjects.map((project) => {
                const projectUrl = project.link || `/portfolio/${project.id}`;
                const isExternal = projectUrl.startsWith("http");

                return (
                  <div
                    key={project.id}
                    className="border-2 border-black glass-card overflow-hidden shadow-[6px_6px_0px_0px_#000000] flex flex-col justify-between"
                  >
                    <div>
                      <a
                        href={projectUrl}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        className="block relative aspect-[16/9] overflow-hidden bg-zinc-100 border-b-2 border-black"
                      >
                        <Image
                          src={project.image}
                          alt={`Sito web ${project.client} - ${project.category} sviluppato da southdv.studio`}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          unoptimized
                          className="object-cover"
                        />
                      </a>
                      <div className="p-6">
                        <span className="inline-block font-mono text-[10px] font-black uppercase px-2 py-0.5 bg-[#1c9cf0] text-white border border-black mb-2">
                          {project.category}
                        </span>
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
                        className="inline-flex items-center gap-2 text-xs font-mono font-black uppercase text-black hover:text-[#1c9cf0]"
                      >
                        <span>{isExternal ? `Visita ${project.client}` : "Dettagli progetto"}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* FAQ + ALTRI SETTORI + CTA */}
      <section className="py-20 sm:py-24 glass-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <span className="inline-block px-2.5 py-1 text-xs font-mono font-black uppercase bg-[#1c9cf0] text-white border border-black shadow-[2px_2px_0px_0px_#000000]">
              ✦ Domande Frequenti
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-black tracking-tight mt-3">
              FAQ — {data.breadcrumbLabel}
            </h2>
          </div>

          <div className="space-y-6">
            {data.faqs.map((faq, idx) => (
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

          {/* Hub & Spoke internal links */}
          <div className="mt-14 pt-10 border-t-2 border-zinc-200">
            <h2 className="text-lg font-black text-black font-mono uppercase mb-4">
              Altre soluzioni locali a Salerno
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
              <Link
                href="/realizzazione-siti-web-salerno"
                className="p-4 border-2 border-black glass-card hover:shadow-[4px_4px_0px_0px_#1c9cf0] transition-all font-bold flex items-center justify-between"
              >
                <span>Realizzazione Siti Web Salerno</span>
                <ArrowUpRight className="w-4 h-4 text-[#1c9cf0] shrink-0" />
              </Link>
              {otherVerticals.map((v) => (
                <Link
                  key={v.slug}
                  href={`/${v.slug}`}
                  className="p-4 border-2 border-black glass-card hover:shadow-[4px_4px_0px_0px_#1c9cf0] transition-all font-bold flex items-center justify-between"
                >
                  <span>{v.breadcrumbLabel}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#1c9cf0] shrink-0" />
                </Link>
              ))}
            </div>
          </div>

          {/* CTA Finale */}
          <div className="mt-14 p-8 border-2 border-black glass-card shadow-[6px_6px_0px_0px_#1c9cf0] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-black text-black">{data.ctaTitle}</h2>
              <p className="mt-2 text-xs sm:text-sm text-zinc-700 font-mono leading-relaxed">
                {data.ctaSubtitle}
              </p>
            </div>
            <Link
              href={`/richiedi-bozza?settore=${encodeURIComponent(data.formSectorParam)}`}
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
