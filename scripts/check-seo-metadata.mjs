import { keywordPages } from '../src/keywordPageContent.js'
import fs from 'node:fs/promises'
import path from 'node:path'
import assert from 'node:assert/strict'
import { nonBlogMetadata } from '../src/seoMetadata.js'
const escape=value=>value.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
for(const [url,meta] of Object.entries(nonBlogMetadata)){
  const file=path.join('dist',(url==='/'?'index':url.slice(1).replace(/\/$/,'/index'))+'.html')
  const html=await fs.readFile(file,'utf8')
  if(meta.title)assert.ok(html.includes(`<title>${escape(meta.title)}</title>`),url+' title')
  if(keywordPages[url]){
    const h1=html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1].replace(/<br\s*\/?>/g,' ').replace(/<[^>]+>/g,'').replace(/<!--.*?-->/g,'').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim()
    assert.equal(h1,meta.h1,url+' visible H1')
    assert.ok(html.includes(`rel="canonical" href="https://mingrihealth.com${url}"`),url+' canonical')
    for(const [,href] of html.matchAll(/<a[^>]+href="(\/[^"#?]*)[^" ]*"/g)){
      if(href==='/'||href.startsWith('/#'))continue
      const target=href.replace(/\/$/,'')
      await fs.access(path.join('dist',target+'.html')).catch(()=>assert.fail(url+' broken internal link: '+href))
    }
  }
  if(meta.description){
    assert.ok(html.includes(`<meta name="description" content="${escape(meta.description)}"`),url+' description')
    assert.ok(html.includes(`<meta property="og:description" content="${escape(meta.description)}"`),url+' Open Graph description')
  }
  for(const name of ['card','title','description','image'])assert.equal((html.match(new RegExp(`name="twitter:${name}"`,'g'))||[]).length,1,url+' Twitter '+name)
  assert.ok(/property="og:image" content="https:\/\//.test(html),url+' share image')
  assert.equal((html.match(/<h1[ >]/g)||[]).length,1,url+' H1')
}
console.log(`Validated SEO metadata and sharing fields for ${Object.keys(nonBlogMetadata).length} targeted pages.`)
