import type { ProductCategory } from '~/types/product'

// Shared, so the category in the product breadcrumb can open the shelf already filtered
export const useShopFilter = () => useState<ProductCategory | 'All'>('shopFilter', () => 'All')
