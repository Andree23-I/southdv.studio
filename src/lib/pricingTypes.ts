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

export const DEFAULT_PRICING: PricingConfig = {
  oneTime: [
    {
      id: "onetime-ready",
      num: "01",
      name: "Vetrina Ready",
      price: "599,99€",
      period: "una tantum",
      tagColor: "bg-[#1c9cf0]",
      tagline: "Per freelance, bar, ristoranti e attività locali",
      description:
        "Sito One-Page pronto chiavi in mano. Zero abbonamenti o canoni: paghi una volta sola ed è tuo per sempre.",
      features: [
        "Zero canoni mensili obbligatori",
        "Sito One-Page ultra-veloce con tecnologia Next.js",
        "Consegna del codice sorgente completo al 100%",
        "Setup hosting gratuito e dominio configurato",
      ],
    },
    {
      id: "onetime-pro",
      num: "02",
      name: "Business Pro",
      price: "999,99€",
      period: "una tantum",
      highlight: true,
      tagColor: "bg-[#1c9cf0]",
      tagline: "Per studi medici, legali, consulenti e aziende",
      description:
        "Fino a 7-8 pagine strutturate con servizi, chi siamo e casi studio. Posizionamento SEO Google e recensioni verificate.",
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
      price: "1.999,99€",
      period: "una tantum",
      tagColor: "bg-[#f4212e]",
      tagline: "Per negozi e brand che vogliono vendere online in autonomia",
      description:
        "Store e-commerce completo di proprietà con pagamenti Stripe / Apple Pay e zero commissioni sul fatturato.",
      features: [
        "Tutto ciò che include Business Pro",
        "Zero commissioni trattenute sulle vendite (0%)",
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
      priceMonthly: "59,99€",
      priceYearly: "49,99€",
      tagline: "Per freelance e attività locali essenziali",
      description:
        "Il modo più rapido ed economico per avere un sito web professionale, moderno e veloce senza spendere migliaia di euro.",
      features: [
        "Sito One-Page o fino a 3 sezioni",
        "Hosting Cloud ultra-veloce & SSL inclusi",
        "Dominio personalizzato incluso",
        "1 ora di modifiche/aggiornamenti al mese",
        "Assistenza tecnica garantita in 24h",
        "Zero costi di attivazione o anticipo"
      ],
    },
    {
      id: "sub-pro",
      num: "02",
      name: "Vetrina Pro",
      priceMonthly: "79,99€",
      priceYearly: "69,99€",
      highlight: true,
      tagline: "Per aziende, ristoranti e professionisti",
      description:
        "La soluzione ideale per chi vuole farsi trovare su Google, mostrare i propri servizi in modo completo e acquisire contatti qualificati.",
      features: [
        "Tutto ciò che include Vetrina Smart",
        "Fino a 7-8 pagine strutturate",
        "Ottimizzazione SEO locale Google Maps",
        "Integrazione recensioni Google verificate",
        "2 ore di modifiche/aggiornamenti al mese",
        "Report mensile visite e prestazioni",
      ],
    },
    {
      id: "sub-ecommerce",
      num: "03",
      name: "E-Commerce",
      priceMonthly: "109,99€",
      priceYearly: "99,99€",
      tagline: "Per negozi fisici che vogliono vendere online",
      description:
        "Un vero negozio online moderno con carrello istantaneo e pagamenti digitali. Nessuna percentuale trattenuta sulle vendite.",
      features: [
        "Tutto ciò che include Vetrina Pro",
        "Catalogo prodotti e categorie illimitato",
        "Zero commissioni trattenute sulle vendite",
        "Pagamenti con Carte, Stripe, Apple Pay",
        "Pannello di controllo facile per nuovi prodotti",
        "Supporto tecnico dedicato 7 giorni su 7",
      ],
    },
  ],
};
