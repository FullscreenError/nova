import React from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import './SiteHeader.css'
import { corePath } from './coreRoutes'

const copy={
  en:{about:'About',services:'Services',products:'Products',blog:'Journal',contact:'Contact',menu:'Open menu',close:'Close menu',language:'Language'},
  zh:{about:'关于我们',services:'核心业务',products:'产品剂型',blog:'内容中心',contact:'联系我们',menu:'打开菜单',close:'关闭菜单',language:'语言'},
  ru:{about:'О компании',services:'Услуги',products:'Продукты',blog:'Журнал',contact:'Контакты',menu:'Открыть меню',close:'Закрыть меню',language:'Язык'},
}

export default function SiteHeader({language='en',onLanguageChange,languageLinks,availableLanguages,active=''}){
  const [open,setOpen]=React.useState(false)
  const text=copy[language]||copy.en
  const links=[['about',corePath('about',language)],['services',corePath('services',language)],['products',corePath('products',language)],['blog',corePath('blog',language)],['contact',corePath('contact',language)]]
  const locales=availableLanguages||['zh','en','ru']
  React.useEffect(()=>{
    if(!open)return
    const close=event=>event.key==='Escape'&&setOpen(false)
    document.addEventListener('keydown',close)
    return()=>document.removeEventListener('keydown',close)
  },[open])
  const localeControl=code=>languageLinks
    ? <a key={code} href={languageLinks[code]} hrefLang={code==='zh'?'zh-CN':code} lang={code==='zh'?'zh-CN':code} aria-current={code===language?'page':undefined}>{code==='zh'?'中':code.toUpperCase()}</a>
    : <button type="button" key={code} onClick={()=>{onLanguageChange?.(code);setOpen(false)}} aria-label={{zh:'中文',en:'English',ru:'Русский'}[code]} aria-pressed={code===language}>{code==='zh'?'中':code.toUpperCase()}</button>

  return <header className={`site-header${open?' is-open':''}`}>
    <div className="site-header__bar shell">
      <a className="site-header__brand" href={corePath('home',language)} translate="no"><span>M</span><b>MINGRI HEALTH<small>NUTRACEUTICAL MANUFACTURING</small></b></a>
      <nav className="site-header__desktop-links" aria-label={language==='zh'?'主导航':language==='ru'?'Основная навигация':'Main navigation'}>{links.map(([key,href])=><a key={key} href={href} aria-current={active===key?'page':undefined}>{text[key]}</a>)}</nav>
      <div className="site-header__actions"><div className="site-header__languages" role="group" aria-label={text.language}>{locales.map(localeControl)}</div><a className="site-header__contact" href={corePath('contact',language)} aria-current={active==='contact'?'page':undefined}>{text.contact}<ArrowUpRight size={15}/></a><button className="site-header__menu" type="button" onClick={()=>setOpen(value=>!value)} aria-expanded={open} aria-controls="site-mobile-menu" aria-label={open?text.close:text.menu}>{open?<X size={22}/>:<Menu size={22}/>}</button></div>
    </div>
    <div className="site-header__mobile" id="site-mobile-menu" hidden={!open}><nav aria-label={language==='zh'?'移动导航':language==='ru'?'Мобильная навигация':'Mobile navigation'}>{links.map(([key,href],index)=><a key={key} href={href} aria-current={active===key?'page':undefined} onClick={()=>setOpen(false)}><span>0{index+1}</span>{text[key]}<ArrowUpRight size={17}/></a>)}</nav><div className="site-header__mobile-languages" role="group" aria-label={text.language}>{locales.map(localeControl)}</div></div>
  </header>
}
