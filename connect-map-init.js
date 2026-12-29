// Nối bản đồ kết nối với Google Sheet (tab BanDo). Danh sách chỉ tải một lần, khi người xem cuộn tới gần bản đồ.
(()=>{
  const root=document.getElementById('ban-do');if(!root||!window.HU20Map)return;
  const near=new Promise(done=>{const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){io.disconnect();done()}},{rootMargin:'600px'});io.observe(root)});
  HU20Map.mount(root,{classes,base:HU20MapBase,
    load:async()=>{await near;return HU20Sheets.pins()},
    save:pin=>HU20Sheets.submitPin(pin)});
})();
