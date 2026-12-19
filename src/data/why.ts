import {
  Coins,
  Earth,
  Eye,
  Handshake,
  Layers,
  ShieldCheck,
  Users,
  Zap,
  type LucideIcon,
} from 'lucide-react'

export type WhyItem = {
  title: string
  description: string
  icon: LucideIcon
}

export const whyKivspire: WhyItem[] = [
  {
    title: 'Experienced developers',
    description:
      'A team of seasoned engineers who care about clean architecture, maintainable code and dependable delivery.',
    icon: Users,
  },
  {
    title: 'End-to-end delivery',
    description:
      'From discovery and design to development, testing, deployment and support — one accountable partner.',
    icon: Layers,
  },
  {
    title: 'Scalable by design',
    description:
      'Systems architected to grow with your users, data and ambitions, not to be rebuilt in a year.',
    icon: Zap,
  },
  {
    title: 'Cost-effective engagement',
    description:
      'Right-sized teams and flexible engagement models that keep quality high and budgets predictable.',
    icon: Coins,
  },
  {
    title: 'Transparent communication',
    description:
      'Clear scope, honest timelines and regular updates so you always know where your project stands.',
    icon: Eye,
  },
  {
    title: 'Long-term partnership',
    description:
      'We stay after launch with maintenance, enhancements and strategic guidance as your needs evolve.',
    icon: Handshake,
  },
  {
    title: 'Quality-first mindset',
    description:
      'Manual and automated QA are built into every stage so releases are stable, secure and reliable.',
    icon: ShieldCheck,
  },
  {
    title: 'India-based, globally minded',
    description:
      'Serving clients in India and internationally with processes designed for remote collaboration.',
    icon: Earth,
  },
]
