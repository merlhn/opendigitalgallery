// Portraits on the home page's artist cards: public/artists/<artist slug>.webp
// (800 × 1000, cropped from the source). Every one is public domain or CC0 on
// Wikimedia Commons; `source` is the file's page there. Bauhaus is a school,
// so its card shows the founder.
export const ARTIST_PORTRAITS: Record<string, { alt: string; source: string }> = {
  "van-gogh": {
    alt: "Vincent van Gogh, otoportre, 1887",
    source: "https://commons.wikimedia.org/wiki/File:Vincent_van_Gogh_-_Self-Portrait_-_Google_Art_Project_(454045).jpg",
  },
  matisse: {
    alt: "Henri Matisse, 1933",
    source: "https://commons.wikimedia.org/wiki/File:Portrait_of_Henri_Matisse_1933_May_20.jpg",
  },
  hopper: {
    alt: "Edward Hopper, 1937",
    source: "https://commons.wikimedia.org/wiki/File:Edward_Hopper,_New_York_artist_LCCN2016871478_(cropped).jpg",
  },
  hokusai: {
    alt: "Hokusai'nin yaşlılık dönemi otoportresi",
    source: "https://commons.wikimedia.org/wiki/File:Hokusai_as_an_old_man.jpg",
  },
  schiele: {
    alt: "Egon Schiele, 1918",
    source: "https://commons.wikimedia.org/wiki/File:Egon_Schiele_photo.jpg",
  },
  "keith-haring": {
    alt: "Keith Haring duvara resim yaparken, 1986",
    source: "https://commons.wikimedia.org/wiki/File:Keith_Haring_(1986).jpg",
  },
  miro: {
    alt: "Joan Miró, 1935",
    source: "https://commons.wikimedia.org/wiki/File:Portrait_of_Joan_Miro,_Barcelona_1935_June_13.jpg",
  },
  bauhaus: {
    alt: "Bauhaus'un kurucusu Walter Gropius, 1919 dolayları",
    source: "https://commons.wikimedia.org/wiki/File:Der_Architekt_Walter_Gropius,_Begründer_des_Staatlichen_Bauhauses_Weimar,_um_1919.jpg",
  },
  warhol: {
    alt: "Andy Warhol, 1980",
    source: "https://commons.wikimedia.org/wiki/File:Andy_Warhol_at_the_Jewish_Museum_(by_Bernard_Gotfryd)_–_LOC.jpg",
  },
  penfield: {
    alt: "Edward Penfield atölyesinde",
    source: "https://commons.wikimedia.org/wiki/File:Edward_Penfield_by_William_M._Vander_Weyde.jpg",
  },
};
