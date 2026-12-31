(()=>{
 const bi=$('#bi'), dialog=$('#fullBi'), panel=$('#report')
 const t=(en,vn)=>vi?vn:en
 const platforms=['Shopee','TikTok Shop']
 const products=['Maneki Classic','Lucky Mini','Sakura Gold','Fortune Duo']
 const campaigns=['Discovery','Retargeting','Mega Sale']
 const colors=['#2563eb','#0d9488','#895acb','#d47422']
 const metrics=['gmv','orders','cvr','aov']
 const ads=['spend','revenue','roas','ctr']
 const labels={gmv:'GMV',cvr:'CVR',aov:'AOV',roas:'ROAS',ctr:'CTR',cpc:'CPC',conversion:'Ad CVR'}
 let tab=0,metric='gmv',charts=[],frame,visible=false
 const previous={}
 // Twelve equal reporting intervals per quarter, including a baseline for Q1 2024.
 const data=[]
 for(let q=-1;q<8;q++) for(let w=0;w<12;w++) platforms.forEach((platform,s)=>products.forEach((product,p)=>{
  const wave=Math.sin(w*1.6+q+p)+Math.cos(w*.8+s)
  const visitors=Math.round((1300+q*90+w*24+wave*180)*(s?.68:1)*(1-p*.11))
  const orders=Math.round(visitors*(.032+.006*Math.sin(q+s+p*.45)+.001*wave))
  const gmv=orders*(49000+p*17000+3000*Math.cos(q+w*.3+s+p))
  const clicks=Math.round(visitors*(.14+.04*Math.sin(w+p)))
  const spend=clicks*(450+80*s+40*p+q*15)
  const sold=Math.round(orders*(.26+.09*Math.cos(w+q+p)))
  data.push({q,w,platform,product,campaign:campaigns[(w+p+s)%3],visitors,orders,gmv:Math.round(gmv),clicks,spend,sold,
   revenue:Math.round(gmv*sold/orders),impressions:Math.round(clicks*(32+6*Math.sin(w+s+q)))})
 }))
 function total(rows){
  const sum=k=>rows.reduce((a,r)=>a+r[k],0)
  const orders=sum('orders'),gmv=sum('gmv'),clicks=sum('clicks'),spend=sum('spend'),revenue=sum('revenue')
  return {orders,gmv,spend,revenue,cvr:100*orders/sum('visitors'),aov:gmv/orders,roas:revenue/spend,
   ctr:100*clicks/sum('impressions'),cpc:spend/clicks,conversion:100*sum('sold')/clicks}
 }
 const fmt=(k,v)=>k==='orders'?Math.round(v).toLocaleString('en-US'):
  k==='roas'?v.toFixed(2)+'×':['cvr','ctr','conversion'].includes(k)?v.toFixed(2)+'%':
  '₫'+(v>=1e6?(v/1e6).toFixed(1)+'M':v>=1000?(v/1000).toFixed(1)+'K':Math.round(v))
 function delta(k,a,b){
  const pp=['cvr','ctr'].includes(k),d=pp?a-b:100*(a/b-1)
  return (d>=0?'+':'−')+Math.abs(d).toFixed(pp?2:1)+(pp?' pp':'%')
 }
 const reduce=()=>calm||!visible
 function chart(id,type,names,datasets,options={}){
  const color=getComputedStyle(bi).getPropertyValue('--muted').trim()
  charts.push(new Chart($('#'+id),{type,data:{labels:names,datasets},options:{
   maintainAspectRatio:false,color,animation:reduce()?false:{duration:550},
   plugins:{legend:{display:false}},...options
  }}))
 }
 function spark(values,color){
  const lo=Math.min(...values),range=Math.max(...values)-lo||1
  return `<svg viewBox="0 0 220 36" preserveAspectRatio="none" aria-hidden="true"><polyline pathLength="1" stroke="${color}" stroke-width="2" fill="none" points="${values.map((v,i)=>[i*20,33-30*(v-lo)/range]).join(' ')}"/></svg>`
 }
 function render(){
  Object.assign(labels,{orders:t('Orders','Đơn hàng'),spend:t('Ad spend','Chi phí QC'),revenue:t('Ad revenue','Doanh thu QC')})
  bi.dataset.view=tab
  $('#period').setAttribute('aria-label',t('Quarter','Quý'))
  $('#year').setAttribute('aria-label',t('Year','Năm'))
  cancelAnimationFrame(frame)
  charts.forEach(c=>c.destroy());charts=[]
  const q=(+$('#year').value-2024)*4+$('#period').selectedIndex
  const filter=$('#platform').value
  const rows=n=>data.filter(r=>r.q===n&&(filter==='all'||r.platform===filter))
  const now=rows(q),past=rows(q-1),a=total(now),b=total(past)
  const series=(list,k)=>Array.from({length:12},(_,i)=>total(list.filter(r=>r.w===i))[k])
  const tabs=vi?['Tổng quan','Sản phẩm','Chiến dịch','Nhận định']:['Overview','Products','Campaigns','Insights']
  $('#demo').textContent=t('Simulated data','Dữ liệu mô phỏng')
  $('#platform').options[0].textContent=t('All platforms','Tất cả sàn')
  $('#platform').setAttribute('aria-label',t('Platform','Sàn'))
  $('#expand').title=dialog.open?t('Close','Đóng'):t('Full screen','Toàn màn hình')
  $('#expand').setAttribute('aria-label',$('#expand').title)
  const views=$('#views')
  if(!views.children.length)views.innerHTML=tabs.map(()=>'<button></button>').join('')
  tabs.forEach((name,i)=>{
   const btn=views.children[i];btn.textContent=name;btn.setAttribute('aria-pressed',i===tab)
   btn.onclick=()=>{tab=i;render()}
  })
  const keys=tab===2?ads:metrics
  const formulas=['Σ Order value','Σ Orders','Orders / Visitors','GMV / Orders','Σ Ad spend','Σ Ad sales','Ad revenue / Ad spend','Clicks / Impressions']
  const kpis=keys.map((k,i)=>`<div class="kpi" title="${formulas[metrics.concat(ads).indexOf(k)]}">
   ${labels[k]}<b>${fmt(k,a[k])}</b><span class="${a[k]<b[k]?'fall':''}">${delta(k,a[k],b[k])}</span>
   ${spark(series(now,k),colors[i])}</div>`).join('')
  const grouped=(names,key)=>names.map(name=>({name,...total(now.filter(r=>r[key]===name)),last:total(past.filter(r=>r[key]===name))}))
  const items=grouped(products,'product').sort((x,y)=>y.gmv-x.gmv)
  const adsData=grouped(campaigns,'campaign')
  const best=adsData.reduce((x,y)=>x.roas>y.roas?x:y)
  const finding=`GMV ${delta('gmv',a.gmv,b.gmv)} · Orders ${delta('orders',a.orders,b.orders)} · AOV ${delta('aov',a.aov,b.aov)}`
  const action=a.aov<b.aov?t('Test a bundle with ','Thử bán theo bộ với ')+items[0].name+t('. Monitor AOV and margin.','. Theo dõi AOV và biên lợi nhuận.'):
   t('Check stock coverage for ','Kiểm tra lượng hàng dự trữ của ')+items[0].name+t(' before increasing traffic.',' trước khi tăng lượt truy cập.')
  const insight=`<div class="bi-notes"><div><strong>${t('Key findings','Nhận định')}</strong><p>${finding}</p></div><div><strong>${t('Recommended action','Đề xuất')}</strong><p>${action}</p></div></div>`
  let content=''
  if(tab===0)content=`<div class="bi-charts"><div><div class="bi-heading">${t('Performance','Hiệu suất')} <select id="metric" aria-label="Metric">${metrics.map(k=>'<option value="'+k+'">'+labels[k]+'</option>').join('')}</select></div>
   <div class="plot"><canvas id="trend"></canvas></div></div>
   <div><div class="bi-heading">GMV · ${t('Platform mix','Tỷ trọng sàn')}</div><div class="pie"><canvas id="mix"></canvas><b>${fmt('gmv',a.gmv)}</b></div><div id="shares"></div></div></div>${insight}`
  if(tab===1)content=`<h3>${t('Product performance','Hiệu quả sản phẩm')}</h3><div class="bi-table">${items.map(r=>`<div><strong>${r.name}</strong><span>GMV <b>${fmt('gmv',r.gmv)}</b></span><span>Orders <b>${r.orders}</b></span><span>QoQ <b>${delta('gmv',r.gmv,r.last.gmv)}</b></span><progress max="${a.gmv}" value="${r.gmv}" aria-label="GMV share"></progress></div>`).join('')}</div>${insight}`
  if(tab===2)content=`<h3>${t('Ad revenue vs spend','Doanh thu và chi phí quảng cáo')}</h3><div class="plot"><canvas id="bars"></canvas></div><div class="bi-table">${adsData.map(r=>`<div><strong>${r.name}</strong>${['roas','cpc','conversion'].map(k=>'<span>'+labels[k]+' <b>'+fmt(k,r[k])+'</b></span>').join('')}</div>`).join('')}</div>`
  if(tab===3)content=insight+`<h3>${t('Account action plan','Kế hoạch hành động')}</h3><ol>
   <li>${items[0].name} · ${(100*items[0].gmv/a.gmv).toFixed(1)}% GMV. ${t('Review stock and replenishment lead time.','Rà soát tồn kho và thời gian nhập hàng.')}</li>
   <li>CVR ${delta('cvr',a.cvr,b.cvr)}. ${a.cvr<b.cvr?t('Audit product pages before buying traffic.','Rà soát trang sản phẩm trước khi tăng quảng cáo.'):t('Test whether conversion holds as traffic grows.','Kiểm tra tỷ lệ chuyển đổi khi tăng lượt truy cập.')}</li>
   <li>${best.name} · ROAS ${fmt('roas',best.roas)}. ${t('Check margin before scaling the highest-return campaign.','Kiểm tra biên lợi nhuận trước khi tăng ngân sách cho chiến dịch ROAS cao nhất.')}</li></ol>`
  const period=n=>'Q'+((n+4)%4+1)+' '+(2024+Math.floor(n/4))
  panel.innerHTML=`<div class="comparison">${period(q)} vs ${period(q-1)} · VND</div><div class="bi-kpis">${kpis}</div>${content}`
  const numbers=panel.querySelectorAll('.kpi b'),start=performance.now()
  const from=keys.map(k=>previous[k]??0)
  function count(time){
   const progress=reduce()?1:Math.min(1,(time-start)/500)
   keys.forEach((k,i)=>{
    previous[k]=a[k]+(from[i]-a[k])*(1-progress)**3
    numbers[i].textContent=fmt(k,previous[k])
   })
   if(progress<1)frame=requestAnimationFrame(count)
  }
  count(start)
  const axis={x:{grid:{display:false}},y:{beginAtZero:true,ticks:{callback:v=>fmt(tab===2?'gmv':metric,v)},grid:{color:'#899bb424'}}}
  const legend={legend:{display:true,position:'bottom',labels:{boxWidth:12}}}
  if(tab===0){
   $('#metric').value=metric
   $('#metric').onchange=e=>{metric=e.target.value;render();$('#metric').focus({preventScroll:true})}
   chart('trend','line',Array.from({length:12},(_,i)=>'P'+(i+1)),[now,past].map((list,i)=>({
    label:period(q-i),data:series(list,metric),borderColor:i?'#97aeca':colors[0],borderDash:i?[5,5]:[],tension:.3,pointRadius:2,pointHoverRadius:6,borderWidth:2,fill:!i,backgroundColor:'#2563eb15'
   })),{scales:axis,interaction:{intersect:false,mode:'index'},plugins:{...legend,tooltip:{callbacks:{label:c=>c.dataset.label+': '+fmt(metric,c.raw)}}}})
   const mix=grouped(platforms.filter(n=>filter==='all'||filter===n),'platform')
   const inks=mix.map(r=>r.name==='Shopee'?'#f47b46':'#15a99b')
   chart('mix','doughnut',mix.map(r=>r.name),[{data:mix.map(r=>r.gmv),backgroundColor:inks,borderWidth:0,hoverOffset:6}],{cutout:'77%',layout:{padding:5},onHover:(_,hits)=>$('.pie b').textContent=fmt('gmv',hits.length?mix[hits[0].index].gmv:a.gmv)})
   $('#mix').onmouseleave=()=>$('.pie b').textContent=fmt('gmv',a.gmv)
   $('#shares').innerHTML=mix.map((r,i)=>`<div><i style="background:${inks[i]}"></i>${r.name}<b>${(100*r.gmv/a.gmv).toFixed(1)}%</b></div>`).join('')
  }
  if(tab===2)chart('bars','bar',campaigns,['revenue','spend'].map((k,i)=>({label:labels[k],data:adsData.map(r=>r[k]),backgroundColor:colors[i],borderRadius:5})),{scales:axis,plugins:legend})
 }
 for(const select of bi.querySelectorAll('.bi-head select'))select.onchange=render
 $('#lang').addEventListener('click',render)
 $('#theme').addEventListener('click',render)
 $('#expand').onclick=()=>{
  if(dialog.open)return dialog.close()
  $('#dashboard').style.minHeight=$('#dashboard').offsetHeight+'px'
  dialog.append(bi);dialog.showModal()
  dialog.scrollTop=0
  $('#expand img').src='kam-icons/x.svg'
  $('#expand').focus();render()
 }
 $('#fullReport').onclick=()=>$('#expand').click()
 dialog.onclose=()=>{
  $('#dashboard').append(bi)
  $('#dashboard').style.minHeight=''
  $('#expand img').src='kam-icons/expand.svg'
  $('#expand').focus({preventScroll:true});render()
 }
 render()
 for(const k of Object.keys(previous))delete previous[k]
 new IntersectionObserver((entries,observer)=>{
  if(entries[0].isIntersecting){visible=true;render();observer.disconnect()}
 }).observe(bi)
})()
