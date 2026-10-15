import ServiceDetail from './ServiceDetail'
import { matchService, servicePath } from './serviceRoutes'
import ProductFormatPage from './ProductFormatPage'
import { matchProductFormat, productFormats, productPath } from './productRoutes'
import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { ArrowDownRight, ArrowUpRight, Check, Factory, FlaskConical, Globe2, MoveRight, PackageCheck, Sparkles } from 'lucide-react'
import './styles.css'
import './DoseObjects.css'
import CardNav from './CardNav'
import BorderGlow from './BorderGlow'
import AccordionGallery from './AccordionGallery'
import MagicBento from './MagicBento'
import ProductCatalog from './ProductCatalog'
import BusinessServices from './BusinessServices'
import InquiryForm from './InquiryForm'
import PrivacyPolicy from './PrivacyPolicy'
import AboutPage from './AboutPage'
import ContactPage from './ContactPage'
import GlobalDeliveryMap from './GlobalDeliveryMap'
import EntranceMotion from './EntranceMotion'
import SocialLinks from './SocialLinks'
import NotFoundPage from './NotFoundPage'
import KnowledgePage from './KnowledgePage'
import { BlogArticle, BlogIndex } from './Blog'
import { matchBlog } from './blogData'
import { localizedProductCopy } from './i18n'
import { corePath, matchCorePage } from './coreRoutes'

const products = [
  ['01','固体饮料','POWDER FORMULA','powder','linear-gradient(135deg,#c4d1d2,#e7ebea)','独立袋装、罐装及条包粉剂方案，覆盖蛋白肽、益生菌与综合营养配方。',['速溶粉','独立条包','罐装']],
  ['02','压片糖果','TABLET CANDY','tablet','linear-gradient(135deg,#c8d2d5,#edf0ef)','适用于维生素、矿物质与植物提取物的便携片剂产品开发。',['咀嚼片','含片','泡腾片']],
  ['03','饮品','ORAL LIQUID','drink','linear-gradient(135deg,#d3dbd9,#eceeeb)','口服液、玻璃瓶及便携液体袋装方案，兼顾风味、稳定性与饮用体验。',['口服液','液体袋','玻璃瓶']],
  ['04','软糖','FUNCTIONAL GUMMY','gummy','linear-gradient(135deg,#d5dcdd,#eef0ed)','高接受度的功能营养零食化载体，提供多种造型、口感及果味选择。',['果胶软糖','低糖','定制造型']],
  ['05','软胶囊','SOFTGEL','softgel','linear-gradient(135deg,#d7dcd9,#eeefea)','适用于油脂、脂溶性维生素与复合营养油的密封胶囊剂型。',['植物胶','明胶','油脂配方']],
  ['06','硬胶囊','HARD CAPSULE','capsule','linear-gradient(135deg,#bccbce,#e5eae9)','成熟稳定的粉末与颗粒灌装方案，支持植物胶囊和多规格选择。',['植物胶囊','粉末灌装','颗粒灌装']],
  ['07','膏方','NUTRITION PASTE','paste','linear-gradient(135deg,#cbd3d4,#e8ebea)','面向滋补营养场景的浓缩膏滋产品。',['膏滋','浓缩配方','袋装']],
  ['08','能量棒','ENERGY BAR','bar','linear-gradient(135deg,#c7d0d2,#e6eae9)','面向运动、代餐和户外场景的固体营养方案。',['蛋白棒','谷物棒','代餐']],
  ['09','果冻','FUNCTIONAL JELLY','jelly','linear-gradient(135deg,#c6d5d8,#e7edec)','适配美容、能量及日常营养场景的即食剂型。',['吸吸冻','杯装','条包']],
  ['10','茶包','FUNCTIONAL TEA','tea','linear-gradient(135deg,#bdcccf,#e3e9e8)','支持草本复配与独立包装的袋泡茶产品。',['袋泡茶','草本复配','独立包装']],
].map(([id,title,en,shape,bg,desc,tags])=>({id,title,en,shape,bg,desc,tags}))

const productPhotos={
  powder:{src:'/format-powder-protein.png',alt:['香草植物蛋白粉罐装产品与粉末展示','Vanilla plant protein powder canister and powder','Банка ванильного растительного протеина и порошок']},
  tablet:{src:'/tablet-candy-product.png',alt:['袋装压片糖果产品展示','Pouch of portable tablet candy','Упаковка таблетированных конфет']},
  drink:{src:'/format-oral-liquid-collagen.png',alt:['独立小瓶装胶原蛋白复合饮品展示','Single-bottle collagen blend drink','Коллагеновый напиток в порционном флаконе']},
  gummy:{src:'/format-gummy-ashwagandha.png',alt:['罐装南非醉茄复合营养软糖展示','Ashwagandha blend gummies in a bottle','Мармелад с ашвагандой в банке']},
  softgel:{src:'/softgel-product.jpg',alt:['金色透明软胶囊产品展示','Golden translucent softgel capsules','Золотистые прозрачные мягкие капсулы']},
  capsule:{src:'/hard-capsule-product.jpg',alt:['白色硬胶囊产品展示','White hard capsules product display','Белые твердые капсулы']},
}

