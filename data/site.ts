/** Shared site content. All strings are copied word for word from the original site. */

const LOGO_PATH = "v1685521829/tip%20top%20consultancy/zmyn7wtr7yauhd8f1bow.jpg";
const CLD = "https://res.cloudinary.com/nrob/image/upload";

export const site = {
  name: "Tip Top Consultancy",
  tagline: "Learn for change",
  defaultUrl: "https://tiptopconsultancy-edu.vercel.app",
  email: "tiptopconsultancy2@gmail.com",
  googleSiteVerification: "pEHdhV_imq6SRnRPpoMEM4Xh_KlyFTTaC1qsPgaR1LA",
  logo: {
    nav: `${CLD}/f_auto,q_auto,w_84/${LOGO_PATH}`,
    footer: `${CLD}/f_auto,q_auto,w_100/${LOGO_PATH}`,
    big: `${CLD}/f_auto,q_auto,w_280/${LOGO_PATH}`,
    modal: `${CLD}/f_auto,q_auto,w_500/${LOGO_PATH}`,
  },
  social: {
    facebook: "https://web.facebook.com/profile.php?id=61574305661371",
    youtube: "https://www.youtube.com/@tiptopbooks1400",
  },
} as const;

/** Public site URL, used for metadata, sitemap and robots. Set NEXT_PUBLIC_SITE_URL once the domain is live. */
export function siteUrl() {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || site.defaultUrl;
  return raw.replace(/\/+$/, "");
}

export type Phone = { display: string; tel: string };

export const phones = {
  rwanda: { display: "+250 788 252 005", tel: "+250788252005" },
  uganda: { display: "+256 706 438 476", tel: "+256706438476" },
} satisfies Record<string, Phone>;

export type Office = {
  id: string;
  heading: string;
  sub: string;
  address: string;
  phones: Phone[];
  whatsapp?: Phone;
};

export const offices: Office[] = [
  {
    id: "rwanda",
    heading: "Kigali, Rwanda",
    sub: "East Africa Office",
    address: "Masaka-DP World Road, Opp Kurumbuka Leadership Solution",
    phones: [phones.rwanda, phones.uganda],
    whatsapp: phones.rwanda,
  },
  {
    id: "uganda",
    heading: "Entebbe, Uganda",
    sub: "Main Office",
    address: "Entebbe Road – Katabi, Opposite Air Force Barracks",
    phones: [phones.uganda, phones.rwanda],
  },
];

export type NavItem = { label: string; mobileLabel: string; href: string; cta?: boolean };

export const mainNav: NavItem[] = [
  { label: "Home", mobileLabel: "Home", href: "/" },
  { label: "About", mobileLabel: "About", href: "/about" },
  { label: "Services", mobileLabel: "Our Services", href: "/#services" },
  { label: "Buy Online", mobileLabel: "Shop All Products", href: "/shop" },
  { label: "Get in Touch", mobileLabel: "Contact Us", href: "/#contact", cta: true },
];

export const consultancyImages = [
  {
    src: `${CLD}/f_auto,q_auto,w_700/v1685187122/tip%20top%20consultancy/services/a1ob6vhsfiyrfxk6lrmh.jpg`,
    alt: "Consultancy session",
  },
  {
    src: `${CLD}/f_auto,q_auto,w_500/v1685187123/tip%20top%20consultancy/services/b4um7t7djzaa2jmlsv4b.jpg`,
    alt: "Workshop",
  },
  {
    src: `${CLD}/f_auto,q_auto,w_500/v1685187122/tip%20top%20consultancy/services/yozgee8n2wncnlojvsil.jpg`,
    alt: "Training",
  },
  {
    src: `${CLD}/f_auto,q_auto,w_500/v1685187122/tip%20top%20consultancy/services/myvedcfcjmn5r4pd5wv4.jpg`,
    alt: "Education session",
  },
  {
    src: `${CLD}/f_auto,q_auto,w_500/v1685187122/tip%20top%20consultancy/services/qdw4hfb5ya2u1abafnwy.jpg`,
    alt: "Community training",
  },
];

export const aboutImage = {
  src: `${CLD}/f_auto,q_auto,w_900/v1685187122/tip%20top%20consultancy/services/a1ob6vhsfiyrfxk6lrmh.jpg`,
  alt: "Tip Top Consultancy team",
};
