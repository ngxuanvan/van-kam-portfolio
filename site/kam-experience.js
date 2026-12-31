// Demo reports only. Replace each report with a redacted screenshot when available.
const reports=[
 [
  ['Marketplace overview','Store sales','₫24.8M','Orders','186','Conversion','3.2%'],
  ['Inventory','Listed SKUs','84','In stock','76','Low stock','8'],
  ['Campaigns','Ad spend','₫1.2M','Clicks','2,045','ROAS','4.2×']
 ],
 [
  ['Search performance','Total clicks','3,480','Impressions','96.2K','Avg. CTR','3.6%'],
  ['Search queries','Keywords','316','Top 10','58','Avg. position','18.4'],
  ['Content review','Pages','46','Updated','18','In review','12']
 ]
]
function screenshot(job,index){
 const [name,...metrics]=reports[job][index]
 const color=job?'#2563eb':'#de6327'
 const points=Array.from({length:22},(_,i)=>[54+i*33,310-i*4+Math.sin(i*2.4+index+job)*24+Math.cos(i+index)*14])
 const chart=index===1?points.map(([x,y])=>'<rect x="'+x+'" y="'+y+'" width="20" height="'+(366-y)+'" rx="3" fill="'+color+'"/>').join(''):
 '<polygon points="54,366 '+points.join(' ')+' 747,366" fill="'+color+'" opacity=".09"/><polyline points="'+points.join(' ')+'" fill="none" stroke="'+color+'" stroke-width="4"/>'
 return `<div class="shot"><svg viewBox="0 0 800 420" role="img" aria-label="${name} · Demo data" font-family="Arial" fill="#162239" font-size="19">
 <rect width="800" height="420" fill="white"/><rect width="800" height="8" fill="${color}"/>
 <text x="42" y="57" font-size="26" font-weight="bold">${name}</text>
 <text x="752" y="55" text-anchor="end" fill="${color}">DEMO DATA</text>
 ${[0,1,2].map(i=>`<g transform="translate(${40+i*246} 80)"><rect width="226" height="94" rx="9" fill="#f5f7fc"/><text x="18" y="32" fill="#586578">${metrics[2*i]}</text><text x="18" y="73" font-weight="bold" font-size="31">${metrics[2*i+1]}</text></g>`).join('')}
 <path d="M54 205H747M54 258H747M54 312H747M54 366H747" stroke="#e1e7ef"/>
 ${chart}<text x="54" y="399">01</text><text x="730" y="399">30</text></svg></div>`
}
const viewer=$('#viewer')
let activeJob=0
const galleries=[]
reports.forEach((items,job)=>{
 const article=document.querySelectorAll('#experience article')[job]
 article.insertAdjacentHTML('beforeend','<div class="gallery"><button class="stack" aria-haspopup="dialog"></button><div class="controls"><button class="open" aria-haspopup="dialog"></button></div></div>')
 const stack=article.querySelector('.stack'),open=article.querySelector('.open')
 let index=0
 function render(){
  const label=vi?'Xem minh họa ↗':'View samples ↗'
  stack.setAttribute('aria-label',label)
  open.textContent=label
  stack.innerHTML=[2,1,0].map(i=>screenshot(job,(index+i)%items.length)).join('')+'<img src="kam-icons/expand.svg" alt="">'
  article.querySelector('output').textContent=(index+1)+' / '+items.length
  if(activeJob===job){
   $('#viewTitle').textContent=article.querySelector('.company').textContent
   $('#viewer .stage').innerHTML=screenshot(job,index)
   $('#viewer output').textContent=article.querySelector('output').textContent
  }
 }
 function step(delta){index=(index+delta+items.length)%items.length;render()}
 galleries.push({step,render})
 stack.onclick=open.onclick=()=>{activeJob=job;render();viewer.showModal()}
 controls(article.querySelector('.controls'),step)
})
function controls(el,step){
 el.insertAdjacentHTML('beforeend','<output></output><button aria-label="Previous"><img src="kam-icons/chevron-left.svg" alt=""></button><button aria-label="Next"><img src="kam-icons/chevron-right.svg" alt=""></button>')
 el.lastChild.onclick=()=>step(1)
 el.lastChild.previousSibling.onclick=()=>step(-1)
}
viewer.insertAdjacentHTML('beforeend','<div class="controls"></div>')
controls($('#viewer .controls'),delta=>galleries[activeJob].step(delta))
$('#viewer button').onclick=()=>viewer.close()
viewer.onkeydown=e=>{
 if(e.key==='ArrowLeft'||e.key==='ArrowRight')galleries[activeJob].step(e.key==='ArrowLeft'?-1:1)
}
function refresh(){galleries.forEach(g=>g.render())}
refresh()
$('#lang').addEventListener('click',refresh)
