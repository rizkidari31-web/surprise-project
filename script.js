/* =====================================================================
   ISI DI SINI SAJA — bagian yang perlu diganti tiap customer baru
   ===================================================================== */
const CONFIG = {
  password: "ourlove",

  recipientName: "Sayang",
  eyebrowOpening: "sebuah kejutan kecil untuk",
  openingQuestion: "Mau buka hadiah anniversary-mu?",

  eyebrowMain: "happy anniversary",
  mainTitle: "Untuk Kamu",

  eventDate: "2026-08-14T00:00:00",

  // paket Exclusive = unlimited, tinggal tambah baris sebanyak yang kamu mau
  photos: [
    "assets/photos/1.jpeg","assets/photos/2.jpeg","assets/photos/3.jpeg",
    "assets/photos/4.jpeg","assets/photos/5.jpeg","assets/photos/6.jpeg",
    "assets/photos/7.jpeg","assets/photos/8.jpeg","assets/photos/9.jpeg",
    "assets/photos/10.jpeg","assets/photos/11.jpeg","assets/photos/12.jpeg"
  ],

  videoSrc: "assets/video/vid.mp4",
  musicSrc: "assets/music/linger.mp3",

  greetingMessage: "Selamat hari jadi kita, sayang!\n\nDari semua kemungkinan yang ada di dunia, aku bersyukur semesta memilihkan kamu. Terima kasih untuk setiap tahun yang sudah kita lewati.",
  greetingSignature: "— selalu, untukmu",

  // Cerita kita — urut dari yang paling lama
  timeline: [
    { date: "14 Februari 2021", text: "Pertama kali bertemu di sebuah acara kampus." },
    { date: "3 Mei 2021", text: "Jadian setelah 3 bulan PDKT panjang." },
    { date: "14 Agustus 2022", text: "Liburan pertama kita berdua ke Bandung." },
    { date: "14 Agustus 2026", text: "Hari ini — merayakan tahun ke-5 bersama." }
  ],

  // Couple quiz — isi 3-5 pertanyaan tentang kalian berdua
  quiz: [
    { q: "Di mana kita pertama kali bertemu?", options: ["Kampus","Kafe","Kerja"], correct: 0 },
    { q: "Makanan favorit kita berdua?", options: ["Seblak","Ramen","Bakso"], correct: 1 },
    { q: "Kota impian untuk liburan bersama?", options: ["Tokyo","Paris","Bali"], correct: 2 }
  ],

  // Ambil dari Google Maps > Share > Embed a map > copy src="..."
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.4286884192998!2d106.60227267355404!3d-6.207048760798743!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69ffc9ab39de25%3A0xab925e269358e9f1!2sAlun%20Alun%20Cibodas!5e0!3m2!1sid!2sid!4v1785077735613!5m2!1sid!2sid"
};



/* =====================================================================
   JANGAN DIUBAH — logic engine
   ===================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("pw-recipient-name").textContent = CONFIG.recipientName;
  document.getElementById("recipient-name").textContent = CONFIG.recipientName;
  document.getElementById("eyebrow-text").textContent = CONFIG.eyebrowOpening;
  document.getElementById("opening-question").textContent = CONFIG.openingQuestion;
  document.getElementById("main-eyebrow").textContent = CONFIG.eyebrowMain;
  document.getElementById("main-title").textContent = CONFIG.mainTitle;
  document.getElementById("greeting-message").textContent = CONFIG.greetingMessage;
  document.getElementById("greeting-signature").textContent = CONFIG.greetingSignature;
  document.getElementById("tribute-video").src = CONFIG.videoSrc;
  document.getElementById("map-frame").src = CONFIG.mapEmbedUrl;

  const music = document.getElementById("bg-music");
  music.src = CONFIG.musicSrc;

  buildGallery(CONFIG.photos);
  buildTimeline(CONFIG.timeline);
  buildQuiz(CONFIG.quiz);
  startCountdown(CONFIG.eventDate);
  setupPasswordGate();
  setupOpeningGate(music);
  setupMusicToggle(music);
  /* ---------- Video Audio ---------- */
function setupVideoAudio(music){
  const video = document.getElementById("tribute-video");

  if(!video) return;

  // Saat video diputar
  video.addEventListener("play", () => {
    if(!music.paused){
      music.pause();
    }
  });

  // Saat video di-pause
  video.addEventListener("pause", () => {
    if(music.paused){
      music.play().catch(()=>{});
    }
  });

  // Saat video selesai
  video.addEventListener("ended", () => {
    if(music.paused){
      music.play().catch(()=>{});
    }
  });
}
  setupVideoAudio(music);
  setupLightbox();
  setupHub();
  setupEnvelope();
  setupFireworksButton();
});

