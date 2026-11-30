import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Listino Prezzi Sviluppo Siti Web Salerno | southdv.studio",
  description:
    "Listino prezzi trasparente per siti web a Salerno e online: formula una tantum da 599,99€ o abbonamento da 59,99€/mese con hosting e assistenza inclusi.",
  alternates: {
    canonical: "/prezzi",
  },
  openGraph: {
    title: "Listino Prezzi Sviluppo Siti Web Salerno | southdv.studio",
    description:
      "Listino prezzi trasparente per siti web a Salerno e online: formula una tantum da 599,99€ o abbonamento da 59,99€/mese con hosting e assistenza inclusi.",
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
    description:
      "Listino prezzi trasparente per siti web a Salerno e online: formula una tantum da 599,99€ o abbonamento da 59,99€/mese con hosting e assistenza inclusi.",
    images: ["https://southdvstudio.eu/images/hero_showcase_devices.jpg"],
  },
};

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
            text: "Con l'Acquisto Una Tantum (da 599,99€) compri il sito chiavi in mano una volta sola: il codice sorgente è al 100% di tua proprietà, non hai canoni mensili obbligatori e puoi ospitarlo dove preferisci. Con la Formula Abbonamento (da 59,99€/mese) hai ZERO anticipo e nel canone fisso sono inclusi hosting cloud, sicurezza e ore di modifiche continue ogni mese.",
          },
        },
        {
          "@type": "Question",
          name: "Come funziona esattamente il 'Zero Anticipo' sull'abbonamento?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Non ti chiediamo né carte di credito né acconti prima di iniziare. Ci racconti la tua attività via email o per telefono, ti prepariamo una bozza reale del sito su un link provvisorio entro 24-48 ore. Se il risultato ti piace, procediamo con la pubblicazione sul tuo dominio e si attiva la quota mensile. Se non ti piace, non ci devi nulla.",
          },
        },
        {
          "@type": "Question",
          name: "Se scelgo l'Acquisto Una Tantum, dove risiederà il sito?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Ti assistiamo gratuitamente nel configurare l'hosting (ad esempio su piattaforme cloud moderne e veloci come Vercel) oppure sul tuo provider preferito. Ti consegniamo il codice sorgente completo e sarai autonomo al 100%.",
          },
        },
        {
          "@type": "Question",
          name: "L'hosting e il dominio sono inclusi nel canone ad abbonamento?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Sì, assolutamente. Registriamo o colleghiamo il dominio a tuo nome, configuriamo i DNS e gestiamo l'infrastruttura server su tecnologia moderna senza costi nascosti.",
          },
        },
        {
          "@type": "Question",
          name: "Come funzionano le modifiche mensili incluse nell'abbonamento?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Basta inviarci una richiesta rapida: entro 24 ore lavorative la modifica è online. Non riceverai mai fatture a sorpresa per piccoli interventi.",
          },
        },
        {
          "@type": "Question",
          name: "Posso mantenere il mio dominio già esistente?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Certamente, sia per l'abbonamento sia per l'acquisto una tantum. Colleghiamo il dominio senza alcuna interruzione di visibilità per i tuoi clienti attuali.",
          },
        },
      ],
    },
    {
      "@type": "Product",
      name: "Sviluppo Sito Web Una Tantum - Vetrina Ready",
      description: "Sito One-Page chiavi in mano in Next.js con codice proprietario al 100% senza canoni mensili.",
      image: "https://southdvstudio.eu/images/hero_showcase_devices.jpg",
      brand: {
        "@type": "Brand",
        name: "southdv.studio",
      },
      offers: {
        "@type": "Offer",
        price: "599.99",
        priceCurrency: "EUR",
        priceValidUntil: "2027-12-31",
        url: "https://southdvstudio.eu/prezzi",
        availability: "https://schema.org/InStock",
        seller: {
          "@id": "https://southdvstudio.eu/#organization",
        },
        ...sharedShippingAndReturn,
      },
    },
    {
      "@type": "Product",
      name: "Sviluppo Sito Web Una Tantum - Business Pro",
      description: "Sito multi-pagina completo (fino a 7-8 pagine), SEO locale Google Maps e recensioni verificate.",
      image: "https://southdvstudio.eu/images/hero_showcase_devices.jpg",
      brand: {
        "@type": "Brand",
        name: "southdv.studio",
      },
      offers: {
        "@type": "Offer",
        price: "999.99",
        priceCurrency: "EUR",
        priceValidUntil: "2027-12-31",
        url: "https://southdvstudio.eu/prezzi",
        availability: "https://schema.org/InStock",
        seller: {
          "@id": "https://southdvstudio.eu/#organization",
        },
        ...sharedShippingAndReturn,
      },
    },
    {
      "@type": "Product",
      name: "Sviluppo Sito Web Una Tantum - E-Commerce Store",
      description: "Store e-commerce completo di proprietà in Next.js con pagamenti Stripe / Apple Pay e zero commissioni sul fatturato.",
      image: "https://southdvstudio.eu/images/hero_showcase_devices.jpg",
      brand: {
        "@type": "Brand",
        name: "southdv.studio",
      },
      offers: {
        "@type": "Offer",
        price: "1999.99",
        priceCurrency: "EUR",
        priceValidUntil: "2027-12-31",
        url: "https://southdvstudio.eu/prezzi",
        availability: "https://schema.org/InStock",
        seller: {
          "@id": "https://southdvstudio.eu/#organization",
        },
        ...sharedShippingAndReturn,
      },
    },
    {
      "@type": "Service",
      name: "Siti Web in Abbonamento All-Inclusive",
      description: "Sviluppo sito web o e-commerce in Next.js con hosting cloud, dominio, SSL e modifiche mensili incluse a zero anticipo.",
      provider: {
        "@id": "https://southdvstudio.eu/#organization",
      },
      areaServed: ["Salerno", "Campania", "Italia"],
      offers: [
        {
          "@type": "Offer",
          name: "Vetrina Smart (Mensile)",
          price: "59.99",
          priceCurrency: "EUR",
          url: "https://southdvstudio.eu/prezzi",
        },
        {
          "@type": "Offer",
          name: "Vetrina Pro (Mensile)",
          price: "79.99",
          priceCurrency: "EUR",
          url: "https://southdvstudio.eu/prezzi",
        },
        {
          "@type": "Offer",
          name: "E-Commerce (Mensile)",
          price: "109.99",
          priceCurrency: "EUR",
          url: "https://southdvstudio.eu/prezzi",
        },
      ],
    },
  ],
};

export default function PrezziLayout({
  children,
}: {
  children: React.ReactNode;
}) {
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
