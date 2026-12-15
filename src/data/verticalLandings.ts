export interface VerticalPainPoint {
  num: string;
  badge: string;
  title: string;
  desc: string;
}

export interface VerticalComparisonRow {
  feature: string;
  traditional: string;
  southdv: string;
}

export interface VerticalFaq {
  q: string;
  a: string;
}

export interface VerticalLandingData {
  slug: string;
  breadcrumbLabel: string;
  heroBadge: string;
  h1Prefix: string;
  h1Highlight: string;
  h1Suffix: string;
  subtitle: string;
  formSectorParam: string;
  fourthMetricValue: string;
  fourthMetricLabel: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  serviceName: string;
  serviceType: string;
  problemsBadge: string;
  problemsH2: string;
  problemsIntro: string;
  painPoints: VerticalPainPoint[];
  comparisonBadge: string;
  comparisonH2: string;
  comparisonTraditionalHeader: string;
  comparisonSouthdvHeader: string;
  comparisonRows: VerticalComparisonRow[];
  pricingBadge: string;
  pricingH2: string;
  pricingIntro: string;
  recommendedOneTimeIndex: number;
  recommendedSubIndex: number;
  faqs: VerticalFaq[];
  ctaTitle: string;
  ctaSubtitle: string;
}

export const VERTICAL_LANDINGS: Record<"ristoranti" | "studi" | "ecommerce", VerticalLandingData> = {
  ristoranti: {
    slug: "siti-web-ristoranti-salerno",
    breadcrumbLabel: "Siti Web Ristoranti Salerno",
    heroBadge: "Salerno, Costiera Amalfitana & Cilento · Ristorazione",
    h1Prefix: "Siti Web per ",
    h1Highlight: "Ristoranti a Salerno",
    h1Suffix: " Veloci e Senza PDF",
    subtitle:
      "Trasforma le ricerche su Google Maps in tavoli prenotati a Salerno, Costiera Amalfitana e Cilento. Menu digitale nativo leggibile su qualsiasi smartphone in 0,3 secondi, recensioni verificate e zero commissioni sui coperti. Bozza pronta in 24-48 ore senza anticipo.",
    formSectorParam: "Ristorazione",
    fourthMetricValue: "0%",
    fourthMetricLabel: "Commissioni Prenotazioni",
    metaTitle: "Siti Web per Ristoranti a Salerno | Next.js | southdv.studio",
    metaDescription:
      "Siti web veloci per ristoranti, pizzerie e bar a Salerno e Costiera Amalfitana. Menu digitale senza PDF, prenotazioni dirette e bozza in 24-48h a 0€.",
    keywords: [
      "siti web ristoranti Salerno",
      "sito web ristorante Costiera Amalfitana",
      "menu digitale ristorante Salerno",
      "realizzazione siti web pizzerie Salerno",
      "sito web bar Salerno",
      "southdv studio",
    ],
    serviceName: "Realizzazione Siti Web per Ristoranti, Pizzerie e Bar a Salerno",
    serviceType: "Web Design per Ristorazione e Hospitality",
    problemsBadge: "✦ Perché i clienti chiudono i vecchi siti",
    problemsH2: "Cosa frena oggi un ristorante su Google a Salerno e in Costiera",
    problemsIntro:
      "Chi cerca dove mangiare a Salerno o in Costiera Amalfitana decide dal telefono in meno di 20 secondi. Se il tuo sito costringe a scaricare un PDF pesante o impiega 5 secondi ad aprirsi su 4G, il cliente passa al locale successivo.",
    painPoints: [
      {
        num: "01",
        badge: "Menu Smartphone",
        title: "Basta PDF da zoomare su reti 4G lente",
        desc: "Creiamo un menu digitale nativo in HTML/Next.js diviso per categorie (antipasti, primi, pizze, allergeni, carta vini) che si apre all'istante senza scaricare file da 15 MB.",
      },
      {
        num: "02",
        badge: "Margini Diretti",
        title: "Prenotazioni dirette senza commissioni per coperto",
        desc: "Integriamo tasti rapidi per prenotazione tavolo via telefono, WhatsApp o modulo diretto: nessun portale intermediario che trattiene euro su ogni cliente abituale o turista.",
      },
      {
        num: "03",
        badge: "Google Maps & Turisti",
        title: "Orari chiari, mappa e recensioni verificate",
        desc: "Colleghiamo il sito alla tua scheda Google Business Profile con indirizzo esatto, indicazioni stradali immediate e recensioni Google reali per convertire chi arriva da fuori Salerno.",
      },
    ],
    comparisonBadge: "✦ Confronto Tecnico",
    comparisonH2: "Menu PDF o WordPress lento vs Sito Ristorante in Next.js",
    comparisonTraditionalHeader: "Sito Classico / Link PDF",
    comparisonSouthdvHeader: "Ristorante in Next.js (southdv.studio)",
    comparisonRows: [
      {
        feature: "Apertura menu su smartphone",
        traditional: "Download PDF lento, testo minuscolo da zoomare",
        southdv: "Menu nativo istantaneo (<0,5s) filtrabile per portata",
      },
      {
        feature: "Indicizzazione piatti su Google",
        traditional: "Scarsa o nulla dentro immagini e PDF",
        southdv: "Testo semantico indicizzato per cucina, zona e specialità",
      },
      {
        feature: "Aggiornamento prezzi e piatti stagionali",
        traditional: "Devi rifare il PDF e ricaricarlo ogni volta",
        southdv: "Aggiornamenti inclusi entro 24h in abbonamento",
      },
      {
        feature: "Commissioni su prenotazioni",
        traditional: "Spesso legato a portali a costo per coperto",
        southdv: "0% commissioni: il cliente contatta direttamente il locale",
      },
    ],
    pricingBadge: "✦ Piani Consigliati Ristorazione",
    pricingH2: "Quanto costa un sito web per ristorante o pizzeria a Salerno",
    pricingIntro:
      "Scegli se acquistare il sito una tantum (tuo al 100% senza canoni) oppure attivare l'abbonamento tutto compreso per aggiornare menu e orari stagionali senza pensieri.",
    recommendedOneTimeIndex: 0,
    recommendedSubIndex: 0,
    faqs: [
      {
        q: "Quanto costa fare il sito web per un ristorante o una pizzeria a Salerno?",
        a: "Con southdv.studio il piano consigliato Vetrina Ready parte da 599,99€ una tantum (sito tuo al 100%, zero canoni mensili) oppure da 59,99€/mese con la formula Vetrina Smart che include hosting, dominio e aggiornamenti mensili su menu e orari. Ricevi sempre una bozza reale in 24-48 ore senza anticipo.",
      },
      {
        q: "Potete trasformare il nostro menu cartaceo o PDF in un menu digitale veloce?",
        a: "Sì. Ti basta inviarci le foto o il PDF del menu attuale: lo convertiamo in un menu digitale nativo veloce, ordinato per portate, prezzi e allergeni, leggibile perfettamente da smartphone e aggiornabile rapidamente quando cambia la stagione.",
      },
      {
        q: "Il sito aiuta a farsi trovare anche dai turisti in Costiera Amalfitana o in centro a Salerno?",
        a: "Sì. Strutturiamo titoli, dati locali Schema.org e collegamenti a Google Maps in modo chiaro per ricerche locali (cucina tipica, pizzeria, ristorante di pesce a Salerno e provincia), migliorando l'autorevolezza associata alla tua scheda Google Business Profile.",
      },
      {
        q: "Possiamo gestire prenotazioni asporto o ordini senza pagare commissioni alle app di delivery?",
        a: "Sì. Con i piani Vetrina colleghi prenotazione tavolo e ordini diretti via WhatsApp/telefono a 0% commissioni; se vuoi vendere online prodotti tipici, box o voucher con pagamento Stripe/Apple Pay abbiamo il piano E-Commerce Store anch'esso allo 0% di commissioni.",
      },
    ],
    ctaTitle: "Vuoi vedere l'anteprima del sito del tuo ristorante prima di pagare?",
    ctaSubtitle:
      "Mandaci il nome del locale e il menu attuale: entro 24-48 ore ti inviamo un link privato funzionante da provare sul tuo telefono, a zero anticipo.",
  },
  studi: {
    slug: "siti-web-studi-professionali-salerno",
    breadcrumbLabel: "Siti Web Studi Professionali Salerno",
    heroBadge: "Salerno & Provincia · Medici, Avvocati, Consulenti",
    h1Prefix: "Siti Web per ",
    h1Highlight: "Studi Professionali",
    h1Suffix: " a Salerno",
    subtitle:
      "Progettiamo siti web autorevoli in Next.js per studi medici, dentistici, avvocati, commercialisti, architetti e consulenti di Salerno e provincia. Struttura multipagina chiara, SEO locale per specializzazione e bozza navigabile in 24-48 ore senza anticipo.",
    formSectorParam: "Professionisti",
    fourthMetricValue: "7-8",
    fourthMetricLabel: "Pagine Strutturate Pro",
    metaTitle: "Siti Web Studi Medici e Avvocati Salerno | southdv.studio",
    metaDescription:
      "Realizzazione siti web per medici, dentisti, avvocati e commercialisti a Salerno. Sito multipagina veloce in Next.js, SEO locale e bozza in 24-48 ore.",
    keywords: [
      "sito web studio medico Salerno",
      "siti web avvocati Salerno",
      "sito web dentista Salerno",
      "realizzazione sito web commercialista Salerno",
      "web design studi professionali Salerno",
      "southdv studio",
    ],
    serviceName: "Realizzazione Siti Web per Studi Medici, Legali e Consulenti a Salerno",
    serviceType: "Web Design per Studi Professionali e B2B",
    problemsBadge: "✦ Autorevolezza Digitale",
    problemsH2: "Perché uno studio professionale a Salerno non può avere un sito generico",
    problemsIntro:
      "Quando un paziente o un cliente cerca uno specialista a Salerno, valuta l'affidabilità dello studio nei primi 5 secondi di navigazione. Un sito lento, datato o con errori di layout riduce subito la propensione a prenotare una visita o una consulenza.",
    painPoints: [
      {
        num: "01",
        badge: "Specializzazioni",
        title: "Una pagina chiara per ogni area di competenza",
        desc: "Invece di comprimere tutto in una pagina confusa, organizziamo i servizi per singola prestazione o materia legale/fiscale, così Google e gli utenti trovano subito la risposta esatta.",
      },
      {
        num: "02",
        badge: "Fiducia & E-E-A-T",
        title: "Profilo professionisti, sedi e recensioni verificate",
        desc: "Mettiamo in evidenza curriculum, iscrizioni agli albi, fotografie reali dello studio, orari di ricevimento e recensioni Google certificate per trasmettere credibilità immediata.",
      },
      {
        num: "03",
        badge: "Contatti Qualificati",
        title: "Richieste appuntamento filtrate e zero spam",
        desc: "Moduli di contatto rapidi per tipologia di richiesta, pulsante chiamata diretta e mappa interattiva per raggiungere lo studio a Salerno o in provincia senza perdite di tempo.",
      },
    ],
    comparisonBadge: "✦ Confronto Tecnico",
    comparisonH2: "Template WordPress generico vs Architettura Next.js per Studi",
    comparisonTraditionalHeader: "Sito Studio in WordPress",
    comparisonSouthdvHeader: "Studio in Next.js (southdv.studio)",
    comparisonRows: [
      {
        feature: "Sicurezza e manutenzione plugin",
        traditional: "Plugin da aggiornare spesso, rischio blocchi o vulnerabilità",
        southdv: "Codice statico/SSR sicuro, nessun plugin fragile di terze parti",
      },
      {
        feature: "Velocità da mobile in sala d'attesa",
        traditional: "Caricamento lento tra script di tema e page builder",
        southdv: "Apertura immediata sotto i 0,5 secondi su qualsiasi dispositivo",
      },
      {
        feature: "SEO Locale per singola prestazione",
        traditional: "Titoli generici e struttura pesante",
        southdv: "Pagine dedicate + dati strutturati Schema.org professionali",
      },
      {
        feature: "Proprietà o formula gestita",
        traditional: "Spesso legato al mantenimento dell'agenzia",
        southdv: "Scelta libera: 100% tuo una tantum o all-inclusive mensile",
      },
    ],
    pricingBadge: "✦ Piani Consigliati Professionisti",
    pricingH2: "Investimento chiaro per studi medici, legali e consulenti a Salerno",
    pricingIntro:
      "Per gli studi strutturati consigliamo i piani multipagina (fino a 7-8 pagine) con SEO locale Google Maps e integrazione recensioni verificate inclusa.",
    recommendedOneTimeIndex: 1,
    recommendedSubIndex: 1,
    faqs: [
      {
        q: "Quanto costa realizzare un sito web per uno studio medico, dentistico o legale a Salerno?",
        a: "Il piano multipagina Business Pro (fino a 7-8 pagine con SEO locale Google Maps, recensioni verificate e 30 giorni di assistenza) costa 999,99€ una tantum con codice 100% di proprietà. In alternativa puoi attivare Vetrina Pro a 79,99€/mese all-inclusive (hosting, dominio, SSL e 2 ore mensili di aggiornamenti inclusi), sempre con bozza in 24-48 ore e zero anticipo.",
      },
      {
        q: "Possiamo inserire pagine separate per ogni medico, avvocato o prestazione dello studio?",
        a: "Sì. I piani Business Pro e Vetrina Pro includono fino a 7-8 pagine strutturate: possiamo dedicare pagine specifiche ai membri del team, alle singole specializzazioni e alle sedi operative a Salerno e provincia.",
      },
      {
        q: "Il sito rispetta la chiarezza informativa richiesta per gli ordini professionali e la privacy?",
        a: "Sì. Impaginiamo in modo pulito titoli, qualifiche, numeri di iscrizione all'albo/ordine, informative cookie/privacy e contatti ufficiali dello studio senza elementi promozionali aggressivi.",
      },
      {
        q: "Se cambiamo orari di studio, aggiungiamo un collaboratore o pubblichiamo un articolo chi aggiorna il sito?",
        a: "Con la formula Vetrina Pro in abbonamento hai 2 ore al mese di modifiche incluse: ci mandi il testo e aggiorniamo noi entro 24 ore lavorative. Con l'acquisto una tantum ricevi tutto il codice sorgente e i primi 30 giorni di supporto tecnico inclusi.",
      },
    ],
    ctaTitle: "Vuoi vedere come apparirebbe il nuovo sito del tuo studio?",
    ctaSubtitle:
      "Inviaci nome dello studio e prestazioni principali: prepariamo una bozza navigabile in 24-48 ore senza anticipo.",
  },
  ecommerce: {
    slug: "ecommerce-salerno",
    breadcrumbLabel: "E-Commerce Salerno 0% Commissioni",
    heroBadge: "Salerno & Italia · Vendita Online 0% Commissioni",
    h1Prefix: "Realizzazione ",
    h1Highlight: "E-Commerce a Salerno",
    h1Suffix: " Senza Commissioni",
    subtitle:
      "Porta il tuo negozio fisico di Salerno online con uno store in Next.js ultra-rapido: catalogo illimitato, checkout 1-step da smartphone con Stripe e Apple Pay, e 0% di commissioni trattenute sulle tue vendite. Bozza in 24-48 ore a zero anticipo.",
    formSectorParam: "E-Commerce",
    fourthMetricValue: "0%",
    fourthMetricLabel: "Commissioni sul Fatturato",
    metaTitle: "Realizzazione E-Commerce Salerno | Next.js | southdv.studio",
    metaDescription:
      "Sviluppo e-commerce su misura a Salerno in Next.js con zero commissioni sulle vendite. Stripe, Apple Pay, catalogo illimitato e bozza gratis in 24-48h.",
    keywords: [
      "e-commerce Salerno",
      "realizzazione e-commerce Salerno",
      "sviluppo negozio online Salerno",
      "creazione siti e-commerce Campania",
      "e-commerce senza commissioni Next.js",
      "southdv studio",
    ],
    serviceName: "Realizzazione E-Commerce su Misura a Salerno senza Commissioni",
    serviceType: "Sviluppo Piattaforme E-Commerce",
    problemsBadge: "✦ Vendi senza perdere margini",
    problemsH2: "Perché aprire un e-commerce su misura invece di regalare margini ai portali",
    problemsIntro:
      "Molti negozi di Salerno rinunciano a vendere online perché temono costi di migliaia di euro o commissioni alte su ogni ordine. Con la nostra architettura Next.js abbatti i tempi di caricamento sul carrello e tieni il 100% dell'incasso al netto dei soli circuiti di pagamento.",
    painPoints: [
      {
        num: "01",
        badge: "Zero Percentuali",
        title: "0% commissioni trattenute da southdv.studio",
        desc: "Che tu venda 10 o 1.000 prodotti al mese, non tratteniamo nessuna percentuale sul tuo fatturato: i pagamenti arrivano direttamente sul tuo account Stripe, Carte o Apple Pay.",
      },
      {
        num: "02",
        badge: "Mobile Checkout",
        title: "Carrello istantaneo pensato per chi compra da telefono",
        desc: "Oltre il 70% degli acquisti locali parte da smartphone. Rimuoviamo caricamenti lenti e passaggi inutili: dal prodotto al pagamento bastano pochissimi tap.",
      },
      {
        num: "03",
        badge: "Autonomia Totale",
        title: "Pannello semplice per catalogo, ordini e spedizioni",
        desc: "Carichi nuovi articoli, varianti, codici sconto e tariffe di spedizione in autonomia, con notifiche ordini automatiche via email e supporto tecnico dedicato.",
      },
    ],
    comparisonBadge: "✦ Confronto E-Commerce",
    comparisonH2: "WooCommerce / Piattaforme a commissione vs E-Commerce Next.js",
    comparisonTraditionalHeader: "WooCommerce Lento / Marketplace",
    comparisonSouthdvHeader: "E-Commerce Next.js (southdv.studio)",
    comparisonRows: [
      {
        feature: "Commissioni per ogni vendita",
        traditional: "Dal 2% al 15%+ tra piani base e marketplace",
        southdv: "0% commissioni trattenute da southdv.studio",
      },
      {
        feature: "Velocità schede prodotto e carrello",
        traditional: "Appesantito da decine di plugin e script checkout",
        southdv: "Caricamento rapido (<0,5s) e carrello fluido su 4G/5G",
      },
      {
        feature: "Proprietà del negozio",
        traditional: "Vincolato a canoni crescenti o regole di terzi",
        southdv: "Con Una Tantum il codice è 100% di tua proprietà",
      },
      {
        feature: "Metodi di pagamento moderni",
        traditional: "Spesso richiedono add-on separati a pagamento",
        southdv: "Carte, Stripe e Apple Pay integrati fin dal lancio",
      },
    ],
    pricingBadge: "✦ Piani E-Commerce Trasparenti",
    pricingH2: "Quanto costa aprire un e-commerce a Salerno con southdv.studio",
    pricingIntro:
      "Due strade chiare e senza costi nascosti: investimento una tantum per avere lo store interamente di proprietà, oppure abbonamento mensile per partire subito senza esborso iniziale.",
    recommendedOneTimeIndex: 2,
    recommendedSubIndex: 2,
    faqs: [
      {
        q: "Quanto costa realizzare un sito e-commerce a Salerno con southdv.studio?",
        a: "Il piano E-Commerce Store una tantum costa 1.999,99€ (codice 100% di proprietà, catalogo autonomo, pagamenti Stripe/Apple Pay e 60 giorni di assistenza prioritaria). In alternativa puoi partire con l'abbonamento E-Commerce da 109,99€/mese (99,99€/mese con piano annuale) a zero anticipo iniziale.",
      },
      {
        q: "Trattenete una percentuale sulle vendite o sugli ordini?",
        a: "No. southdv.studio applica lo 0% di commissioni sulle tue vendite in entrambi i piani (una tantum e abbonamento). Restano esclusivamente le normali commissioni bancarie del circuito di pagamento scelto (es. Stripe o Apple Pay).",
      },
      {
        q: "Posso aggiungere nuovi prodotti, foto, sconti e gestire le spedizioni da solo?",
        a: "Sì. Ogni e-commerce include un pannello di controllo intuitivo per aggiungere o modificare prodotti e categorie illimitate, monitorare gli ordini ricevuti, gestire coupon e impostare le spese di spedizione.",
      },
      {
        q: "È adatto sia a negozi fisici di Salerno che vogliono vendere in tutta Italia sia a ritiro in negozio?",
        a: "Sì. Configuriamo sia spedizioni nazionali/locali sia opzioni di ritiro in sede a Salerno, così i clienti della zona possono ordinare dal telefono e passare a ritirare o ricevere in giornata.",
      },
    ],
    ctaTitle: "Vuoi vedere la bozza del tuo negozio online in 24-48 ore?",
    ctaSubtitle:
      "Raccontaci cosa vendi e quanti prodotti vuoi caricare: prepariamo un'anteprima reale senza anticipo.",
  },
};
