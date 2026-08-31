import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ArrowUpRight } from 'lucide-react'
import './CardNav.css'

export default function CardNav({ items, language = 'en', onLanguageChange, onContactClick, ctaLabel = 'Work with us', ease = 'power3.out' }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const navRef = useRef(null)
  const cardsRef = useRef([])
  const timelineRef = useRef(null)

  const expandedHeight = () => matchMedia('(max-width: 768px)').matches ? 430 : 282

  useLayoutEffect(() => {
    const nav = navRef.current
    gsap.set(nav, { height: 68, overflow: 'hidden' })
    gsap.set(cardsRef.current, { y: 44, opacity: 0 })
    const timeline = gsap.timeline({
      paused: true,
      onReverseComplete: () => setOpen(false),
    })
      .to(nav, { height: expandedHeight, duration: .34, ease })
      .to(cardsRef.current, { y: 0, opacity: 1, duration: .24, ease, stagger: .025 }, '<.04')
    timelineRef.current = timeline
    const resize = () => gsap.set(nav, { height: nav.classList.contains('open') ? expandedHeight() : 68 })
    addEventListener('resize', resize)
    return () => { timeline.kill();removeEventListener('resize', resize) }
  }, [ease])

  const toggle = () => {
    if (open) {
      timelineRef.current?.reverse()
    } else {
      setOpen(true)
      timelineRef.current?.play(0)
    }
  }

  const close = () => {
    if (!open) return
    timelineRef.current?.reverse()
  }

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 48)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLabel = language === 'zh' ? '主导航' : language === 'ru' ? 'Основная навигация' : 'Main navigation'
  const menuLabel = open
    ? language === 'zh' ? '关闭导航' : language === 'ru' ? 'Закрыть меню' : 'Close navigation'
    : language === 'zh' ? '打开导航' : language === 'ru' ? 'Открыть меню' : 'Open navigation'
  const mobileCtaLabel = language === 'zh' ? '咨询' : language === 'ru' ? 'Запрос' : 'Inquiry'

  return <div className={`card-nav-container${scrolled ? ' is-scrolled' : ''}`}>
    <nav ref={navRef} className={`card-nav${open ? ' open' : ''}`} aria-label={navLabel}>
      <div className="card-nav-top">
        <button className={`hamburger-menu${open ? ' open' : ''}`} onClick={toggle} aria-label={menuLabel} aria-expanded={open}><span/><span/></button>
        <a className="card-nav-brand" href="#home" onClick={close} translate="no"><span className="card-nav-mark">M</span><span>MINGRI HEALTH<small>NUTRACEUTICAL MANUFACTURING</small></span></a>
        <a className="card-nav-mobile-cta" href="#contact" onClick={event=>{close();onContactClick?.(event)}}>{mobileCtaLabel}<ArrowUpRight size={14} aria-hidden="true"/></a>
        <div className="card-nav-actions"><div className="language-switch" role="group" aria-label="Language">{['zh','en','ru'].map(code => <button key={code} aria-label={{zh:'中文',en:'English',ru:'Русский'}[code]} className={language === code ? 'active' : ''} onClick={() => onLanguageChange?.(code)}>{code === 'zh' ? '中' : code.toUpperCase()}</button>)}</div><a className="card-nav-cta" href="#contact" onClick={event=>{close();onContactClick?.(event)}}>{ctaLabel} <ArrowUpRight size={16} aria-hidden="true"/></a></div>
      </div>
      <div className="card-nav-content" aria-hidden={!open}>
        {items.map((item, index) => <section key={index} ref={element => cardsRef.current[index] = element} className="nav-card" style={{ background:item.bgColor, color:item.textColor }}>
          <div className="nav-card-head"><span>0{index + 1}</span><h3>{item.label}</h3></div>
          <div className="nav-card-links">{item.links.map(link => <a key={link.href} href={link.href} onClick={close}><ArrowUpRight size={14}/>{link.label}</a>)}</div>
        </section>)}
      </div>
    </nav>
  </div>
}
