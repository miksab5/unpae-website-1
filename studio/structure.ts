import type {StructureResolver} from 'sanity/structure'

export const SINGLETON_TYPES = new Set(['siteSettings', 'homePage', 'navigation'])

const singleton = (S: Parameters<StructureResolver>[0], type: string, title: string) =>
  S.listItem().id(type).title(title).schemaType(type).child(S.document().schemaType(type).documentId(type).title(title))

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Contenuti')
    .items([
      singleton(S, 'homePage', 'Home'),
      singleton(S, 'navigation', 'Navigazione'),
      S.divider(),
      S.documentTypeListItem('page').title('Pagine'),
      S.documentTypeListItem('project').title('Progetti ed eventi'),
      S.documentTypeListItem('product').title('Shop: prodotti'),
      S.divider(),
      singleton(S, 'siteSettings', 'Impostazioni del sito'),
    ])
