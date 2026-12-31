(()=>{
 const data=[
  {title:'Agile Foundations',tags:['Agile','Project Management'],color:'#245ad5',image:''},
  {title:'What is Business Analysis?',tags:['Business Analysis','Requirements'],color:'#087d70',image:''}
 ]
 const list=$('#credentials'),box=$('#certificate'),page=$('#certPage'),frame=$('#certFrame'),dots=$('#certDots')
 const icon=name=>'<img src="kam-icons/'+name+'.svg" alt="">'
 const t=(en,vn)=>vi?vn:en
 let current=0,zoom=1,start,animation
 function documentFace(item){
  if(item.image)return '<img class="cert-real" src="'+item.image+'" alt="'+item.title+'">'
  return '<div class="cert-sheet" style="--accent:'+item.color+'"><div class="cert-edge"></div><div class="cert-brand">in</div><div class="cert-sample">'+t('SAMPLE','MINH HỌA')+'</div><div class="cert-type">Certificate of Completion</div><div class="cert-name">'+item.title+'</div><div class="cert-rule"></div><div class="cert-author">LinkedIn Learning</div><div class="cert-medal">'+icon('award')+'</div></div>'
 }
 function mark(){
  const index=Math.round(list.scrollLeft/(list.firstElementChild.offsetWidth+16))
  Array.from(dots.children).forEach((el,i)=>el.setAttribute('aria-current',i===index))
 }
 list.onscroll=mark
 function render(){
  list.innerHTML=data.map(d=>'<button aria-haspopup="dialog"><span class="cert-art" style="--accent:'+d.color+'"><span class="cert-tilt">'+documentFace(d)+'</span></span><span class="cert-info"><span class="cert-source">'+icon('Linkedin')+'LinkedIn Learning</span><b>'+d.title+'</b><span class="cert-tags">'+d.tags.map(tag=>'<span>'+tag+'</span>').join('')+'</span><span class="cert-open">'+t('View certificate','Xem chứng chỉ')+icon('expand')+'</span></span></button>').join('')
  dots.innerHTML=''
  Array.from(list.children).forEach((card,i)=>{
   const dot=document.createElement('button')
   dot.setAttribute('aria-label',data[i].title)
   dot.onclick=()=>list.scrollTo({left:i*(card.offsetWidth+16),behavior:calm?'instant':'smooth'})
   dots.append(dot)
   const art=card.querySelector('.cert-art'),sheet=card.querySelector('.cert-tilt')
   card.onclick=()=>{box.showModal();show(i,sheet)}
   card.onpointermove=e=>{
    if(calm||e.pointerType!=='mouse')return
    const r=art.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=Math.min(1,(e.clientY-r.top)/r.height)-.5
    sheet.style.transform='rotateX('+(-10*y)+'deg) rotateY('+12*x+'deg) scale(1.03)'
    sheet.style.boxShadow=(-12*x)+'px '+(16-8*y)+'px 32px #10274a30'
   }
   card.onpointerleave=()=>sheet.removeAttribute('style')
  })
  mark()
  const controls=[
   ['chevron-left',t('Previous','Trước'),()=>show(current-1)],
   ['zoom-out',t('Zoom out','Thu nhỏ'),()=>scale(zoom-.5)],
   ['zoom-in',t('Zoom in','Phóng to'),()=>scale(zoom+.5)],
   ['chevron-right',t('Next','Tiếp'),()=>show(current+1)],
   ['x',t('Close','Đóng'),()=>box.close()]
  ]
  $('#certTools').innerHTML=''
  for(const [name,label,action] of controls){
   const button=document.createElement('button')
   button.innerHTML=icon(name);button.title=label;button.setAttribute('aria-label',label)
   button.onclick=action;$('#certTools').append(button)
  }
 }
 function scale(value){
  zoom=Math.min(3,Math.max(1,value))
  frame.classList.remove('opening')
  frame.classList.toggle('swipe',zoom===1)
  page.style.width=zoom*100+'%'
  frame.scrollLeft=(frame.scrollWidth-frame.clientWidth)/2
  frame.scrollTop=(frame.scrollHeight-frame.clientHeight)/2
  $('#certTools').children[1].disabled=zoom===1
  $('#certTools').children[2].disabled=zoom===3
 }
 function show(i,origin){
  current=(i+data.length)%data.length
  page.innerHTML=documentFace(data[current])
  $('#certTitle').textContent=(current+1)+' / '+data.length+' · '+data[current].title
  animation?.cancel();scale(1)
  if(calm)return
  const a=origin?.getBoundingClientRect(),b=page.getBoundingClientRect()
  if(a)frame.classList.add('opening')
  const from=a?'translate('+(a.left-b.left)+'px,'+(a.top-b.top)+'px) scale('+a.width/b.width+')':'translateX(24px)'
  animation=page.animate([{transform:from,opacity:.45},{transform:'none',opacity:1}],{duration:a?350:200,easing:'ease-out'})
  animation.onfinish=()=>frame.classList.remove('opening')
 }
 box.onkeydown=e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();show(current+(e.key==='ArrowLeft'?-1:1))}
 }
 box.onclick=e=>{if(e.target===box)box.close()}
 frame.ontouchstart=e=>start=e.touches.length===1?e.touches[0]:null
 frame.ontouchend=e=>{
  if(!start||zoom!==1)return
  const end=e.changedTouches[0],dx=end.clientX-start.clientX
  if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(end.clientY-start.clientY))show(current+(dx<0?1:-1))
  start=null
 }
 $('#lang').addEventListener('click',render)
 render()
})()
