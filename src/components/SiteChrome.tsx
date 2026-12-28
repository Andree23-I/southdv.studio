"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Preloader from "@/components/Preloader";
import EnglishDocumentLanguage from "@/components/EnglishDocumentLanguage";

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const english = pathname === "/en";
  return (
    <>
      <Preloader />
      {english && <EnglishDocumentLanguage />}
      <Navbar />
      <main className="flex-1 relative z-10">{children}</main>
      <Footer />
    </>
  );
}
