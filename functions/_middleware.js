const PRIMARY_HOST = 'mingrihealth.com'
const ALIAS_HOSTS = new Set([
  'www.mingrihealth.com',
  'mingrijiankang.com',
  'www.mingrijiankang.com',
  'tomorrowhealth.us',
  'www.tomorrowhealth.us',
])

export async function onRequest(context) {
  const url = new URL(context.request.url)

  if (ALIAS_HOSTS.has(url.hostname.toLowerCase())) {
    url.protocol = 'https:'
    url.hostname = PRIMARY_HOST
    url.port = ''
    return Response.redirect(url.toString(), 301)
  }

  return context.next()
}
