import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import * as T from 'three'
const $=s=>document.querySelector(s),scene=new T.Scene(),camera=new T.PerspectiveCamera(48,1,.08,120),renderer=new T.WebGLRenderer({canvas:$('canvas'),antialias:true,alpha:true})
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
const stations=[
['내 컴퓨터',-2,-4.9,5.1,mint,'입출력','키보드 입력을 받은 앱가 서버에 짧은 메시지를 보냅니다. 응답이 돌아오면 화면의 아이콘이 바뀝니다.','스페이스바로 통신을 시작하거나 멈춰 보세요.'],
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
let a=document.createElement('button');a.className='tag';a.style.color=c;a.textContent=name;a.onclick=()=>open(i);$('#labels').append(a);tags.push(a)})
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
[0,'키보드 입력','펭귄과 함께 문자 A를 들고 모니터 속으로 들어가세요.'],
[1,'CPU 배정','운영체제가 준비 큐에서 앱의 스레드를 골라 CPU에 배정합니다.'],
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
const V=T.Vector3
scene.fog=new T.FogExp2(0x1a1742,.044)
sun.target.position.z=-18;scene.add(sun.target)
sun.shadow.camera.far=90
function oval(g,x,y,z,w,h,d,c){
let m=new T.Mesh(new T.SphereGeometry(1,28,20),new T.MeshStandardMaterial({color:c,roughness:.51}))
m.scale.set(w,h,d);m.position.set(x,y,z);m.castShadow=true;g.add(m);return m}
function sign(g,text,x,y,z,c='#ffffff',width=3){
let canvas=document.createElement('canvas');canvas.width=512;canvas.height=128
let ctx=canvas.getContext('2d');ctx.font='bold 68px system-ui';ctx.fillStyle=c;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,256,64,500)
let tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace
let m=new T.Mesh(new T.PlaneGeometry(width,width/4),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false}))
m.position.set(x,y,z);g.add(m);return m}
let penguin=group(scene,0,0,4.8),body=group(penguin),feet=[],wings=[]
const ink=0x152043,snow=0xfffaff,orange=0xff9325
oval(body,0,.81,0,.63,.8,.53,ink)
oval(body,0,.77,.29,.51,.65,.34,snow)
oval(body,0,1.52,0,.7,.65,.61,ink)
for(let side of [-1,1]){
oval(body,side*.232,1.47,.385,.35,.43,.228,snow)
oval(body,side*.231,1.553,.59,.079,.116,.052,0x090d24)
oval(body,side*.213,1.596,.636,.026,.035,.016,snow)
oval(body,side*.377,1.39,.579,.094,.05,.024,0xff9098)
let wing=group(body,side*.52,1.06,0)
oval(wing,side*.085,-.29,0,.145,.444,.235,ink);wings.push(wing)
feet.push(oval(penguin,side*.277,.135,.16,.222,.126,.355,orange))}
oval(body,0,1.381,.631,.159,.087,.139,orange)
oval(body,0,1.105,0,.659,.136,.572,0xff5342)
box(body,.36,.897,.49,.197,.48,.118,0xff5342).rotation.z=.18
oval(body,0,.52,-.456,.2,.15,.255,ink)
let shadow=new T.Mesh(new T.PlaneGeometry(2.3,1.5),new T.MeshBasicMaterial({map:aura,transparent:true,color:0x08062a,opacity:.82,depthWrite:false}))
shadow.rotation.x=-Math.PI/2;scene.add(shadow)
let data=group(scene),payload=box(data,0,0,0,.69,.69,.69,0x6553dd),A=sign(data,'A',0,0,.355,'white',2.5),B=sign(data,'B',0,0,.355,'white',2.5)
let wake=Array.from({length:15},(_,i)=>box(scene,0,0,0,.079,.079,.079,i%2?mint:purple,true))
let board=group(scene)
box(board,0,-.51,2,19,1,12,0x484068)
box(board,0,-.53,2,19.04,.06,12.04,purple,true)
let locations=[[0,0],[-4,-14],[4.2,-21],[-4.2,-23],[3.9,-31],[-4,-48],[0,-67]]
pads.forEach((g,i)=>{g.position.set(locations[i][0],0,locations[i][1]);if(!i)g.scale.setScalar(1.57)})
for(let side of [-1,1]){
let speaker=group(board,side*6,0,.3)
box(speaker,0,1.55,0,1.68,3.1,1.6,metal)
for(let j=0;j<2;j++){
oval(speaker,0,.86+j*1.44,.79,.63,.63,.13,dark)
oval(speaker,0,.86+j*1.44,.91,.31,.31,.07,j?purple:mint)}
for(let j=0;j<7;j++)box(board,side*(2.3+j*.36),.02,4,.13,.03,1.6,0x7669a4)}
let inside=group(scene)
box(inside,0,-.55,-18,17,1.06,32,0x242444)
for(let x=-8;x<=8;x++)box(inside,x,.003,-18,.018,.012,32,0x414067,true)
for(let j=0;j<32;j++)box(inside,0,.003,-j-2,16,.012,.016,0x414067,true)
function arch(z,text,c){
for(let side of [-1,1]){
box(inside,side*5,3,z,.66,6,.75,metal)
box(inside,side*4.7,3,z+.35,.115,6,.13,c,true)}
box(inside,0,6,z,10.7,1.15,.81,dark)
box(inside,0,5.45,z,10.5,.08,.84,c,true)
sign(inside,text,0,6,z+.43,c,5)}
arch(-9,'운영체제',purple);arch(-30,'네트워크',mint)
let jobs=[]
for(let j=0;j<3;j++){
let g=group(inside,3.9,0,-13-j*1.65)
box(g,0,.6,0,3,1.14,1.25,j===0?0x7865ee:0x454468)
sign(g,['P1  APP','P2','P3'][j],0,.62,.645,'white',2.4);jobs.push(g)}
sign(inside,'준비 큐',3.9,2.22,-13,purple,3.2)
for(let s of [-1,1]){
for(let j=0;j<18;j++){
let z=-4-j*1.64,x=s*7.7,h=1+rand()*4
box(inside,x,h/2,z,1.33,h,1.19,0x393563)
box(inside,x,h,z,1.35,.054,1.22,j%2?purple:blue,true)}
box(inside,s*1.82,.03,-18,.066,.03,32,purple,true)
for(let j=0;j<14;j++)box(inside,s*1.57,.036,-4-j*2,.21,.045,.49,0x9484e0,true)}
let tube=group(scene)
for(let [z,d,w] of [[-39,12,5],[-48,7,15],[-57,12,5],[-66,9,16]]){
box(tube,0,-.32,z,w,.61,d,0x242848)
for(let s of [-1,1])box(tube,s*2,.02,z,.08,.06,d,mint,true)}
let hoops=[]
for(let j=0;j<16;j++){
let z=-33-j*2
if(z<-44&&z>-52)continue
let g=group(tube,0,2.45,z)
let loop=new T.Mesh(new T.TorusGeometry(3.47,.12,8,56),new T.MeshStandardMaterial({color:0x514985}))
g.add(loop)
let neon=new T.Mesh(new T.TorusGeometry(3.34,.045,8,56,4.8),new T.MeshBasicMaterial({color:j%3?mint:purple}))
g.add(neon);hoops.push(g)
}
for(let s of [-1,1]){
for(let j=0;j<3;j++){
let g=server.clone();g.position.set(s*(3.4+j*2.6),0,-68+j*.7);tube.add(g)}
for(let j=0;j<24;j++){
let h=1+rand()*12,x=s*(9+rand()*7),z=-7-j*2.8
box(scene,x,h/2-4,z,2,h,2,0x25234e)
for(let k=0;k<3;k++)box(scene,x,h-4-k*.46,z+1.02,1.45,.07,.05,k?0x514d8e:0x846fc8,true)}}
let starGeo=new T.BufferGeometry(),stars=[]
for(let j=0;j<1800;j++)stars.push(rand()*70-35,rand()*34-8,-rand()*90)
starGeo.setAttribute('position',new T.Float32BufferAttribute(stars,3))
scene.add(new T.Points(starGeo,new T.PointsMaterial({color:0xc0baff,size:.075})))
const vehicle=group(scene)
box(vehicle,0,0,0,2.25,.36,2.85,0x494584)
box(vehicle,0,.16,0,2.28,.06,2.85,mint,true)
box(vehicle,0,.24,0,2.2,.11,2.76,0x292751)
sign(vehicle,'UDP',0,0,1.44,mint,1.8)
const marks=[[0,4.8],[-1.3,-11.8],[1.6,-18.7],[-1.6,-20.7],[1.6,-18.7],[-1.6,-20.7],[-1.25,-15],[1.1,-28.3],[-1,-46],[0,-63],[0,-46],[1.1,-28.3],[-1.6,-20.7],[-1.25,-11.8],[0,4.8]]
let stage=0,inspect=-1,near=-1,running=true,elapsed=0,keys=new Set(),motion=null,map=false
const current=()=>steps[stage][0],zone=n=>n===0||n===14?'컴퓨터':n>=7&&n<=11?'네트워크':'운영체제'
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
$('#status small').textContent=zone(stage)+'  /  '+stations[i][0]
$('h3').textContent=title;$('#status p').textContent=text
$('#bars').replaceChildren(...steps.map((_,j)=>{let d=document.createElement('div');if(j<=stage)d.style.background='#a89aff';return d}))
$('#run').dataset.icon=running?'pause':stage===14?'restart':'play'
$('#run').setAttribute('aria-label',running?'일시정지':'재생')
$('#num').textContent=String(stage+1).padStart(2,'0')+' / 15'
tags.forEach((a,j)=>{a.textContent=stations[j][0];a.classList.toggle('active',i===j);a.style.setProperty('--dot',stations[j][4])})
smile.visible=stage!==14;letter.visible=!smile.visible;screen.forEach((o,j)=>o.visible=j<=stage*9/14)
info()}
const p=penguin.position,clamp=T.MathUtils.clamp
const route=$('#route')
steps.forEach(([id,name],j)=>{let a=document.createElement('button');a.textContent=(j+1)+'  ·  '+name;a.onclick=()=>travel(j,false);route.append(a)})
function setMap(v){map=v;route.hidden=!v;$('#view').textContent=v?'돌아가기':'여정 지도';if(v){keys.clear();if(motion)motion.paused=true;close();running=false;show()}}
function close(){inspect=-1;$('aside').hidden=true}
function open(i){if(motion)motion.paused=true;running=false;setMap(false);inspect=i;$('aside').hidden=false;show()}
function travel(n,auto){
close();setMap(false);keys.clear()
let [x,z]=marks[n],end=new V(x,0,z)
motion={start:p.clone(),end,n,time:0,duration:Math.max(.95,p.distanceTo(end)/6.8)}
running=auto;elapsed=0;show()
$('#status small').textContent='이동 중  /  '+stations[steps[n][0]][0]
$('h3').textContent=p.z>0&&z<0?'컴퓨터 속으로':z>0&&p.z<0?'화면 밖으로':z<-32&&p.z>=-32?'패킷에 탑승':z>-32&&p.z<-32?'운영체제로 복귀':steps[n][1]
$('#status p').textContent=steps[n][2]}
function toggle(){
if(map)setMap(false)
close()
if(motion){motion.paused=!motion.paused;running=!motion.paused;show();return}
if(stage===14){reset();return}
if(!running&&Math.hypot(p.x-marks[stage][0],p.z-marks[stage][1])>1.5){travel(stage,true);return}
running=!running;show()}
function reset(){close();setMap(false);motion=null;stage=elapsed=0;keys.clear();p.set(0,0,4.8);penguin.rotation.y=0;running=true;show()}
function action(){
if(inspect>=0){close();return}
if(motion){toggle();return}
if(p.z>0&&stage!==14){travel(1,true);return}
if(stage===14&&p.z>0){reset();return}
if(near>=0)open(near);else travel(stage,true)}
function advance(d){travel(clamp((motion?.n??stage)+d,0,14),false)}
$('#close').onclick=close;$('#action').onclick=action;$('#reset').onclick=reset;$('#view').onclick=()=>setMap(!map);$('#run').onclick=toggle;$('#target').onclick=()=>travel(stage,true)
$('#back').onclick=()=>advance(-1);$('#forward').onclick=()=>advance(1)
let codes={KeyW:'w',KeyA:'a',KeyS:'s',KeyD:'d',ArrowUp:'w',ArrowLeft:'a',ArrowDown:'s',ArrowRight:'d'}
function manual(k){if(map)setMap(false);close();running=false;motion=null;keys.add(k);show()}
window.onkeydown=e=>{
let k=codes[e.code]
if(k){if(!e.repeat)manual(k);e.preventDefault();return}
let f={BracketLeft:()=>advance(-1),BracketRight:()=>advance(1),Space:toggle,KeyE:action,KeyR:reset,KeyM:()=>setMap(!map),Escape:()=>{close();setMap(false)}}[e.code]
if(f){e.preventDefault();if(!e.repeat)f()}}
window.onkeyup=e=>keys.delete(codes[e.code]);window.onblur=()=>keys.clear()
document.querySelectorAll('#pad button').forEach(a=>{a.onpointerdown=e=>{manual(a.dataset.key);a.setPointerCapture(e.pointerId)};a.onlostpointercapture=()=>keys.delete(a.dataset.key)})
function valid(x,z){
let width=z>0?6.8:z<-32&&z>-62&&(z<-51||z>-45)?1.27:6.6
return !(z>0&&z<3.12)&&Math.abs(x)<width&&z<6.8&&z>-64.6&&pads.every((g,i)=>!i||Math.abs(g.position.x-x)>2.58||Math.abs(g.position.z-z)>2.06)&&!(x>1.8&&x<6&&z<-11.7&&z>-17.6)}
let prev=performance.now(),w,h,stride=0
function frame(t){
let dt=Math.min(.1,(t-prev)/1000);prev=t
if(w!==innerWidth||h!==innerHeight){w=innerWidth;h=innerHeight;renderer.setSize(w,h);camera.aspect=w/h;camera.fov=w<h?61:46;camera.updateProjectionMatrix()}
let last=p.clone()
if(!map&&motion&&!motion.paused){
let m=motion;m.time+=dt
let f=Math.min(1,m.time/m.duration),u=f*f*(3-2*f)
p.lerpVectors(m.start,m.end,u)
if(m.start.z*m.end.z<0)p.x*=clamp(Math.abs(p.z)/5,0,1)
if(f===1){stage=m.n;motion=null;elapsed=0;running=running&&stage!==14;show()}}
else if(!map&&!motion&&running){
elapsed+=dt;if(elapsed>(stage===0?5:3.6))travel(stage+1,true)}
else if(!map&&!motion&&keys.size){
let x=+keys.has('d')-keys.has('a'),z=+keys.has('s')-keys.has('w'),speed=(p.z<-32?10:5)*dt/(Math.hypot(x,z)||1)
if(valid(p.x+x*speed,p.z))p.x+=x*speed
if(valid(p.x,p.z+z*speed))p.z+=z*speed
if(p.z<0&&z!==0){
let candidate=(stage>=10?[13,12,11,10,9]:[1,2,3,7,8,9]).reduce((a,b)=>Math.abs(marks[a][1]-p.z)<Math.abs(marks[b][1]-p.z)?a:b)
if(Math.abs(p.z-marks[candidate][1])<.5&&candidate!==stage&&Math.abs(p.z-marks[stage][1])>1.3){stage=candidate;elapsed=0;show()}
}
if(p.z>0&&p.z<3.7&&z<0){if(Math.abs(p.x)<3.6)travel(1,false);else p.z=3.15}
if(p.z<0&&p.z>-2&&z>0)travel(14,false)}
let dx=p.x-last.x,dz=p.z-last.z,speed=Math.hypot(dx,dz),walk=speed>.0001
let portal=Math.max(0,1-Math.abs(p.z)/4),ride=clamp((-p.z-30)/3,0,1)*clamp((p.z+63)/3,0,1)
p.y=4.48*Math.sin(portal*1.571)+ride*(.98+.09*Math.sin(t*.004))
vehicle.visible=ride>0;vehicle.position.set(p.x,p.y-.3,p.z);vehicle.scale.setScalar(ride)
pc.visible=board.visible=p.z>=0;inside.visible=p.z<0;tube.visible=p.z<0
$('#flash').style.opacity=Math.pow(portal,5)
shadow.position.set(p.x,.055,p.z);shadow.visible=!ride
let angle=walk?Math.atan2(dx,dz):0
penguin.rotation.y+=Math.atan2(Math.sin(angle-penguin.rotation.y),Math.cos(angle-penguin.rotation.y))*Math.min(1,dt*9)
stride+=speed*3.8
let swing=walk&&!ride?Math.sin(stride):0
body.rotation.z=swing*.15+Math.sin(t*.003)*.027;body.position.y=.07*Math.abs(swing)+.014*Math.sin(t*.004)
body.rotation.x=ride*.22
feet.forEach((foot,i)=>{let s=i?1:-1;foot.position.z=.16+s*swing*.21;foot.position.y=.135+Math.max(0,s*swing)*.175;wings[i].rotation.z=s*(.22+.25*Math.abs(swing)+ride*1.05+portal*.84);wings[i].rotation.x=s*swing*.55})
let n=motion?.n??stage,i=current()
if(motion&&Math.abs(motion.n-stage)>1){
let zoneTitle=p.z>=0?'컴퓨터':p.z<-32?'네트워크':'운영체제'
$('#status small').textContent='여정 지도  /  '+zoneTitle
$('h3').textContent=stations[steps[n][0]][0]+' 이동 중'
$('#status p').textContent='선택한 단계에 도착하면 시뮬레이션이 멈춥니다.'
}
data.position.set(p.x+1.02,p.y+1.54+Math.sin(t*.004)*.1,p.z)
data.rotation.z=.09*Math.sin(t*.003);A.visible=(motion&&Math.abs(n-stage)>1?n:stage)<4;B.visible=!A.visible
wake.forEach((v,j)=>{v.position.set(p.x+1.02+.1*Math.sin(t*.008+j),p.y+1.5-j*.052,p.z+.14*j);v.visible=walk})
hoops.forEach((g,j)=>g.rotation.z=t*.0006+j*.42)
let dispatch=stage<1?0:stage===1?clamp(elapsed/3,0,1):stage<6||stage>=13?1:0
jobs[0].position.set(3.9+Math.sin(dispatch*Math.PI)*.8,dispatch*1.34+Math.sin(dispatch*Math.PI)*1.35,-13-dispatch*8)
jobs[0].visible=stage<6||stage>=13
jobs[1].position.z=-14.65+1.65*dispatch
jobs[2].position.z=-16.3+1.65*dispatch
if(!motion&&stage>0&&stage<14&&elapsed>0&&elapsed<3.55){
let phase=elapsed/3.55,amount=Math.sin(Math.PI*phase)**2
let dest=pads[i].position.clone();dest.y=stations[i][3]+.05
data.position.lerp(dest,amount);data.position.y+=.65*Math.sin(Math.PI*amount)
}
lights.forEach((o,j)=>o.scale.x=j===i?.76+.16*Math.sin(t*.006):.22)
let outdoor=p.z>=0,portrait=w<h
let eyeZ=outdoor?(portrait?11:10.1):ride?7:portrait?10:8
let camX=p.x*.78,lookX=p.x*.72
if(!walk&&!outdoor&&!ride&&inspect<0)lookX+=(pads[i].position.x-p.x)*.17
camera.position.set(camX, (outdoor?5.1:ride?3.2:5.6)+portal*1.35,p.z+eyeZ-portal*7.8)
camera.lookAt(lookX,outdoor?2.15+portal*2.3:ride?1.6:1.14,p.z-(outdoor?2.55:ride?4.6:2.4))
sun.position.set(-7,16,p.z+5);sun.target.position.z=p.z
renderer.render(scene,camera)
near=-1;let best=4.35
tags.forEach((a,j)=>{
let g=pads[j],d=g.position.distanceTo(p)
if(outdoor===(!j)&&d<best){best=d;near=j}
let pos=g.position.clone();pos.y=(stations[j][3]+.5)*g.scale.y;pos.project(camera)
let x=(pos.x+1)*w/2,y=(1-pos.y)*h/2
a.style.left=clamp(x,48,w-48)+'px';a.style.top=y+'px'
a.style.visibility=outdoor===(!j)&&d<13&&pos.z<1&&x>0&&x<w&&y>(portrait?182:76)&&y<h-100&&!portal?'visible':'hidden'})
let label=inspect>=0?'닫기':motion?motion.paused?'계속 이동':'이동 멈추기':stage===0&&outdoor?'컴퓨터로 들어가기':stage===14?'다시 여행하기':near>=0?stations[near][0]+' 살펴보기':'신호 따라가기'
if($('#action').textContent!==label)$('#action').textContent=label
requestAnimationFrame(frame)}
show();requestAnimationFrame(frame)
