const reunionPhotos = [{"url": "assets/reunion-cohort.jpg", "label": "Niên khóa 2004–2007", "className": ""}, {"url": "assets/reunion-hoa-01.jpg", "label": "Lớp Hóa", "className": "Lớp Hóa"}, {"url": "assets/Lop-Ly.jpg", "label": "Lớp Lý", "className": "Lớp Lý"}, {"url": "assets/Lop-Nga.jpg", "label": "Lớp Nga", "className": "Lớp Nga"}, {"url": "assets/Lop-Phap-01.jpg", "label": "Lớp Pháp", "className": "Lớp Pháp"}, {"url": "assets/Lop-Phap-02.jpg", "label": "Lớp Pháp", "className": "Lớp Pháp"}, {"url": "assets/Lop-Phap-03.jpg", "label": "Lớp Pháp", "className": "Lớp Pháp"}, {"url": "assets/Lop-Song-ngu-01.jpg", "label": "Lớp Song ngữ", "className": "Lớp Song ngữ"}, {"url": "assets/Lop-Song-ngu-02.jpg", "label": "Lớp Song ngữ", "className": "Lớp Song ngữ"}, {"url": "assets/Lop-Tin-01.jpg", "label": "Lớp Tin", "className": "Lớp Tin"}, {"url": "assets/Lop-Tin-02.jpg", "label": "Lớp Tin", "className": "Lớp Tin"}, {"url": "assets/Lop-Toan.jpg", "label": "Lớp Toán", "className": "Lớp Toán"}, {"url": "assets/Lop-Trung.jpg", "label": "Lớp Trung", "className": "Lớp Trung"}, {"url": "assets/Lop-Tu-Nhien-1-01.jpg", "label": "Lớp Tự Nhiên 1", "className": "Lớp Tự Nhiên 1"}, {"url": "assets/Lop-Tu-Nhien-1-02.jpg", "label": "Lớp Tự Nhiên 1", "className": "Lớp Tự Nhiên 1"}, {"url": "assets/Lop-Van.jpg", "label": "Lớp Văn", "className": "Lớp Văn"}, {"url": "assets/Lop-Xa-hoi.jpg", "label": "Lớp Xã hội", "className": "Lớp Xã hội"}, {"url": "assets/reunion-hoa-02.jpg", "label": "Lớp Hóa", "className": "Lớp Hóa"}, {"url": "assets/reunion-hoa-03.jpg", "label": "Lớp Hóa", "className": "Lớp Hóa"}, {"url": "assets/reunion-ly-02.jpg", "label": "Lớp Lý", "className": "Lớp Lý"}, {"url": "assets/reunion-toan-02.jpg", "label": "Lớp Toán", "className": "Lớp Toán"}, {"url": "assets/reunion-more-01.jpg", "label": "Lớp Nga", "className": "Lớp Nga"}, {"url": "assets/reunion-more-02.jpg", "label": "Lớp Nga", "className": "Lớp Nga"}, {"url": "assets/reunion-more-03.jpg", "label": "Lớp Song ngữ", "className": "Lớp Song ngữ"}, {"url": "assets/reunion-more-04.jpg", "label": "Lớp Trung", "className": "Lớp Trung"}, {"url": "assets/reunion-more-05.jpg", "label": "Lớp Trung", "className": "Lớp Trung"}, {"url": "assets/reunion-more-06.jpg", "label": "Lớp Văn", "className": "Lớp Văn"}, {"url": "assets/reunion-more-07.jpg", "label": "Lớp Xã hội", "className": "Lớp Xã hội"}, {"url": "assets/reunion-more-08.jpg", "label": "Lớp Xã hội", "className": "Lớp Xã hội"}];


