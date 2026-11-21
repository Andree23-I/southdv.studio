import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portfolio & Progetti Web Realizzati | southdv.studio",
  description:
    "Esplora i nostri ultimi lavori e siti web realizzati per ristoranti, freelance e negozi. Casi studio reali sviluppati con codice moderno Next.js.",
  alternates: {
    canonical: "/portfolio",
  },
  openGraph: {
    title: "Portfolio & Progetti Web Realizzati | southdv.studio",
    description:
      "Esplora i nostri ultimi lavori e siti web realizzati per ristoranti, freelance e negozi. Casi studio reali sviluppati con codice moderno Next.js.",
    url: "https://southdvstudio.eu/portfolio",
  },
};

const jsonLdPortfolio = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Portfolio Siti Web Realizzati da southdv.studio",
  description:
    "Collezione di progetti web, siti vetrina ed e-commerce realizzati con tecnologia Next.js e Tailwind CSS.",
  url: "https://southdvstudio.eu/portfolio",
  publisher: {
    "@type": "Organization",
    name: "southdv.studio",
    url: "https://southdvstudio.eu",
  },
};

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdPortfolio) }}
      />
      {children}
    </>
  );
}
