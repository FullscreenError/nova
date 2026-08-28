const RESEND_ENDPOINT = 'https://api.resend.com/emails'

const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
  },
})

const clean = (value, maxLength) => typeof value === 'string' ? value.trim().slice(0, maxLength) : ''
const escapeHtml = value => value.replace(/[&<>'"]/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;',
})[character])

const fields = [
  ['Name', 'name', 60],
  ['Phone', 'phone', 40],
  ['Email', 'email', 100],
  ['Company', 'company', 100],
  ['Role', 'role', 60],
  ['Primary channel', 'channel', 100],
  ['Target market', 'market', 100],
  ['Product direction', 'product', 160],
  ['Estimated first order', 'volume', 100],
  ['Additional notes', 'message', 1200],
]

export async function onRequestPost({ request, env }) {
  if (!request.headers.get('content-type')?.toLowerCase().includes('application/json')) {
    return json({ ok: false, code: 'INVALID_REQUEST' }, 415)
  }

  let input
  try {
    input = await request.json()
  } catch {
    return json({ ok: false, code: 'INVALID_REQUEST' }, 400)
  }

  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return json({ ok: false, code: 'INVALID_REQUEST' }, 400)
  }

  // Bots commonly fill this field. Return success without sending to avoid giving feedback.
  if (clean(input.website, 200)) return json({ ok: true })

  const data = Object.fromEntries(fields.map(([, key, limit]) => [key, clean(input[key], limit)]))
  if (!data.name || !data.email || !data.market || !data.product || input.consent !== 'accepted') {
    return json({ ok: false, code: 'VALIDATION_ERROR' }, 400)
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return json({ ok: false, code: 'INVALID_EMAIL' }, 400)
  }

  const apiKey = env.RESEND_API_KEY
  const to = env.CONTACT_TO_EMAIL
  const from = env.CONTACT_FROM_EMAIL
  if (!apiKey || !to || !from) {
    console.error('Contact form email environment variables are not configured')
    return json({ ok: false, code: 'SERVICE_UNAVAILABLE' }, 503)
  }

  const rows = fields.map(([label, key]) =>
    `<tr><th style="padding:8px 12px;text-align:left;vertical-align:top">${label}</th><td style="padding:8px 12px;white-space:pre-wrap">${escapeHtml(data[key] || '—')}</td></tr>`
  ).join('')

  let resendResponse
  try {
    resendResponse = await fetch(RESEND_ENDPOINT, {
      method: 'POST',
      headers: {
        authorization: `Bearer ${apiKey}`,
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: data.email,
        subject: `New website inquiry — ${data.name}${data.company ? ` / ${data.company}` : ''}`,
        html: `<h1>New project inquiry</h1><table style="border-collapse:collapse">${rows}</table>`,
      }),
    })
  } catch (error) {
    console.error('Resend request failed', error)
    return json({ ok: false, code: 'DELIVERY_FAILED' }, 502)
  }

  if (!resendResponse.ok) {
    console.error('Resend rejected contact email', resendResponse.status, await resendResponse.text())
    return json({ ok: false, code: 'DELIVERY_FAILED' }, 502)
  }

  return json({ ok: true }, 200)
}

export function onRequestGet() {
  return json({ ok: false, code: 'METHOD_NOT_ALLOWED' }, 405)
}
