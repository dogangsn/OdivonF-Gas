/**
 * Turkish public-site copy. This object defines the shape every other
 * language must follow (see MarketingCopy). Keep wording honest: no feature
 * claims the product does not have.
 */
export const TR = {
  locale: 'tr-TR',
  ogLocale: 'tr_TR',
  layout: {
    skip: 'İçeriğe geç',
    mainMenu: 'Ana menü',
    homeAria: 'Odivon F-Gas ana sayfa',
    nav: {
      features: 'Özellikler',
      service: 'Servis firmaları',
      pricing: 'Fiyatlar',
      calculator: 'CO2e hesaplayıcı',
    },
    login: 'Giriş yap',
    signup: 'Ücretsiz hesap aç',
    signupShort: 'Hesap aç',
    menuToggle: 'Menüyü aç veya kapat',
    language: 'Dil',
    footerAbout:
      'Soğutma, klima ve ısı pompası ekipmanları için F-Gas uyum ve saha operasyon platformu. Ekipman, sızıntı kontrolü, gaz hareketi ve denetim kayıtları tek panelde.',
    footerProduct: 'Ürün',
    footerCompany: 'Kurumsal',
    privacy: 'Gizlilik ve KVKK',
    terms: 'Kullanım koşulları',
    rights: 'Tüm hakları saklıdır.',
  },
  cta: {
    title: 'F-Gas uyumunu bugün düzene sokun',
    body: 'İlk ekipmanınızı ekleyin, kontrol takviminiz dakikalar içinde hazır olsun. Kredi kartı gerekmez.',
    trial: '14 gün ücretsiz deneyin',
    demo: 'Demo isteyin',
    demoSubject: 'Odivon F-Gas demo talebi',
    pricing: 'Fiyatları görün',
  },
  faqTitle: 'Sık sorulan sorular',
  seo: {
    home: {
      title: 'F-Gas Takip Yazılımı | Sızıntı Kontrolü ve Denetim – Odivon',
      description:
        'Ekipman, gaz yükü, sızıntı kontrolleri ve teknisyen kayıtlarını tek panelde yönetin. CO2e ve kontrol periyodu otomatik. 14 gün ücretsiz deneyin.',
    },
    features: {
      title: 'F-Gas Uyum Özellikleri: Envanter, Kontrol, Gaz Defteri',
      description:
        'Ekipman envanteri, otomatik CO2e ve kontrol takvimi, gaz hareket defteri, teknisyen sertifikaları ve değişmez denetim izi.',
    },
    pricing: {
      title: 'F-Gas Yazılımı Fiyatları | Starter, Pro, Enterprise',
      description:
        '100 ekipmandan sınırsıza kadar F-Gas takip planları. Aylık veya yıllık ödeme, kurulum ücreti yok, 14 gün ücretsiz deneme.',
    },
    service: {
      title: 'Klima ve Soğutma Servis Firmaları için F-Gas Takibi',
      description:
        'Müşteri ve lokasyon bazında ekipman ve servis kayıtları, kontrol takvimi ve dışa aktarılabilir denetim paketi.',
    },
    calculator: {
      title: 'CO2 Eşdeğeri Hesaplama (F-Gas) – Ücretsiz Araç',
      description:
        'Gaz türünü ve kg miktarını girin; ton CO2e ve yasal sızıntı kontrol periyodunu anında görün. R-410A, R-32, R-404A GWP tablosu.',
    },
    breadcrumbHome: 'Ana sayfa',
    software:
      'F-Gas ekipman envanteri, sızıntı kontrol takvimi, gaz hareket defteri ve denetime hazır raporlama.',
  },
  everyMonths: (months: number) => `${months} ayda bir`,
  home: {
    badge: 'AB 2024/573 F-Gas Tüzüğü Madde 5 kuralları',
    h1Lead: 'F-Gas takip yazılımı:',
    h1Accent: 'denetime her gün hazır olun.',
    intro:
      'Soğutma ve klima ekipmanlarınızın gaz yükünü, sızıntı kontrol tarihlerini, gaz hareketlerini ve teknisyen sertifikalarını tek yerde tutun. Gaz türünü ve kilogramı girin; CO2 eşdeğeri, kontrol periyodu ve bir sonraki kontrol tarihi otomatik hesaplansın.',
    heroNotes: ['Kredi kartı gerekmez', 'Kurulum yok', 'Türkçe destek'],
    previewAria: 'Örnek kontrol takvimi',
    previewTitle: 'Kontrol takvimi',
    previewMeta: 'Arktik Soğutma · 3 lokasyon · 42 ekipman',
    previewOverdue: '2 gecikmiş',
    previewThisMonth: '5 bu ay',
    previewCaption: 'Örnek ekipman kontrol listesi',
    colEquipment: 'Ekipman',
    colGas: 'Gaz · CO2e',
    colNext: 'Sonraki kontrol',
    previewRows: [
      { name: 'Soğuk oda kompresörü', place: 'İstanbul Depo', due: '2 Kas 2026', state: 'Gecikti' },
      { name: 'VRF dış ünite', place: 'Ankara Şube', due: '21 Kas 2026', state: '7 gün kaldı' },
      {
        name: 'Market reyon dolabı',
        place: 'İzmir Mağaza',
        due: '9 Ara 2026',
        state: 'Planlandı',
      },
      { name: 'Isı pompası', place: 'İzmir Fabrika', due: '14 Mar 2027', state: 'Uygun' },
    ],
    previewNote: 'CO2e = kg × GWP. Periyot ve tarih, son kontrole göre otomatik hesaplanır.',
    trustAria: 'Güvence',
    trust: [
      { title: 'Tüzüğe göre hesap', body: 'GWP ve periyotlar AB 2024/573’e göre' },
      { title: 'Değiştirilemez kayıt', body: 'Her değişiklik kim ve ne zaman bilgisiyle' },
      { title: 'Şirketinize özel veri', body: 'Her firmanın verisi ayrı ve yetkiyle erişilir' },
      { title: 'Türkçe destek', body: 'info@odivon.com' },
    ],
    excelEyebrow: 'Neden Excel değil?',
    excelTitle: 'Tablo kayıt tutar. Odivon F-Gas takvimi sizin yerinize tutar.',
    excelCaption: 'Excel ile Odivon F-Gas karşılaştırması',
    colTask: 'İş',
    colExcel: 'Excel ve kâğıt form',
    comparison: [
      {
        task: 'CO2 eşdeğeri',
        excel: 'GWP değeri elle aranır, karışımlarda hata yapılır',
        odivon: 'Gaz türü ve kg’dan otomatik hesaplanır',
      },
      {
        task: 'Kontrol periyodu',
        excel: 'Eşikler her cihaz için ayrı yorumlanır',
        odivon: 'Madde 5 eşiklerine göre otomatik belirlenir',
      },
      {
        task: 'Sonraki kontrol tarihi',
        excel: 'Unutulur, gecikme denetimde ortaya çıkar',
        odivon: 'Son kontrolden hesaplanır, gecikenler listede öne çıkar',
      },
      {
        task: 'Kaçak sonrası takip',
        excel: 'Takip kontrolü ayrıca not edilmezse kaçar',
        odivon: 'Kaçak bulunduğunda takip tarihi ve aksiyon kaydı oluşur',
      },
      {
        task: 'Kim neyi değiştirdi?',
        excel: 'Dosya üzerine yazılır, geçmiş kaybolur',
        odivon: 'Her değişiklik denetim izine yazılır',
      },
    ],
    stepsEyebrow: 'Nasıl çalışır?',
    stepsTitle: 'Üç adımda kontrol takvimi',
    steps: [
      {
        title: 'Ekipmanı ekleyin',
        body: 'Ad, lokasyon, gaz türü ve kilogram. CO2 eşdeğeri ve kontrol periyodu kayıt anında hesaplanır.',
      },
      {
        title: 'Takvim kendiliğinden oluşsun',
        body: 'Son kontrol tarihinden bir sonraki kontrol planlanır; yaklaşan ve geciken kontroller öne çıkar.',
      },
      {
        title: 'Kontrolü kaydedin, denetime hazır olun',
        body: 'Teknisyen, sonuç ve kaçak bilgisini girin. Ekipman takvimi güncellenir, kayıt denetim paketine girer.',
      },
    ],
    modulesEyebrow: 'Modüller',
    modulesTitle: 'F-Gas uyumu için gereken kayıtlar tek yerde',
    modules: [
      {
        title: 'Ekipman envanteri',
        body: 'Cihaz, lokasyon, gaz türü, şarj miktarı, CO2 eşdeğeri, hermetiklik ve kaçak tespit sistemi bilgisi.',
      },
      {
        title: 'Sızıntı kontrol planı',
        body: 'Yasal periyoda göre takvim, sonuç, onarım ve takip kontrolü kaydı.',
      },
      {
        title: 'Gaz hareket defteri',
        body: 'Dolum, geri kazanım, transfer ve imha hareketleri kilogram bazında.',
      },
      {
        title: 'Teknisyen ve sertifika',
        body: 'Sertifika numarası, kategori ve geçerlilik tarihi.',
      },
      {
        title: 'Denetim paketi',
        body: 'Ekipman, kontrol, gaz hareketi ve teknisyen kayıtlarının dışa aktarımı.',
      },
      {
        title: 'Ekip ve yetkiler',
        body: 'Yönetici, teknisyen ve görüntüleyici rolleriyle ekibinizi davet edin.',
      },
    ],
    allFeatures: 'Tüm özellikleri inceleyin',
    thresholdEyebrow: 'Otomatik kontrol periyodu',
    thresholdTitle: 'Sızıntı kontrolü kaç ayda bir? Sistem sizin yerinize hesaplar.',
    thresholdBody:
      'Gaz türünü ve şarj miktarını girin. Odivon F-Gas, GWP değerinden ton CO2 eşdeğerini bulur, F-Gas Tüzüğü Madde 5’teki eşiklere göre kontrol periyodunu belirler ve son kontrolden bir sonraki tarihi planlar.',
    thresholdCta: 'Ücretsiz CO2e hesaplayıcı',
    thresholdCaption: 'CO2 eşdeğerine göre sızıntı kontrol periyotları',
    colAmount: 'Gaz miktarı (ton CO2e)',
    colPeriod: 'Kontrol periyodu',
    colLds: 'Kaçak tespit sistemi ile',
    andAbove: 've üzeri',
    thresholdNote:
      'Hermetik olarak kapalı ve 10 ton CO2e altındaki ekipmanlar periyodik kontrolden muaftır. Kaynak: AB 2024/573 Madde 5.',
    serviceEyebrow: 'Servis firmaları için',
    serviceTitle: 'Müşterilerinize denetim paketi sunun',
    serviceBody:
      'Klima ve soğutma servis firmaları her müşterinin ekipmanını, servis kaydını ve teknisyen sertifikasını düzenli tutar; denetim öncesi kayıtları tek pakette verir.',
    serviceLink: 'Servis firmaları için F-Gas takibi',
    businessEyebrow: 'İşletmeler için',
    businessTitle: 'Çok lokasyonlu tesislerde tam görünürlük',
    businessBody:
      'Market zincirleri, oteller, hastaneler, soğuk zincir depoları ve veri merkezleri tüm lokasyonların gaz yükünü, geciken kontrolleri ve açık aksiyonları tek ekranda görür.',
    businessLink: 'Planları karşılaştırın',
  },
  features: {
    eyebrow: 'Özellikler',
    title: 'F-Gas uyum özellikleri: envanterden denetim paketine',
    intro:
      'Odivon F-Gas, AB 2024/573 F-Gas Tüzüğü ve Florlu Sera Gazları Yönetmeliği’nin istediği kayıtları sahadan rapora kadar tek akışta toplar.',
    blocks: [
      {
        title: 'Ekipman envanteri ve otomatik CO2e',
        body: 'Her cihazı lokasyon, tip, üretici, seri numarası, gaz türü ve şarj miktarıyla kaydedin. Gaz ve kilogram girildiğinde ton CO2 eşdeğeri ve yasal kontrol periyodu otomatik hesaplanır.',
        points: [
          '40’tan fazla saf gaz ve karışım için güncel GWP değerleri',
          'Hermetik ekipman ve kaçak tespit sistemi kuralları',
          'Ekipman kodu, lokasyon ve sorumlu kişi ile arama',
        ],
        imageAlt: 'Ekipman envanteri ekranı: gaz türü, şarj miktarı ve sonraki kontrol tarihleri',
        stats: [] as { label: string; value: string }[],
      },
      {
        title: 'Sızıntı kontrol planı',
        body: 'Kontrolleri planlayın, sonucu ve kanıtı sahadan kaydedin. Sızıntı bulunursa onarım ve takip kontrolü tarihi açık aksiyon olarak izlenir.',
        points: [
          'Geciken ve yaklaşan kontroller için uyarı',
          'Sonuç: uygun, şartlı uygun, uygun değil',
          'Onarım sonrası takip kontrolü',
        ],
        imageAlt: 'Sızıntı kontrolleri listesi: kayıt, teknisyen, gaz, vade ve durum',
        stats: [],
      },
      {
        title: 'Gaz hareket defteri',
        body: 'Dolum, geri kazanım, transfer ve imha hareketlerini kilogram ve gaz türüyle kaydedin. Geri kazanılan gaz miktarı genel bakışta görünür.',
        points: [
          'Hareket türüne göre filtre',
          'Ekipman ve teknisyenle ilişkili kayıt',
          'Denetim için dışa aktarım',
        ],
        imageAlt: '',
        stats: [
          { label: 'Hareket türü', value: '4' },
          { label: 'Birim', value: 'kg' },
          { label: 'Bağlantı', value: 'Ekipman' },
          { label: 'Kayıt', value: 'Değişmez' },
        ],
      },
      {
        title: 'Teknisyen, denetim ve değişmez kayıt',
        body: 'Teknisyen sertifikalarını geçerlilik tarihiyle saklayın. Denetim paketini tek tıkla dışa aktarın. Her değişiklik denetim izine yazılır.',
        points: [
          'Sertifika süresi dolmadan uyarı',
          'Rol bazlı yetki: görüntüleyici, teknisyen, yönetici',
          'Türkçe arayüz ve Türkçe destek',
        ],
        imageAlt: '',
        stats: [
          { label: 'Roller', value: '3' },
          { label: 'Kullanıcı', value: 'Ekip' },
          { label: 'Denetim izi', value: '%100' },
          { label: 'Kurulum', value: 'Yok' },
        ],
      },
    ],
  },
  service: {
    eyebrow: 'Klima ve soğutma servis firmaları',
    title: 'Servis firmaları için F-Gas takip programı',
    intro:
      'Müşterilerinizin ekipman kayıtlarını, periyodik sızıntı kontrollerini ve gaz hareketlerini tek panelden yönetin. Denetim öncesi kayıtları tek pakette dışa aktarın, servisinizi sözleşmeye bağlayın.',
    benefits: [
      {
        title: 'Müşteri bazında düzen',
        body: 'Müşteri ve lokasyon adıyla kaydedilen ekipmanlar, servis geçmişiyle birlikte. Kim, neyi, ne zaman yaptı belli.',
      },
      {
        title: 'Kontrol tarihi kaçmaz',
        body: 'Yasal periyoda göre yaklaşan ve geciken kontrol listesi. Ekibinizin haftalık iş planı hazır.',
      },
      {
        title: 'Hizmetinize değer katın',
        body: 'Müşterinize F-Gas denetim paketi verin. Rapor, bakım sözleşmesini yenilemenin en güçlü gerekçesi olur.',
      },
    ],
    stepsTitle: 'Nasıl çalışır?',
    steps: [
      { title: 'Hesap açın', body: 'Firmanızı kaydedin, teknisyenlerinizi rolleriyle davet edin.' },
      {
        title: 'Ekipmanları girin',
        body: 'Gaz türü ve kg girin; CO2e ve kontrol periyodu otomatik hesaplanır.',
      },
      {
        title: 'Sahada kaydedin',
        body: 'Kontrol sonucunu, gaz hareketini ve kanıtı telefondan girin.',
      },
      { title: 'Raporu verin', body: 'Denetim paketini dışa aktarın ve müşterinizle paylaşın.' },
    ],
    ctaTitle: 'Müşterilerinize denetime hazır servis sunun',
    ctaBody:
      '14 gün boyunca tüm özellikleri ücretsiz kullanın. Ekibinizi davet edin, ilk müşterinizin ekipmanlarını bugün kaydedin.',
  },
  pricing: {
    eyebrow: 'Fiyatlar',
    title: 'F-Gas yazılımı fiyatları',
    intro:
      'Ekipman ve kullanıcı sayınıza göre bir plan seçin. Tüm planlarda 14 gün ücretsiz deneme var, kurulum ücreti yok.',
    cycleAria: 'Ödeme dönemi',
    monthly: 'Aylık',
    yearly: 'Yıllık',
    popular: 'En çok tercih edilen',
    perMonth: 'ay',
    perYear: 'yıl',
    loading: 'Fiyat yükleniyor…',
    noPrice: 'Fiyat için hesap açın',
    trial: '14 gün ücretsiz deneyin',
    plans: [
      {
        description: 'Küçük ekipler ve tek tesis için temel uyum yönetimi.',
        features: ['100 ekipman', '2.500 operasyon kaydı', '3 kullanıcı', 'Değişmez denetim izi'],
      },
      {
        description: 'Servis firmaları ve çok tesisli operasyonlar için.',
        features: [
          '1.000 ekipman',
          '25.000 operasyon kaydı',
          '15 kullanıcı',
          'Gelişmiş rapor ve dışa aktarım',
        ],
      },
      {
        description: 'Kurumsal yönetişim, ölçek ve öncelikli destek.',
        features: [
          'Sınırsız ekipman',
          'Sınırsız operasyon kaydı',
          'Sınırsız kullanıcı',
          'Öncelikli destek',
        ],
      },
    ],
  },
  calculator: {
    eyebrow: 'Ücretsiz araç',
    title: 'CO2 eşdeğeri hesaplama ve sızıntı kontrol periyodu',
    intro:
      'Gaz türünü ve şarj miktarını girin. Ton CO2 eşdeğerini ve F-Gas Tüzüğü’ne göre sızıntı kontrolünü kaç ayda bir yapmanız gerektiğini anında görün.',
    gas: 'Soğutucu gaz',
    charge: 'Şarj miktarı (kg)',
    properties: 'Ekipman özellikleri',
    hermetic: 'Hermetik olarak kapalı ve etiketli',
    detection: 'Kaçak tespit sistemi kurulu',
    result: 'Sonuç',
    gwp: 'GWP',
    tonnes: 'Ton CO2e',
    leakCheck: 'Sızıntı kontrolü',
    noInterval: 'Periyodik kontrol zorunlu değil',
    noteRule: 'AB 2024/573 Madde 5 eşiklerine göre hesaplandı.',
    noteHermetic:
      'Hermetik ve etiketli ekipmanlarda 10 ton CO2e altına periyodik kontrol gerekmez.',
    noteBelow: 'Ekipman 5 ton CO2e altında. Kayıt ve bakım yükümlülükleri yine de geçerlidir.',
    cta: 'Tüm ekipmanlarınızı otomatik takip edin',
    tableTitle: 'Yaygın soğutucu gazların GWP değerleri',
    tableIntro:
      'AB 2024/573 Ek I esaslı 100 yıllık GWP değerleri. 5 ton CO2e eşiğine ulaşan şarj miktarı, periyodik sızıntı kontrolünün başladığı miktardır.',
    colGas: 'Gaz',
    col5: '5 ton CO2e eşiği (kg)',
    col50: '50 ton CO2e eşiği (kg)',
  },
  faq: {
    home: [
      {
        q: 'F-Gas takip yazılımı ne işe yarar?',
        a: 'Florlu sera gazı içeren soğutma, klima ve ısı pompası ekipmanlarının envanterini, sızıntı kontrol tarihlerini, gaz dolum ve geri kazanım hareketlerini ve teknisyen sertifikalarını tek yerde tutar. Denetimde istenen kayıtları hazır hale getirir.',
      },
      {
        q: 'Sızıntı kontrolü kaç ayda bir yapılmalı?',
        a: 'AB 2024/573 sayılı F-Gas Tüzüğü Madde 5’e göre periyot ekipmandaki gazın ton CO2 eşdeğerine bağlıdır: 5 ton ve üzeri için 12 ayda, 50 ton ve üzeri için 6 ayda, 500 ton ve üzeri için 3 ayda bir. Kaçak tespit sistemi varsa süreler iki katına çıkar.',
      },
      {
        q: 'CO2 eşdeğerini kendim hesaplamam gerekiyor mu?',
        a: 'Hayır. Gaz türünü ve şarj miktarını kilogram olarak girdiğinizde Odivon F-Gas, GWP değeriyle ton CO2 eşdeğerini ve yasal kontrol periyodunu otomatik hesaplar.',
      },
      {
        q: 'Servis firmaları müşterileri adına kullanabilir mi?',
        a: 'Evet. Ekipmanları müşteri ve lokasyon adıyla kaydedebilir, her servis kaydını teknisyen bilgisiyle saklayabilir, denetim paketini dışa aktarabilirsiniz.',
      },
      {
        q: 'Verilerim nerede ve nasıl saklanıyor?',
        a: 'Her firma kendi izole alanında çalışır. Tüm değişiklikler kim, ne zaman bilgisiyle değiştirilemez denetim izine yazılır. Kişisel veriler KVKK ve GDPR kapsamında işlenir.',
      },
      {
        q: 'Ücretsiz deneyebilir miyim?',
        a: 'Evet. Hesap açtığınızda 14 gün boyunca tüm özellikleri ücretsiz kullanırsınız. Kredi kartı gerekmez.',
      },
    ],
    service: [
      {
        q: 'Birden fazla müşterinin ekipmanını ayrı tutabilir miyim?',
        a: 'Evet. Her ekipman lokasyon bilgisiyle kaydedilir; müşteriyi lokasyon adında belirterek listeleri ve kontrolleri müşteriye göre arayabilirsiniz.',
      },
      {
        q: 'Teknisyenlerim sahadan kayıt girebilir mi?',
        a: 'Evet. Teknisyen rolündeki kullanıcılar tarayıcıdan, telefondan veya tabletten kontrol sonucu, gaz hareketi ve not girebilir. Silme ve onay yetkisi yöneticide kalır.',
      },
      {
        q: 'Müşterime nasıl rapor veririm?',
        a: 'Denetim modülünden müşteri veya ekipman bazlı paketi dışa aktarırsınız. Paket ekipman listesini, kontrol geçmişini, gaz hareketlerini ve teknisyen sertifikalarını içerir.',
      },
    ],
    pricing: [
      {
        q: 'Deneme süresi sonunda ne olur?',
        a: '14 günlük deneme bittiğinde verileriniz korunur. Bir plan seçtiğinizde kaldığınız yerden devam edersiniz.',
      },
      {
        q: 'Planımı sonradan değiştirebilir miyim?',
        a: 'Evet. Ekipman veya kullanıcı sayınız arttığında Abonelik ekranından üst plana geçebilirsiniz.',
      },
      {
        q: 'Ödeme nasıl yapılıyor?',
        a: 'Ödemeler iyzico güvencesiyle kredi kartı veya banka kartı ile aylık ya da yıllık alınır.',
      },
    ],
    calculator: [
      {
        q: 'CO2 eşdeğeri nasıl hesaplanır?',
        a: 'Ton CO2 eşdeğeri = gaz miktarı (kg) × GWP ÷ 1000. Örneğin 10 kg R-410A için 10 × 2256 ÷ 1000 = 22,56 ton CO2e.',
      },
      {
        q: 'Karışım gazların GWP değeri nasıl bulunur?',
        a: 'Karışımı oluşturan her gazın GWP değeri kütle oranıyla çarpılıp toplanır. Örneğin R-410A, yarı yarıya R-32 (771) ve R-125 (3740) içerir ve GWP değeri 2256’dır.',
      },
      {
        q: 'Hangi GWP değerleri kullanılıyor?',
        a: 'Hesaplayıcı, AB 2024/573 sayılı F-Gas Tüzüğü Ek I’deki 100 yıllık GWP değerlerini kullanır. Resmi beyan öncesinde değerleri güncel mevzuattan kontrol edin.',
      },
    ],
  },
};

export type MarketingCopy = typeof TR;
