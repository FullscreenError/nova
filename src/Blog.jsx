import React from 'react'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import SiteHeader from './SiteHeader'
import { corePath } from './coreRoutes'
import { blogLanguages, blogPath, blogPosts } from './blogData'
import './Blog.css'

const copy={
  en:{eyebrow:'MINGRI HEALTH JOURNAL',title:'Practical notes for building nutrition products.',intro:'Guidance for product teams working through formulation, dosage form, manufacturing, packaging and market decisions.',latest:'Latest articles',back:'All articles',by:'MINGRI HEALTH Editorial Team',updated:'Updated',related:'Continue reading',contact:'Discuss a project'},
  zh:{eyebrow:'明日健康内容中心',title:'面向营养健康产品落地的实用内容。',intro:'为产品团队提供配方、剂型、生产、包装和市场决策相关的清晰参考。',latest:'最新文章',back:'返回全部文章',by:'明日健康内容团队',updated:'更新于',related:'继续阅读',contact:'沟通项目'},
  ru:{eyebrow:'ЖУРНАЛ MINGRI HEALTH',title:'Практические материалы о создании продуктов.',intro:'Рекомендации по рецептуре, форме, производству, упаковке и рыночным решениям.',latest:'Новые статьи',back:'Все статьи',by:'Редакция MINGRI HEALTH',updated:'Обновлено',related:'Читайте также',contact:'Обсудить проект'}
}

const formatDate=(date,language)=>new Intl.DateTimeFormat(language==='zh'?'zh-CN':language==='ru'?'ru-RU':'en-US',{year:'numeric',month:'long',day:'numeric',timeZone:'UTC'}).format(new Date(`${date}T00:00:00Z`))
const languageLinks=slug=>Object.fromEntries(blogLanguages.map(language=>[language,blogPath(slug,language)]))

export function BlogIndex({initialLanguage='en'}){
  const language=initialLanguage,text=copy[language]
  React.useEffect(()=>{document.documentElement.lang=language==='zh'?'zh-CN':language;document.title=language==='zh'?'内容中心 | MINGRI HEALTH':language==='ru'?'Журнал | MINGRI HEALTH':'Journal | MINGRI HEALTH'},[language])
  const schema={'@context':'https://schema.org','@type':'Blog',name:text.eyebrow,url:`https://mingrihealth.com${blogPath('',language)}`,inLanguage:language==='zh'?'zh-CN':language,publisher:{'@id':'https://mingrihealth.com/#organization'},blogPost:blogPosts.map(post=>({'@type':'BlogPosting',headline:post.title[language],url:`https://mingrihealth.com${blogPath(post.slug,language)}`,datePublished:post.date,dateModified:post.updated}))}
  return <main className="blog-page" id="main-content"><SiteHeader language={language} languageLinks={languageLinks('')} active="blog"/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>
    <header className="blog-hero shell"><p className="kicker">{text.eyebrow}</p><h1>{text.title}</h1><p>{text.intro}</p></header>
    <section className="blog-list shell"><div className="section-index">{text.latest}</div>{blogPosts.map((post,index)=><article key={post.slug}><a href={blogPath(post.slug,language)}><span>0{index+1}</span><div><small>{formatDate(post.date,language)} · {post.reading[language]}</small><h2>{post.title[language]}</h2><p>{post.description[language]}</p></div><ArrowUpRight size={22}/></a></article>)}</section>
  </main>
}

export function BlogArticle({index,language='en'}){
  const post=blogPosts[index],text=copy[language]
  React.useEffect(()=>{document.documentElement.lang=language==='zh'?'zh-CN':language;document.title=`${post.title[language]} | MINGRI HEALTH`},[language,post])
  const related=blogPosts.filter((_,itemIndex)=>itemIndex!==index).slice(0,2)
  const schema={'@context':'https://schema.org','@type':'BlogPosting',headline:post.title[language],description:post.description[language],datePublished:post.date,dateModified:post.updated,inLanguage:language==='zh'?'zh-CN':language,author:{'@type':'Organization','@id':'https://mingrihealth.com/#organization',name:'MINGRI HEALTH'},publisher:{'@id':'https://mingrihealth.com/#organization'},mainEntityOfPage:`https://mingrihealth.com${blogPath(post.slug,language)}`}
  return <main className="blog-page" id="main-content"><SiteHeader language={language} languageLinks={languageLinks(post.slug)} active="blog"/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>
    <article className="blog-article shell"><a className="blog-back" href={blogPath('',language)}><ArrowLeft size={16}/>{text.back}</a><header><p className="kicker">{text.eyebrow}</p><h1>{post.title[language]}</h1><p>{post.description[language]}</p><div><span>{text.by}</span><time dateTime={post.updated}>{text.updated} {formatDate(post.updated,language)}</time><span>{post.reading[language]}</span></div></header>
      <div className="blog-article__body">{post.sections[language].map(([title,body],sectionIndex)=><section key={title}><span>0{sectionIndex+1}</span><div><h2>{title}</h2><p>{body}</p></div></section>)}</div>
      <aside className="blog-article__note"><p>{language==='zh'?'本文用于项目规划参考，具体配方、规格、周期和合规要求需按项目确认。':language==='ru'?'Материал предназначен для планирования. Рецептура, спецификация, сроки и требования подтверждаются для проекта.':'This article supports project planning. Formula, specification, timing and compliance requirements are confirmed for each project.'}</p><a href={corePath('contact',language)}>{text.contact}<ArrowUpRight size={17}/></a></aside>
    </article>
    <section className="blog-related"><div className="shell"><p>{text.related}</p>{related.map(item=><a key={item.slug} href={blogPath(item.slug,language)}>{item.title[language]}<ArrowUpRight size={17}/></a>)}</div></section>
  </main>
}
