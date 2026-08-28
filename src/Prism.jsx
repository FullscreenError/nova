import { useEffect, useRef } from 'react'
import { Renderer, Triangle, Program, Mesh } from 'ogl'
import './Prism.css'

export default function Prism({ height=3.5, baseWidth=5.5, glow=.65, noise=.12, scale=3.2, hueShift=-.25, colorFrequency=.75, bloom=.72, timeScale=.22, suspendWhenOffscreen=true }) {
  const containerRef = useRef(null)
  useEffect(() => {
    const container=containerRef.current
    if(!container)return
    const renderer=new Renderer({dpr:Math.min(1.5,devicePixelRatio||1),alpha:true,antialias:false})
    const gl=renderer.gl
    gl.disable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);gl.disable(gl.BLEND)
    Object.assign(gl.canvas.style,{position:'absolute',inset:'0',width:'100%',height:'100%',display:'block'})
    container.appendChild(gl.canvas)
    const vertex=`attribute vec2 position;void main(){gl_Position=vec4(position,0.,1.);}`
    const fragment=`precision highp float;uniform vec2 iResolution;uniform float iTime,uHeight,uBaseHalf,uGlow,uNoise,uScale,uHueShift,uColorFreq,uBloom;uniform mat3 uRot;
      vec4 tanh4(vec4 x){vec4 e=exp(2.*x);return(e-1.)/(e+1.);}float rand(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}float sd(vec3 p){vec3 q=vec3(abs(p.x)/uBaseHalf,abs(p.y)/uHeight,abs(p.z)/uBaseHalf);return max((q.x+q.y+q.z-1.)*min(uBaseHalf,uHeight)*.57735,-p.y);}mat3 hue(float a){float c=cos(a),s=sin(a);return mat3(.299+.701*c+.168*s,.587-.587*c+.330*s,.114-.114*c-.497*s,.299-.299*c-.328*s,.587+.413*c+.035*s,.114-.114*c+.292*s,.299-.3*c+1.25*s,.587-.588*c-1.05*s,.114+.886*c-.203*s);}
      void main(){vec2 f=(gl_FragCoord.xy-.5*iResolution.xy)/(iResolution.y*.1*uScale);float z=5.,d=0.;vec4 o=vec4(0.);for(int i=0;i<100;i++){vec3 p=uRot*vec3(f,z);vec3 q=p;q.y+=uHeight*.25;d=.1+.2*abs(sd(q));z-=d;o+=(sin((p.y+z)*uColorFreq+vec4(0.,1.,2.,3.))+1.)/d;}o=tanh4(o*o*(uGlow*uBloom)/1e5);vec3 col=o.rgb;col+=(rand(gl_FragCoord.xy+vec2(iTime))-.5)*uNoise;col=clamp(hue(uHueShift)*col,0.,1.);gl_FragColor=vec4(col,o.a*.78);}`
    const res=new Float32Array(2),rot=new Float32Array(9)
    const program=new Program(gl,{vertex,fragment,transparent:true,uniforms:{iResolution:{value:res},iTime:{value:0},uHeight:{value:height},uBaseHalf:{value:baseWidth*.5},uGlow:{value:glow},uNoise:{value:noise},uScale:{value:scale},uHueShift:{value:hueShift},uColorFreq:{value:colorFrequency},uBloom:{value:bloom},uRot:{value:rot}}})
    const mesh=new Mesh(gl,{geometry:new Triangle(gl),program})
    const resize=()=>{renderer.setSize(container.clientWidth||1,container.clientHeight||1);res[0]=gl.drawingBufferWidth;res[1]=gl.drawingBufferHeight}
    const ro=new ResizeObserver(resize);ro.observe(container);resize()
    let raf=0,visible=true,pageVisible=!document.hidden
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const setRotation=t=>{const yaw=t*.28,pitch=Math.sin(t*.36)*.24,roll=Math.sin(t*.21)*.14;const cy=Math.cos(yaw),sy=Math.sin(yaw),cx=Math.cos(pitch),sx=Math.sin(pitch),cz=Math.cos(roll),sz=Math.sin(roll);rot.set([cy*cz+sy*sx*sz,cx*sz,-sy*cz+cy*sx*sz,-cy*sz+sy*sx*cz,cx*cz,sy*sz+cy*sx*cz,sy*cx,-sx,cy*cx])}
    const start=performance.now()
    const render=now=>{if(!visible||!pageVisible)return;const t=reduced?0:(now-start)*.001*timeScale;program.uniforms.iTime.value=t;setRotation(t);renderer.render({scene:mesh});if(!reduced)raf=requestAnimationFrame(render)}
    const restart=()=>{cancelAnimationFrame(raf);if(visible&&pageVisible)raf=requestAnimationFrame(render)}
    const io=suspendWhenOffscreen?new IntersectionObserver(entries=>{visible=entries.some(e=>e.isIntersecting);restart()}):null
    const onVisibility=()=>{pageVisible=!document.hidden;restart()}
    document.addEventListener('visibilitychange',onVisibility)
    io?.observe(container);raf=requestAnimationFrame(render)
    return()=>{cancelAnimationFrame(raf);io?.disconnect();ro.disconnect();document.removeEventListener('visibilitychange',onVisibility);gl.canvas.remove()}
  },[baseWidth,bloom,colorFrequency,glow,height,hueShift,noise,scale,suspendWhenOffscreen,timeScale])
  return <div className="prism-container" ref={containerRef}/>
}
