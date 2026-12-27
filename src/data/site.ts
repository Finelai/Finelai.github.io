/** Everything that appears in more than one place, written down once. */

export const site = {
  name: 'Sergei Askolov',
  domain: 'finelai.dev',
  title: 'Sergei Askolov — full-stack ai engineer',
  description:
    'Full-stack AI engineer across every layer: the interface, the services behind it and the infrastructure they run on. Eight years of it inside product teams, and solo products running in production.',
  email: 'finelai@ymail.com',
  call: '',
  location: 'Georgia',
  timezone: 'UTC+4',
  availability: 'available immediately',
  hours: 'mostly EU hours',
  repo: 'https://github.com/finelai/finelai.dev',
} as const

export const resumeHref = {
  en: '/r/askolov-cv-fullstack-ai-engineer.pdf',
  ru: '/r/askolov-cv-fullstack-ai-engineer-ru.pdf',
} as const

export const resumes = [
  {
    id: 'devops',
    label: 'Forward Deploy Engineer',
    href: resumeHref.en,
  },
  {
    id: 'fullstack',
    label: 'Full Stack Engineer',
    href: resumeHref.en,
  },
  {
    id: 'frontend',
    label: 'Frontend Engineer',
    href: resumeHref.en,
  },
] as const

export const contacts = [
  {
    id: 'github',
    label: 'github.com/finelai',
    href: 'https://github.com/finelai',
    icon: 'b-github',
    optical: 1,
  },
  {
    id: 'linkedin',
    label: 'in/askolov',
    href: 'https://linkedin.com/in/sergei-askolov-43456b12a/',
    icon: 'b-linkedin',
    optical: 0.88,
  },
  {
    id: 'threads',
    label: 'threads.com/@sergeyaskolov',
    href: 'https://www.threads.com/@sergeyaskolov',
    icon: 'b-threads',
    optical: 1,
  },
  {
    id: 'telegram',
    label: 't.me/srge0',
    href: 'https://t.me/srge0',
    icon: 'b-telegram',
    optical: 1.1,
  },
  {
    id: 'email',
    label: site.email,
    href: `mailto:${site.email}`,
    icon: 'b-mail',
    optical: 0.92,
  },
] as const

export const nav = [
  { href: '#stack', label: 'stack' },
  { href: '#work', label: 'work' },
  { href: '#architecture', label: 'architecture' },
  { href: '#contact', label: 'contact' },
] as const
