import React from 'react'
import './GlobalDeliveryMap.css'

const VIEWBOX = { width: 1200, height: 600 }

const landMasses = [
  [[-168,70],[-140,72],[-112,60],[-82,52],[-52,48],[-59,19],[-82,8],[-105,18],[-119,31],[-132,50],[-168,60]],
  [[-81,12],[-61,11],[-36,-8],[-48,-30],[-66,-56],[-76,-46],[-79,-16]],
  [[-12,36],[-8,59],[18,71],[43,62],[34,43],[15,35]],
  [[-18,35],[10,38],[41,24],[51,4],[35,-35],[12,-36],[-4,-12]],
  [[30,72],[75,78],[126,63],[166,56],[178,40],[151,18],[124,7],[101,20],[78,8],[56,24],[37,39]],
  [[112,-11],[154,-10],[154,-39],[132,-46],[113,-30]],
  [[-52,84],[-18,78],[-25,60],[-48,60]],
  [[43,-13],[51,-12],[50,-27],[44,-25]],
  [[95,6],[108,1],[120,-10],[113,-12],[101,-5]],
]

const cities = {
  guangzhou:{ lat:23.13, lng:113.26, region:'origin' },
  losAngeles:{ lat:34.05, lng:-118.24, region:'usa' },
  newYork:{ lat:40.71, lng:-74.01, region:'usa' },
  vancouver:{ lat:49.28, lng:-123.12, region:'canada' },
  toronto:{ lat:43.65, lng:-79.38, region:'canada' },
  london:{ lat:51.51, lng:-0.13, region:'europe' },
  rotterdam:{ lat:51.92, lng:4.48, region:'europe' },
  moscow:{ lat:55.76, lng:37.62, region:'russia' },
  vladivostok:{ lat:43.12, lng:131.89, region:'russia' },
  singapore:{ lat:1.35, lng:103.82, region:'seAsia' },
  jakarta:{ lat:-6.21, lng:106.85, region:'seAsia' },
  sydney:{ lat:-33.87, lng:151.21, region:'australia' },
  melbourne:{ lat:-37.81, lng:144.96, region:'australia' },
}

const routeSets = [
  ['losAngeles','vancouver','rotterdam','moscow','singapore','sydney'],
  ['newYork','toronto','london','vladivostok','jakarta','melbourne'],
  ['losAngeles','toronto','london','moscow','jakarta','sydney'],
]

const translations = {
  zh:{
    eyebrow:'全球交付网络', title:'从广州出发，', accent:'连接全球市场。',
    body:'围绕目标市场协调标签、产品资料、包材与交付节点，让跨境合作从样品顺利进入批量。',
    origin:'广州 · 制造起点', live:'动态贸易路线', regions:['美国','加拿大','欧洲','俄罗斯','东南亚','澳大利亚'],
    note:'线路用于展示服务覆盖范围，具体运输路径以项目交付方案为准。',
  },
  en:{
    eyebrow:'Global delivery network', title:'From Guangzhou,', accent:'to markets worldwide.',
    body:'We coordinate labels, documentation, packaging and delivery milestones so cross-border projects move smoothly from samples to volume.',
    origin:'Guangzhou · manufacturing origin', live:'Active trade routes', regions:['United States','Canada','Europe','Russia','Southeast Asia','Australia'],
    note:'Routes illustrate service coverage. Actual shipping paths depend on the project delivery plan.',
  },
  ru:{
    eyebrow:'Глобальная сеть поставок', title:'Из Гуанчжоу —', accent:'на мировые рынки.',
    body:'Мы согласуем маркировку, документы, упаковку и этапы поставки, чтобы проект уверенно перешел от образцов к серии.',
    origin:'Гуанчжоу · центр производства', live:'Активные маршруты', regions:['США','Канада','Европа','Россия','Юго-Восточная Азия','Австралия'],
    note:'Маршруты показывают географию работы. Фактический путь зависит от плана поставки проекта.',
  },
}

function project({lat,lng}){
  return { x:((lng+180)/360)*VIEWBOX.width, y:((90-lat)/180)*VIEWBOX.height }
}

