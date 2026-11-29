import { registerLocaleData } from '@angular/common';
import localeEs from '@angular/common/locales/es';
import type { MarketingCopy } from './copy-tr';

registerLocaleData(localeEs, 'es-ES');

export const ES: MarketingCopy = {
  locale: 'es-ES',
  ogLocale: 'es_ES',
  layout: {
    skip: 'Saltar al contenido',
    mainMenu: 'Menú principal',
    homeAria: 'Inicio de Odivon F-Gas',
    nav: {
      features: 'Funcionalidades',
      service: 'Empresas de mantenimiento',
      pricing: 'Precios',
      calculator: 'Calculadora CO2e',
    },
    login: 'Iniciar sesión',
    signup: 'Crear una cuenta gratis',
    signupShort: 'Registrarse',
    menuToggle: 'Abrir o cerrar el menú',
    language: 'Idioma',
    footerAbout:
      'Plataforma de cumplimiento F-Gas y operaciones de campo para equipos de refrigeración, climatización y bombas de calor. Equipos, controles de fugas, movimientos de gas y registros de auditoría en un solo lugar.',
    footerProduct: 'Producto',
    footerCompany: 'Empresa',
    privacy: 'Privacidad (en turco)',
    terms: 'Condiciones de uso (en turco)',
    rights: 'Todos los derechos reservados.',
  },
  cta: {
    title: 'Ponga en orden su cumplimiento F-Gas hoy mismo',
    body: 'Añada su primer equipo y su calendario de controles estará listo en minutos. Sin tarjeta de crédito.',
    trial: 'Pruébelo gratis 14 días',
    demo: 'Solicitar una demo',
    demoSubject: 'Solicitud de demo de Odivon F-Gas',
    pricing: 'Ver precios',
  },
  faqTitle: 'Preguntas frecuentes',
  seo: {
    home: {
      title: 'Software F-Gas | Control de fugas y registros – Odivon',
      description:
        'Gestione equipos, cargas de refrigerante, controles de fugas y técnicos en un solo lugar. CO2e y periodicidad calculados automáticamente. Prueba gratuita de 14 días.',
    },
    features: {
      title: 'Funcionalidades F-Gas: inventario, controles, registro de gases',
      description:
        'Inventario de equipos, CO2e y calendario de controles automáticos, registro de movimientos de refrigerante, certificados de técnicos y registro de auditoría inalterable.',
    },
    pricing: {
      title: 'Precios del software F-Gas | Starter, Pro, Enterprise',
      description:
        'Planes F-Gas desde 100 equipos hasta ilimitados. Pago mensual o anual, sin coste de alta, prueba gratuita de 14 días.',
    },
    service: {
      title: 'Gestión F-Gas para empresas de refrigeración y climatización',
      description:
        'Registros de equipos y servicios por cliente y ubicación, calendario de controles y paquete de auditoría exportable.',
    },
    calculator: {
      title: 'Calculadora de CO2 equivalente (F-Gas) – herramienta gratuita',
      description:
        'Introduzca el refrigerante y la carga en kg: toneladas de CO2e y periodicidad legal del control de fugas al instante. Tabla de PCA para R-410A, R-32, R-404A y más.',
    },
    breadcrumbHome: 'Inicio',
    software:
      'Inventario de equipos F-Gas, calendario de controles de fugas, registro de refrigerantes e informes listos para auditoría.',
  },
  everyMonths: (months: number) => `Cada ${months} meses`,
  home: {
    badge: 'Reglas del artículo 5 del Reglamento F-Gas (UE) 2024/573',
    h1Lead: 'Software F-Gas:',
    h1Accent: 'listos para la inspección cada día.',
    intro:
      'Reúna en un solo lugar las cargas de refrigerante, las fechas de control de fugas, los movimientos de gas y los certificados de los técnicos de todos sus equipos de frío y climatización. Introduzca el refrigerante y los kilos: el CO2 equivalente, la periodicidad y la fecha del próximo control se calculan solos.',
    heroNotes: ['Sin tarjeta de crédito', 'Nada que instalar', 'Soporte por correo'],
    previewAria: 'Ejemplo de calendario de controles',
    previewTitle: 'Calendario de controles',
    previewMeta: 'Arktik Frío · 3 ubicaciones · 42 equipos',
    previewOverdue: '2 vencidos',
    previewThisMonth: '5 este mes',
    previewCaption: 'Ejemplo de lista de controles de equipos',
    colEquipment: 'Equipo',
    colGas: 'Gas · CO2e',
    colNext: 'Próximo control',
    previewRows: [
      {
        name: 'Compresor de cámara frigorífica',
        place: 'Almacén Estambul',
        due: '2 nov 2026',
        state: 'Vencido',
      },
      {
        name: 'Unidad exterior VRF',
        place: 'Sucursal Ankara',
        due: '21 nov 2026',
        state: 'Faltan 7 días',
      },
      {
        name: 'Mueble frigorífico',
        place: 'Tienda Esmirna',
        due: '9 dic 2026',
        state: 'Planificado',
      },
      { name: 'Bomba de calor', place: 'Fábrica Esmirna', due: '14 mar 2027', state: 'Conforme' },
    ],
    previewNote: 'CO2e = kg × PCA. Periodicidad y fecha calculadas a partir del último control.',
    trustAria: 'Garantías',
    trust: [
      { title: 'Cálculo según el Reglamento', body: 'PCA y periodicidades según UE 2024/573' },
      { title: 'Registro inalterable', body: 'Cada cambio con quién y cuándo' },
      { title: 'Sus datos son suyos', body: 'Datos aislados por empresa, acceso por roles' },
      { title: 'Soporte por correo', body: 'info@odivon.com' },
    ],
    excelEyebrow: '¿Por qué no Excel?',
    excelTitle: 'Una hoja de cálculo guarda filas. Odivon F-Gas lleva el calendario por usted.',
    excelCaption: 'Comparativa entre Excel y Odivon F-Gas',
    colTask: 'Tarea',
    colExcel: 'Excel y formularios en papel',
    comparison: [
      {
        task: 'CO2 equivalente',
        excel: 'PCA buscado a mano, errores con las mezclas',
        odivon: 'Calculado a partir del refrigerante y los kg',
      },
      {
        task: 'Periodicidad del control',
        excel: 'Umbrales interpretados equipo por equipo',
        odivon: 'Fijada automáticamente según los umbrales del artículo 5',
      },
      {
        task: 'Fecha del próximo control',
        excel: 'Se olvida y el retraso aparece en la inspección',
        odivon: 'Calculada desde el último control, los vencidos primero',
      },
      {
        task: 'Seguimiento tras una fuga',
        excel: 'Se pierde si no se anota aparte',
        odivon: 'Al detectar una fuga se crean fecha de seguimiento y acción',
      },
      {
        task: '¿Quién cambió qué?',
        excel: 'El archivo se sobrescribe y se pierde el historial',
        odivon: 'Cada cambio queda en el registro de auditoría',
      },
    ],
    stepsEyebrow: 'Cómo funciona',
    stepsTitle: 'Calendario de controles en tres pasos',
    steps: [
      {
        title: 'Añada el equipo',
        body: 'Nombre, ubicación, refrigerante y kilos. El CO2 equivalente y la periodicidad se calculan al guardar.',
      },
      {
        title: 'El calendario se crea solo',
        body: 'El próximo control se planifica desde el último; los próximos y vencidos aparecen primero.',
      },
      {
        title: 'Registre el control y esté listo para la inspección',
        body: 'Introduzca técnico, resultado y posible fuga. El calendario se actualiza y el registro entra en el paquete de auditoría.',
      },
    ],
    modulesEyebrow: 'Módulos',
    modulesTitle: 'Todos los registros que exige la normativa F-Gas en un solo lugar',
    modules: [
      {
        title: 'Inventario de equipos',
        body: 'Equipo, ubicación, refrigerante, carga, CO2 equivalente, sellado hermético y sistema de detección de fugas.',
      },
      {
        title: 'Plan de control de fugas',
        body: 'Calendario según la periodicidad legal, con resultado, reparación y control de seguimiento.',
      },
      {
        title: 'Registro de movimientos de refrigerante',
        body: 'Carga, recuperación, transferencia y eliminación en kilos.',
      },
      {
        title: 'Técnicos y certificados',
        body: 'Número de certificado, categoría y fecha de validez.',
      },
      {
        title: 'Paquete de auditoría',
        body: 'Exportación de equipos, controles, movimientos de gas y técnicos.',
      },
      {
        title: 'Equipo y permisos',
        body: 'Invite a su equipo como administradores, técnicos o lectores.',
      },
    ],
    allFeatures: 'Ver todas las funcionalidades',
    thresholdEyebrow: 'Periodicidad automática',
    thresholdTitle: '¿Cada cuánto hay que controlar las fugas? El sistema lo calcula.',
    thresholdBody:
      'Introduzca el refrigerante y la carga. Odivon F-Gas obtiene las toneladas de CO2 equivalente a partir del PCA, fija la periodicidad según los umbrales del artículo 5 del Reglamento F-Gas y planifica la siguiente fecha desde el último control.',
    thresholdCta: 'Calculadora CO2e gratuita',
    thresholdCaption: 'Periodicidad del control de fugas según el CO2 equivalente',
    colAmount: 'Carga (t CO2e)',
    colPeriod: 'Periodicidad',
    colLds: 'Con sistema de detección',
    andAbove: 'o más',
    thresholdNote:
      'Los equipos sellados herméticamente por debajo de 10 t CO2e están exentos del control periódico. Fuente: UE 2024/573, artículo 5.',
    serviceEyebrow: 'Para empresas de mantenimiento',
    serviceTitle: 'Entregue a sus clientes un paquete de auditoría',
    serviceBody:
      'Las empresas de refrigeración y climatización mantienen en orden los equipos, servicios y certificados de técnicos de cada cliente y entregan todos los registros en un solo paquete antes de una inspección.',
    serviceLink: 'Gestión F-Gas para empresas de mantenimiento',
    businessEyebrow: 'Para titulares de instalaciones',
    businessTitle: 'Visibilidad completa en todas sus ubicaciones',
    businessBody:
      'Cadenas de supermercados, hoteles, hospitales, almacenes frigoríficos y centros de datos ven las cargas de refrigerante, los controles vencidos y las acciones abiertas de todas sus ubicaciones en una sola pantalla.',
    businessLink: 'Comparar planes',
  },
  features: {
    eyebrow: 'Funcionalidades',
    title: 'Funcionalidades de cumplimiento F-Gas: del inventario al paquete de auditoría',
    intro:
      'Odivon F-Gas reúne en un solo flujo, del campo al informe, los registros que exige el Reglamento F-Gas (UE) 2024/573.',
    blocks: [
      {
        title: 'Inventario de equipos y CO2e automático',
        body: 'Registre cada equipo con ubicación, tipo, fabricante, número de serie, refrigerante y carga. Al introducir el gas y los kilos, las toneladas de CO2 equivalente y la periodicidad legal se calculan automáticamente.',
        points: [
          'Valores de PCA actualizados para más de 40 gases puros y mezclas',
          'Reglas para equipos herméticos y sistemas de detección de fugas',
          'Búsqueda por código, ubicación y responsable',
        ],
        imageAlt: 'Pantalla de inventario: refrigerante, carga y fechas de los próximos controles',
        stats: [],
      },
      {
        title: 'Plan de control de fugas',
        body: 'Planifique los controles y registre el resultado y las evidencias en campo. Si se detecta una fuga, la reparación y la fecha del control de seguimiento se siguen como acción abierta.',
        points: [
          'Avisos de controles vencidos y próximos',
          'Resultado: conforme, conforme con condiciones, no conforme',
          'Control de seguimiento tras la reparación',
        ],
        imageAlt: 'Lista de controles de fugas: registro, técnico, gas, vencimiento y estado',
        stats: [],
      },
      {
        title: 'Registro de movimientos de refrigerante',
        body: 'Registre cargas, recuperaciones, transferencias y eliminaciones con kilos y tipo de gas. La cantidad recuperada aparece en la vista general.',
        points: [
          'Filtro por tipo de movimiento',
          'Vinculado a equipo y técnico',
          'Exportación para inspecciones',
        ],
        imageAlt: '',
        stats: [
          { label: 'Tipos de movimiento', value: '4' },
          { label: 'Unidad', value: 'kg' },
          { label: 'Vinculado a', value: 'Equipo' },
          { label: 'Registro', value: 'Inalterable' },
        ],
      },
      {
        title: 'Técnicos, auditoría y registro inalterable',
        body: 'Guarde los certificados de los técnicos con su fecha de validez. Exporte el paquete de auditoría con un clic. Cada cambio queda en el registro de auditoría.',
        points: [
          'Aviso antes de que caduque un certificado',
          'Permisos por rol: lector, técnico, administrador',
          'Interfaz multilingüe, soporte por correo',
        ],
        imageAlt: '',
        stats: [
          { label: 'Roles', value: '3' },
          { label: 'Usuarios', value: 'Equipo' },
          { label: 'Auditoría', value: '100 %' },
          { label: 'Instalación', value: 'Ninguna' },
        ],
      },
    ],
  },
  service: {
    eyebrow: 'Empresas de refrigeración y climatización',
    title: 'Software de gestión F-Gas para empresas de mantenimiento',
    intro:
      'Gestione desde un solo panel los equipos de sus clientes, los controles periódicos de fugas y los movimientos de refrigerante. Exporte todos los registros en un paquete antes de una inspección y vincule su servicio a un contrato.',
    benefits: [
      {
        title: 'Organizado por cliente',
        body: 'Equipos registrados por cliente y ubicación, con su historial de servicio. Quién hizo qué, y cuándo, siempre está claro.',
      },
      {
        title: 'Ninguna fecha se escapa',
        body: 'Lista de controles próximos y vencidos según la periodicidad legal. El plan semanal de su equipo está listo.',
      },
      {
        title: 'Aporte valor a su servicio',
        body: 'Entregue a su cliente un paquete de auditoría F-Gas. El informe se convierte en el mejor argumento para renovar el contrato de mantenimiento.',
      },
    ],
    stepsTitle: 'Cómo funciona',
    steps: [
      { title: 'Abra una cuenta', body: 'Registre su empresa e invite a sus técnicos con su rol.' },
      {
        title: 'Introduzca los equipos',
        body: 'Introduzca el refrigerante y los kg; el CO2e y la periodicidad se calculan automáticamente.',
      },
      {
        title: 'Registre en campo',
        body: 'Introduzca el resultado del control, el movimiento de gas y las evidencias desde el móvil.',
      },
      {
        title: 'Entregue el informe',
        body: 'Exporte el paquete de auditoría y compártalo con su cliente.',
      },
    ],
    ctaTitle: 'Ofrezca a sus clientes un servicio listo para la inspección',
    ctaBody:
      'Use todas las funcionalidades gratis durante 14 días. Invite a su equipo y registre hoy los equipos de su primer cliente.',
  },
  pricing: {
    eyebrow: 'Precios',
    title: 'Precios del software F-Gas',
    intro:
      'Elija un plan según el número de equipos y usuarios. Todos los planes incluyen 14 días de prueba gratuita y sin coste de alta.',
    cycleAria: 'Periodo de facturación',
    monthly: 'Mensual',
    yearly: 'Anual',
    popular: 'El más elegido',
    perMonth: 'mes',
    perYear: 'año',
    loading: 'Cargando precio…',
    noPrice: 'Abra una cuenta para ver el precio',
    trial: 'Pruébelo gratis 14 días',
    plans: [
      {
        description:
          'Gestión básica del cumplimiento para equipos pequeños y una sola instalación.',
        features: [
          '100 equipos',
          '2500 operaciones',
          '3 usuarios',
          'Registro de auditoría inalterable',
        ],
      },
      {
        description: 'Para empresas de mantenimiento y operaciones con varias ubicaciones.',
        features: [
          '1000 equipos',
          '25 000 operaciones',
          '15 usuarios',
          'Informes y exportación avanzados',
        ],
      },
      {
        description: 'Gobernanza corporativa, escala y soporte prioritario.',
        features: [
          'Equipos ilimitados',
          'Operaciones ilimitadas',
          'Usuarios ilimitados',
          'Soporte prioritario',
        ],
      },
    ],
  },
  calculator: {
    eyebrow: 'Herramienta gratuita',
    title: 'Cálculo del CO2 equivalente y periodicidad del control de fugas',
    intro:
      'Introduzca el refrigerante y la carga. Vea al instante las toneladas de CO2 equivalente y cada cuánto exige el Reglamento F-Gas el control de fugas.',
    gas: 'Refrigerante',
    charge: 'Carga (kg)',
    properties: 'Características del equipo',
    hermetic: 'Sellado herméticamente y etiquetado',
    detection: 'Sistema de detección de fugas instalado',
    result: 'Resultado',
    gwp: 'PCA',
    tonnes: 'Toneladas CO2e',
    leakCheck: 'Control de fugas',
    noInterval: 'No se exige control periódico',
    noteRule: 'Calculado según los umbrales del artículo 5 del Reglamento UE 2024/573.',
    noteHermetic:
      'Los equipos herméticos y etiquetados por debajo de 10 t CO2e no necesitan control periódico.',
    noteBelow:
      'El equipo está por debajo de 5 t CO2e. Las obligaciones de registro y mantenimiento siguen vigentes.',
    cta: 'Gestione todos sus equipos automáticamente',
    tableTitle: 'Valores de PCA de los refrigerantes más comunes',
    tableIntro:
      'Valores de PCA a 100 años según el anexo I del Reglamento UE 2024/573. La carga que alcanza 5 t CO2e es a partir de la cual empiezan los controles periódicos de fugas.',
    colGas: 'Refrigerante',
    col5: 'Umbral 5 t CO2e (kg)',
    col50: 'Umbral 50 t CO2e (kg)',
  },
  faq: {
    home: [
      {
        q: '¿Para qué sirve un software de gestión F-Gas?',
        a: 'Reúne en un solo lugar el inventario de equipos de refrigeración, climatización y bombas de calor con gases fluorados de efecto invernadero, las fechas de control de fugas, las cargas y recuperaciones de gas y los certificados de los técnicos, para que los registros que pide una inspección estén listos.',
      },
      {
        q: '¿Cada cuánto es obligatorio el control de fugas?',
        a: 'Según el artículo 5 del Reglamento F-Gas (UE) 2024/573, la periodicidad depende de las toneladas de CO2 equivalente del equipo: cada 12 meses desde 5 t, cada 6 meses desde 50 t y cada 3 meses desde 500 t. Con un sistema de detección de fugas los intervalos se duplican.',
      },
      {
        q: '¿Tengo que calcular yo el CO2 equivalente?',
        a: 'No. Al introducir el refrigerante y la carga en kilos, Odivon F-Gas calcula las toneladas de CO2 equivalente a partir del PCA y fija automáticamente la periodicidad legal.',
      },
      {
        q: '¿Pueden usarlo las empresas de mantenimiento para sus clientes?',
        a: 'Sí. Puede registrar los equipos por cliente y ubicación, guardar cada servicio con los datos del técnico y exportar el paquete de auditoría.',
      },
      {
        q: '¿Dónde y cómo se guardan mis datos?',
        a: 'Cada empresa trabaja en su propio espacio aislado. Cada cambio se escribe, con autor y fecha, en un registro de auditoría inalterable. Los datos personales se tratan conforme al RGPD y a la ley turca KVKK.',
      },
      {
        q: '¿Puedo probarlo gratis?',
        a: 'Sí. Al abrir una cuenta usa todas las funcionalidades gratis durante 14 días. Sin tarjeta de crédito.',
      },
    ],
    service: [
      {
        q: '¿Puedo separar los equipos de varios clientes?',
        a: 'Sí. Cada equipo se registra con su ubicación; si incluye el cliente en el nombre de la ubicación, puede filtrar listas y controles por cliente.',
      },
      {
        q: '¿Mis técnicos pueden registrar datos en campo?',
        a: 'Sí. Los usuarios con rol de técnico introducen resultados de control, movimientos de gas y notas desde el navegador, el móvil o la tableta. Los permisos de borrado y aprobación quedan en manos de los administradores.',
      },
      {
        q: '¿Cómo entrego un informe a mi cliente?',
        a: 'Exporte desde el módulo de auditoría un paquete por cliente o por equipo. Incluye la lista de equipos, el historial de controles, los movimientos de gas y los certificados de los técnicos.',
      },
    ],
    pricing: [
      {
        q: '¿Qué pasa al terminar la prueba?',
        a: 'Al terminar los 14 días de prueba sus datos se conservan. Elija un plan y siga donde lo dejó.',
      },
      {
        q: '¿Puedo cambiar de plan más adelante?',
        a: 'Sí. Cuando aumenten los equipos o usuarios, pase a un plan superior desde la pantalla Suscripción.',
      },
      {
        q: '¿Cómo se paga?',
        a: 'El pago es mensual o anual con tarjeta de crédito o débito, protegido por iyzico. Los precios están en liras turcas (TRY).',
      },
    ],
    calculator: [
      {
        q: '¿Cómo se calcula el CO2 equivalente?',
        a: 'Toneladas de CO2 equivalente = carga (kg) × PCA ÷ 1000. Por ejemplo, 10 kg de R-410A dan 10 × 2256 ÷ 1000 = 22,56 t CO2e.',
      },
      {
        q: '¿Cómo se obtiene el PCA de una mezcla?',
        a: 'El PCA de cada componente se multiplica por su fracción en masa y los resultados se suman. Por ejemplo, el R-410A es mitad R-32 (771) y mitad R-125 (3740), con un PCA de 2256.',
      },
      {
        q: '¿Qué valores de PCA se usan?',
        a: 'La calculadora usa los valores de PCA a 100 años del anexo I del Reglamento F-Gas (UE) 2024/573. Compruebe los valores en la normativa vigente antes de una declaración oficial.',
      },
    ],
  },
};
