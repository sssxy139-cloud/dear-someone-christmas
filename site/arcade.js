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
