import fs from 'node:fs/promises'
import assert from 'node:assert/strict'
import { coreLanguages, corePath } from '../src/coreRoutes.js'
import { faqContent } from '../src/faqContent.js'

const sitemap=await fs.readFile('dist/sitemap.xml','utf8')
const llms=await fs.readFile('dist/llms.txt','utf8')
for(const page of ['faq','industries','quality']){
  for(const language of coreLanguages){
    const route=corePath(page,language)
    const file=route==='/'?'dist/index.html':`dist${route}.html`
    const html=await fs.readFile(file,'utf8')
    const url=`https://mingrihealth.com${route}`
    assert.match(html,/<main class="knowledge-page knowledge-page--(?:faq|editorial)"/)
    assert.ok(html.includes(`href="${url}"`),`${route} canonical or language URL`)
    assert.ok(html.includes('hreflang="x-default"'),`${route} x-default`)
    assert.ok(sitemap.includes(`<loc>${url}</loc>`),`${route} sitemap`)
    assert.ok(llms.includes(url),`${route} llms`)
    if(page==='faq'){
      assert.ok(html.includes('FAQPage'),`${route} FAQ schema`)
      assert.equal(faqContent[language].sections.length,12,`${route} source questions`)
      assert.equal((html.match(/"@type":"Question"/g)||[]).length,12,`${route} published questions`)
      assert.ok(html.includes('"dateModified":"2026-09-17"'),`${route} review date`)
    }
  }
}
const englishFaq=await fs.readFile('dist/faq.html','utf8')
for(const detail of ['approximately 3 working days','30–45 days','How can I request a quotation?'])assert.ok(englishFaq.includes(detail),`revised FAQ detail: ${detail}`)
const contact=await fs.readFile('dist/contact.html','utf8')
for(const value of ['510540','Lihua Innovation Industrial Park','Ms. Zhong','09:00-12:00'])assert.ok(contact.includes(value),`contact detail: ${value}`)
console.log('Validated 9 multilingual knowledge pages and public company contact details.')
