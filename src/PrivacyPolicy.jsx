import React from 'react'
import { ArrowLeft } from 'lucide-react'
import './PrivacyPolicy.css'

const sections=[
  ['Information we collect','When you submit a project inquiry, we may receive your name, email address, phone number, company, role, sales channel, target market, product direction, estimated order volume and any additional information you choose to provide.'],
  ['How we use information','We use inquiry information to understand your request, respond to you, evaluate potential cooperation and maintain relevant business communications. We do not use inquiry information for unrelated automated decision-making.'],
  ['Service providers','Our website is hosted through Cloudflare, and inquiry emails may be delivered through Resend. These providers may process limited technical or inquiry data to provide their services under their own security and privacy terms.'],
  ['Retention and security','We retain inquiry information only for as long as reasonably needed for communication, cooperation records and applicable business or legal requirements. We use reasonable safeguards, but no internet transmission or storage method is completely secure.'],
  ['Your choices','You may ask us to access, correct or delete information you submitted, subject to applicable requirements and legitimate record-keeping needs. You may also choose to contact us directly by email instead of using the website form.'],
  ['Contact','For privacy questions or requests, contact us at mrjk168@outlook.com.'],
]

export default function PrivacyPolicy(){
  React.useEffect(()=>{document.documentElement.lang='en';document.title='Privacy policy — NOVA NUTRA'},[])
  return <main className="privacy-page" id="main-content">
    <header className="privacy-nav shell"><a href="/" translate="no"><span>N</span><b>NOVA NUTRA<small>HEALTH INNOVATION</small></b></a><a href="/"><ArrowLeft size={17} aria-hidden="true"/>Back home</a></header>
    <article className="privacy-content shell">
      <p className="kicker">PRIVACY / NOVA NUTRA</p>
      <h1>Privacy policy</h1>
      <p className="privacy-updated">Last updated: August 28, 2026</p>
      <p className="privacy-intro">This policy explains how information submitted through mingrijiankang.com is handled. By using the inquiry form, you acknowledge the practices described below.</p>
      {sections.map(([title,body])=><section key={title}><h2>{title}</h2><p>{body}</p></section>)}
    </article>
  </main>
}
