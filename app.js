/* =========================================================================
   1. DATOS DE LOS REGALOS CON FOTOS Y NOTITAS
   ========================================================================= */
const GIFT_STYLES = [
  { box: '#b52432', lid: '#d43141', ribbon: '#f5c35b' },
  { box: '#18593f', lid: '#227554', ribbon: '#ffd166' },
  { box: '#7a2848', lid: '#99345c', ribbon: '#f8d07a' },
  { box: '#1f496e', lid: '#2b6191', ribbon: '#f5c35b' },
  { box: '#9e4722', lid: '#bf592c', ribbon: '#ffe08a' },
  { box: '#5b2a6e', lid: '#75388c', ribbon: '#f5c35b' }
];

const GIFTS_DATA = [
  {
    id: 1,
    title: 'Notita #1 · Un deseo bonito',
    message: 'Que esta Navidad te regale momentos tan cálidos y tiernos como un abrazo en día frío. ✨',
    image: 'img/descarga (1).jpg',
    opened: false
  },
  {
    id: 2,
    title: 'Notita #2 · Gracias por estar',
    message: 'Eres de esas personas que iluminan cualquier día con solo aparecer. Gracias por tanto cariño.',
    image: 'img/descarga (2).jpg',
    opened: false
  },
  {
    id: 3,
    title: 'Notita #3 · Nuestros recuerdos',
    message: 'Cada risa y cada charla contigo se convierte en mi parte favorita del año. 🎄',
    image: 'img/descarga (3).jpg',
    opened: false
  },
  {
    id: 4,
    title: 'Notita #4 · Para el año que viene',
    message: 'Deseo que todos tus sueños se cumplan y que nunca te falten motivos para sonreír.',
    image: 'img/descarga.jpg',
    opened: false
  },
  {
    id: 5,
    title: 'Notita #5 · Vale por algo rico',
    message: 'Este regalo incluye un vale oficial por tu postre o bebida favorita cuando nos veamos. ☕🍪',
    image: 'img/wallpaper cat y2k.jpg',
    opened: false
  },
  {
    id: 6,
    title: 'Notita #6 · Feliz Navidad',
    message: 'Con mucho cariño, hoy y siempre. ¡Espero que te haya gustado esta pequeña sorpresa! 🐾❤️',
    image: 'img/Котейка на аву.jpg',
    opened: false
  }
];

/* =========================================================================
   2. DATOS DE LOS VIDEITOS (CARPETA vid/ EN ORDEN 1 AL 4)
   ========================================================================= */
const VIDEOS_DATA = [
  {
    id: 1,
    src: 'vid/vid.1.mp4',
    tag: 'Momento #1',
    title: 'Primer videito especial',
    desc: 'Dale play para comenzar esta pequeña colección hecha para ti. ✨'
  },
  {
    id: 2,
    src: 'vid/vid.2.mp4',
    tag: 'Momento #2',
    title: 'Segundo recuerdo',
    desc: 'Gracias por compartir tantos momentos bonitos y llenos de risas. 🎄'
  },
  {
    id: 3,
    src: 'vid/vid.3.mp4',
    tag: 'Momento #3',
    title: 'Tercer instante',
    desc: 'Que la magia de estas fechas te acompañe cada día del año. 🌟'
  },
  {
    id: 4,
    src: 'vid/vid.4.mp4',
    tag: 'Momento Final #4',
    title: 'Último videito · Gran Final',
    desc: 'Al terminar este video aparecerá una sorpresa muy especial de Navidad. 🎁'
  }
];

/* =========================================================================
   3. NIEVE Y CONFETI EN PANTALLA COMPLETA
   ========================================================================= */
const snowCanvas = document.getElementById('snow-bg');
const sCtx = snowCanvas.getContext('2d');
let flakes = [];
let confetti = [];
let finaleInterval = null;

function resizeSnow() {
  snowCanvas.width = window.innerWidth;
  snowCanvas.height = window.innerHeight;
  flakes = Array.from({ length: 75 }, () => ({
    x: Math.random() * snowCanvas.width,
    y: Math.random() * snowCanvas.height,
    r: 1 + Math.random() * 2.5,
    vy: 0.4 + Math.random() * 1.0,
    vx: -0.25 + Math.random() * 0.5,
    a: 0.28 + Math.random() * 0.62
  }));
}
window.addEventListener('resize', resizeSnow);
resizeSnow();

