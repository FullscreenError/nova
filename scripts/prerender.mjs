import fs from 'node:fs/promises'
import path from 'node:path'
import React from 'react'
import { renderToString } from 'react-dom/server'
import { createServer } from 'vite'
import { serviceSlugs, serviceLanguages, servicePath } from '../src/serviceRoutes.js'
import { productFormats, productLanguages, productPath } from '../src/productRoutes.js'

const pages = [
  { pathname: '/', file: 'index.html' },
  { pathname: '/products', file: 'products.html' },
  { pathname: '/services', file: 'services.html' },
  { pathname: '/privacy', file: 'privacy.html' },
  { pathname: '/about', file: 'about.html' },
  { pathname: '/contact', file: 'contact.html' },
]

const vite = await createServer({
  appType: 'custom',
  logLevel: 'error',
  server: { middlewareMode: true },
})

try {
  const { SiteRoot } = await vite.ssrLoadModule('/src/main.jsx')
  const { entries } = await vite.ssrLoadModule('/src/serviceData.js')
  const serviceTemplate = await fs.readFile(path.resolve('dist/services.html'), 'utf8')
  const productTemplate = await fs.readFile(path.resolve('dist/products.html'), 'utf8')
  const escape = value => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  const servicePages = serviceSlugs.flatMap((_, index) => serviceLanguages.map(language => ({ index, language, pathname: servicePath(index, language) })))
  const productPages = productFormats.flatMap((_, index) => productLanguages.map(language => ({ index, language, pathname: productPath(index, language) })))

  for (const page of pages) {
    const outputPath = path.resolve('dist', page.file)
    const html = await fs.readFile(outputPath, 'utf8')
    const content = renderToString(React.createElement(SiteRoot, { pathname: page.pathname }))
    const rendered = html.replace(/<div id="root"><\/div>/, `<div id="root">${content}</div>`)

    if (rendered === html) {
      throw new Error(`Unable to locate the root element in ${page.file}`)
    }

    await fs.writeFile(outputPath, rendered)
  }

  for (const page of servicePages) {
    const textIndex = page.language === 'zh' ? 0 : page.language === 'ru' ? 2 : 1
    const title = `${entries[page.index].title[textIndex]} — MINGRI HEALTH`
    const description = entries[page.index].intro[textIndex]
    const url = `https://mingrihealth.com${page.pathname}`
    const alternatives = [...serviceLanguages, 'x-default'].map(code => `<link rel="alternate" hreflang="${code === 'zh' ? 'zh-CN' : code}" href="https://mingrihealth.com${servicePath(page.index, code === 'x-default' ? 'en' : code)}" />`).join('\n')
    const content = renderToString(React.createElement(SiteRoot, { pathname: page.pathname }))
    const html = serviceTemplate
      .replace(/<html lang="en">/, `<html lang="${page.language === 'zh' ? 'zh-CN' : page.language}">`)
      .replace(/<title>.*?<\/title>/, `<title>${escape(title)}</title>`)
      .replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*("\s*\/>)/g, (_, before, after) => before + escape(description) + after)
      .replace(/(<meta property="og:title" content=")[^"]*("\s*\/>)/, (_, before, after) => before + escape(title) + after)
      .replace(/https:\/\/mingrihealth.com\/services(?=")/g, url)
      .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '')
      .replace('</head>', `${alternatives}\n</head>`)
      .replace('Skip to main content', page.language === 'zh' ? '跳至正文' : page.language === 'ru' ? 'Перейти к содержимому' : 'Skip to main content')
      .replace('<div id="root"></div>', `<div id="root">${content}</div>`)
    const outputPath = path.resolve('dist', `${page.pathname.slice(1)}.html`)
    await fs.mkdir(path.dirname(outputPath), { recursive: true })
    await fs.writeFile(outputPath, html)
  }
  for (const page of productPages) {
    const textIndex = page.language === 'zh' ? 0 : page.language === 'ru' ? 2 : 1
    const clean = value => value.replace(/[—–]/g, '-').replace(/\s*·\s*/g, ' / ')
    const title = `${clean(productFormats[page.index].title[textIndex])} | MINGRI HEALTH`
    const description = clean(productFormats[page.index].description[textIndex])
    const url = `https://mingrihealth.com${page.pathname}`
    const alternatives = [...productLanguages, 'x-default'].map(code => `<link rel="alternate" hreflang="${code === 'zh' ? 'zh-CN' : code}" href="https://mingrihealth.com${productPath(page.index, code === 'x-default' ? 'en' : code)}" />`).join('\n')
    const content = renderToString(React.createElement(SiteRoot, { pathname: page.pathname }))
    const html = productTemplate
      .replace(/<html lang="en">/, `<html lang="${page.language === 'zh' ? 'zh-CN' : page.language}">`)
      .replace(/<title>.*?<\/title>/, `<title>${escape(title)}</title>`)
      .replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*("\s*\/>)/g, (_, before, after) => before + escape(description) + after)
      .replace(/(<meta property="og:title" content=")[^"]*("\s*\/>)/, (_, before, after) => before + escape(title) + after)
      .replace(/https:\/\/mingrihealth.com\/products(?=")/g, url)
      .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '')
      .replace('</head>', `${alternatives}\n</head>`)
      .replace('Skip to main content', page.language === 'zh' ? '跳至正文' : page.language === 'ru' ? 'Перейти к содержимому' : 'Skip to main content')
      .replace('<div id="root"></div>', `<div id="root">${content}</div>`)
    const outputPath = path.resolve('dist', `${page.pathname.slice(1)}.html`)
    await fs.mkdir(path.dirname(outputPath), { recursive: true })
    await fs.writeFile(outputPath, html)
  }
  const sitemapPath = path.resolve('dist/sitemap.xml')
  const sitemap = await fs.readFile(sitemapPath, 'utf8')
  await fs.writeFile(sitemapPath, sitemap.replace('</urlset>', `${[...servicePages, ...productPages].map(page => `  <url><loc>https://mingrihealth.com${page.pathname}</loc></url>`).join('\n')}\n</urlset>`))
  await fs.appendFile(path.resolve('dist/llms.txt'), '\n## Service details (English / 中文 / Русский)\n\n' + servicePages.map(page => {
    const n = page.language === 'zh' ? 0 : page.language === 'ru' ? 2 : 1
    return `- [${entries[page.index].title[n]}](https://mingrihealth.com${page.pathname}): ${entries[page.index].intro[n]}`
  }).join('\n') + '\n')
  await fs.appendFile(path.resolve('dist/llms.txt'), '\n## Product formats (English / 中文 / Русский)\n\n' + productPages.map(page => {
    const n = page.language === 'zh' ? 0 : page.language === 'ru' ? 2 : 1
    return `- [${productFormats[page.index].title[n]}](https://mingrihealth.com${page.pathname}): ${productFormats[page.index].description[n]}`
  }).join('\n') + '\n')
} finally {
  await vite.close()
}
