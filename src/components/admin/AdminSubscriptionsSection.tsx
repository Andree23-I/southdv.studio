"use client";

import { useState, useMemo } from "react";
import {
  CreditCard,
  Plus,
  Search,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Edit3,
  Trash2,
  ExternalLink,
  Mail,
  Phone,
  Globe,
  TrendingUp,
  DollarSign,
  Calendar,
  Users,
  X,
  Check,
  RefreshCw,
  Copy,
  ArrowRight,
  Sparkles,
  Receipt,
  Repeat,
  RotateCcw,
} from "lucide-react";
import {
  SubscriptionItem,
  SubscriptionBillingCycle,
  SubscriptionPaymentMethod,
  SubscriptionStatus,
  SUBSCRIPTION_PLANS_SUGGESTIONS,
  PAYMENT_METHODS,
  SUBSCRIPTION_STATUSES,
  calculateSubscriptionMetrics,
} from "@/lib/subscriptionTypes";

export interface ProjectItemMini {
  id: string;
  client: string;
  category: string;
  plan: string;
  link?: string;
  description: string;
}

interface AdminSubscriptionsSectionProps {
  subscriptions: SubscriptionItem[];
  projects?: ProjectItemMini[];
  isCloud: boolean;
  isLoading: boolean;
  onRefresh: () => void;
  onSave: (item: SubscriptionItem) => Promise<boolean>;
  onDelete: (id: string) => Promise<boolean>;
  prefilledNewItem?: Partial<SubscriptionItem> | null;
  onClearPrefill?: () => void;
}

