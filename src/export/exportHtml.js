import { esc, plus1, sanitizeFilename } from '../utils/format.js';

function buildExportStyles() {
  return `
:root{box-sizing:border-box}
*{box-sizing:border-box;margin:0;padding:0}
body{font:14px/1.35 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;background:#eceef1;color:#000;min-height:100vh;display:grid;place-items:center;padding:12px}
body.dk{background:#121212;color:#f5f5f5}
button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
#app{--bg:#fff;--fg:#000;--mut:#737373;--line:#dbdbdb;--btn:#efefef;--link:#00376b;position:relative;background:var(--bg);color:var(--fg);overflow:hidden;display:flex;flex-direction:column}
body.dk #app{--bg:#000;--fg:#f5f5f5;--mut:#a8a8a8;--line:#363636;--btn:#262626;--link:#e0f1ff}
body.dk #app .box{background:#262626;--btn:#363636;--line:#555}
.btn{background:var(--btn);border-radius:8px;padding:7px 12px;font-weight:600}
.mobile{width:min(390px,100%);height:min(844px,calc(100vh - 24px));min-height:560px;border:8px solid #1c1c1e;border-radius:44px}
.pc{width:1155px;height:820px;border:1px solid var(--line);border-radius:12px;flex-direction:row!important}
#scroll{flex:1;overflow-y:auto;scrollbar-width:none}
#scroll::-webkit-scrollbar{display:none}
.pc main{max-width:935px;margin:0 auto;padding:30px 20px}
.top{display:flex;justify-content:space-between;align-items:center;padding:16px 16px 8px;font-size:20px;font-weight:700}
.head{display:flex;gap:20px;padding:8px 16px;align-items:center}
.pc .head{gap:70px;align-items:flex-start;padding:0 30px 30px}
.ring{width:90px;height:90px;border-radius:50%;padding:3px;background:linear-gradient(45deg,#feda75,#fa7e1e,#d62976,#962fbf,#4f5bd5);flex:none}
.pc .ring{width:160px;height:160px}
.ring img,.circle img{width:100%;height:100%;border-radius:50%;object-fit:cover;border:3px solid var(--bg);display:block}
.info{flex:1;min-width:0}
.stats{display:flex;justify-content:space-between;margin-top:6px}
.pc .stats{justify-content:flex-start;gap:40px;margin:14px 0}
.stats b{display:block;font-size:17px}
.pc .stats b{display:inline;font-size:16px}
.bio{padding:4px 16px}.pc .bio{padding:0}
.bio-text{white-space:pre-wrap;overflow-wrap:anywhere}
.row{display:flex;gap:6px;padding:10px 16px}.pc .row{padding:14px 0 0}
.row .btn{flex:1}
.hls{display:flex;gap:14px;overflow-x:auto;padding:8px 16px 14px;scrollbar-width:none}
.hls::-webkit-scrollbar{display:none}
.hl{width:72px;flex:none;text-align:center;font-size:12px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.pc .hl{width:90px}
.circle{width:100%;aspect-ratio:1;border-radius:50%;border:2px solid var(--line);display:grid;place-items:center;margin-bottom:4px;overflow:hidden}
.tabs{display:flex;border-top:1px solid var(--line)}
.tabs button{flex:1;padding:10px;border-bottom:1px solid transparent;color:var(--mut);display:flex;justify-content:center}
.tabs button.on{color:var(--fg);border-color:var(--fg)}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1px}
.pc .grid{gap:5px}
.grid.sq .cell{aspect-ratio:1}
.cell{position:relative;aspect-ratio:3/4;cursor:pointer;user-select:none}
.cell img{width:100%;height:100%;object-fit:cover;display:block}
.cell svg{position:absolute;top:7px;right:7px;color:#fff}
nav{display:flex;justify-content:space-around;align-items:center;padding:10px;border-top:1px solid var(--line)}
.pc nav{order:-1;flex-direction:column;justify-content:flex-start;align-items:stretch;width:220px;gap:6px;border:0;border-right:1px solid var(--line);padding:24px 12px}
nav button{display:flex;gap:14px;align-items:center;padding:4px}
.pc nav button{padding:12px}
nav span{display:none}.pc nav span{display:inline}
nav b{display:none}.pc nav b{display:block;font-size:20px;padding:0 12px 20px}
nav img{width:26px;height:26px;border-radius:50%;object-fit:cover}
.empty{text-align:center;color:var(--mut);padding:50px 20px}
.ov{position:absolute;inset:0;background:#000a;display:grid;place-items:center;z-index:5;padding:12px}
.box{background:var(--bg);border-radius:14px;width:min(420px,100%);max-height:100%;overflow:auto;padding:14px;display:flex;flex-direction:column;gap:10px}
.line{display:flex;gap:8px;align-items:center;justify-content:space-between}
.car{position:relative;overflow:hidden;flex:none;touch-action:pan-y;user-select:none}
.track{display:flex;align-items:flex-start;transition:transform .25s}
.track img{width:100%;flex:none;pointer-events:none}
.car button{position:absolute;top:45%;background:#000a;color:#fff;border-radius:50%;width:30px;height:30px}
#count{position:absolute;top:8px;right:8px;background:#000a;color:#fff;border-radius:12px;padding:2px 9px;font-size:12px}
.dots{display:flex;gap:4px;justify-content:center}
.dots i{width:6px;height:6px;border-radius:50%;background:var(--line)}
.dots i.on{background:#0095f6}
.story{position:absolute;inset:0;background:#000;color:#fff;z-index:6;display:flex;justify-content:center;align-items:center;container-type:size}
.stage{position:relative;width:min(100cqw,56.25cqh);aspect-ratio:9/16}
.stage>img{width:100%;height:100%;object-fit:cover}
.bars{position:absolute;top:10px;left:10px;right:10px;display:flex;gap:4px}
.bars i{flex:1;height:2px;background:#fff5}
.bars i.done{background:#fff}
.bars i.now{background:linear-gradient(#fff,#fff) no-repeat #fff5;animation:p 5s linear forwards}
@keyframes p{from{background-size:0 100%}to{background-size:100% 100%}}
.story .line{position:absolute;top:22px;left:12px;right:12px;z-index:2;text-shadow:0 0 4px #000}
.zone{position:absolute;top:60px;bottom:0;width:40%;color:#fff}
`.trim();
}

