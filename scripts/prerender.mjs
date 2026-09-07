import fs from 'node:fs/promises'
import path from 'node:path'
import React from 'react'
import { renderToString } from 'react-dom/server'
import { createServer } from 'vite'

const pages = [
  { pathname: '/', file: 'index.html' },
  { pathname: '/products', file: 'products.html' },
  { pathname: '/services', file: 'services.html' },
  { pathname: '/privacy', file: 'privacy.html' },
  { pathname: '/about', file: 'about.html' },
]

const vite = await createServer({
  appType: 'custom',
  logLevel: 'error',
  server: { middlewareMode: true },
})

try {
  const { SiteRoot } = await vite.ssrLoadModule('/src/main.jsx')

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
} finally {
  await vite.close()
}
