# finelai.dev

Персональный сайт на Astro и TypeScript.

## Публикация на GitHub Pages

1. Разместите проект в репозитории `Finelai/Finelai.github.io` и отправьте изменения в ветку `main`. Для существующего репозитория `Finelai/finelai.dev` можно изменить имя в GitHub Settings → General → Repository name.
2. В настройках репозитория откройте Settings → Pages и выберите **GitHub Actions** в разделе Build and deployment → Source.
3. Дождитесь завершения workflow **Deploy to GitHub Pages** на вкладке Actions и откройте https://finelai.github.io/.

При каждом push в `main` сайт собирается и публикуется автоматически. Workflow также можно запустить вручную на вкладке Actions. `SITE_ORIGIN` позволяет изменить адрес для canonical-ссылок, sitemap и структурированных данных. Файл `_headers` предназначен для других хостингов и GitHub Pages его не применяет.

## Структура проекта

```text
├── public/                 Статические файлы, доступные на сайте напрямую
│   └── assets/img/         Сгенерированные изображения портрета
├── scripts/                Скрипты подготовки изображений и иконок
│   ├── portrait.mjs        Создание размеров портрета и ASCII-заставки
│   ├── og.mjs              Создание изображения для ссылок в соцсетях
│   └── favicon.mjs         Создание иконок сайта
├── src/
│   ├── ascii/              ASCII-анимации и их рендеринг
│   ├── assets/             Исходные визуальные ресурсы
│   │   ├── favicon/        Исходные SVG иконок
│   │   └── portrait/       Исходный портрет и файлы ASCII-заставки
│   ├── components/         Компоненты страниц
│   │   └── mocks/          Макеты интерфейсов проектов
│   ├── data/               Общие данные сайта
│   ├── layouts/            Шаблоны страниц
│   ├── og/                 Шаблон изображения для соцсетей
│   ├── pages/              Страницы, robots.txt и sitemap.xml
│   ├── scripts/            Скрипты, работающие в браузере
│   └── styles/             Общие стили, шрифты и CSS-переменные
├── astro.config.ts         Конфигурация Astro
├── package.json            Зависимости и команды проекта
├── pnpm-lock.yaml          Зафиксированные версии зависимостей
├── pnpm-workspace.yaml     Настройки pnpm
└── tsconfig.json           Конфигурация TypeScript
```
