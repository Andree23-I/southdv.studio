import type { Metadata } from "next";
import VerticalLandingPage from "@/components/VerticalLandingPage";
import { VERTICAL_LANDINGS } from "@/data/verticalLandings";

const data = VERTICAL_LANDINGS.studi;

export const metadata: Metadata = {
  title: data.metaTitle,
  description: data.metaDescription,
  keywords: data.keywords,
  alternates: {
    canonical: `/${data.slug}`,
  },
  openGraph: {
    type: "website",
    locale: "it_IT",
    url: `https://southdvstudio.eu/${data.slug}`,
    siteName: "southdv.studio",
    title: data.metaTitle,
    description: data.metaDescription,
    images: [
      {
        url: "/images/hero_showcase_devices.jpg",
        width: 1200,
        height: 630,
        alt: data.metaTitle,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: data.metaTitle,
    description: data.metaDescription,
    images: ["/images/hero_showcase_devices.jpg"],
  },
};

export default async function SitiWebStudiProfessionaliSalernoPage() {
  return <VerticalLandingPage data={data} />;
}
