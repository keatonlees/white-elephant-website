import test from 'node:test'
import assert from 'node:assert/strict'
import {fresh,draw,choose,restriction,undo} from '../lib/game.mjs'

test('undo restores multiple actions in reverse order',()=>{
 const players=['a','b','c'].map(id=>({id}))
 const start={...draw({...fresh(),players,finalSwap:false},()=>0.99),phase:'play'}
 const first=choose(start,'b')
 const second=choose(first,'c')
 const third=choose(second,'a')
 assert.equal(third.undo.length,3)
 assert.deepEqual(undo(third),second)
 assert.deepEqual(undo(undo(third)),first)
 assert.deepEqual(undo(undo(undo(third))),start)
 assert.deepEqual(undo(start),start)
})

test('every legal route completes for small parties, including steals and final swaps',()=>{
 for(const count of [2,3,4]){
  const players=Array.from({length:count},(_,i)=>({id:String(i)}))
  const seen=new Set()
  function visit(s){
   const key=JSON.stringify(s)
   if(seen.has(key))return
   seen.add(key)
   const choices=s.order.filter(id=>!restriction(s,id))
   if(s.phase==='swap'||s.phase==='done'){
    assert.equal(new Set(Object.values(s.gifts).map(g=>g.holder)).size,count)
    assert.ok(Object.values(s.gifts).every(g=>g.holder!==null && g.steals<=s.limit))
    if(s.phase==='swap')for(const id of choices)visit(choose(s,id))
    return
   }
   assert.ok(choices.length,'Every picker has a legal choice')
   for(const id of choices){
    const old=s.gifts[id],next=choose(s,id)
    if(!old.holder)assert.notEqual(id,s.active)
    else{assert.equal(next.active,old.holder);assert.ok(restriction(next,id))}
    assert.equal(next.gifts[id].steals,old.steals+(old.holder?1:0))
    visit(next)
   }
  }
  visit({...draw({...fresh(),players,limit:2},()=>0.5),phase:'play'})
 }
})
