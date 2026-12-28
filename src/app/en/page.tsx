import type { Metadata } from "next";
import StudioHome from "@/components/StudioHome";

export const metadata: Metadata = {
  title: "Web Design & Development Studio | SouthDV Studio",
  description: "Custom websites and e-commerce from SouthDV Studio, an independent web studio in Italy. Explore our work, pricing and free website preview.",
  alternates: { canonical: "https://southdvstudio.eu/en", languages: { it: "https://southdvstudio.eu", en: "https://southdvstudio.eu/en" } },
};

export default function EnglishPage() {
  return <StudioHome />;
}
