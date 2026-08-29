import React from 'react'
import './GlobalDeliveryMap.css'

const locations = {
  guangzhou:{ x:166, y:45.899 },
  calgary:{ x:32, y:25.115 }, denver:{ x:37.5, y:34.641 }, dallas:{ x:41.5, y:39.837 }, chicago:{ x:47.5, y:32.909 }, mexicoCity:{ x:40.5, y:48.497 },
  manaus:{ x:63.5, y:62.354 }, brasilia:{ x:70.5, y:69.282 }, cochabamba:{ x:60, y:70.148 }, cordoba:{ x:61.5, y:79.674 }, asuncion:{ x:65, y:75.344 },
  reykjavik:{ x:86.5, y:10.392 }, london:{ x:99, y:25.115 }, rotterdam:{ x:101.5, y:24.249 }, stockholm:{ x:110, y:16.454 }, madrid:{ x:96.5, y:34.641 },
  cairo:{ x:117.5, y:41.569 }, niamey:{ x:100.5, y:51.962 }, abuja:{ x:103, y:54.56 }, addisAbaba:{ x:122, y:54.56 }, johannesburg:{ x:115.5, y:76.21 },
  dubai:{ x:131.5, y:45.033 }, mumbai:{ x:141.5, y:48.497 }, newDelhi:{ x:144, y:42.435 }, istanbul:{ x:116, y:33.775 },
  moscow:{ x:121.5, y:20.785 }, novosibirsk:{ x:148, y:21.651 }, yakutsk:{ x:175, y:12.99 }, vladivostok:{ x:177, y:32.043 }, seoul:{ x:173.5, y:36.373 }, tokyo:{ x:181.5, y:38.105 },
  bangkok:{ x:158.5, y:51.962 }, singapore:{ x:160, y:59.756 }, jakarta:{ x:161.5, y:64.086 }, manila:{ x:170, y:51.095 },
  aliceSprings:{ x:177.5, y:74.478 }, mountIsa:{ x:181.5, y:72.746 }, brokenHill:{ x:182.5, y:79.674 }, canberra:{ x:187, y:82.272 },
}

const regionalPools = [
  ['calgary','denver','dallas','chicago','mexicoCity'],
  ['manaus','brasilia','cochabamba','cordoba','asuncion'],
  ['reykjavik','london','rotterdam','stockholm','madrid'],
  ['cairo','niamey','abuja','addisAbaba','johannesburg'],
  ['dubai','mumbai','newDelhi','istanbul'],
  ['moscow','novosibirsk','yakutsk','vladivostok','seoul','tokyo'],
  ['bangkok','singapore','jakarta','manila'],
  ['aliceSprings','mountIsa','brokenHill','canberra'],
]

const buildRouteSet = () => regionalPools.map(pool=>pool[Math.floor(Math.random()*pool.length)])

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
  const [routeState,setRouteState]=React.useState(()=>({cycle:0,current:buildRouteSet(),previous:null}))
  const nextRoutesRef=React.useRef(null)
  const cycleRef=React.useRef(0)

  React.useEffect(()=>{
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return undefined
    nextRoutesRef.current=buildRouteSet()
    const cleanupTimers=[]
    const timer=window.setInterval(()=>{
      const nextCycle=cycleRef.current+1
      cycleRef.current=nextCycle
      const nextRoutes=nextRoutesRef.current||buildRouteSet()
      nextRoutesRef.current=buildRouteSet()
      setRouteState(current=>({cycle:nextCycle,current:nextRoutes,previous:{cycle:current.cycle,routes:current.current}}))
      cleanupTimers.push(window.setTimeout(()=>setRouteState(current=>current.cycle===nextCycle?{...current,previous:null}:current),1250))
    },5600)
    return()=>{
      window.clearInterval(timer)
      cleanupTimers.forEach(window.clearTimeout)
    }
  },[])

  const {cycle,current,previous}=routeState
  const origin=locations.guangzhou
  const renderRouteLayer=(routes,layerCycle,className)=><g className={`hero-map-route-layer ${className}`} key={`route-layer-${layerCycle}`}>{routes.map((key,index)=>{
    const destination=locations[key];const path=routePath(locations.guangzhou,destination)
    return <g className={`hero-map-route hero-map-route--${index+1}`} key={`${layerCycle}-${key}`}><path d={path}/><circle className="hero-map-traveller" r=".62"><animateMotion dur={`${3.9+index*.28}s`} begin={`${index*.14}s`} repeatCount="indefinite" path={path}/></circle><circle className="hero-map-destination-pulse" cx={destination.x} cy={destination.y} r="1.25"/><circle className="hero-map-destination" cx={destination.x} cy={destination.y} r=".52"/></g>
  })}</g>

  return <div className="hero-world-map" aria-label={labels.network}>
    <div className="hero-world-map__halo"/>
    <img className="hero-world-map__dots" src="/world-map-dots.svg" alt="" aria-hidden="true"/>
    <svg className="hero-world-map__routes" viewBox="0 0 200 100" role="img" aria-labelledby="hero-map-title hero-map-desc" preserveAspectRatio="xMidYMid meet">
      <title id="hero-map-title">{labels.network}</title><desc id="hero-map-desc">{labels.origin}</desc>
      <defs>
        <clipPath id="hero-map-clip"><rect x="1" y="1" width="198" height="98" rx="1"/></clipPath>
        <filter id="hero-route-glow" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation=".65" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        <linearGradient id="hero-route-gradient" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stopColor="#344b55"/><stop offset=".58" stopColor="#718a92"/><stop offset="1" stopColor="#8fc6d1"/></linearGradient>
      </defs>
      <g clipPath="url(#hero-map-clip)" aria-hidden="true">{previous&&renderRouteLayer(previous.routes,previous.cycle,'hero-map-route-layer--outgoing')}{renderRouteLayer(current,cycle,'hero-map-route-layer--incoming')}</g>
      <g className="hero-map-origin" transform={`translate(${origin.x} ${origin.y})`} aria-hidden="true"><circle className="hero-map-origin-pulse" r="3.1"/><circle className="hero-map-origin-ring" r="1.45"/><circle className="hero-map-origin-core" r=".62"/></g>
    </svg>
    <div className="hero-world-map__origin"><i/><span>{labels.origin}</span><small>23.1291° N · 113.2644° E</small></div>
    <div className="hero-world-map__caption"><span>GUANGZHOU</span><i/><span>GLOBAL MARKETS</span></div>
  </div>
}
