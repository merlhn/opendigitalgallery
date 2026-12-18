// Locale dictionaries + pure helpers. No "use client" here so this module is
// safe to import from both Server Components (e.g. generateMetadata) and the
// client provider in settings.tsx. The client-facing LocaleProvider / useT /
// useLocale live in settings.tsx and read from these dictionaries.

export const LOCALES = ["tr"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "tr";

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

const tr = {
  // Sidebar
  uploadsHeading: "Kitaplık",
  odgPickerButton: "Open Digital Gallery",
  odgPickerButtonHint: "Posterlerimizden birini kullan",
  odgPickerShort: "Galeri",
  odgPickerTitle: "Open Digital Gallery",
  odgPickerSubtitle: "Posterlerimizden istediğini kütüphanene ekle",
  odgPickerAdd: "Ekle",
  odgPickerAdded: "Eklendi",
  odgPickerSearch: "Poster ya da sanatçı ara",
  odgPickerAllCategories: "Tümü",
  odgPickerNoResults: "Bu aramaya uyan poster yok.",
  done: "Tamam",
  close: "Kapat",
  libraryDropzoneFormats: "JPG, PNG, WebP; en fazla 25 MB",
  libraryDropzoneOr: "veya",
  libraryDropzoneDropImages: "Görselleri sürükle,",
  libraryDropzoneBrowse: "yüklemek için tıkla",
  libraryDropzoneDragOver: "Yüklemek için bırak",
  libraryFileTypeError: "Bu dosya türü desteklenmiyor",
  libraryFileSizeError: "Dosya çok büyük",
  libraryUploadingLabel: "Yükleniyor",
  libraryOf: "/",
  dragImageHint: "Görseli tuvale sürükleyip bırak",
  dragHintLabel: "Sürükle",
  removeFromUploads: "Yüklenenlerden kaldır",
  renameUpload: "Yeniden adlandır",
  renameUploadTitle: "Görseli yeniden adlandır",
  renameUploadLabel: "Ad",
  save: "Kaydet",

  // Upload source modal / empty-state options
  fromComputer: "Görsel yükle",

  // Confirm remove upload
  removeUploadTitle: "Görseli kaldır",
  removeUploadDesc1: " yüklenenlerden kaldırılacak. Bu işlem geri alınamaz.",
  cancel: "Vazgeç",
  remove: "Kaldır",

  // Canvas
  showMeasurements: "Ölçüleri göster",
  hideMeasurements: "Ölçüleri gizle",
  editWall: "Duvarı düzenle",

  // Wall edit modal
  editWallTitle: "Duvar ayarları",
  editWallColor: "Duvar rengi",
  editWallColorWhite: "Beyaz",
  editWallColorCustom: "Özel",
  editWallSize: "Boyut",
  editWallWidthLabel: "Genişlik",
  editWallHeightLabel: "Yükseklik",
  scaleExplanation1: "Ölçek çubuğunun ekrandaki uzunluğu, duvarın gerçek",
  scaleExplanation2: " ölçüsüne karşılık gelir.",
  scaleExplanation3: " → Ekranda 1 cm, gerçekte",
  scaleExplanation4: "cm'e eşittir.",
  scaleExplanation3In: " → Ekranda 1 inç, gerçekte",
  scaleExplanation4In: "inç'e eşittir.",
  scaleExplanation3Ft: " → Ekranda 1 ft, gerçekte",
  scaleExplanation4Ft: "ft'ye eşittir.",

  // Confirm clear modal
  clearWallTitle: "Duvarı temizle",
  clearWallDesc1: "Duvardaki",
  clearWallDesc2: " görsel silinecek. Bu işlem geri alınamaz.",
  clear: "Temizle",

  // Properties panel
  imageEditorHeading: "Duvar Editörü",
  propsPrintQualityLabel: "BASKI KALİTESİ",
  propsSizeLabel: "BOYUT",
  propsOuterTotal: "Toplam (çerçeveyle)",
  propsPositionLabel: "KONUM",
  propsFrameLabel: "ÇERÇEVE",
  propsRotate: "Döndür",
  propsFlip: "Çevir",
  propsNoFrame: "Çerçeve yok",
  propsFrameNote: "Mağazadaki 1 cm ahşap çerçeveler.",
  propsRotateTooltip: "90° döndürmek için tıkla. Ters yön için shift'i basılı tut.",
  propsFlipTooltip: "Yatay çevir",
  propsAspectLink: "En-boy oranını kilitle",
  editorPresetTitle: "Bir düzen seç",
  editorPresetSubtitle: "İstediğin zaman değiştir",
  presetSingle: "Seçki",
  presetSideBySide: "Yan yana",
  presetStack: "Üst üste",
  presetGrid: "Izgara",
  presetTriptych: "Üçleme",
  presetAsymmetric: "Asimetrik",
  editorDesignTitle: "Bir düzen tasarla",
  editorDesignSubtitle: "Tek çerçeveyle başla, sonra düzenini büyüt.",
  orAddEmptyFrame: "Boş çerçeve ekle",
  emptyFrameLabel: "Boş çerçeve",
  imageFallback: "Görsel",
  delete: "Sil",
  addFrame: "Görsele çerçeve ekle",

  // Print quality
  dpiQualityGood: "Yakından bile net (≤50 cm)",
  dpiQualityWall: "Duvar mesafesinde net (1–2 m)",
  dpiQualityWarn: "Yalnızca uzaktan kabul edilebilir (3+ m)",
  dpiQualityBad: "Yetersiz · pikseller görünür",
  dpiUnknown: "DPI bilinmiyor: görselin kaynak boyutu belli değil",

  // Share
  exportPdf: "PDF İndir",
  exportFrames: "çerçeve",
  selectedCountLabel: "seçili",
  shareImported: "Paylaşılan tasarım yüklendi.",
  viewingShared: "Paylaşılan bir tasarımı görüntülüyorsun; yalnızca okunur.",
  startNewDesign: "Yeni tasarıma başla",

  // Landing — header
  landingHeaderCta: "Tam ekran aç",
  landingNavWallDesigner: "Duvar Tasarlayıcı",
  landingNavPosters: "Mağaza",
  navGifts: "Hediye",
  navTheme: "Tema",
  navColor: "Renk",
  navCustom: "Özel Üretim",
  navBusiness: "İşletmeler",
  navPhotoPrint: "Fotoğraf Baskı",
  searchOpen: "Ara",
  searchPlaceholder: "Poster, kategori ya da renk ara",
  searchClose: "Aramayı kapat",
  searchSuggested: "Öne çıkanlar",
  searchResults: "{n} sonuç",
  searchNone: "“{q}” için sonuç bulunamadı.",
  searchNoneBody: "Başka bir kelime dene ya da tüm posterlere göz at.",
  searchAll: "Tüm posterler",
  accountOpen: "Hesap",
  accountSoon: "Hesap yakında",
  cartOpen: "Sepet",
  cartTitle: "Sepetin",
  cartClose: "Sepeti kapat",
  cartEmpty: "Sepetin boş.",
  cartEmptyBody: "Beğendiğin posterleri sepete ekle; hepsini tek mesajla sipariş et.",
  cartBrowse: "Posterleri keşfet",
  cartRemove: "Sepetten çıkar",
  cartDecrease: "Adedi azalt",
  cartIncrease: "Adedi artır",
  cartTypeDigital: "Dijital",
  cartTypePrint: "Baskı",
  cartTypeFramed: "Çerçeveli",
  cartItemCount: "{n} ürün",
  cartNote: "Siparişini WhatsApp'tan alıyoruz; ödeme ve teslim bilgisini sana oradan iletiyoruz.",
  cartTotal: "Toplam",
  cartOrder: "WhatsApp ile sipariş ver",
  cartSeeOnWall: "Duvarında gör",
  cartAdd: "Sepete ekle",
  cartAdded: "Sepete eklendi",

  // Landing — hero headline
  landingHeroTitle: "Poster ve çerçeveli tablo: film afişleri, ünlü tablolar ve sanat baskıları",
  heroTitle: "Yaşam alanın için yaratıcı tasarımlar",
  heroBody: "Ünlü tablolardan film afişlerine, duvarlarını sevdiğin eserlerle yenile.",
  heroCtaCollection: "Koleksiyonu keşfet",
  heroCta: "Alışverişe başla",

  // Landing — marketing hero

  // Landing — one-line tagline
  landingHeroTagline: "Duvarının ölçüsünü gir, posterleri ya da kendi görsellerini gerçek ölçüde yerleştir, çerçeve rengini seç. Düzeni ölçüleriyle PDF olarak indir; ücretsiz, kayıt yok.",
  landingToolTitle: "Duvarını tasarla.",

  // Landing — print your photo
  landingPhotoTitle: "Fotoğraf baskı",
  landingPhotoSubtitle: "Kendi fotoğrafın, beyaz paspartulu derin çerçevede: 25 × 25 ya da 21 × 30 cm, siyah ya da beyaz.",
  landingPhotoEyebrow: "Fotoğraf baskı",
  landingPhotoCardTitle: "Yükle, kadrajını ayarla, sipariş ver",
  landingPhotoCardBody: "Fotoğrafını yükle ve çerçevede nasıl duracağını 3D önizlemede gör. Baskıya uygun olup olmadığını yükler yüklemez gösteririz.",
  landingPhotoPoint1: "25 × 25 ya da 21 × 30 cm derin çerçeve",
  landingPhotoPoint2: "Siyah ya da beyaz çerçeve, beyaz paspartu dahil",
  landingPhotoPoint3: "Siparişini WhatsApp üzerinden ilet",
  landingPhotoCta: "Fotoğrafını yükle",

  // Landing — custom request
  landingCustomTitle: "Özel üretim",
  landingCustomSubtitle: "Fotoğrafını, çizimini ya da tasarımını gönder; 21 × 30'dan 60 × 90 cm'ye poster ya da çerçeveli tablo olarak basalım.",
  landingCustomEyebrow: "Kişiye özel",
  landingCustomCardTitle: "İsteğin ne olursa olsun",
  landingCustomCardBody: "Boyut, adet, malzeme ya da tasarım; isteğini olduğu gibi anlat. İnceleyip seçenekleri ve fiyat teklifini sana iletelim.",
  landingCustomPoint1: "Fotoğraf, illüstrasyon, logo, tipografi ya da yepyeni bir tasarım",
  landingCustomPoint2: "Tek bir parçadan bütün bir duvara",
  landingCustomPoint3: "Teklifini WhatsApp üzerinden iletiriz",
  landingCustomCta: "Özel üretim iste",

  // Landing — how it works
  landingHowHeading: "Nasıl çalışır?",
  landingHowPosterStep1Title: "Posterini seç",
  landingHowPosterStep1Desc: "Koleksiyonlara göz at; sinema, müzik, şehir ve sanat seçkilerinden duvarına yakışanı bul.",
  landingHowPosterStep2Title: "Duvarında dene",
  landingHowPosterStep2Desc: "Boyutları ve yerleşimi gerçek ölçekte karşılaştır, duvarına en çok yakışanı bul.",
  landingHowPosterStep3Title: "Sipariş ver",
  landingHowPosterStep3Desc: "Boyutu ve çerçeve rengini seç, sepete ekle; sepet siparişini tek WhatsApp mesajı olarak hazırlar.",

  // Landing — stats band
  landingStatsTitle: "Beş boyut, dört ahşap çerçeve, 300 gram mat kâğıt.",
  landingValueCuratedTitle: "Fiyat boyutun yanında",
  landingValueCuratedDesc: "Her posterin sayfasında hangi boylarda basıldığı ve her boyun fiyatı yazar; baskı 790 TL'den, çerçeveli tablo 1.790 TL'den başlar. Bir boy yalnızca o boyda net basılıyorsa listededir.",
  landingValueTryTitle: "Parlamayan baskı, kırılmayan panel",
  landingValueTryDesc: "Baskı 300\u00a0gram mat kuşe kâğıda; pencere karşısındaki duvarda bile ışığı yansıtmaz. Çerçeveli tabloda cam yerine kırılmayan koruma paneli ve arkada askı aparatı var.",
  landingValueOrderTitle: "Sipariş WhatsApp'tan",
  landingValueOrderDesc: "Sepetteki ürünler tek mesaj olarak hazırlanır; ödeme ve teslim bilgisini aynı sohbette alırsın. Boy ya da çerçeve rengine karar veremezsen duvarının fotoğrafını at, birlikte seçelim.",
  landingBannerTitle: "Film afişinden ünlü tabloya, 13 kategori.",
  landingBannerBody: "Parasite'ten Nighthawks'a, Bauhaus'tan Hokusai'ye; hepsi baskı, çerçeveli tablo ya da dijital dosya olarak.",

  // Landing — posters banner

  // FAQ
  faqTitle: "Sıkça sorulan sorular",
  faqFreeQ: "Duvar tasarlayıcı ücretli mi?",
  faqFreeA: "Hayır. Duvar tasarlayıcı tamamen ücretsizdir ve kayıt ya da hesap gerektirmez.",
  faqImagesQ: "Kendi görsellerimi de deneyebilir miyim?",
  faqImagesA: "Evet. Kendi fotoğraflarını yükleyip posterlerle birlikte duvarında deneyebilirsin. Görsellerin tarayıcında kalır, sunucularımıza yüklenmez.",
  faqOrderQ: "Nasıl sipariş verebilirim?",
  faqOrderA: "Posterin sayfasında türü (dijital, baskı ya da çerçeveli), boyutu ve çerçeve rengini seç, sepete ekle. Sepetteki “WhatsApp ile sipariş ver” düğmesi siparişini mesaj olarak hazırlar; ödeme ve teslimat bilgisini aynı sohbette iletiriz.",
  faqDeliveryQ: "Dijital poster nasıl teslim ediliyor?",
  faqDeliveryA: "Dijital posterler yüksek çözünürlüklü dosya olarak e-postana gönderilir; dilediğin boyutta kişisel kullanım için bastırabilirsin.",
  faqPrintQ: "Baskılı ve çerçeveli poster var mı?",
  faqPrintA: "Evet. Ürün sayfasında Baskı ya da Çerçeveli'yi ve boyutu seç, sepete ekle ve siparişini WhatsApp'tan tamamla. Her boyutun fiyatı ürün sayfasında yazar; baskın siparişe özel hazırlanır.",
  faqSizeQ: "Hangi boyutu seçmeliyim?",
  faqSizeA: "Posteri ücretsiz duvar tasarlayıcıda duvarının gerçek ölçüsüne yerleştir; farklı boyutları yan yana deneyip duvarına en uygun olanı seç.",

  landingHowTitle: "Posterini seç, duvarında dene, siparişini ver.",

  // Landing — audiences
  carouselPrev: "Önceki",
  carouselNext: "Sonraki",
  landingCollectionsTitle: "Koleksiyonları keşfet",
  landingCollectionsSubtitle: "Film afişi, ünlü tablo, soyut sanat, tipografi: 13 kategori.",
  landingCollectionsCta: "Koleksiyonu incele",

  // Landing — footer CTA

  // Landing — posters teaser section
  landingPostersViewAll: "Tüm posterleri keşfet",
  landingReviewsTitle: "Müşterilerimiz ne diyor?",
  landingReviewsSubtitle: "Posterlerimizi duvarına asanların Google’daki yorumları.",
  landingReviewsCount: "yorum",
  landingReviewsOnGoogle: "Google’da",
  landingReviewsAll: "Tüm yorumları Google’da gör",
  landingReviewsSource: "Google yorumu",

  // Viewport gate
  mobileBlockTitle: "Duvar Tasarlayıcı mobilde kullanılamıyor",
  mobileBlockBody: "Lütfen bunu bir tablet, dizüstü ya da masaüstünde aç. Tuval ve araç çubukları telefon ekranının sunduğundan daha fazla yer ister.",
  mobileBlockBack: "Ana sayfaya dön",
  mobileBlockHandoffBody: "Tasarlayıcı tablet, dizüstü ya da masaüstü ekranı ister. Bağlantıyı kopyalayıp bilgisayarında aç; seçtiğin posterler duvarda hazır olacak.",
  mobileBlockCopy: "Bağlantıyı kopyala",
  mobileBlockCopied: "Bağlantı kopyalandı",

  // Footer — secondary banner

  // Footer — band
  footerHeadline: "Asmadan önce duvarında gör.",
  footerBandTitle: "Duvarını birlikte tasarlayalım.",
  footerBandBody: "Kanepe ya da yatağının ölçüsünü gir, posterleri gerçek ölçüde yerleştir; kararsız kalırsan WhatsApp'tan sor, birlikte seçelim.",
  footerBandRating: "Google'da {score} puan · {count} değerlendirme",
  footerBandCtaDesigner: "Duvar tasarlayıcıyı dene",
  footerBandCtaPosters: "Posterleri keşfet",
  footerCtaNote: "Posteri seç, ücretsiz duvar tasarlayıcıda duvarının ölçüsüyle dene, sonra sipariş ver.",
  footerProductsHeading: "Ürünler",
  footerBusinessHeading: "İşletmeler için",
  footerPrivacyChoices: "Gizlilik tercihlerin",
  footerLegalHeading: "Yasal",
  footerLanguageLabel: "Dil",
  footerLanguageSoon: "Yakında",
  footerCollectionsHeading: "Koleksiyonlar",
  footerCtaButton: "Posterleri keşfet",

  // Posters hub (Phase 1 surface)
  postersHubEyebrow: "Posterler",
  postersHubTitle: "Poster ve çerçeveli tablolar",
  postersHubIntro: "Film afişlerinden ünlü tablolara bütün posterler burada; baskı ya da çerçeveli tablo olarak duvarına uyanı bul.",
  postersHubCta: "Posterleri keşfet",
  postersHubCategoriesSubtitle: "Film afişi, ünlü tablo, soyut sanat, tipografi: 13 kategori.",
  postersHubPosterCount: "poster",
  postersHubAllTitle: "Tüm posterler",
  postersHubAllSubtitle: "Renge, boyuta ve yöne göre filtrele; fiyat her boyun yanında yazar.",
  postersBreadcrumbHome: "Ana Sayfa",
  postersBreadcrumbPosters: "Mağaza",

  // Posters listing — filter module
  postersFilterButton: "Filtrele",
  postersFilterTitle: "Filtreler",
  postersFilterColorSection: "Renk Filtresi",
  postersFilterOrientSection: "Yön",
  postersFilterPortrait: "Dikey",
  postersFilterLandscape: "Yatay",
  postersFilterApply: "Uygula",
  postersFilterClear: "Temizle",
  postersFilterClose: "Kapat",
  postersFilterCountSuffix: "Ürün Listelendi",
  postersSortFeatured: "Önerilenler",
  postersSortNewest: "Yeni Gelenler",
  postersSortAZ: "İsim A → Z",
  postersSortZA: "İsim Z → A",
  postersFilterColorRed: "Kırmızı",
  postersFilterColorOrange: "Turuncu",
  postersFilterColorYellow: "Sarı",
  postersFilterColorGreen: "Yeşil",
  postersFilterColorBlue: "Mavi",
  postersFilterColorPurple: "Mor",
  postersFilterColorPink: "Pembe",
  postersFilterColorWhite: "Beyaz",
  postersFilterColorNeutral: "Krem",
  postersFilterColorBlack: "Siyah",
  postersFilterEmpty: "Bu renkte henüz poster yok.",

  // Posters — categories
  postersCategoryEyebrow: "Kategori",
  postersHubCategoriesTitle: "Kategoriye göre gez",
  postersRecommendTitle: "Bu kategoriden daha fazlası",
  postersViewAll: "Tümünü gör",
  postersCatFilmPosters: "Film Posterleri",
  postersCatMusic: "Müzik & Caz",
  postersCatSports: "Spor",
  postersCatCitiesTravel: "Şehir & Seyahat",
  postersCatAbstractArt: "Soyut Sanat",
  postersCatIllustration: "İllüstrasyon",
  postersCatFamousPaintings: "Ünlü Tablolar",
  postersCatPopArt: "Pop Art & Sokak Sanatı",
  postersCatFoodDrink: "Yeme & İçme",
  postersCatVintageAds: "Vintage Reklamlar",
  postersCatBotanicalNature: "Botanik & Doğa",
  postersCatCulture: "Kültür & Toplum",
  postersCatTypography: "Tipografi",
  postersCatFilmPostersDesc: "Sinemanın galeri duvarı baskıları: festival ve yeniden gösterim afişleri.",
  postersCatMusicDesc:
    "Caz festivali ve konser afişleri: Montreux, Lincoln Center ve dahası, galeri duvarı baskısı olarak.",
  postersCatSportsDesc:
    "Grafik spor afişleri: Olimpiyat, Dünya Kupası ve tenis sanatı duvarın için.",
  postersCatCitiesTravelDesc:
    "Şehir sahneleri ve seyahat afişleri: Londra, Manhattan ve deniz kıyısı manzaraları, mürekkep ve suluboyayla.",
  postersCatAbstractArtDesc:
    "Soyut ve somut sanat baskıları: Miró, Max Bill ve modern renk etütleri duvarın için.",
  postersCatIllustrationDesc:
    "İllüstrasyon sahneleri: kuş bakışı keyif anları ve editoryal sanat, galeri duvarı baskısı olarak.",
  postersCatFamousPaintingsDesc:
    "Sanat tarihinin ünlü tabloları: Van Gogh, Vermeer, Munch ve Hopper, poster ve çerçeveli baskı olarak.",
  postersCatPopArtDesc:
    "Pop art ve sokak sanatı baskıları: Andy Warhol, Keith Haring ve Basquiat duvarın için.",
  postersCatFoodDrinkDesc:
    "Mutfak ve bar duvarları için: kahve, kokteyl ve bistro afişleri.",
  postersCatVintageAdsDesc:
    "Yüzyıl dönümünün reklam afişleri: Cappiello, Chéret, Toulouse-Lautrec ve Penfield.",
  postersCatBotanicalNatureDesc:
    "Botanik ve doğa tarihi baskıları: Audubon'un kuşları, tropik bitkiler ve William Morris desenleri.",
  postersCatCultureDesc: "Kültür ve toplum afişleri: anmalar, hareketler ve dönemin grafik tasarımı.",
  postersCatTypographyDesc:
    "Tipografik baskılar: duvardaki bir cümle, poster olarak kurgulanmış.",
};

const dictionaries: Record<Locale, Record<keyof typeof tr, string>> = {
  tr,
};

export type TranslationKey = keyof typeof tr;

export function getTranslator(locale: Locale) {
  const dict = dictionaries[locale] ?? dictionaries[DEFAULT_LOCALE];
  return (key: TranslationKey) => dict[key];
}

// The site is Turkish-only and served unprefixed at the root. The internal
// [lang] route segment is always "tr"; proxy.ts rewrites "/x" onto "/tr/x".
// Kept as a helper so call sites stay locale-agnostic.
export function localePath(_locale: Locale, path: string): string {
  return path;
}
