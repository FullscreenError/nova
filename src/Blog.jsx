import React from 'react'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import SiteHeader from './SiteHeader'
import { corePath } from './coreRoutes'
import { blogLanguages, blogPath, blogPostLanguages, blogPostPath, blogPosts } from './blogData'
import './Blog.css'

const copy={
  en:{eyebrow:'MINGRI HEALTH JOURNAL',title:'Practical notes for building nutrition products.',intro:'Guidance for product teams working through formulation, dosage form, manufacturing, packaging and market decisions.',latest:'Latest articles',back:'All articles',by:'MINGRI HEALTH Editorial Team',updated:'Updated',related:'Continue reading',contact:'Discuss a project'},
  zh:{eyebrow:'明日健康内容中心',title:'面向营养健康产品落地的实用内容。',intro:'为产品团队提供配方、剂型、生产、包装和市场决策相关的清晰参考。',latest:'最新文章',back:'返回全部文章',by:'明日健康内容团队',updated:'更新于',related:'继续阅读',contact:'沟通项目'},
  ru:{eyebrow:'ЖУРНАЛ MINGRI HEALTH',title:'Практические материалы о создании продуктов.',intro:'Рекомендации по рецептуре, форме, производству, упаковке и рыночным решениям.',latest:'Новые статьи',back:'Все статьи',by:'Редакция MINGRI HEALTH',updated:'Обновлено',related:'Читайте также',contact:'Обсудить проект'}
}

const englishLabel={en:'English article',zh:'英文文章',ru:'Статья на английском'}

function renderLinkedText(block){
  if(!block.links?.length)return block.text
  const matches=block.links.map(link=>({...link,index:block.text.indexOf(link.text)})).filter(link=>link.index>=0).sort((a,b)=>a.index-b.index)
  const parts=[]
  let cursor=0
  for(const [index,link] of matches.entries()){
    if(link.index<cursor)continue
    if(link.index>cursor)parts.push(block.text.slice(cursor,link.index))
    parts.push(<a key={`${link.href}-${index}`} href={link.href}>{link.text}</a>)
    cursor=link.index+link.text.length
  }
  if(cursor<block.text.length)parts.push(block.text.slice(cursor))
  return parts
}

function renderArticleBlocks(blocks){
  const groups=[]
  for(const block of blocks){
    const last=groups.at(-1)
    if(block.type==='table')groups.push(block)
    else if(block.type!=='paragraph'&&last?.type===block.type)last.items.push(block.text)
    else groups.push(block.type==='paragraph'?block:{type:block.type,items:[block.text]})
  }
  return groups.map((group,index)=>{
    if(group.type==='paragraph')return <p key={index}>{renderLinkedText(group)}</p>
    if(group.type==='table')return <div className="blog-article__table-scroll" key={index} role="region" aria-label="Article comparison table" tabIndex={0}><table><thead><tr>{group.headers.map((header,i)=><th key={i} scope="col">{header}</th>)}</tr></thead><tbody>{group.rows.map((row,i)=><tr key={i}>{row.map((cell,j)=><td key={j}>{cell}</td>)}</tr>)}</tbody></table></div>
    return React.createElement(group.type==='ordered'?'ol':'ul',{key:index},group.items.map((item,itemIndex)=><li key={itemIndex}>{item}</li>))
  })
}

function renderArticleSection(section,index){
  if(Array.isArray(section))return <section key={section[0]}><span>{String(index+1).padStart(2,'0')}</span><div><h2>{section[0]}</h2><p>{section[1]}</p></div></section>
  const Heading=section.level===2?'h3':'h2'
  return <section key={`${section.title}-${index}`} className={section.level===2?'blog-article__subsection':''}><span>{String(index+1).padStart(2,'0')}</span><div><Heading>{section.title}</Heading>{renderArticleBlocks(section.blocks)}</div></section>
}

const formatDate=(date,language)=>new Intl.DateTimeFormat(language==='zh'?'zh-CN':language==='ru'?'ru-RU':'en-US',{year:'numeric',month:'long',day:'numeric',timeZone:'UTC'}).format(new Date(`${date}T00:00:00Z`))
const languageLinks=slug=>Object.fromEntries(blogLanguages.map(language=>[language,blogPath(slug,language)]))

