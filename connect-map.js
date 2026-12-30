/* Bản đồ kết nối. Chạy trong hàm riêng để không trùng biến với app.js.
   HU20Map.mount(phần tử, {load, save, classes}): load() trả danh sách, save(bản ghi) lưu một bản ghi. */
window.HU20Map=(()=>{
'use strict';
const D=window.HU20MapData,NS='http://www.w3.org/2000/svg';
const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/gi,'d').toLowerCase().trim();
const XY=(lng,lat)=>[(lng+180)*3,(85-lat)*3];
const places=[];
D.VN.forEach(v=>places.push({id:'VN|'+v[0],name:v[0],country:'Việt Nam',cc:'VN',old:v[1],xy:XY(v[3],v[2])}));
D.world.forEach(w=>places.push({id:w[1]+'|'+w[0],name:w[1]==='HK'&&w[0]==='Hong Kong'?D.countries.HK:w[0],country:D.countries[w[1]],cc:w[1],alias:w[4]||(w[1]==='HK'?'Hong Kong':''),xy:XY(w[3],w[2])}));
// Điểm chung của một nước, dùng khi mới biết quốc gia. Vị trí chỉ là giữa nước đó.
const MID={FR:[46.6,2.4],CA:[55,-106],NO:[61.2,9.2],GB:[53,-1.5],DE:[51,10.2],US:[39.5,-98.5],KR:[36.4,127.9],CH:[46.8,8.2],AU:[-25,134],TH:[15.3,101],IT:[42.8,12.8],NZ:[-41.5,173]};
for(const c in MID)places.push({id:c+'|*',name:D.countries[c],country:'Chưa rõ thành phố',cc:c,any:true,xy:XY(MID[c][1],MID[c][0])});
places.forEach(p=>{p.n=norm(p.name);p.k=norm([p.name,p.old,p.alias,p.country].filter(Boolean).join(' '))});
const byId=new Map(places.map(p=>[p.id,p])),HP=byId.get('VN|Hải Phòng');
const sv=(t,a,txt)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(txt!=null)e.textContent=txt;return e};
const h=(t,c,txt)=>{const e=document.createElement(t);if(c)e.className=c;if(txt!=null)e.textContent=txt;return e};
const WORLD=[0,0,1080,430],VIET=[842,181,55,64];

