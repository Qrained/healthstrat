const image = (src, alt) => ({ src, alt })
const titles = (values) => values.map((title) => ({ title }))
const cards = (values) => values.map(([title, description]) => ({ title, description }))
const expertiseCard = (title, cardImage, items) => ({ title, image: cardImage, description: 'Includes:', includes: titles(items) })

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
    header: { websiteLogo: image('assets/img/healthstrat_logo_nav_text.png', 'HealthStrat'), homeMenuLabel: 'Home', aboutUsMenuLabel: 'About Us', ourExpertiseMenuLabel: 'Our Expertise', ourServicesMenuLabel: 'Our Services', healthcareStrategyAndTransformationMenuLabel: 'Healthcare Strategy & Transformation', clinicalGovernanceAndQualityMenuLabel: 'Clinical Governance & Quality', nursingAndWorkforceDevelopmentMenuLabel: 'Nursing & Workforce Development', innovationAndDesignThinkingMenuLabel: 'Innovation & Design Thinking', educationAndTrainingMenuLabel: 'Education & Training', contactUsMenuLabel: 'Contact Us', primaryContactButtonLabel: 'Contact Us' },
    mobilePanel: { panelHeading: 'Partner with HealthStrat to build safer, future-ready healthcare systems.', contactHeading: 'Contact Us', phoneDisplayText: '+65 9117 6220', emailAddress: 'healthstrat.consult@gmail.com', locationDescription: 'Singapore-based consultancy serving regional healthcare teams', quickLinksHeading: 'Quick Links', followUsHeading: 'Follow Us' },
    footer: { footerLogo: image('assets/img/healthstrat_logo_nav_text.png', 'HealthStrat'), footerTaglineLine1: 'Singapore-based healthcare strategy', footerTaglineLine2: 'Patient safety & workforce transformation', usefulLinksHeading: 'USEFUL LINKS', servicesHeading: 'SERVICES', contactHeading: 'CONTACT', bookStrategyDiscussionLabel: 'Book a Strategy Discussion', copyrightText: 'Copyright © 2026 HealthStrat Singapore. All rights reserved.' },
    contactDetails: { displayPhoneNumber: '+65 9117 6220', telephoneLinkNumber: '+6591176220', whatsAppNumber: '6591176220', defaultWhatsAppMessage: '', contactEmail: 'healthstrat.consult@gmail.com', linkedInLabel: 'LinkedIn', linkedInURL: 'https://www.linkedin.com/in/dr-prema-k-b28a0882/', consultancyLocationDescription: 'Singapore-based consultancy serving regional healthcare teams' },
    formMessages: { successfulSubmissionMessage: 'Thank you for your message. We will be in touch soon.', failedSubmissionMessage: 'Something went wrong. Please try again.', sendingMessage: 'Sending...', validationSummaryMessage: 'Please complete the required fields.' },
  },
  homePage: {
    hero: { mainHeading: 'Transforming Healthcare Systems Through Strategy , Clinical Leadership & Transformation', primaryButtonLabel: 'Explore Services', secondaryButtonLabel: '', heroImage: image('assets/img/for_ain_extracted_images/healthstrat_extracted_images/page_04_image_02_xref_33.jpeg', 'Healthcare leaders collaborating on regional strategy'), credentials: titles(['Former CEO & Chief Nurse', 'Regional healthcare leadership', 'Patient safety expertise', 'Workforce transformation', 'Healthcare education', 'Singapore-Based Consultancy']) },
    intro: { sectionImage: image('assets/img/for_ain_extracted_images/healthstrat_extracted_images/page_03_image_01_xref_25.jpeg', 'Healthcare leaders in discussion'), sectionDescription: 'HealthStrat partners with healthcare organisations across Singapore and Asia to strengthen patient safety, clinical governance, workforce capability, workforce optimisation, education and sustainable healthcare transformation.' },
    services: { eyebrowLabel: 'Services', sectionHeading: 'Practical healthcare expertise for safer, future-ready healthcare systems', sectionDescription: 'Focused consulting, advisory, workforce, innovation, and training support for healthcare organisations across Singapore and Asia.', serviceCards: titles(['Healthcare Strategy & Transformation', 'Clinical Governance & Patient Safety', 'Workforce Optimisation', 'Innovation & Design Thinking', 'Education & Training']) },
    whyChoose: { eyebrowLabel: 'Why', sectionHeading: 'Why healthcare leaders choose HealthStrat', reasonItems: titles(['Led by Real Healthcare Leadership Experience', 'Practical, implementation-focused support', 'Regional healthcare perspective', 'Clinical and operational insight', 'Trusted Across Care Settings']) },
    strategicOutcomes: { eyebrowLabel: 'Results', sectionHeading: 'Strategic Outcomes We Help Achieve', sectionDescription: 'Decision-makers need more than service descriptions. They need practical outcomes that strengthen care delivery and organisational capability.', outcomeItems: titles(['Stronger patient safety systems', 'Improved clinical governance', 'Future-ready workforce capability', 'Better operational effectiveness', 'Sustainable healthcare transformation', 'Improved patient outcomes']) },
    whoWeWorkWith: { eyebrowLabel: 'Who We Work With', sectionHeading: 'We support healthcare organisations, care providers and transformation leaders', audienceCards: titles(['Hospitals and healthcare systems', 'Community and senior care providers', 'Healthcare leadership teams', 'Training and educational institutions', 'Healthcare innovation units', 'Healthcare transformation leaders']) },
    regionalPresence: { eyebrowLabel: 'Regional Presence', sectionHeading: 'Supporting healthcare transformation across Asia', mainRegionalImage: image('assets/img/map.png', 'Regional healthcare presence across China, India, Singapore, and Indonesia'), countryItems: cards([['Singapore', 'Healthcare innovation, policy and provider transformation.'], ['India', 'Large-scale healthcare operations and digital health growth.'], ['Indonesia', 'Emerging healthcare access and regional expansion opportunities.'], ['China', 'Healthcare system innovation and cross-border collaboration opportunities.']]) },
    finalCTA: { heading: 'Looking to Strengthen Healthcare Transformation, Patient Safety or Workforce Capability?', description: 'Partner with HealthStrat to build safer, future-ready healthcare systems.', primaryButtonLabel: 'Book a Strategy Discussion', whatsAppButtonLabel: 'WhatsApp Us' },
    seo: { metaTitle: 'HealthStrat - Healthcare Strategy & Transformation Consultancy', metaDescription: 'HealthStrat partners with healthcare organisations across Singapore and Asia to strengthen patient safety, clinical governance, workforce capability, workforce optimisation, education and sustainable healthcare transformation.', socialSharingImage: 'assets/img/for_ain_extracted_images/healthstrat_extracted_images/page_04_image_02_xref_33.jpeg' },
  },
  aboutUsPage: {
    pageHero: {
      pageHeading: 'About HealthStrat',
      pageSubheading: 'Transforming Healthcare Systems Through Leadership, Strategy & Clinical Excellence',
      image: image('/assets/img/for_ain_extracted_images/healthstrat_extracted_images/about-healthstrat-leadership-presentation.png', 'HealthStrat leadership presentation'),
    },
    aboutHealthStrat: {
      eyebrowLabel: 'About HealthStrat',
      heading: 'Founded by senior healthcare leaders, HealthStrat provides strategic advisory services to healthcare organisations across Asia.',
      paragraphs: [
        'HealthStrat is a Singapore-based healthcare strategy and training consultancy supporting healthcare organisations across the region in strengthening patient safety, workforce capability, clinical governance, and sustainable healthcare transformation.',
        'We partner with hospitals, community care providers, healthcare leaders, and training institutions to design practical, future-ready solutions that improve care delivery and patient outcomes.',
        'We believe healthcare transformation must go beyond strategy documents and translate into meaningful clinical and operational impact.',
        'Our approach combines systems thinking, leadership insight, evidence-based practice, and practical execution to help organisations strengthen care delivery, workforce capabilities and long-term sustainability.',
      ],
    },
    founderProfile: {
      heading: 'Meet Dr Prema K.',
      name: 'Dr Prema K.',
      position: 'Founder & Executive Director, HealthStrat Singapore',
      image: image('assets/img/1.png', 'Dr Prema K., Founder and Executive Director of HealthStrat'),
      profileCopy: 'Dr Prema K. is a senior healthcare transformation leader with extensive leadership experience across healthcare systems, hospitals, community care, workforce development, and healthcare education.',
      teachingNote: 'Decades of teaching and curriculum development experience – educated thousands of nurses and healthcare providers in clinical practice, leadership, research and evidence based practice.',
    },
    leadershipProfile: {
      heading: 'Leadership Profile',
      items: cards([
        ['Senior Healthcare Transformation Leader', 'Experienced across healthcare systems, hospitals, community care, workforce development, and healthcare education.'],
        ['Executive Healthcare Roles', 'Former Chief Executive Officer, Chief Nurse, and Strategic Healthcare Planner.'],
        ['Regional Systems Experience', 'Worked with healthcare institutions, leadership teams, and policy stakeholders across the region.'],
        ['Practical Leadership Approach', 'Combines strategic thinking with practical execution grounded in healthcare operations.'],
      ]),
    },
    additionalCredentials: {
      heading: 'Additional Credentials',
      items: cards([
        ['International Recognition', 'World Health Organisation Scholar'],
        ['Healthcare Education', 'Faculty Member at Institutes of Higher Learning and curriculum development specialist'],
        ['Thought Leadership', 'Speaker on Healthcare Leadership and Transformation'],
        ['Patient Safety & Quality', 'Strategist in Patient Safety and Quality Care'],
        ['Workforce & Population Health', 'Specialist in Workforce Redesign and Population Health'],
      ]),
    },
    areasOfExpertise: {
      heading: 'Practical expertise for healthcare systems navigating change',
      description: 'Areas of Expertise',
      items: cards([
        ['Clinical Governance & Patient Safety', 'Strengthening systems, accountability, and quality practices that improve care delivery and patient outcomes.'],
        ['Nursing Leadership & Workforce Strategy', 'Helping organisations build workforce capability, leadership depth, and future-ready care teams.'],
        ['Community & Ageing Care Models', 'Supporting care models that respond to population health needs, ageing communities, and integrated care priorities.'],
        ['Accreditation Readiness', 'Preparing healthcare teams for governance, quality, and operational expectations required for accreditation.'],
        ['Healthcare Education & Curriculum Design', 'Designing practical curriculum and training programs for healthcare leaders, teams, and training institutions.'],
        ['Transformation Strategy', 'Connecting strategy, operations, leadership, and execution so transformation moves beyond documents into practice.'],
      ]),
    },
    finalCTA: {
      eyebrowLabel: 'Partner With HealthStrat',
      heading: 'Move forward with confidence',
      description: 'A trusted senior advisor to healthcare systems navigating transformation and change.',
      supportingCopy: 'Whether you are strengthening clinical governance, redesigning workforce capability, or leading healthcare transformation, HealthStrat brings strategic leadership and practical expertise to help you move forward with confidence.',
      primaryButtonLabel: 'Schedule a Consultation',
      whatsAppButtonLabel: 'Contact Us',
    },
    seo: {
      metaTitle: 'About Us | HealthStrat',
      metaDescription: 'Transforming Healthcare Systems Through Leadership, Strategy & Clinical Excellence',
      socialSharingImage: '/assets/img/for_ain_extracted_images/healthstrat_extracted_images/about-healthstrat-leadership-presentation.png',
    },
  },
  ourExpertisePage: {
    heroIntroduction: {
      heading: 'Our Expertise',
      subheading: 'Practical healthcare expertise for safer, future-ready systems',
      paragraphs: [
        'HealthStrat was established to support healthcare leaders navigating increasingly complex healthcare environments shaped by ageing populations, workforce challenges, rising expectations for patient safety, and rapid technological change.',
        'Today, HealthStrat supports healthcare organisations across Asia through consulting, leadership advisory, workforce transformation, and education initiatives.',
      ],
      image: image('assets/img/for_ain_extracted_images/healthstrat_extracted_images/expertise-strategic-planning-banner.png', 'Practical healthcare expertise for safer, future-ready systems'),
    },
    areasOfExpertiseImage: image('/assets/img/for_ain_extracted_images/gregleadership-lessons.png', 'Areas of Expertise'),
    regionalEngagements: {
      heading: 'Regional Engagements',
      description: 'Healthcare support across Singapore and Asia',
      summary: 'HealthStrat works with healthcare organisations and training institutions across Singapore and Asia, supporting initiatives in:',
      regions: titles(['Singapore', 'India', 'Indonesia', 'China']),
    },
    regionalWork: {
      subheading: 'Our regional work includes',
      items: titles(['Patient safety and quality improvement', 'Clinical governance implementation', 'Workforce optimisation', 'Hospital development', 'Healthcare leadership training', 'Community care transformation']),
    },
    whyHealthStrat: {
      heading: 'Why HealthStrat',
      subheading: 'Why healthcare leaders partner with HealthStrat',
      items: cards([
        ['Executive Healthcare Leadership Experience', 'Led by a former CEO and Chief Nurse with deep operational expertise.'],
        ['Regional Healthcare Expertise', 'Experience across Singapore and regional healthcare systems.'],
        ['Practical Implementation Focus', 'Solutions grounded in real healthcare operations.'],
        ['Trusted Clinical Governance Expertise', 'Specialised focus on patient safety, workforce capability, and transformation.'],
        ['Integrated Healthcare Perspective', 'Experience spanning hospitals, community care, education, and policy environments.'],
      ]),
    },
    finalCTA: {
      eyebrowLabel: 'Partner With HealthStrat',
      heading: 'Whether you are strengthening clinical governance, redesigning workforce capability, or leading healthcare transformation, HealthStrat brings strategic leadership and practical expertise to help you move forward with confidence.',
      backgroundImage: image('/assets/img/for_ain_extracted_images/healthstrat_extracted_images/page_13_image_01_xref_74.webp', 'Partner With HealthStrat'),
      primaryButtonLabel: 'Schedule a Consultation',
      whatsAppButtonLabel: 'Contact Us',
    },
    seo: {
      metaTitle: 'Our Expertise | HealthStrat',
      metaDescription: 'Practical healthcare expertise for safer, future-ready systems',
      socialSharingImage: 'assets/img/for_ain_extracted_images/healthstrat_extracted_images/expertise-strategic-planning-banner.png',
    },
  },
  services: {
    healthcareStrategyAndTransformation: {
      serviceHeader: {
        pageLabel: 'Services Details',
        serviceTitle: 'Healthcare Strategy & Transformation',
        image: image('/assets/img/for_ain_extracted_images/healthstrat_extracted_images/4.png', 'Healthcare Strategy & Transformation'),
      },
      serviceIntroduction: {
        label: 'Designing Future-Ready Healthcare Systems',
        heading: 'Practical transformation strategies for stronger healthcare delivery',
        paragraphs: [
          'Healthcare organisations today face increasing complexity, from ageing populations and rising patient expectations to workforce pressures, operational inefficiencies, and rapid technological change.',
          'HealthStrat partners with healthcare leaders to design and implement practical transformation strategies that strengthen healthcare delivery, improve patient outcomes, and build sustainable systems for the future.',
        ],
        image: image('/assets/img/for_ain_extracted_images/healthstrat_extracted_images/page_05_image_01_xref_36.webp', 'Healthcare Strategy and Transformation'),
      },
      keyStrengths: {
        items: [
          { title: 'Strategic Insight', description: 'We combine strategic healthcare leadership with operational and clinical experience.', image: image('assets/img/healthstrat/icons/icon-strategic-insight.svg', 'Strategic insight icon') },
          { title: 'Execution Support', description: 'We help organisations move from vision to practical, measurable implementation.', image: image('assets/img/healthstrat/icons/icon-execution-support.svg', 'Execution support icon') },
        ],
      },
      achievements: {
        heading: 'What We Help Organisations Achieve',
        subheading: 'Turning healthcare ambition into sustainable system capability',
        items: titles(['Transform healthcare delivery models', 'Strengthen operational and clinical effectiveness', 'Improve patient and community outcomes', 'Align strategy with implementation', 'Enhance workforce and system readiness', 'Support sustainable healthcare growth', 'Build integrated and future-ready care systems']),
      },
      expertiseCards: {
        heading: 'Our Areas of Expertise',
        subheading: 'Expertise that drives better healthcare outcomes',
        description: 'We partner with healthcare organisations to improve care delivery, align operations, and turn strategy into measurable impact.',
        items: [
          expertiseCard('Care Model Redesign', image('/assets/img/for_ain_extracted_images/healthstrat_extracted_images/page_15_image_02_xref_84.webp', 'Healthcare advisors redesigning a care model with clinicians'), ['Integrated care model development', 'Community care redesign', 'Patient journey optimisation', 'Transitional care planning', 'Ageing and population health models', 'Service delivery redesign']),
          expertiseCard('Organisational Transformation', image('/assets/img/for_ain_extracted_images/healthstrat_extracted_images/page_06_image_01_xref_41.webp', 'Healthcare transformation briefing with hospital leaders'), ['Transformation planning', 'Strategic organisational alignment', 'Clinical and operational transformation', 'Change management frameworks', 'Leadership engagement', 'Transformation governance structures']),
          expertiseCard('Policy-to-Practice Implementation', image('/assets/img/for_ain_extracted_images/healthstrat_extracted_images/about-healthstrat-leadership-presentation.webp', 'Clinical leaders reviewing healthcare implementation dashboards'), ['Operationalisation of healthcare policies', 'Clinical implementation strategies', 'Governance alignment', 'System integration planning', 'Capability-building support', 'Implementation roadmaps']),
          expertiseCard('Population Health Strategies', image('assets/img/healthstrat/generated/expertise-angle-community-ageing-care.png', 'Healthcare leaders planning population health and community care strategies'), ['Population health planning', 'Community and ageing care strategies', 'Preventive care initiatives', 'Integrated care approaches', 'Health system sustainability planning', 'Community partnership models']),
          expertiseCard('Transformation Strategy & Advisory', image('assets/img/healthstrat/generated/why-healthstrat-leadership.png', 'Executive healthcare leaders in a strategic advisory meeting'), ['Executive strategic advisory', 'Healthcare system redesign', 'Strategic planning facilitation', 'Leadership alignment sessions', 'Future-readiness assessments', 'Workforce transformation workshops', 'Build future ready nurses and support care staff', 'Outcomes based curriculum design', 'Job redesign initiatives']),
        ],
      },
      approach: {
        heading: 'Our Approach',
        subheading: 'Practical, sustainable, and clinically grounded transformation',
        paragraphs: ['At HealthStrat, we believe healthcare transformation must be practical, sustainable, and clinically grounded.'],
        principlesHeading: 'Our approach combines',
        principles: titles(['Strategic healthcare leadership', 'Systems thinking', 'Clinical governance expertise', 'Workforce and operational insight', 'Evidence-based practice', 'Practical implementation support']),
        closingParagraph: 'We work closely with leadership teams to develop solutions that are actionable, scalable, and aligned with real healthcare operational realities.',
      },
      whoWeWorkWith: {
        heading: 'Who We Work With',
        subheading: 'Supporting healthcare leaders across the care ecosystem',
        description: 'We support:',
        audienceItems: titles(['Hospitals and healthcare systems', 'Community care providers', 'Healthcare groups and networks', 'Government and public healthcare agencies', 'Training and educational institutions', 'Healthcare transformation leaders']),
      },
      whyHealthStrat: {
        heading: 'Why HealthStrat',
        subheading: 'Experienced leadership with an integrated healthcare perspective',
        reasonItems: cards([
          ['Executive Singapore Healthcare Leadership Experience', 'Led by a former healthcare CEO and Chief Nurse with deep experience in healthcare transformation, operational leadership, and educational transformation.'],
          ['Regional Healthcare Expertise', 'Experience supporting healthcare organisations across Singapore and the region.'],
          ['Practical & Implementable Solutions', 'Focused on execution-driven strategies that create measurable operational and clinical impact.'],
          ['Integrated Healthcare Perspective', 'Experience spanning hospitals, community care, workforce development, and healthcare education.'],
        ]),
      },
      strategicOutcomes: {
        heading: 'Strategic Outcomes',
        subheading: 'HealthStrat helps organisations',
        outcomes: titles(['Improve healthcare delivery effectiveness', 'Strengthen integrated care systems', 'Enhance patient and workforce outcomes', 'Improve organisational readiness for change', 'Build sustainable transformation capability', 'Support long-term healthcare resilience']),
        closingStatement: 'Whether you are redesigning care models, implementing transformation initiatives, or strengthening healthcare system capability, HealthStrat partners with you to deliver practical, future-ready solutions, leveraging Singapore’s experience in healthcare transformation and quality excellence.',
      },
      finalCTA: {
        heading: 'Whether you are redesigning care models, implementing transformation initiatives, or strengthening healthcare system capability, HealthStrat partners with you to deliver practical, future-ready solutions, leveraging Singapore’s experience in healthcare transformation and quality excellence.',
        primaryButtonLabel: 'Schedule a Consultation',
        whatsAppButtonLabel: 'Contact Us',
      },
      seo: {
        metaTitle: 'Healthcare Strategy & Transformation | HealthStrat',
        metaDescription: 'Healthcare organisations today face increasing complexity, from ageing populations and rising patient expectations to workforce pressures, operational inefficiencies, and rapid technological change.',
        socialSharingImage: '/assets/img/for_ain_extracted_images/healthstrat_extracted_images/4.png',
      },
    },
    clinicalGovernanceAndQuality: {
      serviceHeader: {
        pageLabel: 'Services Details',
        serviceTitle: 'Clinical Governance & Quality',
        image: image('/assets/img/for_ain_extracted_images/healthstrat_extracted_images/1.png', 'Clinical Governance & Quality'),
      },
      serviceIntroduction: {
        label: 'Strengthening Safer, High-Quality Healthcare Systems',
        heading: 'Governance systems that support safer, more reliable care',
        paragraphs: [
          'Delivering safe, effective, and patient-centred care requires strong clinical governance, clear accountability, and a culture of continuous quality improvement.',
          'HealthStrat partners with healthcare organisations to strengthen governance systems, improve patient safety, support accreditation readiness, and build sustainable quality frameworks that enhance healthcare outcomes across care settings, leveraging our Singapore experience in healthcare transformation.',
        ],
        image: image('/assets/img/for_ain_extracted_images/healthstrat_extracted_images/page_08_image_01_xref_51.webp', 'Clinical Governance and Quality'),
      },
      keyStrengths: {
        items: [
          { title: 'Clinical Accountability', description: 'We align governance roles, committees, and leadership structures with clear standards of care.', image: image('assets/img/healthstrat/icons/icon-clinical-accountability.svg', 'Clinical accountability icon') },
          { title: 'Quality Improvement', description: 'We help teams translate quality goals into practical improvement systems and measurable indicators.', image: image('assets/img/healthstrat/icons/icon-quality-improvement.svg', 'Quality improvement icon') },
        ],
      },
      achievements: {
        heading: 'What We Help Organisations Achieve',
        subheading: 'Creating the foundations for safer care and stronger accountability',
        items: titles(['Strengthen patient safety and quality systems', 'Enhance clinical governance structures', 'Improve compliance and accreditation readiness', 'Reduce clinical and operational risks', 'Foster a culture of continuous improvement', 'Improve accountability and care standards', 'Support safer and more reliable healthcare delivery']),
      },
      expertiseCards: {
        heading: 'Our Areas of Expertise',
        subheading: 'Clinical governance expertise for real healthcare environments',
        description: 'We help organisations strengthen governance frameworks, patient safety systems, quality management, risk controls, and accreditation readiness.',
        items: [
          expertiseCard('Clinical Governance Frameworks', image('/assets/img/for_ain_extracted_images/healthstrat_extracted_images/page_05_image_01_xref_36.webp', 'Healthcare governance leaders reviewing clinical quality systems'), ['Clinical governance framework and structure development', 'Clinical accountability systems', 'Leadership and committee structures', 'Policy and governance alignment', 'Governance capability strengthening']),
          expertiseCard('Patient Safety Systems', image('assets/img/for_ain_extracted_images/healthstrat_extracted_images/page_13_image_01_xref_74.jpeg', 'Healthcare team discussing patient safety systems'), ['Patient safety strategies', 'Incident reporting systems', 'Safety culture development', 'Root cause analysis frameworks', 'Patient safety hands-on workshops', 'Risk reduction initiatives']),
          expertiseCard('Quality Improvement & Management', image('/assets/img/for_ain_extracted_images/healthstrat_extracted_images/page_18_image_01_xref_94.webp', 'Clinical leaders reviewing quality improvement dashboards'), ['Quality improvement frameworks', 'Continuous improvement systems', 'Clinical quality indicators', 'Performance monitoring', 'Audit and feedback systems', 'Quality governance processes']),
          expertiseCard('Clinical Audit Systems', image('assets/img/healthstrat/generated/expertise-angle-hospital-readiness.png', 'Hospital readiness and clinical audit planning session'), ['Clinical audit framework design', 'Audit planning and implementation', 'Compliance monitoring', 'Clinical practice evaluation', 'Data-driven improvement initiatives', 'Outcome measurement systems']),
          expertiseCard('Risk Management', image('assets/img/healthstrat/generated/regional-transformation-briefing.png', 'Healthcare leaders assessing operational and clinical risk'), ['Clinical risk management frameworks', 'Risk assessment processes', 'Escalation and reporting systems', 'Organisational risk reviews', 'Governance risk alignment', 'Safety and compliance monitoring']),
          expertiseCard('Accreditation Readiness', image('assets/img/healthstrat/generated/global-service-clinical-governance.png', 'Healthcare team preparing for accreditation readiness'), ['Accreditation gap assessments', 'Readiness planning', 'Policy and process reviews', 'Governance and compliance alignment', 'Staff engagement and training', 'Mock surveys and preparation support']),
        ],
      },
      approach: {
        heading: 'Our Approach',
        subheading: 'Governance as a foundation for safer care, not a compliance exercise alone',
        paragraphs: [
          'At HealthStrat, we believe clinical governance should not be viewed as a compliance exercise alone.',
          'Strong governance systems create safer care, stronger accountability, better workforce engagement, sustainable improvement, and organisational resilience.',
        ],
        principlesHeading: 'Our approach integrates',
        principles: titles(['Clinical leadership expertise', 'Systems thinking', 'Evidence-based practice', 'Operational understanding', 'Practical implementation strategies', 'Frontline team collaboration']),
        closingParagraph: 'We work collaboratively with healthcare leaders and frontline teams to build governance systems that are effective, sustainable, and embedded into everyday clinical practice.',
      },
      whoWeWorkWith: {
        heading: 'Who We Work With',
        subheading: 'Supporting healthcare organisations across care settings',
        description: 'We support:',
        audienceItems: titles(['Hospitals and healthcare systems', 'Community and senior care providers', 'Healthcare networks', 'Public healthcare organisations', 'Clinical leadership teams', 'Healthcare education and training institutions']),
      },
      whyHealthStrat: {
        heading: 'Why HealthStrat',
        subheading: 'Clinical leadership experience with practical governance expertise',
        reasonItems: cards([
          ['Deep Clinical Leadership Experience', 'Led by a former Chief Executive Officer and Chief Nurse with extensive experience in governance, patient safety, and healthcare transformation.'],
          ['Practical Governance Expertise', 'Solutions designed for real healthcare operational environments, not theoretical models.'],
          ['Regional Healthcare Experience', 'Supporting healthcare organisations across Singapore and the region.'],
          ['Integrated Healthcare Perspective', 'Experience across acute hospitals, community care, workforce capability, and healthcare education.'],
        ]),
      },
      strategicOutcomes: {
        heading: 'Strategic Outcomes',
        subheading: 'HealthStrat helps organisations',
        outcomes: titles(['Strengthen patient safety culture', 'Improve governance and accountability', 'Enhance quality and compliance systems', 'Increase accreditation readiness', 'Reduce organisational and clinical risk', 'Build sustainable improvement capability', 'Improve patient and workforce confidence']),
        closingStatement: 'Whether you are strengthening clinical governance, improving patient safety systems, or preparing for accreditation, HealthStrat partners with healthcare organisations to deliver practical, sustainable, and high-impact solutions.',
      },
      finalCTA: {
        heading: 'Whether you are strengthening clinical governance, improving patient safety systems, or preparing for accreditation, HealthStrat partners with healthcare organisations to deliver practical, sustainable, and high-impact solutions.',
        primaryButtonLabel: 'Schedule a Consultation',
        whatsAppButtonLabel: 'Contact Us',
      },
      seo: {
        metaTitle: 'Clinical Governance & Quality | HealthStrat',
        metaDescription: 'Delivering safe, effective, and patient-centred care requires strong clinical governance, clear accountability, and a culture of continuous quality improvement.',
        socialSharingImage: '/assets/img/for_ain_extracted_images/healthstrat_extracted_images/1.png',
      },
    },
    nursingAndWorkforceDevelopment: {
      serviceHeader: {
        pageLabel: 'Services Details',
        serviceTitle: 'Nursing & Workforce Development',
        image: image('assets/img/for_ain_extracted_images/healthstrat_extracted_images/nursing-workforce-banner-wide-v2.png', 'Nursing & Workforce Development'),
      },
      serviceIntroduction: {
        label: 'Future-Proofing the Healthcare Workforce',
        heading: 'Building resilient, capable teams for the future of care',
        paragraphs: [
          'Healthcare systems globally are facing increasing workforce pressures driven by ageing populations, rising care complexity, workforce shortages, and evolving models of care.',
          'HealthStrat partners with healthcare organisations to strengthen workforce capability, develop healthcare leaders, optimise workforce models, and build resilient teams prepared for the future of healthcare delivery.',
        ],
        image: image('/assets/img/for_ain_extracted_images/healthstrat_extracted_images/page_18_image_01_xref_94.jpeg', 'Nursing and Workforce Development'),
      },
      keyStrengths: {
        items: [
          { title: 'Leadership Capability', description: 'We help healthcare leaders build confidence, alignment, and practical capability for change.', image: image('assets/img/healthstrat/icons/icon-leadership-capability.svg', 'Leadership capability icon') },
          { title: 'Workforce Sustainability', description: 'We design workforce models and capability pathways that support quality care and retention.', image: image('assets/img/healthstrat/icons/icon-workforce-sustainability.svg', 'Workforce sustainability icon') },
        ],
      },
      achievements: {
        heading: 'What We Help Organisations Achieve',
        subheading: 'Strengthening workforce performance, engagement, and future readiness',
        items: titles(['Build strong healthcare leadership capability', 'Improve workforce sustainability and resilience', 'Strengthen nursing and clinical workforce performance', 'Optimise workforce models and skill mix', 'Enhance staff engagement and retention', 'Support workforce transformation initiatives', 'Prepare organisations for future healthcare demands']),
      },
      expertiseCards: {
        heading: 'Our Areas of Expertise',
        subheading: 'Workforce development expertise grounded in clinical operations',
        description: 'We support leadership development, workforce redesign, optimisation, competency frameworks, retention, change management, and team effectiveness.',
        items: [
          expertiseCard('Leadership Development', image('/assets/img/for_ain_extracted_images/healthstrat_extracted_images/page_15_image_02_xref_84.webp', 'Healthcare leaders in a workforce development session'), ['Nursing leadership development', 'Executive and emerging leader programs', 'Clinical leadership capability building', 'Leadership coaching and mentoring', 'Strategic leadership workshops', 'Team leadership development']),
          expertiseCard('Workforce Redesign', image('/assets/img/for_ain_extracted_images/healthstrat_extracted_images/page_12_image_02_xref_71.webp', 'Healthcare workforce model redesign planning'), ['Workforce redesign strategies', 'Role optimisation', 'Scope of practice reviews', 'Skill mix optimisation', 'Care team redesign', 'Workforce planning and alignment']),
          expertiseCard('Workforce Optimisation', image('/assets/img/for_ain_extracted_images/healthstrat_extracted_images/page_18_image_01_xref_94.jpeg', 'Healthcare team reviewing workforce performance and deployment'), ['Workforce capability assessment', 'Staffing model review', 'Workforce deployment strategies', 'Productivity and workflow analysis', 'Resource optimisation', 'Workforce sustainability planning']),
          expertiseCard('Competency Framework Development', image('assets/img/healthstrat/generated/expertise-angle-healthcare-education.png', 'Clinical competency framework and education planning'), ['Competency framework design', 'Clinical competency mapping', 'Leadership competency development', 'Workforce capability pathways', 'Assessment and evaluation systems', 'Professional development alignment', 'Outcomes-based curriculum']),
          expertiseCard('Retention & Engagement Strategies', image('assets/img/healthstrat/generated/global-team-healthcare-advisors.png', 'Healthcare team engagement and retention discussion'), ['Workforce retention strategies', 'Staff engagement initiatives', 'Organisational culture strengthening', 'Wellbeing and resilience programs', 'Career development strategies', 'Workforce experience improvement']),
          expertiseCard('Change Management in Healthcare', image('assets/img/healthstrat/generated/advisory-organisational-transformation.png', 'Healthcare leaders planning workforce change management'), ['Change management frameworks', 'Workforce transition planning', 'Stakeholder engagement strategies', 'Leadership alignment', 'Communication planning', 'Change readiness support']),
          expertiseCard('Conflict Management & Team Effectiveness', image('assets/img/healthstrat/generated/regional-integrated-care-training.png', 'Healthcare team workshop for collaboration and communication'), ['Conflict management strategies', 'Team communication workshops', 'Interdisciplinary collaboration support', 'Workplace culture facilitation', 'Leadership communication training', 'Team effectiveness development']),
        ],
      },
      approach: {
        heading: 'Our Approach',
        subheading: 'Workforce transformation that goes beyond staffing solutions',
        paragraphs: [
          'At HealthStrat, we believe workforce transformation is central to sustainable healthcare delivery.',
          'Successful workforce strategies require strong leadership, clear capability pathways, workforce engagement, and organisational alignment.',
        ],
        principlesHeading: 'Our approach integrates',
        principles: titles(['Clinical leadership expertise', 'Workforce strategy and planning', 'Operational understanding', 'Systems thinking', 'Evidence-based workforce development', 'Practical implementation support']),
        closingParagraph: 'We work closely with healthcare leaders to design workforce solutions that are practical, scalable, and aligned with evolving healthcare needs.',
      },
      whoWeWorkWith: {
        heading: 'Who We Work With',
        subheading: 'Supporting workforce leaders across the healthcare ecosystem',
        description: 'We support:',
        audienceItems: titles(['Hospitals and healthcare systems', 'Community and senior care providers', 'Nursing and allied health leaders', 'Healthcare workforce planners', 'Healthcare education institutions', 'Public and private healthcare organisations']),
      },
      whyHealthStrat: {
        heading: 'Why HealthStrat',
        subheading: 'Executive nursing leadership with practical workforce expertise',
        reasonItems: cards([
          ['Executive Nursing & Healthcare Leadership Experience', 'Led by a former CEO and Chief Nurse from Singapore’s internationally recognised healthcare system, possessing extensive workforce transformation expertise.'],
          ['Practical Workforce Solutions', 'Strategies grounded in operational realities and frontline healthcare experience.'],
          ['Regional Healthcare Expertise', 'Supporting healthcare organisations across Singapore and the region.'],
          ['Integrated Workforce Perspective', 'Experience spanning workforce capability, leadership development, education, and healthcare operations.'],
        ]),
      },
      strategicOutcomes: {
        heading: 'Strategic Outcomes',
        subheading: 'HealthStrat helps organisations',
        outcomes: titles(['Strengthen workforce capability and resilience', 'Improve leadership effectiveness', 'Enhance workforce retention and engagement', 'Optimise workforce utilisation', 'Improve team collaboration and culture', 'Support sustainable workforce transformation', 'Build future-ready healthcare workforce models']),
        closingStatement: 'Whether you are developing healthcare leaders, strengthening workforce capability, or designing education programs for the future of care delivery, HealthStrat partners with organisations to create impactful, practical, and sustainable learning solutions.',
      },
      finalCTA: {
        heading: 'Whether you are developing healthcare leaders, strengthening workforce capability, or designing education programs for the future of care delivery, HealthStrat partners with organisations to create impactful, practical, and sustainable learning solutions.',
        primaryButtonLabel: 'Schedule a Consultation',
        whatsAppButtonLabel: 'Contact Us',
      },
      seo: {
        metaTitle: 'Nursing & Workforce Development | HealthStrat',
        metaDescription: 'Healthcare systems globally are facing increasing workforce pressures driven by ageing populations, rising care complexity, workforce shortages, and evolving models of care.',
        socialSharingImage: 'assets/img/for_ain_extracted_images/healthstrat_extracted_images/nursing-workforce-banner-wide-v2.png',
      },
    },
    innovationAndDesignThinking: {
      serviceHeader: {
        pageLabel: 'Services Details',
        serviceTitle: 'Innovation & Design Thinking',
        image: image('/assets/img/for_ain_extracted_images/healthstrat_extracted_images/2.png', 'Innovation & Design Thinking'),
      },
      serviceIntroduction: {
        label: 'Driving Smarter, Future-Ready Healthcare Transformation',
        heading: 'Human-centred innovation for practical healthcare improvement',
        paragraphs: [
          'Healthcare systems are evolving rapidly through digital transformation, emerging technologies, changing patient expectations, and new models of care.',
          'HealthStrat helps healthcare organisations embrace innovation strategically — combining clinical insight, operational understanding, and human-centred design to improve healthcare delivery, workforce effectiveness, and patient outcomes.',
        ],
        image: image('assets/img/for_ain_extracted_images/healthstrat_extracted_images/page_07_image_01_xref_46.webp', 'Innovation and Design Thinking'),
      },
      keyStrengths: {
        items: [
          { title: 'Clinical Insight', description: 'Innovation shaped by real healthcare leadership, workforce, and operational experience.', image: image('assets/img/healthstrat/icons/icon-clinical-insight.svg', 'Clinical insight icon') },
          { title: 'Practical Design', description: 'Human-centred methods that translate ideas into sustainable healthcare solutions.', image: image('assets/img/healthstrat/icons/icon-practical-design.svg', 'Practical design icon') },
        ],
      },
      achievements: {
        heading: 'What We Help Organisations Achieve',
        subheading: 'Building the conditions for smarter healthcare transformation',
        items: titles(['Foster innovation across healthcare systems', 'Improve care delivery and operational efficiency', 'Strengthen digital and transformation readiness', 'Enhance patient and workforce experiences', 'Integrate emerging technologies effectively', 'Redesign processes and workflows', 'Build innovation capability within teams']),
      },
      expertiseCards: {
        heading: 'Our Areas of Expertise',
        subheading: 'Innovation, technology, and service redesign grounded in care realities',
        description: 'We support healthcare leaders in exploring innovation opportunities, integrating digital tools, redesigning services, and building transformation capability.',
        items: [
          expertiseCard('AI Integration in Clinical Workflows', image('/assets/img/for_ain_extracted_images/healthstrat_extracted_images/innovation-design-thinking-replacement.webp', 'Healthcare team reviewing digital health and AI workflow opportunities'), ['AI readiness assessment', 'Clinical workflow integration', 'Process automation opportunities', 'Digital transformation planning', 'Workforce readiness for AI adoption', 'Human-centred technology implementation']),
          expertiseCard('Design Thinking Workshops', image('/assets/img/for_ain_extracted_images/healthstrat_extracted_images/page_12_image_02_xref_71.webp', 'Healthcare leaders in a design thinking workshop'), ['Design thinking facilitation', 'Innovation workshops', 'Service redesign sessions', 'Patient journey mapping', 'Co-creation and stakeholder engagement', 'Problem-solving frameworks']),
          expertiseCard('Digital Health Strategy', image('/assets/img/for_ain_extracted_images/healthstrat_extracted_images/page_15_image_02_xref_84.webp', 'Healthcare digital transformation strategy planning'), ['Digital health strategy development', 'Healthcare technology planning', 'Digital capability assessment', 'Transformation roadmaps', 'Digital governance support', 'Future-readiness planning']),
          expertiseCard('Process Redesign & Service Innovation', image('assets/img/healthstrat/generated/advisory-care-model-redesign.png', 'Healthcare team redesigning service workflows and care pathways'), ['Workflow redesign', 'Operational process improvement', 'Service delivery optimisation', 'Care pathway redesign', 'Efficiency and productivity improvement', 'Patient-centred service innovation']),
          expertiseCard('Innovation Capability Building', image('assets/img/healthstrat/generated/expertise-angle-healthcare-transformation.png', 'Healthcare leaders building innovation capability'), ['Innovation leadership development', 'Innovation culture facilitation', 'Strategic innovation planning', 'Cross-functional collaboration support', 'Capability building', 'Innovation governance approaches']),
        ],
      },
      approach: {
        heading: 'Our Approach',
        subheading: 'Innovation that remains practical, clinical, and sustainable',
        paragraphs: [
          'At HealthStrat, we believe healthcare innovation must remain grounded in clinical realities, patient needs, and operational sustainability.',
          'Innovation is not only about technology — it is about creating meaningful improvements in healthcare delivery, workforce effectiveness, and patient outcomes.',
        ],
        principlesHeading: 'Our approach combines',
        principles: titles(['Human-centred design', 'Clinical leadership expertise', 'Systems thinking', 'Strategic transformation insight', 'Operational practicality', 'Collaborative stakeholder engagement']),
        closingParagraph: 'We work closely with healthcare leaders and teams to ensure innovation initiatives are practical, implementable, and aligned with organisational goals.',
      },
      whoWeWorkWith: {
        heading: 'Who We Work With',
        subheading: 'Supporting healthcare innovation across the care ecosystem',
        description: 'We support:',
        audienceItems: titles(['Hospitals and healthcare systems', 'Community and senior care providers', 'Healthcare leadership teams', 'Healthcare innovation units', 'Digital health and transformation teams', 'Training and educational institutions']),
      },
      whyHealthStrat: {
        heading: 'Why HealthStrat',
        subheading: 'Healthcare Innovation Grounded in Clinical Expertise',
        reasonItems: cards([
          ['Healthcare Innovation Grounded in Clinical Expertise', 'Innovation strategies informed by real healthcare operational and leadership experience.'],
          ['Human-Centred Transformation Approach', 'Designing solutions around patients, workforce needs, and sustainable care delivery.'],
          ['Regional Healthcare Experience', 'Supporting healthcare transformation initiatives across Singapore and the region.'],
          ['Practical & Sustainable Innovation', 'Focusing on implementable solutions that create measurable operational and clinical value.'],
        ]),
      },
      strategicOutcomes: {
        heading: 'Strategic Outcomes',
        subheading: 'HealthStrat helps organisations',
        outcomes: titles(['Improve operational and clinical efficiency', 'Strengthen innovation and transformation capability', 'Enhance patient and workforce experiences', 'Improve digital and AI readiness', 'Build sustainable innovation cultures', 'Support future-ready healthcare delivery models']),
        closingStatement: 'Whether you are exploring digital transformation, redesigning healthcare services, or strengthening innovation capability, HealthStrat partners with healthcare organisations to deliver practical, people-centred, and sustainable transformation solutions.',
      },
      finalCTA: {
        heading: 'Whether you are exploring digital transformation, redesigning healthcare services, or strengthening innovation capability, HealthStrat partners with healthcare organisations to deliver practical, people-centred, and sustainable transformation solutions.',
        primaryButtonLabel: 'Schedule a Consultation',
        whatsAppButtonLabel: 'Contact Us',
      },
      seo: {
        metaTitle: 'Innovation & Design Thinking | HealthStrat',
        metaDescription: 'Healthcare systems are evolving rapidly through digital transformation, emerging technologies, changing patient expectations, and new models of care.',
        socialSharingImage: '/assets/img/for_ain_extracted_images/healthstrat_extracted_images/2.png',
      },
    },
    educationAndTraining: {
      serviceHeader: {
        pageLabel: 'Services Details',
        serviceTitle: 'Education & Training',
        image: image('/assets/img/for_ain_extracted_images/healthstrat_extracted_images/3.png', 'Education & Training'),
      },
      serviceIntroduction: {
        label: 'Building Capability for Future Healthcare Leadership and Care Excellence',
        heading: 'Practical education for capable leaders, confident teams, and quality care',
        paragraphs: [
          'Healthcare transformation depends on capable leaders, confident teams, and continuous learning across the healthcare workforce.',
          'HealthStrat partners with healthcare organisations, educational institutions, and care providers to design and deliver practical education and training solutions that strengthen leadership capability, workforce readiness, and quality care delivery.',
        ],
        image: image('assets/img/for_ain_extracted_images/healthstrat_extracted_images/page_09_image_01_xref_55.webp', 'Healthcare education and training session'),
      },
      keyStrengths: {
        items: [
          { title: 'Leadership Capability', description: 'Programs that strengthen healthcare leaders’ capabilities in navigating change, workforce challenges, and care demands.', image: image('assets/img/healthstrat/icons/icon-leadership-capability.svg', 'Leadership capability icon') },
          { title: 'Workforce Readiness', description: 'Applied learning that builds confidence, competency, and practical readiness across care teams.', image: image('assets/img/healthstrat/icons/icon-workforce-readiness.svg', 'Workforce readiness icon') },
        ],
      },
      achievements: {
        heading: 'What We Help Organisations Achieve',
        subheading: 'Building capability for workforce transformation and care excellence',
        items: titles(['Strengthen healthcare leadership capability', 'Build workforce confidence and competency', 'Enhance clinical and operational readiness', 'Support workforce transformation initiatives', 'Improve care quality and patient outcomes', 'Develop future-ready healthcare professionals', 'Foster lifelong learning and capability development']),
      },
      expertiseCards: {
        heading: 'Our Areas of Expertise',
        subheading: 'Education and training grounded in healthcare practice',
        description: 'We design and deliver leadership programs, education frameworks, workforce training, and caregiver support that align with real workforce capability needs.',
        items: [
          expertiseCard('Executive Workshops & Leadership Programs', image('assets/img/for_ain_extracted_images/healthstrat_extracted_images/page_09_image_01_xref_55.jpeg', 'Healthcare educator facilitating a leadership workshop'), ['Executive leadership workshops', 'Strategic healthcare leadership programs', 'Clinical leadership development', 'Healthcare transformation workshops', 'Team leadership capability building', 'Leadership coaching and facilitation']),
          expertiseCard('Outcomes-Based Curriculum Design & Development', image('assets/img/for_ain_extracted_images/healthstrat_extracted_images/page_12_image_02_xref_71.jpeg', 'Facilitator leading an outcomes-focused curriculum design session'), ['Curriculum design and review', 'Outcomes-based education frameworks', 'Competency-based learning models', 'Program development and evaluation', 'Clinical education pathway design', 'Workforce capability alignment']),
          expertiseCard('Clinical Leadership Development', image('assets/img/for_ain_extracted_images/healthstrat_extracted_images/page_10_image_01_xref_60.jpeg', 'Clinical team receiving leadership guidance in a hospital setting'), ['Nursing leadership programs', 'Clinical leadership capability building', 'Emerging leader development', 'Communication and team leadership', 'Decision-making and problem-solving', 'Leadership readiness programs']),
          expertiseCard('Nursing Education Frameworks', image('assets/img/healthstrat/generated/service-workforce-development.png', 'Nursing education and professional development'), ['Nursing education strategy', 'Clinical competency frameworks', 'Professional development pathways', 'Clinical educator capability building', 'Practice-based learning models', 'Workforce transition support']),
          expertiseCard('Community Care Workforce Training', image('assets/img/healthstrat/generated/service-community-ageing-care.png', 'Community care workforce training'), ['Community care capability training', 'Ageing care capability development', 'Integrated care training', 'Care coordination capability building', 'Workforce readiness programs', 'Community health support training']),
          expertiseCard('Caregiver Education & Support', image('assets/img/healthstrat/generated/slot-cta-partnership-banner.png', 'Caregiver education and support discussion'), ['Caregiver training programs', 'Family caregiver education', 'Patient support education', 'Communication and care coordination', 'Home care support training', 'Caregiver empowerment initiatives']),
        ],
      },
      approach: {
        heading: 'Our Approach',
        subheading: 'Practical, evidence-based learning aligned with workforce needs',
        paragraphs: ['At HealthStrat, we believe effective healthcare education must be practical, evidence-based, and aligned with real healthcare workforce needs.'],
        principlesHeading: 'Our approach combines',
        principles: titles(['Clinical leadership expertise', 'Adult learning principles', 'Evidence-based education design', 'Workforce capability development', 'Interactive and applied learning', 'Practical implementation focus']),
        closingParagraph: 'We design learning experiences that build confidence, strengthen leadership capability, and support sustainable workforce transformation.',
      },
      whoWeWorkWith: {
        heading: 'Who We Work With',
        subheading: 'Supporting learning across healthcare organisations and education settings',
        description: 'We support:',
        audienceItems: titles(['Hospitals and healthcare systems', 'Community and senior care providers', 'Healthcare education institutions', 'Nursing and clinical leaders', 'Workforce development teams', 'Public and private healthcare organisations']),
      },
      whyHealthStrat: {
        heading: 'Why HealthStrat',
        subheading: 'Deep healthcare leadership and education experience',
        reasonItems: cards([
          ['Deep Healthcare Leadership & Education Experience', 'Led by a senior healthcare executive and educator with decades of teaching and curriculum development experience. Proven expertise in workforce capability development and healthcare leadership.'],
          ['Practical & Clinically Relevant Learning', 'Programs designed around real operational and clinical realities in the healthcare system.'],
          ['Regional Healthcare & Training Experience', 'Supporting healthcare organisations and institutions across Singapore and the region.'],
          ['Outcomes-Focused Capability Building', 'Education solutions aligned with workforce readiness, leadership development, and healthcare transformation goals.'],
        ]),
      },
      strategicOutcomes: {
        heading: 'Strategic Outcomes',
        subheading: 'HealthStrat helps organisations',
        outcomes: titles(['Strengthen healthcare leadership capability', 'Improve workforce readiness and confidence', 'Support safer and higher-quality care delivery', 'Build sustainable workforce capability', 'Enhance clinical and operational performance', 'Prepare teams for future healthcare challenges']),
        closingStatement: 'Whether you are developing healthcare leaders, strengthening workforce capability, or designing education programs for the future of care delivery, HealthStrat partners with organisations to create impactful, practical, and sustainable learning solutions.',
      },
      finalCTA: {
        heading: 'Whether you are developing healthcare leaders, strengthening workforce capability, or designing education programs for the future of care delivery, HealthStrat partners with organisations to create impactful, practical, and sustainable learning solutions.',
        primaryButtonLabel: 'Schedule a Consultation',
        whatsAppButtonLabel: 'Contact Us',
      },
      seo: {
        metaTitle: 'Education & Training | HealthStrat',
        metaDescription: 'Healthcare transformation depends on capable leaders, confident teams, and continuous learning across the healthcare workforce.',
        socialSharingImage: '/assets/img/for_ain_extracted_images/healthstrat_extracted_images/3.png',
      },
    },
  },
  contactUsPage: {
    pageHero: {
      heading: 'Contact Us',
      subheading: 'Catch up with us, contact Information and more',
      description: 'Whether you have a question, need expert guidance, or want to explore a new project, our team is ready to help.',
    },
    contactIntroduction: {
      image: image('/assets/img/for_ain_extracted_images/healthstrat_extracted_images/dr-prema-contact-landscape.png', 'Dr Prema K.'),
      heading: 'Let’s shape the future of healthcare—together.',
      description: 'Tell us about your priorities, challenges, or next idea, and we will connect you with the right guidance.',
    },
    contactMethods: { emailLabel: 'Gmail', whatsAppLabel: 'Whatsapp', linkedInLabel: 'LinkedIn' },
    contactForm: {
      heading: "Please don't hesitate to complete the contact form below",
      description: 'Send us a note and we will get back to you with thoughtful, practical support for your healthcare goals.',
      nameLabel: 'Your full name *',
      emailLabel: 'Gmail *',
      subjectLabel: 'Whatsapp *',
      messageLabel: 'Contact Us *',
      submitButtonLabel: 'Contact Us',
    },
    seo: {
      metaTitle: 'Contact Us | HealthStrat',
      metaDescription: 'Whether you have a question, need expert guidance, or want to explore a new project, our team is ready to help.',
      socialSharingImage: '/assets/img/for_ain_extracted_images/healthstrat_extracted_images/dr-prema-contact-landscape.png',
    },
  },
}
