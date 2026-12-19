import { readdir, readFile, writeFile } from 'node:fs/promises'
import type { AstroIntegration } from 'astro'
import { defineConfig } from 'astro/config'

/*
  Сайт состоит из одной статической страницы и не требует запуска фреймворка в браузере.
  Благодаря `SITE_ORIGIN` сборка для предпросмотра пул-реквеста может указывать
  собственный адрес в канонических ссылках и карте сайта.
*/
const site = new URL(process.env.SITE_ORIGIN ?? 'https://finelai.github.io')

/** Сборка для предпросмотра просит поисковики не индексировать страницу. Канонической считается основная версия сайта. */
const preview = process.env.SITE_PREVIEW === '1'

/**
 * Файл `_headers` создаётся после сборки. Заголовок noindex нужен только для
 * предпросмотра.
 */
function pagesHeaders(): AstroIntegration {
  return {
    name: 'headers-and-redirects',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const lines = [
          '/*',
          '  X-Content-Type-Options: nosniff',
          '  Referrer-Policy: strict-origin-when-cross-origin',
          '  X-Frame-Options: DENY',
          ...(preview ? ['  X-Robots-Tag: noindex, nofollow'] : []),
          '/_astro/*',
          '  Cache-Control: public, max-age=31536000, immutable',
        ]
        await writeFile(new URL('_headers', dir), `${lines.join('\n')}\n`)
      },
    },
  }
}

/**
 * ASCII-слой загружается через динамический импорт, поэтому имя файла с хешем
 * становится известно только после сборки. Подставляем путь к файлу в подсказку
 * предзагрузки из Page.astro, чтобы браузер начал загружать его одновременно
 * со шрифтами, ещё до выполнения скрипта страницы.
 */
function asciiPreload(): AstroIntegration {
  return {
    name: 'ascii-preload',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const chunk = (await readdir(new URL('_astro/', dir))).find((f) =>
          /^ascii\..+\.js$/.test(f),
        )
        if (!chunk) return
        for (const f of await readdir(dir)) {
          if (!f.endsWith('.html')) continue
          const page = new URL(f, dir)
          const html = await readFile(page, 'utf8')
          if (html.includes('__ASCII_CHUNK__'))
            await writeFile(
              page,
              html.replaceAll('__ASCII_CHUNK__', `/_astro/${chunk}`),
            )
        }
      },
    },
  }
}

export default defineConfig({
  output: 'static',
  site: site.origin,
  integrations: [pagesHeaders(), asciiPreload()],
  build: { inlineStylesheets: 'always', format: 'preserve' },
  scopedStyleStrategy: 'where',
  vite: {
    define: {
      'import.meta.env.SITE_PREVIEW': JSON.stringify(preview ? '1' : ''),
    },
  },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'ru'],
    routing: { prefixDefaultLocale: false },
  },
})
