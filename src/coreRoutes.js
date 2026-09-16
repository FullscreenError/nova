export const coreLanguages=['en','zh','ru']
export const corePageSlugs={home:'',about:'about',contact:'contact',privacy:'privacy',services:'services',products:'products',faq:'faq',industries:'industries',quality:'quality',blog:'blog'}

export function corePath(page,language='en'){
  const slug=corePageSlugs[page]??page
  const prefix=language==='en'?'':`/${language}`
  return slug?`${prefix}/${slug}`:`${prefix}/`||'/'
}

export function coreLanguageLinks(page){
  return Object.fromEntries(coreLanguages.map(language=>[language,corePath(page,language)]))
}

export function matchCorePage(pathname='/'){
  const path=pathname.replace(/\.html$/,'').replace(/\/+$/,'')||'/'
  const match=path.match(/^\/(zh|ru)(?:\/(about|contact|privacy|services|products|faq|industries|quality|blog))?$/)
  if(match)return {language:match[1],page:match[2]||'home'}
  if(path==='/')return {language:'en',page:'home'}
  const page=path.slice(1)
  return Object.hasOwn(corePageSlugs,page)?{language:'en',page}:null
}
