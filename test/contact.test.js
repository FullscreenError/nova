import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet, onRequestPost } from '../functions/api/contact.js'

const validBody = {
  name: 'Test User', email: 'buyer@example.com', market: 'EU', product: 'Softgels', consent: 'accepted',
}
const request = body => new Request('https://example.com/api/contact', {
  method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body),
})
const env = { RESEND_API_KEY: 're_test', CONTACT_FROM_EMAIL: 'Web <web@example.com>', CONTACT_TO_EMAIL: 'sales@example.com' }

test('rejects unsupported methods', async () => {
  const response = onRequestGet()
  assert.equal(response.status, 405)
})

test('validates required fields before delivery', async () => {
  const response = await onRequestPost({ request: request({ email: 'buyer@example.com' }), env })
  assert.equal(response.status, 400)
  assert.equal((await response.json()).code, 'VALIDATION_ERROR')
})

test('reports missing Resend configuration', async () => {
  const response = await onRequestPost({ request: request(validBody), env: {} })
  assert.equal(response.status, 503)
  assert.equal((await response.json()).code, 'SERVICE_UNAVAILABLE')
})

test('sends a safe Resend request and returns success', async t => {
  let outbound
  t.mock.method(globalThis, 'fetch', async (_url, options) => {
    outbound = JSON.parse(options.body)
    return new Response(JSON.stringify({ id: 'email-id' }), { status: 200 })
  })
  const response = await onRequestPost({ request: request({ ...validBody, name: '<Buyer>' }), env })
  assert.equal(response.status, 200)
  assert.equal(outbound.reply_to, validBody.email)
  assert.match(outbound.html, /&lt;Buyer&gt;/)
  assert.doesNotMatch(outbound.html, /<Buyer>/)
})

test('surfaces Resend rejection without leaking details', async t => {
  t.mock.method(globalThis, 'fetch', async () => new Response('denied', { status: 403 }))
  const response = await onRequestPost({ request: request(validBody), env })
  assert.equal(response.status, 502)
  assert.deepEqual(await response.json(), { ok: false, code: 'DELIVERY_FAILED' })
})
