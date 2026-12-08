import {defineField, defineType} from 'sanity'
import {BasketIcon} from '@sanity/icons/Basket'

/** Shows all the products of "Shop: prodotti", in their order */
export const productList = defineType({
  name: 'productList',
  title: 'Prodotti dello shop',
  type: 'object',
  icon: BasketIcon,
  fields: [
    defineField({
      name: 'note',
      title: 'Nota',
      type: 'string',
      readOnly: true,
      initialValue: 'Qui compaiono tutti i prodotti di “Shop: prodotti”',
      description: 'I prodotti si modificano e si ordinano in “Shop: prodotti”.',
    }),
  ],
  preview: {prepare: () => ({title: 'Prodotti dello shop', subtitle: 'Tutti i prodotti, nel loro ordine'})},
})
