import { createServicePageGlobal } from '../createServicePageGlobal'

export const ClinicalGovernanceAndQualityPage = createServicePageGlobal({
  slug: 'clinical-governance-and-quality-page',
  dbName: 'svc_clinical',
  label: 'Clinical Governance And Quality Page',
  expertiseItemCount: 6,
  includeCounts: [5, 6, 6, 6, 6, 6],
  approachParagraphCount: 2,
  outcomeCount: 7,
})
