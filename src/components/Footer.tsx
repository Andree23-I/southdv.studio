"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Instagram, MapPin, Sparkles } from "lucide-react";
import { DEFAULT_PRICING, PricingConfig } from "@/lib/pricingTypes";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [pricing, setPricing] = useState<PricingConfig>(DEFAULT_PRICING);

  useEffect(() => {
    let mounted = true;

    const loadPricing = () => {
      fetch("/api/pricing", { cache: "no-store" })
        .then((res) => res.json())
        .then((data) => {
          if (mounted && data?.pricing) {
            setPricing(data.pricing);
          }
        })
        .catch(() => {});
    };

    loadPricing();

    const onPricingUpdated = (ev: Event) => {
      const detail = (ev as CustomEvent<PricingConfig>).detail;
      if (mounted && detail) {
        setPricing(detail);
      }
    };

    window.addEventListener("southdv-pricing-updated", onPricingUpdated);
    return () => {
      mounted = false;
      window.removeEventListener("southdv-pricing-updated", onPricingUpdated);
    };
  }, []);

  const oneTimeStarting = pricing.oneTime?.[0]?.price || "299,99€";
  const subSmart = pricing.subscription?.[0] || { name: "Vetrina Smart", priceMonthly: "29,99€" };
  const subPro = pricing.subscription?.[1] || { name: "Vetrina Pro", priceMonthly: "49,99€" };
  const subStore = pricing.subscription?.[2] || { name: "E-Commerce", priceMonthly: "89,99€" };

  return (
    <footer className="mt-28 border-t-2 border-black glass-surface text-black font-sans">
      {/* Neo-Brutalist Top Action Banner */}
      <div className="border-b-2 border-black py-16 sm:py-20 glass-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-12 border-2 border-black glass-card shadow-[6px_6px_0px_0px_#1c9cf0] flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl space-y-4">
              <span className="inline-block px-2.5 py-1 text-xs font-mono font-black uppercase bg-[#1c9cf0] text-white border border-black shadow-[2px_2px_0px_0px_#000000]">
                ✦ Inizia un Progetto
              </span>
              <h2 className="text-3xl sm:text-5xl font-black text-black tracking-tight leading-tight">
                Vuoi un sito web che converte davvero?
              </h2>
              <p className="text-sm sm:text-base text-zinc-700 font-mono leading-relaxed">
                Nessun costo iniziale. Prepariamo una bozza completa e
                funzionante prima di qualsiasi pagamento.
              </p>
            </div>

            <div className="shrink-0">
              <Link
                href="/richiedi-bozza"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#1c9cf0] hover:bg-[#1a8cd8] text-white font-mono text-sm font-black uppercase tracking-wider border-2 border-black shadow-[4px_4px_0px_0px_#000000] hover:shadow-[1px_1px_0px_0px_#000000] hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
              >
                <Sparkles className="w-4 h-4" />
                <span>Richiedi una Bozza</span>
                <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b-2 border-zinc-200">
          {/* Agency Presentation */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2">
              <span className="font-mono text-xl font-black text-black tracking-tight">
                southdv<span className="text-[#1c9cf0]">.studio</span>
              </span>
            </Link>

            <p className="text-sm text-zinc-600 max-w-sm font-mono leading-relaxed">
              Studio indipendente di sviluppo web a Salerno. Siti web veloci ed
              e-commerce con formula ad abbonamento tutto compreso e zero anticipo.
            </p>

            <div className="pt-2 flex items-center gap-2 font-mono text-xs text-zinc-600">
              <MapPin className="w-4 h-4 text-[#1c9cf0] shrink-0" />
              <span>Salerno, Campania — Lavoriamo in tutta Italia</span>
            </div>

            <div className="font-mono text-xs text-zinc-700">
              Sviluppo a cura di{" "}
              <a
                href="https://andreaiacolare.eu"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-black hover:text-[#1c9cf0] underline underline-offset-2 transition-colors"
              >
                Andrea Iacolare (Dev)
              </a>
            </div>

            <div className="pt-2">
              <a
                href="https://www.instagram.com/southdvstudio"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden inline-flex items-center gap-2 px-3.5 py-2 bg-white text-black hover:text-white font-mono text-xs font-black border-2 border-black shadow-[3px_3px_0px_0px_#000000] hover:shadow-[1px_1px_0px_0px_#000000] hover:translate-x-[2px] hover:translate-y-[2px] transition-all duration-200"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                />
                <Instagram className="w-4 h-4 shrink-0 relative z-10" />
                <span className="relative z-10">@southdvstudio</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0 relative z-10" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-mono text-xs font-black uppercase tracking-widest text-[#1c9cf0] mb-4">
              Navigazione
            </h4>
            <ul className="space-y-2.5 font-mono text-xs text-zinc-700">
              <li><Link href="/" className="hover:text-[#1c9cf0] transition-colors">Home Studio Web</Link></li>
              <li><Link href="/realizzazione-siti-web-salerno" className="hover:text-[#1c9cf0] transition-colors">Siti Web Salerno</Link></li>
              <li><Link href="/siti-web-ristoranti-salerno" className="hover:text-[#1c9cf0] transition-colors">Siti Web Ristoranti</Link></li>
              <li><Link href="/siti-web-studi-professionali-salerno" className="hover:text-[#1c9cf0] transition-colors">Siti Web Studi Professionali</Link></li>
              <li><Link href="/ecommerce-salerno" className="hover:text-[#1c9cf0] transition-colors">E-Commerce Salerno</Link></li>
              <li><Link href="/audit-gratuito" className="text-[#1c9cf0] font-black hover:underline transition-colors">✦ Test Velocità Gratuito</Link></li>
              <li><Link href="/#servizi" className="hover:text-[#1c9cf0] transition-colors">Piani e Servizi Web</Link></li>
              <li><Link href="/portfolio" className="hover:text-[#1c9cf0] transition-colors">Portfolio Siti Web</Link></li>
              <li><Link href="/chi-siamo" className="hover:text-[#1c9cf0] transition-colors">Chi Siamo</Link></li>
              <li><Link href="/prezzi" className="hover:text-[#1c9cf0] transition-colors">Listino Prezzi</Link></li>
              <li><Link href="/prezzi#faq" className="hover:text-[#1c9cf0] transition-colors">Domande Frequenti (FAQ)</Link></li>
            </ul>
          </div>

          {/* Piani */}
          <div>
            <h4 className="font-mono text-xs font-black uppercase tracking-widest text-[#1c9cf0] mb-4">
              Piani
            </h4>
            <ul className="space-y-2.5 font-mono text-xs text-zinc-700">
              <li>
                <Link href="/prezzi" className="hover:text-black font-bold text-black">
                  ✦ Una Tantum (da {oneTimeStarting})
                </Link>
              </li>
              <li>
                <Link href="/prezzi" className="hover:text-black">
                  {subSmart.name} ({subSmart.priceMonthly})
                </Link>
              </li>
              <li>
                <Link href="/prezzi" className="hover:text-black">
                  {subPro.name} ({subPro.priceMonthly})
                </Link>
              </li>
              <li>
                <Link href="/prezzi" className="hover:text-black">
                  {subStore.name} ({subStore.priceMonthly})
                </Link>
              </li>
            </ul>
          </div>

          {/* Richiesta Bozza */}
          <div>
            <h4 className="font-mono text-xs font-black uppercase tracking-widest text-[#1c9cf0] mb-4">
              Preventivo
            </h4>
            <ul className="space-y-3 font-mono text-xs">
              <li>
                <Link
                  href="/richiedi-bozza"
                  className="inline-flex items-center gap-1.5 text-zinc-800 hover:text-[#1c9cf0] font-bold transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#1c9cf0]" />
                  <span>Richiedi Bozza Online</span>
                </Link>
              </li>
              <li>
                <span className="text-[11px] text-zinc-500 block leading-relaxed">
                  Bozza reale in 24-48 ore lavorative · Consegna online in 7 giorni dall&apos;approvazione.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Credits */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500">
          <div>
            © {currentYear} southdv.studio. Tutti i diritti riservati.
          </div>
          <div className="flex items-center gap-6">
            <div className="inline-flex items-center">
              <Link href="/privacy-policy" className="hover:text-black">Privacy</Link>
              {/* Tasto invisibile per accesso segreto al pannello admin */}
              <Link
                href="/admin/login"
                aria-label="Portale Riservato"
                title=""
                tabIndex={-1}
                className="inline-block w-3.5 h-3.5 opacity-0 cursor-default select-none ml-1 rounded-full"
              />
            </div>
            <Link href="/cookie-policy" className="hover:text-black">Cookie</Link>
            <Link href="/termini" className="hover:text-black">Termini</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