function mount(root,opt){
 let base=opt.base||{},loading=true;let rows=[],sel=null,mode='world',view=WORLD.slice(),cls='',q='',scope='';
 root.classList.add('cm');
 root.innerHTML=`<div class="cm-head"><div><div class="cm-kicker">BẢN ĐỒ KẾT NỐI</div><h2 class="cm-title">Chúng mình <em>đang ở đâu?</em></h2><p class="cm-lead">Hai mươi năm, mỗi người một nơi. Ghim tên bạn lên bản đồ, để biết ai đang ở gần mình và cùng nối đường về Hải Phòng.</p></div><button type="button" class="cm-btn cm-main" data-a="add">Ghim nơi bạn đang sống</button></div>
<dl class="cm-stats"><div><dt>bạn trên bản đồ</dt><dd data-s="p">0</dd></div><div><dt>điểm hẹn</dt><dd data-s="c">0</dd></div><div><dt>quốc gia, vùng lãnh thổ</dt><dd data-s="n">0</dd></div></dl>
<div class="cm-grid"><div><div class="cm-tools"><button type="button" class="cm-btn" data-m="world">Thế giới</button><button type="button" class="cm-btn" data-m="vn">Việt Nam</button><select class="cm-field" aria-label="Lọc theo lớp"></select></div>
<div class="cm-wrap"><svg role="img" aria-label="Bản đồ nơi các bạn đang sống. Danh sách bên cạnh có cùng nội dung."><defs><clipPath id="cm-clip"><rect width="1080" height="430"/></clipPath></defs><g data-g="land" clip-path="url(#cm-clip)"></g><g data-g="route"></g><g data-g="dot"></g><g data-g="lab"></g></svg><div class="cm-tip" aria-hidden="true"></div><div class="cm-pop" hidden></div><div class="cm-zoom"><button type="button" data-z="in" aria-label="Phóng to">+</button><button type="button" data-z="out" aria-label="Thu nhỏ">−</button></div></div>
<div class="cm-legend"><span><i style="background:#d9292b"></i>Hải Phòng</span><span><i style="background:#176fb0"></i>Trong nước</span><span><i style="background:#8a4fa3"></i>Nước ngoài</span><span>Chấm ở sát nhau được gộp, bấm vào để tách</span></div></div>
<div class="cm-side"><div class="cm-inner"><input class="cm-field" type="search" placeholder="Tìm tên bạn hoặc nơi ở" aria-label="Tìm tên bạn hoặc nơi ở"><h3></h3><div class="cm-scroll" tabindex="0" role="region" aria-label="Danh sách nơi ở" aria-live="polite"></div><button type="button" class="cm-btn cm-back" hidden>← Tất cả các nơi</button></div></div></div>
<p class="cm-foot">Bản đồ có quần đảo Hoàng Sa và Trường Sa của Việt Nam; các đảo được vẽ lớn hơn thực tế để dễ thấy. Danh sách gồm thống kê ban đầu và những người đã ghim tên. Muốn sửa hoặc xoá thông tin của mình, nhắn Ban tổ chức. Nền bản đồ: Natural Earth. Thành phố: GeoNames.</p>`;
 const $=s=>root.querySelector(s),svg=$('svg'),wrap=$('.cm-wrap'),G=k=>$(`[data-g=${k}]`),list=$('.cm-scroll'),pop=$('.cm-pop'),tip=$('.cm-tip');
 const o=(v,t)=>{const e=h('option','',t);e.value=v;return e};
 $('select').append(o('','Tất cả các lớp'),...opt.classes.map(c=>o(c,'Lớp '+c)),o('-','Chưa ghi lớp'));
 G('land').append(sv('path',{class:'cm-land',d:D.land}),sv('path',{class:'cm-vn',d:D.vn}));

 // ---- khung nhìn
 const size=()=>[wrap.clientWidth||900,wrap.clientHeight||500],scale=()=>view[2]/size()[0];
 function fit(b){const[w,ht]=size(),r=w/ht,W=Math.max(b[2],b[3]*r);return[b[0]+b[2]/2-W/2,b[1]+b[3]/2-W/r/2,W,W/r]}
 function setView(v){const[w,ht]=size(),max=fit(WORLD)[2];let W=Math.min(max,Math.max(6,v[2])),H=W*ht/w,cx=v[0]+v[2]/2,cy=v[1]+v[3]/2;
  cx=Math.min(1080,Math.max(0,cx));cy=Math.min(430,Math.max(0,cy));view=[cx-W/2,cy-H/2,W,H];svg.setAttribute('viewBox',view.join(' '));draw()}
 function zoom(k,px,py){const[w,ht]=size();px=px??w/2;py=py??ht/2;const x=view[0]+px/w*view[2],y=view[1]+py/ht*view[3],W=Math.min(fit(WORLD)[2],Math.max(6,view[2]*k)),r=W/view[2];mode='';setView([x-(x-view[0])*r,y-(y-view[1])*r,W,view[3]*r])}
 function go(m){mode=m;setView(fit(m==='vn'?VIET:WORLD))}

 // ---- dữ liệu
 // Khi đã có danh sách tên ban đầu (id "bd-"): số ở mỗi nơi = số người có tên. Chưa có thì cộng thêm thống kê ban đầu.
 function groups(rs,withBase){const m=new Map(),at=p=>{if(!m.has(p.id))m.set(p.id,{place:p,rows:[],n:0});return m.get(p.id)};
  rs.forEach(r=>at(r.place).rows.push(r));
  if(withBase)for(const id in base)if(byId.has(id))at(byId.get(id));
  m.forEach(g=>{g.n=(withBase&&base[g.place.id]||0)+g.rows.length});
  return[...m.values()].filter(g=>g.n>0).sort((a,b)=>b.n-a.n||a.place.name.localeCompare(b.place.name,'vi'))}
 const inClass=r=>!cls||(cls==='-'?!r.class:r.class===cls);
 const starts=k=>(' '+k).includes(' '+q);// khớp từ đầu một chữ
 const named=()=>q?rows.filter(r=>inClass(r)&&norm(r.name).includes(q)).sort((a,b)=>starts(norm(b.name))-starts(norm(a.name))||a.name.localeCompare(b.name,'vi')):[];
 function shown(){const gs=groups(rows.filter(inClass),!cls);if(!q)return gs;const hit=new Set(named().map(r=>r.place.id));return gs.filter(g=>starts(g.place.k)||hit.has(g.place.id))}
 const color=c=>c.gs.length===1&&c.gs[0].place===HP?'#d9292b':c.vn?'#176fb0':'#8a4fa3';

 function labels(){
  const g=G('lab'),s=scale(),near=view[2]<150,out=[];g.replaceChildren();
  const dots=pts=>pts.forEach(p=>{const[x,y]=XY(p[0],p[1]);out.push(sv('circle',{class:'cm-isle',style:near?'':'stroke:none',cx:x,cy:y,r:near?2.6*s:Math.min(1.6*s,1.2)}))});
  dots(D.HS);dots(D.TS);
  if(near){const[x,y]=XY(112.4,14);out.push(sv('text',{class:'cm-lab cm-sea',x,y,'font-size':15*s},'Biển Đông'))}
  g.append(...out)}

 function clusters(gs){ // gộp các chấm quá sát nhau theo khoảng cách trên màn hình
  const s=scale(),out=[],R=n=>11+Math.min(9,Math.sqrt(n)*1.35);
  gs.forEach(g=>{const n=g.n,vn=g.place.cc==='VN',c=out.find(c=>c.vn===vn&&Math.hypot(c.xy[0]-g.place.xy[0],c.xy[1]-g.place.xy[1])<(R(c.n)+R(n))*s*(view[2]>400?.8:.58));
   if(c){c.n+=n;c.gs.push(g)}else out.push({xy:g.place.xy,n,vn,gs:[g]})});
  out.forEach(c=>{if(c.gs.some(g=>g.place===HP))c.xy=HP.xy;c.r=R(c.n)});return out}
 // Nhãn khi rê chuột (hoặc chạm) vào chấm: tên thành phố, đất nước và số bạn
 const full=p=>p.any||p.cc==='VN'||p.name===p.country?p.name:`${p.name}, ${p.country}`;
 function showPop(c){const[w,ht]=size(),s=scale(),x=(c.xy[0]-view[0])/s,y=(c.xy[1]-view[1])/s;pop.replaceChildren();
  c.gs.slice(0,c.gs.length>8?7:8).forEach(g=>{const d=h('div');d.append(h('b','',full(g.place)),document.createTextNode(` ${g.n} bạn`));pop.append(d)});
  if(c.gs.length>8)pop.append(h("div","",`và ${c.gs.length-7} nơi khác`));if(c.gs.length>1)pop.append(h('small','','Bấm để tách'));
  pop.hidden=false;const pw=pop.offsetWidth,ph=pop.offsetHeight;let top=y-c.r-ph-8;if(top<6)top=y+c.r+8;if(top+ph>ht-6)top=Math.max(6,ht-ph-6);
  pop.style.left=Math.min(w-pw-6,Math.max(6,x-pw/2))+'px';pop.style.top=top+'px'}
 let now=[];
 function draw(){pop.hidden=true;

  const s=scale();labels();const R=G('route'),T=G('dot');R.replaceChildren();T.replaceChildren();
  now=clusters(shown()).sort((a,b)=>(a.vn-b.vn)||a.n-b.n);now.forEach(c=>{const[x,y]=c.xy,first=c.gs.find(g=>g.place===HP)||c.gs[0];
   if(first.place!==HP){const dx=Math.abs(x-HP.xy[0]);R.append(sv('path',{class:'cm-route',d:`M${x},${y}Q${(x+HP.xy[0])/2},${Math.min(y,HP.xy[1])-dx*.18-2} ${HP.xy[0]},${HP.xy[1]}`}))}
   const g=sv('g',{class:'cm-dot'+(sel&&c.gs.some(k=>k.place.id===sel)?' is-on':''),transform:`translate(${x},${y})`});
   g.append(sv('circle',{r:c.r*s,fill:color(c)}),sv('text',{'font-size':12.5*s},c.n));
   g.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!pt.size)showPop(c)});g.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')pop.hidden=true});
   g.addEventListener('click',()=>{if(moved)return;if(c.gs.length===1||view[2]<=8){const id=c.gs[0].place.id;pick(id);const k=now.find(k=>k.gs.some(g=>g.place.id===id));if(k)showPop(k)}else{const X=c.gs.map(k=>k.place.xy[0]),Y=c.gs.map(k=>k.place.xy[1]),w=Math.max(...X)-Math.min(...X),d=Math.max(...Y)-Math.min(...Y),p=Math.max(w,d)*.35+1.5;mode='';const f=fit([Math.min(...X)-p,Math.min(...Y)-p,w+2*p,d+2*p]);setView(f[2]<view[2]*.9?f:[c.xy[0]-view[2]/4,c.xy[1]-view[3]/4,view[2]/2,view[3]/2])}});
   T.append(g)});
  root.querySelectorAll('[data-m]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===mode))}

 function side(){
  const all=groups(rows,true);$('[data-s=p]').textContent=all.reduce((a,g)=>a+g.n,0);$('[data-s=c]').textContent=all.length;$('[data-s=n]').textContent=new Set(all.map(g=>g.place.cc)).size;
  const rs=named(),gs=shown(),H=$('.cm-side h3');list.replaceChildren();$('.cm-back').hidden=!sel;
  const person=(r,where)=>{const d=h('div','cm-row'),i=h('div');i.append(h('b','',r.name));const t=[r.class&&'Lớp '+r.class,where&&(r.place.name===r.place.country?r.place.name:r.place.name+', '+r.place.country)].filter(Boolean).join(' · ');if(t)i.append(h('small','',t));d.append(i);return d};
  if(sel){const p=byId.get(sel),g=gs.find(g=>g.place.id===sel);H.textContent=p.name+(p.cc==='VN'||p.any||p.name===p.country?'':', '+p.country);
   if(g){list.append(h('p','cm-empty',`${g.n} bạn${p.any?', chưa rõ thành phố':' đang ở đây'}.`+(g.rows.length?g.rows.length<g.n?` ${g.rows.length} bạn đã ghim tên:`:'':' Chưa ai ghim tên, bạn mở đầu nhé.')));g.rows.forEach(r=>list.append(person(r)))}else list.append(h('p','cm-empty','Không có ai ở đây theo bộ lọc đang chọn.'));return}
  if(!all.length){H.textContent='Chưa có ai ghim';list.append(h('p','cm-empty','Bạn ghim đầu tiên nhé, để những người bạn khác tìm thấy mình.'));return}
  const placeRow=g=>{const b=h('button','cm-row'),i=h('div');b.type='button';i.append(h('b','',g.place.name),h('small','',g.place.id==='VN|Vũng Tàu'?'Nay thuộc TP. Hồ Chí Minh':g.place.country===g.place.name?'Thành phố':g.place.country));b.append(i,h('span','cm-num',g.n+' bạn'));b.onclick=()=>pick(g.place.id,true);list.append(b)};
  if(q&&loading)list.append(h('p','cm-empty','Đang tải danh sách tên, bạn chờ chút nhé.'));
  if(rs.length){const at=gs.filter(g=>starts(g.place.k)).slice(0,5);H.textContent=`${rs.length} bạn`+(at.length?`, ${at.length} nơi`:'');at.forEach(placeRow);rs.slice(0,300).forEach(r=>{const b=h('button','cm-row');b.type='button';b.append(...person(r,true).childNodes);b.onclick=()=>pick(r.place.id,true);list.append(b)});return}
  H.textContent='Những điểm hẹn';if(!gs.length&&!(q&&loading))list.append(h('p','cm-empty',cls&&!q?'Chưa có bạn nào của lớp này ghim tên.':'Chưa tìm thấy. Thử bỏ bớt bộ lọc.'));
  gs.forEach(placeRow)}
 function pick(id,fly){sel=id;if(fly){const p=byId.get(id);mode='';const w=p.cc==='VN'?26:70;setView(fit([p.xy[0]-w/2,p.xy[1]-w/4,w,w/2]))}else draw();side();list.scrollTop=0}

 root.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>go(b.dataset.m));
 $('[data-z=in]').onclick=()=>zoom(.6);$('[data-z=out]').onclick=()=>zoom(1.65);
 $('select').onchange=e=>{cls=e.target.value;draw();side()};
 $('input[type=search]').oninput=e=>{q=norm(e.target.value);sel=null;draw();side()};
 $('.cm-back').onclick=()=>{sel=null;draw();side()};

 // ---- kéo, chụm. Một ngón vuốt dọc vẫn cuộn trang; lăn chuột chỉ phóng khi giữ Ctrl/Cmd.
 let tipT,moved=false,dist=0;const pt=new Map();
 const hint=t=>{tip.textContent=t;tip.classList.add('is-on');clearTimeout(tipT);tipT=setTimeout(()=>tip.classList.remove('is-on'),1300)};
 wrap.addEventListener('wheel',e=>{if(!e.ctrlKey&&!e.metaKey){hint(/Mac/.test(navigator.platform)?'Giữ ⌘ và cuộn để phóng to':'Giữ Ctrl và cuộn để phóng to');return}e.preventDefault();const b=wrap.getBoundingClientRect();zoom(Math.exp(Math.max(-60,Math.min(60,e.deltaY))*.006),e.clientX-b.left,e.clientY-b.top)},{passive:false});
 svg.addEventListener('pointerdown',e=>{if(!pt.size){moved=false;dist=0}pt.set(e.pointerId,[e.clientX,e.clientY])});
 addEventListener('pointermove',e=>{const a=pt.get(e.pointerId);if(!a)return;const before=[...pt.values()].map(p=>p.slice()),dx=e.clientX-a[0],dy=e.clientY-a[1];
  if(pt.size===1){dist+=Math.hypot(dx,dy);if(dist<6&&!moved){a[0]=e.clientX;a[1]=e.clientY;return}moved=true;wrap.classList.add('is-drag')}
  a[0]=e.clientX;a[1]=e.clientY;const s=scale();
  if(pt.size===2){moved=true;const n=[...pt.values()],d=p=>Math.hypot(p[0][0]-p[1][0],p[0][1]-p[1][1]),b=wrap.getBoundingClientRect(),mid=p=>[(p[0][0]+p[1][0])/2,(p[0][1]+p[1][1])/2],m0=mid(before),m=mid(n);view=[view[0]-(m[0]-m0[0])*s,view[1]-(m[1]-m0[1])*s,view[2],view[3]];zoom(d(before)/Math.max(1,d(n)),m[0]-b.left,m[1]-b.top)}
  else{mode='';setView([view[0]-dx*s,view[1]-dy*s,view[2],view[3]])}});
 const up=e=>{pt.delete(e.pointerId);if(!pt.size)wrap.classList.remove('is-drag')};addEventListener('pointerup',up);addEventListener('pointercancel',up);
 wrap.addEventListener('touchmove',e=>{if(e.touches.length>1)e.preventDefault()},{passive:false});
 new ResizeObserver(()=>{if(mode)go(mode);else setView(view)}).observe(wrap);

 // ---- hộp ghim
 const dlg=h('dialog','cm-dialog');dlg.setAttribute('aria-label','Ghim nơi bạn đang sống');
 dlg.innerHTML=`<button type="button" class="cm-x" aria-label="Đóng">×</button><h3>Ghim nơi bạn đang sống</h3><p>Tên và nơi ở sẽ hiện ngay trên bản đồ, ai vào web cũng xem được. Chỉ cần tỉnh hoặc thành phố, đừng ghi địa chỉ nhà.</p>
<form novalidate><label class="cm-l" for="cm-name">Tên của bạn</label><input class="cm-field" id="cm-name" maxlength="80" autocomplete="name">
<label class="cm-l" for="cm-country">Quốc gia</label><select class="cm-field" id="cm-country"></select>
<label class="cm-l" for="cm-place">Tỉnh hoặc thành phố</label><select class="cm-field" id="cm-place"></select><div class="cm-note" hidden>Không thấy nơi của bạn? Chọn thành phố lớn gần nhất nhé.</div>
<label class="cm-l" for="cm-class">Lớp (không bắt buộc)</label><select class="cm-field" id="cm-class"></select>
<label class="cm-check"><input type="checkbox" id="cm-ok"><span>Tôi ghim cho chính mình và đồng ý hiện công khai tên, nơi ở, lớp (nếu có).</span></label>
<div class="cm-err" role="alert"></div><button class="cm-btn cm-main">Ghim lên bản đồ</button></form>`;
 document.body.append(dlg);
 const f=s=>dlg.querySelector(s),pc=f('#cm-country'),pi=f('#cm-place'),err=f('.cm-err');
 f('#cm-class').append(o('','Không ghi lớp'),...opt.classes.map(c=>o(c,c)));
 const vi=(a,b)=>a.localeCompare(b,'vi'),by=new Map();places.filter(p=>!p.any).forEach(p=>by.has(p.cc)?by.get(p.cc).push(p):by.set(p.cc,[p]));
 pc.append(o('VN','Việt Nam'),...[...by.keys()].filter(c=>c!=='VN').map(c=>[c,D.countries[c]]).sort((a,b)=>vi(a[1],b[1])).map(c=>o(...c)));
 const label=p=>p.id==='VN|Vũng Tàu'?'Vũng Tàu (nay thuộc TP. Hồ Chí Minh)':p.cc==='VN'&&p.old?`${p.name} (gồm ${p.old})`:p.alias&&p.alias!==p.name?`${p.name} (${p.alias})`:p.name;
 function fillPlaces(){const a=by.get(pc.value).slice().sort((a,b)=>vi(a.name,b.name));pi.replaceChildren(o('',pc.value==='VN'?'Chọn tỉnh hoặc thành phố':'Chọn thành phố'),...a.map(p=>o(p.id,label(p))));if(a.length===1)pi.value=a[0].id;f('.cm-note').hidden=pc.value==='VN'||a.length===1}
 pc.onchange=()=>{fillPlaces();err.textContent=''};pi.onchange=()=>{err.textContent=''};fillPlaces();
 $('[data-a=add]').onclick=()=>{err.textContent='';dlg.showModal()};
 f('.cm-x').onclick=()=>dlg.close();
 // Không để hàm này trả về false: trình duyệt sẽ hiểu là chặn cú bấm và các ô bên trong không nhận được.
 let downOut=false;dlg.addEventListener('pointerdown',e=>{downOut=e.target===dlg});dlg.onclick=e=>{if(e.target===dlg&&downOut){const b=dlg.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dlg.close()}};
 const stop=(m,el)=>{err.textContent=m;el.focus()};
 f('form').onsubmit=async e=>{e.preventDefault();const name=f('#cm-name').value.replace(/\s+/g,' ').trim();
  if(name.length<2)return stop('Bạn điền tên giúp nhé.',f('#cm-name'));
  const chosen=byId.get(pi.value);if(!chosen)return stop('Bạn chọn tỉnh hoặc thành phố nhé.',pi);
  if(!f('#cm-ok').checked)return stop('Bạn cần đồng ý hiện công khai trước khi ghim.',f('#cm-ok'));
  const rec={name,class:f('#cm-class').value,place_id:chosen.id,place:full(chosen)};
  const had=same(rec),twin=!rec.class&&rows.find(r=>r.class&&norm(r.name)===norm(name));
  if(twin)return stop(`Đã có ${twin.name} lớp ${twin.class} ở ${twin.place.name}. Bạn chọn lớp của mình để không bị nhầm nhé.`,f('#cm-class'));
  if(had&&had.place===chosen)return stop(`${had.name}${had.class?' (lớp '+had.class+')':''} đã có trên bản đồ ở ${chosen.name} rồi.`,f('#cm-name'));
  const b=f('form .cm-main');b.disabled=true;b.textContent='Đang ghim…';
  try{const s=await opt.save(rec);add([s||rec]);f('form').reset();fillPlaces();const p=chosen;dlg.close();cls=q='';$('select').value='';$('input[type=search]').value='';pick(p.id,true);wrap.scrollIntoView({block:'center'});toast(had?`Đã chuyển ${name} từ ${had.place.name} sang ${p.name}.`:`Đã ghim ${name} ở ${p.name}. Bản đồ hiện có ${$('[data-s=p]').textContent} bạn.`)}
  catch(x){err.textContent=x.message||'Chưa ghim được. Bạn thử lại nhé.'}finally{b.disabled=false;b.textContent='Ghim lên bản đồ'}};
 function toast(t){const d=h('div','cm-toast',t);d.setAttribute('role','status');document.body.append(d);setTimeout(()=>d.remove(),4500)}
 // Cùng tên và cùng lớp là một người: lượt ghim sau thay lượt trước. Khác lớp thì là hai người.
 function same(r){return rows.find(k=>norm(k.name)===norm(r.name)&&(k.class||'')===(r.class||''))}
 const add=a=>a.forEach(r=>{const place=byId.get(r.place_id);if(!place||!r.name||(r.id&&rows.some(k=>k.id===r.id)))return;const old=same(r);if(old)rows.splice(rows.indexOf(old),1);rows.push({...r,place})});
 async function reload(){try{const a=await opt.load(),seen=new Set(a.map(r=>r.id)),mine=rows.filter(r=>r.id&&!seen.has(r.id));rows=[];const first=a.filter(r=>/^bd-/.test(r.id));if(first.length)base={};add([...first,...a.filter(r=>!/^bd-/.test(r.id)),...mine])}catch{hint('Chưa tải được danh sách')}loading=false;draw();side()}
 go(size()[0]<600?'vn':'world');side();reload();
 return{reload,places};
}
return{mount};
})();
