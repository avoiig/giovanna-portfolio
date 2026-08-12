// Caminho relativo simples: funciona ao abrir o index.html diretamente e também
// quando o site é publicado no GitHub Pages.
const roomBackgroundUrl = "assets/game/cozy-cat-room-v3.png";
const catSpriteUrls = {
  tabby: {
    moving: "assets/cats/tabby-game-v2.png",
    sitting: "assets/cats/tabby-sitting-front.png"
  },
  snowshoe: {
    moving: "assets/cats/snowshoe-game-v2.png",
    sitting: "assets/cats/snowshoe-sitting-front.png"
  }
};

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
  curiosities: {
    index: "03",
    title: "Interesses diversos",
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
      { title: "Luz de cidade", note: "Arquitetura, sombras e encontros pelo caminho.", symbol: "□", bg: "#102f46", fg: "#f2f7fa" },
      { title: "Instantes", note: "Os detalhes que quase passam despercebidos.", symbol: "◐", bg: "#263f52", fg: "#c8dce8" },
      { title: "Arquivo afetivo", note: "Lugares e pessoas que fizeram um momento permanecer.", symbol: "⌑", bg: "#6f98b3", fg: "#102f46" },
      { title: "Contraluz", note: "Silhuetas e sombras quando a luz vira personagem.", symbol: "◒", bg: "#74070d", fg: "#f3c8c4" },
      { title: "Pelo caminho", note: "Pequenos recortes de cidades, viagens e dias comuns.", symbol: "⌖", bg: "#345511", fg: "#f0f7ee" },
      { title: "Retratos", note: "Presenças, gestos e tudo que um rosto consegue contar.", symbol: "○", bg: "#002642", fg: "#ffd9b4" }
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
  curiosities: ["burgundy", "blue-gold", "gold", "brown-oval", "black-oval", "green-small"],
  photo: ["oval-burgundy", "gold", "blue-gold", "green-small", "bronze-oval", "brown-rectangular"]
};
let activeRoom = 0;

