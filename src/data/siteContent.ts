export interface ServicePractice {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  category: string;
  summary: string;
  audienceFit: string;
  overview: string[];
  deliverables: string[];
  engagementFormat: string;
  image: {
    src: string;
    alt: string;
    caption: string;
  };
}

export interface OperatingPillar {
  index: string;
  label: string;
  title: string;
  description: string;
}

export interface EngagementModel {
  index: string;
  title: string;
  audience: string;
  structure: string;
  summary: string;
}

export interface CareerPathway {
  index: string;
  slug: string;
  title: string;
  trackType: string;
  audience: string;
  summary: string;
  highlights: string[];
  contactModel: string;
}

export interface TrainingProgram {
  index: string;
  slug: string;
  title: string;
  deliveryMode: string;
  audience: string;
  summary: string;
  focusPoints: string[];
  contactModel: string;
}

export const COMPANY_INFO = {
  brandName: 'Trivora Tech Consulting',
  legalName: 'Trivora Tech Consulting Pvt Ltd',
  tagline: 'Technology · Transformation · Growth',
  primaryCtaLabel: 'Discuss your project',
  email: 'info@trivoraconsulting.com',
  phone: '+91 99667 51432',
  phoneHref: 'tel:+919966751432',
  addressLine:
    'No. 51, Ram Sai Avenue, Parthasarthi Nagar, Chintareddypalem, Nellore, Andhra Pradesh, India – 524003',
  cityRegion: 'Nellore, Andhra Pradesh, India',
  hours: 'Mon – Fri, 9:00 AM – 7:00 PM',
  logoSrc: '/assets/trivora-logo.png',
  logoAlt: 'Trivora Tech Consulting Pvt Ltd logo',
} as const;

export const AUDIENCE_SEGMENTS = [
  {
    index: '01',
    title: 'Fortune 500 & Mid-Market Enterprises',
    description:
      'Organizations modernizing ERP and supply chain operations, seeking fixed-fee project predictability, custom IT delivery, or 24/7 operational support.',
  },
  {
    index: '02',
    title: 'Individual IT Consultants & Professionals',
    description:
      'Experienced technology specialists connected directly with end-client engagements without unnecessary intermediary layers.',
  },
  {
    index: '03',
    title: 'Enterprise Teams & Career Learners',
    description:
      'Corporate teams upskilling on ERP and digital platforms, alongside IT professionals and learners joining online or in-person training and Train & Hire tracks in Nellore.',
  },
] as const;

export const OPERATING_PILLARS: OperatingPillar[] = [
  {
    index: '01',
    label: 'OUR GOAL',
    title: 'Direct Consultant-to-Client Alignment',
    description:
      'We connect experienced individual IT consultants directly with end clients—cutting out unnecessary intermediary layers while continuing to partner with global enterprises and IT professional services organizations.',
  },
  {
    index: '02',
    label: 'OUR STRATEGY',
    title: 'Lean Consulting & Fixed-Fee Predictability',
    description:
      'Our lean delivery model minimizes administrative overhead while maintaining senior technical depth. Wherever practical, we structure engagements as fixed-fee consulting projects for budget stability and transparency.',
  },
  {
    index: '03',
    label: 'PRIMARY OBJECTIVE',
    title: 'Measurable Value & Ecosystem Optimization',
    description:
      'Led by seasoned delivery leadership, we assess, modernize, and optimize existing processes and technology ecosystems—identifying practical cost-savings initiatives across programs, targeted projects, and support operations.',
  },
];

