'use client'
import {useEffect,useRef,useState} from 'react'
import {flushSync} from 'react-dom'
import {choose,draw,fresh,undo} from '../lib/game.mjs'
import {Gift,Portrait as Face,defaults} from './characters'
import {TurnDraw} from './turn-draw'
import {Studio} from './studio'
import {Exchange} from './exchange'
import {Postcard} from './art'

const key='white-elephant-club-v1'
const initialPlayer=()=>({id:crypto.randomUUID(),name:'',...defaults})
function Modal({title,close,children}){
 const ref=useRef(null)
 useEffect(()=>{const el=ref.current;el.showModal();return ()=>el.close()},[])
 return <dialog aria-label={title} ref={ref} onCancel={close}><div className="row"><h2>{title}</h2><button className="quiet" aria-label="Close" onClick={close}>×</button></div>{children}</dialog>
}
export default function Home(){
 const [s,set]=useState(fresh),[loaded,load]=useState(false),[saveError,fail]=useState(false),[editor,edit]=useState(null),[modal,show]=useState('')
 useEffect(()=>{try{const raw=localStorage.getItem(key);if(raw)set(JSON.parse(raw))}catch{fail(true)}load(true)},[])
 useEffect(()=>{if(loaded){try{localStorage.setItem(key,JSON.stringify(s));fail(false)}catch{fail(true)}}},[s,loaded])
 const lobby=s.phase==='lobby', done=s.phase==='done', drawing=s.phase==='draw'
 const setRule=(k,v)=>set({...s,[k]:v})
 const begin=()=>set({...s,phase:'review'})
 function pickGift(id){
   const update=()=>set(previous=>choose(previous,id))
   if(document.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
     document.startViewTransition(()=>flushSync(update))
   }else{
     update()
   }
 }
 return <><header><div className="brand"><span className="logo">❄</span> White Elephant Club</div><button className="rules" onClick={()=>show('rules')}><b>?</b> Game rules</button></header>
 <main className={!lobby&&!drawing?'exchange-page':undefined}>{lobby&&<section className="hero"><div className="intro"><div className="eyebrow"><span/> HOLIDAY GIFT EXCHANGE</div><h1>White <em>Elephant</em></h1><p>Gather your friends, wrap a gift, and let the stealing begin.</p></div><div className="postcard"><Postcard/></div></section>}
 <nav aria-label="Game progress">{['The lobby','Turn draw','Gift exchange','Results'].map((v,i)=><span key={v} aria-current={(lobby||s.phase==='review'?0:drawing?1:done?3:2)===i?'step':undefined}><small>0{i+1}</small>{v}</span>)}</nav>
 {lobby?<div className="columns"><section className="panel"><div className="row"><h2>Guest list</h2><span className="count">{s.players.length} players</span></div><p className="sub">Add each player and the gift they brought.</p>
 {s.players.length===0?<div className="empty"><div className="emptyArt"><Gift p={{wrap:'Pine',bow:'Honey',shape:'Square'}}/><Gift p={{wrap:'Cranberry',bow:'Honey',shape:'Tall'}}/></div><h3>Who’s joining the exchange?</h3><p>Create the first character to join the party.</p></div>:s.players.map(p=><div className="player" key={p.id}><Face p={p}/><strong>{p.name}</strong><Gift p={p}/><button onClick={()=>edit(p)}>Edit</button><button aria-label={'Remove '+p.name} onClick={()=>setRule('players',s.players.filter(q=>q.id!==p.id))}>×</button></div>)}
 <button className="primary add" disabled={!loaded} onClick={()=>edit(initialPlayer())}>＋ Add player</button></section>
 <aside className="panel"><h2>House rules</h2><p className="sub">Set the house rules for your exchange.</p><div className="setting"><div><strong>Steal limit</strong><p>Maximum steals per gift</p></div><div className="stepper"><button aria-label="Decrease steal limit" disabled={s.limit<=1} onClick={()=>setRule('limit',s.limit-1)}>−</button>{s.limit}<button aria-label="Increase steal limit" disabled={s.limit>=9} onClick={()=>setRule('limit',s.limit+1)}>+</button></div></div><div className="setting"><div><strong>Final swap</strong><p>First player gets one last swap</p></div><button role="switch" aria-label="Final swap" aria-checked={s.finalSwap} className="toggle" onClick={()=>setRule('finalSwap',!s.finalSwap)}><i/></button></div>
 <button className="begin" disabled={s.players.length<2} onClick={begin}>Begin exchange <span>→</span></button>{s.players.length<2&&<p className="hint">Add at least 2 players to begin.</p>}</aside></div>
 :s.phase==='review'?<section className="panel review"><p className="eyebrow">READY TO PLAY</p><h2>Review the house rules</h2><p>Make sure everyone agrees before drawing the turn order.</p><dl><div><dt>Players</dt><dd>{s.players.length}</dd></div><div><dt>Steals per gift</dt><dd>{s.limit}</dd></div><div><dt>Opening a gift</dt><dd>Doesn’t count as a steal</dd></div><div><dt>Steal-back</dt><dd>Can’t immediately take the same gift back</dd></div><div><dt>Final swap</dt><dd>{s.finalSwap?'First player gets one swap with an unlocked gift':'Off'}</dd></div></dl><div className="review-actions"><button onClick={()=>setRule('phase','lobby')}>Back to settings</button><button className="primary" onClick={()=>set(draw(s))}>Draw turn order →</button></div></section>
 :drawing?<TurnDraw game={s} update={set}/>
 :<Exchange s={s} pick={pickGift} finish={()=>setRule('phase','done')} onUndo={()=>set(undo(s))}/>}
 <footer><span>❄ &nbsp; {saveError?'Browser save unavailable':loaded?'Saved on this device':'Loading local save…'}</span>{!lobby&&<button onClick={()=>show('reset')}>New game</button>}</footer></main>
 {editor&&<Modal title={editor.name?'Edit player':'Create a player'} close={()=>edit(null)}><Studio player={editor} save={p=>{setRule('players',s.players.some(q=>q.id===p.id)?s.players.map(q=>q.id===p.id?p:q):[...s.players,p]);edit(null)}}/></Modal>}
 {modal==='rules'&&<Modal title="House rules" close={()=>show('')}><ol className="instructions"><li>Each player brings a wrapped gift. Add everyone, then draw the turn order.</li><li>Open another player’s gift or steal an unlocked gift. Opening counts as zero steals.</li><li>If your gift is stolen, pick again immediately. You can’t take that gift straight back.</li><li>Gifts lock at the steal limit. The picker reserves a legal opening for the last player when needed.</li><li>With final swap enabled, the first player can exchange their unlocked gift for another unlocked gift.</li></ol><button onClick={()=>show('')}>Got it</button></Modal>}
 {modal==='reset'&&<Modal title="Start a new game?" close={()=>show('')}><p>This clears the saved exchange on this device.</p><button onClick={()=>show('')}>Cancel</button> <button className="primary" onClick={()=>{set(fresh());show('')}}>New game</button></Modal>}</>
}

