import {Gift,Portrait} from './characters'
import {useRef,useState} from 'react'
import {downloadPairingPhoto} from './pairing-photo'
import {restriction,undo} from '../lib/game.mjs'
import './exchange.css'

function Locks({count,limit}){
 const description=count+' of '+limit+' steals used'
 return <span className="locks" role="img" aria-label={description} title={description}>{Array.from({length:limit},(_,i)=><i key={i} className={i<count?'filled':''}/>)}</span>
}
function MovingGift({p,index}){
 return <span className="moving-gift" style={{viewTransitionName:"parcel-"+index}}><Gift p={p}/></span>
}
export function Exchange({s,pick,finish,onUndo}){
 const seats=useRef(null)
 const [photoStatus,setPhotoStatus]=useState('idle')
 async function savePhoto(){
   setPhotoStatus('saving')
   try{
     await downloadPairingPhoto(seats.current,s)
     setPhotoStatus('idle')
   }catch{
     setPhotoStatus('error')
   }
 }
 const player=id=>s.players.find(p=>p.id===id)
 const wrapped=s.players.filter(p=>!s.gifts[p.id].holder)
 const done=s.phase==='done', ready=s.phase==='ready', swapping=s.phase==='swap'
 return <div className="board">
 {!done&&<div className="turnbar" aria-live="polite"><Portrait p={player(s.active)}/><div><div className="eyebrow">{ready?'Exchange complete':swapping?'Final swap':'Turn '+(s.turn+1)+' of '+s.order.length}</div><h2>{ready?'All gifts are open':swapping?'Final swap':player(s.active).name+'’s turn'}</h2><p>{ready?'See where every gift landed.':swapping?'Swap your unlocked gift with another unlocked gift, or keep it and finish.':s.blocked?'Your gift was stolen. Choose an unopened gift or steal a different unlocked gift.':s.gifts[s.active]?.holder?'Open an unopened gift, or steal an unlocked gift from another player.':'Choose a gift from the wrapped pile.'}</p></div><div className="turn-actions">{Boolean(s.undo?.length)&&<button onClick={onUndo}>Undo last action ({s.undo.length})</button>}{(swapping||ready)&&<button className="primary" onClick={finish}>{ready?'Finish exchange':'Keep gift & finish'}</button>}</div></div>}
 {!done&&wrapped.length>0&&<section className="exchange-section">
   <div className="exchange-heading"><h2>Wrapped pile</h2><span className="count">{wrapped.length} unopened</span></div>
   <div className="exchange-line">{wrapped.map(p=>{
     const why=restriction(s,p.id)
     return <button className="exchange-item" key={p.id} disabled={!!why} title={why||'Open gift from '+p.name}
       aria-label={'Open gift from '+p.name+(why?'. '+why:'')} onClick={()=>pick(p.id)}>
       <MovingGift p={p} index={s.order.indexOf(p.id)}/>
       <Locks count={0} limit={s.limit}/>
       <strong>{p.name}’s</strong>{why&&<small>{why}</small>}
     </button>
   })}</div>
 </section>}
 <section className="exchange-section">
   <div className="exchange-heading"><h2>{done?'Final pairings':'Players in turn order'}</h2>
     {done&&<button onClick={savePhoto} disabled={photoStatus==='saving'}>{photoStatus==='saving'?'Saving…':'Download PNG'}</button>}
   </div>
   {done&&photoStatus==='error'&&<small role="alert">The photo couldn’t be saved. Please try again.</small>}
   <div className="exchange-line" ref={seats}>{s.order.map((id,i)=>{
     const p=player(id), giver=s.players.find(g=>s.gifts[g.id].holder===id)
     const active=!done&&!ready&&s.active===id
     const interactive=giver&&!done&&!ready
     const why=interactive?restriction(s,giver.id):''
     const Item=interactive?'button':'div'
     const action=swapping?'Swap gifts with ':'Steal the gift held by '
     return <Item className={'exchange-item seat'+(active?' picking':'')} key={id}
       {...(interactive?{disabled:!!why,title:why||action+p.name,'aria-label':action+p.name+'. From '+giver.name+'. '+s.gifts[giver.id].steals+' of '+s.limit+' steals used. '+why,onClick:()=>pick(giver.id)}:{})}>
       <span className="seat-number">{done?'Gift recipient':'Turn '+(i+1)}{active?' · Picking now':''}</span>
       <span className="held"><Portrait p={p}/>{giver&&<MovingGift p={giver} index={s.order.indexOf(giver.id)}/>}</span>
       {giver&&<Locks count={s.gifts[giver.id].steals} limit={s.limit}/>}
       <strong>{p.name}</strong>
       <small>{giver?'Holding '+giver.name+'’s gift':active?'Choosing a gift':'Waiting for a gift'}</small>
       {why&&<small>{why}</small>}
     </Item>
   })}</div>
 </section></div>
}
