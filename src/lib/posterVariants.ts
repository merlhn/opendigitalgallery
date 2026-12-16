// Widths of the pre-built product-page poster files
// (public/posters/<slug>/hero-<w>.{avif,webp}, made by
// scripts/image-variants.ts). The product page draws the poster at most
// ~420 CSS px wide, so 1080 covers a Retina desktop; 640 and 828 serve
// phones and tablets. Plain module (no aliases) so the script can load it.
export const HERO_WIDTHS = [640, 828, 1080] as const;
