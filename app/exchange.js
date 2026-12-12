import {Gift,Portrait} from './characters'
import {restriction} from '../lib/game.mjs'
export function Locks({count,limit}){
 return <div className="meter" aria-label={count+' of '+limit+' steals used'}><span aria-hidden="true" className="locks">{Array.from({length:limit},(_,i)=><i key={i} className={i<count?'filled':''}/>)}</span><small>{count===limit?'Locked':count+' / '+limit+' steals'}</small></div>
}
function MovingGift({p,index}){
 return <span className="moving-gift" style={{viewTransitionName:"parcel-"+index}}><Gift p={p}/></span>
}
export function Exchange({s,pick,finish}){
 const player=id=>s.players.find(p=>p.id===id)
 const wrapped=s.players.filter(p=>!s.gifts[p.id].holder)
 const done=s.phase==='done', ready=s.phase==='ready', swapping=s.phase==='swap'
 return <div className="board">
 {!done&&<div className="turnbar" aria-live="polite"><Portrait p={player(s.active)}/><div><div className="eyebrow">{ready?'Exchange complete':swapping?'Final swap':'Turn '+(s.turn+1)+' of '+s.order.length}</div><h2>{ready?'All gifts are open':player(s.active).name+' is picking'}</h2><p>{ready?'See where every gift landed.':swapping?'Swap an unlocked gift or keep the one in hand.':s.blocked?player(s.gifts[s.blocked].holder).name+' stole the gift from '+player(s.blocked).name+'. Choose again.':'Open from the pile or steal a gift from another player.'}</p></div>{(swapping||ready)&&<button className="primary" onClick={finish}>{ready?'Finish exchange':'Keep gift & finish'}</button>}</div>}
 {!done&&<section className="panel"><div className="row"><h2>Wrapped pile</h2><span className="count">{wrapped.length} unopened</span></div>{wrapped.length?<div className="tiles">{wrapped.map(p=>{const why=restriction(s,p.id);return <article className="tile" key={p.id}><MovingGift p={p} index={s.order.indexOf(p.id)}/><h3>From {p.name}</h3><Locks count={0} limit={s.limit}/><button disabled={!!why} onClick={()=>pick(p.id)}>{why||'Open gift'}</button></article>})}</div>:<p>Every gift has a holder.</p>}</section>}
 <section className="panel"><h2>{done?'Final pairings':'Players in turn order'}</h2><div className="tiles">{s.order.map((id,i)=>{
 const p=player(id),giver=s.players.find(g=>s.gifts[g.id].holder===id),active=!done&&!ready&&s.active===id
 const why=giver?restriction(s,giver.id):''
 return <article className={'tile seat'+(active?' active':'')} key={id}><div className="seat-number">{done?'Gift recipient':'Turn '+(i+1)}{active?' · Picking now':''}</div>
 <div className="held"><Portrait p={p}/>{giver&&<MovingGift key={giver.id} p={giver} index={s.order.indexOf(giver.id)}/>}</div><h3>{p.name}</h3>
 {giver?<><p>Holding {giver.name}’s gift</p><Locks count={s.gifts[giver.id].steals} limit={s.limit}/>{!ready&&!done&&<button className="steal" disabled={!!why} onClick={()=>pick(giver.id)}>{why||(swapping?'Swap gifts':'Steal gift')}</button>}</>:<p>{active?'Choosing a gift':'Waiting for a gift'}</p>}</article>
 })}</div></section></div>
}
