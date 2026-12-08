import type {StructureResolver} from 'sanity/structure'

export const SINGLETON_TYPES = new Set(['page', 'siteSettings', 'homePage'])

/** Fixed pages of the site. The URL of each page is defined in the website code. */
export const PAGES = [
  {id: 'page-about', title: 'About / Informazioni'},
  {id: 'page-contacts', title: 'Contacts / Contatti'},
  {id: 'page-residency-programs', title: 'Residency programs / Programmi di residenza'},
  {id: 'page-open-calls', title: 'Open calls'},
  {id: 'page-archive', title: 'Archive / Archivio'},
]

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Contenuti')
    .items([
      S.listItem()
        .id('homePage')
        .title('Home')
        .schemaType('homePage')
        .child(S.document().schemaType('homePage').documentId('homePage').title('Home')),
      S.documentTypeListItem('project').title('Progetti ed eventi'),
      S.documentTypeListItem('product').title('Shop: prodotti'),
      S.divider(),
      S.listItem()
        .title('Pagine')
        .child(
          S.list()
            .title('Pagine')
            .items([
              ...PAGES.map(({id, title}) =>
                S.listItem()
                  .id(id)
                  .title(title)
                  .schemaType('page')
                  .child(S.document().schemaType('page').documentId(id).title(title)),
              ),
              S.divider(),
              S.documentTypeListItem('customPage').title('Pagine libere'),
            ]),
        ),
      S.listItem()
        .id('siteSettings')
        .title('Impostazioni del sito')
        .schemaType('siteSettings')
        .child(S.document().schemaType('siteSettings').documentId('siteSettings').title('Impostazioni del sito')),
    ])
