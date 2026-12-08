import {defineArrayMember, defineField, defineType} from 'sanity'
import {MenuIcon} from '@sanity/icons/Menu'

export const navigation = defineType({
  name: 'navigation',
  title: 'Navigazione',
  type: 'document',
  icon: MenuIcon,
  fields: [
    defineField({
      name: 'pages',
      title: 'Pagine nel menu',
      description:
        'Scegli le pagine da mostrare nel menu e trascinale per cambiare l’ordine. Home è sempre la prima voce; “Sostienici” e il cambio lingua sono sempre in fondo. Le pagine non inserite qui restano online ma si raggiungono solo con il link diretto.',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: [{type: 'page'}]})],
      validation: (rule) => rule.unique(),
    }),
  ],
  preview: {prepare: () => ({title: 'Navigazione'})},
})
