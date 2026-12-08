import {defineField} from 'sanity'

/** Fields shared by projects (home) and products (shop). */
export const entryFields = [
  defineField({
    name: 'title',
    title: 'Nome interno',
    type: 'string',
    description: 'Usato solo nel CMS per riconoscere il contenuto.',
    validation: (rule) => rule.required(),
  }),
  defineField({
    name: 'headline',
    title: 'Titolo',
    type: 'internationalizedArrayHeadlineContent',
    description: 'Ogni riga diventa una riga del titolo grande.',
  }),
  defineField({name: 'gallery', title: 'Immagini', type: 'gallery'}),
  defineField({name: 'body', title: 'Testo', type: 'internationalizedArrayBlockContent'}),
  defineField({
    name: 'orderRank',
    title: 'Ordine',
    type: 'number',
    description: 'Numero più basso = mostrato prima.',
    initialValue: 100,
  }),
]
