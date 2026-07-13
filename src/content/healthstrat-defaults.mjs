const image = (src, alt) => ({ src, alt })
const items = (titles) => titles.map((title) => ({ title }))

const commonServiceAudience = items([
  'Hospitals and healthcare systems',
  'Community and senior care providers',
  'Healthcare leadership teams',
  'Healthcare transformation leaders',
  'Healthcare innovation units',
  'Training and educational institutions',
])

function serviceDefaults({ title, introductionLabel, introductionHeading, introductionParagraphs, expertiseTitles, seoTitle }) {
  return {
    serviceHeader: {
      pageLabel: 'Services Details',
      serviceTitle: title,
      image: image('', title),
    },
    serviceIntroduction: {
      label: introductionLabel,
      heading: introductionHeading,
      paragraphs: introductionParagraphs,
    },
    keyStrengths: {
      items: [
        { title: 'Clinical Insight', description: 'Healthcare leadership, workforce, and operational experience.' },
        { title: 'Practical Design', description: 'Practical support shaped for sustainable implementation.' },
      ],
    },
    achievements: {
      heading: 'What We Help Organisations Achieve',
      items: items([
        'Strengthen healthcare systems and care delivery',
        'Improve patient safety and quality outcomes',
        'Build workforce capability and leadership depth',
        'Improve operational effectiveness',
        'Support sustainable transformation',
        'Build future-ready healthcare services',
        'Create practical, measurable improvement',
      ]),
    },
    expertiseCards: { items: items(expertiseTitles) },
    approach: {
      heading: 'Our Approach',
      subheading: 'Practical healthcare transformation grounded in care realities',
      paragraphs: [
        'HealthStrat combines healthcare leadership experience, systems thinking, and practical implementation support.',
        'We work with healthcare leaders and teams to create solutions that are practical, implementable, and aligned with organisational goals.',
      ],
      principles: items(['Clinical leadership expertise', 'Systems thinking', 'Strategic transformation insight', 'Operational practicality', 'Collaborative stakeholder engagement']),
      closingParagraph: 'We focus on practical improvements that strengthen care delivery, workforce effectiveness, and patient outcomes.',
    },
    whoWeWorkWith: {
      heading: 'Who We Work With',
      description: 'We support healthcare organisations and leaders across the care ecosystem.',
      audienceItems: commonServiceAudience,
    },
    whyHealthStrat: {
      heading: 'Why HealthStrat',
      subheading: 'Healthcare expertise grounded in clinical leadership',
      reasonItems: items(['Healthcare leadership experience', 'Practical transformation approach', 'Regional healthcare experience', 'Sustainable implementation focus']),
    },
    strategicOutcomes: {
      heading: 'Strategic Outcomes',
      outcomes: items(['Improve care delivery and patient outcomes', 'Strengthen organisational capability', 'Build future-ready healthcare systems', 'Support sustainable healthcare transformation']),
      closingStatement: 'HealthStrat partners with healthcare organisations to deliver practical and sustainable transformation solutions.',
    },
    finalCTA: {
      primaryButtonLabel: 'Book a Strategy Discussion',
      whatsAppButtonLabel: 'WhatsApp Us',
    },
    seo: { metaTitle: seoTitle, metaDescription: '', socialSharingImage: '' },
  }
}

export const pageRoutes = {
  '/': 'homePage',
  '/about': 'aboutUsPage',
  '/expertise': 'ourExpertisePage',
  '/health-care-strategy-transformation': 'healthcareStrategyAndTransformation',
  '/clinical-governance-quality': 'clinicalGovernanceAndQuality',
  '/nursing-workforce-development': 'nursingAndWorkforceDevelopment',
  '/innovation-design-thinking': 'innovationAndDesignThinking',
  '/education-training': 'educationAndTraining',
  '/contact': 'contactUsPage',
}

