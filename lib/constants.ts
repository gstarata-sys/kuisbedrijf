export const BEDRIJF = "Wipe";
export const TELEFOON = "+32 477 53 17 77";
export const TELEFOON_RAW = "+32477531777";
export const WHATSAPP_NUMBER = "32477531777";
export const EMAIL = "ataturk_2000@hotmail.com";
export const STAD = "Gent";
export const VOORRIJKOSTEN = "€59";
export const FORMSPREE_ID = "";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=Goedendag%2C%20ik%20wil%20graag%20een%20offerte%20aanvragen.`;

export interface DienstPopup {
  intro: string;
  punten: string[];
  cta: string;
}

export interface Dienst {
  id: string;
  icon: string;
  titel: string;
  prijs: string;
  beschrijving: string;
  popup: DienstPopup;
}

export interface FaqItem {
  vraag: string;
  antwoord: string;
}

export interface Tarief {
  naam: string;
  prijs: string;
  omschrijving: string;
  featured: boolean;
  badge?: string;
  kenmerken: string[];
}

export const DIENSTEN: Dienst[] = [
  {
    id: "kantoor-reiniging",
    icon: "Building2",
    titel: "Kantoor- & bedrijfsreiniging",
    prijs: "Op offerte",
    beschrijving: "Professionele dagelijkse of periodieke reiniging van kantoren en bedrijfspanden.",
    popup: {
      intro: "De prijs hangt af van de oppervlakte en frequentie. Wij komen gratis langs voor een inspectie en offerte.",
      punten: [
        "Dagelijkse of periodieke reiniging",
        "Kantoren, vergaderzalen & sanitair",
        "Eigen reinigingsmateriaal",
        "Discreet & betrouwbaar personeel",
        "Offerte altijd gratis en vrijblijvend",
      ],
      cta: "Gratis offerte aanvragen",
    },
  },
  {
    id: "horeca-reiniging",
    icon: "UtensilsCrossed",
    titel: "Horeca reiniging",
    prijs: "Op offerte",
    beschrijving: "Grondige reiniging van keukens, zalen en sanitair voor horeca.",
    popup: {
      intro: "Horeca heeft strenge hygiënenormen. Wij reinigen uw keuken, zaal en sanitair grondig en conform HACCP-normen.",
      punten: [
        "HACCP-conforme keukenreiniging",
        "Zalen, bars & terrassen",
        "Vetafscheiders & afzuigkappen",
        "Reinigingsattest op aanvraag",
        "Buiten openingsuren mogelijk",
      ],
      cta: "Gratis offerte aanvragen",
    },
  },
  {
    id: "gevelreiniging",
    icon: "Home",
    titel: "Gevelreiniging",
    prijs: "vanaf €299",
    beschrijving: "Hogedruk reiniging van gevels, bakstenen en betonelementen.",
    popup: {
      intro: "Een vuile gevel geeft een slechte eerste indruk. Met onze hogedruk- en chemische reiniging herstellen wij de oorspronkelijke uitstraling van uw gevel.",
      punten: [
        "Baksteen, beton & natuursteen",
        "Hogedruk- en chemische reiniging",
        "Verwijdering van graffiti, algen & mos",
        "Beschermende coating mogelijk",
        "Prijs vanaf €299 afhankelijk van oppervlakte",
      ],
      cta: "Gratis offerte aanvragen",
    },
  },
  {
    id: "dakreiniging",
    icon: "CloudRain",
    titel: "Dakreiniging",
    prijs: "vanaf €199",
    beschrijving: "Verwijdering van mos, algen en vuil van daken en dakgoten.",
    popup: {
      intro: "Mos en algen op uw dak kunnen leiden tot lekken en schade. Wij reinigen uw dak grondig en behandelen het preventief tegen hergroei.",
      punten: [
        "Dakpannen, leien & platte daken",
        "Mos- en algenverwijdering",
        "Dakgoten reinigen & controleren",
        "Anti-mosbehandeling inbegrepen",
        "Veiligheidsmateriaal aanwezig",
      ],
      cta: "Gratis offerte aanvragen",
    },
  },
  {
    id: "opritreiniging",
    icon: "Droplets",
    titel: "Opritreiniging",
    prijs: "vanaf €89",
    beschrijving: "Hogedruk reiniging van opritten, terrassen en parkings.",
    popup: {
      intro: "Een schone oprit of terras verhoogt de uitstraling van uw woning of bedrijf. Met onze hogedrukspuit verwijderen wij vuil, mos en olievlekken.",
      punten: [
        "Opritten, terrassen & parkings",
        "Hogedruk tot 200 bar",
        "Olievlekken & groenresten verwijderd",
        "Voegen reinigen inbegrepen",
        "Snel resultaat — zelfde dag zichtbaar",
      ],
      cta: "Gratis offerte aanvragen",
    },
  },
  {
    id: "ramenreiniging",
    icon: "Sparkles",
    titel: "Ramenreiniging",
    prijs: "vanaf €49",
    beschrijving: "Professionele ramenreiniging voor particulieren en bedrijven.",
    popup: {
      intro: "Vuile ramen verminderen de lichtinval en de uitstraling van uw pand. Wij reinigen alle ramen tot in de perfectie, ook op hoogte.",
      punten: [
        "Binnen- én buitenzijde",
        "Alle hoogtes mogelijk",
        "Kozijnen & dorpels inbegrepen",
        "Particulieren & bedrijven",
        "Prijs vanaf €49 voor standaard woning",
      ],
      cta: "Gratis offerte aanvragen",
    },
  },
  {
    id: "tapijt-vloer",
    icon: "Layers",
    titel: "Tapijt- & vloerreiniging",
    prijs: "vanaf €79",
    beschrijving: "Dieptereiniging van tapijten, tegels en parket.",
    popup: {
      intro: "Tapijten en harde vloeren hebben regelmatig een grondige reiniging nodig. Wij gebruiken professionele machines voor een dieptereiniging die stofzuigers niet halen.",
      punten: [
        "Tapijten & vloerkleden",
        "Tegels, parket & vinyl",
        "Professionele dieptereiniging",
        "Vlekken- & geurverwijdering",
        "Snel droog dankzij professioneel materiaal",
      ],
      cta: "Gratis offerte aanvragen",
    },
  },
  {
    id: "na-werf",
    icon: "HardHat",
    titel: "Na-werf reiniging",
    prijs: "Op offerte",
    beschrijving: "Volledige reiniging na bouw- of renovatiewerken.",
    popup: {
      intro: "Na bouw- of renovatiewerken blijft er altijd een laag stof en vuil achter. Ons team maakt uw pand perfect proper voor ingebruikname.",
      punten: [
        "Cement- en kalkstofverwijdering",
        "Ramen & kozijnen",
        "Vloeren & sanitair",
        "Bouw- en renovatiepanden",
        "Snelle interventie mogelijk",
      ],
      cta: "Gratis offerte aanvragen",
    },
  },
  {
    id: "industriele-reiniging",
    icon: "Factory",
    titel: "Industriële reiniging",
    prijs: "Op offerte",
    beschrijving: "Zware reiniging van industriële ruimtes en machines.",
    popup: {
      intro: "Industriële omgevingen vragen om gespecialiseerde reinigingstechnieken. Wij reinigen fabrieken, magazijnen en machines met professioneel materiaal.",
      punten: [
        "Fabrieken & magazijnen",
        "Machine- en apparatuurreiniging",
        "Vloerreiniging met schrobmachine",
        "Conform veiligheidsnormen",
        "Weekendwerk mogelijk",
      ],
      cta: "Gratis offerte aanvragen",
    },
  },
  {
    id: "woningreiniging",
    icon: "House",
    titel: "Particuliere woningreiniging",
    prijs: "vanaf €69",
    beschrijving: "Eenmalige of periodieke reiniging van woningen.",
    popup: {
      intro: "Of het nu gaat om een grote schoonmaak, verhuis of periodiek onderhoud — wij maken uw woning grondig proper. Alle reinigingsproducten zijn inbegrepen.",
      punten: [
        "Eenmalige of periodieke reiniging",
        "Keuken, badkamer, slaapkamers",
        "Ramen & sanitair inbegrepen",
        "Eigen ecologische producten",
        "Periodiek onderhoudscontract mogelijk",
      ],
      cta: "Gratis offerte aanvragen",
    },
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    vraag: "Hoe snel kunnen jullie ter plaatse zijn?",
    antwoord: "Bij spoedopdrachten zijn wij binnen 24u beschikbaar. Voor geplande reiniging plannen wij een afspraak op uw maat.",
  },
  {
    vraag: "Werken jullie ook bij particulieren?",
    antwoord: "Ja, wij reinigen zowel particuliere woningen als bedrijfspanden en industriële ruimtes.",
  },
  {
    vraag: "Wat kost een reiniging?",
    antwoord: "De prijs hangt af van de oppervlakte en het type reiniging. Wij bezorgen altijd een gratis offerte vooraf — geen verrassingen.",
  },
  {
    vraag: "Zijn jullie verzekerd?",
    antwoord: "Ja, wij zijn volledig verzekerd voor alle schade tijdens onze werkzaamheden. U bent bij ons altijd in goede handen.",
  },
  {
    vraag: "In welke regio zijn jullie actief?",
    antwoord: "Wij zijn actief in Gent en heel Oost-Vlaanderen. Buiten Oost-Vlaanderen rekenen wij €0,40/km kilometervergoeding.",
  },
  {
    vraag: "Gebruiken jullie milieuvriendelijke producten?",
    antwoord: "Ja, wij werken zoveel mogelijk met ecologische reinigingsmiddelen, veilig voor mens, dier en milieu.",
  },
];

export const TARIEVEN: Tarief[] = [
  {
    naam: "Standaard",
    prijs: "€45/uur",
    omschrijving: "Geplande reinigingen overdag",
    featured: false,
    kenmerken: [
      "Gratis offerte ter plaatse",
      "Flexibele planning",
      "Milieuvriendelijke producten",
      "2 jaar garantie",
    ],
  },
  {
    naam: "Intensieve reiniging",
    prijs: "€65/uur",
    omschrijving: "Grondige eenmalige reiniging",
    featured: true,
    badge: "MEEST GEVRAAGD",
    kenmerken: [
      "Voor verhuis, werf & horeca",
      "Volledig pakket inclusief",
      "Zelfde dag mogelijk",
      "Rapport achteraf",
    ],
  },
  {
    naam: "Onderhoudscontract",
    prijs: "Op maat",
    omschrijving: "Periodiek onderhoud voor bedrijven",
    featured: false,
    kenmerken: [
      "Vaste onderhoudsplanning",
      "Prioriteit bij spoedgevallen",
      "Maandelijkse facturatie",
      "Account manager",
    ],
  },
];

export const WERKGEBIED_STEDEN: string[] = [
  "Gent",
  "Merelbeke",
  "Melle",
  "Wetteren",
  "Aalst",
  "Dendermonde",
  "Sint-Niklaas",
  "Lochristi",
  "Destelbergen",
  "Gavere",
  "Zottegem",
  "Ronse",
];
