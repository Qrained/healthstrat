# Payload To Frontend Mapping

This is the pre-implementation mapping baseline for the section-based Payload CMS integration. Stable identifiers are planned server-side anchors only; they must not alter layout, styling, or browser behaviour. Fallback values are the current repository HTML values, verified against the live routes at `https://healthstratconsulting.com/`.

## Shared Site Settings

| Payload Global | Payload field path | Frontend file | Frontend component or section | Visible element | Shared or page-specific | Stable identifier | Fallback value |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Site Settings | header.websiteLogo | all root HTML pages | Header | HealthStrat logo image | Shared | `healthstrat-shared-header-logo` | `assets/img/healthstrat_logo_nav_text.png`, alt `HealthStrat` |
| Site Settings | header.homeMenuLabel | all root HTML pages | Header nav | Home menu label | Shared | `healthstrat-shared-nav-home` | `Home` |
| Site Settings | header.aboutUsMenuLabel | all root HTML pages | Header nav | About Us menu label | Shared | `healthstrat-shared-nav-about` | `About Us` |
| Site Settings | header.ourExpertiseMenuLabel | all root HTML pages | Header nav | Our Expertise menu label | Shared | `healthstrat-shared-nav-expertise` | `Our Expertise` |
| Site Settings | header.ourServicesMenuLabel | all root HTML pages | Header nav | Our Services menu label | Shared | `healthstrat-shared-nav-services` | `Our Services` |
| Site Settings | header.healthcareStrategyAndTransformationMenuLabel | all root HTML pages | Header services menu | Healthcare Strategy service label | Shared | `healthstrat-shared-nav-service-strategy` | `Health Care Strategy & Transformation` in some header assets, `Healthcare Strategy & Transformation` elsewhere |
| Site Settings | header.clinicalGovernanceAndQualityMenuLabel | all root HTML pages | Header services menu | Clinical Governance service label | Shared | `healthstrat-shared-nav-service-clinical` | `Clinical Governance & Quality` |
| Site Settings | header.nursingAndWorkforceDevelopmentMenuLabel | all root HTML pages | Header services menu | Nursing service label | Shared | `healthstrat-shared-nav-service-nursing` | `Nursing & Workforce Development` |
| Site Settings | header.innovationAndDesignThinkingMenuLabel | all root HTML pages | Header services menu | Innovation service label | Shared | `healthstrat-shared-nav-service-innovation` | `Innovation & Design Thinking` |
| Site Settings | header.educationAndTrainingMenuLabel | all root HTML pages | Header services menu | Education service label | Shared | `healthstrat-shared-nav-service-education` | `Education & Training` |
| Site Settings | header.contactUsMenuLabel | all root HTML pages | Header nav | Contact Us menu label | Shared | `healthstrat-shared-nav-contact` | `Contact Us` |
| Site Settings | header.primaryContactButtonLabel | all root HTML pages | Header CTA | Header contact button | Shared | `healthstrat-shared-header-primary-cta` | `Contact Us` |
| Site Settings | mobilePanel.panelHeading | all root HTML pages | Mobile/contact panel | Panel heading | Shared | `healthstrat-shared-panel-heading` | `Partner with HealthStrat to build safer, future-ready healthcare systems.` |
| Site Settings | mobilePanel.contactHeading | all root HTML pages | Mobile/contact panel | Contact heading | Shared | `healthstrat-shared-panel-contact-heading` | `Contact Us` |
| Site Settings | mobilePanel.phoneDisplayText | all root HTML pages | Mobile/contact panel | Phone text | Shared | `healthstrat-shared-panel-phone` | `+65 9117 6220` |
| Site Settings | mobilePanel.emailAddress | all root HTML pages | Mobile/contact panel | Email text | Shared | `healthstrat-shared-panel-email` | `healthstrat.consult@gmail.com` |
| Site Settings | mobilePanel.locationDescription | all root HTML pages | Mobile/contact panel | Consultancy/location text | Shared | `healthstrat-shared-panel-location` | `Singapore-based consultancy serving regional healthcare teams` |
| Site Settings | mobilePanel.quickLinksHeading | all root HTML pages | Mobile/contact panel | Quick links heading | Shared | `healthstrat-shared-panel-quick-links-heading` | `Quick Links` |
| Site Settings | mobilePanel.followUsHeading | all root HTML pages | Mobile/contact panel | Follow heading | Shared | `healthstrat-shared-panel-follow-heading` | `Follow Us` |
| Site Settings | footer.footerLogo | all root HTML pages | Footer | Footer logo | Shared | `healthstrat-shared-footer-logo` | `assets/img/healthstrat_logo_nav_text.png`, alt `HealthStrat` |
| Site Settings | footer.footerTaglineLine1 | all root HTML pages | Footer | First tagline line | Shared | `healthstrat-shared-footer-tagline-1` | `Singapore-based healthcare strategy` |
| Site Settings | footer.footerTaglineLine2 | all root HTML pages | Footer | Second tagline line | Shared | `healthstrat-shared-footer-tagline-2` | `Patient safety & workforce transformation` |
| Site Settings | footer.usefulLinksHeading | all root HTML pages | Footer | Useful Links heading | Shared | `healthstrat-shared-footer-useful-links-heading` | `USEFUL LINKS` |
| Site Settings | footer.servicesHeading | all root HTML pages | Footer | Services heading | Shared | `healthstrat-shared-footer-services-heading` | `SERVICES` |
| Site Settings | footer.contactHeading | all root HTML pages | Footer | Contact heading | Shared | `healthstrat-shared-footer-contact-heading` | `CONTACT` |
| Site Settings | footer.bookStrategyDiscussionLabel | all root HTML pages | Footer | Contact CTA label | Shared | `healthstrat-shared-footer-book-label` | `Book a Strategy Discussion` |
| Site Settings | footer.copyrightText | all root HTML pages | Footer | Copyright text | Shared | `healthstrat-shared-footer-copyright` | `Copyright © 2026 HealthStrat Singapore. All rights reserved.` |
| Site Settings | contactDetails.displayPhoneNumber | all root HTML pages | Contact details | Visible phone | Shared | `healthstrat-shared-phone-display` | `+65 9117 6220` |
| Site Settings | contactDetails.telephoneLinkNumber | all root HTML pages | Contact details | `tel:` link target | Shared | `healthstrat-shared-phone-link` | `+6591176220` |
| Site Settings | contactDetails.whatsAppNumber | all root HTML pages | WhatsApp CTAs | WhatsApp link target number | Shared | `healthstrat-shared-whatsapp-number` | `6591176220` |
| Site Settings | contactDetails.defaultWhatsAppMessage | all root HTML pages | WhatsApp CTAs | WhatsApp message query | Shared | `healthstrat-shared-whatsapp-message` | Current existing WhatsApp message if present, otherwise empty string |
| Site Settings | contactDetails.contactEmail | all root HTML pages | Contact details | Email text and `mailto:` | Shared | `healthstrat-shared-contact-email` | `healthstrat.consult@gmail.com` |
| Site Settings | contactDetails.linkedInLabel | all root HTML pages | Social links | LinkedIn visible/accessibility label | Shared | `healthstrat-shared-linkedin-label` | `LinkedIn` |
| Site Settings | contactDetails.linkedInURL | all root HTML pages | Social links | LinkedIn URL | Shared | `healthstrat-shared-linkedin-url` | Existing LinkedIn URL from current footer/social link |
| Site Settings | contactDetails.consultancyLocationDescription | all root HTML pages | Footer/panel | Location or consultancy description | Shared | `healthstrat-shared-consultancy-location` | `Singapore-based consultancy serving regional healthcare teams` |
| Site Settings | formMessages.successfulSubmissionMessage | `contact.html` | Contact form | Success message | Shared | `healthstrat-contact-form-success-message` | Current form success message |
| Site Settings | formMessages.failedSubmissionMessage | `contact.html` | Contact form | Failure message | Shared | `healthstrat-contact-form-failure-message` | Current form failure message |
| Site Settings | formMessages.sendingMessage | `contact.html` | Contact form | Sending state text | Shared | `healthstrat-contact-form-sending-message` | Current sending text |
| Site Settings | formMessages.validationSummaryMessage | `contact.html` | Contact form | Validation summary | Shared | `healthstrat-contact-form-validation-message` | Current validation summary |

