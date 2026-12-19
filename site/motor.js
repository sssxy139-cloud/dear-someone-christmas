function buildMotor(T){
 const renderer=new T.WebGLRenderer({alpha:true,antialias:true}), scene=new T.Scene(),cam=new T.OrthographicCamera(-66,66,8,-150,1,600)
 renderer.setSize(584,698,false);cam.position.z=280
 const light=new T.DirectionalLight(0xfff6ee,2);light.position.set(3,6,6);scene.add(light,new T.HemisphereLight(0xffeee3,0x9f7171,1.6))
 const map=document.createElement('canvas');map.width=512;map.height=256
 const g=map.getContext('2d'),grad=g.createLinearGradient(0,0,512,0)
 ;['#361a13','#fff','#79413c','#ffe5d3','#331310','#fff','#eee','#6b4536','#1e0c08','#ffefe1','#fff','#381710','#ffe8dc','#31150b','#fff','#412c27'].forEach((v,i)=>grad.addColorStop(i/15,v))
 g.fillStyle=grad;g.fillRect(0,0,512,256)
 const tex=new T.CanvasTexture(map);tex.mapping=T.EquirectangularReflectionMapping;tex.colorSpace=T.SRGBColorSpace
 const steel=new T.MeshPhongMaterial({envMap:tex,reflectivity:.87,shininess:60}),black=new T.MeshPhongMaterial({color:0x301c17}),red=new T.MeshPhongMaterial({color:0x911224})
 function add(parent,geo,mat,x,y,z){const m=new T.Mesh(geo,mat);m.position.set(x,y,z);parent.add(m);return m}
 function cylinder(p,r,h,y,m=steel){return add(p,new T.CylinderGeometry(r,r,h,32),m,0,y,0)}
 const head=new T.Group();scene.add(head)
 cylinder(head,1.5,40,6);cylinder(head,16,32,-26);cylinder(head,17,6,-39,red);cylinder(head,17,2,-12);cylinder(head,9,14,-48);cylinder(head,4,19,-61)
 const pivots=[]
 for(let j=0;j<3;j++){
 const group=new T.Group();head.add(group);group.rotation.y=j*Math.PI*2/3-Math.PI/2
 const pivot=new T.Group();group.add(pivot);pivot.position.set(11,-49,0);pivots.push(pivot)
 const curve=new T.CatmullRomCurve3([[0,0],[13,-22],[34,-33],[45,-55],[43,-76],[39,-85]].map(([x,y])=>new T.Vector3(x,y,0)))
 add(pivot,new T.TubeGeometry(curve,32,2.7,10,false),steel,0,0,0)
 add(pivot,new T.BoxGeometry(7,13,8),black,41,-81,0).rotation.z=-.28
 for(let [x,y] of [[0,0],[13,-22]])add(pivot,new T.CylinderGeometry(4,4,9,16),steel,x,y,0).rotation.x=Math.PI/2
 add(pivot,new T.BoxGeometry(25,3,3),steel,2,-22,0)
 }
 const coil=Array.from({length:160},(_,i)=>new T.Vector3(-24+4*Math.cos(i*.56)+12*(i/159)**6,10-i*.26,4*Math.sin(i*.56)))
 add(head,new T.TubeGeometry(new T.CatmullRomCurve3(coil),220,1.8,6,false),black,0,0,0)
 const draw=v=>{pivots.forEach(p=>p.rotation.z=-.29*v);renderer.render(scene,cam)}
 draw(0);claw.replaceChild(renderer.domElement,claw.querySelector('svg'));return draw
}
let grip
try{grip=buildMotor(THREE)}catch{grip=v=>claw.querySelector('svg').style.scale=(1-.3*v)+' 1'}
function closeArm(a,b,ms=330){
 return new Promise(resolve=>{
 const start=performance.now()
 function tick(t){const x=reduced?1:Math.min(1,Math.max(0,(t-start)/ms));grip(a+(b-a)*x*x*(3-2*x));if(x<1)requestAnimationFrame(tick);else resolve()}
 requestAnimationFrame(tick)
 })
}