function insidePolygon(point, polygon){
  let inside=false
  for(let i=0,j=polygon.length-1;i<polygon.length;j=i++){
    const [xi,yi]=polygon[i]
    const [xj,yj]=polygon[j]
    if(((yi>point[1])!==(yj>point[1]))&&(point[0]<(xj-xi)*(point[1]-yi)/(yj-yi)+xi))inside=!inside
  }
  return inside
}

const mapDots = (()=>{
  const dots=[]
  for(let lat=-54;lat<=82;lat+=4.2){
    for(let lng=-176;lng<=178;lng+=4.2){
      if(landMasses.some(poly=>insidePolygon([lng,lat],poly))){
        const p=project({lat,lng})
        dots.push({x:p.x,y:p.y,r:(Math.abs(Math.round(lng+lat))%5===0)?1.7:1.25})
      }
    }
  }
  return dots
})()

function routePath(start,end){
  const a=project(start)
  const b=project(end)
  const dx=b.x-a.x
  const lift=Math.max(44,Math.abs(dx)*.18)
  return `M ${a.x} ${a.y} Q ${(a.x+b.x)/2} ${Math.min(a.y,b.y)-lift} ${b.x} ${b.y}`
}

export default function GlobalDeliveryMap({language='en'}){
  const copy=translations[language]||translations.en
  const [routeIndex,setRouteIndex]=React.useState(0)

  React.useEffect(()=>{
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if(reduced)return undefined
    const timer=window.setInterval(()=>setRouteIndex(index=>{
      const offset=1+Math.floor(Math.random()*(routeSets.length-1))
      return(index+offset)%routeSets.length
    }),5200)
    return()=>window.clearInterval(timer)
  },[])

  const routes=routeSets[routeIndex]
  const origin=project(cities.guangzhou)

  return <section className="global-delivery section" id="global-delivery" aria-labelledby="global-delivery-title">
    <div className="shell">
      <div className="section-index">06 / GLOBAL DELIVERY</div>
      <div className="global-delivery__head">
        <div><p className="kicker">{copy.eyebrow} / GLOBAL DELIVERY</p><h2 id="global-delivery-title">{copy.title}<br/><span>{copy.accent}</span></h2></div>
        <p>{copy.body}</p>
      </div>

      <div className="world-map-card">
        <div className="world-map-card__top">
          <span><i className="route-status"/>{copy.live}</span>
          <span>23.1291° N&nbsp;&nbsp;113.2644° E</span>
        </div>
        <div className="world-map-stage" aria-label={copy.origin}>
          <svg viewBox={`0 0 ${VIEWBOX.width} ${VIEWBOX.height}`} role="img" aria-labelledby="map-title map-desc" preserveAspectRatio="xMidYMid meet">
            <title id="map-title">{copy.eyebrow}</title>
            <desc id="map-desc">{copy.body}</desc>
            <defs>
              <filter id="route-glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
            </defs>
            <g className="map-dot-field" aria-hidden="true">{mapDots.map((dot,index)=><circle key={index} cx={dot.x} cy={dot.y} r={dot.r}/>)}</g>
            <g className="map-routes" aria-hidden="true">{routes.map((key,index)=>{
              const destination=cities[key]
              const path=routePath(cities.guangzhou,destination)
              const point=project(destination)
              return <g className={`map-route map-route--${index+1}`} key={`${routeIndex}-${key}`}>
                <path d={path}/><circle className="route-traveller" r="3.3"><animateMotion dur={`${3.8+index*.35}s`} begin={`${index*.22}s`} repeatCount="indefinite" path={path}/></circle>
                <circle className="destination-ring" cx={point.x} cy={point.y} r="5"/><circle className="destination-core" cx={point.x} cy={point.y} r="2.4"/>
              </g>
            })}</g>
            <g className="origin-node" transform={`translate(${origin.x} ${origin.y})`} aria-hidden="true"><circle className="origin-pulse" r="17"/><circle className="origin-ring" r="8"/><circle className="origin-core" r="3.5"/></g>
          </svg>
          <div className="origin-label"><span>{copy.origin}</span><small>MINGRI HEALTH · CN</small></div>
        </div>
        <div className="world-map-card__footer">
          <div className="delivery-regions">{copy.regions.map((region,index)=><span key={region}><b>{String(index+1).padStart(2,'0')}</b>{region}</span>)}</div>
          <p>{copy.note}</p>
        </div>
      </div>
    </div>
  </section>
}
