import type { Locale } from './types.ts'

type Common = {
  skip: string
  cv: { view: string; other: string; choose: string }
  copy: { label: string; action: string; done: string }
}

export const common = {
  en: {
    skip: 'Skip to content',
    cv: {
      view: 'View CV',
      other: 'Other versions of the CV',
      choose: 'Choose a resume',
    },
    copy: { label: 'Copy the address', action: 'copy', done: 'copied' },
  },
  ru: {
    skip: 'Перейти к содержимому',
    cv: {
      view: 'Резюме',
      other: 'Другие версии резюме',
      choose: 'Выберите резюме',
    },
    copy: {
      label: 'Скопировать адрес',
      action: 'копировать',
      done: 'скопировано',
    },
  },
} satisfies Record<Locale, Common>
