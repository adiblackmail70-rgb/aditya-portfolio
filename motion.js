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
  const track=document.createElement('div')
  track.className='flight'
  if(reduced.matches)$('#archive .pin').append(el)
  else {track.append(el);$('#archive').append(track)}
  return {el,start,duration,folder,i,track}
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
const scrollDriven=CSS.supports('animation-timeline: view()')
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
    const size=Math.min(wanted,lane*(folder?.44:.74),H*.58/ratio)
    const half=folder?size*.87:size*(ratio*.56+.065)
    const preferred=Math.min(count-1,Math.floor(parseFloat(el.style.getPropertyValue('--x'))*count/100))
    const earliest=start*H*.235
    let slot=preferred
    for(let j=0;j<count;j++){
      if(Math.max(ends[j],earliest)<Math.max(ends[slot],earliest))slot=j
    }
    item.center=Math.max(ends[slot],earliest)+half
    item.half=half
    ends[slot]=item.center+half+H*.085
    const side=slot<count/2?-1:1
    item.side=slot===1&&count===3?(item.i%2?1:-1):side
    const track=item.track
    track.style.left=((slot+.5)*lane-size/2)+'px'
    track.style.width=size+'px'
    track.style.top=(H*.32+item.center)+'px'
    track.style.setProperty('--side',item.side)
    track.style.setProperty('--lean',(folder?12:4)*(item.i%2?1:-1)+'deg')
    if(el.classList.contains('pack'))el.querySelector('b').style.fontSize=size*.29+'px'
  }
  $('#archive').style.height=(Math.max(...ends)+H*.35)+'px'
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
  if(!reduced.matches) layoutArchive()
  heights()
  layoutTools()
  draw()
}
const palettes=[[247,245,237],[255,255,255],[16,17,30]]
function color(a,b,t){return 'rgb('+a.map((v,i)=>Math.round(mix(v,b[i],t))).join(',')+')'}
function draw(position){
  if(reduced.matches||!H)return
  const y=position??scrollY, small=compact.matches
  const top=key=>(metrics[key].y-y)/H
  const pin=key=>clamp(-top(key)/(metrics[key].h/H-1))
  const toolsTop=top('tools')
  const night=ease(phase(toolsTop,1.2,.69))
  $('#archive h2').style.opacity=.62*(1-night)
  const end=ease(phase(top('footer'),.99,.61))
  const tint=night===0?color(palettes[0],palettes[1],ease(phase(top('archive'),1,0))):
    color(palettes[1],palettes[2],night)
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
  if(W>740&&top("services")<1.1&&top("archive")>-.1){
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
  if(!scrollDriven&&top('archive')<1.2&&toolsTop>-.2){
    for(const {el,center,side,i,folder} of layers){
      const pos=top('archive')+.32+center/H
      const t=ease(phase(pos,1.08,.59))
      const exit=ease(phase(pos,.4,-.08))
      const tilt=(i%2?1:-1)*(folder?12:4)
      el.style.opacity=clamp(2*t)*(1-exit)
      el.style.transform='translateX('+side*(27*(1-t)-22*exit)+'%) rotate('+tilt*(2*t-1)+'deg) scale('+(.58+.42*t-.32*exit)+')'
    }
  }
  if(toolsTop<1.1&&top("projects")>-.15){
  const flights=toolkit.map(({el,x,y:cy,dx,dy,w,h,r,i})=>{
    const pos=(deskY+cy-y)/H
    if(destination?.id==='contact'&&W<=740&&pos*H < -2*h)return null
    const arrival=ease(phase(pos,1.04,.57))
    const drift=phase(pos,.57,-.22)
    const wave=Math.sin(drift*4+i*1.7)
    const flight=1-arrival
    const angle=r*.36+flight*r*.82+wave*3
    const a=Math.abs(angle)*Math.PI/180
    const size=1-flight*.62
    if(arrival===0){el.style.opacity=0;return null}
    el.style.opacity=arrival
    return {el,w,h,angle,size,limit:1,x:x+dx*flight+wave*w*.045*arrival,
      y:cy+dy*flight-w*.06*drift,
      rx:(w*Math.cos(a)+h*Math.sin(a))*size/2,
      ry:(w*Math.sin(a)+h*Math.cos(a))*size/2}
  })
  .filter(Boolean)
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
  $('.signature').style.translate='0 '+(1-end)*60+'px'
}

let smooth, frame=0
const queue=()=>{if(!frame)frame=requestAnimationFrame(()=>{frame=0;draw()})}
let destination=null, navigationFrame=0
function clearDestination(){
  cancelAnimationFrame(navigationFrame)
  destination=null
  document.body.classList.remove('travelling','contact-trip')
}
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
  revealDestination(target)
  document.body.classList.add('travelling')
  const contactTrip=selector==='#contact'&&delta>H*2&&W<=740&&scrollY<metrics.projects.y
  if(contactTrip)document.body.classList.add('contact-trip')
  const duration=Math.min(2450,620+430*Math.sqrt(Math.abs(delta)/Math.max(H,1)))
  let last=performance.now(), elapsed=0, previous=0, position=scrollY
  function travel(now){
    let dt=Math.max(0,Math.min(now-last,34))
    if(contactTrip){
      // Blend a local speed limit into the existing easing curve.
      const distance=(metrics.projects.y-position)/H
      const weight=ease(phase(distance,2.15,.88))*ease(phase(distance,-1.28,.05))
      const speed=Math.sin(Math.PI*elapsed/duration)*Math.PI*delta/(2*duration)
      dt/=1+weight*Math.max(0,speed/(H*.0036)-1)
    }
    elapsed+=dt
    last=now
    const t=Math.min(1,elapsed/duration)
    const progress=(1-Math.cos(Math.PI*t))/2
    // Interpolate the remaining distance so viewport changes don't invalidate the endpoint.
    const bottom=Math.max(0,metrics.footer.y+metrics.footer.h-innerHeight)
    const goal=Math.min(bottom,Math.max(0,metrics[target.id].y+offset))
    position+=(goal-position)*(progress-previous)/(1-previous)
    previous=progress
    window.scrollTo(0,position)
    if(t<1)draw(position)
    if(t<1)navigationFrame=requestAnimationFrame(travel)
    else {smooth.reset();clearDestination();draw()}
  }
  navigationFrame=requestAnimationFrame(travel)
}
if(!reduced.matches && window.Lenis){
  smooth=new Lenis({autoRaf:true,lerp:.092,smoothWheel:true,anchors:false})
  smooth.on('scroll',()=>{if(!destination)draw()})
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
const previews=[...all('.grid img'),...all('.desk img'),...all('.fly img,.designs img')]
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

let revealDestination=()=>{}
// Replay when a section returns to the viewport, including newly filtered cards.
if(!reduced.matches){
 const targets='header h1,.intro,.scene,.specialties,.about-links,.service,main h2,.section-label,.filters,.filters-row,.cover,.grid>.case-art,.designs article,.designs h3,.designs p,.filters button,#more,.case-actions,.roles details,#cv .about-links,#contact p,#contact a,.links>*,.signature,.bottom'
 const running=new WeakMap()
 const lift=(node,delay=0,x=0,y=22,duration=660)=>{
   running.get(node)?.cancel()
   running.set(node,node.animate([{opacity:0,transform:'translate3d('+x+'px,'+y+'px,0)'},{opacity:1,transform:'translate3d(0,0,0)'}],{duration,delay,easing:'cubic-bezier(.18,.78,.22,1)',fill:'backwards'}))
 }
 all('.roles details').forEach(row=>row.addEventListener('toggle',()=>{
   if(row.open)lift(row.querySelector('p'),0,0,-10,420)
 }))
 const arrivals=new IntersectionObserver(entries=>{
   let order=0
   for(const entry of entries){
     const el=entry.target
     if(!entry.isIntersecting){running.get(el)?.cancel();el.classList.remove('entering');continue}
     // Keep passing sections visible without starting a queue of card effects.
     if(destination&&!destination.contains(el))continue
     if(el.matches('.roles details')){
       el.classList.add('entering')
       const delay=Math.min(order++,3)*85
       el.querySelectorAll('summary>*').forEach((part,i)=>lift(part,delay+i*90,-24,8))
       continue
     }
     if(el.matches('#contact p,#contact a')){
       lift(el,el.matches('a')?370:190,0,24,740)
       continue
     }
     if(el.matches('.designs h3,.designs p,.case-actions,.section-label')){
       lift(el,70,0,18)
       continue
     }
     if(el.matches('.designs article')){
       lift(el,0,0,24)
       el.querySelectorAll('.mobile,.laptop').forEach((device,i)=>{
         running.get(device)?.cancel()
         running.set(device,device.animate([{opacity:0,translate:'0 22%',scale:'.88'},{opacity:1,translate:'0 0',scale:'1'}],{duration:860,delay:90+i*110,easing:'cubic-bezier(.18,.8,.2,1)',fill:'backwards'}))
       })
       continue
     }
     const heading=el.matches('h1,h2,.signature')
     const tile=el.matches('.cover,.designs article,.grid>.case-art')
     const side=el.matches(':nth-child(even)')?1:-1
     if(heading){
       const finale=el.matches('#contact h2')
       if(finale)el.classList.add('entering')
       el.querySelectorAll('.beat').forEach((word,i)=>{
         word.getAnimations().forEach(a=>a.cancel())
         word.animate([{opacity:.08,transform:'translateY('+(finale?'.36em':'.13em')+')'},{opacity:1,transform:'translateY(0)'}],{
           duration:finale?820:610,delay:(finale?120:85)*i,easing:'ease-out',fill:'backwards'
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
 revealDestination=target=>{
   // Re-arm visible items on a direct navigation request.
   target.querySelectorAll(targets).forEach(el=>{
     arrivals.unobserve(el)
     arrivals.observe(el)
   })
 }
 const watch=()=>all(targets).forEach(el=>arrivals.observe(el))
 watch()
 const changes=new MutationObserver(records=>{
   for(const record of records)record.removedNodes.forEach(el=>{if(el.nodeType===1)arrivals.unobserve(el)})
   watch()
 })
 for(const el of all('.grid'))changes.observe(el,{childList:true})
}
