import React from 'react'
import { ArrowUpRight, Plus, Minus } from 'lucide-react'
import { processStages } from './processData'
import { blogPath } from './blogData'
import { servicePath } from './serviceRoutes'
import './ProcessExplorer.css'

export default function ProcessExplorer({language='en'}){
  const [active,setActive]=React.useState(0)
  const t=values=>values[language==='zh'?0:language==='ru'?2:1]
  const buttons=React.useRef([])
  const move=(event,index)=>{
    const next=event.key==='ArrowDown'?(index+1)%processStages.length:event.key==='ArrowUp'?(index+processStages.length-1)%processStages.length:event.key==='Home'?0:event.key==='End'?processStages.length-1:null
    if(next!==null){event.preventDefault();setActive(next);buttons.current[next]?.focus()}
  }
  return <div className="process-explorer">
    <ol className="process-explorer__steps">{processStages.map((stage,index)=>{
      const selected=active===index
      const number=String(index+1).padStart(2,'0')
      return <li key={stage.title[1]}>
        <button ref={element=>{buttons.current[index]=element}} type="button" className={'process-step'+(selected?' is-active':'')} style={{gridRow:index+1}} id={'process-step-'+index} aria-expanded={selected} aria-controls={'process-panel-'+index} onClick={()=>setActive(index)} onKeyDown={event=>move(event,index)}>
          <span className="process-step__number">{number}</span><span className="process-step__text"><strong>{t(stage.title)}</strong><span>{t(stage.summary)}</span></span>{selected?<Minus size={18} aria-hidden="true"/>:<Plus size={18} aria-hidden="true"/>}
        </button>
        <section className="process-detail" id={'process-panel-'+index} aria-labelledby={'process-step-'+index} hidden={!selected}>
          <figure><img src={stage.image} alt="" width="960" height="640" loading="lazy" decoding="async"/><figcaption>{number} / {t(stage.title)}</figcaption></figure>
          <div className="process-detail__copy"><p className="process-detail__eyebrow">{t(['从需求到交付','FROM BRIEF TO DELIVERY','ОТ ЗАДАЧИ ДО ПОСТАВКИ'])} <span>{number} / 06</span></p><h3>{t(stage.title)}</h3><p>{t(stage.body)}</p><dl><div><dt>{t(['共同确认','WE CONFIRM','СОГЛАСУЕМ'])}</dt><dd>{t(stage.confirm)}</dd></div><div><dt>{t(['阶段成果','STAGE OUTCOME','РЕЗУЛЬТАТ ЭТАПА'])}</dt><dd>{t(stage.outcome)}</dd></div></dl><a href={stage.type==='blog'?blogPath(stage.href,stage.href==='prepare-nutraceutical-project-brief'?language:'en'):servicePath(stage.href,language)} hrefLang={stage.type==='blog'&&stage.href!=='prepare-nutraceutical-project-brief'?'en':undefined}>{t(stage.label)}<ArrowUpRight size={18}/></a></div>
        </section>
      </li>
    })}</ol>
  </div>
}
