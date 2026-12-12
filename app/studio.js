import {useState} from 'react'
import {Portrait,Gift,features,inks,defaults} from './characters'
import './studio.css'

const palette = Object.keys(inks)
const faceRows = [
 ['hat','Hat',20], ['hair','Hair',38], ['eyes','Eyes',48],
 ['glasses','Glasses',57], ['nose','Nose',66], ['mouth','Mouth',75], ['outfit','Outfit',91]
]

function Arrows({label,value,position,cycle}){
 return <div className="cycle-row" role="group" aria-label={label} style={position==null?undefined:{top:position+'%'}}>
   <button type="button" aria-label={'Previous '+label.toLowerCase()} onClick={()=>cycle(-1)}>‹</button>
   <span className="cycle-label">{label}</span>
   <output className="cycle-value">{value}</output>
   <button type="button" aria-label={'Next '+label.toLowerCase()} onClick={()=>cycle(1)}>›</button>
 </div>
}

export function Studio({player,save}){
 const [draft,setDraft]=useState(()=>({...defaults,...player}))
 function selector(key,label,items,position){
   function cycle(direction){
     setDraft(current=>{
       const index=items.indexOf(current[key])
       return {...current,[key]:items[(index+direction+items.length)%items.length]}
     })
   }
   return <Arrows key={key} label={label} value={draft[key]} position={position} cycle={cycle}/>
 }
 const giftTop={Tall:25,Square:35,Wide:46}[draft.shape]
 return <form className="workshop-form" onSubmit={event=>{
   event.preventDefault()
   if(draft.name.trim())save({...draft,name:draft.name.trim()})
 }}>
 <label>Player name<input autoFocus required maxLength={32} value={draft.name} placeholder="Enter a name"
   onChange={event=>setDraft({...draft,name:event.target.value})}/></label>
 <div className="workbenches">
   <section className="workbench"><h3>Character</h3>
     <div className="feature-stage"><Portrait p={draft}/>
       {faceRows.map(([key,label,position])=>selector(key,label,features[key],position))}
     </div>
     <div className="color-rows">
       {selector('hairColor','Hair color',palette)}
       {selector('skin','Skin color',palette)}
       {selector('coat','Background',palette)}
     </div>
   </section>
   <section className="workbench"><h3>Gift</h3>
     <div className="feature-stage"><Gift p={draft}/>
       {selector('bow',draft.kind==='Bag'?'Handle & tag':'Ribbon',palette,giftTop-8)}
       {selector('kind','Package',['Box','Bag'],giftTop+6)}
       {selector('wrap','Paper',palette,(giftTop+94)/2)}
       {selector('shape','Shape',['Square','Tall','Wide'],84)}
     </div>
   </section>
 </div>
 <button className="primary save" disabled={!draft.name.trim()}>Save player</button>
 </form>
}
