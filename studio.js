(()=>{
 const cord=document.querySelector('#cord'), root=document.documentElement
 function theme(dark){
   root.classList.toggle('dark',dark)
   cord.setAttribute('aria-pressed',dark)
   cord.querySelector('b').innerHTML='<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">'+(dark?'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>':'<path d="M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z"/>')+'</svg>'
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
 cord.onpointerup=()=>{if(start!==null&&(distance>24||distance<10))toggle();release()}
 cord.onclick=e=>{if(!e.detail)toggle()}

})()
