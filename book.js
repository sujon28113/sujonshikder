const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const root=document.documentElement, motion=matchMedia('(prefers-reduced-motion:reduce)')
const clock=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Dhaka',hour:'numeric',minute:'2-digit'})
function tick(){$('time').textContent=clock.format(new Date())}
tick()
setInterval(tick,30000)
function sync(){
 const day=root.classList.contains('day')
 $('.mood span').textContent=day?'Day':'Night'
 all('.mood,.cord').forEach(b=>b.setAttribute('aria-pressed',day))
}
sync()
function changeTheme(){
 root.classList.toggle('day')
 sync()
 try{localStorage.mood=root.classList.contains('day')?'day':'night'}catch{}
}
all('.mood,.cord').forEach(b=>b.onclick=()=>{
 if(!document.startViewTransition||!moving())return changeTheme()
 document.startViewTransition(changeTheme)
})
const painting=$('.painting'),phone=$('#phone'),hello=$('#hello')
function call(open){
 painting.classList.toggle('calling',open)
 phone.setAttribute('aria-expanded',open)
 phone.textContent=open?'Hang up':'It’s for you. Pick up.'
 hello.hidden=!open
 ;(open?$('#hello button'):phone).focus({preventScroll:true})
}
phone.onclick=()=>call(hello.hidden)
hello.onclick=()=>call(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!hello.hidden)call(false)})
let visible=false,timer
function schedule(){
 clearTimeout(timer)
 painting.classList.remove('blink')
 if(visible&&!root.classList.contains("still")&&!motion.matches&&!document.hidden)timer=setTimeout(()=>{
  painting.classList.add('blink')
  timer=setTimeout(schedule,155)
 },3500+Math.random()*3500)
}
new IntersectionObserver(([e])=>{
 visible=e.isIntersecting
 schedule()
},{rootMargin:'0px 0px -10%'}).observe($('h1'))
all('.painting img').forEach(decode)
motion.addEventListener('change',schedule)
document.addEventListener('visibilitychange',schedule)