const serviceData = [
  {icon:FlaskConical,no:'01',title:'配方与产品研发',en:'FORMULA & PRODUCT',text:'围绕目标人群、渠道和价格带，完成配方方向、剂型选择、打样与产品落地。',href:'/services/custom-formula-supplements'},
  {icon:Factory,no:'02',title:'OEM / ODM 制造',en:'OWN MANUFACTURING',text:'以自有生产体系承接成熟配方生产、定制开发、贴牌与包装协同。',href:'/services/health-supplement-manufacturer'},
  {icon:Sparkles,no:'03',title:'自有品牌与成熟方案',en:'OWN BRAND & SOLUTIONS',text:'以真实品牌运营经验沉淀产品、包装与市场方法，为合作伙伴提供成熟方案。',href:'/services/private-label-supplements'},
  {icon:Globe2,no:'04',title:'贸易与全球交付',en:'TRADE & DELIVERY',text:'协同标签、产品资料、包材与交付，让合作从样品稳定走向批量。',href:'/services/global-supplement-delivery'},
]

const processData = [
  [['需求定义','Define the brief','Определение задачи'],['明确市场、渠道、人群、剂型与目标成本','Align the market, channel, audience, format and target cost.','Определяем рынок, канал, аудиторию, форму и целевую стоимость.']],
  [['方案与配方','Solution and formula','Решение и рецептура'],['评估成熟配方或进入定制研发','Select a proven formula or begin custom development.','Выбираем готовую рецептуру или начинаем индивидуальную разработку.']],
  [['样品测试','Sample testing','Тестирование образцов'],['确认口感、规格、稳定性与包装方向','Confirm taste, specification, stability and packaging direction.','Подтверждаем вкус, спецификацию, стабильность и упаковку.']],
  [['合规与包材','Compliance and packaging','Соответствие и упаковка'],['协同标签、产品资料和包装落地','Coordinate labels, product documents and packaging execution.','Согласуем маркировку, документы и производство упаковки.']],
  [['规模生产','Scaled manufacturing','Серийное производство'],['按确认标准组织生产与质量控制','Manufacture and control quality against approved standards.','Производим и контролируем качество по утвержденным стандартам.']],
  [['交付复盘','Delivery and review','Поставка и анализ'],['完成交付并支持后续产品迭代','Complete delivery and support the next product iteration.','Завершаем поставку и поддерживаем дальнейшее развитие продукта.']],
]

const qualityData = [
  [['原料管理','Ingredient management','Управление сырьем'],['从供应商与来料环节开始建立质量边界。','Set quality boundaries from supplier approval through incoming inspection.','Устанавливаем требования к качеству от поставщика до входного контроля.']],
  [['过程控制','Process control','Контроль процесса'],['围绕配方、工艺、环境与批次执行过程管理。','Control formulas, processes, production conditions and batches.','Контролируем рецептуру, процесс, условия производства и партии.']],
  [['检测与留样','Testing and retention','Испытания и образцы'],['按产品和市场要求安排检测、记录与留样。','Plan testing, records and retained samples for each product and market.','Проводим испытания, ведем записи и храним образцы по требованиям рынка.']],
  [['批次追溯','Batch traceability','Прослеживаемость партий'],['让原料、生产、检验与交付信息保持可追溯。','Keep ingredients, production, inspection and delivery records traceable.','Обеспечиваем прослеживаемость сырья, производства, контроля и поставки.']],
]

const certificationData = [
  [['NSF/ANSI 455-2 GMP','NSF/ANSI 455-2 GMP','NSF/ANSI 455-2 GMP'],['生产质量管理体系及国际市场项目支持。','Quality-management framework and support for international-market projects.','Система управления качеством и поддержка проектов для международных рынков.']],
  [['ISO 22000 / HACCP','ISO 22000 / HACCP','ISO 22000 / HACCP'],['食品安全管理与危害分析关键控制点体系。','Food-safety management and hazard-analysis critical control systems.','Управление безопасностью пищевой продукции и система HACCP.']],
  [['BRCGS 食品安全','BRCGS Food Safety','BRCGS Food Safety'],['面向国际零售及供应链审核要求的食品安全体系。','Food-safety framework for international retail and supply-chain requirements.','Система безопасности пищевой продукции для международной розницы и цепочек поставок.']],
  [['Halal（全列型）','Halal — full product range','Halal — полный ассортимент'],['面向中东、东南亚等市场的清真体系支持。','Halal-system support for markets including the Middle East and Southeast Asia.','Поддержка системы Halal для рынков Ближнего Востока и Юго-Восточной Азии.']],
  [['FDA 注册','FDA registration','Регистрация FDA'],['面向美国市场项目的注册与合规资料支持。','Registration and compliance-document support for US-market projects.','Регистрация и документационное сопровождение проектов для рынка США.']],
  [['欧盟食品安全标准','EU food-safety standards','Стандарты безопасности ЕС'],['围绕欧盟市场要求开展产品与出口合规协同。','Product and export-compliance coordination for EU-market requirements.','Сопровождение продукции и экспортного соответствия требованиям рынка ЕС.']],
  [['FSSC 22000','FSSC 22000','FSSC 22000'],['国际食品安全管理体系与持续审核支持。','International food-safety management and ongoing audit support.','Международная система управления безопасностью пищевой продукции и регулярные аудиты.']],
  [['全链路追溯体系','Full-chain traceability','Сквозная прослеживаемость'],['原料、批次、检测、供应链与项目资料协同追溯。','Coordinated traceability across ingredients, batches, testing, supply chain and project records.','Прослеживаемость сырья, партий, испытаний, цепочки поставок и проектной документации.']],
]

