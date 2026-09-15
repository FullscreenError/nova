import React from 'react'
import { ArrowUpRight, Home } from 'lucide-react'
import SiteHeader from './SiteHeader'
import { corePath } from './coreRoutes'
import './NotFoundPage.css'

const copy={
  en:{eyebrow:'404 / PAGE NOT FOUND',title:'This page is not available.',body:'The address may have changed, or the page may no longer exist. Use one of the links below to continue.',home:'Back to home',about:'About',services:'Services',products:'Products',contact:'Contact'},
  zh:{eyebrow:'404 / 页面不存在',title:'没有找到这个页面。',body:'页面地址可能已经变更，或内容已被移除。你可以通过下面的入口继续浏览。',home:'返回首页',about:'关于我们',services:'核心业务',products:'产品剂型',contact:'联系我们'},
  ru:{eyebrow:'404 / СТРАНИЦА НЕ НАЙДЕНА',title:'Эта страница недоступна.',body:'Адрес мог измениться, или страница больше не существует. Выберите один из разделов ниже.',home:'На главную',about:'О компании',services:'Услуги',products:'Продукты',contact:'Контакты'},
}

export default function NotFoundPage({language='en'}){
  const text=copy[language]||copy.en
  React.useEffect(()=>{document.documentElement.lang=language==='zh'?'zh-CN':language;document.title=language==='zh'?'页面不存在 | MINGRI HEALTH':language==='ru'?'Страница не найдена | MINGRI HEALTH':'Page not found | MINGRI HEALTH'},[language])
  const links=[['about',text.about],['services',text.services],['products',text.products],['contact',text.contact]]
  return <main className="not-found-page" id="main-content">
    <SiteHeader language={language}/>
    <section className="not-found-content shell"><div><p className="kicker">{text.eyebrow}</p><strong aria-hidden="true">404</strong></div><div><h1>{text.title}</h1><p>{text.body}</p><a className="not-found-home" href={corePath('home',language)}><Home size={18}/>{text.home}</a></div></section>
    <nav className="not-found-links shell" aria-label={language==='zh'?'推荐页面':language==='ru'?'Рекомендуемые страницы':'Recommended pages'}>{links.map(([page,label],index)=><a key={page} href={corePath(page,language)}><span>0{index+1}</span>{label}<ArrowUpRight size={18}/></a>)}</nav>
  </main>
}
