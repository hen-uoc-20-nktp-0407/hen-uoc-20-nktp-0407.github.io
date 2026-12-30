/* Google Sheets transport. No secret or Google account token is shipped to the browser. */
window.HU20Sheets=(()=>{
  const endpoint='https://script.google.com/macros/s/AKfycbw-8Vy_l0yXaCObmZiI34ulgSotyithTJfna_9DDVmPYyraaI8NPkOc3InkeC5z_4o60A/exec';
  const cache=new Map(),inflight=new Map(),pendingIds=new Map();
  const types={wish:'wish',letter:'letter',friend_thread:'thread',friend_comment:'comment',promise:'promise',map:'map'};
  let healthPromise=null;
  function uuid(){if(typeof crypto.randomUUID==='function')return crypto.randomUUID();const b=new Uint8Array(16);crypto.getRandomValues(b);b[6]=(b[6]&15)|64;b[8]=(b[8]&63)|128;const h=[...b].map(x=>x.toString(16).padStart(2,'0')).join('');return `${h.slice(0,8)}-${h.slice(8,12)}-${h.slice(12,16)}-${h.slice(16,20)}-${h.slice(20)}`}
  async function request(params,body){
    const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),35000);
    try{
      const url=new URL(endpoint);for(const [k,v]of Object.entries(params||{}))url.searchParams.set(k,String(v));
      const r=await fetch(url.href,{method:body?'POST':'GET',mode:'cors',credentials:'omit',redirect:'follow',cache:'no-store',signal:controller.signal,...(body?{headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify(body)}:{})});
      if(!r.ok)throw Error('Không thể kết nối hệ thống nhận bài. Vui lòng thử lại.');
      let d;try{d=await r.json()}catch{throw Error('API chưa trả dữ liệu hợp lệ. Vui lòng liên hệ BTC.')}
      if(d.ok!==true)throw Error(d.error||'Chưa thể xử lý yêu cầu. Vui lòng thử lại.');return d;
    }catch(e){if(e.name==='AbortError')throw Error('Chưa nhận được xác nhận lưu. Vui lòng bấm gửi lại với nội dung giữ nguyên để tránh trùng bài.');if(e instanceof TypeError)throw Error('Không thể kết nối. Kiểm tra mạng rồi thử lại; nội dung chưa được xác nhận đã lưu.');throw e}finally{clearTimeout(timer)}
  }
  function health(){if(!healthPromise)healthPromise=request({action:'health'}).then(d=>{if(d.storage!=='ready')throw Error('Kết nối Sheet chưa sẵn sàng.');return d}).catch(e=>{healthPromise=null;throw e});return healthPromise}
  async function list(type,topicId){
    const key=type+':'+(topicId||'');const hit=cache.get(key);if(hit&&Date.now()-hit.time<20000)return hit.data;
    if(inflight.has(key))return inflight.get(key);
    const operation=(async()=>{let offset=0,all=[];for(let page=0;page<100;page++){
      const d=await request({action:'list',type,offset,limit:100,...(topicId?{topic_id:topicId}:{})});
      if(!Array.isArray(d.items))throw Error('Danh sách trả về không hợp lệ.');all.push(...d.items);
      if(d.next_offset===null||d.next_offset===undefined){cache.set(key,{time:Date.now(),data:all});return all}
      if(!Number.isInteger(d.next_offset)||d.next_offset<=offset)throw Error('Không thể tải trang dữ liệu tiếp theo.');offset=d.next_offset;
    }throw Error('Danh sách quá dài. Vui lòng liên hệ BTC.');})();
    inflight.set(key,operation);try{return await operation}finally{inflight.delete(key)}
  }
  function asRow(r,type){const {id,created_at,...payload}=r;if(type==='friend_comment'){payload.parent_id=payload.topic_id;delete payload.topic_id}return {id,created_at,type,payload}}
  async function submit(record){
    const type=types[record.type];if(!type)throw Error('Mục này không nhận dữ liệu qua Google Sheets.');
    const p=record.payload||{};const body={action:'submit',type,name:p.name||'',consent:record.consent===true,website:''};
    if(type!=='comment')body.class=p.class||'';
    if(type==='map'){body.place=p.place;body.place_id=p.place_id}
  else if(type==='letter'){body.letter18=p.letter18;body.letter38=p.letter38}else body.message=p.message;
    if(type==='thread')body.title=p.title;
    if(type==='comment')body.topic_id=p.parent_id;
    const signature=JSON.stringify(body);let id=pendingIds.get(signature);if(!id){id=uuid();pendingIds.set(signature,id)}body.request_id=id;
    const d=await request({},body);
    if(d.id!==id||!['pending','approved','received'].includes(d.status))throw Error('Chưa xác nhận được mã bài đã lưu. Vui lòng thử lại với nội dung giữ nguyên.');
    pendingIds.delete(signature);return d;
  }
  async function api(path,options={}){
    if(path.startsWith('/rest/v1/settings'))return [];
    if(!path.startsWith('/rest/v1/submissions'))throw Error('Chức năng này không dùng Google Sheets.');
    if(options.method==='POST')return submit(JSON.parse(options.body));
    const q=new URL(path,'https://site.invalid').searchParams;const filter=q.get('type')||'';
    if(filter==='eq.photo')return [];
    if(filter.startsWith('in.'))return (await list('thread')).map(r=>asRow(r,'friend_thread'));
    const [wishes,letters]=await Promise.all([list('wish'),list('letter')]);
    return [...wishes.map(r=>asRow(r,'wish')),...letters.map(r=>asRow(r,'letter'))].sort((a,b)=>String(b.created_at).localeCompare(String(a.created_at)));
  }
  async function comments(id){return (await list('comment',id)).map(r=>asRow(r,'friend_comment'))}
  async function promises(){return (await list('promise')).map(r=>({id:r.id,created_at:r.created_at,type:'wish',payload:{name:r.name,class:r.class||'',message:'[CÂY HẸN ƯỚC]\n'+r.message}}))}
 async function submitPromise(p){const d=await submit({type:'promise',payload:p,consent:p.consent===true});cache.delete('promise:');inflight.delete('promise:');return {id:d.id,created_at:d.created_at||new Date().toISOString(),type:'wish',payload:{name:p.name,class:p.class||'',message:'[CÂY HẸN ƯỚC]\n'+p.message}}}
 // Danh sách bản đồ dài hơn một trang nên tải 3 trang cùng lúc cho nhanh.
 async function pins(){const get=offset=>request({action:'list',type:'map',offset,limit:100});const all=[];
  for(let start=0;start<10000;start+=300){const pages=await Promise.all([start,start+100,start+200].map(get));pages.forEach(p=>all.push(...p.items));if(pages.some(p=>p.next_offset==null))return all}return all}
 async function submitPin(p){const d=await submit({type:'map',payload:p,consent:true});cache.delete('map:');inflight.delete('map:');return {...p,id:d.id}}
 return {api,health,comments,promises,submitPromise,pins,submitPin};
})();
