import fs from 'node:fs/promises'
import { getNonBlogMetadata } from '../src/seoMetadata.js'
import path from 'node:path'
import React from 'react'
import { renderToString } from 'react-dom/server'
import { createServer } from 'vite'
import { serviceSlugs, serviceLanguages, servicePath } from '../src/serviceRoutes.js'
import { productFormats, productLanguages, productPath } from '../src/productRoutes.js'
import { coreLanguages, corePath } from '../src/coreRoutes.js'
import { blogLanguages, blogPath, blogPostLanguages, blogPosts } from '../src/blogData.js'

const pages = [
  { pathname: '/', file: 'index.html' },
  { pathname: '/products', file: 'products.html' },
  { pathname: '/services', file: 'services.html' },
  { pathname: '/privacy', file: 'privacy.html' },
  { pathname: '/about', file: 'about.html' },
  { pathname: '/contact', file: 'contact.html' },
  { pathname: '/faq', file: 'faq.html' },
  { pathname: '/industries', file: 'industries.html' },
  { pathname: '/quality', file: 'quality.html' },
  { pathname: '/blog', file: 'blog.html' },
  { pathname: '/404', file: '404.html' },
]

const coreMeta={
  home:{file:'index.html',titles:{en:'MINGRI HEALTH | Nutraceutical manufacturing and OEM/ODM',zh:'明日健康 | 营养健康产品研发与制造',ru:'MINGRI HEALTH | Производство нутрицевтиков и OEM/ODM'},descriptions:{en:'Nutraceutical formulation, OEM/ODM manufacturing, private label production and global delivery services.',zh:'明日健康提供营养健康产品配方研发、OEM/ODM生产、品牌贴牌与全球交付服务。',ru:'Разработка нутрицевтиков, OEM/ODM производство, private label и международная поставка.'}},
  about:{file:'about.html',titles:{en:'About us | MINGRI HEALTH',zh:'关于我们 | MINGRI HEALTH',ru:'О компании | MINGRI HEALTH'},descriptions:{en:'Company profile, operating model, quality evidence and global service capabilities.',zh:'了解广州明日健康科技有限公司的业务体系、制造能力、质量依据与全球服务。',ru:'Профиль MINGRI HEALTH, производственные возможности, система качества и международный сервис.'}},
  contact:{file:'contact.html',titles:{en:'Contact | MINGRI HEALTH',zh:'联系我们 | MINGRI HEALTH',ru:'Контакты | MINGRI HEALTH'},descriptions:{en:'Send a project inquiry or contact the MINGRI HEALTH team directly.',zh:'联系明日健康，提交营养健康产品研发、OEM/ODM生产或品牌贴牌项目咨询。',ru:'Свяжитесь с MINGRI HEALTH по вопросам разработки, OEM/ODM производства и private label.'}},
  privacy:{file:'privacy.html',titles:{en:'Privacy policy | MINGRI HEALTH',zh:'隐私政策 | MINGRI HEALTH',ru:'Политика конфиденциальности | MINGRI HEALTH'},descriptions:{en:'How MINGRI HEALTH handles information submitted through this website.',zh:'了解明日健康如何处理通过本网站提交的项目咨询与联系信息。',ru:'Как MINGRI HEALTH обрабатывает данные, отправленные через этот сайт.'}},
  services:{file:'services.html',titles:{en:'Dietary Supplement OEM/ODM & Private Label Services | MINGRI HEALTH',zh:'核心业务 | MINGRI HEALTH',ru:'Услуги | MINGRI HEALTH'},descriptions:{en:'Formula development, OEM/ODM manufacturing, ready solutions and global delivery capabilities.',zh:'明日健康提供配方研发、OEM/ODM生产、成熟方案、品牌贴牌与全球交付服务。',ru:'Разработка рецептур, OEM/ODM производство, готовые решения, private label и международная поставка.'}},
  products:{file:'products.html',titles:{en:'Product catalog | MINGRI HEALTH',zh:'产品目录 | MINGRI HEALTH',ru:'Каталог продуктов | MINGRI HEALTH'},descriptions:{en:'Explore nutraceutical formats available for development, manufacturing and private label projects.',zh:'浏览可用于研发、生产和品牌贴牌项目的营养健康产品剂型。',ru:'Формы нутрицевтиков для разработки, производства и проектов private label.'}},
  faq:{file:'faq.html',titles:{en:'Project FAQ | MINGRI HEALTH',zh:'项目常见问题 | MINGRI HEALTH',ru:'Вопросы о проекте | MINGRI HEALTH'},descriptions:{en:'Answers about formulation, OEM/ODM, minimum orders, timing, packaging, quality and quotations.',zh:'了解配方研发、OEM/ODM、起订量、周期、包装、质量与报价等项目常见问题。',ru:'Ответы о рецептурах, OEM/ODM, минимальном заказе, сроках, упаковке, качестве и расчете.'}},
  industries:{file:'industries.html',titles:{en:'Industries and use cases | MINGRI HEALTH',zh:'行业与应用场景 | MINGRI HEALTH',ru:'Отрасли и сценарии | MINGRI HEALTH'},descriptions:{en:'Product development routes for sports nutrition, beauty, daily wellness, herbal products and private label.',zh:'面向运动营养、美容健康、日常营养、草本产品和品牌贴牌的产品开发路径。',ru:'Разработка продуктов для спортивного питания, красоты, wellness, травяных форматов и private label.'}},
  quality:{file:'quality.html',titles:{en:'Quality and project governance | MINGRI HEALTH',zh:'质量与项目治理 | MINGRI HEALTH',ru:'Качество и управление проектом | MINGRI HEALTH'},descriptions:{en:'Ingredient controls, production records, testing, traceability and claim review for nutraceutical projects.',zh:'了解营养健康项目的原料管理、生产记录、检测、追溯与宣传审核原则。',ru:'Контроль сырья, производственные записи, испытания, прослеживаемость и проверка заявлений.'}},
  blog:{file:'blog.html',titles:{en:'Journal | MINGRI HEALTH',zh:'内容中心 | MINGRI HEALTH',ru:'Журнал | MINGRI HEALTH'},descriptions:{en:'Practical guidance for nutraceutical formulation, dosage form, manufacturing, packaging and market decisions.',zh:'围绕营养健康产品配方、剂型、生产、包装与市场决策的实用内容。',ru:'Практические материалы о рецептуре, форме, производстве, упаковке и рынке.'}},
}

