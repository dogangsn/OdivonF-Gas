/**
 * Turns MainAPI VALIDATION_ERROR texts (class-validator English defaults such as
 * "contactPhone must be longer than or equal to 5 characters") into short, readable
 * sentences in the user's language. Unknown texts are returned unchanged.
 */
export type MessageLang = 'tr' | 'en' | 'de' | 'fr' | 'es' | 'it' | 'nl' | 'ar';

type Rule = 'min' | 'max' | 'email' | 'empty' | 'invalid' | 'range' | 'unknown';

const TEMPLATES: Record<MessageLang, Record<Rule, string>> = {
  tr: {
    min: '{field} en az {n} karakter olmalı.',
    max: '{field} en fazla {n} karakter olabilir.',
    email: '{field} geçerli bir e-posta adresi olmalı.',
    empty: '{field} boş bırakılamaz.',
    invalid: '{field} geçerli değil.',
    range: '{field} izin verilen aralıkta değil.',
    unknown: '{field} alanı beklenmiyor.',
  },
  en: {
    min: '{field} must be at least {n} characters.',
    max: '{field} can be at most {n} characters.',
    email: '{field} must be a valid email address.',
    empty: '{field} cannot be empty.',
    invalid: '{field} is not valid.',
    range: '{field} is outside the allowed range.',
    unknown: '{field} is not an expected field.',
  },
  de: {
    min: '{field} muss mindestens {n} Zeichen lang sein.',
    max: '{field} darf höchstens {n} Zeichen lang sein.',
    email: '{field} muss eine gültige E-Mail-Adresse sein.',
    empty: '{field} darf nicht leer sein.',
    invalid: '{field} ist ungültig.',
    range: '{field} liegt außerhalb des zulässigen Bereichs.',
    unknown: '{field} ist kein erwartetes Feld.',
  },
  fr: {
    min: '{field} doit contenir au moins {n} caractères.',
    max: '{field} peut contenir au maximum {n} caractères.',
    email: '{field} doit être une adresse e-mail valide.',
    empty: '{field} ne peut pas être vide.',
    invalid: "{field} n'est pas valide.",
    range: '{field} est hors de la plage autorisée.',
    unknown: "{field} n'est pas un champ attendu.",
  },
  es: {
    min: '{field} debe tener al menos {n} caracteres.',
    max: '{field} puede tener como máximo {n} caracteres.',
    email: '{field} debe ser una dirección de correo válida.',
    empty: '{field} no puede estar vacío.',
    invalid: '{field} no es válido.',
    range: '{field} está fuera del rango permitido.',
    unknown: '{field} no es un campo esperado.',
  },
  it: {
    min: '{field} deve contenere almeno {n} caratteri.',
    max: '{field} può contenere al massimo {n} caratteri.',
    email: '{field} deve essere un indirizzo email valido.',
    empty: '{field} non può essere vuoto.',
    invalid: '{field} non è valido.',
    range: "{field} è fuori dall'intervallo consentito.",
    unknown: '{field} non è un campo previsto.',
  },
  nl: {
    min: '{field} moet minstens {n} tekens bevatten.',
    max: '{field} mag maximaal {n} tekens bevatten.',
    email: '{field} moet een geldig e-mailadres zijn.',
    empty: '{field} mag niet leeg zijn.',
    invalid: '{field} is ongeldig.',
    range: '{field} valt buiten het toegestane bereik.',
    unknown: '{field} is geen verwacht veld.',
  },
  ar: {
    min: 'يجب أن يحتوي {field} على {n} أحرف على الأقل.',
    max: 'يمكن أن يحتوي {field} على {n} أحرف كحد أقصى.',
    email: 'يجب أن يكون {field} بريدًا إلكترونيًا صالحًا.',
    empty: 'لا يمكن ترك {field} فارغًا.',
    invalid: '{field} غير صالح.',
    range: '{field} خارج النطاق المسموح.',
    unknown: '{field} ليس حقلًا متوقعًا.',
  },
};

