export const serviceSlugs = ['custom-formula-supplements', 'health-supplement-manufacturer', 'private-label-supplements', 'global-supplement-delivery']
export const serviceLanguages = ['en', 'zh', 'ru']
export const servicePath = (index, language = 'en') => `${language === 'en' ? '' : `/${language}`}/services/${serviceSlugs[index]}`
export function matchService(pathname) {
  for (const language of serviceLanguages) {
    const index = serviceSlugs.findIndex((_, i) => servicePath(i, language) === pathname)
    if (index !== -1) return { index, language }
  }
  return null
}
