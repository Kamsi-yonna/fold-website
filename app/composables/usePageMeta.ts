// Sets the browser tab, search and share text for a page
export const usePageMeta = (options: { title?: string, description?: string } = {}) => {
  const metaDef = useDefault('meta')
  const siteURL = useRuntimeConfig().public.siteURL.replace(/\/$/, '')

  const title = options.title
    ? `${options.title} | ${metaDef.title}`
    : `${metaDef.title} | Stationery and paper goods`
  const description = options.description ?? metaDef.description

  useSeoMeta({
    title,
    ogTitle: title,
    description,
    ogDescription: description,
    ogImage: `${siteURL}/share.jpg`,
    twitterCard: 'summary_large_image'
  })
}
