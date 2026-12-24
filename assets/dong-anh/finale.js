// Timeline and detail drawings from the earlier Đông Anh presentation.
{
const names=[
[['Tấm nhôm đặc','Sơn PVDF đen mờ · 500 × 2.000 mm'],['Nẹp biên','Nhôm gấp mép'],['Khung phụ','Ray nhôm và liên kết'],['Khoang thông gió','Khí vào ở chân, thoát ở đỉnh'],['Lớp cách nhiệt','Bông khoáng'],['Màng bảo vệ','Cản nước phía ngoài'],['Tường nền','Bê tông cốt thép'],['Mặt trong','Lớp hoàn thiện']],
[['Mái khán phòng','Tấm nhôm hoàn thiện'],['Trần cách âm','Bông khoáng và tấm tiêu âm'],['Mái các khối nhỏ','Khung dầm liên kết'],['Mái kính mờ','Kính dán an toàn'],['Panel ba lớp','Hai lớp kim loại, lõi cách nhiệt'],['Dầm chịu lực','Thép sơn bảo vệ'],['Giằng chéo','Thanh thép đan chữ X'],['Lam và hệ cột','Lam nhôm đứng · Cột thép'],['Khối chức năng','Khán phòng và các khối phụ']]]
function diagram(canvas,i,q=1){
 const c=canvas.getContext('2d'),grad=c.createLinearGradient(0,0,0,760)
 grad.addColorStop(0,'#611018');grad.addColorStop(1,'#b7725a');c.fillStyle=grad;c.fillRect(0,0,1320,760)
 function line(p,color,w=1,fill=null){c.beginPath();p.forEach(([x,y],n)=>n?c.lineTo(x,y):c.moveTo(x,y));if(fill){c.closePath();c.fillStyle=fill;c.fill()}c.lineWidth=w;c.strokeStyle=color;c.stroke()}
 function text(x,y,s,size,bold=false,col='#fff9ed'){c.font=(bold?'700 ':'')+size+'px Lato, sans-serif';c.fillStyle=col;c.fillText(s,x,y)}
 text(52,48,'ĐÔNG ANH    /    CHI TIẾT CẤU TẠO',17,true,'#f9c4a9')
 text(50,98,i?'Hệ lam và mái bao che':'Tường bao che khán phòng',38,true)
 const pale='#ffe5c3'
 const badge=(x,y,n)=>{
  c.beginPath();c.arc(x,y,15,0,Math.PI*2);c.fillStyle='#65202a';c.fill();c.strokeStyle=pale;c.lineWidth=1.4;c.stroke()
  c.textAlign='center';text(x,y+7,String(n),20,true);c.textAlign='left'
 }
 const legend=(x,y,n,a,b)=>{
  badge(x,y-6,n);text(x+25,y,a,20,true);text(x+25,y+25,b,17,false,'#ffe0ca')
 }
 if(!i){
  for(let n=7;n>=0;n--){
   const X=93+n*(30+114*q),p=(u,v)=>[X+u*121,197+v*268-u*59+n*5]
   const colors=['#25272b','#d7ab7f','#c2cdca','#8ed9e7','#e6be72','#95a395','#aca69d','#fff3df']
   if(n===3){for(let j=0;j<3;j++){let [x,h]=p(.15+j*.35,.9);line([[x,h],[x,h-212],[x-8,h-197],[x,h-212],[x+8,h-197]],'#a7edff',4)}}
   else if(n===1||n===2){for(let j=0;j<5;j++)line(n===1?[p(j/4,0),p(j/4,1)]:[p(0,j/4),p(1,j/4)],colors[n],8)}
   else{
    line([p(0,0),p(1,0),p(1,1),p(0,1)],pale,1,colors[n])
    if(n===0||n===4)for(let j=1;j<12;j++)line([p(j/12,0),p(j/12,1)],j%3?'#ffffff27':'#ffffffaa',j%3?1:2)
   }
   badge(X+60,504,n+1)
  }
  line([[54,543],[1266,543]],'#ffdfba66')
  names[0].forEach(([a,b],n)=>legend(68+n%4*309,598+Math.floor(n/4)*83,n+1,a,n===0?'PVDF đen · 500 × 2.000 mm':b))
  return
 }
 const blocks=[[-72.5,-9,24.5,35.5,14,0],[-46,-33.5,28,35,17,0],[-17,16.5,30,17,11,0],[12.5,20.5,27,25.5,17,0],[38,9.5,20.8,30,17,0],[14.5,-42.8,48.5,53.5,32.5,.785]]
 const color='#fff0da'
 function poly(P,tone,depth){
  const Q=P.map(([x,y])=>[x,y+depth])
  for(let n=0;n<P.length;n++){let j=(n+1)%P.length;if(P[n][0]>P[j][0])line([P[n],P[j],Q[j],Q[n]],'#f3d6bb',.7,n%2?'#866251':'#b28669')}
  line(P,color,1,tone)
 }
 function deck(x,y,s,kind){
  const P=(u,v)=>[x+s*(u*1.6+v*.96),y+s*(v*.52-u*.45+(kind===0?0:10*(1-(u/85)**2)))]
  const seq=v=>Array.from({length:25},(_,j)=>P(-85+j*170/24,v))
  if(kind<2)poly([...seq(-50),...seq(50).reverse()],kind?'#f6dfc4':'#a87561',6)
  if(kind>=2){
   for(let j=0;j<=16;j++){
    let u=-85+j*170/16
    line([P(u,-50),P(u,50)],color,kind===2?1.6:1)
    if(kind===3&&j<16)for(let v=-50;v<50;v+=20){line([P(u,v),P(u+170/16,v+20)],pale);line([P(u,v+20),P(u+170/16,v)],pale)}
   }
   for(let v=-50;v<=50;v+=20)line(seq(v),color,1.5)
  }
  return P
 }
 function volume(P,[x,z,w,d,h,a],lift,depth,col){
  let points=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>{
   const [X,Y]=P(x+(u*w*Math.cos(a)-v*d*Math.sin(a))/2,z+15+(v*d*Math.cos(a)+u*w*Math.sin(a))/2)
   return [X,Y-lift]
  })
  poly(points,col,depth)
 }
 const Y=y=>606+(y-606)*q
 const base=deck(567,612,1.29,0)
 for(const b of [blocks[5],blocks[1],blocks[0],...blocks.slice(2,5)])volume(base,b,b[4]*1.32,b[4]*1.32,b===blocks[5]?'#353133':'#564643')
 for(let u=-80;u<=80;u+=20)for(let v of [-45,0,45]){
  const [x,y]=base(u,v);line([[x,y-2],[x,y-2-113*q]],color,2.6)
 }
 deck(567,Y(441),1.29,3);deck(567,Y(426),1.29,2)
 deck(567,Y(321),1.29,1)
 const top=deck(567,Y(211),1.29,0)
 for(const b of blocks.slice(0,5))volume(top,b,7,7,'#fff4df')
 volume(top,blocks[5],42*q,16,'#bfa593')
 volume(top,blocks[5],94*q,6,'#ffefd6')
 for(const [j,a,b] of [[0,'Mái khán phòng','Tấm nhôm hoàn thiện'],[1,'Trần cách âm','Bông khoáng và tấm tiêu âm'],[2,'Mái các khối phụ','Khung dầm kết nối'],[3,'Panel ba lớp','Lõi cách nhiệt'],[4,'Kết cấu đỡ mái','Dầm thép và giằng chéo'],[5,'Hệ cột đỡ mái','Cột thép'],[6,'Khối chức năng','Khán phòng và khối phụ']]){
  let y=[148,222,295,382,471,558,649][j]
  legend(65,y,j+1,a,b)
  const [X,Z]=[[535,88],[535,143],[361,246],[361,349],[361,460],[394,560],[358,638]][j]
  line([[314,y-7],[326,y-7],[X,Y(Z)]],'#ffe7d099')
 }
 line([[855,119],[855,695]],'#ffdfba66')
 text(914,144,'CHI TIẾT MÁI VÀ HỆ LAM',20,true)
 for(let j=2;j>=0;j--){
  const y=235+j*158
  if(j===0){
   const P=deck(1070,y,.78,0)
   poly([P(-85,-50),P(85,-50),P(85,50),P(-85,50)],'#bad9d9',2)
   for(let u=-80;u<=80;u+=8)line([P(u,-50),P(u,50)],color,1.4)
  }else deck(1070,y,.78,j+1)
  c.textAlign='center';text(1070,y+87,['Kính mờ và lam chắn nắng','Hệ dầm thép chịu lực','Khung giằng chéo gia cường'][j],22,true);c.textAlign='left'
 }

}
const stops=[0,1.5,5.55,6.95,10.7,12.1,14.45,18.25,20.4,22.35,25.15,26.65,28.45,29]
const targets=['wall',null,'roof',null,'#demoModel','#demoPorch','#demoTourAgenda','#demoCalendar','[data-page="learn"]','[data-page="book"]','[data-room="TH201"]','.demoClose',null]
const masks=[
 '699,470 1198,426 1387,569 1386,777 1198,795 700,789',
 '535,710 580,721 593,714 601,691 699,698 699,744 602,731 578,727 538,719',
 '1387,728 1460,729 1460,740 1387,740',
 '1746,719 1912,701 1912,711 1746,731'
].map(points=>points.split(' ').map(point=>point.split(',').map(Number)))

