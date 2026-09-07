import Breadcrumbs from './Breadcrumbs'
import React from 'react'
import { ArrowLeft, ArrowUpRight, Check, Factory, FlaskConical, Globe2, Sparkles } from 'lucide-react'
import InquiryForm from './InquiryForm'
import './BusinessServices.css'

const entries=[
  {id:'formula',no:'01',icon:FlaskConical,en:'FORMULA & PRODUCT DEVELOPMENT',title:['配方与产品研发','Formula & product development','Разработка рецептур'],intro:['从市场需求开始，将目标人群、功能方向、剂型、口感与成本转化为可生产的产品方案。','Turn audience, benefit, format, taste and target cost into a manufacturable product plan.','Превращаем аудиторию, функцию, форму, вкус и стоимость в готовый производственный план.'],forWhom:['新产品立项','已有概念需要落地','现有产品升级'],services:['市场与竞品方向梳理','原料和功能成分建议','剂型、规格与口感设计','配方打样与迭代','稳定性及量产可行性评估'],outputs:['配方方向与产品规格','样品及迭代记录','量产建议与成本区间']},
  {id:'manufacturing',no:'02',icon:Factory,en:'OEM / ODM MANUFACTURING',title:['OEM / ODM 制造','OEM / ODM manufacturing','OEM / ODM производство'],intro:['承接成熟配方生产、定制开发、贴牌与包装协同，让确认后的方案稳定进入规模制造。','Move approved formulas into reliable scaled manufacturing, private label and coordinated packaging.','Переводим утвержденные рецептуры в стабильное серийное производство и private label.'],forWhom:['成熟配方委托生产','品牌贴牌项目','定制开发项目'],services:['原料与包材协同','生产工艺确认','样品和产前确认','批次生产与过程控制','检测、留样与交付资料'],outputs:['符合确认标准的成品','生产与质量记录','包装和批次交付资料']},
  {id:'solutions',no:'03',icon:Sparkles,en:'OWN BRAND & READY SOLUTIONS',title:['自有品牌与成熟方案','Own brand & ready solutions','Собственный бренд и решения'],intro:['把自有品牌运营经验转化为成熟产品方向，帮助客户缩短从选品到上市的路径。','Translate own-brand operating experience into market-ready product and packaging directions.','Используем опыт собственного бренда для ускорения выбора и запуска продукта.'],forWhom:['希望快速上市','需要成熟选品方向','首次进入营养健康行业'],services:['成熟配方与剂型选择','产品组合与价格带建议','包装规格与表达建议','样品及标签协同','上市后的产品迭代支持'],outputs:['可快速推进的产品组合','包装与规格建议','后续迭代方向']},
  {id:'delivery',no:'04',icon:Globe2,en:'TRADE & GLOBAL DELIVERY',title:['贸易与全球交付','Trade & global delivery','Торговля и глобальная доставка'],intro:['围绕目标市场协调标签、资料、包材与交付节点，让产品从样品顺利进入跨境批量合作。','Coordinate labels, documentation, packaging and delivery milestones for cross-border execution.','Координируем маркировку, документы, упаковку и международную поставку.'],forWhom:['国际贸易客户','跨境品牌与渠道商','需要供应链协同的项目'],services:['目标市场资料需求梳理','标签与包装信息协同','贸易单据与装运协调','交付节点与批次管理','持续补货与供应沟通'],outputs:['匹配项目的交付方案','产品和贸易资料','清晰的批次与节点记录']},
]

const detailTranslations={
  en:[
    {forWhom:['New product initiatives','Concepts that need execution','Existing product upgrades'],services:['Market and competitor review','Ingredient and active-component guidance','Format, specification and taste design','Formula sampling and iteration','Stability and scale-up feasibility'],outputs:['Formula direction and product specification','Samples and iteration records','Scale-up guidance and cost range']},
    {forWhom:['Production of proven formulas','Private-label projects','Custom development projects'],services:['Ingredient and packaging coordination','Production-process confirmation','Sample and pre-production approval','Batch manufacturing and process control','Testing, retention samples and delivery records'],outputs:['Finished goods to approved standards','Production and quality records','Packaging and batch-delivery documents']},
    {forWhom:['Teams seeking a faster launch','Buyers needing proven product directions','First-time nutrition-market entrants'],services:['Proven formula and format selection','Portfolio and price-tier guidance','Packaging specification and messaging','Sample and label coordination','Post-launch product iteration'],outputs:['A launch-ready product portfolio','Packaging and specification guidance','A roadmap for future iterations']},
    {forWhom:['International trade customers','Cross-border brands and distributors','Projects requiring supply-chain coordination'],services:['Target-market document planning','Label and packaging-information coordination','Trade documents and shipping coordination','Delivery milestones and batch management','Replenishment and supply communication'],outputs:['A project-specific delivery plan','Product and trade documentation','Clear batch and milestone records']},
  ],
  ru:[
    {forWhom:['Запуск нового продукта','Реализация готовой концепции','Обновление существующего продукта'],services:['Анализ рынка и конкурентов','Рекомендации по сырью и активным компонентам','Проектирование формы, спецификации и вкуса','Образцы и доработка рецептуры','Оценка стабильности и масштабирования'],outputs:['Направление рецептуры и спецификация','Образцы и история итераций','Рекомендации по производству и диапазон стоимости']},
    {forWhom:['Производство по готовой рецептуре','Проекты private label','Индивидуальная разработка'],services:['Координация сырья и упаковки','Подтверждение производственного процесса','Образцы и допроизводственное согласование','Серийное производство и контроль процесса','Испытания, контрольные образцы и документы'],outputs:['Готовая продукция по согласованным стандартам','Производственные записи и документы качества','Документы по упаковке и партиям']},
    {forWhom:['Быстрый выход на рынок','Выбор проверенного направления','Первый проект в сфере питания и здоровья'],services:['Выбор готовой рецептуры и формы','Рекомендации по ассортименту и цене','Спецификация и коммуникация упаковки','Согласование образцов и маркировки','Поддержка развития после запуска'],outputs:['Готовый к запуску ассортимент','Рекомендации по упаковке и спецификации','Направления дальнейшего развития']},
    {forWhom:['Международные торговые клиенты','Трансграничные бренды и дистрибьюторы','Проекты с координацией цепочки поставок'],services:['Планирование документов целевого рынка','Согласование маркировки и упаковки','Торговые документы и организация отгрузки','Управление этапами поставки и партиями','Коммуникация по пополнению и поставкам'],outputs:['План поставки для проекта','Документы на продукцию и торговлю','Прозрачные записи по партиям и этапам']},
  ],
}

