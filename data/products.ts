/**
 * Single source of truth for every product shown on the site.
 * Names, tags, prices, descriptions, image URLs and alt text are copied
 * word for word from the original static site (index.html / shop.html).
 *
 * - `title`  is the card heading (the original <h4>).
 * - `name`   is the product name used in the order modal and WhatsApp message
 *            (the original data-name). Usually identical to `title`.
 * - `price`  is the original value after "PRICE : ", or null when the original
 *            card showed no price. Never invent a price here.
 * - `image`  is the card image; `imageLarge` is the larger image the original
 *            site used for the lightbox and the order modal (data-src).
 */

export type CategoryId = "toys" | "books" | "charts";

export type Product = {
  id: string;
  category: CategoryId;
  num: string;
  title: string;
  name: string;
  tag: string;
  price: string | null;
  label: string;
  description: string;
  image: string;
  imageLarge: string;
  alt: string;
};

const CLD = "https://res.cloudinary.com/nrob/image/upload";

function cld(width: number, path: string) {
  return `${CLD}/f_auto,q_auto,w_${width}/${path}`;
}

function remote(path: string) {
  return { image: cld(600, path), imageLarge: cld(800, path) };
}

function local(file: string) {
  return { image: `/photos/${file}`, imageLarge: `/photos/${file}` };
}

