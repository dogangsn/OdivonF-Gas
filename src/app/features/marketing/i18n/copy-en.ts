import { registerLocaleData } from '@angular/common';
import localeEnGb from '@angular/common/locales/en-GB';
import type { MarketingCopy } from './copy-tr';

registerLocaleData(localeEnGb, 'en-GB');

export const EN: MarketingCopy = {
  locale: 'en-GB',
  ogLocale: 'en_GB',
  layout: {
    skip: 'Skip to content',
    mainMenu: 'Main menu',
    homeAria: 'Odivon F-Gas home page',
    nav: {
      features: 'Features',
      service: 'Service companies',
      pricing: 'Pricing',
      calculator: 'CO2e calculator',
    },
    login: 'Sign in',
    signup: 'Create a free account',
    signupShort: 'Sign up',
    menuToggle: 'Open or close the menu',
    language: 'Language',
    footerAbout:
      'F-Gas compliance and field operations platform for refrigeration, air-conditioning and heat pump equipment. Equipment, leak checks, gas movements and audit records in one place.',
    footerProduct: 'Product',
    footerCompany: 'Company',
    privacy: 'Privacy notice (Turkish)',
    terms: 'Terms of use (Turkish)',
    rights: 'All rights reserved.',
  },
  cta: {
    title: 'Get your F-Gas compliance in order today',
    body: 'Add your first piece of equipment and your check schedule is ready in minutes. No credit card required.',
    trial: 'Try it free for 14 days',
    demo: 'Request a demo',
    demoSubject: 'Odivon F-Gas demo request',
    pricing: 'See pricing',
  },
  faqTitle: 'Frequently asked questions',
  seo: {
    home: {
      title: 'F-Gas Software | Leak Check Tracking and Audit Records – Odivon',
      description:
        'Manage equipment, refrigerant charges, leak checks and technician records in one place. CO2e and check intervals calculated automatically. Free 14-day trial.',
    },
    features: {
      title: 'F-Gas Compliance Features: Inventory, Leak Checks, Gas Log',
      description:
        'Equipment inventory, automatic CO2e and check schedule, refrigerant movement log, technician certificates and a tamper-proof audit trail.',
    },
    pricing: {
      title: 'F-Gas Software Pricing | Starter, Pro, Enterprise',
      description:
        'F-Gas tracking plans from 100 pieces of equipment to unlimited. Monthly or yearly billing, no setup fee, free 14-day trial.',
    },
    service: {
      title: 'F-Gas Tracking for HVAC and Refrigeration Service Companies',
      description:
        'Equipment and service records per customer and site, a check schedule and an exportable audit package.',
    },
    calculator: {
      title: 'CO2 Equivalent Calculator (F-Gas) – Free Tool',
      description:
        'Enter the refrigerant and charge in kg to see tonnes of CO2e and the legal leak check interval instantly. GWP table for R-410A, R-32, R-404A and more.',
    },
    breadcrumbHome: 'Home',
    software:
      'F-Gas equipment inventory, leak check schedule, refrigerant movement log and audit-ready reporting.',
  },
  everyMonths: (months: number) => `Every ${months} months`,
  home: {
    badge: 'Rules of Article 5, EU F-Gas Regulation 2024/573',
    h1Lead: 'F-Gas software:',
    h1Accent: 'be audit-ready every day.',
    intro:
      'Keep refrigerant charges, leak check dates, gas movements and technician certificates for all your refrigeration and air-conditioning equipment in one place. Enter the refrigerant and the kilograms; the CO2 equivalent, check interval and next check date are calculated for you.',
    heroNotes: ['No credit card required', 'Nothing to install', 'E-mail support'],
    previewAria: 'Sample check schedule',
    previewTitle: 'Check schedule',
    previewMeta: 'Arctic Cooling · 3 sites · 42 units',
    previewOverdue: '2 overdue',
    previewThisMonth: '5 this month',
    previewCaption: 'Sample equipment check list',
    colEquipment: 'Equipment',
    colGas: 'Gas · CO2e',
    colNext: 'Next check',
    previewRows: [
      {
        name: 'Cold room compressor',
        place: 'Istanbul warehouse',
        due: '2 Nov 2026',
        state: 'Overdue',
      },
      {
        name: 'VRF outdoor unit',
        place: 'Ankara branch',
        due: '21 Nov 2026',
        state: '7 days left',
      },
      {
        name: 'Supermarket display case',
        place: 'Izmir store',
        due: '9 Dec 2026',
        state: 'Scheduled',
      },
      { name: 'Heat pump', place: 'Izmir plant', due: '14 Mar 2027', state: 'Compliant' },
    ],
    previewNote: 'CO2e = kg × GWP. Interval and date are calculated from the last check.',
    trustAria: 'Assurances',
    trust: [
      { title: 'Calculated by the Regulation', body: 'GWP and intervals per EU 2024/573' },
      { title: 'Tamper-proof records', body: 'Every change with who and when' },
      {
        title: 'Your data stays yours',
        body: 'Each company’s data is isolated and role-protected',
      },
      { title: 'E-mail support', body: 'info@odivon.com' },
    ],
    excelEyebrow: 'Why not Excel?',
    excelTitle: 'A spreadsheet stores records. Odivon F-Gas keeps the schedule for you.',
    excelCaption: 'Excel compared with Odivon F-Gas',
    colTask: 'Task',
    colExcel: 'Excel and paper forms',
    comparison: [
      {
        task: 'CO2 equivalent',
        excel: 'GWP looked up by hand, mistakes with blends',
        odivon: 'Calculated from refrigerant and kg',
      },
      {
        task: 'Check interval',
        excel: 'Thresholds interpreted unit by unit',
        odivon: 'Set automatically from the Article 5 thresholds',
      },
      {
        task: 'Next check date',
        excel: 'Forgotten, and the delay shows up at the audit',
        odivon: 'Calculated from the last check, overdue units listed first',
      },
      {
        task: 'Follow-up after a leak',
        excel: 'Missed unless someone notes it separately',
        odivon: 'A follow-up date and action are created when a leak is found',
      },
      {
        task: 'Who changed what?',
        excel: 'The file is overwritten and history is lost',
        odivon: 'Every change is written to the audit trail',
      },
    ],
    stepsEyebrow: 'How it works',
    stepsTitle: 'A check schedule in three steps',
    steps: [
      {
        title: 'Add your equipment',
        body: 'Name, site, refrigerant and kilograms. The CO2 equivalent and check interval are calculated as you save.',
      },
      {
        title: 'The schedule builds itself',
        body: 'The next check is planned from the last one; upcoming and overdue checks come first.',
      },
      {
        title: 'Record the check and be audit-ready',
        body: 'Enter the technician, result and any leak. The equipment schedule updates and the record goes into the audit package.',
      },
    ],
    modulesEyebrow: 'Modules',
    modulesTitle: 'Every record F-Gas compliance needs, in one place',
    modules: [
      {
        title: 'Equipment inventory',
        body: 'Unit, site, refrigerant, charge, CO2 equivalent, hermetic sealing and leak detection system.',
      },
      {
        title: 'Leak check plan',
        body: 'Schedule by the legal interval, with result, repair and follow-up check records.',
      },
      {
        title: 'Refrigerant movement log',
        body: 'Charging, recovery, transfer and disposal in kilograms.',
      },
      {
        title: 'Technicians and certificates',
        body: 'Certificate number, category and expiry date.',
      },
      {
        title: 'Audit package',
        body: 'Export of equipment, check, gas movement and technician records.',
      },
      {
        title: 'Team and permissions',
        body: 'Invite your team as administrators, technicians or viewers.',
      },
    ],
    allFeatures: 'See all features',
    thresholdEyebrow: 'Automatic check interval',
    thresholdTitle: 'How often do you need a leak check? The system works it out.',
    thresholdBody:
      'Enter the refrigerant and charge. Odivon F-Gas derives tonnes of CO2 equivalent from the GWP, sets the check interval from the thresholds in Article 5 of the F-Gas Regulation and plans the next date from the last check.',
    thresholdCta: 'Free CO2e calculator',
    thresholdCaption: 'Leak check intervals by CO2 equivalent',
    colAmount: 'Charge (tonnes CO2e)',
    colPeriod: 'Check interval',
    colLds: 'With leak detection system',
    andAbove: 'and above',
    thresholdNote:
      'Hermetically sealed equipment below 10 tonnes CO2e is exempt from periodic checks. Source: EU 2024/573 Article 5.',
    serviceEyebrow: 'For service companies',
    serviceTitle: 'Give your customers an audit package',
    serviceBody:
      'HVAC and refrigeration service companies keep every customer’s equipment, service records and technician certificates in order, and hand over all records in one package before an audit.',
    serviceLink: 'F-Gas tracking for service companies',
    businessEyebrow: 'For operators',
    businessTitle: 'Full visibility across multi-site estates',
    businessBody:
      'Supermarket chains, hotels, hospitals, cold-chain warehouses and data centres see refrigerant charges, overdue checks and open actions for every site on one screen.',
    businessLink: 'Compare plans',
  },
  features: {
    eyebrow: 'Features',
    title: 'F-Gas compliance features: from inventory to audit package',
    intro:
      'Odivon F-Gas brings together the records required by EU F-Gas Regulation 2024/573 in one flow, from the field to the report.',
    blocks: [
      {
        title: 'Equipment inventory and automatic CO2e',
        body: 'Record every unit with site, type, manufacturer, serial number, refrigerant and charge. Once the gas and kilograms are entered, tonnes of CO2 equivalent and the legal check interval are calculated automatically.',
        points: [
          'Current GWP values for more than 40 pure gases and blends',
          'Rules for hermetically sealed equipment and leak detection systems',
          'Search by equipment code, site and person responsible',
        ],
        imageAlt: 'Equipment inventory screen: refrigerant, charge and next check dates',
        stats: [],
      },
      {
        title: 'Leak check plan',
        body: 'Plan checks and record the result and evidence on site. If a leak is found, the repair and follow-up check date are tracked as an open action.',
        points: [
          'Alerts for overdue and upcoming checks',
          'Result: compliant, compliant with conditions, non-compliant',
          'Follow-up check after repair',
        ],
        imageAlt: 'Leak check list: record, technician, refrigerant, due date and status',
        stats: [],
      },
      {
        title: 'Refrigerant movement log',
        body: 'Record charging, recovery, transfer and disposal with kilograms and refrigerant type. The amount of recovered gas shows on the overview.',
        points: [
          'Filter by movement type',
          'Linked to equipment and technician',
          'Export for audits',
        ],
        imageAlt: '',
        stats: [
          { label: 'Movement types', value: '4' },
          { label: 'Unit', value: 'kg' },
          { label: 'Linked to', value: 'Equipment' },
          { label: 'Records', value: 'Immutable' },
        ],
      },
      {
        title: 'Technicians, audits and immutable records',
        body: 'Store technician certificates with their expiry dates. Export the audit package in one click. Every change is written to the audit trail.',
        points: [
          'Warning before a certificate expires',
          'Role-based access: viewer, technician, administrator',
          'Multilingual interface, support by e-mail',
        ],
        imageAlt: '',
        stats: [
          { label: 'Roles', value: '3' },
          { label: 'Users', value: 'Team' },
          { label: 'Audit trail', value: '100%' },
          { label: 'Installation', value: 'None' },
        ],
      },
    ],
  },
  service: {
    eyebrow: 'HVAC and refrigeration service companies',
    title: 'F-Gas tracking software for service companies',
    intro:
      'Manage your customers’ equipment records, periodic leak checks and refrigerant movements from one dashboard. Export all records in one package before an audit and tie your service to a contract.',
    benefits: [
      {
        title: 'Organised by customer',
        body: 'Equipment recorded by customer and site, with its service history. Who did what, and when, is always clear.',
      },
      {
        title: 'No missed check dates',
        body: 'A list of upcoming and overdue checks by legal interval. Your team’s weekly work plan is ready.',
      },
      {
        title: 'Add value to your service',
        body: 'Give your customer an F-Gas audit package. The report becomes the strongest reason to renew the maintenance contract.',
      },
    ],
    stepsTitle: 'How it works',
    steps: [
      {
        title: 'Open an account',
        body: 'Register your company and invite your technicians with their roles.',
      },
      {
        title: 'Enter the equipment',
        body: 'Enter the refrigerant and kg; CO2e and the check interval are calculated automatically.',
      },
      {
        title: 'Record on site',
        body: 'Enter the check result, gas movement and evidence from a phone.',
      },
      {
        title: 'Deliver the report',
        body: 'Export the audit package and share it with your customer.',
      },
    ],
    ctaTitle: 'Offer your customers audit-ready service',
    ctaBody:
      'Use every feature free for 14 days. Invite your team and record your first customer’s equipment today.',
  },
  pricing: {
    eyebrow: 'Pricing',
    title: 'F-Gas software pricing',
    intro:
      'Choose a plan by the number of units and users. Every plan includes a free 14-day trial and no setup fee.',
    cycleAria: 'Billing period',
    monthly: 'Monthly',
    yearly: 'Yearly',
    popular: 'Most popular',
    perMonth: 'month',
    perYear: 'year',
    loading: 'Loading price…',
    noPrice: 'Open an account to see the price',
    trial: 'Try it free for 14 days',
    plans: [
      {
        description: 'Core compliance management for small teams and a single site.',
        features: ['100 units', '2,500 operation records', '3 users', 'Immutable audit trail'],
      },
      {
        description: 'For service companies and multi-site operations.',
        features: [
          '1,000 units',
          '25,000 operation records',
          '15 users',
          'Advanced reports and export',
        ],
      },
      {
        description: 'Corporate governance, scale and priority support.',
        features: [
          'Unlimited units',
          'Unlimited operation records',
          'Unlimited users',
          'Priority support',
        ],
      },
    ],
  },
  calculator: {
    eyebrow: 'Free tool',
    title: 'CO2 equivalent calculator and leak check interval',
    intro:
      'Enter the refrigerant and charge. See tonnes of CO2 equivalent and how often the F-Gas Regulation requires a leak check, instantly.',
    gas: 'Refrigerant',
    charge: 'Charge (kg)',
    properties: 'Equipment properties',
    hermetic: 'Hermetically sealed and labelled',
    detection: 'Leak detection system installed',
    result: 'Result',
    gwp: 'GWP',
    tonnes: 'Tonnes CO2e',
    leakCheck: 'Leak check',
    noInterval: 'No periodic check required',
    noteRule: 'Calculated from the thresholds in EU 2024/573 Article 5.',
    noteHermetic:
      'Hermetically sealed and labelled equipment below 10 tonnes CO2e needs no periodic check.',
    noteBelow:
      'The equipment is below 5 tonnes CO2e. Record-keeping and maintenance duties still apply.',
    cta: 'Track all your equipment automatically',
    tableTitle: 'GWP values of common refrigerants',
    tableIntro:
      '100-year GWP values based on EU 2024/573 Annex I. The charge that reaches 5 tonnes CO2e is where periodic leak checks begin.',
    colGas: 'Refrigerant',
    col5: '5 t CO2e threshold (kg)',
    col50: '50 t CO2e threshold (kg)',
  },
  faq: {
    home: [
      {
        q: 'What does F-Gas tracking software do?',
        a: 'It keeps the inventory of refrigeration, air-conditioning and heat pump equipment containing fluorinated greenhouse gases, its leak check dates, charging and recovery movements and technician certificates in one place, so the records an audit asks for are ready.',
      },
      {
        q: 'How often is a leak check required?',
        a: 'Under Article 5 of EU F-Gas Regulation 2024/573 the interval depends on the tonnes of CO2 equivalent in the equipment: every 12 months from 5 tonnes, every 6 months from 50 tonnes and every 3 months from 500 tonnes. With a leak detection system the intervals double.',
      },
      {
        q: 'Do I have to calculate the CO2 equivalent myself?',
        a: 'No. When you enter the refrigerant and the charge in kilograms, Odivon F-Gas calculates tonnes of CO2 equivalent from the GWP and sets the legal check interval automatically.',
      },
      {
        q: 'Can service companies use it on behalf of their customers?',
        a: 'Yes. You can record equipment by customer and site, store every service record with the technician’s details and export the audit package.',
      },
      {
        q: 'Where and how is my data stored?',
        a: 'Each company works in its own isolated space. Every change is written to a tamper-proof audit trail with who made it and when. Personal data is processed under the GDPR and Turkish KVKK.',
      },
      {
        q: 'Can I try it for free?',
        a: 'Yes. When you open an account you can use every feature free for 14 days. No credit card required.',
      },
    ],
    service: [
      {
        q: 'Can I keep several customers’ equipment separate?',
        a: 'Yes. Each unit is recorded with its site; by including the customer in the site name you can search lists and checks by customer.',
      },
      {
        q: 'Can my technicians enter records on site?',
        a: 'Yes. Users with the technician role can enter check results, gas movements and notes from a browser, phone or tablet. Delete and approval rights stay with administrators.',
      },
      {
        q: 'How do I report to my customer?',
        a: 'Export a package per customer or unit from the audit module. It contains the equipment list, check history, gas movements and technician certificates.',
      },
    ],
    pricing: [
      {
        q: 'What happens when the trial ends?',
        a: 'Your data is kept when the 14-day trial ends. Choose a plan and carry on where you left off.',
      },
      {
        q: 'Can I change my plan later?',
        a: 'Yes. When your number of units or users grows, upgrade from the Subscription screen.',
      },
      {
        q: 'How do I pay?',
        a: 'Payments are taken monthly or yearly by credit or debit card, secured by iyzico. Prices are in Turkish lira (TRY).',
      },
    ],
    calculator: [
      {
        q: 'How is the CO2 equivalent calculated?',
        a: 'Tonnes of CO2 equivalent = charge (kg) × GWP ÷ 1000. For example, 10 kg of R-410A gives 10 × 2256 ÷ 1000 = 22.56 tonnes CO2e.',
      },
      {
        q: 'How is the GWP of a blend worked out?',
        a: 'The GWP of each component is multiplied by its mass fraction and the results are added up. For example, R-410A is half R-32 (771) and half R-125 (3740), giving a GWP of 2256.',
      },
      {
        q: 'Which GWP values are used?',
        a: 'The calculator uses the 100-year GWP values in Annex I of EU F-Gas Regulation 2024/573. Check the values against current legislation before an official declaration.',
      },
    ],
  },
};
