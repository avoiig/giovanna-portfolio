// Caminho relativo simples: funciona ao abrir o index.html diretamente e também
// quando o site é publicado no GitHub Pages.
const roomBackgroundUrl = "assets/game/cozy-cat-room-v3.png";

const rooms = {
  music: {
    index: "01",
    title: "Música",
    pieces: [
      { title: "Depois das duas", note: "Jazz, soul e músicas que deixam a noite mais bonita.", symbol: "♪", bg: "#102f46", fg: "#c8dce8" },
      { title: "Vozes que ficam", note: "Sade, Zoé e descobertas que ganharam um lugar no acervo.", symbol: "S", bg: "#315f7c", fg: "#f2f7fa" },
      { title: "Em repetição", note: "As canções que viram trilha sonora de fases inteiras.", symbol: "↻", bg: "#6f98b3", fg: "#102f46" },
      { title: "Lábios Rotos", note: "Uma faixa para voltar quando as palavras não são suficientes.", symbol: "Z", bg: "#78141f", fg: "#f3c8c4" },
      { title: "Femme fatale", note: "Noites de jazz, presença e uma estética que não pede licença.", symbol: "♢", bg: "#172936", fg: "#ffd9b4" },
      { title: "Arquivo sonoro", note: "Canções guardadas como fotografias de cada época.", symbol: "♫", bg: "#345511", fg: "#f2f7fa" }
    ]
  },
  craft: {
    index: "02",
    title: "Artesanato",
    pieces: [
      { title: "Linha e tempo", note: "Bordados que transformam paciência em matéria.", symbol: "✣", bg: "#f2f7fa", fg: "#315f7c" },
      { title: "Pequenas criaturas", note: "Libélulas, polvos e formas inspiradas pela natureza.", symbol: "∞", bg: "#6f98b3", fg: "#f2f7fa" },
      { title: "Feito à mão", note: "Objetos únicos, imperfeitos e cheios de intenção.", symbol: "✦", bg: "#263f52", fg: "#f2f7fa" },
      { title: "Libélula", note: "Leveza, transformação e detalhes bordados ponto a ponto.", symbol: "⌁", bg: "#74070d", fg: "#f0f7ee" },
      { title: "Polvo gótico", note: "Texturas marinhas atravessadas por um imaginário escuro.", symbol: "≈", bg: "#102f46", fg: "#c8dce8" },
      { title: "Matéria afetiva", note: "Peças que conservam tempo, gesto e memória.", symbol: "✤", bg: "#345511", fg: "#f2f7fa" }
    ]
  },
  library: {
    index: "03",
    title: "Biblioteca",
    pieces: [
      { title: "Shakespeare", note: "Tragédias, linguagem e personagens que atravessam séculos.", symbol: "S", bg: "#2f3337", fg: "#e6e8ea" },
      { title: "Goethe & Fausto", note: "A curiosidade que nunca se contenta com respostas fáceis.", symbol: "G", bg: "#2f3337", fg: "#e6e8ea" },
      { title: "Flores para Algernon", note: "Inteligência, memória e o que significa mudar.", symbol: "F", bg: "#2f3337", fg: "#e6e8ea" },
      { title: "História", note: "Acontecimentos, contextos e pistas do passado.", symbol: "H", bg: "#2f3337", fg: "#e6e8ea" },
      { title: "Idiomas", note: "Português, Inglês, Mandarim, Espanhol, Coreano, Italiano e Francês.", symbol: "語", bg: "#2f3337", fg: "#e6e8ea" },
      { title: "Biblioteca comunitária", note: "Onde a vontade de procurar começou.", symbol: "B", bg: "#2f3337", fg: "#e6e8ea" }
    ]
  },
  games: {
    index: "05",
    title: "Jogos & Cultura Geek",
    pieces: [
      { title: "FNAF", note: "Mistério, teorias e narrativa escondida nos detalhes.", symbol: "✦", bg: "#2f3337", fg: "#e6e8ea" },
      { title: "Jogos otome", note: "Histórias interativas, estética e caminhos alternativos.", symbol: "♡", bg: "#2f3337", fg: "#e6e8ea" },
      { title: "Anime", note: "Referências visuais e universos que abrem a imaginação.", symbol: "✧", bg: "#2f3337", fg: "#e6e8ea" },
      { title: "Teorias", note: "Ligando pontos improváveis só pela diversão de investigar.", symbol: "?", bg: "#2f3337", fg: "#e6e8ea" },
      { title: "Edição de vídeos", note: "Ritmo, corte e narrativa visual.", symbol: "▶", bg: "#2f3337", fg: "#e6e8ea" },
      { title: "Mundos misteriosos", note: "Jogos que convidam a observar antes de responder.", symbol: "◈", bg: "#2f3337", fg: "#e6e8ea" }
    ]
  },
  curiosities: {
    index: "06",
    title: "Curiosidades",
    pieces: [
      { title: "Línguas", note: "Chinês, coreano e a curiosidade por outras formas de pensar.", symbol: "語", bg: "#315f7c", fg: "#f2f7fa" },
      { title: "Espaço", note: "Satélites, ciência e a vontade de olhar para além do óbvio.", symbol: "◉", bg: "#102f46", fg: "#c8dce8" },
      { title: "Histórias", note: "Literatura, mitologia e tudo que atravessa séculos sem perder força.", symbol: "A", bg: "#f2f7fa", fg: "#263f52" },
      { title: "Mitologias", note: "Símbolos antigos e nomes que carregam mundos inteiros.", symbol: "☾", bg: "#74070d", fg: "#ffd9b4" },
      { title: "Céu", note: "Astronomia, fenômenos celestes e perguntas sem resposta fácil.", symbol: "✧", bg: "#002642", fg: "#f2f7fa" },
      { title: "Gabinete vivo", note: "Ideias curiosas, ciência e tudo que pede uma investigação.", symbol: "?", bg: "#345511", fg: "#f0f7ee" }
    ]
  },
  photo: {
    index: "04",
    title: "Fotografia",
    pieces: [
      { title: "Meu primeiro show", note: "Noite inesquecível e música alta.", image: "assets/photo/primeiro-show.jpg", symbol: "□", bg: "#2f3337", fg: "#e6e8ea" },
      { title: "Show", note: "Luzes, energia e instantes que ficam.", image: "assets/photo/show.jpg", symbol: "◐", bg: "#2f3337", fg: "#e6e8ea" },
      { title: "Nós dois", note: "Momentos favoritos fora da rotina.", image: "assets/photo/eu-e-namorado.jpg", symbol: "⌑", bg: "#2f3337", fg: "#e6e8ea" },
      { title: "Amigas", note: "Quem faz qualquer fase ficar mais leve.", image: "assets/photo/amigas.jpg", symbol: "◒", bg: "#2f3337", fg: "#e6e8ea" },
      { title: "Sirius Workday", note: "Bastidores de projetos e tecnologia aeroespacial.", image: "assets/photo/sirius-workday.jpg", symbol: "⌖", bg: "#2f3337", fg: "#e6e8ea" },
      { title: "Semana das Engenharias", note: "Trocas, palestras e curiosidade na UFABC.", image: "assets/photo/semana-engenharias.jpg", symbol: "○", bg: "#2f3337", fg: "#e6e8ea" },
      { title: "Clube de idiomas", note: "Aprender novas línguas também é abrir novos mundos.", image: "assets/photo/clube-idiomas.jpg", symbol: "語", bg: "#2f3337", fg: "#e6e8ea" },
      { title: "Evento Ser Mais", note: "Encontros que marcam a trajetória.", image: "assets/photo/evento-sermais.jpg", symbol: "✦", bg: "#2f3337", fg: "#e6e8ea" },
      { title: "Treinando inglês", note: "Prática constante e vontade de ir além.", image: "assets/photo/treinando-ingles.jpg", symbol: "A", bg: "#2f3337", fg: "#e6e8ea" },
      { title: "Primeira promoção", note: "Um marco importante de construção profissional.", image: "assets/photo/primeira-promocao.jpg", symbol: "↗", bg: "#2f3337", fg: "#e6e8ea" },
      { title: "Retrato profissional", note: "Presença e identidade.", image: "assets/photo/profissional-azul.jpg", symbol: "◇", bg: "#2f3337", fg: "#e6e8ea" },
      { title: "Boas companhias", note: "Risos e memórias compartilhadas.", image: "assets/photo/amigas-3.jpg", symbol: "♡", bg: "#2f3337", fg: "#e6e8ea" }
    ]
  }
};

