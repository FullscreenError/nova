import React from 'react'
import './GlobalDeliveryMap.css'

const locations = {
  guangzhou:{ x:166, y:45.899 },
  losAngeles:{ x:29, y:38.971 }, newYork:{ x:55, y:33.775 },
  vancouver:{ x:26, y:26.847 }, toronto:{ x:52, y:32.043 },
  london:{ x:99, y:25.115 }, rotterdam:{ x:101.5, y:24.249 },
  moscow:{ x:121.5, y:20.785 }, vladivostok:{ x:177, y:32.043 },
  singapore:{ x:160, y:59.756 }, jakarta:{ x:161.5, y:64.086 },
  sydney:{ x:188.5, y:81.406 }, melbourne:{ x:184, y:84.004 },
}

const routeSets = [
  ['losAngeles','vancouver','rotterdam','moscow','singapore','sydney'],
  ['newYork','toronto','london','vladivostok','jakarta','melbourne'],
  ['losAngeles','toronto','london','moscow','jakarta','sydney'],
]

const copy = {
  zh:{ network:'全球交付网络', origin:'广州 · 制造起点' },
  en:{ network:'Global delivery network', origin:'Guangzhou · manufacturing origin' },
  ru:{ network:'Глобальная сеть поставок', origin:'Гуанчжоу · центр производства' },
}

function routePath(start,end){
  const distance=Math.abs(end.x-start.x)
  const lift=Math.max(8,Math.min(25,distance*.17))
  return `M ${start.x} ${start.y} Q ${(start.x+end.x)/2} ${Math.min(start.y,end.y)-lift} ${end.x} ${end.y}`
}

export default function HeroWorldMap({language='en'}){
  const labels=copy[language]||copy.en
  const [routeIndex,setRouteIndex]=React.useState(0)

  React.useEffect(()=>{
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return undefined
    const timer=window.setInterval(()=>setRouteIndex(current=>{
      const offset=1+Math.floor(Math.random()*(routeSets.length-1))
      return(current+offset)%routeSets.length
    }),5600)
    return()=>window.clearInterval(timer)
  },[])

  const routes=routeSets[routeIndex]
  const origin=locations.guangzhou

  return <div className="hero-world-map" aria-label={labels.network}>
    <div className="hero-world-map__halo"/>
    <img className="hero-world-map__dots" src="/world-map-dots.svg" alt="" aria-hidden="true"/>
    <svg className="hero-world-map__routes" viewBox="0 0 200 100" role="img" aria-labelledby="hero-map-title hero-map-desc" preserveAspectRatio="xMidYMid meet">
      <title id="hero-map-title">{labels.network}</title><desc id="hero-map-desc">{labels.origin}</desc>
      <defs>
        <filter id="hero-route-glow" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation=".65" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        <linearGradient id="hero-route-gradient" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stopColor="#244d34"/><stop offset=".58" stopColor="#789b6f"/><stop offset="1" stopColor="#355c42"/></linearGradient>
      </defs>
      <g aria-hidden="true">{routes.map((key,index)=>{
        const destination=locations[key];const path=routePath(locations.guangzhou,destination)
        return <g className={`hero-map-route hero-map-route--${index+1}`} key={`${routeIndex}-${key}`}><path d={path}/><circle className="hero-map-traveller" r=".62"><animateMotion dur={`${3.9+index*.36}s`} begin={`${index*.18}s`} repeatCount="indefinite" path={path}/></circle><circle className="hero-map-destination-pulse" cx={destination.x} cy={destination.y} r="1.8"/><circle className="hero-map-destination" cx={destination.x} cy={destination.y} r=".7"/></g>
      })}</g>
      <g className="hero-map-origin" transform={`translate(${origin.x} ${origin.y})`} aria-hidden="true"><circle className="hero-map-origin-pulse" r="3.1"/><circle className="hero-map-origin-ring" r="1.45"/><circle className="hero-map-origin-core" r=".62"/></g>
    </svg>
    <div className="hero-world-map__origin"><i/><span>{labels.origin}</span><small>23.1291° N · 113.2644° E</small></div>
    <div className="hero-world-map__caption"><span>GUANGZHOU</span><i/><span>GLOBAL MARKETS</span></div>
  </div>
}