function openRoom(key) {
  const room = rooms[key];
  activeRoom = roomKeys.indexOf(key);
  galleryTitle.textContent = room.title;
  galleryKicker.textContent = `Acervo pessoal · Sala ${room.index}`;
  galleryWall.innerHTML = room.pieces.map((piece, index) => {
    const frame = roomFrames[key][index];
    return `
    <figure class="artwork artwork--${frame}">
      <div class="art-frame">
        <div class="art-image" style="--art-bg:${piece.bg};--art-fg:${piece.fg}">
          <span class="art-symbol" aria-hidden="true">${piece.symbol}</span>
        </div>
        <img class="frame-image" src="assets/frames/frame-${frame}.png" alt="" aria-hidden="true">
      </div>
      <figcaption><h3>${piece.title}</h3><p>${piece.note}</p></figcaption>
    </figure>`;
  }).join("");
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

catRoomDoor.addEventListener("click", () => {
  catRoomDialog.showModal();
  window.requestAnimationFrame(() => {
    initCatGame();
    document.querySelector("#catGameCanvas").focus();
  });
});
document.querySelector(".close-cat-room").addEventListener("click", () => catRoomDialog.close());
catRoomDialog.addEventListener("click", event => { if (event.target === catRoomDialog) catRoomDialog.close(); });

let catGameStarted = false;
let catGameFrame = 0;

function initCatGame() {
  const canvas = document.querySelector("#catGameCanvas");
  if (!canvas || catGameStarted) return;
  catGameStarted = true;
  const ctx = canvas.getContext("2d");
  // Os personagens usam curvas suaves, como o gatinho da entrada. O cenário
  // continua com textura de pixel art, mas sem transformar os gatos em blocos.
  ctx.imageSmoothingEnabled = true;
  const prompt = document.querySelector("#catGamePrompt");
  const nameLabel = document.querySelector("#catGameName");
  const W = canvas.width;
  const H = canvas.height;
  const keys = new Set();
  let selected = "tabby";
  let lastTime = performance.now();

  const floorY = 522;
  const cats = {
    tabby: { x: 350, y: floorY, vy: 0, dir: 1, moving: false, grounded: true, color: "#a98968", shadow: "#765941", accent: "#4b382f", muzzle: "#f3dfbd", eyes: "#d5df82", name: "Tigrado", restTimer: 80, targetX: 350, emote: "" },
    snowshoe: { x: 620, y: floorY, vy: 0, dir: -1, moving: false, grounded: true, color: "#eadbc5", shadow: "#bda78f", accent: "#493b40", muzzle: "#fff4e4", eyes: "#8cddf4", name: "Snowshoe", restTimer: 80, targetX: 620, emote: "" }
  };
  const roomBackground = new Image();
  roomBackground.src = roomBackgroundUrl;
  const catSprites = Object.fromEntries(Object.entries(catSpriteUrls).map(([kind, poses]) => {
    const loadedPoses = Object.fromEntries(Object.entries(poses).map(([pose, src]) => {
      const image = new Image();
      image.src = src;
      return [pose, image];
    }));
    return [kind, loadedPoses];
  }));
  const interactables = [
    { x: 790, label: "a estante", message: "Livros, idiomas e algumas páginas com marcas de patinhas." },
    { x: 150, label: "o arranhador", message: "A verdadeira obra de arte da sala — segundo o Tigrado." },
    { x: 485, label: "a mesa", message: "Um bordado pela metade e duas xícaras decorativas." },
    { x: 96, label: "a caminha", message: "Uma caminha bordada e macia para cochilos importantes." },
    { x: 745, label: "a almofada", message: "O lugar favorito do Snowshoe para observar o museu." },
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
    const isSitting = !cat.moving && cat.grounded;
    const sprite = catSprites[kind][isSitting ? "sitting" : "moving"];
    const walking = cat.moving ? Math.sin(time / 105) : 0;
    const breathing = Math.sin(time / 620);
    const hop = cat.moving ? -Math.abs(walking) * 2.4 : breathing * .7;
    const x = Math.round(cat.x);
    const y = Math.round(cat.y + hop);
    const width = isSitting ? (kind === "tabby" ? 108 : 112) : (kind === "tabby" ? 128 : 126);
    const ratio = sprite.naturalWidth && sprite.naturalHeight ? sprite.naturalHeight / sprite.naturalWidth : .86;
    const height = width * ratio;
    const squashX = cat.moving ? 1 + Math.abs(walking) * .025 : 1 - breathing * .006;
    const squashY = cat.moving ? 1 - Math.abs(walking) * .018 : 1 + breathing * .006;

    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = "rgba(69,43,34,.18)";
    ctx.beginPath();
    ctx.ellipse(0, 2, width * .37, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    if (sprite.complete && sprite.naturalWidth) {
      ctx.save();
      ctx.scale((isSitting ? 1 : cat.dir) * squashX, squashY);
      ctx.rotate(cat.moving ? walking * .012 : breathing * .004);
      ctx.drawImage(sprite, -width / 2, -height, width, height);
      ctx.restore();
    }

    if (selected === kind) {
      const pulse = 1 + Math.sin(time / 240) * .08;
      ctx.save();
      ctx.translate(0, -height - 11);
      ctx.scale(pulse, pulse);
      ctx.beginPath();
      ctx.moveTo(0, 5);
      ctx.bezierCurveTo(-10, -2, -7, -11, 0, -6);
      ctx.bezierCurveTo(7, -11, 10, -2, 0, 5);
      ctx.fillStyle = "#f4c96f";
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();

    if (cat.emote) {
      ctx.save();
      ctx.font = "700 24px Georgia";
      ctx.fillStyle = "#6f452e";
      ctx.textAlign = "center";
      ctx.fillText(cat.emote, x, y - height - 24);
      ctx.restore();
    }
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
      if (companion.restTimer > 0) {
        companion.restTimer -= dt;
        moveCat(companion, 0, 0);
      } else {
        const distance = Math.abs(companion.targetX - companion.x);
        if (distance < 8) {
          companion.targetX = 100 + Math.random() * 760;
          companion.restTimer = 70 + Math.random() * 140;
          moveCat(companion, 0, 0);
        } else {
          moveCat(companion, Math.sign(companion.targetX - companion.x), 1.05 * dt);
        }
      }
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
