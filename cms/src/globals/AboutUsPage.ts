import type { GlobalConfig } from 'payload'

import { authenticated, publishedOrAuthenticated } from '../access/publishedOnly'
import { fixedArray, mediaField, textField, textareaField } from '../fields/common'
import { triggerPagesDeployAfterChange } from '../hooks/triggerPagesDeploy'

const titleAndDescriptionFields = [
  textField('title', 'Title', true),
  textareaField('description', 'Description', true),
]

export const AboutUsPage: GlobalConfig = {
  slug: 'about-us-page',
  label: 'About Us Page',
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
          name: 'pageHero',
          label: 'Page Hero',
          fields: [
            textField('pageHeading', 'Page heading', true),
            textareaField('pageSubheading', 'Page subheading', true),
            mediaField('image', 'Image', true),
          ],
        },
        {
          name: 'aboutHealthStrat',
          label: 'About HealthStrat',
          fields: [
            textField('eyebrowLabel', 'Eyebrow label', true),
            textareaField('heading', 'Heading', true),
            fixedArray('paragraphs', 'Paragraphs', 4, 4, [
              textareaField('text', 'Paragraph', true),
            ]),
          ],
        },
        {
          name: 'founderProfile',
          label: 'Founder Profile',
          fields: [
            textField('heading', 'Heading', true),
            textField('name', 'Name', true),
            textField('position', 'Position', true),
            mediaField('image', 'Founder image', true),
            textareaField('profileCopy', 'Profile copy', true),
            textareaField('teachingNote', 'Teaching note', true),
          ],
        },
        {
          name: 'leadershipProfile',
          label: 'Leadership Profile',
          fields: [
            textField('heading', 'Heading', true),
            fixedArray('items', 'Leadership profiles', 4, 4, titleAndDescriptionFields),
          ],
        },
        {
          name: 'additionalCredentials',
          label: 'Additional Credentials',
          fields: [
            textField('heading', 'Heading', true),
            fixedArray('items', 'Credentials', 5, 5, titleAndDescriptionFields),
          ],
        },
        {
          name: 'areasOfExpertise',
          label: 'Areas Of Expertise',
          fields: [
            textareaField('heading', 'Heading', true),
            textareaField('description', 'Description', true),
            fixedArray('items', 'Expertise areas', 6, 6, titleAndDescriptionFields),
          ],
        },
        {
          name: 'finalCTA',
          label: 'Final Call To Action',
          fields: [
            textField('eyebrowLabel', 'Eyebrow label', true),
            textField('heading', 'Heading', true),
            textareaField('description', 'Description', true),
            textareaField('supportingCopy', 'Supporting copy', true),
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
