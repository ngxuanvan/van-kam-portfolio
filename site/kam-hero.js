const menu=$('#menu'),nav=$('#nav'),links=[...nav.querySelectorAll('a[href^="#"]')]
const more=$('#more button'),extra=$('#extra')
function toggleMore(open){
 extra.hidden=!open
 more.setAttribute('aria-expanded',open)
}
more.onclick=()=>toggleMore(extra.hidden)
nav.onfocusout=e=>{if(e.relatedTarget&&!nav.contains(e.relatedTarget)&&e.relatedTarget!==menu){toggleMore(false);toggleMenu(false)}}
function toggleMenu(open){
 nav.classList.toggle('open',open)
 menu.setAttribute('aria-expanded',open)
 menu.firstChild.src='kam-icons/'+(open?'x':'menu')+'.svg'
}
menu.onclick=()=>toggleMenu(!nav.classList.contains('open'))
document.addEventListener('click',e=>{
 if(more.contains(e.target))return
 toggleMore(false)
 if(nav.classList.contains('open')&&!menu.contains(e.target))toggleMenu(false)
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!extra.hidden){toggleMore(false);more.focus();return}
 if(e.key==='Escape'&&nav.classList.contains('open')){toggleMenu(false);menu.focus()}
})
function highlight(){
 const current=links.filter(a=>$(a.hash).getBoundingClientRect().top<=125).pop()||links[0]
 const active=scrollY+innerHeight>=document.documentElement.scrollHeight-2?links.at(-1):current
 for(const a of links){
  if(a===active)a.setAttribute('aria-current','location')
  else a.removeAttribute('aria-current')
 }
 const mark=$('#nav i')
 const target=extra.contains(active)?$('#more'):active
 more.classList.toggle('selected',target!==active)
 mark.style.width=target.offsetWidth+'px'
 mark.style.transform='translateX('+target.offsetLeft+'px)'
 const length=document.documentElement.scrollHeight-innerHeight
 $('#readProgress').style.transform='scaleX('+Math.max(0,Math.min(1,scrollY/(length||1)))+')'
 $('#floatTop').hidden=scrollY<innerHeight||scrollY>length-240
}
addEventListener('scroll',highlight,{passive:true})
new ResizeObserver(highlight).observe(nav)
highlight()
$('#theme').onclick=()=>{
 const dark=document.body.classList.toggle('dark')
 $('#theme').setAttribute('aria-pressed',dark)
 $('#theme img').src='kam-icons/'+(dark?'sun':'moon')+'.svg'
}
const groups=[['Shopee','Tiktok','Kivo'],['Microsoftexcel','Powerbi','Mysql']]
document.querySelectorAll('.track').forEach((ring,j)=>{
 groups[j].forEach((name,i)=>{
  const a=(i/3+.06+j*.15)*2*Math.PI
  const badge=document.createElement('b')
  badge.style.left=50+50*Math.cos(a)+'%'
  badge.style.top=50+50*Math.sin(a)+'%'
  const label=({Microsoftexcel:'Excel',Powerbi:'Power BI',Mysql:'MySQL',Tiktok:'TikTok'})[name]||name
  badge.title=label
  badge.innerHTML='<span>'+(name==='Kivo'?name:'<img alt="'+label+'" src="kam-icons/'+name+'.svg">')+'</span>'
  ring.append(badge)
 })
})
if(!calm && matchMedia('(pointer:fine)').matches){
 const portrait=$('.portrait')
 portrait.onpointermove=e=>{
  const r=portrait.getBoundingClientRect()
  portrait.style.setProperty('--dx',((e.clientX-r.left)/r.width-.5)*7+'px')
  portrait.style.setProperty('--dy',((e.clientY-r.top)/r.height-.5)*5+'px')
 }
 portrait.onpointerleave=()=>{
  portrait.style.removeProperty('--dx')
  portrait.style.removeProperty('--dy')
 }
 document.querySelectorAll('.ctas a').forEach(a=>{
  a.onpointermove=e=>{
   const r=a.getBoundingClientRect()
   a.style.translate=(e.clientX-r.left-r.width/2)*.05+'px '+(e.clientY-r.top-r.height/2)*.12+'px'
  }
  a.onpointerleave=()=>a.style.translate=''
 })
}
let vi=false,index=0
const roles=['KEY ACCOUNT MANAGEMENT','E-COMMERCE OPERATIONS','SELLER GROWTH','COMMERCIAL ANALYSIS']
if(!calm)setInterval(()=>{
 if(document.hidden||role.getBoundingClientRect().bottom<0)return
 if(document.hidden||$('.intro').getBoundingClientRect().bottom<0)return
 index=(index+1)%roles.length
 title=roles[index];decrypt()
},4800)
const translations=new Map()
function translate(selector,values){
 document.querySelectorAll(selector).forEach((node,i)=>{
  const text=[...node.childNodes].find(n=>n.nodeType===3&&n.textContent.trim())
  if(text&&values[i])translations.set(text,[text.data,values[i]])
 })
}
translate('nav a',['Trang đầu','Giới thiệu','Kinh nghiệm','Dự án','Dashboard','Kỹ năng','Chứng chỉ','Portfolio BA ↗','Liên hệ'])
translate('#more button',['Thêm'])
translate('#fullReport',['Mở báo cáo đầy đủ'])
translate('.actions .btn span',['Tải '])
translate('.status',['Sẵn sàng làm việc'])
translate('h1 span',['Chào, mình là'])
translate('.intro p',['Mình kết hợp dữ liệu trên sàn với kinh nghiệm quản lý sản phẩm và tồn kho để tìm cơ hội tăng trưởng cho nhà bán hàng.'])
translate('.ctas a',['Xem dự án ↗','Tải CV ↓'])
translate('section small',['Giới thiệu','Học vấn','Hành trình','Hiệu quả bán hàng · Dữ liệu mẫu','Chứng chỉ'])
translate('h2',['Từ phân tích ','Kinh nghiệm ','Dự án ','Hiệu quả ','Bộ kỹ năng ','Chứng chỉ ','Cùng '])
translate('h2 em',['đến tăng trưởng.','làm việc.','nổi bật.','kinh doanh.','thương mại.','chuyên môn.','kết nối.'])
translate('#about p',['Mình bắt đầu với thương mại điện tử, tìm hiểu hành vi tìm kiếm qua SEO và học cách phân tích quy trình kinh doanh. Khi vận hành gian hàng Shopee và TikTok Shop, mình có dịp kết hợp cả ba kỹ năng.','Mình đang theo đuổi Key Account Management để giúp nhà bán hàng dùng dữ liệu hiệu suất khi quyết định về sản phẩm và chiến dịch.'])
translate('.grade',['GPA đại học','GPA cao đẳng'])
translate('.city div',['Đang sống tại'])
translate('.city strong',['TP. Hồ Chí Minh'])
translate('.city',['Việt Nam'])
translate('.school strong',['Đại học Kinh tế TP.HCM'])
translate('.school p',['Cử nhân Thương mại điện tử','Cao đẳng Thương mại điện tử'])
translate('.school time',['2024 – 2026 (dự kiến)'])
translate('.tags i',['Thương mại điện tử','Phân tích kinh doanh','Tăng trưởng','Marketing','Phân tích nghiệp vụ','SEO','Nghiên cứu thị trường'])
translate('.path strong',['Nền tảng thương mại điện tử','SEO và nghiên cứu thị trường','Phân tích nghiệp vụ','Định hướng Key Account Management'])
translate('.path p',['Xây dựng cửa hàng trực tuyến đầu tiên.','Tìm hiểu nhu cầu khách hàng qua dữ liệu tìm kiếm.','Phân tích hành trình người dùng và yêu cầu nghiệp vụ.','Từ vận hành gian hàng đến hỗ trợ nhà bán hàng tăng trưởng.'])
translate('h3',['Thực tập sinh TMĐT','Chuyên viên SEO','Nhận định'])
translate('#experience li',['Cập nhật sản phẩm trên Shopee và TikTok Shop.','Theo dõi nhập hàng và tồn kho trên Sapo.','Phân tích doanh thu, phí sàn và hiệu quả quảng cáo.','Nghiên cứu từ khóa để xác định nhu cầu khách hàng.','Phân tích truy vấn và lượt nhấp trên Google Search Console.','Xác định cơ hội cải thiện nội dung hiện có.'])
translate('details p',['Rà soát sản phẩm trên Shopee và TikTok Shop, theo dõi quy trình từ nhập hàng Taobao đến quản lý kho trên Sapo và đối soát bằng Excel.','Dự án cá nhân giúp người mới hiểu hành trình từ tạo link mua hàng đến ghi nhận đơn và xác minh tiền hoàn.'])
translate('#work>p',['Dự án khác · '])
translate('#contact p',['Mình đang tìm cơ hội trong lĩnh vực TMĐT và quản lý khách hàng trọng điểm.'])
translate('form button',['Mở thư nháp'])
translate('#contact label',['Họ tên','Địa chỉ email','Lời nhắn'])
translate('#reachCard h3',['Bạn có cơ hội phù hợp?'])
translate('.available',['Sẵn sàng làm việc'])
translate('.reach-links a[download]',['Tải CV'])
translate('#end .end-row:first-child .end-links a',['Trang đầu','Giới thiệu','Kinh nghiệm','Dự án'])
translate('.local span',['TP. Hồ Chí Minh'])
$('#lang').onclick=()=>{
 vi=!vi
 document.documentElement.lang=vi?'vi':'en'
 $('#lang').textContent=vi?'EN':'VI'
 $('#floatTop').setAttribute('aria-label',vi?'Về đầu trang':'Back to top')
 $('#lang').title=vi?'English':'Tiếng Việt'
 for(const [text,pair] of translations)text.data=pair[+vi]
 highlight()
}
if(!calm){
 const reveal=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
   entry.target.animate([{opacity:.45,translate:'0 10px'},{opacity:1,translate:'0 0'}],{duration:340,easing:'ease-out'})
   reveal.unobserve(entry.target)
  }
 })
 document.querySelectorAll('main section:not(.hero) h2,.other h3').forEach(el=>reveal.observe(el))
}