export default function BusinessServices(){
  const [language,setLanguage]=React.useState('en')
  const [inquiryOpen,setInquiryOpen]=React.useState(false)
  const [selectedService,setSelectedService]=React.useState('')
  const index=language==='zh'?0:language==='en'?1:2
  const t=values=>values[index]
  const changeLanguage=code=>{setLanguage(code);localStorage.setItem('nova-language',code)}
  React.useEffect(()=>{const saved=localStorage.getItem('nova-language');if(saved&&saved!=='en')setLanguage(saved)},[])
  React.useEffect(()=>{document.documentElement.lang=language==='zh'?'zh-CN':language;document.title=t(['核心业务 — MINGRI HEALTH','Capabilities — MINGRI HEALTH','Услуги — MINGRI HEALTH'])},[language])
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
    <header className="business-nav shell"><a className="business-brand" href="/" translate="no"><span>M</span><b>MINGRI HEALTH<small>NUTRACEUTICAL MANUFACTURING</small></b></a><div className="business-language" role="group" aria-label="Language">{['zh','en','ru'].map(code=><button aria-label={{zh:'中文',en:'English',ru:'Русский'}[code]} className={language===code?'active':''} key={code} onClick={()=>changeLanguage(code)}>{code==='zh'?'中':code.toUpperCase()}</button>)}</div><a className="business-back" href="/#services"><ArrowLeft size={17}/>{t(['返回首页','Back home','На главную'])}</a></header>
    <Breadcrumbs page="services" language={language}/>
    <section className="business-hero shell"><div className="section-index">CORE CAPABILITIES / 2024</div><div><p className="kicker">{t(['核心业务','Core capabilities','Ключевые услуги'])}</p><h1>{t(['从产品定义，','From product definition,','От идеи продукта'])}<br/><span>{t(['到稳定抵达市场。','to reliable market delivery.','до стабильной поставки.'])}</span></h1><p>{t(['研发、制造、品牌方案与全球交付不是彼此割裂的服务，而是一条围绕产品成功建立的完整协作链路。','Development, manufacturing, brand solutions and global delivery form one connected route to market.','Разработка, производство, бренд и поставка образуют единую цепочку выхода на рынок.'])}</p></div></section>
    <section className="business-body shell"><aside><p>{t(['业务目录','Service index','Разделы'])}</p>{entries.map(item=><a key={item.id} href={'#'+item.id}><span>{item.no}</span>{t(item.title)}</a>)}</aside><div className="business-list">{entries.map((item,itemIndex)=>{const Icon=item.icon;const details=language==='zh'?item:detailTranslations[language][itemIndex];return <article id={item.id} key={item.id} className="business-service"><div className="business-service-head"><span>{item.no} / {item.en}</span><Icon size={34}/></div><div className="business-title"><h2>{t(item.title)}</h2><p>{t(item.intro)}</p></div><div className="business-details"><section><small>{t(['适合客户','WHO IT IS FOR','ДЛЯ КОГО'])}</small>{details.forWhom.map(value=><p key={value}><Check size={15}/>{value}</p>)}</section><section><small>{t(['服务内容','WHAT WE DO','ЧТО МЫ ДЕЛАЕМ'])}</small>{details.services.map(value=><p key={value}><Check size={15}/>{value}</p>)}</section><section><small>{t(['交付结果','DELIVERABLES','РЕЗУЛЬТАТ'])}</small>{details.outputs.map(value=><p key={value}><Check size={15}/>{value}</p>)}</section></div><button type="button" className="business-inquiry" onClick={()=>openInquiry(item)}>{t(['咨询这项业务','Discuss this service','Обсудить услугу'])}<ArrowUpRight size={18}/></button></article>})}</div></section>
    <footer className="business-footer"><div className="shell"><p>FORMULA · MANUFACTURING · BRAND · DELIVERY</p><h2>{t(['从你的项目阶段开始，','Start from where your project is,','Начнем с текущего этапа,'])}<br/><span>{t(['选择合适的合作路径。','choose the right cooperation route.','и выберем путь сотрудничества.'])}</span></h2><a href="mailto:mrjk168@outlook.com">mrjk168@outlook.com <ArrowUpRight size={20}/></a></div></footer>
  </main>
}
