import { keywordPages, projectSections, projectLinks, formatLinks } from '../src/keywordPageContent.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import { getNonBlogMetadata, nonBlogMetadata } from '../src/seoMetadata.js'

test('SEO overrides never apply to blog hubs or articles',()=>{
  for(const prefix of ['', '/zh', '/ru']){
    assert.equal(getNonBlogMetadata(prefix+'/blog'),null)
    assert.equal(getNonBlogMetadata(prefix+'/blog/example'),null)
  }
  assert.equal(getNonBlogMetadata('/unknown'),null)
})
test('metadata resolves extension and trailing slash variants without changing routes',()=>{
  for(const [url,meta] of Object.entries(nonBlogMetadata)){
    assert.deepEqual(getNonBlogMetadata(url),meta)
    assert.deepEqual(getNonBlogMetadata(url.replace(/\/$/,'')+'/'),meta)
    if(!url.endsWith('/'))assert.deepEqual(getNonBlogMetadata(url+'.html'),meta)
  }
  assert.equal(getNonBlogMetadata('/services').title,'Supplement Manufacturing & Development Services | MINGRI HEALTH')
  assert.equal(getNonBlogMetadata('/faq').title,'Dietary Supplement OEM/ODM FAQ | MINGRI HEALTH')
})

test('twelve English keyword pages retain distinct titles and complete contextual sections',()=>{
  assert.equal(Object.keys(keywordPages).length,12)
  assert.equal(new Set(Object.values(keywordPages).map(p=>p.title)).size,12)
  assert.equal(new Set(Object.values(keywordPages).map(p=>p.h1)).size,12)
  for(const [path,meta] of Object.entries(keywordPages)){
    assert.ok(meta.description&&meta.h1&&meta.title,path)
    assert.deepEqual(getNonBlogMetadata(path),meta)
    assert.notDeepEqual(getNonBlogMetadata('/zh'+(path==='/'?'/':path)),meta)
  }
  for(const [path,sections] of Object.entries(projectSections)){
    assert.ok(keywordPages[path],path)
    assert.ok(sections.length>=4,path)
    for(const [title,body] of sections)assert.ok(title&&body.length>80,title)
  }
  for(const [label,path] of [...projectLinks,...formatLinks])assert.ok(label&&keywordPages[path],path)
})
