"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  ShieldCheck,
  LogOut,
  Mail,
  Smartphone,
  CreditCard,
  Users,
  CheckCircle2,
  RefreshCw,
  QrCode,
  KeyRound,
  ExternalLink,
  Copy,
  Check,
  Plus,
  Trash2,
  Edit3,
  Search,
  X,
  Sparkles,
  Phone,
  SlidersHorizontal,
  FolderGit2,
  Star,
  Eye,
  ImageIcon,
  Save,
  RotateCcw,
  DollarSign,
  Tag,
} from "lucide-react";
import { PricingConfig, DEFAULT_PRICING } from "@/lib/pricingTypes";
import {
  GlassConfig,
  DEFAULT_GLASS_CONFIG,
  GLASS_PRESETS,
  sanitizeGlassConfig,
} from "@/lib/glassTypes";
import { AdjustableGlassDashboard } from "@/components/ui/adjustable-glass-dashboard";
import { applyGlassCssVariables } from "@/components/GlassStyleSync";
import { AdminSubscriptionsSection } from "@/components/admin/AdminSubscriptionsSection";
import { SubscriptionItem } from "@/lib/subscriptionTypes";

export interface Lead {
  id: string;
  name: string;
  business: string;
  email: string;
  phone?: string;
  plan: string;
  date: string;
  status: "Nuovo" | "In Lavorazione" | "Bozza Pronta" | "Completato";
  notes?: string;
}

export interface ProjectItem {
  id: string;
  client: string;
  category: "Local Business" | "E-Commerce" | "Ristorazione" | "Professionisti";
  categoryBadge?: string;
  image: string;
  plan: string;
  description: string;
  tags: string[];
  featuredInHome?: boolean;
  link?: string;
}

const AVAILABLE_PLANS = [
  "Vetrina Ready (599,99€ Una Tantum)",
  "Business Pro (999,99€ Una Tantum)",
  "E-Commerce Store (1.999,99€ Una Tantum)",
  "Vetrina Smart (59,99€)",
  "Vetrina Pro (79,99€)",
  "E-Commerce (109,99€)",
  "Consigliatemi voi",
];

const PROJECT_CATEGORIES = [
  "Local Business",
  "Ristorazione",
  "Professionisti",
  "E-Commerce",
] as const;

const IMAGE_PRESETS = [
  { label: "Studio Foto (Extracolor)", url: "/images/fotoextracolor_showcase.jpg" },
  { label: "Portfolio Dev (Engineer)", url: "/images/iacolareandrea_showcase.jpg" },
  { label: "Ristorante (Bistrot)", url: "/images/demo_food_restaurant.jpg" },
  { label: "E-Commerce (Ceramiche)", url: "/images/demo_ecommerce.jpg" },
  { label: "Multi-Device Mockup", url: "/images/hero_showcase_devices.jpg" },
];

const INITIAL_EMPTY_LEADS: Lead[] = [];

