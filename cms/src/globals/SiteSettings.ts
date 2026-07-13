import type { GlobalConfig } from 'payload'

import { authenticated, publishedOrAuthenticated } from '../access/publishedOnly'
import { mediaField, textField, textareaField } from '../fields/common'
import { triggerPagesDeployAfterChange } from '../hooks/triggerPagesDeploy'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site Settings',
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
          name: 'header',
          label: 'Header',
          fields: [
            mediaField('websiteLogo', 'Website logo', true),
            textField('homeMenuLabel', 'Home menu label', true),
            textField('aboutUsMenuLabel', 'About Us menu label', true),
            textField('ourExpertiseMenuLabel', 'Our Expertise menu label', true),
            textField('ourServicesMenuLabel', 'Our Services menu label', true),
            textField(
              'healthcareStrategyAndTransformationMenuLabel',
              'Healthcare Strategy and Transformation menu label',
              true,
            ),
            textField(
              'clinicalGovernanceAndQualityMenuLabel',
              'Clinical Governance and Quality menu label',
              true,
            ),
            textField(
              'nursingAndWorkforceDevelopmentMenuLabel',
              'Nursing and Workforce Development menu label',
              true,
            ),
            textField(
              'innovationAndDesignThinkingMenuLabel',
              'Innovation and Design Thinking menu label',
              true,
            ),
            textField('educationAndTrainingMenuLabel', 'Education and Training menu label', true),
            textField('contactUsMenuLabel', 'Contact Us menu label', true),
            textField('primaryContactButtonLabel', 'Primary contact button label', true),
          ],
        },
        {
          name: 'mobilePanel',
          label: 'Mobile Navigation Or Contact Panel',
          fields: [
            textareaField('panelHeading', 'Panel heading', true),
            textField('contactHeading', 'Contact heading', true),
            textField('phoneDisplayText', 'Phone display text', true),
            textField('emailAddress', 'Email address', true),
            textareaField('locationDescription', 'Location description', true),
            textField('quickLinksHeading', 'Quick links heading', true),
            textField('followUsHeading', 'Follow Us heading', true),
          ],
        },
        {
          name: 'footer',
          label: 'Footer',
          fields: [
            mediaField('footerLogo', 'Footer logo', true),
            textField('footerTaglineLine1', 'Footer tagline line 1', true),
            textField('footerTaglineLine2', 'Footer tagline line 2', true),
            textField('usefulLinksHeading', 'Useful links heading', true),
            textField('servicesHeading', 'Services heading', true),
            textField('contactHeading', 'Contact heading', true),
            textField('bookStrategyDiscussionLabel', 'Book strategy discussion label', true),
            textField('copyrightText', 'Copyright text', true),
          ],
        },
        {
          name: 'contactDetails',
          label: 'Contact Details',
          fields: [
            textField('displayPhoneNumber', 'Display phone number', true),
            textField('telephoneLinkNumber', 'Telephone link number', true),
            textField('whatsAppNumber', 'WhatsApp number', true),
            textField('defaultWhatsAppMessage', 'Default WhatsApp message'),
            textField('contactEmail', 'Contact email', true),
            textField('linkedInLabel', 'LinkedIn label', true),
            textField('linkedInURL', 'LinkedIn URL'),
            textareaField(
              'consultancyLocationDescription',
              'Consultancy location description',
              true,
            ),
          ],
        },
        {
          name: 'formMessages',
          label: 'Form Messages',
          fields: [
            textareaField('successfulSubmissionMessage', 'Successful submission message', true),
            textareaField('failedSubmissionMessage', 'Failed submission message', true),
            textField('sendingMessage', 'Sending message', true),
            textareaField('validationSummaryMessage', 'Validation summary message', true),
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