const dialog = document.querySelector("#galleryDialog");
const galleryTitle = document.querySelector("#galleryTitle");
const galleryKicker = document.querySelector("#galleryKicker");
const galleryWall = document.querySelector("#galleryWall");
const roomKeys = Object.keys(rooms);
const roomFrames = {
  music: ["blue-gold", "burgundy", "oval-burgundy", "black-oval", "brown-rectangular", "green-small"],
  craft: ["gold", "oval-burgundy", "burgundy", "bronze-oval", "green-small", "brown-rectangular"],
  library: ["brown-rectangular", "burgundy", "blue-gold", "gold", "oval-burgundy", "green-small"],
  curiosities: ["burgundy", "blue-gold", "gold", "brown-oval", "black-oval", "green-small"],
  games: ["black-oval", "oval-burgundy", "green-small", "blue-gold", "bronze-oval", "burgundy"],
  photo: ["oval-burgundy", "gold", "blue-gold", "green-small", "bronze-oval", "brown-rectangular", "burgundy", "brown-oval", "black-oval", "gold", "blue-gold", "oval-burgundy"]
};
let activeRoom = 0;

const musicTracks = [
  { title: "Depois das duas", artist: "Adicione o artista", album: "MUSEU SONORO · 01", duration: 228, cover: "", note: "Jazz, soul e músicas que deixam a noite mais bonita.", symbol: "♪", bg: "#102f46", fg: "#c8dce8", audio: "" },
  { title: "Vozes que ficam", artist: "Sade · Zoé", album: "MUSEU SONORO · 01", duration: 245, cover: "", note: "Descobertas que ganharam um lugar no acervo.", symbol: "S", bg: "#315f7c", fg: "#f2f7fa", audio: "" },
  { title: "Em repetição", artist: "Adicione o artista", album: "MUSEU SONORO · 01", duration: 198, cover: "", note: "As canções que viram trilha sonora de fases inteiras.", symbol: "↻", bg: "#6f98b3", fg: "#102f46", audio: "" },
  { title: "Lábios Rotos", artist: "Zoé", album: "MUSEU SONORO · 01", duration: 254, cover: "", note: "Uma faixa para voltar quando as palavras não são suficientes.", symbol: "Z", bg: "#78141f", fg: "#f3c8c4", audio: "" },
  { title: "Femme fatale", artist: "Adicione o artista", album: "MUSEU SONORO · 01", duration: 212, cover: "", note: "Noites de jazz, presença e uma estética que não pede licença.", symbol: "♢", bg: "#172936", fg: "#ffd9b4", audio: "" },
  { title: "Arquivo sonoro", artist: "Adicione o artista", album: "MUSEU SONORO · 01", duration: 236, cover: "", note: "Canções guardadas como fotografias de cada época.", symbol: "♫", bg: "#345511", fg: "#f2f7fa", audio: "" }
];

function formatTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  return `${m}:${String(s % 60).padStart(2, "0")}`;
}

let mpTimer = null;
let mpState = { index: 0, playing: false, elapsed: 20, shuffle: false, liked: new Set() };

function stopMusicTimer() {
  if (mpTimer) { clearInterval(mpTimer); mpTimer = null; }
}

function renderMusicRoom() {
  galleryWall.classList.add("gallery-wall--music");
  const track = musicTracks[mpState.index];
  const pct = Math.min(100, (mpState.elapsed / track.duration) * 100);
  const isLiked = mpState.liked.has(mpState.index);
  const artHtml = (t, small = false) => t.cover
    ? `<img src="${t.cover}" alt="${t.title}" />`
    : `<div class="mp-art-fallback${small ? " mp-art-fallback--sm" : ""}" style="--art-bg:${t.bg};--art-fg:${t.fg}"><span>${t.symbol}</span></div>`;

  galleryWall.innerHTML = `
    <div class="mp-stage">
      <div class="mp-device">
        <div class="mp-topbar">
          <button type="button" class="mp-icon-btn" data-mp-back aria-label="Fechar sala">‹</button>
          <span class="mp-album-label">${track.album}</span>
          <span class="mp-topbar-spacer"></span>
        </div>
        <div class="mp-cover-wrap">
          <div class="mp-cover">${artHtml(track)}</div>
        </div>
        <div class="mp-now-info">
          <h3 class="mp-track-title">${track.title}</h3>
          <p class="mp-track-artist">${track.artist}</p>
        </div>
        <div class="mp-progress">
          <input type="range" class="mp-range" min="0" max="${track.duration}" value="${Math.floor(mpState.elapsed)}" style="--pct:${pct}%" aria-label="Progresso da música" />
          <div class="mp-times">
            <span>${formatTime(mpState.elapsed)}</span>
            <span>-${formatTime(track.duration - mpState.elapsed)}</span>
          </div>
        </div>
        <div class="mp-wheel" role="group" aria-label="Controles do player">
          <button type="button" class="mp-wheel-btn mp-top${mpState.shuffle ? " is-active" : ""}" data-mp-shuffle aria-label="Aleatório" title="Aleatório">⇄</button>
          <button type="button" class="mp-wheel-btn mp-left" data-mp-prev aria-label="Anterior" title="Anterior">|◀</button>
          <button type="button" class="mp-wheel-btn mp-right" data-mp-next aria-label="Próxima" title="Próxima">▶|</button>
          <button type="button" class="mp-wheel-btn mp-bottom" data-mp-toggle aria-label="${mpState.playing ? "Pausar" : "Tocar"}" title="${mpState.playing ? "Pausar" : "Tocar"}">${mpState.playing ? "❚❚" : "▶"}</button>
          <button type="button" class="mp-wheel-center" data-mp-toggle aria-label="${mpState.playing ? "Pausar" : "Tocar"}"></button>
        </div>
      </div>

      <div class="mp-device mp-device--list">
        <div class="mp-topbar">
          <button type="button" class="mp-icon-btn" data-mp-back aria-label="Fechar sala">‹</button>
          <span class="mp-album-label">${track.album}</span>
          <span class="mp-topbar-spacer"></span>
        </div>
        <div class="mp-mini-hero">
          <button type="button" class="mp-circle-btn${isLiked ? " is-liked" : ""}" data-mp-like aria-label="Curtir">${isLiked ? "♥" : "♡"}</button>
          <div class="mp-cover mp-cover--sm">${artHtml(track, true)}</div>
          <button type="button" class="mp-circle-btn" data-mp-next aria-label="Próxima faixa">↓</button>
        </div>
        <ul class="mp-list" role="listbox" aria-label="Lista de músicas">
          ${musicTracks.map((t, i) => `
            <li class="mp-item${i === mpState.index ? " is-active" : ""}" data-mp-index="${i}" role="option" aria-selected="${i === mpState.index}">
              <span class="mp-num">${i + 1}</span>
              <span class="mp-item-text">
                <strong>${t.title}</strong>
                <small>${t.artist}</small>
              </span>
              <span class="mp-more" aria-hidden="true">⋮</span>
            </li>
          `).join("")}
        </ul>
        <div class="mp-mini-bar">
          <div class="mp-mini-thumb">${artHtml(track, true)}</div>
          <div class="mp-mini-meta">
            <strong>${track.title}</strong>
            <small>${track.note}</small>
          </div>
          <button type="button" class="mp-mini-action${isLiked ? " is-liked" : ""}" data-mp-like aria-label="Curtir">${isLiked ? "♥" : "♡"}</button>
          <button type="button" class="mp-mini-action" data-mp-toggle aria-label="${mpState.playing ? "Pausar" : "Tocar"}">${mpState.playing ? "❚❚" : "▶"}</button>
        </div>
      </div>
    </div>
  `;

  galleryWall.querySelectorAll("[data-mp-back]").forEach(b => b.addEventListener("click", () => { stopMusicTimer(); dialog.close(); }));
  galleryWall.querySelectorAll("[data-mp-toggle]").forEach(b => b.addEventListener("click", () => {
    mpState.playing = !mpState.playing;
    if (mpState.playing) {
      stopMusicTimer();
      mpTimer = setInterval(() => {
        mpState.elapsed += 1;
        if (mpState.elapsed >= musicTracks[mpState.index].duration) {
          mpState.index = mpState.shuffle
            ? Math.floor(Math.random() * musicTracks.length)
            : (mpState.index + 1) % musicTracks.length;
          mpState.elapsed = 0;
        }
        renderMusicRoom();
      }, 1000);
    } else {
      stopMusicTimer();
    }
    renderMusicRoom();
  }));
  galleryWall.querySelector("[data-mp-prev]").addEventListener("click", () => {
    mpState.index = (mpState.index - 1 + musicTracks.length) % musicTracks.length;
    mpState.elapsed = 0;
    renderMusicRoom();
  });
  galleryWall.querySelectorAll("[data-mp-next]").forEach(b => b.addEventListener("click", () => {
    mpState.index = mpState.shuffle
      ? Math.floor(Math.random() * musicTracks.length)
      : (mpState.index + 1) % musicTracks.length;
    mpState.elapsed = 0;
    renderMusicRoom();
  }));
  galleryWall.querySelector("[data-mp-shuffle]").addEventListener("click", () => {
    mpState.shuffle = !mpState.shuffle;
    renderMusicRoom();
  });
  galleryWall.querySelectorAll("[data-mp-like]").forEach(b => b.addEventListener("click", () => {
    if (mpState.liked.has(mpState.index)) mpState.liked.delete(mpState.index);
    else mpState.liked.add(mpState.index);
    renderMusicRoom();
  }));
  galleryWall.querySelectorAll("[data-mp-index]").forEach(item => item.addEventListener("click", () => {
    mpState.index = Number(item.dataset.mpIndex);
    mpState.elapsed = 0;
    renderMusicRoom();
  }));
  const range = galleryWall.querySelector(".mp-range");
  if (range) range.addEventListener("input", e => {
    mpState.elapsed = Number(e.target.value);
    renderMusicRoom();
  });
}

