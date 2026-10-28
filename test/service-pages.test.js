import test from 'node:test'
import assert from 'node:assert/strict'
import { serviceSlugs, serviceLanguages, servicePath, matchService } from '../src/serviceRoutes.js'

test('each service locale has a unique stable URL that resolves to its content', () => {
  const paths = new Set()
  serviceSlugs.forEach((_, index) => serviceLanguages.forEach(language => {
    const url = servicePath(index, language)
    assert.deepEqual(matchService(url), { index, language })
    paths.add(url)
  }))
  assert.equal(paths.size, 12)
  assert.equal(matchService('/services'), null)
  assert.equal(matchService('/services/unknown'), null)
})


test('buyer guide groups link to the requested published English articles per service', async()=>{
  const { serviceBuyerGuides, buyerGuideImages }=await import('../src/serviceBuyerGuides.js')
  const { blogPosts, blogPostLanguages }=await import('../src/blogData.js')
  const fs=await import('node:fs')
  assert.deepEqual(Object.keys(serviceBuyerGuides),['0','1','2','3'])
  const allSlugs=[]
  for(const [index,group] of Object.entries(serviceBuyerGuides)){
    assert.equal(group.intro.length,3)
    assert.equal(group.guides.length,index==='3'?3:4)
    assert.equal(new Set(group.guides.map(guide=>guide[0])).size,group.guides.length)
    for(const [slug,imageKey,description] of group.guides){
      const post=blogPosts.find(post=>post.slug===slug)
      assert.ok(post,slug)
      assert.ok(blogPostLanguages(post).includes('en'),slug)
      assert.ok(description)
      assert.ok(fs.existsSync(new URL('../public'+buyerGuideImages[imageKey].src,import.meta.url)))
      allSlugs.push(slug)
    }
  }
  assert.equal(allSlugs.length,15)
})