export const SERVICE_PRACTICES: ServicePractice[] = [
  {
    slug: 'supply-chain-consulting',
    index: '01',
    title: 'Supply Chain Consulting',
    shortTitle: 'Supply Chain',
    category: 'Advisory & ERP Alignment',
    summary:
      'Strategic advisory to optimize and modernize end-to-end supply chain operations, aligning business workflows with next-generation ERP platforms.',
    audienceFit: 'Supply chain, manufacturing, retail planning, and ERP program leaders at mid-market and Fortune 500 companies.',
    overview: [
      'Trivora Tech Consulting advises organizations on modernizing end-to-end supply chain processes so planning, execution, and operational reporting operate cleanly on modern ERP foundations.',
      'Rather than forcing generic templates onto complex operations, our consultants map process bottlenecks, align workflows with new-age ERP capabilities, and prioritize practical visibility, risk mitigation, and cost efficiency.',
    ],
    deliverables: [
      'End-to-end supply chain process assessment and modernization roadmap',
      'Process-to-ERP alignment for manufacturing, retail planning, and distribution workflows',
      'Operational risk identification, visibility improvement, and cost-reduction initiatives',
      'Hands-on transition advisory from legacy workflows to new-age ERP platforms',
    ],
    engagementFormat:
      'Structured as fixed-fee advisory and implementation engagements wherever scope permits, or direct specialist placement embedded within client transformation teams.',
    image: {
      src: '/assets/images/supply-chain-ops.jpg',
      alt: 'Symmetrical interior of a modern logistics and distribution facility with steel racking and natural clerestory lighting',
      caption: 'Supply chain operations & modern distribution infrastructure aligned with ERP planning.',
    },
  },
  {
    slug: 'it-consulting',
    index: '02',
    title: 'IT Consulting',
    shortTitle: 'IT Consulting',
    category: 'Architecture & Strategy',
    summary:
      'Technology advisory focused on digital transformation, architecture planning, and ERP ecosystem optimization with minimal operational disruption.',
    audienceFit: 'CIOs, IT directors, and transformation teams evaluating platforms, modernizing estates, or stabilizing delivery budgets.',
    overview: [
      'Our IT consulting practice brings hands-on practitioners who have planned, developed, and executed enterprise IT strategies across diverse technology domains.',
      'We help organizations select, architect, and adopt enterprise platforms faster—focusing on reliable return on technology investments, lean governance, and transparent project economics.',
    ],
    deliverables: [
      'IT ecosystem assessment, modernization planning, and architecture roadmaps',
      'Enterprise platform and new-age ERP selection and adoption strategy',
      'Cost-optimization reviews across active technology programs and vendor layers',
      'Direct placement of vetted independent IT consultants with end clients',
    ],
    engagementFormat:
      'Available via lean fixed-fee advisory scopes, program-level architecture oversight, or direct consultant engagement.',
    image: {
      src: '/assets/images/hero-consulting.jpg',
      alt: 'Two senior IT consultants reviewing an architectural systems diagram and laptop at an oak conference table',
      caption: 'Senior IT advisory and systems architecture planning conducted directly with client stakeholders.',
    },
  },
  {
    slug: 'it-development',
    index: '03',
    title: 'IT Development & Support',
    shortTitle: 'IT Development & Support',
    category: 'Implementation & 24/7 Resilience',
    summary:
      'Custom enterprise software engineering, new-age ERP implementation, legacy-to-cloud bridging, and 24/7 specialized technical support.',
    audienceFit: 'Engineering, application support, and ERP delivery leaders needing end-to-end deployment or round-the-clock operational continuity.',
    overview: [
      'Continuous enterprise operations depend on software that is properly engineered at launch and resilient in production. Trivora combines end-to-end implementation with dedicated 24/7 support engineering.',
      'Our teams design, build, and deploy enterprise software and ERP integrations that bridge legacy systems with modern, cloud-native platforms—followed by cost-optimized ongoing maintenance and continuous process improvement.',
    ],
    deliverables: [
      'End-to-end IT, software, and new-age ERP implementation tailored to your roadmap',
      'Custom application development and integration across modern and legacy stacks',
      'Legacy-to-cloud-native bridging for scalable, maintainable production environments',
      '24/7 specialized technical support, incident resilience, and ongoing optimization',
    ],
    engagementFormat:
      'Fixed-fee implementation milestones, dedicated support engineering pods, or Contract-to-Hire technical capacity.',
    image: {
      src: '/assets/images/supply-chain-ops.jpg',
      alt: 'Modern distribution and enterprise operations environment supported by integrated ERP and cloud systems',
      caption: 'Enterprise software deployment and 24/7 operational resilience across legacy and cloud-native estates.',
    },
  },
  {
    slug: 'corporate-training',
    index: '04',
    title: 'Corporate Training & Talent Enablement',
    shortTitle: 'Corporate Training',
    category: 'Enterprise & Career Upskilling',
    summary:
      'Customized self-paced and instructor-led learning in supply chain, ERP, and digital technologies—alongside online and in-person IT training in Nellore.',
    audienceFit: 'Enterprise user and engineering teams adopting new ERP/digital systems, plus IT professionals pursuing upskilling, Train & Hire, or Contract-to-Hire pathways.',
    overview: [
      'Technology deployments only deliver sustained value when the teams operating them are confident and well-trained. Trivora curates practical learning programs led by supply chain, digital transformation, and ERP practitioners.',
      'For organizations, we deliver tailored corporate education—both instructor-led and self-paced—to accelerate platform adoption. In Nellore and online, we also run structured software and IT training supporting Train & Hire and Contract-to-Hire career and workforce readiness.',
    ],
    deliverables: [
      'Customized corporate curricula in supply chain, ERP, and digital transformation',
      'Instructor-led workshops and self-paced professional learning tracks',
      'Online and in-person software & IT classes based out of Nellore, Andhra Pradesh',
      'Workforce-aligned Train & Hire and Contract-to-Hire capability programs',
    ],
    engagementFormat:
      'Tailored enterprise cohort programs, scheduled online/in-person training batches, or Train & Hire workforce pipelines.',
    image: {
      src: '/assets/images/studio-architecture.jpg',
      alt: 'Calm, sunlit modern consulting studio and study space with travertine stone walls, bookshelves, and steel-framed windows',
      caption: 'Structured learning and technical enablement for enterprise teams and Nellore / online cohorts.',
    },
  },
];

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    index: '01',
    title: 'Fixed-Fee Consulting Projects',
    audience: 'Enterprises & Program Sponsors',
    structure: 'Milestone-based, predictable scope & budget',
    summary:
      'Defined deliverables and transparent pricing structured wherever feasible to eliminate open-ended consulting overhead.',
  },
  {
    index: '02',
    title: 'Direct Consultant Placement',
    audience: 'End Clients & Independent Consultants',
    structure: 'Streamlined, low-overhead matching',
    summary:
      'Connecting seasoned IT consultants directly with client initiatives while cutting out unnecessary intermediary layers.',
  },
  {
    index: '03',
    title: 'Train & Hire / Contract to Hire',
    audience: 'Growing Engineering & ERP Teams',
    structure: 'Role-aligned upskilling & conversion',
    summary:
      'Preparing technical talent through structured training and hands-on deployment before transitioning into long-term roles.',
  },
  {
    index: '04',
    title: '24/7 Support & Payroll Services',
    audience: 'Continuous Operations & Distributed Teams',
    structure: 'Ongoing technical & administrative continuity',
    summary:
      'Round-the-clock support across legacy and cloud-native environments paired with reliable payroll administration for engaged talent.',
  },
];

