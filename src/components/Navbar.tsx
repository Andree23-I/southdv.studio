"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  Layers,
  Zap,
  Briefcase,
  Tag,
  ArrowUpRight,
  Mail,
  Sparkles,
} from "lucide-react";

const navItems = [
  { id: "home", label: "Home", href: "/", icon: Home },
  { id: "servizi", label: "Servizi", href: "/#servizi", icon: Layers },
  { id: "processo", label: "Processo", href: "/#processo", icon: Zap },
  { id: "portfolio", label: "Portfolio", href: "/portfolio", icon: Briefcase },
  { id: "prezzi", label: "Prezzi", href: "/prezzi", icon: Tag },
];

export default function Navbar() {
  const pathname = usePathname();
  const [activeTab, setActiveTab] = useState<string>("home");
  const [hoveredTab, setHoveredTab] = useState<string | null>(null);

  const contactUrl =
    "mailto:info@southdv.studio?subject=Richiesta%20Bozza%20Sito%20Web%20-%20southdv.studio";

  // Scroll and route-aware active section detection
  useEffect(() => {
    if (pathname === "/portfolio") {
      setActiveTab("portfolio");
      return;
    }
    if (pathname === "/prezzi") {
      setActiveTab("prezzi");
      return;
    }

    if (pathname === "/") {
      const handleScrollOrHash = () => {
        const hash = window.location.hash;
        if (hash === "#servizi") {
          setActiveTab("servizi");
          return;
        }
        if (hash === "#processo") {
          setActiveTab("processo");
          return;
        }

        const scrollY = window.scrollY;
        const offset = 220;

        const serviziEl = document.getElementById("servizi");
        const processoEl = document.getElementById("processo");

        const serviziTop = serviziEl ? serviziEl.offsetTop - offset : 800;
        const processoTop = processoEl ? processoEl.offsetTop - offset : 1800;

        if (scrollY >= processoTop) {
          setActiveTab("processo");
        } else if (scrollY >= serviziTop) {
          setActiveTab("servizi");
        } else {
          setActiveTab("home");
        }
      };

      handleScrollOrHash();
      window.addEventListener("scroll", handleScrollOrHash, { passive: true });
      window.addEventListener("hashchange", handleScrollOrHash);

      return () => {
        window.removeEventListener("scroll", handleScrollOrHash);
        window.removeEventListener("hashchange", handleScrollOrHash);
      };
    }
  }, [pathname]);

  return (
    <>
      {/* =========================================================================
          DESKTOP HEADER & BRAND BAR
         ========================================================================= */}
      <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-xl border-b-2 border-black py-3.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo & Agency Badge */}
          <Link
            href="/"
            onClick={() => setActiveTab("home")}
            className="flex items-center gap-3 group shrink-0"
          >
            <span className="font-mono text-lg font-black tracking-tight text-black group-hover:text-[#1c9cf0] transition-colors">
              southdv<span className="text-[#1c9cf0]">.studio</span>
            </span>
            <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-mono font-bold uppercase bg-[#1c9cf0] text-white border border-black shadow-[2px_2px_0px_0px_#000000]">
              Salerno · IT
            </span>
          </Link>

          {/* =========================================================================
              21ST.DEV ANIMATED PILL NAVIGATION BAR (@ARUNACHALAM STYLE)
             ========================================================================= */}
          <nav className="hidden md:flex items-center p-1.5 rounded-full border-2 border-black bg-white shadow-[4px_4px_0px_0px_#000000]">
            <div className="flex items-center gap-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;

                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => setActiveTab(item.id)}
                    onMouseEnter={() => setHoveredTab(item.id)}
                    onMouseLeave={() => setHoveredTab(null)}
                    className="relative flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold tracking-wider transition-colors outline-none select-none"
                  >
                    {/* Active Pill Animation by Arunachalam */}
                    {isActive && (
                      <motion.div
                        layoutId="active-nav-indicator"
                        className="absolute inset-0 bg-[#1c9cf0] border-2 border-black rounded-full shadow-[2px_2px_0px_0px_#000000]"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 30,
                        }}
                      />
                    )}

                    {/* Hover Glow Pill */}
                    {!isActive && hoveredTab === item.id && (
                      <motion.div
                        layoutId="hover-nav-indicator"
                        className="absolute inset-0 bg-zinc-100 rounded-full"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 30,
                        }}
                      />
                    )}

                    {/* Icon */}
                    <span
                      className={`relative z-10 transition-colors ${
                        isActive
                          ? "text-white"
                          : "text-zinc-600 hover:text-black"
                      }`}
                    >
                      <Icon className="w-4 h-4 stroke-[2.2]" />
                    </span>

                    {/* Animated In-Out Label */}
                    <AnimatePresence initial={false}>
                      {(isActive || hoveredTab === item.id) && (
                        <motion.span
                          initial={{ opacity: 0, width: 0 }}
                          animate={{ opacity: 1, width: "auto" }}
                          exit={{ opacity: 0, width: 0 }}
                          transition={{
                            type: "spring",
                            stiffness: 450,
                            damping: 32,
                          }}
                          className={`relative z-10 overflow-hidden whitespace-nowrap uppercase text-[11px] font-black ${
                            isActive ? "text-white" : "text-black"
                          }`}
                        >
                          {item.label}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </Link>
                );
              })}
            </div>
          </nav>

          {/* Right Action Button */}
          <div className="flex items-center gap-3">
            <a
              href={contactUrl}
              className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 bg-[#1c9cf0] hover:bg-[#1a8cd8] text-white font-mono text-xs font-black uppercase tracking-wider border-2 border-black shadow-[3px_3px_0px_0px_#000000] hover:shadow-[1px_1px_0px_0px_#000000] hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
            >
              <Mail className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Richiedi Bozza</span>
              <span className="sm:hidden">Contatti</span>
              <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
            </a>
          </div>
        </div>
      </header>

      {/* =========================================================================
          WASIFGEE0012 SOCIAL-LINKS INSPIRED MOBILE LATERAL FLOATING DOCK
         ========================================================================= */}
      <div className="md:hidden fixed right-3 sm:right-4 top-1/2 -translate-y-1/2 z-50 pointer-events-none">
        <nav className="pointer-events-auto flex flex-col items-center gap-1.5 p-1.5 rounded-2xl border-2 border-black bg-white/95 backdrop-blur-2xl shadow-[5px_5px_0px_0px_#000000]">
          {/* Navigation Links with Floating Lateral Tooltip Badges */}
          <div className="flex flex-col items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              return (
                <div key={item.id} className="relative flex items-center">
                  {/* Floating Tooltip to the Left with Pointer Arrow (Wasifgee0012 style) */}
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, x: 12, scale: 0.8 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: 12, scale: 0.8 }}
                        transition={{
                          type: "spring",
                          stiffness: 500,
                          damping: 28,
                        }}
                        className="absolute right-full mr-2.5 top-1/2 -translate-y-1/2 pointer-events-none z-30 flex items-center"
                      >
                        <div className="px-2.5 py-1 bg-black text-white font-mono text-[10px] font-black uppercase tracking-wider border border-black shadow-[2px_2px_0px_0px_#1c9cf0] whitespace-nowrap rounded-md">
                          {item.label}
                        </div>
                        {/* Rightward Arrow pointing to the active icon */}
                        <div className="w-0 h-0 border-y-4 border-y-transparent border-l-4 border-l-black -ml-[1px]" />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Squircle Icon Button */}
                  <Link
                    href={item.href}
                    onClick={() => setActiveTab(item.id)}
                    className="relative block"
                  >
                    <motion.div
                      whileHover={{ scale: 1.12, x: -2 }}
                      whileTap={{ scale: 0.88, x: 1 }}
                      transition={{ type: "spring", stiffness: 450, damping: 25 }}
                      className={`relative flex items-center justify-center w-10 h-10 rounded-xl border-2 transition-all ${
                        isActive
                          ? "bg-[#1c9cf0] border-black text-white shadow-[2px_2px_0px_0px_#000000]"
                          : "bg-zinc-50 hover:bg-zinc-100 border-black/80 text-zinc-700 shadow-[1px_1px_0px_0px_#000000]"
                      }`}
                    >
                      <Icon className="w-4 h-4 stroke-[2.3]" />
                    </motion.div>
                  </Link>
                </div>
              );
            })}
          </div>

          {/* Horizontal Divider */}
          <div className="w-5 h-[2px] bg-black/20 my-0.5 rounded-full" />

          {/* Quick Action CTA Button (Bozza) */}
          <div className="relative flex items-center">
            <motion.a
              href={contactUrl}
              whileHover={{ scale: 1.12, x: -2 }}
              whileTap={{ scale: 0.88 }}
              className="flex items-center justify-center w-10 h-10 rounded-xl bg-black hover:bg-[#1c9cf0] text-white border-2 border-black shadow-[2px_2px_0px_0px_#1c9cf0] transition-all"
              title="Richiedi Bozza Gratuita"
            >
              <Sparkles className="w-4 h-4 text-amber-400 fill-amber-400 animate-pulse" />
            </motion.a>
          </div>
        </nav>
      </div>
    </>
  );
}
