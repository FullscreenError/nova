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
