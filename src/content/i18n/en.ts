import type { Dictionary } from './types';

// Brief §8, shortened to mirror the approved Estonian reference (same structure, same cuts).
export const en: Dictionary = {
  htmlLang: 'en',
  ogLocale: 'en_GB',
  meta: {
    homeTitle: 'SherPartners | Business Efficiency, Automation & Technology',
    homeDescription:
      'We help businesses simplify processes, reduce repetitive work, and create value through automation, AI, data analytics, and modular software solutions.',
    privacyTitle: 'Privacy notice | SherPartners',
    privacyDescription: 'How SherPartners handles personal data in connection with this website.',
  },
  a11y: {
    skipLink: 'Skip to content',
    languageNav: 'Language',
    homeLink: 'SherPartners — home',
    footerNav: 'Footer navigation',
  },
  hero: {
    eyebrow: 'Business Efficiency & Technology Partner',
    slogan: 'Stop doing busywork. Start creating value.',
    subtitle: 'Less routine. More value. Smarter businesses.',
    body: 'We help businesses reduce repetitive manual work, simplify operations and apply modern technology, so people can focus on the work that creates real value.',
    primaryCta: 'Let’s talk',
    secondaryCta: 'Explore our services',
    imageAlt: 'Drawing: separate blocks joined into an organised system',
  },
  problem: {
    title: 'Your people are too valuable for busywork.',
    paragraphs: [
      'Too much working time is spent on repetitive tasks, manual data handling, searching for information and preparing reports — processes that could be simplified or automated.',
      'Not every task can — or should — be automated. But many can be handled more efficiently. We help find where technology can take over routine work, so people can focus on their expertise, decisions, customers and business growth.',
    ],
    tagline: 'We reduce routine, not human value.',
  },
  services: {
    title: 'How we help your business',
    intro:
      'We combine business and technology expertise to identify and implement improvements that make organisations more efficient.',
    items: [
      {
        illustration: 'service-process',
        title: 'Business & Process Optimisation',
        lead: 'Understand the problem before proposing the solution.',
        body: 'We analyse needs and processes, involve the people who use them, and find ways to simplify how work gets done.',
        bullets: [
          'Business needs and problem analysis',
          'User and stakeholder interviews',
          'Process mapping and bottleneck identification',
          'Simplification and optimisation recommendations',
          'Assessment of potential business impact',
        ],
      },
      {
        illustration: 'service-automation',
        title: 'AI & Intelligent Automation',
        lead: 'Let technology take care of repetitive work.',
        body: 'We apply AI and automation where they reduce manual effort and make existing systems more capable.',
        bullets: [
          'AI opportunity and business-value assessment',
          'Large language model (LLM) solutions and integrations',
          'Document and unstructured-data processing',
          'Intelligent workflow automation',
          'AI assistants, and agents where appropriate',
        ],
      },
      {
        illustration: 'service-solutions',
        title: 'Digital Solutions: Build & Run',
        lead: 'Build solutions that evolve with your business.',
        body: 'We design and develop modular, API-based solutions, and keep them running and improving after launch.',
        bullets: [
          'Concepts, visual mock-ups and interactive prototypes',
          'Proof of Concept (POC) before a larger investment',
          'Modular architecture and API integrations',
          'SaaS application development',
          'Maintenance, monitoring and iterative development',
        ],
      },
      {
        illustration: 'service-data',
        title: 'Data Management & Analytics',
        lead: 'Turn data into practical business value.',
        body: 'We help businesses collect, manage, analyse and use their data for better decisions.',
        bullets: [
          'Data collection, processing and quality improvement',
          'Data analysis and data mining',
          'Business metrics and KPI design',
          'Reusable reporting and presentation layers',
          'Management views and decision support',
        ],
      },
    ],
  },
  assessment: {
    eyebrow: 'PAID STANDALONE SERVICE',
    title: 'Automation & Efficiency Assessment',
    subSlogan: 'Find the inefficiencies. Unlock the opportunities.',
    intro:
      'Is your business spending too much time on work that technology could handle? We assess agreed business processes and identify where automation, system integration or AI could help — and which changes are likely to deliver the greatest value.',
    stepsTitle: 'During the assessment',
    steps: [
      'We map selected processes and their objectives.',
      'We talk to process owners and users.',
      'We identify repetitive manual work, bottlenecks and unnecessary steps.',
      'We assess opportunities for automation, data solutions and AI.',
      'We prioritise opportunities by impact and feasibility.',
      'We prepare recommendations and a next-step roadmap.',
    ],
    deliverablesTitle: 'What you receive',
    deliverables: [
      'An overview of the processes assessed and the issues found',
      'Relevant automation and improvement opportunities',
      'Justified AI use cases, where they exist',
      'Prioritised recommendations',
      'An initial estimate of time and cost savings, with assumptions and limitations stated',
      'A recommended roadmap and, where appropriate, a next step',
    ],
    closing:
      'The assessment is a paid, standalone service. Scope, deliverables and fee are agreed before work begins.',
    cta: 'Request an assessment',
    mailSubject: 'Assessment proposal',
  },
  process: {
    title: 'From idea to working solution',
    intro:
      'We work in stages: we test important assumptions early and make larger investments only once value and feasibility are clear.',
    steps: [
      {
        title: 'Understand',
        body: 'We clarify the business problem, user needs, existing processes and constraints.',
      },
      {
        title: 'Validate',
        body: 'A concept, a visual mock-up and, where appropriate, a Proof of Concept before a larger investment.',
      },
      {
        title: 'Build',
        body: 'A modular, extensible solution focused on the functionality that matters.',
      },
      {
        title: 'Evolve',
        body: 'We maintain and improve the solution based on user feedback and changing needs.',
      },
    ],
    tagline: 'Every next step is driven by a real need and a clear rationale.',
  },
  technology: {
    title: 'Technology should work for business.',
    body: 'When designing solutions, we take relevant European Union and European Economic Area data protection, security and regulatory requirements into account. Specific requirements and responsibilities are defined in the context of each project.',
    points: [
      'Modular and API-based systems',
      'Practical applications of AI and large language models',
      'Intelligent automation',
      'Data-driven analysis and decision support',
      'Reusable software components',
      'Secure data management and integration architecture',
    ],
  },
  why: {
    title: 'Why SherPartners?',
    items: [
      {
        title: 'Business first',
        body: 'We start with the business problem, not a technology solution.',
      },
      {
        title: 'Focus on real value',
        body: 'We assess opportunities in terms of time, cost, operations and business impact.',
      },
      {
        title: 'Validate before larger investment',
        body: 'Where it makes sense, we test assumptions with a prototype or Proof of Concept.',
      },
      {
        title: 'Choose the right technology',
        body: 'We start from the problem and do not tie the solution to one platform without good reason.',
      },
      {
        title: 'A partner throughout the lifecycle',
        body: 'From analysis and development through to management and continuous improvement.',
      },
    ],
  },
  contact: {
    title: 'Let’s create more value together.',
    body: 'Are there processes in your business that take too much time? Or would you like to evaluate a new digital solution before a larger investment? Tell us what you are trying to achieve, and we will help find a sensible place to start.',
    cta: 'Contact SherPartners',
    emailFallback: 'erik [at] sher.com',
  },
  footer: {
    services: 'Services',
    assessment: 'Assessment',
    contact: 'Contact',
    privacy: 'Privacy notice',
    copyright: (year) => `© ${year} SherPartners. All rights reserved.`,
  },
  privacy: {
    title: 'Privacy notice',
    updated: 'Last updated: 1 December 2026',
    intro: 'This notice explains how we handle personal data in connection with this website.',
    controllerTitle: 'Data controller',
    controller: [
      { label: 'Name', value: '[to be confirmed]' },
      { label: 'Registry code', value: '[to be confirmed]' },
      { label: 'Address', value: '[to be confirmed]' },
    ],
    cookiesTitle: 'Cookies and tracking',
    cookiesBody:
      'This website does not use cookies, analytics or any other tracking, and it has no forms.',
    emailTitle: 'If you e-mail us',
    emailBody:
      'If you send us an e-mail, we use your message and contact details only to reply to you and to handle your request.',
    retention: 'Retention period: [to be confirmed]',
    hostingTitle: 'Hosting',
    hostingBody:
      'This website is hosted on GitHub Pages (GitHub, Inc.). The host may process technical data, such as IP addresses in server logs.',
    hostingLink: 'GitHub’s privacy statement',
    contactTitle: 'Contact',
    contactBody: 'For questions about privacy, write to us at:',
    backHome: 'Back to the home page',
  },
};
