import {defineField, defineType} from 'sanity'
import {CalendarIcon} from '@sanity/icons/Calendar'
import {entryFields} from './entry-fields'

const [title, headline, gallery, body] = entryFields

export const project = defineType({
  name: 'project',
  title: 'Progetto / evento',
  type: 'document',
  icon: CalendarIcon,
  fields: [
    title,
    defineField({
      name: 'dateLabel',
      title: 'Data',
      type: 'internationalizedArrayString',
      description: 'Testo libero, es. "April 2023 — ongoing".',
    }),
    headline,
    gallery,
    body,
    defineField({
      name: 'highlightColor',
      title: 'Colore di sfondo del titolo (opzionale)',
      type: 'string',
      description: 'Colore CSS, es. rgba(255, 57, 57, 0.8). Lascia vuoto per il bianco.',
    }),
  ],
  preview: {
    select: {title: 'title', date: 'dateLabel', media: 'gallery.images.0'},
    prepare: ({title, date, media}) => ({
      title,
      subtitle: date?.find((t: {language?: string}) => t.language === 'it')?.value,
      media,
    }),
  },
})
