import fs from 'node:fs/promises'
import assert from 'node:assert/strict'
import { serviceSlugs, serviceLanguages, servicePath } from '../src/serviceRoutes.js'

const sitemap = await fs.readFile('dist/sitemap.xml', 'utf8')
const llms = await fs.readFile('dist/llms.txt', 'utf8')
const titles = new Set()
for (let index = 0; index < serviceSlugs.length; index++) {
  for (const language of serviceLanguages) {
    const route = servicePath(index, language)
    const html = await fs.readFile(`dist${route}.html`, 'utf8')
    const url = `https://mingrihealth.com${route}`
    assert.ok(html.includes(`<html lang="${language === 'zh' ? 'zh-CN' : language}">`), route)
    assert.ok(html.includes(`<link rel="canonical" href="${url}"`), route)
    assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, route)
    titles.add(html.match(/<title>(.*?)<\/title>/)[1])
    assert.ok(sitemap.includes(`<loc>${url}</loc>`), route)
    assert.ok(llms.includes(url), route)
    for (const code of serviceLanguages) assert.ok(html.includes(`href="https://mingrihealth.com${servicePath(index, code)}"`), route)
    assert.ok(html.includes('hreflang="x-default"'), route)
    const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1]))
    const graph = schemas.flatMap(schema => schema['@graph'] || [schema])
    assert.equal(graph.filter(schema => schema['@type'] === 'Service').length, 1, route)
    const faq = graph.find(schema => schema['@type'] === 'FAQPage')
    assert.equal(faq.mainEntity.length, 5)
    assert.ok(graph.some(schema => schema['@type'] === 'BreadcrumbList'))
    for (const [, href] of html.matchAll(/href="(\/(?:zh\/|ru\/)?services\/[^"#?]+)"/g)) await fs.access(`dist${href}.html`)
  }
}
assert.equal(titles.size, 12)
console.log('Validated 12 service pages: language, metadata, static content, schema, discovery and service links.')
