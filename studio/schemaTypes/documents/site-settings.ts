import {defineField, defineType} from 'sanity'
import {CogIcon} from '@sanity/icons/Cog'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Impostazioni del sito',
  type: 'document',
  icon: CogIcon,
  fields: [
    defineField({name: 'supportUrl', title: 'Link "Support us" (PayPal)', type: 'url'}),
    defineField({name: 'newsletterUrl', title: 'Link iscrizione newsletter', type: 'url'}),
    defineField({
      name: 'newsletterText',
      title: 'Testo del riquadro newsletter',
      type: 'internationalizedArrayString',
    }),
    defineField({name: 'footerText', title: 'Testo del footer', type: 'internationalizedArrayString'}),
    defineField({
      name: 'metaDescription',
      title: 'Descrizione per Google e social',
      type: 'internationalizedArrayString',
    }),
  ],
  preview: {prepare: () => ({title: 'Impostazioni del sito'})},
})
