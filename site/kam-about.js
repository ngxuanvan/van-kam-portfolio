const clock=document.querySelector('.city time')
const localTime=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Ho_Chi_Minh',timeStyle:'medium'})
function tick(){clock.textContent=localTime.format(new Date())}
tick()
setInterval(tick,1000)

if(!calm){
 const observer=new IntersectionObserver(entries=>{
  for(const entry of entries){
   if(!entry.isIntersecting)continue
   const element=entry.target
   observer.unobserve(element)
   element.classList.add('seen')
   const output=element.querySelector('output')
   if(!output)continue
   const goal=Number(output.textContent)
   const start=performance.now()+(element.closest('.grade').previousElementSibling?150:0)
   function count(now){
    const progress=Math.max(0,Math.min(1,(now-start)/1200))
    output.textContent=(goal*(1-(1-progress)**3)).toFixed(1)
    if(progress<1)requestAnimationFrame(count)
   }
   requestAnimationFrame(count)
  }
 },{threshold:.18})
 document.querySelectorAll('.bio,.grade,.school,.path').forEach(el=>observer.observe(el))
}
