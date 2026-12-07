import ProjectPlanning from './ProjectPlanning'
import { keywordPages } from './keywordPageContent.js'
import { entries, detailTranslations } from './serviceData'
import { servicePath } from './serviceRoutes'
import Breadcrumbs from './Breadcrumbs'
import React from 'react'
import { ArrowLeft, ArrowUpRight, Check, Factory, FlaskConical, Globe2, Sparkles } from 'lucide-react'
import InquiryForm from './InquiryForm'
import SiteHeader from './SiteHeader'
import { coreLanguageLinks } from './coreRoutes'
import './BusinessServices.css'

export default function BusinessServices({initialLanguage='en'}){
  const [language]=React.useState(initialLanguage)
  const [inquiryOpen,setInquiryOpen]=React.useState(false)
  const [selectedService,setSelectedService]=React.useState('')
  const index=language==='zh'?0:language==='en'?1:2
  const t=values=>values[index]
  React.useEffect(()=>{localStorage.setItem('nova-language',language)},[language])
  React.useEffect(()=>{document.documentElement.lang=language==='zh'?'zh-CN':language;document.title=t(['核心业务 — MINGRI HEALTH',keywordPages['/services'].title,'Услуги — MINGRI HEALTH'])},[language])
  React.useEffect(()=>{
    const scrollToHash=()=>{
      const id=decodeURIComponent(window.location.hash.slice(1))
      if(!id)return
      requestAnimationFrame(()=>requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView({block:'start'})))
    }
    scrollToHash()
    window.addEventListener('hashchange',scrollToHash)
    return()=>window.removeEventListener('hashchange',scrollToHash)
  },[])
  const openInquiry=service=>{setSelectedService(t(service.title));setInquiryOpen(true)}
  return <main className="business-page" id="main-content">
    <InquiryForm open={inquiryOpen} onClose={()=>setInquiryOpen(false)} language={language} initialProduct={selectedService}/>
    <SiteHeader language={language} languageLinks={coreLanguageLinks('services')} active="services"/>
    <Breadcrumbs page="services" language={language}/>
    <section className="business-hero shell"><div><p className="kicker">{t(['核心业务','Core capabilities','Ключевые услуги'])}</p><h1>{language==='en'?<>Supplement Manufacturing<br/><span>and Product Development Services</span></>:<>{t(['从产品定义，','From product definition,','От идеи продукта'])}<br/><span>{t(['到稳定抵达市场。','to reliable market delivery.','до стабильной поставки.'])}</span></>}</h1><p>{t(['研发、制造、品牌方案与全球交付不是彼此割裂的服务，而是一条围绕产品成功建立的完整协作链路。','Development, manufacturing, brand solutions and global delivery form one connected route to market.','Разработка, производство, бренд и поставка образуют единую цепочку выхода на рынок.'])}</p></div></section>
    <section className="business-body shell"><aside><p>{t(['业务目录','Service index','Разделы'])}</p>{entries.map(item=><a key={item.id} href={'#'+item.id}><span>{item.no}</span>{t(item.title)}</a>)}</aside><div className="business-list">{entries.map((item,itemIndex)=>{const Icon=item.icon;const details=language==='zh'?item:detailTranslations[language][itemIndex];return <article id={item.id} key={item.id} className="business-service"><div className="business-service-head"><span>{item.no} / {item.en}</span><Icon size={34}/></div><div className="business-title"><h2>{language==='en'?['Custom Supplement Formulation and Development','OEM and ODM Supplement Contract Manufacturing','Private Label Dietary Supplement Services','Export Delivery and Project Coordination'][itemIndex]:t(item.title)}</h2><p>{t(item.intro)}</p></div><div className="business-details"><section><small>{t(['适合客户','WHO IT IS FOR','ДЛЯ КОГО'])}</small>{details.forWhom.map(value=><p key={value}><Check size={15}/>{value}</p>)}</section><section><small>{t(['服务内容','WHAT WE DO','ЧТО МЫ ДЕЛАЕМ'])}</small>{details.services.map(value=><p key={value}><Check size={15}/>{value}</p>)}</section><section><small>{t(['交付结果','DELIVERABLES','РЕЗУЛЬТАТ'])}</small>{details.outputs.map(value=><p key={value}><Check size={15}/>{value}</p>)}</section></div><a className="business-inquiry" href={servicePath(itemIndex,language)}>{language==='en'?['Custom Supplement Formulation','OEM/ODM Contract Manufacturing','Private Label Dietary Supplements','Global Supplement Delivery'][itemIndex]:t(['了解服务详情','Explore this service','Подробнее об услуге'])}<ArrowUpRight size={18}/></a><button type="button" className="business-inquiry" onClick={()=>openInquiry(item)}>{t(['咨询这项业务','Discuss this service','Обсудить услугу'])}<ArrowUpRight size={18}/></button></article>})}</div></section>
    <div className="shell"><ProjectPlanning path="/services" language={language}/></div>
    <footer className="business-footer"><div className="shell"><p>FORMULA · MANUFACTURING · BRAND · DELIVERY</p><h2>{t(['从你的项目阶段开始，','Start from where your project is,','Начнем с текущего этапа,'])}<br/><span>{t(['选择合适的合作路径。','choose the right cooperation route.','и выберем путь сотрудничества.'])}</span></h2><a href="mailto:mrjk168@outlook.com">mrjk168@outlook.com <ArrowUpRight size={20}/></a></div></footer>
  </main>
}
