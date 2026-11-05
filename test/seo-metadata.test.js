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
  assert.equal(getNonBlogMetadata('/services').title,'Dietary Supplement OEM/ODM & Private Label | MINGRI HEALTH')
  assert.equal(getNonBlogMetadata('/faq').title,'Dietary Supplement OEM/ODM FAQ | MINGRI HEALTH')
})