function spawnConfetti(x, y, count = 42) {
  const colors = ['#f5c35b', '#ff595e', '#ffd166', '#ffffff', '#4cc9f0', '#8ac926'];
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 6.5 + 2.5;
    confetti.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 2.6,
      size: Math.random() * 6 + 4,
      color: colors[i % colors.length],
      life: 1
    });
  }
}

function drawParticles() {
  sCtx.clearRect(0, 0, snowCanvas.width, snowCanvas.height);

  for (const f of flakes) {
    f.y += f.vy;
    f.x += f.vx + Math.sin(f.y * 0.015) * 0.22;
    if (f.y > snowCanvas.height) { f.y = -5; f.x = Math.random() * snowCanvas.width; }
    if (f.x > snowCanvas.width) f.x = 0;
    if (f.x < 0) f.x = snowCanvas.width;
    sCtx.beginPath();
    sCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    sCtx.fillStyle = `rgba(255, 250, 240, ${f.a})`;
    sCtx.fill();
  }

  for (let i = confetti.length - 1; i >= 0; i--) {
    const p = confetti[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.14;
    p.life -= 0.016;
    if (p.life <= 0) {
      confetti.splice(i, 1);
      continue;
    }
    sCtx.save();
    sCtx.globalAlpha = p.life;
    sCtx.fillStyle = p.color;
    sCtx.fillRect(p.x, p.y, p.size, p.size * 0.6);
    sCtx.restore();
  }

  requestAnimationFrame(drawParticles);
}
drawParticles();

/* =========================================================================
   4. GUIRNALDA DE LUCES SUPERIOR
   ========================================================================= */
function initGarland() {
  const garland = document.getElementById('garland');
  garland.innerHTML = '';
  const colors = ['#ff595e', '#ffd166', '#4cc9f0', '#8ac926', '#ff9f1c'];
  const count = Math.floor(window.innerWidth / 46);
  for (let i = 0; i < count; i++) {
    const bulb = document.createElement('span');
    const c = colors[i % colors.length];
    bulb.className = 'bulb';
    bulb.style.backgroundColor = c;
    bulb.style.boxShadow = `0 0 12px ${c}`;
    bulb.style.animationDelay = `${(i % 5) * 0.4}s`;
    garland.appendChild(bulb);
  }
}
initGarland();

/* =========================================================================
   5. MELODÍA NAVIDEÑA Y CAMPANILLAS
   ========================================================================= */
let audioCtx = null;
let musicPlaying = false;

const MELODY = [
  [329.63, 0.3], [329.63, 0.3], [329.63, 0.6],
  [329.63, 0.3], [329.63, 0.3], [329.63, 0.6],
  [329.63, 0.3], [392.00, 0.3], [261.63, 0.45], [293.66, 0.15], [329.63, 0.9],
  [349.23, 0.3], [349.23, 0.3], [349.23, 0.45], [349.23, 0.15],
  [349.23, 0.3], [329.63, 0.3], [329.63, 0.3], [329.63, 0.3],
  [329.63, 0.3], [293.66, 0.3], [293.66, 0.3], [329.63, 0.3], [293.66, 0.6], [392.00, 0.6]
];

function ensureAudio() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();
}

function playNote(freq, dur, vol = 0.05) {
  ensureAudio();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'sine';
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(vol, audioCtx.currentTime + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur * 0.95);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + dur);
}

function playChime() {
  try {
    playNote(587.33, 0.25, 0.08);
    setTimeout(() => playNote(880, 0.4, 0.09), 90);
  } catch (e) {}
}

function playFanfare() {
  try {
    playNote(523.25, 0.3, 0.09);
    setTimeout(() => playNote(659.25, 0.3, 0.09), 120);
    setTimeout(() => playNote(783.99, 0.35, 0.1), 240);
    setTimeout(() => playNote(1046.5, 0.75, 0.11), 360);
  } catch (e) {}
}

