import Link from "next/link";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-28 border-t-2 border-black bg-white/80 backdrop-blur-md text-black font-sans">
      {/* Neo-Brutalist Top Action Banner */}
      <div className="border-b-2 border-black py-16 sm:py-20 bg-white/70 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-12 border-2 border-black bg-white shadow-[6px_6px_0px_0px_#1c9cf0] flex flex-col lg:flex-row lg:items-end justify-between gap-8">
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
              <a
                href="mailto:info@southdv.studio?subject=Richiesta%20Bozza%20Nuovo%20Sito%20Web"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#1c9cf0] hover:bg-[#1a8cd8] text-white font-mono text-sm font-black uppercase tracking-wider border-2 border-black shadow-[4px_4px_0px_0px_#000000] hover:shadow-[1px_1px_0px_0px_#000000] hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
              >
                <Mail className="w-4 h-4" />
                <span>Richiedi una Bozza</span>
                <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
              </a>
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
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-mono text-xs font-black uppercase tracking-widest text-[#1c9cf0] mb-4">
              Navigazione
            </h4>
            <ul className="space-y-2.5 font-mono text-xs text-zinc-700">
              <li><Link href="/" className="hover:text-[#1c9cf0] transition-colors">Home</Link></li>
              <li><Link href="/#servizi" className="hover:text-[#1c9cf0] transition-colors">Servizi</Link></li>
              <li><Link href="/portfolio" className="hover:text-[#1c9cf0] transition-colors">Portfolio & Demo</Link></li>
              <li><Link href="/prezzi" className="hover:text-[#1c9cf0] transition-colors">Piani & Prezzi</Link></li>
              <li><Link href="/prezzi#faq" className="hover:text-[#1c9cf0] transition-colors">Domande Frequenti</Link></li>
            </ul>
          </div>

          {/* Piani */}
          <div>
            <h4 className="font-mono text-xs font-black uppercase tracking-widest text-[#1c9cf0] mb-4">
              Piani
            </h4>
            <ul className="space-y-2.5 font-mono text-xs text-zinc-700">
              <li><Link href="/prezzi" className="hover:text-black">Vetrina Smart (59,99€)</Link></li>
              <li><Link href="/prezzi" className="hover:text-black">Vetrina Pro (79,99€)</Link></li>
              <li><Link href="/prezzi" className="hover:text-black">E-Commerce (109,99€)</Link></li>
              <li><Link href="/prezzi" className="hover:text-black">Assistenza Dedicata</Link></li>
            </ul>
          </div>

          {/* Contatti */}
          <div>
            <h4 className="font-mono text-xs font-black uppercase tracking-widest text-[#f4212e] mb-4">
              Contatti
            </h4>
            <ul className="space-y-3 font-mono text-xs">
              <li>
                <a
                  href="mailto:info@southdv.studio"
                  className="flex items-center gap-2 text-zinc-700 hover:text-[#1c9cf0] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#1c9cf0]" />
                  <span>info@southdv.studio</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Credits */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500">
          <div>
            © {currentYear} southdv.studio — P.IVA IT00000000000.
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
