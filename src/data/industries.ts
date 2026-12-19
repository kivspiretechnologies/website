import { Factory, Landmark, Rocket, Store, type LucideIcon } from 'lucide-react'

export type BusinessStage = {
  id: string
  title: string
  summary: string
  icon: LucideIcon
  includes: string[]
}

export const businessStages: BusinessStage[] = [
  {
    id: 'startups',
    title: 'Startups',
    summary: 'Move from idea to market quickly with lean MVPs and architecture ready to scale.',
    icon: Rocket,
    includes: [
      'MVP & product development',
      'SaaS platforms',
      'Mobile-first launches',
      'Flexible, budget-aware engagement',
    ],
  },
  {
    id: 'smb',
    title: 'Small & Medium Businesses',
    summary: 'Professional websites, business apps and automation that save time and win customers.',
    icon: Store,
    includes: [
      'Corporate websites & e-commerce',
      'CRM & inventory tools',
      'Process automation',
      'Maintenance & support plans',
    ],
  },
  {
    id: 'corporations',
    title: 'Large Corporations',
    summary: 'Enterprise-grade software, integrations and dedicated teams for complex environments.',
    icon: Landmark,
    includes: [
      'Enterprise application development',
      'ERP & system integration',
      'Digital transformation consulting',
      'Dedicated development teams',
    ],
  },
  {
    id: 'industrial',
    title: 'Industrial Companies',
    summary: 'Software that digitizes operations, tracks assets and connects the shop floor to the back office.',
    icon: Factory,
    includes: [
      'Inventory & asset management',
      'Shop-floor data capture',
      'Production monitoring dashboards',
      'Maintenance planning systems',
    ],
  },
]

export const domains = [
  'Retail & E-commerce',
  'Manufacturing & Industrial',
  'Logistics & Supply Chain',
  'Healthcare & Wellness',
  'Education & EdTech',
  'Finance & Fintech',
  'Real Estate',
  'Hospitality & Travel',
]
