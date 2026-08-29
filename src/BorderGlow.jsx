import { useRef, useCallback } from 'react'
import './BorderGlow.css'

const positions = ['80% 55%', '69% 34%', '8% 6%', '41% 38%', '86% 85%', '82% 18%', '51% 4%']
const colorMap = [0, 1, 2, 0, 1, 2, 1]

export default function BorderGlow({
  children, className = '', edgeSensitivity = 30, glowColor = '82 106 115',
  backgroundColor = '#f6f6f2', borderRadius = 2, glowRadius = 30,
  glowIntensity = .58, coneSpread = 22,
  colors = ['#81ad9b', '#aac6cc', '#decda8'], fillOpacity = .14,
}) {
  const cardRef = useRef(null)
  const handlePointerMove = useCallback(event => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    const cx = rect.width / 2
    const cy = rect.height / 2
    const dx = x - cx
    const dy = y - cy
    const edge = Math.min(Math.max(1 / Math.min(dx ? cx / Math.abs(dx) : Infinity, dy ? cy / Math.abs(dy) : Infinity), 0), 1)
    let angle = dx || dy ? Math.atan2(dy, dx) * 180 / Math.PI + 90 : 0
    if (angle < 0) angle += 360
    card.style.setProperty('--edge-proximity', (edge * 100).toFixed(3))
    card.style.setProperty('--cursor-angle', `${angle.toFixed(3)}deg`)
  }, [])

  const [h = 155, s = 34, l = 60] = glowColor.match(/[\d.]+/g)?.map(Number) || []
  const glowVars = {}
  ;[100, 60, 50, 40, 30, 20, 10].forEach((opacity, index) => {
    const suffix = index ? `-${[60, 50, 40, 30, 20, 10][index - 1]}` : ''
    glowVars[`--glow-color${suffix}`] = `hsl(${h}deg ${s}% ${l}% / ${Math.min(opacity * glowIntensity, 100)}%)`
  })
  const gradientVars = {}
  positions.forEach((position, index) => gradientVars[`--gradient-${index + 1}`] = `radial-gradient(at ${position}, ${colors[colorMap[index]]} 0, transparent 50%)`)

  return <div ref={cardRef} onPointerMove={handlePointerMove} className={`border-glow-card ${className}`} style={{
    '--card-bg': backgroundColor, '--edge-sensitivity': edgeSensitivity,
    '--border-radius': `${borderRadius}px`, '--glow-padding': `${glowRadius}px`,
    '--cone-spread': coneSpread, '--fill-opacity': fillOpacity, ...glowVars, ...gradientVars,
  }}><span className="edge-light"/><div className="border-glow-inner">{children}</div></div>
}