const choices=all('.choices button'),work=all('.showcase article')
function select(buttons,i){
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
}
// Keep the painted frame visible while the next one decodes.
let pending
function showWork(i){
 if(pending===i)return
 pending=i
 const commit=()=>{
  if(pending!==i)return
  select(choices,i)
  work.forEach((a,j)=>a.inert=i!==j)
 }
 const images=[...work[i].querySelectorAll('img')]
 Promise.all(images.map(decode)).then(results=>{
  if(results.every(Boolean))commit()
  else if(pending===i)pending=-1
 })
}
function decode(img){
 img.loading='eager'
 return img.decode().then(()=>true,()=>false)
}
choices.forEach((b,i)=>{
 b.onfocus=b.onclick=()=>showWork(i)
 b.onpointermove=e=>{if(e.pointerType==='mouse')showWork(i)}
})
work.forEach((a,i)=>a.inert=i!==0)
const filters=all('.filters button')
filters.forEach((b,i)=>b.onclick=()=>{
 select(filters,i)
 $('.choices').scrollLeft=0
 choices.forEach(c=>c.hidden=i!==0&&c.dataset.kind!==b.textContent)
 showWork(choices.findIndex(c=>!c.hidden))
})
all('article dialog').forEach(d=>document.body.append(d))
all('[data-project]').forEach(b=>b.onclick=()=>all('dialog:not(#quick)')[b.dataset.project].showModal())
const checks=$('#checks')
function check(){
 const missing=all('#checks input:not(:checked)').map(c=>c.value)
 $('#checks').classList.toggle('matched',!missing.length)
 $('#checks output').textContent=missing.length?'Still to check — '+missing.join(', '):'All three checked. Both records show ৳600.'
}
checks.onchange=check
checks.onreset=()=>setTimeout(check)
check()
const wide=matchMedia('(min-width:901px) and (min-height:560px) and (prefers-reduced-motion:no-preference)')
const cinematic=()=>wide.matches&&!root.classList.contains('still')
const skills=$('#skills'),story=$('#story'),tabs=all('.selectors button'),beats=all('.beats article'),lines=all('.captions>div')
const props=['ledger','evidence','chart','laptop'].map(c=>$('.room .'+c))
const clamp=x=>Math.max(0,Math.min(1,x))
const home=$('#home'),title=all('h1 span'),pair=$('.pair')
const compact=matchMedia('(max-width:800px) and (min-height:600px)')
const moving=()=>!motion.matches&&!root.classList.contains('still')
const roomActive=()=>moving()&&(compact.matches||wide.matches)
const near=new Set(),geometry=new Map()
home.addEventListener('focusin',()=>{
 if(innerWidth>800&&scrollY>viewHeight*.85)window.scrollTo({top:0,behavior:'instant'})
})
all('a[href="#home"]').forEach(a=>a.addEventListener('click',e=>{
 e.preventDefault()
 history.replaceState(null,'','#home')
 window.scrollTo({top:0})
}))
let frame=0,viewHeight=0
function measure(){
 const resized=viewHeight&&viewHeight!==innerHeight
 const pinned=resized&&[story,skills].find(s=>{
  const g=geometry.get(s)
  return g&&scrollY>g.top&&scrollY<g.top+g.range&&(s===story?roomActive():cinematic())
 })
 const fraction=pinned&&progress(pinned)
 viewHeight=innerHeight
 for(const s of [home,skills,story,pair]){
  const r=s.getBoundingClientRect()
  geometry.set(s,{top:s===home?0:r.top+scrollY,range:s===home?r.height:s===pair?r.height+viewHeight:r.height-s.firstElementChild.offsetHeight})
 }
 if(pinned){
  const {top,range}=geometry.get(pinned)
  scrollTo({top:top+fraction*range-(compact.matches?56:0),behavior:'instant'})
 }
 layoutLines()
 requestDraw()
}
function progress(s){
 const {top,range}=geometry.get(s)
 return clamp((scrollY-top+(s===pair?viewHeight:s===story&&compact.matches?56:0))/Math.max(1,range))
}
function heroFrame(p){
 const desktop=innerWidth>800
 title[0].style.translate=desktop?(-9*p)+'vw':''
 title[1].style.translate=desktop?(13*p)+'vw':''
 painting.style.transform='translateY('+(-5*p)+'vh) scale('+(1+(desktop ? .12 : .045)*p)+')'
}
tabs.forEach((b,i)=>b.onclick=()=>{
 const {top,range}=geometry.get(skills)
 window.scrollTo({top:top+range*(i+.5)/6,behavior:'instant'})
})
const decoded=new Set()
function prepareSkills(){
 beats.forEach(async (a,i)=>{
  if(await decode(a.querySelector('img'))){
   decoded.add(i)
   requestDraw()
  }
 })
}
let current=0
function skillFrame(p){
 const phase=p*6-.5
 let left=Math.floor(phase),blend=clamp((phase-left-.22)/.56)
 blend=blend*blend*(3-2*blend)
 const nearest=Math.min(5,Math.floor(p*6))
 if(decoded.has(nearest))current=nearest
 if(!decoded.has(left)||!decoded.has(left+1)){
  left=current
  blend=0
 }
 const position=left+blend
 skills.style.setProperty('--index',current)
 tabs.forEach((tab,i)=>{
  const side=clamp(i-position)
  tab.style.left='calc('+i+' * var(--tab) + '+(i>current?1:0)+' * var(--window))'
  tab.style.transform='translateX('+((side>.5?side-1:side)*22)+'%)'
  tab.setAttribute('aria-pressed',i===current)
  const a=beats[i],dist=i-position,weight=clamp(1-Math.abs(dist))
  a.inert=i!==current
  a.style.opacity=weight?1:0
  if(!weight)return
  const direction=i%2?-1:1
  a.style.setProperty('--slide',dist*24+'px')
  a.style.setProperty('--copy',i===current?1:0)
  a.style.setProperty('--image',clamp(weight*1.65))
  a.style.setProperty('--lift',dist*78+'%')
  a.style.setProperty('--tilt',(dist*10+(phase-position)*7)*direction+'deg')
  a.style.setProperty('--size',1-.12*Math.abs(dist))
 })
}
const room=$('.room'),cuts=[0,.15,.34,.55,.76,1]
function paintStory(p){
 room.style.transform='translate3d('+(-2.2*p)+'%,'+(-1.2*p)+'%,0) scale('+(1+.078*p)+')'
 room.style.opacity=.24+.76*clamp(p/.145)
 lines.forEach((line,i)=>{
  const enter=i?clamp((p-cuts[i])/.055):1
  const leave=i===4?0:clamp((p-cuts[i+1]+.055)/.055)
  line.style.opacity=p>=cuts[i]&&(p<cuts[i+1]||i===4)?1:0
  line.style.transform='translateY('+(14*(1-enter)**2-9*leave**2)+'px)'
  line.style.setProperty('--rise',10*(1-enter)**2+'%')
 })
 props.forEach((a,j)=>{
  const t=1-(1-clamp((p-[.15,.34,.55,.595][j])/.135))**3
  a.style.opacity=t
  const depth=(j+1)*p
  const x=(1-t)*[110,-84,72,123][j]-depth*2
  const y=(1-t)*[46,90,54,-24][j]-depth*3
  a.style.transform='translate3d('+x+'px,'+y+'px,0) rotate('+((1-t)*(j%2?12:-9))+'deg) scale('+(1.13-.13*t)+')'
 })
}
function draw(){
 frame=0
 if(!moving()||document.hidden)return
 if(scrollY<=viewHeight)heroFrame(progress(home))
 if(near.has(skills)&&cinematic())skillFrame(progress(skills))
 if(near.has(story)&&roomActive())paintStory(progress(story))
 if(near.has(pair))pair.style.setProperty('--pan',(progress(pair)-.5)*10+'%')
}
function requestDraw(){
 if(!frame&&moving()&&!document.hidden&&(near.size||scrollY<=viewHeight))frame=requestAnimationFrame(draw)
}
const watch=new IntersectionObserver(entries=>{
 for(const {target,isIntersecting} of entries){
  if(isIntersecting)near.add(target)
  else near.delete(target)
 }
 requestDraw()
},{rootMargin:'50% 0px'})
for(const s of [skills,story,pair])watch.observe(s)
const warm=new IntersectionObserver(entries=>{
 for(const {target,isIntersecting} of entries)if(isIntersecting){
  if(target===skills)prepareSkills()
  else target.querySelectorAll('img').forEach(decode)
  warm.unobserve(target)
 }
},{rootMargin:'125% 0px'})
all('#projects,#skills,#story,.scene,.pair').forEach(s=>warm.observe(s))
function layout(){
 root.classList.add('ready')
 root.classList.toggle('shelf',cinematic())
 root.classList.toggle('film',roomActive())
 for(const a of [...props,...lines,...tabs,...beats,room,skills,painting,...title,pair])a.removeAttribute('style')
 beats.forEach((a,i)=>a.inert=cinematic()&&i!==current)
 measure()
}
for(const query of [wide,compact,motion])query.addEventListener('change',layout)
new ResizeObserver(measure).observe($('main'))
addEventListener('scroll',requestDraw,{passive:true})
addEventListener('resize',measure)
document.addEventListener('visibilitychange',requestDraw)
function wrapWords(el){
 const words=el.textContent.trim().split(/\s+/)
 el.replaceChildren()
 words.forEach((word,i)=>{
  const mask=document.createElement('span'),inner=document.createElement('span')
  mask.className='word'
  inner.textContent=word
  mask.append(inner)
  el.append(mask,i===words.length-1?'':' ')
 })
}
function layoutLines(){
 const offsets=all('h2 .word').map(w=>[w,w.offsetTop])
 let last,index=0
 for(const [word,y] of offsets){
  if(y!==last)index=y>last?index+1:0
  last=y
  word.style.setProperty('--delay',Math.min(3,index)*65+'ms')
 }
}
layout()
document.fonts.ready.then(()=>{
 all('main h2:not(#storytitle),.captions h3').forEach(wrapWords)
 measure()
})
const reveal=new IntersectionObserver(entries=>{
 for(const {target,isIntersecting} of entries)if(isIntersecting){
  target.classList.add('enter')
  reveal.unobserve(target)
 }
},{rootMargin:'0px 0px -4%'})
all('main section:not(#home),footer,.pair,.bio details,.note,.card,.beats article').forEach(s=>reveal.observe(s))
const nav=all('nav a')
const active=new IntersectionObserver(entries=>{
 for(const e of entries)if(e.isIntersecting){
  nav.forEach(a=>a.hash==='#'+e.target.id?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'))
 }
},{rootMargin:'-20% 0px -45%'})
all('main>section,#opening>section').forEach(s=>active.observe(s))
const letter=$('#letter'),out=$('#letter output')
letter.onsubmit=async e=>{
 e.preventDefault()
 const {sender,topic,message,email}=Object.fromEntries(new FormData(letter))
 const body='Dear Sujon,\n\nI’m '+sender.trim()+' reaching out about '+topic+'.\n\n'+message.trim()+'\n\n'+email
 if(!message.trim()){out.textContent='Please write a message.';return}
 if(e.submitter?.value==='copy'){
  try{await navigator.clipboard.writeText(body);out.textContent='Copied. Paste into your email app.'}
  catch{out.textContent=body;const range=document.createRange();range.selectNodeContents(out);getSelection().removeAllRanges();getSelection().addRange(range)}
 }else{
  out.textContent='Send the draft in your email app, or copy the message.'
  location.href='mailto:sujonshikder736@gmail.com?subject='+encodeURIComponent(topic)+'&body='+encodeURIComponent(body)
 }
}
$('#turn').onclick=e=>{
 const flipped=$('.card').classList.toggle('flipped')
 e.currentTarget.setAttribute('aria-pressed',flipped)
 $('.card>div').inert=flipped
 $('.card>div+div').inert=!flipped
}

const quick=$('#quick'),query=$('#quick input')
const shortcuts=[...nav,$('.sign'),...choices,...filters,$('.links a'),$('#copyEmail'),$('#motion'),$('#contact a:nth-of-type(2)')]
for(const id of ['education','experience','leadership','dhaka','trail','notes']){
 const a=document.createElement('a')
 a.href='#'+id
 a.textContent=$('#'+id+' h2')?.textContent||$('#'+id).firstChild.textContent
 shortcuts.push(a)
}
shortcuts.forEach(target=>{
 const button=document.createElement('button')
 button.textContent=target.getAttribute('aria-label')||target.textContent
 button.onclick=()=>{
  quick.close()
  if(choices.includes(target))all('dialog:not(#quick)')[choices.indexOf(target)].showModal()
  else if(target.hash)location.hash=target.hash
  else{
   target.click()
   if(filters.includes(target))location.hash='projects'
  }
 }
 $('#quick div').append(button)
})
query.oninput=()=>all('#quick div button').forEach(b=>b.hidden=!b.textContent.toLowerCase().includes(query.value.toLowerCase()))
query.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();$('#quick div button:not([hidden])')?.click()}}
$('#search').onclick=()=>{
 query.value=''
 query.oninput()
 quick.showModal()
 query.focus()
}
document.addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&!$('dialog[open]')){
  e.preventDefault()
  $('#search').click()
 }
})
$('#motion').onclick=e=>{
 const still=root.classList.toggle('still')
 e.currentTarget.setAttribute('aria-pressed',still)
 schedule()
 layout()
}
$('#copyEmail').onclick=async e=>{
 const button=e.currentTarget
 try{await navigator.clipboard.writeText($('#contact a').textContent);button.textContent='Email copied'}
 catch{button.textContent=$('#contact a').textContent}
}