export default function AdminDashboardClient() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<
    "leads" | "subscriptions" | "projects" | "plans" | "glass" | "security"
  >("leads");

  // State with LocalStorage Persistence
  const [leads, setLeads] = useState<Lead[]>(INITIAL_EMPTY_LEADS);
  const [planCounts, setPlanCounts] = useState<{ smart: number; pro: number; ecom: number }>({
    smart: 0,
    pro: 0,
    ecom: 0,
  });
  const [isLoaded, setIsLoaded] = useState(false);

  // Subscriptions State
  const [subscriptions, setSubscriptions] = useState<SubscriptionItem[]>([]);
  const [isLoadingSubscriptions, setIsLoadingSubscriptions] = useState(false);
  const [isCloudSubscriptions, setIsCloudSubscriptions] = useState(false);
  const [prefilledSub, setPrefilledSub] = useState<Partial<SubscriptionItem> | null>(null);

  // Projects State
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [projectCategoryFilter, setProjectCategoryFilter] = useState<string>("ALL");
  const [projectSearchQuery, setProjectSearchQuery] = useState("");
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [projectModalMode, setProjectModalMode] = useState<"add" | "edit">("add");
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [projectFormData, setProjectFormData] = useState<{
    client: string;
    category: ProjectItem["category"];
    plan: string;
    image: string;
    description: string;
    tags: string;
    featuredInHome: boolean;
    link: string;
  }>({
    client: "",
    category: "Local Business",
    plan: "Vetrina Smart (59,99€)",
    image: "/images/fotoextracolor_showcase.jpg",
    description: "",
    tags: "",
    featuredInHome: true,
    link: "",
  });

  // Search & Filter state for Leads
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"ALL" | Lead["status"]>("ALL");

  // Modal State for Add / Edit Lead
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"add" | "edit">("add");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    business: "",
    email: "",
    phone: "",
    plan: "Vetrina Smart (59,99€)",
    status: "Nuovo" as Lead["status"],
    notes: "",
  });

  // Logout & TOTP State
  const [loggingOut, setLoggingOut] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(30);
  const [setupInfo, setSetupInfo] = useState<{
    secret: string;
    uri: string;
    account: string;
    issuer: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);
  const [saveSuccessMsg, setSaveSuccessMsg] = useState<string | null>(null);

  const [isCloudSync, setIsCloudSync] = useState(false);

  const [isLoadingLeads, setIsLoadingLeads] = useState(false);

  // Pricing State
  const [pricingConfig, setPricingConfig] = useState<PricingConfig>(DEFAULT_PRICING);
  const [isSavingPricing, setIsSavingPricing] = useState(false);
  const [pricingSuccessMsg, setPricingSuccessMsg] = useState<string | null>(null);
  const [isCloudPricing, setIsCloudPricing] = useState(false);

  // Glass Config State
  const [glassConfig, setGlassConfig] = useState<GlassConfig>(DEFAULT_GLASS_CONFIG);
  const [isSavingGlass, setIsSavingGlass] = useState(false);
  const [glassSuccessMsg, setGlassSuccessMsg] = useState<string | null>(null);
  const [isCloudGlass, setIsCloudGlass] = useState(false);

  // Load leads & plans from Supabase Cloud (with auto-polling every 10s)
  const loadLeads = () => {
    setIsLoadingLeads(true);
    fetch("/api/admin/leads")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.leads)) {
          setLeads(data.leads);
          try {
            localStorage.setItem("southdv_admin_leads_v2", JSON.stringify(data.leads));
          } catch {}
        }
        if (data.plans) {
          setPlanCounts(data.plans);
          try {
            localStorage.setItem("southdv_admin_plans_v2", JSON.stringify(data.plans));
          } catch {}
        }
        setIsCloudSync(Boolean(data.isCloud));
      })
      .catch((e) => console.error("Error loading leads:", e))
      .finally(() => {
        setIsLoadingLeads(false);
        setIsLoaded(true);
      });
  };

  useEffect(() => {
    loadLeads();
    const interval = setInterval(loadLeads, 10000);
    return () => clearInterval(interval);
  }, []);

  // Fetch Projects from API
  const loadProjects = () => {
    fetch("/api/projects")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setProjects(data);
        }
      })
      .catch(() => {});
  };

  useEffect(() => {
    loadProjects();
  }, []);

  // Fetch Subscriptions from API
  const loadSubscriptions = () => {
    setIsLoadingSubscriptions(true);
    fetch("/api/admin/subscriptions", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.subscriptions)) {
          const clean = data.subscriptions.filter(
            (s: any) => s && s.id !== "sub-1" && s.id !== "sub-2" && s.id !== "sub-3"
          );
          setSubscriptions(clean);
        }
        setIsCloudSubscriptions(Boolean(data.isCloud));
      })
      .catch((err) => console.error("Error loading subscriptions:", err))
      .finally(() => setIsLoadingSubscriptions(false));
  };

  useEffect(() => {
    loadSubscriptions();
    const interval = setInterval(loadSubscriptions, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleSaveSubscription = async (item: SubscriptionItem): Promise<boolean> => {
    try {
      const res = await fetch("/api/admin/subscriptions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subscription: item }),
      });
      if (res.ok) {
        setSubscriptions((prev) => {
          const cleanPrev = prev.filter(
            (s) => s && s.id !== "sub-1" && s.id !== "sub-2" && s.id !== "sub-3"
          );
          const idx = cleanPrev.findIndex((s) => s.id === item.id);
          if (idx >= 0) {
            const copy = [...cleanPrev];
            copy[idx] = item;
            return copy;
          }
          return [item, ...cleanPrev];
        });
        loadSubscriptions();
        return true;
      }
    } catch (err) {
      console.error("Error saving subscription:", err);
    }
    return false;
  };

  const handleDeleteSubscription = async (id: string): Promise<boolean> => {
    try {
      setSubscriptions((prev) => prev.filter((s) => s.id !== id));
      const res = await fetch(`/api/admin/subscriptions?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      if (res.ok) {
        loadSubscriptions();
        return true;
      }
    } catch (err) {
      console.error("Error deleting subscription:", err);
    }
    return false;
  };

  const convertLeadToSubscription = (lead: Lead) => {
    let amount = 59.99;
    if (lead.plan.includes("79,99")) amount = 79.99;
    else if (lead.plan.includes("109,99")) amount = 109.99;
    else if (lead.plan.includes("29,99")) amount = 29.99;

    setPrefilledSub({
      clientName: lead.name,
      businessName: lead.business || "",
      email: lead.email,
      phone: lead.phone || "",
      plan: lead.plan || "Vetrina Smart (59,99€/mese)",
      amount,
      billingCycle: "mensile",
      notes: lead.notes
        ? `Convertito da richiesta del ${lead.date || "sito"}. Note: ${lead.notes}`
        : `Convertito da richiesta lead del ${lead.date || "sito"}`,
      status: "Attivo",
    });
    setActiveTab("subscriptions");
  };

  const convertProjectToSubscription = (p: ProjectItem) => {
    let amount = 59.99;
    let plan = "Vetrina Smart (59,99€/mese)";
    if (p.plan.includes("79,99") || p.plan.includes("Pro")) {
      amount = 79.99;
      plan = "Vetrina Pro (79,99€/mese)";
    } else if (p.plan.includes("109,99") || p.plan.includes("Commerce")) {
      amount = 109.99;
      plan = "E-Commerce (109,99€/mese)";
    }

    setPrefilledSub({
      clientName: p.client,
      businessName: p.client,
      email: "",
      domain: p.link ? p.link.replace(/^https?:\/\//, "") : "",
      plan,
      amount,
      billingCycle: "mensile",
      notes: `Lavoro Portfolio (${p.category}): ${p.description}`,
      status: "Attivo",
    });
    setActiveTab("subscriptions");
  };

  // Fetch setup info for 2FA tab
  useEffect(() => {
    fetch("/api/admin/setup")
      .then((res) => res.json())
      .then((data) => setSetupInfo(data))
      .catch(() => {});
  }, []);

  // TOTP live 30s countdown
  useEffect(() => {
    const tick = () => {
      const now = Math.floor(Date.now() / 1000);
      setTimeRemaining(30 - (now % 30));
    };
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);

  const copySecret = () => {
    if (setupInfo?.secret) {
      navigator.clipboard.writeText(setupInfo.secret);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // Load Pricing from API
  const loadPricing = () => {
    fetch("/api/pricing", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (data?.pricing?.oneTime && data?.pricing?.subscription) {
          setPricingConfig(data.pricing);
          setIsCloudPricing(Boolean(data.isCloud));
        }
      })
      .catch(() => {});
  };

  useEffect(() => {
    loadPricing();
  }, []);

  // Load Glass Config from API
  const loadGlass = () => {
    fetch("/api/glass", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (data?.glass) {
          const sanitized = sanitizeGlassConfig(data.glass);
          setGlassConfig(sanitized);
          applyGlassCssVariables(sanitized);
          setIsCloudGlass(Boolean(data.isCloud));
        }
      })
      .catch(() => {});
  };

  useEffect(() => {
    loadGlass();
  }, []);

  const broadcastGlassUpdate = (next: GlassConfig) => {
    applyGlassCssVariables(next);
    window.dispatchEvent(new CustomEvent("southdv-glass-updated", { detail: next }));
  };

  const updateGlassField = <K extends keyof GlassConfig>(field: K, value: GlassConfig[K]) => {
    setGlassConfig((prev) => {
      const next = sanitizeGlassConfig({
        ...prev,
        preset: field === "preset" ? String(value) : "custom",
        [field]: value,
      });
      broadcastGlassUpdate(next);
      return next;
    });
  };

  const applyGlassPreset = (presetConfig: GlassConfig) => {
    const next = sanitizeGlassConfig(presetConfig);
    setGlassConfig(next);
    broadcastGlassUpdate(next);
    showToast(`Preset "${next.preset}" applicato in anteprima!`);
  };

  const handleSaveGlass = async () => {
    setIsSavingGlass(true);
    setGlassSuccessMsg(null);
    try {
      const res = await fetch("/api/glass", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(glassConfig),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        const saved = sanitizeGlassConfig(data.glass || glassConfig);
        setGlassConfig(saved);
        broadcastGlassUpdate(saved);
        setIsCloudGlass(Boolean(data.isCloud));
        setGlassSuccessMsg("Impostazioni Glass salvate e sincronizzate sul sito!");
        showToast("Configurazione Glass salvata!");
        setTimeout(() => setGlassSuccessMsg(null), 5000);
      } else {
        alert(data.error || "Errore nel salvataggio delle impostazioni Glass");
      }
    } catch {
      alert("Errore di connessione durante il salvataggio delle impostazioni Glass");
    } finally {
      setIsSavingGlass(false);
    }
  };

  const handleResetGlass = () => {
    const next = { ...DEFAULT_GLASS_CONFIG };
    setGlassConfig(next);
    broadcastGlassUpdate(next);
    showToast("Parametri Glass predefiniti ripristinati in anteprima!");
  };

  const handleSavePricing = async () => {
    setIsSavingPricing(true);
    setPricingSuccessMsg(null);
    try {
      const res = await fetch("/api/pricing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(pricingConfig),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setPricingSuccessMsg("Prezzi salvati con successo e sincronizzati sul sito!");
        setIsCloudPricing(Boolean(data.isCloud));
        showToast("Listino Prezzi salvato e sincronizzato!");
        window.dispatchEvent(
          new CustomEvent("southdv-pricing-updated", { detail: pricingConfig })
        );
        setTimeout(() => setPricingSuccessMsg(null), 5000);
      } else {
        alert(data.error || "Errore nel salvataggio dei prezzi");
      }
    } catch (err) {
      alert("Errore di connessione durante il salvataggio dei prezzi");
    } finally {
      setIsSavingPricing(false);
    }
  };

  const handleResetPricing = () => {
    if (confirm("Vuoi ripristinare i prezzi consigliati di fabbrica? Ricorda poi di cliccare 'Salva Modifiche Prezzi'.")) {
      setPricingConfig(DEFAULT_PRICING);
      showToast("Valori predefiniti ripristinati!");
    }
  };

  const updateOneTimePrice = (index: number, newPrice: string) => {
    setPricingConfig((prev) => {
      const updated = [...prev.oneTime];
      updated[index] = { ...updated[index], price: newPrice };
      return { ...prev, oneTime: updated };
    });
  };

  const updateSubscriptionPrice = (
    index: number,
    field: "priceMonthly" | "priceYearly",
    newPrice: string
  ) => {
    setPricingConfig((prev) => {
      const updated = [...prev.subscription];
      updated[index] = { ...updated[index], [field]: newPrice };
      return { ...prev, subscription: updated };
    });
  };

  const showToast = (msg: string) => {
    setSaveSuccessMsg(msg);
    setTimeout(() => setSaveSuccessMsg(null), 3000);
  };

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/admin/logout", { method: "POST" });
      router.push("/admin/login");
    } catch {
      router.push("/admin/login");
    }
  };

  // ==========================================
  // PROJECTS MANAGEMENT FUNCTIONS
  // ==========================================
  const persistProjects = async (updated: ProjectItem[]) => {
    setProjects(updated);
    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updated),
      });
      if (res.ok) {
        showToast("Lavori e Portfolio sincronizzati con successo!");
      }
    } catch (e) {
      console.error("Failed to save projects to API", e);
    }
  };

  const openAddProjectModal = () => {
    setProjectModalMode("add");
    setEditingProjectId(null);
    setProjectFormData({
      client: "",
      category: "Local Business",
      plan: "Vetrina Pro (79,99€)",
      image: "/images/fotoextracolor_showcase.jpg",
      description: "",
      tags: "Next.js, Vetrina Pro, Mobile 0.3s",
      featuredInHome: true,
      link: "",
    });
    setIsProjectModalOpen(true);
  };

  const openEditProjectModal = (proj: ProjectItem) => {
    setProjectModalMode("edit");
    setEditingProjectId(proj.id);
    setProjectFormData({
      client: proj.client,
      category: proj.category,
      plan: proj.plan,
      image: proj.image,
      description: proj.description,
      tags: proj.tags.join(", "),
      featuredInHome: proj.featuredInHome !== false,
      link: proj.link || "",
    });
    setIsProjectModalOpen(true);
  };

  const deleteProject = (id: string) => {
    if (confirm("Vuoi davvero rimuovere questo progetto dagli ultimi lavori?")) {
      const updated = projects.filter((p) => p.id !== id);
      persistProjects(updated);
    }
  };

  const toggleFeaturedInHome = (id: string) => {
    const updated = projects.map((p) =>
      p.id === id ? { ...p, featuredInHome: !p.featuredInHome } : p
    );
    persistProjects(updated);
  };

  const handleSaveProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectFormData.client.trim() || !projectFormData.description.trim()) {
      alert("Inserisci almeno il Nome Cliente e la Descrizione.");
      return;
    }

    const tagsArray = projectFormData.tags
      .split(",")
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    const badgeColor =
      projectFormData.category === "Ristorazione"
        ? "bg-[#f4212e] text-white"
        : "bg-[#1c9cf0] text-white";

    const customLink = projectFormData.link.trim() || undefined;

    if (projectModalMode === "add") {
      const newProj: ProjectItem = {
        id: "proj-" + Date.now(),
        client: projectFormData.client.trim(),
        category: projectFormData.category,
        categoryBadge: badgeColor,
        image: projectFormData.image.trim() || "/images/fotoextracolor_showcase.jpg",
        plan: projectFormData.plan,
        description: projectFormData.description.trim(),
        tags: tagsArray.length > 0 ? tagsArray : ["Next.js", "Design Moderno"],
        featuredInHome: projectFormData.featuredInHome,
        link: customLink,
      };
      persistProjects([newProj, ...projects]);
    } else if (projectModalMode === "edit" && editingProjectId) {
      const updated = projects.map((p) =>
        p.id === editingProjectId
          ? {
              ...p,
              client: projectFormData.client.trim(),
              category: projectFormData.category,
              categoryBadge: badgeColor,
              image: projectFormData.image.trim() || p.image,
              plan: projectFormData.plan,
              description: projectFormData.description.trim(),
              tags: tagsArray.length > 0 ? tagsArray : p.tags,
              featuredInHome: projectFormData.featuredInHome,
              link: customLink,
            }
          : p
      );
      persistProjects(updated);
    }

    setIsProjectModalOpen(false);
  };

  const resetDefaultProjects = async () => {
    if (confirm("Ripristinare i progetti attivi?")) {
      const defaults: ProjectItem[] = [
        {
          id: "iacolareandrea",
          client: "andreaiacolare.eu",
          category: "Professionisti",
          categoryBadge: "bg-[#1c9cf0] text-white",
          image: "/images/iacolareandrea_showcase.jpg",
          plan: "Vetrina Pro (79,99€)",
          description:
            "Sito portfolio e vetrina professionale per software engineer e consulente IT. Architettura headless ultra-veloce, visualizzazione progetti e contatto diretto.",
          tags: ["Personal Portfolio", "Next.js", "Ultra-Fast 0.3s"],
          featuredInHome: true,
          link: "https://andreaiacolare.eu",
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
      ];
      persistProjects(defaults);
    }
  };

  // Filtered Projects for Admin View
  const filteredProjects = projects.filter((p) => {
    const matchesCat = projectCategoryFilter === "ALL" || p.category === projectCategoryFilter;
    const q = projectSearchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      p.client.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q));
    return matchesCat && matchesSearch;
  });

  // ==========================================
  // LEADS & PLANS FUNCTIONS
  // ==========================================
  const updateStatus = async (id: string, newStatus: Lead["status"]) => {
    const updatedLead = leads.find((l) => l.id === id);
    if (!updatedLead) return;
    const modified = { ...updatedLead, status: newStatus };
    setLeads((prev) =>
      prev.map((lead) => (lead.id === id ? modified : lead))
    );
    try {
      await fetch("/api/admin/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lead: modified }),
      });
      showToast("Stato aggiornato");
    } catch {}
  };

  const deleteLead = async (id: string) => {
    if (confirm("Sei sicuro di voler eliminare questa richiesta?")) {
      setLeads((prev) => prev.filter((lead) => lead.id !== id));
      try {
        await fetch(`/api/admin/leads?id=${encodeURIComponent(id)}`, {
          method: "DELETE",
        });
        showToast("Richiesta eliminata");
      } catch {}
    }
  };

  const openAddModal = () => {
    setModalMode("add");
    setEditingId(null);
    setFormData({
      name: "",
      business: "",
      email: "",
      phone: "",
      plan: "Vetrina Smart (59,99€)",
      status: "Nuovo",
      notes: "",
    });
    setIsModalOpen(true);
  };

  const openEditModal = (lead: Lead) => {
    setModalMode("edit");
    setEditingId(lead.id);
    setFormData({
      name: lead.name,
      business: lead.business,
      email: lead.email,
      phone: lead.phone || "",
      plan: lead.plan,
      status: lead.status,
      notes: lead.notes || "",
    });
    setIsModalOpen(true);
  };

  const handleSaveModal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) {
      alert("Inserisci almeno Nome e Email.");
      return;
    }

    const todayDate = new Intl.DateTimeFormat("it-IT", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date());

    let targetLead: Lead;
    if (modalMode === "add") {
      targetLead = {
        id: "lead-" + Date.now(),
        name: formData.name.trim(),
        business: formData.business.trim() || "Attività Privata",
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        plan: formData.plan,
        date: todayDate,
        status: formData.status,
        notes: formData.notes.trim(),
      };
      setLeads((prev) => [targetLead, ...prev]);
    } else {
      const existing = leads.find((l) => l.id === editingId);
      targetLead = {
        id: editingId!,
        name: formData.name.trim(),
        business: formData.business.trim() || "Attività Privata",
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        plan: formData.plan,
        date: existing?.date || todayDate,
        status: formData.status,
        notes: formData.notes.trim(),
      };
      setLeads((prev) =>
        prev.map((lead) => (lead.id === editingId ? targetLead : lead))
      );
    }

    try {
      await fetch("/api/admin/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lead: targetLead }),
      });
      showToast(modalMode === "add" ? "Richiesta creata" : "Modifiche salvate");
    } catch {}

    setIsModalOpen(false);
  };

  const loadDemoData = () => {
    setLeads([
      {
        id: "lead-1",
        name: "Marco Ferrara",
        business: "Trattoria del Porto",
        email: "info@trattoriadelporto.it",
        phone: "+39 347 1122334",
        plan: "Vetrina Smart (59,99€)",
        date: "Oggi, 11:42",
        status: "Nuovo",
        notes: "Richiesta menu QR e modulo prenotazione",
      },
      {
        id: "lead-2",
        name: "Avv. Laura Russo",
        business: "Studio Legale Salerno Centro",
        email: "studio.russo@legalmail.it",
        phone: "+39 333 4455667",
        plan: "Vetrina Pro (79,99€)",
        date: "Ieri, 16:15",
        status: "In Lavorazione",
        notes: "Bozza grafica concordata per lunedì",
      },
    ]);
    setPlanCounts({ smart: 1, pro: 1, ecom: 1 });
  };

  const clearAllData = () => {
    if (confirm("Attenzione: vuoi davvero azzerare tutte le richieste e i piani attivi?")) {
      setLeads([]);
      setPlanCounts({ smart: 0, pro: 0, ecom: 0 });
    }
  };

  const adjustPlan = async (type: "smart" | "pro" | "ecom", delta: number) => {
    const updated = {
      ...planCounts,
      [type]: Math.max(0, planCounts[type] + delta),
    };
    setPlanCounts(updated);
    try {
      localStorage.setItem("southdv_admin_plans_v2", JSON.stringify(updated));
      await fetch("/api/admin/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plans: updated }),
      });
      showToast("Piani aggiornati");
    } catch {}
  };

  const totalLeads = leads.length;
  const newLeadsCount = leads.filter((l) => l.status === "Nuovo").length;
  const totalActivePlans = planCounts.smart + planCounts.pro + planCounts.ecom;
  const parseNumPrice = (str: string | undefined, def: number) => {
    if (!str) return def;
    const clean = str.replace(/[^\d.,]/g, "").replace(",", ".");
    const val = parseFloat(clean);
    return isNaN(val) ? def : val;
  };

  const smartPrice = parseNumPrice(pricingConfig.subscription[0]?.priceMonthly, 59.99);
  const proPrice = parseNumPrice(pricingConfig.subscription[1]?.priceMonthly, 79.99);
  const ecomPrice = parseNumPrice(pricingConfig.subscription[2]?.priceMonthly, 109.99);

  const totalMRR =
    planCounts.smart * smartPrice + planCounts.pro * proPrice + planCounts.ecom * ecomPrice;

  const filteredLeads = leads.filter((lead) => {
    const matchesStatus = statusFilter === "ALL" || lead.status === statusFilter;
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !query ||
      lead.name.toLowerCase().includes(query) ||
      lead.business.toLowerCase().includes(query) ||
      lead.email.toLowerCase().includes(query) ||
      lead.plan.toLowerCase().includes(query) ||
      (lead.notes && lead.notes.toLowerCase().includes(query));
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-transparent text-black py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Top Notification Toast */}
        {saveSuccessMsg && (
          <div className="p-4 border-2 border-black bg-emerald-100 text-emerald-950 font-mono text-xs font-black uppercase flex items-center justify-between shadow-[4px_4px_0px_0px_#000000] animate-bounce">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-700" />
              <span>{saveSuccessMsg}</span>
            </div>
            <button onClick={() => setSaveSuccessMsg(null)}>
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Top Admin Navbar */}
        <div className="p-6 border-2 border-black bg-white shadow-[6px_6px_0px_0px_#000000] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xl font-black tracking-tight text-black">
              southdv<span className="text-[#1c9cf0]">.studio</span>
            </span>
            <span className="px-2.5 py-0.5 text-[10px] font-mono font-black uppercase bg-[#1c9cf0] text-white border border-black shadow-[2px_2px_0px_0px_#000000]">
              Admin Panel
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 border border-emerald-300">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              2FA Attivo
            </span>
            {isCloudSync ? (
              <span className="hidden md:inline-flex items-center gap-1 text-[11px] font-mono font-bold text-sky-700 bg-sky-50 px-2 py-0.5 border border-sky-300">
                ☁️ Supabase Sincronizzato
              </span>
            ) : (
              <span className="hidden md:inline-flex items-center gap-1 text-[10px] font-mono text-zinc-500 bg-zinc-100 px-2 py-0.5 border border-zinc-300">
                💾 Modalità Offline
              </span>
            )}
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <Link
              href="/"
              target="_blank"
              className="font-mono text-xs font-bold text-zinc-700 hover:text-black flex items-center gap-1 transition-colors"
            >
              <span>Vedi Sito</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>

            <Link
              href="/portfolio"
              target="_blank"
              className="font-mono text-xs font-bold text-zinc-700 hover:text-black flex items-center gap-1 transition-colors"
            >
              <span>Portfolio Live</span>
              <Eye className="w-3.5 h-3.5" />
            </Link>

            <button
              onClick={handleLogout}
              disabled={loggingOut}
              className="inline-flex items-center gap-2 px-4 py-2 bg-black text-white hover:bg-[#f4212e] font-mono text-xs font-black uppercase tracking-wider border-2 border-black shadow-[3px_3px_0px_0px_#000000] hover:shadow-[1px_1px_0px_0px_#000000] hover:translate-x-[1px] hover:translate-y-[1px] transition-all"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{loggingOut ? "Uscita..." : "Disconnetti"}</span>
            </button>
          </div>
        </div>

        {/* 4 Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 border-2 border-black bg-white shadow-[4px_4px_0px_0px_#000000]">
            <div className="flex items-center justify-between text-zinc-500 mb-2 font-mono text-xs uppercase font-bold">
              <span>Richieste Bozze</span>
              <Mail className="w-4 h-4 text-[#1c9cf0]" />
            </div>
            <div className="text-3xl font-black text-black font-mono">{totalLeads}</div>
            <div className="text-[11px] font-mono text-zinc-500 font-bold mt-1">
              {newLeadsCount > 0 ? (
                <span className="text-[#1c9cf0] font-black">+{newLeadsCount} nuove in attesa</span>
              ) : (
                "Nessuna nuova richiesta"
              )}
            </div>
          </div>

          <div className="p-6 border-2 border-black bg-white shadow-[4px_4px_0px_0px_#000000]">
            <div className="flex items-center justify-between text-zinc-500 mb-2 font-mono text-xs uppercase font-bold">
              <span>Lavori Svolti</span>
              <FolderGit2 className="w-4 h-4 text-[#1c9cf0]" />
            </div>
            <div className="text-3xl font-black text-black font-mono">{projects.length}</div>
            <div className="text-[11px] font-mono text-zinc-600 mt-1">
              {projects.filter((p) => p.featuredInHome !== false).length} in Showcase Home
            </div>
          </div>

          <div className="p-6 border-2 border-black bg-white shadow-[4px_4px_0px_0px_#000000]">
            <div className="flex items-center justify-between text-zinc-500 mb-2 font-mono text-xs uppercase font-bold">
              <span>Piani Attivi & MRR</span>
              <CreditCard className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-3xl font-black text-black font-mono">
              {totalMRR.toLocaleString("it-IT", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}€
            </div>
            <div className="text-[11px] font-mono text-emerald-600 font-bold mt-1">
              {totalActivePlans} abbonamenti attivi
            </div>
          </div>

          <div className="p-6 border-2 border-black bg-white shadow-[4px_4px_0px_0px_#1c9cf0]">
            <div className="flex items-center justify-between text-zinc-500 mb-2 font-mono text-xs uppercase font-bold">
              <span>Google Authenticator</span>
              <Smartphone className="w-4 h-4 text-[#1c9cf0]" />
            </div>
            <div className="text-2xl font-black text-black font-mono flex items-center gap-2">
              <span>2FA ATTIVO</span>
            </div>
            <div className="text-[11px] font-mono text-zinc-600 mt-1 flex items-center gap-1.5">
              <RefreshCw className="w-3 h-3 animate-spin text-[#1c9cf0]" />
              <span>Nuovo codice in {timeRemaining}s</span>
            </div>
          </div>
        </div>

        {/* Dashboard Navigation Tabs */}
        <div className="flex flex-wrap gap-3 border-b-2 border-black pb-4 font-mono text-xs">
          <button
            onClick={() => setActiveTab("leads")}
            className={`px-5 py-2.5 font-black uppercase tracking-wider border-2 border-black transition-all ${
              activeTab === "leads"
                ? "bg-[#1c9cf0] text-white shadow-[3px_3px_0px_0px_#000000]"
                : "bg-white text-black shadow-[3px_3px_0px_0px_#e5e7eb] hover:shadow-[3px_3px_0px_0px_#000000]"
            }`}
          >
            📋 Richieste Bozze & Clienti ({leads.length})
          </button>

          <button
            onClick={() => setActiveTab("subscriptions")}
            className={`px-5 py-2.5 font-black uppercase tracking-wider border-2 border-black transition-all ${
              activeTab === "subscriptions"
                ? "bg-[#1c9cf0] text-white shadow-[3px_3px_0px_0px_#000000]"
                : "bg-white text-black shadow-[3px_3px_0px_0px_#e5e7eb] hover:shadow-[3px_3px_0px_0px_#000000]"
            }`}
          >
            💳 Clienti in Abbonamento (
            {
              subscriptions.filter(
                (s) => s.status === "Attivo" || s.status === "In Rinnovo"
              ).length
            }
            )
          </button>

          <button
            onClick={() => setActiveTab("projects")}
            className={`px-5 py-2.5 font-black uppercase tracking-wider border-2 border-black transition-all ${
              activeTab === "projects"
                ? "bg-[#1c9cf0] text-white shadow-[3px_3px_0px_0px_#000000]"
                : "bg-white text-black shadow-[3px_3px_0px_0px_#e5e7eb] hover:shadow-[3px_3px_0px_0px_#000000]"
            }`}
          >
            🎨 Ultimi Lavori Svolti ({projects.length})
          </button>

          <button
            onClick={() => setActiveTab("plans")}
            className={`px-5 py-2.5 font-black uppercase tracking-wider border-2 border-black transition-all ${
              activeTab === "plans"
                ? "bg-[#1c9cf0] text-white shadow-[3px_3px_0px_0px_#000000]"
                : "bg-white text-black shadow-[3px_3px_0px_0px_#e5e7eb] hover:shadow-[3px_3px_0px_0px_#000000]"
            }`}
          >
            💰 Piani & Listino Prezzi ({totalActivePlans} Attivi)
          </button>

          <button
            onClick={() => setActiveTab("glass")}
            className={`px-5 py-2.5 font-black uppercase tracking-wider border-2 border-black transition-all ${
              activeTab === "glass"
                ? "bg-[#1c9cf0] text-white shadow-[3px_3px_0px_0px_#000000]"
                : "bg-white text-black shadow-[3px_3px_0px_0px_#e5e7eb] hover:shadow-[3px_3px_0px_0px_#000000]"
            }`}
          >
            ✨ Gestione Glass
          </button>

          <button
            onClick={() => setActiveTab("security")}
            className={`px-5 py-2.5 font-black uppercase tracking-wider border-2 border-black transition-all ${
              activeTab === "security"
                ? "bg-[#1c9cf0] text-white shadow-[3px_3px_0px_0px_#000000]"
                : "bg-white text-black shadow-[3px_3px_0px_0px_#e5e7eb] hover:shadow-[3px_3px_0px_0px_#000000]"
            }`}
          >
            🛡️ Sicurezza & 2FA TOTP
          </button>
        </div>

        {/* =========================================================================
            TAB 2: GESTIONE ULTIMI LAVORI SVOLTI & PORTFOLIO
           ========================================================================= */}
        {activeTab === "projects" && (
          <div className="space-y-6">
            {/* Header Toolbar */}
            <div className="p-6 border-2 border-black bg-white shadow-[6px_6px_0px_0px_#000000] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-black text-black font-mono uppercase flex items-center gap-2">
                  <FolderGit2 className="w-5 h-5 text-[#1c9cf0]" />
                  Gestione Ultimi Lavori & Portfolio
                </h2>
                <p className="text-xs text-zinc-600 font-mono mt-1">
                  Aggiungi, modifica o rimuovi i progetti mostrati nella sezione <strong>Ultimi Lavori</strong> in Homepage e nella pagina <strong>Portfolio</strong>.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={openAddProjectModal}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#1c9cf0] hover:bg-[#1a8cd8] text-white font-mono text-xs font-black uppercase tracking-wider border-2 border-black shadow-[3px_3px_0px_0px_#000000] hover:shadow-[1px_1px_0px_0px_#000000] hover:translate-x-[1px] hover:translate-y-[1px] transition-all"
                >
                  <Plus className="w-4 h-4 stroke-[3]" />
                  <span>Nuovo Lavoro</span>
                </button>

                <button
                  type="button"
                  onClick={resetDefaultProjects}
                  className="inline-flex items-center gap-1.5 px-3 py-2.5 bg-zinc-100 hover:bg-zinc-200 text-black font-mono text-xs font-bold uppercase border-2 border-black shadow-[2px_2px_0px_0px_#000000] hover:shadow-[1px_1px_0px_0px_#000000] transition-all"
                  title="Ripristina i 6 lavori predefiniti"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  <span>Ripristina Default</span>
                </button>
              </div>
            </div>

            {/* Filter Pills & Search for Projects */}
            <div className="p-4 border-2 border-black bg-white shadow-[4px_4px_0px_0px_#000000] flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 font-mono text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-zinc-500 font-bold uppercase text-[10px] mr-1 flex items-center gap-1">
                  <SlidersHorizontal className="w-3.5 h-3.5" /> Categoria:
                </span>
                <button
                  type="button"
                  onClick={() => setProjectCategoryFilter("ALL")}
                  className={`px-3 py-1.5 border border-black font-bold uppercase text-[11px] transition-all ${
                    projectCategoryFilter === "ALL"
                      ? "bg-black text-white shadow-[2px_2px_0px_0px_#000000]"
                      : "bg-zinc-50 hover:bg-zinc-100 text-black"
                  }`}
                >
                  Tutti ({projects.length})
                </button>
                {PROJECT_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setProjectCategoryFilter(cat)}
                    className={`px-3 py-1.5 border border-black font-bold uppercase text-[11px] transition-all ${
                      projectCategoryFilter === cat
                        ? "bg-[#1c9cf0] text-white shadow-[2px_2px_0px_0px_#000000]"
                        : "bg-zinc-50 hover:bg-zinc-100 text-black"
                    }`}
                  >
                    {cat} ({projects.filter((p) => p.category === cat).length})
                  </button>
                ))}
              </div>

              {/* Search Box */}
              <div className="relative min-w-[240px]">
                <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Cerca per titolo, tag o descrizione..."
                  value={projectSearchQuery}
                  onChange={(e) => setProjectSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-8 py-1.5 border-2 border-black bg-zinc-50 font-mono text-xs focus:bg-white focus:outline-none focus:border-[#1c9cf0]"
                />
                {projectSearchQuery && (
                  <button
                    type="button"
                    onClick={() => setProjectSearchQuery("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-black"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Projects Grid Cards */}
            {filteredProjects.length === 0 ? (
              <div className="p-16 text-center font-mono border-2 border-black bg-white shadow-[6px_6px_0px_0px_#000000]">
                <div className="inline-flex p-3 border-2 border-black bg-zinc-100 shadow-[3px_3px_0px_0px_#000000] mb-4">
                  <FolderGit2 className="w-6 h-6 text-zinc-400" />
                </div>
                <h3 className="text-sm font-black uppercase tracking-wider text-black">
                  Nessun lavoro trovato
                </h3>
                <p className="text-xs text-zinc-500 mt-1.5 max-w-md mx-auto leading-relaxed">
                  Non ci sono progetti corrispondenti ai filtri. Clicca &quot;Nuovo Lavoro&quot; per aggiungerne uno o ripristina quelli predefiniti.
                </p>
                <div className="mt-5 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={openAddProjectModal}
                    className="px-4 py-2 bg-[#1c9cf0] text-white border-2 border-black font-black uppercase text-xs shadow-[3px_3px_0px_0px_#000000]"
                  >
                    + Aggiungi Nuovo Lavoro
                  </button>
                  <button
                    type="button"
                    onClick={resetDefaultProjects}
                    className="px-4 py-2 bg-zinc-100 text-black border-2 border-black font-bold uppercase text-xs shadow-[2px_2px_0px_0px_#000000]"
                  >
                    Ripristina Default
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.map((p) => (
                  <div
                    key={p.id}
                    className="border-2 border-black bg-white shadow-[6px_6px_0px_0px_#000000] flex flex-col justify-between"
                  >
                    <div>
                      {/* Thumbnail & Badges */}
                      <div className="relative aspect-[16/10] overflow-hidden bg-zinc-100 border-b-2 border-black">
                        <img
                          src={p.image}
                          alt={p.client}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                          <span className={`font-mono text-[10px] font-black uppercase px-2 py-0.5 border border-black shadow-[2px_2px_0px_0px_#000000] ${
                            p.category === "Ristorazione" ? "bg-[#f4212e] text-white" : "bg-[#1c9cf0] text-white"
                          }`}>
                            {p.category}
                          </span>
                        </div>

                        {p.featuredInHome !== false ? (
                          <div className="absolute top-2.5 right-2.5">
                            <span className="font-mono text-[10px] font-black uppercase px-2 py-0.5 border border-black bg-amber-300 text-black shadow-[2px_2px_0px_0px_#000000] flex items-center gap-1">
                              <Star className="w-3 h-3 fill-amber-500 text-black" />
                              <span>In Home</span>
                            </span>
                          </div>
                        ) : (
                          <div className="absolute top-2.5 right-2.5">
                            <span className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 border border-black bg-zinc-200 text-zinc-700 shadow-[2px_2px_0px_0px_#000000]">
                              Solo Portfolio
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Info & Content */}
                      <div className="p-5 font-mono">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-lg font-black text-black">{p.client}</h3>
                          <span className="px-2 py-0.5 border border-black bg-zinc-100 text-[10px] font-bold shrink-0">
                            {p.plan}
                          </span>
                        </div>

                        <p className="mt-2 text-xs text-zinc-600 line-clamp-3 leading-relaxed">
                          {p.description}
                        </p>

                        {/* Project Link if present */}
                        {p.link && (
                          <div className="mt-3">
                            <a
                              href={p.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#1c9cf0] hover:underline break-all"
                            >
                              <ExternalLink className="w-3 h-3 shrink-0" />
                              <span className="truncate max-w-[240px]">{p.link}</span>
                            </a>
                          </div>
                        )}

                        {/* Tag Chips */}
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {p.tags.map((t, i) => (
                            <span
                              key={i}
                              className="px-2 py-0.5 border border-black text-[10px] bg-zinc-50 font-bold"
                            >
                              #{t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Card Actions Footer */}
                    <div className="p-4 border-t-2 border-black bg-zinc-50 flex items-center justify-between font-mono text-xs">
                      <button
                        type="button"
                        onClick={() => toggleFeaturedInHome(p.id)}
                        className={`px-2.5 py-1.5 border border-black text-[11px] font-bold uppercase transition-all flex items-center gap-1 ${
                          p.featuredInHome !== false
                            ? "bg-amber-100 hover:bg-amber-200 text-black shadow-[1px_1px_0px_0px_#000000]"
                            : "bg-white hover:bg-zinc-100 text-zinc-600 shadow-[1px_1px_0px_0px_#000000]"
                        }`}
                        title="Attiva/disattiva presenza in Homepage"
                      >
                        <Star className={`w-3 h-3 ${p.featuredInHome !== false ? "fill-amber-500 text-black" : ""}`} />
                        <span>{p.featuredInHome !== false ? "In Home" : "+ Metti in Home"}</span>
                      </button>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => convertProjectToSubscription(p)}
                          className="px-2.5 py-1.5 bg-[#1c9cf0] hover:bg-[#1a8cd8] text-white font-mono text-[11px] font-black uppercase border border-black shadow-[2px_2px_0px_0px_#000000] flex items-center gap-1 transition-all"
                          title="Attiva canone abbonamento per questo lavoro"
                        >
                          <CreditCard className="w-3 h-3" />
                          <span>Abbonamento</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => openEditProjectModal(p)}
                          className="px-3 py-1.5 bg-black hover:bg-zinc-800 text-white font-mono text-[11px] font-black uppercase border border-black shadow-[2px_2px_0px_0px_#000000] flex items-center gap-1 transition-all"
                        >
                          <Edit3 className="w-3 h-3" />
                          <span>Modifica</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => deleteProject(p.id)}
                          className="p-1.5 bg-white hover:bg-red-50 text-[#f4212e] border border-black shadow-[2px_2px_0px_0px_#000000] transition-all"
                          title="Elimina progetto"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* =========================================================================
            TAB 1: LEADS & REQUESTS
           ========================================================================= */}
        {activeTab === "leads" && (
          <div className="space-y-6">
            <div className="p-6 border-2 border-black bg-white shadow-[6px_6px_0px_0px_#000000] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-black text-black font-mono uppercase">
                  Gestione Richieste Bozze & Clienti
                </h2>
                <p className="text-xs text-zinc-600 font-mono mt-1">
                  Aggiungi, modifica lo stato, invia le bozze via email o gestisci i tuoi clienti.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={loadLeads}
                  disabled={isLoadingLeads}
                  className="inline-flex items-center gap-1.5 px-3 py-2.5 bg-white hover:bg-zinc-100 text-black font-mono text-xs font-bold uppercase border-2 border-black shadow-[2px_2px_0px_0px_#000000] hover:shadow-[1px_1px_0px_0px_#000000] transition-all"
                  title="Ricarica le richieste da Supabase"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isLoadingLeads ? "animate-spin text-[#1c9cf0]" : ""}`} />
                  <span>{isLoadingLeads ? "Aggiornamento..." : "Ricarica"}</span>
                </button>

                <button
                  type="button"
                  onClick={openAddModal}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#1c9cf0] hover:bg-[#1a8cd8] text-white font-mono text-xs font-black uppercase tracking-wider border-2 border-black shadow-[3px_3px_0px_0px_#000000] hover:shadow-[1px_1px_0px_0px_#000000] hover:translate-x-[1px] hover:translate-y-[1px] transition-all"
                >
                  <Plus className="w-4 h-4 stroke-[3]" />
                  <span>Nuova Richiesta</span>
                </button>

                <button
                  type="button"
                  onClick={loadDemoData}
                  className="inline-flex items-center gap-1.5 px-3 py-2.5 bg-zinc-100 hover:bg-zinc-200 text-black font-mono text-xs font-bold uppercase border-2 border-black shadow-[2px_2px_0px_0px_#000000] hover:shadow-[1px_1px_0px_0px_#000000] transition-all"
                  title="Carica dati demo per testare le funzioni"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  <span>Carica Demo</span>
                </button>

                {leads.length > 0 && (
                  <button
                    type="button"
                    onClick={clearAllData}
                    className="inline-flex items-center gap-1.5 px-3 py-2.5 bg-red-50 hover:bg-red-100 text-[#f4212e] font-mono text-xs font-bold uppercase border-2 border-[#f4212e] shadow-[2px_2px_0px_0px_#f4212e] transition-all"
                    title="Azzera tutte le richieste"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Azzera Dati</span>
                  </button>
                )}
              </div>
            </div>

            {/* Filters & Search Toolbar */}
            <div className="p-4 border-2 border-black bg-white shadow-[4px_4px_0px_0px_#000000] flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 font-mono text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-zinc-500 font-bold uppercase text-[10px] mr-1 flex items-center gap-1">
                  <SlidersHorizontal className="w-3.5 h-3.5" /> Filtra:
                </span>
                <button
                  type="button"
                  onClick={() => setStatusFilter("ALL")}
                  className={`px-3 py-1.5 border border-black font-bold uppercase text-[11px] transition-all ${
                    statusFilter === "ALL"
                      ? "bg-black text-white shadow-[2px_2px_0px_0px_#000000]"
                      : "bg-zinc-50 hover:bg-zinc-100 text-black"
                  }`}
                >
                  Tutti ({leads.length})
                </button>
                <button
                  type="button"
                  onClick={() => setStatusFilter("Nuovo")}
                  className={`px-3 py-1.5 border border-black font-bold uppercase text-[11px] transition-all ${
                    statusFilter === "Nuovo"
                      ? "bg-red-500 text-white shadow-[2px_2px_0px_0px_#000000]"
                      : "bg-red-50 hover:bg-red-100 text-red-700"
                  }`}
                >
                  🔴 Nuovi ({leads.filter((l) => l.status === "Nuovo").length})
                </button>
                <button
                  type="button"
                  onClick={() => setStatusFilter("In Lavorazione")}
                  className={`px-3 py-1.5 border border-black font-bold uppercase text-[11px] transition-all ${
                    statusFilter === "In Lavorazione"
                      ? "bg-amber-500 text-white shadow-[2px_2px_0px_0px_#000000]"
                      : "bg-amber-50 hover:bg-amber-100 text-amber-800"
                  }`}
                >
                  🟡 In Lavorazione ({leads.filter((l) => l.status === "In Lavorazione").length})
                </button>
                <button
                  type="button"
                  onClick={() => setStatusFilter("Bozza Pronta")}
                  className={`px-3 py-1.5 border border-black font-bold uppercase text-[11px] transition-all ${
                    statusFilter === "Bozza Pronta"
                      ? "bg-[#1c9cf0] text-white shadow-[2px_2px_0px_0px_#000000]"
                      : "bg-sky-50 hover:bg-sky-100 text-sky-800"
                  }`}
                >
                  🔵 Bozza Pronta ({leads.filter((l) => l.status === "Bozza Pronta").length})
                </button>
                <button
                  type="button"
                  onClick={() => setStatusFilter("Completato")}
                  className={`px-3 py-1.5 border border-black font-bold uppercase text-[11px] transition-all ${
                    statusFilter === "Completato"
                      ? "bg-emerald-600 text-white shadow-[2px_2px_0px_0px_#000000]"
                      : "bg-emerald-50 hover:bg-emerald-100 text-emerald-800"
                  }`}
                >
                  🟢 Completati ({leads.filter((l) => l.status === "Completato").length})
                </button>
              </div>

              <div className="relative min-w-[240px]">
                <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Cerca cliente, email o piano..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-8 py-1.5 border-2 border-black bg-zinc-50 font-mono text-xs focus:bg-white focus:outline-none focus:border-[#1c9cf0]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-black"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Table Container */}
            <div className="border-2 border-black bg-white shadow-[6px_6px_0px_0px_#000000] overflow-hidden">
              <div className="overflow-x-auto">
                {filteredLeads.length === 0 ? (
                  <div className="p-16 text-center font-mono">
                    <div className="inline-flex p-3 border-2 border-black bg-zinc-100 shadow-[3px_3px_0px_0px_#000000] mb-4">
                      <Mail className="w-6 h-6 text-zinc-400" />
                    </div>
                    <h3 className="text-sm font-black uppercase tracking-wider text-black">
                      Nessuna richiesta presente
                    </h3>
                    <p className="text-xs text-zinc-500 mt-1.5 max-w-md mx-auto leading-relaxed">
                      {leads.length === 0
                        ? "I dati sono attualmente azzerati. Usa il pulsante '+ Nuova Richiesta' in alto per registrare un nuovo cliente."
                        : "Nessun risultato corrisponde ai filtri selezionati."}
                    </p>
                    <div className="mt-5 flex items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={openAddModal}
                        className="px-4 py-2 bg-[#1c9cf0] text-white border-2 border-black font-black uppercase text-xs shadow-[3px_3px_0px_0px_#000000]"
                      >
                        + Aggiungi Nuova Richiesta
                      </button>
                      {leads.length === 0 && (
                        <button
                          type="button"
                          onClick={loadDemoData}
                          className="px-4 py-2 bg-zinc-100 text-black border-2 border-black font-bold uppercase text-xs shadow-[2px_2px_0px_0px_#000000]"
                        >
                          Carica Esempio Demo
                        </button>
                      )}
                    </div>
                  </div>
                ) : (
                  <table className="w-full text-left font-mono text-xs">
                    <thead className="bg-zinc-100 border-b-2 border-black uppercase text-[11px] font-black">
                      <tr>
                        <th className="p-4">Cliente / Attività</th>
                        <th className="p-4">Piano Richiesto</th>
                        <th className="p-4">Data</th>
                        <th className="p-4">Stato Richiesta</th>
                        <th className="p-4">Note / Dettagli</th>
                        <th className="p-4 text-right">Azioni Rapide</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-200">
                      {filteredLeads.map((lead) => (
                        <tr key={lead.id} className="hover:bg-zinc-50 transition-colors">
                          <td className="p-4">
                            <div className="font-black text-black">{lead.name}</div>
                            <div className="text-zinc-600 text-[11px] font-bold">{lead.business}</div>
                            <div className="mt-0.5 flex flex-col gap-0.5">
                              <a
                                href={`mailto:${lead.email}`}
                                className="text-[#1c9cf0] hover:underline text-[11px] break-all"
                              >
                                {lead.email}
                              </a>
                              {lead.phone && (
                                <span className="text-zinc-500 text-[10px] flex items-center gap-1">
                                  <Phone className="w-2.5 h-2.5 text-zinc-400" />
                                  {lead.phone}
                                </span>
                              )}
                            </div>
                          </td>

                          <td className="p-4 font-bold text-black">
                            <span className="px-2.5 py-1 border border-black bg-zinc-100 inline-block font-black text-[11px]">
                              {lead.plan}
                            </span>
                          </td>

                          <td className="p-4 text-zinc-600 whitespace-nowrap">{lead.date}</td>

                          <td className="p-4">
                            <select
                              value={lead.status}
                              onChange={(e) =>
                                updateStatus(lead.id, e.target.value as Lead["status"])
                              }
                              className={`px-2.5 py-1.5 border-2 border-black font-mono text-xs font-black uppercase transition-all cursor-pointer focus:outline-none shadow-[2px_2px_0px_0px_#000000] ${
                                lead.status === "Nuovo"
                                  ? "bg-red-50 text-red-700 border-red-600"
                                  : lead.status === "In Lavorazione"
                                  ? "bg-amber-50 text-amber-800 border-amber-600"
                                  : lead.status === "Bozza Pronta"
                                  ? "bg-sky-50 text-sky-800 border-sky-600"
                                  : "bg-emerald-50 text-emerald-800 border-emerald-600"
                              }`}
                            >
                              <option value="Nuovo">🔴 Nuovo</option>
                              <option value="In Lavorazione">🟡 In Lavorazione</option>
                              <option value="Bozza Pronta">🔵 Bozza Pronta</option>
                              <option value="Completato">🟢 Completato</option>
                            </select>
                          </td>

                          <td className="p-4 text-zinc-600 max-w-xs leading-relaxed text-[11px]">
                            {lead.notes || "—"}
                          </td>

                          <td className="p-4 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              <a
                                href={`mailto:${lead.email}?subject=Bozza%20Sito%20Web%20-%20southdv.studio&body=Gentile%20${encodeURIComponent(
                                  lead.name
                                )},%0A%0AAbbiamo%20preparato%20la%20bozza%20del%20tuo%20nuovo%20sito%20web%20per%20${encodeURIComponent(
                                  lead.business
                                )}.%0A%0APuoi%20visionarla%20e%20farci%20sapere%20cosa%20ne%20pensi!%0A%0ACordiali%20saluti,%0AIacopo%20-%20southdv.studio`}
                                title="Invia bozza via email"
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-[#1c9cf0] hover:bg-[#1a8cd8] text-white font-mono text-[11px] font-black uppercase border border-black shadow-[2px_2px_0px_0px_#000000] hover:translate-x-[1px] hover:translate-y-[1px] transition-all"
                              >
                                <Mail className="w-3 h-3" />
                                <span className="hidden sm:inline">Invia Bozza</span>
                              </a>

                              <button
                                type="button"
                                onClick={() => convertLeadToSubscription(lead)}
                                title="Trasforma questa richiesta in cliente abbonato"
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white font-mono text-[11px] font-black uppercase border border-black shadow-[2px_2px_0px_0px_#000000] hover:translate-x-[1px] hover:translate-y-[1px] transition-all"
                              >
                                <CreditCard className="w-3 h-3" />
                                <span className="hidden sm:inline">Abbonato</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => openEditModal(lead)}
                                title="Modifica cliente"
                                className="p-1.5 bg-zinc-100 hover:bg-zinc-200 text-black border border-black shadow-[2px_2px_0px_0px_#000000] hover:translate-x-[1px] hover:translate-y-[1px] transition-all"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>

                              <button
                                type="button"
                                onClick={() => deleteLead(lead.id)}
                                title="Elimina richiesta"
                                className="p-1.5 bg-white hover:bg-red-50 text-[#f4212e] border border-black shadow-[2px_2px_0px_0px_#000000] hover:translate-x-[1px] hover:translate-y-[1px] transition-all"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB: CLIENTS WITH SUBSCRIPTION (ABBONATI & CANONI)
           ========================================================================= */}
        {activeTab === "subscriptions" && (
          <AdminSubscriptionsSection
            subscriptions={subscriptions}
            projects={projects}
            isCloud={isCloudSubscriptions}
            isLoading={isLoadingSubscriptions}
            onRefresh={loadSubscriptions}
            onSave={handleSaveSubscription}
            onDelete={handleDeleteSubscription}
            prefilledNewItem={prefilledSub}
            onClearPrefill={() => setPrefilledSub(null)}
          />
        )}

        {/* =========================================================================
            TAB 3: PLANS & PRICING
           ========================================================================= */}
        {activeTab === "plans" && (
          <div className="space-y-8">
            {/* Top Config Header Card */}
            <div className="p-6 border-2 border-black bg-white shadow-[6px_6px_0px_0px_#000000] flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 text-[10px] font-mono font-black uppercase bg-[#1c9cf0] text-white border border-black shadow-[2px_2px_0px_0px_#000000]">
                    ✦ Personalizzazione Listino
                  </span>
                  <span
                    className={`px-2 py-0.5 text-[10px] font-mono font-bold uppercase border border-black ${
                      isCloudPricing
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {isCloudPricing ? "🟢 Cloud Supabase" : "🟡 Locale"}
                  </span>
                </div>
                <h2 className="text-2xl font-black text-black font-mono tracking-tight">
                  Decidi i Prezzi di Tutti i Piani
                </h2>
                <p className="text-xs text-zinc-600 font-mono mt-1 max-w-2xl leading-relaxed">
                  Modifica i campi qui sotto e clicca su <strong className="text-black">Salva Modifiche Prezzi</strong>. Le nuove tariffe appariranno immediatamente nella Homepage, nella pagina Prezzi e nel modulo di Richiesta Bozza.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={handleResetPricing}
                  className="px-4 py-2.5 bg-zinc-100 hover:bg-zinc-200 border-2 border-black font-mono text-xs font-bold uppercase shadow-[2px_2px_0px_0px_#000000] transition-all flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Ripristina</span>
                </button>
                <button
                  type="button"
                  onClick={handleSavePricing}
                  disabled={isSavingPricing}
                  className="px-6 py-2.5 bg-[#1c9cf0] hover:bg-[#1a8cd8] text-white border-2 border-black font-mono text-xs font-black uppercase shadow-[3px_3px_0px_0px_#000000] hover:shadow-[1px_1px_0px_0px_#000000] hover:translate-x-[2px] hover:translate-y-[2px] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isSavingPricing ? (
                    <RefreshCw className="w-4 h-4 animate-spin" />
                  ) : (
                    <Save className="w-4 h-4" />
                  )}
                  <span>{isSavingPricing ? "Salvataggio..." : "Salva Prezzi"}</span>
                </button>
              </div>
            </div>

            {/* Success Alert */}
            {pricingSuccessMsg && (
              <div className="p-4 border-2 border-black bg-emerald-100 text-emerald-950 font-mono text-xs font-bold shadow-[4px_4px_0px_0px_#000000] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                  <span>{pricingSuccessMsg}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setPricingSuccessMsg(null)}
                  className="text-emerald-900 hover:text-black font-black"
                >
                  ✕
                </button>
              </div>
            )}

            {/* =========================================================================
                SECTION 1: ONETIME PLANS (IN PRIMO PIANO)
               ========================================================================= */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b-2 border-black pb-2">
                <div className="flex items-center gap-3">
                  <span className="px-2.5 py-1 text-xs font-mono font-black uppercase bg-black text-white shadow-[2px_2px_0px_0px_#1c9cf0]">
                    ✦ Piani Una Tantum (In Evidenza)
                  </span>
                  <span className="text-xs font-mono text-zinc-600 hidden sm:inline">
                    Codice proprietario 100% senza abbonamento obbligatorio
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {pricingConfig.oneTime.map((plan, idx) => (
                  <div
                    key={plan.id}
                    className={`p-6 border-2 border-black bg-white flex flex-col justify-between ${
                      plan.highlight
                        ? "shadow-[6px_6px_0px_0px_#1c9cf0]"
                        : "shadow-[6px_6px_0px_0px_#000000]"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-mono text-xs font-bold text-zinc-400">
                          /{plan.num}
                        </span>
                        {plan.highlight && (
                          <span className="px-2 py-0.5 text-[10px] font-mono font-black uppercase bg-[#1c9cf0] text-white border border-black shadow-[2px_2px_0px_0px_#000000]">
                            Più Richiesto
                          </span>
                        )}
                      </div>

                      <h3 className="text-xl font-black text-black">{plan.name}</h3>
                      <p className="font-mono text-xs text-[#1c9cf0] font-bold mt-1">
                        {plan.tagline}
                      </p>

                      {/* Editable Price Field */}
                      <div className="my-5 p-3.5 bg-zinc-50 border-2 border-black shadow-[3px_3px_0px_0px_#000000]">
                        <label className="block text-[10px] font-mono font-black uppercase text-zinc-600 mb-1.5 flex items-center justify-between">
                          <span>Prezzo Una Tantum:</span>
                          <span className="text-[#1c9cf0]">Modificabile</span>
                        </label>
                        <div className="relative">
                          <input
                            type="text"
                            value={plan.price}
                            onChange={(e) => updateOneTimePrice(idx, e.target.value)}
                            placeholder="es. 599,99€"
                            className="w-full text-2xl font-black font-mono text-black bg-white border-2 border-black px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#1c9cf0]"
                          />
                        </div>
                        <span className="text-[10px] font-mono text-zinc-500 mt-1 block">
                          Quota singola una tantum (nessun canone)
                        </span>
                      </div>

                      <p className="text-xs font-mono text-zinc-600 mb-4 leading-relaxed">
                        {plan.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t-2 border-zinc-200">
                      <span className="text-[10px] font-mono font-bold text-zinc-400 uppercase block mb-1">
                        Caratteristiche incluse:
                      </span>
                      <ul className="space-y-1 text-xs font-mono text-zinc-600">
                        {plan.features?.slice(0, 3).map((f, i) => (
                          <li key={i} className="flex items-center gap-1.5">
                            <span className="text-[#1c9cf0] font-black">✓</span>
                            <span className="truncate">{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* =========================================================================
                SECTION 2: SUBSCRIPTION PLANS (FORMULA ABBONAMENTO)
               ========================================================================= */}
            <div className="space-y-4 pt-4">
              <div className="flex items-center justify-between border-b-2 border-black pb-2">
                <div className="flex items-center gap-3">
                  <span className="px-2.5 py-1 text-xs font-mono font-black uppercase bg-[#1c9cf0] text-white shadow-[2px_2px_0px_0px_#000000]">
                    ✦ Formula Abbonamento (Tutto Incluso)
                  </span>
                  <span className="text-xs font-mono text-zinc-600 hidden sm:inline">
                    Hosting cloud, dominio e modifiche mensili continue
                  </span>
                </div>
                <div className="px-3 py-1 border-2 border-black bg-emerald-50 text-emerald-900 font-mono text-xs font-black uppercase shadow-[2px_2px_0px_0px_#000000]">
                  MRR Totale: {totalMRR.toLocaleString("it-IT", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}€
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {pricingConfig.subscription.map((plan, idx) => {
                  const clientKey = idx === 0 ? "smart" : idx === 1 ? "pro" : "ecom";
                  const activeClients = planCounts[clientKey];
                  const currentPlanPrice = idx === 0 ? smartPrice : idx === 1 ? proPrice : ecomPrice;
                  const planMRR = activeClients * currentPlanPrice;

                  return (
                    <div
                      key={plan.id}
                      className={`p-6 border-2 border-black bg-white flex flex-col justify-between ${
                        plan.highlight
                          ? "shadow-[6px_6px_0px_0px_#1c9cf0]"
                          : "shadow-[6px_6px_0px_0px_#000000]"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-mono text-xs font-bold text-zinc-400">
                            /{plan.num}
                          </span>
                          {plan.highlight && (
                            <span className="px-2 py-0.5 text-[10px] font-mono font-black uppercase bg-[#1c9cf0] text-white border border-black shadow-[2px_2px_0px_0px_#000000]">
                              Top Seller
                            </span>
                          )}
                        </div>

                        <h3 className="text-xl font-black text-black">{plan.name}</h3>
                        <p className="font-mono text-xs text-[#1c9cf0] font-bold mt-1">
                          {plan.tagline}
                        </p>

                        {/* Editable Price Inputs: Monthly and Yearly */}
                        <div className="my-5 p-3.5 bg-zinc-50 border-2 border-black shadow-[3px_3px_0px_0px_#000000] space-y-3">
                          <div>
                            <label className="block text-[10px] font-mono font-black uppercase text-zinc-600 mb-1 flex items-center justify-between">
                              <span>Canone Mensile:</span>
                              <span className="text-[#1c9cf0]">es. 59,99€</span>
                            </label>
                            <input
                              type="text"
                              value={plan.priceMonthly}
                              onChange={(e) => updateSubscriptionPrice(idx, "priceMonthly", e.target.value)}
                              className="w-full text-xl font-black font-mono text-black bg-white border-2 border-black px-3 py-1 focus:outline-none focus:ring-2 focus:ring-[#1c9cf0]"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-mono font-black uppercase text-zinc-600 mb-1 flex items-center justify-between">
                              <span>Canone Annuale (al mese):</span>
                              <span className="text-zinc-500">es. 49,99€</span>
                            </label>
                            <input
                              type="text"
                              value={plan.priceYearly}
                              onChange={(e) => updateSubscriptionPrice(idx, "priceYearly", e.target.value)}
                              className="w-full text-base font-black font-mono text-black bg-white border-2 border-black px-3 py-1 focus:outline-none focus:ring-2 focus:ring-[#1c9cf0]"
                            />
                          </div>
                        </div>

                        <p className="text-xs font-mono text-zinc-600 mb-4 leading-relaxed">
                          {plan.description}
                        </p>
                      </div>

                      {/* Active Clients & Dynamic MRR */}
                      <div className="space-y-3 pt-4 border-t-2 border-zinc-200">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs text-zinc-500 uppercase font-bold">
                            Clienti Attivi:
                          </span>
                          <span className="font-mono text-lg font-black text-black">
                            {activeClients}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-xs font-mono text-emerald-600 font-bold">
                          <span>MRR Generato:</span>
                          <span>
                            {planMRR.toLocaleString("it-IT", {
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 2,
                            })}
                            € / mese
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => adjustPlan(clientKey, -1)}
                            disabled={activeClients === 0}
                            className="py-1.5 px-3 bg-zinc-100 hover:bg-zinc-200 text-black border-2 border-black font-mono text-xs font-black uppercase shadow-[2px_2px_0px_0px_#000000] disabled:opacity-40 transition-all"
                          >
                            -1 Cliente
                          </button>
                          <button
                            type="button"
                            onClick={() => adjustPlan(clientKey, 1)}
                            className="py-1.5 px-3 bg-[#1c9cf0] hover:bg-[#1a8cd8] text-white border-2 border-black font-mono text-xs font-black uppercase shadow-[2px_2px_0px_0px_#000000] transition-all"
                          >
                            +1 Cliente
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Sticky Action Bar */}
            <div className="p-5 border-2 border-black bg-white shadow-[6px_6px_0px_0px_#000000] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#1c9cf0]" />
                <span className="font-mono text-xs font-bold text-zinc-700">
                  Tutte le modifiche ai prezzi si riflettono istantaneamente su tutte le pagine pubbliche del sito.
                </span>
              </div>
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={handleResetPricing}
                  className="flex-1 sm:flex-none px-4 py-2.5 bg-zinc-100 hover:bg-zinc-200 border-2 border-black font-mono text-xs font-bold uppercase shadow-[2px_2px_0px_0px_#000000] transition-all flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Ripristina</span>
                </button>
                <button
                  type="button"
                  onClick={handleSavePricing}
                  disabled={isSavingPricing}
                  className="flex-1 sm:flex-none px-6 py-2.5 bg-[#1c9cf0] hover:bg-[#1a8cd8] text-white border-2 border-black font-mono text-xs font-black uppercase shadow-[3px_3px_0px_0px_#000000] hover:shadow-[1px_1px_0px_0px_#000000] hover:translate-x-[2px] hover:translate-y-[2px] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isSavingPricing ? (
                    <RefreshCw className="w-4 h-4 animate-spin" />
                  ) : (
                    <Save className="w-4 h-4" />
                  )}
                  <span>{isSavingPricing ? "Salvataggio in corso..." : "Salva Modifiche Prezzi"}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 4B: GESTIONE GLASS & DASHBOARD WORKSPACE
           ========================================================================= */}
        {activeTab === "glass" && (
          <div className="space-y-6">
            {/* Header Bar */}
            <div className="border-2 border-black bg-white shadow-[6px_6px_0px_0px_#000000] p-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-black text-black font-mono uppercase flex items-center gap-2">
                    <SlidersHorizontal className="w-5 h-5 text-[#1c9cf0]" />
                    Menu Controllo Glass & Effetti Vetro
                  </h2>
                  <span
                    className={`px-2 py-0.5 font-mono text-[10px] font-black uppercase border ${
                      isCloudGlass
                        ? "bg-emerald-100 text-emerald-800 border-emerald-400"
                        : "bg-zinc-100 text-zinc-700 border-zinc-300"
                    }`}
                  >
                    {isCloudGlass ? "Cloud Sync" : "Locale JSON"}
                  </span>
                </div>
                <p className="text-xs text-zinc-600 font-mono mt-1">
                  Regola sfocatura, opacità, saturazione, tinta ed edge lighting di{" "}
                  <code className="bg-zinc-100 px-1 border border-zinc-300">AdjustableGlassDashboard</code> e delle superfici <code className="bg-zinc-100 px-1 border border-zinc-300">.glass-surface</code>.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                <button
                  type="button"
                  onClick={handleResetGlass}
                  className="px-4 py-2.5 bg-white hover:bg-zinc-100 text-black font-black uppercase border-2 border-black shadow-[3px_3px_0px_0px_#000000] flex items-center gap-1.5 transition-all"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Ripristina Default</span>
                </button>
                <button
                  type="button"
                  disabled={isSavingGlass}
                  onClick={handleSaveGlass}
                  className="px-5 py-2.5 bg-[#1c9cf0] hover:bg-sky-600 disabled:opacity-50 text-white font-black uppercase border-2 border-black shadow-[4px_4px_0px_0px_#000000] flex items-center gap-2 transition-all"
                >
                  <Save className="w-4 h-4" />
                  <span>{isSavingGlass ? "Salvataggio..." : "Salva Impostazioni Glass"}</span>
                </button>
              </div>
            </div>

            {glassSuccessMsg && (
              <div className="p-4 border-2 border-black bg-emerald-100 text-emerald-900 font-mono text-xs font-black flex items-center gap-2 shadow-[4px_4px_0px_0px_#000000]">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>{glassSuccessMsg}</span>
              </div>
            )}

            {/* Presets Strip */}
            <div className="border-2 border-black bg-white shadow-[6px_6px_0px_0px_#000000] p-6 space-y-3">
              <div className="font-mono text-xs font-black uppercase text-black flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#1c9cf0]" />
                <span>Preset Rapidi</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {GLASS_PRESETS.map((preset) => {
                  const selected = glassConfig.preset === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => applyGlassPreset(preset.config)}
                      className={`text-left p-3.5 border-2 border-black transition-all font-mono ${
                        selected
                          ? "bg-[#1c9cf0]/10 shadow-[4px_4px_0px_0px_#1c9cf0]"
                          : "bg-zinc-50 hover:bg-white shadow-[3px_3px_0px_0px_#000000]"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black uppercase text-black">
                          {preset.label}
                        </span>
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-black"
                          style={{ backgroundColor: preset.config.tint }}
                        />
                      </div>
                      <p className="text-[11px] text-zinc-600 mt-1 leading-snug">
                        {preset.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sliders Menu + Live Component Preview */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
              {/* Control Panel Menu */}
              <div className="xl:col-span-4 border-2 border-black bg-white shadow-[6px_6px_0px_0px_#000000] p-6 space-y-5 font-mono text-xs">
                <h3 className="font-black uppercase text-sm text-black border-b-2 border-black pb-2">
                  Parametri Materiale Glass
                </h3>

                {/* Blur */}
                <div className="space-y-1.5">
                  <div className="flex justify-between font-bold">
                    <label htmlFor="glass-blur">Sfocatura (Blur)</label>
                    <span className="text-[#1c9cf0] font-black">{glassConfig.blur} px</span>
                  </div>
                  <input
                    id="glass-blur"
                    type="range"
                    min={0}
                    max={40}
                    step={1}
                    value={glassConfig.blur}
                    onChange={(e) => updateGlassField("blur", Number(e.target.value))}
                    className="w-full accent-[#1c9cf0] cursor-pointer"
                  />
                </div>

                {/* Opacity */}
                <div className="space-y-1.5">
                  <div className="flex justify-between font-bold">
                    <label htmlFor="glass-opacity">Opacità Base</label>
                    <span className="text-[#1c9cf0] font-black">
                      {Math.round(glassConfig.opacity * 100)}%
                    </span>
                  </div>
                  <input
                    id="glass-opacity"
                    type="range"
                    min={0.05}
                    max={0.95}
                    step={0.01}
                    value={glassConfig.opacity}
                    onChange={(e) => updateGlassField("opacity", Number(e.target.value))}
                    className="w-full accent-[#1c9cf0] cursor-pointer"
                  />
                </div>

                {/* Saturation */}
                <div className="space-y-1.5">
                  <div className="flex justify-between font-bold">
                    <label htmlFor="glass-saturation">Saturazione Sfondo</label>
                    <span className="text-[#1c9cf0] font-black">{glassConfig.saturation}%</span>
                  </div>
                  <input
                    id="glass-saturation"
                    type="range"
                    min={80}
                    max={220}
                    step={5}
                    value={glassConfig.saturation}
                    onChange={(e) => updateGlassField("saturation", Number(e.target.value))}
                    className="w-full accent-[#1c9cf0] cursor-pointer"
                  />
                </div>

                {/* Border Radius */}
                <div className="space-y-1.5">
                  <div className="flex justify-between font-bold">
                    <label htmlFor="glass-radius">Raggio Bordi</label>
                    <span className="text-[#1c9cf0] font-black">{glassConfig.borderRadius} px</span>
                  </div>
                  <input
                    id="glass-radius"
                    type="range"
                    min={0}
                    max={28}
                    step={1}
                    value={glassConfig.borderRadius}
                    onChange={(e) => updateGlassField("borderRadius", Number(e.target.value))}
                    className="w-full accent-[#1c9cf0] cursor-pointer"
                  />
                </div>

                {/* Tint Color & Strength */}
                <div className="pt-2 border-t border-zinc-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <label htmlFor="glass-tint" className="font-bold">
                      Colore Tinta (Tint)
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        id="glass-tint"
                        type="color"
                        value={glassConfig.tint}
                        onChange={(e) => updateGlassField("tint", e.target.value)}
                        className="w-8 h-8 border-2 border-black cursor-pointer bg-white p-0.5"
                      />
                      <span className="font-black uppercase text-[11px]">{glassConfig.tint}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {["#1c9cf0", "#ffffff", "#10b981", "#f59e0b", "#0f172a"].map((hex) => (
                      <button
                        key={hex}
                        type="button"
                        onClick={() => updateGlassField("tint", hex)}
                        className={`w-6 h-6 rounded-full border-2 ${
                          glassConfig.tint.toLowerCase() === hex
                            ? "border-black scale-110 ring-2 ring-[#1c9cf0]"
                            : "border-zinc-400"
                        }`}
                        style={{ backgroundColor: hex }}
                        title={hex}
                      />
                    ))}
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between font-bold">
                      <label htmlFor="glass-tint-strength">Intensità Tinta</label>
                      <span className="text-[#1c9cf0] font-black">
                        {Math.round(glassConfig.tintStrength * 100)}%
                      </span>
                    </div>
                    <input
                      id="glass-tint-strength"
                      type="range"
                      min={0}
                      max={0.55}
                      step={0.01}
                      value={glassConfig.tintStrength}
                      onChange={(e) => updateGlassField("tintStrength", Number(e.target.value))}
                      className="w-full accent-[#1c9cf0] cursor-pointer"
                    />
                  </div>
                </div>

                {/* Edge Lighting */}
                <div className="pt-2 border-t border-zinc-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-bold text-black">Edge Lighting</div>
                      <div className="text-[10px] text-zinc-500">
                        Riflesso luminoso sui bordi vetro
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        updateGlassField("edgeLighting", !glassConfig.edgeLighting)
                      }
                      className={`px-3 py-1.5 border-2 border-black font-black uppercase text-[11px] transition-colors ${
                        glassConfig.edgeLighting
                          ? "bg-emerald-400 text-black"
                          : "bg-zinc-200 text-zinc-700"
                      }`}
                    >
                      {glassConfig.edgeLighting ? "ATTIVO" : "SPENTO"}
                    </button>
                  </div>

                  {glassConfig.edgeLighting && (
                    <div className="space-y-1.5">
                      <div className="flex justify-between font-bold">
                        <label htmlFor="glass-edge-intensity">Intensità Bordo</label>
                        <span className="text-[#1c9cf0] font-black">
                          {Math.round(glassConfig.edgeIntensity * 100)}%
                        </span>
                      </div>
                      <input
                        id="glass-edge-intensity"
                        type="range"
                        min={0}
                        max={1}
                        step={0.05}
                        value={glassConfig.edgeIntensity}
                        onChange={(e) =>
                          updateGlassField("edgeIntensity", Number(e.target.value))
                        }
                        className="w-full accent-[#1c9cf0] cursor-pointer"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Live Preview Panel */}
              <div className="xl:col-span-8 border-2 border-black shadow-[6px_6px_0px_0px_#000000] p-4 sm:p-6 relative overflow-hidden bg-gradient-to-br from-sky-200 via-white to-cyan-200">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -right-12 w-56 h-56 rounded-full bg-[#1c9cf0]/45 blur-2xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-12 left-10 w-64 h-64 rounded-full bg-indigo-400/30 blur-2xl"
                />
                <div className="relative z-10 space-y-3">
                  <div className="flex items-center justify-between font-mono text-[11px] font-black uppercase text-black">
                    <span>Anteprima Live — AdjustableGlassDashboard</span>
                    <span className="px-2 py-0.5 bg-white/80 border border-black">
                      {glassConfig.preset}
                    </span>
                  </div>

                  <AdjustableGlassDashboard
                    glassConfig={glassConfig}
                    compact
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 4: SECURITY & 2FA
           ========================================================================= */}
        {activeTab === "security" && (
          <div className="border-2 border-black bg-white shadow-[6px_6px_0px_0px_#000000] p-8 space-y-6">
            <div className="flex items-start justify-between border-b-2 border-black pb-6">
              <div>
                <h2 className="text-xl font-black text-black font-mono uppercase flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-600" />
                  Impostazioni di Sicurezza & Autenticazione a Due Fattori
                </h2>
                <p className="text-xs text-zinc-600 font-mono mt-1">
                  Protezione basata su standard crittografico RFC 6238 (TOTP) compatibile con Google Authenticator.
                </p>
              </div>

              <span className="px-3 py-1 bg-emerald-100 text-emerald-800 font-mono text-xs font-black uppercase border border-emerald-400">
                Attivo & Protetto
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-mono text-xs">
              <div className="p-5 border-2 border-black bg-zinc-50 space-y-3">
                <h4 className="font-black uppercase text-black flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-[#1c9cf0]" />
                  Dispositivo Connesso & Rotazione
                </h4>
                <p className="text-zinc-600 leading-relaxed">
                  L&apos;accesso al pannello richiede la generazione di un codice monouso di 6 cifre valido per 30 secondi.
                </p>
                <div className="p-3 bg-white border border-zinc-300 flex items-center justify-between">
                  <div>
                    <div className="text-zinc-500 text-[10px] uppercase">Finestra di Rotazione:</div>
                    <div className="font-bold text-black text-sm">30 Secondi (RFC 6238)</div>
                  </div>
                  <div className="text-right">
                    <div className="text-zinc-500 text-[10px] uppercase">Rinnovo tra:</div>
                    <div className="font-black text-[#1c9cf0] text-sm">{timeRemaining}s</div>
                  </div>
                </div>
              </div>

              <div className="p-5 border-2 border-black bg-zinc-50 space-y-3">
                <h4 className="font-black uppercase text-black flex items-center gap-2">
                  <KeyRound className="w-4 h-4 text-[#1c9cf0]" />
                  Credenziali di Accesso
                </h4>
                <p className="text-zinc-600 leading-relaxed">
                  Puoi cambiare la Master Password o la Chiave TOTP definendo le variabili d&apos;ambiente nel file <code className="bg-zinc-200 px-1">.env.local</code>:
                </p>
                <div className="p-2 bg-zinc-900 text-white text-[11px] overflow-x-auto">
                  <code>ADMIN_PASSWORD=southdv2026!</code><br />
                  <code>ADMIN_TOTP_SECRET=SOUTHDVSTUDIO234567KEYAUTH234567</code>
                </div>
              </div>
            </div>

            {setupInfo && (
              <div className="p-6 border-2 border-black bg-[#1c9cf0]/5">
                <h3 className="font-mono text-sm font-black uppercase tracking-wider text-black flex items-center gap-2 mb-4">
                  <QrCode className="w-4 h-4 text-[#1c9cf0]" />
                  Configurazione o Nuovo Dispositivo Google Authenticator
                </h3>
                <div className="flex flex-col sm:flex-row items-center gap-6">
                  <div className="p-2.5 bg-white border-2 border-black shadow-[4px_4px_0px_0px_#000000] shrink-0">
                    <img
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&margin=1&data=${encodeURIComponent(
                        setupInfo.uri
                      )}`}
                      alt="QR Code TOTP 2FA"
                      width={180}
                      height={180}
                      className="block"
                    />
                  </div>
                  <div className="space-y-3 font-mono text-xs w-full">
                    <p className="text-zinc-700 leading-relaxed">
                      Se devi aggiungere un nuovo smartphone o tablet, inquadra questo QR code dall&apos;app <strong>Google Authenticator</strong> o <strong>1Password / Bitwarden</strong>.
                    </p>
                    <div>
                      <div className="text-[10px] uppercase font-bold text-zinc-500 mb-1">
                        Oppure inserisci manualmente questa Chiave Segreta (Base32):
                      </div>
                      <div className="flex items-center gap-2">
                        <code className="p-2 bg-white border-2 border-black font-mono text-xs font-black text-black select-all break-all flex-1">
                          {setupInfo.secret}
                        </code>
                        <button
                          type="button"
                          onClick={copySecret}
                          className="px-3 py-2 bg-black text-white hover:bg-zinc-800 font-mono text-xs font-black uppercase border-2 border-black shrink-0 flex items-center gap-1.5 transition-colors"
                        >
                          {copied ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                              <span>Copiata</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copia</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* =========================================================================
            MODAL: GESTIONE PROGETTO / LAVORO (ADD & EDIT)
           ========================================================================= */}
        {isProjectModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
            <div className="w-full max-w-xl border-2 border-black bg-white shadow-[8px_8px_0px_0px_#000000] p-6 sm:p-8 relative my-8">
              <button
                type="button"
                onClick={() => setIsProjectModalOpen(false)}
                className="absolute right-4 top-4 text-zinc-500 hover:text-black p-1 border border-black bg-zinc-100 hover:bg-zinc-200 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="mb-6">
                <span className="px-2 py-0.5 text-[10px] font-mono font-black uppercase bg-[#1c9cf0] text-white border border-black">
                  {projectModalMode === "add" ? "Nuovo Progetto" : "Modifica Progetto"}
                </span>
                <h3 className="text-xl font-black text-black tracking-tight font-mono mt-2">
                  {projectModalMode === "add" ? "Aggiungi Lavoro a Portfolio & Home" : "Modifica Dati Lavoro Svolto"}
                </h3>
              </div>

              <form onSubmit={handleSaveProject} className="space-y-4 font-mono text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-black uppercase mb-1 text-black">
                      Nome Cliente / Titolo *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="es. Bistrot & Lounge Salerno"
                      value={projectFormData.client}
                      onChange={(e) =>
                        setProjectFormData({ ...projectFormData, client: e.target.value })
                      }
                      className="w-full px-3 py-2 bg-zinc-50 border-2 border-black focus:outline-none focus:bg-white focus:border-[#1c9cf0]"
                    />
                  </div>

                  <div>
                    <label className="block font-black uppercase mb-1 text-black">
                      Categoria
                    </label>
                    <select
                      value={projectFormData.category}
                      onChange={(e) =>
                        setProjectFormData({
                          ...projectFormData,
                          category: e.target.value as ProjectItem["category"],
                        })
                      }
                      className="w-full px-3 py-2 bg-zinc-50 border-2 border-black focus:outline-none focus:bg-white focus:border-[#1c9cf0] font-bold"
                    >
                      {PROJECT_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-black uppercase mb-1 text-black">
                      Piano Associato
                    </label>
                    <select
                      value={projectFormData.plan}
                      onChange={(e) =>
                        setProjectFormData({ ...projectFormData, plan: e.target.value })
                      }
                      className="w-full px-3 py-2 bg-zinc-50 border-2 border-black focus:outline-none focus:bg-white focus:border-[#1c9cf0] font-bold"
                    >
                      {AVAILABLE_PLANS.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block font-black uppercase mb-1 text-black">
                      Mostra in Homepage
                    </label>
                    <label className="flex items-center gap-2 p-2 bg-zinc-50 border-2 border-black cursor-pointer hover:bg-zinc-100">
                      <input
                        type="checkbox"
                        checked={projectFormData.featuredInHome}
                        onChange={(e) =>
                          setProjectFormData({
                            ...projectFormData,
                            featuredInHome: e.target.checked,
                          })
                        }
                        className="w-4 h-4 accent-[#1c9cf0]"
                      />
                      <span className="font-bold text-black text-[11px]">
                        Mostra nella sezione &quot;Ultimi Lavori&quot;
                      </span>
                    </label>
                  </div>
                </div>

                {/* Image Selection Presets & URL */}
                <div>
                  <label className="block font-black uppercase mb-1 text-black flex items-center justify-between">
                    <span>Immagine di Copertina</span>
                    <span className="text-zinc-500 font-normal text-[10px]">
                      Seleziona un mockup o incolla un link
                    </span>
                  </label>

                  {/* Preset Pills */}
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {IMAGE_PRESETS.map((p) => (
                      <button
                        key={p.url}
                        type="button"
                        onClick={() =>
                          setProjectFormData({ ...projectFormData, image: p.url })
                        }
                        className={`px-2 py-1 border text-[10px] font-bold uppercase transition-all ${
                          projectFormData.image === p.url
                            ? "bg-[#1c9cf0] text-white border-black shadow-[1px_1px_0px_0px_#000000]"
                            : "bg-zinc-100 hover:bg-zinc-200 text-black border-zinc-400"
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>

                  <input
                    type="text"
                    required
                    placeholder="/images/nome_foto.jpg oppure https://..."
                    value={projectFormData.image}
                    onChange={(e) =>
                      setProjectFormData({ ...projectFormData, image: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-zinc-50 border-2 border-black focus:outline-none focus:bg-white focus:border-[#1c9cf0]"
                  />

                  {projectFormData.image && (
                    <div className="mt-2 p-1 border border-black bg-zinc-100 inline-block">
                      <img
                        src={projectFormData.image}
                        alt="Preview"
                        className="h-16 w-28 object-cover border border-zinc-300"
                        onError={(e) => ((e.target as HTMLElement).style.display = "none")}
                      />
                    </div>
                  )}
                </div>

                <div>
                  <label className="block font-black uppercase mb-1 text-black">
                    Descrizione Progetto *
                  </label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Descrivi cosa è stato realizzato (es. Menu serale dinamico tramite QR Code, prenotazione rapida e galleria fotografica ad alta fedeltà)..."
                    value={projectFormData.description}
                    onChange={(e) =>
                      setProjectFormData({ ...projectFormData, description: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-zinc-50 border-2 border-black focus:outline-none focus:bg-white focus:border-[#1c9cf0]"
                  />
                </div>

                <div>
                  <label className="block font-black uppercase mb-1 text-black flex items-center justify-between">
                    <span>Link / URL Sito Web (Opzionale)</span>
                    <span className="text-zinc-500 font-normal text-[10px]">
                      es. https://iacolareandrea.eu oppure lascia vuoto per scheda interna
                    </span>
                  </label>
                  <input
                    type="text"
                    placeholder="https://nome-sito.it oppure /portfolio/nome-progetto"
                    value={projectFormData.link}
                    onChange={(e) =>
                      setProjectFormData({ ...projectFormData, link: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-zinc-50 border-2 border-black focus:outline-none focus:bg-white focus:border-[#1c9cf0]"
                  />
                </div>

                <div>
                  <label className="block font-black uppercase mb-1 text-black">
                    Tags & Caratteristiche (separate da virgola)
                  </label>
                  <input
                    type="text"
                    placeholder="es. Menu QR Smart, Prenotazione Rapida, Mobile 0.3s"
                    value={projectFormData.tags}
                    onChange={(e) =>
                      setProjectFormData({ ...projectFormData, tags: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-zinc-50 border-2 border-black focus:outline-none focus:bg-white focus:border-[#1c9cf0]"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-4 border-t-2 border-zinc-200">
                  <button
                    type="button"
                    onClick={() => setIsProjectModalOpen(false)}
                    className="px-4 py-2 border-2 border-black bg-white hover:bg-zinc-100 font-black uppercase text-xs transition-colors"
                  >
                    Annulla
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 border-2 border-black bg-[#1c9cf0] hover:bg-[#1a8cd8] text-white font-black uppercase text-xs shadow-[3px_3px_0px_0px_#000000] hover:shadow-[1px_1px_0px_0px_#000000] hover:translate-x-[1px] hover:translate-y-[1px] transition-all flex items-center gap-1.5"
                  >
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                    <span>{projectModalMode === "add" ? "Salva Lavoro" : "Aggiorna Lavoro"}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* =========================================================================
            MODAL: NUOVA RICHIESTA / MODIFICA CLIENTE
           ========================================================================= */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="w-full max-w-lg border-2 border-black bg-white shadow-[8px_8px_0px_0px_#000000] p-6 sm:p-8 relative">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="absolute right-4 top-4 text-zinc-500 hover:text-black p-1 border border-black bg-zinc-100 hover:bg-zinc-200 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="mb-6">
                <span className="px-2 py-0.5 text-[10px] font-mono font-black uppercase bg-[#1c9cf0] text-white border border-black">
                  {modalMode === "add" ? "Nuovo Inserimento" : "Modifica Dati"}
                </span>
                <h3 className="text-xl font-black text-black tracking-tight font-mono mt-2">
                  {modalMode === "add" ? "Registra Nuova Richiesta / Cliente" : "Modifica Richiesta Cliente"}
                </h3>
              </div>

              <form onSubmit={handleSaveModal} className="space-y-4 font-mono text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-black uppercase mb-1 text-black">
                      Nome & Cognome *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="es. Mario Rossi"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3 py-2 bg-zinc-50 border-2 border-black focus:outline-none focus:bg-white focus:border-[#1c9cf0]"
                    />
                  </div>

                  <div>
                    <label className="block font-black uppercase mb-1 text-black">
                      Attività / Business
                    </label>
                    <input
                      type="text"
                      placeholder="es. Ristorante La Pergola"
                      value={formData.business}
                      onChange={(e) => setFormData({ ...formData, business: e.target.value })}
                      className="w-full px-3 py-2 bg-zinc-50 border-2 border-black focus:outline-none focus:bg-white focus:border-[#1c9cf0]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-black uppercase mb-1 text-black">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="es. info@lapergola.it"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3 py-2 bg-zinc-50 border-2 border-black focus:outline-none focus:bg-white focus:border-[#1c9cf0]"
                    />
                  </div>

                  <div>
                    <label className="block font-black uppercase mb-1 text-black">
                      Telefono (Opzionale)
                    </label>
                    <input
                      type="text"
                      placeholder="es. +39 340 1234567"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3 py-2 bg-zinc-50 border-2 border-black focus:outline-none focus:bg-white focus:border-[#1c9cf0]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-black uppercase mb-1 text-black">
                      Piano Scelto
                    </label>
                    <select
                      value={formData.plan}
                      onChange={(e) => setFormData({ ...formData, plan: e.target.value })}
                      className="w-full px-3 py-2 bg-zinc-50 border-2 border-black focus:outline-none focus:bg-white focus:border-[#1c9cf0] font-bold"
                    >
                      {AVAILABLE_PLANS.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block font-black uppercase mb-1 text-black">
                      Stato Iniziale
                    </label>
                    <select
                      value={formData.status}
                      onChange={(e) =>
                        setFormData({ ...formData, status: e.target.value as Lead["status"] })
                      }
                      className="w-full px-3 py-2 bg-zinc-50 border-2 border-black focus:outline-none focus:bg-white focus:border-[#1c9cf0] font-bold"
                    >
                      <option value="Nuovo">🔴 Nuovo</option>
                      <option value="In Lavorazione">🟡 In Lavorazione</option>
                      <option value="Bozza Pronta">🔵 Bozza Pronta</option>
                      <option value="Completato">🟢 Completato</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-black uppercase mb-1 text-black">
                    Note / Richieste del Cliente
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Dettagli sulle preferenze, logo inviato, colori, scadenze..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full px-3 py-2 bg-zinc-50 border-2 border-black focus:outline-none focus:bg-white focus:border-[#1c9cf0]"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-4 border-t-2 border-zinc-200">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 border-2 border-black bg-white hover:bg-zinc-100 font-black uppercase text-xs transition-colors"
                  >
                    Annulla
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 border-2 border-black bg-[#1c9cf0] hover:bg-[#1a8cd8] text-white font-black uppercase text-xs shadow-[3px_3px_0px_0px_#000000] hover:shadow-[1px_1px_0px_0px_#000000] hover:translate-x-[1px] hover:translate-y-[1px] transition-all flex items-center gap-1.5"
                  >
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                    <span>{modalMode === "add" ? "Salva Richiesta" : "Aggiorna"}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
