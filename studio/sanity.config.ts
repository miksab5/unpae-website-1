import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {internationalizedArray} from 'sanity-plugin-internationalized-array'
import {schemaTypes} from './schemaTypes'
import {structure, SINGLETON_TYPES} from './structure'
import {LANGUAGES} from './languages'

export default defineConfig({
  name: 'default',
  title: 'Unpae',
  projectId: process.env.SANITY_STUDIO_PROJECT_ID || 'g7dqxq71',
  dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  plugins: [
    structureTool({structure}),
    internationalizedArray({
      languages: LANGUAGES,
      defaultLanguages: ['it', 'en'],
      fieldTypes: ['string', 'blockContent', 'headlineContent'],
      buttonLocations: ['field'],
      languageFilter: {documentTypes: ['project', 'product', 'page', 'customPage', 'siteSettings']},
    }),
    visionTool(),
  ],
  schema: {
    types: schemaTypes,
    templates: (prev) => prev.filter(({schemaType}) => !SINGLETON_TYPES.has(schemaType)),
  },
  document: {
    actions: (prev, {schemaType}) =>
      SINGLETON_TYPES.has(schemaType)
        ? prev.filter(({action}) => action && !['duplicate', 'delete', 'unpublish'].includes(action))
        : prev,
  },
})
