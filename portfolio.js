const $ = selector => document.querySelector(selector)
const all = selector => [...document.querySelectorAll(selector)]
const file = id => 'work/'+id+'.webp'
const categories = ['Featured','Social Media','UI/UX Design','Branding','Packaging','All']
const projects = [
  // Name, filter, brand colour, images, Instagram
  ['Wiggle',4,'#fc7023',['obj16X14','obj16X18','obj16X16','obj16X20','obj16X22','obj16X5','obj16X8','obj16X10','obj16X12','page16']],
  ['Ekayan Villa',1,'#087f85',['zvilla4','zvilla3','zvilla1','ek3','sek1','ek4','ek7','sek2','ek5','ek6','villa1','villa2'],'ekayan_villa_panchagani_'],
  ['Bhadenama',2,'#5639bc',['app2','app3','app4','app1']],
  ['Karvir Garjna',1,'#9a250e',['13-2','13-4','13-3','13-7','13-1','13-0','13-5','13-6']],
  ['IHIRM Pune',1,'#104385',['zmed4','zmed3','zmed1','ihirm4','ihirm6','ihirm5','ihirm3','sihirm2','sihirm1','ihirm1','ihirm2'],'ihirm_pune'],
  ['The Global University',1,'#871126',['zuni1','zuni2','zuni3','tgu6','stgu2','tgu3','tgu4','tgu5','stgu1','tgu1','tgu2'],'the_globaluniversity'],
  ['Vishwaved Farms',1,'#526639',['zfarm3','zfarm1','zfarm2','zfarm4','farm4','sfarm2','farm3','sfarm1','farm1','farm2'],'vishwavedfarms'],
  ['Hilldale Villa',1,'#986737',['zhill4','zhill1','hill6','hill4','hill1','hill5','hill7','hill3'],'hilldalevilla'],
  ['Zumbino Concrete',1,'#504664',['szum1','szum2','zumbino1','zumbino2'],'zumbino_concrete'],
  ['Nura',4,'#de496c',['obj17X8','obj17X12','obj17X5','obj17X10','page17']],
  ['Roojh',1,'#145699',['sroojh1','sroojh2']],
  ['Logo Design',3,'#115345',['obj11X8','obj11X5','obj11X10','obj12X5','obj12X8','page11','page12']],
  ['C & Sun',4,'#4b90bd',['page15','page14']],
  ['BTU',1,'#bc5627',['zbtu4','zbtu3','zbtu2','btu2','btu3','btu4','btu5','sbtu1']],
  ['Nexa Window',1,'#1d6261',['snexa1']],
  ['Veloce',1,'#114bbf',['7-2','7-4','7-3','7-1','7-0','page10','9-0','9-1','9-2','9-3']],
  ['Treedent',1,'#3c508c',['8-2','8-1','8-0']]
]
const viewer = $('#viewer')
function resume(skills=false){
  const modal=$('#profile-view')
  modal.showModal()
  modal.scrollTop=skills?$('#skills').offsetTop-25:0
}
all('.bio').forEach(b=>b.onclick=()=>resume())
all('dialog').forEach(d=>{
  d.querySelector('.close').onclick=()=>d.close()
  d.onclick=e=>{
    const r=d.getBoundingClientRect()
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()
  }
})
function gallery(id,n=0){
  const [name,category,color,images,handle]=projects[id]
  const img=$('.frame img'), link=$('#viewer a')
  $('#viewer h3').textContent=name
  link.hidden=!handle
  link.href=handle?'https://www.instagram.com/'+handle+'/':''
  link.textContent=handle?'@'+handle+' ↗':''
  function show(step){
    n=(n+step+images.length)%images.length
    img.src=file(images[n])
    img.alt=name+' · '+categories[category]+' · '+(n+1)
    img.className=images[n].startsWith('obj')?'isolated':''
    $('.controls span').textContent=(n+1)+' / '+images.length
    if(!reduced.matches)img.animate([{opacity:0,transform:'translateX('+step*30+'px)'},{opacity:1,transform:'none'}],{duration:300})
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
    const dx=start-e.changedTouches[0].clientX
    if(Math.abs(dx)>42)show(Math.sign(dx))
  }
  show(0)
  viewer.showModal()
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
    btn.innerHTML='<small>'+categories[category]+'</small><strong>'+name+'</strong><span>View work ↗</span><div>'+
      pictures.map(img=>'<img alt="" src="thumbs/'+img+'.webp'+'">').join('')+'</div>'
    btn.onclick=()=>gallery(i)
    $('.grid').append(btn)
  })
  if(index===2||index===5){
    all('.designs article').forEach((a,i)=>{
      const b=document.createElement('button')
      b.className='case-art '+(i?'cargo':'facility')
      b.setAttribute('aria-label','Preview '+a.querySelector('h3').textContent)
      b.innerHTML=a.querySelector('.case-art').innerHTML
      b.onclick=()=>openDesign(i)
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
  const sketch=[
    'M35 151L89 43L143 151H114L89 99L64 151Z M78 139L89 116L100 139Z M116 43L170 151H154L100 43Z M54 167H151',
    'M24 56Q24 48 32 48H148Q156 48 156 56V137H24Z M24 67H156 M35 57H38 M46 57H49 M35 81H88V120H35Z M45 110L59 95L69 105L77 98 M98 82H137 M98 94H120 M71 151H105 M120 91H169V166H120Z M130 102H159V135H130Z M130 144H159 M141 156H148',
    'M47 32H151V171H47Z M59 46H139 M59 55H115 M59 65V139H139V65Z M59 121L87 87L110 113L121 101L139 122 M120 82A9 9 0 1 1 102 82A9 9 0 1 1 120 82 M59 151H100 M110 151H139',
    'M33 71L97 39L163 71V139L99 172L33 139Z M33 71L99 104L163 71 M99 104V172 M58 59L124 92V119L139 111V84L74 51 M47 99L82 117 M47 109L73 122 M47 127L59 133'
  ][i]
  btn.innerHTML='<div><svg viewBox="0 0 200 200" aria-hidden="true"><path d="'+sketch+'" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/><g class="pencil"><g transform="rotate(32)" stroke="#151827" stroke-width="1.6"><path fill="#ffd448" d="M0 0L-5 -11V-42H5V-11Z"/><path fill="#ff8064" d="M-5 -36V-42H5V-36Z"/><path fill="#ffe6bf" d="M0 0L-5 -11H5Z"/><path d="M0 -11V-35M0 0V-4"/></g></g></svg></div><p>'+name+'</p>'
  const path=btn.querySelector('path'), pencil=btn.querySelector('.pencil')
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
    const watcher=new IntersectionObserver(([entry])=>{
      cancelAnimationFrame(btn.frame)
      if(!entry.isIntersecting)return
      const length=path.getTotalLength(), start=performance.now()
      path.style.strokeDasharray=length
      function trace(now){
        const t=Math.min(1,((now-start)%6400)/3900)
        const point=path.getPointAtLength(t*length)
        pencil.setAttribute('transform','translate('+point.x+' '+point.y+')')
        path.style.strokeDashoffset=(1-t)*length
        btn.frame=requestAnimationFrame(trace)
      }
      btn.frame=requestAnimationFrame(trace)
    })
    watcher.observe(btn)
  }
  btn.onclick=()=>{filter(category);jump('#projects')}
  $('.cards').append(btn)
})
const figView=$('#fig-view')
const captures=[
  ['Homepage','Our journey','Vision and mission','Company figures','Workplace services'],
  ['Onboarding','Pickup and drop-off','Order history']
]
function openDesign(i){
  const card=all('.designs article')[i]
  const title=card.querySelector('h3').textContent
  const labels=captures[i]
  const image=$('#canvas img')
  let n=0
  function show(step){
    n=(n+step+labels.length)%labels.length
    image.src='frames/'+(i?'cargo':'bfms')+(n+1)+'.webp'
    image.alt=title+' · '+labels[n]
    $('.paging span').textContent=(n+1)+' / '+labels.length+'   ·   '+labels[n]
    if(!reduced.matches) image.animate([{opacity:.25,translate:step*30+'px 0'},{opacity:1,translate:'0 0'}],{duration:280})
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
  figView.showModal()
}
all('[data-design]').forEach(el=>el.onclick=()=>openDesign(+el.dataset.design))

// Post indices refer to the same project gallery as the archive and cover.
const villa=[1,7,6], education=[4,5,13]
const social=projects.flatMap((p,id)=>p[1]===1?p[3].map((_,n)=>[id,n]):[])
const collections={
  'Highlights':[[1,0],[13,0],[6,0],[5,0],[4,0],[7,0],[13,1],[1,1]],
  'Villas':social.filter(([id])=>villa.includes(id)),
  'Education':social.filter(([id])=>education.includes(id)),
  'Other clients':social.filter(([id])=>!villa.includes(id)&&!education.includes(id)),
  'All posts':social
}
function displayPosts(group){
  const wall=$('.post-wall')
  wall.replaceChildren()
  for(const [id,n] of collections[group]){
    const [name,,,images]=projects[id]
    const button=document.createElement('button')
    button.className='post'
    button.innerHTML='<img loading="lazy" src="thumbs/'+images[n]+'.webp" alt="'+name+' post '+(n+1)+'"><span>'+name+' ↗</span>'
    button.onclick=()=>gallery(id,n)
    wall.append(button)
  }
  all('.post-tabs button').forEach(btn=>btn.setAttribute('aria-pressed',btn.dataset.name===group))
  $('#all-posts').textContent=group==='All posts'?'Back to highlights ↑':'View all '+social.length+' posts ↗'
  $('#all-posts').onclick=()=>{displayPosts(group==='All posts'?'Highlights':'All posts');jump('#posts')}
}
for(const name in collections){
  const button=document.createElement('button')
  button.dataset.name=name
  button.textContent=name+(name==='Highlights'?'':' · '+collections[name].length)
  button.onclick=()=>displayPosts(name)
  $('.post-tabs').append(button)
}
displayPosts('Highlights')


