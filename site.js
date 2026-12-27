// ---- Terminal ----
const log = document.getElementById('log'), input = document.getElementById('cmd');
const history = []; let cursor = 0;
function print(text, cls) {
  const p = document.createElement('p');
  p.textContent = text; if (cls) p.className = cls;
  log.append(p); log.scrollTop = log.scrollHeight;
}
const ps1 = '<span class="ps">┌──(<b>root㉿eren</b>)-[<i>~</i>]\n└─<b>#</b></span> ';
function echo(text) {
  const p = document.createElement('p');
  p.className = 'cmd'; p.innerHTML = ps1; p.append(text);
  log.append(p); log.scrollTop = log.scrollHeight;
}
const go = id => { document.getElementById(id).scrollIntoView(); };
const commands = {
  yardim: () => print('hakkimda      kim olduğum\negitim        nerede okuyorum\nilgiler       nelerle ilgileniyorum\nprojeler      neler yaptım\nteknolojiler  neler kullanıyorum\niletisim      bana ulaş\nsatranc       tahtadaki partiyi oynat\nkahve         fincanı doldur\ntemizle       ekranı temizle\nls, cat, whoami, id, pwd da çalışır'),
  hakkimda: () => print('Eren Uçar. Bilgisayar mühendisi adayı.'),
  egitim: () => print('Fırat Üniversitesi, Bilgisayar Mühendisliği\n2. sınıf, 2025 – devam ediyor'),
  ilgiler: () => print('Siber güvenlik, Gömülü sistemler, Web geliştirme, Masaüstü uygulamaları, Algoritmalar'),
  projeler: () => { print('Projeler bölümüne gidiliyor.'); go('projeler'); },
  teknolojiler: () => print('Java        ★★★★★\nPython      ★★★★☆\nJavaScript  ★★★☆☆\nC#          ★★★☆☆\nC           ★★☆☆☆\nC++         ★★☆☆☆\nTypeScript  ★★☆☆☆\nReact, SQLite, NumPy, Matplotlib, Git, VS Code, GitHub, AI Agents'),
  iletisim: () => print('LinkedIn  linkedin.com/in/eren-uçar\nYouTube   youtube.com/@EngineerEren\nGitHub    github.com/DevErennn'),
  satranc: () => { print('Beyaz: Morphy. 17 hamlede mat.'); start(); },
  temizle: () => log.replaceChildren(),
};
Object.assign(commands, {
  whoami: () => print('root'),
  kahve: () => { pour(4); print("     ( (\n      ) )\n   ........\n   |      |]\n   \\      /\n    '----'\nFincan doldu. Afiyet olsun!"); },
  id: () => print('uid=0(root) gid=0(root) groups=0(root)'),
  pwd: () => print('/root'),
  ls: () => print('hakkimda.txt  egitim.txt  ilgiler.txt  iletisim.txt  motto.txt  teknolojiler.txt  projeler/'),
  'cat hakkimda.txt': commands.hakkimda, 'cat egitim.txt': commands.egitim, 'cat ilgiler.txt': commands.ilgiler, 'cat iletisim.txt': commands.iletisim, 'cat teknolojiler.txt': commands.teknolojiler,
  'cat motto.txt': () => print('Born to be Wild!'),
  'cd projeler': commands.projeler,
});
const aliases = { coffee: 'kahve', 'sudo kahve': 'kahve', help: 'yardim', clear: 'temizle', chess: 'satranc', 'cd projeler/': 'cd projeler' };
const plain = s => s.trim().toLocaleLowerCase('tr').replace(/ı/g, 'i').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
function run(raw) {
  echo(raw);
  const key = plain(raw), name = Object.hasOwn(aliases, key) ? aliases[key] : key;
  if (Object.hasOwn(commands, name)) commands[name]();
  else print(`"${raw}" komutu bulunamadı. Komutları görmek için yardim yaz.`, 'err');
}
document.getElementById('form').addEventListener('submit', e => {
  e.preventDefault();
  const raw = input.value.trim(); if (!raw) return;
  history.push(raw); cursor = history.length; input.value = ''; run(raw);
});
input.addEventListener('keydown', e => {
  if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
  e.preventDefault();
  cursor = Math.max(0, Math.min(history.length, cursor + (e.key === 'ArrowUp' ? -1 : 1)));
  input.value = history[cursor] ?? '';
});