function startMusic() {
  if (musicPlaying) return;
  musicPlaying = true;
  let idx = 0;
  const step = () => {
    if (!musicPlaying) return;
    const [f, d] = MELODY[idx];
    playNote(f, d);
    idx = (idx + 1) % MELODY.length;
    setTimeout(step, d * 1000);
  };
  step();
}

function pauseMusic() {
  musicPlaying = false;
}

/* =========================================================================
   6. INTERACCIÓN DEL SOBRE Y PARÁMETROS POR URL
   ========================================================================= */
const stage = document.getElementById('stage');
const envelope = document.getElementById('envelope');
const cardTo = document.getElementById('card-to');
const cardMsg = document.getElementById('card-msg');
const cardFrom = document.getElementById('card-from');

const params = new URLSearchParams(window.location.search);
if (params.get('para')) cardTo.textContent = params.get('para');
if (params.get('msg')) cardMsg.textContent = params.get('msg');
if (params.get('de')) cardFrom.textContent = params.get('de');

envelope.addEventListener('click', (e) => {
  if (e.target.closest('#open-anim-btn')) return;
  if (!stage.classList.contains('opened')) {
    stage.classList.add('opened');
    startMusic();
  }
});

/* =========================================================================
   7. RENDERIZADO DE REGALOS Y NOTITAS CON FOTOS
   ========================================================================= */
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&')
    .replace(/</g, '<')
    .replace(/>/g, '>')
    .replace(/"/g, '"');
}

function renderGiftsGrid() {
  const grid = document.getElementById('gifts-grid');
  const counter = document.getElementById('gifts-counter');
  const rewrapBtn = document.getElementById('rewrap-btn');

  const openedCount = GIFTS_DATA.filter(g => g.opened).length;
  counter.textContent = `${openedCount} de ${GIFTS_DATA.length} regalos abiertos`;

  if (openedCount > 0) {
    rewrapBtn.classList.remove('view-hidden');
  } else {
    rewrapBtn.classList.add('view-hidden');
  }

  grid.innerHTML = '';

  GIFTS_DATA.forEach((gift, index) => {
    const style = GIFT_STYLES[index % GIFT_STYLES.length];
    const slot = document.createElement('div');
    slot.className = 'gift-slot';

    if (!gift.opened) {
      slot.innerHTML = `
        <div onclick="openSingleGift(${index}, event)" class="gift-box-card">
          <div class="gift-illustration">
            <svg viewBox="0 0 200 190">
              <ellipse cx="100" cy="174" rx="68" ry="10" fill="rgba(0,0,0,0.4)"/>
              <rect x="36" y="76" width="128" height="94" rx="10" fill="${style.box}"/>
              <rect x="36" y="76" width="128" height="10" fill="rgba(0,0,0,0.18)"/>
              <rect x="90" y="76" width="20" height="94" fill="${style.ribbon}"/>

              <g class="gift-lid">
                <rect x="28" y="54" width="144" height="24" rx="7" fill="${style.lid}"/>
                <rect x="90" y="54" width="20" height="24" fill="${style.ribbon}"/>
                <path d="M100 54 C76 26, 48 40, 74 54 Z" fill="${style.ribbon}"/>
                <path d="M100 54 C124 26, 152 40, 126 54 Z" fill="${style.ribbon}"/>
                <circle cx="100" cy="53" r="8" fill="#fff3c4"/>
              </g>

              <g transform="translate(128, 92) rotate(10)">
                <rect x="0" y="0" width="32" height="42" rx="6" fill="#fdf6ec" stroke="${style.ribbon}" stroke-width="2"/>
                <circle cx="16" cy="24" r="5" fill="${style.box}"/>
                <circle cx="10" cy="17" r="2.5" fill="${style.box}"/>
                <circle cx="16" cy="15" r="2.5" fill="${style.box}"/>
                <circle cx="22" cy="17" r="2.5" fill="${style.box}"/>
              </g>
            </svg>
          </div>

          <span class="gift-tag-pill">Regalo #${index + 1}</span>
          <p class="gift-open-label">Toca para abrir 🎁</p>
        </div>
      `;
    } else {
      slot.innerHTML = `
        <article onclick="openLightbox(${index})" class="opened-note-card">
          <div class="note-photo-box">
            <img src="${encodeURI(gift.image)}" alt="${escapeHtml(gift.title)}" />
            <span class="note-badge-top">Regalo #${index + 1} ✨</span>
            <span class="note-zoom-pill">🔍 Ampliar</span>
          </div>

          <div class="note-content-box">
            <div>
              <h3 class="note-card-title">${escapeHtml(gift.title)}</h3>
              <p class="note-card-msg">${escapeHtml(gift.message)}</p>
            </div>
          </div>
        </article>
      `;
    }

    grid.appendChild(slot);
  });
}

