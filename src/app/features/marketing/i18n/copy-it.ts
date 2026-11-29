import { registerLocaleData } from '@angular/common';
import localeIt from '@angular/common/locales/it';
import type { MarketingCopy } from './copy-tr';

registerLocaleData(localeIt, 'it-IT');

export const IT: MarketingCopy = {
  locale: 'it-IT',
  ogLocale: 'it_IT',
  layout: {
    skip: 'Vai al contenuto',
    mainMenu: 'Menu principale',
    homeAria: 'Home page Odivon F-Gas',
    nav: {
      features: 'Funzionalità',
      service: 'Aziende di assistenza',
      pricing: 'Prezzi',
      calculator: 'Calcolatore CO2e',
    },
    login: 'Accedi',
    signup: 'Crea un account gratuito',
    signupShort: 'Registrati',
    menuToggle: 'Apri o chiudi il menu',
    language: 'Lingua',
    footerAbout:
      'Piattaforma di conformità F-Gas e di interventi sul campo per impianti di refrigerazione, condizionamento e pompe di calore. Apparecchiature, controlli delle perdite, movimenti di gas e registri di audit in un unico posto.',
    footerProduct: 'Prodotto',
    footerCompany: 'Azienda',
    privacy: 'Privacy (in turco)',
    terms: 'Condizioni d’uso (in turco)',
    rights: 'Tutti i diritti riservati.',
  },
  cta: {
    title: 'Metti in ordine la conformità F-Gas oggi stesso',
    body: 'Aggiungi la prima apparecchiatura: il calendario dei controlli è pronto in pochi minuti. Nessuna carta di credito richiesta.',
    trial: 'Prova gratis per 14 giorni',
    demo: 'Richiedi una demo',
    demoSubject: 'Richiesta demo Odivon F-Gas',
    pricing: 'Vedi i prezzi',
  },
  faqTitle: 'Domande frequenti',
  seo: {
    home: {
      title: 'Software F-Gas | Controllo perdite e registri – Odivon',
      description:
        'Gestisci apparecchiature, cariche di refrigerante, controlli delle perdite e tecnici in un unico posto. CO2e e frequenza dei controlli automatici. Prova gratuita di 14 giorni.',
    },
    features: {
      title: 'Funzionalità di conformità F-Gas: inventario, controlli, registro gas',
      description:
        'Inventario apparecchiature, CO2e e calendario dei controlli automatici, registro dei movimenti di refrigerante, certificati dei tecnici e audit trail immodificabile.',
    },
    pricing: {
      title: 'Prezzi del software F-Gas | Starter, Pro, Enterprise',
      description:
        'Piani F-Gas da 100 apparecchiature a illimitate. Pagamento mensile o annuale, nessun costo di attivazione, prova gratuita di 14 giorni.',
    },
    service: {
      title: 'Gestione F-Gas per aziende di assistenza frigo e clima',
      description:
        'Registri di apparecchiature e interventi per cliente e sede, calendario dei controlli e pacchetto di audit esportabile.',
    },
    calculator: {
      title: 'Calcolo CO2 equivalente (F-Gas) – strumento gratuito',
      description:
        'Inserisci il refrigerante e la carica in kg: tonnellate di CO2e e frequenza legale del controllo perdite subito. Tabella GWP per R-410A, R-32, R-404A e altri.',
    },
    breadcrumbHome: 'Home',
    software:
      'Inventario delle apparecchiature F-Gas, calendario dei controlli delle perdite, registro dei refrigeranti e report pronti per l’audit.',
  },
  everyMonths: (months: number) => `Ogni ${months} mesi`,
  home: {
    badge: 'Regole dell’articolo 5 del Regolamento F-Gas (UE) 2024/573',
    h1Lead: 'Software F-Gas:',
    h1Accent: 'pronti per l’ispezione ogni giorno.',
    intro:
      'Tieni in un unico posto cariche di refrigerante, date dei controlli delle perdite, movimenti di gas e certificati dei tecnici di tutti i tuoi impianti frigo e clima. Inserisci il refrigerante e i chilogrammi: CO2 equivalente, frequenza e data del prossimo controllo vengono calcolati automaticamente.',
    heroNotes: ['Nessuna carta di credito', 'Niente da installare', 'Assistenza via e-mail'],
    previewAria: 'Esempio di calendario dei controlli',
    previewTitle: 'Calendario dei controlli',
    previewMeta: 'Arktik Refrigerazione · 3 sedi · 42 apparecchiature',
    previewOverdue: '2 scaduti',
    previewThisMonth: '5 questo mese',
    previewCaption: 'Esempio di elenco dei controlli',
    colEquipment: 'Apparecchiatura',
    colGas: 'Gas · CO2e',
    colNext: 'Prossimo controllo',
    previewRows: [
      {
        name: 'Compressore cella frigo',
        place: 'Magazzino Istanbul',
        due: '2 nov 2026',
        state: 'Scaduto',
      },
      {
        name: 'Unità esterna VRF',
        place: 'Filiale Ankara',
        due: '21 nov 2026',
        state: 'Tra 7 giorni',
      },
      {
        name: 'Banco frigo supermercato',
        place: 'Negozio Izmir',
        due: '9 dic 2026',
        state: 'Pianificato',
      },
      {
        name: 'Pompa di calore',
        place: 'Stabilimento Izmir',
        due: '14 mar 2027',
        state: 'Conforme',
      },
    ],
    previewNote: 'CO2e = kg × GWP. Frequenza e data calcolate dall’ultimo controllo.',
    trustAria: 'Garanzie',
    trust: [
      { title: 'Calcolo secondo il Regolamento', body: 'GWP e frequenze secondo UE 2024/573' },
      { title: 'Registro immodificabile', body: 'Ogni modifica con chi e quando' },
      { title: 'I tuoi dati restano tuoi', body: 'Dati separati per azienda, accesso per ruolo' },
      { title: 'Assistenza via e-mail', body: 'info@odivon.com' },
    ],
    excelEyebrow: 'Perché non Excel?',
    excelTitle:
      'Un foglio di calcolo archivia righe. Odivon F-Gas tiene il calendario al posto tuo.',
    excelCaption: 'Confronto tra Excel e Odivon F-Gas',
    colTask: 'Attività',
    colExcel: 'Excel e moduli cartacei',
    comparison: [
      {
        task: 'CO2 equivalente',
        excel: 'GWP cercato a mano, errori con le miscele',
        odivon: 'Calcolato da refrigerante e kg',
      },
      {
        task: 'Frequenza del controllo',
        excel: 'Soglie interpretate apparecchio per apparecchio',
        odivon: 'Impostata in automatico secondo le soglie dell’articolo 5',
      },
      {
        task: 'Data del prossimo controllo',
        excel: 'Dimenticata, il ritardo emerge all’ispezione',
        odivon: 'Calcolata dall’ultimo controllo, gli scaduti in cima alla lista',
      },
      {
        task: 'Verifica dopo una perdita',
        excel: 'Si perde se non viene annotata a parte',
        odivon: 'Alla perdita vengono creati data di verifica e azione',
      },
      {
        task: 'Chi ha modificato cosa?',
        excel: 'Il file viene sovrascritto, la cronologia si perde',
        odivon: 'Ogni modifica finisce nell’audit trail',
      },
    ],
    stepsEyebrow: 'Come funziona',
    stepsTitle: 'Calendario dei controlli in tre passaggi',
    steps: [
      {
        title: 'Aggiungi l’apparecchiatura',
        body: 'Nome, sede, refrigerante e chilogrammi. CO2 equivalente e frequenza vengono calcolati al salvataggio.',
      },
      {
        title: 'Il calendario si crea da solo',
        body: 'Il prossimo controllo viene pianificato dall’ultimo; quelli imminenti e scaduti vengono mostrati per primi.',
      },
      {
        title: 'Registra il controllo, sii pronto per l’ispezione',
        body: 'Inserisci tecnico, esito ed eventuale perdita. Il calendario si aggiorna e la registrazione entra nel pacchetto di audit.',
      },
    ],
    modulesEyebrow: 'Moduli',
    modulesTitle: 'Tutti i registri richiesti dalla normativa F-Gas in un unico posto',
    modules: [
      {
        title: 'Inventario apparecchiature',
        body: 'Apparecchio, sede, refrigerante, carica, CO2 equivalente, sigillatura ermetica e sistema di rilevamento perdite.',
      },
      {
        title: 'Piano dei controlli delle perdite',
        body: 'Calendario secondo la frequenza di legge, con esito, riparazione e verifica successiva.',
      },
      {
        title: 'Registro movimenti di refrigerante',
        body: 'Carica, recupero, trasferimento e smaltimento in chilogrammi.',
      },
      {
        title: 'Tecnici e certificati',
        body: 'Numero di certificato, categoria e data di scadenza.',
      },
      {
        title: 'Pacchetto di audit',
        body: 'Esportazione di apparecchiature, controlli, movimenti di gas e tecnici.',
      },
      {
        title: 'Team e permessi',
        body: 'Invita il tuo team come amministratori, tecnici o lettori.',
      },
    ],
    allFeatures: 'Scopri tutte le funzionalità',
    thresholdEyebrow: 'Frequenza automatica',
    thresholdTitle: 'Ogni quanto serve il controllo delle perdite? Lo calcola il sistema.',
    thresholdBody:
      'Inserisci refrigerante e carica. Odivon F-Gas ricava le tonnellate di CO2 equivalente dal GWP, imposta la frequenza secondo le soglie dell’articolo 5 del Regolamento F-Gas e pianifica la data successiva dall’ultimo controllo.',
    thresholdCta: 'Calcolatore CO2e gratuito',
    thresholdCaption: 'Frequenza del controllo perdite in base al CO2 equivalente',
    colAmount: 'Carica (t CO2e)',
    colPeriod: 'Frequenza',
    colLds: 'Con sistema di rilevamento',
    andAbove: 'e oltre',
    thresholdNote:
      'Le apparecchiature ermeticamente sigillate sotto 10 t CO2e sono esenti dal controllo periodico. Fonte: UE 2024/573, articolo 5.',
    serviceEyebrow: 'Per aziende di assistenza',
    serviceTitle: 'Consegna ai clienti un pacchetto di audit',
    serviceBody:
      'Le aziende di assistenza frigo e clima tengono in ordine apparecchiature, interventi e certificati dei tecnici di ogni cliente e consegnano tutti i registri in un unico pacchetto prima di un’ispezione.',
    serviceLink: 'Gestione F-Gas per aziende di assistenza',
    businessEyebrow: 'Per i gestori',
    businessTitle: 'Visibilità completa su tutte le sedi',
    businessBody:
      'Catene di supermercati, hotel, ospedali, magazzini frigoriferi e data center vedono cariche di refrigerante, controlli scaduti e azioni aperte di tutte le sedi in un’unica schermata.',
    businessLink: 'Confronta i piani',
  },
  features: {
    eyebrow: 'Funzionalità',
    title: 'Funzionalità di conformità F-Gas: dall’inventario al pacchetto di audit',
    intro:
      'Odivon F-Gas raccoglie in un unico flusso, dal campo al report, i registri richiesti dal Regolamento F-Gas (UE) 2024/573.',
    blocks: [
      {
        title: 'Inventario apparecchiature e CO2e automatico',
        body: 'Registra ogni apparecchio con sede, tipo, produttore, numero di serie, refrigerante e carica. Inseriti gas e chilogrammi, le tonnellate di CO2 equivalente e la frequenza di legge vengono calcolate automaticamente.',
        points: [
          'Valori GWP aggiornati per oltre 40 gas puri e miscele',
          'Regole per apparecchiature ermetiche e sistemi di rilevamento perdite',
          'Ricerca per codice, sede e responsabile',
        ],
        imageAlt: 'Schermata inventario: refrigerante, carica e date dei prossimi controlli',
        stats: [],
      },
      {
        title: 'Piano dei controlli delle perdite',
        body: 'Pianifica i controlli e registra esito ed evidenze sul campo. Se viene rilevata una perdita, la riparazione e la data della verifica successiva vengono seguite come azione aperta.',
        points: [
          'Avvisi per controlli scaduti e imminenti',
          'Esito: conforme, conforme con riserva, non conforme',
          'Verifica successiva alla riparazione',
        ],
        imageAlt:
          'Elenco dei controlli delle perdite: registrazione, tecnico, gas, scadenza e stato',
        stats: [],
      },
      {
        title: 'Registro movimenti di refrigerante',
        body: 'Registra carica, recupero, trasferimento e smaltimento con chilogrammi e tipo di gas. La quantità recuperata appare nella panoramica.',
        points: [
          'Filtro per tipo di movimento',
          'Collegato ad apparecchiatura e tecnico',
          'Esportazione per le ispezioni',
        ],
        imageAlt: '',
        stats: [
          { label: 'Tipi di movimento', value: '4' },
          { label: 'Unità', value: 'kg' },
          { label: 'Collegato a', value: 'Apparecchio' },
          { label: 'Registro', value: 'Immodificabile' },
        ],
      },
      {
        title: 'Tecnici, ispezioni e registro immodificabile',
        body: 'Conserva i certificati dei tecnici con la data di scadenza. Esporta il pacchetto di audit con un clic. Ogni modifica finisce nell’audit trail.',
        points: [
          'Avviso prima della scadenza di un certificato',
          'Permessi per ruolo: lettore, tecnico, amministratore',
          'Interfaccia multilingue, assistenza via e-mail',
        ],
        imageAlt: '',
        stats: [
          { label: 'Ruoli', value: '3' },
          { label: 'Utenti', value: 'Team' },
          { label: 'Audit trail', value: '100%' },
          { label: 'Installazione', value: 'Nessuna' },
        ],
      },
    ],
  },
  service: {
    eyebrow: 'Aziende di assistenza frigo e clima',
    title: 'Software di gestione F-Gas per aziende di assistenza',
    intro:
      'Gestisci da un’unica dashboard le apparecchiature dei clienti, i controlli periodici delle perdite e i movimenti di refrigerante. Esporta tutti i registri in un pacchetto prima di un’ispezione e lega il tuo servizio a un contratto.',
    benefits: [
      {
        title: 'Organizzato per cliente',
        body: 'Apparecchiature registrate per cliente e sede, con lo storico degli interventi. Chi ha fatto cosa, e quando, è sempre chiaro.',
      },
      {
        title: 'Nessuna scadenza persa',
        body: 'Elenco dei controlli imminenti e scaduti secondo la frequenza di legge. Il piano settimanale del team è pronto.',
      },
      {
        title: 'Valorizza il tuo servizio',
        body: 'Consegna al cliente un pacchetto di audit F-Gas. Il report diventa il motivo più forte per rinnovare il contratto di manutenzione.',
      },
    ],
    stepsTitle: 'Come funziona',
    steps: [
      {
        title: 'Apri un account',
        body: 'Registra l’azienda e invita i tecnici con il loro ruolo.',
      },
      {
        title: 'Inserisci le apparecchiature',
        body: 'Inserisci refrigerante e kg; CO2e e frequenza vengono calcolati automaticamente.',
      },
      {
        title: 'Registra sul campo',
        body: 'Inserisci esito del controllo, movimento di gas ed evidenze dal telefono.',
      },
      {
        title: 'Consegna il report',
        body: 'Esporta il pacchetto di audit e condividilo con il cliente.',
      },
    ],
    ctaTitle: 'Offri ai tuoi clienti un servizio pronto per l’ispezione',
    ctaBody:
      'Usa tutte le funzionalità gratis per 14 giorni. Invita il tuo team e registra oggi le apparecchiature del primo cliente.',
  },
  pricing: {
    eyebrow: 'Prezzi',
    title: 'Prezzi del software F-Gas',
    intro:
      'Scegli un piano in base al numero di apparecchiature e utenti. Tutti i piani includono 14 giorni di prova gratuita, senza costi di attivazione.',
    cycleAria: 'Periodo di fatturazione',
    monthly: 'Mensile',
    yearly: 'Annuale',
    popular: 'Il più scelto',
    perMonth: 'mese',
    perYear: 'anno',
    loading: 'Caricamento del prezzo…',
    noPrice: 'Apri un account per vedere il prezzo',
    trial: 'Prova gratis per 14 giorni',
    plans: [
      {
        description: 'Gestione essenziale della conformità per piccoli team e una sola sede.',
        features: [
          '100 apparecchiature',
          '2.500 operazioni',
          '3 utenti',
          'Audit trail immodificabile',
        ],
      },
      {
        description: 'Per aziende di assistenza e attività su più sedi.',
        features: [
          '1.000 apparecchiature',
          '25.000 operazioni',
          '15 utenti',
          'Report ed esportazioni avanzati',
        ],
      },
      {
        description: 'Governance aziendale, scalabilità e assistenza prioritaria.',
        features: [
          'Apparecchiature illimitate',
          'Operazioni illimitate',
          'Utenti illimitati',
          'Assistenza prioritaria',
        ],
      },
    ],
  },
  calculator: {
    eyebrow: 'Strumento gratuito',
    title: 'Calcolo del CO2 equivalente e frequenza del controllo perdite',
    intro:
      'Inserisci refrigerante e carica. Vedi subito le tonnellate di CO2 equivalente e ogni quanto il Regolamento F-Gas richiede il controllo delle perdite.',
    gas: 'Refrigerante',
    charge: 'Carica (kg)',
    properties: 'Caratteristiche dell’apparecchiatura',
    hermetic: 'Ermeticamente sigillata ed etichettata',
    detection: 'Sistema di rilevamento perdite installato',
    result: 'Risultato',
    gwp: 'GWP',
    tonnes: 'Tonnellate CO2e',
    leakCheck: 'Controllo perdite',
    noInterval: 'Nessun controllo periodico obbligatorio',
    noteRule: 'Calcolato secondo le soglie dell’articolo 5 del Regolamento UE 2024/573.',
    noteHermetic:
      'Le apparecchiature ermetiche ed etichettate sotto 10 t CO2e non richiedono controlli periodici.',
    noteBelow:
      'L’apparecchiatura è sotto 5 t CO2e. Gli obblighi di registrazione e manutenzione restano validi.',
    cta: 'Gestisci tutte le apparecchiature in automatico',
    tableTitle: 'Valori GWP dei refrigeranti più comuni',
    tableIntro:
      'Valori GWP a 100 anni secondo l’allegato I del Regolamento UE 2024/573. La carica che raggiunge 5 t CO2e è quella da cui partono i controlli periodici delle perdite.',
    colGas: 'Refrigerante',
    col5: 'Soglia 5 t CO2e (kg)',
    col50: 'Soglia 50 t CO2e (kg)',
  },
  faq: {
    home: [
      {
        q: 'A cosa serve un software di gestione F-Gas?',
        a: 'Raccoglie in un unico posto l’inventario delle apparecchiature di refrigerazione, condizionamento e pompe di calore contenenti gas fluorurati a effetto serra, le date dei controlli delle perdite, i movimenti di carica e recupero e i certificati dei tecnici, così i registri richiesti in un’ispezione sono pronti.',
      },
      {
        q: 'Ogni quanto è obbligatorio il controllo delle perdite?',
        a: 'Secondo l’articolo 5 del Regolamento F-Gas (UE) 2024/573 la frequenza dipende dalle tonnellate di CO2 equivalente dell’apparecchiatura: ogni 12 mesi da 5 t, ogni 6 mesi da 50 t e ogni 3 mesi da 500 t. Con un sistema di rilevamento perdite gli intervalli raddoppiano.',
      },
      {
        q: 'Devo calcolare io il CO2 equivalente?',
        a: 'No. Quando inserisci refrigerante e carica in chilogrammi, Odivon F-Gas calcola le tonnellate di CO2 equivalente dal GWP e imposta automaticamente la frequenza di legge.',
      },
      {
        q: 'Le aziende di assistenza possono usarlo per i propri clienti?',
        a: 'Sì. Puoi registrare le apparecchiature per cliente e sede, conservare ogni intervento con i dati del tecnico ed esportare il pacchetto di audit.',
      },
      {
        q: 'Dove e come vengono conservati i miei dati?',
        a: 'Ogni azienda lavora in uno spazio isolato. Ogni modifica viene scritta, con autore e data, in un audit trail immodificabile. I dati personali sono trattati secondo il GDPR e la legge turca KVKK.',
      },
      {
        q: 'Posso provarlo gratis?',
        a: 'Sì. Aprendo un account usi tutte le funzionalità gratis per 14 giorni. Nessuna carta di credito richiesta.',
      },
    ],
    service: [
      {
        q: 'Posso tenere separate le apparecchiature di più clienti?',
        a: 'Sì. Ogni apparecchiatura è registrata con la sua sede; indicando il cliente nel nome della sede puoi filtrare elenchi e controlli per cliente.',
      },
      {
        q: 'I miei tecnici possono registrare dati sul campo?',
        a: 'Sì. Gli utenti con ruolo tecnico inseriscono esiti dei controlli, movimenti di gas e note da browser, telefono o tablet. I permessi di eliminazione e approvazione restano agli amministratori.',
      },
      {
        q: 'Come consegno un report al cliente?',
        a: 'Esporta dal modulo di audit un pacchetto per cliente o apparecchiatura. Contiene l’elenco delle apparecchiature, lo storico dei controlli, i movimenti di gas e i certificati dei tecnici.',
      },
    ],
    pricing: [
      {
        q: 'Cosa succede alla fine della prova?',
        a: 'Alla fine dei 14 giorni i tuoi dati restano salvati. Scegli un piano e riprendi da dove avevi lasciato.',
      },
      {
        q: 'Posso cambiare piano in seguito?',
        a: 'Sì. Quando crescono apparecchiature o utenti, passa a un piano superiore dalla schermata Abbonamento.',
      },
      {
        q: 'Come si paga?',
        a: 'Il pagamento è mensile o annuale con carta di credito o di debito, protetto da iyzico. I prezzi sono in lire turche (TRY).',
      },
    ],
    calculator: [
      {
        q: 'Come si calcola il CO2 equivalente?',
        a: 'Tonnellate di CO2 equivalente = carica (kg) × GWP ÷ 1000. Ad esempio, 10 kg di R-410A danno 10 × 2256 ÷ 1000 = 22,56 t CO2e.',
      },
      {
        q: 'Come si ricava il GWP di una miscela?',
        a: 'Il GWP di ogni componente viene moltiplicato per la sua frazione in massa e i risultati vengono sommati. Ad esempio, l’R-410A è metà R-32 (771) e metà R-125 (3740), con un GWP di 2256.',
      },
      {
        q: 'Quali valori GWP vengono usati?',
        a: 'Il calcolatore usa i valori GWP a 100 anni dell’allegato I del Regolamento F-Gas (UE) 2024/573. Verifica i valori nella normativa vigente prima di una dichiarazione ufficiale.',
      },
    ],
  },
};
