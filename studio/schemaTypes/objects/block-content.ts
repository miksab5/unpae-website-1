import {defineArrayMember, defineField, defineType} from 'sanity'

const linkAnnotation = defineArrayMember({
  name: 'link',
  type: 'object',
  title: 'Link',
  fields: [
    defineField({
      name: 'href',
      type: 'url',
      title: 'URL',
      validation: (rule) =>
        rule.uri({allowRelative: true, scheme: ['http', 'https', 'mailto', 'tel']}),
    }),
    defineField({
      name: 'highlight',
      type: 'boolean',
      title: 'Sottolineato',
      description: 'Mostra il link sottolineato (es. il pulsante "Order" nello shop).',
      initialValue: false,
    }),
  ],
})

/** Rich text used for paragraphs, lists and headings inside a box. */
export const blockContent = defineType({
  name: 'blockContent',
  title: 'Testo',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [
        {title: 'Paragrafo', value: 'normal'},
        {title: 'Titolo grande', value: 'h2'},
        {title: 'Titolo sottolineato', value: 'h3'},
        {title: 'Sottotitolo piccolo', value: 'h4'},
      ],
      lists: [{title: 'Elenco', value: 'bullet'}],
      marks: {
        decorators: [{title: 'Corsivo', value: 'em'}],
        annotations: [linkAnnotation],
      },
    }),
  ],
})

/** Big title lines (each line is shown as a large heading). */
export const headlineContent = defineType({
  name: 'headlineContent',
  title: 'Titolo',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [{title: 'Riga del titolo', value: 'normal'}],
      lists: [],
      marks: {
        decorators: [{title: 'Corsivo', value: 'em'}],
        annotations: [linkAnnotation],
      },
    }),
  ],
})
