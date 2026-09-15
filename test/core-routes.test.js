import test from 'node:test'
import assert from 'node:assert/strict'
import { coreLanguages, corePageSlugs, corePath, matchCorePage } from '../src/coreRoutes.js'

test('core pages have stable URLs in each supported language',()=>{
  for(const page of Object.keys(corePageSlugs)){
    const paths=coreLanguages.map(language=>corePath(page,language))
    assert.equal(new Set(paths).size,coreLanguages.length)
    for(const [index,path] of paths.entries())assert.deepEqual(matchCorePage(path),{page,language:coreLanguages[index]})
  }
})
