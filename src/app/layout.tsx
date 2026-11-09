import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Preloader from "@/components/Preloader";
import { GradientWave } from "@/components/ui/gradient-wave";

export const metadata: Metadata = {
  metadataBase: new URL("https://southdvstudio.eu"),
  title: "southdv.studio | Sviluppo Web ad Abbonamento Mensile",
  description:
    "Creiamo siti web ultra-veloci in Next.js per attività locali e professionisti. Acquisto una tantum da 640€ o canone all-inclusive. Bozza reale in 7 giorni.",
  keywords: [
    "sviluppo siti web Salerno",
    "creazione siti web Next.js",
    "sito web una tantum",
    "sito web abbonamento",
    "southdv studio",
    "web agency Salerno",
    "siti web senza anticipo",
    "e-commerce Salerno",
  ],
  authors: [{ name: "southdv.studio", url: "https://southdvstudio.eu" }],
  creator: "southdv.studio",
  publisher: "southdv.studio",
  alternates: {
    canonical: "./",
  },
  openGraph: {
    type: "website",
    locale: "it_IT",
    url: "https://southdvstudio.eu",
    siteName: "southdv.studio",
    title: "southdv.studio | Sviluppo Web ad Abbonamento Mensile",
    description:
      "Creiamo siti web ultra-veloci in Next.js per attività locali e professionisti. Acquisto una tantum da 640€ o canone all-inclusive. Bozza reale in 7 giorni.",
    images: [
      {
        url: "/images/hero_showcase_devices.jpg",
        width: 1200,
        height: 630,
        alt: "southdv.studio - Sviluppo Siti Web Moderni a Salerno e Online",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "southdv.studio | Sviluppo Web ad Abbonamento Mensile",
    description:
      "Creiamo siti web ultra-veloci in Next.js per attività locali e professionisti. Acquisto una tantum da 640€ o canone all-inclusive. Bozza reale in 7 giorni.",
    images: ["/images/hero_showcase_devices.jpg"],
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-48x48.png", type: "image/png", sizes: "48x48" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon.svg", type: "image/svg+xml" },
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
        "Studio indipendente di sviluppo web e creazione siti vetrina ed e-commerce moderni in Next.js.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Salerno",
        addressRegion: "Campania",
        addressCountry: "IT",
      },
      areaServed: {
        "@type": "Country",
        name: "Italy",
      },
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
      name: "southdv.studio - Sviluppo Siti Web Salerno",
      url: "https://southdvstudio.eu",
      image: "https://southdvstudio.eu/images/hero_showcase_devices.jpg",
      priceRange: "€€",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Salerno",
        addressRegion: "Campania",
        addressCountry: "IT",
      },
      openingHours: "Mo-Fr 09:00-19:00",
      serviceType: [
        "Sviluppo Siti Web",
        "Realizzazione E-Commerce",
        "Web Design Next.js",
        "Siti Web ad Abbonamento",
        "Creazione Siti Web Salerno",
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it" className="scroll-smooth">
      <head>
        <title>southdv.studio | Sviluppo Web ad Abbonamento Mensile</title>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOrganization) }}
        />
      </head>
      <body className="font-sans bg-white text-black antialiased min-h-screen flex flex-col relative selection:bg-[#1c9cf0] selection:text-white">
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