export const products: Product[] = [
  // ───────────── Learning Toys ─────────────
  {
    id: "letter-number-blocks-set",
    category: "toys",
    num: "01",
    title: "Letter & Number Blocks Set",
    name: "Letter & Number Blocks Set",
    tag: "Learning Toys",
    price: "11$",
    label: "Learning Toys",
    description:
      "Letter & Number Blocks Set image added as the first slide in the Learning Toys carousel.",
    ...local("isabelle.jpeg"),
    alt: "Letter & Number Blocks Set",
  },
  {
    id: "wild-animals-puzzle-board-08",
    category: "toys",
    num: "08",
    title: "Wild Animals Puzzle Board",
    name: "Wild Animals Puzzle Board",
    tag: "LEARNING TOYS",
    price: "10$",
    label: "Learning Toys",
    description:
      "Wild Animals Puzzle Board set designed to build matching, recognition, and fine motor skills.",
    ...remote("v1685186676/tip%20top%20consultancy/toys/iph239e4ijt4j4gv5qvb.jpg"),
    alt: "Wild Animals Puzzle Board",
  },
  {
    id: "transport-means-toys",
    category: "toys",
    num: "03",
    title: "Transport Means Toys",
    name: "Transport Means Toys",
    tag: "Learning Toys",
    price: "17$",
    label: "Learning Toys",
    description: "Transport Means Toys for active play and early coordination development.",
    ...local("cdx.jpeg"),
    alt: "Transport Means Toys",
  },
  {
    id: "colorful-abc-alphabet-puzzle-board-01",
    category: "toys",
    num: "01",
    title: "Colorful ABC Alphabet Puzzle Board",
    name: "Colorful ABC Alphabet Puzzle Board",
    tag: "Curiosity",
    price: "11$",
    label: "Learning Toys",
    description: "Colorful ABC Alphabet Puzzle Board for letter recognition and fine motor skills.",
    ...remote("v1685186676/tip%20top%20consultancy/toys/t78ldaralz1fa2epsjgy.jpg"),
    alt: "Colorful ABC Alphabet Puzzle Board",
  },
  {
    id: "clock-with-shapes-numbers",
    category: "toys",
    num: "05",
    title: "Clock with Shapes & Numbers",
    name: "Clock with Shapes & Numbers",
    tag: "Learning Toys",
    price: "12$",
    label: "Learning Toys",
    description: "Clock with Shapes & Numbers for early time learning and number recognition.",
    ...local("clock.jpeg"),
    alt: "Clock with Shapes & Numbers",
  },
  {
    id: "wild-animals-puzzle-board-06",
    category: "toys",
    num: "06",
    title: "Wild Animals Puzzle Board",
    name: "Wild Animals Puzzle Board",
    tag: "Learning Toys",
    price: "10$",
    label: "Learning Toys",
    description: "Wild Animals Puzzle Board with safari creatures for matching and storytelling.",
    ...local("crocodile.jpeg"),
    alt: "Wild Animals Puzzle Board",
  },
  {
    id: "farm-animals-puzzle-board",
    category: "toys",
    num: "07",
    title: "Farm Animals Puzzle Board",
    name: "Farm Animals Puzzle Board",
    tag: "Learning Toys",
    price: "10$",
    label: "Learning Toys",
    description: "Farm Animals Puzzle Board with a happy farm scene for early animal learning.",
    ...local("goat.jpeg"),
    alt: "Farm Animals Puzzle Board",
  },
  {
    id: "building-blocks-set",
    category: "toys",
    num: "02",
    title: "Building Blocks Set",
    name: "Building Blocks Set",
    tag: "Development",
    price: "12$",
    label: "Learning Toys",
    description:
      "Building Blocks Set for open-ended construction play and early spatial learning.",
    ...remote("v1685186676/tip%20top%20consultancy/toys/qyn3mf5iutez472ssaeo.jpg"),
    alt: "Building Blocks Set",
  },
  {
    id: "shape-sorter-stacker",
    category: "toys",
    num: "03",
    title: "Shape Sorter & Stacker",
    name: "Shape Sorter & Stacker",
    tag: "Problem Solving",
    price: "12$",
    label: "Learning Toys",
    description: "Shape Sorter & Stacker toy for shape recognition, sorting, and stacking play.",
    ...remote("v1685186677/tip%20top%20consultancy/toys/e4f0pzl16awjnawbuwhh.jpg"),
    alt: "Shape Sorter & Stacker",
  },
  {
    id: "shape-sorter-plastic",
    category: "toys",
    num: "15",
    title: "Shape Sorter Plastic",
    name: "Shape Sorter Plastic",
    tag: "Learning Toys",
    price: "10$",
    label: "Learning Toys",
    description: "Shape Sorter Plastic toy for color matching and shape recognition play.",
    ...local("shape sorter plastic.jpeg"),
    alt: "Shape Sorter Plastic",
  },
  {
    // Only listed on the original shop.html (not on the home page).
    id: "shape-sorting-box",
    category: "toys",
    num: "04",
    title: "Shape Sorting Box",
    name: "Shape Sorting Box",
    tag: "Expression",
    price: null,
    label: "Learning Toys",
    description:
      "Shape Sorting Box for early problem solving, shape matching, and stacking play.",
    ...remote("v1685186676/tip%20top%20consultancy/toys/eayu9dyz5bhxuddlw5vg.jpg"),
    alt: "Shape Sorting Box",
  },
  {
    id: "colorful-abc-alphabet-puzzle-board-05",
    category: "toys",
    num: "05",
    title: "Colorful ABC Alphabet Puzzle Board",
    name: "Colorful ABC Alphabet Puzzle Board",
    tag: "Building",
    price: "11$",
    label: "Learning Toys",
    description:
      "Colorful ABC Alphabet Puzzle Board for letter and phonics practice in early learning.",
    ...remote("v1685186676/tip%20top%20consultancy/toys/klt6dzpdlar62vd44tw8.jpg"),
    alt: "Colorful ABC Alphabet Puzzle Board",
  },
  {
    id: "arthimetic-board",
    category: "toys",
    num: "06",
    title: "Arthimetic Board",
    name: "Arthimetic Board",
    tag: "Social Skills",
    price: "10$",
    label: "Learning Toys",
    description: "Arthimetic Board for shape matching, sorting, and early geometry skills.",
    ...remote("v1685186679/tip%20top%20consultancy/toys/oq2hvmbma0qsqq9yi3mq.jpg"),
    alt: "Arthimetic Board",
  },
  {
    id: "abacus",
    category: "toys",
    num: "07",
    title: "Abacus",
    name: "Abacus",
    tag: "Senses",
    price: "12$",
    label: "Learning Toys",
    description: "Abacus for counting, number recognition, and fine motor coordination.",
    ...remote("v1685186676/tip%20top%20consultancy/toys/iqakmn9gwlryi7khbqgx.jpg"),
    alt: "Abacus",
  },
  {
    id: "numeracy-matching-box",
    category: "toys",
    num: "19",
    title: "Numeracy Matching Box",
    name: "Numeracy Matching Box",
    tag: "Learning Toys",
    price: "12$",
    label: "Learning Toys",
    description: "Numeracy Matching Box for number recognition and stacking practice.",
    ...local("WhatsApp Image 2026-04-11 at 3.12.15 PM (2).jpeg"),
    alt: "Numeracy Matching Box",
  },
  {
    id: "sliding-tiles-tray",
    category: "toys",
    num: "14",
    title: "Sliding tiles tray",
    name: "Sliding tiles tray",
    tag: "Learning Toys",
    price: null,
    label: "Learning Toys",
    description:
      "Sliding tiles tray for pattern recognition, fine motor practice, and learning through play.",
    ...local("WhatsApp Image 2026-04-11 at 3.12.13 PM (1).jpeg"),
    alt: "Sliding tiles tray",
  },
  {
    id: "shape-stacking-board",
    category: "toys",
    num: "16",
    title: "Shape Stacking Board",
    name: "Shape Stacking Board",
    tag: "Learning Toys",
    price: "12$",
    label: "Learning Toys",
    description:
      "Peg board with colorful geometric shapes for sorting, counting, and shape recognition.",
    ...local("WhatsApp Image 2026-04-11 at 3.12.14 PM (2).jpeg"),
    alt: "Shape Stacking Board",
  },
  {
    id: "shape-puzzle-17",
    category: "toys",
    num: "17",
    title: "Shape Puzzle",
    name: "Shape Puzzle",
    tag: "Learning Toys",
    price: "10$",
    label: "Learning Toys",
    description:
      "Shape Puzzle board with colorful cut-out shapes for shape recognition and fine motor practice.",
    ...local("WhatsApp Image 2026-04-11 at 3.12.14 PM (3).jpeg"),
    alt: "Shape Puzzle",
  },
  {
    id: "shape-puzzle-20",
    category: "toys",
    num: "20",
    title: "Shape Puzzle",
    name: "Shape Puzzle",
    tag: "Learning Toys",
    price: "10$",
    label: "Learning Toys",
    description: "Shape Puzzle with colorful geometric blocks for matching and sorting play.",
    ...local("WhatsApp Image 2026-04-11 at 3.12.15 PM (3).jpeg"),
    alt: "Shape Puzzle",
  },
  {
    id: "number-puzzle-board",
    category: "toys",
    num: "22",
    title: "Number Puzzle Board",
    name: "Number Puzzle Board",
    tag: "Learning Toys",
    price: "10$",
    label: "Learning Toys",
    description:
      "Number Puzzle Board for hands-on counting and number recognition with a puzzle format.",
    ...local("WhatsApp Image 2026-04-11 at 3.15.37 PM.jpeg"),
    alt: "Number Puzzle Board",
  },
  {
    id: "color-sorter-board",
    category: "toys",
    num: "23",
    title: "Color Sorter Board",
    name: "Color Sorter Board",
    tag: "Learning Toys",
    price: "11$",
    label: "Learning Toys",
    description: "Color Sorter Board toy added to the Learning Toys carousel.",
    ...local("color-sorter.jpeg"),
    alt: "Color Sorter Board",
  },
  {
    id: "rainbow-puzzle",
    category: "toys",
    num: "24",
    title: "Rainbow Puzzle",
    name: "Rainbow Puzzle",
    tag: "Learning Toys",
    price: "10$",
    label: "Learning Toys",
    description: "Rainbow Puzzle added to the Learning Toys carousel.",
    ...local("rainbow.jpeg"),
    alt: "Rainbow Puzzle",
  },
  {
    id: "spindle-box",
    category: "toys",
    num: "25",
    title: "Spindle Box",
    name: "Spindle Box",
    tag: "Learning Toys",
    price: "12$",
    label: "Learning Toys",
    description: "Spindle Box added to the Learning Toys carousel.",
    ...local("spindle-box.jpeg"),
    alt: "Spindle Box",
  },
  {
    id: "communication-means-toys",
    category: "toys",
    num: "26",
    title: "Communication Means Toys",
    name: "Communication Means Toys",
    tag: "Learning Toys",
    price: "14$",
    label: "Learning Toys",
    description: "Communication Means Toys image added to the carousel.",
    ...local("toy-image.png"),
    alt: "Communication Means Toys",
  },

  // ───────────── Learning Books ─────────────
  // Prices come from the original home page. shop.html showed no price for
  // Activity Book, Health & Wellness, Numeracy Book, Language Arts and Science Book.
  {
    id: "workbook-series",
    category: "books",
    num: "01",
    title: "Workbook Series",
    name: "Workbook Series",
    tag: "ECD · Cognitive Skills",
    price: "2.5$",
    label: "Educational Books",
    description:
      "A comprehensive workbook series aligned with ECD and pre-school syllabi. Covers cognitive development, health activities, and social skills for young learners.",
    ...remote("v1685181320/tip%20top%20consultancy/books/rvys1wx2kkfhpd4tkihe.png"),
    alt: "Workbook Series",
  },
  {
    id: "reader-series",
    category: "books",
    num: "02",
    title: "Reader Series",
    name: "Reader Series",
    tag: "ECD · Literacy",
    price: "2.5$",
    label: "Educational Books",
    description:
      "Engaging reader books that build literacy skills step by step. Designed for early childhood with colourful illustrations and simple language.",
    ...remote("v1685181319/tip%20top%20consultancy/books/ftvb6mp5kpweg12ryky6.png"),
    alt: "Reader Series",
  },
  {
    id: "activity-book",
    category: "books",
    num: "03",
    title: "Activity Book",
    name: "Activity Book",
    tag: "Pre-school · Motor Skills",
    price: "2.5$",
    label: "Educational Books",
    description:
      "Fun activity books that develop fine motor skills through drawing, tracing, and colouring. Perfect for pre-school children aged 3–6.",
    ...remote("v1685181319/tip%20top%20consultancy/books/dbvgu6tjw8wcuavwlauq.png"),
    alt: "Activity Book",
  },
  {
    id: "health-wellness-book",
    category: "books",
    num: "04",
    title: "Health & Wellness",
    name: "Health & Wellness Book",
    tag: "ECD · Social Skills",
    price: "2.5$",
    label: "Educational Books",
    description:
      "Teaches children about personal hygiene, healthy habits, emotions, and social skills in an age-appropriate, engaging way.",
    ...remote("v1685181318/tip%20top%20consultancy/books/rcb2ph1xemdfa4cb8fve.png"),
    alt: "Health & Wellness",
  },
  {
    id: "numeracy-book",
    category: "books",
    num: "05",
    title: "Numeracy Book",
    name: "Numeracy Book",
    tag: "ECD · Mathematics",
    price: "2.5$",
    label: "Educational Books",
    description:
      "Makes numbers fun! Covers counting, basic arithmetic, shapes, and patterns for early childhood learners aligned with ECD mathematics curriculum.",
    ...remote("v1685181318/tip%20top%20consultancy/books/u1to9rslqr6dfrheoatk.png"),
    alt: "Numeracy Book",
  },
  {
    id: "language-arts-book",
    category: "books",
    num: "06",
    title: "Language Arts",
    name: "Language Arts Book",
    tag: "ECD · Language",
    price: "2.5$",
    label: "Educational Books",
    description:
      "Develops language skills including reading, writing, speaking, and listening. Builds vocabulary and expression for early learners.",
    ...remote("v1685181319/tip%20top%20consultancy/books/cdmie2urpyzjh9b4lblq.png"),
    alt: "Language Arts",
  },
  {
    id: "science-book",
    category: "books",
    num: "07",
    title: "Science Book",
    name: "Science Book",
    tag: "Pre-school · Science",
    price: "2.5$",
    label: "Educational Books",
    description:
      "Introduces young children to nature, animals, weather, and the human body through fun activities and colourful illustrations.",
    ...remote("v1685181318/tip%20top%20consultancy/books/c7e9fm8v5jlr22kbdmjp.png"),
    alt: "Science Book",
  },

  // ───────────── Charts & Flashcards ─────────────
  {
    id: "alphabet-wall-chart",
    category: "charts",
    num: "01",
    title: "Alphabet Wall Chart",
    name: "Alphabet Wall Chart",
    tag: "Wall · Classroom",
    price: null,
    label: "Charts & Flashcards",
    description:
      "A large, colourful alphabet wall chart for classrooms and homes. Helps children learn letters and phonics through vibrant illustrations.",
    ...remote("v1685442504/tip%20top%20consultancy/charts/okpsomvbtfusxukiizua.jpg"),
    alt: "Alphabet Chart",
  },
  {
    id: "domestic-wild-animals-flashcards-chart",
    category: "charts",
    num: "02",
    title: "Domestic and wild animals flashcards",
    name: "Domestic and wild animals flashcards",
    tag: "Words · Memory",
    price: null,
    label: "Charts & Flashcards",
    description:
      "A rich set of domestic and wild animals flashcards covering everyday animals, food, and more. Perfect for building early language skills.",
    ...remote("v1685442503/tip%20top%20consultancy/charts/u3pxexlhciuws4bl4w8l.jpg"),
    alt: "Domestic and wild animals flashcards",
  },
  {
    id: "number-wall-chart",
    category: "charts",
    num: "03",
    title: "Number Wall Chart",
    name: "Number Wall Chart",
    tag: "Wall · Numeracy",
    price: null,
    label: "Charts & Flashcards",
    description:
      "A vibrant number chart for classroom walls. Makes counting and number recognition fun and visual for young learners.",
    ...remote("v1685442504/tip%20top%20consultancy/charts/iru7ewnnvvnciymkwz6z.jpg"),
    alt: "Number Chart",
  },
  {
    id: "science-wall-chart",
    category: "charts",
    num: "04",
    title: "Science Wall Chart",
    name: "Science Wall Chart",
    tag: "Wall · Knowledge",
    price: null,
    label: "Charts & Flashcards",
    description:
      "Introduces science topics — human body, plants, animals, solar system — through eye-catching wall charts for young explorers.",
    ...remote("v1685442504/tip%20top%20consultancy/charts/pp3efjq7jmvoyrxfupqv.jpg"),
    alt: "Science Chart",
  },
  {
    id: "flashcard-collection",
    category: "charts",
    num: "05",
    title: "Flashcard Collection",
    name: "Flashcard Collection",
    tag: "Classroom · Learning",
    price: null,
    label: "Charts & Flashcards",
    description:
      "A complete collection of flashcards covering letters, numbers, shapes, colours, and more. A must-have for every classroom.",
    ...remote("v1685442503/tip%20top%20consultancy/charts/tj3cdqve1zeechfe2h3e.jpg"),
    alt: "Flashcard Collection",
  },
  // The five flashcard boxes below were inside the Learning Toys carousel on the
  // original home page (data-cat "Flashcards"). They now live with the other flashcards.
  {
    id: "alphabet-vegetables-flashcards-09",
    category: "charts",
    num: "09",
    title: "Alphabet plus Vegetables Flashcards",
    name: "Alphabet plus Vegetables Flashcards",
    tag: "38 cards in a box",
    price: "10$",
    label: "Flashcards",
    description:
      "Alphabet plus Vegetables flashcards with bright letter cards paired with vegetables for early literacy and vocabulary practice.",
    ...local("A.jpeg"),
    alt: "Alphabet plus Vegetables Flashcards",
  },
  {
    id: "numeric-fruits-flashcards-10",
    category: "charts",
    num: "10",
    title: "Numeric plus Fruits Flashcards",
    name: "Numeric plus Fruits Flashcards",
    tag: "32 cards in a box",
    price: "9$",
    label: "Flashcards",
    description:
      "Numeric plus Fruits flashcards for teaching numbers and fruit vocabulary through colorful matching cards.",
    ...local("B.jpeg"),
    alt: "Numeric plus Fruits Flashcards",
  },
  {
    id: "numeric-fruits-flashcards-11",
    category: "charts",
    num: "11",
    title: "Numeric plus Fruits Flashcards",
    name: "Numeric plus Fruits Flashcards",
    tag: "32 cards in a box",
    price: "9$",
    label: "Flashcards",
    description:
      "Numeric plus Fruits flashcards for teaching numbers and fruit vocabulary through colorful matching cards.",
    ...local("C.jpeg"),
    alt: "Numeric plus Fruits Flashcards",
  },
  {
    id: "domestic-wild-animals-flashcards-12",
    category: "charts",
    num: "12",
    title: "Domestic and wild animals flashcards",
    name: "Domestic and wild animals flashcards",
    tag: "20 cards in a box",
    price: "9$",
    label: "Flashcards",
    description:
      "Domestic and wild animals flashcards for teaching animal recognition and basic vocabulary.",
    ...local("D.jpeg"),
    alt: "Domestic and wild animals flashcards",
  },
  {
    id: "alphabet-vegetables-flashcards-13",
    category: "charts",
    num: "13",
    title: "Alphabet plus Vegetables Flashcards",
    name: "Alphabet plus Vegetables Flashcards",
    tag: "38 cards in a box",
    price: "10$",
    label: "Flashcards",
    description:
      "Alphabet plus Vegetables flashcards for teaching letters and phonics with vegetable imagery.",
    ...local("E.jpeg"),
    alt: "Alphabet plus Vegetables Flashcards",
  },
];

export const categoryOrder: CategoryId[] = ["toys", "books", "charts"];

export function productsBy(category: CategoryId) {
  return products.filter((p) => p.category === category);
}

export function getProduct(id: string) {
  return products.find((p) => p.id === id);
}

/** Dropdown label that tells apart products that share a name. */
export function productOptionLabel(p: Product) {
  const parts = [p.name, `No. ${p.num}`];
  if (p.price) parts.push(p.price);
  return parts.join(" · ");
}
