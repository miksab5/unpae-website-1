import {defineField, defineType} from 'sanity'
import {BlockContentIcon} from '@sanity/icons/BlockContent'

export const textBox = defineType({
  name: 'textBox',
  title: 'Riquadro di testo',
  type: 'object',
  icon: BlockContentIcon,
  fields: [
    defineField({
      name: 'heading',
      title: 'Titolo sottolineato (opzionale)',
      type: 'internationalizedArrayString',
    }),
    defineField({name: 'body', title: 'Testo', type: 'internationalizedArrayBlockContent'}),
    defineField({
      name: 'extraSpacing',
      title: 'Spazio extra sotto',
      type: 'boolean',
      initialValue: false,
    }),
  ],
  preview: {
    select: {heading: 'heading', body: 'body'},
    prepare: ({heading, body}) => {
      const firstBlock = body?.find((t: {language?: string}) => t.language === 'it')?.value?.[0]
      const text = firstBlock?.children?.map((c: {text?: string}) => c.text).join('')
      return {title: heading?.find((t: {language?: string}) => t.language === 'it')?.value || text || 'Riquadro di testo'}
    },
  },
})
