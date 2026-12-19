import {
  Brain,
  Building2,
  Cloud,
  Compass,
  Eye,
  Globe,
  LifeBuoy,
  ShieldCheck,
  Smartphone,
  type LucideIcon,
} from 'lucide-react'

export type Service = {
  id: string
  title: string
  summary: string
  icon: LucideIcon
  includes: string[]
}

export const services: Service[] = [
  {
    id: 'web',
    title: 'Web Application Development',
    summary: 'Scalable web platforms, SaaS products and APIs engineered end to end.',
    icon: Globe,
    includes: [
      'Custom web applications',
      'Business & enterprise applications',
      'E-commerce platforms',
      'SaaS product development',
      'REST API & backend services',
      'Frontend & backend engineering',
    ],
  },
  {
    id: 'mobile',
    title: 'Mobile App Development',
    summary: 'Android, iOS and cross-platform apps built for performance and polish.',
    icon: Smartphone,
    includes: [
      'Android app development',
      'iOS app development',
      'Cross-platform mobile apps',
      'App maintenance & upgrades',
      'Store release support',
    ],
  },
  {
    id: 'ai',
    title: 'AI & Automation',
    summary: 'Generative AI, chatbots and intelligent automation that remove manual work.',
    icon: Brain,
    includes: [
      'AI & generative AI solutions',
      'Chatbots & virtual assistants',
      'Business process automation',
      'Third-party & system integrations',
      'Intelligent data processing',
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud Solutions',
    summary: 'Secure, resilient cloud foundations from migration to optimization.',
    icon: Cloud,
    includes: [
      'Cloud application development',
      'Cloud migration',
      'Infrastructure setup & hosting',
      'Database design & management',
      'Cloud security',
      'Performance & cost optimization',
    ],
  },
  {
    id: 'qa',
    title: 'Software Testing & QA',
    summary: 'Manual and automated quality assurance that protects every release.',
    icon: ShieldCheck,
    includes: [
      'Manual testing',
      'Automation testing',
      'Functional testing',
      'Performance testing',
      'API testing',
      'Compatibility testing',
    ],
  },
  {
    id: 'design',
    title: 'Website & UI/UX Design',
    summary: 'Responsive, conversion-focused websites and interfaces people enjoy using.',
    icon: Eye,
    includes: [
      'Responsive corporate & business websites',
      'Portfolio websites',
      'Landing pages',
      'UI/UX design',
      'Website redesign',
    ],
  },
  {
    id: 'support',
    title: 'Maintenance & Support',
    summary: 'Proactive upkeep so your websites and software stay fast, secure and current.',
    icon: LifeBuoy,
    includes: [
      'Website & software maintenance',
      'Updates & enhancements',
      'Security patches',
      'Troubleshooting',
      'Ongoing technical support',
    ],
  },
  {
    id: 'enterprise',
    title: 'Enterprise & Custom Software',
    summary: 'Tailored systems and dedicated teams that modernize how you operate.',
    icon: Building2,
    includes: [
      'Enterprise software development',
      'Workflow automation',
      'Inventory management systems',
      'CRM solutions',
      'ERP integration',
      'Digital transformation consulting',
      'Dedicated development teams',
    ],
  },
  {
    id: 'consulting',
    title: 'IT Consulting & Advisory',
    summary: 'Expert guidance on technology strategy, architecture and digital roadmaps.',
    icon: Compass,
    includes: [
      'Technology & digital strategy consulting',
      'Solution architecture & technical reviews',
      'Technology stack selection',
      'Digital transformation roadmaps',
      'Project planning & estimation',
      'Code, security & performance audits',
    ],
  },
]

export const serviceNames = services.map((s) => s.title)