export const CAREER_PATHWAYS: CareerPathway[] = [
  {
    index: '01',
    slug: 'direct-consultant-network',
    title: 'Direct IT Consultant Network',
    trackType: 'Experienced Practitioners',
    audience: 'Independent IT, ERP, and supply chain consultants',
    summary:
      'Trivora connects experienced individual IT consultants directly with end clients—cutting out unnecessary intermediary layers while maintaining direct technical accountability.',
    highlights: [
      'Direct client alignment across Fortune 500, mid-market, and global IT services programs',
      'Specializations across supply chain operations, new-age ERP platforms, software engineering, and 24/7 support',
      'Transparent engagement terms backed by seasoned delivery leadership',
    ],
    contactModel: 'Direct Consultant Placement',
  },
  {
    index: '02',
    slug: 'contract-to-hire-payroll',
    title: 'Contract to Hire & Payroll Roles',
    trackType: 'Enterprise Placement',
    audience: 'Specialists transitioning into long-term client delivery teams',
    summary:
      'Structured contract-to-hire and payroll engagements connecting technical professionals with client teams before converting into permanent roles.',
    highlights: [
      'Hands-on deployment within enterprise ERP, custom software, and support environments',
      'Clear conversion pathway based on project delivery and client team fit',
      'Dedicated payroll administration and operational continuity support',
    ],
    contactModel: 'Train & Hire / Contract to Hire',
  },
  {
    index: '03',
    slug: 'train-and-hire-nellore',
    title: 'Train & Hire Programs',
    trackType: 'Nellore & Online',
    audience: 'IT professionals and career learners building ERP, supply chain, and software readiness',
    summary:
      'Online and in-person software and IT training programs based out of Nellore, Andhra Pradesh, aligned with practical client delivery expectations and Train & Hire pathways.',
    highlights: [
      'Instructor-led and self-paced instruction curated by supply chain, ERP, and digital practitioners',
      'Available both online and in-person through our Nellore training center',
      'Focused on practical project readiness rather than generic theory',
    ],
    contactModel: 'Train & Hire / Contract to Hire',
  },
];

