const activities=(()=>{
 const dialog=$('schedule'),storageKey='donganh.rooms.v1'
 const hours=[8,10,13,15,18]
 const purposes=['Sáng tác và hòa âm','Trình diễn','Tập luyện','Học nhóm','Trưng bày','Khác']
 const buildings=[
  ['LT','Khối lý thuyết',3,studyPlans.theory],
  ['TH','Khối thực hành',2,studyPlans.practice],
  ['TL','Khối triển lãm',1,{size:[30,17],rooms:[['Trưng bày triển lãm',0,0,30,17]]}]
 ]
 const rooms=buildings.flatMap(([prefix,building,floors,plan])=>
  Array.from({length:floors},(_,i)=>plan.rooms.map(([name,x,y,X,Y],j)=>({
   id:prefix+(i+1)+'0'+(j+1),prefix,building,name,floor:i+1,
   x:100*x/plan.size[0],y:100*y/plan.size[1],w:100*(X-x)/plan.size[0],h:100*(Y-y)/plan.size[1]
  }))).flat())
 const roomById=new Map(rooms.map(room=>[room.id,room]))
 const performances=[
  ['09:00','11:00','Phòng hội thảo','Di sản sống giữa lòng Hà Nội','Tọa đàm về truyền dạy ca trù cho thế hệ trẻ, giao lưu và hỏi đáp với nghệ nhân.'],
  ['19:30','21:00','Khán phòng lớn','Đêm nhạc · Tiếng tơ Đông Anh','Mở màn bằng đàn đáy và phách, tiếp nối bằng hòa tấu dân gian đương đại.']
 ]
 const lessons=[
  ['TH102',8,'Nhịp phách trong ca trù','Ca nương Kiều Anh'],
  ['LT101',8,'Nghệ thuật chèo và diễn xướng','NSƯT Xuân Hinh'],
  ['LT207',10,'Dân gian trong nhạc pop · Bắc Bling','Hòa Minzy'],
  ['TH203',10,'Thư pháp chữ Việt'],['LT303',13,'Tín ngưỡng và lễ hội'],
  ['TH201',13,'Sáng tác và hòa âm'],['TH104',15,'Trình diễn nhóm'],
  ['LT206',15,'Kỹ thuật đàn đáy'],['TL101',10,'Triển lãm Sắc Bắc'],
  ['TL101',8,'Triển lãm Sắc Bắc'],['LT105',18,'Thảo luận tác phẩm'],['TH202',18,'Hòa tấu dân tộc']
 ].sort((a,b)=>a[1]-b[1])
 const dateFormat=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Ho_Chi_Minh',year:'numeric',month:'2-digit',day:'2-digit'})
 const today=(offset=0)=>dateFormat.format(Date.now()+offset*86400000)
 const hourText=h=>String(h).padStart(2,'0')+':00'
 const slot=h=>hourText(h)+' – '+hourText(h+2)
 const escape=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))
 const defaults=()=>({page:'show',date:today(),hour:8,room:'TH102',floor:0,angle:-24,zoom:1,notice:''})
 let state=defaults(),resumeTour=false
 function read(){
  try{
   const saved=JSON.parse(localStorage.getItem(storageKey)||'[]')
   return Array.isArray(saved)?saved.filter(entry=>entry&&typeof entry==='object'):[]
  }catch{return []}
 }
 function reserved(id,s,saved){
  return saved.find(entry=>entry.date===s.date&&entry.h===s.hour&&
   (entry.room===id||(roomById.get(id).floor===1&&entry.room===roomById.get(id).name)))
 }
 const lesson=(id,h)=>lessons.find(row=>row[0]===id&&row[1]===h)
 const past=s=>Date.parse(s.date+'T'+hourText(s.hour)+':00+07:00')<=Date.now()
 const occupied=(id,s,saved)=>Boolean(lesson(id,s.hour)||reserved(id,s,saved))
 function pill(label,attribute,value,selected=false){
  return `<button class="agendaPill" type="button" data-${attribute}="${value}" aria-pressed="${selected}">${label}</button>`
 }
 function card(from,to,venue,title,description){
  return `<article class="agendaCard">
   <div class="agendaTime"><time datetime="${from}">${from}</time><span>đến <time datetime="${to}">${to}</time></span></div>
   <div class="agendaInfo"><p class="agendaVenue">${venue}</p><h3>${title}</h3><p class="agendaDesc">${description}</p></div>
  </article>`
 }
 function roomMap(s,saved){
  const stacks=buildings.map(([prefix,building,count])=>{
   const floors=Array.from({length:count},(_,i)=>count-i)
    .filter(floor=>!s.floor||s.floor===floor||prefix==='TL')
   const levels=floors.map(floor=>{
    const cells=rooms.filter(room=>room.prefix===prefix&&room.floor===floor).map(room=>{
     const booked=occupied(room.id,s,saved)
     const label=`${room.id} · ${room.name} · ${booked?'Đã có lịch':'Còn trống'}`
     return `<button type="button" aria-label="${escape(label)}" title="${escape(label)}" data-room="${room.id}" data-booked="${booked}" aria-pressed="${room.id===s.room}"
      style="left:${room.x}%;top:${room.y}%;width:${room.w}%;height:${room.h}%">${room.id.at(-1)}</button>`
    }).join('')
    return `<div class="agendaLevel"><small>T${floor}</small><div class="agendaSlab" style="--room-rotation:${s.angle}deg">${cells}</div></div>`
   }).join('')
   return levels?`<div class="agendaTower">${levels}<b>${building}</b></div>`:''
  }).join('')
  return `<div class="agendaMapScroll"><div class="agendaCampus" style="zoom:${s.zoom}">${stacks}</div></div>`
 }
 function booking(s,saved,demo){
  const room=roomById.get(s.room),scheduled=lesson(s.room,s.hour),taken=occupied(s.room,s,saved)
  const options=rooms.map(r=>`<option value="${r.id}" ${r.id===s.room?'selected':''}>${r.id} · ${r.name}</option>`).join('')
  const signup=`<form data-form="reserve">
   <label>Mục đích sử dụng<select name="purpose">${purposes.map(purpose=>`<option>${purpose}</option>`).join('')}</select></label>
   <label>Họ tên<input name="name" maxlength="60" autocomplete="name" required></label>
   <button class="agendaPrimary" type="submit">Đăng ký sử dụng</button>
  </form>`
  const own=saved.filter(r=>r.date===s.date)
  return `<div class="agendaPills" role="group" aria-label="Ca sử dụng">${hours.map(h=>pill(slot(h),'hour',h,s.hour===h)).join('')}</div>
   <div class="agendaBooking">
    <div class="agendaMap">
     <div class="agendaPills" role="group" aria-label="Tầng và góc nhìn">
      ${[0,1,2,3].map(f=>pill(f?'Tầng '+f:'Tất cả','floor',f,s.floor===f)).join('')}
      ${pill('Xoay','view','rotate')}${pill('−','view','minus')}${pill('+','view','plus')}
     </div>
     ${roomMap(s,saved)}
     <div class="agendaLegend"><span>Còn trống</span><span>Đã có lịch</span></div>
    </div>
    <aside class="agendaRoom">
     <label>Chọn phòng<select data-field="room">${options}</select></label>
     <p class="agendaVenue">${room.id} · ${room.building} · Tầng ${room.floor}</p>
     <h3>${room.name}</h3>
     <p class="agendaAvailability" data-booked="${taken}">${taken?'Đã có lịch':'Còn trống'} · ${slot(s.hour)}</p>
     ${scheduled?`<p>${scheduled[2]}${scheduled[3]?'<br>'+scheduled[3]:''}</p>`:taken?'<p>Phòng đã được đăng ký cho ca này.</p>':(!demo&&past(s))?'<p>Ca đã qua. Chọn ngày hoặc ca sau.</p>':signup}
     ${demo&&s.room==='TH201'?'<p class="agendaFootnote">Thao tác minh họa</p>':''}
    </aside>
   </div>
   ${demo?'':`<section class="agendaReservations">
    <h3>Đăng ký của bạn</h3>
    ${own.length?own.map(r=>`<p>${escape(slot(r.h))} · ${escape(r.room)} · ${escape(r.name)} · ${escape(r.purpose)} <button class="agendaPill" type="button" data-cancel="${escape(r.id)}">Hủy</button></p>`).join(''):'<p>Chưa có đăng ký cho ngày này.</p>'}
    <p class="agendaFootnote">Đăng ký được lưu trên trình duyệt này.</p>
   </section>`}`
 }
 function markup(s,saved,demo=false){
  const shows=s.page==='show',prefix=demo?'demoAgenda':'agenda'
  const content=shows?performances.map(r=>card(...r)).join(''):s.page==='learn'
   ?lessons.map(([id,h,title,guest])=>card(hourText(h),hourText(h+2),id+' · '+roomById.get(id).name,title,guest||'Không có khách mời')).join('')
   :booking(s,saved,demo)
  const tab=(text,page,selected,section)=>`<button class="agendaPill" id="${prefix}-${section}-${page}" type="button" role="tab" data-page="${page}" tabindex="${selected?0:-1}" aria-selected="${selected}" aria-controls="${prefix}Content">${text}</button>`
  return `<div class="agendaHero">
   <div><h2 id="${prefix}Title">Lịch hoạt động</h2><p id="${prefix}Note">Chương trình và khách mời minh họa</p></div>
   <label class="agendaDate">Ngày xem<input type="date" data-field="date" min="${today()}" value="${escape(s.date)}"></label>
   <button class="agendaClose" data-action="close" type="button" aria-label="Đóng lịch hoạt động"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
  </div>
  <div class="agendaBody">
   <div class="agendaTabs" role="tablist" aria-label="Nhóm hoạt động">
    ${tab('Biểu diễn','show',shows,'main')}${tab('Học tập','learn',!shows,'main')}
   </div>
   ${shows?'':`<div class="agendaTabs agendaSubTabs" role="tablist" aria-label="Học tập">
    ${tab('Lịch học','learn',s.page==='learn','sub')}${tab('Đặt lịch','book',s.page==='book','sub')}
   </div>`}
   ${s.notice?`<p class="agendaNotice" role="status">${escape(s.notice)}</p>`:''}
   <div class="agendaContent" id="${prefix}Content" role="tabpanel" aria-labelledby="${prefix}-${shows?'main':'sub'}-${s.page}">${content}</div>
  </div>`
 }
 function render(focus){
  const scroll=dialog.querySelector('.agendaBody')?.scrollTop||0
  dialog.innerHTML=markup(state,read())
  dialog.querySelector('.agendaBody').scrollTop=scroll
  if(focus)dialog.querySelector(focus)?.focus({preventScroll:true})
 }
 function open(){
  if(dialog.open)return
  resumeTour=mode==='player'&&playing
  stopMotion()
  if(resumeTour)run(false)
  state=defaults();render();dialog.showModal()
  dialog.querySelector('[role=tab][aria-selected=true]').focus()
 }
 function changePage(button){
  state.page=button.dataset.page;state.notice=''
  const focus=button.id
  render('#'+focus)
  dialog.querySelector('.agendaBody').scrollTop=0
 }
 $('menu').onclick=$('endSchedule').onclick=open
 dialog.addEventListener('close',()=>{
  if(resumeTour&&mode==='player')run(true)
  resumeTour=false
 })
 dialog.addEventListener('click',event=>{
  if(event.target===dialog){
   const box=dialog.getBoundingClientRect()
   if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)dialog.close()
   return
  }
  const button=event.target.closest('button')
  if(!button)return
  const {action,page,hour,floor,view,room,cancel}=button.dataset
  if(action==='close'){dialog.close();return}
  if(page){changePage(button);return}
  if(hour)state.hour=+hour
  else if(floor)state.floor=+floor
  else if(view==='rotate')state.angle+=90
  else if(view)state.zoom=clamp(state.zoom+(view==='plus'?.2:-.2),.7,1.6)
  else if(room)state.room=room
  else if(cancel){
   if(!confirm('Hủy lịch này?'))return
   try{
    localStorage.setItem(storageKey,JSON.stringify(read().filter(entry=>entry.id!==cancel)))
    state.notice='Đã hủy đăng ký.'
   }catch{state.notice='Trình duyệt chưa lưu được thay đổi.'}
   render();return
  }else return
  state.notice=''
  const key=hour?'hour':floor?'floor':view?'view':'room'
  render('[data-'+key+'="'+button.dataset[key]+'"]')
 })
 dialog.addEventListener('keydown',event=>{
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)||event.target.getAttribute('role')!=='tab')return
  const tabs=[...event.target.parentElement.children],i=tabs.indexOf(event.target)
  event.preventDefault()
  changePage(tabs[event.key==='Home'?0:event.key==='End'?tabs.length-1:(i+(event.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length])
 })
 dialog.addEventListener('change',event=>{
  const field=event.target.dataset.field
  if(field==='date')state.date=event.target.value>=today()?event.target.value:today()
  else if(field==='room'&&roomById.has(event.target.value)){state.room=event.target.value;state.floor=0}
  else return
  state.notice='';render('[data-field="'+field+'"]')
 })
 dialog.addEventListener('submit',event=>{
  if(event.target.dataset.form!=='reserve')return
  event.preventDefault()
  const form=new FormData(event.target),name=String(form.get('name')||'').trim(),purpose=form.get('purpose')
  const reservation={date:state.date,h:state.hour,room:state.room,name,purpose}
  const save=()=>{
   const saved=read()
   if(!name||!purposes.includes(purpose)||past({date:reservation.date,hour:reservation.h})||
     occupied(reservation.room,{date:reservation.date,hour:reservation.h},saved)){
    state.notice='Kiểm tra họ tên, ngày và ca trống rồi thử lại.'
   }else try{
    localStorage.setItem(storageKey,JSON.stringify([...saved,{...reservation,id:crypto.randomUUID()}]))
    state.notice='Đã lưu đăng ký trên trình duyệt này.'
   }catch{state.notice='Trình duyệt chưa lưu được đăng ký.'}
   if(dialog.open)render()
  }
  if(navigator.locks)navigator.locks.request(storageKey,save)
  else save()
 })
 window.addEventListener('storage',event=>{if(event.key===storageKey&&dialog.open)render()})
 return {
  demo(shot){
   const page=shot===8?'show':shot===9?'learn':'book'
   const example={...defaults(),date:today(1),page,room:shot===11?'TH201':'TH102'}
   return `<section class="activitySchedule agendaDemo" inert>${markup(example,[],true)}</section>`
  }
 }
})()
