import type { Locale } from './types.ts'

type HeroText = {
  open: string
  availability: string
  location: string
  heading: [string, string]
  role: string
  description: string
  work: string
}

export const hero = {
  en: {
    open: 'Open to senior engineering roles',
    availability: 'available immediately',
    location: 'Tbilisi',
    heading: ['One engineer.', 'Every layer.'],
    role: 'Full-stack AI engineer.',
    description:
      'Eight years taking products from a blank plan to a running service, with interfaces people feel the quality of, and the numbers to prove it. Now an AI enthusiast, integrating LLM into every part of my workflow and helping others do the same.',
    work: 'See the work',
  },
  ru: {
    open: 'Рассматриваю senior-позиции',
    availability: 'готов приступить сразу',
    location: 'Тбилиси',
    heading: ['Один инженер.', 'Каждый уровень.'],
    role: 'Full-stack AI инженер.',
    description:
      'Восемь лет создаю продукты: от идеи до работающего сервиса, с качественными интерфейсами и измеримыми результатами. Интегрирую LLM в рабочие процессы и помогаю другим делать то же самое.',
    work: 'Посмотреть проекты',
  },
} satisfies Record<Locale, HeroText>
