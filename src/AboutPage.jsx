import { servicePath } from './serviceRoutes'
import Breadcrumbs from './Breadcrumbs'
import SiteHeader from './SiteHeader'
import React from 'react'
import { ArrowLeft, ArrowUpRight, Check, Factory, FlaskConical, Globe2, PackageCheck } from 'lucide-react'
import './BusinessServices.css'
import './AboutPage.css'
import { coreLanguageLinks, corePath } from './coreRoutes'

const copy={
  en:{
    back:'Back home',eyebrow:'ABOUT MINGRI HEALTH',title:<>Built around the<br/><span>whole product journey.</span></>,intro:'Guangzhou Mingri Health Technology Co., Ltd. brings product development, manufacturing, own-brand experience and international delivery into one operating system.',
    identity:'Company profile',identityTitle:<>One partner from<br/><span>brief to delivery.</span></>,identityBody:'We work with nutrition and wellness businesses that need more than a production quotation. Our role is to connect the formula, dosage form, specification, packaging, manufacturing records and delivery requirements around one project.',
    facts:[['LEGAL NAME','Guangzhou Mingri Health Technology Co., Ltd.'],['BUSINESS FOCUS','Nutraceutical development, manufacturing coordination and cross-border project support'],['COOPERATION','OEM · ODM · PRIVATE LABEL'],['SERVICE REACH','China · Global service']],
    model:'How we work',modelTitle:<>Four capabilities,<br/><span>one connected route.</span></>,modelIntro:'Each project starts from its market, product direction and expected volume. The scope is then confirmed stage by stage.',
    capabilities:[['01','Product development','Turn audience, format and commercial requirements into a manufacturable direction.'],['02','Manufacturing coordination','Coordinate ingredients, packaging, sampling, production and quality records.'],['03','Ready solutions','Apply own-brand operating experience to product selection and packaging decisions.'],['04','Global delivery','Align labels, documents, packaging and delivery milestones for the target market.']],
    evidence:'Quality evidence',evidenceTitle:<>Trust is documented,<br/><span>not assumed.</span></>,evidenceBody:'Quality information is supported by production records, testing and valid qualification documents. Certification scope, numbers and validity remain subject to the original documents and latest audits.',
    evidencePoints:['Ingredient and supplier controls','Production-process records','Testing and retained samples','Batch and delivery traceability'],
    cta:'START A PROJECT',ctaTitle:<>Tell us where your<br/><span>product starts.</span></>,ctaBody:'Share the target market, dosage form and expected volume. We will help map the appropriate cooperation route.',ctaButton:'Discuss a project'
  },
  zh:{
    back:'返回首页',eyebrow:'关于明日健康',title:<>围绕产品完整旅程，<br/><span>建立协作能力。</span></>,intro:'广州明日健康科技有限公司将产品研发、生产制造、自有品牌经验与国际交付连接在同一套业务体系中。',
    identity:'公司介绍',identityTitle:<>从项目需求，<br/><span>到产品稳定交付。</span></>,identityBody:'我们服务需要的不只是生产报价，而是完整产品落地能力的营养健康企业。围绕同一个项目，协同配方、剂型、规格、包装、生产资料与交付要求。',
    facts:[['公司名称','广州明日健康科技有限公司'],['业务方向','营养健康产品研发、制造协同与跨境项目支持'],['合作模式','OEM · ODM · 品牌贴牌'],['服务范围','中国 · 全球服务']],
    model:'合作方式',modelTitle:<>四项核心能力，<br/><span>连接一条落地路径。</span></>,modelIntro:'每个项目从目标市场、产品方向和预计数量开始，再按阶段确认具体合作范围。',
    capabilities:[['01','产品研发','将目标人群、剂型和商业要求转化为可生产的产品方向。'],['02','制造协同','协同原料、包材、打样、生产与质量记录。'],['03','成熟方案','将自有品牌运营经验用于选品和包装决策。'],['04','全球交付','围绕目标市场协调标签、资料、包装和交付节点。']],
    evidence:'质量依据',evidenceTitle:<>信任来自记录，<br/><span>而不是口号。</span></>,evidenceBody:'质量信息以生产记录、检测结果及有效资质文件为基础。认证范围、编号与有效期，以证书原件和最新审核结果为准。',
    evidencePoints:['原料与供应商管理','生产过程记录','检测与留样','批次及交付追溯'],
    cta:'发起合作',ctaTitle:<>告诉我们，<br/><span>你的产品从哪里开始。</span></>,ctaBody:'提供目标市场、剂型和预计数量，我们将协助梳理适合的合作路径。',ctaButton:'咨询项目'
  },
  ru:{
    back:'На главную',eyebrow:'О MINGRI HEALTH',title:<>Весь путь продукта<br/><span>в одной системе.</span></>,intro:'Guangzhou Mingri Health Technology Co., Ltd. объединяет разработку, производство, опыт собственного бренда и международную поставку.',
    identity:'О компании',identityTitle:<>Один партнер<br/><span>от задачи до поставки.</span></>,identityBody:'Мы работаем с компаниями в сфере питания и здоровья, которым нужна не только цена производства. В одном проекте мы согласуем рецептуру, форму, спецификацию, упаковку, производственные документы и поставку.',
    facts:[['ЮРИДИЧЕСКОЕ НАЗВАНИЕ','Guangzhou Mingri Health Technology Co., Ltd.'],['НАПРАВЛЕНИЕ','Разработка нутрицевтиков, координация производства и сопровождение трансграничных проектов'],['СОТРУДНИЧЕСТВО','OEM · ODM · PRIVATE LABEL'],['ГЕОГРАФИЯ','Китай · глобальный сервис']],
    model:'Как мы работаем',modelTitle:<>Четыре компетенции,<br/><span>единый маршрут.</span></>,modelIntro:'Проект начинается с рынка, направления продукта и объема. Затем мы поэтапно подтверждаем объем работ.',
    capabilities:[['01','Разработка продукта','Переводим требования к аудитории, форме и рынку в производимое решение.'],['02','Координация производства','Согласуем сырье, упаковку, образцы, производство и записи качества.'],['03','Готовые решения','Используем опыт собственного бренда при выборе продукта и упаковки.'],['04','Глобальная поставка','Согласуем маркировку, документы, упаковку и сроки для целевого рынка.']],
    evidence:'Подтверждение качества',evidenceTitle:<>Доверие основано<br/><span>на документах.</span></>,evidenceBody:'Информация о качестве подтверждается производственными записями, испытаниями и действующими документами. Область, номера и сроки сертификации определяются оригиналами и последними аудитами.',
    evidencePoints:['Контроль сырья и поставщиков','Записи производственного процесса','Испытания и контрольные образцы','Прослеживаемость партий и поставок'],
    cta:'НАЧАТЬ ПРОЕКТ',ctaTitle:<>Расскажите, с чего<br/><span>начинается ваш продукт.</span></>,ctaBody:'Укажите рынок, форму продукта и планируемый объем — мы предложим подходящий путь сотрудничества.',ctaButton:'Обсудить проект'
  }
}

