import type { Locale } from './types.ts'

type ArchitectureText = {
  heading: string
  description: string
  steps: { key: string; title: string; body: string }[]
  caption: string
  diagramLabel: string
  hint: string
}

export const architecture = {
  en: {
    heading: 'How I draw a system before any of it exists',
    description:
      'Every product below is a subset of this, sized to the problem. Six steps take each one from a plan to a running service, whether it ships to a cluster or to an installer.',
    steps: [
      {
        key: 'spec',
        title: 'Acceptance cases first',
        body: 'Written down before implementation starts. It is what a reviewer checks the work against, and what an agent is held to.',
      },
      {
        key: 'boundaries',
        title: 'Decide where each responsibility lives',
        body: 'I map what runs on the client, what belongs on the server, and which service owns the data and checks access to it.',
      },
      {
        key: 'contracts',
        title: 'Define the contract at each boundary',
        body: 'For HTTP APIs I use OpenAPI. For gRPC I use Protobuf. In both cases I define what callers can send, what comes back, and which changes would break existing clients.',
      },
      {
        key: 'data flow',
        title: 'Trace the write and the failure path',
        body: 'I follow a write from the request to the database, mark when the caller gets a response, and check what happens if the request or a background job runs twice.',
      },
      {
        key: 'verification',
        title: 'Test what can break',
        body: 'Contract tests catch incompatible API changes. Integration tests check that a retry has the intended effect. End-to-end tests cover the user scenarios from the spec.',
      },
      {
        key: 'operation',
        title: 'I hear about it first',
        body: 'Metrics, traces and structured logs on every service, and enough signal to know something is wrong before a user reports it.',
      },
    ],
    caption: 'interfaces, processing and data stores',
    diagramLabel:
      'Runtime architecture options. Clients reach REST or GraphQL APIs through the edge. Services use gRPC with Protobuf or HTTP contracts for domain commands and LLM processing. PostgreSQL and Redis support storage and caching. Kafka consumer groups ingest analytics events for ClickHouse or Elasticsearch. Prometheus monitors ingestion.',
    hint: 'Drag the figure sideways to follow the path',
  },
  ru: {
    heading: 'Как я проектирую систему до её создания',
    description:
      'Каждый проект ниже использует подходящие для его задач части этой схемы. Шесть шагов ведут от идеи до работающего сервиса — независимо от того, разворачивается он в кластере или поставляется как приложение.',
    steps: [
      {
        key: 'спецификация',
        title: 'Начинаю с критериев приёмки',
        body: 'Фиксирую их до начала реализации. По ним проверяет работу ревьюер, они же служат ориентиром для агента.',
      },
      {
        key: 'границы',
        title: 'Распределяю зоны ответственности',
        body: 'Определяю, что выполняется на клиенте и сервере, какой сервис отвечает за данные и проверяет доступ к ним.',
      },
      {
        key: 'контракты',
        title: 'Определяю контракт на каждой границе',
        body: 'Для HTTP API использую OpenAPI, для gRPC — Protobuf. В обоих случаях определяю входные данные, ответы и изменения, которые нарушат работу существующих клиентов.',
      },
      {
        key: 'поток данных',
        title: 'Прослеживаю запись и сценарии отказа',
        body: 'Прослеживаю путь записи от запроса до базы данных, отмечаю момент ответа и проверяю, что произойдёт при повторном выполнении запроса или фоновой задачи.',
      },
      {
        key: 'проверка',
        title: 'Проверяю возможные сбои',
        body: 'Контрактные тесты выявляют несовместимые изменения API. Интеграционные проверяют результат повторной попытки. End-to-end тесты покрывают пользовательские сценарии из спецификации.',
      },
      {
        key: 'эксплуатация',
        title: 'Узнаю о проблеме первым',
        body: 'Метрики, трассировки и структурированные логи каждого сервиса помогают заметить проблему до того, как о ней сообщит пользователь.',
      },
    ],
    caption: 'интерфейсы, обработка и хранилища данных',
    diagramLabel:
      'Варианты архитектуры работающей системы. Клиенты обращаются к REST или GraphQL API через пограничный слой. Сервисы используют gRPC с Protobuf или HTTP-контракты для команд предметной области и обработки с помощью LLM. PostgreSQL и Redis обеспечивают хранение и кеширование. Группы потребителей Kafka обрабатывают аналитические события для ClickHouse или Elasticsearch. Prometheus отслеживает обработку.',
    hint: 'Перетащите схему в сторону, чтобы проследить путь',
  },
} satisfies Record<Locale, ArchitectureText>
