import React, { useCallback, useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import './MagicBento.css'

const MOBILE_BREAKPOINT = 768

function useAnimationsDisabled(disabled) {
  const [mobile, setMobile] = useState(false)
  useEffect(() => {
    const update = () => setMobile(window.innerWidth <= MOBILE_BREAKPOINT || window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])
  return disabled || mobile
}

function MagicCard({ children, disabled, particleCount, glowColor, enableStars, enableTilt, enableMagnetism, clickEffect, register }) {
  const ref = useRef(null)
  const particles = useRef([])
  const timers = useRef([])

  const clearParticles = useCallback(() => {
    timers.current.forEach(clearTimeout)
    timers.current = []
    particles.current.forEach(node => gsap.to(node, { scale:0, opacity:0, duration:.22, onComplete:() => node.remove() }))
    particles.current = []
  }, [])

  useEffect(() => {
    const card = ref.current
    if (!card) return
    register(card)
    if (disabled) return

    const enter = () => {
      if (!enableStars) return
      const rect = card.getBoundingClientRect()
      Array.from({length:particleCount}).forEach((_,index) => {
        const timer = setTimeout(() => {
          if (!card.matches(':hover')) return
          const dot = document.createElement('i')
          dot.className = 'mb-particle'
          dot.style.left = Math.random() * rect.width + 'px'
          dot.style.top = Math.random() * rect.height + 'px'
          dot.style.setProperty('--mb-glow', glowColor)
          card.appendChild(dot)
          particles.current.push(dot)
          gsap.fromTo(dot,{scale:0,opacity:0},{scale:1,opacity:1,duration:.3,ease:'back.out(1.7)'})
          gsap.to(dot,{x:(Math.random()-.5)*90,y:(Math.random()-.5)*90,rotation:Math.random()*360,duration:2+Math.random()*2,repeat:-1,yoyo:true,ease:'none'})
        }, index * 70)
        timers.current.push(timer)
      })
    }
    const move = event => {
      const rect = card.getBoundingClientRect()
      const x = event.clientX - rect.left
      const y = event.clientY - rect.top
      const dx = x - rect.width / 2
      const dy = y - rect.height / 2
      if (enableTilt) gsap.to(card,{rotateX:(dy/(rect.height/2))*-6,rotateY:(dx/(rect.width/2))*6,duration:.16,ease:'power2.out',transformPerspective:1100})
      if (enableMagnetism) gsap.to(card,{x:dx*.025,y:dy*.025,duration:.28,ease:'power2.out'})
    }
    const leave = () => {
      clearParticles()
      gsap.to(card,{rotateX:0,rotateY:0,x:0,y:0,duration:.35,ease:'power2.out'})
    }
    const click = event => {
      if (!clickEffect) return
      const rect = card.getBoundingClientRect()
      const x = event.clientX - rect.left
      const y = event.clientY - rect.top
      const size = Math.max(rect.width,rect.height) * 2
      const ripple = document.createElement('i')
      ripple.className = 'mb-ripple'
      ripple.style.width = ripple.style.height = size + 'px'
      ripple.style.left = x - size/2 + 'px'
      ripple.style.top = y - size/2 + 'px'
      ripple.style.setProperty('--mb-glow',glowColor)
      card.appendChild(ripple)
      gsap.fromTo(ripple,{scale:0,opacity:.7},{scale:1,opacity:0,duration:.75,ease:'power2.out',onComplete:()=>ripple.remove()})
    }
    card.addEventListener('mouseenter',enter)
    card.addEventListener('mousemove',move)
    card.addEventListener('mouseleave',leave)
    card.addEventListener('click',click)
    return () => {
      card.removeEventListener('mouseenter',enter)
      card.removeEventListener('mousemove',move)
      card.removeEventListener('mouseleave',leave)
      card.removeEventListener('click',click)
      clearParticles()
    }
  },[clearParticles,clickEffect,disabled,enableMagnetism,enableStars,enableTilt,glowColor,particleCount,register])

  return <div ref={ref} className="magic-bento-card" style={{'--mb-glow':glowColor}}>{children}</div>
}

export default function MagicBento({
  children,
  className='',
  disableAnimations=false,
  enableStars=true,
  enableSpotlight=true,
  enableBorderGlow=true,
  enableTilt=true,
  enableMagnetism=true,
  clickEffect=true,
  spotlightRadius=280,
  particleCount=7,
  glowColor='143, 198, 209'
}) {
  const rootRef = useRef(null)
  const cardsRef = useRef([])
  const disabled = useAnimationsDisabled(disableAnimations)
  const register = useCallback(card => { if (!cardsRef.current.includes(card)) cardsRef.current.push(card) },[])

  useEffect(() => {
    const root = rootRef.current
    if (!root || disabled || (!enableSpotlight && !enableBorderGlow)) return
    const move = event => {
      const rootRect = root.getBoundingClientRect()
      const inside = event.clientX >= rootRect.left && event.clientX <= rootRect.right && event.clientY >= rootRect.top && event.clientY <= rootRect.bottom
      cardsRef.current.forEach(card => {
        const rect = card.getBoundingClientRect()
        const cx = rect.left + rect.width/2
        const cy = rect.top + rect.height/2
        const distance = Math.max(0,Math.hypot(event.clientX-cx,event.clientY-cy)-Math.max(rect.width,rect.height)/2)
        const intensity = inside ? Math.max(0,Math.min(1,(spotlightRadius*.75-distance)/(spotlightRadius*.25))) : 0
        card.style.setProperty('--mb-x',((event.clientX-rect.left)/rect.width)*100+'%')
        card.style.setProperty('--mb-y',((event.clientY-rect.top)/rect.height)*100+'%')
        card.style.setProperty('--mb-intensity',intensity)
      })
      root.style.setProperty('--mb-spot-x',event.clientX-rootRect.left+'px')
      root.style.setProperty('--mb-spot-y',event.clientY-rootRect.top+'px')
      root.style.setProperty('--mb-spot-opacity',inside && enableSpotlight ? 1 : 0)
    }
    document.addEventListener('mousemove',move)
    return () => document.removeEventListener('mousemove',move)
  },[disabled,enableBorderGlow,enableSpotlight,spotlightRadius])

  return <div ref={rootRef} className={'magic-bento '+className+(enableBorderGlow?' has-border-glow':'')} style={{'--mb-glow':glowColor,'--mb-radius':spotlightRadius+'px'}}>
    {React.Children.map(children,(child,index)=><MagicCard key={child.key ?? index} disabled={disabled} particleCount={particleCount} glowColor={glowColor} enableStars={enableStars} enableTilt={enableTilt} enableMagnetism={enableMagnetism} clickEffect={clickEffect} register={register}>{child}</MagicCard>)}
  </div>
}
