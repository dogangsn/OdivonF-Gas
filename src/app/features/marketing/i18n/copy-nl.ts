import { registerLocaleData } from '@angular/common';
import localeNl from '@angular/common/locales/nl';
import type { MarketingCopy } from './copy-tr';

registerLocaleData(localeNl, 'nl-NL');

export const NL: MarketingCopy = {
  locale: 'nl-NL',
  ogLocale: 'nl_NL',
  layout: {
    skip: 'Naar de inhoud',
    mainMenu: 'Hoofdmenu',
    homeAria: 'Odivon F-Gas startpagina',
    nav: {
      features: 'Functies',
      service: 'Servicebedrijven',
      pricing: 'Prijzen',
      calculator: 'CO2e-calculator',
    },
    login: 'Inloggen',
    signup: 'Gratis account aanmaken',
    signupShort: 'Aanmelden',
    menuToggle: 'Menu openen of sluiten',
    language: 'Taal',
    footerAbout:
      'F-gassen compliance- en buitendienstplatform voor koel-, klimaat- en warmtepompinstallaties. Installaties, lekcontroles, koudemiddelbewegingen en auditregistraties op één plek.',
    footerProduct: 'Product',
    footerCompany: 'Bedrijf',
    privacy: 'Privacy (Turks)',
    terms: 'Gebruiksvoorwaarden (Turks)',
    rights: 'Alle rechten voorbehouden.',
  },
  cta: {
    title: 'Breng uw F-gassen compliance vandaag op orde',
    body: 'Voeg uw eerste installatie toe en uw controleplanning staat binnen enkele minuten klaar. Geen creditcard nodig.',
    trial: '14 dagen gratis proberen',
    demo: 'Demo aanvragen',
    demoSubject: 'Demo-aanvraag Odivon F-Gas',
    pricing: 'Bekijk prijzen',
  },
  faqTitle: 'Veelgestelde vragen',
  seo: {
    home: {
      title: 'F-gassen software | Lekcontrole en logboek – Odivon',
      description:
        'Beheer installaties, koudemiddelvullingen, lekcontroles en monteurs op één plek. CO2e en controle-interval automatisch berekend. 14 dagen gratis proberen.',
    },
    features: {
      title: 'F-gassen compliance functies: installaties, controles, logboek',
      description:
        'Installatieregister, automatische CO2e en controleplanning, koudemiddellogboek, monteurscertificaten en een onveranderlijke audittrail.',
    },
    pricing: {
      title: 'Prijzen F-gassen software | Starter, Pro, Enterprise',
      description:
        'F-gassen abonnementen van 100 installaties tot onbeperkt. Maandelijks of jaarlijks betalen, geen opstartkosten, 14 dagen gratis proberen.',
    },
    service: {
      title: 'F-gassen beheer voor koel- en klimaatservicebedrijven',
      description:
        'Installatie- en serviceregistraties per klant en locatie, controleplanning en een exporteerbaar auditpakket.',
    },
    calculator: {
      title: 'CO2-equivalent berekenen (F-gassen) – gratis tool',
      description:
        'Voer koudemiddel en vulling in kg in: direct ton CO2e en het wettelijke lekcontrole-interval. GWP-tabel voor R-410A, R-32, R-404A en meer.',
    },
    breadcrumbHome: 'Home',
    software:
      'F-gassen installatieregister, lekcontroleplanning, koudemiddellogboek en auditklare rapportage.',
  },
  everyMonths: (months: number) => `Elke ${months} maanden`,
  home: {
    badge: 'Regels uit artikel 5 van de EU F-gassenverordening 2024/573',
    h1Lead: 'F-gassen software:',
    h1Accent: 'elke dag klaar voor de inspectie.',
    intro:
      'Houd koudemiddelvullingen, lekcontroledata, koudemiddelbewegingen en monteurscertificaten van al uw koel- en klimaatinstallaties op één plek bij. Voer het koudemiddel en de kilo’s in; CO2-equivalent, controle-interval en volgende controledatum worden automatisch berekend.',
    heroNotes: ['Geen creditcard nodig', 'Niets te installeren', 'Support per e-mail'],
    previewAria: 'Voorbeeld van een controleplanning',
    previewTitle: 'Controleplanning',
    previewMeta: 'Arktik Koeling · 3 locaties · 42 installaties',
    previewOverdue: '2 te laat',
    previewThisMonth: '5 deze maand',
    previewCaption: 'Voorbeeldlijst van installatiecontroles',
    colEquipment: 'Installatie',
    colGas: 'Koudemiddel · CO2e',
    colNext: 'Volgende controle',
    previewRows: [
      {
        name: 'Koelcelcompressor',
        place: 'Magazijn Istanbul',
        due: '2 nov 2026',
        state: 'Te laat',
      },
      {
        name: 'VRF-buitenunit',
        place: 'Vestiging Ankara',
        due: '21 nov 2026',
        state: 'Nog 7 dagen',
      },
      { name: 'Koelmeubel supermarkt', place: 'Winkel Izmir', due: '9 dec 2026', state: 'Gepland' },
      { name: 'Warmtepomp', place: 'Fabriek Izmir', due: '14 mrt 2027', state: 'In orde' },
    ],
    previewNote: 'CO2e = kg × GWP. Interval en datum worden berekend vanaf de laatste controle.',
    trustAria: 'Garanties',
    trust: [
      { title: 'Berekend volgens de verordening', body: 'GWP en intervallen volgens EU 2024/573' },
      { title: 'Onveranderlijke registratie', body: 'Elke wijziging met wie en wanneer' },
      { title: 'Uw data blijft van u', body: 'Data per bedrijf gescheiden, toegang per rol' },
      { title: 'Support per e-mail', body: 'info@odivon.com' },
    ],
    excelEyebrow: 'Waarom geen Excel?',
    excelTitle: 'Een spreadsheet bewaart regels. Odivon F-Gas houdt de planning voor u bij.',
    excelCaption: 'Excel vergeleken met Odivon F-Gas',
    colTask: 'Taak',
    colExcel: 'Excel en papieren formulieren',
    comparison: [
      {
        task: 'CO2-equivalent',
        excel: 'GWP handmatig opzoeken, fouten bij mengsels',
        odivon: 'Berekend uit koudemiddel en kg',
      },
      {
        task: 'Controle-interval',
        excel: 'Drempels per installatie apart uitgelegd',
        odivon: 'Automatisch bepaald volgens de drempels uit artikel 5',
      },
      {
        task: 'Volgende controledatum',
        excel: 'Vergeten, de vertraging blijkt pas bij de inspectie',
        odivon: 'Berekend vanaf de laatste controle, te late controles bovenaan',
      },
      {
        task: 'Nacontrole na een lek',
        excel: 'Raakt zoek als die niet apart wordt genoteerd',
        odivon: 'Bij een lek worden een nacontroledatum en actie aangemaakt',
      },
      {
        task: 'Wie wijzigde wat?',
        excel: 'Het bestand wordt overschreven, de geschiedenis is weg',
        odivon: 'Elke wijziging komt in de audittrail',
      },
    ],
    stepsEyebrow: 'Zo werkt het',
    stepsTitle: 'Controleplanning in drie stappen',
    steps: [
      {
        title: 'Voeg de installatie toe',
        body: 'Naam, locatie, koudemiddel en kilo’s. CO2-equivalent en controle-interval worden bij het opslaan berekend.',
      },
      {
        title: 'De planning bouwt zichzelf',
        body: 'De volgende controle wordt gepland vanaf de laatste; komende en te late controles staan bovenaan.',
      },
      {
        title: 'Leg de controle vast en wees inspectieklaar',
        body: 'Voer monteur, resultaat en eventueel lek in. De planning wordt bijgewerkt en de registratie komt in het auditpakket.',
      },
    ],
    modulesEyebrow: 'Modules',
    modulesTitle: 'Alle registraties die F-gassen compliance vraagt, op één plek',
    modules: [
      {
        title: 'Installatieregister',
        body: 'Toestel, locatie, koudemiddel, vulling, CO2-equivalent, hermetische afdichting en lekdetectiesysteem.',
      },
      {
        title: 'Lekcontroleplan',
        body: 'Planning volgens het wettelijke interval, met resultaat, reparatie en nacontrole.',
      },
      {
        title: 'Koudemiddellogboek',
        body: 'Vullen, terugwinnen, overbrengen en afvoeren in kilo’s.',
      },
      {
        title: 'Monteurs en certificaten',
        body: 'Certificaatnummer, categorie en geldigheidsdatum.',
      },
      {
        title: 'Auditpakket',
        body: 'Export van installaties, controles, koudemiddelbewegingen en monteurs.',
      },
      {
        title: 'Team en rechten',
        body: 'Nodig uw team uit als beheerder, monteur of lezer.',
      },
    ],
    allFeatures: 'Bekijk alle functies',
    thresholdEyebrow: 'Automatisch controle-interval',
    thresholdTitle: 'Hoe vaak is een lekcontrole nodig? Het systeem rekent het uit.',
    thresholdBody:
      'Voer koudemiddel en vulling in. Odivon F-Gas berekent uit de GWP de ton CO2-equivalent, bepaalt het interval volgens de drempels in artikel 5 van de F-gassenverordening en plant de volgende datum vanaf de laatste controle.',
    thresholdCta: 'Gratis CO2e-calculator',
    thresholdCaption: 'Lekcontrole-intervallen per CO2-equivalent',
    colAmount: 'Vulling (ton CO2e)',
    colPeriod: 'Controle-interval',
    colLds: 'Met lekdetectiesysteem',
    andAbove: 'en meer',
    thresholdNote:
      'Hermetisch gesloten installaties onder 10 ton CO2e zijn vrijgesteld van periodieke controle. Bron: EU 2024/573 artikel 5.',
    serviceEyebrow: 'Voor servicebedrijven',
    serviceTitle: 'Geef uw klanten een auditpakket',
    serviceBody:
      'Koel- en klimaatservicebedrijven houden installaties, serviceregistraties en monteurscertificaten van elke klant op orde en leveren vóór een inspectie alle registraties in één pakket aan.',
    serviceLink: 'F-gassen beheer voor servicebedrijven',
    businessEyebrow: 'Voor exploitanten',
    businessTitle: 'Volledig overzicht over alle locaties',
    businessBody:
      'Supermarktketens, hotels, ziekenhuizen, koelhuizen en datacenters zien koudemiddelvullingen, te late controles en open acties van alle locaties op één scherm.',
    businessLink: 'Abonnementen vergelijken',
  },
  features: {
    eyebrow: 'Functies',
    title: 'F-gassen compliance functies: van installatieregister tot auditpakket',
    intro:
      'Odivon F-Gas bundelt de registraties die de EU F-gassenverordening 2024/573 vraagt in één stroom, van de werkplek tot het rapport.',
    blocks: [
      {
        title: 'Installatieregister en automatische CO2e',
        body: 'Registreer elk toestel met locatie, type, fabrikant, serienummer, koudemiddel en vulling. Zodra gas en kilo’s zijn ingevoerd, worden ton CO2-equivalent en het wettelijke controle-interval automatisch berekend.',
        points: [
          'Actuele GWP-waarden voor meer dan 40 zuivere gassen en mengsels',
          'Regels voor hermetisch gesloten installaties en lekdetectiesystemen',
          'Zoeken op installatiecode, locatie en verantwoordelijke',
        ],
        imageAlt: 'Installatieregister: koudemiddel, vulling en volgende controledata',
        stats: [],
      },
      {
        title: 'Lekcontroleplan',
        body: 'Plan controles en leg resultaat en bewijs ter plaatse vast. Wordt een lek gevonden, dan worden reparatie en nacontroledatum als open actie gevolgd.',
        points: [
          'Meldingen voor te late en komende controles',
          'Resultaat: in orde, voorwaardelijk in orde, niet in orde',
          'Nacontrole na reparatie',
        ],
        imageAlt:
          'Lijst van lekcontroles: registratie, monteur, koudemiddel, vervaldatum en status',
        stats: [],
      },
      {
        title: 'Koudemiddellogboek',
        body: 'Registreer vullen, terugwinnen, overbrengen en afvoeren met kilo’s en koudemiddeltype. De teruggewonnen hoeveelheid staat in het overzicht.',
        points: [
          'Filter op soort beweging',
          'Gekoppeld aan installatie en monteur',
          'Export voor inspecties',
        ],
        imageAlt: '',
        stats: [
          { label: 'Soorten beweging', value: '4' },
          { label: 'Eenheid', value: 'kg' },
          { label: 'Gekoppeld aan', value: 'Installatie' },
          { label: 'Registratie', value: 'Onveranderlijk' },
        ],
      },
      {
        title: 'Monteurs, audit en onveranderlijke registratie',
        body: 'Bewaar monteurscertificaten met hun geldigheidsdatum. Exporteer het auditpakket met één klik. Elke wijziging komt in de audittrail.',
        points: [
          'Melding voordat een certificaat verloopt',
          'Rechten per rol: lezer, monteur, beheerder',
          'Meertalige interface, support per e-mail',
        ],
        imageAlt: '',
        stats: [
          { label: 'Rollen', value: '3' },
          { label: 'Gebruikers', value: 'Team' },
          { label: 'Audittrail', value: '100%' },
          { label: 'Installatie', value: 'Geen' },
        ],
      },
    ],
  },
  service: {
    eyebrow: 'Koel- en klimaatservicebedrijven',
    title: 'F-gassen software voor servicebedrijven',
    intro:
      'Beheer de installatiegegevens, periodieke lekcontroles en koudemiddelbewegingen van uw klanten vanuit één dashboard. Exporteer vóór een inspectie alle registraties in één pakket en verbind uw service aan een contract.',
    benefits: [
      {
        title: 'Geordend per klant',
        body: 'Installaties per klant en locatie geregistreerd, met hun servicegeschiedenis. Wie wat wanneer deed, is altijd duidelijk.',
      },
      {
        title: 'Geen controledatum gemist',
        body: 'Lijst van komende en te late controles volgens het wettelijke interval. De weekplanning van uw team staat klaar.',
      },
      {
        title: 'Meerwaarde voor uw service',
        body: 'Geef uw klant een F-gassen auditpakket. Het rapport wordt het sterkste argument om het onderhoudscontract te verlengen.',
      },
    ],
    stepsTitle: 'Zo werkt het',
    steps: [
      {
        title: 'Open een account',
        body: 'Registreer uw bedrijf en nodig uw monteurs uit met hun rol.',
      },
      {
        title: 'Voer installaties in',
        body: 'Voer koudemiddel en kg in; CO2e en controle-interval worden automatisch berekend.',
      },
      {
        title: 'Registreer ter plaatse',
        body: 'Voer controleresultaat, koudemiddelbeweging en bewijs in via de telefoon.',
      },
      { title: 'Lever het rapport', body: 'Exporteer het auditpakket en deel het met uw klant.' },
    ],
    ctaTitle: 'Bied uw klanten inspectieklare service',
    ctaBody:
      'Gebruik 14 dagen lang alle functies gratis. Nodig uw team uit en registreer vandaag de installaties van uw eerste klant.',
  },
  pricing: {
    eyebrow: 'Prijzen',
    title: 'Prijzen van de F-gassen software',
    intro:
      'Kies een abonnement op basis van het aantal installaties en gebruikers. Alle abonnementen met 14 dagen gratis proberen en zonder opstartkosten.',
    cycleAria: 'Betaalperiode',
    monthly: 'Maandelijks',
    yearly: 'Jaarlijks',
    popular: 'Meest gekozen',
    perMonth: 'maand',
    perYear: 'jaar',
    loading: 'Prijs laden…',
    noPrice: 'Open een account om de prijs te zien',
    trial: '14 dagen gratis proberen',
    plans: [
      {
        description: 'Basis compliancebeheer voor kleine teams en één locatie.',
        features: [
          '100 installaties',
          '2.500 handelingen',
          '3 gebruikers',
          'Onveranderlijke audittrail',
        ],
      },
      {
        description: 'Voor servicebedrijven en organisaties met meerdere locaties.',
        features: [
          '1.000 installaties',
          '25.000 handelingen',
          '15 gebruikers',
          'Uitgebreide rapporten en export',
        ],
      },
      {
        description: 'Bedrijfsgovernance, schaal en voorrang bij support.',
        features: [
          'Onbeperkt installaties',
          'Onbeperkt handelingen',
          'Onbeperkt gebruikers',
          'Voorrang bij support',
        ],
      },
    ],
  },
  calculator: {
    eyebrow: 'Gratis tool',
    title: 'CO2-equivalent berekenen en lekcontrole-interval bepalen',
    intro:
      'Voer koudemiddel en vulling in. Zie direct hoeveel ton CO2-equivalent het is en hoe vaak de F-gassenverordening een lekcontrole vraagt.',
    gas: 'Koudemiddel',
    charge: 'Vulling (kg)',
    properties: 'Eigenschappen van de installatie',
    hermetic: 'Hermetisch gesloten en geëtiketteerd',
    detection: 'Lekdetectiesysteem geïnstalleerd',
    result: 'Resultaat',
    gwp: 'GWP',
    tonnes: 'Ton CO2e',
    leakCheck: 'Lekcontrole',
    noInterval: 'Geen periodieke controle verplicht',
    noteRule: 'Berekend volgens de drempels in EU 2024/573 artikel 5.',
    noteHermetic:
      'Hermetisch gesloten en geëtiketteerde installaties onder 10 ton CO2e hebben geen periodieke controle nodig.',
    noteBelow:
      'De installatie zit onder 5 ton CO2e. Registratie- en onderhoudsplichten gelden nog steeds.',
    cta: 'Beheer al uw installaties automatisch',
    tableTitle: 'GWP-waarden van veelgebruikte koudemiddelen',
    tableIntro:
      'GWP-waarden over 100 jaar volgens bijlage I van EU 2024/573. Vanaf de vulling die 5 ton CO2e bereikt, begint de periodieke lekcontrole.',
    colGas: 'Koudemiddel',
    col5: 'Drempel 5 ton CO2e (kg)',
    col50: 'Drempel 50 ton CO2e (kg)',
  },
  faq: {
    home: [
      {
        q: 'Wat doet F-gassen software?',
        a: 'Het houdt het register van koel-, klimaat- en warmtepompinstallaties met gefluoreerde broeikasgassen, de lekcontroledata, vul- en terugwinbewegingen en monteurscertificaten op één plek bij, zodat de registraties die een inspectie vraagt klaarliggen.',
      },
      {
        q: 'Hoe vaak is een lekcontrole verplicht?',
        a: 'Volgens artikel 5 van de EU F-gassenverordening 2024/573 hangt het interval af van de ton CO2-equivalent in de installatie: elke 12 maanden vanaf 5 ton, elke 6 maanden vanaf 50 ton en elke 3 maanden vanaf 500 ton. Met een lekdetectiesysteem verdubbelen de intervallen.',
      },
      {
        q: 'Moet ik het CO2-equivalent zelf berekenen?',
        a: 'Nee. Zodra u koudemiddel en vulling in kilo’s invoert, berekent Odivon F-Gas via de GWP de ton CO2-equivalent en bepaalt automatisch het wettelijke controle-interval.',
      },
      {
        q: 'Kunnen servicebedrijven het voor hun klanten gebruiken?',
        a: 'Ja. U registreert installaties per klant en locatie, bewaart elke servicebeurt met de gegevens van de monteur en exporteert het auditpakket.',
      },
      {
        q: 'Waar en hoe worden mijn gegevens bewaard?',
        a: 'Elk bedrijf werkt in een eigen, afgeschermde omgeving. Elke wijziging wordt met wie en wanneer in een onveranderlijke audittrail geschreven. Persoonsgegevens worden verwerkt volgens de AVG en de Turkse KVKK.',
      },
      {
        q: 'Kan ik het gratis proberen?',
        a: 'Ja. Na het openen van een account gebruikt u 14 dagen lang alle functies gratis. Geen creditcard nodig.',
      },
    ],
    service: [
      {
        q: 'Kan ik de installaties van meerdere klanten gescheiden houden?',
        a: 'Ja. Elke installatie wordt met haar locatie geregistreerd; zet u de klant in de locatienaam, dan kunt u lijsten en controles per klant doorzoeken.',
      },
      {
        q: 'Kunnen mijn monteurs ter plaatse registreren?',
        a: 'Ja. Gebruikers met de rol monteur voeren controleresultaten, koudemiddelbewegingen en notities in via browser, telefoon of tablet. Verwijder- en goedkeuringsrechten blijven bij beheerders.',
      },
      {
        q: 'Hoe rapporteer ik aan mijn klant?',
        a: 'Exporteer in de auditmodule een pakket per klant of installatie. Het bevat de installatielijst, controlegeschiedenis, koudemiddelbewegingen en monteurscertificaten.',
      },
    ],
    pricing: [
      {
        q: 'Wat gebeurt er na de proefperiode?',
        a: 'Na de 14 proefdagen blijven uw gegevens bewaard. Kies een abonnement en ga verder waar u was gebleven.',
      },
      {
        q: 'Kan ik later van abonnement wisselen?',
        a: 'Ja. Groeit het aantal installaties of gebruikers, stap dan via het scherm Abonnement over naar een hoger abonnement.',
      },
      {
        q: 'Hoe betaal ik?',
        a: 'Betaling gebeurt maandelijks of jaarlijks met creditcard of betaalkaart, beveiligd via iyzico. De prijzen zijn in Turkse lira (TRY).',
      },
    ],
    calculator: [
      {
        q: 'Hoe wordt het CO2-equivalent berekend?',
        a: 'Ton CO2-equivalent = vulling (kg) × GWP ÷ 1000. Voorbeeld: 10 kg R-410A geeft 10 × 2256 ÷ 1000 = 22,56 ton CO2e.',
      },
      {
        q: 'Hoe bepaal je de GWP van een mengsel?',
        a: 'De GWP van elke component wordt vermenigvuldigd met haar massafractie en de uitkomsten worden opgeteld. Voorbeeld: R-410A bestaat voor de helft uit R-32 (771) en voor de helft uit R-125 (3740), met een GWP van 2256.',
      },
      {
        q: 'Welke GWP-waarden worden gebruikt?',
        a: 'De calculator gebruikt de GWP-waarden over 100 jaar uit bijlage I van de EU F-gassenverordening 2024/573. Controleer de waarden in de geldende wetgeving vóór een officiële melding.',
      },
    ],
  },
};
