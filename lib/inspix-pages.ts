import type { OrgLogo } from "./content";
import type { Col, Glance, Pic } from "./farmacare-pages";
import { WORK_PATH } from "./work";

// The copy and pictures of the INSPIX Technologies Web App page, from the owner's handoff of 2026-12-21. The copy is
// final (verbatim, first person): change a string only when the owner says so. Pictures are baked by
// docs/tools/bake-project-images.py into public/assets/work/; the names say what each shows. The only claims are the
// ones the owner gave (co-founder and Chief Design Officer, the Rookie Innovator Challenge, the support of Kemenperin RI,
// Bank Indonesia and the Bali Creative Industry Centre, his role and the research he did): add no number. INSPIX's
// colours live only inside the pictures. Illustration credit, as written: Pixel True, ThreeDee and Meraki Studio (text).
// Keys in the API screens are blurred in the pictures: never swap in an unblurred file.

export const INSPIX_PATH = `${WORK_PATH}/inspix-technologies-web-app`;
export const INSPIX_BEHANCE_URL =
  "https://www.behance.net/gallery/126519395/INSPIX-Technologies-Design";

const N = "inspix-technologies-web-app";

/** The meta description (the lede is 292 characters; search results cut near 160). */
export const INSPIX_DESCRIPTION =
  "A computer-vision startup I co-founded in college. As Chief Design Officer, I designed its brand, design system and first product, INSPAIRE, in 2021.";

