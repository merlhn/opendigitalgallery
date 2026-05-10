const translations = {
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
  imageEditorHeading: "Wall Editor",
  propsPrintQualityLabel: "PRINT QUALITY",
  propsSizeLabel: "SIZE (CM)",
  propsOuterTotal: "Total (with frame)",
  propsPositionLabel: "POSITION (CM)",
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
  navInspiration: "Inspiration",
  navStyleQuiz: "Style Quiz",
  navGuides: "Guides",
  navPricing: "Pricing",
  navSaveDesign: "Save design",
  navShare: "Share",
  navProfile: "Profile",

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

  // Landing — editorial body section. Sits under the embedded tool to give the
  // page substantive body copy targeting the "gallery wall" head term, instead
  // of being 90 % tool with no indexable prose for the head keyword.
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

  // Viewport gate — shown when the window is below 1280 × 800. The wall
  // designer's three-column shell + safe area + frame chrome don't fit
  // comfortably below that, so we surface a dedicated block screen
  // instead of letting the layout collapse on phones / small windows.
  mobileBlockTitle: "Wall Designer needs a 1280 × 800 window",
  mobileBlockBody: "To design your wall at real scale, please open this on a screen at least 1280 × 800. Smaller windows can't fit the full canvas comfortably yet.",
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
