import React from 'react'
import { Check } from 'lucide-react'
import { oemWorkflow } from './oemWorkflowData'
import './OemWorkflow.css'

export default function OemWorkflow({language='en'}){
  const t=values=>values[language==='zh'?0:language==='ru'?2:1]
  return <section className="oem-workflow" aria-labelledby="oem-workflow-title">
    <header className="oem-workflow__head"><p className="kicker">OEM / ODM</p><h2 id="oem-workflow-title">{t(oemWorkflow.heading)}</h2><p>{t(oemWorkflow.intro)}</p></header>
    <ol className="oem-workflow__steps">{oemWorkflow.stages.map((stage,index)=><li key={stage.title[1]}><span className="oem-workflow__number" aria-hidden="true">{String(index+1).padStart(2,'0')}</span><div><h3>{t(stage.title)}</h3><p>{t(stage.body)}</p></div></li>)}</ol>
    <section className="oem-gates" aria-labelledby="oem-gates-title"><div className="oem-gates__heading"><Check size={20} aria-hidden="true"/><h3 id="oem-gates-title">{t(oemWorkflow.gatesHeading)}</h3></div><ol>{oemWorkflow.gates.map((gate,index)=><li key={gate.title[1]}><span className="oem-gates__number">G{index+1}</span><div><h4>{t(gate.title)}</h4><p>{t(gate.body)}</p></div></li>)}</ol></section>
  </section>
}