const proofData = [
  [Factory,['自有生产体系','Own manufacturing','Собственное производство'],'OWN MANUFACTURING'],
  [FlaskConical,['配方与产品研发','Formula development','Разработка рецептур'],'FORMULA DEVELOPMENT'],
  [PackageCheck,['OEM / ODM 与贴牌','OEM / ODM & private label','OEM / ODM и private label'],'PRIVATE LABEL'],
  [Globe2,['贸易与全球交付','Trade & global delivery','Торговля и глобальная поставка'],'GLOBAL DELIVERY'],
]

const principleData = [
  ['制造是基础','Manufacturing is the foundation','Производство — основа'],
  ['研发决定产品','Development shapes the product','Разработка определяет продукт'],
  ['质量建立信任','Quality builds trust','Качество создает доверие'],
  ['交付完成合作','Delivery completes the partnership','Поставка завершает сотрудничество'],
]

const footerCertificationMarks = [
  ['cert-fda.png','FDA'],
  ['cert-halal.png','Halal'],
  ['cert-gmp.png','GMP'],
  ['cert-haccp.png','HACCP'],
  ['cert-fssc.png','FSSC 22000'],
  ['cert-brcgs.png','BRCGS Food Safety'],
]

const homepageFaqs = {
  zh:[
    ['MINGRI HEALTH 是否同时支持 OEM 和 ODM？','支持。MINGRI HEALTH 承接 OEM、ODM 和贴牌项目。OEM 适合产品要求相对明确的项目；ODM 可在制造协同之外涵盖产品概念、配方或规格开发。具体合作范围根据每个项目确认。'],
    ['MINGRI HEALTH 是否支持定制配方开发？','支持。MINGRI HEALTH 可根据目标市场、产品概念、剂型和项目要求，与客户共同评估配方方向及可行性。最终配方、成分用量、原料标准和标签内容将在项目开发过程中确认。'],
    ['MINGRI HEALTH 是否提供贴牌服务？','提供。MINGRI HEALTH 为品牌方和渠道客户提供贴牌项目支持。项目可基于现有产品方向进行调整，也可开展新品开发，并协调剂型、包装和生产。具体要求按项目逐一确认。'],
    ['MINGRI HEALTH 可以支持哪些产品剂型？','MINGRI HEALTH 可支持粉剂和固体饮料、压片糖果、饮品和口服液、软糖、软胶囊、硬胶囊、膏滋、袋泡茶、能量棒及果冻等多种剂型。实际可行性取决于具体产品和项目要求。'],
    ['贴牌或 OEM/ODM 项目的起订量是多少？','不同项目没有统一的起订量。起订量取决于剂型、配方、原料、包装及生产线要求等因素，需要审核项目详情后才能确认适用数量。'],
    ['打样和批量生产需要多长时间？','标准项目的打样时间约为三个工作日。复杂配方、特殊原料、定制包装或额外检测可能需要更长时间。批量订单通常在下单并完成包装确认后约 30–45 天交付，实际周期取决于原料、包装、样品确认、订单数量、检测和生产排期。'],
  ],
  en:[
    ['Does MINGRI HEALTH support both OEM and ODM?', 'Yes. MINGRI HEALTH supports OEM, ODM and Private Label projects. OEM is suitable for projects with relatively defined product requirements, while ODM can involve product concept, formula or specification development together with manufacturing coordination. The exact scope is confirmed for each project.'],
    ['Does MINGRI HEALTH support custom formula development?', 'Yes. MINGRI HEALTH can work with clients on formula direction and feasibility based on the target market, product concept, dosage form and project requirements. Final formulas, ingredient levels, raw material standards and labeling are confirmed during the project development process.'],
    ['Does MINGRI HEALTH provide Private Label services?', 'Yes. MINGRI HEALTH supports Private Label projects for brands and channel customers. Projects may involve adjustments to existing product directions or new product development, together with dosage form, packaging and manufacturing coordination. Specific requirements are confirmed project by project.'],
    ['What product formats can MINGRI HEALTH support?', 'MINGRI HEALTH can support a range of product formats, including powders and solid drinks, compressed candy products, beverages and oral liquids, gummies, softgels, hard capsules, pastes, tea bags, energy bars and jellies. Actual feasibility depends on the specific product and project requirements.'],
    ['What is the MOQ for Private Label or OEM/ODM projects?', 'There is no single MOQ for all projects. MOQ depends on factors such as dosage form, formula, raw materials, packaging and production-line requirements. Project details need to be reviewed before the applicable MOQ can be confirmed.'],
    ['How long do sampling and bulk production take?', 'For standard projects, sampling takes approximately three working days. Complex formulas, special raw materials, customized packaging or additional testing may require more time. For bulk orders, the general lead time is around 30–45 days after the order is placed and packaging approval is completed, subject to raw materials, packaging, sample confirmation, order quantity, testing and production scheduling.'],
  ],
  ru:[
    ['Поддерживает ли MINGRI HEALTH проекты OEM и ODM?','Да. MINGRI HEALTH поддерживает проекты OEM, ODM и Private Label. OEM подходит для проектов с достаточно четкими требованиями к продукту, а ODM может включать разработку концепции, рецептуры или спецификации вместе с производственной координацией. Точный объем работ согласуется для каждого проекта.'],
    ['Поддерживает ли MINGRI HEALTH разработку индивидуальных рецептур?','Да. MINGRI HEALTH может вместе с клиентом проработать направление и реализуемость рецептуры с учетом целевого рынка, концепции продукта, формы выпуска и требований проекта. Итоговая рецептура, дозировки ингредиентов, стандарты сырья и маркировка согласуются в процессе разработки.'],
    ['Предоставляет ли MINGRI HEALTH услуги Private Label?','Да. MINGRI HEALTH поддерживает проекты Private Label для брендов и клиентов различных каналов продаж. Проект может включать адаптацию существующего направления продукта или новую разработку, а также согласование формы выпуска, упаковки и производства. Требования подтверждаются отдельно для каждого проекта.'],
    ['Какие формы продуктов поддерживает MINGRI HEALTH?','MINGRI HEALTH поддерживает порошки и сухие напитки, прессованные конфеты, напитки и пероральные жидкости, жевательные пастилки, мягкие и твердые капсулы, пасты, чайные пакетики, энергетические батончики и желе. Фактическая реализуемость зависит от конкретного продукта и требований проекта.'],
    ['Каков минимальный объем заказа для проектов Private Label или OEM/ODM?','Единого минимального объема заказа для всех проектов нет. Он зависит от формы продукта, рецептуры, сырья, упаковки и требований производственной линии. Применимый объем подтверждается после рассмотрения деталей проекта.'],
    ['Сколько времени занимают образцы и серийное производство?','Для стандартных проектов изготовление образцов занимает около трех рабочих дней. Сложные рецептуры, специальное сырье, индивидуальная упаковка или дополнительные испытания могут потребовать больше времени. Серийный заказ обычно занимает около 30–45 дней после размещения заказа и утверждения упаковки; срок зависит от сырья, упаковки, утверждения образца, объема заказа, испытаний и производственного графика.'],
  ],
}
function FooterCertificationMarks(){
  return <div className="footer-certification-marks" aria-label="Certification marks">
    {footerCertificationMarks.map(([file,label])=><img key={file} src={'/'+file} alt={label} width="500" height="500" loading="lazy" decoding="async"/>)}
  </div>
}

