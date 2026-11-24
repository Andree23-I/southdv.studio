import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Stato Avanzamento Bozza | southdv.studio",
  description:
    "Segui in tempo reale lo stato di lavorazione della tua bozza web su southdv.studio.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function StatoBozzaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
