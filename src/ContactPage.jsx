import React from 'react'
import { ArrowLeft, ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import Breadcrumbs from './Breadcrumbs'
import InquiryForm from './InquiryForm'
import SocialLinks from './SocialLinks'
import SiteHeader from './SiteHeader'
import './BusinessServices.css'
import './ContactPage.css'
import { coreLanguageLinks, corePath } from './coreRoutes'

const copy={
  en:{back:'Back home',eyebrow:'CONTACT MINGRI HEALTH',title:<>Start with the<br/><span>project essentials.</span></>,intro:'Tell us your target market, product direction and expected volume. Our team will review the brief and respond with a practical next step.',details:'Direct contact',detailsTitle:'Choose the channel that works for you.',email:'Email',phone:'Phone',whatsapp:'WhatsApp',location:'Office address',locationValue:'Building B, Lihua Innovation Industrial Park, Baiyun District, Guangzhou, Guangdong, China',postcode:'Postal code',hours:'Business hours',hoursValue:'09:00-12:00 and 13:30-18:00, Beijing Time',contactPerson:'External contact',contactValue:'Ms. Zhong',company:'Legal company name',form:'Project inquiry',formTitle:<>Share your<br/><span>product plan.</span></>,formIntro:'Required fields help us route your inquiry to the right product and manufacturing discussion.',related:'Explore MINGRI HEALTH',about:'About us',services:'Capabilities',products:'Product formats',privacy:'Privacy policy'},
  zh:{back:'返回首页',eyebrow:'联系明日健康',title:<>从项目关键信息，<br/><span>开始一次合作沟通。</span></>,intro:'告诉我们目标市场、产品方向和预计数量。团队审核需求后，将给出清晰可执行的下一步建议。',details:'直接联系',detailsTitle:'选择适合你的沟通方式。',email:'邮箱',phone:'电话',whatsapp:'WhatsApp',location:'详细地址',locationValue:'广东省广州市白云区丽华创新产业园B栋',postcode:'邮政编码',hours:'工作时间',hoursValue:'北京时间 9:00-12:00，13:30-18:00',contactPerson:'对外联系人',contactValue:'钟小姐',company:'公司法定名称',form:'项目咨询',formTitle:<>告诉我们，<br/><span>你的产品计划。</span></>,formIntro:'必要信息将帮助我们把咨询准确对接到相应的产品与生产沟通。',related:'了解明日健康',about:'关于我们',services:'核心业务',products:'产品剂型',privacy:'隐私政策'},
  ru:{back:'На главную',eyebrow:'КОНТАКТЫ MINGRI HEALTH',title:<>Начните с главного<br/><span>о вашем проекте.</span></>,intro:'Расскажите о целевом рынке, направлении продукта и планируемом объеме. Наша команда изучит запрос и предложит следующий шаг.',details:'Прямая связь',detailsTitle:'Выберите удобный канал связи.',email:'Email',phone:'Телефон',whatsapp:'WhatsApp',location:'Адрес',locationValue:'Корпус B, инновационный промышленный парк Lihua, район Байюнь, Гуанчжоу, Гуандун, Китай',postcode:'Индекс',hours:'Рабочее время',hoursValue:'09:00-12:00 и 13:30-18:00 по пекинскому времени',contactPerson:'Контактное лицо',contactValue:'г-жа Чжун',company:'Юридическое название',form:'Запрос по проекту',formTitle:<>Расскажите о<br/><span>вашем продукте.</span></>,formIntro:'Основные данные помогут направить запрос к нужному специалисту по продукту и производству.',related:'Узнать больше',about:'О компании',services:'Услуги',products:'Формы продуктов',privacy:'Конфиденциальность'}
}

export default function ContactPage({initialLanguage='en'}){
  const [language]=React.useState(initialLanguage)
  const text=copy[language]||copy.en
  React.useEffect(()=>{localStorage.setItem('nova-language',language)},[language])
  React.useEffect(()=>{document.documentElement.lang=language==='zh'?'zh-CN':language;document.title=language==='zh'?'联系我们 | MINGRI HEALTH':language==='ru'?'Контакты | MINGRI HEALTH':'Contact | MINGRI HEALTH'},[language])

  const organization={
    '@context':'https://schema.org','@type':'Organization','@id':'https://mingrihealth.com/#organization',name:'Guangzhou Mingri Health Technology Co., Ltd.',sameAs:['https://www.linkedin.com/company/guangzhou-mingri-health-technology-co-ltd', 'https://www.made-in-china.com/showroom/fe68332c84d12a86'],url:'https://mingrihealth.com/',email:'mailto:mrjk168@outlook.com',telephone:'+86 180 2450 2228',address:{'@type':'PostalAddress',streetAddress:'Building B, Lihua Innovation Industrial Park',addressLocality:'Guangzhou',addressRegion:'Guangdong',postalCode:'510540',addressCountry:'CN'},openingHours:['Mo-Fr 09:00-12:00','Mo-Fr 13:30-18:00'],contactPoint:{'@type':'ContactPoint',name:'Ms. Zhong',contactType:'sales',email:'mrjk168@outlook.com',telephone:'+86 180 2450 2228',areaServed:'Worldwide',availableLanguage:['English','Chinese','Russian']}
  }

  return <main className="contact-page" id="main-content">
    <SiteHeader language={language} languageLinks={coreLanguageLinks('contact')} active="contact"/>
    <Breadcrumbs page="contact" language={language}/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(organization).replace(/</g,'\\u003c')}}/>

    <section className="contact-page-hero shell"><div className="section-index">CONTACT / MINGRI HEALTH</div><div className="contact-page-hero__grid"><div><p className="kicker">{text.eyebrow}</p><h1>{text.title}</h1></div><p>{text.intro}</p></div></section>

    <section className="contact-page-details shell"><figure><img src="/factory-exterior-contact.webp" alt={language==='zh'?'明日健康生产基地外景':language==='ru'?'Производственная площадка MINGRI HEALTH':'MINGRI HEALTH manufacturing site exterior'} width="1600" height="1067"/><figcaption>PRODUCT DEVELOPMENT · MANUFACTURING · GLOBAL DELIVERY</figcaption></figure><div><p className="kicker">{text.details}</p><h2>{text.detailsTitle}</h2><address className="contact-methods"><a href="mailto:mrjk168@outlook.com"><Mail size={20}/><span><small>{text.email}</small>mrjk168@outlook.com</span><ArrowUpRight size={18}/></a><a href="tel:+8618024502228"><Phone size={20}/><span><small>{text.phone}</small>+86 180 2450 2228</span><ArrowUpRight size={18}/></a><a href="https://wa.me/8613302498797" target="_blank" rel="noreferrer"><MessageCircle size={20}/><span><small>{text.whatsapp}</small>+86 133 0249 8797</span><ArrowUpRight size={18}/></a></address><dl><div><dt><MapPin size={16}/>{text.location}</dt><dd>{text.locationValue}</dd></div><div><dt>{text.postcode}</dt><dd>510540</dd></div><div><dt>{text.hours}</dt><dd>{text.hoursValue}</dd></div><div><dt>{text.contactPerson}</dt><dd>{text.contactValue}</dd></div><div><dt>{text.company}</dt><dd>Guangzhou Mingri Health Technology Co., Ltd.</dd></div></dl></div></section>

    <section className="contact-page-form"><div className="shell"><div className="section-index">02 / PROJECT INQUIRY</div><div className="contact-page-form__head"><div><p className="kicker">{text.form}</p><h2 id="contact-form-title">{text.formTitle}</h2></div><p>{text.formIntro}</p></div><InquiryForm embedded language={language}/></div></section>

    <footer className="contact-page-footer"><div className="shell"><p>{text.related}</p><nav aria-label={text.related}><a href={corePath('about',language)}>{text.about}<ArrowUpRight size={16}/></a><a href={corePath('services',language)}>{text.services}<ArrowUpRight size={16}/></a><a href={corePath('products',language)}>{text.products}<ArrowUpRight size={16}/></a><a href={corePath('privacy',language)}>{text.privacy}<ArrowUpRight size={16}/></a></nav><div className="contact-page-footer__bottom"><span>© {new Date().getFullYear()} Guangzhou Mingri Health Technology Co., Ltd.</span><SocialLinks location="footer" language={language}/></div></div></footer>
  </main>
}
