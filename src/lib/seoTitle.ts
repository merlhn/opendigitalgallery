// Google shows about 60 characters of a <title>. The brand goes on the end
// only when the whole thing still fits; a longer title keeps its keywords
// and drops the brand (Google prints the site name above the result anyway).
const BRAND = " — opendigitalgallery";
export const TITLE_MAX = 60;

export const brandTitle = (base: string) => (base.length + BRAND.length <= TITLE_MAX ? base + BRAND : base);
