import React from 'react'
import { ArrowLeft } from 'lucide-react'
import './PrivacyPolicy.css'

const englishSections=[
  ['Information we collect','When you submit a project inquiry, we may receive your name, email address, phone number, company, target market, product direction, estimated order volume and any additional information you choose to provide.'],
  ['How we use information','We use inquiry information to understand your request, respond to you, evaluate potential cooperation and maintain relevant business communications. We do not use inquiry information for unrelated automated decision-making.'],
  ['Service providers','Our website is hosted through Cloudflare, and inquiry emails may be delivered through Resend. These providers may process limited technical or inquiry data to provide their services under their own security and privacy terms.'],
  ['Retention and security','We retain inquiry information only for as long as reasonably needed for communication, cooperation records and applicable business or legal requirements. We use reasonable safeguards, but no internet transmission or storage method is completely secure.'],
  ['Your choices','You may ask us to access, correct or delete information you submitted, subject to applicable requirements and legitimate record-keeping needs. You may also choose to contact us directly by email instead of using the website form.'],
  ['Contact','For privacy questions or requests, contact us at mrjk168@outlook.com.'],
]
const translations={
  en:{title:'Privacy policy',updated:'Last updated: August 28, 2026',intro:'This policy explains how information submitted through mingrihealth.com is handled. By using the inquiry form, you acknowledge the practices described below.',back:'Back home',sections:englishSections},
  zh:{title:'隐私政策',updated:'更新日期：2026年8月28日',intro:'本政策说明我们如何处理通过 mingrihealth.com 提交的信息。使用项目咨询表单即表示你已了解以下处理方式。',back:'返回首页',sections:[['我们收集的信息','提交项目咨询时，我们可能收到你的姓名、联系方式、公司信息、目标市场、产品方向、预计数量以及你主动提供的其他信息。'],['信息使用方式','我们仅将咨询信息用于理解和回复需求、评估潜在合作并进行相关商务沟通。'],['服务提供商','网站通过 Cloudflare 托管，咨询邮件可能通过 Resend 发送。'],['保存与安全','我们仅在项目沟通、合作记录及适用要求所需的合理期限内保存信息。'],['你的选择','在适用要求允许的范围内，你可以请求访问、更正或删除已提交的信息。'],['联系我们','隐私问题请联系 mrjk168@outlook.com。']]},
  ru:{title:'Политика конфиденциальности',updated:'Обновлено: 28 августа 2026 г.',intro:'Эта политика объясняет, как обрабатываются данные, отправленные через mingrihealth.com.',back:'На главную',sections:[['Какие данные мы получаем','Мы можем получить имя, контакты, данные компании, целевой рынок, направление продукта, объём и другую предоставленную информацию.'],['Как используются данные','Данные используются для ответа, оценки сотрудничества и деловой коммуникации.'],['Поставщики услуг','Сайт размещён на Cloudflare, а письма могут отправляться через Resend.'],['Хранение и безопасность','Данные хранятся только в течение разумного срока для коммуникации и применимых требований.'],['Ваши права','Вы можете запросить доступ, исправление или удаление данных с учётом применимых требований.'],['Контакты','Вопросы о конфиденциальности: mrjk168@outlook.com.']]},
}

export default function PrivacyPolicy(){
  const [language,setLanguage]=React.useState('en')
  const text=translations[language]||translations.en
  const changeLanguage=code=>{setLanguage(code);localStorage.setItem('nova-language',code)}
  React.useEffect(()=>{const saved=localStorage.getItem('nova-language');if(saved&&saved!=='en')setLanguage(saved)},[])
  React.useEffect(()=>{document.documentElement.lang=language==='zh'?'zh-CN':language;document.title=`${text.title} — MINGRI HEALTH`},[language,text.title])
  return <main className="privacy-page" id="main-content">
    <header className="privacy-nav shell"><a href="/" translate="no"><span>M</span><b>MINGRI HEALTH<small>NUTRACEUTICAL MANUFACTURING</small></b></a><div className="privacy-actions"><div role="group" aria-label="Language">{['zh','en','ru'].map(code=><button key={code} aria-label={{zh:'中文',en:'English',ru:'Русский'}[code]} className={language===code?'active':''} onClick={()=>changeLanguage(code)}>{code==='zh'?'中':code.toUpperCase()}</button>)}</div><a href="/"><ArrowLeft size={17} aria-hidden="true"/>{text.back}</a></div></header>
    <article className="privacy-content shell">
      <p className="kicker">PRIVACY / MINGRI HEALTH</p>
      <h1>{text.title}</h1>
      <p className="privacy-updated">{text.updated}</p>
      <p className="privacy-intro">{text.intro}</p>
      {text.sections.map(([title,body])=><section key={title}><h2>{title}</h2><p>{body}</p></section>)}
    </article>
  </main>
}
