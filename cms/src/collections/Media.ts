import type { CollectionConfig } from 'payload'

import { authenticated } from '../access/publishedOnly'

export const Media: CollectionConfig = {
  slug: 'media',
  upload: {
    crop: false,
    focalPoint: false,
  },
  access: {
    read: () => true,
    create: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
    },
    {
      name: 'internalImageName',
      type: 'text',
    },
  ],
}
