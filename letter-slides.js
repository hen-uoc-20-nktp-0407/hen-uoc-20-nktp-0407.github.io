/* Section 05 only: paginated letter cards, four columns at desktop width. */
function letterSlideLayout(count,columns){const rows=count>20?2:1,perPage=columns*rows;return {rows,columns,perPage,pages:Math.max(1,Math.ceil(count/perPage))}}
let letterSlidePage=0,letterSlideData=[],letterSlideSignature='';
const letterSamples=[
 {name:'Trích đoạn minh họa',class:'',age:18,year:2007,text:'“Cứ mơ đi, cứ yêu những ngày đang có. Mai này, điều khiến mình nhớ nhất có lẽ chẳng phải một điểm số, mà là người ngồi bên cạnh…”',sample:true},
 {name:'Trích đoạn minh họa',class:'',age:38,year:2027,text:'“Cảm ơn vì đã đi một hành trình thật xa. Mong mình vẫn giữ được ánh mắt trong veo, vẫn có một nơi để trở về và gọi nhau bằng tên cũ.”',sample:true}
];
function letterColumns(){return matchMedia('(max-width:1050px)').matches?2:4}
function renderLetterSlides(records){
 const next=records.length?records.flatMap(r=>[{name:r.payload.name,class:r.payload.class,age:18,year:2007,text:r.payload.letter18,created_at:r.created_at},{name:r.payload.name,class:r.payload.class,age:38,year:2027,text:r.payload.letter38,created_at:r.created_at}]):letterSamples;
 const signature=JSON.stringify(next);if(signature===letterSlideSignature)return;
 letterSlideSignature=signature;letterSlideData=next;paintLetterSlides();
}
function paintLetterSlides(){
 const frame=document.getElementById('letterWall');if(!frame)return;
 const l=letterSlideLayout(letterSlideData.length,letterColumns());
 letterSlidePage=Math.min(letterSlidePage,l.pages-1);
 const start=letterSlidePage*l.perPage,visible=letterSlideData.slice(start,start+l.perPage);
 frame.style.setProperty('--letter-rows',l.rows);frame.dataset.rows=String(l.rows);
 const pairGroups=[];for(let i=0;i<visible.length;i+=2){const pair=visible.slice(i,i+2);pairGroups.push(`<div class="letter-slide-pair" role="group" aria-label="Hai lá thư của ${esc(pair[0].name)}">${pair.map((letter,j)=>{const i=pairGroups.length*2+j;return `<button type="button" class="letter-slide-card" data-letter-index="${start+i}" aria-label="Đọc lá thư gửi tuổi ${letter.age} của ${esc(letter.name)}"><span class="letter-slide-year">${letter.year}</span><span class="eyebrow">${letter.age===18?'LÁ THƯ THỨ NHẤT':'LÁ THƯ THỨ HAI'}</span><h3>Gửi tôi tuổi ${letter.age}</h3><span class="letter-slide-author">${esc(letter.name)}${letter.class?' · '+esc(letter.class):''}</span><span class="letter-slide-excerpt">${esc(letter.text)}</span><span class="letter-slide-read">Đọc trọn lá thư ↗</span><span class="letter-slide-flower" aria-hidden="true"></span></button>`}).join('')}<span class="letter-pair-emblem" role="img" aria-label="20 năm hội khóa — hai lá thư của cùng một người"><span class="letter-emblem-flower" aria-hidden="true"></span><b>20</b><small>NĂM</small></span></div>`)}
 frame.innerHTML=pairGroups.join('');
 const prev=document.getElementById('letterPrev'),next=document.getElementById('letterNext');prev.disabled=letterSlidePage===0;next.disabled=letterSlidePage>=l.pages-1;
 document.getElementById('letterPageStatus').textContent=`${letterSlidePage+1} / ${l.pages}`;
 document.getElementById('letterCount').textContent=letterSlideData[0]?.sample?'Hai lá thư minh họa · Bấm vào thư để đọc':`${letterSlideData.length} lá thư · ${l.rows} hàng · Bấm vào thư để đọc`;
}
function moveLetterSlide(delta){const l=letterSlideLayout(letterSlideData.length,letterColumns());letterSlidePage=Math.max(0,Math.min(l.pages-1,letterSlidePage+delta));paintLetterSlides()}
function openLetterSlide(i){const letter=letterSlideData[i];if(!letter)return;modal(`<div class="eyebrow">HAI LÁ THƯ, MỘT HÀNH TRÌNH · ${letter.year}</div><h2>Gửi tôi tuổi ${letter.age}</h2><p class="letter-full-author">${esc(letter.name)}${letter.class?' · Lớp '+esc(letter.class):''}</p><div class="letter-full-text">${esc(letter.text)}</div><span class="letter-full-flower" aria-hidden="true"></span>`)}
document.getElementById('letterPrev').onclick=()=>moveLetterSlide(-1);document.getElementById('letterNext').onclick=()=>moveLetterSlide(1);
document.getElementById('letterWall').onclick=e=>{const card=e.target.closest('[data-letter-index]');if(card)openLetterSlide(Number(card.dataset.letterIndex))};
document.getElementById('letterCarousel').addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();moveLetterSlide(-1)}if(e.key==='ArrowRight'){e.preventDefault();moveLetterSlide(1)}});
let letterTouchX=null;document.getElementById('letterWall').addEventListener('touchstart',e=>{letterTouchX=e.changedTouches[0].clientX},{passive:true});document.getElementById('letterWall').addEventListener('touchend',e=>{if(letterTouchX!==null){const distance=e.changedTouches[0].clientX-letterTouchX;if(Math.abs(distance)>65)moveLetterSlide(distance<0?1:-1)}letterTouchX=null},{passive:true});
let previousLetterColumns=letterColumns();window.addEventListener('resize',()=>{const c=letterColumns();if(c!==previousLetterColumns){const firstIndex=letterSlidePage*letterSlideLayout(letterSlideData.length,previousLetterColumns).perPage;previousLetterColumns=c;letterSlidePage=Math.floor(firstIndex/letterSlideLayout(letterSlideData.length,c).perPage);paintLetterSlides()}});
renderLetterSlides([]);