function openRoom(key) {
  const room = rooms[key];
  activeRoom = roomKeys.indexOf(key);
  galleryTitle.textContent = room.title;
  galleryKicker.textContent = `Acervo pessoal · Sala ${room.index}`;
  stopMusicTimer();
  if (key === "music") {
    renderMusicRoom();
  } else {
    galleryWall.classList.remove("gallery-wall--music");
    galleryWall.innerHTML = room.pieces.map((piece, index) => {
      const frame = roomFrames[key][index];
      return `
      <figure class="artwork artwork--${frame}">
        <div class="art-frame">
          <div class="art-image${piece.image ? " art-image--photo" : " art-image--ascii"}" style="--art-bg:${piece.bg};--art-fg:${piece.fg}">
            ${piece.image
              ? `<img src="${piece.image}" alt="${piece.title}" loading="lazy" />`
              : `<iframe class="art-ascii-bg" src="assets/ascii-bg.html" title="" tabindex="-1" aria-hidden="true" loading="lazy"></iframe><span class="art-symbol" aria-hidden="true">${piece.symbol}</span>`
            }
          </div>
          <img class="frame-image" src="assets/frames/frame-${frame}.png" alt="" aria-hidden="true">
        </div>
        <figcaption><h3>${piece.title}</h3><p>${piece.note}</p></figcaption>
      </figure>`;
    }).join("");
  }
  if (!dialog.open) dialog.showModal();
  galleryWall.scrollTop = 0;
}

document.querySelectorAll("[data-room]").forEach(button => {
  button.addEventListener("click", () => openRoom(button.dataset.room));
});
document.querySelector(".close-gallery").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
dialog.addEventListener("keydown", event => {
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  const direction = event.key === "ArrowRight" ? 1 : -1;
  activeRoom = (activeRoom + direction + roomKeys.length) % roomKeys.length;
  openRoom(roomKeys[activeRoom]);
});

