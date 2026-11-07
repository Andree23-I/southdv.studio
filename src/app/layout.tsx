import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Preloader from "@/components/Preloader";
import { GradientWave } from "@/components/ui/gradient-wave";

export const metadata: Metadata = {
  title: "southdv.studio | Sviluppo Web ad Abbonamento Mensile",
  description:
    "Studio indipendente di sviluppo web a Salerno. Siti vetrina ed e-commerce da 59,99€/mese con hosting, dominio e modifiche mensili incluse. Zero acconto prima della consegna.",
  keywords: [
    "sviluppo siti web Salerno",
    "sito web abbonamento",
    "southdv studio",
    "web design Campania",
    "siti web senza anticipo",
    "e-commerce Salerno",
  ],
  authors: [{ name: "southdv.studio" }],
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it" className="scroll-smooth">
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