export function AdminSubscriptionsSection({
  subscriptions,
  projects = [],
  isCloud,
  isLoading,
  onRefresh,
  onSave,
  onDelete,
  prefilledNewItem,
  onClearPrefill,
}: AdminSubscriptionsSectionProps) {
  // Search & Filters
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [cycleFilter, setCycleFilter] = useState<string>("ALL");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(Boolean(prefilledNewItem));
  const [modalMode, setModalMode] = useState<"add" | "edit">(
    prefilledNewItem ? "add" : "add"
  );
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [actionSuccessMsg, setActionSuccessMsg] = useState<string | null>(null);

  // Default Form State
  const getTodayString = () => new Date().toISOString().split("T")[0];
  const getNextMonthString = () => {
    const d = new Date();
    d.setMonth(d.getMonth() + 1);
    return d.toISOString().split("T")[0];
  };

  const [formData, setFormData] = useState<Omit<SubscriptionItem, "id">>({
    clientName: prefilledNewItem?.clientName || "",
    businessName: prefilledNewItem?.businessName || "",
    email: prefilledNewItem?.email || "",
    phone: prefilledNewItem?.phone || "",
    domain: prefilledNewItem?.domain || "",
    plan: prefilledNewItem?.plan || "Vetrina Smart (59,99€/mese)",
    billingCycle: prefilledNewItem?.billingCycle || "mensile",
    amount: prefilledNewItem?.amount ?? 59.99,
    startDate: prefilledNewItem?.startDate || getTodayString(),
    renewalDate: prefilledNewItem?.renewalDate || getNextMonthString(),
    paymentMethod: prefilledNewItem?.paymentMethod || "Stripe",
    status: prefilledNewItem?.status || "Attivo",
    autoRenew: prefilledNewItem?.autoRenew ?? true,
    notes: prefilledNewItem?.notes || "",
  });

  // Calculate metrics
  const metrics = useMemo(
    () => calculateSubscriptionMetrics(subscriptions),
    [subscriptions]
  );

  // Filtered List
  const filteredSubscriptions = useMemo(() => {
    return subscriptions.filter((sub) => {
      if (statusFilter !== "ALL" && sub.status !== statusFilter) return false;
      if (cycleFilter !== "ALL" && sub.billingCycle !== cycleFilter) return false;
      if (!searchQuery.trim()) return true;

      const q = searchQuery.toLowerCase();
      return (
        sub.clientName.toLowerCase().includes(q) ||
        sub.businessName.toLowerCase().includes(q) ||
        sub.email.toLowerCase().includes(q) ||
        (sub.phone && sub.phone.toLowerCase().includes(q)) ||
        (sub.domain && sub.domain.toLowerCase().includes(q)) ||
        sub.plan.toLowerCase().includes(q)
      );
    });
  }, [subscriptions, searchQuery, statusFilter, cycleFilter]);

  const showToast = (msg: string) => {
    setActionSuccessMsg(msg);
    setTimeout(() => setActionSuccessMsg(null), 3500);
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
    showToast("Dati copiati negli appunti");
  };

  const handleOpenAdd = () => {
    setModalMode("add");
    setEditingId(null);
    setFormData({
      clientName: "",
      businessName: "",
      email: "",
      phone: "",
      domain: "",
      plan: "Vetrina Smart (59,99€/mese)",
      billingCycle: "mensile",
      amount: 59.99,
      startDate: getTodayString(),
      renewalDate: getNextMonthString(),
      paymentMethod: "Stripe",
      status: "Attivo",
      autoRenew: true,
      notes: "",
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (sub: SubscriptionItem) => {
    setModalMode("edit");
    setEditingId(sub.id);
    setFormData({
      clientName: sub.clientName,
      businessName: sub.businessName,
      email: sub.email,
      phone: sub.phone || "",
      domain: sub.domain || "",
      plan: sub.plan,
      billingCycle: sub.billingCycle,
      amount: sub.amount,
      startDate: sub.startDate,
      renewalDate: sub.renewalDate,
      paymentMethod: sub.paymentMethod,
      status: sub.status,
      autoRenew: sub.autoRenew,
      notes: sub.notes || "",
    });
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    if (onClearPrefill) onClearPrefill();
  };

  const handleSubmitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.clientName.trim() || !formData.email.trim()) {
      alert("Nome referente ed email sono obbligatori.");
      return;
    }

    setIsSaving(true);
    const itemToSave: SubscriptionItem = {
      ...formData,
      id: editingId || `sub-${Date.now()}`,
      clientName: formData.clientName.trim(),
      businessName: formData.businessName.trim(),
      email: formData.email.trim(),
      phone: formData.phone?.trim() || undefined,
      domain: formData.domain?.trim() || undefined,
      amount: Number(formData.amount) || 0,
      notes: formData.notes?.trim() || undefined,
    };

    const success = await onSave(itemToSave);
    setIsSaving(false);
    if (success) {
      setIsModalOpen(false);
      showToast(
        modalMode === "add"
          ? "Nuovo abbonato aggiunto con successo!"
          : "Abbonamento aggiornato con successo!"
      );
      if (onClearPrefill) onClearPrefill();
    } else {
      alert("Errore nel salvataggio dell'abbonamento.");
    }
  };

  // Quick 1-click renewal action
  const handleQuickRenew = async (sub: SubscriptionItem) => {
    const currentRenewal = sub.renewalDate ? new Date(sub.renewalDate) : new Date();
    const nextDate = new Date(currentRenewal);

    if (sub.billingCycle === "annuale") {
      nextDate.setFullYear(nextDate.getFullYear() + 1);
    } else {
      nextDate.setMonth(nextDate.getMonth() + 1);
    }

    const newRenewalStr = nextDate.toISOString().split("T")[0];

    const updated: SubscriptionItem = {
      ...sub,
      renewalDate: newRenewalStr,
      status: "Attivo",
    };

    const success = await onSave(updated);
    if (success) {
      showToast(
        `Rinnovo registrato per ${sub.businessName || sub.clientName}! Nuova scadenza: ${newRenewalStr}`
      );
    }
  };

  // Quick status toggle
  const handleStatusChange = async (
    sub: SubscriptionItem,
    newStatus: SubscriptionStatus
  ) => {
    const updated: SubscriptionItem = { ...sub, status: newStatus };
    const success = await onSave(updated);
    if (success) {
      showToast(`Stato aggiornato a "${newStatus}"`);
    }
  };

  const handleDelete = async (sub: SubscriptionItem) => {
    const confirmName = sub.businessName || sub.clientName;
    if (
      confirm(
        `Sei sicuro di voler eliminare l'abbonamento di "${confirmName}"?\nL'operazione non è reversibile.`
      )
    ) {
      const success = await onDelete(sub.id);
      if (success) {
        showToast("Abbonamento eliminato.");
      }
    }
  };

  // Helper for renewal countdown
  const getDaysUntilRenewal = (dateStr: string) => {
    if (!dateStr) return null;
    const target = new Date(dateStr).getTime();
    const today = new Date().setHours(0, 0, 0, 0);
    const diffDays = Math.round((target - today) / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {actionSuccessMsg && (
        <div className="fixed bottom-6 right-6 z-50 p-4 border-2 border-black bg-[#1c9cf0] text-white font-mono text-xs font-black uppercase tracking-wider shadow-[4px_4px_0px_0px_#000000] flex items-center gap-3 animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-white" />
          <span>{actionSuccessMsg}</span>
        </div>
      )}

      {/* Top Header & Action Card */}
      <div className="p-6 border-2 border-black bg-white shadow-[6px_6px_0px_0px_#000000] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <span className="px-2.5 py-0.5 text-[10px] font-mono font-black uppercase bg-[#1c9cf0] text-white border border-black shadow-[2px_2px_0px_0px_#000000]">
              💳 Canoni & Clienti Ricorrenti
            </span>
            <span
              className={`px-2 py-0.5 text-[10px] font-mono font-bold uppercase border border-black ${
                isCloud
                  ? "bg-emerald-100 text-emerald-800"
                  : "bg-amber-100 text-amber-800"
              }`}
            >
              {isCloud ? "⚡ Supabase Cloud Sync" : "💾 Local JSON Offline"}
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-black font-mono uppercase tracking-tight flex items-center gap-2">
            Gestione Clienti in Abbonamento
          </h2>
          <p className="text-xs text-zinc-600 font-mono mt-1">
            Gestisci canoni mensili/annuali (Smart, Pro, E-Commerce, Manutenzione),
            scadenze e calcolo automatico MRR.
          </p>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto flex-wrap">
          <button
            onClick={onRefresh}
            disabled={isLoading}
            className="px-4 py-2.5 bg-white hover:bg-zinc-100 text-black border-2 border-black font-mono text-xs font-bold uppercase tracking-wider shadow-[3px_3px_0px_0px_#000000] flex items-center gap-2 transition-all"
            title="Ricarica elenco abbonamenti"
          >
            <RefreshCw
              className={`w-4 h-4 ${isLoading ? "animate-spin text-[#1c9cf0]" : ""}`}
            />
            <span className="hidden sm:inline">Ricarica</span>
          </button>

          {projects.length > 0 && (
            <button
              onClick={handleOpenAdd}
              className="px-4 py-2.5 bg-amber-300 hover:bg-amber-400 text-black font-mono text-xs font-black uppercase tracking-wider border-2 border-black shadow-[3px_3px_0px_0px_#000000] hover:shadow-[1px_1px_0px_0px_#000000] hover:translate-x-[2px] hover:translate-y-[2px] transition-all flex items-center justify-center gap-1.5"
              title="Importa da un lavoro svolto del portfolio"
            >
              <Sparkles className="w-4 h-4 text-black" />
              <span>Da Lavoro Svolto</span>
            </button>
          )}

          <button
            onClick={handleOpenAdd}
            className="flex-1 md:flex-initial px-5 py-2.5 bg-[#1c9cf0] hover:bg-[#1a8cd8] text-white font-mono text-xs font-black uppercase tracking-wider border-2 border-black shadow-[4px_4px_0px_0px_#000000] hover:shadow-[1px_1px_0px_0px_#000000] hover:translate-x-[2px] hover:translate-y-[2px] transition-all flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Nuovo Abbonato</span>
          </button>
        </div>
      </div>

      {/* KPI Stats Bar (MRR, ARR, Active, Expiring) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1: Active Subscriptions */}
        <div className="border-2 border-black bg-white shadow-[4px_4px_0px_0px_#000000] p-5">
          <div className="flex items-center justify-between text-zinc-500 mb-2">
            <span className="font-mono text-xs font-black uppercase text-zinc-600 flex items-center gap-1.5">
              <Users className="w-4 h-4 text-[#1c9cf0]" />
              Abbonati Attivi
            </span>
            <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] font-mono font-bold border border-black">
              {metrics.activeCount} Regolari
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black font-mono text-black">
              {metrics.activeCount}
            </span>
            <span className="text-xs text-zinc-500 font-mono">
              / {metrics.total} Totali registrati
            </span>
          </div>
          <p className="mt-2 text-[11px] font-mono text-zinc-500">
            {metrics.renewingCount > 0
              ? `${metrics.renewingCount} in rinnovo imminente`
              : "Tutti i canoni sono regolari"}
          </p>
        </div>

        {/* Metric 2: MRR */}
        <div className="border-2 border-black bg-white shadow-[4px_4px_0px_0px_#000000] p-5">
          <div className="flex items-center justify-between text-zinc-500 mb-2">
            <span className="font-mono text-xs font-black uppercase text-zinc-600 flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-emerald-600" />
              MRR (Entrate Mensili)
            </span>
            <span className="px-2 py-0.5 bg-blue-100 text-blue-800 text-[10px] font-mono font-bold border border-black">
              Ricorrente
            </span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-black font-mono text-black text-emerald-600">
              {metrics.mrr.toLocaleString("it-IT", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
              €
            </span>
            <span className="text-xs text-zinc-500 font-mono">/mese</span>
          </div>
          <p className="mt-2 text-[11px] font-mono text-zinc-500">
            Fatturato canoni mensili calcolato automaticamente
          </p>
        </div>

        {/* Metric 3: ARR */}
        <div className="border-2 border-black bg-white shadow-[4px_4px_0px_0px_#000000] p-5">
          <div className="flex items-center justify-between text-zinc-500 mb-2">
            <span className="font-mono text-xs font-black uppercase text-zinc-600 flex items-center gap-1.5">
              <DollarSign className="w-4 h-4 text-purple-600" />
              ARR (Proiezione Annua)
            </span>
            <span className="px-2 py-0.5 bg-purple-100 text-purple-800 text-[10px] font-mono font-bold border border-black">
              12 Mesi
            </span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-black font-mono text-black">
              {metrics.arr.toLocaleString("it-IT", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
              €
            </span>
            <span className="text-xs text-zinc-500 font-mono">/anno</span>
          </div>
          <p className="mt-2 text-[11px] font-mono text-zinc-500">
            Stima del valore ricorrente contrattuale annuo
          </p>
        </div>

        {/* Metric 4: In Scadenza / In Rinnovo */}
        <div className="border-2 border-black bg-white shadow-[4px_4px_0px_0px_#000000] p-5">
          <div className="flex items-center justify-between text-zinc-500 mb-2">
            <span className="font-mono text-xs font-black uppercase text-zinc-600 flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-amber-500" />
              Stato Rinnovi
            </span>
            <span className="px-2 py-0.5 bg-amber-100 text-amber-800 text-[10px] font-mono font-bold border border-black">
              Controllo
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black font-mono text-amber-600">
              {metrics.renewingCount}
            </span>
            <span className="text-xs text-zinc-500 font-mono">
              in rinnovo / {metrics.suspendedCount} sospesi
            </span>
          </div>
          <p className="mt-2 text-[11px] font-mono text-zinc-500">
            {metrics.suspendedCount > 0
              ? `⚠️ ${metrics.suspendedCount} abbonamenti richiedono sollecito`
              : "Nessun abbonamento in sollecito insoluto"}
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="border-2 border-black bg-white shadow-[4px_4px_0px_0px_#000000] p-4 flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cerca per azienda, referente, email, telefono o dominio..."
            className="w-full pl-9 pr-4 py-2 border-2 border-black bg-zinc-50 font-mono text-xs text-black placeholder:text-zinc-400 focus:outline-none focus:bg-white focus:shadow-[2px_2px_0px_0px_#1c9cf0]"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-black"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 border-2 border-black bg-zinc-50 font-mono text-xs font-bold text-black focus:outline-none focus:bg-white"
          >
            <option value="ALL">Tutti gli Stati ({subscriptions.length})</option>
            <option value="Attivo">Solo Attivi</option>
            <option value="In Rinnovo">In Rinnovo</option>
            <option value="In Sospeso">In Sospeso / Insoluti</option>
            <option value="Cancellato">Cancellati</option>
          </select>

          {/* Billing Cycle Filter */}
          <select
            value={cycleFilter}
            onChange={(e) => setCycleFilter(e.target.value)}
            className="px-3 py-2 border-2 border-black bg-zinc-50 font-mono text-xs font-bold text-black focus:outline-none focus:bg-white"
          >
            <option value="ALL">Tutti i Cicli</option>
            <option value="mensile">Mensile</option>
            <option value="annuale">Annuale</option>
          </select>

          {(searchQuery || statusFilter !== "ALL" || cycleFilter !== "ALL") && (
            <button
              onClick={() => {
                setSearchQuery("");
                setStatusFilter("ALL");
                setCycleFilter("ALL");
              }}
              className="px-3 py-2 border-2 border-black bg-zinc-200 hover:bg-zinc-300 font-mono text-xs font-bold text-black transition-colors"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Subscriptions List (Neo-Brutalist Cards) */}
      {filteredSubscriptions.length === 0 ? (
        <div className="border-2 border-dashed border-black bg-white p-12 text-center shadow-[4px_4px_0px_0px_#000000]">
          <CreditCard className="w-12 h-12 text-zinc-400 mx-auto mb-3" />
          <h3 className="font-mono text-base font-black uppercase text-black">
            Nessun abbonato trovato
          </h3>
          <p className="font-mono text-xs text-zinc-500 mt-1 max-w-md mx-auto">
            {searchQuery || statusFilter !== "ALL" || cycleFilter !== "ALL"
              ? "Nessun cliente corrisponde ai filtri selezionati. Prova a reimpostarli."
              : "Non ci sono ancora clienti registrati con abbonamento attivo. Inizia aggiungendone uno."}
          </p>
          <button
            onClick={handleOpenAdd}
            className="mt-5 px-5 py-2.5 bg-[#1c9cf0] hover:bg-[#1a8cd8] text-white font-mono text-xs font-black uppercase tracking-wider border-2 border-black shadow-[3px_3px_0px_0px_#000000] inline-flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Aggiungi Primo Abbonato</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filteredSubscriptions.map((sub) => {
            const daysRemaining = getDaysUntilRenewal(sub.renewalDate);
            const isExpiringSoon =
              daysRemaining !== null && daysRemaining >= 0 && daysRemaining <= 7;
            const isPastDue = daysRemaining !== null && daysRemaining < 0;

            return (
              <div
                key={sub.id}
                className="border-2 border-black bg-white shadow-[5px_5px_0px_0px_#000000] hover:shadow-[7px_7px_0px_0px_#1c9cf0] transition-all p-5 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
              >
                {/* Column 1: Client & Business Info */}
                <div className="flex-1 min-w-0 space-y-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-xs font-black uppercase px-2 py-0.5 bg-black text-white border border-black">
                      {sub.businessName || "Attività Privata"}
                    </span>

                    {/* Plan Badge */}
                    <span className="font-mono text-xs font-black px-2 py-0.5 bg-[#1c9cf0] text-white border border-black shadow-[1px_1px_0px_0px_#000000]">
                      {sub.plan}
                    </span>

                    {/* Status Badge */}
                    <span
                      className={`font-mono text-[10px] font-black uppercase px-2 py-0.5 border border-black ${
                        sub.status === "Attivo"
                          ? "bg-emerald-400 text-black shadow-[1px_1px_0px_0px_#000000]"
                          : sub.status === "In Rinnovo"
                          ? "bg-amber-300 text-black shadow-[1px_1px_0px_0px_#000000]"
                          : sub.status === "In Sospeso"
                          ? "bg-[#f4212e] text-white shadow-[1px_1px_0px_0px_#000000]"
                          : "bg-zinc-300 text-zinc-700"
                      }`}
                    >
                      ● {sub.status}
                    </span>

                    {/* Auto-renew badge */}
                    <span className="font-mono text-[10px] text-zinc-500 flex items-center gap-1">
                      <Repeat className="w-3 h-3 text-[#1c9cf0]" />
                      {sub.autoRenew ? "Auto-rinnovo ON" : "Rinnovo manuale"}
                    </span>
                  </div>

                  {/* Client Name & Contacts */}
                  <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs font-mono text-zinc-700">
                    <span className="font-black text-black text-sm">
                      👤 {sub.clientName}
                    </span>

                    <a
                      href={`mailto:${sub.email}`}
                      className="text-[#1c9cf0] hover:underline flex items-center gap-1"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      {sub.email}
                    </a>

                    {sub.phone && (
                      <a
                        href={`tel:${sub.phone}`}
                        className="text-zinc-600 hover:text-black flex items-center gap-1"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        {sub.phone}
                      </a>
                    )}

                    {sub.domain && (
                      <a
                        href={
                          sub.domain.startsWith("http")
                            ? sub.domain
                            : `https://${sub.domain}`
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-zinc-800 font-bold hover:text-[#1c9cf0] flex items-center gap-1 border-b border-black"
                      >
                        <Globe className="w-3.5 h-3.5 text-[#1c9cf0]" />
                        {sub.domain.replace(/^https?:\/\//, "")}
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>

                  {/* Notes snippet */}
                  {sub.notes && (
                    <p className="text-[11px] font-mono text-zinc-500 bg-zinc-50 p-2 border border-zinc-200 mt-1 line-clamp-2">
                      <span className="font-bold text-zinc-700">Note: </span>
                      {sub.notes}
                    </p>
                  )}
                </div>

                {/* Column 2: Financials & Dates */}
                <div className="flex flex-wrap lg:flex-nowrap items-center gap-6 border-t lg:border-t-0 lg:border-l border-zinc-200 pt-4 lg:pt-0 lg:pl-6 w-full lg:w-auto justify-between lg:justify-start">
                  {/* Amount & Cycle */}
                  <div className="text-left">
                    <div className="text-2xl font-black font-mono text-black">
                      {sub.amount.toLocaleString("it-IT", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                      €
                    </div>
                    <div className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider">
                      Canone {sub.billingCycle} · {sub.paymentMethod}
                    </div>
                  </div>

                  {/* Dates & Countdown */}
                  <div className="text-left">
                    <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-black">
                      <Calendar className="w-3.5 h-3.5 text-[#1c9cf0]" />
                      <span>Scadenza: {sub.renewalDate || "Non impostata"}</span>
                    </div>

                    {daysRemaining !== null && (
                      <div className="mt-1">
                        {isPastDue ? (
                          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-red-100 text-red-800 text-[10px] font-mono font-bold border border-red-300">
                            <AlertTriangle className="w-3 h-3 text-red-600" />
                            Scaduto da {Math.abs(daysRemaining)} gg
                          </span>
                        ) : isExpiringSoon ? (
                          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-amber-100 text-amber-900 text-[10px] font-mono font-bold border border-amber-300 animate-pulse">
                            <Clock className="w-3 h-3 text-amber-600" />
                            Rinnova tra {daysRemaining} gg
                          </span>
                        ) : (
                          <span className="text-[10px] font-mono text-zinc-500">
                            Tra {daysRemaining} giorni
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Actions Bar */}
                  <div className="flex items-center gap-2 w-full lg:w-auto justify-end">
                    {/* Quick 1-click Renew */}
                    <button
                      onClick={() => handleQuickRenew(sub)}
                      className="px-3 py-2 bg-emerald-500 hover:bg-emerald-600 text-white font-mono text-[11px] font-black uppercase tracking-wider border-2 border-black shadow-[2px_2px_0px_0px_#000000] hover:shadow-[1px_1px_0px_0px_#000000] transition-all flex items-center gap-1.5"
                      title={`Avanza rinnovo di +1 ${
                        sub.billingCycle === "annuale" ? "anno" : "mese"
                      }`}
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Rinnova</span>
                    </button>

                    {/* Edit button */}
                    <button
                      onClick={() => handleOpenEdit(sub)}
                      className="p-2 bg-white hover:bg-zinc-100 text-black border-2 border-black shadow-[2px_2px_0px_0px_#000000] hover:shadow-[1px_1px_0px_0px_#000000] transition-all"
                      title="Modifica dettagli abbonamento"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>

                    {/* Copy info */}
                    <button
                      onClick={() =>
                        handleCopy(
                          `${sub.businessName || sub.clientName} | ${sub.plan} | ${
                            sub.amount
                          }€/${sub.billingCycle} | Scadenza: ${sub.renewalDate} | ${
                            sub.email
                          }`,
                          sub.id
                        )
                      }
                      className="p-2 bg-white hover:bg-zinc-100 text-black border-2 border-black shadow-[2px_2px_0px_0px_#000000] hover:shadow-[1px_1px_0px_0px_#000000] transition-all"
                      title="Copia riassunto negli appunti"
                    >
                      {copiedId === sub.id ? (
                        <Check className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>

                    {/* Delete button */}
                    <button
                      onClick={() => handleDelete(sub)}
                      className="p-2 bg-white hover:bg-red-50 text-red-600 border-2 border-black shadow-[2px_2px_0px_0px_#000000] hover:shadow-[1px_1px_0px_0px_#000000] transition-all"
                      title="Elimina abbonamento"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* =========================================================================
          MODAL: ADD / EDIT SUBSCRIPTION (Neo-Brutalist)
         ========================================================================= */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
          <div className="relative w-full max-w-2xl bg-white border-2 border-black shadow-[8px_8px_0px_0px_#000000] my-8 p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="flex items-start justify-between border-b-2 border-black pb-4 mb-6">
              <div>
                <span className="px-2 py-0.5 text-[10px] font-mono font-black uppercase bg-[#1c9cf0] text-white border border-black shadow-[2px_2px_0px_0px_#000000]">
                  {modalMode === "add" ? "✦ Nuovo Cliente" : "✦ Modifica Scheda"}
                </span>
                <h3 className="text-xl sm:text-2xl font-black font-mono uppercase text-black mt-1">
                  {modalMode === "add"
                    ? "Aggiungi Cliente in Abbonamento"
                    : `Modifica: ${formData.businessName || formData.clientName}`}
                </h3>
              </div>
              <button
                onClick={handleCloseModal}
                className="p-1.5 border-2 border-black bg-zinc-100 hover:bg-zinc-200 text-black shadow-[2px_2px_0px_0px_#000000]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmitForm} className="space-y-4">
              {/* Quick Import from Completed Portfolio Works */}
              {projects.length > 0 && (
                <div className="p-3.5 bg-amber-50 border-2 border-black shadow-[2px_2px_0px_0px_#000000]">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-xs font-black uppercase text-black flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-amber-600" />
                      Importa da un Lavoro Svolto (Portfolio)
                    </span>
                    <span className="text-[10px] font-mono text-zinc-500">
                      Compila in 1 click
                    </span>
                  </div>
                  <select
                    onChange={(e) => {
                      const selectedId = e.target.value;
                      if (!selectedId) return;
                      const proj = projects.find((p) => p.id === selectedId);
                      if (!proj) return;

                      let autoPlan = "Vetrina Smart (59,99€/mese)";
                      let autoAmount = 59.99;
                      if (
                        proj.plan.includes("79,99") ||
                        proj.plan.includes("Pro")
                      ) {
                        autoPlan = "Vetrina Pro (79,99€/mese)";
                        autoAmount = 79.99;
                      } else if (
                        proj.plan.includes("109,99") ||
                        proj.plan.includes("Commerce")
                      ) {
                        autoPlan = "E-Commerce (109,99€/mese)";
                        autoAmount = 109.99;
                      }

                      setFormData((prev) => ({
                        ...prev,
                        businessName: proj.client,
                        clientName: prev.clientName || proj.client,
                        domain: proj.link
                          ? proj.link.replace(/^https?:\/\//, "")
                          : prev.domain,
                        plan: autoPlan,
                        amount: autoAmount,
                        notes: `Lavoro Portfolio (${proj.category}): ${proj.description.slice(
                          0,
                          120
                        )}...`,
                      }));
                      showToast(`Dati importati da "${proj.client}"`);
                    }}
                    className="w-full px-3 py-2 border-2 border-black bg-white font-mono text-xs font-bold text-black focus:outline-none focus:shadow-[2px_2px_0px_0px_#1c9cf0]"
                    defaultValue=""
                  >
                    <option value="">
                      -- Scegli un lavoro svolto per autocompilare la scheda --
                    </option>
                    {projects.map((p) => (
                      <option key={p.id} value={p.id}>
                        📁 {p.client} — {p.category} ({p.plan})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Referente */}
                <div>
                  <label className="block font-mono text-xs font-black uppercase text-black mb-1">
                    Nome Referente *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.clientName}
                    onChange={(e) =>
                      setFormData({ ...formData, clientName: e.target.value })
                    }
                    placeholder="es. Mario Rossi"
                    className="w-full px-3 py-2 border-2 border-black bg-zinc-50 font-mono text-xs text-black focus:outline-none focus:bg-white focus:shadow-[2px_2px_0px_0px_#1c9cf0]"
                  />
                </div>

                {/* Ragione Sociale */}
                <div>
                  <label className="block font-mono text-xs font-black uppercase text-black mb-1">
                    Nome Attività / Azienda *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.businessName}
                    onChange={(e) =>
                      setFormData({ ...formData, businessName: e.target.value })
                    }
                    placeholder="es. Pizzeria Da Mario"
                    className="w-full px-3 py-2 border-2 border-black bg-zinc-50 font-mono text-xs text-black focus:outline-none focus:bg-white focus:shadow-[2px_2px_0px_0px_#1c9cf0]"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block font-mono text-xs font-black uppercase text-black mb-1">
                    Email di Fatturazione / Contatto *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="info@pizzeriadamario.it"
                    className="w-full px-3 py-2 border-2 border-black bg-zinc-50 font-mono text-xs text-black focus:outline-none focus:bg-white focus:shadow-[2px_2px_0px_0px_#1c9cf0]"
                  />
                </div>

                {/* Telefono */}
                <div>
                  <label className="block font-mono text-xs font-black uppercase text-black mb-1">
                    Telefono / WhatsApp
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    placeholder="+39 340 0000000"
                    className="w-full px-3 py-2 border-2 border-black bg-zinc-50 font-mono text-xs text-black focus:outline-none focus:bg-white focus:shadow-[2px_2px_0px_0px_#1c9cf0]"
                  />
                </div>

                {/* Dominio */}
                <div className="sm:col-span-2">
                  <label className="block font-mono text-xs font-black uppercase text-black mb-1">
                    Dominio / Sito Web Gestito
                  </label>
                  <input
                    type="text"
                    value={formData.domain}
                    onChange={(e) =>
                      setFormData({ ...formData, domain: e.target.value })
                    }
                    placeholder="es. pizzeriadamario.it (senza https://)"
                    className="w-full px-3 py-2 border-2 border-black bg-zinc-50 font-mono text-xs text-black focus:outline-none focus:bg-white focus:shadow-[2px_2px_0px_0px_#1c9cf0]"
                  />
                </div>

                {/* Piano */}
                <div className="sm:col-span-2">
                  <label className="block font-mono text-xs font-black uppercase text-black mb-1">
                    Piano Selezionato
                  </label>
                  <div className="flex gap-2">
                    <select
                      value={formData.plan}
                      onChange={(e) => {
                        const newPlan = e.target.value;
                        let autoAmount = formData.amount;
                        let autoCycle: SubscriptionBillingCycle = formData.billingCycle;

                        if (newPlan.includes("59,99")) autoAmount = 59.99;
                        else if (newPlan.includes("79,99")) autoAmount = 79.99;
                        else if (newPlan.includes("109,99")) autoAmount = 109.99;
                        else if (newPlan.includes("29,99")) autoAmount = 29.99;
                        else if (newPlan.includes("49,99")) autoAmount = 49.99;
                        else if (newPlan.includes("599,88")) {
                          autoAmount = 599.88;
                          autoCycle = "annuale";
                        } else if (newPlan.includes("839,88")) {
                          autoAmount = 839.88;
                          autoCycle = "annuale";
                        } else if (newPlan.includes("1.199,88")) {
                          autoAmount = 1199.88;
                          autoCycle = "annuale";
                        }

                        setFormData({
                          ...formData,
                          plan: newPlan,
                          amount: autoAmount,
                          billingCycle: autoCycle,
                        });
                      }}
                      className="w-full px-3 py-2 border-2 border-black bg-zinc-50 font-mono text-xs font-bold text-black focus:outline-none focus:bg-white"
                    >
                      {SUBSCRIPTION_PLANS_SUGGESTIONS.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Ciclo di fatturazione */}
                <div>
                  <label className="block font-mono text-xs font-black uppercase text-black mb-1">
                    Ciclo di Fatturazione
                  </label>
                  <select
                    value={formData.billingCycle}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        billingCycle: e.target.value as SubscriptionBillingCycle,
                      })
                    }
                    className="w-full px-3 py-2 border-2 border-black bg-zinc-50 font-mono text-xs font-bold text-black focus:outline-none focus:bg-white"
                  >
                    <option value="mensile">Mensile</option>
                    <option value="annuale">Annuale</option>
                  </select>
                </div>

                {/* Canone € */}
                <div>
                  <label className="block font-mono text-xs font-black uppercase text-black mb-1">
                    Canone Ricorrente (€) *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={formData.amount}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        amount: parseFloat(e.target.value) || 0,
                      })
                    }
                    className="w-full px-3 py-2 border-2 border-black bg-zinc-50 font-mono text-xs font-black text-black focus:outline-none focus:bg-white focus:shadow-[2px_2px_0px_0px_#1c9cf0]"
                  />
                </div>

                {/* Data Inizio */}
                <div>
                  <label className="block font-mono text-xs font-black uppercase text-black mb-1">
                    Data Inizio Abbonamento
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.startDate}
                    onChange={(e) =>
                      setFormData({ ...formData, startDate: e.target.value })
                    }
                    className="w-full px-3 py-2 border-2 border-black bg-zinc-50 font-mono text-xs text-black focus:outline-none focus:bg-white"
                  />
                </div>

                {/* Data Rinnovo */}
                <div>
                  <label className="block font-mono text-xs font-black uppercase text-black mb-1">
                    Prossimo Rinnovo / Scadenza
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.renewalDate}
                    onChange={(e) =>
                      setFormData({ ...formData, renewalDate: e.target.value })
                    }
                    className="w-full px-3 py-2 border-2 border-black bg-zinc-50 font-mono text-xs text-black focus:outline-none focus:bg-white"
                  />
                </div>

                {/* Metodo di Pagamento */}
                <div>
                  <label className="block font-mono text-xs font-black uppercase text-black mb-1">
                    Metodo di Pagamento
                  </label>
                  <select
                    value={formData.paymentMethod}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        paymentMethod: e.target.value as SubscriptionPaymentMethod,
                      })
                    }
                    className="w-full px-3 py-2 border-2 border-black bg-zinc-50 font-mono text-xs font-bold text-black focus:outline-none focus:bg-white"
                  >
                    {PAYMENT_METHODS.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Stato */}
                <div>
                  <label className="block font-mono text-xs font-black uppercase text-black mb-1">
                    Stato Abbonamento
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        status: e.target.value as SubscriptionStatus,
                      })
                    }
                    className="w-full px-3 py-2 border-2 border-black bg-zinc-50 font-mono text-xs font-bold text-black focus:outline-none focus:bg-white"
                  >
                    {SUBSCRIPTION_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Auto Renew Toggle */}
                <div className="sm:col-span-2 flex items-center gap-3 p-3 bg-zinc-50 border-2 border-black">
                  <input
                    type="checkbox"
                    id="autoRenewCheck"
                    checked={formData.autoRenew}
                    onChange={(e) =>
                      setFormData({ ...formData, autoRenew: e.target.checked })
                    }
                    className="w-4 h-4 text-[#1c9cf0] border-2 border-black rounded-none focus:ring-0"
                  />
                  <label
                    htmlFor="autoRenewCheck"
                    className="font-mono text-xs font-bold text-black cursor-pointer select-none"
                  >
                    Abilita promemoria auto-rinnovo continuativo (consigliato per canoni ricorrenti)
                  </label>
                </div>

                {/* Note */}
                <div className="sm:col-span-2">
                  <label className="block font-mono text-xs font-black uppercase text-black mb-1">
                    Note Interne / Dettagli Hosting & Assistenza
                  </label>
                  <textarea
                    rows={3}
                    value={formData.notes}
                    onChange={(e) =>
                      setFormData({ ...formData, notes: e.target.value })
                    }
                    placeholder="es. Include 2 ore di modifiche grafiche al mese. Hosting cloud su Vercel. Dominio su Aruba."
                    className="w-full px-3 py-2 border-2 border-black bg-zinc-50 font-mono text-xs text-black focus:outline-none focus:bg-white focus:shadow-[2px_2px_0px_0px_#1c9cf0]"
                  />
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t-2 border-black">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="px-4 py-2.5 bg-zinc-100 hover:bg-zinc-200 text-black border-2 border-black font-mono text-xs font-bold uppercase"
                >
                  Annulla
                </button>

                <button
                  type="submit"
                  disabled={isSaving}
                  className="px-6 py-2.5 bg-[#1c9cf0] hover:bg-[#1a8cd8] text-white border-2 border-black font-mono text-xs font-black uppercase tracking-wider shadow-[3px_3px_0px_0px_#000000] flex items-center gap-2 disabled:opacity-50"
                >
                  {isSaving ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Salvataggio...</span>
                    </>
                  ) : (
                    <>
                      <Check className="w-4 h-4" />
                      <span>
                        {modalMode === "add"
                          ? "Salva Abbonato"
                          : "Aggiorna Abbonato"}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
