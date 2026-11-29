import { registerLocaleData } from '@angular/common';
import localeDe from '@angular/common/locales/de';
import type { MarketingCopy } from './copy-tr';

registerLocaleData(localeDe, 'de-DE');

export const DE: MarketingCopy = {
  locale: 'de-DE',
  ogLocale: 'de_DE',
  layout: {
    skip: 'Zum Inhalt springen',
    mainMenu: 'Hauptmenü',
    homeAria: 'Odivon F-Gas Startseite',
    nav: {
      features: 'Funktionen',
      service: 'Servicefirmen',
      pricing: 'Preise',
      calculator: 'CO2e-Rechner',
    },
    login: 'Anmelden',
    signup: 'Kostenloses Konto erstellen',
    signupShort: 'Registrieren',
    menuToggle: 'Menü öffnen oder schließen',
    language: 'Sprache',
    footerAbout:
      'F-Gas-Compliance- und Außendienstplattform für Kälte-, Klima- und Wärmepumpenanlagen. Anlagen, Dichtheitsprüfungen, Kältemittelbewegungen und Prüfnachweise an einem Ort.',
    footerProduct: 'Produkt',
    footerCompany: 'Unternehmen',
    privacy: 'Datenschutz (Türkisch)',
    terms: 'Nutzungsbedingungen (Türkisch)',
    rights: 'Alle Rechte vorbehalten.',
  },
  cta: {
    title: 'Bringen Sie Ihre F-Gas-Compliance noch heute in Ordnung',
    body: 'Legen Sie Ihre erste Anlage an – Ihr Prüfkalender steht in wenigen Minuten. Keine Kreditkarte nötig.',
    trial: '14 Tage kostenlos testen',
    demo: 'Demo anfragen',
    demoSubject: 'Odivon F-Gas Demo-Anfrage',
    pricing: 'Preise ansehen',
  },
  faqTitle: 'Häufige Fragen',
  seo: {
    home: {
      title: 'F-Gas-Software | Dichtheitsprüfung und Nachweise – Odivon',
      description:
        'Anlagen, Kältemittelfüllmengen, Dichtheitsprüfungen und Technikernachweise zentral verwalten. CO2e und Prüfintervall automatisch. 14 Tage kostenlos testen.',
    },
    features: {
      title: 'F-Gas-Compliance-Funktionen: Anlagen, Prüfungen, Kältemittelbuch',
      description:
        'Anlagenverzeichnis, automatisches CO2e und Prüfkalender, Kältemittel-Logbuch, Technikerzertifikate und ein unveränderlicher Audit-Trail.',
    },
    pricing: {
      title: 'Preise der F-Gas-Software | Starter, Pro, Enterprise',
      description:
        'F-Gas-Pläne von 100 Anlagen bis unbegrenzt. Monatliche oder jährliche Zahlung, keine Einrichtungsgebühr, 14 Tage kostenlos testen.',
    },
    service: {
      title: 'F-Gas-Verwaltung für Kälte- und Klima-Servicefirmen',
      description:
        'Anlagen- und Servicenachweise je Kunde und Standort, Prüfkalender und ein exportierbares Prüfpaket.',
    },
    calculator: {
      title: 'CO2-Äquivalent berechnen (F-Gas) – kostenloser Rechner',
      description:
        'Kältemittel und Füllmenge in kg eingeben: Tonnen CO2e und gesetzliches Prüfintervall sofort sehen. GWP-Tabelle für R-410A, R-32, R-404A und mehr.',
    },
    breadcrumbHome: 'Startseite',
    software:
      'F-Gas-Anlagenverzeichnis, Prüfkalender für Dichtheitsprüfungen, Kältemittel-Logbuch und prüfungsfertige Berichte.',
  },
  everyMonths: (months: number) => `Alle ${months} Monate`,
  home: {
    badge: 'Regeln nach Artikel 5 der EU-F-Gas-Verordnung 2024/573',
    h1Lead: 'F-Gas-Software:',
    h1Accent: 'jeden Tag prüfungsbereit.',
    intro:
      'Füllmengen, Termine der Dichtheitsprüfung, Kältemittelbewegungen und Technikerzertifikate Ihrer Kälte- und Klimaanlagen an einem Ort. Kältemittel und Kilogramm eingeben – CO2-Äquivalent, Prüfintervall und nächster Prüftermin werden automatisch berechnet.',
    heroNotes: ['Keine Kreditkarte nötig', 'Keine Installation', 'Support per E-Mail'],
    previewAria: 'Beispiel-Prüfkalender',
    previewTitle: 'Prüfkalender',
    previewMeta: 'Arktik Kühlung · 3 Standorte · 42 Anlagen',
    previewOverdue: '2 überfällig',
    previewThisMonth: '5 diesen Monat',
    previewCaption: 'Beispielliste der Anlagenprüfungen',
    colEquipment: 'Anlage',
    colGas: 'Kältemittel · CO2e',
    colNext: 'Nächste Prüfung',
    previewRows: [
      {
        name: 'Kühlraum-Verdichter',
        place: 'Lager Istanbul',
        due: '2. Nov. 2026',
        state: 'Überfällig',
      },
      {
        name: 'VRF-Außengerät',
        place: 'Filiale Ankara',
        due: '21. Nov. 2026',
        state: 'noch 7 Tage',
      },
      { name: 'Kühlregal Supermarkt', place: 'Markt Izmir', due: '9. Dez. 2026', state: 'Geplant' },
      { name: 'Wärmepumpe', place: 'Werk Izmir', due: '14. März 2027', state: 'Konform' },
    ],
    previewNote: 'CO2e = kg × GWP. Intervall und Termin werden aus der letzten Prüfung berechnet.',
    trustAria: 'Zusicherungen',
    trust: [
      { title: 'Nach Verordnung berechnet', body: 'GWP und Intervalle gemäß EU 2024/573' },
      { title: 'Unveränderliche Einträge', body: 'Jede Änderung mit Wer und Wann' },
      { title: 'Ihre Daten bleiben Ihre', body: 'Daten je Firma getrennt und rollengeschützt' },
      { title: 'Support per E-Mail', body: 'info@odivon.com' },
    ],
    excelEyebrow: 'Warum nicht Excel?',
    excelTitle: 'Eine Tabelle speichert Einträge. Odivon F-Gas führt den Kalender für Sie.',
    excelCaption: 'Excel im Vergleich mit Odivon F-Gas',
    colTask: 'Aufgabe',
    colExcel: 'Excel und Papierformulare',
    comparison: [
      {
        task: 'CO2-Äquivalent',
        excel: 'GWP von Hand nachschlagen, Fehler bei Gemischen',
        odivon: 'Aus Kältemittel und kg automatisch berechnet',
      },
      {
        task: 'Prüfintervall',
        excel: 'Schwellenwerte für jede Anlage einzeln auslegen',
        odivon: 'Automatisch nach den Schwellen aus Artikel 5',
      },
      {
        task: 'Nächster Prüftermin',
        excel: 'Wird vergessen, der Verzug fällt erst bei der Prüfung auf',
        odivon: 'Aus der letzten Prüfung berechnet, Überfälliges steht oben',
      },
      {
        task: 'Nachkontrolle nach Leckage',
        excel: 'Geht verloren, wenn sie nicht extra notiert wird',
        odivon: 'Bei einer Leckage werden Nachprüftermin und Maßnahme angelegt',
      },
      {
        task: 'Wer hat was geändert?',
        excel: 'Datei wird überschrieben, die Historie ist weg',
        odivon: 'Jede Änderung landet im Audit-Trail',
      },
    ],
    stepsEyebrow: 'So funktioniert es',
    stepsTitle: 'Prüfkalender in drei Schritten',
    steps: [
      {
        title: 'Anlage anlegen',
        body: 'Name, Standort, Kältemittel und Kilogramm. CO2-Äquivalent und Prüfintervall werden beim Speichern berechnet.',
      },
      {
        title: 'Der Kalender entsteht von selbst',
        body: 'Die nächste Prüfung wird ab der letzten geplant; anstehende und überfällige Prüfungen stehen oben.',
      },
      {
        title: 'Prüfung erfassen, prüfungsbereit sein',
        body: 'Techniker, Ergebnis und Leckage eintragen. Der Anlagenkalender wird aktualisiert und der Eintrag kommt ins Prüfpaket.',
      },
    ],
    modulesEyebrow: 'Module',
    modulesTitle: 'Alle Nachweise für die F-Gas-Compliance an einem Ort',
    modules: [
      {
        title: 'Anlagenverzeichnis',
        body: 'Gerät, Standort, Kältemittel, Füllmenge, CO2-Äquivalent, hermetische Dichtheit und Leckage-Erkennungssystem.',
      },
      {
        title: 'Plan für Dichtheitsprüfungen',
        body: 'Kalender nach gesetzlichem Intervall mit Ergebnis, Reparatur und Nachprüfung.',
      },
      {
        title: 'Kältemittel-Logbuch',
        body: 'Befüllung, Rückgewinnung, Umfüllung und Entsorgung in Kilogramm.',
      },
      {
        title: 'Techniker und Zertifikate',
        body: 'Zertifikatsnummer, Kategorie und Gültigkeitsdatum.',
      },
      {
        title: 'Prüfpaket',
        body: 'Export der Anlagen-, Prüf-, Kältemittel- und Technikernachweise.',
      },
      {
        title: 'Team und Berechtigungen',
        body: 'Laden Sie Ihr Team als Administratoren, Techniker oder Betrachter ein.',
      },
    ],
    allFeatures: 'Alle Funktionen ansehen',
    thresholdEyebrow: 'Automatisches Prüfintervall',
    thresholdTitle: 'Wie oft ist eine Dichtheitsprüfung nötig? Das System rechnet es aus.',
    thresholdBody:
      'Kältemittel und Füllmenge eingeben. Odivon F-Gas ermittelt aus dem GWP die Tonnen CO2-Äquivalent, legt das Prüfintervall nach den Schwellen in Artikel 5 der F-Gas-Verordnung fest und plant den nächsten Termin ab der letzten Prüfung.',
    thresholdCta: 'Kostenloser CO2e-Rechner',
    thresholdCaption: 'Intervalle der Dichtheitsprüfung nach CO2-Äquivalent',
    colAmount: 'Füllmenge (t CO2e)',
    colPeriod: 'Prüfintervall',
    colLds: 'Mit Leckage-Erkennungssystem',
    andAbove: 'und mehr',
    thresholdNote:
      'Hermetisch geschlossene Anlagen unter 10 t CO2e sind von der regelmäßigen Prüfung befreit. Quelle: EU 2024/573 Artikel 5.',
    serviceEyebrow: 'Für Servicefirmen',
    serviceTitle: 'Geben Sie Ihren Kunden ein Prüfpaket',
    serviceBody:
      'Kälte- und Klima-Servicefirmen halten Anlagen, Serviceeinträge und Technikerzertifikate jedes Kunden in Ordnung und übergeben vor einer Prüfung alle Nachweise in einem Paket.',
    serviceLink: 'F-Gas-Verwaltung für Servicefirmen',
    businessEyebrow: 'Für Betreiber',
    businessTitle: 'Volle Übersicht über alle Standorte',
    businessBody:
      'Supermarktketten, Hotels, Kliniken, Kühlhäuser und Rechenzentren sehen Füllmengen, überfällige Prüfungen und offene Maßnahmen aller Standorte auf einem Bildschirm.',
    businessLink: 'Pläne vergleichen',
  },
  features: {
    eyebrow: 'Funktionen',
    title: 'F-Gas-Compliance-Funktionen: vom Anlagenverzeichnis zum Prüfpaket',
    intro:
      'Odivon F-Gas bündelt die von der EU-F-Gas-Verordnung 2024/573 geforderten Nachweise in einem Ablauf – vom Einsatz vor Ort bis zum Bericht.',
    blocks: [
      {
        title: 'Anlagenverzeichnis und automatisches CO2e',
        body: 'Erfassen Sie jede Anlage mit Standort, Typ, Hersteller, Seriennummer, Kältemittel und Füllmenge. Sobald Kältemittel und Kilogramm eingetragen sind, werden Tonnen CO2-Äquivalent und gesetzliches Prüfintervall automatisch berechnet.',
        points: [
          'Aktuelle GWP-Werte für über 40 Reinstoffe und Gemische',
          'Regeln für hermetisch geschlossene Anlagen und Leckage-Erkennungssysteme',
          'Suche nach Anlagencode, Standort und verantwortlicher Person',
        ],
        imageAlt: 'Anlagenverzeichnis: Kältemittel, Füllmenge und nächste Prüftermine',
        stats: [],
      },
      {
        title: 'Plan für Dichtheitsprüfungen',
        body: 'Planen Sie Prüfungen und erfassen Sie Ergebnis und Nachweis vor Ort. Bei einer Leckage werden Reparatur und Nachprüftermin als offene Maßnahme verfolgt.',
        points: [
          'Hinweise zu überfälligen und anstehenden Prüfungen',
          'Ergebnis: konform, bedingt konform, nicht konform',
          'Nachprüfung nach der Reparatur',
        ],
        imageAlt:
          'Liste der Dichtheitsprüfungen: Eintrag, Techniker, Kältemittel, Fälligkeit und Status',
        stats: [],
      },
      {
        title: 'Kältemittel-Logbuch',
        body: 'Erfassen Sie Befüllung, Rückgewinnung, Umfüllung und Entsorgung mit Kilogramm und Kältemittel. Die zurückgewonnene Menge erscheint in der Übersicht.',
        points: [
          'Filter nach Bewegungsart',
          'Mit Anlage und Techniker verknüpft',
          'Export für Prüfungen',
        ],
        imageAlt: '',
        stats: [
          { label: 'Bewegungsarten', value: '4' },
          { label: 'Einheit', value: 'kg' },
          { label: 'Verknüpft mit', value: 'Anlage' },
          { label: 'Einträge', value: 'Unveränderlich' },
        ],
      },
      {
        title: 'Techniker, Prüfung und unveränderliche Einträge',
        body: 'Speichern Sie Technikerzertifikate mit Gültigkeitsdatum. Exportieren Sie das Prüfpaket mit einem Klick. Jede Änderung landet im Audit-Trail.',
        points: [
          'Hinweis, bevor ein Zertifikat abläuft',
          'Rollenbasierte Rechte: Betrachter, Techniker, Administrator',
          'Mehrsprachige Oberfläche, Support per E-Mail',
        ],
        imageAlt: '',
        stats: [
          { label: 'Rollen', value: '3' },
          { label: 'Nutzer', value: 'Team' },
          { label: 'Audit-Trail', value: '100 %' },
          { label: 'Installation', value: 'Keine' },
        ],
      },
    ],
  },
  service: {
    eyebrow: 'Kälte- und Klima-Servicefirmen',
    title: 'F-Gas-Software für Servicefirmen',
    intro:
      'Verwalten Sie Anlagendaten, regelmäßige Dichtheitsprüfungen und Kältemittelbewegungen Ihrer Kunden in einem Dashboard. Exportieren Sie vor einer Prüfung alle Nachweise in einem Paket und binden Sie Ihren Service per Vertrag.',
    benefits: [
      {
        title: 'Nach Kunden geordnet',
        body: 'Anlagen nach Kunde und Standort erfasst, mit ihrer Servicehistorie. Wer was wann gemacht hat, ist immer klar.',
      },
      {
        title: 'Kein Prüftermin wird verpasst',
        body: 'Liste anstehender und überfälliger Prüfungen nach gesetzlichem Intervall. Der Wochenplan Ihres Teams steht.',
      },
      {
        title: 'Mehrwert für Ihren Service',
        body: 'Geben Sie Ihrem Kunden ein F-Gas-Prüfpaket. Der Bericht ist das stärkste Argument für die Verlängerung des Wartungsvertrags.',
      },
    ],
    stepsTitle: 'So funktioniert es',
    steps: [
      {
        title: 'Konto eröffnen',
        body: 'Firma registrieren und Techniker mit ihren Rollen einladen.',
      },
      {
        title: 'Anlagen eintragen',
        body: 'Kältemittel und kg eingeben; CO2e und Prüfintervall werden automatisch berechnet.',
      },
      {
        title: 'Vor Ort erfassen',
        body: 'Prüfergebnis, Kältemittelbewegung und Nachweis per Smartphone eintragen.',
      },
      { title: 'Bericht übergeben', body: 'Prüfpaket exportieren und mit dem Kunden teilen.' },
    ],
    ctaTitle: 'Bieten Sie Ihren Kunden prüfungsbereiten Service',
    ctaBody:
      'Nutzen Sie 14 Tage lang alle Funktionen kostenlos. Laden Sie Ihr Team ein und erfassen Sie noch heute die Anlagen Ihres ersten Kunden.',
  },
  pricing: {
    eyebrow: 'Preise',
    title: 'Preise der F-Gas-Software',
    intro:
      'Wählen Sie einen Plan nach Anzahl der Anlagen und Nutzer. Alle Pläne mit 14 Tagen kostenlosem Test und ohne Einrichtungsgebühr.',
    cycleAria: 'Abrechnungszeitraum',
    monthly: 'Monatlich',
    yearly: 'Jährlich',
    popular: 'Am beliebtesten',
    perMonth: 'Monat',
    perYear: 'Jahr',
    loading: 'Preis wird geladen…',
    noPrice: 'Konto eröffnen, um den Preis zu sehen',
    trial: '14 Tage kostenlos testen',
    plans: [
      {
        description: 'Grundlegende Compliance-Verwaltung für kleine Teams und einen Standort.',
        features: ['100 Anlagen', '2.500 Vorgänge', '3 Nutzer', 'Unveränderlicher Audit-Trail'],
      },
      {
        description: 'Für Servicefirmen und Betriebe mit mehreren Standorten.',
        features: [
          '1.000 Anlagen',
          '25.000 Vorgänge',
          '15 Nutzer',
          'Erweiterte Berichte und Export',
        ],
      },
      {
        description: 'Unternehmens-Governance, Skalierung und bevorzugter Support.',
        features: [
          'Unbegrenzte Anlagen',
          'Unbegrenzte Vorgänge',
          'Unbegrenzte Nutzer',
          'Bevorzugter Support',
        ],
      },
    ],
  },
  calculator: {
    eyebrow: 'Kostenloses Tool',
    title: 'CO2-Äquivalent berechnen und Prüfintervall ermitteln',
    intro:
      'Kältemittel und Füllmenge eingeben. Sofort sehen, wie viele Tonnen CO2-Äquivalent es sind und wie oft die F-Gas-Verordnung eine Dichtheitsprüfung verlangt.',
    gas: 'Kältemittel',
    charge: 'Füllmenge (kg)',
    properties: 'Anlageneigenschaften',
    hermetic: 'Hermetisch geschlossen und gekennzeichnet',
    detection: 'Leckage-Erkennungssystem installiert',
    result: 'Ergebnis',
    gwp: 'GWP',
    tonnes: 'Tonnen CO2e',
    leakCheck: 'Dichtheitsprüfung',
    noInterval: 'Keine regelmäßige Prüfung vorgeschrieben',
    noteRule: 'Berechnet nach den Schwellen in EU 2024/573 Artikel 5.',
    noteHermetic:
      'Hermetisch geschlossene, gekennzeichnete Anlagen unter 10 t CO2e brauchen keine regelmäßige Prüfung.',
    noteBelow:
      'Die Anlage liegt unter 5 t CO2e. Aufzeichnungs- und Wartungspflichten gelten trotzdem.',
    cta: 'Alle Anlagen automatisch verwalten',
    tableTitle: 'GWP-Werte gängiger Kältemittel',
    tableIntro:
      '100-Jahres-GWP-Werte nach EU 2024/573 Anhang I. Ab der Füllmenge, die 5 t CO2e erreicht, beginnt die regelmäßige Dichtheitsprüfung.',
    colGas: 'Kältemittel',
    col5: 'Schwelle 5 t CO2e (kg)',
    col50: 'Schwelle 50 t CO2e (kg)',
  },
  faq: {
    home: [
      {
        q: 'Was leistet eine F-Gas-Software?',
        a: 'Sie hält das Verzeichnis der Kälte-, Klima- und Wärmepumpenanlagen mit fluorierten Treibhausgasen, die Termine der Dichtheitsprüfung, Befüllungen und Rückgewinnungen sowie die Technikerzertifikate an einem Ort – so liegen die bei einer Prüfung verlangten Nachweise bereit.',
      },
      {
        q: 'Wie oft ist eine Dichtheitsprüfung vorgeschrieben?',
        a: 'Nach Artikel 5 der EU-F-Gas-Verordnung 2024/573 hängt das Intervall von den Tonnen CO2-Äquivalent in der Anlage ab: ab 5 t alle 12 Monate, ab 50 t alle 6 Monate, ab 500 t alle 3 Monate. Mit Leckage-Erkennungssystem verdoppeln sich die Intervalle.',
      },
      {
        q: 'Muss ich das CO2-Äquivalent selbst berechnen?',
        a: 'Nein. Sobald Sie Kältemittel und Füllmenge in Kilogramm eintragen, berechnet Odivon F-Gas über den GWP die Tonnen CO2-Äquivalent und legt das gesetzliche Prüfintervall automatisch fest.',
      },
      {
        q: 'Können Servicefirmen es für ihre Kunden nutzen?',
        a: 'Ja. Sie erfassen Anlagen nach Kunde und Standort, speichern jeden Serviceeintrag mit den Technikerdaten und exportieren das Prüfpaket.',
      },
      {
        q: 'Wo und wie werden meine Daten gespeichert?',
        a: 'Jede Firma arbeitet in einem eigenen, isolierten Bereich. Jede Änderung wird mit Wer und Wann in einen unveränderlichen Audit-Trail geschrieben. Personenbezogene Daten werden gemäß DSGVO und türkischem KVKK verarbeitet.',
      },
      {
        q: 'Kann ich es kostenlos testen?',
        a: 'Ja. Nach der Kontoeröffnung nutzen Sie 14 Tage lang alle Funktionen kostenlos. Keine Kreditkarte nötig.',
      },
    ],
    service: [
      {
        q: 'Kann ich die Anlagen mehrerer Kunden getrennt halten?',
        a: 'Ja. Jede Anlage wird mit ihrem Standort erfasst; nehmen Sie den Kunden in den Standortnamen auf, können Sie Listen und Prüfungen nach Kunde durchsuchen.',
      },
      {
        q: 'Können meine Techniker vor Ort Einträge machen?',
        a: 'Ja. Nutzer mit der Rolle Techniker tragen Prüfergebnisse, Kältemittelbewegungen und Notizen per Browser, Smartphone oder Tablet ein. Lösch- und Freigaberechte bleiben bei Administratoren.',
      },
      {
        q: 'Wie berichte ich an meinen Kunden?',
        a: 'Exportieren Sie im Prüfmodul ein Paket je Kunde oder Anlage. Es enthält Anlagenliste, Prüfhistorie, Kältemittelbewegungen und Technikerzertifikate.',
      },
    ],
    pricing: [
      {
        q: 'Was passiert nach dem Testzeitraum?',
        a: 'Nach den 14 Testtagen bleiben Ihre Daten erhalten. Wählen Sie einen Plan und machen Sie dort weiter, wo Sie aufgehört haben.',
      },
      {
        q: 'Kann ich meinen Plan später ändern?',
        a: 'Ja. Wenn Anlagen oder Nutzer mehr werden, wechseln Sie im Bereich Abonnement in einen höheren Plan.',
      },
      {
        q: 'Wie wird bezahlt?',
        a: 'Zahlungen erfolgen monatlich oder jährlich per Kredit- oder Debitkarte, abgesichert über iyzico. Die Preise sind in türkischer Lira (TRY).',
      },
    ],
    calculator: [
      {
        q: 'Wie wird das CO2-Äquivalent berechnet?',
        a: 'Tonnen CO2-Äquivalent = Füllmenge (kg) × GWP ÷ 1000. Beispiel: 10 kg R-410A ergeben 10 × 2256 ÷ 1000 = 22,56 t CO2e.',
      },
      {
        q: 'Wie wird der GWP eines Gemischs ermittelt?',
        a: 'Der GWP jeder Komponente wird mit ihrem Massenanteil multipliziert und die Ergebnisse werden addiert. Beispiel: R-410A besteht je zur Hälfte aus R-32 (771) und R-125 (3740) und hat einen GWP von 2256.',
      },
      {
        q: 'Welche GWP-Werte werden verwendet?',
        a: 'Der Rechner nutzt die 100-Jahres-GWP-Werte aus Anhang I der EU-F-Gas-Verordnung 2024/573. Prüfen Sie die Werte vor einer amtlichen Meldung anhand der aktuellen Rechtslage.',
      },
    ],
  },
};
