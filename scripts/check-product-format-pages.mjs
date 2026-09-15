import fs from 'node:fs/promises'
import assert from 'node:assert/strict'
import { productFormats, productLanguages, productPath } from '../src/productRoutes.js'

const sitemap = await fs.readFile('dist/sitemap.xml', 'utf8')
const llms = await fs.readFile('dist/llms.txt', 'utf8')
const titles = new Set()

for (let index = 0; index < productFormats.length; index++) {
  for (const language of productLanguages) {
    const route = productPath(index, language)
    const html = await fs.readFile(`dist${route}.html`, 'utf8')
    const url = `https://mingrihealth.com${route}`
    assert.ok(html.includes(`<html lang="${language === 'zh' ? 'zh-CN' : language}">`), route)
    assert.ok(html.includes(`<link rel="canonical" href="${url}"`), route)
    assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, route)
    assert.ok(!html.includes('—') && !html.includes('–'), `${route} contains a long dash`)
    titles.add(html.match(/<title>(.*?)<\/title>/)[1])
    assert.ok(sitemap.includes(`<loc>${url}</loc>`), route)
    assert.ok(llms.includes(url), route)
    assert.ok(html.includes('fetchPriority="high"') || html.includes('fetchpriority="high"'), route)
    for (const [, src] of html.matchAll(/<img[^>]+src="(\/[^"?#]+)"/g)) await fs.access(`dist${src}`)
    for (const code of productLanguages) assert.ok(html.includes(`href="https://mingrihealth.com${productPath(index, code)}"`), route)
    assert.ok(html.includes('hreflang="x-default"'), route)
    const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1]))
    const graph = schemas.flatMap(schema => schema['@graph'] || [schema])
    assert.ok(graph.some(schema => schema['@type'] === 'CollectionPage'), route)
    assert.ok(graph.some(schema => schema['@type'] === 'BreadcrumbList'), route)
    assert.equal(graph.find(schema => schema['@type'] === 'FAQPage').mainEntity.length, 4, route)
    for (const [, href] of html.matchAll(/href="(\/(?:zh\/|ru\/)?products\/[^"#?]+)"/g)) await fs.access(`dist${href}.html`)
  }
}

assert.equal(titles.size, 15)
console.log('Validated 15 product format pages: static content, metadata, schema, discovery, images and internal links.')
