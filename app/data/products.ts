import type { Product, ProductCategory, ProductImage } from '~/types/product'

// Every product on the site comes from this list. It matches the Webflow Products collection

const square = (file: string, alt: string): ProductImage => ({
  src: `/images/${file}.webp`,
  alt,
  width: 1024,
  height: 1024
})
const wide = (file: string, alt: string): ProductImage => ({
  src: `/images/${file}.webp`,
  alt,
  width: 1152,
  height: 864
})

export const categories: ProductCategory[] = ['Notebooks', 'Pens & Pencils', 'Paper Pads']

export const products: Product[] = [
  {
    slug: 'lay-flat-grid-notebook',
    code: 'FLD-01',
    name: 'No. 01 Lay-Flat Grid Notebook',
    category: 'Notebooks',
    price: 24,
    spec: 'A5 (148 × 210 mm) · 100 GSM · 5mm Grid',
    binding: 'Thread-sewn lay-flat',
    description: 'Opens flat on page one and stays flat to the last. The sections are thread-sewn, so pages stay where you left them. The 100 GSM paper is acid-free, carries a 5mm grid and takes a fountain pen without feathering.',
    isNewRelease: true,
    colors: [
      { name: 'Grey' },
      {
        name: 'Black',
        swatchClass: 'black-swatch',
        images: [
          wide('notebook-cover-black', 'Closed black board notebook with a black cloth spine'),
          wide('notebook-grid', 'Ink line drawn along the 5mm grid')
        ]
      }
    ],
    images: [
      wide('notebook-cover', 'Closed grey board notebook with a black cloth spine'),
      wide('notebook-open', 'Notebook open flat, showing the 5mm grid'),
      wide('notebook-spine', 'Four stacked notebooks with black cloth spines'),
      wide('notebook-grid', 'Ink line drawn along the 5mm grid')
    ]
  },
  {
    slug: 'pocket-dot-memo',
    code: 'FLD-02',
    name: 'No. 02 Pocket Dot Memo',
    category: 'Paper Pads',
    price: 12,
    spec: 'A6 (105 × 148 mm) · 90 GSM · 5mm Dot',
    binding: 'Top-bound, tear-off',
    description: 'A dot-grid memo that fits a shirt pocket. Write it down, tear it off.',
    images: [
      square('pocket-memo', 'Black pocket memo in front of an open dot-grid pad'),
      square('pocket-memo-detail', 'Dot-grid page being torn off the pocket memo')
    ]
  },
  {
    slug: 'drafting-brass-pen',
    code: 'FLD-03',
    name: 'Drafting Brass Pen 0.5',
    category: 'Pens & Pencils',
    price: 38,
    spec: 'Solid brass barrel · 0.5mm',
    binding: '0.5mm brass needle tip',
    description: 'A solid brass barrel with a 0.5mm needle tip. It has some weight to it, and it will mark up with use.',
    images: [
      square('brass-pen', 'Hexagonal brass pen with a knurled grip, lying diagonally'),
      square('brass-pen-detail', 'Closer view of the knurled brass grip and the fine tip')
    ]
  },
  {
    slug: 'tear-off-desk-pad',
    code: 'FLD-04',
    name: 'No. 04 Tear-Off Desk Pad',
    category: 'Paper Pads',
    price: 18,
    spec: 'A4 landscape (297 × 210 mm) · 120 GSM',
    binding: 'Glued top edge, tear-off',
    description: 'A landscape pad that sits under your keyboard hand. When a page is full, tear it off and start the next one.',
    images: [
      square('desk-pad', 'Landscape grid desk pad with one corner lifting'),
      square('desk-pad-detail', 'Corner of the desk pad, showing the black glued edge and the grid')
    ]
  },
  {
    slug: 'hexagonal-pencil-set',
    code: 'FLD-05',
    name: 'Hexagonal HB Pencil Set',
    category: 'Pens & Pencils',
    price: 14,
    spec: 'Pack of 6 · Hexagonal barrel',
    binding: 'HB graphite core',
    description: 'Six HB pencils in a paper band. The barrels are hexagonal, so they stay on the desk.',
    images: [
      square('pencil-set', 'Six black hexagonal pencils in a plain paper band'),
      square('pencil-set-detail', 'Sharpened tips of the six hexagonal pencils')
    ]
  },
  {
    slug: 'index-spec-cards',
    code: 'FLD-06',
    name: 'Index Spec Cards',
    category: 'Paper Pads',
    price: 10,
    spec: '3 × 5 in (76 × 127 mm) · 300 GSM',
    binding: 'Loose cards, unbound',
    description: 'Heavy 300 GSM stock that won’t go limp in your hand. One idea per card, then shuffle.',
    images: [
      square('index-cards', 'Small fanned stack of ruled index cards'),
      square('index-cards-detail', 'Thick stack of index cards with the top card turned')
    ]
  }
]
