export type TechGroup = {
  id: string
  label: string
  items: string[]
}

export const techGroups: TechGroup[] = [
  {
    id: 'frontend',
    label: 'Frontend',
    items: [
      'React',
      'Next.js',
      'TypeScript',
      'JavaScript',
      'Tailwind CSS',
      'HTML5 & CSS3',
      'Vue.js',
      'Angular',
    ],
  },
  {
    id: 'backend',
    label: 'Backend & APIs',
    items: [
      'Node.js',
      'Express',
      'NestJS',
      'Python',
      'Django / FastAPI',
      'Java / Spring Boot',
      'PHP / Laravel',
      'REST & GraphQL',
    ],
  },
  {
    id: 'mobile',
    label: 'Mobile',
    items: ['Kotlin', 'Swift', 'Flutter', 'React Native', 'Android SDK', 'iOS SDK'],
  },
  {
    id: 'databases',
    label: 'Databases',
    items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'Firebase', 'Elasticsearch'],
  },
  {
    id: 'cloud',
    label: 'Cloud & DevOps',
    items: [
      'AWS',
      'Microsoft Azure',
      'Google Cloud',
      'Docker',
      'Kubernetes',
      'CI/CD pipelines',
      'Linux & Nginx',
    ],
  },
  {
    id: 'ai',
    label: 'AI & Automation',
    items: [
      'OpenAI APIs',
      'LLM & RAG solutions',
      'LangChain',
      'Chatbot frameworks',
      'Python data tools',
      'Workflow automation',
    ],
  },
  {
    id: 'testing',
    label: 'Testing & QA',
    items: ['Selenium', 'Playwright', 'Cypress', 'Postman', 'JMeter', 'Jest'],
  },
  {
    id: 'design',
    label: 'Design',
    items: [
      'Figma',
      'Design systems',
      'Prototyping',
      'Accessibility (WCAG)',
      'Responsive design',
    ],
  },
]

/** The subset shown on the home page overview. */
export const featuredTechGroups = techGroups.slice(0, 6)