const capabilityIcons=[FlaskConical,Factory,PackageCheck,Globe2]

export default function AboutPage({initialLanguage='en'}){
  const [language]=React.useState(initialLanguage)
  const text=copy[language]||copy.en
  React.useEffect(()=>{localStorage.setItem('nova-language',language)},[language])
  React.useEffect(()=>{document.documentElement.lang=language==='zh'?'zh-CN':language;document.title=language==='zh'?'关于我们 — MINGRI HEALTH':language==='ru'?'О компании — MINGRI HEALTH':'About us — MINGRI HEALTH'},[language])

  return <main className="about-page" id="main-content">
    <SiteHeader language={language} languageLinks={coreLanguageLinks('about')} active="about"/>
    <Breadcrumbs page="about" language={language}/>

    <section className="about-page-hero shell"><div className="section-index">ABOUT / MINGRI HEALTH</div><div className="about-page-hero__grid"><div><p className="kicker">{text.eyebrow}</p><h1>{text.title}</h1></div><p>{text.intro}</p></div></section>

    <section className="about-page-profile shell"><figure><img src="/factory-production-line.jpg" alt={language==='zh'?'营养健康产品生产车间与自动化生产设备':language==='ru'?'Производственный цех и автоматизированное оборудование':'Nutrition manufacturing workshop and automated production equipment'} width="2000" height="2500"/><figcaption>RESEARCH · PRODUCTION · QUALITY · DELIVERY</figcaption></figure><div className="about-page-profile__copy"><p className="kicker">{text.identity}</p><h2>{text.identityTitle}</h2><p>{text.identityBody}</p><dl>{text.facts.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}<div><dt>{language==='zh'?'外部企业主页':language==='ru'?'ПРОФИЛИ КОМПАНИИ':'EXTERNAL PROFILES'}</dt><dd className="about-external-profiles"><a href="https://www.linkedin.com/company/guangzhou-mingri-health-technology-co-ltd" target="_blank" rel="noopener noreferrer">LinkedIn<ArrowUpRight size={14} aria-hidden="true"/></a><a href="https://www.made-in-china.com/showroom/fe68332c84d12a86" target="_blank" rel="noopener noreferrer">Made-in-China Supplier Profile<ArrowUpRight size={14} aria-hidden="true"/></a></dd></div></dl></div></section>

    <section className="about-page-model"><div className="shell"><div className="section-index">02 / OPERATING MODEL</div><div className="about-page-section-head"><div><p className="kicker">{text.model}</p><h2>{text.modelTitle}</h2></div><p>{text.modelIntro}</p></div><div className="about-capabilities">{text.capabilities.map(([no,title,body],index)=>{const Icon=capabilityIcons[index];return <article key={no}><div><span>{no}</span><Icon size={25}/></div><h3>{title}</h3><p>{body}</p><a href={servicePath(index,language)}>{language==='zh'?'查看业务':language==='ru'?'Подробнее':'View capability'}<ArrowUpRight size={16}/></a></article>})}</div></div></section>

    <section className="about-page-evidence shell"><div className="section-index">03 / QUALITY EVIDENCE</div><div className="about-page-evidence__grid"><div><p className="kicker">{text.evidence}</p><h2>{text.evidenceTitle}</h2><p>{text.evidenceBody}</p><ul>{text.evidencePoints.map(item=><li key={item}><Check size={16}/>{item}</li>)}</ul></div><figure><img src="/certificate-wall.webp" alt={language==='zh'?'公司资质认证与荣誉证书展示墙':language==='ru'?'Стена сертификатов и квалификационных документов компании':'Company certification and qualification wall'} width="1586" height="992" loading="lazy" decoding="async"/><figcaption>{language==='zh'?'具体认证范围与有效状态以证书原件为准。':language==='ru'?'Область и статус определяются оригиналами документов.':'Certification scope and status are subject to the original documents.'}</figcaption></figure></div></section>

    <footer className="about-page-cta"><div className="shell"><p>{text.cta}</p><div><h2>{text.ctaTitle}</h2><div><p>{text.ctaBody}</p><a className="about-page-cta__link" href={corePath('contact',language)}>{text.ctaButton}<ArrowUpRight size={18}/></a></div></div><nav aria-label="Related pages"><a href={corePath('contact',language)}>{language==='zh'?'联系我们':language==='ru'?'Контакты':'Contact'}</a><a href={corePath('services',language)}>{language==='zh'?'核心业务':language==='ru'?'Услуги':'Capabilities'}</a><a href={corePath('products',language)}>{language==='zh'?'产品剂型':language==='ru'?'Продукты':'Product formats'}</a><a href={corePath('privacy',language)}>{language==='zh'?'隐私政策':language==='ru'?'Конфиденциальность':'Privacy policy'}</a></nav></div></footer>
  </main>
}
