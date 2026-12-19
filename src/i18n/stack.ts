import type { Locale } from './types.ts'

type StackText = {
  heading: string
  description: string
  groups: Record<'frontend' | 'backend' | 'platform' | 'ai', string>
}

export const stack = {
  en: {
    heading: 'Shipped and operated',
    description: 'Tools I have run in production, not ones I have read about.',
    groups: {
      frontend: 'frontend',
      backend: 'backend-and-data',
      platform: 'platform-and-ops',
      ai: 'ai-engineering',
    },
  },
  ru: {
    heading: 'Проверено на практике',
    description: 'Инструменты, с которыми я работал в production.',
    groups: {
      frontend: 'фронтенд',
      backend: 'бэк-и-данные',
      platform: 'инфра',
      ai: 'ai-инженерия',
    },
  },
} satisfies Record<Locale, StackText>
