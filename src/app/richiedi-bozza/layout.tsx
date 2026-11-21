import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Richiedi Bozza Gratuita Senza Anticipo | southdv.studio",
  description:
    "Inviaci la tua idea in 3 passaggi: prepariamo una bozza reale e navigabile del tuo nuovo sito web in 7 giorni senza anticipo e senza vincoli.",
  alternates: {
    canonical: "/richiedi-bozza",
  },
  openGraph: {
    title: "Richiedi Bozza Gratuita Senza Anticipo | southdv.studio",
    description:
      "Inviaci la tua idea in 3 passaggi: prepariamo una bozza reale e navigabile del tuo nuovo sito web in 7 giorni senza anticipo e senza vincoli.",
    url: "https://southdvstudio.eu/richiedi-bozza",
  },
};

const jsonLdContact = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Richiedi Preventivo e Bozza Reale Gratuita",
  url: "https://southdvstudio.eu/richiedi-bozza",
  description:
    "Modulo interattivo guidato per richiedere un preventivo o una bozza navigabile per siti web ed e-commerce.",
  mainEntity: {
    "@type": "Service",
    name: "Sviluppo Bozza Sito Web Reale",
    provider: {
      "@type": "Organization",
      name: "southdv.studio",
      url: "https://southdvstudio.eu",
    },
    serviceType: "Web Development",
    termsOfService: "Zero anticipo prima della visualizzazione della bozza",
  },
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
