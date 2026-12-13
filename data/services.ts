/** "Products & Services" cards. Home and About had slightly different copy, so each keeps its own. */

export type ServiceCard = {
  title: string;
  text: string;
  linkLabel: string;
  href: string;
  accent: "green" | "orange" | "teal" | "purple";
  icon: "toys" | "books" | "charts" | "consultancy";
};

const toys: ServiceCard = {
  title: "Learning Toys",
  text: "Our toys are essential tools for child development, fostering cognitive growth, physical skills, emotional regulation, and social interaction.",
  linkLabel: "Shop Toys",
  href: "/shop#toys",
  accent: "orange",
  icon: "toys",
};

const charts: ServiceCard = {
  title: "Charts & Flashcards",
  text: "Colorful, visually engaging wall charts and flashcards that help children memorize vocabulary effortlessly.",
  linkLabel: "Shop Charts",
  href: "/shop#charts",
  accent: "teal",
  icon: "charts",
};

export const homeServices: ServiceCard[] = [
  toys,
  {
    title: "Learning Books",
    text: "Child friendly books and readers aligned with ECD and pre-school syllabus, covering health habits, social-emotional skills, numeracy and recognitive development",
    linkLabel: "Shop Books",
    href: "/shop#books",
    accent: "green",
    icon: "books",
  },
  charts,
  {
    title: "Consultancy Services",
    text: "Expert training and custom manuals for caregivers and parents on positive parenting, child protection and rights, gender-sensitive education and others.",
    linkLabel: "Learn More",
    href: "/#consultancy",
    accent: "purple",
    icon: "consultancy",
  },
];

export const aboutServices: ServiceCard[] = [
  {
    title: "Learning Books",
    text: "Child-friendly books and readers aligned with ECD and pre-school syllabus, covering health habits, social-emotional skills, numeracy and recognition development.",
    linkLabel: "Shop Books",
    href: "/shop#books",
    accent: "green",
    icon: "books",
  },
  toys,
  charts,
  {
    title: "Consultancy Services",
    text: "Expert training and custom support for parents, teachers, and caregivers on positive parenting, child protection, and gender-sensitive education.",
    linkLabel: "Visit Shop",
    href: "/shop",
    accent: "purple",
    icon: "consultancy",
  },
];
