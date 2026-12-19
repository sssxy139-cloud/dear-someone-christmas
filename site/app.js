const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)]
const letters=JSON.parse(localStorage.getItem('dear-v1')||'[]')
const sender='S X Y'
const wishes=[
 ['Christmas morning','May the coffee stay hot and the wrapping paper fly. Merry Christmas!'],
 ['Under the tree','My favorite gift this year was all the ordinary days I got to spend with you.'],
 ['A snowy wish','May the first snow catch you somewhere warm, with someone you love.'],
 ['For a quiet night','I hope tonight brings soft lights, a good book and a little time just for you.'],
 ['Across the miles','If I could fold a hug into this letter, you’d have one right now. Merry Christmas!'],
 ['One more cookie','May your cocoa have extra marshmallows and the last cookie be yours.'],
 ['A little sparkle','I hope you find a bit of Christmas magic in the smallest moments today.'],
 ['For the year ahead','May the new year bring you good news and a hundred reasons to smile.']
].map(([title,text],i)=>({title,text,from:sender,holiday:i+1}))
function drawLetter(){
 const note=letters.concat(wishes)[rand(letters.length+wishes.length+1)]
 return {...fresh(),...structuredClone(note),from:sender}
}
let current,ctx,busy=false,pos=0,audible=localStorage.mute!=='yes',timer,dirty=false
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const rand=n=>Math.floor(Math.random()*n)
function tone(f,len=.14,delay=0,end=f){
 if(!audible||!window.AudioContext)return
 ctx??=new AudioContext();ctx.resume()
 const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+delay
 o.type='triangle';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(end,t+len)
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.105,t+.009);g.gain.exponentialRampToValueAtTime(.0001,t+len)
 o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+len)
}
function audioIcon(){sound.innerHTML='<svg width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.6"><path d="M3 9h4l5-4v14l-5-4H3zM'+(audible?'15 8q4 4 0 8M18 5q7 7 0 14':'16 9l6 6m0-6-6 6')+'"/></svg>';sound.setAttribute('aria-pressed',audible)}
sound.onclick=()=>{audible=!audible;localStorage.mute=audible?'no':'yes';audioIcon();tone(800)}
audioIcon()
function notify(s){clearTimeout(timer);$('output').textContent=s;timer=setTimeout(()=>$('output').textContent='',2300)}
function animate(el,frames,duration,easing='cubic-bezier(.22,.78,.23,1)'){
 return el.animate(frames,{duration:reduced?1:duration,easing}).finished
}
function show(page){
 all('main').forEach(m=>m.hidden=m!==page)
 all('nav span').forEach((s,i)=>s.classList.toggle('active',i===[lobby,reveal,desk].indexOf(page)))
 scrollTo(0,0)
}
function leave(){return !busy&&(!dirty||confirm('Discard your unsaved changes?'))}
function home(){
 if(!leave())return
 dirty=false;show(lobby);count.textContent=letters.length+' saved · '+(letters.length+wishes.length+1)+' in play'
 animate(lobby,[{opacity:0},{opacity:1}],360)
}
function move(n){
 if(busy||lobby.hidden)return
 const prev=pos
 pos=Math.max(-1,Math.min(1,pos+n))
 stick.setAttribute('aria-valuenow',pos)
 if(prev===pos)return
 animate(claw,Array.from({length:42},(_,i)=>({rotate:(n*10*Math.exp(-i/12)*Math.sin(i*Math.PI/10))+'deg'})),820,'linear');rail.style.transform='translateX('+pos*81+'%)';tone(370+pos*50,.11,0,540+pos*45)
}

