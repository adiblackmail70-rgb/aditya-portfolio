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

const archiveItems=[[3,0],[1,1],[5,0],[9,0],[6,0],[4,0],[0,1],[7,0],[13,0],[2,1],[8,0],[1,0],[0,0],[15,0],[13,1],[4,1]]
archiveItems.forEach(([id,n],i)=>{
 const [name,,,images]=projects[id]
 const el=document.createElement('button')
 el.className='folio'
 el.innerHTML='<span>'+String(i+1).padStart(2,'0')+' /</span><img loading="lazy" alt="" src="'+file(images[n])+'"><strong>'+name+' ↗</strong>'
 el.onclick=()=>gallery(id,n)
 $('#archive .pin').append(el)
})
const figma='<svg viewBox="0 0 60 90"><path fill="#f24e1e" d="M30 0H15a15 15 0 000 30h15Z"/><path fill="#ff7262" d="M30 0h15a15 15 0 010 30H30Z"/><path fill="#a259ff" d="M30 30H15a15 15 0 000 30h15Z"/><circle cx="45" cy="45" r="15" fill="#1abcfe"/><path fill="#0acf83" d="M30 60H15a15 15 0 1015 15Z"/></svg>'
const toolkit=[
 ['Canva','linear-gradient(145deg,#04e5d3,#008eff,#a201ed)','white',4,25,29],
 ['Figma','white','black',23,32,-34],
 ['Ai','#360810','#ff9d00',42,18,-26],
 ['Id','#510026','#ff397c',60,30,17],
 ['Ps','#001e36','#35b7ff',79,22,-12],
 ['FigJam','#8546ff','#fff',14,46,-17],
 ['Lr','#001d33','#2bbdff',41,50,16],
 ['Firefly','linear-gradient(125deg,#fa2314,#f35da5,#7520fe)','#fff',72,55,-23],
 ['Stitch','#f5f6ff','#2361e6',5,68,22],
 ['Claude','#da7756','white',30,75,-19],
 ['Uizard','#ffe000','black',54,69,27],
 ['ChatGPT','#047a62','white',78,78,-12]
].map(([label,bg,fg,x,y,r],i)=>{
  const el=document.createElement('button')
  el.className='tool'
  el.setAttribute('aria-label',label+' · view skills')
  el.innerHTML='<b class="'+(label.length>5?'small':label.length>2?'word':'')+'" style="background:'+bg+';color:'+fg+'">'+(label==='Figma'?figma:label)+'</b>'
  el.onclick=()=>resume(true)
  $('.desk').append(el)
  return {el,x,y,r,i}
})
if(!reduced.matches){
 const reveal=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
   if(isIntersecting){
     target.animate([{opacity:0,transform:'translateY(16px) scale(.94)'},{opacity:1,transform:'none'}],{duration:520,easing:'ease-out'})
     reveal.unobserve(target)
   }
 }))
 all('.folio,.tool,.service').forEach(el=>reveal.observe(el))
}
const sections=all('header,main section,footer')
const refs=Object.fromEntries(sections.map(el=>[el.id||'footer',el]))
const metrics={}
const heights=()=>{for(const [key,el] of Object.entries(refs)){
  const box=el.getBoundingClientRect()
  metrics[key]={y:box.top+scrollY,h:box.height}
}}
let H=0,W=0,mouseX=0,mouseY=0
function measure(){
  H=innerHeight
  W=document.documentElement.clientWidth
  heights()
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
  document.documentElement.style.setProperty('--bg',tint)
  if(y<metrics.home.h+H){
    $('h1').style.translate='0 '+y*.17+'px'
    heroLayers.forEach((el,i)=>{
      const speed=[.08,.13,.055,0,-.09,-.05,-.12][i]
      el.style.translate=mouseX*speed*90+'px '+(y+mouseY*80)*speed+'px'
    })
  }
  const progress=phase(top('about'),.88,.26)
  words.forEach((w,i)=>w.style.opacity=.13+.87*clamp(progress*5-i/words.length*4)*1)
  $('.bio').style.opacity=phase(progress,.4,.85)
  const p=top('projects')
  move($('#projects h2'),0,24*ease(phase(p,.5,1)))
  $('.grid').style.translate='0 '+(1-ease(phase(p,.78,.22)))*.14*H+'px'
  $('#contact').style.color=color([255,137,23],[59,31,12],sunset)
  $('#contact h2').style.translate='0 '+(1-sunset)*.08*H+'px'
  $('.signature').style.translate='0 '+(1-end)*60+'px'
}

let smooth, tour=null, frame=0
const queue=()=>{if(!frame)frame=requestAnimationFrame(()=>{frame=0;draw()})}
function jump(selector){
  measure()
  if(smooth){smooth.resize();smooth.scrollTo(selector,{duration:1.25})}
  else $(selector).scrollIntoView()
}
if(!reduced.matches && window.Lenis){
  smooth=new Lenis({autoRaf:true,lerp:.092,smoothWheel:true,anchors:false})
  smooth.on('scroll',queue)
}
all('a[href^="#"]').forEach(a=>a.onclick=e=>{
  e.preventDefault()
  jump(a.hash)
})
addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||scrollY>H)return
  mouseX=e.clientX/W-.5
  mouseY=e.clientY/H-.5
  queue()
})
addEventListener('scroll',queue,{passive:true})
addEventListener('resize',measure)
reduced.addEventListener('change',()=>location.reload())
const observer=new ResizeObserver(measure)
sections.forEach(s=>observer.observe(s))
addEventListener('load',measure)
document.fonts.ready.then(measure)
measure()

// Map the recorded beats to actual section positions, including short mobile screens.
function timeline(){
  const {about,services,archive,tools,projects,interfaces,posts,cv,contact}=metrics
  const last=document.documentElement.scrollHeight-innerHeight
  return [[0,0],[1,0],[2,about.y-.16*H],[3.2,about.y-.1*H],
    [4,services.y-.08*H],[7,services.y+Math.max(0,services.h-H)],
    [9,archive.y],[20,tools.y-H],[22,tools.y],[26,Math.max(tools.y,projects.y-H)],
    [29,projects.y+.02*H],[30.3,interfaces.y-.82*H],
    [31.6,interfaces.y],[33,interfaces.y+Math.max(0,interfaces.h-H)],
    [34.4,posts.y],[35.6,posts.y],[37.9,posts.y+Math.max(0,posts.h-H)],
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
  displayPosts("Highlights")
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
