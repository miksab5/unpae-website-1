import {defineArrayMember, defineField, defineType} from 'sanity'
import {DocumentIcon} from '@sanity/icons/Document'

export const page = defineType({
  name: 'page',
  title: 'Pagina',
  type: 'document',
  icon: DocumentIcon,
  fields: [
    defineField({name: 'title', title: 'Titolo (nel menu)', type: 'internationalizedArrayString'}),
    defineField({
      name: 'sections',
      title: 'Contenuto',
      type: 'array',
      of: [defineArrayMember({type: 'textBox'}), defineArrayMember({type: 'gallery'})],
    }),
  ],
  preview: {
    select: {title: 'title'},
    prepare: ({title}) => ({title: title?.map((t: {value?: string}) => t.value).join(' / ')}),
  },
})