## Home Page

| Payload Global | Payload field path | Frontend file | Frontend component or section | Visible element | Shared or page-specific | Stable identifier | Fallback value |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Home Page | hero.mainHeading | `index.html` | Hero Section | Main h1 | Page-specific | `healthstrat-home-hero-main-heading` | `Transforming Healthcare Systems Through Strategy , Clinical Leadership & Transformation` |
| Home Page | hero.primaryButtonLabel | `index.html` | Hero Section | Primary button | Page-specific | `healthstrat-home-hero-primary-button` | `Explore Services` |
| Home Page | hero.secondaryButtonLabel | `index.html` | Hero Section | Secondary button | Page-specific | `healthstrat-home-hero-secondary-button` | Current visible secondary CTA if present, otherwise empty optional value |
| Home Page | hero.heroImage | `index.html` | Hero Section | Hero image | Page-specific | `healthstrat-home-hero-image` | `assets/img/for_ain_extracted_images/healthstrat_extracted_images/page_04_image_02_xref_33.jpeg`, alt `Healthcare leaders collaborating on regional strategy` |
| Home Page | hero.credentials | `index.html` | Hero Section | Credential/trust point list | Page-specific | `healthstrat-home-hero-credential-{index}` | Six current trust points beginning `Former CEO & Chief Nurse...` and ending `Singapore-Based Consultancy` |
| Home Page | intro.sectionImage | `index.html` | Introductory Overview Section | Overview image | Page-specific | `healthstrat-home-intro-image` | Current overview section image |
| Home Page | intro.sectionDescription | `index.html` | Introductory Overview Section | Intro paragraph | Page-specific | `healthstrat-home-intro-description` | `HealthStrat partners with healthcare organisations across Singapore and Asia to strengthen patient safety, clinical governance, workforce capability, workforce optimisation, education and sustainable healthcare transformation.` |
| Home Page | services.eyebrowLabel | `index.html` | Services Section | Eyebrow | Page-specific | `healthstrat-home-services-eyebrow` | `Services` |
| Home Page | services.sectionHeading | `index.html` | Services Section | Section h2 | Page-specific | `healthstrat-home-services-heading` | `Practical healthcare expertise for safer, future-ready healthcare systems` |
| Home Page | services.sectionDescription | `index.html` | Services Section | Section description | Page-specific | `healthstrat-home-services-description` | `Focused consulting, advisory, workforce, innovation, and training support for healthcare organisations across Singapore and Asia.` |
| Home Page | services.serviceCards | `index.html` | Services Section | Five fixed service cards | Page-specific | `healthstrat-home-service-card-{index}` | Five current cards: Healthcare Strategy & Transformation; Clinical Governance & Patient Safety; Workforce Optimisation; Innovation & Design Thinking; Education & Training |
| Home Page | whyChoose.eyebrowLabel | `index.html` | Why Choose Section | Eyebrow | Page-specific | `healthstrat-home-why-eyebrow` | `Why` |
| Home Page | whyChoose.sectionHeading | `index.html` | Why Choose Section | Section h2 | Page-specific | `healthstrat-home-why-heading` | `Why healthcare leaders choose HealthStrat` |
| Home Page | whyChoose.reasonItems | `index.html` | Why Choose Section | Five reason cards | Page-specific | `healthstrat-home-why-reason-{index}` | Current five reason titles from `Led by Real Healthcare Leadership Experience` to `Trusted Across Care Settings` |
| Home Page | strategicOutcomes.eyebrowLabel | `index.html` | Strategic Outcomes Section | Eyebrow | Page-specific | `healthstrat-home-outcomes-eyebrow` | `Results` |
| Home Page | strategicOutcomes.sectionHeading | `index.html` | Strategic Outcomes Section | Section h2 | Page-specific | `healthstrat-home-outcomes-heading` | `Strategic Outcomes We Help Achieve` |
| Home Page | strategicOutcomes.sectionDescription | `index.html` | Strategic Outcomes Section | Description | Page-specific | `healthstrat-home-outcomes-description` | `Decision-makers need more than service descriptions...` |
| Home Page | strategicOutcomes.outcomeItems | `index.html` | Strategic Outcomes Section | Six outcome cards | Page-specific | `healthstrat-home-outcome-{index}` | Current six outcome cards beginning `Stronger patient safety systems` |
| Home Page | whoWeWorkWith.eyebrowLabel | `index.html` | Who We Work With Section | Eyebrow | Page-specific | `healthstrat-home-audience-eyebrow` | `Who We Work With` |
| Home Page | whoWeWorkWith.sectionHeading | `index.html` | Who We Work With Section | Section heading | Page-specific | `healthstrat-home-audience-heading` | `We support healthcare organisations, care providers and transformation leaders` |
| Home Page | whoWeWorkWith.audienceCards | `index.html` | Who We Work With Section | Six audience cards | Page-specific | `healthstrat-home-audience-card-{index}` | Six current cards from `Hospitals and healthcare systems` to `Healthcare transformation leaders` |
| Home Page | regionalPresence.eyebrowLabel | `index.html` | Regional Presence Section | Eyebrow | Page-specific | `healthstrat-home-regional-eyebrow` | `Regional Presence` |
| Home Page | regionalPresence.sectionHeading | `index.html` | Regional Presence Section | Heading | Page-specific | `healthstrat-home-regional-heading` | `Supporting healthcare transformation across Asia` |
| Home Page | regionalPresence.mainRegionalImage | `index.html` | Regional Presence Section | Main image | Page-specific | `healthstrat-home-regional-main-image` | Current regional presence image |
| Home Page | regionalPresence.countryItems | `index.html` | Regional Presence Section | Four country items | Page-specific | `healthstrat-home-region-{index}` | Singapore, India, Indonesia, China with current descriptions |
| Home Page | finalCTA.heading | `index.html` | Final CTA Section | CTA heading | Page-specific | `healthstrat-home-final-cta-heading` | `Looking to Strengthen Healthcare Transformation, Patient Safety or Workforce Capability?` |
| Home Page | finalCTA.description | `index.html` | Final CTA Section | CTA description | Page-specific | `healthstrat-home-final-cta-description` | `Partner with HealthStrat to build safer, future-ready healthcare systems.` |
| Home Page | finalCTA.primaryButtonLabel | `index.html` | Final CTA Section | Primary CTA button | Page-specific | `healthstrat-home-final-cta-primary` | `Book a Strategy Discussion` |
| Home Page | finalCTA.whatsAppButtonLabel | `index.html` | Final CTA Section | WhatsApp CTA button | Page-specific | `healthstrat-home-final-cta-whatsapp` | `WhatsApp Us` |
| Home Page | seo.metaTitle | `index.html` | Document head | `<title>` | Page-specific | `healthstrat-home-seo-title` | `HealthStrat - Healthcare Strategy & Transformation Consultancy` |
| Home Page | seo.metaDescription | `index.html` | Document head | Meta description | Page-specific | `healthstrat-home-seo-description` | Live meta description from home route |
| Home Page | seo.socialSharingImage | `index.html` | Document head | Social image | Page-specific | `healthstrat-home-seo-image` | Current social image if present, otherwise home hero image |