function openSingleGift(index, event) {
  if (GIFTS_DATA[index].opened) return;
  GIFTS_DATA[index].opened = true;

  const rect = event.currentTarget.getBoundingClientRect();
  spawnConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2);

  playChime();
  renderGiftsGrid();
}

function rewrapAllGifts() {
  GIFTS_DATA.forEach(g => (g.opened = false));
  renderGiftsGrid();
}

function openLightbox(index) {
  const gift = GIFTS_DATA[index];
  if (!gift) return;
  document.getElementById('lightbox-img').src = encodeURI(gift.image);
  document.getElementById('lightbox-tag').textContent = `Regalo #${index + 1}`;
  document.getElementById('lightbox-title').textContent = gift.title;
  document.getElementById('lightbox-message').textContent = gift.message;

  document.getElementById('lightbox-modal').classList.remove('view-hidden');
}

function closeLightbox(event) {
  if (event && event.target !== event.currentTarget) return;
  document.getElementById('lightbox-modal').classList.add('view-hidden');
}

renderGiftsGrid();

/* =========================================================================
   8. SECCIÓN DE VIDEITOS (vid.1.mp4 → vid.4.mp4 + GRAN FINAL NAVIDEÑO)
   ========================================================================= */
const videosOverlay = document.getElementById('videos-overlay');
const mainVideoPlayer = document.getElementById('main-video-player');
const videoStepBadge = document.getElementById('video-step-badge');
const videoCardTag = document.getElementById('video-card-tag');
const videoCardTitle = document.getElementById('video-card-title');
const videoCardDesc = document.getElementById('video-card-desc');
const prevVideoBtn = document.getElementById('prev-video-btn');
const nextVideoBtn = document.getElementById('next-video-btn');
const progressTrack = document.getElementById('video-progress-track');
const playlistGrid = document.getElementById('video-playlist-grid');
const finaleOverlay = document.getElementById('finale-overlay');

let currentVideoIndex = 0;

function renderVideoProgressAndPlaylist() {
  progressTrack.innerHTML = '';
  playlistGrid.innerHTML = '';

  VIDEOS_DATA.forEach((vid, i) => {
    const seg = document.createElement('div');
    seg.className = 'progress-segment';
    if (i < currentVideoIndex) seg.classList.add('done');
    if (i === currentVideoIndex) seg.classList.add('active');
    seg.innerHTML = '<div class="progress-segment-fill"></div>';
    seg.addEventListener('click', () => loadVideo(i, true));
    progressTrack.appendChild(seg);

    const card = document.createElement('div');
    card.className = `playlist-card ${i === currentVideoIndex ? 'active' : ''}`;
    const statusText = i < currentVideoIndex ? 'Visto ✓' : (i === currentVideoIndex ? 'Reproduciendo...' : 'Siguiente');
    card.innerHTML = `
      <div class="playlist-num">${vid.id}</div>
      <div class="playlist-card-title">${escapeHtml(vid.title)}</div>
      <div class="playlist-card-status">${statusText}</div>
    `;
    card.addEventListener('click', () => loadVideo(i, true));
    playlistGrid.appendChild(card);
  });
}

function loadVideo(index, autoPlay = true) {
  currentVideoIndex = Math.max(0, Math.min(VIDEOS_DATA.length - 1, index));
  const vid = VIDEOS_DATA[currentVideoIndex];

  videoStepBadge.textContent = `Video ${vid.id} de ${VIDEOS_DATA.length}`;
  videoCardTag.textContent = vid.tag;
  videoCardTitle.textContent = vid.title;
  videoCardDesc.textContent = vid.desc;

  prevVideoBtn.disabled = currentVideoIndex === 0;
  nextVideoBtn.textContent = currentVideoIndex === VIDEOS_DATA.length - 1 ? 'Ver Gran Final ✨' : 'Siguiente →';

  mainVideoPlayer.src = vid.src;
  mainVideoPlayer.load();

  renderVideoProgressAndPlaylist();

  if (autoPlay) {
    pauseMusic();
    mainVideoPlayer.play().catch(() => {});
  }
}