/** Field labels for API property names; missing ones fall back to a humanised name. */
const FIELDS: Record<string, Partial<Record<MessageLang, string>>> = {
  legalName: {
    tr: 'Ticari unvan',
    en: 'Legal name',
    de: 'Firmenname',
    fr: 'Raison sociale',
    es: 'Razón social',
    it: 'Ragione sociale',
    nl: 'Bedrijfsnaam',
    ar: 'الاسم التجاري',
  },
  taxNumber: {
    tr: 'Vergi / kayıt numarası',
    en: 'Tax / registration number',
    de: 'Steuer-/Registernummer',
    fr: "Numéro fiscal / d'enregistrement",
    es: 'Número fiscal / de registro',
    it: 'Partita IVA / numero di registro',
    nl: 'Btw-/registratienummer',
    ar: 'الرقم الضريبي / رقم التسجيل',
  },
  primaryLocation: {
    tr: 'Ana tesis',
    en: 'Main site',
    de: 'Hauptstandort',
    fr: 'Site principal',
    es: 'Instalación principal',
    it: 'Sede principale',
    nl: 'Hoofdlocatie',
    ar: 'المنشأة الرئيسية',
  },
  regulatoryRegion: {
    tr: 'Mevzuat bölgesi',
    en: 'Regulatory region',
    de: 'Regulierungsregion',
    fr: 'Région réglementaire',
    es: 'Región normativa',
    it: 'Regione normativa',
    nl: 'Regelgevingsregio',
    ar: 'المنطقة التنظيمية',
  },
  country: {
    tr: 'Ülke',
    en: 'Country',
    de: 'Land',
    fr: 'Pays',
    es: 'País',
    it: 'Paese',
    nl: 'Land',
    ar: 'الدولة',
  },
  timezone: {
    tr: 'Saat dilimi',
    en: 'Time zone',
    de: 'Zeitzone',
    fr: 'Fuseau horaire',
    es: 'Zona horaria',
    it: 'Fuso orario',
    nl: 'Tijdzone',
    ar: 'المنطقة الزمنية',
  },
  contactName: {
    tr: 'Uyum sorumlusu',
    en: 'Compliance contact',
    de: 'Compliance-Verantwortliche/r',
    fr: 'Responsable conformité',
    es: 'Responsable de cumplimiento',
    it: 'Responsabile conformità',
    nl: 'Compliance-verantwoordelijke',
    ar: 'مسؤول الامتثال',
  },
  contactEmail: {
    tr: 'Sorumlu e-posta',
    en: 'Contact email',
    de: 'Kontakt-E-Mail',
    fr: 'E-mail du responsable',
    es: 'Correo del responsable',
    it: 'Email del responsabile',
    nl: 'Contact-e-mail',
    ar: 'البريد الإلكتروني للمسؤول',
  },
  contactPhone: {
    tr: 'Sorumlu telefon',
    en: 'Contact phone',
    de: 'Kontakttelefon',
    fr: 'Téléphone du responsable',
    es: 'Teléfono del responsable',
    it: 'Telefono del responsabile',
    nl: 'Contacttelefoon',
    ar: 'هاتف المسؤول',
  },
  reportingYearStartMonth: {
    tr: 'Raporlama yılı başlangıcı',
    en: 'Reporting year start',
    de: 'Beginn des Berichtsjahres',
    fr: "Début de l'année de déclaration",
    es: 'Inicio del año de informe',
    it: "Inizio dell'anno di rendicontazione",
    nl: 'Begin van het rapportagejaar',
    ar: 'بداية سنة التقارير',
  },
  email: {
    tr: 'E-posta',
    en: 'Email',
    de: 'E-Mail',
    fr: 'E-mail',
    es: 'Correo',
    it: 'Email',
    nl: 'E-mail',
    ar: 'البريد الإلكتروني',
  },
  password: {
    tr: 'Şifre',
    en: 'Password',
    de: 'Passwort',
    fr: 'Mot de passe',
    es: 'Contraseña',
    it: 'Password',
    nl: 'Wachtwoord',
    ar: 'كلمة المرور',
  },
  name: {
    tr: 'Ad',
    en: 'Name',
    de: 'Name',
    fr: 'Nom',
    es: 'Nombre',
    it: 'Nome',
    nl: 'Naam',
    ar: 'الاسم',
  },
  displayName: {
    tr: 'Ad soyad',
    en: 'Full name',
    de: 'Name',
    fr: 'Nom complet',
    es: 'Nombre completo',
    it: 'Nome completo',
    nl: 'Volledige naam',
    ar: 'الاسم الكامل',
  },
  phone: {
    tr: 'Telefon',
    en: 'Phone',
    de: 'Telefon',
    fr: 'Téléphone',
    es: 'Teléfono',
    it: 'Telefono',
    nl: 'Telefoon',
    ar: 'الهاتف',
  },
  company: {
    tr: 'Şirket',
    en: 'Company',
    de: 'Unternehmen',
    fr: 'Entreprise',
    es: 'Empresa',
    it: 'Azienda',
    nl: 'Bedrijf',
    ar: 'الشركة',
  },
};

const PATTERNS: ReadonlyArray<readonly [RegExp, Rule]> = [
  [/^(?:\S+) must be longer than or equal to (\d+) characters$/, 'min'],
  [/^(?:\S+) must be shorter than or equal to (\d+) characters$/, 'max'],
  [/^(?:\S+) must be an email$/, 'email'],
  [/^(?:\S+) should not be empty$/, 'empty'],
  [/^(?:\S+) must not be (?:less|greater) than .+$/, 'range'],
  [/^(?:\S+) must be .+$/, 'invalid'],
  [/^property (?:\S+) should not exist$/, 'unknown'],
];

function fieldLabel(property: string, lang: MessageLang): string {
  const key = property.split('.').pop() ?? property;
  const known = FIELDS[key]?.[lang] ?? FIELDS[key]?.en;
  if (known) return known;
  const words = key.replace(/([a-z0-9])([A-Z])/g, '$1 $2').toLowerCase();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

function translateOne(text: string, lang: MessageLang): string | null {
  const property = text.startsWith('property ') ? text.split(' ')[1] : text.split(' ')[0];
  for (const [pattern, rule] of PATTERNS) {
    const match = pattern.exec(text);
    if (!match) continue;
    return TEMPLATES[lang][rule]
      .replace('{field}', fieldLabel(property, lang))
      .replace('{n}', match[1] ?? '');
  }
  return null;
}

export function localizeValidationMessage(message: string, lang: MessageLang): string {
  // MainAPI joins several class-validator messages with ", ".
  const parts = message
    .split(/, (?=(?:property )?[\w.[\]]+ (?:must|should) )/)
    .map((part) => part.trim())
    .filter(Boolean);
  const translated = parts.map((part) => translateOne(part, lang));
  if (translated.some((t) => t === null)) return message;
  return [...new Set(translated)].join(' ');
}

export function currentMessageLang(): MessageLang {
  const supported: MessageLang[] = ['tr', 'en', 'de', 'fr', 'es', 'it', 'nl', 'ar'];
  let lang: string | null = null;
  try {
    lang =
      typeof localStorage !== 'undefined' ? localStorage.getItem('odivon:preferred_lang') : null;
  } catch {
    lang = null;
  }
  if (!lang && typeof document !== 'undefined') lang = document.documentElement.lang;
  return supported.includes(lang as MessageLang) ? (lang as MessageLang) : 'tr';
}
