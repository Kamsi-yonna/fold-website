# FOLD

The website for FOLD, a made-up stationery and paper goods brand. It is a portfolio project: the checkout, the newsletter and the social links are placeholders, and nothing is sold, sent or saved online.

Designed in Webflow, then built with Nuxt 4 from `boilerplate-v26`.

## Start it

You need [Node.js](https://nodejs.org) 24 and pnpm. To install pnpm, run `npm install -g pnpm`.

1. Open this folder in VS Code and open the terminal.
2. Run:

```bash
pnpm install
pnpm dev
```

3. Open <http://localhost:3002>.

## Commands

| Command | What it does |
| --- | --- |
| `pnpm dev` | Runs the site on your computer |
| `pnpm generate` | Builds the finished site into `.output/public` |
| `pnpm preview` | Runs the finished build on your computer |
| `pnpm lint:fix` | Tidies the code style |
| `pnpm typecheck` | Looks for type mistakes |

## Where things are

```text
app/
  data/
    products.ts    All six products. Change a price, text or photo here
    links.ts       Menu links, social names and the credit in the footer
  pages/
    index.vue              Home
    products/[slug].vue    One page that serves every product
    checkout.vue           Bag, delivery form, summary and the order message
  error.vue                The 404 page
  layouts/default.vue      Page wrapper, menu, footer, bag panel and message
  components/
    partials/      SiteNavbar, SiteFooter, NewsletterForm
    home/          HomeHero, HomeShop, ShopCard, HomeEthos and its three drawings
    product/       Breadcrumb, gallery, info, colors, tabs and More from the shelf
    bag/           BagPanel, BagItemList, ShippingBar
    checkout/      CheckoutItems, CheckoutForm, CheckoutSummary
    widgets/       BrandMark, NewReleaseTag, QuantityStepper, ToastMessage, CustomCursor, PageCurtain, BlankSheet
  composables/     useBag, useBagPanel, useToast, useShopFilter, usePageMeta, and the motion helpers
  plugins/         motion (Lenis and GSAP) and bag (remembers the bag in this browser)
  assets/css/
    tailwind/      Colors and fonts. Also gives you classes like bg-accent
    site/          The Webflow classes, one file per part of the site
public/images/     Photos (webp)
```

The structure is the same as in Webflow: page-wrapper, main-wrapper, section, container. The class names are the same too.

## Motion

| To change | Go to |
| --- | --- |
| Scroll speed | `lerp` in `app/plugins/motion.client.ts`. Lower is slower |
| Hover speed | `--speed-slow` in `app/assets/css/site/motion.css` |
| The cursor dot and its beep | `app/assets/css/site/cursor.css` |
| The sheet between pages | `coverPage` and `uncoverPage` in `app/plugins/motion.client.ts` |
| The bag panel | the end of `app/assets/css/site/bag.css` |
| The folding sheet on the 404 page | `app/components/widgets/BlankSheet.vue` |
| The beep on the Smyth-sewn drawing | the four numbers at the top of `BindingDrawing.vue` |
| The three drawings | `PaperDrawing`, `BindingDrawing` and `CoverDrawing` in `app/components/home` |

To reveal something as it scrolls into view, add `data-reveal="up"`, `"lines"`, `"wipe"` or `"unroll"` to it. The section around it needs `useReveal(root)`, as in `HomeEthos.vue`.

People who have reduced motion switched on get the site without the animations, and touch screens keep their normal cursor.

## Add a product

1. Put the photo in `public/images` as a square `.webp`, 1024 x 1024.
2. Copy a product in `app/data/products.ts` and change its details. The `slug` becomes its address.

The shelf, category counts and product page update by themselves. Give a product more than one photo and it gets the thumbnail strip. Give a color its own `images` and they show when that color is chosen.

## Going live

The site is on Netlify at <https://fold-store.netlify.app>. Every push to GitHub updates it.

`netlify.toml` holds the settings: the build command, the folder to publish, and these two values.

| Name | Value |
| --- | --- |
| `APP_ENV` | `production`. Without it the site is hidden from Google |
| `SITE_URL` | The live address, so shared links show the picture. Change it if the address changes |
