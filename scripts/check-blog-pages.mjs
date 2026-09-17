import fs from 'node:fs/promises'
import assert from 'node:assert/strict'
import { blogLanguages, blogPath, blogPostLanguages, blogPosts } from '../src/blogData.js'

const sitemap=await fs.readFile('dist/sitemap.xml','utf8')
const llms=await fs.readFile('dist/llms.txt','utf8')
for(const language of blogLanguages){
  const hub=blogPath('',language)
  const hubHtml=await fs.readFile(`dist${hub}.html`,'utf8')
  assert.match(hubHtml,/<main class="blog-page"/)
  assert.ok(hubHtml.includes('"@type":"Blog"'))
  for(const post of blogPosts){
    if(!blogPostLanguages(post).includes(language)){
      assert.ok(hubHtml.includes(`href="${blogPath(post.slug,'en')}"`),`${language} hub links to English original`)
      continue
    }
    const route=blogPath(post.slug,language)
    const url=`https://mingrihealth.com${route}`
    const html=await fs.readFile(`dist${route}.html`,'utf8')
    assert.ok(html.includes('<article class="blog-article shell">'),route)
    assert.ok(html.includes('"@type":"BlogPosting"'),route)
    assert.ok(html.includes(`href="${url}"`),`${route} canonical`)
    assert.ok(html.includes('hreflang="x-default"'),`${route} x-default`)
    assert.ok(sitemap.includes(`<loc>${url}</loc>`),`${route} sitemap`)
    assert.ok(llms.includes(url),`${route} llms`)
  }
}
console.log(`Validated 3 localized blog hubs and ${blogPosts.reduce((count,post)=>count+blogPostLanguages(post).length,0)} article pages.`)
