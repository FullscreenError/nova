import test from 'node:test'
import assert from 'node:assert/strict'
import { productFormats, productLanguages, productPath, matchProductFormat } from '../src/productRoutes.js'

test('each selected product format has a stable URL in 3 languages', () => {
  const paths = new Set()
  productFormats.forEach((_, index) => productLanguages.forEach(language => {
    const url = productPath(index, language)
    assert.deepEqual(matchProductFormat(url), { index, language })
    paths.add(url)
  }))
  assert.equal(paths.size, 15)
  assert.equal(matchProductFormat('/products'), null)
  assert.equal(matchProductFormat('/products/unknown'), null)
})
