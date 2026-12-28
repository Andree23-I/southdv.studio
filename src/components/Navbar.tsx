"use client";

import { useState, useEffect, useRef, type MouseEvent } from "react";
import Link from "next/link";
import { slideSection } from "@/lib/slideSection";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  Layers,
  Zap,
  Briefcase,
  Tag,
  User,
  ArrowUpRight,
  Mail,
  Sparkles,
} from "lucide-react";

const navItems = [
  { id: "home", label: "Home", href: "/", icon: Home },
  { id: "portfolio", label: "Portfolio", href: "/portfolio", icon: Briefcase },
  { id: "servizi", label: "Servizi", href: "/#servizi", icon: Layers },
  { id: "prezzi", label: "Prezzi", href: "/prezzi", icon: Tag },
  { id: "processo", label: "Processo", href: "/#processo", icon: Zap },
  { id: "chi-siamo", label: "Chi Siamo", href: "/chi-siamo", icon: User },
];

export default function Navbar() {
  const pathname = usePathname();
  const [activeTab, setActiveTab] = useState<string>("home");
  const [hoveredTab, setHoveredTab] = useState<string | null>(null);
  const cancelSectionMotion = useRef<(() => void) | null>(null);
  const navigationVersion = useRef(0);
  const english = pathname === "/en";
  const onHome = pathname === "/" || english;
  const items = navItems.map((item) => ({
    ...item,
    label: english ? ({ home: "Home", servizi: "Services", processo: "Process", portfolio: "Portfolio", prezzi: "Pricing", "chi-siamo": "About" }[item.id] || item.label) : item.label,
    href: onHome
      ? (pathname + ({ home: "", servizi: "#servizi", processo: "#processo", portfolio: "#portfolio", prezzi: "#prezzi", "chi-siamo": "#chi-siamo" }[item.id] ?? ""))
      : item.href,
  }));

  useEffect(() => () => cancelSectionMotion.current?.(), []);

  function navigateSection(event: MouseEvent<HTMLAnchorElement>, item: (typeof navItems)[number]) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
        event.shiftKey || event.altKey || (pathname !== "/" && pathname !== "/en")) return;
    const home = item.id === "home";
    if (!home && !item.href.includes("#")) return;
    const hash = home ? "" : item.href.slice(item.href.indexOf("#"));
    const target = home ? document.querySelector<HTMLElement>("main") : document.getElementById(hash.slice(1));
    if (!target) return;

    event.preventDefault();
    const version = ++navigationVersion.current;
    cancelSectionMotion.current?.();
    const destination = home ? pathname : item.href;
    const start = window.scrollY;
    const margin = home ? 0 : parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
    const end = home ? 0 : Math.max(0, Math.min(
      start + target.getBoundingClientRect().top - margin,
      document.documentElement.scrollHeight - window.innerHeight
    ));
    const navigate = () => {
      if (version !== navigationVersion.current) return;
      if (window.location.pathname + window.location.hash !== destination) {
        window.history.pushState(null, "", destination);
      }
      window.scrollTo({ top: end, behavior: "instant" });
      setActiveTab(item.id);
    };

    if (Math.abs(end - start) < 2) {
      navigate();
      return;
    }
    const cleanup = slideSection(navigate, end > start);
    let timer: ReturnType<typeof setTimeout>;
    const cancel = () => {
      clearTimeout(timer);
      cleanup();
      window.removeEventListener("popstate", cancel);
      window.removeEventListener("wheel", cancel, true);
      window.removeEventListener("touchstart", cancel, true);
      if (cancelSectionMotion.current === cancel) cancelSectionMotion.current = null;
    };
    cancelSectionMotion.current = cancel;
    timer = setTimeout(cancel, 800);
    window.addEventListener("popstate", cancel);
    window.addEventListener("wheel", cancel, { once: true, passive: true, capture: true });
    window.addEventListener("touchstart", cancel, { once: true, passive: true, capture: true });

  }

  const contactUrl = pathname === "/" || english ? "#richiedi-bozza" : "/richiedi-bozza";

  // Match the active item to the section currently under the sticky header.
  useEffect(() => {
    if (!onHome) {
      const routeItems = [
        ["/portfolio", "portfolio"], ["/prezzi", "prezzi"], ["/chi-siamo", "chi-siamo"],
        ["/audit-gratuito", "servizi"], ["/realizzazione-siti-web-salerno", "servizi"],
        ["/siti-web-ristoranti-salerno", "servizi"],
        ["/siti-web-studi-professionali-salerno", "servizi"], ["/ecommerce-salerno", "servizi"]
      ];
      setActiveTab(routeItems.find(([route]) => pathname === route || pathname.startsWith(route + "/"))?.[1] ?? "");
      return;
    }

    const sectionIds = ["portfolio", "servizi", "prezzi", "processo", "chi-siamo"];
    let frame = 0;
    const update = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const header = document.querySelector<HTMLElement>(".section-navigation-header");
        const line = (header?.getBoundingClientRect().bottom ?? 72) + 32;
        let active = "home";
        for (const id of sectionIds) {
          const section = document.getElementById(id);
          if (section && section.getBoundingClientRect().top <= line) active = id;
        }
        setActiveTab(active);
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("popstate", update);
    window.addEventListener("hashchange", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("popstate", update);
      window.removeEventListener("hashchange", update);
    };
  }, [pathname, onHome]);

  return (
    <>
      {/* =========================================================================
          DESKTOP HEADER & BRAND BAR
         ========================================================================= */}
      <header className="section-navigation-header sticky top-0 z-50 w-full glass-surface border-b-2 border-black py-3.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo & Agency Badge */}
          <Link
            href={english ? "/en" : "/"}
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
          <nav className="hidden md:flex items-center p-1.5 rounded-full border-2 border-black glass-surface shadow-[4px_4px_0px_0px_#000000]">
            <div className="flex items-center gap-1">
              {items.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;

                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    aria-label={item.label}
                    onClick={(event) => navigateSection(event, item)}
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
            <Link href={english ? "/" : "/en"} lang={english ? "it" : "en"} aria-label={english ? "Italian website" : "International services in English"} className="inline-flex items-center gap-1 border-2 border-black bg-white px-2 py-2 font-mono text-xs font-black hover:bg-sky-100">
              <span aria-hidden="true">🌐</span> {english ? "IT" : "EN"}
            </Link>
            <Link
              href={english ? "/en#audit-gratuito" : "/audit-gratuito"}
              className="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-2 bg-white hover:bg-zinc-50 text-black font-mono text-xs font-black uppercase tracking-wider border-2 border-black shadow-[2px_2px_0px_0px_#000000] hover:shadow-[1px_1px_0px_0px_#000000] hover:translate-x-[1px] hover:translate-y-[1px] transition-all"
            >
              <Zap className="w-3.5 h-3.5 text-[#f4212e] fill-current" />
              <span>{english ? "Free Speed Test" : "Test Velocità 0€"}</span>
            </Link>
            <a
              href={contactUrl}
              className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 bg-[#1c9cf0] hover:bg-[#1a8cd8] text-white font-mono text-xs font-black uppercase tracking-wider border-2 border-black shadow-[3px_3px_0px_0px_#000000] hover:shadow-[1px_1px_0px_0px_#000000] hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{english ? "Request Preview" : "Richiedi Bozza"}</span>
              <span className="sm:hidden">{english ? "Contact" : "Contatti"}</span>
              <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
            </a>
          </div>
        </div>
      </header>

      {/* =========================================================================
          MOBILE FLOATING BOTTOM NAV BAR (@ARUNACHALAM SIGNATURE MOBILE BAR)
         ========================================================================= */}
      <div className="section-navigation-mobile md:hidden fixed bottom-5 left-1/2 -translate-x-1/2 z-50 max-w-[95%]">
        <nav className="flex items-center p-1.5 rounded-full border-2 border-black glass-surface shadow-[6px_6px_0px_0px_#000000]">
          <div className="flex items-center gap-1">
            {items.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  aria-label={item.label}
                  onClick={(event) => navigateSection(event, item)}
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