export const INSPIX = {
  eyebrow: "INSPIX Technologies · Computer vision · 2021",
  title: "INSPIX Technologies Web App",
  lede: "A computer-vision startup I co-founded in college with two friends. This work is from 2021: my first step into UI/UX, and a stepping stone for our founding team. As Chief Design Officer, I designed its brand, its design system and INSPAIRE, its first product, from the logo to the dashboard.",
  glance: [
    { label: "Role", value: "Co-Founder, Chief Design Officer" },
    { label: "Year", value: "2021" },
    { label: "Platform", value: "Web" },
    { label: "Focus", value: "AI and computer vision" },
  ] satisfies Glance,
  hero: {
    file: `${N}-hero-inspaire-dashboard-mask-detection-and-traffic-detection-screens`,
    w: 1920,
    h: 1080,
    // the owner's illustration of 2026-12-21; the caption only says what it shows
    caption:
      "INSPAIRE, the first product: the dashboard, mask detection and traffic detection screens.",
  } satisfies Pic,
  recognition: {
    title: "Recognition",
    lead: "Backed by the Ministry of Industry, and winner of the Rookie Innovator Challenge.",
    winner: "Winner",
    award: "Rookie Innovator Challenge",
    organisers:
      "Organised by the Indonesia Ministry of Industry (Kemenperin RI), BDI Denpasar and INBIS Tohpati.",
    // each logo links to the organisation and shows the home page's logo tooltip (`OrgLogos`); the favicons are the
    // sites' own, baked to 20px in public/assets/favicons/
    logos: [
      {
        name: "Kemenperin RI",
        href: "https://www.kemenperin.go.id/",
        icon: "/assets/favicons/kemenperin-mark.webp",
        src: "/assets/work/kemenperin-ri-logo.webp",
        width: 142,
        height: 44,
      },
      {
        name: "BDI Denpasar",
        href: "https://bdidenpasar.kemenperin.go.id/",
        icon: "/assets/favicons/kemenperin-mark.webp",
        src: "/assets/work/bdi-denpasar-logo.webp",
        width: 45,
        height: 44,
      },
    ] satisfies OrgLogo[],
    supportTitle: "Recognition and support",
    support:
      "The Indonesia Ministry of Industry (Kemenperin RI), Bank Indonesia and the Bali Creative Industry Centre, and many more.",
  },
  context: {
    title: "Context",
    text: [
      "INSPIX Technologies is a B2B startup in AI and computer vision, based in Bali. I founded it in college with two friends: the founder and CTO, and the founder and CEO. During COVID-19 we built computer-vision solutions that detect crowds and masks.",
      "The work on this page is from 2021, when I was just starting out in UI/UX. It was a stepping stone for the three of us who founded the company back in college.",
      "INSPAIRE is our first product. It analyses images and videos with AI, computer vision and analytics, to help businesses streamline operations and improve monitoring and customer experience.",
    ],
  },
  role: {
    title: "My role",
    text: [
      "I had a key role in designing INSPIX, from branding and identity to the design system and the user interface. The goal was a product that is easy to use and good to look at, designed with UX Laws in mind.",
      "I applied design-system principles in the interface. That kept the product consistent and made communication and handoff easier with the CTO, who is a full-stack engineer.",
    ],
    items: [
      {
        title: "Brand and identity",
        text: "The logo and the visual identity, carried across the product, social media and print.",
      },
      {
        title: "Design system and UI",
        text: "A shared design system, and the interface built on it.",
      },
      {
        title: "Customer research",
        text: "In-depth interviews, pain points, competitor analysis and user acceptance testing, to arrive at the right AI solutions.",
      },
    ] satisfies Col[],
  },
  inspaire: {
    title: "INSPAIRE",
    text: [
      "INSPAIRE turns images and video into detections. The flow is short: sign in, upload an image or pick a camera, run the prediction and read the results. The interface is in Indonesian and comes in dark and light modes.",
    ],
    steps: [
      {
        title: "Detect",
        text: "Upload an image and press Predict, or pick a camera and start. Boxes mark each face or vehicle, and a table lists the results: gender, age and mask status, or vehicle type, plate and status.",
      },
      {
        title: "Monitor",
        text: "The dashboard charts total detections for masks, traffic and visitors. Pointing at a chart shows its value, and age, requests and gender sit below.",
      },
      {
        title: "Connect",
        text: "A new API key asks for country, province, city and postal code, then Generate. Cameras are added and managed in settings.",
      },
    ] satisfies Col[],
    pics: [
      {
        file: `${N}-inspaire-sign-in-and-register`,
        w: 1920,
        h: 900,
        caption: "Sign in and register.",
      },
      {
        file: `${N}-inspaire-dashboard-dark-and-light-mode`,
        w: 1920,
        h: 1120,
        caption: "The dashboard in dark and light mode. Pointing at a chart shows its value.",
      },
      {
        file: `${N}-inspaire-mask-detection-results-table`,
        w: 1920,
        h: 1120,
        caption:
          "Mask detection: upload an image, press Predict, and read the boxes and the results table.",
      },
      {
        file: `${N}-inspaire-camera-and-traffic-detection`,
        w: 1920,
        h: 1260,
        caption: "Detection from a camera view, and traffic detection on a road image.",
      },
      {
        file: `${N}-inspaire-api-key-dialog-and-add-camera`,
        w: 1920,
        h: 1100,
        caption:
          "The new API key dialog (keys blurred in the screen behind it), and adding a camera.",
      },
    ] satisfies Pic[],
  },
  landing: {
    title: "The landing page",
    text: [
      "The website introduces INSPIX Technologies and its two offers, an API service and an enterprise solution. It then lists three benefits: AI technology, easy integration and data analysis. It closes with pricing plans and a call to action. The pricing was a concept for the design.",
    ],
    pics: [
      {
        file: `${N}-landing-page-hero-api-service-enterprise-solution`,
        w: 1440,
        h: 1800,
        caption: "The hero, the API service and the enterprise solution.",
      },
      {
        file: `${N}-landing-page-benefits-pricing-call-to-action`,
        w: 1440,
        h: 1510,
        caption: "The three benefits, the pricing concept and the closing call to action.",
      },
    ] satisfies Pic[],
  },
  brand: {
    title: "Brand and logo",
    text: [
      "The mark is inspired by the pupil of an eye, which suits a company built on computer vision. It comes in black, gradient and faded versions, and works as a gold-foil mark too.",
    ],
    pic: {
      file: `${N}-brand-logo-construction-versions-gold-foil`,
      w: 1920,
      h: 1010,
      caption: "The logo’s construction, its three versions and a gold-foil mockup.",
    } satisfies Pic,
  },
  social: {
    title: "Social media and print",
    text: [
      "The identity carries onto social media posts that explain AI, machine learning and COVID-19, and onto a roll-up banner and a billboard. The 2D and 3D illustrations are by Pixel True, ThreeDee and Meraki Studio.",
    ],
    pics: [
      { file: `${N}-social-media-posts`, w: 1920, h: 576, caption: "Social media posts." },
      {
        file: `${N}-print-roll-up-banner-and-billboard`,
        w: 1920,
        h: 836,
        caption: "A roll-up banner and a billboard.",
      },
    ] satisfies Pic[],
  },
  behance: {
    title: "On Behance",
    text: [
      "The full presentation of this work is on Behance, with more screens, the brand, social media and the design system.",
    ],
    button: "View on Behance",
  },
  note: {
    title: "A note on this project",
    text: "INSPIX Technologies began in my college years. It was the first time I explored UI/UX, and a brave step for me. We were backed by the Indonesia Ministry of Industry (Kemenperin RI) and won the Rookie Innovator Challenge, organised by Kemenperin RI, BDI Denpasar and INBIS Tohpati. The screens date from 2021, so please read this as an early chapter.",
  },
} as const;
