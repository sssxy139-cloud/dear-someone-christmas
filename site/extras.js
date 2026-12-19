claw.append(cord)
let paid=false,retry=false,rare=false
function celebrate(gold){
 if(reduced)return
 const g=fx.getContext('2d'),w=fx.width=innerWidth,h=fx.height=innerHeight,t0=performance.now()
 const dots=Array.from({length:gold?260:54},(_,i)=>{
 const burst=i>=54,a=Math.random()*6.28,v=55+Math.random()*144
 return {burst,x:burst?w*[.18,.82,.5][i%3]:w/2,y:burst?h*[.34,.42,.2][i%3]:h*.53,dx:burst?v*Math.cos(a):(Math.random()-.5)*w*.9,dy:burst?v*Math.sin(a):-100-Math.random()*420,delay:burst?(i%3)*.28:0,color:['#fff6cf','#a32c44','#e4a541','#fff','#912439'][i%5]}
 })
 function frame(now){
 const time=(now-t0)/1000;g.clearRect(0,0,w,h)
 if(time>2.8)return
 for(const d of dots){
 const t=time-d.delay;if(t<0)continue
 g.save();g.globalAlpha=Math.min(1,Math.max(0,(d.burst?1.55:2.3)-t));g.translate(d.x+d.dx*t,d.y+d.dy*t+(d.burst?65:300)*t*t);g.rotate(d.burst?Math.atan2(d.dy+t*130,d.dx):t*d.dx*.03)
 g.fillStyle=d.color
 if(d.burst)g.fillRect(-8,0,12,2)
 else{g.font='18px serif';g.fillText(d.dx>0?'✦':'❄',0,0)}
 g.restore()
 }
 requestAnimationFrame(frame)
 }
 requestAnimationFrame(frame)
}
const owned=new Set(JSON.parse(localStorage.stampBook||'[]'))
function collect(){
 owned.add(current.animal);if(rare)owned.add(4)
 localStorage.stampBook=JSON.stringify([...owned])
 celebrate(rare)
}
function modal(title,body){
 extras.classList.remove('pressing');extras.innerHTML='<button style="float:right" onclick="extras.close()">Close ×</button><h1>'+title+'</h1>'+body;extras.showModal()
}
album.onclick=()=>{
 modal('Stamp book','<p>'+owned.size+' / 5 collected · Catch a letter to collect its stamp.</p><div class="grid">'+['Rabbit','Cat','Bear','Dog','Golden rabbit'].map((name,i)=>'<div class="'+(owned.has(i)?'':'locked')+'"><i class="stamp s'+i+'"></i>'+name+'</div>').join('')+'</div>')
}
all('.env').forEach(el=>el.insertAdjacentHTML('beforeend','<span class="wax"></span>'))
function waxStyle(){
 if(extras.querySelector('#bunny')){
 bunny.setAttribute('aria-pressed',!current.mono);monogram.setAttribute('aria-pressed',!!current.mono)
 all('[data-h]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.h===(current.hue||0)))
 }
 const letter=current.initial||Array.from(current.from.trim())[0]?.toUpperCase()||'D'
 all('#extras .wax,#preview .wax').forEach(el=>{el.textContent=current.mono?letter:'';el.style.filter='hue-rotate('+(current.hue||0)+'deg)'})
}
function layout(){
 waxStyle()
 $('#preview').classList.toggle('gold',!!current.gold)
 all('article .decal').forEach(el=>el.remove())
 current.decals??=[]
 current.decals.forEach((d,i)=>{
 const el=document.createElement('span');el.className='decal';el.textContent=d.icon
 $('article').append(el)
 function place(){Object.assign(el.style,{left:d.x+'%',top:d.y+'%',rotate:d.r+'deg',fontSize:d.size+'cqw'})}
 place()
 if(editor.hidden)return
 el.onpointerdown=e=>{
 e.preventDefault();el.setPointerCapture(e.pointerId);selectSticker(i)
 el.onpointermove=t=>{
 const b=$('article').getBoundingClientRect()
 d.x=Math.max(6,Math.min(94,100*(t.clientX-b.left)/b.width));d.y=Math.max(8,Math.min(92,100*(t.clientY-b.top)/b.height));place();dirty=true
 }
 el.onlostpointercapture=()=>el.onpointermove=null
 }
 })
}
tools.innerHTML='<div id="palette"></div><div id="modify" hidden></div>'
let chosen=-1
function selectSticker(i){
 chosen=i;modify.hidden=i<0
 all('.decal').forEach((e,n)=>e.classList.toggle('chosen',n===i))
}
for(const icon of ['♥','✦','❀','☾','✉']){
 const btn=document.createElement('button');btn.type='button';btn.textContent=icon;btn.title='Add sticker'
 btn.onclick=()=>{current.decals.push({icon,x:83,y:79,r:-10,size:7});dirty=true;layout();selectSticker(current.decals.length-1);tone(840)}
 palette.append(btn)
}
for(const [name,action] of [['↻',d=>d.r+=20],['−',d=>d.size=Math.max(4,d.size-1)],['+',d=>d.size=Math.min(15,d.size+1)],['Remove',()=>current.decals.splice(chosen,1)]]){
 let b=document.createElement('button');b.type='button';b.textContent=name;b.onclick=()=>{action(current.decals[chosen]);dirty=true;layout();selectSticker(name==='Remove'?-1:chosen)};modify.append(b)
}
function sealDialog(){
 modal('Seal your letter','<div class="wax"></div><div class="choices"><button id="bunny">Rabbit</button><button id="monogram">Initial</button><input id="initial" aria-label="Initial" maxlength="1" placeholder="D"></div><div class="choices"><button data-h="0">Cherry</button><button data-h="315">Plum</button><button data-h="210">Blue</button></div><button class="red" id="pressSeal">Press & save ✦</button>')
 initial.value=current.initial||Array.from(sign.value.trim())[0]||'D'
 current.from=sign.value
 bunny.onclick=()=>{current.mono=false;waxStyle()}
 monogram.onclick=initial.oninput=()=>{current.mono=true;current.initial=initial.value.trim().toUpperCase();waxStyle()}
 all('[data-h]').forEach(b=>b.onclick=()=>{current.hue=+b.dataset.h;waxStyle()})
 waxStyle()
 pressSeal.onclick=async()=>{
 pressSeal.disabled=true;extras.classList.add('pressing')
 await animate($('#extras .wax'),[{scale:'.2'},{scale:'1'}],460)
 tone(330,.25,0,90)
 await animate($('#extras .wax'),[{scale:'1'},{scale:'.7',offset:.35},{scale:'1.08',offset:.75},{scale:'1'}],570)
 if(extras.open){extras.close();saveNote()}
 }
}
let holding
sealed.onpointerdown=e=>{
 if(busy||sealed.disabled)return
 sealed.setPointerCapture(e.pointerId)
 sealed.classList.add('cracking')
 tone(180,.15,0,260)
 holding=setTimeout(()=>{if(!busy&&!reveal.hidden)openBtn.click()},760)
}
sealed.oncontextmenu=e=>e.preventDefault()
sealed.onpointercancel=sealed.onlostpointercapture=()=>{
 clearTimeout(holding)
 if(!busy)sealed.classList.remove('cracking')
}
