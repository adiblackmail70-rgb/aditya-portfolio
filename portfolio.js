const $ = selector => document.querySelector(selector)
const all = selector => [...document.querySelectorAll(selector)]
const file = id => 'work/'+id+'.webp'
const categories = ['Featured','Social Media','UI/UX Design','Branding','Packaging','All']
const projects = [
  // Name, filter, brand colour, images, Instagram
  ["Wiggle",4,"#fc7023",["obj16X14","obj16X18","obj16X16","obj16X20","obj16X22","obj16X5","obj16X8","obj16X10","obj16X12","page16"]],
  ["Ekayan Villa",1,"#087f85",["zvilla4","zvilla3","zvilla1","ek3","sek1","ek4","ek7","sek2","ek5","ek6","villa1","villa2","adi-36","adi-38","adi-39","adi-40","adi-41","adi-42","adi-43","adi-44","adi-45","adi-46","adi-47","adi-48","adi-49"],"ekayan_villa_panchagani_"],
  ["Bhadenama",2,"#5639bc",["app2","app3","app4","app1","adi-134","adi-135","adi-136","adi-137","adi-138"]],
  ["Karvir Garjna",1,"#9a250e",["13-2","13-4","13-3","13-7","13-1","13-0","13-5","13-6"]],
  ["IHIRM Pune",1,"#104385",["zmed4","zmed3","zmed1","ihirm4","ihirm6","ihirm5","ihirm3","sihirm2","sihirm1","ihirm1","ihirm2","adi-26","adi-27","adi-28","adi-29","adi-30","adi-31","adi-32","adi-33","adi-34","adi-35"],"ihirm_pune"],
  ["The Global University",1,"#871126",["zuni1","zuni2","zuni3","tgu6","stgu2","tgu3","tgu4","tgu5","stgu1","tgu1","tgu2","adi-13","adi-14","adi-15","adi-16","adi-17","adi-18","adi-19","adi-20","adi-22","clip-23","adi-24","adi-25"],"the_globaluniversity"],
  ["Vishwaved Farms",1,"#526639",["zfarm3","zfarm1","zfarm2","zfarm4","farm4","sfarm2","farm3","sfarm1","farm1","farm2","adi-50","adi-51","adi-52","clip-53","adi-54","adi-55","adi-56","adi-57","adi-58","clip-59","clip-60","adi-61","adi-62","adi-63","adi-64"],"vishwavedfarms"],
  ["Hilldale Villa",1,"#986737",["zhill4","zhill1","hill6","hill4","hill1","hill5","hill7","hill3","adi-139","adi-140","adi-141","adi-142","adi-143"],"hilldalevilla"],
  ["Zumbino Concrete",1,"#504664",["szum1","szum2","zumbino1","zumbino2","adi-128","adi-129","adi-130","adi-131","adi-132","adi-133"],"zumbino_concrete"],
  ["Nura",4,"#de496c",["obj17X8","obj17X12","obj17X5","obj17X10","page17"]],
  ["Roojh",1,"#145699",["sroojh1","sroojh2","adi-104","adi-105","adi-106","clip-107","adi-108","adi-109","adi-110","adi-111","adi-112","adi-113","adi-114","adi-115","adi-116","adi-117"]],
  ["Logo Design",3,"#115345",["obj11X8","obj11X5","obj11X10","obj12X5","obj12X8","page11","page12"]],
  ["C & Sun",4,"#4b90bd",["page15","page14"]],
  ["BTU",1,"#bc5627",["zbtu4","zbtu3","zbtu2","btu2","btu3","btu4","btu5","sbtu1","adi-0","adi-1","adi-2","adi-3","adi-4","adi-5","adi-6","adi-7","adi-9","adi-10","clip-11","adi-12","adi-144","adi-145","adi-146","adi-147"]],
  ["Nexa Window",1,"#1d6261",["snexa1"]],
  ["Veloce",1,"#114bbf",["7-2","7-4","7-3","7-1","7-0","page10","9-0","9-1","9-2","9-3"]],
  ["Treedent",1,"#3c508c",["8-2","8-1","8-0"]],
  ["Logo Animations",3,"#433195",["clip-65","clip-66","clip-67"]],
  ["Quickenlancer",1,"#074c86",["clip-68","adi-69","adi-70","adi-71","adi-72","adi-73","adi-74","adi-75","adi-76","adi-77","adi-78","adi-79"]],
  ["Quickensol",1,"#234746",["adi-80","adi-81","clip-82","clip-83","clip-84","clip-85","adi-86","adi-87","adi-88","adi-89","clip-90","clip-91","clip-92","adi-93","clip-94","clip-95"]],
  ["App Store Screens",2,"#335390",["adi-96","adi-97","adi-98","adi-99"]],
  ["Play Store",2,"#276442",["adi-100","adi-101"]],
  ["Thumbnails",1,"#9a250e",["adi-102","adi-103"]],
  ["ResizeTheImage",1,"#4c3290",["adi-118","adi-119","adi-120","adi-121","adi-122","adi-123","adi-124","adi-125","adi-126","adi-127"]]
]
const viewer = $('#viewer')
const clip=document.createElement('video')
clip.controls=clip.playsInline=true
clip.hidden=true
clip.preload='metadata'
clip.style.cssText='width:100%;height:100%;object-fit:contain'
$('.frame').append(clip)
viewer.addEventListener('close',()=>clip.pause())
function resume(skills=false){
  const modal=$('#profile-view')
  modal.showModal()
  modal.scrollTop=skills?$('#skills').offsetTop-25:0
}
all('.bio').forEach(b=>b.onclick=()=>resume())
all('dialog').forEach(d=>{
  d.querySelector('.close').onclick=()=>d.close()
  d.onclick=e=>{
    if(d.id==='cinema'&&e.target!==d)return
    const r=d.getBoundingClientRect()
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()
  }
})
// Start at the tapped artwork and expand into the existing accessible dialog.
const exhibitionEase='cubic-bezier(.2,.76,.18,1)'
function expandWork(dialog,source){
  const box=source?.getBoundingClientRect()
  dialog.showModal()
  if(reduced.matches||!box||!box.width)return
  const frame=dialog.getBoundingClientRect()
  const x=box.left+box.width/2-frame.left-frame.width/2
  const y=box.top+box.height/2-frame.top-frame.height/2
  const scale=Math.min(.85,Math.max(.22,box.width/frame.width))
  dialog.getAnimations().forEach(a=>{if(a.id==='expand')a.cancel()})
  dialog.animate([{transform:'translate3d('+x+'px,'+y+'px,0) scale('+scale+')',opacity:.3},{transform:'none',opacity:1}],{id:'expand',duration:490,easing:exhibitionEase})
}
const pendingFrames=new WeakMap()
function revealWork(img,src,alt,style,step){
  const stage=img.parentElement
  const next=new Image()
  if(!step)stage.querySelector('.outgoing')?.remove()
  pendingFrames.set(img,next)
  next.src=src
  const display=()=>{
    if(pendingFrames.get(img)!==next||(step&&!img.closest("dialog").open))return
    stage.querySelector('.outgoing')?.remove()
    img.getAnimations().forEach(a=>a.cancel())
    if(step&&!reduced.matches&&img.naturalWidth){
      const old=img.cloneNode()
      old.classList.add('outgoing')
      old.alt=''
      stage.append(old)
      old.animate([{transform:'none',opacity:1},{transform:'translateX('+(-step*9)+'%) scale(.85)',opacity:0}],{duration:400,fill:"forwards",easing:exhibitionEase}).onfinish=()=>old.remove()
    }
    img.src=src
    img.alt=alt
    img.className=style
    if(step&&!reduced.matches)img.animate([
      {clipPath:step>0?'inset(0 0 0 100%)':'inset(0 100% 0 0)',transform:'scale(1.08)'},
      {clipPath:'inset(0 0 0 0)',transform:'none'}
    ],{duration:510,easing:exhibitionEase})
  }
  if(!step||reduced.matches)display()
  else next.decode().then(display,display)
}
function gallery(id,n=0,source){
  const [name,category,color,images,handle]=projects[id]
  const img=$('.frame img'), link=$('#viewer a')
  $('#viewer h3').textContent=name
  link.hidden=!handle
  link.href=handle?'https://www.instagram.com/'+handle+'/':''
  link.textContent=handle?'@'+handle+' ↗':''
  function show(step){
    n=(n+step+images.length)%images.length
    const key=images[n], video=key.startsWith('clip-')
    clip.pause()
    clip.hidden=!video
    img.style.display=video?'none':'block'
    if(video){
      pendingFrames.delete(img)
      img.parentElement.querySelector('.outgoing')?.remove()
      clip.poster='thumbs/'+key+'.webp'
      clip.src='work/'+key+'.mp4'
      clip.setAttribute('aria-label',name+' '+(n+1))
    }else revealWork(img,file(images[n]),name+' · '+categories[category]+' · '+(n+1),images[n].startsWith('obj')?'isolated':'',step)
    $('.controls span').textContent=(n+1)+' / '+images.length
  }
  $('.controls').hidden=images.length<2
  $('.controls button').onclick=()=>show(-1)
  $('.controls button:last-child').onclick=()=>show(1)
  viewer.onkeydown=e=>{
    if(e.key==='ArrowRight')show(1)
    if(e.key==='ArrowLeft')show(-1)
  }
  let start
  viewer.ontouchstart=e=>{start=e.touches[0].clientX}
  viewer.ontouchend=e=>{
    if(e.target===clip)return
    const dx=start-e.changedTouches[0].clientX
    if(Math.abs(dx)>42)show(Math.sign(dx))
  }
  show(0)
  expandWork(viewer,source)
}
function filter(index){
  all('.filters button').forEach((el,i)=>el.setAttribute('aria-pressed',i===index))
  $('.grid').replaceChildren()
  projects.forEach(([name,category,color,images],i)=>{
    if(index===0?![0,1,2,5].includes(i):index!==5&&index!==category)return
    const btn=document.createElement('button')
    btn.className='cover project'+i
    btn.style.setProperty('--base',color)
    btn.style.setProperty('--delay',($('.grid').childElementCount%4)*65+'ms')
    const pictures = i===0 ? ['obj16X18','obj16X14'] : images.slice(0,2)
    btn.innerHTML='<small>'+categories[category]+'</small><strong>'+name+'</strong><span>View project <em>↗</em></span><div>'+
      pictures.map(img=>'<img alt="" src="thumbs/'+img+'.webp'+'">').join('')+'</div>'
    btn.onclick=()=>gallery(i,0,btn)
    $('.grid').append(btn)
  })
  if(index===2||index===5){
    all('.designs article').forEach((a,i)=>{
      const b=document.createElement('button')
      b.className='case-art '+(i?'cargo':'facility')
      b.setAttribute('aria-label','Preview '+a.querySelector('h3').textContent)
      b.innerHTML=a.querySelector('.case-art').innerHTML
      b.onclick=()=>openDesign(i,b)
      $('.grid').append(b)
    })
  }
  $('#more').hidden=index===5
}
categories.forEach((name,i)=>{
  const button=document.createElement('button')
  button.textContent=name
  button.onclick=()=>filter(i)
  $('.filters').append(button)
})
$('#more').onclick=()=>{filter(5);jump('#projects')}
filter(0)