document.querySelectorAll("[data-go-museum]").forEach(button => {
  button.addEventListener("click", () => document.querySelector("#museu").scrollIntoView({ behavior: "smooth" }));
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: .12 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

const cat = document.querySelector(".cat");
const catMessage = document.querySelector(".cat-message");
const catRoomDoor = document.querySelector("#catRoomDoor");
const catRoomDialog = document.querySelector("#catRoomDialog");
const meows = ["miau!", "por aqui?", "essa sala é minha", "prrr...", "você ouviu essa porta? ✦"];
let catClicks = 0;

try {
  catClicks = Number(sessionStorage.getItem("giovanna-cat-clicks") || 0);
} catch (error) {
  catClicks = 0;
}

function unlockCatRoom(announce = true) {
  if (!catRoomDoor) return;
  catRoomDoor.hidden = false;
  const revealDoor = () => catRoomDoor.classList.add("is-unlocked");
  if (window.requestAnimationFrame) window.requestAnimationFrame(revealDoor);
  else revealDoor();
  if (announce) {
    catMessage.textContent = "uma porta apareceu no museu ✦";
    cat.classList.add("talking");
  }
}

if (catClicks >= 5) unlockCatRoom(false);

if (cat && catMessage) {
  cat.addEventListener("click", () => {
    catClicks += 1;
    try { sessionStorage.setItem("giovanna-cat-clicks", String(catClicks)); } catch (error) { /* navegação privada */ }
    catMessage.textContent = meows[catClicks % meows.length];
    cat.classList.remove("playing");
    void cat.offsetWidth;
    cat.classList.add("playing", "talking");
    cat.style.left = `${Math.max(12, Math.min(window.innerWidth - 100, 12 + Math.random() * (window.innerWidth - 120)))}px`;
    if (catClicks === 5) unlockCatRoom();
    window.setTimeout(() => cat.classList.remove("talking"), 1700);
  });
}

if (catRoomDoor && catRoomDialog) {
  catRoomDoor.addEventListener("click", () => {
    catRoomDialog.showModal();
    window.requestAnimationFrame(() => {
      initCatGame();
      document.querySelector("#catGameCanvas").focus();
    });
  });
  const closeCatRoom = document.querySelector(".close-cat-room");
  if (closeCatRoom) closeCatRoom.addEventListener("click", () => catRoomDialog.close());
  catRoomDialog.addEventListener("click", event => { if (event.target === catRoomDialog) catRoomDialog.close(); });
}

let catGameStarted = false;
let catGameFrame = 0;

function initCatGame() {
  const canvas = document.querySelector("#catGameCanvas");
  if (!canvas || catGameStarted) return;
  catGameStarted = true;
  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingEnabled = false;
  const prompt = document.querySelector("#catGamePrompt");
  const nameLabel = document.querySelector("#catGameName");
  const W = canvas.width;
  const H = canvas.height;
  const keys = new Set();
  let selected = "tabby";
  let lastTime = performance.now();

  const floorY = 522;
  const cats = {
    tabby: { x: 350, y: floorY, vy: 0, dir: 1, moving: false, grounded: true, name: "Francisco", aiTimer: 0, targetX: 350, emote: "" },
    snowshoe: { x: 620, y: floorY, vy: 0, dir: -1, moving: false, grounded: true, name: "Antônio", aiTimer: 0, targetX: 620, emote: "" }
  };
  const catSprites = {
    tabby: new Image(),
    snowshoe: new Image()
  };
  catSprites.tabby.src = "assets/cats/tabby-game-v2.png";
  catSprites.snowshoe.src = "assets/cats/snowshoe-game-v2.png";
  const roomBackground = new Image();
  roomBackground.src = roomBackgroundUrl;
  const interactables = [
    { x: 790, label: "a estante", message: "Livros, idiomas e algumas páginas com marcas de patinhas." },
    { x: 150, label: "o arranhador", message: "A verdadeira obra de arte da sala — segundo o Francisco." },
    { x: 485, label: "a mesa", message: "Um bordado pela metade e duas xícaras decorativas." },
    { x: 96, label: "a caminha", message: "Uma caminha bordada e macia para cochilos importantes." },
    { x: 745, label: "a almofada", message: "O lugar favorito do Antônio para observar o museu." },
    { x: 480, label: "a janela", message: "Lá fora, uma noite azul; por dentro, luzinhas e folhas curiosas." },
    { x: 360, label: "o sofá azul", message: "Azul-royal, macio e oficialmente tomado pelos dois moradores." },
    { x: 860, label: "as plantas", message: "Uma pequena selva doméstica — surpreendentemente ainda inteira." }
  ];

  function pixelRect(x, y, w, h, color) { ctx.fillStyle = color; ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }
  function outlinedRect(x, y, w, h, fill, outline = "#3f2725", width = 4) { pixelRect(x, y, w, h, outline); pixelRect(x + width, y + width, w - width * 2, h - width * 2, fill); }
  function pixelLine(x0, y0, x1, y1, color, size = 4) {
    let dx = Math.abs(x1 - x0), sx = x0 < x1 ? 1 : -1;
    let dy = -Math.abs(y1 - y0), sy = y0 < y1 ? 1 : -1;
    let error = dx + dy;
    while (true) {
      pixelRect(x0, y0, size, size, color);
      if (x0 === x1 && y0 === y1) break;
      const twice = 2 * error;
      if (twice >= dy) { error += dy; x0 += sx; }
      if (twice <= dx) { error += dx; y0 += sy; }
    }
  }
  function drawRoom() {
    if (roomBackground.complete && roomBackground.naturalWidth) {
      ctx.drawImage(roomBackground, 0, 0, W, H);
    } else {
      pixelRect(0, 0, W, H, "#f0d5a7");
    }
  }

  function drawCat(cat, kind, time) {
    const bob = cat.moving ? Math.abs(Math.sin(time / 85)) * -6 : Math.sin(time / 500) * 1.5;
    const x = Math.round(cat.x);
    const y = Math.round(cat.y + bob);
    const sprite = catSprites[kind];
    ctx.save();
    ctx.fillStyle = "rgba(74,47,33,.18)";
    ctx.beginPath();
    ctx.ellipse(x, cat.y + 4, 34, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.translate(x, y);
    ctx.scale(cat.dir, 1);
    if (sprite.complete && sprite.naturalWidth) {
      const targetH = 88;
      const targetW = Math.round((sprite.naturalWidth / sprite.naturalHeight) * targetH);
      ctx.drawImage(sprite, -targetW / 2, -targetH + 8, targetW, targetH);
    }
    if (selected === kind) {
      ctx.fillStyle = "#ffe9a3";
      ctx.beginPath();
      ctx.moveTo(0, -86);
      ctx.lineTo(-7, -97);
      ctx.lineTo(7, -97);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
    if (cat.emote) { ctx.font = "bold 20px monospace"; ctx.fillStyle = "#6f452e"; ctx.fillText(cat.emote, x - 8, y - 92); }
  }

  function moveCat(cat, dx, speed) {
    if (dx) {
      cat.x = Math.max(74, Math.min(W - 74, cat.x + dx * speed));
      cat.dir = Math.sign(dx); cat.moving = true;
    } else cat.moving = false;
  }
  function jumpCat(cat) {
    if (cat.grounded) { cat.vy = -10.5; cat.grounded = false; }
  }
  function swapCat() {
    selected = selected === "tabby" ? "snowshoe" : "tabby";
    document.querySelectorAll("[data-select-cat]").forEach(button => {
      const on = button.dataset.selectCat === selected; button.classList.toggle("is-selected", on); button.setAttribute("aria-pressed", String(on));
    });
    nameLabel.textContent = `Jogando com: ${cats[selected].name}`;
    prompt.textContent = `${cats[selected].name} está pronto para explorar.`;
  }
  function interact() {
    const active = cats[selected];
    const nearest = interactables.map(item => ({ ...item, distance: Math.abs(active.x - item.x) })).sort((a,b) => a.distance - b.distance)[0];
    active.emote = nearest.distance < 100 ? "!" : "?";
    prompt.textContent = nearest.distance < 100 ? nearest.message : "Chegue mais perto de um objeto para investigar.";
    window.setTimeout(() => active.emote = "", 900);
  }

  document.querySelectorAll("[data-select-cat]").forEach(button => button.addEventListener("click", () => { if (selected !== button.dataset.selectCat) swapCat(); canvas.focus(); }));
  document.querySelectorAll("[data-game-key]").forEach(button => {
    const key = button.dataset.gameKey;
    const start = event => { event.preventDefault(); keys.add(key); canvas.focus(); };
    const stop = event => { event.preventDefault(); keys.delete(key); };
    button.addEventListener("pointerdown", start); button.addEventListener("pointerup", stop); button.addEventListener("pointercancel", stop); button.addEventListener("pointerleave", stop);
  });
  document.querySelector("[data-game-action='interact']").addEventListener("click", interact);
  document.querySelector("[data-game-action='swap']").addEventListener("click", swapCat);
  window.addEventListener("keydown", event => {
    if (!catRoomDialog.open) return;
    const map = { ArrowLeft:"left", a:"left", A:"left", ArrowRight:"right", d:"right", D:"right" };
    if (map[event.key]) { event.preventDefault(); keys.add(map[event.key]); }
    if ((event.key === " " || event.key === "ArrowUp" || event.key === "w" || event.key === "W") && !event.repeat) { event.preventDefault(); jumpCat(cats[selected]); }
    if ((event.key === "e" || event.key === "E") && !event.repeat) { event.preventDefault(); interact(); }
    if ((event.key === "q" || event.key === "Q") && !event.repeat) { event.preventDefault(); swapCat(); }
  });
  window.addEventListener("keyup", event => {
    const map = { ArrowLeft:"left", a:"left", A:"left", ArrowRight:"right", d:"right", D:"right" };
    if (map[event.key]) keys.delete(map[event.key]);
  });

  function loop(time) {
    const dt = Math.min(2, (time - lastTime) / 16.67); lastTime = time;
    if (catRoomDialog.open) {
      const active = cats[selected];
      moveCat(active, (keys.has("right") ? 1 : 0) - (keys.has("left") ? 1 : 0), 3.1 * dt);
      if (keys.has("jump")) { jumpCat(active); keys.delete("jump"); }
      Object.values(cats).forEach(gameCat => { gameCat.vy += .55 * dt; gameCat.y += gameCat.vy * dt; if (gameCat.y >= floorY) { gameCat.y = floorY; gameCat.vy = 0; gameCat.grounded = true; } });
      const companionKey = selected === "tabby" ? "snowshoe" : "tabby"; const companion = cats[companionKey];
      companion.aiTimer -= dt;
      if (companion.aiTimer <= 0 || Math.abs(companion.targetX - companion.x) < 12) {
        companion.aiTimer = 100 + Math.random() * 180; companion.targetX = 100 + Math.random() * 760;
      }
      const distance = Math.abs(companion.targetX - companion.x);
      moveCat(companion, distance > 8 ? Math.sign(companion.targetX - companion.x) : 0, 1.05 * dt);
      drawRoom();
      ["tabby","snowshoe"].sort((a,b) => cats[a].y - cats[b].y).forEach(kind => drawCat(cats[kind], kind, time));
    }
    catGameFrame = window.requestAnimationFrame(loop);
  }
  catGameFrame = window.requestAnimationFrame(loop);
}

let lastScroll = window.scrollY;
window.addEventListener("scroll", () => {
  const goingDown = window.scrollY > lastScroll;
  cat.style.transform = `scaleX(${goingDown ? 1 : -1})`;
  lastScroll = window.scrollY;
}, { passive: true });

document.querySelector("#year").textContent = new Date().getFullYear();

// Gaveta de fichário — dados dos projetos
const fdFiles = [
  {
    id: '91',
    name: 'avoiig ascii studio',
    lane: 1,
    title: 'Avoiig ASCII Studio',
    description: 'Conversor minimalista de imagens e desenhos livres para arte ASCII interativa.',
    link: 'https://github.com/avoiig/avoiig-ascii-studio',
    linkLabel: 'GitHub ↗'
  },
  {
    id: '92',
    name: 'avoiig fineline atelier',
    lane: 2,
    title: 'Avoiig Fineline Atelier',
    description: 'Conversor web de ilustrações e fotos em risco de bordado (SVG/PDF) com estética neumórfica romântica.',
    link: 'https://github.com/avoiig/avoiig-fineline-atelier',
    linkLabel: 'GitHub ↗'
  },
  {
    id: '93',
    name: 'ai usage tracker',
    lane: 1,
    title: 'AI Usage Tracker',
    description: 'Registra o consumo de ferramentas de IA (Devin, GitHub Copilot e Amazon Bedrock) por pessoa desenvolvedora e exibe o resumo mensal. API em Go, DynamoDB/LocalStack, Angular, testes unitários e integrados, e OpenAPI.',
    link: 'https://github.com/avoiig/ai-usage-tracker',
    linkLabel: 'GitHub ↗'
  },
  { id: '94', name: 'agentes de ia', lane: 1 },
  { id: '95', name: 'automação', lane: 2 },
  { id: 'O', name: '002', lane: 0, category: true },
  { id: '96', name: 'chatbot sirius', lane: 1 },
  { id: '97', name: 'currículo', lane: 2 },
  { id: '98', name: 'dados abertos', lane: 1 },
  { id: '99', name: 'data analyst', lane: 2 },
  { id: '100', name: 'etl pipeline', lane: 1 },
  { id: '101', name: 'fraude detection', lane: 2 },
  { id: '102', name: 'itau / aml', lane: 1 },
  { id: '103', name: 'perfil profissional', lane: 2 },
  { id: '104', name: 'produto de qualidade', lane: 1 },
  { id: '105', name: 'visualização', lane: 2 },
  { id: 'P', name: '010', lane: 0, category: true },
];

const fdDescriptions = [
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
  'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
  'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
];

const fdStack = document.getElementById("fileDrawerStack");
const fdCount = document.getElementById("fdCount");
const fdClose = document.getElementById("fileDrawerClose");
const fdViewport = document.querySelector(".fd-viewport");

const FD_X = [105, 420, 705];
const FD_TAB_W = 235;
const FD_STEP = 17;
const FD_EXPANSION = 134;

let fdHovered = null;
let fdPinned = null;
let fdActive = null;

function fdFolderPath(x, isCategory) {
  if (isCategory) {
    return `M ${x - 12} 36 L ${x + 2} 9 Q ${x + 6} 1 ${x + 17} 1 L ${x + FD_TAB_W - 22} 1 Q ${x + FD_TAB_W - 12} 1 ${x + FD_TAB_W - 8} 11 L ${x + FD_TAB_W + 4} 36 Z`;
  }
  return `M 16 36 L ${x - 20} 36 Q ${x - 10} 36 ${x - 5} 24 L ${x + 2} 9 Q ${x + 6} 1 ${x + 17} 1 L ${x + FD_TAB_W - 22} 1 Q ${x + FD_TAB_W - 12} 1 ${x + FD_TAB_W - 8} 11 L ${x + FD_TAB_W + 2} 29 Q ${x + FD_TAB_W + 6} 36 ${x + FD_TAB_W + 17} 36 L 982 36 Q 995 36 995 48 L 1008 219 L -8 219 L 3 49 Q 3 36 16 36 Z`;
}

const fdNodes = [];

function fdBuild() {
  if (!fdStack) return;
  fdStack.innerHTML = "";
  fdNodes.length = 0;

  fdFiles.forEach((file, index) => {
    const x = FD_X[file.lane];
    const folder = document.createElement("div");
    folder.className = "fd-folder";
    folder.style.zIndex = index + 1;

    const path = fdFolderPath(x, file.category);

    folder.innerHTML = `
      <svg viewBox="0 0 1000 220" preserveAspectRatio="none" aria-hidden="true">
        <path class="fd-main-path" d="${path}" fill="#dededc" stroke="#20201e" stroke-width="1.35" vector-effect="non-scaling-stroke"/>
        ${file.category ? `<path d="${fdFolderPath(x, true)}" fill="#171715"/>` : ''}
      </svg>
      <button class="fd-tab" type="button" aria-label="${file.category ? 'Divisória' : 'Abrir pasta'} ${file.name}" aria-expanded="false">
        <span class="fd-tab-name">${file.category ? file.id : file.name}</span>
      </button>
      <div class="fd-expand">
        <div class="fd-expand-main">
          <p class="fd-expand-kicker">${file.category ? 'Índice' : 'Arquivo'} / coleção pessoal</p>
          <p class="fd-expand-title">${file.category ? `Coleção ${file.id}` : (file.title || file.name)}</p>
          <p class="fd-expand-desc">${file.category ? 'Ideias organizadas, mais ou menos.' : (file.description || fdDescriptions[index % fdDescriptions.length])}</p>
        </div>
        <div class="fd-expand-note">
          ${file.link
            ? `<a href="${file.link}" target="_blank" rel="noopener noreferrer" class="fd-expand-note-letter" aria-label="${file.linkLabel || 'Abrir link'}" style="text-decoration:none;color:inherit;">↗</a><span class="fd-expand-note-label">${file.linkLabel || 'abrir'}</span>`
            : `<span class="fd-expand-note-letter">${file.category ? file.id : '↗'}</span><span class="fd-expand-note-label">em breve</span>`
          }
        </div>
      </div>
    `;

    const tab = folder.querySelector(".fd-tab");
    const mainPath = folder.querySelector(".fd-main-path");
    tab.style.marginLeft = (x / 10) + "%";
    tab.style.width = (FD_TAB_W / 10) + "%";

let fdHoverTimer = null;

function fdScheduleHover(nextIndex) {
  if (fdHoverTimer) clearTimeout(fdHoverTimer);
  fdHoverTimer = setTimeout(() => {
    fdHovered = nextIndex;
    fdRender();
  }, nextIndex === null ? 60 : 45);
}

    folder.addEventListener("mouseenter", () => {
      fdScheduleHover(index);
    });
    folder.addEventListener("mouseleave", () => {
      if (fdHovered === index) fdScheduleHover(null);
    });
    tab.addEventListener("click", (e) => {
      e.stopPropagation();
      if (fdPinned === index) {
        fdPinned = null;
      } else {
        fdPinned = index;
        fdHovered = null;
      }
      fdRender();
    });

    fdStack.appendChild(folder);
    fdNodes.push({ folder, tab, mainPath, file });
  });

  if (fdCount) fdCount.textContent = `${fdFiles.filter(f => !f.category).length} arquivos`;
  fdRender();
}

function fdRender() {
  if (!fdStack) return;
  if (!fdNodes.length) { fdBuild(); return; }
  fdActive = fdHovered ?? fdPinned;

  const stackHeight = fdFiles.length * FD_STEP + 70 + (fdActive !== null ? FD_EXPANSION : 0);
  fdStack.style.height = stackHeight + "px";

  fdNodes.forEach(({ folder, tab, mainPath, file }, index) => {
    const isActive = fdActive === index;
    const top = index * FD_STEP + (fdActive !== null && index > fdActive ? FD_EXPANSION : 0);
    folder.style.top = top + "px";
    folder.style.zIndex = isActive ? fdFiles.length + 10 : index + 1;
    folder.classList.toggle("fd-folder-active", isActive);
    mainPath.setAttribute("fill", isActive && !file.category ? "#eeeeb9" : "#dededc");
    tab.setAttribute("aria-expanded", String(isActive));
  });

  if (fdClose) fdClose.textContent = fdActive !== null ? 'fechar arquivo ×' : 'feito de curiosidade';
}

function fdCloseFiles() {
  fdHovered = null;
  fdPinned = null;
  fdRender();
}

fdRender();

if (fdViewport) {
  fdViewport.addEventListener("mouseleave", () => {
    fdHovered = null;
    fdRender();
  });
}

if (fdClose) {
  fdClose.addEventListener("click", fdCloseFiles);
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") fdCloseFiles();
});

