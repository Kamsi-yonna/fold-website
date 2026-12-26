export type ProductCategory = 'Notebooks' | 'Pens & Pencils' | 'Paper Pads'

export interface ProductImage {
  src: string
  alt: string
  width: number
  height: number
}

export interface ProductColor {
  name: string
  swatchClass?: string
  // Shown instead of the product's own images when this color is chosen
  images?: ProductImage[]
}

export interface Product {
  slug: string
  code: string
  name: string
  category: ProductCategory
  price: number
  spec: string
  binding: string
  description: string
  isNewRelease?: boolean
  colors?: ProductColor[]
  // The first image is used on the shop card. Extra images become thumbnails
  images: ProductImage[]
}
