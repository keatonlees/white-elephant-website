import {useEffect,useLayoutEffect,useRef} from 'react'
import {Portrait} from './characters'
import './turn-draw.css'

const facetHeight=84

function NameCard({player}){
 return <span className="draw-name"><Portrait p={player}/><strong>{player.name}</strong></span>
}

export function TurnDraw({game,update}){
 const {order,players,drawCount=0,drawStarted=false}=game
 const complete=drawCount===order.length
 const running=drawStarted&&!complete
 const reel=useRef(null), latest=useRef(null), origin=useRef(null)
 const byId=new Map(players.map(p=>[p.id,p]))
 const remaining=new Set(order.slice(drawCount))
 const winner=byId.get(order[drawCount])
 const strip=players.filter(p=>remaining.has(p.id))
 // Eight facets keep even the final player's drum visibly turning.
 const facets=Array.from({length:Math.max(8,strip.length)},(_,i)=>strip[i%strip.length])
 const step=360/facets.length
 const radius=(facetHeight/2)/Math.tan(Math.PI/facets.length)
 const landing=strip.findIndex(p=>p.id===winner?.id)
 const stopAngle=720+landing*step
 useEffect(()=>{
   if(!running)return
   const reduced=game.drawMotion==='still'||(game.drawMotion!=='spin'&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)
   const track=reel.current
   const pose=angle=>`translateZ(-${radius}px) rotateX(${angle}deg)`
   const duration=reduced?0:2400
   const spin=track.animate([
     {transform:pose(reduced?stopAngle:0),offset:0,easing:'cubic-bezier(.5,0,.85,.6)'},
     {transform:pose(reduced?stopAngle:stopAngle*.35),offset:.35,easing:'cubic-bezier(.1,.55,.24,1)'},
     {transform:pose(stopAngle),offset:1}
   ],{duration,fill:'forwards'})
   const timer=setTimeout(()=>{
     if(!reduced)origin.current=track.children[landing].firstElementChild.getBoundingClientRect()
     update(current=>current.phase==='draw'&&current.drawCount===drawCount?{...current,drawCount:drawCount+1}:current)
   },duration+(reduced?180:450))
   return ()=>{clearTimeout(timer);spin.cancel()}
 },[running,game.drawMotion,drawCount,radius,landing,stopAngle,update])
 useLayoutEffect(()=>{
   const from=origin.current
   if(!from||!latest.current)return
   origin.current=null
   const row=latest.current
   const to=row.getBoundingClientRect()
   const flight=row.animate([{transform:`translate(${from.left-to.left}px,${from.top-to.top}px)`},{transform:'translate(0,0)'}],{duration:420,easing:'cubic-bezier(.2,.75,.2,1)'})
   return ()=>flight.cancel()
 },[drawCount])
 return <div className="draw-layout"><section className="panel"><h2>Holiday turn draw</h2><p className="sub">Spin once to draw the whole party.</p>
 <div className="reel"><div className="eyebrow">{complete?'Draw complete':'Draw '+(drawCount+1)+' / '+order.length}</div>
 <div className="slot-window" style={{'--facet-height':facetHeight+'px'}} aria-hidden="true">{running?<div className="slot-strip" ref={reel} key={drawCount}>{facets.map((p,i)=><div className="slot-facet" key={i} style={{transform:`rotateX(${-i*step}deg) translateZ(${radius}px)`}}>{strip.length===1&&i%2===1?'❄':<NameCard player={p}/>}</div>)}</div>:<div className="slot-stop">{complete?'✦':'❄　❄　❄'}</div>}</div>
 <div className="reel-actions">
 {complete?<button className="primary" onClick={()=>update(current=>({...current,phase:'play'}))}>Start gift exchange →</button>:<button className="primary" disabled={running} onClick={()=>update(current=>({...current,drawStarted:true,drawMotion:'spin',drawCount:0}))}>{running?'Drawing names…':'Spin the reel'}</button>}
 {!running&&!complete&&<button className="still-draw" onClick={()=>update(current=>({...current,drawStarted:true,drawMotion:'still',drawCount:0}))}>Draw without motion</button>}
 </div>
 </div></section>
 <section className="panel"><div className="row"><h2>Turn order</h2><span className="count">{drawCount} / {order.length}</span></div>
 {!drawCount&&<p>The first name drawn goes first.</p>}
 <ol className="draw-order" aria-live="polite" aria-relevant="additions">{order.slice(0,drawCount).map((id,i)=><li key={id}><span className="place">{i+1}</span><span ref={i===drawCount-1?latest:null}><NameCard player={byId.get(id)}/></span></li>)}</ol>
 </section></div>
}