const vite = await createServer({
  appType: 'custom',
  logLevel: 'error',
  server: { middlewareMode: true },
})

try {
  const { SiteRoot } = await vite.ssrLoadModule('/src/main.jsx')
  const { entries, englishServiceSeo } = await vite.ssrLoadModule('/src/serviceData.js')
  const serviceTemplate = await fs.readFile(path.resolve('dist/services.html'), 'utf8')
  const productTemplate = await fs.readFile(path.resolve('dist/products.html'), 'utf8')
  const coreTemplates=Object.fromEntries(await Promise.all(Object.entries(coreMeta).map(async([name,meta])=>[name,await fs.readFile(path.resolve('dist',meta.file),'utf8')])))
  const escape = value => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  const servicePages = serviceSlugs.flatMap((_, index) => serviceLanguages.map(language => ({ index, language, pathname: servicePath(index, language) })))
  const productPages = productFormats.flatMap((_, index) => productLanguages.map(language => ({ index, language, pathname: productPath(index, language) })))
  const blogPages = blogPosts.flatMap((post,index)=>blogPostLanguages(post).map(language=>({post,index,language,pathname:blogPath(post.slug,language)})))

  for (const page of pages) {
    const outputPath = path.resolve('dist', page.file)
    const html = await fs.readFile(outputPath, 'utf8')
    const content = renderToString(React.createElement(SiteRoot, { pathname: page.pathname }))
    const coreName=page.pathname==='/'?'home':page.pathname.slice(1)
    const alternatives=coreMeta[coreName]?[...coreLanguages,'x-default'].map(code=>`<link rel="alternate" hreflang="${code==='zh'?'zh-CN':code}" href="https://mingrihealth.com${corePath(coreName,code==='x-default'?'en':code)}" />`).join('\n'):''
    const rendered = html.replace(/<div id="root"><\/div>/, `<div id="root">${content}</div>`).replace('</head>',`${alternatives}\n</head>`)

    if (rendered === html) {
      throw new Error(`Unable to locate the root element in ${page.file}`)
    }

    await fs.writeFile(outputPath, rendered)
  }

  const localizedCorePages=[]
  for(const [name,meta] of Object.entries(coreMeta)){
    for(const language of coreLanguages.filter(code=>code!=='en')){
      const pathname=corePath(name,language)
      const url=`https://mingrihealth.com${pathname}`
      const alternatives=[...coreLanguages,'x-default'].map(code=>`<link rel="alternate" hreflang="${code==='zh'?'zh-CN':code}" href="https://mingrihealth.com${corePath(name,code==='x-default'?'en':code)}" />`).join('\n')
      const schema={ '@context':'https://schema.org','@type':name==='home'?'WebSite':name==='about'?'AboutPage':name==='contact'?'ContactPage':'WebPage',url,name:meta.titles[language],description:meta.descriptions[language],inLanguage:language==='zh'?'zh-CN':language,isPartOf:{'@id':'https://mingrihealth.com/#website'} }
      const content=renderToString(React.createElement(SiteRoot,{pathname}))
      const html=coreTemplates[name]
        .replace(/<html lang="en">/,`<html lang="${language==='zh'?'zh-CN':language}">`)
        .replace(/<title>.*?<\/title>/,`<title>${escape(meta.titles[language])}</title>`)
        .replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*("\s*\/>)/g,(_,before,after)=>before+escape(meta.descriptions[language])+after)
        .replace(/(<meta property="og:title" content=")[^"]*("\s*\/>)/,(_,before,after)=>before+escape(meta.titles[language])+after)
        .replace(/(<link rel="canonical" href=")[^"]*("\s*\/>)/,`$1${url}$2`)
        .replace(/(<meta property="og:url" content=")[^"]*("\s*\/>)/,`$1${url}$2`)
        .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g,'')
        .replace('</head>',`<script type="application/ld+json">${JSON.stringify(schema)}</script>\n${alternatives}\n</head>`)
        .replace('Skip to main content',language==='zh'?'跳至正文':'Перейти к содержимому')
        .replace('<div id="root"></div>',`<div id="root">${content}</div>`)
      const outputPath=path.resolve('dist',language,name==='home'?'index.html':`${name}.html`)
      await fs.mkdir(path.dirname(outputPath),{recursive:true})
      await fs.writeFile(outputPath,html)
      localizedCorePages.push({pathname})
    }
  }

  for (const page of servicePages) {
    const textIndex = page.language === 'zh' ? 0 : page.language === 'ru' ? 2 : 1
    const seo = page.language === 'en' ? englishServiceSeo[page.index] : null
    const title = seo?.metaTitle || `${entries[page.index].title[textIndex]} — MINGRI HEALTH`
    const description = seo?.metaDescription || entries[page.index].intro[textIndex]
    const url = `https://mingrihealth.com${page.pathname}`
    const alternatives = [...serviceLanguages, 'x-default'].map(code => `<link rel="alternate" hreflang="${code === 'zh' ? 'zh-CN' : code}" href="https://mingrihealth.com${servicePath(page.index, code === 'x-default' ? 'en' : code)}" />`).join('\n')
    const content = renderToString(React.createElement(SiteRoot, { pathname: page.pathname }))
    const html = serviceTemplate
      .replace(/<html lang="en">/, `<html lang="${page.language === 'zh' ? 'zh-CN' : page.language}">`)
      .replace(/<title>.*?<\/title>/, `<title>${escape(title)}</title>`)
      .replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*("\s*\/>)/g, (_, before, after) => before + escape(description) + after)
      .replace(/(<meta property="og:title" content=")[^"]*("\s*\/>)/, (_, before, after) => before + escape(title) + after)
      .replace(/https:\/\/mingrihealth.com\/services(?=")/g, url)
      .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '')
      .replace('</head>', `${alternatives}\n</head>`)
      .replace('Skip to main content', page.language === 'zh' ? '跳至正文' : page.language === 'ru' ? 'Перейти к содержимому' : 'Skip to main content')
      .replace('<div id="root"></div>', `<div id="root">${content}</div>`)
    const outputPath = path.resolve('dist', `${page.pathname.slice(1)}.html`)
    await fs.mkdir(path.dirname(outputPath), { recursive: true })
    await fs.writeFile(outputPath, html)
  }
  for (const page of productPages) {
    const textIndex = page.language === 'zh' ? 0 : page.language === 'ru' ? 2 : 1
    const clean = value => value.replace(/[—–]/g, '-').replace(/\s*·\s*/g, ' / ')
    const title = `${clean(productFormats[page.index].title[textIndex])} | MINGRI HEALTH`
    const description = clean(productFormats[page.index].description[textIndex])
    const url = `https://mingrihealth.com${page.pathname}`
    const alternatives = [...productLanguages, 'x-default'].map(code => `<link rel="alternate" hreflang="${code === 'zh' ? 'zh-CN' : code}" href="https://mingrihealth.com${productPath(page.index, code === 'x-default' ? 'en' : code)}" />`).join('\n')
    const content = renderToString(React.createElement(SiteRoot, { pathname: page.pathname }))
    const html = productTemplate
      .replace(/<html lang="en">/, `<html lang="${page.language === 'zh' ? 'zh-CN' : page.language}">`)
      .replace(/<title>.*?<\/title>/, `<title>${escape(title)}</title>`)
      .replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*("\s*\/>)/g, (_, before, after) => before + escape(description) + after)
      .replace(/(<meta property="og:title" content=")[^"]*("\s*\/>)/, (_, before, after) => before + escape(title) + after)
      .replace(/https:\/\/mingrihealth.com\/products(?=")/g, url)
      .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '')
      .replace('</head>', `${alternatives}\n</head>`)
      .replace('Skip to main content', page.language === 'zh' ? '跳至正文' : page.language === 'ru' ? 'Перейти к содержимому' : 'Skip to main content')
      .replace('<div id="root"></div>', `<div id="root">${content}</div>`)
    const outputPath = path.resolve('dist', `${page.pathname.slice(1)}.html`)
    await fs.mkdir(path.dirname(outputPath), { recursive: true })
    await fs.writeFile(outputPath, html)
  }
  for(const page of blogPages){
    const title=`${page.post.title[page.language]} | MINGRI HEALTH`
    const description=page.post.description[page.language]
    const url=`https://mingrihealth.com${page.pathname}`
    const alternatives=[...blogPostLanguages(page.post),'x-default'].map(code=>`<link rel="alternate" hreflang="${code==='zh'?'zh-CN':code}" href="https://mingrihealth.com${blogPath(page.post.slug,code==='x-default'?'en':code)}" />`).join('\n')
    const content=renderToString(React.createElement(SiteRoot,{pathname:page.pathname}))
    const html=coreTemplates.blog
      .replace(/<html lang="en">/,`<html lang="${page.language==='zh'?'zh-CN':page.language}">`)
      .replace(/<title>.*?<\/title>/,`<title>${escape(title)}</title>`)
      .replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*("\s*\/>)/g,(_,before,after)=>before+escape(description)+after)
      .replace(/(<meta property="og:title" content=")[^"]*("\s*\/>)/,(_,before,after)=>before+escape(title)+after)
      .replace(/(<link rel="canonical" href=")[^"]*("\s*\/>)/,`$1${url}$2`)
      .replace(/(<meta property="og:url" content=")[^"]*("\s*\/>)/,`$1${url}$2`)
      .replace('</head>',`${alternatives}\n</head>`)
      .replace('Skip to main content',page.language==='zh'?'跳至正文':page.language==='ru'?'Перейти к содержимому':'Skip to main content')
      .replace('<div id="root"></div>',`<div id="root">${content}</div>`)
    const outputPath=path.resolve('dist',`${page.pathname.slice(1)}.html`)
    await fs.mkdir(path.dirname(outputPath),{recursive:true})
    await fs.writeFile(outputPath,html)
  }
  // Keep page bodies and all blog HTML exactly as rendered; patch only non-blog head metadata.
  const seoPages=[...pages.filter(p=>!['/blog','/404'].includes(p.pathname)).map(p=>({pathname:p.pathname,file:p.file})),...localizedCorePages.filter(p=>!p.pathname.endsWith('/blog')).map(p=>({...p,file:p.pathname.slice(1).replace(/\/$/,'/index')+'.html'})),...servicePages.map(p=>({...p,file:p.pathname.slice(1)+'.html'})),...productPages.map(p=>({...p,file:p.pathname.slice(1)+'.html'}))]
  for(const page of seoPages){
    const file=path.resolve('dist',page.file)
    const html=await fs.readFile(file,'utf8')
    const split=html.indexOf('</head>')
    let head=html.slice(0,split)
    const meta=getNonBlogMetadata(page.pathname)
    if(meta?.title){
      head=head.replace(/<title>.*?<\/title>/,`<title>${escape(meta.title)}</title>`)
      head=head.replace(/(<meta property="og:title" content=")[^"]*("\s*\/>)/,(_,a,b)=>a+escape(meta.title)+b)
    }
    if(meta?.description)head=head.replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*("\s*\/>)/g,(_,a,b)=>a+escape(meta.description)+b)
    if(!/<meta property="og:image"/.test(head))head+='\n<meta property="og:image" content="https://mingrihealth.com/hero-realistic-capsule.png" />'
    const title=head.match(/<title>(.*?)<\/title>/)?.[1]||''
    const description=head.match(/<meta name="description" content="([^"]*)"/)?.[1]||''
    const image=head.match(/<meta property="og:image" content="([^"]*)"/)?.[1]||''
    head=head.replace(/<meta name="twitter:(?:card|title|description|image)"[^>]*>/g,'')
    head+=`\n<meta name="twitter:card" content="summary_large_image" />\n<meta name="twitter:title" content="${title}" />\n<meta name="twitter:description" content="${description}" />\n<meta name="twitter:image" content="${image}" />\n`
    await fs.writeFile(file,head+html.slice(split))
  }
  const sitemapPath = path.resolve('dist/sitemap.xml')
  const sitemap = await fs.readFile(sitemapPath, 'utf8')
  await fs.writeFile(sitemapPath, sitemap.replace('</urlset>', `${[...localizedCorePages,...servicePages, ...productPages,...blogPages].map(page => `  <url><loc>https://mingrihealth.com${page.pathname}</loc></url>`).join('\n')}\n</urlset>`))
  await fs.appendFile(path.resolve('dist/llms.txt'), '\n## Service details (English / 中文 / Русский)\n\n' + servicePages.map(page => {
    const n = page.language === 'zh' ? 0 : page.language === 'ru' ? 2 : 1
    return `- [${entries[page.index].title[n]}](https://mingrihealth.com${page.pathname}): ${entries[page.index].intro[n]}`
  }).join('\n') + '\n')
  await fs.appendFile(path.resolve('dist/llms.txt'), '\n## Product formats (English / 中文 / Русский)\n\n' + productPages.map(page => {
    const n = page.language === 'zh' ? 0 : page.language === 'ru' ? 2 : 1
    return `- [${productFormats[page.index].title[n]}](https://mingrihealth.com${page.pathname}): ${productFormats[page.index].description[n]}`
  }).join('\n') + '\n')
  await fs.appendFile(path.resolve('dist/llms.txt'), '\n## Knowledge pages (English / 中文 / Русский)\n\n' + ['faq','industries','quality'].flatMap(name => coreLanguages.map(language => `- [${coreMeta[name].titles[language]}](https://mingrihealth.com${corePath(name,language)}): ${coreMeta[name].descriptions[language]}`)).join('\n') + '\n')
  await fs.appendFile(path.resolve('dist/llms.txt'),'\n## Journal articles\n\n'+blogPages.map(page=>`- [${page.post.title[page.language]}](https://mingrihealth.com${page.pathname}): ${page.post.description[page.language]}`).join('\n')+'\n')
} finally {
  await vite.close()
}
