const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const compact=matchMedia('(max-aspect-ratio: 1/1)')
const clamp=x=>Math.min(1,Math.max(0,x))
const phase=(v,a,b)=>clamp((v-a)/(b-a))
const ease=t=>t*t*(3-2*t)
const mix=(a,b,t)=>a+(b-a)*t
const move=(el,x,y,r=0,s=1)=>{el.style.transform='translate3d('+x+'px,'+y+'px,0) rotate('+r+'deg) scale('+s+')'}
const cards=all('.service'), heroLayers=all('.scene img'), main=$('#about p')
main.innerHTML=main.textContent.split(' ').map(w=>'<span>'+w+'</span>').join(' ')
const words=all('#about span')
// Entry time in the archive, travel length, horizontal position, width, project and image.
// The folders pass between the three lanes of artwork.
const layers=[
 [0,2.7,5,20,3,0],[.18,2.25,84,10],[.85,2.6,44,27,1,1],
 [1.02,2.25,1,10],[1.38,2.8,21,19,5,0],[2.21,2.85,70,28,9,0],
 [2.5,2.18,42,14],[3.36,2.68,5,24,6,0],[3.92,2.92,43,25,4,0],
 [4.14,2.1,87,12],[5,2.16,20,9],[5.39,2.96,68,28,0,1],
 [5.88,2.56,17,20,7,0],[6.06,2.6,1,10],[6.96,2.44,5,23,13,0],
 [7.21,2.54,39,21,2,1],[7.57,2.54,70,21,8,0],[8.39,2.2,85,13],
 [8.6,2.3,4,9],[9.02,2.79,24,23,1,0],[9.36,2.64,67,27,0,0],
 [10.23,2.15,77,13],[10.65,2.38,6,19,15,0],[10.95,2.7,42,23,13,1]
].map(([start,duration,x,w,id,n],i)=>{
  const folder=id===undefined
  const el=document.createElement(folder?'i':'button')
  el.className='fly'+(folder?' folder':'')
  const mw=folder?18:w*1.61
  el.style.cssText='--x:'+x+'%;--w:'+w+'vw;--mx:'+Math.min(x,99-mw)+'%;--mw:'+mw+'vw'
  if(!folder){
    const [name,,,images]=projects[id]
    if(id===0||id===9){
      el.classList.add('pack')
      const colors=id===9?['#ffa99a','#e60e56']:n?['#c2ec44','#22813b']:['#ffcc26','#fa4e06']
      el.style.setProperty('--light',colors[0])
      el.style.setProperty('--deep',colors[1])
      el.innerHTML='<b>'+name+'</b>'
    }
    el.innerHTML+='<img src="'+'thumbs/'+images[n]+'.webp'+'" alt="'+name+'">'
    el.onclick=()=>gallery(id,n)
    el.setAttribute('aria-label','Open '+name)
  }
  $('#archive .pin').append(el)
  return {el,start,duration,folder,i}
})
const marks=['canva','figma','illustrator','indesign','photoshop','figjam','lightroom','adobefirefly-color','stitch','claude-ai-icon','uizard','openai']
const toolkit=[
 ['Canva','linear-gradient(145deg,#04e5d3,#008eff,#a201ed)','white',4,25,29],
 ['Figma','white','black',23,32,-34],
 ['Illustrator','#360810','#ff9d00',42,18,-26],
 ['InDesign','#510026','#ff397c',60,30,17],
 ['Photoshop','#001e36','#35b7ff',79,22,-12],
 ['FigJam','#8546ff','#fff',14,46,-17],
 ['Lightroom','#001d33','#2bbdff',41,50,16],
 ['Firefly','linear-gradient(125deg,#fa2314,#f35da5,#7520fe)','#fff',72,55,-23],
 ['Stitch','#f5f6ff','#2361e6',5,68,22],
 ['Claude','#da7756','white',30,75,-19],
 ['Uizard','#ffe000','black',54,69,27],
 ['ChatGPT','#047a62','white',78,78,-12]
].map(([label,bg,fg,x,y,r],i)=>{
  const el=document.createElement('button')
  el.className='tool'
  el.setAttribute('aria-label',label+' · view skills')

  el.innerHTML='<img src="icons/'+marks[i]+'.svg" alt=""><span>'+label+'</span>'
  el.onclick=()=>resume(true)
  $('.desk').append(el)
  el.style.setProperty('--period',(4.4+i%5*.47)+'s')
  el.style.setProperty('--phase',(-i*1.37)+'s')
  return {el,r,i}
})
const sections=all('header,main section,footer')
const refs=Object.fromEntries(sections.map(el=>[el.id||'footer',el]))
const metrics={}
const heights=()=>{for(const [key,el] of Object.entries(refs)){
  const box=el.getBoundingClientRect()
  metrics[key]={y:box.top+scrollY,h:box.height}
}}
let H=0,W=0,mouseX=0,mouseY=0
let archiveTravel=0
function layoutArchive(){
  const width=$('#archive .pin').clientWidth
  const count=compact.matches?2:3
  const lane=width/count
  const ends=Array(count).fill(0)
  for(const item of layers){
    const {el,folder,start}=item
    const img=el.querySelector('img')
    const ratio=img?.naturalWidth&&!el.classList.contains('pack')?img.naturalHeight/img.naturalWidth:1.25
    const wanted=parseFloat(el.style.getPropertyValue(compact.matches?'--mw':'--w'))*width/100
    const size=Math.min(wanted,lane*(folder?.48:.81),H*.58/ratio)
    const half=folder?size*.8:size*ratio*.55
    const preferred=Math.min(count-1,Math.floor(parseFloat(el.style.getPropertyValue('--x'))*count/100))
    const earliest=start*H*.49
    let slot=preferred
    for(let j=0;j<count;j++){
      if(Math.max(ends[j],earliest)<Math.max(ends[slot],earliest))slot=j
    }
    item.center=Math.max(ends[slot],earliest)+half
    item.half=half
    ends[slot]=item.center+half+H*.085
    el.style.left=((slot+.5)*lane-size/2)+'px'
    el.style.width=size+'px'
    if(el.classList.contains('pack'))el.querySelector('b').style.fontSize=size*.29+'px'
  }
  for(const item of layers)item.height=item.el.offsetHeight
  archiveTravel=Math.max(...ends)+H
}
// Independent resting centres and launch sides in the toolkit canvas.
const widePaths=[[11,19,-1],[31,30,-1],[49,12,1],[68,24,1],[89,15,1],[17,56,-1],[45,51,-1],[78,52,1],[11,84,-1],[36,79,-1],[59,87,1],[86,81,1]]
const phonePaths=[[23,7,-1],[74,12,1],[39,23,-1],[80,31,1],[19,38,-1],[57,45,1],[22,54,-1],[78,60,1],[47,69,-1],[82,78,1],[20,84,-1],[61,93,1]]
let deskY=0
function layoutTools(){
 const desk=$('.desk'), width=desk.clientWidth
 deskY=desk.getBoundingClientRect().top+scrollY
 for(const card of toolkit){
   const [x,y,side]=(W<=740?phonePaths:widePaths)[card.i]
   const w=card.el.offsetWidth,h=card.el.offsetHeight
   card.x=x*width/100-w/2
   card.y=y*desk.clientHeight/100-h/2
   card.dx=side*Math.min(w*.94,side<0?card.x+w*.16:width-card.x-w*.84)
   card.dy=h*(card.i%3===0?-.14:.16)
   card.h=h
   card.w=w
   if(reduced.matches)move(card.el,card.x,card.y,card.r*.31)
 }
}
if(!reduced.matches){
  for(const title of all('header h1,main h2,.signature')){
    for(const node of [...title.childNodes]){
      if(node.nodeType!==3)continue
      const pieces=node.textContent.split(/(\s+)/).map(text=>{
        if(!text.trim())return text
        const word=document.createElement('span')
        word.className='beat'
        word.textContent=text
        return word
      })
      node.replaceWith(...pieces)
    }
  }
}
function measure(){
  H=$('#archive .pin').offsetHeight||innerHeight
  W=document.documentElement.clientWidth
  heights()
  layoutTools()
  if(!reduced.matches) layoutArchive()
  draw()
}
const palettes=[[247,245,237],[255,255,255],[16,17,32],[255,144,32],[247,245,237]]
function color(a,b,t){return 'rgb('+a.map((v,i)=>Math.round(mix(v,b[i],t))).join(',')+')'}
function draw(){
  if(reduced.matches||!H)return
  const y=scrollY, small=compact.matches
  const top=key=>(metrics[key].y-y)/H
  const pin=key=>clamp(-top(key)/(metrics[key].h/H-1))
  const toolsTop=top('tools'), contactTop=top('contact')
  const night=ease(phase(toolsTop,.97,.52)),sunset=ease(phase(contactTop,.83,.29))
  const end=ease(phase(top('footer'),.99,.61))
  const tint=night===0?color(palettes[0],palettes[1],ease(phase(top('archive'),1,0))):
    sunset===0?color(palettes[1],palettes[2],night):
    end===0?color(palettes[2],palettes[3],sunset):color(palettes[3],palettes[4],end)
  if(document.body.style.backgroundColor!==tint)document.body.style.backgroundColor=tint
  if(y<metrics.home.h+H){
    $('h1').style.translate='0 '+y*.17+'px'
    heroLayers.forEach((el,i)=>{
      const speed=[.08,.13,.055,0,-.09,-.05,-.12][i]
      el.style.translate=mouseX*speed*90+'px '+(y+mouseY*80)*speed+'px'
    })
  }
  if(top('about')<1.1&&top('about')>-1){
  const progress=phase(top('about'),.98,.38)
  words.forEach((w,i)=>w.style.opacity=.22+.78*ease(clamp(progress*5-i/words.length*4)))
  $('.bio').style.opacity=phase(progress,.4,.85)
  }
  if(top("services")<1.1&&top("archive")>-.1){
  const s=W<=740?0.6:pin('services')
  move($('#services h2'),0,-H*.035*ease(phase(s,.6,1)))
  cards.forEach((el,i)=>{
    const t=phase(s,[.12,0,.09,.055][i],.59)
    const lift=ease(phase(s,.62,1))
    const entrance=(1-t)**2
    const dy=entrance*.72-lift*(small?.09:.155)+Math.sin(t*Math.PI*2)*.023
    const r=mix([23,-19,25,-18][i],[-9,6,-5,7][i],ease(t))+lift*[5,-10,9,-11][i]
    move(el,(i-1.5)*entrance*W*.06,(dy+[.013,-.024,.022,-.01][i])*H,r)
  })
  }
  if(top("archive")<1.2&&toolsTop>-.2){
  const distance=pin('archive')*archiveTravel
  layers.forEach(({el,center,half,folder,i,height})=>{
    const mid=H+center-distance
    const t=phase(mid,H+half,-half)
    const visible=t>0&&t<1?'visible':'hidden'
    if(el.style.visibility!==visible)el.style.visibility=visible
    if(t<=0||t>=1)return
    move(el,Math.sin(t*Math.PI*1.3+i)*W*.012,mid-height/2,folder?mix(-24,24,t)*(i%2?-1:1):0)
  })
  }
  if(toolsTop<1.1&&top("projects")>-.15){
  const flights=toolkit.map(({el,x,y:cy,dx,dy,w,h,r,i})=>{
    const pos=(deskY+cy-y)/H
    const arrival=ease(phase(pos,1.04,.57))
    const drift=phase(pos,.57,-.22)
    const wave=Math.sin(drift*4+i*1.7)
    const flight=1-arrival
    const angle=r*.36+flight*r*.82+wave*3
    const a=Math.abs(angle)*Math.PI/180
    const size=1-flight*.62
    el.style.opacity=arrival
    return {el,w,h,angle,size,limit:1,x:x+dx*flight+wave*w*.045*arrival,
      y:cy+dy*flight-w*.06*drift,
      rx:(w*Math.cos(a)+h*Math.sin(a))*size/2,
      ry:(w*Math.sin(a)+h*Math.cos(a))*size/2}
  })
  // Reserve clearance around rotated corners, including the idle bob.
  flights.forEach((a,i)=>{
    for(let j=0;j<i;j++){
      const b=flights[j]
      const gap=8+.025*(a.h+b.h)
      const clearance=Math.max((Math.abs(a.x-b.x)-6)/(a.rx+b.rx),
        (Math.abs(a.y-b.y)-gap)/(a.ry+b.ry))
      a.limit=Math.min(a.limit,clearance)
      b.limit=Math.min(b.limit,clearance)
    }
  })
  for(const a of flights)move(a.el,a.x,a.y,a.angle,a.size*Math.max(0,a.limit))
  }
  if(top('projects')<1.2&&top('interfaces')>-.2){
  const p=top('projects')
  move($('#projects h2'),0,18*ease(phase(p,.4,1)))
  $('.grid').style.translate='0 '+(1-ease(phase(p,.78,.22)))*.14*H+'px'
  }
  $('#contact').style.color=color([255,137,23],[59,31,12],sunset)
  $('#contact h2').style.translate='0 '+(1-sunset)*.08*H+'px'
  $('.signature').style.translate='0 '+(1-end)*60+'px'
}