export const healthstratDefaults = {
  siteSettings: {
    header: {
      websiteLogo: image('assets/img/healthstrat_logo_nav_text.png', 'HealthStrat'),
      homeMenuLabel: 'Home', aboutUsMenuLabel: 'About Us', ourExpertiseMenuLabel: 'Our Expertise', ourServicesMenuLabel: 'Our Services',
      healthcareStrategyAndTransformationMenuLabel: 'Healthcare Strategy & Transformation', clinicalGovernanceAndQualityMenuLabel: 'Clinical Governance & Quality', nursingAndWorkforceDevelopmentMenuLabel: 'Nursing & Workforce Development', innovationAndDesignThinkingMenuLabel: 'Innovation & Design Thinking', educationAndTrainingMenuLabel: 'Education & Training', contactUsMenuLabel: 'Contact Us', primaryContactButtonLabel: 'Contact Us',
    },
    mobilePanel: {
      panelHeading: 'Partner with HealthStrat to build safer, future-ready healthcare systems.', contactHeading: 'Contact Us', phoneDisplayText: '+65 9117 6220', emailAddress: 'healthstrat.consult@gmail.com', locationDescription: 'Singapore-based consultancy serving regional healthcare teams', quickLinksHeading: 'Quick Links', followUsHeading: 'Follow Us',
    },
    footer: {
      footerLogo: image('assets/img/healthstrat_logo_nav_text.png', 'HealthStrat'), footerTaglineLine1: 'Singapore-based healthcare strategy', footerTaglineLine2: 'Patient safety & workforce transformation', usefulLinksHeading: 'USEFUL LINKS', servicesHeading: 'SERVICES', contactHeading: 'CONTACT', bookStrategyDiscussionLabel: 'Book a Strategy Discussion', copyrightText: 'Copyright 2026 HealthStrat Singapore. All rights reserved.',
    },
    contactDetails: {
      displayPhoneNumber: '+65 9117 6220', telephoneLinkNumber: '+6591176220', whatsAppNumber: '6591176220', defaultWhatsAppMessage: '', contactEmail: 'healthstrat.consult@gmail.com', linkedInLabel: 'LinkedIn', linkedInURL: 'https://www.linkedin.com/in/dr-prema-k-b28a0882/', consultancyLocationDescription: 'Singapore-based consultancy serving regional healthcare teams',
    },
    formMessages: { successfulSubmissionMessage: 'Thank you for your message. We will be in touch soon.', failedSubmissionMessage: 'Something went wrong. Please try again.', sendingMessage: 'Sending...', validationSummaryMessage: 'Please complete the required fields.' },
  },
  homePage: {
    hero: { mainHeading: 'Transforming Healthcare Systems Through Strategy , Clinical Leadership & Transformation', primaryButtonLabel: 'Explore Services', secondaryButtonLabel: '', heroImage: image('assets/img/for_ain_extracted_images/healthstrat_extracted_images/page_04_image_02_xref_33.jpeg', 'Healthcare leaders collaborating on regional strategy'), credentials: items(['Former CEO & Chief Nurse', 'Regional healthcare leadership', 'Patient safety expertise', 'Workforce transformation', 'Healthcare education', 'Singapore-Based Consultancy']) },
    intro: { sectionImage: image('', ''), sectionDescription: 'HealthStrat partners with healthcare organisations across Singapore and Asia to strengthen patient safety, clinical governance, workforce capability, workforce optimisation, education and sustainable healthcare transformation.' },
    services: { eyebrowLabel: 'Services', sectionHeading: 'Practical healthcare expertise for safer, future-ready healthcare systems', sectionDescription: 'Focused consulting, advisory, workforce, innovation, and training support for healthcare organisations across Singapore and Asia.', serviceCards: items(['Healthcare Strategy & Transformation', 'Clinical Governance & Patient Safety', 'Workforce Optimisation', 'Innovation & Design Thinking', 'Education & Training']) },
    whyChoose: { eyebrowLabel: 'Why', sectionHeading: 'Why healthcare leaders choose HealthStrat', reasonItems: items(['Led by Real Healthcare Leadership Experience', 'Practical, implementation-focused support', 'Regional healthcare perspective', 'Clinical and operational insight', 'Trusted Across Care Settings']) },
    strategicOutcomes: { eyebrowLabel: 'Results', sectionHeading: 'Strategic Outcomes We Help Achieve', sectionDescription: 'Decision-makers need more than service descriptions. They need practical outcomes that strengthen care delivery and organisational capability.', outcomeItems: items(['Stronger patient safety systems', 'Improved clinical governance', 'Future-ready workforce capability', 'Better operational effectiveness', 'Sustainable healthcare transformation', 'Improved patient outcomes']) },
    whoWeWorkWith: { eyebrowLabel: 'Who We Work With', sectionHeading: 'We support healthcare organisations, care providers and transformation leaders', audienceCards: items(['Hospitals and healthcare systems', 'Community and senior care providers', 'Healthcare leadership teams', 'Training and educational institutions', 'Healthcare innovation units', 'Healthcare transformation leaders']) },
    regionalPresence: { eyebrowLabel: 'Regional Presence', sectionHeading: 'Supporting healthcare transformation across Asia', mainRegionalImage: image('', ''), countryItems: [{ title: 'Singapore', description: 'Healthcare strategy, leadership and transformation support.' }, { title: 'India', description: 'Regional healthcare capability and education engagement.' }, { title: 'Indonesia', description: 'Healthcare systems and workforce development support.' }, { title: 'China', description: 'Regional healthcare collaboration and transformation work.' }] },
    finalCTA: { heading: 'Looking to Strengthen Healthcare Transformation, Patient Safety or Workforce Capability?', description: 'Partner with HealthStrat to build safer, future-ready healthcare systems.', primaryButtonLabel: 'Book a Strategy Discussion', whatsAppButtonLabel: 'WhatsApp Us' },
    seo: { metaTitle: 'HealthStrat - Healthcare Strategy & Transformation Consultancy', metaDescription: '', socialSharingImage: 'assets/img/for_ain_extracted_images/healthstrat_extracted_images/page_04_image_02_xref_33.jpeg' },
  },
  aboutUsPage: {
    pageHero: { pageHeading: 'About HealthStrat', pageSubheading: 'Transforming Healthcare Systems Through Leadership, Strategy & Clinical Excellence' },
    aboutHealthStrat: { heading: 'Founded by senior healthcare leaders, HealthStrat provides strategic advisory services to healthcare organisations across Asia.', paragraphs: ['HealthStrat is a Singapore-based healthcare strategy and training consultancy supporting healthcare organisations across the region in strengthening patient safety, workforce capability, clinical governance, and sustainable healthcare transformation.', 'We partner with hospitals, community care providers, healthcare leaders, and training institutions to design practical, future-ready solutions that improve care delivery and patient outcomes.', 'We believe healthcare transformation must go beyond strategy documents and translate into meaningful clinical and operational impact.', 'Our approach combines systems thinking, leadership insight, evidence-based practice, and practical execution to help organisations strengthen care delivery, workforce capabilities and long-term sustainability.'] },
    founderProfile: { name: 'Dr Prema K.', position: 'Founder & Executive Director, HealthStrat Singapore', image: image('', 'Dr Prema K.'), profileCopy: 'Dr Prema K. is a senior healthcare transformation leader with extensive leadership experience across healthcare systems, hospitals, community care, workforce development, and healthcare education.' },
    leadershipProfile: { items: [{ title: 'Executive Healthcare Roles', description: 'Former Chief Executive Officer, Chief Nurse, and Strategic Healthcare Planner.' }, { title: 'Regional Systems Experience', description: 'Worked with healthcare institutions, leadership teams, and policy stakeholders across the region.' }, { title: 'Practical Leadership Approach', description: 'Combines strategic thinking with practical execution grounded in healthcare operations.' }] },
    additionalCredentials: { items: [] }, areasOfExpertise: { heading: 'Practical expertise for healthcare systems navigating change', description: '', items: items(['Clinical Governance & Patient Safety', 'Nursing Leadership & Workforce Strategy', 'Community & Ageing Care Models', 'Accreditation Readiness', 'Healthcare Education & Curriculum Design', 'Transformation Strategy']) }, finalCTA: { heading: 'Move forward with confidence', description: 'A trusted senior advisor to healthcare systems navigating transformation and change.', primaryButtonLabel: 'Book a Strategy Discussion', whatsAppButtonLabel: 'WhatsApp Us' }, seo: { metaTitle: 'About Us | HealthStrat', metaDescription: '', socialSharingImage: '' },
  },
  ourExpertisePage: { heroIntroduction: { heading: 'Our Expertise', subheading: '', paragraphs: [], image: image('', '') }, regionalEngagements: { heading: '', description: '', regions: [] }, regionalWork: { subheading: '', items: [] }, whyHealthStrat: { heading: '', items: [] }, finalCTA: { heading: '', primaryButtonLabel: 'Book a Strategy Discussion', whatsAppButtonLabel: 'WhatsApp Us' }, seo: { metaTitle: 'Our Expertise | HealthStrat', metaDescription: '', socialSharingImage: '' } },
  services: {
    healthcareStrategyAndTransformation: serviceDefaults({ title: 'Healthcare Strategy & Transformation', introductionLabel: 'Transforming Healthcare Systems for the Future', introductionHeading: 'Strategy that moves healthcare forward', introductionParagraphs: ['HealthStrat helps healthcare organisations turn strategy into practical and sustainable transformation.'], expertiseTitles: ['Care Model Redesign', 'Organisational Transformation', 'Policy-to-Practice Implementation', 'Population Health Strategies', 'Transformation Strategy & Advisory'], seoTitle: 'Healthcare Strategy & Transformation | HealthStrat' }),
    clinicalGovernanceAndQuality: serviceDefaults({ title: 'Clinical Governance & Quality', introductionLabel: 'Strengthening Quality, Safety and Accountability', introductionHeading: 'Clinical governance that improves care outcomes', introductionParagraphs: ['HealthStrat supports healthcare organisations to strengthen clinical governance, quality, and patient safety systems.'], expertiseTitles: ['Clinical Governance Frameworks', 'Patient Safety Systems', 'Quality Improvement & Management', 'Clinical Audit Systems', 'Risk Management', 'Accreditation Readiness'], seoTitle: 'Clinical Governance & Quality | HealthStrat' }),
    nursingAndWorkforceDevelopment: serviceDefaults({ title: 'Nursing & Workforce Development', introductionLabel: 'Building Future-Ready Healthcare Workforces', introductionHeading: 'Workforce capability for sustainable healthcare delivery', introductionParagraphs: ['HealthStrat supports healthcare organisations to build leadership depth, workforce capability, and sustainable care teams.'], expertiseTitles: ['Leadership Development', 'Workforce Redesign', 'Workforce Optimisation', 'Competency Framework Development', 'Retention & Engagement Strategies', 'Change Management in Healthcare', 'Conflict Management & Team Effectiveness'], seoTitle: 'Nursing & Workforce Development | HealthStrat' }),
    innovationAndDesignThinking: serviceDefaults({ title: 'Innovation & Design Thinking', introductionLabel: 'Driving Smarter, Future-Ready Healthcare Transformation', introductionHeading: 'Human-centred innovation for practical healthcare improvement', introductionParagraphs: ['Healthcare systems are evolving rapidly through digital transformation, emerging technologies, changing patient expectations, and new models of care.', 'HealthStrat helps healthcare organisations embrace innovation strategically - combining clinical insight, operational understanding, and human-centred design to improve healthcare delivery, workforce effectiveness, and patient outcomes.'], expertiseTitles: ['AI Integration in Clinical Workflows', 'Design Thinking Workshops', 'Digital Health Strategy', 'Process Redesign & Service Innovation', 'Innovation Capability Building'], seoTitle: 'Innovation & Design Thinking | HealthStrat' }),
    educationAndTraining: serviceDefaults({ title: 'Education & Training', introductionLabel: 'Developing Healthcare Capability for the Future', introductionHeading: 'Education and training that strengthens healthcare practice', introductionParagraphs: ['HealthStrat designs practical education and training solutions for healthcare leaders, teams, and organisations.'], expertiseTitles: ['Executive Workshops & Leadership Programs', 'Outcomes-Based Curriculum Design & Development', 'Clinical Leadership Development', 'Nursing Education Frameworks', 'Community Care Workforce Training', 'Caregiver Education & Support'], seoTitle: 'Education & Training | HealthStrat' }),
  },
  contactUsPage: { pageHero: { heading: 'Contact Us', subheading: 'Catch up with us, contact Information and more', description: 'Whether you have a question, need expert guidance, or want to explore a new project, our team is ready to help.' }, contactIntroduction: { image: image('', 'Dr Prema K.'), heading: 'Let’s shape the future of healthcare-together.', description: 'Tell us about your priorities, challenges, or next idea, and we will connect you with the right guidance.' }, contactMethods: { emailLabel: 'Gmail', whatsAppLabel: 'Whatsapp', linkedInLabel: 'LinkedIn' }, contactForm: { heading: "Please don't hesitate to complete the contact form below", description: 'Send us a note and we will get back to you with thoughtful, practical support for your healthcare goals.', nameLabel: 'Name', emailLabel: 'Email', subjectLabel: 'Subject', messageLabel: 'Message', submitButtonLabel: 'Send Message' }, seo: { metaTitle: 'Contact Us | HealthStrat', metaDescription: '', socialSharingImage: '' } },
}
