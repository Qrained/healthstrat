import type { GlobalConfig } from 'payload'

import { authenticated, publishedOrAuthenticated } from '../access/publishedOnly'
import { fixedArray, mediaField, textField, textareaField } from '../fields/common'
import { triggerPagesDeployAfterChange } from '../hooks/triggerPagesDeploy'

type ServicePageOptions = {
  approachParagraphCount: number
  dbName: string
  expertiseItemCount: number
  includeCounts: readonly number[]
  label: string
  outcomeCount: number
  slug: string
}

const titleField = [textField('title', 'Title', true)]
const titleAndDescriptionFields = [
  textField('title', 'Title', true),
  textareaField('description', 'Description', true),
]

export function createServicePageGlobal({
  approachParagraphCount,
  dbName,
  expertiseItemCount,
  includeCounts,
  label,
  outcomeCount,
  slug,
}: ServicePageOptions): GlobalConfig {
  return {
    slug,
    dbName,
    label,
    admin: {
      group: 'Service Pages',
    },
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
            name: 'serviceHeader',
            label: 'Service Header',
            fields: [
              textField('pageLabel', 'Page label', true),
              textField('serviceTitle', 'Service title', true),
              mediaField('image', 'Header image', true),
            ],
          },
          {
            name: 'serviceIntroduction',
            label: 'Service Introduction',
            fields: [
              textField('label', 'Introduction label', true),
              textareaField('heading', 'Heading', true),
              fixedArray('paragraphs', 'Paragraphs', 2, 2, [
                textareaField('text', 'Paragraph', true),
              ]),
              mediaField('image', 'Introduction image', true),
            ],
          },
          {
            name: 'keyStrengths',
            label: 'Key Strengths',
            fields: [
              fixedArray('items', 'Key strengths', 2, 2, [
                ...titleAndDescriptionFields,
                mediaField('image', 'Image', true),
              ]),
            ],
          },
          {
            name: 'achievements',
            label: 'What We Help Organisations Achieve',
            fields: [
              textField('heading', 'Heading', true),
              textareaField('subheading', 'Subheading', true),
              fixedArray('items', 'Achievements', 7, 7, titleField),
            ],
          },
          {
            name: 'expertiseCards',
            label: 'Our Areas Of Expertise',
            fields: [
              textField('heading', 'Heading', true),
              textareaField('subheading', 'Subheading', true),
              textareaField('description', 'Description', true),
              fixedArray('items', 'Expertise cards', expertiseItemCount, expertiseItemCount, [
                textField('title', 'Title', true),
                mediaField('image', 'Image', true),
                textField('description', 'Description', true),
                {
                  name: 'includes',
                  type: 'array',
                  label: 'Included items',
                  required: true,
                  fields: titleField,
                  validate: (value, { path }) => {
                    const rowIndex = path.at(-2)

                    if (typeof rowIndex !== 'number') {
                      return 'Unable to determine the expertise card position.'
                    }

                    const expectedCount = includeCounts[rowIndex]
                    const actualCount = Array.isArray(value) ? value.length : 0

                    return (
                      actualCount === expectedCount ||
                      `Expertise card ${rowIndex + 1} must contain exactly ${expectedCount} included items.`
                    )
                  },
                },
              ]),
            ],
          },
          {
            name: 'approach',
            label: 'Our Approach',
            fields: [
              textField('heading', 'Heading', true),
              textareaField('subheading', 'Subheading', true),
              fixedArray(
                'paragraphs',
                'Paragraphs',
                approachParagraphCount,
                approachParagraphCount,
                [textareaField('text', 'Paragraph', true)],
              ),
              textField('principlesHeading', 'Principles heading', true),
              fixedArray('principles', 'Principles', 6, 6, titleField),
              textareaField('closingParagraph', 'Closing paragraph', true),
            ],
          },
          {
            name: 'whoWeWorkWith',
            label: 'Who We Work With',
            fields: [
              textField('heading', 'Heading', true),
              textareaField('subheading', 'Subheading', true),
              textareaField('description', 'Description', true),
              fixedArray('audienceItems', 'Audience items', 6, 6, titleField),
            ],
          },
          {
            name: 'whyHealthStrat',
            label: 'Why HealthStrat',
            fields: [
              textField('heading', 'Heading', true),
              textareaField('subheading', 'Subheading', true),
              fixedArray('reasonItems', 'Reasons', 4, 4, titleAndDescriptionFields),
            ],
          },
          {
            name: 'strategicOutcomes',
            label: 'Strategic Outcomes',
            fields: [
              textField('heading', 'Heading', true),
              textareaField('subheading', 'Subheading', true),
              fixedArray('outcomes', 'Outcomes', outcomeCount, outcomeCount, titleField),
              textareaField('closingStatement', 'Closing statement', true),
            ],
          },
          {
            name: 'finalCTA',
            label: 'Final Call To Action',
            fields: [
              textareaField('heading', 'Heading', true),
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
}
