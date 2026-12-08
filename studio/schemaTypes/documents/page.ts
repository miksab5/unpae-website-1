import {defineArrayMember, defineField, defineType, type SlugRule} from 'sanity'
import {DocumentIcon} from '@sanity/icons/Document'

/** Paths used by the website's files: a page cannot take them */
const RESERVED = ['img', 'scripts', 'fonts', '_astro']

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
        slug?.current && RESERVED.includes(slug.current) ? 'Questo indirizzo è riservato al sito' : true,
      ),
  })

export const page = defineType({
  name: 'page',
  title: 'Pagina',
  type: 'document',
  icon: DocumentIcon,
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
      name: 'sections',
      title: 'Contenuto',
      description: 'Blocchi di testo, gallerie e, se serve, la lista dei prodotti dello shop.',
      type: 'array',
      of: [
        defineArrayMember({type: 'textBox'}),
        defineArrayMember({type: 'gallery'}),
        defineArrayMember({type: 'productList'}),
      ],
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
