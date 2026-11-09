import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Prezzi Siti Web e E-Commerce | southdv.studio",
  description:
    "Listino prezzi trasparente per siti web: formula una tantum a corpo unico da 640€ o abbonamento da 59,99€/mese con hosting e assistenza inclusi.",
  alternates: {
    canonical: "/prezzi",
  },
  openGraph: {
    title: "Prezzi Siti Web e E-Commerce | southdv.studio",
    description:
      "Listino prezzi trasparente per siti web: formula una tantum a corpo unico da 640€ o abbonamento da 59,99€/mese con hosting e assistenza inclusi.",
    url: "https://southdvstudio.eu/prezzi",
  },
};

const jsonLdFaqAndPricing = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Qual è la differenza tra l'Abbonamento e l'Acquisto Una Tantum?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Con l'Acquisto Una Tantum (da 640€) compri il sito chiavi in mano una volta sola: il codice sorgente è al 100% di tua proprietà, non hai canoni mensili obbligatori e puoi ospitarlo dove preferisci. Con la Formula Abbonamento (da 59,99€/mese) hai ZERO anticipo e nel canone fisso sono inclusi hosting cloud, sicurezza e ore di modifiche continue ogni mese.",
          },
        },
        {
          "@type": "Question",
          name: "Come funziona esattamente il 'Zero Anticipo' sull'abbonamento?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Non ti chiediamo né carte di credito né acconti prima di iniziare. Ci racconti la tua attività via email o per telefono, ti prepariamo una bozza reale del sito su un link provvisorio entro 7 giorni. Se il risultato ti piace, procediamo con la pubblicazione sul tuo dominio e si attiva la quota mensile. Se non ti piace, non ci devi nulla.",
          },
        },
        {
          "@type": "Question",
          name: "Se scelgo l'Acquisto Una Tantum, dove risiederà il sito?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Ti assistiamo gratuitamente nel configurare l'hosting (ad esempio su piattaforme cloud moderne e veloci come Vercel) oppure sul tuo provider preferito. Ti consegniamo il codice sorgente completo e sarai autonomo al 100%.",
          },
        },
        {
          "@type": "Question",
          name: "L'hosting e il dominio sono inclusi nel canone ad abbonamento?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Sì, assolutamente. Registriamo o colleghiamo il dominio a tuo nome, configuriamo i DNS e gestiamo l'infrastruttura server su tecnologia moderna senza costi nascosti.",
          },
        },
        {
          "@type": "Question",
          name: "Come funzionano le modifiche mensili incluse nell'abbonamento?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Basta inviarci una richiesta rapida: entro 24 ore lavorative la modifica è online. Non riceverai mai fatture a sorpresa per piccoli interventi.",
          },
        },
        {
          "@type": "Question",
          name: "Posso mantenere il mio dominio già esistente?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Certamente, sia per l'abbonamento sia per l'acquisto una tantum. Colleghiamo il dominio senza alcuna interruzione di visibilità per i tuoi clienti attuali.",
          },
        },
      ],
    },
    {
      "@type": "Product",
      name: "Sviluppo Sito Web Una Tantum - Vetrina Ready",
      description: "Sito One-Page chiavi in mano con codice proprietario al 100% senza canoni mensili.",
      offers: {
        "@type": "Offer",
        price: "640.00",
        priceCurrency: "EUR",
        availability: "https://schema.org/InStock",
      },
    },
    {
      "@type": "Product",
      name: "Sviluppo Sito Web Una Tantum - Business Pro",
      description: "Piattaforma multi-pagina completa (fino a 8 pagine), SEO locale Google e recensioni verificate.",
      offers: {
        "@type": "Offer",
        price: "1040.00",
        priceCurrency: "EUR",
        availability: "https://schema.org/InStock",
      },
    },
  ],
};

export default function PrezziLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaqAndPricing) }}
      />
      {children}
    </>
  );
}
