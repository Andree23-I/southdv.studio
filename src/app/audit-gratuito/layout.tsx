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
  "@type": "Service",
  name: "Audit Gratuito Velocità Sito Web e Mobile",
  url: "https://southdvstudio.eu/audit-gratuito",
  description:
    "Servizio di diagnosi gratuita delle prestazioni web e della velocità di caricamento da smartphone per attività locali e aziende.",
  provider: {
    "@type": "Organization",
    name: "southdv.studio",
    url: "https://southdvstudio.eu",
  },
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "EUR",
    description: "Diagnosi preliminare di velocità e usabilità smartphone 100% gratuita",
  },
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