/* ---------- Password gate ---------- */
function setupPasswordGate(){
  const scene = document.getElementById("password-scene");
  const opening = document.getElementById("opening-scene");
  const input = document.getElementById("password-input");
  const note = document.getElementById("password-note");
  const btn = document.getElementById("btn-unlock");
  function tryUnlock(){
    if(input.value.trim() === CONFIG.password){
      scene.classList.add("hidden");
      opening.classList.remove("hidden");
    } else {
      note.textContent = "Kata sandi salah, coba lagi ya 🤍";
    }
  }
  btn.addEventListener("click", tryUnlock);
  input.addEventListener("keydown", (e) => { if(e.key === "Enter") tryUnlock(); });
}

/* ---------- Opening gate ---------- */
function setupOpeningGate(music){
  const opening = document.getElementById("opening-scene");
  const main = document.getElementById("main-scene");
  const btnYes = document.getElementById("btn-yes");
  const btnNo = document.getElementById("btn-no");
  const note = document.getElementById("opening-note");

  btnYes.addEventListener("click", () => {
    opening.classList.add("hidden");
    main.classList.remove("hidden");
    window.scrollTo(0,0);
    music.play().catch(()=>{});
    document.getElementById("music-toggle").classList.add("playing");
    fireConfetti();
  });

  const softNudges = ["Yakin nih? 🥺", "Coba klik yang satunya~", "Isinya bagus lho 👀"];
  let i = 0;
  btnNo.addEventListener("click", () => {
    note.textContent = softNudges[i % softNudges.length];
    i++;
  });
}

function fireConfetti(){
  if(typeof confetti !== "function") return;
  confetti({ particleCount:120, spread:80, origin:{ y:0.6 }, colors:["#A63D40","#F1D4CF","#FFFBF6"] });
}

/* ---------- Music toggle ---------- */
function setupMusicToggle(music){
  const btn = document.getElementById("music-toggle");
  btn.addEventListener("click", () => {
    if(music.paused){ music.play().catch(()=>{}); btn.classList.add("playing"); }
    else { music.pause(); btn.classList.remove("playing"); }
  });
}

/* ---------- Hub menu ---------- */
function setupHub(){
  document.querySelectorAll(".hub-card").forEach(card => {
    card.addEventListener("click", () => {
      document.getElementById(card.dataset.target).classList.remove("hidden");
    });
  });
  document.querySelectorAll("[data-close]").forEach(btn => {
  btn.addEventListener("click", () => {

    const modal = btn.closest(".modal");

    // Jika yang ditutup adalah modal video
    if(modal.id === "modal-video"){

      const video = document.getElementById("tribute-video");
      const music = document.getElementById("bg-music");

      video.pause();
      video.currentTime = 0;

      if(music.paused){
        music.play().catch(()=>{});
      }
    }

    modal.classList.add("hidden");

  });
});
  document.querySelectorAll(".modal").forEach(modal => {
  modal.addEventListener("click", (e) => {

    if(e.target === modal){

      if(modal.id === "modal-video"){

        const video = document.getElementById("tribute-video");
        const music = document.getElementById("bg-music");

        video.pause();
        video.currentTime = 0;

        if(music.paused){
          music.play().catch(()=>{});
        }
      }

      modal.classList.add("hidden");
    }

  });
});
}

/* ---------- Love letter envelope ---------- */
function setupEnvelope(){
  const envelope = document.getElementById("envelope");
  const content = document.getElementById("letter-content");
  envelope.addEventListener("click", () => {
    envelope.classList.add("hidden");
    content.classList.remove("hidden");
    fireConfetti();
  });
}

/* ---------- Gallery + Lightbox ---------- */
function buildGallery(photos){
  const gallery = document.getElementById("gallery");
  gallery.innerHTML = "";
  photos.forEach(src => {
    const img = document.createElement("img");
    img.src = src; img.alt = "kenangan"; img.loading = "lazy";
    gallery.appendChild(img);
  });
}
function setupLightbox(){
  const gallery = document.getElementById("gallery");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const closeBtn = document.getElementById("lightbox-close");
  gallery.addEventListener("click", (e) => {
    if(e.target.tagName === "IMG"){
      lightboxImg.src = e.target.src;
      lightbox.classList.remove("hidden");
    }
  });
  const close = () => lightbox.classList.add("hidden");
  closeBtn.addEventListener("click", close);
  lightbox.addEventListener("click", (e) => { if(e.target === lightbox) close(); });
}