const services=[
  ['Branding & Visual<br>Design','#0624fb','#00d9ff',3],
  ['Website & Mobile<br>UI/UX Design','#26d080','#21bcff',2],
  ['Social Media &<br>Communication','#fd149f','#ff7747',1],
  ['Packaging &<br>Editorial Design','#ff6200','#ffdc00',4]
]
services.forEach(([name,a,b,category],i)=>{
  const btn=document.createElement('button')
  btn.className='service'
  btn.style.cssText='--a:'+a+';--b:'+b
  // Closely spaced ellipses turn into a coloured, ribbed disc.
  const rings=Array.from({length:17},(_,n)=>{
    const offset=(n-8)*6
    return '<ellipse cx="'+(120+offset)+'" cy="120" rx="60" ry="'+(108-offset*offset*.006)+'"/>'
  }).join('')
  btn.innerHTML=`<div><svg viewBox="0 0 240 240" aria-hidden="true">
    <defs><linearGradient id="g${i}" x2="0%" y2="100%"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>
    <circle cx="120" cy="120" r="108" fill="url(#g${i})"/>
    <clipPath id="c${i}"><circle cx="120" cy="120" r="108"/></clipPath>
    <g fill="none" clip-path="url(#c${i})" stroke="#fff" stroke-opacity=".45" stroke-width="1.1">${rings}</g></svg><i></i></div><p>${name}</p>`
  btn.onclick=()=>{filter(category);jump('#projects')}
  $('.cards').append(btn)
})
const figView=$('#fig-view')
const captures=[
  ['Homepage','Our journey','Vision and mission','Company figures','Workplace services'],
  ['Onboarding','Pickup and drop-off','Order history']
]
function openDesign(i,source){
  const card=all('.designs article')[i]
  const title=card.querySelector('h3').textContent
  const labels=captures[i]
  const image=$('#canvas img')
  let n=0
  function show(step){
    n=(n+step+labels.length)%labels.length
    revealWork(image,'frames/'+(i?'cargo':'bfms')+(n+1)+'.webp',title+' · '+labels[n],'',step)
    $('.paging span').textContent=(n+1)+' / '+labels.length+'   ·   '+labels[n]
  }
  $('#fig-view h3').textContent=title
  $('#fig-view a').href=card.querySelector('a').href
  $('.paging button').onclick=()=>show(-1)
  $('.paging button:last-child').onclick=()=>show(1)
  figView.onkeydown=e=>{
    if(e.key==='ArrowRight')show(1)
    if(e.key==='ArrowLeft')show(-1)
  }
  let start
  figView.ontouchstart=e=>start=e.touches[0].clientX
  figView.ontouchend=e=>{
    const dx=start-e.changedTouches[0].clientX
    if(Math.abs(dx)>40)show(Math.sign(dx))
  }
  show(0)
  expandWork(figView,source)
}
all('[data-design]').forEach(el=>el.onclick=()=>openDesign(+el.dataset.design,el))


