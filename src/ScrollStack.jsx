import { useCallback, useLayoutEffect, useRef } from 'react'
import Lenis from 'lenis'
import './ScrollStack.css'

export const ScrollStackItem = ({ children, itemClassName = '' }) => <div className={`scroll-stack-card ${itemClassName}`.trim()}>{children}</div>

export default function ScrollStack({
  children, className = '', itemDistance = 82, itemScale = .012,
  itemStackDistance = 18, stackPosition = '12%', scaleEndPosition = '5%',
  baseScale = .88, rotationAmount = .18, blurAmount = .45,
}) {
  const rootRef = useRef(null)
  const cardsRef = useRef([])
  const rafRef = useRef(null)
  const lenisRef = useRef(null)
  const lastRef = useRef(new Map())
  const measurementsRef = useRef({ cardTops: [], endTop: 0 })

  const percentage = useCallback(value => typeof value === 'string' && value.includes('%') ? parseFloat(value) / 100 * innerHeight : parseFloat(value), [])
  const progress = useCallback((value, start, end) => value < start ? 0 : value > end ? 1 : (value - start) / (end - start), [])

  const update = useCallback(() => {
    const cards = cardsRef.current
    if (!cards.length) return
    const scrollTop = scrollY
    const stackY = percentage(stackPosition)
    const scaleY = percentage(scaleEndPosition)
    const { cardTops, endTop } = measurementsRef.current
    let topIndex = 0
    cards.forEach((card, index) => {
      const top = cardTops[index]
      if (scrollTop >= top - stackY - itemStackDistance * index) topIndex = index
    })
    cards.forEach((card, index) => {
      const top = cardTops[index]
      const triggerStart = top - stackY - itemStackDistance * index
      const triggerEnd = top - scaleY
      const pinEnd = endTop - innerHeight / 2
      const amount = progress(scrollTop, triggerStart, triggerEnd)
      const scale = 1 - amount * (1 - (baseScale + index * itemScale))
      const rotation = index * rotationAmount * amount
      const blur = blurAmount > 0 && index < topIndex ? Math.max(0, (topIndex - index) * blurAmount) : 0
      let translateY = 0
      if (scrollTop >= triggerStart && scrollTop <= pinEnd) translateY = scrollTop - top + stackY + itemStackDistance * index
      else if (scrollTop > pinEnd) translateY = pinEnd - top + stackY + itemStackDistance * index
      const next = { y: Math.round(translateY), scale: Math.round(scale * 1000) / 1000, rotation: Math.round(rotation * 100) / 100, blur: Math.round(blur * 100) / 100 }
      const previous = lastRef.current.get(index)
      if (!previous || Object.keys(next).some(key => Math.abs(next[key] - previous[key]) > .001)) {
        card.style.transform = `translate3d(0,${next.y}px,0) scale(${next.scale}) rotate(${next.rotation}deg)`
        card.style.filter = next.blur ? `blur(${next.blur}px)` : 'none'
        lastRef.current.set(index, next)
      }
    })
  }, [baseScale, blurAmount, itemScale, itemStackDistance, percentage, progress, rotationAmount, scaleEndPosition, stackPosition])

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return
    const cards = [...root.querySelectorAll('.scroll-stack-card')]
    cardsRef.current = cards
    cards.forEach((card, index) => {
      if (index < cards.length - 1) card.style.marginBottom = `${itemDistance}px`
      card.style.willChange = 'transform'
      card.style.transformOrigin = 'top center'
      card.style.filter = 'none'
    })
    const measure = () => {
      const rootTop = root.getBoundingClientRect().top + scrollY
      const end = root.querySelector('.scroll-stack-end')
      measurementsRef.current = {
        cardTops: cards.map(card => rootTop + card.offsetTop),
        endTop: end ? rootTop + end.offsetTop : rootTop,
      }
    }
    measure()
    const reduced = matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if(reduced){cards.forEach(card=>{card.style.transform='none';card.style.filter='none';card.style.willChange='auto'});return}
    const lenis = new Lenis({ duration: reduced ? .01 : 1.05, smoothWheel: !reduced, syncTouch: true, lerp: reduced ? 1 : .1 })
    lenis.on('scroll', update)
    const raf = time => { lenis.raf(time); rafRef.current = requestAnimationFrame(raf) }
    rafRef.current = requestAnimationFrame(raf)
    lenisRef.current = lenis
    update()
    const resize = () => { measure(); update() }
    addEventListener('resize', resize, { passive: true })
    return () => { cancelAnimationFrame(rafRef.current);lenis.destroy();removeEventListener('resize', resize);cardsRef.current=[];lastRef.current.clear() }
  }, [itemDistance, update])

  return <div className={`scroll-stack-scroller ${className}`.trim()} ref={rootRef}><div className="scroll-stack-inner">{children}<div className="scroll-stack-end"/></div></div>
}
