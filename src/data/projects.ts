export type ProjectCategory = 'Web' | 'Mobile' | 'AI' | 'Cloud' | 'Enterprise'

export type Project = {
  id: string
  category: ProjectCategory
  title: string
  summary: string
  stack: string[]
  /** Gradient used for the placeholder artwork. */
  gradient: string
  blocks: string[]
}

export const projectCategories: (ProjectCategory | 'All')[] = [
  'All',
  'Web',
  'Mobile',
  'AI',
  'Cloud',
  'Enterprise',
]

export const projects: Project[] = [
  {
    id: 'saas-platform',
    category: 'Web',
    title: 'SaaS Platform — Case Study Placeholder',
    summary:
      'Reserved for a subscription-based web platform: describe the problem, the solution, and measurable outcomes once approved.',
    stack: ['React', 'Node.js', 'PostgreSQL'],
    gradient: 'linear-gradient(135deg, rgba(34, 211, 238, 0.2), rgba(47, 107, 255, 0.333))',
    blocks: [
      'rgba(34, 211, 238, 0.333)',
      'rgba(47, 107, 255, 0.333)',
      'rgba(255, 255, 255, 0.1)',
    ],
  },
  {
    id: 'mobile-app',
    category: 'Mobile',
    title: 'Mobile App — Case Study Placeholder',
    summary:
      'Reserved for an Android / iOS / cross-platform product. Add platform, features, screenshots and results here.',
    stack: ['Flutter', 'REST API', 'Firebase'],
    gradient: 'linear-gradient(135deg, rgba(47, 107, 255, 0.2), rgba(139, 61, 255, 0.333))',
    blocks: [
      'rgba(47, 107, 255, 0.333)',
      'rgba(139, 61, 255, 0.333)',
      'rgba(255, 255, 255, 0.1)',
    ],
  },
  {
    id: 'ai-automation',
    category: 'AI',
    title: 'AI & Automation — Case Study Placeholder',
    summary:
      'Reserved for a chatbot, generative AI or automation project. Add the workflow automated and the impact achieved.',
    stack: ['Python', 'LLM APIs', 'Automation'],
    gradient: 'linear-gradient(135deg, rgba(139, 61, 255, 0.22), rgba(34, 211, 238, 0.28))',
    blocks: [
      'rgba(139, 61, 255, 0.333)',
      'rgba(34, 211, 238, 0.333)',
      'rgba(255, 255, 255, 0.1)',
    ],
  },
  {
    id: 'enterprise-system',
    category: 'Enterprise',
    title: 'Enterprise System — Case Study Placeholder',
    summary:
      'Reserved for a CRM, ERP integration or inventory system. Add the business context and modules delivered.',
    stack: ['TypeScript', 'Node.js', 'MongoDB'],
    gradient: 'linear-gradient(135deg, rgba(47, 107, 255, 0.22), rgba(10, 15, 29, 0.4))',
    blocks: [
      'rgba(47, 107, 255, 0.333)',
      'rgba(139, 61, 255, 0.28)',
      'rgba(255, 255, 255, 0.1)',
    ],
  },
  {
    id: 'cloud-migration',
    category: 'Cloud',
    title: 'Cloud Migration — Case Study Placeholder',
    summary:
      'Reserved for an infrastructure or migration engagement. Add the architecture, approach and results once approved.',
    stack: ['AWS', 'Docker', 'CI/CD'],
    gradient: 'linear-gradient(135deg, rgba(34, 211, 238, 0.18), rgba(139, 61, 255, 0.3))',
    blocks: [
      'rgba(34, 211, 238, 0.3)',
      'rgba(47, 107, 255, 0.28)',
      'rgba(255, 255, 255, 0.1)',
    ],
  },
  {
    id: 'ecommerce-store',
    category: 'Web',
    title: 'E-commerce Store — Case Study Placeholder',
    summary:
      'Reserved for an online store or corporate website. Add the brief, design approach and launch outcomes.',
    stack: ['Next.js', 'Payments', 'CMS'],
    gradient: 'linear-gradient(135deg, rgba(139, 61, 255, 0.2), rgba(47, 107, 255, 0.3))',
    blocks: [
      'rgba(139, 61, 255, 0.3)',
      'rgba(47, 107, 255, 0.333)',
      'rgba(255, 255, 255, 0.1)',
    ],
  },
]
