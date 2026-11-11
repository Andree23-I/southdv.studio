"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  Clock,
  Download,
  Search,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  DEFAULT_GLASS_CONFIG,
  GlassConfig,
  hexToRgbString,
  sanitizeGlassConfig,
} from "@/lib/glassTypes";

export interface DashboardActivityItem {
  id: string;
  title: string;
  client: string;
  category: "Landing Page" | "E-Commerce" | "Restyling" | "SEO & Speed";
  amount: number;
  status: "Completato" | "In Corso" | "Bozza";
  date: string;
}

export interface DashboardGoalItem {
  id: string;
  label: string;
  current: number;
  target: number;
  unit?: string;
  accent?: string;
}

export interface DashboardMonthlyMetric {
  month: string;
  revenue: number;
  projects: number;
}

export interface AdjustableGlassDashboardProps {
  glassConfig?: GlassConfig;
  title?: string;
  subtitle?: string;
  activities?: DashboardActivityItem[];
  goals?: DashboardGoalItem[];
  monthlyMetrics?: DashboardMonthlyMetric[];
  className?: string;
  compact?: boolean;
}

const DEFAULT_ACTIVITIES: DashboardActivityItem[] = [
  {
    id: "ACT-01",
    title: "Sito Vetrina Next.js + Prenotazioni",
    client: "Bistrot San Matteo",
    category: "Landing Page",
    amount: 1040,
    status: "Completato",
    date: "11 Nov 2026",
  },
  {
    id: "ACT-02",
    title: "Catalogo Ordini & Pagamenti Stripe",
    client: "Pasticceria Costiera",
    category: "E-Commerce",
    amount: 1890,
    status: "In Corso",
    date: "10 Nov 2026",
  },
  {
    id: "ACT-03",
    title: "Bozza Demo 24h Studio Legale",
    client: "Studio Ferri Salerno",
    category: "Restyling",
    amount: 640,
    status: "Bozza",
    date: "09 Nov 2026",
  },
  {
    id: "ACT-04",
    title: "Core Web Vitals 99/100 & Local SEO",
    client: "Clinica Dentale Aura",
    category: "SEO & Speed",
    amount: 790,
    status: "Completato",
    date: "06 Nov 2026",
  },
  {
    id: "ACT-05",
    title: "Menu Digitale QR & Delivery Rapido",
    client: "Burger Lab Centro",
    category: "Landing Page",
    amount: 640,
    status: "Completato",
    date: "03 Nov 2026",
  },
];

const DEFAULT_GOALS: DashboardGoalItem[] = [
  {
    id: "goal-rev",
    label: "Obiettivo Mensile Studio",
    current: 5000,
    target: 6500,
    unit: "€",
    accent: "#1c9cf0",
  },
  {
    id: "goal-drafts",
    label: "Bozze Consegnate entro 48h",
    current: 14,
    target: 16,
    unit: "progetti",
    accent: "#10b981",
  },
  {
    id: "goal-speed",
    label: "Media Punteggio Lighthouse",
    current: 98,
    target: 100,
    unit: "/100",
    accent: "#0f1419",
  },
];

const DEFAULT_METRICS: DashboardMonthlyMetric[] = [
  { month: "Lug", revenue: 3100, projects: 4 },
  { month: "Ago", revenue: 2800, projects: 3 },
  { month: "Set", revenue: 4200, projects: 5 },
  { month: "Ott", revenue: 4650, projects: 6 },
  { month: "Nov", revenue: 5000, projects: 6 },
];

type ViewTab = "activity" | "goals" | "reports";

/**
 * Generates inline glass surface CSS styles from a validated GlassConfig object.
 */
export function buildGlassSurfaceStyle(config: GlassConfig): React.CSSProperties {
  const safe = sanitizeGlassConfig(config);
  const tintRgb = hexToRgbString(safe.tint);

  // Layer a subtle tint color on top of white frosted glass base
  const baseBg = `rgba(255, 255, 255, ${safe.opacity})`;
  const tintOverlay = `linear-gradient(135deg, rgba(${tintRgb}, ${safe.tintStrength}), rgba(${tintRgb}, ${(
    safe.tintStrength * 0.35
  ).toFixed(2)}))`;

  const edgeShadow = safe.edgeLighting
    ? `inset 0 1px 0 rgba(255, 255, 255, ${Math.min(0.95, 0.3 + safe.edgeIntensity * 0.65).toFixed(
        2
      )}), inset 1px 0 0 rgba(255, 255, 255, ${(0.2 + safe.edgeIntensity * 0.45).toFixed(
        2
      )}), inset 0 -1px 0 rgba(${tintRgb}, ${(0.08 + safe.edgeIntensity * 0.2).toFixed(
        2
      )}), 6px 6px 0px 0px #000000`
    : "6px 6px 0px 0px #000000";

  return {
    backgroundColor: baseBg,
    backgroundImage: tintOverlay,
    backdropFilter: `blur(${safe.blur}px) saturate(${safe.saturation}%)`,
    WebkitBackdropFilter: `blur(${safe.blur}px) saturate(${safe.saturation}%)`,
    borderRadius: `${safe.borderRadius}px`,
    boxShadow: edgeShadow,
  };
}

