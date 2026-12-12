'use client'
import {useEffect,useRef,useState} from 'react'
import {choose,draw,fresh,restriction} from '../lib/game.mjs'
import {Postcard} from './art'

const key='white-elephant-club-v1'
const colors={Cranberry:'#b7473e',Pine:'#386654',Honey:'#c79440',Blue:'#648bab',Plum:'#926483'}
const faces=['🧑‍🎄','🧝','⛄','🦌','🐻‍❄️','🐧']
const initialPlayer=()=>({id:crypto.randomUUID(),name:'',face:faces[0],coat:'Pine',wrap:'Cranberry',bow:'Honey',shape:'Square'})
function Gift({p}){return <span aria-hidden="true" className={'gift '+p.shape} style={{'--wrap':colors[p.wrap],'--bow':colors[p.bow]}}><i/></span>}
function Face({p}){return <span className="face" style={{background:colors[p.coat]}}>{p.face}</span>}
function Modal({title,close,children}){
 const ref=useRef(null)
 useEffect(()=>{const el=ref.current;el.showModal();return ()=>el.close()},[])
 return <dialog ref={ref} onCancel={close}><div className="row"><h2>{title}</h2><button className="quiet" aria-label="Close" onClick={close}>×</button></div>{children}</dialog>
}
function Palette({label,value,set}){return <fieldset><legend>{label} · {value}</legend>{Object.entries(colors).map(([name,color])=><button type="button" key={name} aria-label={label+' '+name} aria-pressed={value===name} className="swatch" style={{background:color}} onClick={()=>set(name)}>{value===name?'✓':''}</button>)}</fieldset>}
function Editor({p,save,close}){
 const [d,set]=useState(p)
 const field=(k,v)=>set({...d,[k]:v})
 return <Modal title={p.name?'Edit player':'Add a player'} close={close}><form onSubmit={e=>{e.preventDefault();if(d.name.trim())save({...d,name:d.name.trim()})}}>
 <div className="preview"><Face p={d}/><span>+</span><Gift p={d}/></div>
 <label>Player name<input autoFocus required maxLength={32} value={d.name} onChange={e=>field('name',e.target.value)} placeholder="Enter a name"/></label>
 <fieldset><legend>Character</legend>{faces.map((f,i)=><button type="button" key={f} aria-label={['Santa','Elf','Snowman','Reindeer','Polar bear','Penguin'][i]} aria-pressed={d.face===f} className="option" onClick={()=>field('face',f)}>{f}</button>)}</fieldset>
 <Palette label="Character background" value={d.coat} set={v=>field('coat',v)}/><Palette label="Wrapping paper" value={d.wrap} set={v=>field('wrap',v)}/><Palette label="Ribbon" value={d.bow} set={v=>field('bow',v)}/>
 <fieldset><legend>Gift shape</legend>{['Square','Tall','Wide'].map(v=><button type="button" className="option" aria-pressed={v===d.shape} key={v} onClick={()=>field('shape',v)}>{v}</button>)}</fieldset><button className="primary" disabled={!d.name.trim()}>Save player</button></form></Modal>
}
function Reel({names,revealed,advance}){
 const [spinning,spin]=useState(false), [tick,step]=useState(0)
 const callback=useRef(advance)
 useEffect(()=>{callback.current=advance},[advance])
 useEffect(()=>{
   if(!spinning)return
   const interval=setInterval(()=>step(n=>n+1),75)
   const finish=setTimeout(()=>{spin(false);callback.current()},900)
   return ()=>{clearInterval(interval);clearTimeout(finish)}
 },[spinning])
 return <div className="reel"><div className="eyebrow">DRAW {Math.min(revealed+1,names.length)} / {names.length}</div><div className="window">{spinning?names[tick%names.length]:revealed?names[revealed-1]:'❄　❄　❄'}</div>{revealed<names.length&&<button className="primary" disabled={spinning} onClick={()=>spin(true)}>{spinning?'Drawing…':'Spin the reel'}</button>}</div>
}
export default function Home(){
 const [s,set]=useState(fresh),[loaded,load]=useState(false),[saveError,fail]=useState(false),[editor,edit]=useState(null),[modal,show]=useState(''),[revealed,reveal]=useState(0)
 useEffect(()=>{try{const raw=localStorage.getItem(key);if(raw)set(JSON.parse(raw))}catch{fail(true)}load(true)},[])
 useEffect(()=>{if(loaded){try{localStorage.setItem(key,JSON.stringify(s));fail(false)}catch{fail(true)}}},[s,loaded])
 useEffect(()=>{if(s.phase!=='draw')return;reveal(0);},[s.phase,s.order.length])
 const person=id=>s.players.find(p=>p.id===id)
 const lobby=s.phase==='lobby', done=s.phase==='done', drawing=s.phase==='draw'
 const setRule=(k,v)=>set({...s,[k]:v})
 const begin=()=>set(draw(s))
 return <><header><div className="brand"><span className="logo">❄</span> White Elephant Club</div><button className="rules" onClick={()=>show('rules')}><b>?</b> Game rules</button></header>
 <main><section className="hero"><div className="intro"><div className="eyebrow"><span/> HOLIDAY GIFT EXCHANGE</div><h1>White Elephant<span>.</span></h1><p>{lobby?'Gather your friends, wrap a gift, and let the stealing begin.':done?'The gifts have found their homes. Happy holidays!':drawing?'A little holiday luck decides who goes first.':'One gift per guest. A little friendly stealing encouraged.'}</p></div><div className="postcard"><Postcard/></div></section>
 <nav aria-label="Game progress">{['The lobby','Turn draw','Gift exchange','Results'].map((v,i)=><span key={v} aria-current={(lobby?0:drawing?1:done?3:2)===i?'step':undefined}><small>0{i+1}</small>{v}</span>)}</nav>
 {lobby?<div className="columns"><section className="panel"><div className="row"><h2>Player roster</h2><span className="count">{s.players.length} players</span></div><p className="sub">Add each player and the gift they brought.</p>
 {s.players.length===0?<div className="empty"><div className="emptyArt"><Gift p={{wrap:'Pine',bow:'Honey',shape:'Square'}}/><Gift p={{wrap:'Cranberry',bow:'Honey',shape:'Tall'}}/></div><h3>Who’s joining the exchange?</h3><p>Your players and their gifts will appear here.</p></div>:s.players.map(p=><div className="player" key={p.id}><Face p={p}/><strong>{p.name}</strong><Gift p={p}/><button onClick={()=>edit(p)}>Edit</button><button aria-label={'Remove '+p.name} onClick={()=>setRule('players',s.players.filter(q=>q.id!==p.id))}>×</button></div>)}
 <button className="primary add" disabled={!loaded} onClick={()=>edit(initialPlayer())}>＋ Add player</button></section>
 <aside className="panel"><h2>Lobby settings</h2><p className="sub">Set the house rules for your exchange.</p><div className="setting"><div><strong>Steal limit</strong><p>Maximum steals per gift</p></div><div className="stepper"><button aria-label="Decrease steal limit" disabled={s.limit<=1} onClick={()=>setRule('limit',s.limit-1)}>−</button>{s.limit}<button aria-label="Increase steal limit" disabled={s.limit>=9} onClick={()=>setRule('limit',s.limit+1)}>+</button></div></div><div className="setting"><div><strong>Final swap</strong><p>First player gets one last swap</p></div><button role="switch" aria-label="Final swap" aria-checked={s.finalSwap} className="toggle" onClick={()=>setRule('finalSwap',!s.finalSwap)}><i/></button></div>
 <button className="begin" disabled={s.players.length<2} onClick={begin}>Begin exchange <span>→</span></button>{s.players.length<2&&<p className="hint">Add at least 2 players to begin.</p>}</aside></div>
 :drawing?<section className="panel draw"><h2>Holiday turn draw</h2><p className="sub">Pull the reel to reveal the next player.</p><Reel names={s.order.map(id=>person(id).name)} revealed={revealed} advance={()=>reveal(n=>Math.min(n+1,s.order.length))}/><ol aria-live="polite">{s.order.slice(0,revealed).map(id=><li key={id}><Face p={person(id)}/> {person(id).name}</li>)}</ol>{revealed<s.order.length?<button onClick={()=>reveal(s.order.length)}>Reveal all</button>:<button className="primary" onClick={()=>setRule('phase','play')}>Start gift exchange →</button>}</section>
 :done?<section className="panel"><div className="row"><h2>Final gift exchange</h2><button onClick={()=>show('reset')}>New game</button></div>{s.order.map(id=>{const giver=person(s.order.find(k=>s.gifts[k].holder===id));return <div className="player" key={id}><Face p={person(id)}/><strong>{person(id).name}</strong><Gift p={giver}/><span>Gift from {giver.name}</span></div>})}</section>
 :<div className="columns"><section className="panel"><h2>{s.phase==='ready'?'All gifts are open':s.phase==='swap'?'Final swap':person(s.active).name+'’s turn'}</h2><p className="sub">{s.phase==='swap'?person(s.active).name+' can swap with an unlocked gift or keep their own.':s.phase==='ready'?'Finish to see where every gift landed.':'Open a wrapped present or steal an unlocked gift.'}</p><div className="giftgrid">{s.players.map(p=>{const g=s.gifts[p.id],why=restriction(s,p.id);return <button className="giftcard" key={p.id} disabled={!!why||s.phase==='ready'} onClick={()=>set(choose(s,p.id))}><Gift p={p}/><strong>From {p.name}</strong><span>{g.holder?'Held by '+person(g.holder).name:'Wrapped'}</span><small>{g.steals} / {s.limit} steals</small><em>{why||(g.holder?'Steal gift':'Open gift')}</em></button>})}</div>{['ready','swap'].includes(s.phase)&&<button className="primary" onClick={()=>setRule('phase','done')}>{s.phase==='swap'?'Keep gift & finish':'Finish exchange'}</button>}</section><aside className="panel"><h2>Turn order</h2>{s.order.map((id,i)=><div className="player" key={id}><small>{i+1}</small><Face p={person(id)}/><strong>{person(id).name}</strong>{s.active===id&&s.phase!=='ready'?'Picking':i<s.turn?'✓':''}</div>)}</aside></div>}
 <footer><span>❄ &nbsp; {saveError?'Browser save unavailable':loaded?'Saved on this device':'Loading local save…'}</span>{!lobby&&!done&&<button onClick={()=>show('reset')}>New game</button>}</footer></main>
 {editor&&<Editor p={editor} close={()=>edit(null)} save={p=>{setRule('players',s.players.some(q=>q.id===p.id)?s.players.map(q=>q.id===p.id?p:q):[...s.players,p]);edit(null)}}/>}
 {modal==='rules'&&<Modal title="House rules" close={()=>show('')}><ol className="instructions"><li>Each player brings a wrapped gift. Add everyone, then draw the turn order.</li><li>Open another player’s gift or steal an unlocked gift. Opening counts as zero steals.</li><li>If your gift is stolen, pick again immediately. You can’t take that gift straight back.</li><li>Gifts lock at the steal limit. The picker reserves a legal opening for the last player when needed.</li><li>With final swap enabled, the first player can exchange their unlocked gift for another unlocked gift.</li></ol><button onClick={()=>show('')}>Got it</button></Modal>}
 {modal==='reset'&&<Modal title="Start a new game?" close={()=>show('')}><p>This clears the saved exchange on this device.</p><button onClick={()=>show('')}>Cancel</button> <button className="primary" onClick={()=>{set(fresh());show('')}}>New game</button></Modal>}</>
}