## Page-Specific Globals

The following rows define the stable mapping pattern for the remaining fixed Globals. During implementation every field below must be expanded in code and tests to the exact stable identifiers listed here.

| Payload Global | Payload field path | Frontend file | Frontend component or section | Visible element | Shared or page-specific | Stable identifier | Fallback value |
| --- | --- | --- | --- | --- | --- | --- | --- |
| About Us Page | pageHero.pageHeading | `about.html` | Page Hero | h1 | Page-specific | `healthstrat-about-hero-heading` | `About HealthStrat` |
| About Us Page | pageHero.pageSubheading | `about.html` | Page Hero | Subheading | Page-specific | `healthstrat-about-hero-subheading` | `Transforming Healthcare Systems Through Leadership, Strategy & Clinical Excellence` |
| About Us Page | aboutHealthStrat.* | `about.html` | About HealthStrat Section | Eyebrow, heading, paragraphs | Page-specific | `healthstrat-about-overview-{field}` | Current visible overview copy in `about.html` |
| About Us Page | founderProfile.* | `about.html` | Founder Profile Section | Founder name, position, image, profile copy | Page-specific | `healthstrat-about-founder-{field}` | Current Dr Prema K. section values |
| About Us Page | leadershipProfile.items | `about.html` | Leadership Profile Section | Four profile cards | Page-specific | `healthstrat-about-leadership-card-{index}` | Senior Healthcare Transformation Leader; Executive Healthcare Roles; Regional Systems Experience; Practical Leadership Approach |
| About Us Page | additionalCredentials.items | `about.html` | Additional Credentials Section | Credential list | Page-specific | `healthstrat-about-credential-{index}` | Current visible credentials list |
| About Us Page | areasOfExpertise.* | `about.html` | Areas Of Expertise Section | Heading, description, six cards | Page-specific | `healthstrat-about-expertise-{field-or-index}` | Current six-card expertise layout |
| About Us Page | finalCTA.* | `about.html` | Final CTA Section | CTA heading, description, buttons | Page-specific | `healthstrat-about-final-cta-{field}` | Current `Partner With HealthStrat` CTA values |
| About Us Page | seo.* | `about.html` | Document head | SEO title, description, social image | Page-specific | `healthstrat-about-seo-{field}` | Live about route metadata |
| Our Expertise Page | heroIntroduction.* | `expertise.html` | Hero And Introduction Section | Icon/image, h1, subheading, paragraphs, image | Page-specific | `healthstrat-expertise-hero-{field}` | Current `Our Expertise` section values |
| Our Expertise Page | regionalEngagements.* | `expertise.html` | Regional Engagements Section | Heading, description, four regions | Page-specific | `healthstrat-expertise-regional-{field-or-index}` | Current Singapore, India, Indonesia, China section |
| Our Expertise Page | regionalWork.* | `expertise.html` | Regional Work Section | Subheading and work list | Page-specific | `healthstrat-expertise-regional-work-{field-or-index}` | Current `Our regional work includes` list |
| Our Expertise Page | whyHealthStrat.* | `expertise.html` | Why HealthStrat Section | Heading and five reason cards | Page-specific | `healthstrat-expertise-why-{field-or-index}` | Current five reason cards |
| Our Expertise Page | finalCTA.* | `expertise.html` | Final CTA Section | CTA heading and buttons | Page-specific | `healthstrat-expertise-final-cta-{field}` | Current partner CTA |
| Our Expertise Page | seo.* | `expertise.html` | Document head | SEO title, description, social image | Page-specific | `healthstrat-expertise-seo-{field}` | Live expertise route metadata |
| Healthcare Strategy And Transformation Page | serviceHeader.* | `health-care-strategy-transformation.html` | Service Header | Page label, service title, image | Page-specific | `healthstrat-service-strategy-header-{field}` | `Services Details`; `Healthcare Strategy & Transformation`; current header image |
| Clinical Governance And Quality Page | serviceHeader.* | `clinical-governance-quality.html` | Service Header | Page label, service title, image | Page-specific | `healthstrat-service-clinical-header-{field}` | `Services Details`; `Clinical Governance & Quality`; current header image |
| Nursing And Workforce Development Page | serviceHeader.* | `nursing-workforce-development.html` | Service Header | Page label, service title, image | Page-specific | `healthstrat-service-nursing-header-{field}` | `Services Details`; `Nursing & Workforce Development`; current header image |
| Innovation And Design Thinking Page | serviceHeader.* | `innovation-design-thinking.html` | Service Header | Page label, service title, image | Page-specific | `healthstrat-service-innovation-header-{field}` | `Services Details`; `Innovation & Design Thinking`; current header image |
| Education And Training Page | serviceHeader.* | `education-training.html` | Service Header | Page label, service title, image | Page-specific | `healthstrat-service-education-header-{field}` | `Services Details`; `Education & Training`; current header image |
| Each Service Page Global | serviceIntroduction.* | matching service `.html` file | Service Introduction | Intro label, heading, first paragraph, second paragraph | Page-specific | `healthstrat-service-{key}-intro-{field}` | Current service introduction values |
| Each Service Page Global | keyStrengths.items | matching service `.html` file | Key Strengths | Two feature items | Page-specific | `healthstrat-service-{key}-strength-{index}` | Current two feature items |
| Each Service Page Global | achievements.items | matching service `.html` file | What We Help Organisations Achieve | Seven achievement titles | Page-specific | `healthstrat-service-{key}-achievement-{index}` | Current seven achievement items |
| Each Service Page Global | expertiseCards.items | matching service `.html` file | Our Areas Of Expertise | Fixed expertise card set | Page-specific | `healthstrat-service-{key}-expertise-card-{index}` | Strategy 5 cards; Clinical 6; Nursing 7; Innovation 5; Education 6 |
| Each Service Page Global | approach.* | matching service `.html` file | Our Approach | Heading, subheading, paragraphs, principles, closing paragraph | Page-specific | `healthstrat-service-{key}-approach-{field-or-index}` | Current service approach copy |
| Each Service Page Global | whoWeWorkWith.* | matching service `.html` file | Who We Work With | Heading, description, six audience items | Page-specific | `healthstrat-service-{key}-audience-{field-or-index}` | Current six audience titles |
| Each Service Page Global | whyHealthStrat.* | matching service `.html` file | Why HealthStrat | Heading, subheading, four reasons | Page-specific | `healthstrat-service-{key}-why-{field-or-index}` | Current four reason cards |
| Each Service Page Global | strategicOutcomes.* | matching service `.html` file | Strategic Outcomes | Heading, outcomes, closing statement | Page-specific | `healthstrat-service-{key}-outcomes-{field-or-index}` | Current service outcomes and closing statement |
| Each Service Page Global | finalCTA.* | matching service `.html` file | Final CTA | Primary and WhatsApp buttons | Page-specific | `healthstrat-service-{key}-final-cta-{field}` | Current service CTA buttons |
| Each Service Page Global | seo.* | matching service `.html` file | Document head | SEO title, description, social image | Page-specific | `healthstrat-service-{key}-seo-{field}` | Current live service route metadata |
| Contact Us Page | pageHero.* | `contact.html` | Page Hero | Main heading, subheading, description | Page-specific | `healthstrat-contact-hero-{field}` | `Contact Us`; `Catch up with us, contact Information and more`; current description |
| Contact Us Page | contactIntroduction.* | `contact.html` | Contact Introduction Section | Image, heading, description | Page-specific | `healthstrat-contact-intro-{field}` | Current Dr Prema K. contact image and intro copy |
| Contact Us Page | contactMethods.* | `contact.html` | Contact Methods Section | Email, WhatsApp, LinkedIn card labels | Page-specific labels; shared values from Site Settings | `healthstrat-contact-method-{field}` | Current visible card labels |
| Contact Us Page | contactForm.* | `contact.html` | Contact Form Section | Form heading, description, field labels, submit button label | Page-specific labels only | `healthstrat-contact-form-{field}` | Current form labels and button text |
| Contact Us Page | seo.* | `contact.html` | Document head | SEO title, description, social image | Page-specific | `healthstrat-contact-seo-{field}` | Live contact route metadata |
