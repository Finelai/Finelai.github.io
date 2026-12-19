import type { Locale } from './types.ts'

type EntryText = {
  before: string
  after: string
  emphasis?: string
  rest?: string
}
type NowText = {
  heading: string
  description: string
  lately: string
  now: string
  entries: Record<'galio' | 'seeto' | 'tads' | 'propellerads', EntryText>
}

export const now: Record<Locale, NowText> = {
  en: {
    heading: 'Looking for the next team',
    description:
      "Open to senior engineering roles — remote worldwide as a contractor or through an employer of record, or relocate. I work best owning a feature end to end, from the screen someone touches to the services behind it. How fast and how clearly that screen answers is just as important to me. I'm also open to project work and one-off consultations.",
    lately: 'lately',
    now: 'now',
    entries: {
      galio: {
        before: 'Building my own project ',
        after:
          ' since November — AI-powered product that helps people find potential clients on social media. It searches for relevant posts, analyzes them with AI, and suggests replies for the user to review or edit before publishing.',
      },
      seeto: {
        before: 'Full-stack AI Developer at ',
        after: ' — ',
        emphasis: 'foodtech startup',
        rest: ': Built the web platform from scratch using React, Next.js and TypeScript, including venue and customer interfaces, a moderation dashboard and a reusable UI kit. Integrated AI agents into development workflows using TDD, SDD, and automated checks. Designed and launched multiple Go-based services from requirements to production.',
      },
      tads: {
        before: 'Frontend Developer with Backend Contributions at ',
        after: ' — ',
        emphasis: 'adtech startup',
        rest: ': Built dashboards and admin interfaces with data-heavy tables, filters, charts and complex forms; delivered a Telegram Mini App. Developed performance-sensitive TypeScript advertising scripts; contributed Node.js/Express backend functionality and SQL queries; wrote e2e tests.',
      },
      propellerads: {
        before: 'Frontend Developer / Team Lead at ',
        after: ' — ',
        emphasis: 'adtech holding',
        rest: ': Developed admin interfaces and a configurable multi-step questionnaire builder with conditional forms. Led a team of five; performed code reviews, wrote unit tests and documentation, monitored Grafana/Sentry; used React, Next.js, TypeScript, Redux and Docker.',
      },
    },
  },
  ru: {
    heading: 'Ищу новую команду',
    description:
      'Рассматриваю senior-позиции: удалённо из любой точки мира по контракту или через посредника, а также с релокацией. Предпочитаю отвечать за задачи целиком — от интерфейса до сервисов, которые за ним стоят. Для меня важно, чтобы интерфейс отвечал быстро и понятно. Также открыт к проектной работе и разовым консультациям.',
    lately: 'lately',
    now: 'сейчас',
    entries: {
      galio: {
        before: 'С ноября разрабатываю собственный проект ',
        after:
          ' — продукт с ИИ для получения лидов из соц сетей и мессенджеров. Он находит подходящие публикации, анализирует их с помощью ИИ и предлагает ответы, которые пользователь может модерировать перед публикацией.',
      },
      seeto: {
        before: 'Full-stack AI разработчик в ',
        after: ' — ',
        emphasis: 'foodtech-стартап',
        rest: ': с нуля построил архитектуру для веб-платформы на React, Next.js и TypeScript: интерфейсы для заведений и клиентов, панель модерации и переиспользуемый UI-кит. Внедрил ИИ-агентов в процессы разработки с использованием TDD, SDD и автоматических проверок. Спроектировал и запустил несколько сервисов на Go — от требований до production.',
      },
      tads: {
        before: 'Frontend-разработчик с участием в backend-разработке в ',
        after: ' — ',
        emphasis: 'adtech-стартап',
        rest: ': разрабатывал личные кабинеты и административные интерфейсы с таблицами, фильтрами, графиками и сложными формами; создал Telegram Mini App. Разрабатывал чувствительные к производительности рекламные скрипты на TypeScript, участвовал в разработке backend на Node.js/Express и SQL-запросов, писал e2e-тесты.',
      },
      propellerads: {
        before: 'Frontend-разработчик / Team Lead в ',
        after: ' — ',
        emphasis: 'adtech-холдинг',
        rest: ': разрабатывал административные интерфейсы и настраиваемый конструктор многошаговых опросников с условными формами. Руководил командой из пяти человек, проводил код-ревью, писал unit-тесты и документацию, следил за Grafana и Sentry; использовал React, Next.js, TypeScript, Redux и Docker.',
      },
    },
  },
}
