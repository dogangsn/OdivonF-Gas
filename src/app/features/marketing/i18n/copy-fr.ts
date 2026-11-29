import { registerLocaleData } from '@angular/common';
import localeFr from '@angular/common/locales/fr';
import type { MarketingCopy } from './copy-tr';

registerLocaleData(localeFr, 'fr-FR');

export const FR: MarketingCopy = {
  locale: 'fr-FR',
  ogLocale: 'fr_FR',
  layout: {
    skip: 'Aller au contenu',
    mainMenu: 'Menu principal',
    homeAria: 'Accueil Odivon F-Gas',
    nav: {
      features: 'Fonctionnalités',
      service: 'Entreprises de maintenance',
      pricing: 'Tarifs',
      calculator: 'Calculateur CO2e',
    },
    login: 'Se connecter',
    signup: 'Créer un compte gratuit',
    signupShort: 'S’inscrire',
    menuToggle: 'Ouvrir ou fermer le menu',
    language: 'Langue',
    footerAbout:
      'Plateforme de conformité F-Gas et d’interventions terrain pour les équipements de réfrigération, de climatisation et les pompes à chaleur. Équipements, contrôles d’étanchéité, mouvements de fluide et registres d’audit au même endroit.',
    footerProduct: 'Produit',
    footerCompany: 'Entreprise',
    privacy: 'Confidentialité (en turc)',
    terms: 'Conditions d’utilisation (en turc)',
    rights: 'Tous droits réservés.',
  },
  cta: {
    title: 'Mettez votre conformité F-Gas en ordre dès aujourd’hui',
    body: 'Ajoutez votre premier équipement : votre calendrier de contrôles est prêt en quelques minutes. Sans carte bancaire.',
    trial: 'Essai gratuit de 14 jours',
    demo: 'Demander une démo',
    demoSubject: 'Demande de démo Odivon F-Gas',
    pricing: 'Voir les tarifs',
  },
  faqTitle: 'Questions fréquentes',
  seo: {
    home: {
      title: 'Logiciel F-Gas | Contrôle d’étanchéité et registres – Odivon',
      description:
        'Gérez équipements, charges de fluide, contrôles d’étanchéité et techniciens au même endroit. CO2e et périodicité calculés automatiquement. Essai gratuit 14 jours.',
    },
    features: {
      title: 'Fonctionnalités F-Gas : inventaire, contrôles, registre des fluides',
      description:
        'Inventaire des équipements, CO2e et calendrier de contrôles automatiques, registre des mouvements de fluide, attestations des techniciens et piste d’audit infalsifiable.',
    },
    pricing: {
      title: 'Tarifs du logiciel F-Gas | Starter, Pro, Enterprise',
      description:
        'Offres F-Gas de 100 équipements à illimité. Paiement mensuel ou annuel, sans frais d’installation, essai gratuit de 14 jours.',
    },
    service: {
      title: 'Suivi F-Gas pour les entreprises de froid et de climatisation',
      description:
        'Dossiers équipements et interventions par client et par site, calendrier de contrôles et dossier d’audit exportable.',
    },
    calculator: {
      title: 'Calcul de l’équivalent CO2 (F-Gas) – outil gratuit',
      description:
        'Saisissez le fluide et la charge en kg : tonnes de CO2e et périodicité légale du contrôle d’étanchéité immédiatement. Tableau des PRP pour R-410A, R-32, R-404A…',
    },
    breadcrumbHome: 'Accueil',
    software:
      'Inventaire des équipements F-Gas, calendrier des contrôles d’étanchéité, registre des fluides et rapports prêts pour l’audit.',
  },
  everyMonths: (months: number) => `Tous les ${months} mois`,
  home: {
    badge: 'Règles de l’article 5 du règlement F-Gas (UE) 2024/573',
    h1Lead: 'Logiciel F-Gas :',
    h1Accent: 'prêt pour l’audit chaque jour.',
    intro:
      'Centralisez les charges de fluide, les dates de contrôle d’étanchéité, les mouvements de fluide et les attestations des techniciens de vos équipements de froid et de climatisation. Saisissez le fluide et les kilogrammes : l’équivalent CO2, la périodicité et la date du prochain contrôle sont calculés pour vous.',
    heroNotes: ['Sans carte bancaire', 'Rien à installer', 'Support par e-mail'],
    previewAria: 'Exemple de calendrier de contrôles',
    previewTitle: 'Calendrier de contrôles',
    previewMeta: 'Arktik Froid · 3 sites · 42 équipements',
    previewOverdue: '2 en retard',
    previewThisMonth: '5 ce mois-ci',
    previewCaption: 'Exemple de liste de contrôles d’équipements',
    colEquipment: 'Équipement',
    colGas: 'Fluide · CO2e',
    colNext: 'Prochain contrôle',
    previewRows: [
      {
        name: 'Compresseur chambre froide',
        place: 'Entrepôt Istanbul',
        due: '2 nov. 2026',
        state: 'En retard',
      },
      {
        name: 'Unité extérieure VRF',
        place: 'Agence Ankara',
        due: '21 nov. 2026',
        state: 'Dans 7 jours',
      },
      {
        name: 'Meuble frigorifique',
        place: 'Magasin Izmir',
        due: '9 déc. 2026',
        state: 'Planifié',
      },
      { name: 'Pompe à chaleur', place: 'Usine Izmir', due: '14 mars 2027', state: 'Conforme' },
    ],
    previewNote: 'CO2e = kg × PRP. Périodicité et date calculées à partir du dernier contrôle.',
    trustAria: 'Garanties',
    trust: [
      { title: 'Calcul réglementaire', body: 'PRP et périodicités selon l’UE 2024/573' },
      { title: 'Registre infalsifiable', body: 'Chaque modification avec qui et quand' },
      {
        title: 'Vos données restent à vous',
        body: 'Données isolées par entreprise, accès par rôle',
      },
      { title: 'Support par e-mail', body: 'info@odivon.com' },
    ],
    excelEyebrow: 'Pourquoi pas Excel ?',
    excelTitle: 'Un tableur stocke des lignes. Odivon F-Gas tient le calendrier à votre place.',
    excelCaption: 'Comparaison entre Excel et Odivon F-Gas',
    colTask: 'Tâche',
    colExcel: 'Excel et formulaires papier',
    comparison: [
      {
        task: 'Équivalent CO2',
        excel: 'PRP cherché à la main, erreurs sur les mélanges',
        odivon: 'Calculé à partir du fluide et des kg',
      },
      {
        task: 'Périodicité du contrôle',
        excel: 'Seuils interprétés équipement par équipement',
        odivon: 'Fixée automatiquement selon les seuils de l’article 5',
      },
      {
        task: 'Date du prochain contrôle',
        excel: 'Oubliée, le retard apparaît lors de l’audit',
        odivon: 'Calculée depuis le dernier contrôle, les retards en tête de liste',
      },
      {
        task: 'Suivi après une fuite',
        excel: 'Oublié s’il n’est pas noté à part',
        odivon: 'Une date de contrôle de suivi et une action sont créées',
      },
      {
        task: 'Qui a modifié quoi ?',
        excel: 'Le fichier est écrasé, l’historique est perdu',
        odivon: 'Chaque modification est inscrite dans la piste d’audit',
      },
    ],
    stepsEyebrow: 'Comment ça marche',
    stepsTitle: 'Un calendrier de contrôles en trois étapes',
    steps: [
      {
        title: 'Ajoutez l’équipement',
        body: 'Nom, site, fluide et kilogrammes. L’équivalent CO2 et la périodicité sont calculés à l’enregistrement.',
      },
      {
        title: 'Le calendrier se construit seul',
        body: 'Le prochain contrôle est planifié à partir du dernier ; les contrôles à venir et en retard passent en premier.',
      },
      {
        title: 'Enregistrez le contrôle, soyez prêt pour l’audit',
        body: 'Saisissez le technicien, le résultat et la fuite éventuelle. Le calendrier se met à jour et l’enregistrement rejoint le dossier d’audit.',
      },
    ],
    modulesEyebrow: 'Modules',
    modulesTitle: 'Tous les registres exigés par la réglementation F-Gas au même endroit',
    modules: [
      {
        title: 'Inventaire des équipements',
        body: 'Appareil, site, fluide, charge, équivalent CO2, étanchéité hermétique et système de détection des fuites.',
      },
      {
        title: 'Plan de contrôle d’étanchéité',
        body: 'Calendrier selon la périodicité légale, avec résultat, réparation et contrôle de suivi.',
      },
      {
        title: 'Registre des mouvements de fluide',
        body: 'Charge, récupération, transfert et destruction en kilogrammes.',
      },
      {
        title: 'Techniciens et attestations',
        body: 'Numéro d’attestation, catégorie et date de validité.',
      },
      {
        title: 'Dossier d’audit',
        body: 'Export des équipements, contrôles, mouvements de fluide et techniciens.',
      },
      {
        title: 'Équipe et droits',
        body: 'Invitez votre équipe comme administrateurs, techniciens ou lecteurs.',
      },
    ],
    allFeatures: 'Voir toutes les fonctionnalités',
    thresholdEyebrow: 'Périodicité automatique',
    thresholdTitle: 'À quelle fréquence contrôler l’étanchéité ? Le système le calcule.',
    thresholdBody:
      'Saisissez le fluide et la charge. Odivon F-Gas déduit les tonnes d’équivalent CO2 du PRP, fixe la périodicité selon les seuils de l’article 5 du règlement F-Gas et planifie la date suivante à partir du dernier contrôle.',
    thresholdCta: 'Calculateur CO2e gratuit',
    thresholdCaption: 'Périodicité du contrôle d’étanchéité selon l’équivalent CO2',
    colAmount: 'Charge (t CO2e)',
    colPeriod: 'Périodicité',
    colLds: 'Avec système de détection',
    andAbove: 'et plus',
    thresholdNote:
      'Les équipements hermétiquement scellés de moins de 10 t CO2e sont exemptés de contrôle périodique. Source : UE 2024/573, article 5.',
    serviceEyebrow: 'Pour les entreprises de maintenance',
    serviceTitle: 'Remettez un dossier d’audit à vos clients',
    serviceBody:
      'Les frigoristes et climaticiens tiennent à jour les équipements, interventions et attestations de chaque client, et remettent tous les registres en un seul dossier avant un audit.',
    serviceLink: 'Suivi F-Gas pour les entreprises de maintenance',
    businessEyebrow: 'Pour les exploitants',
    businessTitle: 'Une vue complète sur tous vos sites',
    businessBody:
      'Chaînes de supermarchés, hôtels, hôpitaux, entrepôts frigorifiques et datacenters voient les charges de fluide, les contrôles en retard et les actions ouvertes de tous leurs sites sur un seul écran.',
    businessLink: 'Comparer les offres',
  },
  features: {
    eyebrow: 'Fonctionnalités',
    title: 'Fonctionnalités de conformité F-Gas : de l’inventaire au dossier d’audit',
    intro:
      'Odivon F-Gas rassemble en un seul flux, du terrain au rapport, les registres exigés par le règlement F-Gas (UE) 2024/573.',
    blocks: [
      {
        title: 'Inventaire des équipements et CO2e automatique',
        body: 'Enregistrez chaque appareil avec son site, son type, son fabricant, son numéro de série, son fluide et sa charge. Dès que le fluide et les kilogrammes sont saisis, les tonnes d’équivalent CO2 et la périodicité légale sont calculées.',
        points: [
          'PRP à jour pour plus de 40 fluides purs et mélanges',
          'Règles pour les équipements hermétiques et les systèmes de détection',
          'Recherche par code équipement, site et responsable',
        ],
        imageAlt: 'Écran d’inventaire : fluide, charge et dates des prochains contrôles',
        stats: [],
      },
      {
        title: 'Plan de contrôle d’étanchéité',
        body: 'Planifiez les contrôles, enregistrez le résultat et les preuves sur le terrain. En cas de fuite, la réparation et la date du contrôle de suivi sont suivies comme action ouverte.',
        points: [
          'Alertes pour les contrôles en retard et à venir',
          'Résultat : conforme, conforme sous réserve, non conforme',
          'Contrôle de suivi après réparation',
        ],
        imageAlt:
          'Liste des contrôles d’étanchéité : fiche, technicien, fluide, échéance et statut',
        stats: [],
      },
      {
        title: 'Registre des mouvements de fluide',
        body: 'Enregistrez charges, récupérations, transferts et destructions avec les kilogrammes et le type de fluide. La quantité récupérée apparaît sur la vue d’ensemble.',
        points: [
          'Filtre par type de mouvement',
          'Lié à l’équipement et au technicien',
          'Export pour les audits',
        ],
        imageAlt: '',
        stats: [
          { label: 'Types de mouvement', value: '4' },
          { label: 'Unité', value: 'kg' },
          { label: 'Lié à', value: 'Équipement' },
          { label: 'Registre', value: 'Inaltérable' },
        ],
      },
      {
        title: 'Techniciens, audit et registre inaltérable',
        body: 'Conservez les attestations des techniciens avec leur date de validité. Exportez le dossier d’audit en un clic. Chaque modification est inscrite dans la piste d’audit.',
        points: [
          'Alerte avant l’expiration d’une attestation',
          'Droits par rôle : lecteur, technicien, administrateur',
          'Interface multilingue, support par e-mail',
        ],
        imageAlt: '',
        stats: [
          { label: 'Rôles', value: '3' },
          { label: 'Utilisateurs', value: 'Équipe' },
          { label: 'Piste d’audit', value: '100 %' },
          { label: 'Installation', value: 'Aucune' },
        ],
      },
    ],
  },
  service: {
    eyebrow: 'Entreprises de froid et de climatisation',
    title: 'Logiciel de suivi F-Gas pour les entreprises de maintenance',
    intro:
      'Gérez depuis un seul tableau de bord les équipements de vos clients, les contrôles d’étanchéité périodiques et les mouvements de fluide. Exportez tous les registres en un dossier avant un audit et fidélisez vos clients par contrat.',
    benefits: [
      {
        title: 'Organisé par client',
        body: 'Équipements enregistrés par client et par site, avec leur historique d’intervention. Qui a fait quoi, et quand, est toujours clair.',
      },
      {
        title: 'Aucune échéance oubliée',
        body: 'Liste des contrôles à venir et en retard selon la périodicité légale. Le planning hebdomadaire de votre équipe est prêt.',
      },
      {
        title: 'Valorisez votre service',
        body: 'Remettez un dossier d’audit F-Gas à votre client. Le rapport devient le meilleur argument pour renouveler le contrat de maintenance.',
      },
    ],
    stepsTitle: 'Comment ça marche',
    steps: [
      {
        title: 'Ouvrez un compte',
        body: 'Enregistrez votre entreprise et invitez vos techniciens avec leur rôle.',
      },
      {
        title: 'Saisissez les équipements',
        body: 'Saisissez le fluide et les kg ; le CO2e et la périodicité sont calculés automatiquement.',
      },
      {
        title: 'Enregistrez sur le terrain',
        body: 'Saisissez le résultat du contrôle, le mouvement de fluide et les preuves depuis un téléphone.',
      },
      {
        title: 'Remettez le rapport',
        body: 'Exportez le dossier d’audit et partagez-le avec votre client.',
      },
    ],
    ctaTitle: 'Offrez à vos clients un service prêt pour l’audit',
    ctaBody:
      'Utilisez toutes les fonctionnalités gratuitement pendant 14 jours. Invitez votre équipe et enregistrez dès aujourd’hui les équipements de votre premier client.',
  },
  pricing: {
    eyebrow: 'Tarifs',
    title: 'Tarifs du logiciel F-Gas',
    intro:
      'Choisissez une offre selon le nombre d’équipements et d’utilisateurs. Toutes les offres incluent 14 jours d’essai gratuit, sans frais d’installation.',
    cycleAria: 'Période de facturation',
    monthly: 'Mensuel',
    yearly: 'Annuel',
    popular: 'Le plus choisi',
    perMonth: 'mois',
    perYear: 'an',
    loading: 'Chargement du prix…',
    noPrice: 'Ouvrez un compte pour voir le prix',
    trial: 'Essai gratuit de 14 jours',
    plans: [
      {
        description: 'Gestion de conformité essentielle pour les petites équipes et un seul site.',
        features: [
          '100 équipements',
          '2 500 opérations',
          '3 utilisateurs',
          'Piste d’audit inaltérable',
        ],
      },
      {
        description: 'Pour les entreprises de maintenance et les exploitations multisites.',
        features: [
          '1 000 équipements',
          '25 000 opérations',
          '15 utilisateurs',
          'Rapports et exports avancés',
        ],
      },
      {
        description: 'Gouvernance d’entreprise, montée en charge et support prioritaire.',
        features: [
          'Équipements illimités',
          'Opérations illimitées',
          'Utilisateurs illimités',
          'Support prioritaire',
        ],
      },
    ],
  },
  calculator: {
    eyebrow: 'Outil gratuit',
    title: 'Calcul de l’équivalent CO2 et périodicité du contrôle d’étanchéité',
    intro:
      'Saisissez le fluide et la charge. Voyez immédiatement les tonnes d’équivalent CO2 et la fréquence de contrôle d’étanchéité exigée par le règlement F-Gas.',
    gas: 'Fluide frigorigène',
    charge: 'Charge (kg)',
    properties: 'Caractéristiques de l’équipement',
    hermetic: 'Hermétiquement scellé et étiqueté',
    detection: 'Système de détection des fuites installé',
    result: 'Résultat',
    gwp: 'PRP',
    tonnes: 'Tonnes CO2e',
    leakCheck: 'Contrôle d’étanchéité',
    noInterval: 'Aucun contrôle périodique obligatoire',
    noteRule: 'Calculé selon les seuils de l’article 5 du règlement UE 2024/573.',
    noteHermetic:
      'Les équipements hermétiques et étiquetés de moins de 10 t CO2e ne nécessitent pas de contrôle périodique.',
    noteBelow:
      'L’équipement est sous 5 t CO2e. Les obligations de registre et d’entretien s’appliquent toujours.',
    cta: 'Suivez tous vos équipements automatiquement',
    tableTitle: 'PRP des fluides frigorigènes courants',
    tableIntro:
      'PRP à 100 ans selon l’annexe I du règlement UE 2024/573. La charge qui atteint 5 t CO2e marque le début des contrôles d’étanchéité périodiques.',
    colGas: 'Fluide',
    col5: 'Seuil 5 t CO2e (kg)',
    col50: 'Seuil 50 t CO2e (kg)',
  },
  faq: {
    home: [
      {
        q: 'À quoi sert un logiciel de suivi F-Gas ?',
        a: 'Il centralise l’inventaire des équipements de froid, de climatisation et des pompes à chaleur contenant des gaz à effet de serre fluorés, les dates de contrôle d’étanchéité, les charges et récupérations de fluide et les attestations des techniciens, pour que les registres demandés lors d’un audit soient prêts.',
      },
      {
        q: 'À quelle fréquence le contrôle d’étanchéité est-il obligatoire ?',
        a: 'Selon l’article 5 du règlement F-Gas (UE) 2024/573, la périodicité dépend des tonnes d’équivalent CO2 de l’équipement : tous les 12 mois dès 5 t, tous les 6 mois dès 50 t et tous les 3 mois dès 500 t. Avec un système de détection des fuites, les intervalles doublent.',
      },
      {
        q: 'Dois-je calculer moi-même l’équivalent CO2 ?',
        a: 'Non. Dès que vous saisissez le fluide et la charge en kilogrammes, Odivon F-Gas calcule les tonnes d’équivalent CO2 à partir du PRP et fixe automatiquement la périodicité légale.',
      },
      {
        q: 'Les entreprises de maintenance peuvent-elles l’utiliser pour leurs clients ?',
        a: 'Oui. Vous enregistrez les équipements par client et par site, conservez chaque intervention avec les données du technicien et exportez le dossier d’audit.',
      },
      {
        q: 'Où et comment mes données sont-elles stockées ?',
        a: 'Chaque entreprise travaille dans son propre espace isolé. Chaque modification est inscrite, avec son auteur et sa date, dans une piste d’audit infalsifiable. Les données personnelles sont traitées conformément au RGPD et à la loi turque KVKK.',
      },
      {
        q: 'Puis-je l’essayer gratuitement ?',
        a: 'Oui. À l’ouverture du compte, vous utilisez toutes les fonctionnalités gratuitement pendant 14 jours. Sans carte bancaire.',
      },
    ],
    service: [
      {
        q: 'Puis-je séparer les équipements de plusieurs clients ?',
        a: 'Oui. Chaque équipement est enregistré avec son site ; en indiquant le client dans le nom du site, vous filtrez listes et contrôles par client.',
      },
      {
        q: 'Mes techniciens peuvent-ils saisir sur le terrain ?',
        a: 'Oui. Les utilisateurs au rôle technicien saisissent résultats de contrôle, mouvements de fluide et notes depuis un navigateur, un téléphone ou une tablette. Les droits de suppression et de validation restent aux administrateurs.',
      },
      {
        q: 'Comment remettre un rapport à mon client ?',
        a: 'Exportez depuis le module d’audit un dossier par client ou par équipement. Il contient la liste des équipements, l’historique des contrôles, les mouvements de fluide et les attestations des techniciens.',
      },
    ],
    pricing: [
      {
        q: 'Que se passe-t-il à la fin de l’essai ?',
        a: 'Vos données sont conservées à la fin des 14 jours d’essai. Choisissez une offre et reprenez là où vous vous êtes arrêté.',
      },
      {
        q: 'Puis-je changer d’offre plus tard ?',
        a: 'Oui. Quand le nombre d’équipements ou d’utilisateurs augmente, passez à l’offre supérieure depuis l’écran Abonnement.',
      },
      {
        q: 'Comment se fait le paiement ?',
        a: 'Le paiement est mensuel ou annuel, par carte de crédit ou de débit, sécurisé par iyzico. Les prix sont en livres turques (TRY).',
      },
    ],
    calculator: [
      {
        q: 'Comment calcule-t-on l’équivalent CO2 ?',
        a: 'Tonnes d’équivalent CO2 = charge (kg) × PRP ÷ 1000. Par exemple, 10 kg de R-410A donnent 10 × 2256 ÷ 1000 = 22,56 t CO2e.',
      },
      {
        q: 'Comment obtient-on le PRP d’un mélange ?',
        a: 'Le PRP de chaque composant est multiplié par sa fraction massique, puis les résultats sont additionnés. Par exemple, le R-410A contient moitié R-32 (771) et moitié R-125 (3740), soit un PRP de 2256.',
      },
      {
        q: 'Quelles valeurs de PRP sont utilisées ?',
        a: 'Le calculateur utilise les PRP à 100 ans de l’annexe I du règlement F-Gas (UE) 2024/573. Vérifiez les valeurs dans la réglementation en vigueur avant toute déclaration officielle.',
      },
    ],
  },
};
