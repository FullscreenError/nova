import React from 'react'
import './Breadcrumbs.css'
import { corePageSlugs, corePath } from './coreRoutes'

const labels = {
  en: { home: 'Home', about: 'About us', contact: 'Contact', services: 'Services', products: 'Products', faq: 'FAQ', industries: 'Industries', quality: 'Quality', navigation: 'Breadcrumb' },
  zh: { home: '首页', about: '关于我们', contact: '联系我们', services: '核心业务', products: '产品目录', faq: '常见问题', industries: '行业应用', quality: '质量与治理', navigation: '面包屑导航' },
  ru: { home: 'Главная', about: 'О компании', contact: 'Контакты', services: 'Услуги', products: 'Продукты', faq: 'Вопросы', industries: 'Отрасли', quality: 'Качество', navigation: 'Навигационная цепочка' },
}

export default function Breadcrumbs({ page, language = 'en' }) {
  const text = labels[language] || labels.en
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: text.home, item: `https://mingrihealth.com${corePath('home',language)}` },
      { '@type': 'ListItem', position: 2, name: text[page], item: `https://mingrihealth.com${Object.hasOwn(corePageSlugs,page)?corePath(page,language):`/${page}`}` },
    ],
  }

  return <>
    <nav className="breadcrumbs shell" aria-label={text.navigation}>
      <ol><li><a href={corePath('home',language)}>{text.home}</a></li><li><span className="breadcrumbs__separator" aria-hidden="true">›</span><span aria-current="page">{text[page]}</span></li></ol>
    </nav>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
  </>
}