/* ---------- Timeline ---------- */
function buildTimeline(items){
  const wrap = document.getElementById("timeline");
  wrap.innerHTML = "";
  items.forEach(item => {
    const el = document.createElement("div");
    el.className = "timeline-item";
    el.innerHTML = `<p class="timeline-date">${item.date}</p><p class="timeline-text">${item.text}</p>`;
    wrap.appendChild(el);
  });
}

/* ---------- Couple quiz ---------- */
function buildQuiz(questions){
  const body = document.getElementById("quiz-body");
  let current = 0, score = 0;

  function render(){
    if(current >= questions.length){
      body.innerHTML = `<p class="quiz-result">Skor kamu: ${score}/${questions.length} 🤍<br>Makasih sudah ikutan kuisnya!</p>`;
      return;
    }
    const item = questions[current];
    body.innerHTML = `<p class="quiz-question">${item.q}</p>`;
    item.options.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.className = "quiz-option";
      btn.textContent = opt;
      btn.addEventListener("click", () => {
        const allBtns = body.querySelectorAll(".quiz-option");
        allBtns.forEach(b => b.disabled = true);
        if(idx === item.correct){ btn.classList.add("correct"); score++; }
        else{
          btn.classList.add("wrong");
          allBtns[item.correct].classList.add("correct");
        }
        setTimeout(() => { current++; render(); }, 900);
      });
      body.appendChild(btn);
    });
  }
  render();
}

/* ---------- Fireworks (canvas) ---------- */
function setupFireworksButton(){
  const btn = document.getElementById("btn-fireworks");
  btn.addEventListener("click", runFireworks);
}

function runFireworks(){
  const canvas = document.getElementById("fireworks-canvas");
  canvas.classList.remove("hidden");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const ctx = canvas.getContext("2d");
  const colors = ["#A63D40","#F1D4CF","#C9A15A","#FFFBF6"];
  let particles = [];

  function burst(x, y){
    for(let i=0; i<40; i++){
      const angle = (Math.PI*2*i)/40;
      const speed = 2 + Math.random()*3;
      particles.push({
        x, y,
        vx: Math.cos(angle)*speed,
        vy: Math.sin(angle)*speed,
        life: 60,
        color: colors[Math.floor(Math.random()*colors.length)]
      });
    }
  }

  const bursts = 4;
  for(let b=0; b<bursts; b++){
    setTimeout(() => {
      burst(canvas.width*(0.25+Math.random()*0.5), canvas.height*(0.2+Math.random()*0.3));
    }, b*500);
  }

  let frame = 0;
  function loop(){
    frame++;
    ctx.clearRect(0,0,canvas.width,canvas.height);
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.vy += 0.03; p.life--;
      ctx.globalAlpha = Math.max(p.life/60, 0);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2.5, 0, Math.PI*2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    particles = particles.filter(p => p.life > 0);
    if(frame < 260){ requestAnimationFrame(loop); }
    else{ canvas.classList.add("hidden"); ctx.clearRect(0,0,canvas.width,canvas.height); }
  }
  loop();
}

/* ---------- Countdown ---------- */
function startCountdown(dateStr){
  const target = new Date(dateStr).getTime();
  const els = {
    days: document.getElementById("cd-days"), hours: document.getElementById("cd-hours"),
    mins: document.getElementById("cd-mins"), secs: document.getElementById("cd-secs")
  };
  const countdownBox = document.getElementById("countdown");
  const doneMsg = document.getElementById("countdown-done");
  function tick(){
    const diff = target - Date.now();
    if(diff <= 0){
      countdownBox.classList.add("hidden");
      doneMsg.classList.remove("hidden");
      clearInterval(timer);
      return;
    }
    els.days.textContent = String(Math.floor(diff/86400000)).padStart(2,"0");
    els.hours.textContent = String(Math.floor((diff%86400000)/3600000)).padStart(2,"0");
    els.mins.textContent = String(Math.floor((diff%3600000)/60000)).padStart(2,"0");
    els.secs.textContent = String(Math.floor((diff%60000)/1000)).padStart(2,"0");
  }
  tick();
  const timer = setInterval(tick, 1000);
}
