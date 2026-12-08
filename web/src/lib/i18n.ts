export const LANGS = ['it', 'en'] as const
export type Lang = (typeof LANGS)[number]

/** Page keys -> URL slug per language. These are the URLs of the current site. */
export const PAGE_SLUGS = {
  about: {en: 'about', it: 'informazioni'},
  contacts: {en: 'contacts', it: 'contatti'},
  'residency-programs': {en: 'residency-programs', it: 'programmi-di-residenza'},
  'open-calls': {en: 'open-calls', it: 'open-call'},
  shop: {en: 'shop', it: 'shop'},
  archive: {en: 'archive', it: 'archivio'},
} as const
export type PageKey = keyof typeof PAGE_SLUGS

export const UI = {
  en: {
    home: 'Home',
    about: 'About',
    contacts: 'Contacts',
    'residency-programs': 'Residency programs',
    'open-calls': 'Open calls',
    shop: 'Shop',
    archive: 'Archive',
    support: 'Support us',
    otherLanguage: 'Italian',
    menu: 'Menu',
    close: 'Close',
    readMore: 'Read more',
    readLess: 'Read less',
  },
  it: {
    home: 'Home',
    about: 'Informazioni',
    contacts: 'Contatti',
    'residency-programs': 'Programmi di residenza',
    'open-calls': 'Open call',
    shop: 'Shop',
    archive: 'Archivio',
    support: 'Sostienici',
    otherLanguage: 'English',
    menu: 'Menu',
    close: 'Chiudi',
    readMore: 'Leggi tutto',
    readLess: 'Mostra meno',
  },
} satisfies Record<Lang, Record<string, string>>

export function pagePath(lang: Lang, key: PageKey | 'home') {
  return key === 'home' ? `/${lang}/` : `/${lang}/${PAGE_SLUGS[key][lang]}`
}

export function otherLang(lang: Lang): Lang {
  return lang === 'it' ? 'en' : 'it'
}
