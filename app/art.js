'use client'
import {useEffect,useRef} from 'react'

// A two-ink winter postcard, drawn locally so the lobby works without image services.
export function Postcard(){
 const ref=useRef(null)
 useEffect(()=>{
  const c=ref.current.getContext('2d')
  c.setTransform(2,0,0,2,0,0)
  const green='#254c40',snow='#fff6dc',red='#bb4334'
  const poly=(points,color)=>{c.fillStyle=color;c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill()}
  const oval=(x,y,rx,ry,color)=>{c.fillStyle=color;c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fill()}
  const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
  rect(0,0,480,230,'#c9dbce')
  oval(348,49,29,29,'#f5d59a')
  poly([[0,132],[84,69],[132,111],[205,51],[299,132],[359,82],[480,147],[480,230],[0,230]],'#92ad9c')
  function tree(x,y,h,color){rect(x-h*.025,y-h*.22,h*.05,h*.24,color);for(let i=0;i<3;i++){const top=y-h+i*h*.20,w=h*(.14+i*.055);poly([[x,top],[x-w,top+h*.54],[x+w,top+h*.54]],color)}}
  for(const [x,y,h] of [[4,161,109],[56,154,85],[95,150,50],[369,150,78],[405,151,102],[448,150,125],[478,159,82]])tree(x,y,h,'#5e8271')
  oval(205,224,390,91,snow)
  tree(30,197,135,green);tree(76,186,73,green);tree(449,191,145,green);tree(411,185,78,green)
  oval(238,197,84,7,'#d2d7bd')
  // Elephant with a curled trunk, knitted scarf and Santa cap.
  c.lineJoin='round';c.lineCap='round';c.lineWidth=2.4;c.strokeStyle=green
  function shape(path,fill){const p=new Path2D(path);c.fillStyle=fill;c.fill(p);c.stroke(p)}
  shape('M214 122 Q235 107 264 122 Q283 132 279 159 L277 190 Q275 195 263 192 L259 171 L244 172 L242 192 Q235 196 226 191 L225 170 L210 164 Z','#eee6cb')
  shape('M234 112 Q224 84 200 93 Q178 95 176 117 L174 143 Q171 156 164 150 Q162 147 162 142 Q155 140 154 148 Q154 168 169 169 Q183 171 191 149 Q203 157 222 147 Z',snow)
  shape('M215 108 Q236 99 239 119 Q243 137 226 145 Q212 139 215 108 Z','#e2dabe')
  oval(190,121,2.3,3,green);oval(193,130,4.5,2.4,'#d9a393')
  shape('M181 102 Q187 77 215 65 Q224 67 231 83 L222 82 L216 98 Z',red)
  shape('M179 99 Q197 89 218 93 L221 102 Q200 99 181 110 Z',snow);oval(232,85,6,6,snow)
  shape('M206 149 Q224 150 237 138 L241 145 Q226 159 208 158 Z',red)
  shape('M232 150 L248 164 L243 177 L229 155 Z',red)
  c.strokeStyle=green;c.beginPath();c.moveTo(279,133);c.quadraticCurveTo(295,146,287,159);c.stroke()
  function gift(x,y,w,h,color,ribbon){rect(x,y,w,h,color);rect(x+w*.42,y,w*.15,h,ribbon);rect(x-2,y,w+4,4,color);poly([[x+w*.5,y],[x+w*.18,y-9],[x+w*.18,y-2]],ribbon);poly([[x+w*.5,y],[x+w*.79,y-10],[x+w*.84,y-4]],ribbon)}
  gift(301,168,37,25,red,snow);gift(329,176,25,19,'#bb883e',green)
  for(let i=0;i<95;i++){const x=(i*137+11)%480,y=(i*i*13+i*11+3)%201;if(x<150||x>295||y<61)oval(x,y,i%4===0?1.6:.9,1,snow)}
 },[])
 return <canvas ref={ref} width="960" height="460" aria-label="A scarf-wearing white elephant carrying holiday cheer through snowy evergreens" role="img"/>
}