let smooth, tour=null, frame=0
const queue=()=>{if(!frame)frame=requestAnimationFrame(()=>{frame=0;draw()})}
let destination=null, navigationFrame=0
function clearDestination(){cancelAnimationFrame(navigationFrame);destination=null;document.body.classList.remove('travelling')}
for(const event of ['wheel','touchstart','keydown','pointerdown']){
  addEventListener(event,clearDestination,{passive:true})
}
function jump(selector){
  const target=$(selector)
  if(!target)return
  heights()
  const offset=selector==='#home'?0:-Math.ceil(dock.getBoundingClientRect().bottom+14)
  const delta=target.getBoundingClientRect().top+offset
  if(!smooth){
    window.scrollTo({top:scrollY+delta,behavior:reduced.matches?'instant':'smooth'})
    return
  }
  clearDestination()
  smooth.reset()
  smooth.resize()
  if(Math.abs(delta)<1){clearDestination();return}
  destination=target
  document.body.classList.toggle("travelling",Math.abs(delta)>H*2)
  const duration=Math.min(2450,620+430*Math.sqrt(Math.abs(delta)/Math.max(H,1)))
  let last=performance.now(), elapsed=0, previous=0, position=scrollY
  function travel(now){
    elapsed+=Math.max(0,Math.min(now-last,34))
    last=now
    const t=Math.min(1,elapsed/duration)
    const progress=(1-Math.cos(Math.PI*t))/2
    // Interpolate the remaining distance so viewport changes don't invalidate the endpoint.
    const goal=Math.max(0,(metrics[target.id]?.y??(target.getBoundingClientRect().top+scrollY))+offset)
    position+=(goal-position)*(progress-previous)/(1-previous)
    previous=progress
    window.scrollTo(0,position)
    if(t<1)navigationFrame=requestAnimationFrame(travel)
    else {smooth.reset();clearDestination();draw()}
  }
  navigationFrame=requestAnimationFrame(travel)
}
if(!reduced.matches && window.Lenis){
  smooth=new Lenis({autoRaf:true,lerp:.092,smoothWheel:true,anchors:false})
  smooth.on('scroll',draw)
}
all('[data-jump]').forEach(a=>a.onclick=e=>{
  e.preventDefault()
  closeMenu()
  jump(a.dataset.jump)
})
addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||scrollY>H)return
  mouseX=e.clientX/W-.5
  mouseY=e.clientY/H-.5
  queue()
})
if(!smooth)addEventListener('scroll',queue,{passive:true})
// Mobile browser chrome changes innerHeight without changing the svh layout.
addEventListener('resize',()=>{
  if(document.documentElement.clientWidth!==W||$('#archive .pin').offsetHeight!==H)measure()
})
reduced.addEventListener('change',()=>location.reload())
let resizeFrame=0
const observer=new ResizeObserver(()=>{
 if(!resizeFrame)resizeFrame=requestAnimationFrame(()=>{resizeFrame=0;measure()})
})
sections.forEach(s=>observer.observe(s))
all("#archive .fly img").forEach(img=>observer.observe(img))
addEventListener('load',measure)
document.fonts.ready.then(measure)
// Prepare the small preview images before a long jump reaches the gallery.
const previews=all('.fly img,.grid img,.desk img,.designs img')
let nextPreview=0
async function preparePreview(){
 while(nextPreview<previews.length){
   const image=previews[nextPreview++]
   try{await image.decode()}catch{}
 }
}
preparePreview()
preparePreview()
measure()