export function App({initialLanguage='en'}){
  const [language,setLanguage]=React.useState(initialLanguage)
  const [inquiryOpen,setInquiryOpen]=React.useState(false)
  const t=(zh,en,ru)=>language==='zh'?zh:language==='en'?en:ru
  const changeLanguage=code=>{localStorage.setItem('nova-language',code);window.location.assign(corePath('home',code))}
  const openInquiry=event=>{event?.preventDefault();document.getElementById('contact')?.scrollIntoView({behavior:'smooth',block:'start'});setInquiryOpen(true)}
  React.useEffect(()=>{localStorage.setItem('nova-language',language)},[language])
  React.useEffect(()=>{document.documentElement.lang=language==='zh'?'zh-CN':language;document.title=t('MINGRI HEALTH — 营养健康产品研发与制造','MINGRI HEALTH — Nutraceutical manufacturing and OEM/ODM','MINGRI HEALTH — Производство нутрицевтиков и OEM/ODM');const copyright=document.querySelector('.copyright');if(copyright)copyright.textContent=t(`© ${new Date().getFullYear()} 广州明日健康科技有限公司`,`© ${new Date().getFullYear()} Guangzhou Mingri Health Technology Co., Ltd.`,`© ${new Date().getFullYear()} Guangzhou Mingri Health Technology Co., Ltd.`);document.querySelector('.footer-row .brand')?.setAttribute('translate','no')},[language])
  const displayProducts=language==='zh'?products:products.map((p,i)=>({...p,title:localizedProductCopy[language][i][0],desc:localizedProductCopy[language][i][1],tags:localizedProductCopy[language][i][2]}))
  const serviceTranslations = language === 'en'
    ? [['Formula & product development','Formulation, dosage form, sampling and product realization built around audience, channel and price point.'],['OEM / ODM manufacturing','Own manufacturing for proven formulas, custom development, private label and packaging.'],['Own brand & ready solutions','Brand operating experience translated into market-ready products, packaging and proven solutions.'],['Trade & global delivery','Coordinated labels, documentation, packaging and delivery for reliable cross-border execution.']]
    : language === 'ru'
      ? [['Разработка рецептур','Рецептура, форма продукта, образцы и запуск с учетом аудитории, канала и цены.'],['OEM / ODM производство','Собственное производство, разработка под заказ, private label и упаковка.'],['Собственный бренд','Опыт собственного бренда превращен в готовые продукты, упаковку и решения.'],['Торговля и поставки','Маркировка, документы, упаковка и надежная международная поставка.']]
      : null
  const displayServices = serviceData.map((item,index)=>({...item,href:servicePath(index,language),...(serviceTranslations?{title:serviceTranslations[index][0],text:serviceTranslations[index][1]}:{})}))
  const navItems=[
    {label:t('公司与工厂','Company & factory','Компания'),bgColor:'#dde3e2',textColor:'#26343a',links:[{label:t('公司介绍','About us','О компании'),href:corePath('about',language)},{label:t('质量与治理','Quality','Качество'),href:corePath('quality',language)}]},
    {label:t('产品与服务','Products & services','Продукты'),bgColor:'#cbd2d1',textColor:'#182126',links:[{label:t('合作能力','Capabilities','Возможности'),href:corePath('services',language)},{label:t('产品剂型','Product formats','Формы'),href:corePath('products',language)},{label:t('行业应用','Industries','Отрасли'),href:corePath('industries',language)}]},
    {label:t('合作流程','Cooperation','Сотрудничество'),bgColor:'#e4e7e4',textColor:'#283236',links:[{label:'OEM / ODM',href:'#process'},{label:t('常见问题','FAQ','Вопросы'),href:corePath('faq',language)},{label:t('联系我们','Contact','Контакты'),href:corePath('contact',language)},{label:t('隐私政策','Privacy policy','Конфиденциальность'),href:corePath('privacy',language)}]},
  ]

  return <main id="main-content">
    <section className="hero" id="home">
      <div className="hero-bg" aria-hidden="true">
        <GlobalDeliveryMap language={language}/>
        <div className="hero-map-shade"/>
      </div>
      <CardNav items={navItems} language={language} onLanguageChange={changeLanguage} contactHref={corePath('contact',language)} ctaLabel={t('联系合作','Work with us','Сотрудничество')}/>
      <InquiryForm open={inquiryOpen} onClose={()=>setInquiryOpen(false)} language={language}/>
      <div className="hero-content shell">
        <div className="eyebrow"><span/>FORMULA · MANUFACTURING · GLOBAL DELIVERY</div>
        <h1>{t('从配方研发到','From formula to','От рецептуры до')}<br/><span>{t('规模制造。','trusted manufacturing.','надежного производства.')}</span></h1>
        <p>{t('集营养健康产品研发、生产、品牌运营与国际贸易于一体，为合作伙伴提供自有配方、OEM、ODM、贴牌及供应链服务。','An integrated partner for nutrition product development, manufacturing, own-brand operations and international trade.','Единый партнер по разработке, производству, брендингу и международной торговле продуктами для здоровья.')}</p>
        <p className="homepage-entity">{t('MINGRI HEALTH 是一家位于中国的营养健康产品制造合作伙伴，为海外市场提供 OEM、ODM、贴牌及定制产品开发服务。','MINGRI HEALTH is a China-based nutrition and health product manufacturing partner supporting OEM, ODM, Private Label and custom product development for overseas markets.','MINGRI HEALTH — китайский производственный партнер в сфере питания и здоровья, поддерживающий OEM, ODM, Private Label и индивидуальную разработку продуктов для зарубежных рынков.')}</p>
        <div className="hero-actions"><a className="primary" href={corePath('contact',language)}>{t('发起项目','Start a project','Начать проект')} <MoveRight size={18}/></a><a className="text-link" href={corePath('products',language)}>{t('查看产品剂型','Explore product formats','Формы продуктов')} <ArrowUpRight size={18}/></a></div>
      </div>
      <div className="hero-bottom shell"><span>HEALTH PRODUCTS, BUILT WITH EVIDENCE</span><SocialLinks location="hero" language={language}/></div>
    </section>

    <section className="proof-strip"><div className="shell proof-grid">
      {proofData.map(([Icon,labels,en])=><div key={en}><Icon size={18}/><span>{labels[language==='zh'?0:language==='en'?1:2]}<small>{en}</small></span></div>)}
    </div></section>

    <section className="about section shell" id="about">
      <div className="section-index">01 / COMPANY & FACTORY</div>
      <div className="about-grid company-grid">
        <div className="portrait-card factory-card"><BorderGlow className="portrait-glow" edgeSensitivity={22} glowColor="82 106 115" backgroundColor="#dde3e2" borderRadius={18} glowRadius={28} glowIntensity={0.48} coneSpread={22} fillOpacity={0.1} colors={['#6f8b95','#9cc4cc','#d4dcda']}><div className="portrait-visual factory-visual"><img src="/factory-production-line.jpg" alt={t('现代化营养健康产品生产车间与自动化设备','Modern nutrition manufacturing workshop and automated production equipment','Современный производственный цех и автоматизированное оборудование')} width="2000" height="2500" loading="lazy" decoding="async"/><span>RESEARCH · PRODUCTION<br/>QUALITY · DELIVERY</span></div></BorderGlow><div className="status"><i/>INTEGRATED HEALTH MANUFACTURING</div></div>
        <div className="about-copy"><p className="kicker">{t('公司定位','Who we are','Кто мы')} / WHO WE ARE</p><h2>{t('不只生产产品，','More than manufacturing,','Больше, чем производство —')}<br/><span>{t('更理解产品如何走向市场。','we understand how products reach markets.','мы понимаем путь продукта на рынок.')}</span></h2><p className="lead">{t('我们既是营养健康产品制造商，也是自有品牌运营者与贸易服务伙伴。把研发、生产、包装、品牌和交付放在同一条链路上，为不同阶段的客户提供更清晰、更稳定的合作方式。','We manufacture nutrition products, operate our own brands and support international trade, connecting development, production, packaging, branding and delivery.','Мы производим продукты для здоровья, развиваем собственные бренды и обеспечиваем международные поставки в единой цепочке.')}</p><a className="section-link" href={corePath('about',language)}>{t('了解明日健康','Learn about MINGRI HEALTH','Узнать о MINGRI HEALTH')}<ArrowUpRight size={17}/></a></div>
        <div className="company-principles">{principleData.map((item,i)=><div key={item[1]}><strong>0{i+1}</strong><span>{item[language==='zh'?0:language==='en'?1:2]}</span></div>)}</div>
      </div>
    </section>

    <section className="services section" id="services"><div className="shell">
      <div className="section-index">02 / CAPABILITIES</div>
      <div className="section-head"><div><p className="kicker">{t('核心业务','What we do','Что мы делаем')} / WHAT WE DO</p><h2>{t('从一个产品想法，','From one product idea,','От идеи продукта')}<br/><span>{t('到稳定规模交付。','to reliable scale.','до стабильного производства.')}</span></h2></div><p>{t('根据客户所处阶段，提供成熟方案、定制开发、品牌贴牌或完整供应链合作。','Ready formulas, custom development, private label or an integrated supply chain.','Готовые рецептуры, разработка под заказ, private label или полная цепочка поставок.')}</p></div>
      <div className="service-accordion"><AccordionGallery items={displayServices} defaultIndex={1} height={520} gap={12} expandRatio={0.56} duration={0.68} ease="power3.out" tilt={6} trigger="hover" ariaLabel={t('核心能力','Core capabilities','Ключевые возможности')}/></div>
      <div className="section-action"><a className="section-link" href={corePath('services',language)}>{t('查看全部核心业务','View all services','Все услуги')}<ArrowUpRight size={17}/></a></div>
    </div></section>

    <section className="products section" id="products"><div className="shell">
      <div className="section-index">03 / PRODUCT FORMATS</div>
      <div className="section-head"><div><p className="kicker">{t('产品剂型','Product formats','Формы продуктов')} / PRODUCT FORMATS</p><h2>{t('成熟剂型能力，','Proven formats,','Проверенные формы,')}<br/><span>{t('支持灵活定制。','built for customization.','готовые к адаптации.')}</span></h2></div><p>{t('从配方、口感与规格，到包装形式和市场定位，围绕真实销售场景推进产品落地。','Formula, taste, specification and packaging developed around real market needs.','Рецептура, вкус, спецификация и упаковка под реальные потребности рынка.')}</p></div>
      <MagicBento className="product-grid" enableStars enableSpotlight enableBorderGlow enableTilt enableMagnetism clickEffect spotlightRadius={280} particleCount={7} glowColor="143, 198, 209">{displayProducts.slice(0,6).map(p=>{const photo=productPhotos[p.shape];const formatIndex=productFormats.findIndex(item=>item.shape===p.shape);const href=formatIndex>=0?productPath(formatIndex,language):'/products?format='+p.shape;return <a href={href} key={p.id} className="product-tile" aria-label={t('查看','View','Смотреть')+' '+p.title}><div className="product-tile__visual" style={{'--dose-bg':p.bg}}>{photo?<img className="product-format-photo" src={photo.src} alt={t(...photo.alt)} width="1200" height="1200" loading="lazy" decoding="async"/>:<div className={'dose-object dose-'+p.shape} data-mark={'N°'+p.id}><b>MINGRI</b><small>{p.en}</small></div>}</div><div className="product-tile__copy"><span>N° {p.id} · {p.en}</span><h3>{p.title}</h3><p>{p.desc}</p><div>{p.tags.map(tag=><small key={tag}>{tag}</small>)}</div><span className="product-tile__action">{formatIndex>=0?t('查看剂型详情','View format','Подробнее'):t('浏览产品目录','Browse catalog','Смотреть каталог')}<ArrowUpRight size={15}/></span></div></a>})}</MagicBento>
      <div className="more-formats"><span>{t('更多可合作剂型','More available formats','Другие формы')}</span>{displayProducts.slice(6).map(p=><a key={p.id} href={corePath('products',language)+'?format='+p.shape}><strong>{p.title}<small>{p.en}</small></strong></a>)}</div>
    </div></section>

    <section className="process section shell" id="process">
      <div className="section-index">04 / OEM & ODM PROCESS</div>
      <div className="section-head"><div><p className="kicker">OEM / ODM</p><h2>{t('每一步清晰，','A clear process,','Понятный процесс,')}<br/><span>{t('合作才更确定。','from brief to delivery.','от задачи до поставки.')}</span></h2></div><p>{t('根据项目复杂度调整流程，以阶段确认减少返工与信息损耗。','A staged process that reduces rework and keeps decisions aligned.','Поэтапный процесс снижает переделки и сохраняет согласованность решений.')}</p></div>
      <ol className="process-list">{processData.map(([title,text],i)=><li key={title[1]}><span>0{i+1}</span><div><h3>{t(...title)}</h3><p>{t(...text)}</p></div><ArrowDownRight size={20}/></li>)}</ol>
    </section>

    <section className="quality section" id="quality"><div className="shell">
      <div className="section-index">05 / QUALITY SYSTEM</div>
      <div className="quality-layout"><div><p className="kicker">{t('质量体系','Quality system','Система качества')}</p><h2>{t('信赖不是一句口号，','Trust needs evidence,','Доверие требует доказательств,')}<br/><span>{t('而是可追溯的过程。','but a traceable process.','а процесс — прослеживаемости.')}</span></h2><p className="quality-intro">{t('质量信息建立在生产记录、检测结果与有效认证之上。具体认证范围和有效状态，以对应证书原件及最新审核结果为准。','Quality is supported by production records, testing and valid certifications. Certification scope and status are subject to the original documents and latest audits.','Качество подтверждается производственными записями, испытаниями и действующими сертификатами. Область и статус сертификации определяются оригиналами документов.')}</p></div><div className="quality-list">{qualityData.map(([title,text],i)=><article key={title[1]}><span>Q{i+1}</span><div><h3>{t(...title)}</h3><p>{t(...text)}</p></div><Check size={18}/></article>)}</div></div>
      <div className="certificate-wall"><div className="certificate-wall-head"><div><span>QUALIFICATIONS / CERTIFICATIONS</span><h3>{t('资质与认证','Qualifications & certifications','Квалификация и сертификаты')}</h3></div><p>{t('以真实资质、检测资料与持续审核，为产品合作建立清晰的信任基础。','Real qualifications, testing records and ongoing audits form a clear foundation for cooperation.','Реальные документы, испытания и регулярные аудиты создают основу доверия.')}</p></div><figure><img src="/certificate-wall.webp" alt={t('公司资质认证与荣誉证书展示墙','Company qualification, certification and honor wall','Стена сертификатов, квалификаций и наград компании')} width="1586" height="992" loading="lazy" decoding="async"/><figcaption>{t('认证范围、证书编号及有效期限以证书原件为准。','Certification scope, certificate numbers and validity are subject to the original documents.','Область сертификации, номера и сроки действия определяются оригиналами документов.')}</figcaption></figure><div className="certification-grid" aria-label={t('全球合规与认证体系','Global compliance and certification','Глобальное соответствие и сертификация')}>{certificationData.map(([title,description],index)=><article key={title[1]}><span>{String(index+1).padStart(2,'0')}</span><h4>{t(...title)}</h4><p>{t(...description)}</p></article>)}</div></div>
    </div></section>

    <section className="brand-trade section shell">
      <div className="section-index">06 / BRAND & GLOBAL TRADE</div>
      <div className="dual-story"><article><span>OWN BRAND</span><h2>{t('做自己的品牌，','Building our own brand,','Развивая собственный бренд,')}<br/><em>{t('更理解品牌客户。','helps us understand yours.','мы лучше понимаем ваш.')}</em></h2><p>{t('从配方选择、包装表达，到市场反馈和产品迭代，自有品牌让我们的制造建议更接近真实商业环境。','From formula selection and packaging to market feedback and iteration, our own-brand experience keeps manufacturing advice grounded in commercial reality.','Опыт собственного бренда — от рецептуры и упаковки до обратной связи и развития — делает наши производственные рекомендации практичными.')}</p></article><article><span>GLOBAL TRADE</span><h2>{t('让产品稳定生产，','Reliable manufacturing,','Стабильное производство,')}<br/><em>{t('也稳定抵达。','and reliable arrival.','и надежная поставка.')}</em></h2><p>{t('围绕目标市场协同产品资料、标签、包材与交付节点，让跨境合作从样品顺利进入批量。','We coordinate documents, labels, packaging and delivery milestones so cross-border projects move smoothly from samples to volume.','Мы согласуем документы, маркировку, упаковку и этапы поставки, чтобы проект уверенно перешел от образцов к серии.')}</p></article></div>
    </section>

    <section className="homepage-faq section shell" id="homepage-faq">
      <div className="section-index">07 / {t('常见问题','FREQUENTLY ASKED QUESTIONS','ЧАСТО ЗАДАВАЕМЫЕ ВОПРОСЫ')}</div>
      <div className="homepage-faq-layout"><div className="homepage-faq-intro"><p className="kicker">{t('项目常见问题','PROJECT FAQ','ВОПРОСЫ О ПРОЕКТАХ')}</p><h2>{t('常见','Frequently asked','Часто задаваемые')}<br/><span>{t('问题。','questions.','вопросы.')}</span></h2><p>{t('关于定制产品研发、贴牌项目、OEM/ODM 制造、打样与生产的常见问题解答。','Clear answers to common questions about custom product development, private label projects, OEM/ODM manufacturing, sampling and production.','Ответы на частые вопросы об индивидуальной разработке продуктов, проектах Private Label, OEM/ODM-производстве, образцах и серийном выпуске.')}</p></div><div className="homepage-faq-list">{homepageFaqs[language].map(([question,answer],index)=><details key={question} open={index===0}><summary><span>{String(index+1).padStart(2,'0')}</span>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}<a className="homepage-faq-all" href={corePath('faq',language)}>{t('查看全部常见问题 →','View all FAQs →','Все вопросы и ответы →')}</a></div></div>
    </section>
    <footer className="contact" id="contact"><div className="contact-bg" aria-hidden="true"><img src="/factory-exterior-contact.webp" alt=""/><div className="contact-photo-overlay"/><div className="contact-ambient"/></div><div className="shell contact-inner"><div className="section-index">08 / START A PROJECT</div><div className="contact-main"><p className="kicker">{t('发起合作','Start a project','Начать проект')} / START A PROJECT</p><h2>{t('告诉我们你的市场、','Tell us your market,','Расскажите о рынке,')}<br/><span>{t('产品方向与预计数量。','product direction and expected volume.','продукте и планируемом объеме.')}</span></h2><p className="contact-note">{t('我们将根据需求梳理适合的配方、剂型与合作路径。欢迎通过项目表单或邮箱联系我们。','We will map the right formula, dosage form and cooperation route for your project. Contact us through the project form or by email.','Мы предложим подходящую рецептуру, форму продукта и модель сотрудничества. Отправьте запрос через форму или по электронной почте.')}</p><div className="contact-actions"><a className="contact-button contact-button--primary" href={corePath('contact',language)}>{t('发起项目','Start a project','Начать проект')}<ArrowUpRight size={22}/></a><a className="contact-button" href="mailto:mrjk168@outlook.com">{t('发送邮件','Email us','Написать письмо')}<ArrowUpRight size={22}/></a></div></div><div className="contact-lower"><FooterCertificationMarks/><div className="contact-social"><SocialLinks location="footer" language={language}/></div></div><div className="footer-row"><div className="brand light"><span className="brand-mark">M</span><span>MINGRI HEALTH<small>NUTRACEUTICAL MANUFACTURING</small></span></div><div><p>{t('微信 / 电话','WECHAT / PHONE','WECHAT / ТЕЛЕФОН')}</p><a href="tel:+8618024502228">+86 180 2450 2228</a></div><div><p>{t('所在地','LOCATION','РАСПОЛОЖЕНИЕ')}</p><span>{t('中国 · 全球服务','CHINA · GLOBAL SERVICE','КИТАЙ · ГЛОБАЛЬНЫЙ СЕРВИС')}</span></div><div className="copyright">© {new Date().getFullYear()} Guangzhou Mingri Health Technology Co., Ltd.</div></div></div></footer>
  </main>
}

function AccessibilityBoundary({children}){
  React.useEffect(()=>{
    const sync=()=>document.querySelectorAll('svg:not([aria-label])').forEach(icon=>icon.setAttribute('aria-hidden','true'))
    sync()
    const observer=new MutationObserver(sync)
    observer.observe(document.body,{childList:true,subtree:true})
    return()=>observer.disconnect()
  },[])
  React.useEffect(()=>{
    const trackContact=event=>{
      const link=event.target.closest?.('a[href]')
      if(!link)return
      const href=link.getAttribute('href')||''
      const channel=href.startsWith('mailto:')?'email':href.startsWith('tel:')?'phone':href.includes('wa.me')?'whatsapp':null
      if(!channel)return
      const detail={event:'contact_click',channel,page:window.location.pathname}
      window.dataLayer?.push(detail)
      window.dispatchEvent(new CustomEvent('mingri:analytics',{detail}))
    }
    document.addEventListener('click',trackContact)
    return()=>document.removeEventListener('click',trackContact)
  },[])
  return children
}

export function SiteRoot({pathname='/'}){
  const pagePath=pathname.replace(/\/+$/,'')||'/'
  const coreRoute=matchCorePage(pathname)
  const isProductCatalog=pagePath.endsWith('/products')||pagePath.endsWith('/products.html')
  const isBusinessServices=pagePath.endsWith('/services')||pagePath.endsWith('/services.html')
  const isPrivacyPolicy=pagePath.endsWith('/privacy')||pagePath.endsWith('/privacy.html')
  const isAboutPage=pagePath.endsWith('/about')||pagePath.endsWith('/about.html')
  const isContactPage=pagePath.endsWith('/contact')||pagePath.endsWith('/contact.html')
  const serviceRoute=matchService(pagePath)
  const productFormatRoute=matchProductFormat(pagePath)
  const blogRoute=matchBlog(pagePath)
  const corePage=coreRoute?.page==='about'?<AboutPage initialLanguage={coreRoute.language}/>:coreRoute?.page==='contact'?<ContactPage initialLanguage={coreRoute.language}/>:coreRoute?.page==='privacy'?<PrivacyPolicy initialLanguage={coreRoute.language}/>:coreRoute?.page==='services'?<BusinessServices initialLanguage={coreRoute.language}/>:coreRoute?.page==='products'?<ProductCatalog products={products} initialLanguage={coreRoute.language}/>:coreRoute?.page==='blog'?<BlogIndex initialLanguage={coreRoute.language}/>:['faq','industries','quality'].includes(coreRoute?.page)?<KnowledgePage page={coreRoute.page} initialLanguage={coreRoute.language}/>:coreRoute?.page==='home'?<App initialLanguage={coreRoute.language}/>:null
  const notFoundLanguage=pagePath.startsWith('/zh/')?'zh':pagePath.startsWith('/ru/')?'ru':'en'
  const rootPage=serviceRoute?<ServiceDetail {...serviceRoute}/>:productFormatRoute?<ProductFormatPage {...productFormatRoute}/>:blogRoute?.slug?<BlogArticle index={blogRoute.index} language={blogRoute.language}/>:corePage?corePage:isProductCatalog?<ProductCatalog products={products}/>:isBusinessServices?<BusinessServices/>:isPrivacyPolicy?<PrivacyPolicy/>:isAboutPage?<AboutPage/>:isContactPage?<ContactPage/>:<NotFoundPage language={notFoundLanguage}/>
  return <React.StrictMode><AccessibilityBoundary><EntranceMotion/>{rootPage}</AccessibilityBoundary></React.StrictMode>
}

if(typeof document!=='undefined'){
  const rootElement=document.getElementById('root')
  const app=<SiteRoot pathname={window.location.pathname}/>
  rootElement.hasChildNodes()?hydrateRoot(rootElement,app):createRoot(rootElement).render(app)
}
