// Locale dictionaries + pure helpers. No "use client" here so this module is
// safe to import from both Server Components (e.g. generateMetadata) and the
// client provider in settings.tsx. The client-facing LocaleProvider / useT /
// useLocale live in settings.tsx and read from these dictionaries.

export const LOCALES = ["en", "tr"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

const en = {
  // Header
  appTitle: "Design your wall at real scale",
  appSubtitle: "Upload images, place them at real wall scale, pick the best size before printing.",

  // Sidebar
  uploadsHeading: "Library",
  libraryTabImages: "Images",
  libraryTabSource: "Sources",
  libraryAddImagesTitle: "Add images",
  libraryAddImagesSubtitle: "Upload from your device or connect a service.",
  librarySourceUpload: "Upload",
  librarySourceUploadHint: "From your device",
  libraryComingSoon: "Coming soon",
  librarySourceOdg: "Open Gallery",
  librarySourceInstagram: "Instagram",
  librarySourceGooglePhotos: "Google Photos",
  librarySourcePinterest: "Pinterest",
  odgPickerButton: "Open Digital Gallery",
  odgPickerButtonHint: "Use one of our posters",
  odgPickerShort: "Gallery",
  odgPickerTitle: "Open Digital Gallery",
  odgPickerSubtitle: "Add any of our posters to your library",
  odgPickerAdd: "Add",
  odgPickerAdded: "Added",
  done: "Done",
  close: "Close",
  libraryYourLibraryIsEmpty: "Your library is empty",
  libraryEmptyHint: "Drop images above or browse from your device to get started.",
  libraryDropzoneFormats: "JPG, PNG, WebP up to 25 MB",
  libraryDropzoneOr: "or",
  libraryDropzoneDropImages: "Drop images,",
  libraryDropzoneBrowse: "click here to upload",
  libraryDropzoneDragOver: "Drop to upload",
  libraryConnectServiceTitle: "Connect a service",
  libraryConnectServiceSubtitle: "Instagram, Google Photos, +2 more",
  libraryFileTypeError: "File type not supported",
  libraryFileSizeError: "File is too large",
  libraryUploadingLabel: "Uploading",
  libraryOf: "of",
  dragImageHint: "Drag and drop image to canvas",
  panelDropTitle: "Upload visual",
  panelDropSubtitle: "Image here to design your wall",
  dragHintLabel: "Drag",
  uploadButton: "Upload new image",
  emptyUploads: "Upload image",
  removeFromUploads: "Remove from uploads",
  renameUpload: "Rename",
  renameUploadTitle: "Rename image",
  renameUploadLabel: "Name",
  save: "Save",
  uploadNameModalTitle: "Name your image",
  uploadNameModalPlaceholder: "Image name",
  uploadNameModalConfirm: "Upload",

  // Upload source modal / empty-state options
  uploadModalTitle: "Upload image",
  fromComputer: "Upload image",
  fromOpenDigitalGallery: "Select from Open Digital Gallery",
  fromInstagram: "Add from Instagram",
  fromGooglePhotos: "Add from Google Photos",
  fromPinterest: "Add from Pinterest",
  comingSoon: "Coming soon",
  soonBadge: "Soon",
  dragDropHint: "or drag & drop an image here",

  // Confirm remove upload
  removeUploadTitle: "Remove image",
  removeUploadDesc1: " will be removed from uploads. This action cannot be undone.",
  cancel: "Cancel",
  remove: "Remove",

  // Canvas
  showMeasurements: "Show measurements",
  hideMeasurements: "Hide measurements",
  legendImageSize: "Image size",
  legendFramedSize: "Framed print size",
  addImage: "Add image",
  clearWall: "Clear wall",
  editWall: "Edit wall",
  newUpload: "Upload new image",

  // Wall edit modal
  editWallTitle: "Wall settings",
  editWallColor: "Wall color",
  editWallColorWhite: "White",
  editWallColorCustom: "Custom",
  editWallSize: "Size",
  editWallWidthLabel: "Width",
  editWallHeightLabel: "Height",
  scaleExplanation1: "The scale bar's on-screen length corresponds to the wall's real",
  scaleExplanation2: ".",
  scaleExplanation3: " → 1 cm on screen equals",
  scaleExplanation4: "cm in real life.",
  scaleExplanation3In: " → 1 in on screen equals",
  scaleExplanation4In: "inches in real life.",
  scaleExplanation3Ft: " → 1 ft on screen equals",
  scaleExplanation4Ft: "feet in real life.",

  // Confirm clear modal
  clearWallTitle: "Clear wall",
  clearWallDesc1: "The",
  clearWallDesc2: " images on the wall will be deleted. This action cannot be undone.",
  clear: "Clear",

  // Properties panel
  imageEditorHeading: "Wall Editor",
  propsPrintQualityLabel: "PRINT QUALITY",
  propsSizeLabel: "SIZE",
  propsOuterTotal: "Total (with frame)",
  propsPositionLabel: "POSITION",
  propsFrameLabel: "FRAME",
  propsMatLabel: "MAT",
  propsRotate: "Rotate",
  propsFlip: "Flip",
  propsFrameWidth: "Frame width",
  propsMatWidth: "Mat width",
  propsRemove: "Remove",
  propsRotateTooltip: "Click to rotate 90°. Hold shift for counterclockwise.",
  propsFlipTooltip: "Flip horizontally",
  propsAspectLink: "Link aspect ratio",
  noSelection: "No selection",
  noSelectionDesc: "Select an item to edit its size and frame.",
  noSelectionAddFrame: "Add an empty frame",
  noSelectionAddFrameHint: "Drag an image onto a frame later to fill it.",
  editorPresetTitle: "Select a layout",
  editorPresetSubtitle: "Change it any time",
  presetSingle: "Curated",
  presetSideBySide: "Side by side",
  presetStack: "Stack",
  presetGrid: "Grid",
  presetTriptych: "Triptych",
  presetAsymmetric: "Asymmetric",
  editorDesignTitle: "Design a layout",
  editorDesignSubtitle: "Start with a single frame, then build out your layout.",
  orAddEmptyFrame: "Add an empty frame",
  emptyFrameLabel: "Empty frame",
  emptyFrameHint: "Drag an image onto this frame to fill it.",
  dropImageInFrame: "Drop image here",
  imageHeading: "Image",
  imageFallback: "Image",
  delete: "Delete",
  widthCm: "Width (cm)",
  heightCm: "Height (cm)",
  aspectLockedTitle: "Aspect locked — unlock",
  aspectUnlockedTitle: "Aspect free — lock",
  addFrame: "Add frame to image",
  frameHeading: "Frame",
  removeFrame: "Remove frame",
  frameColor: "Frame color",
  frameMaterial: "Frame material",
  wood: "Wood",
  frameWidth: "Frame width",
  matting: "Mat",
  matWhite: "White",
  matNone: "None",
  matWidth: "Mat width",

  // Print quality
  printQualityHeading: "Print quality",
  effectiveDpi: "Effective DPI",
  dpiQualityGood: "Sharp even up close (≤50 cm)",
  dpiQualityWall: "Sharp at wall distance (1–2 m)",
  dpiQualityWarn: "Acceptable only from far away (3+ m)",
  dpiQualityBad: "Insufficient · pixels visible",
  dpiUnknown: "DPI unavailable — image source size not known",

  // Share
  share: "Share",
  exportPdf: "Export PDF",
  exportFrames: "frames",
  selectedCountLabel: "selected",
  shareTitle: "Share design",
  shareDesc: "This link contains the full design — the recipient can only view the wall, not edit it.",
  shareEmpty: "Add an image to the wall before sharing.",
  sharePreparing: "Preparing…",
  shareCopy: "Copy link",
  shareCopied: "Copied!",
  shareNative: "Share",
  shareSizeWarning: "This link is fairly long — some chat apps may truncate it. Fewer / smaller images make it shorter.",
  shareLinkLength: "Link length",
  shareImported: "Shared design loaded.",
  viewingShared: "You're viewing a shared design — read-only.",
  startNewDesign: "Start new design",

  // Landing — header
  landingHeaderCta: "Open Full Screen",
  landingNavHome: "Home",
  landingNavWallDesigner: "Wall Designer",
  landingNavDesignService: "Design Service",
  landingNavPosters: "Posters",
  navInspiration: "Inspiration",
  navStyleQuiz: "Style Quiz",
  navGuides: "Guides",
  navPricing: "Pricing",
  navProfile: "Profile",

  // Language switcher
  languageLabel: "Language",
  languageEnglish: "English",
  languageTurkish: "Türkçe",

  // Landing — hero headline
  landingHeroTitle: "Gallery wall designer",

  // Landing — marketing hero
  landingPreHeroEyebrow: "A visual playground for your wall",
  landingPreHeroTitle1: "Design your gallery wall.",
  landingPreHeroTitle2: "Curate here. Hang it later.",
  landingPreHeroSubtitle: "Plan a gallery wall at real scale. Upload prints, drag frames into place, and see the full layout before you hang anything.",
  landingPreHeroPrimary: "Start designing",
  landingPreHeroSecondary: "Try it below",

  // Landing — one-line tagline
  landingHeroTagline: "Upload your prints, place them at real scale, then frame them — preview the gallery wall before you commit.",

  // Landing — editorial body section.
  landingWhatHeading: "How to design a gallery wall",
  landingWhatPara1:
    "A gallery wall is a curated arrangement of framed prints, photographs, posters or art objects hung together as a single composition. Where one statement piece commands a wall on its own, a gallery wall layers multiple smaller frames — usually three to nine — into a larger shape that fills the room and tells a richer visual story. The arrangement, the spacing, the frame finishes and the rhythm of sizes are what turn a stack of pictures into a designed wall.",
  landingWhatPara2:
    "The biggest mistake people make is buying frames first and figuring out the layout on the wall with painter's tape. Designing the gallery wall at real scale — print sizes in centimetres, frame thicknesses chosen, mat widths adjusted — gives you a plan you can actually buy from. You see exactly which prints fit your space, how much frame chrome the composition can carry, and whether a 40 × 60 print is going to overpower the couch beneath it.",
  landingWhatRulesHeading: "Three rules cover most gallery walls",
  landingWhatRule1:
    "Pick one anchor piece — your largest frame — and let the smaller frames orbit it.",
  landingWhatRule2:
    "Keep the frame palette narrow: two finishes maximum, for example matte black plus a warm wood.",
  landingWhatRule3:
    "Treat the gap between frames as part of the design — 5–8 cm reads as one composition, 15+ cm reads as separate pieces.",
  landingWhatPara3:
    "The opendigitalgallery designer covers all three. Drop your prints into the library, set the wall size to match your real one, drag frames into place against the cm-accurate scale bar, and tune each frame's color, thickness and mat. The full design encodes into a single shareable URL — no signup, no upload to a server. Plan it in your browser, share the link with your partner or your printer, and only buy the frames once the layout looks right.",

  // Landing — how it works
  landingHowTitle: "Always try it before you print.",
  landingHowStep1Title: "Upload",
  landingHowStep1Desc: "Drop your images straight from your computer. Nothing leaves your browser.",
  landingHowStep2Title: "Place",
  landingHowStep2Desc: "Lay them out at real wall scale, down to the centimeter. Smart guides handle alignment.",
  landingHowStep3Title: "Frame",
  landingHowStep3Desc: "Pick frame color, thickness and mat. See it on the wall before you commit to print.",

  // Landing — features
  landingFeaturesEyebrow: "Why",
  landingFeaturesTitle: "The fast, simple way to design a gallery wall.",
  landingFeatureScaleTitle: "Real scale",
  landingFeatureScaleDesc: "1 cm on screen always corresponds to a known number of cm on your wall — the scale bar shows you live.",
  landingFeatureFrameTitle: "Fully custom framing",
  landingFeatureFrameDesc: "Frame color, thickness and mat — set per image, see the result instantly.",
  landingFeatureShareTitle: "One-link sharing",
  landingFeatureShareDesc: "The full design fits inside the URL. No server, no account. Send the link — the other side sees the same wall.",

  // Landing — audiences
  landingAudienceHomeTitle: "Home decorators",
  landingAudienceHomeDesc: "Before buying four frames for that empty living-room wall, test how the size will actually feel. Which frames sit well next to each other — try it without spending.",
  landingAudienceProTitle: "The artist & photographer",
  landingAudienceProDesc: "Stop saying ‘something like this’ and send the link instead. Plan an exhibition layout, portfolio wall or product lookbook in minutes — then share it.",

  // Landing — footer CTA
  landingCtaTitle: "Let's design your gallery wall.",
  landingCtaSubtitle: "No sign up — design a gallery wall online in seconds, before you print.",
  landingCtaButton: "Start designing",

  // Landing — posters teaser section
  landingPostersHeading: "Hand-curated gallery wall posters.",
  landingPostersIntro:
    "Here you can browse the different designs we've curated for you.",
  landingPostersViewAll: "View all posters",
  landingDesignerPrompt: "Want a designer to do it for you?",
  landingDesignerCta: "Have a designer plan it for you →",

  // Viewport gate
  mobileBlockTitle: "Wall Designer isn't available on mobile",
  mobileBlockBody: "Please open this on a tablet, laptop, or desktop. The canvas and toolbars need more room than a phone screen offers.",
  mobileBlockBack: "Back to home",

  // Footer — secondary banner
  footerPrivacyPolicy: "Privacy Policy",
  footerTermsOfUse: "Terms of Use",
  footerContact: "Contact",

  // Footer — top multi-column nav
  footerBrandTagline: "A visual playground for your wall.",
  footerNavGuidesHeading: "Guides",
  footerNavIdeasHeading: "Ideas",
  footerNavStylesHeading: "Styles",
  footerNavTemplatesHeading: "Templates",
  footerNavGuidePlanGalleryWall: "How to plan a gallery wall",
  footerNavGuideFrames: "Gallery wall frames",
  footerNavIdeaAboveCouch: "Gallery wall above the couch",
  footerNavIdeaStaircase: "Staircase gallery wall",
  footerNavIdeaLivingRoom: "Living room gallery wall",
  footerNavIdeaBedroom: "Bedroom gallery wall",
  footerNavIdeaAboveBed: "Wall art above the bed",
  footerNavStyleVintage: "Vintage gallery wall",
  footerNavStyleMirror: "Mirror gallery wall",
  footerNavTemplateLayouts: "8 gallery wall layouts",

  // Posters hub (Phase 1 surface)
  postersHubEyebrow: "Posters",
  postersHubTitle: "Gallery wall posters, hand-curated.",
  postersHubIntro: "Here you can browse the different designs we've curated for you.",
  postersBreadcrumbHome: "Home",
  postersBreadcrumbPosters: "Posters",

  // Posters listing — filter module
  postersFilterButton: "Filter",
  postersFilterTitle: "Filters",
  postersFilterColorSection: "Colour filter",
  postersFilterSizeSection: "Size filter",
  postersFilterApply: "Apply",
  postersFilterClear: "Clear",
  postersFilterClose: "Close",
  postersFilterCountSuffix: "Products Listed",
  postersSortFeatured: "Featured",
  postersSortNewest: "Newest",
  postersSortAZ: "Name A → Z",
  postersSortZA: "Name Z → A",
  postersFilterColorRed: "Red",
  postersFilterColorOrange: "Orange",
  postersFilterColorYellow: "Yellow",
  postersFilterColorGreen: "Green",
  postersFilterColorBlue: "Blue",
  postersFilterColorPurple: "Purple",
  postersFilterColorPink: "Pink",
  postersFilterColorWhite: "White",
  postersFilterColorNeutral: "Cream",
  postersFilterColorBlack: "Black",
  postersFilterEmpty: "No posters in this colour yet.",

  // Posters — categories
  postersCategoryEyebrow: "Category",
  postersHubCategoriesTitle: "Browse by category",
  postersRecommendTitle: "More in this category",
  postersViewAll: "View all",
  postersCatFilmPosters: "Film Posters",
  postersCatMusic: "Music & Jazz",
  postersCatSports: "Sports",
  postersCatCitiesTravel: "Cities & Travel",
  postersCatAbstractArt: "Abstract Art",
  postersCatIllustration: "Illustration",
  postersCatCulture: "Culture & Society",
  postersCatTypography: "Typography",
  postersCatFilmPostersDesc:
    "Gallery-wall prints of cinema — festival sheets and reissue art for the films worth framing.",
  postersCatMusicDesc:
    "Jazz festival and concert posters — Montreux, Lincoln Center and more, as gallery wall prints.",
  postersCatSportsDesc:
    "Graphic sport posters — Olympic, World Cup and tennis art for the wall.",
  postersCatCitiesTravelDesc:
    "City scenes and travel posters — London, Manhattan and seaside views in ink and watercolour.",
  postersCatAbstractArtDesc:
    "Abstract and concrete art prints — Miró, Max Bill and modern colour studies for the wall.",
  postersCatIllustrationDesc:
    "Illustrated scenes — aerial leisure and editorial art as gallery wall prints.",
  postersCatCultureDesc:
    "Cultural and social posters — commemorations, movements and moments worth a wall.",
  postersCatTypographyDesc:
    "Typographic prints — a sentence on the wall, set as a poster.",
} as const;

// Turkish — written for meaning, not word-for-word. Domain terms: gallery wall
// = "galeri duvarı", frame = "çerçeve", mat = "paspartu", print = "baskı",
// layout = "düzen", scale = "ölçek", canvas = "tuval".
const tr: Record<keyof typeof en, string> = {
  // Header
  appTitle: "Duvarını gerçek ölçekte tasarla",
  appSubtitle: "Görsellerini yükle, duvarının gerçek ölçeğinde yerleştir, baskıya vermeden önce en doğru boyutu seç.",

  // Sidebar
  uploadsHeading: "Kitaplık",
  libraryTabImages: "Görseller",
  libraryTabSource: "Kaynaklar",
  libraryAddImagesTitle: "Görsel ekle",
  libraryAddImagesSubtitle: "Cihazından yükle ya da bir servis bağla.",
  librarySourceUpload: "Yükle",
  librarySourceUploadHint: "Cihazından",
  libraryComingSoon: "Yakında",
  librarySourceOdg: "Open Gallery",
  librarySourceInstagram: "Instagram",
  librarySourceGooglePhotos: "Google Fotoğraflar",
  librarySourcePinterest: "Pinterest",
  odgPickerButton: "Open Digital Gallery",
  odgPickerButtonHint: "Posterlerimizden birini kullan",
  odgPickerShort: "Galeri",
  odgPickerTitle: "Open Digital Gallery",
  odgPickerSubtitle: "Posterlerimizden istediğini kütüphanene ekle",
  odgPickerAdd: "Ekle",
  odgPickerAdded: "Eklendi",
  done: "Tamam",
  close: "Kapat",
  libraryYourLibraryIsEmpty: "Kitaplığın henüz boş",
  libraryEmptyHint: "Başlamak için görselleri yukarı sürükle ya da cihazından seç.",
  libraryDropzoneFormats: "JPG, PNG, WebP — en fazla 25 MB",
  libraryDropzoneOr: "veya",
  libraryDropzoneDropImages: "Görselleri sürükle,",
  libraryDropzoneBrowse: "yüklemek için tıkla",
  libraryDropzoneDragOver: "Yüklemek için bırak",
  libraryConnectServiceTitle: "Servis bağla",
  libraryConnectServiceSubtitle: "Instagram, Google Fotoğraflar ve 2 servis daha",
  libraryFileTypeError: "Bu dosya türü desteklenmiyor",
  libraryFileSizeError: "Dosya çok büyük",
  libraryUploadingLabel: "Yükleniyor",
  libraryOf: "/",
  dragImageHint: "Görseli tuvale sürükleyip bırak",
  panelDropTitle: "Görsel yükle",
  panelDropSubtitle: "Duvarını tasarlamak için görseli buraya bırak",
  dragHintLabel: "Sürükle",
  uploadButton: "Yeni görsel yükle",
  emptyUploads: "Görsel yükle",
  removeFromUploads: "Yüklenenlerden kaldır",
  renameUpload: "Yeniden adlandır",
  renameUploadTitle: "Görseli yeniden adlandır",
  renameUploadLabel: "Ad",
  save: "Kaydet",
  uploadNameModalTitle: "Görseline bir ad ver",
  uploadNameModalPlaceholder: "Görsel adı",
  uploadNameModalConfirm: "Yükle",

  // Upload source modal / empty-state options
  uploadModalTitle: "Görsel yükle",
  fromComputer: "Görsel yükle",
  fromOpenDigitalGallery: "Open Digital Gallery'den seç",
  fromInstagram: "Instagram'dan ekle",
  fromGooglePhotos: "Google Fotoğraflar'dan ekle",
  fromPinterest: "Pinterest'ten ekle",
  comingSoon: "Yakında",
  soonBadge: "Yakında",
  dragDropHint: "ya da görseli buraya sürükleyip bırak",

  // Confirm remove upload
  removeUploadTitle: "Görseli kaldır",
  removeUploadDesc1: " yüklenenlerden kaldırılacak. Bu işlem geri alınamaz.",
  cancel: "Vazgeç",
  remove: "Kaldır",

  // Canvas
  showMeasurements: "Ölçüleri göster",
  hideMeasurements: "Ölçüleri gizle",
  legendImageSize: "Görsel boyutu",
  legendFramedSize: "Çerçeveli baskı boyutu",
  addImage: "Görsel ekle",
  clearWall: "Duvarı temizle",
  editWall: "Duvarı düzenle",
  newUpload: "Yeni görsel yükle",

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
  propsMatLabel: "PASPARTU",
  propsRotate: "Döndür",
  propsFlip: "Çevir",
  propsFrameWidth: "Çerçeve kalınlığı",
  propsMatWidth: "Paspartu genişliği",
  propsRemove: "Kaldır",
  propsRotateTooltip: "90° döndürmek için tıkla. Ters yön için shift'i basılı tut.",
  propsFlipTooltip: "Yatay çevir",
  propsAspectLink: "En-boy oranını kilitle",
  noSelection: "Seçim yok",
  noSelectionDesc: "Boyut ve çerçevesini düzenlemek için bir öğe seç.",
  noSelectionAddFrame: "Boş çerçeve ekle",
  noSelectionAddFrameHint: "Sonra bir görseli çerçeveye sürükleyerek doldurabilirsin.",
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
  emptyFrameHint: "Doldurmak için bu çerçeveye bir görsel sürükle.",
  dropImageInFrame: "Görseli buraya bırak",
  imageHeading: "Görsel",
  imageFallback: "Görsel",
  delete: "Sil",
  widthCm: "Genişlik (cm)",
  heightCm: "Yükseklik (cm)",
  aspectLockedTitle: "Oran kilitli — kilidi aç",
  aspectUnlockedTitle: "Oran serbest — kilitle",
  addFrame: "Görsele çerçeve ekle",
  frameHeading: "Çerçeve",
  removeFrame: "Çerçeveyi kaldır",
  frameColor: "Çerçeve rengi",
  frameMaterial: "Çerçeve malzemesi",
  wood: "Ahşap",
  frameWidth: "Çerçeve kalınlığı",
  matting: "Paspartu",
  matWhite: "Beyaz",
  matNone: "Yok",
  matWidth: "Paspartu genişliği",

  // Print quality
  printQualityHeading: "Baskı kalitesi",
  effectiveDpi: "Efektif DPI",
  dpiQualityGood: "Yakından bile net (≤50 cm)",
  dpiQualityWall: "Duvar mesafesinde net (1–2 m)",
  dpiQualityWarn: "Yalnızca uzaktan kabul edilebilir (3+ m)",
  dpiQualityBad: "Yetersiz · pikseller görünür",
  dpiUnknown: "DPI bilinmiyor — görselin kaynak boyutu belli değil",

  // Share
  share: "Paylaş",
  exportPdf: "PDF İndir",
  exportFrames: "çerçeve",
  selectedCountLabel: "seçili",
  shareTitle: "Tasarımı paylaş",
  shareDesc: "Bu bağlantı tasarımın tamamını içerir — karşı taraf duvarı yalnızca görüntüleyebilir, düzenleyemez.",
  shareEmpty: "Paylaşmadan önce duvara bir görsel ekle.",
  sharePreparing: "Hazırlanıyor…",
  shareCopy: "Bağlantıyı kopyala",
  shareCopied: "Kopyalandı!",
  shareNative: "Paylaş",
  shareSizeWarning: "Bu bağlantı oldukça uzun — bazı sohbet uygulamaları kısaltabilir. Daha az / daha küçük görsel bağlantıyı kısaltır.",
  shareLinkLength: "Bağlantı uzunluğu",
  shareImported: "Paylaşılan tasarım yüklendi.",
  viewingShared: "Paylaşılan bir tasarımı görüntülüyorsun — yalnızca okunur.",
  startNewDesign: "Yeni tasarıma başla",

  // Landing — header
  landingHeaderCta: "Tam ekran aç",
  landingNavHome: "Ana Sayfa",
  landingNavWallDesigner: "Duvar Tasarlayıcı",
  landingNavDesignService: "Tasarım Hizmeti",
  landingNavPosters: "Posterler",
  navInspiration: "İlham",
  navStyleQuiz: "Stil Testi",
  navGuides: "Rehberler",
  navPricing: "Fiyatlandırma",
  navProfile: "Profil",

  // Language switcher
  languageLabel: "Dil",
  languageEnglish: "English",
  languageTurkish: "Türkçe",

  // Landing — hero headline
  landingHeroTitle: "Galeri duvarı tasarlayıcı",

  // Landing — marketing hero
  landingPreHeroEyebrow: "Duvarın için görsel bir oyun alanı",
  landingPreHeroTitle1: "Galeri duvarını tasarla.",
  landingPreHeroTitle2: "Burada kurgula. Sonra as.",
  landingPreHeroSubtitle: "Galeri duvarını gerçek ölçekte planla. Baskılarını yükle, çerçeveleri yerine sürükle ve hiçbir şeyi asmadan önce düzenin tamamını gör.",
  landingPreHeroPrimary: "Tasarlamaya başla",
  landingPreHeroSecondary: "Aşağıda dene",

  // Landing — one-line tagline
  landingHeroTagline: "Baskılarını yükle, gerçek ölçekte yerleştir, sonra çerçevele — karar vermeden önce galeri duvarını önizle.",

  // Landing — editorial body section
  landingWhatHeading: "Galeri duvarı nasıl tasarlanır",
  landingWhatPara1:
    "Galeri duvarı; çerçeveli baskıların, fotoğrafların, posterlerin ya da sanat nesnelerinin tek bir kompozisyon olarak bir arada asıldığı, özenle kurgulanmış bir düzendir. Tek bir iddialı parça duvarı tek başına taşırken, galeri duvarı genellikle üç ila dokuz arasında daha küçük çerçeveyi katmanlayarak odayı dolduran, daha zengin bir görsel hikâye anlatan büyük bir bütün oluşturur. Bir yığın resmi tasarlanmış bir duvara dönüştüren şey; yerleşim, aralıklar, çerçeve dokuları ve boyutların ritmidir.",
  landingWhatPara2:
    "En sık yapılan hata, önce çerçeveleri alıp düzeni duvarda maskeleme bandıyla çözmeye çalışmaktır. Galeri duvarını gerçek ölçekte tasarlamak — baskı boyutları santimetre cinsinden, çerçeve kalınlıkları seçili, paspartu genişlikleri ayarlı — sana doğrudan satın alabileceğin bir plan verir. Hangi baskıların alanına uyduğunu, kompozisyonun ne kadar çerçeve taşıyabileceğini ve 40 × 60'lık bir baskının altındaki koltuğu ezip ezmeyeceğini tam olarak görürsün.",
  landingWhatRulesHeading: "Çoğu galeri duvarı üç kuralla çözülür",
  landingWhatRule1:
    "Bir çapa parça seç — en büyük çerçeven — ve küçük çerçevelerin onun çevresinde dönmesine izin ver.",
  landingWhatRule2:
    "Çerçeve paletini dar tut: en fazla iki doku, örneğin mat siyah ile sıcak bir ahşap.",
  landingWhatRule3:
    "Çerçeveler arasındaki boşluğu tasarımın parçası say — 5–8 cm tek kompozisyon, 15+ cm ayrı parçalar gibi okunur.",
  landingWhatPara3:
    "opendigitalgallery tasarlayıcısı üçünü de karşılar. Baskılarını kitaplığa bırak, duvar boyutunu gerçek duvarınla eşleştir, çerçeveleri cm hassasiyetindeki ölçek çubuğuna göre yerine sürükle ve her çerçevenin rengini, kalınlığını ve paspartusunu ayarla. Tasarımın tamamı tek ve paylaşılabilir bir bağlantıya kodlanır — kayıt yok, sunucuya yükleme yok. Tarayıcında planla, bağlantıyı eşinle ya da matbaanla paylaş ve çerçeveleri ancak düzen doğru göründüğünde satın al.",

  // Landing — how it works
  landingHowTitle: "Baskıya vermeden önce mutlaka dene.",
  landingHowStep1Title: "Yükle",
  landingHowStep1Desc: "Görsellerini doğrudan bilgisayarından bırak. Hiçbir şey tarayıcından çıkmaz.",
  landingHowStep2Title: "Yerleştir",
  landingHowStep2Desc: "Santimetresine kadar gerçek duvar ölçeğinde yerleştir. Akıllı kılavuzlar hizalamayı halleder.",
  landingHowStep3Title: "Çerçevele",
  landingHowStep3Desc: "Çerçeve rengini, kalınlığını ve paspartusunu seç. Baskıya karar vermeden duvarda gör.",

  // Landing — features
  landingFeaturesEyebrow: "Neden",
  landingFeaturesTitle: "Galeri duvarı tasarlamanın hızlı ve basit yolu.",
  landingFeatureScaleTitle: "Gerçek ölçek",
  landingFeatureScaleDesc: "Ekrandaki 1 cm, duvarındaki bilinen bir cm değerine her zaman karşılık gelir — ölçek çubuğu bunu canlı gösterir.",
  landingFeatureFrameTitle: "Tümüyle özelleştirilebilir çerçeveleme",
  landingFeatureFrameDesc: "Çerçeve rengi, kalınlığı ve paspartusu — her görsel için ayrı ayarla, sonucu anında gör.",
  landingFeatureShareTitle: "Tek bağlantıyla paylaşım",
  landingFeatureShareDesc: "Tasarımın tamamı bağlantının içine sığar. Sunucu yok, hesap yok. Bağlantıyı gönder — karşı taraf aynı duvarı görür.",

  // Landing — audiences
  landingAudienceHomeTitle: "Ev dekoratörleri",
  landingAudienceHomeDesc: "O boş oturma odası duvarı için dört çerçeve almadan önce, boyutun gerçekte nasıl duracağını test et. Hangi çerçeveler yan yana iyi durur — hiç para harcamadan dene.",
  landingAudienceProTitle: "Sanatçı ve fotoğrafçı",
  landingAudienceProDesc: "‘Şöyle bir şey’ demeyi bırak, bunun yerine bağlantıyı gönder. Bir sergi düzenini, portfolyo duvarını ya da ürün lookbook'unu dakikalar içinde planla — sonra paylaş.",

  // Landing — footer CTA
  landingCtaTitle: "Hadi galeri duvarını tasarlayalım.",
  landingCtaSubtitle: "Kayıt yok — baskıdan önce galeri duvarını saniyeler içinde çevrimiçi tasarla.",
  landingCtaButton: "Tasarlamaya başla",

  // Landing — posters teaser section
  landingPostersHeading: "Özenle seçilmiş galeri duvarı posterleri.",
  landingPostersIntro:
    "Sizler için seçtiğimiz farklı tasarımları burada görebilirsiniz.",
  landingPostersViewAll: "Tüm posterleri gör",
  landingDesignerPrompt: "Bir tasarımcının yapmasını ister misiniz?",
  landingDesignerCta: "Sizin için bir tasarımcı planlasın →",

  // Viewport gate
  mobileBlockTitle: "Duvar Tasarlayıcı mobilde kullanılamıyor",
  mobileBlockBody: "Lütfen bunu bir tablet, dizüstü ya da masaüstünde aç. Tuval ve araç çubukları telefon ekranının sunduğundan daha fazla yer ister.",
  mobileBlockBack: "Ana sayfaya dön",

  // Footer — secondary banner
  footerPrivacyPolicy: "Gizlilik Politikası",
  footerTermsOfUse: "Kullanım Koşulları",
  footerContact: "İletişim",

  // Footer — top multi-column nav
  footerBrandTagline: "Duvarın için görsel bir oyun alanı.",
  footerNavGuidesHeading: "Rehberler",
  footerNavIdeasHeading: "Fikirler",
  footerNavStylesHeading: "Stiller",
  footerNavTemplatesHeading: "Şablonlar",
  footerNavGuidePlanGalleryWall: "Galeri duvarı nasıl planlanır",
  footerNavGuideFrames: "Galeri duvarı çerçeveleri",
  footerNavIdeaAboveCouch: "Koltuk üstü galeri duvarı",
  footerNavIdeaStaircase: "Merdiven galeri duvarı",
  footerNavIdeaLivingRoom: "Oturma odası galeri duvarı",
  footerNavIdeaBedroom: "Yatak odası galeri duvarı",
  footerNavIdeaAboveBed: "Yatak başı duvar sanatı",
  footerNavStyleVintage: "Vintage galeri duvarı",
  footerNavStyleMirror: "Aynalı galeri duvarı",
  footerNavTemplateLayouts: "8 galeri duvarı düzeni",

  // Posters hub (Phase 1 surface)
  postersHubEyebrow: "Posterler",
  postersHubTitle: "Özenle seçilmiş galeri duvarı posterleri.",
  postersHubIntro: "Sizler için seçtiğimiz farklı tasarımları burada görebilirsiniz.",
  postersBreadcrumbHome: "Ana Sayfa",
  postersBreadcrumbPosters: "Posterler",

  // Posters listing — filter module
  postersFilterButton: "Filtrele",
  postersFilterTitle: "Filtreler",
  postersFilterColorSection: "Renk Filtresi",
  postersFilterSizeSection: "Ebat Filtresi",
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
  postersCatCulture: "Kültür & Toplum",
  postersCatTypography: "Tipografi",
  postersCatFilmPostersDesc:
    "Sinemanın galeri duvarı baskıları — çerçevelenmeye değer filmler için festival ve yeniden gösterim afişleri.",
  postersCatMusicDesc:
    "Caz festivali ve konser afişleri — Montreux, Lincoln Center ve dahası, galeri duvarı baskısı olarak.",
  postersCatSportsDesc:
    "Grafik spor afişleri — Olimpiyat, Dünya Kupası ve tenis sanatı duvarın için.",
  postersCatCitiesTravelDesc:
    "Şehir sahneleri ve seyahat afişleri — Londra, Manhattan ve deniz kıyısı manzaraları, mürekkep ve suluboyayla.",
  postersCatAbstractArtDesc:
    "Soyut ve somut sanat baskıları — Miró, Max Bill ve modern renk etütleri duvarın için.",
  postersCatIllustrationDesc:
    "İllüstrasyon sahneleri — kuş bakışı keyif anları ve editoryal sanat, galeri duvarı baskısı olarak.",
  postersCatCultureDesc:
    "Kültür ve toplum afişleri — anmalar, hareketler ve duvara değer anlar.",
  postersCatTypographyDesc:
    "Tipografik baskılar — duvardaki bir cümle, poster olarak kurgulanmış.",
};

export const dictionaries: Record<Locale, Record<keyof typeof en, string>> = {
  en,
  tr,
};

export type TranslationKey = keyof typeof en;

export function getTranslator(locale: Locale) {
  const dict = dictionaries[locale] ?? dictionaries[DEFAULT_LOCALE];
  return (key: TranslationKey) => dict[key];
}

// Prefix an unprefixed route for a locale. English stays at the root ("/"),
// Turkish gets a /tr prefix ("/" -> "/tr", "/posters" -> "/tr/posters").
export function localePath(locale: Locale, path: string): string {
  if (locale === "tr") return path === "/" ? "/tr" : `/tr${path}`;
  return path;
}

// hreflang alternates map for a given unprefixed route, for metadata.alternates.
export function hreflangFor(path: string): Record<string, string> {
  return { en: localePath("en", path), tr: localePath("tr", path) };
}
