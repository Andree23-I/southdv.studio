export type SubscriptionBillingCycle = "mensile" | "annuale";

export type SubscriptionPaymentMethod =
  | "Stripe"
  | "Bonifico"
  | "PayPal"
  | "Addebito Diretto (RID/SEPA)"
  | "Carta"
  | "Altro";

export type SubscriptionStatus =
  | "Attivo"
  | "In Rinnovo"
  | "In Sospeso"
  | "Cancellato";

export interface SubscriptionItem {
  id: string;
  clientName: string;
  businessName: string;
  email: string;
  phone?: string;
  domain?: string;
  plan: string;
  billingCycle: SubscriptionBillingCycle;
  amount: number;
  startDate: string;
  renewalDate: string;
  paymentMethod: SubscriptionPaymentMethod;
  status: SubscriptionStatus;
  autoRenew: boolean;
  notes?: string;
  createdAt?: string;
  updatedAt?: string;
}

export const SUBSCRIPTION_PLANS_SUGGESTIONS = [
  "Vetrina Smart (59,99€/mese)",
  "Vetrina Pro (79,99€/mese)",
  "E-Commerce (109,99€/mese)",
  "Vetrina Smart Annuale (49,99€/mese - 599,88€/anno)",
  "Vetrina Pro Annuale (69,99€/mese - 839,88€/anno)",
  "E-Commerce Annuale (99,99€/mese - 1.199,88€/anno)",
  "Manutenzione & Hosting Cloud (29,99€/mese)",
  "Assistenza & SEO Prioritaria (49,99€/mese)",
  "Personalizzato",
];

export const PAYMENT_METHODS: SubscriptionPaymentMethod[] = [
  "Bonifico",
  "Stripe",
  "PayPal",
  "Addebito Diretto (RID/SEPA)",
  "Carta",
  "Altro",
];

export const SUBSCRIPTION_STATUSES: SubscriptionStatus[] = [
  "Attivo",
  "In Rinnovo",
  "In Sospeso",
  "Cancellato",
];

export const INITIAL_DEMO_SUBSCRIPTIONS: SubscriptionItem[] = [
  {
    id: "sub-1",
    clientName: "Marco Ferrara",
    businessName: "Trattoria del Porto",
    email: "info@trattoriadelporto.it",
    phone: "+39 340 1234567",
    domain: "trattoriadelporto.it",
    plan: "Vetrina Smart (59,99€/mese)",
    billingCycle: "mensile",
    amount: 59.99,
    startDate: "2026-01-15",
    renewalDate: "2026-12-15",
    paymentMethod: "Stripe",
    status: "Attivo",
    autoRenew: true,
    notes: "Menu dinamico serale e aggiornamento piatti del mese incluso.",
    createdAt: "2026-01-15T10:00:00Z",
  },
  {
    id: "sub-2",
    clientName: "Elena De Luca",
    businessName: "Studio Legale De Luca",
    email: "avv.deluca@pec.it",
    phone: "+39 333 9876543",
    domain: "studiolegaledeluca.it",
    plan: "Vetrina Pro (79,99€/mese)",
    billingCycle: "mensile",
    amount: 79.99,
    startDate: "2026-02-01",
    renewalDate: "2026-12-01",
    paymentMethod: "Bonifico",
    status: "Attivo",
    autoRenew: true,
    notes: "Aggiornamento news e blog legale ogni 15 giorni con SEO.",
    createdAt: "2026-02-01T11:30:00Z",
  },
  {
    id: "sub-3",
    clientName: "Antonio Russo",
    businessName: "Ceramiche Vietresi",
    email: "ordini@ceramichevietresi.com",
    phone: "+39 089 123987",
    domain: "ceramichevietresi.com",
    plan: "E-Commerce (109,99€/mese)",
    billingCycle: "mensile",
    amount: 109.99,
    startDate: "2026-03-10",
    renewalDate: "2026-11-28",
    paymentMethod: "Stripe",
    status: "In Rinnovo",
    autoRenew: true,
    notes: "In rinnovo nei prossimi giorni. Carrello e-commerce attivo.",
    createdAt: "2026-03-10T09:15:00Z",
  },
];

/**
 * Calculates key subscription metrics.
 */
export function calculateSubscriptionMetrics(items: SubscriptionItem[]) {
  const now = new Date();
  const thirtyDaysLater = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);

  let activeCount = 0;
  let renewingCount = 0;
  let suspendedCount = 0;
  let cancelledCount = 0;
  let mrr = 0;

  for (const item of items) {
    if (item.status === "Attivo") {
      activeCount++;
      const monthlyAmount =
        item.billingCycle === "annuale" ? item.amount / 12 : item.amount;
      mrr += monthlyAmount;
    } else if (item.status === "In Rinnovo") {
      renewingCount++;
      const monthlyAmount =
        item.billingCycle === "annuale" ? item.amount / 12 : item.amount;
      mrr += monthlyAmount;
    } else if (item.status === "In Sospeso") {
      suspendedCount++;
    } else if (item.status === "Cancellato") {
      cancelledCount++;
    }

    if (item.renewalDate) {
      const renDate = new Date(item.renewalDate);
      if (renDate >= now && renDate <= thirtyDaysLater) {
        // counted as upcoming renewal
      }
    }
  }

  const arr = mrr * 12;

  return {
    total: items.length,
    activeCount,
    renewingCount,
    suspendedCount,
    cancelledCount,
    mrr: Math.round(mrr * 100) / 100,
    arr: Math.round(arr * 100) / 100,
  };
}

