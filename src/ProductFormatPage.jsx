import ProjectPlanning from './ProjectPlanning'
import { keywordPages } from './keywordPageContent.js'
import React from 'react'
import { ArrowUpRight } from 'lucide-react'
import InquiryForm from './InquiryForm'
import SiteHeader from './SiteHeader'
import { corePath } from './coreRoutes'
import { catalogPhotos, productCollections } from './ProductCatalog'
import { productFormats, productLanguages, productPath } from './productRoutes'
import { productFormatContent, productCommonQuestions, productPackSpecifications } from './productFormatContent'
import './ProductCatalog.css'
import './Breadcrumbs.css'
import './ProductFormatPage.css'

const clean = value => String(value).replace(/[—–]/g, '-').replace(/\s*·\s*/g, ' / ')

export default function ProductFormatPage({ index, language }) {
  const [inquiryOpen, setInquiryOpen] = React.useState(false)
  const [inquiryProduct, setInquiryProduct] = React.useState('')
  const textIndex = language === 'zh' ? 0 : language === 'ru' ? 2 : 1
  const t = values => clean(values[textIndex])
  const format = productFormats[index]
  const content = productFormatContent[format.shape]
  const photo = catalogPhotos[format.shape]
  const products = (productCollections[format.shape] || []).slice(0, 6)
  const title = t(format.title)
  const description = t(format.description)
  const route = productPath(index, language)
  const url = `https://mingrihealth.com${route}`
  const labels = {
    home: t(['首页', 'Home', 'Главная']),
    products: t(['产品目录', 'Products', 'Продукты']),
    inquiry: t(['咨询该剂型', 'Discuss This Format', 'Обсудить эту форму']),
  }
  const openInquiry = value => {
    setInquiryProduct(value || title)
    setInquiryOpen(true)
  }
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'CollectionPage', '@id': `${url}#page`, url, name: language==='en'?keywordPages[route].h1:title, description, inLanguage: language === 'zh' ? 'zh-CN' : language, isPartOf: { '@id': `https://mingrihealth.com${corePath('products',language)}#catalog` } },
      { '@type': 'BreadcrumbList', itemListElement: [labels.home, labels.products, title].map((name, position) => ({ '@type': 'ListItem', position: position + 1, name, item: [`https://mingrihealth.com${corePath('home',language)}`, `https://mingrihealth.com${corePath('products',language)}`, url][position] })) },
      { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: productCommonQuestions.map(([question, answer]) => ({ '@type': 'Question', name: t(question), acceptedAnswer: { '@type': 'Answer', text: t(answer) } })) },
    ],
  }

  return <main className="catalog-page format-page" id="main-content">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}/>
    <InquiryForm open={inquiryOpen} onClose={() => setInquiryOpen(false)} language={language} initialProduct={inquiryProduct}/>
    <SiteHeader language={language} languageLinks={Object.fromEntries(productLanguages.map(code=>[code,productPath(index,code)]))} active="products"/>
    <nav className="breadcrumbs shell" aria-label={t(['面包屑导航', 'Breadcrumb', 'Навигационная цепочка'])}><ol><li><a href={corePath('home',language)}>{labels.home}</a></li><li><span aria-hidden="true">›</span><a href={corePath('products',language)}>{labels.products}</a></li><li><span aria-hidden="true">›</span><span aria-current="page">{title}</span></li></ol></nav>

    <section className="format-hero shell">
      <div className="format-hero-copy"><p className="kicker">{t(['产品剂型', 'Product Format', 'Форма продукта'])}</p><h1>{language==='en'?keywordPages[route].h1:title}</h1><p>{description}</p>{productPackSpecifications[format.shape]&&<p className="product-pack-specification">{t(productPackSpecifications[format.shape])}</p>}<button type="button" onClick={() => openInquiry(title)}>{labels.inquiry}<ArrowUpRight size={18} aria-hidden="true"/></button></div>
      <figure className="format-hero-media"><img src={photo.src} alt={t(photo.alt)} width="1200" height="1200" fetchPriority="high"/><figcaption>{t(['产品图片用于展示剂型与包装方向，具体方案按项目确认。', 'Image shows a format and packaging direction. Confirm the final plan for each project.', 'Изображение показывает направление формы и упаковки. Итоговый вариант согласуется для проекта.'])}</figcaption></figure>
    </section>

    <section className="format-planning shell">
      <div><h2>{t(['适用产品方向', `${title} Manufacturing Capabilities`, 'Для каких продуктов подходит'])}</h2>{content.uses.map(item => <p key={t(item)}>{t(item)}</p>)}</div>
      <div><h2>{t(['立项时需要确认', 'Formulation and Specification Review', 'Что нужно согласовать'])}</h2>{content.considerations.map(item => <p key={t(item)}>{t(item)}</p>)}</div>
    </section>

    <section className="format-directions shell" aria-labelledby="format-directions-title">
      <div className="format-section-heading"><h2 id="format-directions-title">{t(['可沟通的产品方向', 'Product Directions', 'Направления продуктов'])}</h2><p>{t(['以下内容用于建立沟通起点。配方、含量、规格和标签内容以项目确认为准。', 'Use these examples as a starting point. Confirm formula, potency, specification and label copy for each project.', 'Эти примеры служат отправной точкой. Состав, дозировка, спецификация и маркировка согласуются для проекта.'])}</p></div>
      <div className="format-direction-grid">{products.map(item => <article key={item.en}><img src={item.image} alt={t(item.title)} width="1254" height="1254" loading="lazy" decoding="async"/><div><small>{clean(item.en)}</small><h3>{t(item.title)}</h3><p>{t(item.intro)}</p>{productPackSpecifications[format.shape]&&<p className="product-pack-specification">{t(productPackSpecifications[format.shape])}</p>}<button type="button" onClick={() => openInquiry(t(item.title))}>{t(['咨询产品方向', 'Discuss This Product', 'Обсудить продукт'])}<ArrowUpRight size={16} aria-hidden="true"/></button></div></article>)}</div>
    </section>

    <div className="shell"><ProjectPlanning path={route} language={language}/></div>
    <section className="format-faq shell" id="faq"><h2>{t(['常见合作问题', 'MOQ, Sampling and Production Lead Time', 'Частые вопросы'])}</h2>{productCommonQuestions.map(([question, answer]) => <details key={t(question)}><summary>{t(question)}</summary><p>{t(answer)}</p></details>)}</section>

    <nav className="format-related shell" aria-label={t(['相关剂型', 'Related Formats', 'Другие формы'])}><h2>{t(['查看其他剂型', 'Explore Other Formats', 'Другие формы продуктов'])}</h2><div>{productFormats.map((item, itemIndex) => itemIndex !== index && <a key={item.shape} href={productPath(itemIndex, language)}>{t(item.title)}<ArrowUpRight size={17} aria-hidden="true"/></a>)}</div></nav>

    <footer className="catalog-footer"><div className="shell"><h2>{t(['从目标市场和产品想法开始。', 'Start With Your Market and Product Idea.', 'Начните с рынка и идеи продукта.'])}</h2><button type="button" onClick={() => openInquiry(title)}>{labels.inquiry}<ArrowUpRight size={18} aria-hidden="true"/></button></div></footer>
  </main>
}
