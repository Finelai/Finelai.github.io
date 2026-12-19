import type { Locale } from './types.ts'

type ProjectText = {
  category: string
  blurb: string
  bullets: string[]
}

type WorkText = {
  heading: string
  description: string
  website: string
  galio: ProjectText & { download: string }
  seeto: ProjectText & { metricValue: string; metricNote: string }
  tads: ProjectText & { formats: string; impressions: string }
}

export const work = {
  en: {
    heading: 'Selected work',
    description: 'Projects where I made the most significant contributions.',
    website: 'Website',
    galio: {
      category: 'adtech SaaS',
      blurb:
        'A desktop app for social outreach automation, built for small business owners and independent entrepreneurs.',
      bullets: [
        'Finds discussions on social networks and messaging platforms, assesses their relevance, and uses AI to draft replies.',
        'The desktop app lets users work with personal accounts securely.',
        'A server-side RAG system helps craft replies with more persuasive, sales-oriented wording.',
      ],
      download: 'Download latest release (soon)',
    },
    seeto: {
      category: 'foodtech startup',
      blurb:
        'Platform connects guests and venues through mobile and web apps. It also provides a business dashboard and an admin panel for moderation.',
      bullets: [
        'Guests can discover venues, browse menus, make reservations and place orders; venues manage their information and use iiko and r_keeper integrations.',
        'Built on a microservices architecture: Go services communicate via gRPC and Kafka, the web applications use React and Next.js, and the mobile app uses Flutter. PostgreSQL is the primary database.',
        'Ory Kratos handles user identity, and JWTs authenticate API requests. In the business dashboard, owners assign roles and configure employee access to sections and data for specific businesses or venues. Permissions are checked in both the interface and the API.',
        'Venues can connect payment providers and accept online payments for orders and reservation deposits. A financial service processes payment notifications, keeps a transaction history, and supports refunds, payouts, and employee tips.',
      ],
      metricValue: '17 services + 2 BFFs',
      metricNote: 'Total Go microservices:',
    },
    tads: {
      category: 'adtech startup',
      blurb:
        'Platform connecting advertisers with Telegram Mini App publishers. Advertisers manage campaigns and track performance, while publishers monetize their apps with embedded ads.',
      bullets: [
        'Advertisers target audiences by country, language and segment, set CPC or CPM bids, and track views, clicks and spending.',
        'Publishers manage ad placements and compare revenue by widget. The team monitors platform performance and moderates ads through a Telegram bot.',
        'A TypeScript SDK serves banner, fullscreen and video ads; Supabase Auth and PostgreSQL row-level security control access to platform data.',
      ],
      formats: 'Ad formats',
      impressions: 'Average daily impressions',
    },
  },
  ru: {
    heading: 'Избранные проекты',
    description: 'Проекты, в которые я внёс наиболее значительный вклад.',
    website: 'Сайт',
    galio: {
      category: 'adtech SaaS',
      blurb:
        'Десктопное приложение для автоматизации поиска клиентов в соцсетях, созданное для владельцев малого бизнеса и независимых предпринимателей.',
      bullets: [
        'Находит обсуждения в соцсетях и мессенджерах, оценивает их релевантность и с помощью ИИ предлагает варианты ответов.',
        'Десктопное приложение позволяет безопасно работать с личными аккаунтами.',
        'RAG-система на сервере помогает составлять более убедительные ответы с акцентом на продажу.',
      ],
      download: 'Скачать последнюю версию (скоро)',
    },
    seeto: {
      category: 'foodtech-стартап',
      blurb:
        'Платформа связывает гостей и заведения через мобильные и веб-приложения. Также включает личный кабинет для бизнеса и административную панель для модерации.',
      bullets: [
        'Гости могут находить заведения, просматривать меню, бронировать столики и оформлять заказы. Заведения управляют своей информацией и используют интеграции с iiko и r_keeper.',
        'Платформа построена на микросервисной архитектуре: сервисы на Go взаимодействуют через gRPC и Kafka, веб-приложения используют React и Next.js, а мобильное приложение — Flutter. Основная база данных — PostgreSQL.',
        'Ory Kratos управляет учётными записями пользователей, а JWT используются для аутентификации запросов к API. Владельцы бизнеса назначают роли и настраивают доступ сотрудников к разделам и данным конкретных бизнесов или заведений. Права проверяются и в интерфейсе, и в API.',
        'Заведения могут подключать платёжных провайдеров и принимать онлайн-оплату заказов и депозитов за бронирование. Финансовый сервис обрабатывает уведомления о платежах, хранит историю транзакций и поддерживает возвраты, выплаты и чаевые сотрудникам.',
      ],
      metricValue: '17 сервисов + 2 BFF',
      metricNote: 'Всего микросервисов на Go:',
    },
    tads: {
      category: 'adtech-стартап',
      blurb:
        'Платформа связывает рекламодателей с владельцами Telegram Mini Apps. Рекламодатели управляют кампаниями и отслеживают результаты, а владельцы приложений зарабатывают на встроенной рекламе.',
      bullets: [
        'Рекламодатели настраивают таргетинг по стране, языку и сегменту аудитории, задают ставки CPC или CPM и отслеживают показы, клики и расходы.',
        'Владельцы приложений управляют рекламными размещениями и сравнивают доход по виджетам. Команда следит за работой платформы и модерирует рекламу через Telegram-бота.',
        'SDK на TypeScript показывает баннерную, полноэкранную и видеорекламу; Supabase Auth и PostgreSQL row-level security управляют доступом к данным платформы.',
      ],
      formats: 'Форматов рекламы',
      impressions: 'Среднее кол-во показов в день',
    },
  },
} satisfies Record<Locale, WorkText>
