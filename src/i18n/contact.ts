import type { Locale } from './types.ts'

type ContactText = {
  heading: string
  beforeLink: string
  afterLink: string
  work: string
  languages: string
}

export const contact = {
  en: {
    heading: 'Write to me',
    beforeLink:
      'Senior roles in product engineering, full-stack development, or LLM integration, as well as contract work. The terms are up at ',
    afterLink: '.',
    work: 'remote worldwide, contractor or through an employer of record. open to relocate',
    languages: 'English (full professional), Russian (native)',
  },
  ru: {
    heading: 'Напишите мне',
    beforeLink:
      'Рассматриваю senior-позиции в продуктовой full-stack разработке и интеграции LLM, а также проектную работу. Подробнее об условиях — в разделе «',
    afterLink: '».',
    work: 'удалённо, по контракту или через посредника. открыт к релокации',
    languages: 'английский (свободный профессиональный), русский (родной)',
  },
} satisfies Record<Locale, ContactText>
