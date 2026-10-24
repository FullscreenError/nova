import React from 'react'
import { ArrowUpRight, ArrowDown } from 'lucide-react'
import { customFormula as content } from './customFormulaData'
import { corePath } from './coreRoutes'
import { servicePath } from './serviceRoutes'
import './CustomFormulaModules.css'

export default function CustomFormulaModules({ language = 'en' }) {
  const t = values => values[language === 'zh' ? 0 : language === 'ru' ? 2 : 1]
  return <>
    <section className="formula-development" aria-labelledby="formula-development-title">
      <header className="formula-development__intro">
        <p className="kicker">01 / {t(['开发路径', 'DEVELOPMENT PATH', 'ПУТЬ РАЗРАБОТКИ'])}</p>
        <h2 id="formula-development-title">{t(content.heading)}</h2>
        <p>{t(content.intro)}</p>
        <a className="formula-text-link" href="#formula-formats">{t(content.formatsHeading)}<ArrowDown size={17} aria-hidden="true"/></a>
      </header>
      <ol className="formula-development__steps">{content.stages.map((stage, i) => <li key={stage.title[1]}>
        <span className="formula-development__number" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
        <div><h3>{t(stage.title)}</h3>{stage.paragraphs.map((p, n) => <p key={n}>{t(p)}{i === 6 && <a className="formula-step-link" href={servicePath(1, language)} aria-label={t(content.manufacturing)}><ArrowUpRight size={17} aria-hidden="true"/></a>}</p>)}</div>
      </li>)}</ol>
    </section>
    <section className="formula-formats" id="formula-formats" aria-labelledby="formula-formats-title">
      <header className="formula-formats__head"><div><p className="kicker">02 / {t(['产品形式', 'PRODUCT POSSIBILITIES', 'ФОРМЫ ПРОДУКЦИИ'])}</p><h2 id="formula-formats-title">{t(content.formatsHeading)}</h2></div><p>{t(content.formatsIntro)}</p></header>
      <ul className="formula-formats__grid">{content.formats.map((format, i) => <li key={format.image}>
        <div className="formula-formats__image"><img src={format.image} alt={t(format.name)} width="553" height={i < 3 ? 234 : 223} loading="lazy" decoding="async"/></div>
        <div className="formula-formats__caption"><span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span><h3>{t(format.name)}</h3></div>
      </li>)}</ul>
      <div className="formula-formats__footer"><div>{content.notes.map((p, i) => <p key={i}>{t(p)}</p>)}</div><a className="formula-catalog-link" href={corePath('products', language)}>{t(content.explore)}<ArrowUpRight size={19} aria-hidden="true"/></a></div>
    </section>
    <section className="formula-handoff" aria-labelledby="formula-handoff-title"><div><p className="kicker">{t(['下一阶段', 'THE NEXT STAGE', 'СЛЕДУЮЩИЙ ЭТАП'])}</p><h2 id="formula-handoff-title">{t(content.handoffHeading)}</h2></div><div>{content.handoff.map((p, i) => <p key={i}>{t(p)}</p>)}<a className="formula-text-link" href={servicePath(1, language)}>{t(content.manufacturing)}<ArrowUpRight size={18} aria-hidden="true"/></a></div></section>
  </>
}