document.addEventListener('keydown',e=>{
 if(extras.open||box.open||lobby.hidden||busy)return
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}
 if(e.code==='Space'&&e.target===document.body){e.preventDefault();play()}
})
function fresh(){return {title:'',text:'',from:sender,animal:rand(4),paper:rand(4)}}
function dress(el,note){
 el.dataset.paper=note.paper??0
 const wax=el.querySelector('.wax')
 wax.textContent=note.mono?(note.initial||'S'):''
 wax.style.filter='hue-rotate('+(note.hue||0)+'deg)'
}
function decorate(){all('#prize,#sealed,#preview .env,#chute .env').forEach(el=>dress(el,current));all('#sealed .stamp,#preview .stamp,#chute .stamp').forEach(el=>el.className='stamp s'+current.animal);all('#stamps button').forEach((el,i)=>{el.classList.toggle('selected',i===current.animal);el.setAttribute('aria-pressed',i===current.animal)})}
function fly(source,target,duration){
 const a=source.getBoundingClientRect(),b=target.getBoundingClientRect()
 const ghost=target.cloneNode(true)
 ghost.removeAttribute('id')
 Object.assign(ghost.style,{position:'fixed',left:b.left+'px',top:b.top+'px',width:b.width+'px',height:b.height+'px',pointerEvents:'none',zIndex:5,rotate:'0deg',margin:0})
 document.body.append(ghost)
 const delta='translate('+(a.left+a.width/2-b.left-b.width/2)+'px,'+(a.top+a.height/2-b.top-b.height/2)+'px) scale('+a.width/b.width+')'
 target.style.visibility='hidden'
 return animate(ghost,[{transform:delta+' rotate(-7deg)'},{transform:'translateY(-3%) scale(1.035) rotate(2deg)',offset:.79},{transform:'none'}],duration,'cubic-bezier(.4,0,.2,1)').then(()=>{target.style.visibility='';ghost.remove()})
}
async function play(){
 if(busy)return
 if(!paid)return remind()
 busy=true
 $('output').textContent=''
 sealed.classList.remove('cracking')
 const miss=!retry&&Math.random()<.15
 rare=!miss&&Math.random()<.10

 sealed.classList.toggle('gold',rare)
 $('#reveal h1').textContent=rare?'A golden Christmas!':'Christmas mail for you.'
 tone(260,.16,0,110)
 const c=$('.cabinet')

 focusOnGrip(.73);await waitMotion(780)
 await animate(claw,[{transform:'translateY(0)'},{transform:'translateY(54%)'}],800,'ease-in-out').then(()=>claw.style.transform='translateY(54%)')
 const selected=catchNearest()
 current=structuredClone(selected.note)
 if(rare)current.gold=true
 decorate()
 focusOnGrip(1.26);await waitMotion(220)
 await closeArm(0,1,690);await waitMotion(230)
 if(miss){
 resumePile();tone(310,.45,0,110)
 claw.style.transform=''
 await animate(claw,[{transform:'translateY(54%)'},{transform:'none'}],620)
 await closeArm(1,0);retry=true;zoomOut();await waitMotion(680);busy=false
 pick.textContent='Free retry ↓';notify('Almost! Try again for free.');return
 }

 selected.style.opacity=0
 prize.style.opacity=1;tone(510,.19,0,890)
 await waitMotion(160)
 claw.style.transform=''
 animate(prize,[{rotate:'-7deg'},{rotate:'9deg'},{rotate:'-7deg'}],740)
 await animate(claw,[{transform:'translateY(54%)'},{transform:'translateY(-4%)'},{transform:'translateY(0)'}],1180,'ease-in-out')
 await waitMotion(400);zoomOut();await waitMotion(650)
 ;[523,659,784,1047].forEach((f,i)=>tone(f,.35,i*.086))
 await animate(rail,[{transform:'translateX('+pos*81+'%)'},{transform:'translateX(0%)'}],470)
 pos=0;stick.setAttribute('aria-valuenow',0);rail.style.transform='translateX(0%)'
 await closeArm(1,0)
 await animate(prize,[{translate:'0 0'},{translate:'0 180%'}],280,'ease-in')
 openBtn.disabled=sealed.disabled=true;reveal.hidden=false
 const outlet=$('#chute .env')
 outlet.hidden=false
 await animate(outlet,[{transform:'translateY(-100%)'},{transform:'none'}],260)
 sealed.classList.add("mystery")
 const trip=fly(outlet,sealed,880)
 outlet.hidden=true
 prize.style.opacity=0
 animate(reveal,[{opacity:0},{opacity:1}],720)
 await animate(lobby,[{opacity:1},{opacity:0}],440)
 show(reveal);c.classList.remove('zoom')
 await trip;sealed.classList.remove('mystery')
 animate($('#sealed .stamp'),[{scale:1.6,opacity:0},{scale:.94,opacity:1},{scale:1}],370)
 collect();resetCoin();resumePile();fillEnvelope(selected)
 if(!unlocked.has(current.animal)){
 unlocked.add(current.animal);localStorage.huntRewards=JSON.stringify([...unlocked]);sticker(current.animal)
 notify('New sticker · '+prizes[current.animal])
 }
 busy=false;openBtn.disabled=sealed.disabled=false;openBtn.focus({preventScroll:true})
}
pick.onclick=grab.onclick=play
function render(){
 $('strong').textContent=subject.value
 bodyText.textContent=message.value||'…'
 signature.textContent=sign.value
 $('.ink').style.fontSize=(message.value.length>95||message.value.split('\n').length>5?'max(16px,3.25cqw)':'')
}
function view(editing){
 show(desk);dirty=false;editor.hidden=!editing;readActions.hidden=editing
 subject.value=current.title;message.value=current.text;sign.value=sender
 serial.textContent=current.holiday?'XMAS · 0'+current.holiday:'NO. '+String((current.id?letters.findIndex(l=>l.id===current.id):letters.length)+1).padStart(3,'0')
 decorate();render();layout();selectSticker(-1);$('.ink').scrollTop=0
}
sealed.onclick=openBtn.onclick=async()=>{
 if(busy)return
 busy=true;clearTimeout(holding);sealed.classList.add('cracking')
 tone(190,.12,0,55);tone(320,.1,.08,80)
 await animate($('#sealed .wax'),[{rotate:'0deg'},{rotate:'-16deg',scale:'1.18'},{translate:'0 -30px',opacity:0}],380);tone(600,.25,0,1100)
 const start=sealed.getBoundingClientRect()
 view(!current.id&&!current.holiday);busy=false
 void Promise.all([fly({getBoundingClientRect:()=>start},$('#preview .env'),650),
 animate($('article'),[{transform:'translateY(25%) scale(.76)',opacity:0},{transform:'translateY(25%) scale(.76)',opacity:0,offset:.38},{transform:'translateY(-4%) rotate(-2deg)',opacity:1,offset:.84},{transform:'none'}],1260),
 animate(editor.hidden?readActions:editor,[{opacity:0},{opacity:1}],800)])
 
}
for(const [i,name] of ['Rabbit','Cat','Bear','Dog'].entries()){
 let b=document.createElement('button');b.className='stamp s'+i;b.type='button';b.title=name;b.setAttribute('aria-label',name);b.onclick=()=>{current.animal=i;dirty=true;decorate();tone(550+i*90)};stamps.append(b)
}
editor.oninput=e=>{dirty=true;render();const area=$('.ink');area.scrollTop=e.target===subject?0:area.scrollHeight}
editor.onsubmit=e=>{
 e.preventDefault();if(busy)return
 if(!message.value.trim())return notify('Write a message first.')
 sealDialog()
}
function saveNote(){
 const item={...current,id:current.id||Date.now(),title:subject.value,text:message.value,from:sender,animal:current.animal}
 delete item.holiday
 let next=letters.map(l=>l.id===item.id?item:l);if(!current.id)next.push(item)
 try{localStorage.setItem('dear-v1',JSON.stringify(next))}catch{return notify('Storage full. Copy your note before leaving.')}
 letters.splice(0,letters.length,...next);pile.forEach(({el})=>fillEnvelope(el));dirty=false;home();tone(660);tone(990,.32,.1);notify('Saved to your machine ✦')
}
cancel.onclick=home;edit.onclick=()=>{view(true);message.focus()}
write.onclick=newLetter.onclick=()=>{if(busy)return;box.close();current=fresh();view(true);tone(520)}
library.onclick=()=>{
 if(!leave())return
 items.textContent=letters.length?'':'Your first letter starts here.'
 letters.slice().reverse().forEach(l=>{
 let b=document.createElement('button'),i=document.createElement('i');i.className='stamp s'+l.animal
 b.append(i,(l.title||l.text).slice(0,55));b.onclick=()=>{box.close();current=structuredClone(l);view(false)};items.append(b)
 });box.showModal()
}
home()
