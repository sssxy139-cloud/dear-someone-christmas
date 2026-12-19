function remind(){
 animate(tray,[{scale:1},{scale:1.16},{scale:1}],450)
 tone(265,.16,0,178)
}
function resetCoin(){
 paid=retry=false;instruction();tray.hidden=false;pick.textContent='Grab a letter ↓';slot.classList.remove('lit')
 pick.setAttribute('aria-disabled',true);document.body.classList.remove('ready')
}
resetCoin()
function tilt(n){stick.style.setProperty('--tilt',n*24+'deg')}
stick.onpointerdown=e=>{
 if(busy)return
 stick.setPointerCapture(e.pointerId)
 const box=stick.getBoundingClientRect(),center=box.left+box.width/2
 let direction=0,repeat
 function steer(t){
  let x=(t.clientX-center)/box.width
  const d=Math.abs(x)<.1?0:Math.sign(x)
  if(d===direction)return
  clearInterval(repeat);direction=d;tilt(d)
  if(d){move(d);repeat=setInterval(()=>move(d),290)}
 }
 stick.onpointermove=steer
 stick.onlostpointercapture=()=>{clearInterval(repeat);stick.onpointermove=null;tilt(0)}
 steer(e)
}
document.addEventListener('keydown',e=>{if(!lobby.hidden&&!busy&&['ArrowLeft','ArrowRight'].includes(e.key))tilt(e.key==='ArrowLeft'?-1:1)})
document.addEventListener('keyup',()=>tilt(0))
let dragging=false
async function deposit(){
 if(busy||paid||lobby.hidden)return
 busy=true
 const a=coin.getBoundingClientRect(),b=slot.getBoundingClientRect()
 tone(880,.25);tone(1320,.3,.12)
 await animate(coin,[{rotate:'0deg'},{transform:'translate('+(b.x+b.width/2-a.x-a.width/2)+'px,'+(b.y+b.height/2-a.y-a.height/2)+'px) rotateX(85deg) scale(.65)'}],dragging?220:620)
 coin.style.translate='';tray.hidden=true;paid=true;busy=false;slot.classList.add('lit')
 document.body.classList.add('ready');pick.setAttribute('aria-disabled',false);instruction()
}
function instruction(){modes.textContent=paid?'Aim · Time your grab':'Insert a free coin to play'}
instruction()
coin.onpointerdown=e=>{
 if(busy||paid)return
 coin.setPointerCapture(e.pointerId)
 dragging=false
 coin.onpointermove=t=>{
 const x=t.clientX-e.clientX,y=t.clientY-e.clientY
 if(Math.hypot(x,y)>6)dragging=true
 if(dragging)coin.style.translate=x+'px '+y+'px'
 }
 coin.onpointercancel=()=>{coin.style.translate='';coin.onpointermove=null}
 coin.onpointerup=t=>{
 coin.onpointermove=null
 const b=slot.getBoundingClientRect()
 if(!dragging||Math.hypot(t.clientX-b.x-b.width/2,t.clientY-b.y-b.height/2)<38)deposit()
 else{coin.style.translate='';remind()}
 }
}
coin.onclick=e=>{if(!e.detail)deposit()}
function frameGrip(multiplier=1){
 const cab=$('.cabinet'),height=cab.offsetHeight,width=cab.offsetWidth
 const scale=Math.min(lobby.clientHeight/(height*.33),innerWidth/(width*.49))*multiplier
 const x=width*(.04-pos*.22275)*scale
 const y=lobby.clientHeight*.49-cab.offsetTop-height*.35+height*(multiplier>1?-.003:.038)*scale
 return 'translate('+x+'px,'+y+'px) scale('+scale+')'
}
function focusOnGrip(scale=1){
 lobby.classList.add('focusing')
 $('.cabinet').style.transform=frameGrip(scale)
}
function zoomOut(){
 $('.cabinet').style.transform=''
 lobby.classList.remove('focusing')
}
const waitMotion=ms=>new Promise(done=>setTimeout(done,reduced?0:ms))
const animals=['Rabbit','Cat','Bear','Dog']
const prizes=['☘','♛','☀','✿']
const unlocked=new Set(JSON.parse(localStorage.huntRewards||'[]'))