// ---- Kahve ----
let sips = 4;
function pour(n) {
  sips = n;
  const [y, scale] = [[172, .4], [150, .74], [132, .89], [114, .965], [96, 1]][n]; // yüzey, daralan cama uyar
  const surface = document.getElementById('surface');
  document.getElementById('coffee').style.transform = `translateY(${n ? y - 96 : 90}px)`;
  surface.style.transform = `translate(110px, ${y}px) scale(${scale})`;
  surface.style.opacity = n ? 1 : 0;
  document.querySelector('.steam').style.opacity = n ? 1 : 0;
  document.getElementById('cup').setAttribute('aria-label', n ? 'Kahveden bir yudum al' : 'Fincanı doldur');
  document.getElementById('cup-text').textContent = n === 4 ? 'Fincan dolu. Yudum almak için tıkla.' : n ? `Kalan kahve: %${n * 25}` : 'Kahve bitti. Doldurmak için tıkla.';
}
document.getElementById('cup').addEventListener('click', () => pour(sips ? sips - 1 : 4));

// ---- Opera Partisi: Morphy, 1858 ----
const moves = 'e2e4 e7e5 g1f3 d7d6 d2d4 c8g4 d4e5 g4f3 d1f3 d6e5 f1c4 g8f6 f3b3 d8e7 b1c3 c7c6 c1g5 b7b5 c3b5 c6b5 c4b5 b8d7 e1c1 a8d8 d1d7 d8d7 h1d1 e7e6 b5d7 f6d7 b3b8 d7b8 d1d8'.split(' ');
// Taş çizimleri: Font Awesome Free 6.7.2, CC BY 4.0 (fontawesome.com/license/free). [genişlik, çizim]
const shape = {
  k: [448, 'M224 0c17.7 0 32 14.3 32 32l0 16 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 48 152 0c22.1 0 40 17.9 40 40c0 5.3-1 10.5-3.1 15.4L368 400 80 400 3.1 215.4C1 210.5 0 205.3 0 200c0-22.1 17.9-40 40-40l152 0 0-48-16 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-16c0-17.7 14.3-32 32-32zM38.6 473.4L80 432l288 0 41.4 41.4c4.2 4.2 6.6 10 6.6 16c0 12.5-10.1 22.6-22.6 22.6L54.6 512C42.1 512 32 501.9 32 489.4c0-6 2.4-11.8 6.6-16z'],
  q: [512, 'M256 0a56 56 0 1 1 0 112A56 56 0 1 1 256 0zM134.1 143.8c3.3-13 15-23.8 30.2-23.8c12.3 0 22.6 7.2 27.7 17c12 23.2 36.2 39 64 39s52-15.8 64-39c5.1-9.8 15.4-17 27.7-17c15.3 0 27 10.8 30.2 23.8c7 27.8 32.2 48.3 62.1 48.3c10.8 0 21-2.7 29.8-7.4c8.4-4.4 18.9-4.5 27.6 .9c13 8 17.1 25 9.2 38L399.7 400 384 400l-40.4 0-175.1 0L128 400l-15.7 0L5.4 223.6c-7.9-13-3.8-30 9.2-38c8.7-5.3 19.2-5.3 27.6-.9c8.9 4.7 19 7.4 29.8 7.4c29.9 0 55.1-20.5 62.1-48.3zM256 224s0 0 0 0s0 0 0 0s0 0 0 0zM112 432l288 0 41.4 41.4c4.2 4.2 6.6 10 6.6 16c0 12.5-10.1 22.6-22.6 22.6L86.6 512C74.1 512 64 501.9 64 489.4c0-6 2.4-11.8 6.6-16L112 432z'],
  r: [448, 'M32 192L32 48c0-8.8 7.2-16 16-16l64 0c8.8 0 16 7.2 16 16l0 40c0 4.4 3.6 8 8 8l32 0c4.4 0 8-3.6 8-8l0-40c0-8.8 7.2-16 16-16l64 0c8.8 0 16 7.2 16 16l0 40c0 4.4 3.6 8 8 8l32 0c4.4 0 8-3.6 8-8l0-40c0-8.8 7.2-16 16-16l64 0c8.8 0 16 7.2 16 16l0 144c0 10.1-4.7 19.6-12.8 25.6L352 256l16 144L80 400 96 256 44.8 217.6C36.7 211.6 32 202.1 32 192zm176 96l32 0c8.8 0 16-7.2 16-16l0-48c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 48c0 8.8 7.2 16 16 16zM22.6 473.4L64 432l320 0 41.4 41.4c4.2 4.2 6.6 10 6.6 16c0 12.5-10.1 22.6-22.6 22.6L38.6 512C26.1 512 16 501.9 16 489.4c0-6 2.4-11.8 6.6-16z'],
  b: [320, 'M128 0C110.3 0 96 14.3 96 32c0 16.1 11.9 29.4 27.4 31.7C78.4 106.8 8 190 8 288c0 47.4 30.8 72.3 56 84.7L64 400l192 0 0-27.3c25.2-12.5 56-37.4 56-84.7c0-37.3-10.2-72.4-25.3-104.1l-99.4 99.4c-6.2 6.2-16.4 6.2-22.6 0s-6.2-16.4 0-22.6L270.8 154.6c-23.2-38.1-51.8-69.5-74.2-90.9C212.1 61.4 224 48.1 224 32c0-17.7-14.3-32-32-32L128 0zM48 432L6.6 473.4c-4.2 4.2-6.6 10-6.6 16C0 501.9 10.1 512 22.6 512l274.7 0c12.5 0 22.6-10.1 22.6-22.6c0-6-2.4-11.8-6.6-16L272 432 48 432z'],
  n: [448, 'M96 48L82.7 61.3C70.7 73.3 64 89.5 64 106.5l0 132.4c0 10.7 5.3 20.7 14.2 26.6l10.6 7c14.3 9.6 32.7 10.7 48.1 3l3.2-1.6c2.6-1.3 5-2.8 7.3-4.5l49.4-37c6.6-5 15.7-5 22.3 0c10.2 7.7 9.9 23.1-.7 30.3L90.4 350C73.9 361.3 64 380 64 400l320 0 28.9-159c2.1-11.3 3.1-22.8 3.1-34.3l0-14.7C416 86 330 0 224 0L83.8 0C72.9 0 64 8.9 64 19.8c0 7.5 4.2 14.3 10.9 17.7L96 48zm24 68a20 20 0 1 1 40 0 20 20 0 1 1 -40 0zM22.6 473.4c-4.2 4.2-6.6 10-6.6 16C16 501.9 26.1 512 38.6 512l370.7 0c12.5 0 22.6-10.1 22.6-22.6c0-6-2.4-11.8-6.6-16L384 432 64 432 22.6 473.4z'],
  p: [320, 'M215.5 224c29.2-18.4 48.5-50.9 48.5-88c0-57.4-46.6-104-104-104S56 78.6 56 136c0 37.1 19.4 69.6 48.5 88L96 224c-17.7 0-32 14.3-32 32c0 16.5 12.5 30 28.5 31.8L80 400l160 0L227.5 287.8c16-1.8 28.5-15.3 28.5-31.8c0-17.7-14.3-32-32-32l-8.5 0zM22.6 473.4c-4.2 4.2-6.6 10-6.6 16C16 501.9 26.1 512 38.6 512l242.7 0c12.5 0 22.6-10.1 22.6-22.6c0-6-2.4-11.8-6.6-16L256 432 64 432 22.6 473.4z'],
};
const board = document.getElementById('board'), label = document.getElementById('move'), btn = document.getElementById('play');
const cells = Array.from({ length: 64 }, (_, i) => { const d = document.createElement('div'); board.append(d); return d; });
const sq = s => (8 - s[1]) * 8 + s.charCodeAt(0) - 97;
let pos, ply, timer;
function reset() { pos = [...'rnbqkbnrpppppppp' + ' '.repeat(32) + 'PPPPPPPPRNBQKBNR']; ply = 0; }
function step() {
  const m = moves[ply++], a = sq(m.slice(0, 2)), b = sq(m.slice(2));
  pos[b] = pos[a]; pos[a] = ' ';
  if (m === 'e1c1') { pos[sq('d1')] = 'R'; pos[sq('a1')] = ' '; }
}
function draw() {
  const m = ply ? moves[ply - 1] : '', a = m && sq(m.slice(0, 2)), b = m && sq(m.slice(2));
  cells.forEach((c, i) => {
    const p = pos[i];
    const [w, d] = shape[p.toLowerCase()] ?? [];
    c.innerHTML = d ? `<svg viewBox="${(w - 512) / 2} 0 512 512"><path d="${d}"/></svg>` : '';
    c.className = [((i >> 3) + i) % 2 ? '' : 'lt', p === ' ' ? '' : p < 'a' ? 'w' : 'b', m && i === a ? 'from' : '', m && i === b ? 'to' : ''].join(' ');
  });
  label.textContent = !ply ? 'Başlangıç' : ply === moves.length ? 'Kd8, şah mat' : `${Math.ceil(ply / 2)}. hamle, ${ply % 2 ? 'beyaz' : 'siyah'}`;
}
function stop() { clearInterval(timer); timer = null; btn.textContent = ply === moves.length ? 'Baştan oynat' : 'Oynat'; }
function start() {
  if (timer) return;
  if (ply === moves.length) reset();
  btn.textContent = 'Duraklat'; draw();
  timer = setInterval(() => { step(); draw(); if (ply === moves.length) stop(); }, 1100);
}
btn.addEventListener('click', () => timer ? stop() : start());

reset(); draw(); run('whoami'); run('cat hakkimda.txt'); run('ls');
if (matchMedia('(prefers-reduced-motion: reduce)').matches) { while (ply < moves.length) step(); draw(); stop(); }
else start();
