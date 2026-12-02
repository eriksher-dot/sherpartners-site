import type { Dictionary } from './types';

// Landing-page copy is verbatim from docs/tasks/TASK-S02.md §4 (content v2).
export const en: Dictionary = {
  htmlLang: 'en',
  ogLocale: 'en_GB',
  meta: {
    homeTitle: 'SherPartners | Business Process Optimisation, Automation & AI',
    homeDescription:
      'We help businesses find where working time is lost, simplify processes, and apply automation and AI where they create real business value.',
    privacyTitle: 'Privacy notice | SherPartners',
    privacyDescription: 'How SherPartners handles personal data in connection with this website.',
  },
  a11y: {
    skipLink: 'Skip to content',
    languageNav: 'Language',
    homeLink: 'SherPartners — home',
    footerNav: 'Footer navigation',
  },
  sectionLabels: {
    problem: 'Problem',
    approach: 'Approach',
    services: 'Services',
    assessment: 'Assessment',
    process: 'How we work',
    examples: 'Examples',
    why: 'Why us',
    contact: 'Contact',
  },
  hero: {
    eyebrow: 'Business Efficiency & Technology Partner',
    slogan: 'Stop doing busywork. Start creating value.',
    subtitle: 'Less routine. More value. Smarter businesses.',
    body: 'We help businesses identify inefficiencies, simplify workflows and apply technology to reduce repetitive manual work, giving people more time for work that creates real value. We start with the business need, not the technology.',
    primaryCta: 'Discuss your business needs',
    secondaryCta: 'Explore the assessment',
    imageAlt: 'Drawing: separate blocks joined into an organised system',
  },
  problem: {
    title: 'Your people are too valuable for busywork.',
    paragraphs: [
      'In many businesses, valuable working hours are still spent on repetitive tasks: entering data, checking documents, searching for information, preparing reports and moving information between disconnected systems.',
      'These activities may be necessary, but not all of them need to be done by hand. The problem is often not the people or their skills, but the way work is organised, and outdated processes and systems that no longer support the business.',
      'SherPartners helps you find these opportunities and put the improvements into practice.',
    ],
    tagline: 'We reduce routine work, not the value of people.',
  },
  approach: {
    title: 'Understand the problem first. Then choose the right solution.',
    body: 'We do not assume that every business needs new software or artificial intelligence. Our work starts with the business need and ends with a practical outcome.',
    cards: [
      'Sometimes a process change is enough.',
      'Sometimes systems need to be connected.',
      'Sometimes automation or AI creates the greatest value.',
    ],
  },
  services: {
    title: 'How we help your business',
    items: [
      {
        illustration: 'service-process',
        title: 'Business & Process Optimisation',
        body: 'We map business processes, identify bottlenecks and find opportunities to eliminate unnecessary work.',
        bullets: [
          'Business needs and problem analysis',
          'User and stakeholder interviews',
          'Process mapping',
          'Identification of repetitive and duplicate work',
          'Process simplification recommendations',
          'Assessment of business impact',
        ],
      },
      {
        illustration: 'service-automation',
        title: 'AI & Intelligent Automation',
        body: 'We apply AI and automation where they reduce manual effort and make processes more reliable.',
        bullets: [
          'Automation of repetitive tasks',
          'Document and data processing',
          'System integration',
          'AI-enabled workflows',
          'Intelligent assistants and business tools',
          'Human-in-the-loop workflows and approvals',
        ],
      },
      {
        illustration: 'service-solutions',
        title: 'Digital Solutions & Software Development',
        body: 'We build practical solutions based on real business needs and designed to work with your existing technology.',
        bullets: [
          'Solution concepts and prototypes',
          'Technical feasibility assessment',
          'Proof of Concept (POC) development',
          'Modular software development',
          'API-based integrations',
          'Application maintenance and evolution',
        ],
      },
      {
        illustration: 'service-data',
        title: 'Data Management & Analytics',
        body: 'We help businesses make their data structured, understandable and useful for decision-making.',
        bullets: [
          'Data collection and processing',
          'Data quality assessment',
          'Data analysis and pattern discovery',
          'Business metrics and KPIs',
          'Reusable reporting',
          'Data visualisation and decision support',
        ],
      },
    ],
  },
  assessment: {
    eyebrow: 'PAID STANDALONE SERVICE',
    title: 'Automation & Efficiency Assessment',
    subSlogan: 'Find the inefficiencies. Unlock the opportunities.',
    intro:
      'Is your business spending too much time on tasks that could be simplified or automated? The assessment identifies repetitive manual work, process bottlenecks and technology opportunities that could deliver measurable business value.',
    stepsTitle: 'The assessment includes',
    steps: [
      'Mapping selected business processes.',
      'Interviewing process owners and users.',
      'Identifying repetitive tasks, bottlenecks and error-prone activities.',
      'Evaluating automation and AI opportunities.',
      'Comparing potential solutions by impact and complexity.',
      'Preparing a prioritised action plan.',
    ],
    deliverablesTitle: 'You receive',
    deliverables: [
      'An overview of the current process',
      'The inefficiencies identified',
      'A list of automation opportunities',
      'An initial estimate of time savings and business impact, with assumptions stated',
      'Prioritised recommendations',
      'Suggested next steps',
    ],
    closing:
      'The assessment is a standalone paid service, with no obligation to commission a follow-on development project. Scope and fee are agreed before work begins.',
    cta: 'Request an assessment proposal',
    mailSubject: 'Assessment proposal',
  },
  process: {
    title: 'From business problem to working solution.',
    steps: [
      {
        title: 'Understand',
        body: 'We explore the business challenge, current processes and users’ actual needs.',
      },
      {
        title: 'Assess',
        body: 'We identify opportunities, evaluate their impact and prioritise the most valuable next steps.',
      },
      {
        title: 'Validate',
        body: 'Where appropriate, we build a prototype or Proof of Concept to test the solution before a larger investment.',
      },
      {
        title: 'Implement & evolve',
        body: 'We put the agreed solution into use and keep improving it where needed.',
      },
    ],
  },
  examples: {
    title: 'What kind of problems can be solved?',
    intro:
      'These are illustrative situations, not client stories. The actual solution and its impact are established during the assessment.',
    labels: { situation: 'Situation', solution: 'Possible solution', measure: 'What we measure' },
    items: [
      {
        title: 'Manual processing of supplier invoices',
        situation:
          'Invoices arrive by e-mail as PDFs. An employee enters the data by hand and checks it against the order and the goods received.',
        solution:
          'Invoices are collected in one mailbox, the required fields are extracted automatically and checked against rules. Exceptions go to a person, who approves the final entry.',
        measure: 'processing time per invoice, share of invoices needing manual review, number of errors.',
      },
      {
        title: 'The same order in several systems',
        situation:
          'An order arrives by e-mail or as an Excel file and is entered into the accounting software and a separate stock spreadsheet.',
        solution:
          'The order data is captured once and passed between systems through an interface or a file exchange. The existing system does not need to be replaced.',
        measure: 'entries per order, processing time, orders needing correction.',
      },
      {
        title: 'A management report built by hand',
        situation:
          'Every month, data is pulled together from several Excel files. The report takes days to prepare and depends on one person.',
        solution:
          'The data is combined automatically into one view that updates itself. People spend their time on analysis, not copying.',
        measure: 'time to produce the report, how current the data is, dependence on one person.',
      },
    ],
  },
  why: {
    title: 'Why SherPartners?',
    intro:
      'We take relevant European Union and European Economic Area data protection and security requirements into account. Specific requirements and responsibilities are agreed for each project.',
    items: [
      {
        title: 'Business first',
        body: 'We do not introduce technology for its own sake. We start with the business problem and the desired outcome.',
      },
      {
        title: 'Practical and measurable',
        body: 'We focus on the actual impact on working time, manual effort, errors and process performance.',
      },
      {
        title: 'Sensible investment',
        body: 'We prefer small, validated steps over large and uncertain development projects.',
      },
      {
        title: 'Technology independent',
        body: 'We choose solutions based on business needs, existing systems and future requirements.',
      },
      {
        title: 'People and their potential',
        body: 'Technology should remove unnecessary work and give people more room to apply their skills and experience.',
      },
    ],
  },
  contact: {
    title: 'Start with one question: where is your business losing time?',
    body: 'If your business has processes that take too long or require repetitive manual work, let’s talk about them. A first conversation helps establish whether process analysis or automation could create meaningful value.',
    cta: 'Get in touch',
    emailFallback: 'erik [at] sher.com',
  },
  footer: {
    positioning: 'Business Efficiency & Technology Partner',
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
