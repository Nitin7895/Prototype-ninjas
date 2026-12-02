/**
 * All German copy for the EX-ADD concept lives here so it can be proofread in one place.
 * (Product names and descriptions are in /data/products.ts.)
 * Formal address ("Sie") throughout.
 */
export const de = {
  meta: {
    title: "EX-ADD | Werbeartikel aus Nürnberg",
    description:
      "Werbeartikel und Werbemittel für Geschäftskunden. Persönliche Beratung, faire Kalkulation, zuverlässige Lieferung. Seit 2002 in Nürnberg.",
  },

  company: {
    name: "EX-ADD",
    legalName: "EX-ADD GmbH",
    tagline: "Agentur für Werbemittel GmbH",
    street: "Mülheimer Straße 15",
    city: "90451 Nürnberg",
    phone: "0911-632690",
    phoneHref: "tel:+49911632690",
    email: "info@ex-add.de",
    emailHref: "mailto:info@ex-add.de",
  },

  a11y: {
    skipToContent: "Zum Inhalt springen",
    menu: "Menü",
    openMenu: "Menü öffnen",
    closeMenu: "Menü schließen",
    mainNav: "Hauptnavigation",
    breadcrumb: "Brotkrumen-Navigation",
    imageMissing: "Produktabbildung folgt",
  },

  topBar: {
    hours: "Mo–Fr 8:00–17:00 Uhr",
  },

  nav: [
    { label: "Startseite", href: "/" },
    { label: "Produkte", href: "/#produkte" },
    { label: "Angebote", href: "/#angebote" },
    { label: "Neuheiten", href: "/#neuheiten" },
    { label: "Unternehmen", href: "/#unternehmen" },
    { label: "Kontakt", href: "/#kontakt" },
  ],

  quoteButton: {
    label: "Anfrageliste",
    ariaLabel: "Anfrageliste öffnen",
    positions: (n: number) => (n === 1 ? "1 Position" : `${n} Positionen`),
  },

  hero: {
    eyebrow: "Werbeartikel aus Nürnberg",
    title: "Werbeartikel für Ihr Unternehmen. Persönlich beraten, zuverlässig geliefert.",
    text: "Seit 2002 beraten wir Unternehmen, Handwerksbetriebe und Institutionen bei Auswahl und Veredelung ihrer Werbemittel. Sie erhalten eine faire Kalkulation und einen festen Ansprechpartner.",
    primary: "Angebot anfragen",
    secondary: "Produkte ansehen",
    photoAlt: "Präsentkorb mit Wein, Pralinen und Schokolade",
  },

  trust: [
    {
      title: "Seit 2002",
      text: "In Nürnberg gegründet, in Bayern verwurzelt.",
    },
    {
      title: "Zertifizierte Produkte",
      text: "Wir wählen unsere Produkte sorgfältig aus.",
    },
    {
      title: "Persönliche Beratung",
      text: "Ein fester Ansprechpartner für Ihre Anfrage.",
    },
  ],

  explorer: {
    heading: "Produkte finden",
    searchLabel: "Produkt oder Stichwort suchen",
    searchPlaceholder: "Produkt oder Stichwort suchen",
    searchButton: "Suchen",
    categoriesHeading: "Nach Kategorie wählen",
    featuredHeading: "Ausgewählte Werbeartikel",
    featuredText: "Eine Auswahl aus unserem Sortiment. Alle Preise sind Richtwerte, netto.",
    filterAll: "Alle",
    filterOffers: "Angebote",
    filterNew: "Neuheiten",
    filterLabel: "Produkte filtern",
    resultsFor: (term: string) => `Ergebnisse für „${term}“`,
    resultsIn: (category: string) => `Kategorie: ${category}`,
    resultsCount: (n: number) => (n === 1 ? "1 Produkt gefunden" : `${n} Produkte gefunden`),
    reset: "Filter zurücksetzen",
    noResultsTitle: "Dazu haben wir leider nichts gefunden.",
    noResultsText:
      "Bitte versuchen Sie einen anderen Suchbegriff oder rufen Sie uns an. Wir unterstützen Sie gern bei der Auswahl.",
  },

  card: {
    pricePrefix: "ab",
    priceSuffix: "netto",
    add: "Zur Anfrage",
    addLabel: (name: string) => `${name} zur Anfrage hinzufügen`,
    details: "Details ansehen",
    added: "Zur Anfrage hinzugefügt",
  },

  trustLine: {
    label: "Erfahrung",
    text: "Seit 2002 für Unternehmen, Handwerksbetriebe und Institutionen",
  },

  logoShowcase: {
    heading: "Ihr Logo auf Ihrem Werbeartikel",
    intro: "Wir beraten Sie, welche Veredelung zu Material, Auflage und Budget passt.",
    items: [
      {
        title: "Siebdruck",
        text: "Kräftige, deckende Farben. Ideal für Textilien und große Auflagen.",
        alt: "Darstellung eines T-Shirts mit aufgedrucktem Logo",
      },
      {
        title: "Tampondruck",
        text: "Präzise auch auf gewölbten Flächen wie Kugelschreibern und Tassen.",
        alt: "Darstellung eines Kugelschreibers mit aufgedrucktem Logo",
      },
      {
        title: "Gravur / Prägung",
        text: "Dauerhaft und edel auf Metall und Holz.",
        alt: "Darstellung einer Metallflasche mit eingraviertem Logo",
      },
      {
        title: "Stick",
        text: "Hochwertige Veredelung für Textilien und Caps.",
        alt: "Darstellung einer Cap mit aufgesticktem Logo",
      },
    ],
    cta: "Beratung zur passenden Veredelung anfragen",
  },

  steps: {
    heading: "So funktioniert’s",
    stepLabel: "Schritt",
    intro:
      "In drei Schritten zu Ihrem Angebot. Es wird nichts bestellt und nichts bezahlt. Ihre Anfrage ist unverbindlich.",
    items: [
      {
        title: "Produkte wählen",
        text: "Wählen Sie Artikel aus dem Sortiment und legen Sie diese auf Ihre Anfrageliste. Eine Registrierung ist nicht erforderlich.",
      },
      {
        title: "Anfrage senden",
        text: "Teilen Sie uns Menge, Veredelung und Wunschtermin mit. Die Anfrage ist kostenlos und unverbindlich.",
      },
      {
        title: "Angebot erhalten",
        text: "Wir melden uns per Telefon oder E-Mail mit einem persönlichen Angebot. Danach entscheiden Sie.",
      },
    ],
  },

  why: {
    heading: "Warum EX-ADD",
    intro:
      "Das sind die Grundsätze, nach denen wir arbeiten.",
    items: [
      {
        title: "Faire Kalkulation",
        text: "Transparente Preise ohne versteckte Posten. Qualität und Preis stehen im Gleichgewicht.",
      },
      {
        title: "Persönliche Beratung",
        text: "Sie sprechen mit einem festen Ansprechpartner und erhalten eine ehrliche Empfehlung.",
      },
      {
        title: "Geprüfte Qualität",
        text: "Wir achten auf zertifizierte Produkte und eine saubere Veredelung.",
      },
      {
        title: "Langfristige Partnerschaft",
        text: "Wir verstehen uns als langfristiger Partner und nicht nur als Lieferant.",
      },
    ],
  },

  catalogue: {
    heading: "Aktuelle Kataloge",
    text: "Unsere Kataloge zeigen das Sortiment nach Themen geordnet. Sie erhalten sie als Download oder auf Wunsch gedruckt.",
    button: "Kataloge ansehen",
    note: "Der Katalog-Download folgt, sobald die Kataloge vorliegen.",
  },

  cta: {
    title: "Sie suchen das passende Werbemittel? Wir beraten Sie gern.",
    text: "Rufen Sie uns an oder senden Sie Ihre Anfrage. Wir melden uns zeitnah bei Ihnen.",
    phoneLabel: "Telefon",
    button: "Angebot anfragen",
  },

  footer: {
    about:
      "Ihr Partner für Werbeartikel in Nürnberg. Persönliche Beratung, faire Kalkulation und zuverlässige Lieferung.",
    groups: [
      {
        title: "Unternehmen",
        links: [
          { label: "Über uns", href: "/#unternehmen" },
          { label: "Kataloge", href: "/#kataloge" },
          { label: "Kontakt", href: "/#kontakt" },
        ],
      },
      {
        title: "Service",
        links: [
          { label: "Produkte", href: "/#produkte" },
          { label: "Anfrageliste", href: "/anfrage" },
          { label: "Rückruf wünschen", href: "/anfrage" },
        ],
      },
      {
        title: "Rechtliches",
        links: [
          { label: "Datenschutz", href: "/datenschutz" },
          { label: "Impressum", href: "/impressum" },
        ],
      },
    ],
    contactTitle: "Kontakt",
    note: "Exklusiv für Geschäftskunden. Preise zzgl. MwSt. und Versand.",
    placeholderLine: "Konzeptentwurf: Bilder, Texte und Preise sind Platzhalter",
    imageCredit: "Produktbilder: ex-add.de (Entwurf)",
  },

  product: {
    breadcrumbHome: "Startseite",
    articleNumber: "Artikelnummer",
    featuresHeading: "Ihre Vorteile",
    colour: "Farbe",
    quantity: "Menge",
    quantityHint: (min: number) => `Mindestmenge: ${min} Stück`,
    finishing: "Veredelung / Logo-Druck",
    priceTitle: "Richtpreis",
    priceLine: (price: string) => `ab ${price} / Stück, netto`,
    priceNote:
      "Der endgültige Preis hängt von Menge und Veredelung ab. Wir erstellen Ihnen gern ein verbindliches Angebot.",
    add: "Zur Anfrage hinzufügen",
    callback: "Rückruf wünschen",
    tabs: {
      description: "Beschreibung",
      specs: "Technische Daten",
      delivery: "Lieferung & Service",
    },
    specLabels: { size: "Größe", material: "Material", printArea: "Druckfläche" },
    delivery: [
      "Die Lieferzeit hängt von Veredelung und Menge ab. Den Termin nennen wir Ihnen im Angebot.",
      "Auf Wunsch erhalten Sie vorab eine Druckfreigabe zur Kontrolle.",
      "Preise netto zuzüglich MwSt. und Versand.",
      "Ein fester Ansprechpartner betreut Ihren Auftrag von der Anfrage bis zur Lieferung.",
    ],
    relatedHeading: "Ähnliche Produkte",
  },

  drawer: {
    title: "Ihre Anfrageliste",
    close: "Anfrageliste schließen",
    empty: "Ihre Anfrageliste ist noch leer.",
    emptyText:
      "Legen Sie Produkte auf die Liste, die Sie interessieren. Sie können die Liste vor der Anfrage jederzeit ändern.",
    browse: "Produkte ansehen",
    colour: "Farbe",
    finishing: "Veredelung",
    quantity: "Menge",
    decrease: (name: string) => `Menge von ${name} verringern`,
    increase: (name: string) => `Menge von ${name} erhöhen`,
    quantityOf: (name: string) => `Menge für ${name}`,
    minimumHint: (min: number) => `Mindestmenge: ${min} Stück`,
    remove: "Entfernen",
    removeLabel: (name: string) => `${name} von der Liste entfernen`,
    clear: "Anfrageliste leeren",
    proceed: "Weiter zur Anfrage",
    note: "Unverbindlich. Die Preise nennen wir Ihnen im persönlichen Angebot.",
  },

  toast: {
    added: "Zur Anfrage hinzugefügt",
    show: "Liste ansehen",
  },

  form: {
    pageTitle: "Angebot anfragen",
    pageText:
      "Bitte prüfen Sie Ihre Auswahl und teilen Sie uns mit, wie wir Sie erreichen können. Wir melden uns persönlich bei Ihnen.",
    summaryTitle: "Ihre Auswahl",
    emptyTitle: "Ihre Anfrageliste ist noch leer.",
    emptyText:
      "Sie können uns auch ohne Auswahl schreiben, zum Beispiel für eine Beratung. Alternativ wählen Sie zuerst Produkte aus.",
    company: "Firma",
    contact: "Ansprechpartner",
    email: "E-Mail",
    phone: "Telefon (optional)",
    date: "Wunschtermin (optional)",
    dateHint: "Bis wann benötigen Sie die Ware?",
    message: "Nachricht (optional)",
    messagePlaceholder: "Zum Beispiel Verwendungszweck, Logo-Vorlage oder besondere Anforderungen",
    consent:
      "Ich habe die Datenschutzerklärung zur Kenntnis genommen und bin damit einverstanden, dass EX-ADD meine Angaben zur Bearbeitung der Anfrage verwendet.",
    consentLink: "Datenschutzerklärung lesen",
    submit: "Unverbindliche Anfrage senden",
    sending: "Anfrage wird gesendet …",
    required: "Pflichtfelder sind mit * gekennzeichnet.",
    errorSummary: "Bitte prüfen Sie Ihre Angaben:",
    errors: {
      company: "Bitte geben Sie den Namen Ihrer Firma an.",
      contact: "Bitte geben Sie Ihren Ansprechpartner an.",
      email: "Bitte geben Sie eine gültige E-Mail-Adresse an.",
      phone: "Bitte geben Sie eine gültige Telefonnummer an.",
      consent: "Bitte stimmen Sie der Datenschutzerklärung zu.",
    },
    callbackPrefill: (product: string) =>
      `Bitte rufen Sie mich zum Produkt „${product}“ zurück.`,
    success: {
      title: "Vielen Dank! Wir melden uns in Kürze bei Ihnen.",
      text: "Ihre Anfrage ist bei uns eingegangen. Sie haben nichts bestellt und gehen keine Verpflichtung ein. Wir senden Ihnen ein persönliches Angebot per E-Mail oder Telefon.",
      prototypeNote:
        "Hinweis zum Prototyp: Die Anfrage wurde nicht versendet.",
      back: "Zur Startseite",
      more: "Weitere Produkte ansehen",
    },
  },

  legal: {
    placeholderNote: "Platzhalter: Dieser Text wird vom Kunden geliefert und vor der Veröffentlichung ergänzt.",
    privacyTitle: "Datenschutzerklärung",
    privacyText:
      "Hier steht später die Datenschutzerklärung der EX-ADD GmbH. Der Prototyp speichert keine Anfragen und sendet keine Daten an einen Server.",
    imprintTitle: "Impressum",
    imprintText: "Angaben gemäß § 5 DDG. Weitere Pflichtangaben ergänzt der Kunde vor der Veröffentlichung.",
    back: "Zur Startseite",
  },

  notFound: {
    title: "Seite nicht gefunden",
    text: "Die gewünschte Seite existiert nicht oder wurde verschoben.",
    button: "Zur Startseite",
  },
} as const;

export type Content = typeof de;
