import {defineField, defineType} from 'sanity'
import {TagIcon} from '@sanity/icons/Tag'
import {entryFields} from './entry-fields'

export const product = defineType({
  name: 'product',
  title: 'Prodotto',
  type: 'document',
  icon: TagIcon,
  fields: [
    ...entryFields.slice(0, 2),
    defineField({
      name: 'details',
      title: 'Dettagli',
      type: 'internationalizedArrayBlockContent',
      description: 'Formato, prezzo, disponibilità e link "Order" (usa un link mailto: sottolineato).',
    }),
    ...entryFields.slice(2),
  ],
  orderings: [{title: 'Ordine', name: 'order', by: [{field: 'orderRank', direction: 'asc'}]}],
  preview: {select: {title: 'title', media: 'gallery.images.0'}},
})
