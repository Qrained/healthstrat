import type { Field } from 'payload'

export function textField(name: string, label: string, required = false): Field {
  return {
    name,
    type: 'text',
    label,
    required,
  }
}

export function textareaField(name: string, label: string, required = false): Field {
  return {
    name,
    type: 'textarea',
    label,
    required,
  }
}

export function mediaField(name: string, label: string, required = false): Field {
  return {
    name,
    type: 'upload',
    label,
    relationTo: 'media',
    required,
  }
}

export const seoFields: Field[] = [
  {
    type: 'tabs',
    tabs: [
      {
        label: 'SEO',
        fields: [
          textField('title', 'Meta title', true),
          textareaField('description', 'Meta description', true),
          mediaField('image', 'Social sharing image', true),
        ],
      },
    ],
  },
]

export function fixedArray(
  name: string,
  label: string,
  minRows: number,
  maxRows: number,
  fields: Field[],
): Field {
  return {
    name,
    type: 'array',
    label,
    minRows,
    maxRows,
    fields,
  }
}
