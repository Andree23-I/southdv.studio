export interface OneTimePlanData {
  id: string;
  num: string;
  name: string;
  price: string;
  period?: string;
  tagColor?: string;
  tagline?: string;
  description?: string;
  features?: string[];
  highlight?: boolean;
}

export interface SubscriptionPlanData {
  id: string;
  num: string;
  name: string;
  priceMonthly: string;
  priceYearly: string;
  tagline?: string;
  description?: string;
  features?: string[];
  highlight?: boolean;
}

export interface PricingConfig {
  oneTime: OneTimePlanData[];
  subscription: SubscriptionPlanData[];
}

export function toSchemaPrice(price: string | undefined, fallback = "0.00"): string {
  if (!price) return fallback;
  const cleaned = price.replace(/[^\d.,]/g, "").replace(/\./g, "").replace(",", ".");
  const parsed = Number.parseFloat(cleaned);
  return Number.isFinite(parsed) ? parsed.toFixed(2) : fallback;
}

export const DEFAULT_PRICING: PricingConfig = {
  oneTime: [
    {
      id: "onetime-ready",
      num: "01",
      name: "Vetrina Ready",
      price: "299,99€",
      period: "una tantum",
      tagColor: "bg-[#1c9cf0]",
      tagline: "Per freelance, bar, ristoranti e attività locali",
      description:
        "Sito One-Page pronto chiavi in mano. Codice sorgente di tua proprietà: nessun canone di gestione obbligatorio (rinnovo dominio ed eventuale hosting a pagamento a carico del cliente).",
      features: [
        "Zero canoni di gestione obbligatori",
        "Sito One-Page ottimizzato per smartphone",
        "Consegna del codice sorgente completo al 100%",
        "Setup iniziale hosting gratuito e configurazione dominio",
      ],
    },
    {
      id: "onetime-pro",
      num: "02",
      name: "Business Pro",
      price: "599,99€",
      period: "una tantum",
      highlight: true,
      tagColor: "bg-[#1c9cf0]",
      tagline: "Per studi medici, legali, consulenti e aziende",
      description:
        "Fino a 7-8 pagine strutturate con servizi, chi siamo e casi studio. SEO locale Google Maps e codice 100% di proprietà.",
      features: [
        "Tutto ciò che include Vetrina Ready",
        "Fino a 7-8 pagine personalizzate",
        "Ottimizzazione SEO locale Google Maps",
        "30 giorni di assistenza tecnica inclusi",
      ],
    },
    {
      id: "onetime-ecommerce",
      num: "03",
      name: "E-Commerce Store",
      price: "899,99€",
      period: "una tantum",
      tagColor: "bg-[#f4212e]",
      tagline: "Per negozi e brand che vogliono vendere online in autonomia",
      description:
        "Store e-commerce completo di proprietà con pagamenti Stripe / Apple Pay. 0% commissioni trattenute dallo studio (restano le commissioni standard del circuito di pagamento).",
      features: [
        "Tutto ciò che include Business Pro",
        "0% commissioni trattenute dallo studio (escluse fee Stripe)",
        "Pannello autonomo per gestire ordini e catalogo",
        "60 giorni di assistenza tecnica prioritaria",
      ],
    },
  ],
  subscription: [
    {
      id: "sub-smart",
      num: "01",
      name: "Vetrina Smart",
      priceMonthly: "29,99€",
      priceYearly: "21,99€",
      tagline: "Per freelance e attività locali essenziali",
      description:
        "Presenza online professionale senza investimento iniziale: hosting, dominio e 1 ora di modifiche al mese inclusi nel canone.",
      features: [
        "Sito One-Page o fino a 3 sezioni",
        "Hosting Cloud & certificato SSL inclusi",
        "Dominio personalizzato incluso",
        "1 ora di modifiche/aggiornamenti al mese (extra a preventivo)",
        "Assistenza tecnica entro 24-48 ore lavorative",
        "Zero costi di attivazione o anticipo",
      ],
    },
    {
      id: "sub-pro",
      num: "02",
      name: "Vetrina Pro",
      priceMonthly: "49,99€",
      priceYearly: "41,99€",
      highlight: true,
      tagline: "Per aziende, ristoranti e professionisti",
      description:
        "La soluzione ideale per farsi trovare su Google, presentare servizi e menu in modo completo e ricevere richieste qualificate.",
      features: [
        "Tutto ciò che include Vetrina Smart",
        "Fino a 7-8 pagine strutturate",
        "Ottimizzazione SEO locale Google Maps",
        "Integrazione recensioni Google verificate",
        "2 ore di modifiche/aggiornamenti al mese (extra a preventivo)",
        "Report mensile visite e prestazioni",
      ],
    },
    {
      id: "sub-ecommerce",
      num: "03",
      name: "E-Commerce",
      priceMonthly: "89,99€",
      priceYearly: "81,99€",
      tagline: "Per negozi fisici che vogliono vendere online",
      description:
        "Negozio online con carrello rapido e pagamenti digitali. 0% commissioni trattenute da southdv.studio (restano le commissioni del circuito di pagamento, es. Stripe).",
      features: [
        "Tutto ciò che include Vetrina Pro",
        "Catalogo prodotti e categorie illimitato",
        "0% commissioni studio (escluse fee Stripe / circuito)",
        "Pagamenti con Carte, Stripe, Apple Pay",
        "Pannello di controllo facile per nuovi prodotti",
        "Supporto tecnico prioritario (risposta in 24h lavorative)",
      ],
    },
  ],
};