// Map the recorded beats to actual section positions, including short mobile screens.
function timeline(){
  const {about,services,archive,tools,projects,interfaces,cv,contact}=metrics
  const last=document.documentElement.scrollHeight-innerHeight
  return [[0,0],[1,0],[2,about.y-.16*H],[3.2,about.y-.1*H],
    [3.95,services.y+Math.min(.16*H,services.h*.1)],[5,services.y+Math.max(0,services.h-H)*.6],[6,services.y+Math.max(0,services.h-H)],
    [7,archive.y-(W<=740?.35:.72)*H],[8,archive.y],[21.75,tools.y-H],[22.8,tools.y],
    [24,tools.y+Math.max(0,tools.h-H)*.5],[25.9,Math.max(tools.y+.16*tools.h,projects.y-.9*H)],[27,Math.max(tools.y+.16*tools.h,projects.y-.7*H)],[28.2,projects.y-.22*H],
    [29,projects.y-72],[30.3,interfaces.y-.82*H],
    [31.6,interfaces.y-72],[33,interfaces.y-72],
    [35.6,interfaces.y+Math.max(0,interfaces.h-H)],[37.9,cv.y-.22*H],
    [38.7,cv.y-.08*H],[40.6,cv.y-.08*H],[42.9,Math.max(cv.y-.08*H,contact.y-.98*H)],
    [44,contact.y-.65*H],[45,contact.y-.03*H],[45.55,contact.y],[47.1,last],[48,last]]
}
function stop(){
  if(!tour)return
  cancelAnimationFrame(tour.frame)
  tour=null
  $('#player').hidden=true
}
function tick(now){
  if(!tour||tour.paused)return
  const sec=clamp((now-tour.start)/48000)*48
  const points=timeline()
  const index=Math.max(1,points.findIndex(([time])=>time>=sec))
  const [a,y1]=points[index-1],[b,y2]=points[index]
  const t=phase(sec,a,b)
  const dest=mix(y1,y2,mix(t,ease(t),a===8?0:.35))
  if(smooth)smooth.scrollTo(dest,{immediate:true})
  else window.scrollTo(0,dest)
  $('#player progress').value=sec
  if(sec===48)stop()
  else tour.frame=requestAnimationFrame(tick)
}
$('#play').onclick=()=>{
  all('.roles details').forEach(row=>row.open=false)
  filter(0)

  measure()
  smooth?.resize()
  $('#player').hidden=false
  $('#pause').textContent='Pause'
  tour={start:performance.now()}
  tick(tour.start)
}
$('#pause').onclick=()=>{
  if(tour.paused){
    tour.start+=performance.now()-tour.paused
    tour.paused=0
    $('#pause').textContent='Pause'
    tick(performance.now())
  }else{
    tour.paused=performance.now()
    cancelAnimationFrame(tour.frame)
    $('#pause').textContent='Resume'
  }
}
$('#stop').onclick=stop
for(const event of ['wheel','touchstart','pointerdown','keydown','click']){
  addEventListener(event,e=>{
    if(!tour||e.target.closest?.('#player')&&e.key!=='Escape')return
    stop()
  },{capture:true,passive:true})
}

