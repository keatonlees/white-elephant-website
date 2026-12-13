export const fresh = () => ({phase:'lobby', players:[], limit:3, finalSwap:true, order:[], turn:0, active:null, gifts:{}, blocked:null, undo:[]})
export function draw(state, random = Math.random) {
  const order = state.players.map(p => p.id)
  for (let i=order.length-1; i>0; i--) {
    const j=Math.floor(random()*(i+1))
    ;[order[i],order[j]]=[order[j],order[i]]
  }
  return {...state, phase:'draw', order, active:order[0], gifts:Object.fromEntries(order.map(id=>[id,{holder:null,steals:0}])), undo:[]}
}
export function restriction(s,id) {
  const gift=s.gifts[id]
  if (gift.holder===s.active) return 'Already yours'
  if (gift.holder && gift.steals>=s.limit) return 'Locked'
  if (id===s.blocked) return 'No immediate steal-back'
  const wrapped=s.order.filter(key=>!s.gifts[key].holder)
  if (gift.holder && wrapped.length===1 && gift.holder===wrapped[0]) return 'Reserved so everyone can finish'
  if (!gift.holder) {
    if (s.phase==='swap') return 'Already opened'
    if (id===s.active) return 'You brought this'
    if (wrapped.length===2 && wrapped.find(key=>key!==id)===s.order[s.turn+1]) return 'Reserved to keep the final draw playable'
  }
  if (s.phase==='swap' && Object.values(s.gifts).some(g=>g.holder===s.active && g.steals>=s.limit)) return 'Your gift is locked'
  return ''
}
export function choose(s,id) {
  if (!['play','swap'].includes(s.phase) || restriction(s,id)) return s
  const {undo:history=[],...before}=s
  const old=s.gifts[id], gifts={...s.gifts,[id]:{holder:s.active,steals:old.steals+(old.holder?1:0)}}
  const undo=[...history,{...before,undo:[]}]
  if (s.phase==='swap') {
    const given=s.order.find(key=>s.gifts[key].holder===s.active)
    gifts[given]={...gifts[given],holder:old.holder}
    return {...s,gifts,phase:'done',undo}
  }
  if (old.holder) return {...s,gifts,active:old.holder,blocked:id,undo}
  const turn=s.turn+1
  if (turn<s.order.length) return {...s,gifts,turn,active:s.order[turn],blocked:null,undo}
  return {...s,gifts,turn,phase:s.finalSwap?'swap':'ready',active:s.order[0],blocked:null,undo}
}
export function undo(s) {
  if (!Array.isArray(s.undo) || !s.undo.length) return s
  const previous=s.undo[s.undo.length-1]
  return {...previous,undo:s.undo.slice(0,-1)}
}
