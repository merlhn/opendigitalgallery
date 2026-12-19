// Widths of the pre-built product-page poster files
// (public/posters/<slug>/hero-<w>.{avif,webp}, made by
// scripts/image-variants.ts). The product page draws the poster at most
// ~420 CSS px wide, so 1080 covers a Retina desktop; 640 and 828 serve
// phones and tablets. Plain module (no aliases) so the script can load it.
export const HERO_WIDTHS = [640, 828, 1080] as const;

// Card and thumbnail widths (tile-<w>.avif), also cut from hero.jpg. Cards
// wider than 480 device px take hero-640. Browsers without AVIF get
// tile-320.webp or hero-640.webp.
export const TILE_WIDTHS = [160, 320, 480] as const;
export const TILE_WEBP_WIDTH = 320;

// The home page's main photo (1480 px wide): public/hero/mockup-bauhaus-<w>.{avif,webp}.
export const HOME_HERO = "mockup-bauhaus";
export const HOME_HERO_WIDTHS = [640, 828, 1080, 1480] as const;
