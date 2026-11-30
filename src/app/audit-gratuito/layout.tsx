import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Audit Gratuito Velocità Sito Web & Mobile | southdv.studio",
  description:
    "Scopri se il tuo sito web sta perdendo clienti da smartphone. Inserisci il link: ricevi gratis un report ufficiale di Google PageSpeed e 3 consigli per velocizzarlo.",
  alternates: {
    canonical: "/audit-gratuito",
  },
  openGraph: {
    title: "Audit Gratuito Velocità Sito Web & Mobile | southdv.studio",
    description:
      "Scopri se il tuo sito web sta perdendo clienti da smartphone. Inserisci il link: ricevi gratis un report ufficiale di Google PageSpeed e 3 consigli per velocizzarlo.",
    url: "https://southdvstudio.eu/audit-gratuito",
  },
};

const jsonLdAudit = {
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
          name: "Audit Gratuito Velocità",
          item: "https://southdvstudio.eu/audit-gratuito",
        },
      ],
    },
    {
      "@type": "Service",
      name: "Audit Gratuito Velocità Sito Web e Mobile",
      url: "https://southdvstudio.eu/audit-gratuito",
      description:
        "Servizio di diagnosi gratuita delle prestazioni web e della velocità di caricamento da smartphone per attività locali a Salerno e aziende.",
      areaServed: ["Salerno", "Campania", "Italia"],
      provider: {
        "@id": "https://southdvstudio.eu/#organization",
      },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "EUR",
        description: "Diagnosi preliminare di velocità e usabilità smartphone 100% gratuita",
      },
    },
  ],
};

export default function AuditGratuitoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdAudit) }}
      />
      {children}
    </>
  );
}
