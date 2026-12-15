import * as T from 'three'
const $=s=>document.querySelector(s), el=(s,t,f,p)=>{let a=document.createElement(s);a.textContent=t;a.onclick=f;p.append(a);return a}
const labs=[
['컴퓨터구조','COMPUTER ARCHITECTURE','CPU 명령어 사이클','레지스터 R1에 값을 더하는 명령어를 따라가며 CPU가 일하는 순서를 살펴보세요.','더할 값',[3,7,12],['RAM','제어 장치','ALU','레지스터'],v=>[
['인출','메모리에서 명령어 읽기','프로그램 카운터(PC)가 가리키는 주소 100에서 ADDI 명령어를 읽어 명령어 레지스터(IR)에 넣습니다. 이 예제의 명령어는 4바이트라 PC는 104가 됩니다.',[0,1]],
['해독','명령어의 의미 파악하기','제어 장치가 ADDI를 해독합니다. R1에서 5를 읽고 명령어에 들어 있는 상수 '+v+'와 함께 산술 논리 장치(ALU)로 보낼 준비를 합니다.',[3,1]],
['실행','ALU에서 덧셈하기','ALU가 두 입력을 더해 '+(5+v)+'을 만듭니다. 결과를 R1에 쓰기 전이라 R1에는 아직 5가 남아 있습니다.',[1,2]],
['저장','결과를 R1에 쓰기','ALU의 결과를 목적지 레지스터 R1에 씁니다. 다음 명령어는 갱신된 값을 사용할 수 있습니다.',[2,3]]
].map((r,i)=>[...r,{'PC':104,'IR':'ADDI R1, R1, '+v,'ALU 결과':i>=2?5+v:'—',R1:i===3?5+v:5}]),'연산 결과가 R1에 반영되는 단계는?',['해독','실행','저장'],2,'실행 단계에서 ALU가 결과를 만들고 저장 단계에서 R1에 씁니다.'],
['운영체제','OPERATING SYSTEMS','라운드 로빈 스케줄링','동시에 도착한 두 프로세스가 CPU를 번갈아 씁니다. 시간 할당량을 바꿔 실행 순서를 비교해 보세요.','시간 할당량',[2,3,4],['P1','준비 큐','CPU','P2'],v=>{
let a=[5,3],t=0,q=[0,1],rows=[]
while(q.length){let j=q.shift(),n='P'+(j+1),d=Math.min(a[j],v),s=t;t+=d;a[j]-=d;if(a[j])q.push(j)
rows.push([n+' · '+d+'ms',n+' 실행 ('+s+'–'+t+' ms)','준비 큐 맨 앞의 '+n+'이 CPU를 '+d+'ms 사용합니다. '+(a[j]?'할당량을 다 써서 큐의 맨 뒤로 돌아갑니다.':'필요한 작업을 마치고 종료합니다.')+(q.length?' 다음은 P'+(q[0]+1)+'입니다.':' 모든 작업이 끝났습니다.'),[j?3:0,1,2],{'경과 시간':t+' ms','P1 남은 시간':a[0]+' ms','P2 남은 시간':a[1]+' ms','실행 후 준비 큐':q.map(x=>'P'+(x+1)).join(' → ')||'—'}])}return rows},'할당량이 2ms일 때 5ms가 필요한 P1은 몇 번 CPU를 받을까요?',['2번','3번','5번'],1,'2ms, 2ms, 1ms로 나누어 총 세 번 실행됩니다. 문맥 교환 시간은 생략했습니다.'],
['네트워크','COMPUTER NETWORKS','IP 패킷의 여정','클라이언트가 보낸 패킷이 두 라우터를 거쳐 서버에 도달할 수 있을까요? 초기 TTL을 바꿔 보세요.','초기 TTL',[3,2,1],['클라이언트','라우터 A','라우터 B','서버'],v=>{
let r=[],ttl=v
function add(name,title,text,path,status){r.push([name,title,text,path,{'출발지 IP':'192.0.2.1','목적지 IP':'198.51.100.8','TTL':ttl,'상태':status}])}
add('송신','IP 패킷 만들기','클라이언트는 목적지가 다른 네트워크에 있어 기본 게이트웨이인 라우터 A로 패킷을 보냅니다. TTL은 패킷이 무한히 순환하는 것을 막습니다.',[0,1],'전송 중')
for(let i=1;i<=2;i++){ttl--;let n='라우터 '+(i===1?'A':'B');add(n,n+'에서 '+(ttl?'전달':'폐기'),ttl?'라우터는 목적지 IP로 다음 경로를 찾고 TTL을 1 줄여 전달합니다. 이 예제에서는 주소 변환이 없어 출발지와 목적지 IP가 유지됩니다.':'TTL이 0이 되어 패킷을 폐기합니다. 일반적으로 송신자에게 ICMP 시간 초과 메시지를 보냅니다. 초기 TTL을 높여 다시 시도해 보세요.',ttl?[i,i+1]:[i],ttl?'전송 중':'폐기');if(!ttl)return r}
add('수신','서버에 도착','서버는 자신의 IP로 온 패킷을 받아 상위 계층으로 넘깁니다. 목적지에서는 다른 곳으로 전달하지 않으므로 TTL을 더 줄이지 않습니다.',[3],'수신 완료');return r},'두 라우터를 통과하려면 최소 초기 TTL은?',['3','2','1'],0,'라우터마다 1씩 줄고 0이 되면 폐기되므로 최소 3이 필요합니다.']]
let id=0,k=0,rows,timer,done=[]
try{done=JSON.parse(localStorage.csLabDone||'[]')}catch{}
const canvas=$('canvas'),view=$('article'),renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true}),scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,.1,100)
renderer.setPixelRatio(Math.min(devicePixelRatio,2))
scene.add(new T.HemisphereLight(0xdfefff,0x59709c,1.8))
let sun=new T.DirectionalLight(0xffffff,2.3);sun.position.set(3,8,4);scene.add(sun)
let cube=new T.BoxGeometry(),mats={},colors=['#70aaff','#52edda','#b497ff','#ffc477'],nodes=[],tags=[],tracks=[]
function box(parent,x,y,z,w,h,d,c,lit=false){let key=c+lit,m=mats[key]??=lit?new T.MeshBasicMaterial({color:c}):new T.MeshStandardMaterial({color:c,metalness:.23,roughness:.45}),b=new T.Mesh(cube,m);b.scale.set(w,h,d);b.position.set(x,y,z);parent.add(b);return b}
box(scene,0,-.32,0,11,.56,7,0x122c45)
box(scene,0,-.09,0,11.04,.05,7.04,0x39799a)
for(let s of [-1,1])for(let i=0;i<40;i++)box(scene,i*.26-5.07,.003,s*3.28,.14,.02,.31,0xb39154)
for(let i=0;i<4;i++){
let g=new T.Group(),c=colors[i];scene.add(g);nodes.push(g);g.position.set(i<2?-2.65:2.65,0,i===0||i===3?-1.68:1.68)
tags.push(el('button','',()=>{let index=rows.findIndex(r=>r[3].includes(i));if(index>=0)go(index)},view));tags[i].className='tag'
for(let s of [-1,1])for(let j=-5;j<=5;j++){
box(g,j*.21,.15,s*.99,.105,.13,.42,0xcead73)
box(g,s*1.49,.15,j*.15,.36,.13,.08,0xd3b47a)}
box(g,0,.29,0,2.9,.47,1.9,0x0b1325)
box(g,0,.55,0,2.76,.09,1.76,c,true)
box(g,0,.65,0,2.68,.14,1.68,0x213452)
for(let j=0;j<4;j++)for(let l=0;l<3;l++)box(g,(j-1.5)*.57,.74,(l-1)*.45,.51,.06,.38,c)
for(let j=-3;j<=3;j++){
box(scene,g.position.x+j*.19,.02,0,.04,.03,1.65,0x44728a)
box(scene,0,.02,g.position.z+j*.16,2.48,.03,.04,0x44728a)}
}
const models=nodes.map((g,i)=>{
let chip=[...g.children],os=new T.Group(),net=new T.Group(),c=colors[i]
g.add(os,net)
if(i===2)chip.forEach(m=>os.add(m.clone()))
else for(let j=0;j<(i===1?2:3);j++){
let y=.14+j*.28
box(os,0,y,0,2.5,.24,1.5,0x243b5d)
box(os,0,y+.1,0,2.5,.04,1.5,c,true)
box(os,-.4,y+.13,0,1.2,.02,.19,0x11213a)}
if(i===0){
box(net,0,.1,0,2.4,.18,1.5,0x497495)
box(net,0,.69,-.58,2.4,1.28,.16,0x102039)
box(net,0,.7,-.48,2.2,1.08,.05,c,true)
for(let j=0;j<3;j++)box(net,0,.2,j*.2,1.9,.04,.13,0x122039)
}else for(let j=0;j<(i===3?3:1);j++){
let y=.24+j*.43
box(net,0,y,0,2.6,.4,1.55,0x385371)
box(net,0,y,.78,2.45,.31,.05,0x09152a)
for(let a=0;a<7;a++)box(net,a*.32-1,y,.82,.18,.09,.04,c,true)
if(i!==3)for(let a of [-1,1])box(net,a,.79,-.6,.09,.94,.09,c)}
return mode=>{chip.forEach(m=>m.visible=mode===0);os.visible=mode===1;net.visible=mode===2}
})
let dot=new T.Mesh(new T.SphereGeometry(.14),new T.MeshBasicMaterial({color:0xffffff}));scene.add(dot)
let yaw=.43,pitch=.77,zoom=1,drag
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=e}
canvas.onpointermove=e=>{if(drag){yaw-=(e.clientX-drag.clientX)*.009;pitch=T.MathUtils.clamp(pitch+(e.clientY-drag.clientY)*.009,.38,1.5);drag=e}}
canvas.onlostpointercapture=()=>drag=null
canvas.onwheel=e=>{e.preventDefault();zoom=T.MathUtils.clamp(zoom*Math.exp(-e.deltaY*.001),.65,2)}
$('#resetView').onclick=()=>{yaw=.43;pitch=.77;zoom=1}
function frame(t){
let w=view.clientWidth,h=view.clientHeight,u=Math.max(14.7/w,9.7/h)/zoom
if(canvas.clientWidth!==w||canvas.clientHeight!==h)renderer.setSize(w,h)
cam.left=-(cam.right=w*u/2);cam.bottom=-(cam.top=h*u/2);cam.updateProjectionMatrix()
cam.position.set(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)).multiplyScalar(24);cam.lookAt(0,.55,0)
let path=rows[k][3],f=(t%2100)/2100*(path.length-1),j=Math.floor(f)
dot.position.copy(nodes[path[j]].position).lerp(nodes[path[j+1]??path[j]].position,f-j);dot.position.y=.99+Math.sin((f-j)*Math.PI)*.45
renderer.render(scene,cam)
nodes.forEach((g,i)=>{let p=g.position.clone();p.y=id===2?1.92:1.32;p.project(cam);Object.assign(tags[i].style,{left:(1+p.x)*50+'%',top:(1-p.y)*50+'%'})})
requestAnimationFrame(frame)}
function stop(){clearInterval(timer);timer=null;$('#play').textContent='▶ 재생'}
function go(n,auto=false){
if(!auto||n===rows.length-1)stop()
k=n
let [name,title,desc,path,data]=rows[k]
$('#count').textContent='STEP 0'+(k+1)+' / 0'+rows.length
$('#title').textContent=title;$('#desc').textContent=desc
$('dl').replaceChildren()
for(let [a,b] of Object.entries(data)){let d=el('div','',null,$('dl'));el('dt',a,null,d);el('dd',b,null,d)}
$('#steps').replaceChildren()
rows.forEach((r,i)=>el('button',r[0],()=>go(i),$('#steps')).className=i===k?'selected':'')
$('#prev').disabled=!k;$('#next').disabled=k===rows.length-1
tags.forEach((a,i)=>{a.textContent=labs[id][6][i];a.style.color=colors[i];a.style.borderColor=path.includes(i)?colors[i]:'#364861';a.disabled=!rows.some(r=>r[3].includes(i));nodes[i].scale.y=path.includes(i)?1.24:.78})
tracks.forEach(b=>scene.remove(b));tracks=[]
path.slice(1).forEach((v,i)=>{let a=nodes[path[i]].position,b=nodes[v].position;tracks.push(box(scene,(a.x+b.x)/2,.07,(a.z+b.z)/2,Math.abs(a.x-b.x)||.08,.06,Math.abs(a.z-b.z)||.08,colors[v],true))})
}
function progress(){$('#progress').textContent='퀴즈 완료  '+done.length+' / 3';$('#quiz').textContent=done.includes(id)?'✓ 퀴즈 다시 풀기':'이해도 퀴즈 →'}
function load(i){
id=i;models.forEach(show=>show(i));let l=labs[i]
Array.from($('nav').children).forEach((a,j)=>a.className=i===j?'on':'')
$('#chapter').textContent='LAB 0'+(i+1)+'   /   '+l[1];$('h1').textContent=l[2];$('#intro').textContent=l[3]
let s=$('#param');s.replaceChildren();l[5].forEach(v=>el('option',l[4]+' '+v+(i===1?'ms':''),null,s).value=v)
s.onchange=()=>{rows=l[7](+s.value);go(0)};s.onchange();progress()
}
labs.forEach((l,i)=>el('button',l[0],()=>load(i),$('nav')))
$('#restart').onclick=()=>go(0);$('#prev').onclick=()=>go(k-1);$('#next').onclick=()=>go(k+1)
$('#play').onclick=()=>{if(timer)return stop();if(k===rows.length-1)go(0);$('#play').textContent='Ⅱ 정지';timer=setInterval(()=>go(k+1,true),4500)}
$('#close').onclick=()=>$('dialog').close()
$('#quiz').onclick=()=>{stop();let l=labs[id];$('#q').textContent=l[8];$('#answers').replaceChildren();$('#result').textContent=''
l[9].forEach((a,i)=>el('button',a,()=>{let ok=i===l[10];$('#result').textContent=ok?'정답입니다! '+l[11]:'다시 생각해 보세요. '+l[11];if(ok&&!done.includes(id)){done.push(id);progress();try{localStorage.csLabDone=JSON.stringify(done)}catch{}}},$('#answers')))
$('dialog').showModal()}
load(0);frame(0)
