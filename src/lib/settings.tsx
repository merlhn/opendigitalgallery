const translations = {
  // Header
  appTitle: "Design your wall at real scale",
  appSubtitle: "Upload images, place them at real wall scale, pick the best size before printing.",

  // Sidebar
  uploadsHeading: "Library",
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
  editWallWidthLabel: "Width (cm)",
  editWallHeightLabel: "Height (cm)",
  scaleExplanation1: "The scale bar's on-screen length corresponds to the wall's real",
  scaleExplanation2: ".",
  scaleExplanation3: " → 1 cm on screen equals",
  scaleExplanation4: "cm in real life.",

  // Confirm clear modal
  clearWallTitle: "Clear wall",
  clearWallDesc1: "The",
  clearWallDesc2: " images on the wall will be deleted. This action cannot be undone.",
  clear: "Clear",

  // Properties panel
  imageEditorHeading: "Editor",
  noSelection: "No selection",
  noSelectionDesc: "Select an item to edit its size and frame.",
  noSelectionAddFrame: "Add an empty frame",
  noSelectionAddFrameHint: "Drag an image onto a frame later to fill it.",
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
  addFrame: "Add frame",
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

  // Mobile gate
  mobileBlockTitle: "Wall Designer is built for desktop",
  mobileBlockBody: "To design your wall at real scale, please open Wall Designer from a desktop or laptop browser. Mobile isn't a good fit yet.",
  mobileBlockBack: "Back to home",

  // Footer — secondary banner with legal/info links.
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
} as const;

export type TranslationKey = keyof typeof translations;

export function useT() {
  return (key: TranslationKey) => translations[key];
}
