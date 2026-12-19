import {
  Gem,
  Handshake,
  HeartHandshake,
  Landmark,
  Lightbulb,
  Repeat,
  ScanEye,
  Smile,
  type LucideIcon,
} from 'lucide-react'

export type CoreValue = {
  title: string
  description: string
  icon: LucideIcon
}

export const coreValues: CoreValue[] = [
  {
    title: 'Innovation',
    description: 'We explore better ways to solve problems with modern technology.',
    icon: Lightbulb,
  },
  {
    title: 'Integrity',
    description: 'We do what we say and act in our clients’ best interest.',
    icon: Landmark,
  },
  {
    title: 'Quality',
    description: 'We hold our code, design and delivery to a high standard.',
    icon: Gem,
  },
  {
    title: 'Customer satisfaction',
    description: 'Your success is how we measure ours.',
    icon: Smile,
  },
  {
    title: 'Transparency',
    description: 'Open communication on scope, progress, cost and risk.',
    icon: ScanEye,
  },
  {
    title: 'Reliability',
    description: 'Dependable delivery and support you can count on.',
    icon: HeartHandshake,
  },
  {
    title: 'Continuous improvement',
    description: 'We keep learning and refining our craft and processes.',
    icon: Repeat,
  },
  {
    title: 'Long-term partnerships',
    description: 'We build relationships that outlast any single project.',
    icon: Handshake,
  },
]
