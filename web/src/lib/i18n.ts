export const LANGS = ['it', 'en'] as const
export type Lang = (typeof LANGS)[number]

export const UI = {
  en: {
    home: 'Home',
    support: 'Support us',
    otherLanguage: 'Italian',
    menu: 'Menu',
    close: 'Close',
    readMore: 'Read more',
    readLess: 'Read less',
  },
  it: {
    home: 'Home',
    support: 'Sostienici',
    otherLanguage: 'English',
    menu: 'Menu',
    close: 'Chiudi',
    readMore: 'Leggi tutto',
    readLess: 'Mostra meno',
  },
} satisfies Record<Lang, Record<string, string>>

export const homePath = (lang: Lang) => `/${lang}/`

export function otherLang(lang: Lang): Lang {
  return lang === 'it' ? 'en' : 'it'
}