document.querySelector('#reunionCohort').innerHTML = `<div class="reunion-cohort-bleed"><div class="reunion-cohort-haze" aria-hidden="true"></div><button type="button" class="reunion-cohort-photo" data-reunion="0" aria-label="Xem ảnh chung niên khóa 2004–2007"><img src="${reunionPhotos[0].url}" alt="Niên khóa 2004–2007 trong ngày trở về" loading="lazy"></button></div>`;
// A continuous silhouette keeps the dates readable beneath the scattered photographs.
const collageDigits = [
 {path:'M110 50 C30 50 30 120 30 220 C30 320 30 390 110 390 C190 390 190 320 190 220 C190 120 190 50 110 50Z',points:[[110,40],[180,100],[195,200],[180,300],[150,390],[70,390],[30,300],[25,200],[40,100]]},
 {path:'M155 50 L25 255 L195 255 M155 50 L155 390',points:[[155,50],[105,130],[155,190],[25,255],[100,255],[195,255],[155,330],[155,390]]},
 {path:'M20 220 L95 220',points:[]},
 {path:'M110 55 C35 55 35 125 35 220 C35 315 35 385 110 385 C185 385 185 315 185 220 C185 125 185 55 110 55Z',points:[[95,55],[160,83],[183,170],[180,270],[148,365],[70,378],[34,300],[33,200],[40,108]]},
 {path:'M25 55 L195 55 L75 385',points:[[30,55],[110,55],[190,55],[160,145],[130,225],[100,305],[75,385]]}
];
const reunionPhotoOrder = [21, 1, 2, 22, 3, 4, 5, 6, 11, 23, 7, 8, 9, 24, 10, 12, 13, 25, 14, 15, 26, 16, 17, 18, 19, 20, 27, 2, 4, 28, 7, 10, 15];
let photoCursor=0;
document.querySelector('#reunionYears').innerHTML=collageDigits.map((digit,d)=>d===2 ? '<div class="reunion-collage-digit reunion-collage-dash"><img class="reunion-divider-flower" src="assets/flamboyant-flower.png" alt="Hoa phượng đỏ"></div>' : `<div class="reunion-collage-digit ${d<2?'reunion-clear-digit':''} ${d===2?'reunion-collage-dash':''}"><svg viewBox="0 0 220 440" preserveAspectRatio="none" aria-hidden="true"><path d="${digit.path}"/></svg>${digit.points.map(([x,y],i)=>{const index=reunionPhotoOrder[photoCursor++ % reunionPhotoOrder.length];return `<button class="reunion-collage-photo" type="button" data-reunion="${index}" aria-label="Xem ảnh ${esc(reunionPhotos[index].label)}" style="--x:${x/2.2}%;--y:${y/4.4}%;--angle:${((i*17+d*11)%25)-12}deg"><img src="${reunionPhotos[index].url}" alt="${esc(reunionPhotos[index].label)}" loading="lazy"></button><span class="reunion-petal" aria-hidden="true" style="left:${(x+22)/2.2}%;top:${(y+32)/4.4}%;transform:rotate(${i*43}deg)"></span>`}).join('')}</div>`).join('');

function openReunion(index) {
  let current = index;
  let zoom = 1;
  modal(`<div class="reunion-viewer"><h2 id="reunionTitle"></h2><div class="reunion-viewport" tabindex="0" aria-label="Ảnh phóng to"><div id="reunionFull" class="reunion-full"></div></div><div class="reunion-tools"><button type="button" id="reunionPrev" aria-label="Ảnh trước">←</button><span id="reunionPosition" aria-live="polite"></span><button type="button" id="reunionNext" aria-label="Ảnh tiếp">→</button><button type="button" id="reunionZoomOut" aria-label="Thu nhỏ">−</button><button type="button" id="reunionZoomReset">100%</button><button type="button" id="reunionZoomIn" aria-label="Phóng to">+</button><button type="button" id="reunionDownload">Tải ảnh ↓</button></div></div>`);
  const dialog = document.querySelector('#modal');
  dialog.classList.add('reunion-dialog');
  const full = document.querySelector('#reunionFull');
  const viewport = document.querySelector('.reunion-viewport');
  function setZoom(value) {
    zoom = Math.max(1, Math.min(4, value));
    full.style.width = `${zoom * 100}%`;
    full.style.setProperty("--reunion-zoom", zoom);
    document.querySelector('#reunionZoomReset').textContent = `${Math.round(zoom * 100)}%`;
  }
  function show() {
    const photo = reunionPhotos[current];
    document.querySelector('#reunionTitle').textContent = photo.label;
    full.innerHTML = `<img src="${photo.url}" alt="${esc(photo.label)}">`;
    document.querySelector('#reunionPosition').textContent = `${current + 1} / ${reunionPhotos.length}`;
    document.querySelector('#reunionPrev').disabled = current === 0;
    document.querySelector('#reunionNext').disabled = current === reunionPhotos.length - 1;
    setZoom(1);
    viewport.scrollTo(0, 0);
  }
  function move(step) {
    current = Math.max(0, Math.min(reunionPhotos.length - 1, current + step));
    show();
  }
  document.querySelector('#reunionPrev').onclick = () => move(-1);
  document.querySelector('#reunionNext').onclick = () => move(1);
  document.querySelector('#reunionZoomIn').onclick = () => setZoom(zoom + .5);
  document.querySelector('#reunionZoomOut').onclick = () => setZoom(zoom - .5);
  document.querySelector('#reunionZoomReset').onclick = () => setZoom(1);
  document.querySelector('#reunionDownload').onclick = () => {
    const photo = reunionPhotos[current];
    const link = document.createElement('a');
    link.href = photo.url;
    link.download = `Hen-uoc-20-${photo.label}.jpg`;
    link.click();
  };
  viewport.onkeydown = event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
    }
  };
  let touchStart;
  viewport.addEventListener('touchstart', event => { touchStart = event.changedTouches[0]; }, {passive: true});
  viewport.addEventListener('touchend', event => {
    if (!touchStart || zoom !== 1) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - touchStart.clientX;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(end.clientY - touchStart.clientY)) move(dx < 0 ? 1 : -1);
  }, {passive: true});
  show();
}
document.querySelector('#reunion40').addEventListener('click', event => {
  const button = event.target.closest('[data-reunion]');
  if (button) openReunion(Number(button.dataset.reunion));
});
document.querySelector('#modal').addEventListener('close', () => document.querySelector('#modal').classList.remove('reunion-dialog'));