const demo=document.createElement('div')
demo.id='finaleSequence';demo.hidden=true
demo.innerHTML=`
 <video id="demoBackdrop" src="assets/dong-anh/phoi-canh.mp4" poster="assets/dong-anh/phoi-canh.jpg" muted playsinline loop preload="none" aria-hidden="true" hidden></video>
 <div class="finaleReel" aria-hidden="true"><div class="finaleShot"></div><div class="finalePointer"><i></i></div></div>`
document.body.append(demo)
const reel=demo.querySelector('.finaleReel'),ui=demo.querySelector('.finaleShot'),pointer=demo.querySelector('.finalePointer')
const video=$('demoBackdrop')
let active=-1,origin=[1120,635],position=origin

const lessons=[
 ['TH102',8,'Nhịp phách trong ca trù','Ca nương Kiều Anh'],
 ['LT101',8,'Nghệ thuật chèo và diễn xướng','NSƯT Xuân Hinh'],
 ['TL101',8,'Triển lãm Sắc Bắc'],
 ['LT207',10,'Dân gian trong nhạc pop · Bắc Bling','Hòa Minzy'],
 ['TH203',10,'Thư pháp chữ Việt'],
 ['TL101',10,'Triển lãm Sắc Bắc'],
 ['LT303',13,'Tín ngưỡng và lễ hội'],
 ['TH201',13,'Sáng tác và hòa âm']
]
const buildings=[
 ['LT','Lý thuyết',3,studyPlans.theory],
 ['TH','Thực hành',2,studyPlans.practice],
 ['TL','Triển lãm',1,{size:[30,17],rooms:[['Trưng bày triển lãm',0,0,30,17]]}]
]
const roomName=id=>{
 const plan=buildings.find(([prefix])=>id.startsWith(prefix))[3]
 return plan.rooms[Number(id.at(-1))-1][0]
}
const tab=(text,page,selected)=>`<button type="button" data-page="${page}" aria-pressed="${selected}">${text}</button>`
function roomMap(chosen){
 return buildings.map(([prefix,label,floors,plan])=>{
  const [width,depth]=plan.size
  const levels=Array.from({length:floors},(_,i)=>{
   const floor=floors-i
   const rooms=plan.rooms.map(([,x,y,X,Y],i)=>{
    const id=prefix+floor+'0'+(i+1)
    const occupied=lessons.some(([room,hour])=>room===id&&hour===8)
    return `<button type="button" data-room="${id}" class="${occupied?'busy':'free'}" ${id===chosen?'aria-pressed="true"':''}
     style="left:${x/width*100}%;top:${y/depth*100}%;width:${(X-x)/width*100}%;height:${(Y-y)/depth*100}%">${i+1}</button>`
   }).join('')
   return `<div class="demoLevel"><small>T${floor}</small><div class="demoSlab">${rooms}</div></div>`
  }).join('')
  return `<div class="demoTower">${levels}<b>${label}</b></div>`
 }).join('')
}
function calendarPage(shot){
 const shows=shot===8,study=shot===9,confirmed=shot===11
 const menu=`<div class="demoTabs">${tab('Biểu diễn','show',shows)}${tab('Học tập','learn',!shows)}</div>`
 const submenu=shows?'':`<div class="demoSub">${tab('Lịch học','learn',study)}${tab('Đặt lịch','book',!study)}</div>`
 let content
 if(shows){
  content=[...$('performPanel').querySelectorAll('article')].map(article=>
   `<article><b>${article.querySelector('.agendaTime').textContent.trim()}　/　${article.querySelector('.agendaVenue').textContent}</b>
    <h3>${article.querySelector('h3').textContent}</h3><p>${article.querySelector('.agendaDesc').textContent}</p></article>`
  ).join('')
 }else if(study){
  content=lessons.map(([id,hour,name,guest])=>
   `<article><b>${hour}h – ${hour+2}h　${id} · ${roomName(id)}</b><h3>${name}</h3>${guest?`<span>${guest}</span>`:''}</article>`
  ).join('')
 }else{
  const chosen=confirmed?'TH201':'TH102'
  content=`<div class="demoSub">${[8,10,13,15,18].map(hour=>tab(hour+'h – '+(hour+2)+'h','hour',hour===8)).join('')}</div>
   <div class="demoBooking"><div><div class="demoSub">${['Tất cả','Tầng 1','Tầng 2','Tầng 3','Xoay','−','+'].map((label,i)=>tab(label,'floor',i===0)).join('')}</div>
   <div class="demoCampus">${roomMap(chosen)}</div><p>Còn trống　 · 　Đã có lịch</p></div>
   <aside><small>${chosen}　/　TẦNG ${confirmed?'2':'1'}</small><h3>Khối thực hành</h3>
   ${confirmed?'<b>Còn trống · 08:00 – 10:00</b><p>Sinh hoạt chung</p><hr><p>Mục đích sử dụng</p><h3>Sáng tác và hòa âm</h3><button aria-pressed="true">Đăng ký sử dụng</button><p>Thao tác minh họa</p>':'<b>08:00 – 10:00</b><p>Nhịp phách trong ca trù</p><p>Ca nương Kiều Anh</p>'}
   </aside></div>`
 }
 return `<section class="demoSchedule${study?' demoLessons':''}"><div class="demoHeading"><h2>Lịch hoạt động</h2><small>Chương trình và khách mời minh họa</small><button class="demoClose" type="button">×</button></div>${menu}${submenu}${content}</section>`
}
function page(shot){
 switch(shot){
  case 0:case 2:
   return `<div class="demoName">${shot===0?'Tường bao che · Nhôm đen':'Hệ lam và mái bao che'}</div>`
  case 1:case 3:
   return '<canvas class="demoDiagram" width="1320" height="760"></canvas>'
  case 5:case 6:
   return `<div class="demoTourBar"><b>ĐÔNG ANH　 /　 TẦNG 2</b><span>Mô hình 3D</span><span id="demoTourAgenda">Lịch hoạt động</span></div>
    <div class="demoTourName">${shot===5?'Hành lang di sản':'Hiên ca trù'}</div>
    ${shot===5?'<span class="demoAction" id="demoPorch">Hiên ca trù</span>':'<p class="demoTourInfo">Tái hiện không gian ca trù gần gũi bên hiên đình xưa.</p>'}`
  case 8:case 9:case 10:case 11:
   return calendarPage(shot)
  default:
   return '<div class="demoMenu"><h2>Trung tâm Văn hóa Đông Anh</h2><span class="demoAction" id="demoCalendar">Lịch hoạt động</span><span class="demoAction" id="demoModel">Mô hình 3D</span><span class="demoReturn">Quay về giới thiệu</span></div>'
 }
}
function shotPhase(shot,second){return smooth(clamp((second-stops[shot])/(stops[shot+1]-stops[shot])))}
function coverBox(w,h){
 const k=Math.max(w/2048,h/1395)
 return [k,(w-k*2048)/2,(h-k*1395)*.42]
}
function glow(roof,strength){
 frontView()
 if(!photo.naturalWidth)return
 const [scale,x,y]=coverBox(film.width,film.height)
 ctx.save();ctx.translate(x,y);ctx.scale(scale,scale)
 ctx.fillStyle='rgba(6,23,26,'+.55*strength+')';ctx.fillRect(0,0,2048,1395)
 for(const points of roof?masks.slice(1):masks.slice(0,1)){
  ctx.save();ctx.beginPath()
  points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y))
  ctx.closePath()
  ctx.globalAlpha=strength;ctx.shadowColor='#ffae4e';ctx.shadowBlur=roof?9:28
  ctx.lineWidth=roof?3:6;ctx.strokeStyle='#ffdc95';ctx.stroke()
  ctx.shadowBlur=0;ctx.clip();ctx.filter='brightness(1.42)'
  ctx.drawImage(photo,0,0,2048,1395);ctx.restore()
 }
 ctx.restore()
}
function corridor(shot,second){
 const p=shotPhase(shot,second)
 const eye=shot===5?[-30+6*p,6.85,-13.55+.42*p]:[-13.63+4.6*p,6.44,-11.43-4.06*p]
 const target=shot===5?[-14,6.7,-11-4*p]:[-2.61,6.34,-21.17]
 const fov=(shot===5?67:61-11*p)+(film.width<film.height?20:0)
 stage.diagram(0)
 ctx.drawImage(stage.draw(eye,target,64+second-stops[5],fov,.16),0,0)
 const fade=clamp(1-(second-stops[shot])/.33)
 if(fade>0){ctx.fillStyle='rgba(30,26,24,'+fade*.62+')';ctx.fillRect(0,0,film.width,film.height)}
}
function drawCursor(shot,second,scale,detail){
 const selector=targets[shot]
 pointer.hidden=!selector
 if(!selector)return
 const parent=reel.getBoundingClientRect(),next=stops[shot+1]
 let dest
 if(detail){
  const [k,x,y]=coverBox(innerWidth,innerHeight),roof=shot===2
  dest=[(x+(roof?1420:985)*k-parent.left)/scale,(y+(roof?734:610)*k-parent.top)/scale]
 }else{
  const box=ui.querySelector(selector).getBoundingClientRect()
  dest=[(box.left+box.width*.55-parent.left)/scale,(box.top+box.height*.55-parent.top)/scale]
 }
 const progress=detail?(second-stops[shot])/.64:shot===7?(second-stops[shot]-.62)/1.03:(second-next+.81)/.59
 position=dest.map((value,i)=>mix(origin[i],value,smooth(clamp(progress))))
 pointer.style.transform='translate('+position[0]+'px,'+position[1]+'px)'
 const ring=shot===7?.34:.24,pulse=clamp((second-next+ring)/ring)
 pointer.firstElementChild.style.transform='scale('+pulse+')'
 pointer.firstElementChild.style.opacity=1-pulse
}
function usesBackdrop(){return !demo.hidden&&active>=0&&!video.hidden}
function hide(){
 if(demo.hidden)return
 demo.hidden=true;active=-1;origin=position=[1120,635]
 delete document.body.dataset.demo
 syncBackdrops()
}
function render(time){
 if(time<91||time>=duration||reduced.matches){hide();return}
 const second=time-91,shot=stops.findLastIndex(at=>at<=second)
 const detail=shot===0||shot===2,diagramShot=shot===1||shot===3,walk=shot===5||shot===6
 const scale=Math.min(innerWidth/1360,innerHeight*.88/810)
 reel.style.transform='translate(-50%,-50%) scale('+scale+')'
 if(active!==shot){
  origin=active>=0&&Math.abs(active-shot)===1?position:[1120,635]
  active=shot;demo.hidden=false
  document.body.dataset.demo=String(shot)
  demo.dataset.shot=diagramShot?'diagram':detail||walk?'scene':'backdrop'
  video.hidden=detail||diagramShot||walk
  ui.innerHTML=page(shot)
  syncBackdrops()
 }
 if(detail)glow(shot===2,smooth(clamp((second-stops[shot]-.36)/.4)))
 if(walk)corridor(shot,second)
 if(diagramShot){
  const q=smooth(clamp((second-stops[shot])/1.18))
  const fade=Math.min(smooth(clamp((stops[shot+1]-second)/.33)),clamp((second-stops[shot])/.19))
  ui.style.opacity=fade;diagram(ui.firstElementChild,Number(shot===3),q)
 }else ui.style.opacity=1
 drawCursor(shot,second,scale,detail)
 return detail||walk?'painted':'overlay'
}
finaleDemo={render,hide,usesBackdrop}
}