export function BlogIndex({initialLanguage='en'}){
  const language=initialLanguage,text=copy[language]
  React.useEffect(()=>{document.documentElement.lang=language==='zh'?'zh-CN':language;document.title=language==='zh'?'内容中心 | MINGRI HEALTH':language==='ru'?'Журнал | MINGRI HEALTH':'Journal | MINGRI HEALTH'},[language])
  const schema={'@context':'https://schema.org','@type':'Blog',name:text.eyebrow,url:`https://mingrihealth.com${blogPath('',language)}`,inLanguage:language==='zh'?'zh-CN':language,publisher:{'@id':'https://mingrihealth.com/#organization'},blogPost:blogPosts.map(post=>({'@type':'BlogPosting',headline:post.title[language]||post.title.en,url:`https://mingrihealth.com${blogPostPath(post,language)}`,datePublished:post.date,dateModified:post.updated}))}
  return <main className="blog-page" id="main-content"><SiteHeader language={language} languageLinks={languageLinks('')} active="blog"/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>
    <header className="blog-hero shell"><p className="kicker">{text.eyebrow}</p><h1>{text.title}</h1><p>{text.intro}</p></header>
    <section className="blog-list shell"><div className="section-index">{text.latest}</div>{blogPosts.map((post,index)=><article key={post.slug}><a href={blogPostPath(post,language)} hrefLang={blogPostLanguages(post).includes(language)?undefined:'en'}><span>{String(index+1).padStart(2,'0')}</span><div><small>{formatDate(post.date,language)} · {post.reading[language]||post.reading.en}{!blogPostLanguages(post).includes(language)&&` · ${englishLabel[language]}`}</small><h2>{post.title[language]||post.title.en}</h2><p>{post.description[language]||post.description.en}</p></div><ArrowUpRight size={22}/></a></article>)}</section>
  </main>
}

export function BlogArticle({index,language='en'}){
  const post=blogPosts[index],text=copy[language]
  React.useEffect(()=>{document.documentElement.lang=language==='zh'?'zh-CN':language;document.title=`${post.title[language]} | MINGRI HEALTH`},[language,post])
  const related=blogPosts.filter((_,itemIndex)=>itemIndex!==index).slice(0,2)
  const schema={'@context':'https://schema.org','@type':'BlogPosting',headline:post.title[language],description:post.description[language],datePublished:post.date,dateModified:post.updated,inLanguage:language==='zh'?'zh-CN':language,author:{'@type':'Organization','@id':'https://mingrihealth.com/#organization',name:'MINGRI HEALTH'},publisher:{'@id':'https://mingrihealth.com/#organization'},mainEntityOfPage:`https://mingrihealth.com${blogPath(post.slug,language)}`}
  return <main className="blog-page" id="main-content"><SiteHeader language={language} languageLinks={languageLinks(post.slug)} availableLanguages={blogPostLanguages(post)} active="blog"/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>
    <article className="blog-article shell"><a className="blog-back" href={blogPath('',language)}><ArrowLeft size={16}/>{text.back}</a><header><p className="kicker">{text.eyebrow}</p><h1>{post.title[language]}</h1><p>{post.description[language]}</p><div><span>{text.by}</span><time dateTime={post.date}>{formatDate(post.date,language)}</time>{post.updated!==post.date&&<time dateTime={post.updated}>{text.updated} {formatDate(post.updated,language)}</time>}<span>{post.reading[language]}</span></div></header>
      {post.summary?.[language]&&<p className="blog-article__summary"><strong>TL;DR</strong>{renderLinkedText({text:post.summary[language],links:post.summaryLinks?.[language]})}</p>}
      {post.editorNote?.[language]&&<p className="blog-article__editor-note">{post.editorNote[language]}</p>}
      <div className="blog-article__body">{post.sections[language].map(renderArticleSection)}</div>
      <aside className="blog-article__note"><p>{language==='zh'?'本文用于项目规划参考，具体配方、规格、周期和合规要求需按项目确认。':language==='ru'?'Материал предназначен для планирования. Рецептура, спецификация, сроки и требования подтверждаются для проекта.':'This article supports project planning. Formula, specification, timing and compliance requirements are confirmed for each project.'}</p><a href={corePath('contact',language)}>{text.contact}<ArrowUpRight size={17}/></a></aside>
    </article>
    <section className="blog-related"><div className="shell"><p>{text.related}</p>{related.map(item=><a key={item.slug} href={blogPostPath(item,language)} hrefLang={blogPostLanguages(item).includes(language)?undefined:'en'}>{item.title[language]||item.title.en}<ArrowUpRight size={17}/></a>)}</div></section>
  </main>
}
