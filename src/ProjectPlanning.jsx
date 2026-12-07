import React from 'react'
import { projectSections, projectLinks, formatLinks } from './keywordPageContent.js'
import './ProjectPlanning.css'

export default function ProjectPlanning({path, language}) {
  if(language!=='en')return null
  const sections=projectSections[path]||[]
  const links=projectLinks.filter(([,href])=>href!==path)
  const showFormats=['/services/private-label-supplements','/services/custom-formula-supplements'].includes(path)
  const caseLinks={
    '/services/custom-formula-supplements':['Custom Formula Development: Two Overseas Project Cases','/blog/custom-formula-dietary-supplements-china-overseas-development-cases'],
    '/services/health-supplement-manufacturer':['A UK Fish Oil Project: Planning Future Orders','/blog/uk-fish-oil-project-health-supplement-manufacturer-future-orders'],
    '/services/private-label-supplements':['Multi-Format Supplement Development for a Saudi Pharmacy Distributor','/blog/saudi-pharmacy-distributor-multi-format-supplement-development'],
  }
  const caseLink=caseLinks[path]
  return <div className="project-planning">
    {sections.map(([title,body])=><section className="project-planning-section" key={title}><h2>{title}</h2><p>{body}</p></section>)}
    {showFormats&&<section className="project-planning-section"><h2>{path.includes('private-label')?'Available Private Label Supplement Formats':'Supplement Dosage Form Selection'}</h2><p>Compare product formats against the formula, intended serving and packaging brief. Availability and development requirements are confirmed for each project.</p><div className="project-planning-links">{formatLinks.map(([label,href])=><a key={href} href={href}>{label}<span aria-hidden="true">↗</span></a>)}</div></section>}
    {caseLink&&<section className="project-planning-section"><h2>Project Experience and Buyer Considerations</h2><p>Read the project context, sampling decisions and limits of the documented cooperation scope.</p><div className="project-planning-links"><a href={caseLink[1]}>{caseLink[0]}<span aria-hidden="true">↗</span></a></div></section>}
    <nav className="project-planning-links" aria-label="Manufacturing services and quality resources">{links.map(([label,href])=><a key={href} href={href}>{label}<span aria-hidden="true">↗</span></a>)}</nav>
  </div>
}
