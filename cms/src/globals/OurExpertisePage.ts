import type { GlobalConfig } from 'payload'

import { authenticated, publishedOrAuthenticated } from '../access/publishedOnly'
import { fixedArray, mediaField, textField, textareaField } from '../fields/common'
import { triggerPagesDeployAfterChange } from '../hooks/triggerPagesDeploy'

const titleField = [textField('title', 'Title', true)]
const titleAndDescriptionFields = [
  textField('title', 'Title', true),
  textareaField('description', 'Description', true),
]

export const OurExpertisePage: GlobalConfig = {
  slug: 'our-expertise-page',
  label: 'Our Expertise Page',
  access: {
    read: publishedOrAuthenticated,
    readVersions: authenticated,
    update: authenticated,
  },
  hooks: {
    afterChange: [triggerPagesDeployAfterChange],
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          name: 'heroIntroduction',
          label: 'Hero And Introduction',
          fields: [
            textField('heading', 'Heading', true),
            textareaField('subheading', 'Subheading', true),
            fixedArray('paragraphs', 'Paragraphs', 2, 2, [
              textareaField('text', 'Paragraph', true),
            ]),
            mediaField('image', 'Image', true),
          ],
        },
        {
          label: 'Areas Of Expertise',
          fields: [mediaField('areasOfExpertiseImage', 'Areas of expertise image', true)],
        },
        {
          name: 'regionalEngagements',
          label: 'Regional Engagements',
          fields: [
            textField('heading', 'Heading', true),
            textField('description', 'Description', true),
            textareaField('summary', 'Summary', true),
            fixedArray('regions', 'Regions', 4, 4, titleField),
          ],
        },
        {
          name: 'regionalWork',
          label: 'Regional Work',
          fields: [
            textField('subheading', 'Subheading', true),
            fixedArray('items', 'Regional work items', 6, 6, titleField),
          ],
        },
        {
          name: 'whyHealthStrat',
          label: 'Why HealthStrat',
          fields: [
            textField('heading', 'Heading', true),
            textareaField('subheading', 'Subheading', true),
            fixedArray('items', 'Reasons', 5, 5, titleAndDescriptionFields),
          ],
        },
        {
          name: 'finalCTA',
          label: 'Final Call To Action',
          fields: [
            textField('eyebrowLabel', 'Eyebrow label', true),
            textareaField('heading', 'Heading', true),
            mediaField('backgroundImage', 'Background image', true),
            textField('primaryButtonLabel', 'Primary button label', true),
            textField('whatsAppButtonLabel', 'WhatsApp button label', true),
          ],
        },
        {
          name: 'seo',
          label: 'SEO',
          fields: [
            textField('metaTitle', 'Meta title', true),
            textareaField('metaDescription', 'Meta description', true),
            mediaField('socialSharingImage', 'Social sharing image', true),
          ],
        },
      ],
    },
  ],
  versions: {
    drafts: true,
    max: 20,
  },
}
