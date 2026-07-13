import type { GlobalConfig } from 'payload'

import { authenticated, publishedOrAuthenticated } from '../access/publishedOnly'
import { fixedArray, mediaField, textField, textareaField } from '../fields/common'
import { triggerPagesDeployAfterChange } from '../hooks/triggerPagesDeploy'

const titleField = [textField('title', 'Title', true)]

export const HomePage: GlobalConfig = {
  slug: 'home-page',
  label: 'Home Page',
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
          name: 'hero',
          label: 'Hero',
          fields: [
            textareaField('mainHeading', 'Main heading', true),
            textField('primaryButtonLabel', 'Primary button label', true),
            textField('secondaryButtonLabel', 'Secondary button label'),
            mediaField('heroImage', 'Hero image', true),
            fixedArray('credentials', 'Credentials', 6, 6, titleField),
          ],
        },
        {
          name: 'intro',
          label: 'Introductory Overview',
          fields: [
            mediaField('sectionImage', 'Section image', true),
            textareaField('sectionDescription', 'Section description', true),
          ],
        },
        {
          name: 'services',
          label: 'Services',
          fields: [
            textField('eyebrowLabel', 'Eyebrow label', true),
            textareaField('sectionHeading', 'Section heading', true),
            textareaField('sectionDescription', 'Section description', true),
            fixedArray('serviceCards', 'Service cards', 5, 5, titleField),
          ],
        },
        {
          name: 'whyChoose',
          label: 'Why Choose HealthStrat',
          fields: [
            textField('eyebrowLabel', 'Eyebrow label', true),
            textareaField('sectionHeading', 'Section heading', true),
            fixedArray('reasonItems', 'Reasons', 5, 5, titleField),
          ],
        },
        {
          name: 'strategicOutcomes',
          label: 'Strategic Outcomes',
          fields: [
            textField('eyebrowLabel', 'Eyebrow label', true),
            textareaField('sectionHeading', 'Section heading', true),
            textareaField('sectionDescription', 'Section description', true),
            fixedArray('outcomeItems', 'Outcomes', 6, 6, titleField),
          ],
        },
        {
          name: 'whoWeWorkWith',
          label: 'Who We Work With',
          fields: [
            textField('eyebrowLabel', 'Eyebrow label', true),
            textareaField('sectionHeading', 'Section heading', true),
            fixedArray('audienceCards', 'Audience cards', 6, 6, titleField),
          ],
        },
        {
          name: 'regionalPresence',
          label: 'Regional Presence',
          fields: [
            textField('eyebrowLabel', 'Eyebrow label', true),
            textareaField('sectionHeading', 'Section heading', true),
            mediaField('mainRegionalImage', 'Main regional image', true),
            fixedArray('countryItems', 'Country items', 4, 4, [
              textField('title', 'Country', true),
              textareaField('description', 'Description', true),
            ]),
          ],
        },
        {
          name: 'finalCTA',
          label: 'Final Call To Action',
          fields: [
            textareaField('heading', 'Heading', true),
            textareaField('description', 'Description', true),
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
