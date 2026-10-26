import React from 'react'
import { ArrowRight, Factory } from 'lucide-react'
import { customFormula as content } from './customFormulaData'
import { servicePath } from './serviceRoutes'
import './CustomFormulaModules.css'

export default function FormulaManufacturing({language='en'}) {
  const t = values => values[language === 'zh' ? 0 : language === 'ru' ? 2 : 1]
  return <section className="formula-manufacturing" aria-labelledby="formula-manufacturing-title">
    <div><h2 id="formula-manufacturing-title">{t(content.handoffHeading)}</h2>
      {content.handoff.map((p,i)=><p key={i}>{t(p)}</p>)}
      <a className="formula-manufacturing__link" href={servicePath(1,language)}><Factory size={30} strokeWidth={1.5} aria-hidden="true"/><span>{t(content.manufacturing)}</span><ArrowRight size={20} aria-hidden="true"/></a>
    </div>
    <img className="formula-manufacturing__image" src="/formula-manufacturing-line.webp" width="1536" height="1024" loading="lazy" decoding="async" alt={t(['营养健康产品瓶装生产线与佩戴头套、口罩的工作人员','Nutrition product bottling line with a worker wearing a hair cover and mask','Линия фасовки продукции и сотрудник в защитной шапочке и маске'])}/>
  </section>
}
