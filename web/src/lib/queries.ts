import {query, t, type SanityImage} from './sanity'
import type {Lang} from './i18n'

type PortableText = unknown[]

export type Entry = {
  _id: string
  date?: string
  headline?: PortableText
  details?: PortableText
  body?: PortableText
  highlightColor?: string
  images?: SanityImage[]
}

export type Section =
  | {_type: 'textBox'; _key: string; heading?: string; body?: PortableText; extraSpacing?: boolean}
  | {_type: 'gallery'; _key: string; images?: SanityImage[]}
  | {_type: 'productList'; _key: string}

export type Settings = {
  supportUrl?: string
  newsletterUrl?: string
  newsletterText?: string
  footerText?: string
  metaDescription?: string
}

const entryProjection = (lang: Lang) => `{
  _id,
  "date": ${t('dateLabel', lang)},
  "headline": ${t('headline', lang)},
  "details": ${t('details', lang)},
  "body": ${t('body', lang)},
  highlightColor,
  "images": gallery.images
}`

/** Projects chosen (and ordered) in the "Home" document of the Studio */
export const getProjects = async (lang: Lang) =>
  (await query<(Entry | null)[] | null>(
    `*[_id == "homePage"][0].projects[]-> ${entryProjection(lang)}`,
  ))?.filter((entry): entry is Entry => Boolean(entry)) ?? []

export const getProducts = (lang: Lang) =>
  query<Entry[]>(`*[_type == "product"] | order(orderRank asc) ${entryProjection(lang)}`)

export type Page = {
  _id: string
  title?: string
  slug: Record<Lang, string | undefined>
}

/** Addresses of the original pages, used until they are set in the Studio */
const ORIGINAL_ADDRESSES: Record<string, Record<Lang, string>> = {
  'page-about': {it: 'informazioni', en: 'about'},
  'page-contacts': {it: 'contatti', en: 'contacts'},
  'page-residency-programs': {it: 'programmi-di-residenza', en: 'residency-programs'},
  'page-open-calls': {it: 'open-call', en: 'open-calls'},
  'page-shop': {it: 'shop', en: 'shop'},
  'page-archive': {it: 'archivio', en: 'archive'},
}

/** All pages, plus the ones chosen (and ordered) in "Navigazione" */
export async function getSitePages(lang: Lang) {
  const data = await query<{pages: (Omit<Page, 'slug'> & {slugIt?: string; slugEn?: string})[]; nav: string[] | null}>(
    `{
      "pages": *[_type == "page"]{_id, "title": ${t('title', lang)}, "slugIt": slugIt.current, "slugEn": slugEn.current},
      "nav": *[_id == "navigation"][0].pages[]._ref
    }`,
  )
  const pages: Page[] = data.pages.map(({slugIt, slugEn, ...page}) => ({
    ...page,
    slug: {it: slugIt ?? ORIGINAL_ADDRESSES[page._id]?.it, en: slugEn ?? ORIGINAL_ADDRESSES[page._id]?.en},
  }))
  const byId = new Map(pages.map((page) => [page._id, page]))
  const menu = (data.nav ?? Object.keys(ORIGINAL_ADDRESSES))
    .map((id) => byId.get(id))
    .filter((page): page is Page => Boolean(page?.slug[lang]))
  return {pages, menu}
}

export const getPage = (id: string, lang: Lang) =>
  query<{title?: string; sections?: Section[]} | null>(
    `*[_id == $id][0]{
      "title": ${t('title', lang)},
      "sections": sections[]{
        _type, _key, extraSpacing, images,
        "heading": ${t('heading', lang)},
        "body": ${t('body', lang)}
      }
    }`,
    {id},
  )

export const getSettings = (lang: Lang) =>
  query<Settings | null>(
    `*[_id == "siteSettings"][0]{
      supportUrl, newsletterUrl,
      "newsletterText": ${t('newsletterText', lang)},
      "footerText": ${t('footerText', lang)},
      "metaDescription": ${t('metaDescription', lang)}
    }`,
  )

