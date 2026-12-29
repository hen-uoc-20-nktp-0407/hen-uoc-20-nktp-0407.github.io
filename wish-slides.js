/* Section 04: manual slideshow of approved messages. */
let wishSlideItems=[],wishSlidePage=0,wishSlideSignature='';
function wishSlideColumns(){return matchMedia('(max-width:700px)').matches?1:matchMedia('(max-width:1050px)').matches?2:3}
function renderWishSlides(rows){const signature=JSON.stringify(rows);if(signature===wishSlideSignature)return;wishSlideSignature=signature;wishSlideItems=rows;paintWishSlides()}
function paintWishSlides(){
 const count=wishSlideColumns(),pages=Math.max(1,Math.ceil(wishSlideItems.length/count));wishSlidePage=Math.min(wishSlidePage,pages-1);
 const current=wishSlideItems.slice(wishSlidePage*count,(wishSlidePage+1)*count);
 document.getElementById('wishWall').innerHTML=current.length?current.map(r=>`<article class="wish"><span>“</span><p>${esc(r.payload.message)}</p><small>${esc(r.payload.name)}${r.payload.class?' · '+esc(r.payload.class):''}${r.created_at?' · '+new Date(r.created_at).toLocaleDateString('vi-VN'):''}</small></article>`).join(''):'<p class="empty">Chưa có lời nhắn đã duyệt. Hãy gửi lời nhắn đầu tiên.</p>';
 document.getElementById('wishPrev').disabled=wishSlidePage===0;document.getElementById('wishNext').disabled=wishSlidePage>=pages-1;
 document.getElementById('wishPageStatus').textContent=`${wishSlidePage+1} / ${pages}`;
}
function moveWishSlide(delta){const pages=Math.max(1,Math.ceil(wishSlideItems.length/wishSlideColumns()));wishSlidePage=Math.max(0,Math.min(pages-1,wishSlidePage+delta));paintWishSlides()}
document.getElementById('wishPrev').onclick=()=>moveWishSlide(-1);document.getElementById('wishNext').onclick=()=>moveWishSlide(1);
document.getElementById('wishCarousel').addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();moveWishSlide(-1)}if(e.key==='ArrowRight'){e.preventDefault();moveWishSlide(1)}});
let wishTouchStart=null;document.getElementById('wishWall').addEventListener('touchstart',e=>{wishTouchStart=e.changedTouches[0].clientX},{passive:true});document.getElementById('wishWall').addEventListener('touchend',e=>{if(wishTouchStart!==null){const dx=e.changedTouches[0].clientX-wishTouchStart;if(Math.abs(dx)>65)moveWishSlide(dx<0?1:-1)}wishTouchStart=null},{passive:true});
let oldWishColumns=wishSlideColumns();window.addEventListener('resize',()=>{const cols=wishSlideColumns();if(cols!==oldWishColumns){const first=wishSlidePage*oldWishColumns;oldWishColumns=cols;wishSlidePage=Math.floor(first/cols);paintWishSlides()}});
// Preserve clearly labelled samples until the first approved-data response arrives.
renderWishSlides(wishes.map(message=>({payload:{name:'Nội dung minh họa',message}})));
