import {defineArrayMember, defineField, defineType} from 'sanity'
import {ImagesIcon} from '@sanity/icons/Images'

export const gallery = defineType({
  name: 'gallery',
  title: 'Galleria immagini',
  type: 'object',
  icon: ImagesIcon,
  fields: [
    defineField({
      name: 'images',
      title: 'Immagini',
      type: 'array',
      options: {layout: 'grid'},
      of: [
        defineArrayMember({
          type: 'image',
          options: {hotspot: true},
          fields: [defineField({name: 'alt', type: 'string', title: 'Testo alternativo'})],
        }),
      ],
    }),
  ],
  preview: {
    select: {images: 'images', image: 'images.0'},
    prepare: ({images, image}) => ({
      title: `Galleria (${images?.length ?? 0} immagini)`,
      media: image,
    }),
  },
})
