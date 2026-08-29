import { useCallback, useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ArrowUpRight } from 'lucide-react'
import BorderGlow from './BorderGlow'
import './AccordionGallery.css'

export default function AccordionGallery({
  items,
  defaultIndex = 1,
  height = 510,
  gap = 10,
  expandRatio = .56,
  duration = .65,
  ease = 'power3.out',
  tilt = 5,
  trigger = 'hover',
  ariaLabel = 'Core capabilities',
}) {
  const rootRef = useRef(null)
  const panelRefs = useRef([])
  const visualRefs = useRef([])
  const detailRefs = useRef([])
  const timelineRef = useRef(null)
  const firstRun = useRef(true)
  const [active, setActive] = useState(Math.min(Math.max(defaultIndex, 0), items.length - 1))

  const applyLayout = useCallback(animate => {
    const panels = panelRefs.current
    if (!panels.length) return
    const ratio = Math.min(Math.max(expandRatio, .2), .9)
    const grow = items.length > 1 ? ratio * (items.length - 1) / (1 - ratio) : 1
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    const seconds = animate && !reduced ? duration : 0
    timelineRef.current?.kill()
    const timeline = gsap.timeline()

    panels.forEach((panel, index) => {
      const open = index === active
      const visual = visualRefs.current[index]
      const detail = detailRefs.current[index]
      const rotation = open ? 0 : index < active ? tilt : -tilt
      timeline.to(panel, { flexGrow: open ? grow : 1, rotateY: rotation, duration: seconds, ease }, 0)
      if (visual) timeline.to(visual, { xPercent: open ? 0 : (active - index) * 6, scale: open ? 1 : 1.08, opacity: open ? 1 : .64, duration: seconds, ease }, 0)
      if (detail) timeline.to(detail, { autoAlpha: open ? 1 : 0, x: open ? 0 : -18, duration: seconds * .72, ease }, open ? .08 : 0)
    })
    timelineRef.current = timeline
  }, [active, duration, ease, expandRatio, items.length, tilt])

  useEffect(() => {
    applyLayout(!firstRun.current)
    firstRun.current = false
  }, [applyLayout])

  useEffect(() => () => timelineRef.current?.kill(), [])

  const activate = index => setActive(index)
  const handleKey = (index, event) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault(); activate((index + 1) % items.length)
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault(); activate((index - 1 + items.length) % items.length)
    }
  }

  return <nav ref={rootRef} className="advantage-accordion" style={{ '--aa-gap': `${gap}px`, height }} aria-label={ariaLabel}>
    {items.map((item, index) => {
      const Icon = item.icon
      const open = active === index
      return <a
        key={item.no}
        href={item.href}
        ref={element => panelRefs.current[index] = element}
        className={`aa-panel aa-panel--${index + 1}${open ? ' is-active' : ''}`}
        onMouseEnter={() => trigger === 'hover' && activate(index)}
        onFocus={() => activate(index)}
        onKeyDown={event => handleKey(index, event)}
        aria-expanded={open}
      >
        <BorderGlow className="advantage-glow" edgeSensitivity={20} glowColor="82 106 115" backgroundColor="transparent" borderRadius={0} glowRadius={24} glowIntensity={0.46} coneSpread={21} fillOpacity={0} colors={['#7eaab4','#a9c7cc','#d7dfde']}>
          <div className="aa-panel-content"><div className="aa-visual" ref={element => visualRefs.current[index] = element} aria-hidden="true">
            <div className="aa-orbit aa-orbit-a"/><div className="aa-orbit aa-orbit-b"/><div className="aa-scan"/><Icon size={52}/>
          </div>
          <div className="aa-number">{item.no}</div>
          <div className="aa-vertical-title"><span>{item.title}</span></div>
          <div className="aa-detail" ref={element => detailRefs.current[index] = element}>
            <div className="aa-detail-top"><span>{item.en}</span><ArrowUpRight size={20}/></div>
            <div><Icon size={30}/><h3>{item.title}</h3><p>{item.text}</p></div>
            <small>INTEGRATED SERVICE · MINGRI HEALTH</small>
          </div></div>
        </BorderGlow>
      </a>
    })}
  </nav>
}
