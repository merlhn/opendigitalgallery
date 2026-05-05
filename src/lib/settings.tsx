"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Lang = "tr" | "en";

type Settings = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: TranslationKey) => string;
};

const SettingsContext = createContext<Settings | null>(null);

const translations = {
  // Header
  appTitle: { tr: "Duvarını gerçek ölçekte tasarla", en: "Design your wall at real scale" },
  appSubtitle: {
    tr: "Görsellerini yükle, gerçek duvar ölçeğinde yerleştir, baskıdan önce en iyi boyutu seç.",
    en: "Upload images, place them at real wall scale, pick the best size before printing.",
  },

  // Sidebar
  uploadsHeading: { tr: "Görseller", en: "Images" },
  dragImageHint: {
    tr: "Görseli duvara sürükle bırak",
    en: "Drag and drop image to canvas",
  },
  panelDropTitle: {
    tr: "Duvarını tasarlamaya başla",
    en: "Start designing your wall",
  },
  panelDropSubtitle: {
    tr: "Buraya görsel ekle ya da bilgisayardan sürükle bırak",
    en: "Add an image here or drag and drop one from your computer",
  },
  dragHintLabel: { tr: "Sürükle", en: "Drag" },
  uploadButton: { tr: "Yeni görsel yükle", en: "Upload new image" },
  emptyUploads: { tr: "Görsel yükle", en: "Upload image" },
  removeFromUploads: { tr: "Yüklemelerden kaldır", en: "Remove from uploads" },
  renameUpload: { tr: "Yeniden adlandır", en: "Rename" },
  renameUploadTitle: { tr: "Görseli yeniden adlandır", en: "Rename image" },
  renameUploadLabel: { tr: "İsim", en: "Name" },
  save: { tr: "Kaydet", en: "Save" },

  // Upload source modal
  uploadModalTitle: { tr: "Görsel yükle", en: "Upload image" },
  fromComputer: { tr: "Bilgisayardan yükle", en: "Upload from computer" },
  fromInstagram: { tr: "Instagram'dan yükle", en: "Upload from Instagram" },
  fromGooglePhotos: { tr: "Google Photos'tan yükle", en: "Upload from Google Photos" },
  comingSoon: { tr: "Yakında", en: "Coming soon" },

  // Confirm remove upload
  removeUploadTitle: { tr: "Görseli kaldır", en: "Remove image" },
  removeUploadDesc1: { tr: " görseli yüklemelerden kaldırılacak. Bu işlem geri alınamaz.", en: " will be removed from uploads. This action cannot be undone." },
  cancel: { tr: "İptal", en: "Cancel" },
  remove: { tr: "Kaldır", en: "Remove" },

  // Canvas
  showMeasurements: { tr: "Ölçüleri göster", en: "Show measurements" },
  hideMeasurements: { tr: "Ölçüleri gizle", en: "Hide measurements" },
  addImage: { tr: "Görsel ekle", en: "Add image" },
  clearWall: { tr: "Duvarı temizle", en: "Clear wall" },
  newUpload: { tr: "Yeni görsel yükle", en: "Upload new image" },
  scaleExplanation1: { tr: "Ölçek çubuğu ekrandaki uzunluğuyla duvardaki gerçek", en: "The scale bar's on-screen length corresponds to the wall's real" },
  scaleExplanation2: { tr: "'ye karşılık gelir.", en: "." },
  scaleExplanation3: { tr: " → ekrandaki 1 cm, gerçek duvarda", en: " → 1 cm on screen equals" },
  scaleExplanation4: { tr: "cm.", en: "cm in real life." },

  // Confirm clear modal
  clearWallTitle: { tr: "Duvarı temizle", en: "Clear wall" },
  clearWallDesc1: { tr: "Duvardaki", en: "The" },
  clearWallDesc2: { tr: " görsel silinecek. Bu işlem geri alınamaz.", en: " images on the wall will be deleted. This action cannot be undone." },
  clear: { tr: "Temizle", en: "Clear" },

  // Properties panel
  noSelection: { tr: "Seçili öğe yok", en: "No selection" },
  noSelectionDesc: { tr: "Çerçevesini ve boyutunu düzenlemek için duvardaki bir öğeye tıklayın.", en: "Click an item on the wall to edit its frame and size." },
  imageHeading: { tr: "Görsel", en: "Image" },
  imageFallback: { tr: "Görsel", en: "Image" },
  delete: { tr: "Sil", en: "Delete" },
  widthCm: { tr: "Genişlik (cm)", en: "Width (cm)" },
  heightCm: { tr: "Yükseklik (cm)", en: "Height (cm)" },
  aspectLockedTitle: { tr: "Oran kilitli — kaldır", en: "Aspect locked — unlock" },
  aspectUnlockedTitle: { tr: "Oran serbest — kilitle", en: "Aspect free — lock" },
  addFrame: { tr: "Çerçeve ekle", en: "Add frame" },
  frameHeading: { tr: "Çerçeve", en: "Frame" },
  removeFrame: { tr: "Çerçeveyi kaldır", en: "Remove frame" },
  frameColor: { tr: "Çerçeve rengi", en: "Frame color" },
  frameMaterial: { tr: "Çerçeve malzemesi", en: "Frame material" },
  wood: { tr: "Ahşap", en: "Wood" },
  frameWidth: { tr: "Çerçeve genişliği", en: "Frame width" },
  matting: { tr: "Paspartu", en: "Mat" },
  matWhite: { tr: "Beyaz", en: "White" },
  matNone: { tr: "Yok", en: "None" },
  matWidth: { tr: "Paspartu genişliği", en: "Mat width" },

  // Print quality — moved from the old upload-details modal so the user
  // can see effective DPI live as they resize the placed item.
  printQualityHeading: { tr: "Baskı kalitesi", en: "Print quality" },
  effectiveDpi: { tr: "Etkin DPI", en: "Effective DPI" },
  dpiQualityGood: {
    tr: "Yakından bakılsa bile net (≤50 cm)",
    en: "Sharp even up close (≤50 cm)",
  },
  dpiQualityWall: {
    tr: "Duvar mesafesinde net (1–2 m)",
    en: "Sharp at wall distance (1–2 m)",
  },
  dpiQualityWarn: {
    tr: "Sadece uzaktan kabul edilebilir (3+ m)",
    en: "Acceptable only from far away (3+ m)",
  },
  dpiQualityBad: {
    tr: "Yetersiz · pikseller fark edilir",
    en: "Insufficient · pixels visible",
  },
  dpiUnknown: {
    tr: "Görsel bilgisi olmadığı için DPI hesaplanamıyor",
    en: "DPI unavailable — image source size not known",
  },

  // Lang labels
  langTurkish: { tr: "Türkçe", en: "Turkish" },
  langEnglish: { tr: "İngilizce", en: "English" },
  selectLanguage: { tr: "Dil Seç", en: "Select Language" },

  // Share
  share: { tr: "Paylaş", en: "Share" },
  shareTitle: { tr: "Tasarımı paylaş", en: "Share design" },
  shareDesc: {
    tr: "Bu link tasarımının tüm bilgisini içerir — alıcı kişi linki açtığında aynı duvarı sadece görüntüleyebilir, düzenleyemez.",
    en: "This link contains the full design — the recipient can only view the wall, not edit it.",
  },
  shareEmpty: { tr: "Paylaşmak için önce duvara bir görsel ekle.", en: "Add an image to the wall before sharing." },
  sharePreparing: { tr: "Hazırlanıyor…", en: "Preparing…" },
  shareCopy: { tr: "Linki kopyala", en: "Copy link" },
  shareCopied: { tr: "Kopyalandı!", en: "Copied!" },
  shareNative: { tr: "Paylaş", en: "Share" },
  shareSizeWarning: {
    tr: "Bu link biraz uzun — bazı sohbet uygulamalarında kesilebilir. Daha az/küçük görselle daha kısa olur.",
    en: "This link is fairly long — some chat apps may truncate it. Fewer / smaller images make it shorter.",
  },
  shareLinkLength: { tr: "Link uzunluğu", en: "Link length" },
  shareImported: { tr: "Paylaşılan tasarım yüklendi.", en: "Shared design loaded." },
  viewingShared: {
    tr: "Paylaşılan bir tasarımı görüntülüyorsun — bu tasarım salt okunurdur.",
    en: "You're viewing a shared design — read-only.",
  },
  startNewDesign: { tr: "Yeni tasarım başlat", en: "Start new design" },

  // Landing — header
  landingHeaderCta: { tr: "Tam Ekran Aç", en: "Open Full Screen" },
  landingNavHome: { tr: "Ana Sayfa", en: "Home" },
  landingNavPosters: { tr: "Posterler", en: "Posters" },
  landingNavCurations: { tr: "Koleksiyonlar", en: "Curations" },
  landingNavWallDesigner: { tr: "Duvar Tasarımcısı", en: "Wall Designer" },
  landingNavSignIn: { tr: "Giriş yap", en: "Sign in" },
  landingNavSignUp: { tr: "Kayıt ol", en: "Sign up" },

  // Landing — hero headline
  landingHeroTitle: { tr: "Duvarınızı Tasarlayın", en: "Design Your Wall" },

  // Landing — marketing hero (sits above the tool)
  // Same English copy in both locales — matches the footer brand line.
  landingPreHeroEyebrow: {
    tr: "A visual playground for your wall",
    en: "A visual playground for your wall",
  },
  landingPreHeroTitle1: { tr: "Önce burada düzenle.", en: "Curate here first." },
  landingPreHeroTitle2: { tr: "Sonra duvara as.", en: "Hang it later." },
  landingPreHeroSubtitle: {
    tr: "Görselini yükle, gerçek duvar ölçeğinde yerleştir, çerçevele ve duvar kompozisyonunu oluştur.",
    en: "Upload image, place images at real wall scale, frame them, and create your wall composition.",
  },
  landingPreHeroPrimary: { tr: "Tasarlamaya başla", en: "Start designing" },
  landingPreHeroSecondary: { tr: "Aşağıdan dene", en: "Try it below" },

  // Landing — one-line tagline shown next to the headline.
  landingHeroTagline: {
    tr: "Görselini yükle, yerleştir ve boyutlandır, sonra çerçevele — duvardaki tüm kompozisyonu gör.",
    en: "Upload your image, place and resize it, then frame it — and see the full composition on your wall.",
  },

  // Landing — how it works
  landingHowTitle: {
    tr: "Baskı almadan önce mutlaka deneyin.",
    en: "Always try it before you print.",
  },
  landingHowStep1Title: { tr: "Yükle", en: "Upload" },
  landingHowStep1Desc: {
    tr: "Bilgisayardan görsellerini sürükle, yükle. Hiçbir şey sunucuya gitmez — her şey tarayıcında kalır.",
    en: "Drop your images straight from your computer. Nothing leaves your browser.",
  },
  landingHowStep2Title: { tr: "Yerleştir", en: "Place" },
  landingHowStep2Desc: {
    tr: "Gerçek duvar ölçeğinde, santimetre hassasiyetinde diz. Akıllı kılavuzlar hizalamayı kendi yapar.",
    en: "Lay them out at real wall scale, down to the centimeter. Smart guides handle alignment.",
  },
  landingHowStep3Title: { tr: "Çerçevele", en: "Frame" },
  landingHowStep3Desc: {
    tr: "Çerçeve rengini, kalınlığını ve paspartuyu seç. Baskıdan önce duvarda nasıl görüneceğini gör.",
    en: "Pick frame color, thickness and mat. See it on the wall before you commit to print.",
  },

  // Landing — features
  landingFeaturesEyebrow: { tr: "Neden", en: "Why" },
  landingFeaturesTitle: {
    tr: "Duvarlarınızı tasarlamanın hızlı ve basit yolu.",
    en: "The fast, simple way to design your walls.",
  },
  landingFeatureScaleTitle: { tr: "Gerçek ölçek", en: "Real scale" },
  landingFeatureScaleDesc: {
    tr: "Ekrandaki 1 cm, duvardaki kaç cm’ye karşılık geliyor — ölçek çubuğu sürekli gösterir.",
    en: "1 cm on screen always corresponds to a known number of cm on your wall — the scale bar shows you live.",
  },
  landingFeatureFrameTitle: { tr: "Tam özelleştirilebilir çerçeve", en: "Fully custom framing" },
  landingFeatureFrameDesc: {
    tr: "Her görsel için çerçeve rengi, genişliği ve paspartu — tek tek ayarla, anında gör.",
    en: "Frame color, thickness and mat — set per image, see the result instantly.",
  },
  landingFeatureShareTitle: { tr: "Tek linkle paylaşım", en: "One-link sharing" },
  landingFeatureShareDesc: {
    tr: "Tüm tasarım URL’nin içine sığar. Sunucu yok, hesap yok. Linki gönder, karşı taraf aynı duvarı görür.",
    en: "The full design fits inside the URL. No server, no account. Send the link — the other side sees the same wall.",
  },

  // Landing — audiences
  landingAudienceHomeTitle: { tr: "Ev dekorasyonu yapanlar", en: "Home decorators" },
  landingAudienceHomeDesc: {
    tr: "Salonun boş duvarına 4 tane çerçeve almadan önce ‘bu boyut burada nasıl durur’u test et. Yan yana hangi çerçeve uyuyor — para harcamadan dene.",
    en: "Before buying four frames for that empty living-room wall, test how the size will actually feel. Which frames sit well next to each other — try it without spending.",
  },
  landingAudienceProTitle: { tr: "Sanatçı & fotoğrafçı", en: "The artist & photographer" },
  landingAudienceProDesc: {
    tr: "Müşteriye ‘şöyle olur’ demek yerine linkini gönder. Sergi yerleşimini, portföy duvarını, ürün lookbook’unu birkaç dakikada hazırla, paylaş.",
    en: "Stop saying ‘something like this’ and send the link instead. Plan an exhibition layout, portfolio wall or product lookbook in minutes — then share it.",
  },

  // Landing — footer CTA
  landingCtaTitle: {
    tr: "Hadi senin duvarını tasarlayalım.",
    en: "Let's design your wall.",
  },
  landingCtaSubtitle: {
    tr: "Kayıt yok, baskıdan önce duvarını saniyeler içinde tasarla.",
    en: "No sign up, design your wall in seconds before print.",
  },
  landingCtaButton: { tr: "Tasarlamaya başla", en: "Start designing" },

  // Mobile gate — Wall Designer needs a desktop browser to be useful at
  // real-wall scale, so /app redirects small screens to this notice instead
  // of trying to cram the editor into a phone viewport.
  mobileBlockTitle: {
    tr: "Wall Designer masaüstü için tasarlandı",
    en: "Wall Designer is built for desktop",
  },
  mobileBlockBody: {
    tr: "Duvarını gerçek ölçekte tasarlayabilmen için Wall Designer'ı bilgisayarından açman gerekiyor. Mobilde keyifli bir deneyim sunmuyor.",
    en: "To design your wall at real scale, please open Wall Designer from a desktop or laptop browser. Mobile isn't a good fit yet.",
  },
  mobileBlockBack: { tr: "Ana sayfaya dön", en: "Back to home" },

  // Footer — secondary banner with legal/info links.
  footerPrivacyPolicy: { tr: "Gizlilik Politikası", en: "Privacy Policy" },
  footerTermsOfUse: { tr: "Kullanım Koşulları", en: "Terms of Use" },
  footerContact: { tr: "İletişim", en: "Contact" },
  footerShareFeedback: { tr: "Geri Bildirim", en: "Share Feedback" },
} as const;

export type TranslationKey = keyof typeof translations;

const STORAGE_KEY_LANG = "design-wall:lang";

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("tr");

  useEffect(() => {
    try {
      const savedLang = localStorage.getItem(STORAGE_KEY_LANG) as Lang | null;
      if (savedLang === "tr" || savedLang === "en") setLangState(savedLang);
    } catch {}
  }, []);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem(STORAGE_KEY_LANG, l);
    } catch {}
  }, []);

  const t = useCallback(
    (key: TranslationKey) => translations[key][lang],
    [lang]
  );

  const value = useMemo<Settings>(
    () => ({ lang, setLang, t }),
    [lang, setLang, t]
  );

  return (
    <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
  );
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSettings must be used inside SettingsProvider");
  return ctx;
}

export function useT() {
  return useSettings().t;
}