$('.cabinet').insertAdjacentHTML('beforeend','<div id="mail"></div>')
function sticker(i){
 let btn=document.createElement('button')
 btn.type='button';btn.textContent=prizes[i];btn.title=animals[i]+' reward'
 btn.onclick=()=>{current.decals.push({icon:prizes[i],x:80,y:75,r:5,size:8});dirty=true;layout();selectSticker(current.decals.length-1);tone(990)}
 palette.append(btn)
}
unlocked.forEach(sticker)

// A concealed letter is picked independently of the moving paper props.
function fillEnvelope(el){
 el.note=drawLetter()
 dress(el,el.note)
}
const pile=[]
for(let i=0;i<13;i++){
 const el=document.createElement('div')
 el.className='env'
 const row=i<5?0:i<9?1:2
 const x=[[8,27,50,73,91],[16,41,67,86],[10,35,62,85]][row][i-[0,5,9][row]]
 const y=[88,74,61][row]+rand(10)-5
 const a=rand(68)-34
 el.innerHTML='<span class="wax"></span>'
 fillEnvelope(el)
 el.style.left=x+'%';el.style.top=y+'%';el.style.rotate=a+'deg'
 mail.append(el)
 const duration=4800+rand(3300)
 const motion=el.animate([
 {translate:'-24% 5%',rotate:(a-17)+'deg',transform:'rotateX(0deg)'},
 {translate:'3% -16%',rotate:(a+7)+'deg',transform:'rotateX(44deg)'},
 {translate:'23% 6%',rotate:(a+29)+'deg',transform:'rotateX(-16deg)'}
 ],{duration,delay:-rand(duration*2),iterations:Infinity,direction:'alternate',easing:'ease-in-out'})
 pile.push({el,motion})
 if(reduced)motion.pause()
}
function catchNearest(){
 for(const {motion} of pile)motion.pause()
 const center=e=>{let b=e.getBoundingClientRect();return [b.x+b.width/2,b.y+b.height/2]}
 const [x,y]=center(prize)
 const distance=e=>{const [u,v]=center(e);return Math.hypot(x-u,(y-v)*.8)}
 const el=pile.slice(9).map(p=>p.el).sort((a,b)=>distance(a)-distance(b))[0]
 const [u,v]=center(el),scale=mail.getBoundingClientRect().width/mail.offsetWidth
 el.style.zIndex=2
 el.animate([{}, {rotate:'-7deg',transform:'rotateX(0deg)',scale:String(prize.offsetWidth/el.offsetWidth)}],{duration:reduced?1:620,easing:'ease-in-out',fill:'forwards',id:'lift'})
 el.animate([{translate:'0 0'},{translate:((x-u)/scale)+'px '+((y-v)/scale)+'px'}],{duration:reduced?1:620,easing:'ease-in-out',fill:'forwards',composite:'add',id:'lift'})
 return el
}
function resumePile(){
 for(const {el,motion} of pile){
 el.getAnimations().filter(a=>a.id==='lift').forEach(a=>a.cancel())
 el.style.zIndex='';el.style.opacity=1
 if(!reduced)motion.play()
 }
}
lobby.insertAdjacentHTML('beforeend',`<svg id="visitor" aria-hidden="true" viewBox="0 0 155 116" fill="none" stroke="#8c2335" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2">
<path d="M9 100q58-5 120 0" />
<g class="peek"><path fill="#fff4df" d="M40 100q-7-25 15-38C28 9 54 9 68 58l11-1C84 4 112 2 92 62q22 11 16 38Z"/>
<path d="M54 39l7 16m30-21-5 19" stroke="#d6767a" stroke-width="4"/>
<path d="M59 79v2m30-2v2m-20 5q4 6 9 0m-6-2h3" />
<path d="M49 87l6-1m38 0 7 1" stroke="#de8d88" stroke-width="3"/>
<path fill="#fff4df" d="M47 100q7-12 14 0t-14 0m39 0q7-12 14 0t-14 0"/></g>
<path stroke="#607894" d="M121 25q-1 12-10 13 10 0 12 11 0-11 10-13-10 0-12-11Z"/>
<path d="M22 72q-16-10-8-14 5-2 7 4 6-9 10-3 2 5-9 13Z"/></svg>
<svg id="trail" aria-hidden="true" viewBox="0 0 240 65" fill="none" stroke="#8c2335" stroke-width="1.5"><path stroke-dasharray="4 5" d="M2 42Q65 9 110 37C151 66 163 18 141 22S126 74 212 20"/><path fill="#fff4df" d="M202 15l14 3 8-12-2 14 13 6-15 1-4 14-4-14-15-2 13-5Z"/></svg>`)

