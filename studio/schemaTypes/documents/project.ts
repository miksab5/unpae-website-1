import {defineField, defineType} from 'sanity'
import {CalendarIcon} from '@sanity/icons/Calendar'
import {entryFields} from './entry-fields'

export const project = defineType({
  name: 'project',
  title: 'Progetto / evento',
  type: 'document',
  icon: CalendarIcon,
  fields: [
    entryFields[0],
    defineField({
      name: 'dateLabel',
      title: 'Data',
      type: 'internationalizedArrayString',
      description: 'Testo libero, es. "April 2023 — ongoing".',
    }),
    ...entryFields.slice(1),
    defineField({
      name: 'showOnHome',
      title: 'Mostra in home',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'highlightColor',
      title: 'Colore di sfondo del titolo (opzionale)',
      type: 'string',
      description: 'Colore CSS, es. rgba(255, 57, 57, 0.8). Lascia vuoto per il bianco.',
    }),
  ],
  orderings: [{title: 'Ordine', name: 'order', by: [{field: 'orderRank', direction: 'asc'}]}],
  preview: {
    select: {title: 'title', date: 'dateLabel', media: 'gallery.images.0', home: 'showOnHome'},
    prepare: ({title, date, media, home}) => ({
      title,
      subtitle: [date?.find((t: {language?: string}) => t.language === 'it')?.value, home === false ? 'nascosto dalla home' : null]
        .filter(Boolean)
        .join(' · '),
      media,
    }),
  },
})
