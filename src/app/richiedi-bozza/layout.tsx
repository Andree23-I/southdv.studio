import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Richiedi Bozza Gratuita Senza Anticipo | southdv.studio",
  description:
    "Inviaci la tua idea in 3 passaggi: prepariamo una bozza funzionante in 24-48 ore e consegniamo il sito in 7 giorni senza anticipo.",
  alternates: {
    canonical: "/richiedi-bozza",
  },
  openGraph: {
    title: "Richiedi Bozza Gratuita Senza Anticipo | southdv.studio",
    description:
      "Inviaci la tua idea in 3 passaggi: prepariamo una bozza funzionante in 24-48 ore e consegniamo il sito in 7 giorni senza anticipo.",
    url: "https://southdvstudio.eu/richiedi-bozza",
  },
};

const jsonLdContact = {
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
          name: "Richiedi Bozza",
          item: "https://southdvstudio.eu/richiedi-bozza",
        },
      ],
    },
    {
      "@type": "ContactPage",
      name: "Richiedi Preventivo e Bozza Reale Gratuita",
      url: "https://southdvstudio.eu/richiedi-bozza",
      description:
        "Modulo interattivo guidato per richiedere una bozza navigabile in 24-48 ore per siti web ed e-commerce in Next.js a Salerno e in tutta Italia.",
      mainEntity: {
        "@type": "Service",
        name: "Sviluppo Bozza Sito Web Reale",
        provider: {
          "@id": "https://southdvstudio.eu/#organization",
        },
        serviceType: "Web Development",
        areaServed: ["Salerno", "Campania", "Italia"],
        termsOfService: "Zero anticipo prima della visualizzazione della bozza",
      },
    },
  ],
};

export default function RichiediBozzaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdContact) }}
      />
      {children}
    </>
  );
}
