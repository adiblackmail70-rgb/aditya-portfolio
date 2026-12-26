(()=>{
 const cord=document.querySelector('#cord'), root=document.documentElement
 function theme(dark){
   root.classList.toggle('dark',dark)
   cord.setAttribute('aria-pressed',dark)
   cord.querySelector('b').textContent=dark?'☀':'☾'
   try{localStorage.setItem('adi-theme',dark?'night':'day')}catch{}
 }
 try{theme(localStorage.getItem('adi-theme')==='night')}catch{}
 let start=null,distance=0
 const toggle=()=>theme(!root.classList.contains('dark'))
 cord.onpointerdown=e=>{
   cord.setPointerCapture(e.pointerId)
   start=e.clientY;distance=0;cord.classList.add('pull')
 }
 cord.onpointermove=e=>{
   if(start===null)return
   distance=Math.max(0,e.clientY-start)
   cord.style.setProperty('--drag',Math.min(distance,130)+'px')
 }
 function release(){
   start=null;cord.classList.remove('pull');cord.style.removeProperty('--drag')
 }
 cord.onpointercancel=release
 cord.onpointerup=()=>{if(start!==null&&(distance>35||distance<6))toggle();release()}
 cord.onclick=e=>{if(!e.detail)toggle()}

 const slides=[[7,1],[4,1],[1,0],[5,1],[6,2]]
 const fan=document.querySelector('.fan'), nav=document.querySelector('.deck-nav')
 let current=0,touch
 const cards=slides.map(([id,n],i)=>{
   const [name,,,pictures]=projects[id]
   const card=document.createElement('button')
   card.className='film'
   card.setAttribute('aria-label',name)
   card.innerHTML='<img draggable="false" src="'+file(pictures[n])+'" alt="'+name+'">'
   card.onclick=()=>i===current?gallery(id,n):select(i)
   fan.append(card)
   return card
 })
 function select(n){
   current=(n+slides.length)%slides.length
   cards.forEach((card,i)=>{
     const pos=(i-current+7)%5-2
     card.style.setProperty('--pos',pos)
     card.style.zIndex=5-Math.abs(pos)
     card.setAttribute('aria-current',pos===0)
   })
   nav.querySelector('strong').textContent=projects[slides[current][0]][0]
   nav.querySelector('small').textContent='0'+(current+1)+' / 05   ·   '+'OPEN POST ↗'
 }
 nav.firstElementChild.onclick=()=>select(current-1)
 nav.lastElementChild.onclick=()=>select(current+1)
 fan.ontouchstart=e=>touch=e.touches[0].clientX
 fan.ontouchend=e=>{let d=touch-e.changedTouches[0].clientX;if(Math.abs(d)>45)select(current+Math.sign(d))}
 select(0)
})()
