export const site = {
  name: 'KIVSPIRE Technologies',
  shortName: 'KIVSPIRE',
  tagline: 'Innovate • Build • Grow',
  url: 'https://kivspiretechnologies.com',
  founder: 'Sai Krishna Kraleti',
  email: 'kivspiretechnologies@gmail.com',
  phoneDisplay: '+91 93911 71393',
  phoneHref: 'tel:+919391171393',
  whatsappNumber: '919391171393',
  office: 'Hyderabad, Visakhapatnam',
  positioning:
    "We don't just build software. We build technology solutions that help businesses innovate, operate smarter, and grow faster.",
  mission:
    'To empower businesses through innovative technology, intelligent software and reliable IT services that simplify operations and create meaningful value.',
  vision:
    'To become a globally trusted technology solutions company recognized for innovation, quality, customer satisfaction and software engineering excellence.',
} as const

export type NavItem = { to: string; label: string }

export const navItems: NavItem[] = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/industries', label: 'Industries' },
  { to: '/technologies', label: 'Technologies' },
  { to: '/projects', label: 'Projects' },
  { to: '/careers', label: 'Careers' },
]

export const ctaLinks = [
  { label: 'Contact Us', to: '/contact' },
  { label: 'Request a Quote', to: '/contact?type=quote' },
  { label: 'Discuss Your Project', to: '/contact?type=project' },
  { label: 'Get a Free Consultation', to: '/contact?type=consultation' },
] as const

export const socials = [
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/search/top?q=KIVSPIRE%20Technologies' },
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/explore/search/keyword/?q=kivspire' },
  { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/search/top?q=KIVSPIRE%20Technologies' },
  { id: 'twitter', label: 'X (Twitter)', href: 'https://x.com/search?q=KIVSPIRE' },
  { id: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/results?search_query=KIVSPIRE+Technologies' },
  { id: 'github', label: 'GitHub', href: 'https://github.com/search?q=kivspire&type=users' },
]

export const whatsappLink = (
  message = 'Hello KIVSPIRE Technologies, I would like to discuss a project.',
): string => `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`

export const mailtoLink = (subject: string, body: string): string =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
