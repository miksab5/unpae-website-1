import {query, t, type SanityImage} from './sanity'
import type {Lang, PageKey} from './i18n'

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

export const getPage = (key: PageKey, lang: Lang) =>
  query<{title?: string; sections?: Section[]} | null>(
    `*[_id == $id][0]{
      "title": ${t('title', lang)},
      "sections": sections[]{
        _type, _key, extraSpacing, images,
        "heading": ${t('heading', lang)},
        "body": ${t('body', lang)}
      }
    }`,
    {id: `page-${key}`},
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

export type CustomPage = {
  _id: string
  title?: string
  slug: Record<Lang, string>
  showInMenu?: boolean
  menuPosition?: string
}

/** "Pagine libere" created in the Studio (only those with both addresses) */
export const getCustomPages = (lang: Lang) =>
  query<CustomPage[]>(
    `*[_type == "customPage" && defined(slugIt.current) && defined(slugEn.current) && !(_id in path("drafts.**"))]
      | order(_createdAt asc){
        _id,
        "title": ${t('title', lang)},
        "slug": {"it": slugIt.current, "en": slugEn.current},
        showInMenu, menuPosition
      }`,
  )

export const getCustomPage = (id: string, lang: Lang) =>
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
