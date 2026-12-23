const products=['Notebook','Mouse','USB cable','Keyboard','Headphones','Webcam'].map((name,i)=>({id:i+1,name,price:[120,450,210,850,1250,1700][i]}))
function query(){
 const limit=Number($('#limit').value),sort=$('#sort').value
 $('#query').textContent='SELECT name, price FROM products\nWHERE price < '+limit+'\nORDER BY price '+sort+';'
 $('#results').innerHTML=products.filter(p=>p.price<limit).sort((a,b)=>(a.price-b.price)*(sort==='ASC'?1:-1)).map(p=>'<tr><td>'+p.name+'</td><td>'+p.price+'</td></tr>').join('')
}
$('#limit').onchange=$('#sort').onchange=query
query()
function send(){
 const path=$('#path').value, method=$('#method').value,product=products.find(p=>path==='/products/'+p.id)
 const status=method!=='GET'?'405 Method Not Allowed':product?'200 OK':'404 Not Found'
 $('#status').textContent=method+' '+path+' · '+status
 $('#json').textContent=JSON.stringify(status==='200 OK'?product:{error:status.slice(4)},null,2)
}
$('#send').onclick=send
send()
for(const id of ['sql','api'])$('#'+id).onclick=()=>{
 $('#lab').hidden=id!=='sql';$('#http').hidden=id==='sql'
 for(const key of ['sql','api'])$('#'+key).setAttribute('aria-pressed',String(key===id))
}
const examples=[4,1,3,5,0,2]
let example=0
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const scene=$('.system')
const signal=$('.signal')
let length=$("#wire").getTotalLength()
signal.style.strokeDasharray='18 '+(length+40)
const symbols=[
 ['#ffd28b','M7 2h27v36H7z M13 2v36 M2 9h8M2 18h8M2 27h8M19 12h9M19 18h6'],
 ['#92caff','M7 15a13 13 0 0 1 26 0v10a13 13 0 0 1-26 0z M20 2v15M7 17h26M20 8v3'],
 ['#f6a7d9','M5 2h9v8H5z M2 10h15v10H2z M9 20v9a10 8 0 0 0 20 0V19 M24 19h10V9H24z M26 9V5h6v4'],
 ['#b4a5ff','M0 8h40v24H0z M5 14h1m6 0h1m6 0h1m6 0h1m6 0h1M5 20h1m6 0h1m6 0h1m6 0h1m6 0h1M10 26h20'],
 ['#86ffda','M4 24v-6a16 16 0 0 1 32 0v6 M3 21h8v15H7a4 4 0 0 1-4-4z M37 21h-8v15h4a4 4 0 0 0 4-4z'],
 ['#ffb184','M20 1a15 15 0 1 0 .01 0M20 9a7 7 0 1 0 .01 0M20 31v7M8 38h24']
]
const art=['book','computerMouse','cable','keyboard','headset','webcam']
for(let row=0;row<5;row++){
 for(let col=0;col<12;col++){
  if(row===4&&col>3&&col<9)continue
  const key=document.createElementNS('http://www.w3.org/2000/svg','rect')
  for(const [attr,value] of Object.entries({x:-135+col*23,y:-60+row*23,width:row===4&&col===3?135:20,height:18,rx:3,fill:row===0||row===4&&col===3?'var(--accent)':'#527495'}))key.setAttribute(attr,value)
  $('#keyRows').append(key)
 }
}
function layout(index){
 const flip=[0,3,1].includes(index)
 const topServer=[0,5].includes(index)
 const laptop=index===4||index===2
 const x=flip?508:112, y=348
 const sx=310,sy=topServer?111:345
 const dx=620-x,dy=topServer?351:index===3||index===2?175:342
 const px=topServer?310:dy===175?flip?414:206:310,py=topServer?341:133
 const path=$('#wire')
 path.setAttribute('d',topServer?'M'+x+' 344V200L310 119 '+dx+' 200V344':'M'+x+' 348L'+sx+' 348 '+dx+' 348V'+dy)
 length=path.getTotalLength()
 signal.style.strokeDasharray='18 '+(length+40)
 $('.serverUnit').setAttribute('transform','translate('+(sx-71)+' '+(sy-82)+') scale(.81)')
 $('.dbUnit').setAttribute('transform','translate('+(dx-62)+' '+(dy-51)+') scale(.91)')
 $('#laptop').style.display=laptop?'':'none'
 $('#laptop').setAttribute('transform','translate('+(x-105)+' 181) scale(.58)')
 $('#device').style.display=laptop?'none':''
 $('#device').setAttribute('transform','translate('+x+' '+y+')')
 const desktop=index===3||index===5
 $('#monitor').style.display=desktop?'':'none'
 const w=desktop?184:126,h=desktop?116:174
 for(const id of ['bezel','display']){
  let inset=id==='display'?4:0
  const node=$('#'+id)
  node.setAttribute('x',-w/2+inset);node.setAttribute('y',-h/2+inset)
  node.setAttribute('width',w-2*inset);node.setAttribute('height',h-2*inset)
 }
 $('#deviceItem').textContent=$('#item').textContent
 $('#deviceCost').textContent=$('#cost').textContent
 $('#productArt').setAttribute('transform','translate('+px+' '+py+') scale('+(topServer ? .72 : .91)+')')
 $('#largeProduct').setAttribute('href','#'+art[index])
 for(const [id,a,b] of [['serverLabel',sx,topServer ? 23 : sy+111],['dataLabel',dx,dy===175 ? 79 : dy+108],['screenLabel',x,468]]){
  $('#'+id).setAttribute('x',a);$('#'+id).setAttribute('y',b)
 }
}

