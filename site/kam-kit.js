(()=>{
 const kit=$('.kit'),system=$('.kit-system')
 const tools=['Excel','Shopee','Figma','Power BI','TikTok Shop','Notion','SQL','Google Sheets','ChatGPT','Sapo']
 const files=['Microsoftexcel','Shopee','Figma','Powerbi','Tiktok','Notion','Mysql','Googlesheets','Openai']
 const icon=i=>files[i]?'<img alt="" src="kam-icons/'+files[i]+'.svg">':'<span class="sapo">S</span>'
 const groups=[
  [[0,6,7,3],['Data & Analytics','Compare sales, conversion and basket size across channels.'],['Phân tích dữ liệu','So sánh doanh số, tỷ lệ chuyển đổi và giá trị đơn giữa các sàn.']],
  [[1,4,9],['E-commerce Operations','Keep listings, stock and fulfillment in sync.'],['Vận hành sàn','Theo dõi thông tin sản phẩm, tồn kho và giao hàng.']],
  [[0,5,3],['Account Management','Turn seller reviews into a plan for the next quarter.','Account planning','Performance reviews'],['Quản lý đối tác','Từ kết quả kinh doanh của nhà bán hàng, lập kế hoạch cho quý tới.','Lập kế hoạch','Đánh giá hiệu quả']],
  [[1,4,7],['Commercial Skills','Find growth opportunities in the product mix and campaign results.','GMV analysis','Assortment','Campaigns'],['Kỹ năng thương mại','Tìm cơ hội tăng trưởng từ danh mục hàng và kết quả chiến dịch.','Phân tích GMV','Danh mục','Chiến dịch']],
  [[8,5,2],['AI & Productivity','Organize research, draft briefs and prototype ideas.'],['AI & năng suất','Tổng hợp nghiên cứu, soạn đề bài và dựng bản mẫu.']]
 ]
 const nodes=[]
 for(const [start,count] of [[0,6],[6,4]]){
  const ring=document.createElement('div')
  ring.className='kit-ring'
  system.append(ring)
  for(let j=0;j<count;j++){
   const i=start+j,angle=(j+.25)*2*Math.PI/count
   const node=document.createElement('button')
   node.style.left=50+50*Math.cos(angle)+'%'
   node.style.top=50+50*Math.sin(angle)+'%'
   node.setAttribute('aria-label',tools[i])
   node.innerHTML='<span>'+icon(i)+'</span>'
   ring.append(node);nodes.push(node)
  }
 }
 const cards=groups.map(()=>{
  const card=document.createElement('button')
  card.className='kit-card'
  kit.append(card)
  card.onpointermove=e=>{
   const r=card.getBoundingClientRect()
   card.style.setProperty('--x',e.clientX-r.left+'px')
   card.style.setProperty('--y',e.clientY-r.top+'px')
  }
  return card
 })
 let pinned=null
 function highlight(target){
  const n=nodes.indexOf(target),c=cards.indexOf(target)
  system.classList.toggle('linked',!!target)
  system.firstElementChild.textContent=n<0?'':tools[n]
  system.firstElementChild.classList.toggle('named',n>=0)
  nodes.forEach((el,i)=>el.classList.toggle('lit',n===i||!!groups[c]?.[0].includes(i)))
  cards.forEach((el,i)=>el.classList.toggle('lit',i===c||groups[i][0].includes(n)))
  for(const el of [...cards,...nodes])el.setAttribute('aria-pressed',el===pinned)
 }
 function render(){
  groups.forEach(([ids,en,vn],i)=>{
   const [title,desc,...tags]=vi?vn:en
   cards[i].innerHTML='<strong>'+title+'</strong><span>'+desc+'</span><span class="kit-tags">'+
    (tags.length?tags.map(s=>'<span>'+s+'</span>'):ids.map(id=>'<span>'+icon(id)+tools[id]+'</span>')).join('')+
    '</span>'+(tags.length?'<span class="kit-related">'+ids.map(icon).join('')+'</span>':'')
   cards[i].setAttribute('aria-label',[title,desc,...tags,...ids.map(id=>tools[id])].join('. '))
  })
 }
 render();highlight(null)
 $('#lang').addEventListener('click',render)
 for(const el of [...nodes,...cards]){
  el.onpointerenter=e=>{if(e.pointerType==='mouse')highlight(el)}
  el.onpointerleave=()=>highlight(pinned)
  el.onfocus=()=>highlight(el)
  el.onblur=()=>highlight(pinned)
  el.onclick=()=>{pinned=pinned===el?null:el;highlight(pinned)}
 }
 function reset(){pinned=null;highlight(null)}
 document.addEventListener('pointerdown',e=>{if(pinned&&!kit.contains(e.target))reset()})
 kit.onkeydown=e=>{if(e.key==='Escape')reset()}
 new IntersectionObserver(([entry])=>{
  system.classList.toggle('running',entry.isIntersecting)
  if(entry.isIntersecting)kit.classList.add('revealed')
 }).observe(kit)
})()
