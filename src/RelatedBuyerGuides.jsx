import React from 'react'
import { ArrowUpRight, MoveRight } from 'lucide-react'
import { blogPosts, blogPostPath } from './blogData'
import { serviceBuyerGuides, buyerGuideImages } from './serviceBuyerGuides'
import './RelatedBuyerGuides.css'

export default function RelatedBuyerGuides({index,language}){
  const group=serviceBuyerGuides[index]
  if(!group)return null
  const t=(zh,en,ru)=>language==='zh'?zh:language==='ru'?ru:en
  return <section className="buyer-guides" aria-labelledby="buyer-guides-title">
    <div className="buyer-guides__head"><div><p className="kicker">{t('明日健康内容中心','MINGRI HEALTH JOURNAL','ЖУРНАЛ MINGRI HEALTH')}</p><h2 id="buyer-guides-title">{t('相关采购指南','Related Buyer Guides','Руководства для покупателей')}</h2></div><p>{group.intro[language==='zh'?0:language==='ru'?2:1]}</p></div>
    <div className={`buyer-guides__grid${group.guides.length===3?' buyer-guides__grid--three':''}`}>{group.guides.map(([slug,imageKey,description],i)=>{
      const post=blogPosts.find(post=>post.slug===slug)
      const image=buyerGuideImages[imageKey]
      return <a className="buyer-guide" key={slug} href={blogPostPath(post,language)} hrefLang="en">
        <div className="buyer-guide__image"><img src={image.src} alt={image.alt} width="960" height="640" loading="lazy" decoding="async"/><span aria-hidden="true"><ArrowUpRight size={20}/></span></div>
        <div className="buyer-guide__copy"><p className="buyer-guide__meta"><span>{String(i+1).padStart(2,'0')} / BUYER GUIDE</span>{language!=='en'&&<span>{t('英文','English','На английском')}</span>}</p><h3 lang="en">{post.title.en}</h3><p className="buyer-guide__description" lang="en">{description}</p><span className="buyer-guide__action">{t('阅读指南','Read Guide','Читать руководство')}<MoveRight size={18}/></span></div>
      </a>
    })}</div>
  </section>
}
