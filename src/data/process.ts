import {
  CloudUpload,
  CodeXml,
  Compass,
  FlaskConical,
  Headset,
  PenTool,
  type LucideIcon,
} from 'lucide-react'

export type ProcessStep = {
  title: string
  description: string
  icon: LucideIcon
}

export const processSteps: ProcessStep[] = [
  {
    title: 'Discover',
    description:
      'We learn your goals, users and constraints, then define scope, priorities and success measures.',
    icon: Compass,
  },
  {
    title: 'Plan & Design',
    description:
      'Architecture, roadmap and UX prototypes give everyone a clear picture before code is written.',
    icon: PenTool,
  },
  {
    title: 'Develop',
    description: 'Iterative sprints deliver working increments with regular demos and feedback loops.',
    icon: CodeXml,
  },
  {
    title: 'Test',
    description:
      'Manual and automated QA validate functionality, performance, security and compatibility.',
    icon: FlaskConical,
  },
  {
    title: 'Deploy',
    description:
      'Smooth, monitored releases to your cloud or infrastructure with documentation and hand-over.',
    icon: CloudUpload,
  },
  {
    title: 'Support & Grow',
    description:
      'Maintenance, optimization and new features keep your product improving long after launch.',
    icon: Headset,
  },
]
