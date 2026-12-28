import type { Metadata } from "next";
import { getPricing, toSchemaPrice } from "@/lib/pricing";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { pricing } = await getPricing();
  const oneTimeStart = pricing.oneTime?.[0]?.price || "299,99€";
  const subStart = pricing.subscription?.[0]?.priceMonthly || "29,99€";
  const description = `Listino prezzi trasparente per siti web a Salerno e online: formula una tantum da ${oneTimeStart} o abbonamento da ${subStart}/mese con hosting e assistenza inclusi.`;

  return {
    title: "Listino Prezzi Sviluppo Siti Web Salerno | southdv.studio",
    description,
    alternates: {
      canonical: "/prezzi",
    },
    openGraph: {
      title: "Listino Prezzi Sviluppo Siti Web Salerno | southdv.studio",
      description,
      url: "https://southdvstudio.eu/prezzi",
      images: [
        {
          url: "https://southdvstudio.eu/images/hero_showcase_devices.jpg",
          width: 1200,
          height: 630,
          alt: "Listino Prezzi southdv.studio",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Listino Prezzi Sviluppo Siti Web Salerno | southdv.studio",
      description,
      images: ["https://southdvstudio.eu/images/hero_showcase_devices.jpg"],
    },
  };
}

const sharedShippingAndReturn = {
  hasMerchantReturnPolicy: {
    "@type": "MerchantReturnPolicy",
    applicableCountry: "IT",
    returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
    merchantReturnDays: 14,
    returnMethod: "https://schema.org/ReturnByMail",
    returnFees: "https://schema.org/FreeReturn",
  },
  shippingDetails: {
    "@type": "OfferShippingDetails",
    shippingRate: {
      "@type": "MonetaryAmount",
      value: "0.00",
      currency: "EUR",
    },
    shippingDestination: {
      "@type": "DefinedRegion",
      addressCountry: "IT",
    },
    deliveryTime: {
      "@type": "ShippingDeliveryTime",
      handlingTime: {
        "@type": "QuantitativeValue",
        minValue: 1,
        maxValue: 2,
        unitCode: "d",
      },
      transitTime: {
        "@type": "QuantitativeValue",
        minValue: 2,
        maxValue: 7,
        unitCode: "d",
      },
    },
  },
};

export default async function PrezziLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { pricing } = await getPricing();
  const oneTimeStart = pricing.oneTime?.[0]?.price || "299,99€";
  const subStart = pricing.subscription?.[0]?.priceMonthly || "29,99€";

  const productSchemas = (pricing.oneTime || []).map((p) => ({
    "@type": "Product",
    name: `Sviluppo Sito Web Una Tantum - ${p.name}`,
    description: p.description || p.tagline || `Piano ${p.name} chiavi in mano.`,
    image: "https://southdvstudio.eu/images/hero_showcase_devices.jpg",
    brand: {
      "@type": "Brand",
      name: "southdv.studio",
    },
    offers: {
      "@type": "Offer",
      price: toSchemaPrice(p.price),
      priceCurrency: "EUR",
      priceValidUntil: "2027-12-31",
      url: "https://southdvstudio.eu/prezzi",
      availability: "https://schema.org/InStock",
      seller: {
        "@id": "https://southdvstudio.eu/#organization",
      },
      ...sharedShippingAndReturn,
    },
  }));

  const subscriptionOffers = (pricing.subscription || []).map((s) => ({
    "@type": "Offer",
    name: `${s.name} (Mensile)`,
    price: toSchemaPrice(s.priceMonthly),
    priceCurrency: "EUR",
    url: "https://southdvstudio.eu/prezzi",
  }));

  const jsonLdFaqAndPricing = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://southdvstudio.eu",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Listino Prezzi",
            item: "https://southdvstudio.eu/prezzi",
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Qual è la differenza tra l'Abbonamento e l'Acquisto Una Tantum?",
            acceptedAnswer: {
              "@type": "Answer",
              text: `Con l'Acquisto Una Tantum (da ${oneTimeStart}) compri il sito chiavi in mano una volta sola: il codice sorgente è di tua proprietà, non hai canoni di gestione obbligatori e restano a tuo carico solo il rinnovo annuale del dominio ed eventuali piani hosting a pagamento. Con la Formula Abbonamento (da ${subStart}/mese) hai zero anticipo e nel canone sono inclusi hosting cloud, dominio, sicurezza e le ore mensili di modifiche indicate nel piano.`,
            },
          },
          {
            "@type": "Question",
            name: "Come funziona esattamente il 'Zero Anticipo'?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Non ti chiediamo carte di credito o acconti prima di iniziare. Ci invii i dati della tua attività e prepariamo una bozza navigabile entro 24-48 ore lavorative. Se il risultato ti convince, il sito completo va online entro 7 giorni dall'approvazione.",
            },
          },
          {
            "@type": "Question",
            name: "Se scelgo l'Acquisto Una Tantum, quali costi ricorrenti restano?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Ti assistiamo gratuitamente nella configurazione iniziale dell'hosting e nel collegamento del dominio. Il rinnovo annuale del dominio ed eventuali piani hosting a pagamento restano a carico del cliente.",
            },
          },
          {
            "@type": "Question",
            name: "Per l'e-commerce ci sono davvero zero commissioni?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "southdv.studio non trattiene alcuna percentuale sul fatturato (0%). Restano applicabili le normali commissioni bancarie e di transazione del circuito di pagamento scelto (es. Stripe).",
            },
          },
          {
            "@type": "Question",
            name: "Come funzionano le modifiche mensili incluse nell'abbonamento?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "1 ora al mese su Vetrina Smart e 2 ore al mese su Vetrina Pro ed E-Commerce, con risposta entro 24-48 ore lavorative. Eventuali interventi extra vengono preventivati a parte.",
            },
          },
          {
            "@type": "Question",
            name: "Posso mantenere il mio dominio già esistente?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Certamente, sia per l'abbonamento sia per l'acquisto una tantum. Colleghiamo il dominio coordinando il passaggio DNS senza interruzioni.",
            },
          },
        ],
      },
      ...productSchemas,
      {
        "@type": "Service",
        name: "Siti Web in Abbonamento All-Inclusive",
        description:
          "Sviluppo sito web o e-commerce con hosting cloud, dominio, SSL e ore mensili di modifiche incluse a zero anticipo.",
        provider: {
          "@id": "https://southdvstudio.eu/#organization",
        },
        areaServed: ["Salerno", "Campania", "Italia"],
        offers: subscriptionOffers,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaqAndPricing) }}
      />
      {children}
    </>
  );
}