const dock=$('#dock'), menu=$('#menu'), routes=all('#dock [data-jump]')
function closeMenu(){menu.setAttribute('aria-expanded','false')}
menu.onclick=()=>menu.setAttribute('aria-expanded',menu.getAttribute('aria-expanded')!=='true')
document.addEventListener('pointerdown',e=>{if(!dock.contains(e.target))closeMenu()})
document.addEventListener('focusin',e=>{if(!dock.contains(e.target))closeMenu()})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus()}
})
let activeRoute
function updateDock(){
 const y=scrollY
 const current=sections.filter(el=>metrics[el.id]?.y<=y+innerHeight*.32).pop()?.id
 const key=({services:'about',tools:'archive'})[current]||current
 if(activeRoute===key)return
 activeRoute=key
 for(const link of routes){
   if(link.dataset.jump==='#'+key)link.setAttribute('aria-current','location')
   else link.removeAttribute('aria-current')
 }
}
addEventListener('scroll',updateDock,{passive:true})
addEventListener('resize',updateDock)
updateDock()

// Replay when a section returns to the viewport, including newly filtered cards.
if(!reduced.matches){
 const targets='header h1,.intro,.scene,#play,.about-links,.service,main h2,.section-label,.filters,.filters-row,.cover,.grid>.case-art,.designs article,.filters button,#more,.case-actions,.roles details,#cv .about-links,#contact p,#contact a,.links>*,.signature,.bottom'
 const running=new WeakMap()
 const arrivals=new IntersectionObserver(entries=>{
   let order=0
   for(const entry of entries){
     const el=entry.target
     if(!entry.isIntersecting){running.get(el)?.cancel();continue}
     // Keep passing sections visible without starting a queue of card effects.
     if(destination&&!destination.contains(el)&&!el.closest('footer'))continue
     const heading=el.matches('h1,h2,.signature')
     const tile=el.matches('.cover,.designs article,.grid>.case-art')
     const side=el.matches(':nth-child(even)')?1:-1
     if(heading){
       el.querySelectorAll('.beat').forEach((word,i)=>{
         word.getAnimations().forEach(a=>a.cancel())
         word.animate([{opacity:.08},{opacity:1}],{
           duration:490,delay:85*i,easing:'ease-out',fill:'backwards'
         })
       })
       continue
     }
     const frames=tile?[{opacity:0,transform:'perspective(950px) translateY(38px) rotateX(22deg) rotateZ('+side*5+'deg) scale(.86)'},{opacity:1,transform:'perspective(950px) translateY(-4px) rotateX(0deg) scale(1)',offset:.78},{opacity:1,transform:'none'}]:
       [{opacity:0,scale:'.95'},{opacity:1,scale:'1'}]
     const delay=Math.min(order++,3)*55
     running.set(el,el.animate(frames,{duration:tile?700:520,delay,easing:'cubic-bezier(.22,.74,.26,1)',fill:'backwards'}))
     if(tile)el.querySelectorAll('img').forEach((img,k)=>img.animate([{opacity:0,translate:(k?-12:12)+'% 18%',scale:'.76'},{opacity:1,translate:'0 0',scale:'1'}],{duration:850,delay:delay+120+k*100,fill:'backwards',easing:'cubic-bezier(.18,.83,.27,1.12)'}))
   }
 },{rootMargin:'0px 0px -3% 0px'})
 const watch=()=>all(targets).forEach(el=>arrivals.observe(el))
 watch()
 const changes=new MutationObserver(records=>{
   for(const record of records)record.removedNodes.forEach(el=>{if(el.nodeType===1)arrivals.unobserve(el)})
   watch()
 })
 for(const el of all('.grid'))changes.observe(el,{childList:true})
}
