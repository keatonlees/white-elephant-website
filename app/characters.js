export const inks = {Cranberry:'#b84648', Pine:'#477069', Honey:'#d9a24c', Blue:'#668ba3', Plum:'#916b92', Mint:'#9bd2ba', Lilac:'#c4a1d9', Peach:'#e8aa86', Umber:'#915c48', Cocoa:'#684638', Rose:'#df969d', Black:'#202025'}
const backdrops = {
 Cranberry:'#efbdc8', Pine:'#b9d5c6', Honey:'#f6e1a9', Blue:'#bed9eb',
 Plum:'#d7c2df', Mint:'#d1efdf', Lilac:'#e6d7f4', Peach:'#f8dac4',
 Umber:'#e2c9b9', Cocoa:'#d5c0b9', Rose:'#f6d5dd', Black:'#ccd0d7'
}
const hairstyles = {
 'Side sweep':'M28 63Q18 25 58 24Q96 22 92 61L84 54L78 40Q62 54 40 51L33 64Z',
 Bob:'M24 82Q17 22 59 24Q104 21 95 84L84 80L82 48Q58 54 38 48L35 84Z',
 Curls:'M26 66Q15 56 24 48Q16 36 30 32Q30 20 46 24Q52 15 64 23Q77 16 85 28Q99 26 96 42Q107 52 94 62L85 57Q77 59 74 49Q64 60 55 50Q44 60 38 50L33 65Z',
 Spikes:'M27 62L21 35L31 39L31 23L45 31L55 17L63 28L78 18L78 30L94 25L91 57L81 46L68 52L62 45L46 55L42 47Z',
 Braids:'M29 58Q21 26 57 24Q95 22 92 59L82 52L76 42Q62 53 38 51Z M29 55Q14 60 22 71Q12 77 21 87Q14 95 24 103Q35 99 30 89Q40 80 30 73Q40 64 29 55Z M90 55Q105 60 98 71Q108 77 99 88Q107 95 96 103Q85 99 90 89Q80 81 90 73Q80 64 90 55Z'
}
export const features = {
 hat:['Santa','Beanie','Crown','Elf','Beret','Top hat','Party hat','Antlers','None'],
 hair:['None',...Object.keys(hairstyles)],glasses:['None','Round','Square'],
 eyes:['Dot','Dreamy','Wink','Round','Star','Side-eye'],
 nose:['Button','Carrot','Freckles','Rudolph','Triangle','Upturned'],
 mouth:['Smile','Grin','Surprised','Smirk','Tongue','Pout'],
 outfit:['Classic','Fair Isle','Overalls','Tuxedo','Santa coat']
}
export const defaults = {hat:'Santa',hair:'None',hairColor:'Cocoa',glasses:'None',eyes:'Dot',nose:'Button',mouth:'Smile',outfit:'Classic',skin:'Peach',coat:'Pine',wrap:'Cranberry',bow:'Honey',kind:'Box',shape:'Square'}

