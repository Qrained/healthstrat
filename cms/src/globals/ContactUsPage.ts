import type { GlobalConfig } from 'payload'

import { authenticated, publishedOrAuthenticated } from '../access/publishedOnly'
import { mediaField, textField, textareaField } from '../fields/common'
import { triggerPagesDeployAfterChange } from '../hooks/triggerPagesDeploy'

export const ContactUsPage: GlobalConfig = {
  slug: 'contact-us-page',
  label: 'Contact Us Page',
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
            textField('heading', 'Heading', true),
            textareaField('subheading', 'Subheading', true),
            textareaField('description', 'Description', true),
          ],
        },
        {
          name: 'contactIntroduction',
          label: 'Contact Introduction',
          fields: [
            mediaField('image', 'Image', true),
            textField('heading', 'Heading', true),
            textareaField('description', 'Description', true),
          ],
        },
        {
          name: 'contactMethods',
          label: 'Contact Methods',
          fields: [
            textField('emailLabel', 'Email label', true),
            textField('whatsAppLabel', 'WhatsApp label', true),
            textField('linkedInLabel', 'LinkedIn label', true),
          ],
        },
        {
          name: 'contactForm',
          label: 'Contact Form',
          fields: [
            textField('heading', 'Heading', true),
            textareaField('description', 'Description', true),
            textField('nameLabel', 'Name field label', true),
            textField('emailLabel', 'Email field label', true),
            textField('subjectLabel', 'Subject field label', true),
            textField('messageLabel', 'Message field label', true),
            textField('submitButtonLabel', 'Submit button label', true),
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
