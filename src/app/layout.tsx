import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Preloader from "@/components/Preloader";
import GlassStyleSync from "@/components/GlassStyleSync";
import { GradientWave } from "@/components/ui/gradient-wave";
import { getPricing, toSchemaPrice } from "@/lib/pricing";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { pricing } = await getPricing();
  const oneTimeStart = pricing.oneTime?.[0]?.price || "299,99€";
  const subStart = pricing.subscription?.[0]?.priceMonthly || "29,99€";
  const description = `Sviluppo siti web ed e-commerce su misura a Salerno. Bozza in 24-48 ore lavorative, sito completo in 7 giorni e zero anticipo. Da ${oneTimeStart} o ${subStart}/mese.`;

  return {
    metadataBase: new URL("https://southdvstudio.eu"),
    title: "Realizzazione e Sviluppo Siti Web Salerno | southdv.studio",
    description,
    keywords: [
      "realizzazione siti web Salerno",
      "sviluppo siti web Salerno",
      "creazione siti web Salerno",
      "web agency Salerno",
      "siti web Next.js Salerno",
      "e-commerce Salerno",
      "sito web una tantum",
      "sito web abbonamento",
      "siti web senza anticipo",
      "southdv studio",
    ],
    authors: [{ name: "Andrea Iacolare", url: "https://andreaiacolare.eu" }],
    creator: "Andrea Iacolare — southdv.studio",
    publisher: "southdv.studio",
    alternates: {
      canonical: "./",
    },
    openGraph: {
      type: "website",
      locale: "it_IT",
      url: "https://southdvstudio.eu",
      siteName: "southdv.studio",
      title: "Realizzazione e Sviluppo Siti Web Salerno | southdv.studio",
      description,
      images: [
        {
          url: "/images/hero_showcase_devices.jpg",
          width: 1200,
          height: 630,
          alt: "southdv.studio - Realizzazione e Sviluppo Siti Web a Salerno",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Realizzazione e Sviluppo Siti Web Salerno | southdv.studio",
      description,
      images: ["/images/hero_showcase_devices.jpg"],
    },
    manifest: "/site.webmanifest",
    icons: {
      icon: [
        { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
        { url: "/favicon.ico", sizes: "any" },
        { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
        { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
      shortcut: "/favicon.ico",
      apple: [
        { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      ],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { pricing } = await getPricing();

  const oneTimeOffers = (pricing.oneTime || []).map((p) => ({
    "@type": "Offer",
    name: `${p.name} (Una Tantum)`,
    price: toSchemaPrice(p.price),
    priceCurrency: "EUR",
    url: "https://southdvstudio.eu/prezzi",
  }));

  const subscriptionOffers = (pricing.subscription || []).slice(0, 1).map((s) => ({
    "@type": "Offer",
    name: `${s.name} (Abbonamento Mensile)`,
    price: toSchemaPrice(s.priceMonthly),
    priceCurrency: "EUR",
    url: "https://southdvstudio.eu/prezzi",
  }));

  const jsonLdOrganization = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://southdvstudio.eu/#organization",
        name: "southdv.studio",
        url: "https://southdvstudio.eu",
        logo: "https://southdvstudio.eu/icon-512.png",
        image: "https://southdvstudio.eu/images/hero_showcase_devices.jpg",
        description:
          "Studio indipendente di sviluppo web e creazione siti vetrina ed e-commerce a Salerno.",
        founder: {
          "@type": "Person",
          name: "Andrea Iacolare",
          jobTitle: "Developer",
          url: "https://andreaiacolare.eu",
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Salerno",
          addressRegion: "Campania",
          addressCountry: "IT",
        },
        areaServed: [
          { "@type": "City", name: "Salerno" },
          { "@type": "AdministrativeArea", name: "Campania" },
          { "@type": "Country", name: "Italy" },
        ],
        knowsAbout: [
          "Next.js",
          "React",
          "TypeScript",
          "Sviluppo Siti Web",
          "Realizzazione E-Commerce",
          "SEO Locale",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer service",
          url: "https://southdvstudio.eu/richiedi-bozza",
          availableLanguage: ["Italian"],
        },
        sameAs: [
          "https://www.instagram.com/southdvstudio",
          "https://andreaiacolare.eu",
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://southdvstudio.eu/#website",
        url: "https://southdvstudio.eu",
        name: "southdv.studio",
        publisher: {
          "@id": "https://southdvstudio.eu/#organization",
        },
        inLanguage: "it-IT",
      },
      {
        "@type": "ProfessionalService",
        "@id": "https://southdvstudio.eu/#service",
        name: "southdv.studio - Realizzazione e Sviluppo Siti Web Salerno",
        url: "https://southdvstudio.eu",
        image: "https://southdvstudio.eu/images/hero_showcase_devices.jpg",
        priceRange: "€€",
        parentOrganization: {
          "@id": "https://southdvstudio.eu/#organization",
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Salerno",
          addressRegion: "Campania",
          addressCountry: "IT",
        },
        areaServed: ["Salerno", "Provincia di Salerno", "Campania", "Italia"],
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "09:00",
            closes: "19:00",
          },
        ],
        serviceType: [
          "Realizzazione Siti Web Salerno",
          "Sviluppo Siti Web Salerno",
          "Realizzazione E-Commerce Salerno",
          "Siti Web ad Abbonamento",
          "SEO Locale Salerno",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Piani Sviluppo Siti Web ed E-Commerce",
          itemListElement: [...oneTimeOffers, ...subscriptionOffers],
        },
      },
    ],
  };

  return (
    <html lang="it" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOrganization) }}
        />
      </head>
      <body className="font-sans bg-white text-black antialiased min-h-screen flex flex-col relative selection:bg-[#1c9cf0] selection:text-white">
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-P4NB8XVW"
          strategy="afterInteractive"
        />
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
        <GlassStyleSync />
        <Preloader />

        {/* Global Living Gradient Wave Background */}
        <div className="fixed inset-0 pointer-events-none -z-20 overflow-hidden">
          <GradientWave
            colors={[
              "#1c9cf0",
              "#ffffff",
              "#38bdf8",
              "#ffffff",
              "#1c9cf0",
              "#ffffff",
            ]}
            className="opacity-40"
            shadowPower={6}
            noiseSpeed={0.000009}
          />
        </div>

        {/* Neo-Brutalist Grid Overlay */}
        <div className="fixed inset-0 pointer-events-none -z-10 neo-grid opacity-40" />

        <Navbar />
        <main className="flex-1 relative z-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