// Motion uses the same sources as the client galleries, loading only on play.
function setupReels(){
  const stage=$('.reel-stage'),strip=$('.reel-strip'),player=$('#cinema'),video=$('#cinema video')
  const reels=[[60,11],[92,32],[11,29],[65,10],[107,23],[94,53],[53,16],[82,33],[68,41],[23,30],[85,33],[66,6],[91,28],[59,20],[84,26],[67,5],[90,69],[83,38],[95,18]]
  const total=reels.length,pad=n=>String(n).padStart(2,'0')
  let current=0
  const cards=reels.map(([id,seconds],index)=>{
    const name=projects.find(p=>p[3].includes('clip-'+id))[0]
    const time=Math.floor(seconds/60)+':'+pad(seconds%60)
    const card=document.createElement('button'),tab=document.createElement('button')
    const label=pad(index+1)+' · '+name+' · '+time
    tab.setAttribute('aria-label',label)
    tab.innerHTML='<img loading="lazy" decoding="async" alt="" src="thumbs/reel-'+id+'.webp">'
    card.innerHTML=tab.innerHTML+'<i></i>'
    if([53,65,66,67,68].includes(id))card.className='wide'
    tab.onclick=()=>select(index)
    card.onclick=()=>index===current?play():select(index)
    stage.append(card)
    strip.append(tab)
    return {card,tab,id,name,time,label}
  })
  function select(index){
    current=(index+total)%total
    cards.forEach(({card,tab,label},i)=>{
      const d=(i-current+total+9)%total-9,a=Math.abs(d)
      const limit=innerWidth<700?1:innerWidth<1050?2:3
      card.style.cssText='--offset:'+d*86+'%;--drop:'+a*6+'%;--tilt:'+d*6+'deg;--size:'+(1-a*.085)+';--alpha:'+(a>limit?0:1-a*.21)+';z-index:'+(9-a)
      card.inert=a>limit
      card.tabIndex=d?-1:0
      card.setAttribute('aria-label',(d?'Select ':'Play ')+label)
      for(const el of [card,tab])if(d)el.removeAttribute('aria-current');else el.setAttribute('aria-current','true')
    })
    const {name,time,label}=cards[current]
    $('#motion>.reel-nav strong').textContent=name
    $('#motion>.reel-nav small').textContent=pad(current+1)+' / '+total+'   ·   '+time
    $('#cinema strong').textContent=name
    video.setAttribute('aria-label',label)
  }
  function play(){
    const id=cards[current].id
    video.poster='thumbs/reel-'+id+'.webp'
    video.src='work/clip-'+id+'.mp4'
    if(!player.open)player.showModal()
    video.play().catch(()=>{})
  }
  player.addEventListener('close',()=>{video.pause();video.removeAttribute('src');video.load()})
  function step(dir){select(current+dir);if(player.open)play()}
  all('.reel-nav').forEach(nav=>{
    nav.firstElementChild.onclick=()=>step(-1)
    nav.lastElementChild.onclick=()=>step(1)
  })
  $('#motion').addEventListener('keydown',e=>{
    if(e.target===video||!['ArrowLeft','ArrowRight'].includes(e.key))return
    e.preventDefault()
    step(e.key==='ArrowLeft'?-1:1)
    if(stage.contains(e.target))cards[current].card.focus({preventScroll:true})
  })
  let start,swiped=false
  stage.onpointerdown=e=>{start=e.clientX;swiped=false}
  stage.onpointercancel=()=>start=null
  stage.onpointerup=e=>{
    if(start!=null&&Math.abs(e.clientX-start)>35){swiped=true;step(e.clientX<start?1:-1)}
    start=null
  }
  stage.addEventListener('click',e=>{if(swiped&&e.detail)e.stopPropagation();swiped=false},true)
  window.addEventListener('resize',()=>select(current))
  select(0)
}
setupReels()
