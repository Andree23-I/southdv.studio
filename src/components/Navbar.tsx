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
          MOBILE FLOATING BOTTOM NAV BAR (@ARUNACHALAM SIGNATURE MOBILE BAR)
         ========================================================================= */}
      <div className="md:hidden fixed bottom-5 left-1/2 -translate-x-1/2 z-50 max-w-[95%]">
        <nav className="flex items-center p-1.5 rounded-full border-2 border-black bg-white/95 backdrop-blur-2xl shadow-[6px_6px_0px_0px_#000000]">
          <div className="flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setActiveTab(item.id)}
                  className="relative flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-mono font-bold tracking-wider outline-none select-none"
                >
                  {/* Active Indicator on Mobile */}
                  {isActive && (
                    <motion.div
                      layoutId="active-mobile-indicator"
                      className="absolute inset-0 bg-[#1c9cf0] border-2 border-black rounded-full shadow-[2px_2px_0px_0px_#000000]"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 30,
                      }}
                    />
                  )}

                  <span
                    className={`relative z-10 transition-colors ${
                      isActive ? "text-white" : "text-zinc-600"
                    }`}
                  >
                    <Icon className="w-4 h-4 stroke-[2.2]" />
                  </span>

                  {/* Dynamic label expansion */}
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.span
                        initial={{ opacity: 0, width: 0 }}
                        animate={{ opacity: 1, width: "auto" }}
                        exit={{ opacity: 0, width: 0 }}
                        transition={{
                          type: "spring",
                          stiffness: 450,
                          damping: 32,
                        }}
                        className="relative z-10 overflow-hidden whitespace-nowrap uppercase text-[10px] font-black text-black"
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
      </div>
    </>
  );
}
