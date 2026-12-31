const cases=[
 {name:'Mèo Thần Tài Gõ Cửa',img:'kam-meo.webp',groups:[1,2,3],
 tags:['Shopee','TikTok Shop','Sapo','Excel','Taobao'],
 en:['Marketplace operations','Following a product from sourcing to settlement across two marketplaces.',
 'As an e-commerce intern, I reviewed listing titles, images and variants for a home décor seller on Shopee and TikTok Shop.',
 'A single item can have different names across supplier records, Sapo and marketplace listings. I mapped how purchases from Taobao move through inventory, fulfillment and settlement.',
 'I would use one SKU per variant to connect stock, order fees and net receipts. This is a proposed solution, not a deployed system.',
 'Before the next campaign, check available stock on top products, then compare net receipts after fees and advertising by SKU.'],
 vi:['Vận hành đa kênh','Theo dõi hành trình sản phẩm từ nhập hàng đến đối soát trên hai sàn.',
 'Trong vai trò thực tập sinh TMĐT, mình rà soát tiêu đề, ảnh và phân loại sản phẩm trang trí trên Shopee và TikTok Shop.',
 'Tên sản phẩm có thể khác nhau giữa nhà cung cấp, Sapo và từng sàn. Mình phân tích quy trình từ nhập hàng Taobao đến quản lý kho, giao hàng và đối soát.',
 'Mình đề xuất dùng một mã SKU cho mỗi biến thể để liên kết tồn kho, phí đơn hàng và tiền thực nhận. Đây là đề xuất, chưa phải hệ thống đã triển khai.',
 'Trước chiến dịch, kiểm tra tồn kho các sản phẩm chủ lực. Sau đó so sánh tiền thực nhận theo SKU sau phí sàn và quảng cáo.']},
 {name:'Kivo Cashback',img:'kam-kivo.webp',groups:[1,3],tags:['Affiliate','Product strategy','Analytics'],
 en:['Independent product','Designing a cashback journey from the first product link to a verified reward.',
 'I designed Kivo to help shoppers generate affiliate links and track eligible orders without confusing estimated cashback with available funds.',
 'The key friction is the gap between placing an order and seeing a reward. The interface explains recording, verification and wallet availability separately.',
 'My measurement plan follows visits, sign-ups, generated links, recorded orders and repeat purchases. These are proposed milestones, not conversion results.',
 'Compare first recorded orders by acquisition channel. If many shoppers create links but few orders appear, review purchase instructions and attribution first.'],
 vi:['Sản phẩm cá nhân','Thiết kế trải nghiệm từ lúc tạo link mua hàng đến khi tiền hoàn được xác minh.',
 'Mình thiết kế Kivo để người mua tạo link tiếp thị liên kết, theo dõi đơn đủ điều kiện và phân biệt tiền hoàn dự kiến với số dư khả dụng.',
 'Khoảng chờ từ khi đặt hàng đến khi nhận tiền dễ gây hiểu nhầm. Giao diện tách riêng bước ghi nhận, xác minh và ghi có vào ví.',
 'Kế hoạch đo lường đi từ lượt truy cập, đăng ký, tạo link đến đơn ghi nhận và mua lại. Đây là các mốc đề xuất, không phải kết quả chuyển đổi.',
 'So sánh đơn đầu tiên được ghi nhận theo kênh. Nếu nhiều người tạo link nhưng ít đơn xuất hiện, kiểm tra hướng dẫn mua hàng và cách ghi nhận đơn trước.']}
]
const otherWork=[
 ['Commercial dashboard · Demo','public/images/projects/resip/dashboard tổng quan admin.png',[3],'#dashboard'],
 ['Tetra Toys','public/images/projects/tetratoys/trangchutetratoys.png',[1]],
 ['Resip','public/images/projects/resip/trangchuresip.png',[1]],
 ['BA Portfolio','public/logo_van_favicon.png',[2],'https://www.nxvan.com/']
]
const study=$('#study')
let group=0
function showStudy(item,cover){
 const headings=vi?['Vai trò','Bài toán','Đề xuất','Góc nhìn KAM']:['My role','Business challenge','Proposed approach','KAM perspective']
 const data=vi?item.vi:item.en
 $('#study div').innerHTML=`<img alt="" src="${item.img}"><article><h2 id="studyTitle">${item.name}</h2>${headings.map((h,i)=>'<h3>'+h+'</h3><p>'+data[i+2]+'</p>').join('')}</article>`
 const open=()=>{
  study.showModal()
  study.scrollTop=0
 }
 if(calm||!document.startViewTransition)return open()
 cover.style.viewTransitionName='case-image'
 document.startViewTransition(()=>{
  cover.style.viewTransitionName=''
  $('#study div img').style.viewTransitionName='case-image'
  open()
 })
}
$('#study button').onclick=()=>study.close()
study.onclick=e=>{if(e.target===study)study.close()}
function applyGroup(){
 document.querySelectorAll('.filters button').forEach((b,i)=>b.setAttribute('aria-pressed',i===group))
 document.querySelectorAll('.project').forEach((el,i)=>el.hidden=!!group&&!cases[i].groups.includes(group))
 document.querySelectorAll('.other a').forEach((el,i)=>el.hidden=!!group&&!otherWork[i][2].includes(group))
 $('.other').hidden=!$('.other a:not([hidden])')
}
function renderWork(){
 const filters=vi?['Tất cả','TMĐT','Phân tích nghiệp vụ','Dữ liệu']:['All','E-commerce','Business analysis','Data']
 $('.filters').innerHTML=filters.map(f=>'<button>'+f+'</button>').join('')
 document.querySelectorAll('.filters button').forEach((b,i)=>b.onclick=()=>{group=i;applyGroup()})
 $('.featured').innerHTML=''
 for(const item of cases){
  const [category,description]=vi?item.vi:item.en
  const card=document.createElement('article')
  card.className='project tile'
  card.innerHTML=`<div class="art"><img src="${item.img}" alt=""></div>
   <div class="copy"><label>${category}</label><h3>${item.name}</h3><p>${description}</p>
   <div class="tags">${item.tags.map(t=>'<i>'+t+'</i>').join('')}</div>
   <button aria-haspopup="dialog">${vi?'Xem chi tiết':'View case study'} →</button></div>`
  card.querySelector('button').onclick=()=>showStudy(item,card.querySelector('img'))
  card.onpointermove=e=>{
   if(calm||e.pointerType==='touch')return
   const r=card.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top
   card.style.setProperty('--x',x+'px')
   card.style.setProperty('--y',y+'px')
   card.style.setProperty('--dx',(x/r.width-.5)*12+'px')
   card.style.setProperty('--dy',(y/r.height-.5)*10+'px')
  }
  card.onpointerleave=()=>card.style.removeProperty('--x')
  $('.featured').append(card)
 }
 const thumbs=['kam-dashboard-thumb.webp','kam-tetra-thumb.webp','kam-resip-thumb.webp']
 const types=vi?['Phân tích dữ liệu','Thương mại điện tử','Ứng dụng web','Phân tích nghiệp vụ']:['Data analysis','E-commerce','Web application','Business analysis']
 $('.other').innerHTML='<h3>'+(vi?'Dự án khác':'Other projects')+'</h3>'+otherWork.map(([name,img,,url],i)=>`<a href="${url||img}"><img loading="lazy" src="${thumbs[i]||img}" alt=""><span>${name}<span>${types[i]}</span></span></a>`).join('')
 applyGroup()
}
renderWork()
$('#lang').addEventListener('click',renderWork)
