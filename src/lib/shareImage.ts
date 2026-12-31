// The site-wide link preview image (app/[lang]/opengraph-image.png), at the
// address it is served from; the prefix-free one is a 404. Pages that set their
// own openGraph lose the file-based image, so they add this one back.
export const SHARE_IMAGE = {
  url: "/tr/opengraph-image.png",
  width: 1200,
  height: 630,
  alt: "opendigitalgallery — Galeri duvarları için seçilmiş posterler",
};
