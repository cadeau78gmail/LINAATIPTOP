# Migration report: static site to Next.js

## What changed

- **Stack:** Next.js 16 App Router, TypeScript, Tailwind CSS v4 (brand colours ported as CSS variables in `app/globals.css`), lucide-react icons.
- **Pages:** `/`, `/about`, `/shop` and a branded 404. `/index.html`, `/about.html` and `/shop.html` permanently redirect to the new URLs.
- **One product source:** `data/products.ts` holds 41 products: 24 toys, 7 books, and 10 charts/flashcards. Home shows them in carousels (arrow buttons, swipe, keyboard arrows, click-to-zoom lightbox). Shop shows them in grids.
- **Ordering:** every Order button opens one shared, accessible modal with that product preselected. The modal has a focus trap, closes on Esc and on backdrop click, and locks page scroll. The Product dropdown lists all 41 products grouped by category, plus "Custom / Not listed". Required fields are checked before sending. The message is URL-encoded and opened at `https://wa.me/250788252005?text=...` in a new tab, followed by the "Order Sent!" state. "Place a Custom Order" opens the same modal in custom mode.
- **WhatsApp:** every WhatsApp link is built by `lib/whatsapp.ts` and goes to 250788252005. **Behaviour change:** the old `script.js` sent orders to the Uganda number (256706438476) when the country was Uganda. All orders now go to the Rwanda number, as specified.
- **Contact form:** posts to `app/api/contact/route.ts`. The route validates on the server, has a spam honeypot, and emails tiptopconsultancy2@gmail.com through Resend with reply-to set to the sender. Without `RESEND_API_KEY`, the form opens WhatsApp with the message pre-filled. The form shows loading, success and error states, and the error state includes a "Send it on WhatsApp instead" button.
- **Emojis:** all removed. They are replaced with lucide icons (consistent size, stroke width 2), plus inline SVGs for the WhatsApp, Facebook and YouTube marks. The office headings use a MapPin icon instead of flags. The arrow glyphs and the ‹ › and ▾ characters became ArrowRight, Chevron and ChevronDown icons.
- **Font:** the old CSS used `Fredoka` for all text and `'Fredoka One','Poppins'` for the hero title. Google has merged Fredoka One into the Fredoka family, and `next/font/google` no longer offers it separately. The site now loads the variable **Fredoka** font through `next/font/google` and uses its bold weight for the hero. Poppins was only a fallback behind Fredoka One and never actually rendered. Nunito was loaded but never used in the CSS. Neither is loaded any more.
- **Images:** every Cloudinary URL and alt text is kept exactly. The local photos used by the site are copied unchanged to `public/photos/`. All images use `next/image` with `sizes`, inside fixed-ratio boxes so nothing shifts while loading. Product photos use `object-contain`, so wide toy photos are not cropped.
- **Design:** consistent 1200px container and spacing. The sticky header is transparent over dark heroes and turns solid on scroll, with active-link highlighting (including scroll-spy for Services and Contact on Home) and an accessible mobile menu. Product cards are equal height with a fixed 4:3 image area and aligned tag, price and button rows. There is a feature strip with icons, a floating WhatsApp button, and fade/slide-in on scroll that turns off under `prefers-reduced-motion`. Colours were checked for AA contrast, so muted grey text is slightly darker (#5f6e58 instead of #6b7a64). Focus rings are visible and every input has a label.
- **SEO:** per-page title, description, canonical, and Open Graph/Twitter tags using the logo. The favicon and Apple icon point to the existing Cloudinary logo. `sitemap.xml` and `robots.txt` come from `NEXT_PUBLIC_SITE_URL`. The Google site-verification tag is kept.
- **Small amounts of new interface text** (no content was rewritten): "Price on request" (only where a price was already missing), form error messages, "WhatsApp didn't open? Tap here", the contact success and error text, "Send another message", the 404 page copy, "Skip to content", and screen-reader labels.

## Update: in-page chat and auto-sliding carousels

- **Chat panel:** a WhatsApp-style chat panel opens in the page (owner's logo, name and number, a greeting, quick replies and a "Place an order" shortcut). It opens from the floating button, the header "Get in Touch", mobile-menu "Contact Us", hero "Contact Us", footer "Contact Us", 404 "Contact Us", "Request Consultation" (with "I would like to request a consultation." already written), the WhatsApp number in the contact cards, and "WhatsApp Support" in the order form. The header "Get in Touch" and the footer and 404 "Contact Us" used to go to `/#contact`. They now open the chat panel instead.
- **Sending:** orders, chat messages and the WhatsApp fallback of the contact form all go through `lib/openWhatsApp.ts`. Phones get the app link `whatsapp://send?phone=250788252005&text=...`, so the app opens and no tab does. Computers get `https://wa.me/250788252005?text=...` in a new tab. A "WhatsApp didn't open? Tap here" link is always shown.
- **Carousels:** they auto-slide every 3 seconds, with pause on hover, focus, touch, off screen and hidden tab, a pause/play button, and no auto-slide under reduced motion.
- **New interface text:** the greeting "Hello! Welcome to Tip Top Consultancy. How can we help you today?", three quick replies, "Place an order", and "Messages go to our WhatsApp, +250 788 252 005".
- **Tested:** auto-slide, hover pause and the pause button; every chat entry point; Esc to close; focus moving to the message box. On an emulated Pixel 7, sending makes no new tab, the page stays on the site, and the app link is requested. Layout and console are clean at all four widths.

## Link checklist (checked in a real browser)

| Where | Link | Goes to |
|---|---|---|
| Header (all pages) | Logo / Home | `/` |
| | About | `/about` |
| | Services / Our Services (mobile) | `/#services` |
| | Buy Online / Shop All Products (mobile) | `/shop` |
| | Get in Touch / Contact Us (mobile) | Opens the in-page chat panel |
| Home hero | Explore Products | `#services` |
| | Contact Us | Opens the chat panel |
| Home category bar | Learning Toys / Learning Books / Charts | `#learning-toys` / `#learning-books` / `#charts` (these sections now exist) |
| | ECD Aligned Materials | `#learning-books` (the ECD-syllabus books; there was never an `#ecd-materials` section) |
| Home service cards | Shop Toys / Shop Books / Shop Charts | `/shop#toys` / `/shop#books` / `/shop#charts` |
| | Learn More | `/#consultancy` |
| Home consultancy | Request Consultation | Opens the chat panel with a message already written |
| About service cards | Shop Books / Shop Toys / Shop Charts | `/shop#books` / `/shop#toys` / `/shop#charts` |
| | Visit Shop | `/shop` (was the non-existent `#shop`) |
| Shop category bar (sticky) | Learning Toys / Educational Books / Charts & Flashcards | `#toys` / `#books` / `#charts` |
| Contact cards (Home, About) | Phone numbers | `tel:+250788252005`, `tel:+256706438476` |
| | WhatsApp +250 788 252 005 | `https://wa.me/250788252005` (new tab) |
| | Email | `mailto:tiptopconsultancy2@gmail.com` |
| | Facebook Page / YouTube Channel | Facebook and YouTube URLs, new tab, `rel="noopener noreferrer"` |
| Footer (all pages) | Home / About / Services / Buy Online / Contact Us | `/` / `/about` / `/#services` / `/shop` / `/#contact` |
| | All Products / Learning Toys / Learning Books / Charts & Flashcards | `/shop#all-products` / `/shop#toys` / `/shop#books` / `/shop#charts` |
| | Facebook / YouTube / Email Us, phones, email | new tab with noopener noreferrer / `mailto:` / `tel:` |
| Order modal | WhatsApp Support | `https://wa.me/250788252005` |
| | Send Order via WhatsApp | `https://wa.me/250788252005?text=<order>` |
| Floating button (all pages) | WhatsApp | `https://wa.me/250788252005` |
| 404 | Back to Home / Visit Shop / Contact Us | `/` / `/shop` / `/#contact` |

Buttons: every product's **Order** button opens the modal with that product selected. **Place a Custom Order** (Home, Shop) opens custom mode. **Send Message** submits the contact form. Carousel arrows, the lightbox arrows, close and Esc, and the mobile menu toggle were all tested.

Notes on the original brief: `#consultancy` did exist on the old Home page, so "Learn More" already worked there. On About, `#services` and `#contact` existed on that page, but `#home` did not.

## Content issues found and left unchanged

1. **Duplicate product names** (different photos): Wild Animals Puzzle Board (No. 08 and 06), Colorful ABC Alphabet Puzzle Board (01 "Curiosity" and 05 "Building"), Shape Puzzle (17 and 20), Numeric plus Fruits Flashcards (10 and 11, identical description), Alphabet plus Vegetables Flashcards (09 and 13), and "Domestic and wild animals flashcards" (a wall chart No. 02 and a flashcard box No. 12). The order dropdown shows the number next to each one so customers can tell them apart.
2. **Card numbers** repeat and skip: 01, 03, 05, 06 and 07 each appear twice among the toys, then jump 14, 15, 16, 17, 19, 20, 22–26.
3. **Missing prices:** Sliding tiles tray, Shape Sorting Box, and all five wall charts (Alphabet Wall Chart, Domestic and wild animals flashcards No. 02, Number Wall Chart, Science Wall Chart, Flashcard Collection).
4. **Price conflict:** Activity Book, Health & Wellness, Numeracy Book, Language Arts and Science Book were 2.5$ on Home but had no price on Shop. The 2.5$ was kept.
5. **Home and Shop lists differed:** "Shape Sorting Box" was only on Shop, and the five flashcard boxes (A–E photos) were only on Home, inside the *toys* carousel. Both are now in the single list, and the flashcard boxes appear under Charts & Flashcards.
6. **Typos and inconsistencies:** "Arthimetic Board" (Arithmetic), and its description talks about shape matching and geometry rather than arithmetic. "We have everything a child needs learn and grow." is missing "to". "recognitive development" on Home vs "recognition development" on About. "Child friendly" vs "Child-friendly". "Learning wall Charts" (lowercase w). "Sliding tiles tray" and "Domestic and wild animals flashcards" in lowercase. The tag "LEARNING TOYS" is all caps on one product. The consultancy paragraph ends without a full stop. The tagline is "Learn for change" but the page title says "Learning for change".
7. **Placeholder descriptions that customers see in the order modal:** "...image added as the first slide in the Learning Toys carousel." (Letter & Number Blocks Set), "...added to the Learning Toys carousel." (Color Sorter Board, Rainbow Puzzle, Spindle Box), and "...image added to the carousel." (Communication Means Toys).
8. **Odd tags** that look like template leftovers: Abacus "Senses", Arthimetic Board "Social Skills", Colorful ABC Alphabet Puzzle Board "Building", Shape Sorting Box "Expression", Building Blocks Set "Development".
9. **Home contact form placeholder:** First Name says "Letter & Number Blocks set". About's says "e.g. Isabelle".
10. The Shop order modal says "we deliver to you free!", but the Home one doesn't mention free delivery.
11. The Science Wall Chart description differs between pages: Home ends "...for young explorers." and Shop doesn't. The Home version was kept.
12. The "Domestic and wild animals flashcards" chart description mentions "food".
13. The old order message footer said "Sent from tiptop-website.vercel.app", a different domain. It now uses `NEXT_PUBLIC_SITE_URL`.
14. Unused or duplicate photos in the old `photos/` folder were not copied: `home.jpeg` and `homepage.jpeg` (identical), `image.png` (same as `toy-image.png`), `color sorter.jpeg` (same as `color-sorter.jpeg`), `Spindle box.jpeg` (same as `spindle-box.jpeg`), `g.jpeg`, and five WhatsApp images that no page used. `f.jpeg`, the old hero fallback, was copied but isn't used.

## Verification

- `npm run lint`: 0 problems. `npm run build`: passes, and all pages are static except `/api/contact`.
- Playwright at 360, 768, 1024 and 1440px on `/`, `/about`, `/shop` and a 404 found no horizontal scroll, no console errors and no warnings (dev and production). The first run found a horizontal overflow in the contact section at 360px, which is fixed.
- Order flow: the generated URL starts with `https://wa.me/250788252005?text=` and contains product, number, quantity, name, phone, WhatsApp, country, address and special request. An empty submit shows 6 field errors and opens nothing. Esc, backdrop click and the focus trap work, and page scroll locks and unlocks.
- Contact form: client and server validation, the WhatsApp fallback with no key, and the error state when Resend fails all work.
- Grep: no emoji or symbol characters in the source. `.html` appears only in the three redirects and in code comments.
- Limits of the test environment: Cloudinary, Google Fonts and wa.me were unreachable there. Screenshots used placeholders for Cloudinary images, and the font came from the same Fredoka font files via npm. Check the Cloudinary images once on a Vercel preview.
