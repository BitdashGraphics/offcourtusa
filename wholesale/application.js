'use strict';
const endpoint="https://offcourt-accounts.bitdashgraph-2731.chatgpt.site",products={"OC-M02": "Heritage Polo / White Court", "OC-M01": "Heritage Polo / Navy Stripe", "OC-M03": "Heritage Polo / Plum Stripe", "OC-M04": "Heritage Polo / Matchplay Black", "OC-M05": "Heritage Polo / Challenger Navy", "OC-M06": "Garden Polo / Forest Shadow", "OC-M13-NVY": "Performance Quarter-Zip / Heritage Navy", "OC-M13-BLK": "Performance Quarter-Zip / Black", "OC-M13-WHT": "Performance Quarter-Zip / White", "OC-M13-GRY": "Performance Quarter-Zip / Light Grey", "OC-M14-CRN": "Surfside Hoodie / Cream / Heritage Navy", "OC-M14-GRG": "Surfside Hoodie / Heather Grey / Racing Green", "OC-M14-BLK": "Surfside Hoodie / Black", "OC-M14-OWH": "Surfside Hoodie / Off White", "OC-M07": "Sconset Knit Polo / Antique Cream", "OC-M08": "Sconset Knit Polo / Navy & Ivory", "OC-M12": "Madaket Long Sleeve Knit Polo / Navy Hairline", "OC-M11": "Madaket Long Sleeve Knit Polo / Harbor Fog", "OC-M09-NVY": "Brant Point Trouser / Navy", "OC-M09-STN": "Brant Point Trouser / Light Stone", "OC-M09-GRY": "Brant Point Trouser / Grey", "OC-M09-BLK": "Brant Point Trouser / Black", "OC-M10-NVY": "Brant Point Short / Navy", "OC-M10-STN": "Brant Point Short / Light Stone", "OC-M10-GRY": "Brant Point Short / Grey", "OC-M10-BLK": "Brant Point Short / Black", "OC-M10-WHT": "Brant Point Short / White", "OC-M15-NVY": "Matchpoint 7-inch Court Short / Heritage Navy", "OC-M15-WHT": "Matchpoint 7-inch Court Short / Court White", "OC-M15-BLK": "Matchpoint 7-inch Court Short / Jet Black", "OC-M15-GRY": "Matchpoint 7-inch Court Short / Pearl Grey", "OC-M16-WHT": "Heritage Training Crew / Court White", "OC-M16-HGR": "Heritage Training Crew / Heather Grey", "OC-M16-NVY": "Heritage Training Crew / Heritage Navy", "OC-M16-BLK": "Heritage Training Crew / Jet Black", "OC-M16-HYD": "Heritage Training Crew / Hydrangea Hairline", "OC-M16-CHR": "Heritage Training Crew / Heather Charcoal", "OC-M16-BDX": "Heritage Training Crew / Deep Bordeaux", "OC-M17-NVY": "Surfside Warm-Up Trouser / Heritage Navy", "OC-M17-HGR": "Surfside Warm-Up Trouser / Heather Grey", "OC-M17-BLK": "Surfside Warm-Up Trouser / Black", "OC-M18-NVY": "Reserve Court Jacket / Heritage Navy", "OC-M19-WHT": "Heritage Tennis Windbreaker / Tennis White", "OC-M20-IVY": "Reserve Club Fleece / Natural Ivory / Bottle Green", "OC-A01-IVY": "Reserve Racquet Bag / Clubhouse Ivory / Espresso", "OC-A02-IVY": "Country Club Duffle / Clubhouse Ivory / Espresso", "OC-A03-OXB": "Heritage Pickleball Bag / Oxblood"}
const steps=['Business','Contacts','Addresses','Review']
const groups=['Business details','Primary buyer','Accounts payable','Billing address','Shipping address','Additional details']
const states=['New','In review','Reviewed','Closed']
const fields=[]
function field(g,id,label,kind='text',auto='off',opts={}){
 const step=[0,1,1,2,2,2][g]
 fields.push({g,id,label,kind,auto,step,max:120,...opts})
}
const select=(g,id,label,choices,opts={})=>field(g,id,label,'select','off',{choices,...opts})
field(0,'company','Legal business name','text','organization',{max:150})
field(0,'trade','Trading name or DBA','text','off',{optional:true})
select(0,'type','Business type',['Tennis or racquet club','Country club','Resort or hotel','Pro shop','Independent retailer','Department store','Online retailer','Distributor','Other'])
field(0,'locations','Number of locations','count','off',{help:'Enter 0 for online only.',max:5})
field(0,'web','Website or social profile','text','url',{max:200,optional:true,full:true})
select(0,'tax','Resale or tax exemption',['I plan to provide a certificate','I do not claim an exemption','I need to confirm','Not applicable in my country'],{full:true,help:'We’ll request any supporting documents separately.'})
field(1,'name','Full name','text','section-buyer name')
field(1,'role','Job title','text','organization-title')
field(1,'email','Business email','email','section-buyer email',{max:254})
field(1,'phone','Phone number','tel','section-buyer tel',{max:35})
field(2,'sameContact','Send invoices to the primary buyer','check','off',{full:true,checked:true})
field(2,'apName','Invoice contact','text','section-ap name',{when:'sameContact'})
field(2,'apEmail','Invoice email','email','section-ap email',{max:254,when:'sameContact'})
select(2,'po','Purchase order required?',['Yes','No','Only for certain orders'],{full:true})
for(const g of [3,4]){
 const billing=g===3,prefix=billing?'bill':'ship',a=billing?'billing ':'shipping ',when=billing?undefined:'sameAddress'
 if(!billing)field(g,'sameAddress','Ship to the billing address','check','off',{full:true,checked:true})
 field(g,prefix+'Country','Country','text',a+'country-name',{when,max:65})
 field(g,prefix+'City','City or town','text',a+'address-level2',{when,max:80})
 field(g,prefix+'Line','Street address','text',a+'address-line1',{when,max:150,full:true})
 field(g,prefix+'Extra','Suite, floor or unit','text',a+'address-line2',{when,max:90,optional:true,full:true})
 field(g,prefix+'Region','State, province or region','text',a+'address-level1',{when,max:72,regional:prefix})
 field(g,prefix+'Zip','Postal code','text',a+'postal-code',{when,max:20,regional:prefix})
}
field(4,'attention','Receiving contact','text','off',{optional:true})
field(4,'receiving','Receiving phone','tel','off',{optional:true,max:35})
field(5,'notes','Buying plans or delivery instructions','textarea','off',{max:600,optional:true,full:true,help:'Please leave out tax IDs, payment information and other sensitive details.'})
function required(f,values){
 if(f.regional)return /^(us|usa|unitedstates(ofamerica)?|ca|canada|au|australia)$/i.test(String(values[f.regional+'Country']||'').replace(/[.\s]/g,''))
 return !f.optional
}
function normalize(input,onlyStep=-1){
 const errors={},data={}
 for(const f of fields){
  if(onlyStep>=0&&f.step!==onlyStep)continue
  if(f.when&&input[f.when]===true)continue
  const raw=input[f.id]
  if(f.kind==='check'){
   if(typeof raw!=='boolean')errors[f.id]='Please check this choice.'
   data[f.id]=raw===true
   continue
  }
  const v=typeof raw==='string'?raw.trim():''
  data[f.id]=v
  if(!v){if(required(f,input))errors[f.id]='Please complete this field.';continue}
  if(v.length>f.max||(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(v))||(f.kind!=='textarea'&&/[\n\r]/.test(v)))errors[f.id]='Please check this entry.'
  else if(f.kind==='email'&&!/^[^@\s<>]+@[^@\s<>]+\.[^@\s<>]+$/.test(v))errors[f.id]='Enter a complete email address.'
  else if(f.kind==='tel'&&(!/^[\d+().\s#x-]+$/i.test(v)||v.replace(/\D/g,'').length<7||v.replace(/\D/g,'').length>21))errors[f.id]='Enter a phone number with an area code.'
  else if(f.kind==='count'&&!/^\d{1,5}$/.test(v))errors[f.id]='Enter a whole number, including 0.'
  else if(f.kind==='select'&&!f.choices.includes(v))errors[f.id]='Select an option.'
  else if(['name','company','apName'].includes(f.id)&&v.length<2)errors[f.id]='Please enter the full name.'
  else if(f.id.endsWith('Zip')){
   const c=String(input[f.regional+'Country']||'').toLowerCase().replace(/[.\s]/g,'')
   if(/^(us|usa|unitedstates(ofamerica)?)$/.test(c)&&!/^\d{5}(-\d{4})?$/.test(v))errors[f.id]='Use a five-digit ZIP or ZIP+4.'
   if(/^(ca|canada)$/.test(c)&&!/^[a-z]\d[a-z] ?\d[a-z]\d$/i.test(v))errors[f.id]='Use a Canadian postal code.'
  }
 }
 return {data,errors}
}
function summary(data){
 return groups.map((name,g)=>({name,step:fields.find(f=>f.g===g).step,rows:fields.filter(f=>f.g===g&&data[f.id]&&f.kind!=='check').map(f=>[f.label,data[f.id]])})).map((section,i)=>{
  if(i===2&&data.sameContact)section.rows.unshift(['Invoice contact',data.name],['Invoice email',data.email])
  if(i===4&&data.sameAddress)section.rows.unshift(['Delivery address','Same as billing address'])
  return section
 }).filter(s=>s.rows.length)
}

const byId=id=>document.getElementById(id)
const newEl=(tag,label='',cls='')=>{const e=document.createElement(tag);if(label)e.textContent=label;if(cls)e.className=cls;return e}
const button=(label,cb,cls='')=>{const b=newEl('button',label,cls);b.type='button';b.onclick=cb;return b}
const form=byId('application'),nav=form.querySelector('nav'),areas=byId('panels'),heading=form.querySelector('.stepname'),feedback=byId('feedback')
const query=new URLSearchParams(location.search).get('style')||''
const style=Object.hasOwn(products,query)?query:''
const controls={},tabs=[],panels=[]
let current=0,furthest=0,processing=false,received=false,requestId='',payload='',editing=false
if(style)byId('login').href='https://off-court-wholesale-ss27.bitdashgraph-2731.chatgpt.site/signin-with-chatgpt?return_to='+encodeURIComponent('/#style='+style)
function setNotice(s=''){feedback.textContent=s;feedback.hidden=!s}
function readAll(){const items={};for(const f of fields){const el=controls[f.id];items[f.id]=f.kind==='check'?el.checked:el.value}return items}
function setError(id,message=''){
 const el=byId(id)
 if(!el)return
 if(message)el.setAttribute('aria-invalid','true');else el.removeAttribute('aria-invalid')
 byId(id+'Error').textContent=message;byId(id+'Error').hidden=!message
}
function sync(){
 const values=readAll()
 for(const f of fields){
  const el=controls[f.id],hide=!!(f.when&&values[f.when])
  el.closest('.cell').hidden=hide;el.disabled=hide
  const optional=!required(f,values)
  if(f.kind!=='check'){
   el.required=!hide&&!optional
   byId(f.id+'Note').textContent=optional?' (optional)':''
  }
  if(hide)setError(f.id)
 }
}
function fieldControl(f){
 const wrap=newEl('div','','cell'+(f.full?' full':''))
 const el=newEl(['textarea','select'].includes(f.kind)?f.kind:'input'),label=newEl('label',f.label)
 label.htmlFor=el.name=el.id=f.id;controls[f.id]=el
 el.autocomplete=f.auto
 if(f.kind==='check'){
  el.type='checkbox';el.checked=!!f.checked;label.prepend(el);label.className='tick';wrap.append(label)
 }else{
  if(f.kind==='select'){el.add(new Option('Select…',''));for(const choice of f.choices)el.add(new Option(choice,choice))}
  else{
   if(f.kind!=='textarea')el.type=f.kind==='count'?'text':f.kind
   if(f.kind==='count')el.inputMode='numeric'
   el.maxLength=f.max
  }
  const note=newEl('span');note.id=f.id+'Note';label.append(note);wrap.append(label,el)
 }
 if(f.help){const hint=newEl('small',f.help);hint.id=f.id+'Hint';wrap.append(hint)}
 const error=newEl('p','','error');error.id=f.id+'Error';error.hidden=true;wrap.append(error)
 el.setAttribute('aria-describedby',(f.help?f.id+'Hint ':'')+error.id)
 return wrap
}
for(const [i,step] of steps.entries()){
 const tab=button(step,()=>{if(i<current){editing=current===3;go(i)}else if(i>current){advance(i)}})
 nav.append(tab);tabs.push(tab)
 const panel=newEl('div');panel.hidden=true;areas.append(panel);panels.push(panel)
 for(const [g,group] of groups.entries()){
  const ff=fields.filter(f=>f.g===g&&f.step===i)
  if(!ff.length)continue
  const block=newEl('fieldset'),label=newEl('h2',group),grid=newEl('div','','panelgrid')
  label.id='group'+g;block.setAttribute('aria-labelledby',label.id)
  ff.forEach(f=>grid.append(fieldControl(f)))
  block.append(label,grid);panel.append(block)
 }
}
const confirmation=newEl('input');confirmation.type='checkbox';confirmation.required=true;confirmation.id='confirm';confirmation.setAttribute('aria-describedby','confirmError')
function makeReview(){
 const panel=panels[3];panel.replaceChildren(newEl('h2','Review your application'))
 if(style)panel.append(newEl('p','Product of interest · '+products[style],'notice'))
 const {data}=normalize(readAll())
 for(const group of summary(data)){
  const block=newEl('section','','reviewBlock'),head=newEl('div','','reviewHead'),list=newEl('dl')
  const edit=button('Edit',()=>{editing=true;go(group.step);controls[fields.find(f=>f.g===groups.indexOf(group.name)).id].focus()},'edit')
  edit.setAttribute('aria-label','Edit '+group.name)
  head.append(newEl('h3',group.name),edit)
  group.rows.forEach(([label,value])=>list.append(newEl('dt',label),newEl('dd',value)))
  block.append(head,list);panel.append(block)
 }
 const accept=newEl('label','I’m authorized to apply for this business. The details are accurate and Off-Court may contact me about this account.','tick')
 accept.htmlFor='confirm';accept.prepend(confirmation)
 const error=newEl('p','','error');error.id='confirmError';error.hidden=true
 panel.append(newEl('p','Off-Court uses these details to review your application and, if approved, set up billing and delivery. Submitting this form creates no order or payment obligation.','notice'),accept,error)
}
function go(step,focus=true){
 if(processing||received)return
 current=step;furthest=Math.max(furthest,step)
 if(step===3){editing=false;makeReview()}
 setNotice()
 tabs.forEach((t,i)=>{panels[i].hidden=i!==step;t.disabled=i>furthest||i===step;if(i===step)t.setAttribute('aria-current','step');else t.removeAttribute('aria-current')})
 byId('previous').hidden=!step
 byId('next').textContent=step===3?'Submit application':editing?'Return to review':step===2?'Review application':'Continue'
 heading.textContent=''
 sync()
 if(focus){
  const h=panels[current].querySelector('h2');h.tabIndex=-1;h.focus({preventScroll:true})
  if(nav.getBoundingClientRect().top<0)nav.scrollIntoView({block:'start'})
 }
}
function showErrors(errors){
 const first=fields.find(f=>errors[f.id])
 if(!first)return
 if(first.step!==current)go(first.step)
 for(const [id,msg] of Object.entries(errors))setError(id,msg)
 controls[first.id].focus();setNotice('Check the highlighted fields before continuing.')
}
function advance(destination){
 const {errors}=normalize(readAll(),current)
 if(Object.keys(errors).length){showErrors(errors);return}
 if(destination===3){const {errors}=normalize(readAll());if(Object.keys(errors).length){showErrors(errors);return}}
 go(destination)
}
byId('previous').onclick=()=>{editing=false;go(current-1)}
form.addEventListener('input',e=>{
 if(!e.target.id)return
 setError(e.target.id);setNotice()
 if(e.target!==confirmation){confirmation.checked=false;sync()}
})
form.addEventListener('change',sync)
function lock(state){
 processing=state
 form.querySelectorAll('button').forEach(b=>{b.disabled=state})
 tabs.forEach((t,i)=>t.disabled=state||i===current||i>furthest)
 confirmation.disabled=state
 if(current===3)byId('next').textContent=state?'Submitting…':'Submit application'
}
function success(ref,email){
 received=true;form.hidden=true;byId('title').textContent='Application received'
 document.querySelector('.intro').hidden=true
 const receipt=byId('receipt');receipt.hidden=false
 const contact=newEl('a','info@offcourtusa.com');contact.href='mailto:info@offcourtusa.com?subject='+encodeURIComponent('Wholesale application '+ref)
 const p=newEl('p','For corrections, contact ');p.append(contact,' and include your reference.')
 const back=newEl('a','Return to the Pro Shop','primary');back.href='/#shop'
 const print=button('Print or save receipt',()=>window.print());print.id='print'
 receipt.append(newEl('p','Your reference'),newEl('h2',ref),newEl('p','We’ll review your application and contact '+email+' about next steps. You’ll need an invitation to access wholesale pricing.'),p,back,print)
 receipt.focus({preventScroll:true});window.scrollTo(0,0)
}
form.addEventListener('submit',async e=>{
 e.preventDefault()
 if(processing||received)return
 if(current<3){advance(editing?3:current+1);return}
 const {data,errors}=normalize(readAll())
 if(Object.keys(errors).length){showErrors(errors);return}
 if(!confirmation.checked){setError('confirm','Please confirm these details before submitting.');confirmation.focus();return}
 const nextPayload=JSON.stringify(data)
 if(payload!==nextPayload){requestId=crypto.randomUUID();payload=nextPayload}
 lock(true);setNotice()
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),18000)
 try{
  const result=await fetch(endpoint+'/apply',{method:'POST',mode:'cors',credentials:'omit',cache:'no-store',redirect:'error',signal:controller.signal,headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify({id:requestId,fields:data,interest:style,confirm:true,other:form.elements.secondaryURL.value})})
  const res=await result.json()
  if(result.ok&&res.received&&/^OC-[A-F0-9]{12}$/.test(res.reference)){success(res.reference,data.email);return}
  lock(false)
  if(res.errors)showErrors(res.errors)
  else setNotice(res.error||'We couldn’t confirm your application. Please try again.')
 }catch{setNotice('We couldn’t confirm receipt. Your entries are still here. Retry, or contact info@offcourtusa.com for help.')}
 finally{clearTimeout(timer);if(!received)lock(false)}
})
form.hidden=false
go(0,false)
