import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import './LightPillar.css'

export default function LightPillar({
  topColor = '#b7e2d1', bottomColor = '#a9c9dc', intensity = .62,
  rotationSpeed = .18, interactive = true, className = '', glowAmount = .004,
  pillarWidth = 3.5, pillarHeight = .48, noiseIntensity = .16,
  mixBlendMode = 'soft-light', pillarRotation = -18, quality = 'medium',
}) {
  const containerRef = useRef(null)
  const rafRef = useRef(null)
  const materialRef = useRef(null)
  const speedRef = useRef(rotationSpeed)
  const [supported, setSupported] = useState(true)

  useEffect(() => {
    const canvas = document.createElement('canvas')
    if (!(canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))) setSupported(false)
  }, [])

  useEffect(() => {
    const container = containerRef.current
    if (!container || !supported) return
    const mobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
    const effectiveQuality = mobile ? 'low' : quality
    const settings = {
      low: { iterations: 24, waves: 1, pixelRatio: .5, precision: 'mediump', step: 1.5 },
      medium: { iterations: 40, waves: 2, pixelRatio: .65, precision: 'mediump', step: 1.2 },
      high: { iterations: 80, waves: 4, pixelRatio: Math.min(devicePixelRatio, 2), precision: 'highp', step: 1 },
    }[effectiveQuality]
    const width = container.clientWidth
    const height = container.clientHeight
    const scene = new THREE.Scene()
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: effectiveQuality === 'high' ? 'high-performance' : 'low-power', precision: settings.precision, stencil: false, depth: false })
    } catch { setSupported(false); return }
    renderer.setSize(width, height)
    renderer.setPixelRatio(settings.pixelRatio)
    container.appendChild(renderer.domElement)

    const colorVector = hex => { const color = new THREE.Color(hex); return new THREE.Vector3(color.r, color.g, color.b) }
    const rotation = pillarRotation * Math.PI / 180
    const mouse = new THREE.Vector2()
    const material = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, depthTest: false,
      vertexShader: `varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position,1.);}`,
      fragmentShader: `precision ${settings.precision} float;
        uniform float uTime;uniform vec2 uResolution,uMouse;uniform vec3 uTopColor,uBottomColor;uniform float uIntensity,uGlowAmount,uPillarWidth,uPillarHeight,uNoiseIntensity,uRotCos,uRotSin,uPillarRotCos,uPillarRotSin;uniform bool uInteractive;varying vec2 vUv;
        const float STEP_MULT=${settings.step.toFixed(1)};const int MAX_ITER=${settings.iterations};const int WAVE_ITER=${settings.waves};
        void main(){vec2 uv=(vUv*2.-1.)*vec2(uResolution.x/uResolution.y,1.);uv=vec2(uPillarRotCos*uv.x-uPillarRotSin*uv.y,uPillarRotSin*uv.x+uPillarRotCos*uv.y);vec3 ro=vec3(0.,0.,-10.);vec3 rd=normalize(vec3(uv,1.));float rc=uRotCos,rs=uRotSin;if(uInteractive&&(uMouse.x!=0.||uMouse.y!=0.)){float a=uMouse.x*6.283185;rc=cos(a);rs=sin(a);}vec3 col=vec3(0.);float t=.1;
        for(int i=0;i<MAX_ITER;i++){vec3 p=ro+rd*t;p.xz=vec2(rc*p.x-rs*p.z,rs*p.x+rc*p.z);vec3 q=p;q.y=p.y*uPillarHeight+uTime;float freq=1.,amp=1.;for(int j=0;j<WAVE_ITER;j++){q.xz=mat2(cos(.4),-sin(.4),sin(.4),cos(.4))*q.xz;q+=cos(q.zxy*freq-uTime*float(j)*2.)*amp;freq*=2.;amp*=.5;}float d=length(cos(q.xz))-.2;float bound=length(p.xz)-uPillarWidth;float k=4.;float h=max(k-abs(d-bound),0.);d=max(d,bound)+h*h*.0625/k;d=abs(d)*.15+.01;float grad=clamp((15.-p.y)/30.,0.,1.);col+=mix(uBottomColor,uTopColor,grad)/d;t+=d*STEP_MULT;if(t>50.)break;}
        col=tanh(col*uGlowAmount/(uPillarWidth/3.));col-=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)/15.*uNoiseIntensity;gl_FragColor=vec4(col*uIntensity,1.);}`,
      uniforms: { uTime:{value:0},uResolution:{value:new THREE.Vector2(width,height)},uMouse:{value:mouse},uTopColor:{value:colorVector(topColor)},uBottomColor:{value:colorVector(bottomColor)},uIntensity:{value:intensity},uInteractive:{value:interactive},uGlowAmount:{value:glowAmount},uPillarWidth:{value:pillarWidth},uPillarHeight:{value:pillarHeight},uNoiseIntensity:{value:noiseIntensity},uRotCos:{value:1},uRotSin:{value:0},uPillarRotCos:{value:Math.cos(rotation)},uPillarRotSin:{value:Math.sin(rotation)} },
    })
    materialRef.current = material
    const geometry = new THREE.PlaneGeometry(2, 2)
    scene.add(new THREE.Mesh(geometry, material))
    let time = 0
    let last = performance.now()
    let visible = true
    let pageVisible = !document.hidden
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const fps = effectiveQuality === 'low' ? 30 : 60
    const stop = () => { if(rafRef.current){cancelAnimationFrame(rafRef.current);rafRef.current=null} }
    const animate = now => { if (now-last >= 1000/fps) { if(!reduced)time += .016*speedRef.current; material.uniforms.uTime.value=time;material.uniforms.uRotCos.value=Math.cos(time*.3);material.uniforms.uRotSin.value=Math.sin(time*.3);renderer.render(scene,camera);last=now } if(!reduced)rafRef.current=requestAnimationFrame(animate) }
    const start = () => { if(visible&&pageVisible&&!rafRef.current)rafRef.current=requestAnimationFrame(animate) }
    const observer = new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;visible?start():stop()})
    const handleVisibility = () => {pageVisible=!document.hidden;pageVisible?start():stop()}
    observer.observe(container);document.addEventListener('visibilitychange',handleVisibility);start()
    const handleMouse = event => { if (!interactive) return; const rect=container.getBoundingClientRect();mouse.set((event.clientX-rect.left)/rect.width*2-1,-((event.clientY-rect.top)/rect.height*2-1)) }
    const handleResize = () => { const w=container.clientWidth,h=container.clientHeight;renderer.setSize(w,h);material.uniforms.uResolution.value.set(w,h) }
    container.addEventListener('pointermove',handleMouse,{passive:true});window.addEventListener('resize',handleResize,{passive:true})
    return () => { stop();observer.disconnect();document.removeEventListener('visibilitychange',handleVisibility);container.removeEventListener('pointermove',handleMouse);window.removeEventListener('resize',handleResize);geometry.dispose();material.dispose();renderer.dispose();renderer.forceContextLoss();renderer.domElement.remove();materialRef.current=null }
  }, [bottomColor, glowAmount, intensity, interactive, noiseIntensity, pillarHeight, pillarRotation, pillarWidth, quality, supported, topColor])

  useEffect(() => { speedRef.current = rotationSpeed }, [rotationSpeed])
  if (!supported) return <div className={`light-pillar-fallback ${className}`} style={{ mixBlendMode }}/>
  return <div ref={containerRef} className={`light-pillar-container ${className}`} style={{ mixBlendMode }} aria-hidden="true"/>
}