export function AdjustableGlassDashboard({
  glassConfig,
  title = "Workspace Studio Glass",
  subtitle = "Panoramica operativa, obiettivi mensili, report ed esportazione CSV",
  activities = DEFAULT_ACTIVITIES,
  goals = DEFAULT_GOALS,
  monthlyMetrics = DEFAULT_METRICS,
  className,
  compact = false,
}: AdjustableGlassDashboardProps) {
  const [liveConfig, setLiveConfig] = useState<GlassConfig>(
    glassConfig ? sanitizeGlassConfig(glassConfig) : DEFAULT_GLASS_CONFIG
  );
  const [activeView, setActiveView] = useState<ViewTab>("activity");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"Tutti" | DashboardActivityItem["status"]>("Tutti");
  const [exportedNotice, setExportedNotice] = useState(false);

  // Sync controlled glassConfig prop when provided (e.g. from Admin live slider preview)
  useEffect(() => {
    if (glassConfig) {
      setLiveConfig(sanitizeGlassConfig(glassConfig));
    }
  }, [glassConfig]);

  // Otherwise load from /api/glass and listen to live admin updates
  useEffect(() => {
    if (glassConfig) return;

    let mounted = true;
    fetch("/api/glass", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (mounted && data?.glass) {
          setLiveConfig(sanitizeGlassConfig(data.glass));
        }
      })
      .catch(() => {});

    const onGlassUpdate = (ev: Event) => {
      const detail = (ev as CustomEvent<GlassConfig>).detail;
      if (detail) {
        setLiveConfig(sanitizeGlassConfig(detail));
      }
    };

    window.addEventListener("southdv-glass-updated", onGlassUpdate);
    return () => {
      mounted = false;
      window.removeEventListener("southdv-glass-updated", onGlassUpdate);
    };
  }, [glassConfig]);

  const filteredActivities = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return activities.filter((item) => {
      const matchesStatus = statusFilter === "Tutti" || item.status === statusFilter;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.client.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [activities, searchQuery, statusFilter]);

  const totalRevenue = useMemo(
    () => filteredActivities.reduce((acc, item) => acc + item.amount, 0),
    [filteredActivities]
  );

  const completedCount = useMemo(
    () => filteredActivities.filter((item) => item.status === "Completato").length,
    [filteredActivities]
  );

  const maxMonthlyRevenue = useMemo(
    () => Math.max(...monthlyMetrics.map((m) => m.revenue), 1),
    [monthlyMetrics]
  );

  const handleExportCsv = () => {
    const headers = ["ID", "Cliente", "Progetto", "Categoria", "Valore EUR", "Stato", "Data"];
    const rows = filteredActivities.map((item) => [
      item.id,
      item.client,
      item.title,
      item.category,
      String(item.amount),
      item.status,
      item.date,
    ]);

    const csvContent = [headers, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `southdv-workspace-report-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setExportedNotice(true);
    setTimeout(() => setExportedNotice(false), 2500);
  };

  const containerStyle = buildGlassSurfaceStyle(liveConfig);
  const subCardRadius = Math.max(4, Math.min(liveConfig.borderRadius - 4, 16));

  return (
    <div
      style={containerStyle}
      className={cn(
        "relative overflow-hidden border-2 border-black text-black transition-all duration-300",
        compact ? "p-4 sm:p-5" : "p-5 sm:p-7",
        className
      )}
    >
      {/* Top specular highlight strip when edge lighting is enabled */}
      {liveConfig.edgeLighting && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px]"
          style={{
            background: `linear-gradient(90deg, transparent, rgba(255,255,255,${Math.min(
              1,
              0.45 + liveConfig.edgeIntensity * 0.55
            )}), ${liveConfig.tint}, transparent)`,
            opacity: 0.9,
          }}
        />
      )}

      {/* Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-black/15">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 border border-black/25 bg-white/70 font-mono text-[10px] font-black uppercase tracking-wider mb-2" style={{ borderRadius: `${subCardRadius}px` }}>
            <Sparkles className="w-3 h-3 text-[#1c9cf0]" />
            <span>Adjustable Glass • Blur {liveConfig.blur}px</span>
          </div>
          <h3 className="text-lg sm:text-xl font-black tracking-tight text-black font-sans">
            {title}
          </h3>
          <p className="text-xs font-mono text-zinc-700 mt-0.5">{subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* View Switcher */}
          <div
            className="inline-flex p-1 border-2 border-black bg-white/70 backdrop-blur-sm"
            style={{ borderRadius: `${subCardRadius}px` }}
          >
            {(
              [
                { id: "activity", label: "Attività", icon: Activity },
                { id: "goals", label: "Obiettivi", icon: Target },
                { id: "reports", label: "Report", icon: BarChart3 },
              ] as const
            ).map(({ id, label, icon: Icon }) => {
              const active = activeView === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveView(id)}
                  className={cn(
                    "px-3 py-1.5 font-mono text-[11px] font-black uppercase flex items-center gap-1.5 transition-all",
                    active
                      ? "bg-[#1c9cf0] text-white shadow-[2px_2px_0px_0px_#000000]"
                      : "text-zinc-700 hover:text-black"
                  )}
                  style={{ borderRadius: `${Math.max(2, subCardRadius - 3)}px` }}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleExportCsv}
            className="px-3.5 py-2 border-2 border-black bg-black text-white hover:bg-[#1c9cf0] font-mono text-[11px] font-black uppercase flex items-center gap-1.5 shadow-[3px_3px_0px_0px_rgba(0,0,0,0.35)] transition-colors"
            style={{ borderRadius: `${subCardRadius}px` }}
          >
            <Download className="w-3.5 h-3.5" />
            <span>{exportedNotice ? "CSV Esportato!" : "Esporta CSV"}</span>
          </button>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-5">
        <div
          className="p-3.5 border border-black/20 bg-white/60 backdrop-blur-sm"
          style={{ borderRadius: `${subCardRadius}px` }}
        >
          <div className="font-mono text-[10px] font-bold uppercase text-zinc-600">
            Valore Filtrato
          </div>
          <div className="mt-1 flex items-baseline justify-between">
            <span className="text-xl font-black font-mono text-black">
              €{totalRevenue.toLocaleString("it-IT")}
            </span>
            <span className="inline-flex items-center gap-0.5 text-[11px] font-mono font-bold text-emerald-700">
              <TrendingUp className="w-3 h-3" />
              +18%
            </span>
          </div>
        </div>

        <div
          className="p-3.5 border border-black/20 bg-white/60 backdrop-blur-sm"
          style={{ borderRadius: `${subCardRadius}px` }}
        >
          <div className="font-mono text-[10px] font-bold uppercase text-zinc-600">
            Task Completati
          </div>
          <div className="mt-1 flex items-baseline justify-between">
            <span className="text-xl font-black font-mono text-black">
              {completedCount}/{filteredActivities.length}
            </span>
            <span className="text-[11px] font-mono font-bold text-[#1c9cf0]">
              Consegna &lt; 72h
            </span>
          </div>
        </div>

        <div
          className="p-3.5 border border-black/20 bg-white/60 backdrop-blur-sm"
          style={{ borderRadius: `${subCardRadius}px` }}
        >
          <div className="font-mono text-[10px] font-bold uppercase text-zinc-600">
            Parametri Vetro Attivi
          </div>
          <div className="mt-1 flex items-center justify-between font-mono text-xs font-black text-black">
            <span>
              {Math.round(liveConfig.opacity * 100)}% • {liveConfig.saturation}% sat
            </span>
            <span
              className="w-4 h-4 rounded-full border border-black shrink-0"
              style={{ backgroundColor: liveConfig.tint }}
              title={`Tint: ${liveConfig.tint}`}
            />
          </div>
        </div>
      </div>

      {/* Main Dynamic Workspace View */}
      <AnimatePresence mode="wait">
        {activeView === "activity" && (
          <motion.div
            key="activity"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="space-y-4"
          >
            {/* Search & Filter Bar */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cerca cliente, progetto o categoria..."
                  className="w-full pl-9 pr-3 py-2 border-2 border-black bg-white/80 font-mono text-xs focus:outline-none focus:border-[#1c9cf0]"
                  style={{ borderRadius: `${subCardRadius}px` }}
                />
              </div>

              <div className="flex flex-wrap gap-1.5">
                {(["Tutti", "Completato", "In Corso", "Bozza"] as const).map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setStatusFilter(status)}
                    className={cn(
                      "px-3 py-1.5 border border-black font-mono text-[11px] font-bold uppercase transition-colors",
                      statusFilter === status
                        ? "bg-black text-white"
                        : "bg-white/75 text-zinc-700 hover:bg-white"
                    )}
                    style={{ borderRadius: `${subCardRadius}px` }}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            {/* Activity Rows */}
            <div className="space-y-2">
              {filteredActivities.length === 0 ? (
                <div
                  className="p-6 text-center border border-dashed border-black/30 bg-white/50 font-mono text-xs text-zinc-600"
                  style={{ borderRadius: `${subCardRadius}px` }}
                >
                  Nessun elemento corrisponde alla ricerca.
                </div>
              ) : (
                filteredActivities.map((item) => (
                  <div
                    key={item.id}
                    className="p-3.5 border border-black/25 bg-white/65 hover:bg-white/90 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    style={{ borderRadius: `${subCardRadius}px` }}
                  >
                    <div className="flex items-start sm:items-center gap-3">
                      <span className="px-2 py-0.5 bg-zinc-900 text-white font-mono text-[10px] font-black shrink-0">
                        {item.id}
                      </span>
                      <div>
                        <div className="font-sans font-bold text-sm text-black flex items-center gap-1.5">
                          <span>{item.client}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#1c9cf0]" />
                        </div>
                        <div className="font-mono text-[11px] text-zinc-600">
                          {item.title} • {item.category}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-4 font-mono text-xs">
                      <span className="text-zinc-500 text-[11px]">{item.date}</span>
                      <span
                        className={cn(
                          "px-2 py-0.5 border text-[10px] font-black uppercase inline-flex items-center gap-1",
                          item.status === "Completato"
                            ? "bg-emerald-100/90 text-emerald-800 border-emerald-400"
                            : item.status === "In Corso"
                            ? "bg-sky-100/90 text-sky-800 border-sky-400"
                            : "bg-amber-100/90 text-amber-800 border-amber-400"
                        )}
                      >
                        {item.status === "Completato" ? (
                          <CheckCircle2 className="w-3 h-3" />
                        ) : (
                          <Clock className="w-3 h-3" />
                        )}
                        {item.status}
                      </span>
                      <span className="font-black text-black min-w-[64px] text-right">
                        €{item.amount.toLocaleString("it-IT")}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        )}

        {activeView === "goals" && (
          <motion.div
            key="goals"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            {goals.map((goal) => {
              const pct = Math.min(100, Math.round((goal.current / goal.target) * 100));
              return (
                <div
                  key={goal.id}
                  className="p-4 border-2 border-black/80 bg-white/70 space-y-3"
                  style={{ borderRadius: `${subCardRadius}px` }}
                >
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="font-black uppercase text-black">{goal.label}</span>
                    <span className="px-2 py-0.5 bg-black text-white font-black text-[10px]">
                      {pct}%
                    </span>
                  </div>
                  <div className="text-2xl font-black font-mono text-black">
                    {goal.unit === "€" ? `€${goal.current.toLocaleString("it-IT")}` : goal.current}
                    <span className="text-xs font-bold text-zinc-500 ml-1">
                      / {goal.unit === "€" ? `€${goal.target.toLocaleString("it-IT")}` : `${goal.target} ${goal.unit ?? ""}`}
                    </span>
                  </div>
                  <div className="h-2.5 w-full bg-zinc-200/80 border border-black/30 overflow-hidden rounded-full">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                      className="h-full"
                      style={{ backgroundColor: goal.accent || "#1c9cf0" }}
                    />
                  </div>
                </div>
              );
            })}
          </motion.div>
        )}

        {activeView === "reports" && (
          <motion.div
            key="reports"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="p-5 border border-black/25 bg-white/70 space-y-5"
            style={{ borderRadius: `${subCardRadius}px` }}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h4 className="font-mono text-xs font-black uppercase text-black">
                  Andamento Mensile Produzione & Fatturato
                </h4>
                <p className="font-mono text-[11px] text-zinc-600">
                  Confronto ultimi 5 mesi con media progetti consegnati
                </p>
              </div>
              <span className="font-mono text-xs font-black text-[#1c9cf0]">
                Totale Periodo: €
                {monthlyMetrics.reduce((acc, m) => acc + m.revenue, 0).toLocaleString("it-IT")}
              </span>
            </div>

            <div className="grid grid-cols-5 gap-3 items-end h-40 pt-4">
              {monthlyMetrics.map((m) => {
                const heightPct = Math.max(15, Math.round((m.revenue / maxMonthlyRevenue) * 100));
                return (
                  <div key={m.month} className="flex flex-col items-center justify-end h-full gap-2">
                    <span className="font-mono text-[10px] font-bold text-zinc-700">
                      €{(m.revenue / 1000).toFixed(1)}k
                    </span>
                    <div className="w-full max-w-[44px] h-24 bg-zinc-200/70 border border-black/25 flex items-end overflow-hidden rounded-t">
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${heightPct}%` }}
                        transition={{ duration: 0.45 }}
                        className="w-full bg-[#1c9cf0] border-t-2 border-black"
                      />
                    </div>
                    <span className="font-mono text-[11px] font-black uppercase text-black">
                      {m.month}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default AdjustableGlassDashboard;
