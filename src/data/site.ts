/**
 * HofHelden – single content file
 * ---------------------------------------------------------------
 * ALL copy, services, contact details, images and video links of
 * the site live in this one file. (Site copy is German on purpose.)
 *
 * Images: enter the file name from  src/assets/img/ .
 * `placeholder: true` shows a small "Platzhalter" tag on the image.
 * Set it to `false` once a real photo is in place.
 */

export const site = {
  name: 'HofHelden',
  legalName: 'HofHelden GmbH',
  url: 'https://www.hofhelden.net',
  title: 'HofHelden GmbH – Garten, Haus und Winterdienst aus einer Hand',
  description:
    'HofHelden kümmert sich um Ihre Immobilie: Garten- und Landschaftsbau, Grünflächenpflege, Terrassen- und Fassadenreinigung, Entrümpelung, Objektbetreuung und Winterdienst.',

  contact: {
    person: 'Viktor Resch',
    email: 'viktor.resch@hofhelden.net',
    phoneDisplay: '+49 151 6610 3946',
    phoneHref: '+4915166103946',
  },

  /** Labels of the two main buttons (header, hero, sticky mobile bar) */
  cta: {
    call: 'Jetzt anrufen',
    enquire: 'Anfrage senden',
  },

  nav: [
    { label: 'Leistungen', href: '/#leistungen' },
    { label: 'Qualität', href: '/#qualitaet' },
    { label: 'Videos', href: '/#videos' },
    { label: 'Kontakt', href: '/#kontakt' },
  ],

  hero: {
    /** One entry per headline line, so line breaks stay under control */
    headline: ['Ihre Immobilie', 'in besten', 'Händen'],
    intro:
      'HofHelden kümmert sich um Haus, Garten und alles, was dazugehört. Für Eigentümer und Hausverwaltungen.',
    /**
     * Hero image sequence. Order = order while scrolling.
     * Frame 1 is the starting state, frames 2–4 belong to the three
     * pillars. All frames must be shot from the SAME camera position.
     * `staticFallback` marks the frame shown without animation
     * (prefers-reduced-motion, no JavaScript).
     */
    frames: [
      {
        image: 'hero-1-verwildert.jpg',
        alt: 'Einfamilienhaus mit verwildertem Garten, vermoostem Weg und Sperrmüll neben der Garage',
      },
      {
        image: 'hero-2-garten.jpg',
        alt: 'Dasselbe Haus: Rasen gemäht, Hecken geschnitten, Beete in Ordnung',
        pillar: 'Garten',
        text: 'Rasen gemäht, Hecken in Form, Beete in Ordnung.',
      },
      {
        image: 'hero-3-haus.jpg',
        alt: 'Dasselbe Haus: Sperrmüll entfernt, Weg und Terrasse gereinigt, Fassade sauber',
        pillar: 'Haus',
        text: 'Entrümpelt, gereinigt, instand gehalten. Bis in die Fuge.',
        staticFallback: true,
      },
      {
        image: 'hero-4-winter.jpg',
        alt: 'Dasselbe Haus im Winter: alles verschneit, Weg und Zufahrt geräumt',
        pillar: 'Plus',
        text: 'Und wenn der Winter kommt, sind die Wege morgens frei.',
      },
    ],
    placeholder: true,
    placeholderLabel: 'Symbolbild (KI-generiert)',
  },

  servicesIntro: {
    title: 'Sechs Leistungen, ein Ansprechpartner',
    text: 'Vom ersten Spatenstich bis zum letzten Schneeräumen des Winters.',
  },

  /**
   * Services. Order here = order on the page.
   *  titleLines: one entry per line; '\u00AD' (soft hyphen, typed as ­) marks an allowed break in long words
   *  theme:  'paper' | 'pale' | 'fir' | 'snow'   (chapter background)
   *  effect: 'zoom' | 'wipe' | 'compare'          (image animation)
   *  For effect 'compare' also set `imageBefore` (the "before" picture).
   */
  services: [
    {
      id: 'garten-landschaftsbau',
      titleLines: ['Garten- &', 'Landschaftsbau'],
      lead: 'Wege, Terrassen, Beete: Wir bauen Außenanlagen, die bleiben.',
      points: ['Pflaster- und Wegebau', 'Beet- und Rasenanlage', 'Hecken, Einfassungen und Sichtschutz'],
      image: 'gartenbau.jpg',
      alt: 'Rund gepflasterter Sitzplatz mit Natursteineinfassung im Garten',
      theme: 'paper',
      effect: 'zoom',
      placeholder: true,
    },
    {
      id: 'gruenflaechenpflege',
      titleLines: ['Grünflächen­pflege'],
      lead: 'Regelmäßig gepflegt statt gelegentlich gerettet.',
      points: ['Rasenmähen und Vertikutieren', 'Hecken- und Gehölzschnitt', 'Laub und Unkraut entfernen'],
      image: 'gruenflaeche.jpg',
      alt: 'Frisch gemähte Rasenfläche mit Mähstreifen zwischen Bäumen',
      theme: 'fir',
      effect: 'wipe',
      placeholder: true,
    },
    {
      id: 'terrassen-fassadenreinigung',
      titleLines: ['Terrassen- &', 'Fassaden­reinigung'],
      lead: 'Grünbelag, Moos und Schmutz kommen runter. Ziehen Sie den Regler und sehen Sie selbst.',
      points: ['Hochdruck- und Flächenreinigung', 'Fassaden, Mauern und Einfahrten', 'Schonend für Fugen und Material'],
      image: 'terrasse-nachher.jpg',
      imageBefore: 'terrasse-vorher.jpg',
      alt: 'Terrasse nach der Reinigung: helle, saubere Betonplatten',
      altBefore: 'Dieselbe Terrasse vor der Reinigung: Platten mit Grünbelag und Moos',
      theme: 'paper',
      effect: 'compare',
      placeholder: true,
      placeholderLabel: 'Symbolbild (KI-generiert)',
    },
    {
      id: 'entruempelung',
      titleLines: ['Entrümpelungs- &', 'Aufräumarbeiten'],
      lead: 'Keller, Garage, Dachboden: Wir räumen aus und übergeben besenrein.',
      points: ['Wohnung, Keller, Garage und Dachboden', 'Abtransport und Entsorgung', 'Besenreine Übergabe'],
      image: 'entruempelung.jpg',
      alt: 'Vollgestellte Garage mit Werkzeug, Regalen und Kartons',
      theme: 'pale',
      effect: 'zoom',
      placeholder: true,
    },
    {
      id: 'wohnanlagen-gewerbeobjekte',
      titleLines: ['Arbeiten an', 'Wohnanlagen und', 'Gewerbeobjekten'],
      lead: 'Ein fester Ansprechpartner für alles, was rund ums Objekt anfällt.',
      points: ['Regelmäßige Objektbetreuung', 'Kleinreparaturen und Instandhaltung', 'Pflege und Reinigung der Außenanlagen'],
      image: 'wohnanlage.jpg',
      alt: 'Wohnanlage aus Backstein mit gepflegter Rasenfläche und Zuweg',
      theme: 'fir',
      effect: 'wipe',
      placeholder: true,
    },
    {
      id: 'winterdienst',
      titleLines: ['Winterdienst'],
      lead: 'Geräumt und gestreut, bevor der Tag beginnt.',
      points: ['Wege, Zufahrten und Parkflächen räumen', 'Streudienst nach Bedarf', 'Einsatz nach Wetterlage'],
      image: 'winterdienst.jpg',
      alt: 'Radlader räumt Schnee von einer Zufahrt',
      theme: 'snow',
      effect: 'zoom',
      placeholder: true,
    },
  ],

  trust: {
    /** The three sentences from the flyer, one entry each */
    statement: ['Qualität aus Überzeugung.', 'Service aus Leidenschaft.', 'Made in Germany.'],
    badges: [
      { icon: 'shield', label: 'Höchste Kundenzufriedenheit' },
      { icon: 'star', label: 'Bester Service' },
    ],
  },

  videos: {
    title: 'Einblicke in unsere Arbeit',
    text: 'Vorher, nachher und alles dazwischen: auf YouTube und TikTok.',
    /**
     * YouTube: just paste video links (watch?v=…, youtu.be/…, shorts/…).
     * Empty list = placeholder tiles.
     */
    youtube: {
      channelUrl: '', // e.g. 'https://www.youtube.com/@hofhelden'
      videos: [] as string[],
      placeholders: 3,
    },
    /** TikTok: links in the form https://www.tiktok.com/@name/video/1234567890 */
    tiktok: {
      profileUrl: '', // e.g. 'https://www.tiktok.com/@hofhelden'
      videos: [] as string[],
      /** Tiles in the row (full width, 6 across on desktop). Slots without a video show "Video folgt". */
      slots: 6,
    },
  },

  form: {
    /**
     * Where the enquiry form posts to, e.g. 'https://formspree.io/f/abcdwxyz'.
     * Leave empty = the form opens the visitor's e-mail client with the
     * enquiry pre-filled (works without any third-party service).
     */
    endpoint: '',
    title: 'Schreiben Sie uns',
    text: 'Kurz beschreiben, worum es geht. Wir melden uns mit einem Terminvorschlag.',
    success: 'Ihre Anfrage ist bei uns angekommen. Wir melden uns bei Ihnen.',
    error: 'Die Anfrage konnte nicht gesendet werden. Bitte rufen Sie uns an oder schreiben Sie eine E-Mail.',
    consent: 'Ich bin einverstanden, dass meine Angaben zur Bearbeitung der Anfrage verarbeitet werden.',
  },

  contactSection: {
    title: 'Ihr direkter Weg zu uns',
    text: 'Am schnellsten geht es am Telefon.',
  },

  /**
   * Mandatory details for the Impressum. EVERYTHING in square brackets
   * is a placeholder and must be replaced before going live.
   */
  legal: {
    street: '[Straße und Hausnummer]',
    city: '[PLZ Ort]',
    managingDirector: '[Name Geschäftsführer/in]',
    registerCourt: '[Amtsgericht]',
    registerNumber: '[HRB-Nummer]',
    vatId: '[USt-IdNr.]',
    hostingProvider: 'IONOS SE, Elgendorfer Str. 57, 56410 Montabaur',
  },
} as const;

export type Service = (typeof site.services)[number];