function buildExportScript(profile) {
  const safeData = JSON.stringify({
    user: profile.user,
    name: profile.name,
    cat: profile.cat,
    bio: profile.bio,
    link: profile.link,
    music: profile.music,
    followers: profile.followers,
    following: profile.following,
    avatar: profile.avatar,
    mode: profile.mode,
    dark: profile.dark,
    grid: profile.grid,
    followed: Boolean(profile.followed),
    posts: profile.posts,
    hl: profile.hl,
  }).replace(/<\/script/gi, '<\\/script');

  return `
const P = ${safeData};
const $ = s => document.querySelector(s);
const app = $('#app');
const esc = ${esc.toString()};
const plus1 = ${plus1.toString()};
let tab = 0, cur = 0, sx = null, storyT = null;

const SVG = {
  back: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',
  more: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/><circle cx="5" cy="12" r="1.5"/></svg>',
  grid: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/></svg>',
  tag: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><circle cx="12" cy="11" r="3"/><path d="M7 22v-1a5 5 0 0 1 10 0v1"/></svg>',
  home: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',
  search: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
  heart: f => '<svg width="22" height="22" viewBox="0 0 24 24" fill="' + (f ? '#ff3040' : 'none') + '" stroke="' + (f ? '#ff3040' : 'currentColor') + '" stroke-width="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>'
};

function fit() {
  app.style.zoom = P.mode === 'pc' ? Math.min(1, (innerWidth - 24) / 1155, (innerHeight - 24) / 820) : 1;
}
addEventListener('resize', fit);

function render() {
  const pc = P.mode === 'pc';
  const y = $('#scroll')?.scrollTop || 0;
  document.body.className = P.dark ? 'dk' : '';
  app.className = P.mode;
  fit();
  const followers = P.followed ? plus1(P.followers) : P.followers;
  const stats = '<div class="stats"><div><b>' + P.posts.length + '</b> publicaciones</div><div><b>' + esc(followers) + '</b> seguidores</div><div><b>' + esc(P.following) + '</b> seguidos</div></div>';
  const bio = '<div class="bio">' +
    (P.name.trim() ? '<div><b>' + esc(P.name) + '</b></div>' : '') +
    (P.cat.trim() ? '<div style="color:var(--mut)">' + esc(P.cat) + '</div>' : '') +
    (P.bio.trim() ? '<div class="bio-text">' + esc(P.bio) + '</div>' : '') +
    (P.link.trim() ? '<div style="color:var(--link)">🔗 ' + esc(P.link) + '</div>' : '') +
    (P.music.trim() ? '<div>' + esc(P.music) + '</div>' : '') +
    '</div>';
  const btns = '<div class="row"><button class="btn" data-a="follow" style="' + (P.followed ? '' : 'background:#0095f6;color:#fff') + '">' + (P.followed ? 'Siguiendo' : 'Seguir') + '</button><button class="btn" type="button">Mensaje</button></div>';
  const av = '<div class="ring"><img src="' + P.avatar + '" alt="Foto de perfil"></div>';
  const hls = P.hl.map(h => '<button class="hl" data-a="story" data-id="' + h.id + '"><div class="circle"><img src="' + h.cover + '" alt=""></div>' + esc(h.title) + '</button>').join('');
  const grid = P.posts.length
    ? '<div class="grid ' + (P.grid === '11' ? 'sq' : '') + '">' + P.posts.map(p => '<div class="cell" data-a="post" data-id="' + p.id + '"><img src="' + p.imgs[0] + '" alt="' + esc(p.caption) + '">' + (p.imgs.length > 1 ? '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M8 3h10a3 3 0 0 1 3 3v10h-2V6a1 1 0 0 0-1-1H8z"/><rect x="3" y="7" width="14" height="14" rx="3"/></svg>' : '') + '</div>').join('') + '</div>'
    : '<div class="empty">Aún no hay publicaciones.</div>';

  app.innerHTML = '<div id="scroll"><main>' +
    (pc ? '' : '<div class="top">' + SVG.back + '<span>' + esc(P.user) + '</span>' + SVG.more + '</div>') +
    '<div class="head">' + av + '<div class="info">' + (pc ? '<div class="top" style="padding:0;justify-content:flex-start">' + esc(P.user) + '</div>' + stats + bio + btns : stats) + '</div></div>' +
    (pc ? '' : bio + btns) +
    '<div class="hls">' + hls + '</div>' +
    '<div class="tabs"><button data-a="tab" data-id="0" class="' + (tab === 0 ? 'on' : '') + '">' + SVG.grid + '</button><button data-a="tab" data-id="1" class="' + (tab === 1 ? 'on' : '') + '">' + SVG.tag + '</button></div>' +
    (tab ? '<div class="empty">Aún no hay fotos en las que te hayan etiquetado.</div>' : grid) +
    '</main></div>' +
    '<nav><b>SocialPreview</b><button>' + SVG.home + '<span>Inicio</span></button><button>' + SVG.search + '<span>Buscar</span></button><button>' + SVG.heart(false) + '<span>Notificaciones</span></button><button><img src="' + P.avatar + '" alt=""><span>Perfil</span></button></nav>';
  $('#scroll').scrollTop = y;
}

function closeOv() {
  clearTimeout(storyT);
  app.querySelector('.ov,.story')?.remove();
}

function go(n) {
  const t = $('.track');
  if (!t) return;
  const len = t.children.length;
  cur = Math.max(0, Math.min(len - 1, n));
  t.style.transform = 'translateX(-' + cur * 100 + '%)';
  if (len < 2) return;
  $('#count').textContent = (cur + 1) + '/' + len;
  document.querySelectorAll('.dots i').forEach((d, i) => d.className = i === cur ? 'on' : '');
  $('#prev').hidden = cur === 0;
  $('#next').hidden = cur === len - 1;
}

function openPost(id, n = 0) {
  closeOv();
  const p = P.posts.find(x => x.id === id);
  if (!p) return;
  const many = p.imgs.length > 1;
  const imgs = p.imgs.map(s => '<img src="' + s + '" alt="" style="' + (p.ratio ? 'aspect-ratio:' + p.ratio + ';object-fit:cover' : '') + '">').join('');
  const comments = p.comments.map(c => '<div><b>invitado</b> ' + esc(c) + '</div>').join('');
  app.insertAdjacentHTML('beforeend', '<div class="ov"><div class="box"><div class="line"><b>' + esc(P.user) + '</b><button data-a="close">✕</button></div><div class="car"><div class="track">' + imgs + '</div>' + (many ? '<span id="count"></span><button id="prev" style="left:8px" data-a="go" data-n="-1">‹</button><button id="next" style="right:8px" data-a="go" data-n="1">›</button>' : '') + '</div>' + (many ? '<div class="dots">' + p.imgs.map(() => '<i></i>').join('') + '</div>' : '') + '<div class="line"><button data-a="like" data-id="' + id + '">' + SVG.heart(p.liked) + '</button><b>' + (p.likes + (p.liked ? 1 : 0)) + ' Me gusta</b></div><div><b>' + esc(P.user) + '</b> ' + esc(p.caption) + '</div>' + comments + '</div></div>');
  go(n);
}

function openStory(id, n = 0) {
  closeOv();
  const h = P.hl.find(x => x.id === id);
  if (!h || n >= h.items.length) return;
  n = Math.max(0, n);
  app.insertAdjacentHTML('beforeend', '<div class="story"><div class="stage"><img src="' + h.items[n] + '" alt=""><button class="zone" style="left:0" data-a="story" data-id="' + id + '" data-n="' + (n - 1) + '">‹</button><button class="zone" style="right:0" data-a="story" data-id="' + id + '" data-n="' + (n + 1) + '">›</button><div class="bars">' + h.items.map((_, i) => '<i class="' + (i < n ? 'done' : i === n ? 'now' : '') + '"></i>').join('') + '</div><div class="line"><b>' + esc(h.title) + '</b><button data-a="close">✕</button></div></div></div>');
  storyT = setTimeout(() => openStory(id, n + 1), 5000);
}

app.addEventListener('pointerdown', e => { sx = e.target.closest('.car') && !e.target.closest('button') ? e.clientX : null; });
addEventListener('pointerup', e => { if (sx !== null && Math.abs(e.clientX - sx) > 40) go(cur + (e.clientX < sx ? 1 : -1)); sx = null; });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeOv(); });
document.addEventListener('click', e => {
  const b = e.target.closest('[data-a]');
  if (!b) return;
  const { a, id } = b.dataset;
  const n = +b.dataset.n || 0;
  if (a === 'follow') { P.followed = !P.followed; render(); }
  else if (a === 'tab') { tab = +id; render(); }
  else if (a === 'post') openPost(id);
  else if (a === 'go') go(cur + n);
  else if (a === 'like') { const p = P.posts.find(x => x.id === id); if (p) { p.liked = !p.liked; openPost(id, cur); } }
  else if (a === 'story') openStory(id, n);
  else if (a === 'close') closeOv();
});

render();
`.trim();
}

/**
 * Generates a self-contained, read-only interactive HTML document for the given profile.
 * @param {object} profile
 * @returns {string}
 */
export function generateProfileHtml(profile) {
  const title = `${esc(profile.name)} (@${esc(profile.user)}) · SocialPreview`;
  return `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
<style>${buildExportStyles()}</style>
</head>
<body class="${profile.dark ? 'dk' : ''}">
<div id="app"></div>
<script>${buildExportScript(profile)}</script>
</body>
</html>`;
}

/**
 * Triggers a browser download of the self-contained HTML profile file.
 * @param {object} profile
 * @returns {string} The downloaded filename.
 */
export function downloadProfileHtml(profile) {
  const filename = `perfil-${sanitizeFilename(profile.user)}.html`;
  const html = generateProfileHtml(profile);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return filename;
}