let timer,onScreen=true,paused=false
try{
 const lastItem=sessionStorage.getItem('lastProduct')
 if(lastItem!==null)example=(Number(lastItem)+1)%examples.length||0
}catch{}
function advance(){
 replay(scene,'sceneChange')
 example=(example+1)%examples.length
 searchDemo()
}
function searchDemo(){
 clearTimeout(timer)
 const index=examples[example],product=products[index]
 try{sessionStorage.setItem('lastProduct',example)}catch{}
 const price='₹'+product.price.toLocaleString('en-IN')
 scene.style.setProperty('--accent',symbols[index][0])
 $('#productIcon').setAttribute('d',symbols[index][1])
 $('#item').textContent=product.name
 $('#cost').textContent=price
 layout(index)
 const lines=['Search for '+product.name.toLowerCase(),'Server checks the price','Database returns '+price,product.name+' · '+price]
 const start=performance.now()
 let stage=-1
 function render(t){
  const next=t<.18?0:t<.43?1:t<.69?2:t<.94?1:3
  const progress=t<.5?t*2:2-2*t
  signal.style.strokeDashoffset=-progress*length
  if(next===stage)return
  stage=next
  scene.dataset.stage=stage
  $('#story').textContent=t>.5&&stage===1?'Server sends back '+price:lines[stage]
 }
 function tick(){
  const t=Math.min(1,(performance.now()-start)/5400)
  render(t)
  timer=t<1?setTimeout(tick,32):setTimeout(advance,2600)
 }
 $('#pauseSearch').hidden=motion.matches
 if(motion.matches||paused||document.hidden||!onScreen)render(1)
 else tick()
}
function replay(el,name){
 if(paused||motion.matches)return
 el.classList.remove(name)
 void el.getBoundingClientRect()
 el.classList.add(name)
}
function syncMotion(){
 if(paused)document.querySelectorAll('.arrive,.sceneChange,.changed').forEach(el=>el.classList.remove('arrive','sceneChange','changed'))
 document.documentElement.classList.toggle('still',paused)
 const label=(paused?'Resume':'Pause')+' page animations'
 for(const button of [$('#pauseSearch'),$('#motionSwitch')]){
  button.setAttribute('aria-label',label)
  button.title=label
  button.querySelector('path').setAttribute('d',paused?'M5 2L18 10 5 18Z':'M5 3h3v14H5zm7 0h3v14h-3z')
 }
 searchDemo()
}
try{paused=localStorage.getItem('portfolio-motion')==='paused'}catch{}
$('#motionSwitch').onclick=$('#pauseSearch').onclick=()=>{
 paused=!paused
 try{localStorage.setItem('portfolio-motion',paused?'paused':'playing')}catch{}
 syncMotion()
}
new IntersectionObserver(([entry])=>{
 if(entry.isIntersecting!==onScreen){onScreen=entry.isIntersecting;searchDemo()}
}).observe(scene)
$('#searchDemo').onclick=advance
motion.addEventListener('change',searchDemo)
document.addEventListener('visibilitychange',searchDemo)
syncMotion()
const ambient=$('.ambient')
const route='M12 0 V112 L72 172 V330 L30 372 V563 L92 625 V760 L54 798 V1000'
ambient.innerHTML='<svg viewBox="0 0 1400 1000" preserveAspectRatio="none"><defs><path id="trace" d="'+route+'"/></defs><g><use href="#trace" opacity=".15"/><use href="#trace" class="flow"/></g><g transform="translate(1400 1000) rotate(180)"><use href="#trace" opacity=".15"/><use href="#trace" class="flow" style="animation-delay:-5s"/></g></svg>'
for(let i=0;i<46;i++){
 const point=document.createElement('i')
 point.style.cssText='left:'+((i*37.42)%100)+'%;top:'+((i*63.37)%100)+'%;--time:'+(10+i%11)+'s;--delay:-'+(i%19)+'s'
 ambient.append(point)
}
const progressBar=$('#reading')
function progress(){
 const max=document.documentElement.scrollHeight-innerHeight
 progressBar.style.transform='scaleX('+(max>0?Math.max(0,Math.min(1,scrollY/max)):0)+')'
}
addEventListener('scroll',progress,{passive:true})
addEventListener('resize',progress)
progress()
const reveal=new IntersectionObserver(entries=>{
 let order=0
 for(const entry of entries){
  if(!entry.isIntersecting)continue
  const el=entry.target
  reveal.unobserve(el)
  if(paused||motion.matches)continue
  el.style.setProperty('--wait',Math.min(5,order++)*.075+'s')
  el.classList.add('arrive')
 }
},{rootMargin:'0px 0px -3% 0px'})
document.querySelectorAll('#contact a,section h2,.feature,.row,.repo,dt,dd,#about p,footer').forEach(el=>reveal.observe(el))
new MutationObserver(changes=>changes.forEach(change=>change.addedNodes.forEach(node=>{
 if(node.nodeType===1)reveal.observe(node)
}))).observe($('#repos'),{childList:true})
function welcome(){
 if(paused||motion.matches||location.hash)return
 document.querySelectorAll('.hero > *,.system').forEach((el,i)=>{
  el.style.setProperty('--wait',i*.085+'s')
  el.classList.add('arrive')
 })
}
if(intro.isConnected){
 const opening=new MutationObserver(()=>{if(!intro.isConnected){opening.disconnect();welcome()}})
 opening.observe(document.body,{childList:true})
}else welcome()
for(const id of ['limit','sort'])$('#'+id).addEventListener('change',()=>replay($('#results'),'changed'))
$('#send').addEventListener('click',()=>replay($('#json'),'changed'))
