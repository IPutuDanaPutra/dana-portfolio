// Single source of truth for the production URL (the custom domain since 2026-12-19; the old vercel.app address redirects to it).
export const SITE_URL = "https://danaputra.com";
export const SITE_NAME = "Dana";
/** The one picture every shared link shows (Open Graph and Twitter): the owner wanted the same image whatever page is shared.
 *  1200x630, in `public/assets/og/`. Pages keep their own pictures in their structured data. */
export const OG_IMAGE = {
  url: "/assets/og/i-putu-dana-putra-product-designer-design-system-architect-og-1200x630.jpg",
  width: 1200,
  height: 630,
  alt: "The danaputra.com home page in a browser window: a portrait of Dana, his signature, the line Product Designer, Design System Architect, DesignOps, Design Engineer, a short introduction, and a grid of logos of the organizations that have trusted the work.",
} as const;
export const EMAIL = "hello@danaputra.com";
export const LINKEDIN_URL = "https://www.linkedin.com/in/iputudanaputra/";
export const GITHUB_URL = "https://github.com/IPutuDanaPutra";
export const MEDIUM_URL = "https://medium.com/@iputudanaputra";
export const FIGMA_URL = "https://www.figma.com/@danaputra09";
export const PERSON_NAME = "I Putu Dana Putra";
export const ROLES = [
  "Product Designer",
  "Design System Architect",
  "DesignOps",
  "Design Engineer",
] as const;
export const SITE_TITLE = `${PERSON_NAME} | Product Designer & Design System Architect`;
export const SITE_DESCRIPTION =
  "I Putu Dana Putra is a Bali-based Product Designer and Design System Architect for banking, government, and health. Mentor to 750+ rising designers.";
// Shown on the page and reused in JSON-LD, so structured data always matches visible content.
export const ABOUT =
  "Dana transforms products, and the people who build them. From banking to government to health, the work centers on clarity in complex, regulated environments. Beyond the product, that work has reached more than 750 rising designers through mentoring; it has also started and built communities in Bali where product design, research, and engineering learn from one another.";