export const TRAINING_PROGRAMS: TrainingProgram[] = [
  {
    index: '01',
    slug: 'corporate-enterprise-training',
    title: 'Corporate & Enterprise Team Enablement',
    deliveryMode: 'Customized · Instructor-Led & Self-Paced',
    audience: 'Enterprise IT, operations, and business user teams',
    summary:
      'Continuous learning programs curated by supply chain, digital transformation, and ERP experts to accelerate platform adoption and build lasting internal capability.',
    focusPoints: [
      'Tailored curricula aligned to your organization’s ERP and supply chain workflows',
      'Flexible delivery combining instructor-led sessions and self-paced professional modules',
      'Designed to improve user adoption following implementation and process modernization',
    ],
    contactModel: 'Fixed-Fee Consulting Projects',
  },
  {
    index: '02',
    slug: 'software-it-training-nellore',
    title: 'Software & IT Training (Online & In-Person)',
    deliveryMode: 'Online or In-Person · Nellore Center',
    audience: 'IT professionals and learners advancing technical careers',
    summary:
      'Structured software and IT training delivered online or through in-person classes in Nellore, focused on practical readiness to upskill faster.',
    focusPoints: [
      'Attend live online sessions or in-person classes at our Nellore, Andhra Pradesh center',
      'Guided by practitioners with hands-on implementation backgrounds',
      'Built to bridge classroom concepts with enterprise software and IT delivery standards',
    ],
    contactModel: 'Train & Hire / Contract to Hire',
  },
  {
    index: '03',
    slug: 'train-and-hire-readiness',
    title: 'Train & Hire and Contract-to-Hire Tracks',
    deliveryMode: 'Workforce Pipeline · Role-Aligned',
    audience: 'Candidates preparing for client deployment and hiring teams scaling capacity',
    summary:
      'Integrated training and deployment tracks aligned with Train & Hire and Contract-to-Hire engagements across enterprise IT and ERP projects.',
    focusPoints: [
      'Role-oriented technical preparation prior to client project assignment',
      'Clear progression into Contract-to-Hire and long-term delivery roles',
      'Supported by Trivora’s direct client alignment and payroll administration',
    ],
    contactModel: 'Train & Hire / Contract to Hire',
  },
];

export const SITE_NAVIGATION = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Training', to: '/training' },
  { label: 'About', to: '/about' },
  { label: 'Careers', to: '/careers' },
  { label: 'Contact', to: '/contact' },
] as const;
