(()=>{
 const card=$('#reachCard'),magnet=$('#magnet'),copy=$('#copyMail'),signature=$('#signature')
 const clock=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Ho_Chi_Minh',hour:'2-digit',minute:'2-digit',second:'2-digit'})
 function tick(){$('#saigon').textContent=clock.format(new Date())}
 tick();setInterval(tick,1000)
 function labels(){
  copy.title=vi?'Sao chép email':'Copy email'
  copy.setAttribute('aria-label',copy.title)
  const top=$('#toTop')
  top.title=vi?'Về đầu trang':'Back to top'
  top.setAttribute('aria-label',top.title)
 }
 labels();$('#lang').addEventListener('click',labels)
 let timer
 copy.onclick=async()=>{
  const mail=$('#reachMail').textContent.trim()
  try{
   await navigator.clipboard.writeText(mail)
   copy.firstChild.src='kam-icons/check.svg'
   $('#copyNote').textContent=vi?'Đã sao chép':'Email copied'
  }catch{
   window.prompt(copy.title,mail)
  }
  clearTimeout(timer)
  timer=setTimeout(()=>{copy.firstChild.src='kam-icons/copy.svg';$('#copyNote').textContent=''},1800)
 }
 if(calm)return
 const point=(el,e)=>{
  const rect=el.getBoundingClientRect()
  return [(e.clientX-rect.left)/rect.width,(e.clientY-rect.top)/rect.height]
 }
 card.onpointerdown=card.onpointermove=e=>{
  const [x,y]=point(card,e)
  card.style.setProperty('--cx',x*100+'%')
  card.style.setProperty('--cy',y*100+'%')
  card.classList.toggle('touch',e.pointerType==='touch')
 }
 card.onpointercancel=card.onpointerup=()=>card.classList.remove('touch')
 magnet.onpointermove=magnet.onpointerdown=e=>{
  const [x,y]=point(magnet,e)
  magnet.firstElementChild.style.transform='translate('+(x-.5)*14+'px,'+(y-.5)*9+'px)'
 }
 magnet.onpointerleave=magnet.onpointercancel=magnet.onpointerup=()=>magnet.firstElementChild.style.transform=''
 const light=(x,y)=>$('#shine').setAttribute('gradientTransform','translate('+x*1000+' '+y*160+')')
 let sweep
 signature.onpointermove=signature.onpointerdown=e=>{
  cancelAnimationFrame(sweep)
  signature.classList.add('active')
  light(...point(signature,e))
 }
 signature.onpointerleave=signature.onpointercancel=()=>signature.classList.remove('active')
 if(matchMedia('(hover:none)').matches)new IntersectionObserver(([entry],observer)=>{
  if(!entry.isIntersecting)return
  observer.disconnect()
  const start=performance.now()
  signature.classList.add('active')
  function scan(now){
   const p=(now-start)/1800
   light(p,.5)
   if(p<1)sweep=requestAnimationFrame(scan)
   else signature.classList.remove('active')
  }
  sweep=requestAnimationFrame(scan)
 }).observe(signature)
})()