function showGrandFinale() {
  mainVideoPlayer.pause();
  finaleOverlay.classList.remove('view-hidden');
  playFanfare();

  spawnConfetti(window.innerWidth * 0.25, window.innerHeight * 0.35, 55);
  spawnConfetti(window.innerWidth * 0.75, window.innerHeight * 0.35, 55);
  setTimeout(() => spawnConfetti(window.innerWidth * 0.5, window.innerHeight * 0.25, 70), 350);

  clearInterval(finaleInterval);
  finaleInterval = setInterval(() => {
    const rx = window.innerWidth * (0.18 + Math.random() * 0.64);
    const ry = window.innerHeight * (0.18 + Math.random() * 0.42);
    spawnConfetti(rx, ry, 36);
  }, 1900);
}

function hideGrandFinale() {
  clearInterval(finaleInterval);
  finaleInterval = null;
  finaleOverlay.classList.add('view-hidden');
}

mainVideoPlayer.addEventListener('ended', () => {
  if (currentVideoIndex < VIDEOS_DATA.length - 1) {
    loadVideo(currentVideoIndex + 1, true);
  } else {
    showGrandFinale();
  }
});

prevVideoBtn.addEventListener('click', () => {
  if (currentVideoIndex > 0) loadVideo(currentVideoIndex - 1, true);
});

nextVideoBtn.addEventListener('click', () => {
  if (currentVideoIndex < VIDEOS_DATA.length - 1) {
    loadVideo(currentVideoIndex + 1, true);
  } else {
    showGrandFinale();
  }
});

document.getElementById('open-videos-btn').addEventListener('click', () => {
  pauseMusic();
  hideGrandFinale();
  videosOverlay.scrollTop = 0;
  videosOverlay.classList.add('active');
  videosOverlay.setAttribute('aria-hidden', 'false');
  loadVideo(0, true);
});

document.getElementById('back-to-gifts-btn').addEventListener('click', () => {
  mainVideoPlayer.pause();
  hideGrandFinale();
  videosOverlay.classList.remove('active');
  videosOverlay.setAttribute('aria-hidden', 'true');
});

document.getElementById('replay-videos-btn').addEventListener('click', () => {
  hideGrandFinale();
  loadVideo(0, true);
});

document.getElementById('finale-home-btn').addEventListener('click', () => {
  mainVideoPlayer.pause();
  hideGrandFinale();
  videosOverlay.classList.remove('active');
  videosOverlay.setAttribute('aria-hidden', 'true');
  if (typeof window.stopAsciiScene === 'function') {
    window.stopAsciiScene();
  }
  asciiOverlay.classList.remove('active');
  asciiOverlay.setAttribute('aria-hidden', 'true');
});

/* =========================================================================
   9. TRANSICIÓN ENTRE LA CARTA Y LA ESCENA 3D ASCII + REGALOS
   ========================================================================= */
const asciiOverlay = document.getElementById('ascii-overlay');

document.getElementById('open-anim-btn').addEventListener('click', (e) => {
  e.stopPropagation();
  startMusic();
  renderGiftsGrid();
  asciiOverlay.scrollTop = 0;
  asciiOverlay.classList.add('active');
  asciiOverlay.setAttribute('aria-hidden', 'false');
  if (typeof window.startAsciiScene === 'function') {
    window.startAsciiScene();
  }
});

document.getElementById('scroll-gifts-btn').addEventListener('click', () => {
  document.getElementById('gifts-view').scrollIntoView({ behavior: 'smooth' });
});

document.getElementById('back-card-btn').addEventListener('click', () => {
  if (typeof window.stopAsciiScene === 'function') {
    window.stopAsciiScene();
  }
  asciiOverlay.classList.remove('active');
  asciiOverlay.setAttribute('aria-hidden', 'true');
});