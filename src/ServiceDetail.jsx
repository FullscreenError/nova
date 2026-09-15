import React from 'react'
import { ArrowUpRight } from 'lucide-react'
import { entries, detailTranslations } from './serviceData'
import { servicePath, serviceLanguages } from './serviceRoutes'
import { questions, commonQuestions } from './serviceQuestions'
import InquiryForm from './InquiryForm'
import './BusinessServices.css'
import './Breadcrumbs.css'
import './ServiceDetail.css'

export default function ServiceDetail({ index, language }) {
  const [open, setOpen] = React.useState(false)
  const t = values => values[language === 'zh' ? 0 : language === 'ru' ? 2 : 1]
  const item = entries[index]
  const details = language === 'zh' ? item : detailTranslations[language][index]
  const title = t(item.title)
  const url = `https://mingrihealth.com${servicePath(index, language)}`
  const faq = [...questions[index], ...commonQuestions]
  const home = t(['首页', 'Home', 'Главная'])
  const services = t(['核心业务', 'Services', 'Услуги'])
  const schema = {
    '@context': 'https://schema.org', '@graph': [
      { '@type': 'WebPage', '@id': `${url}#page`, url, name: title, inLanguage: language === 'zh' ? 'zh-CN' : language, mainEntity: { '@id': `${url}#service` } },
      { '@type': 'Service', '@id': `${url}#service`, url, name: title, description: t(item.intro), serviceType: title, provider: { '@id': 'https://mingrihealth.com/#organization' } },
      { '@type': 'BreadcrumbList', itemListElement: [home, services, title].map((name, i) => ({ '@type': 'ListItem', position: i + 1, name, item: ['https://mingrihealth.com/', 'https://mingrihealth.com/services', url][i] })) },
      { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: faq.map(([q,a]) => ({ '@type': 'Question', name: t(q), acceptedAnswer: { '@type': 'Answer', text: t(a) } })) },
    ],
  }
  return <main id="main-content" className="business-page service-detail">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}/>
    <InquiryForm open={open} onClose={() => setOpen(false)} language={language} initialProduct={title}/>
    <header className="business-nav shell">
      <a className="business-brand" href="/" translate="no"><span>M</span><b>MINGRI HEALTH<small>NUTRACEUTICAL MANUFACTURING</small></b></a>
      <nav className="service-locales" aria-label={t(['语言', 'Language', 'Язык'])}>{serviceLanguages.map(code => <a key={code} href={servicePath(index, code)} hrefLang={code === 'zh' ? 'zh-CN' : code} lang={code === 'zh' ? 'zh-CN' : code} aria-current={code === language ? 'page' : undefined}>{code === 'zh' ? '中文' : code.toUpperCase()}</a>)}</nav>
      <a className="business-back" href="/services">{services}</a>
    </header>
    <nav className="breadcrumbs shell" aria-label={t(['面包屑导航', 'Breadcrumb', 'Навигационная цепочка'])}><ol><li><a href="/">{home}</a></li><li><span aria-hidden="true">›</span><a href="/services">{services}</a></li><li><span aria-hidden="true">›</span><span aria-current="page">{title}</span></li></ol></nav>
    <section className="service-detail-hero shell"><p className="kicker">{item.no} / {t(['核心业务', 'CORE CAPABILITIES', 'КЛЮЧЕВЫЕ УСЛУГИ'])}</p><h1>{title}</h1><p>{t(item.intro)}</p><button className="business-inquiry" onClick={() => setOpen(true)}>{t(['咨询这项服务', 'Discuss this service', 'Обсудить услугу'])}<ArrowUpRight size={18}/></button></section>
    <div className="service-detail-content shell">
      <section className="service-overview"><h2>{t(['合作范围', 'Scope of cooperation', 'Объем сотрудничества'])}</h2><div className="business-details">{[[t(['适合客户', 'Who it is for', 'Для кого']), details.forWhom], [t(['服务内容', 'What we do', 'Что мы делаем']), details.services], [t(['交付内容', 'Deliverables', 'Результаты']), details.outputs]].map(([label, values]) => <section key={label}><h3>{label}</h3><ul>{values.map(value => <li key={value}>{value}</li>)}</ul></section>)}</div></section>
      <section className="service-faq" id="faq"><h2>{t(['合作常见问题', 'Planning your project', 'Вопросы по проекту'])}</h2>{faq.map(([q,a]) => <article key={t(q)}><h3>{t(q)}</h3><p>{t(a)}</p></article>)}</section>
      <section className="service-resources"><h2>{t(['产品与公司资料', 'Products and company information', 'Продукция и компания'])}</h2><a href="/products">{t(['查看可选产品剂型', 'Explore product formats', 'Формы продукции'])} ↗</a><a href="/about">{t(['了解公司与质量体系', 'Company and quality overview', 'Компания и система качества'])} ↗</a></section>
      <nav className="service-related" aria-label={t(['相关服务', 'Related services', 'Другие услуги'])}><h2>{t(['其他合作方向', 'Other ways to work together', 'Другие направления сотрудничества'])}</h2>{entries.map((entry, i) => i !== index && <a key={entry.id} href={servicePath(i, language)}>{t(entry.title)}<ArrowUpRight size={18}/></a>)}</nav>
    </div>
    <footer className="business-footer"><div className="shell"><h2>{t(['讨论你的产品计划', 'Discuss your product plan', 'Обсудим ваш продукт'])}</h2><a href="mailto:mrjk168@outlook.com">mrjk168@outlook.com <ArrowUpRight size={18}/></a><a className="service-privacy" href="/privacy">{t(['隐私政策', 'Privacy policy', 'Конфиденциальность'])}</a></div></footer>
  </main>
}
