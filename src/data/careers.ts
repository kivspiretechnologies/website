import { CodeXml, Repeat, Users, Wallet, type LucideIcon } from 'lucide-react'

export type CulturePoint = {
  title: string
  description: string
  icon: LucideIcon
}

export const culturePoints: CulturePoint[] = [
  {
    title: 'Meaningful engineering',
    description: 'Work on real products across web, mobile, AI and cloud with modern tooling.',
    icon: CodeXml,
  },
  {
    title: 'Continuous learning',
    description: 'A culture of curiosity, code reviews and sharing knowledge across the team.',
    icon: Repeat,
  },
  {
    title: 'Collaborative culture',
    description: 'Small, open teams where your voice and ideas are heard.',
    icon: Users,
  },
  {
    title: 'Growth-oriented',
    description: 'Room to take ownership and grow as the company grows.',
    icon: Wallet,
  },
]

export const hiringAreas = [
  'Frontend Development',
  'Backend Development',
  'Full-Stack Development',
  'Mobile Development',
  'AI / Machine Learning',
  'QA & Test Automation',
  'UI/UX Design',
  'DevOps & Cloud',
  'Business Development',
  'Internship / Fresher',
]

export const experienceLevels = ['Fresher / Student', '1–3 years', '3–6 years', '6+ years']