const outfits = {
 Classic:['#314849', <path d="m39 95 21 20 21-20" fill="#fbdda8"/>],
 'Fair Isle':['#963f4c', <g fill="none" stroke="#ffebc5" strokeWidth="3"><path d="m22 109 7 5 8-5 8 5 8-5 8 5 8-5 8 5 8-5 8 5 6-4M17 119h86"/></g>],
 Overalls:['#e9b764', <g fill="#396780"><path d="M32 98h8v13h40V98h8v23H32Z"/><rect x="36" y="106" width="48" height="17" rx="4"/><g fill="#ffc96a"><circle cx="37" cy="109" r="2"/><circle cx="83" cy="109" r="2"/></g></g>],
 Tuxedo:['#30303c', <><path d="m42 94 18 27 18-27" fill="#fff2da"/><path d="m50 98 10 4 10-4v10l-10-5-10 5Z" fill="#954457"/></>],
 'Santa coat':['#b53e45', <><path d="M55 96h10v25H55Z" fill="#fff1d5"/><path d="M15 116h90l2 5H13Z" fill="#493739"/><rect x="55" y="115" width="10" height="5" rx="1" fill="none" stroke="#ecc76c" strokeWidth="2"/></>]
}
function Eye({style,right}){
 if(style==='Dreamy'||(style==='Wink'&&right))return <path d="M-4 1q4-5 8 0" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
 if(style==='Star')return <path d="m0-6 2 4 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1Z" fill="#965921"/>
 if(style==='Round'||style==='Side-eye')return <><ellipse rx="6" ry={style==='Round'?7:4} fill="#fffbef" stroke="currentColor" strokeWidth="1.5"/><circle cx={style==='Round'?0:3} r="2.5"/></>
 return <ellipse rx="3" ry="4.5"/>
}
const noses = {
 Button:<ellipse cx="60" cy="71" rx="5" ry="3.7" fill="#ae6760"/>,
 Carrot:<path d="m58 66 14 6-15 3Z" fill="#db8040"/>,
 Freckles:<g fill="#392f37">{[40,45,50,70,75,80].map((x,i)=><circle key={x} cx={x} cy={73+i%2*2} r="1.4"/>)}</g>,
 Rudolph:<><circle cx="60" cy="71" r="6" fill="#b03242"/><ellipse cx="58" cy="69" rx="2" ry="1.4" fill="#ffe5ce"/></>,
 Triangle:<path d="m60 65 6 10H54Z" fill="#a66158"/>,
 Upturned:<path d="M55 71q2-5 6-4 6 0 4 5-3 4-8 1" fill="none" stroke="#965c54" strokeWidth="2" strokeLinecap="round"/>
}
const mouths = {
 Smile:<path d="M52 81q8 9 16 0" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>,
 Grin:<path d="M50 80h20q-9 19-20 0Z" fill="ivory" stroke="currentColor" strokeWidth="2"/>,
 Surprised:<ellipse cx="60" cy="84" rx="4" ry="6"/>,
 Smirk:<path d="M52 84q12 2 17-5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>,
 Tongue:<><path d="M51 80h18q-8 16-18 0Z"/><path d="M60 84h7v3q-4 7-7 0Z" fill="#df8192"/></>,
 Pout:<path d="M53 87q7-9 14 0" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
}
export function Portrait({p}){
 const a={...defaults,...p}
 const [fabric,detail]=outfits[a.outfit]||outfits.Classic
 const skin=inks[a.skin], dark='#392f37'
 const backdrop=backdrops[a.coat]??backdrops.Pine
 if (!p.hat && p.face) return <span className="portrait legacy" style={{background:backdrop}} aria-hidden="true">{p.face}</span>
 return <svg className="portrait" viewBox="0 0 120 120" aria-hidden="true">
 <rect width="120" height="120" rx="30" fill={backdrop}/><circle cx="88" cy="24" r="40" fill="#fff" opacity=".09"/>
 <path d="M12 125q4-39 48-39t48 39" fill={fabric}/>{detail}
 <g fill={skin}><circle cx="28" cy="66" r="9"/><circle cx="92" cy="66" r="9"/><rect x="29" y="29" width="62" height="69" rx="30"/></g>
 {hairstyles[a.hair]&&<path d={hairstyles[a.hair]} fill={inks[a.hairColor]}/>}
 <g fill="#b75b60" opacity=".38"><ellipse cx="38" cy="74" rx="7" ry="4"/><ellipse cx="82" cy="74" rx="7" ry="4"/></g>
 <g fill={dark} color={dark}>{[46,74].map((x,i)=><g key={x} transform={`translate(${x} 62)`}><Eye style={a.eyes} right={i===1}/></g>)}</g>
 {a.glasses!=='None'&&<g fill="none" stroke={dark} strokeWidth="3">{[46,74].map(x=><rect key={x} x={x-11} y="52" width="22" height="19" rx={a.glasses==='Round'?10:3}/>)}<path d="M57 59q3-3 6 0"/></g>}
 {noses[a.nose]}
 <g fill={dark} color={dark}>{mouths[a.mouth]}</g>
 {a.hat==='Santa'&&<><path d="M29 46Q39 7 70 8q15 0 22 16L76 20l12 22Z" fill="#b33e48"/><rect x="28" y="38" width="62" height="10" rx="5" fill="#fff1d3"/><circle cx="92" cy="25" r="7" fill="#fff1d3"/></>}
 {a.hat==='Beanie'&&<><path d="M28 46q0-32 32-32t32 32" fill="#d8a448"/><circle cx="60" cy="14" r="8" fill="#f3d494"/><rect x="27" y="36" width="66" height="12" rx="5" fill="#b87936"/></>}
 {a.hat==='Crown'&&<path d="m31 44-5-24 19 11 14-21 15 21 19-12-5 25Z" fill="#f5c35e" stroke="#a57137" strokeWidth="2"/>}
 {a.hat==='Elf'&&<><path d="M27 45Q37 14 78 7l17 2-19 12 14 23Z" fill="#35785a"/><path d="m28 41 60-4 2 7-10 7-7-7-10 8-7-7-10 7-6-6-10 5Z" fill="#af4050"/><circle cx="94" cy="9" r="4" fill="#eec06a"/></>}
 {a.hat==='Beret'&&<g transform="rotate(-9 59 34)"><ellipse cx="58" cy="31" rx="37" ry="16" fill="#8f446a"/><rect x="31" y="37" width="56" height="8" rx="4" fill="#663655"/><path d="m57 17 3-7" stroke="#663655" strokeWidth="4"/></g>}
 {a.hat==='Top hat'&&<><path d="m38 41-3-32h46l-3 32Z" fill="#303d49"/><path d="M38 34h41v7H38Z" fill="#c48a43"/><rect x="22" y="40" width="77" height="6" rx="3" fill="#28333d"/></>}
 {a.hat==='Party hat'&&<><path d="M36 44 59 5l24 39Z" fill="#a44962"/><path d="m45 28 21-10 4 7-31 14Z" fill="#f5ca76"/><circle cx="59" cy="6" r="4" fill="#f5ca76"/></>}
 {a.hat==='Antlers'&&<><path d="M31 45q29-18 58 0" stroke="#a63c42" strokeWidth="5" fill="none"/><path d="M40 39 26 24 24 9m3 17-12-5m17 11 3-13m45 20 14-15 2-15m-3 17 12-5m-17 11-3-13" fill="none" stroke="#845735" strokeWidth="5" strokeLinecap="round"/></>}
 </svg>
}
export function Gift({p}){
 const a={...defaults,...p}, bag=a.kind==='Bag',w=a.shape==='Tall'?51:a.shape==='Wide'?81:66,h=a.shape==='Tall'?63:a.shape==='Wide'?42:53
 const x=(100-w)/2,y=88-h
 return <svg className="parcel" viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="90" rx={w*.53} ry="5" fill="#273c37" opacity=".14"/>
 {bag&&<><path d={`M35 ${y+4}q0-23 15-23t15 23`} fill="none" stroke={inks[a.bow]} strokeWidth="4"/><path d={`m${x} ${y+3} 5-12 10 4 7-10 11 9 14-7 10 16Z`} fill="#f8dfba"/></>}
 <rect x={x} y={y} width={w} height={h} rx={bag?4:2} fill={inks[a.wrap]}/>
 <path d={`M${x+w-9} ${y}h9v${h}h-13Z`} fill="#1b2527" opacity=".17"/>
 {Array.from({length:12},(_,i)=><path key={i} d={`M${x+6+(i%4)*(w-13)/4} ${y+8+Math.floor(i/4)*(h-8)/3}l2 3-2 3-2-3Z`} fill="#fff" opacity=".42"/>)}
 {!bag?<><rect x={x-2} y={y-2} width={w+4} height="10" rx="2" fill={inks[a.wrap]} stroke="#332a281c"/><path d={`M50 ${y}v${h}`} stroke={inks[a.bow]} strokeWidth="10"/><path d={`M50 ${y}q-28-2-19-13 8-7 19 13 13-22 21-12 6 10-21 12Z`} fill="none" stroke={inks[a.bow]} strokeWidth="5"/></>:<path d={`m${x+w-20} ${y+4} 9 4-4 15-10-4Z`} fill={inks[a.bow]}/>}
 </svg>
}
