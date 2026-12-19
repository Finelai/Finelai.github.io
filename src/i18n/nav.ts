import type { Locale } from './types.ts'

type NavText = {
  sections: string
  labels: Record<'#stack' | '#work' | '#architecture' | '#contact', string>
}

export const navigation = {
  en: {
    sections: 'Sections',
    labels: {
      '#stack': 'stack',
      '#work': 'work',
      '#architecture': 'architecture',
      '#contact': 'contact',
    },
  },
  ru: {
    sections: 'Разделы',
    labels: {
      '#stack': 'стек',
      '#work': 'проекты',
      '#architecture': 'архитектура',
      '#contact': 'контакты',
    },
  },
} satisfies Record<Locale, NavText>
