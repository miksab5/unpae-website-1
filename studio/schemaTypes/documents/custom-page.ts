import {defineArrayMember, defineField, defineType, type SlugRule} from 'sanity'
import {DocumentTextIcon} from '@sanity/icons/DocumentText'

/** URLs already used by the fixed pages of the site: a free page cannot take them */
const RESERVED = ['about', 'informazioni', 'contacts', 'contatti', 'residency-programs', 'programmi-di-residenza', 'open-calls', 'open-call', 'shop', 'archive', 'archivio', 'img', 'scripts', 'fonts']

/** Where the page appears in the menu: after which fixed item */
export const MENU_POSITIONS = [
  {title: 'Dopo Home', value: 'home'},
  {title: 'Dopo Informazioni', value: 'about'},
  {title: 'Dopo Contatti', value: 'contacts'},
  {title: 'Dopo Programmi di residenza', value: 'residency-programs'},
  {title: 'Dopo Open call', value: 'open-calls'},
  {title: 'Dopo Shop', value: 'shop'},
  {title: 'Dopo Archivio (in fondo)', value: 'archive'},
]

const titleIn = (lang: string) => (doc: {title?: {language?: string; value?: string}[]}) =>
  doc.title?.find((t) => t.language === lang)?.value ?? ''

const slugField = (lang: 'it' | 'en', label: string) =>
  defineField({
    name: lang === 'it' ? 'slugIt' : 'slugEn',
    title: `Indirizzo ${label}`,
    description: `La pagina sarà su unpae.com/${lang}/… Premi “Generate” per crearlo dal titolo.`,
    type: 'slug',
    options: {source: titleIn(lang) as never, maxLength: 80},
    validation: (rule: SlugRule) =>
      rule.required().custom((slug) =>
        slug?.current && RESERVED.includes(slug.current) ? 'Questo indirizzo è già usato da una pagina fissa' : true,
      ),
  })

export const customPage = defineType({
  name: 'customPage',
  title: 'Pagina libera',
  type: 'document',
  icon: DocumentTextIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Titolo (nel menu)',
      type: 'internationalizedArrayString',
      validation: (rule) => rule.required(),
    }),
    slugField('it', 'italiano'),
    slugField('en', 'inglese'),
    defineField({
      name: 'showInMenu',
      title: 'Mostra nel menu',
      description: 'Se spento, la pagina esiste ma si raggiunge solo con il link diretto.',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'menuPosition',
      title: 'Posizione nel menu',
      type: 'string',
      options: {list: MENU_POSITIONS},
      initialValue: 'archive',
      hidden: ({document}) => document?.showInMenu === false,
    }),
    defineField({
      name: 'sections',
      title: 'Contenuto',
      type: 'array',
      of: [defineArrayMember({type: 'textBox'}), defineArrayMember({type: 'gallery'})],
    }),
  ],
  preview: {
    select: {title: 'title', slug: 'slugIt.current'},
    prepare: ({title, slug}) => ({
      title: title?.map((t: {value?: string}) => t.value).filter(Boolean).join(' / ') || 'Pagina senza titolo',
      subtitle: slug ? `/it/${slug}` : undefined,
    }),
  },
})
