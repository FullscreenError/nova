import { useEffect, useRef } from 'react'
import './ShapeGrid.css'

export default function ShapeGrid({direction='right',speed=1,borderColor='#999',squareSize=40,hoverFillColor='#222',shape='square',hoverTrailAmount=0,className=''}){
  const canvasRef=useRef(null)
  useEffect(()=>{
    const canvas=canvasRef.current,ctx=canvas.getContext('2d'),offset={x:0,y:0},hovered={current:null},trail=[],opacities=new Map()
    let frame=null,visible=true,pageVisible=!document.hidden
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const resize=()=>{const scale=Math.min(window.devicePixelRatio||1,2);canvas.width=Math.round(canvas.clientWidth*scale);canvas.height=Math.round(canvas.clientHeight*scale);ctx.setTransform(scale,0,0,scale,0,0)}
    const path=(x,y,size,col,row)=>{ctx.beginPath();if(shape==='circle')ctx.arc(x+size/2,y+size/2,size*.43,0,Math.PI*2);else if(shape==='triangle'){const flip=(col+row)%2!==0;ctx.moveTo(x+size/2,y+(flip?size:0));ctx.lineTo(x+size,y+(flip?0:size));ctx.lineTo(x,y+(flip?0:size));ctx.closePath()}else ctx.rect(x,y,size,size)}
    const updateOpacity=()=>{const targets=new Map();if(hovered.current)targets.set(`${hovered.current.x},${hovered.current.y}`,1);trail.forEach((cell,index)=>targets.set(`${cell.x},${cell.y}`,(trail.length-index)/(trail.length+1)));targets.forEach((_,key)=>{if(!opacities.has(key))opacities.set(key,0)});opacities.forEach((opacity,key)=>{const next=opacity+((targets.get(key)||0)-opacity)*.14;if(next<.005)opacities.delete(key);else opacities.set(key,next)})}
    const draw=()=>{const width=canvas.clientWidth,height=canvas.clientHeight,ox=((offset.x%squareSize)+squareSize)%squareSize,oy=((offset.y%squareSize)+squareSize)%squareSize;ctx.clearRect(0,0,width,height);ctx.lineWidth=1;for(let col=-2;col<Math.ceil(width/squareSize)+3;col++)for(let row=-2;row<Math.ceil(height/squareSize)+3;row++){const x=col*squareSize+ox,y=row*squareSize+oy,alpha=opacities.get(`${col},${row}`);if(alpha){ctx.globalAlpha=alpha;path(x,y,squareSize,col,row);ctx.fillStyle=hoverFillColor;ctx.fill();ctx.globalAlpha=1}path(x,y,squareSize,col,row);ctx.strokeStyle=borderColor;ctx.stroke()}}
    const animate=()=>{const step=Math.max(speed,.1);if(direction==='left'||direction==='diagonal')offset.x+=step;if(direction==='right')offset.x-=step;if(direction==='up')offset.y+=step;if(direction==='down'||direction==='diagonal')offset.y-=step;updateOpacity();draw();frame=requestAnimationFrame(animate)}
    const move=event=>{const rect=canvas.getBoundingClientRect(),ox=((offset.x%squareSize)+squareSize)%squareSize,oy=((offset.y%squareSize)+squareSize)%squareSize,next={x:Math.floor((event.clientX-rect.left-ox)/squareSize),y:Math.floor((event.clientY-rect.top-oy)/squareSize)};if(!hovered.current||next.x!==hovered.current.x||next.y!==hovered.current.y){if(hovered.current&&hoverTrailAmount>0){trail.unshift({...hovered.current});trail.length=Math.min(trail.length,hoverTrailAmount)}hovered.current=next}}
    const leave=()=>{hovered.current=null;updateOpacity();draw()},start=()=>{if(!reduced&&visible&&pageVisible&&!frame)frame=requestAnimationFrame(animate)},stop=()=>{if(frame){cancelAnimationFrame(frame);frame=null}},observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;visible?start():stop()}),visibility=()=>{pageVisible=!document.hidden;pageVisible?start():stop()}
    resize();draw();observer.observe(canvas);start();window.addEventListener('resize',resize);document.addEventListener('visibilitychange',visibility);canvas.addEventListener('pointermove',move);canvas.addEventListener('pointerleave',leave)
    return()=>{stop();observer.disconnect();window.removeEventListener('resize',resize);document.removeEventListener('visibilitychange',visibility);canvas.removeEventListener('pointermove',move);canvas.removeEventListener('pointerleave',leave)}
  },[direction,speed,borderColor,squareSize,hoverFillColor,shape,hoverTrailAmount])
  return <canvas ref={canvasRef} className={`shapegrid-canvas ${className}`} aria-hidden="true"/>
}