lobby.insertAdjacentHTML('afterbegin',`<svg aria-hidden="true" class="winter" viewBox="0 0 1400 360" preserveAspectRatio="none">
<defs><g id="fir"><path fill="#663024" d="M-5 0V-61H5V0Z"/><path fill="currentColor" d="M0-200L-38-121 -22-126 -54-71 -30-78 -69-15 0-28 60-14 32-75 49-71 19-130 34-126Z"/><path fill="#fff" opacity=".17" d="M0-200L-38-121 -22-126 -54-71 -30-78 -69-15 0-28Z"/><path fill="ivory" d="M0-201L-19-160 -5-168 0-164 5-170 16-163Z"/></g></defs>
<path fill="#e4e6d7" d="M0 120Q300 330 780 265T1400 85V360H0Z"/>
<g color="#91aba0"><use href="#fir" transform="translate(1310 204) scale(.72)"/><use href="#fir" transform="translate(93 227) scale(.48)"/></g>
<path fill="#fffefa" d="M0 178Q395 231 570 295T1400 154V360H0Z"/>
<g color="#245744"><use href="#fir" transform="translate(12 245) scale(.92)"/><use href="#fir" transform="translate(1386 209) scale(.93)"/></g>
<g color="#447562"><use href="#fir" transform="translate(70 264) scale(.41)"/><use href="#fir" transform="translate(1330 258) scale(.52)"/></g>
<path fill="#f4f2e8" d="M0 235Q530 370 1400 220V360H0Z"/></svg><div class="snowfall" aria-hidden="true"></div>`)
for(let i=0;i<42;i++){
 const flake=document.createElement('i')
 flake.style.cssText='left:'+rand(100)+'%;width:'+(3+rand(6))+'px;animation-duration:'+(10+rand(13))+'s;animation-delay:-'+rand(24)+'s'
 $('.snowfall').append(flake)
}
$('.peek').insertAdjacentHTML('beforeend','<path fill="#b1202c" d="M49 64Q61 12 111 46L104 52Q83 41 96 64Z"/><path fill="#fff" d="M48 60Q71 53 98 60L98 69Q72 62 48 70Z"/><circle cx="109" cy="49" r="7" fill="white"/>')
$('.cabinet').insertAdjacentHTML('beforeend',`<svg class="sprig" aria-hidden="true" viewBox="0 0 160 110"><path fill="#174834" d="M85 74Q63 68 54 92Q41 76 12 89Q20 69 3 57Q31 59 36 42Q52 60 85 61Z"/><path fill="#326749" d="M77 69Q89 42 71 27Q91 29 106 1Q113 22 140 15Q124 36 146 44Q108 49 87 75Z"/><path fill="none" stroke="#d7b665" stroke-width="2" d="M17 72L81 67 118 27"/><g fill="#bb1626" stroke="#7e1717" stroke-width="2"><circle cx="70" cy="60" r="15"/><circle cx="99" cy="63" r="15"/><circle cx="83" cy="86" r="16"/></g><path stroke="ivory" stroke-width="4" stroke-linecap="round" d="M63 55l3-2m26 6 3-3M75 82l4-4"/></svg>`)
