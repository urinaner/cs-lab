import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import * as T from 'three'
const $=s=>document.querySelector(s),scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.1,160),renderer=new T.WebGLRenderer({canvas:$('canvas'),antialias:true,alpha:true})
renderer.setPixelRatio(Math.min(2,devicePixelRatio))
renderer.shadowMap.enabled=true
renderer.shadowMap.type=T.PCFShadowMap
scene.add(new T.HemisphereLight(0xfff6ff,0x9685ff,1.55))
let sun=new T.DirectionalLight(0xffe3cd,2.35);sun.position.set(-7,16,5);scene.add(sun)
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048)
Object.assign(sun.shadow.camera,{left:-19,right:19,top:18,bottom:-18,near:.1,far:52})
sun.shadow.normalBias=.028;sun.shadow.bias=-.00025;sun.shadow.radius=4
let rim=new T.DirectionalLight(0x79baff,3);rim.position.set(2,3,-7);scene.add(rim)
const shapes=new Map()
const cube=new T.BoxGeometry(),mat=new Map(),dark=0x222343,metal=0x7873b2,white=0xf5efff,mint='#60ffdb',blue='#6fbfff',purple='#bc9aff',gold='#ffbd60',pink='#ff8da6'
function group(parent,x=0,y=0,z=0){let g=new T.Group();parent.add(g);g.position.set(x,y,z);return g}
function box(g,x,y,z,w,h,d,c,glow=false){
let key=c+':'+glow
if(!mat.has(key))mat.set(key,glow?new T.MeshBasicMaterial({color:c}):new T.MeshStandardMaterial({color:c,roughness:.39,metalness:.12}))
let r=Math.min(.23,Math.min(w,h,d)*.36)
let id=[w,h,d].join()
if(r>.027&&!shapes.has(id))shapes.set(id,new RoundedBoxGeometry(w,h,d,2,r))
let o=new T.Mesh(shapes.get(id)||cube,mat.get(key));g.add(o);if(!shapes.has(id))o.scale.set(w,h,d);
o.castShadow=!glow&&h>.09;o.receiveShadow=!glow;o.position.set(x,y,z);return o}
function floor(x,z,w,d,c,y=.02){return box(scene,x,y,z,w,.018,d,c,true)}
let seed=42
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
function glow(g,x,y,z,size,color,opacity){
let mesh=new T.Mesh(new T.PlaneGeometry(size,size),new T.MeshBasicMaterial({map:aura,transparent:true,opacity,color,blending:T.AdditiveBlending,depthWrite:false}))
mesh.rotation.x=-Math.PI/2;mesh.position.set(x,y,z);g.add(mesh);return mesh}
let tex=document.createElement('canvas');tex.width=tex.height=128
let ctx=tex.getContext('2d'),grad=ctx.createRadialGradient(64,64,0,64,64,64)
grad.addColorStop(0,'white');grad.addColorStop(.55,'#ffffff50');grad.addColorStop(1,'#ffffff00');ctx.fillStyle=grad;ctx.fillRect(0,0,128,128)
let aura=new T.CanvasTexture(tex)
function slab(w,h,d,r,y,c){
let m=new T.Mesh(new RoundedBoxGeometry(w,h,d,6,r),new T.MeshStandardMaterial({color:c,roughness:.54}))
m.position.y=y;m.receiveShadow=true;scene.add(m)}
slab(29,1.55,18,.77,-1.34,0x25234b)
slab(28.94,1.35,17.94,.66,-1.08,0x6541eb)
slab(29,1.42,18,.7,-.72,0x242240)
for(let x=-13;x<=13;x++)for(let z=-8;z<=8;z++)floor(x,z,.034,.034,0x645f93)
for(let s of [-1,1]){
for(let j=-7;j<=7;j++)floor(s*13.3,j,.24,.044,0x746ea0)
for(let j=-12;j<=12;j++)floor(j,s*8,.04,.15,0x746ea0)
for(let j=0;j<4;j++){
let x=s*(11.6+j*.22)
floor(x,0,.045,13,0x514d82)
for(let k of [-1,1])floor(x-s*1.15,k*(6.5-j*.17),2.34,.045,0x514d82)}}
for(let i=0;i<260;i++){
let x=rand()*60-30,z=rand()*46-23
if(Math.abs(x)<14.5&&Math.abs(z)<9)continue
let a=.016+rand()*.055
box(scene,x,rand()*4-2,z,a,a,a,i%4?0x615893:0xc7bbff,true)}
const stations=[
['내 컴퓨터',-2,-4.9,5.1,mint,'입출력','키보드 입력을 받은 브라우저가 서버에 짧은 메시지를 보냅니다. 응답이 돌아오면 화면의 아이콘이 바뀝니다.','스페이스바로 통신을 시작하거나 멈춰 보세요.'],
['운영체제',-8,-3,2.4,purple,'프로세스 관리','운영체제는 실행할 스레드를 고르고 CPU를 배정합니다. 네트워크 응답을 기다리는 스레드는 잠들고 그동안 다른 작업이 CPU를 씁니다.','블로킹 소켓을 사용하는 예시입니다. 응답이 도착하면 대기 중인 스레드가 다시 실행 가능한 상태가 됩니다.'],
['CPU',-8,3.2,1.9,gold,'컴퓨터구조','CPU는 명령어를 가져와 해독하고 실행합니다. 여기서는 메모리에서 읽은 문자 A의 코드 65에 1을 더해 B를 만듭니다.','레지스터는 CPU 안의 작은 저장 공간입니다. 계산은 산술 논리 장치인 ALU가 담당합니다.'],
['RAM',-2,3.9,2.25,blue,'컴퓨터구조','실행 중인 프로그램의 데이터와 송수신 버퍼가 있는 주기억장치입니다. CPU가 값을 읽고 계산 결과를 메모리에 씁니다.','캐시와 가상 주소 변환은 생략했습니다. 송신 버퍼와 수신 버퍼의 값을 비교해 보세요.'],
['네트워크 카드',3.4,2.6,1.65,mint,'운영체제 × 네트워크','운영체제의 네트워크 스택이 데이터에 UDP와 IP 헤더를 붙입니다. 네트워크 카드가 프레임을 전송하고, 응답이 오면 수신 사실을 운영체제에 알립니다.','이 실험에서는 패킷 손실이 없다고 가정합니다. UDP 자체는 도착을 보장하지 않습니다.'],
['라우터',8.7,2.3,2.6,pink,'네트워크','라우터는 목적지 IP를 보고 다음 경로를 정합니다. 여기서는 전달할 때마다 TTL을 1씩 줄입니다. 0이 되면 패킷을 버립니다.','요청과 응답은 별도의 패킷입니다. 서버는 응답을 만들 때 새 TTL을 지정합니다.'],
['서버',8,-4.5,4.2,blue,'네트워크','에코 서버가 UDP 데이터그램에서 B를 읽고 같은 문자를 돌려줍니다. 응답에서는 출발지와 목적지 주소가 서로 바뀝니다.','이 서버는 통신 원리를 보여주는 가상 장치입니다. 외부 서버에 실제 요청을 보내지 않습니다.']]
let pads=[],tags=[],lights=[]
stations.forEach(([name,x,z,h,c],i)=>{
let g=group(scene,x,0,z);pads.push(g)
glow(g,0,.085,0,7.3,c,.39)
box(g,0,.13,0,4.28,.25,3.24,0x14152e);box(g,0,.24,0,4.14,.09,3.1,c,true);box(g,0,.32,0,4.1,.14,3.06,0x45436d)
lights.push(box(g,0,.4,1.4,3.3,.08,.08,c,true))
let a=document.createElement('button');a.className='tag';a.style.color=c;a.textContent=name;a.onclick=()=>walkTo(i);$('#labels').append(a);tags.push(a)})
let pc=pads[0]
box(pc,0,.45,-.4,2,.25,1,white);box(pc,0,1,-.55,.62,1.3,.5,metal)
box(pc,0,2.82,-.54,5.35,3.52,.75,white)
box(pc,0,2.9,-.14,5.05,3.04,.1,0x12102b)
box(pc,0,2.9,-.075,4.8,2.8,.04,0x211a49)
for(let s of [-1,1])box(pc,s*1.1,2.71,0,.41,.13,.05,0xff90c6,true)
let smile=group(pc,0,2.98,0),screen=[]
for(let s of [-1,1])box(smile,s*.55,.21,0,.23,.56,.08,mint,true)
for(let i=-2;i<=2;i++)box(smile,i*.22,Math.abs(i)==2?-.27:-.49,0,.22,.18,.08,mint,true)
for(let i=0;i<10;i++)screen.push(box(pc,-1.8+i*.4,1.85,0,.32,.1,.06,mint,true))
box(pc,-.35,.45,.86,2.8,.16,.97,metal)
for(let j=0;j<3;j++)for(let i=0;i<10;i++)box(pc,-1.54+i*.265,.57,.55+j*.29,.225,.12,.235,i===9?mint:white)
box(pc,1.55,.53,.85,.49,.29,.8,white)
let os=pads[1],cpu=pads[2],ram=pads[3],nic=pads[4],router=pads[5],server=pads[6]
for(let i=0;i<3;i++){
box(os,0,.59+i*.5,0,3.1,.42,1.95,metal)
box(os,0,.72+i*.5,0,3.13,.08,1.97,purple,true)
for(let j=0;j<=i;j++)box(os,-1.2+j*.35,.52+i*.5,1,.2,.12,.04,white,true)}
box(cpu,0,.65,0,2.75,.6,2.32,0x172133);box(cpu,0,.98,0,2.42,.1,2.13,gold,true)
for(let i=0;i<4;i++)for(let j=0;j<3;j++)box(cpu,i*.56-.84,1.12,j*.65-.65,.5,.24,.58,0xffad47)
for(let s of [-1,1])for(let i=-5;i<=5;i++){
box(cpu,s*1.55,.51,i*.2,.42,.2,.115,0xe5b461);box(cpu,i*.23,.51,s*1.27,.13,.2,.31,0xe5b461)}
for(let j=0;j<3;j++){
box(ram,0,.97,j*.77-.77,3.45,1.19,.19,0x468bdf)
box(ram,0,1.58,j*.77-.77,3.45,.06,.2,blue,true)
for(let i=-2;i<=2;i++)box(ram,i*.61,1,j*.77-.63,.5,.73,.14,dark)}
box(nic,0,.48,0,3.5,.27,2.2,0x199aa1)
for(let i=-1;i<=1;i++){box(nic,i,.81,.48,.9,.54,.96,white);box(nic,i,.8,.975,.67,.32,.05,dark);box(nic,i,1,.99,.2,.08,.06,mint,true)}
box(router,0,.67,0,3.35,.66,1.9,white);box(router,0,.7,.96,3.27,.39,.08,dark)
for(let s of [-1,1])box(router,s*1.42,1.59,-.68,.15,1.82,.16,metal)
for(let i=0;i<6;i++){
box(router,-1.22+i*.47,.69,1.02,.19,.13,.05,pink,true)
box(server,0,.62+i*.57,0,2.65,.54,2,metal);box(server,0,.62+i*.57,1,2.46,.41,.1,dark)
for(let j=0;j<5;j++)box(server,-.98+j*.27,.62+i*.57,1.07,.15,.24,.05,0x496581)
box(server,.9,.62+i*.57,1.07,.32,.12,.04,i%2?blue:mint,true)}
for(let j=0;j<3;j++){
box(os,-.95,1.82,j*.43-.43,.28,.05,.21,0xdad4ff,true)
box(os,.2,1.82,j*.43-.43,1.65-.28*j,.05,.13,purple,true)}
for(let i=0;i<6;i++)box(router,-.98+i*.39,1.01,0,.105,.04,.67,0xb0acd2)
for(let j=0;j<2;j++)for(let i=0;i<4;i++)box(nic,-1.19+i*.75,.64,-.68+j*.29,.52,.09,.21,dark)
for(let j=0;j<4;j++)box(server,0,3.77,-.52+j*.34,1.87,.04,.14,0x423e76)
const steps=[
[0,'키보드 입력','문자 A가 메모리에 준비됩니다.'],
[1,'CPU 배정','운영체제가 준비된 앱의 스레드를 선택합니다.'],
[2,'명령어 인출 · 해독','CPU가 LOAD 명령어를 읽고 해독합니다.'],
[3,'메모리 읽기','RAM에서 A의 코드 65를 읽어 R1으로 보냅니다.'],
[2,'덧셈 실행','ALU가 65 + 1을 계산합니다. R1은 이제 66입니다.'],
[3,'송신 버퍼에 저장','코드 66에 해당하는 문자 B를 저장합니다.'],
[1,'시스템 호출','앱이 B를 보내고 수신을 기다립니다. CPU는 다른 일을 시작합니다.'],
[4,'프레임 전송','UDP 데이터그램을 IP 패킷에 담아 링크로 내보냅니다.'],
[5,'패킷 전달','라우터가 TTL을 64에서 63으로 줄이고 서버로 전달합니다.'],
[6,'에코 응답','서버가 B를 담은 새 패킷을 만듭니다. TTL은 64입니다.'],
[5,'응답 전달','라우터가 TTL을 63으로 줄이고 컴퓨터로 응답을 보냅니다.'],
[4,'네트워크 수신','네트워크 카드가 응답을 수신하고 운영체제에 알립니다.'],
[3,'수신 버퍼','운영체제가 헤더를 처리하고 B를 앱이 읽을 수 있게 합니다.'],
[1,'앱 다시 실행','대기하던 스레드를 깨우고 CPU를 다시 배정합니다.'],
[0,'응답 표시','화면에 B가 표시됐습니다. 한 번의 왕복이 끝났어요.']]
let letter=group(pc,0,2.94,.01)
;['1110','1001','1110','1001','1110'].forEach((line,j)=>[...line].forEach((v,i)=>{if(+v)box(letter,(i-1.5)*.34,(2-j)*.34,0,.32,.32,.1,mint,true)}))
let paths=steps.map(([id],i)=>{
let a=pads[steps[Math.max(i-1,0)][0]].position,b=pads[id].position
if(!i)return
let mid=new T.Vector3(a.x,0,b.z)
if([6,13].includes(i))mid.set(b.x,0,a.z)
let bends=[6,13].includes(i)?[new T.Vector3(a.x,0,.25),new T.Vector3(b.x,0,.25)]:[mid]
let points=[a,...bends,b].map(p=>new T.Vector3(p.x,.13,p.z))
let path=new T.CurvePath()
for(let j=1;j<points.length;j++){
let p=points[j-1],q=points[j];if(p.equals(q))continue
path.add(new T.LineCurve3(p,q));floor((p.x+q.x)/2,(p.z+q.z)/2,Math.abs(p.x-q.x)||.065,Math.abs(p.z-q.z)||.065,0x9590e5,.057)}
return path})
const bot=group(scene,-2,0,-2.4),body=group(bot),feet=[]
box(body,0,.75,0,.77,.78,.56,0xff672d)
box(body,0,1.39,0,1.08,.87,.87,white)
box(body,0,1.4,.43,.94,.58,.13,0x0c2036)
box(body,0,1.96,0,.065,.34,.065,dark);box(body,0,2.14,0,.21,.21,.21,0xff905e,true)
for(let s of [-1,1]){
box(body,s*.2,1.43,.51,.11,.24,.04,mint,true)
box(body,s*.55,1.37,0,.16,.43,.4,0xff672d)
box(body,s*.49,.76,0,.19,.52,.45,white)
feet.push(box(bot,s*.24,.26,0,.33,.37,.54,metal))}
function ring(g,r,c){let mesh=new T.Mesh(new T.RingGeometry(r-.055,r,48),new T.MeshBasicMaterial({color:c}));mesh.rotation.x=-Math.PI/2;mesh.position.y=.085;g.add(mesh);return mesh}
ring(bot,.78,0xffad5f)
let signal=group(scene),trail=Array.from({length:7},(_,i)=>box(signal,0,0,0,.36-i*.04,.36-i*.04,.36-i*.04,i?mint:white,true))
let spark=glow(scene,0,.14,0,3,mint,1)
let stage=0,running=true,elapsed=0,duration=4100,inspect=-1,near=-1,map=false,route=[],keys=new Set(),focus=new T.Vector3(),scale=0
const current=()=>steps[stage][0]
function info(){
if(inspect<0)return
let n=stage,s=stations[inspect]
$('aside small').textContent=s[5];$('h2').textContent=s[0];$('aside p').textContent=s[6];$('#tip').textContent=s[7]
$('#info').textContent=(inspect===current()?'● '+steps[n][1]:'장치 상태')+'\n'+[
'입력  A   →   응답  '+(n===14?'B':'…'),
'앱  '+(n===0?'준비':n<6||n>=13?'실행':'수신 대기')+'\nCPU  '+(n>=1&&n<6||n>=13?'앱':'다른 작업'),
'R1  '+(n<3?'—':n===3?'65':n<6?'66':'다른 문맥')+'\nALU  '+(n===4?'65 + 1 = 66':'—'),
'입력  A   송신  '+(n>=5?'B':'—')+'   수신  '+(n>=12?'B':'—'),
'송신  '+(n>=7?1:0)+' 프레임   수신  '+(n>=11?1:0)+' 프레임',
'전달한 패킷  '+(n<8?0:n<10?1:2)+'\n'+([8,10].includes(n)?'TTL  64 → 63':'전달 대기'),
'수신  '+(n>=9?'B':'—')+'   응답  '+(n>=9?'B':'—')][inspect]}
function show(){
let [i,title,text]=steps[stage]
$('#status small').textContent=stations[i][0]
$('h3').textContent=title;$('#status p').textContent=text
$('#bars').replaceChildren(...steps.map((_,j)=>{let d=document.createElement('div');if(j<=stage)d.style.background='#a89aff';return d}))
$('#run').dataset.icon=running?'pause':stage===14?'restart':'play'
$('#run').setAttribute('aria-label',running?'일시정지':'재생')
$('#num').textContent=String(stage+1).padStart(2,'0')+' / 15'
tags.forEach((a,j)=>{a.textContent=stations[j][0];a.classList.toggle('active',i===j);a.style.setProperty('--dot',stations[j][4])})
smile.visible=stage!==14;letter.visible=!smile.visible;screen.forEach((o,j)=>o.visible=j<=stage*9/14)
info()}
function advance(n){
stage=Math.min(14,Math.max(0,stage+n));elapsed=0;running=false;show()}
$('#back').onclick=()=>advance(-1);$('#forward').onclick=()=>advance(1)
function toggle(){if(stage===14){stage=0;elapsed=0}running=!running;show()}
function close(){inspect=-1;$('aside').hidden=true}
function open(i){inspect=i;$('aside').hidden=false;info()}
function reset(){close();route=[];bot.position.set(-2,0,-2.4);bot.rotation.y=0;stage=elapsed=0;running=true;setMap(false);show()}
function setMap(v){map=v;$('#view').textContent=v?'돌아가기':'전체 지도'}
function valid(x,z){return Math.abs(x)<13.8&&Math.abs(z)<8.3&&pads.every((g,i)=>Math.abs(g.position.x-x)>(i?2.46:2.95)||Math.abs(g.position.z-z)>1.94)}
function walkTo(i){
close();setMap(false);route=[]
let p=bot.position,d=pads[i].position,queue=[],seen=new Set()
for(let dx of [Math.floor(p.x*2),Math.ceil(p.x*2)])for(let dz of [Math.floor(p.z*2),Math.ceil(p.z*2)])if(valid(dx/2,dz/2))queue.push([dx/2,dz/2,[]])
for(let j=0;j<queue.length;j++){
let [x,z,r]=queue[j],key=x+','+z
if(seen.has(key))continue
seen.add(key);let next=[...r,{x,z}]
if(Math.hypot(x-d.x,z-d.z)<3.25){route=next;route.at(-1).id=i;return}
for(let [a,b] of [[.5,0],[-.5,0],[0,.5],[0,-.5]])if(valid(x+a,z+b))queue.push([x+a,z+b,next])}}
function action(){if(inspect>=0)close();else if(near>=0)open(near);else walkTo(current())}
$('#close').onclick=close;$('#action').onclick=action;$('#reset').onclick=reset;$('#view').onclick=()=>setMap(!map);$('#run').onclick=toggle;$('#target').onclick=()=>walkTo(current())
let codes={KeyW:'w',KeyA:'a',KeyS:'s',KeyD:'d',ArrowUp:'w',ArrowLeft:'a',ArrowDown:'s',ArrowRight:'d'}
window.onkeydown=e=>{
let k=codes[e.code]
if(k){keys.add(k);route=[];close();e.preventDefault();return}
let f={BracketLeft:()=>advance(-1),BracketRight:()=>advance(1),Space:toggle,KeyE:action,KeyR:reset,KeyM:()=>setMap(!map),Escape:close}[e.code]
if(f){e.preventDefault();if(!e.repeat)f()}}
window.onkeyup=e=>keys.delete(codes[e.code]);window.onblur=()=>keys.clear()
document.querySelectorAll('#pad button').forEach(a=>{a.onpointerdown=e=>{route=[];close();a.setPointerCapture(e.pointerId);keys.add(a.dataset.key)};a.onlostpointercapture=()=>keys.delete(a.dataset.key)})
function move(dt,t){
let p=bot.position,x=+keys.has('d')-keys.has('a'),z=+keys.has('s')-keys.has('w'),step=dt*5.7
if(route.length){let a=route[0];x=a.x-p.x;z=a.z-p.z;if(Math.hypot(x,z)<=step){step=Math.hypot(x,z);route.shift();if(a.id!=null)open(a.id)}}
if(!map&&!route.length&&keys.size){let a=x;x=.976*x+.217*z;z=.976*z-.217*a}
let len=Math.hypot(x,z)
if(len){
bot.rotation.y=Math.atan2(x,z)
x*=step/len;z*=step/len
if(valid(p.x+x,p.z))p.x+=x
if(valid(p.x,p.z+z))p.z+=z}
feet.forEach((o,j)=>o.position.z=len?Math.sin(t*.017+j*Math.PI)*.2:0)
body.position.y=.055*Math.sin(t*(len?.033:.004))
let best=3.6;near=-1
pads.forEach((g,i)=>{let d=g.position.distanceTo(p);if(d<best){best=d;near=i}})
let label=inspect>=0?'닫기':near<0?'신호 따라가기':stations[near][0]+' 살펴보기'
if($('#action').textContent!==label)$('#action').textContent=label
}
let halo=glow(scene,0,.1,0,9,mint,.55)
focus.set(-.8,.85,-.9);let prev=performance.now(),w,h
function frame(t){
let dt=Math.min(.08,(t-prev)/1000);prev=t
if(w!==innerWidth||h!==innerHeight){w=innerWidth;h=innerHeight;renderer.setSize(w,h);scale=0}
if(running){elapsed+=dt*1000;if(elapsed>=duration){elapsed=0;stage++;if(stage===14)running=false;show()}}
move(dt,t)
let wide=w/h,base=map?Math.max(32/w,22/h):Math.max(13/w,Math.min(28/w,21/h),19/h)
if(!scale)scale=base
scale+=(base-scale)*dt*5
let target=map?new T.Vector3():bot.position.clone().multiplyScalar(wide<1?.94:.39)
target.y=wide<1?1.8:.85
if(inspect>=0&&w>760&&!map)target.x+=scale*135
focus.lerp(target,Math.min(1,dt*6))
camera.position.copy(focus).add(new T.Vector3(map?0:6.22,31,28));camera.lookAt(focus)
camera.left=-(camera.right=w*scale/2);camera.bottom=-(camera.top=h*scale/2);camera.updateProjectionMatrix()
let f=elapsed/duration,path=paths[stage]
signal.visible=!!path&&stage!==14&&f<.63
if(signal.visible)trail.forEach((o,j)=>{o.position.copy(path.getPoint(Math.max(0,Math.min(1,f*1.6-j*.034))));o.position.y=1.6+Math.sin(f*Math.PI)*1.35})
lights.forEach((o,i)=>o.scale.x=i===current()?.78+.18*Math.sin(t*.006):.25)
halo.position.copy(pads[current()].position);halo.position.y=.098;halo.material.color.set(stations[current()][4]);halo.scale.setScalar(1+.04*Math.sin(t*.006))
spark.visible=signal.visible;spark.position.copy(trail[0].position);spark.position.y=.15
renderer.render(scene,camera)
tags.forEach((a,i)=>{
let p=pads[i].position.clone();p.y=stations[i][3]+.76;p.project(camera)
let x=(p.x+1)*w/2,y=(1-p.y)*h/2
a.style.left=(w<600?Math.max(43,Math.min(w-43,x)):x)+'px';a.style.top=y+'px';a.style.visibility=(map&&w<600&&i!==current())||y<52||x<0||x>w?'hidden':'visible'})
requestAnimationFrame(frame)}
show();requestAnimationFrame(frame)