const musicButton = document.createElement('button');
musicButton.type = 'button';
musicButton.className = 'reunion-music-button';
musicButton.setAttribute('aria-label', 'Bật nhạc nền');
musicButton.setAttribute('aria-pressed', 'false');

document.querySelector('.navlinks').before(musicButton);
// Nhạc nền: đổi bài bằng cách thay file assets/nhac-nen.mp3. MUSIC_START là giây bắt đầu ở lần phát đầu tiên.
const MUSIC_FILE = 'assets/nhac-nen.mp3';
const MUSIC_START = 0;
const music = new Audio();
music.preload = 'auto';
music.loop = true;
music.volume = 0.75;
music.src = MUSIC_FILE;
let musicOptedOut = false;
let musicStarted = false;
let musicPausedByTab = false;
function updateMusicButton() {
  const playing = !music.paused;
  musicButton.innerHTML = `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M11 4 5 9H2v6h3l6 5Z"/>${playing ? '<path d="M15 8a6 6 0 0 1 0 8M18 5a10 10 0 0 1 0 14"/>' : '<path d="m16 9 6 6m0-6-6 6"/>'}</svg>`;
  musicButton.setAttribute('aria-pressed', String(playing));
  musicButton.setAttribute('aria-label', playing ? 'Tắt nhạc nền' : 'Bật nhạc nền');
  musicButton.title = playing ? 'Tắt nhạc nền' : 'Bật nhạc nền';
}
function playMusic() {
  if (!musicStarted && MUSIC_START) music.currentTime = MUSIC_START;
  return music.play().then(() => { musicStarted = true; stopWaiting(); });
}
// Trình duyệt có thể chặn tự phát có tiếng: khi đó nhạc vang lên ở lần chạm/bấm đầu tiên, bất kỳ chỗ nào.
const gestures = ['pointerup', 'touchend', 'click', 'keydown'];
function onFirstGesture(event) {
  if (musicOptedOut || musicButton.contains(event.target)) return;
  playMusic().catch(() => {});
}
function stopWaiting() { gestures.forEach(g => document.removeEventListener(g, onFirstGesture, true)); }
gestures.forEach(g => document.addEventListener(g, onFirstGesture, true));
music.addEventListener('play', updateMusicButton);
music.addEventListener('pause', updateMusicButton);
musicButton.onclick = () => {
  if (music.paused) {
    musicOptedOut = false;
    playMusic().catch(() => toast('Chưa tải được nhạc. Vui lòng thử lại sau.'));
  } else { musicOptedOut = true; stopWaiting(); music.pause(); }
};
// Tạm dừng khi rời tab hoặc khóa màn hình, phát tiếp khi quay lại.
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { musicPausedByTab = !music.paused; music.pause(); }
  else if (musicPausedByTab) { musicPausedByTab = false; playMusic().catch(() => {}); }
});
updateMusicButton();
playMusic().catch(() => {});
