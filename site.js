(() => {
const $ = (q, e = document) => e.querySelector(q), all = (q, e = document) => [...e.querySelectorAll(q)];
/* The release details live in release.js. A half-filled release never shows a download. */
const R = window.RELEASE || {}, GET = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 11l5 5 5-5M5 20h14"/></svg><span>Download for Google TV</span>';
const lacks = [['file', /^https:\/\/\S+\.apk$/i], ['code', /^\d+$/], ['version', /\S/], ['size', /\S/], ['sha256', /^[0-9a-f]{64}$/i]].filter(([k, ok]) => !ok.test(R[k] || '')).map(([k]) => k);
if (R.live && lacks.length) console.warn('release.js: the download stays off until these are right: ' + lacks.join(', '));
if (R.live && !lacks.length) {
  document.body.dataset.live = 'yes';
  all('[data-get]').forEach(e => { const a = document.createElement('a'); a.className = 'btn'; a.href = R.file; a.innerHTML = GET; e.replaceWith(a); });
  $('[data-code]').textContent = R.code;
  all('[data-r]').forEach(d => { d.textContent = R[d.dataset.r]; d.hidden = d.previousElementSibling.hidden = false; });
}
if (R.video) { $('#film').closest('section').hidden = false; $('#clip').hidden = false; const v = document.createElement('video'); Object.assign(v, {src: R.video, poster: R.poster || '', controls: true, muted: true, playsInline: true, preload: R.poster ? 'none' : 'metadata'}); v.setAttribute('aria-label', 'Onani Launcher in use on a real TV'); v.addEventListener('click', e => { if (v.paused && !v.currentTime && e.offsetY < v.clientHeight * .8) setTimeout(() => { if (v.paused && !v.currentTime) v.play().catch(() => {}); }, 200); }); $('#film').replaceChildren(v); }
if (R.contact) { $('#contact').hidden = false; const a = document.createElement('a'), web = /^https:\/\//.test(R.contact); a.href = web ? R.contact : 'mailto:' + R.contact; a.textContent = web ? R.contact.replace(/^https:\/\//, '') : R.contact; $('#contact').replaceChildren('Something else? Write to ', a, '.'); }
$('#copy').onclick = async e => { try { await navigator.clipboard.writeText($('#cmd').textContent); e.target.textContent = 'Copied'; } catch { getSelection().selectAllChildren($('#cmd')); e.target.textContent = 'Selected'; } };
})();

/* The launcher itself, moving, for Lean in. go(app, at, fact) is one press: at 0 the app is picked in the dock, 1 and up are the steps along its row.
   Sizes, order, times and easing are the launcher's own (../launcher-motion.md). The CSS holds the ones that are plain changes of size or colour. */
window.launcher = tv => {
  const all = (q, e = tv) => [...e.querySelectorAll(q)], E = 'cubic-bezier(.22,1,.36,1)', px = n => (n / 19.2).toFixed(3) + 'em';
  const play = (e, a, b, ms, delay = 0, fill = 'backwards') => e.animate([a, b], {duration: ms, easing: E, delay, fill});
  const views = all('.view'), tiles = all('.d'), order = tiles.map(t => t.dataset.d), bgs = all('.bg'); let was = {app: '', at: -1}, bg = null, glow = '', runs = [];
  const tune = tv.querySelector('.tune'), door = tv.querySelector('.door');
  /* how far the row has slid: the card before the picked one stands at the left margin */
  const slid = {film: at => at < 3 ? 0 : -432 * (at - 2), note: at => at < 5 ? 0 : -874 - 252 * (at - 5)};
  function back(b, dir, quick) { // the picture behind: crossfades while it slides, the old one leaves the other way
    if (b === bg) return; const old = bg; bg = b; runs.forEach(r => r.cancel()); runs = [];
    bgs.forEach(e => { e.classList.toggle('here', e === b); e.classList.toggle('was', e === old); }); if (quick || !old) return;
    runs = [play(b, {opacity: 0}, {opacity: 1}, 600, 70), play(b, {transform: `translateX(${px(60 * dir)})`}, {transform: 'none'}, 1300, 70), play(old, {transform: 'none'}, {transform: `translateX(${px(-36 * dir)})`}, 900, 0, 'both')];
  }
  function go(app, at, fact, quick) {
    if (app === was.app && at === was.at && !!fact === was.fact) return; const fresh = app !== was.app, moved = fresh || at !== was.at, dir = (fresh && was.app ? order.indexOf(app) - order.indexOf(was.app) : at - was.at) < 0 ? -1 : 1, v = views.find(e => e.dataset.app === app); was = {app, at, fact: !!fact};
    views.forEach(e => e.classList.toggle('here', e === v)); tv.classList.toggle('up', at > 0);
    tiles.forEach(t => { const mine = t.dataset.d === app, f = mine && (!at || at === 5 && app === 'play'); t.classList.toggle('own', mine && at > 0); t.classList.toggle('f', f); t.style.background = f ? v.dataset.hit : ''; });
    const page = app === 'sky' || app === 'grid' && at > 0, paged = tv.classList.contains('page'); tv.classList.toggle('page', page); tv.classList.toggle('hold', app === 'play' && at > 7); tune.classList.toggle('here', !page && !['note', 'radio'].includes(app));
    if (page && !paged && !quick) play(app === 'sky' ? v : v.querySelector('.apps'), {opacity: 0, transform: 'scale(1.03)'}, {opacity: 1, transform: 'none'}, 380);
    if (app === 'grid') all('.apps div', v).forEach((e, i) => e.classList.toggle('on', i === [0, 0, 1, 11, 12][at] && at > 0));
    if (app === 'play') all('.pills b', v).forEach((e, i) => e.classList.toggle('on', i === at - 8));
    const opens = app === 'play' && at === 5; if (opens && !door.classList.contains('here') && !quick) { const i = order.indexOf(app), spot = `${px(164 + 164 * i)} ${px(892)}`; door.style.background = v.dataset.hit; door.animate([{clipPath: `circle(0em at ${spot})`}, {clipPath: `circle(112em at ${spot})`}], {duration: 650, easing: E}); [...door.children].forEach(e => play(e, {opacity: 0}, {opacity: 1}, 325, 325)); } if (opens) door.style.background = v.dataset.hit; door.classList.toggle('here', opens);
    if (app === 'sky') { const d = at > 1 ? 1 : 0; v.classList.toggle('next', !!d); all('.week div', v).forEach((e, i) => e.classList.toggle('on', i === d)); glow = d ? '125,179,222' : '70,90,170'; return; }
    all('.row', v)[0].style.transform = `translateX(${px(slid[app] ? slid[app](at) : 0)})`;
    all('[data-i]', v).forEach(c => { const i = +c.dataset.i, turns = c.matches('.d8') ? [...c.querySelectorAll('.new')] : [], on = i === at || turns.length && at > i && at <= i + turns.length, left = c.querySelector('.left'); if (on && moved && !quick && c.matches('.v')) { const m = c.querySelector('img'); m.animate([{transform: 'none', easing: E}, {transform: 'scale(1.08)', easing: E}, {transform: 'none'}], {duration: 840}); } c.classList.toggle('on', on); c.classList.toggle('told', on && !!fact); if (turns.length) { c.classList.toggle('rolled', at > i); turns.forEach((e, n) => { const here = at === i + 1 + n; e.classList.toggle('mv', !quick && (here || e.classList.contains('here'))); e.classList.toggle('here', here); e.classList.toggle('gone', at > i + 1 + n); }); } if (left) { const n = !fact && i === at + 1; left.classList.toggle('here', n); c.classList.toggle('hint', n); } });
    const lab = v.querySelector('.lab'); if (lab) lab.classList.toggle('high', app === 'film' && at > 0);
    const card = v.querySelector('.play'); if (card) { card.classList.toggle('opened', at > 0 && at < 4); card.classList.toggle('ring', at === 1); card.classList.toggle('told', !!fact && at > 0 && at < 4); all('.k i', card).forEach((k, m) => k.classList.toggle('lit', at === m + 1 && at > 1)); }
    if (!moved) return;
    const says = all('.say', v), say = says.find(e => e.dataset.at.split(' ').includes(String(at))) || says[0], same = !fresh && say.classList.contains('here'); says.forEach(e => e.classList.toggle('here', e === say)); glow = say.dataset.glow;
    back(bgs.find(e => e.dataset.b === say.dataset.bg), dir, quick); if (quick || same) return;
    if (fresh) { play(v.querySelector('.shelf'), {transform: `translateX(${px(33 * dir)})`}, {transform: 'none'}, 900); play(v.querySelector('.slide'), {opacity: 0, transform: `translateX(${px(36 * dir)})`}, {opacity: 1, transform: 'none'}, 320); }
    play(say, {transform: `translateX(${px(21 * dir)})`}, {transform: 'none'}, 900); [...say.children].forEach(e => play(e, {opacity: 0, transform: `translateY(${px(8)})`}, {opacity: 1, transform: 'none'}, 300));
  }
  return {go, glow: () => glow, state: () => `${was.app}${was.at}${was.fact ? '*' : ''}`};
};
/* The look of the day: words and tiles change at once, only the picture crossfades */
window.dresser = tv => { const looks = [...tv.querySelectorAll('.tv')]; let look = 0, tidy = 0; return i => {
  if (i === look) return; const old = looks[look], next = looks[i]; look = i; clearTimeout(tidy); const clear = () => looks.forEach((e, m) => { e.classList.remove('bare'); e.style.opacity = m === look ? 1 : 0; e.style.visibility = m === look ? 'visible' : 'hidden'; e.style.zIndex = ''; });
  clear(); old.style.opacity = 1; old.style.visibility = 'visible'; old.classList.add('bare'); next.style.zIndex = 2; next.querySelector('.bg').animate([{opacity: 0}, {opacity: 1}], {duration: 600, easing: 'cubic-bezier(.22,1,.36,1)'}); tidy = setTimeout(clear, 620);
}; };
/* Recent apps: r steps back in time. [left edge, scale, how strong the picture is], counted from the chosen card */
window.recents = tv => {
  const P = {'-1': [1629, .88, .7], 0: [677, .94, 1], 1: [389, .88, .7], 2: [231, .82, .5], 3: [144, .76, .34], 4: [96, .70, .22], 5: [70, .64, 0]}, q = s => [...tv.querySelectorAll(s)]; let now = 0;
  return r => { if (r === now) return; now = r; q('.fan div').forEach((e, i) => { const d = Math.max(-1, Math.min(5, i - r)), [x, k, o] = P[d]; e.style.transform = `translate(${(x / 19.2).toFixed(3)}em,0) scale(${k})`; e.style.zIndex = 9 - Math.abs(i - r); e.firstElementChild.style.opacity = i < r - 1 ? 0 : o; }); q('.say').forEach((e, i) => e.classList.toggle('gone', i !== r)); q('.bg').forEach((e, i) => { e.classList.toggle('on', i === r); e.classList.toggle('off', i !== r); }); };
};

/* The blend, in motion. The page scrolls as any page does. Each part's TV comes up, stays put while the scroll works through its screen, one press at a time, and then the page goes on.
   The scroll decides when a press happens and how close the TV is. live.js plays what the launcher does, at the launcher's own speed. Scrolling back undoes it. */
(() => {
const $ = (q, e = document) => e.querySelector(q), all = (q, e = document) => [...e.querySelectorAll(q)];
const able = 'animate' in Element.prototype && 'IntersectionObserver' in window && CSS.supports('position', 'sticky'), main = $('.l5');
const calm = matchMedia('(prefers-reduced-motion: reduce)'); if (!able || calm.matches || !main) return;
const clamp = x => Math.min(1, Math.max(0, x)), part = (x, a, b) => clamp((x - a) / (b - a)), smooth = t => t * t * (3 - 2 * t), E = 'cubic-bezier(.22,1,.36,1)', BAR = $('.pick') ? 52 : 0; // the switcher's height, on the page that compares layouts
/* z: how close the TV comes, y: the height on the screen it leans towards. len: how long the TV stays, in screens.
   cues: [how far into it, app, step along its row, 1 when Claude's words show]. Recent apps and the look of the day: [how far, which] */
const PARTS = [
  {z: 1.2, y: 46, len: .8, cues: [[0, 'film', 0], [.14, 'film', 1], [.34, 'film', 2], [.54, 'film', 3]]},
  {z: 1.3, y: 44, len: 1.15, cues: [[0, 'note', 0], [.12, 'note', 1], [.28, 'note', 2], [.42, 'note', 3], [.58, 'note', 4], [.76, 'note', 5], [.94, 'note', 6]]},
  {z: 1.34, y: 44, len: .9, cues: [[0, 'note', 2], [.16, 'note', 2, 1], [.48, 'film', 2], [.64, 'film', 2, 1]]},
  {z: 1.16, y: 30, len: 1.1, cues: [[0, 'grid', 0], [.1, 'grid', 1], [.22, 'grid', 2], [.32, 'grid', 3], [.46, 'play', 0], [.58, 'play', 8], [.72, 'play', 9], [.88, 'play', 5]]},
  {z: 1.08, y: 42, len: .6, cues: [[0, 0], [.18, 1], [.4, 2]]},
  {z: 1.24, y: 46, len: 1.5, cues: [[0, 'ball', 0], [.12, 'ball', 1], [.28, 'ball', 2], [.44, 'ball', 3], [.6, 'ball', 4], [.76, 'ball', 5], [1, 'flag', 0], [1.14, 'flag', 1], [1.3, 'flag', 2]]},
  {z: 1.08, y: 50, len: .45, cues: [[0, 'sky', 1], [.2, 'sky', 2]]},
  {z: 1, y: 50, len: .65, cues: [[0, 0], [.2, 1], [.44, 2]]}];
const runs = all('.run5', main).map((e, i) => { const tv = $('.telly', e), act = $('.act', e), p = {...PARTS[i], e, pane: $('.pane5', e), orbs: $('.orbs5', e), sheen: $('.sheen5', e), tv, bar: $('.line5 i', e), cue: null};
  if (act) { tv.classList.add('live-on'); p.live = launcher(act); } else p.step = $('.recents', e) ? recents($('.recents', e)) : dresser(tv); p.by = $('.by', e); p.days = all('.day5 li', e); return p; });
let vh = 0, paneH = 0, on = false;
function measure() {
  const w = document.documentElement.clientWidth || innerWidth, h = innerHeight; if (!main.offsetHeight) return;
  on = h >= 560; main.classList.toggle('go5', on); if (!on) { vh = 0; runs.forEach(p => { p.e.style.height = ''; }); return; }
  vh = h - BAR; const small = w <= 820, pad = Math.max(w * .024, 12), W = w - 2 * pad; paneH = vh - 94;
  runs.forEach((p, i) => { const say = $('.say5', p.e), right = i % 2, set = (k, v) => p.pane.style.setProperty('--' + k, v); let T, tx, ty, sw, sx;
    if (small) { T = Math.min(W - 24, (paneH - 300) * 16 / 9); sw = W - 24; sx = 12; tx = (W - T) / 2; set('sw', sw + 'px'); const free = paneH - 12 - say.offsetHeight; ty = Math.max(12, (free - T * .6215) / 2); }
    else { sw = Math.min(400, Math.max(300, W * .28)); const edge = Math.min(48, W * .034); T = Math.min(W - sw - edge * 3, (paneH - 56) / .6215 * .88); const gap = (W - sw - T - edge * 2) / 2; sx = right ? W - edge - sw : edge; tx = right ? edge + gap / 2 : W - edge - T - gap / 2; ty = (paneH - T * .6215) / 2 + T * .008; }
    Object.entries({T: T + 'px', tx: tx + 'px', ty: ty + 'px', sw: sw + 'px', sx: sx + 'px', spot: p.y + '%'}).forEach(([k, v]) => set(k, v)); p.e.style.height = Math.round(paneH + p.len * vh + 26) + 'px'; });
}
function press(p, x, quick) {
  let q = p.cues[0]; p.cues.forEach(c => { if (x >= c[0]) q = c; }); if (q === p.cue) return; p.cue = q;
  if (p.live) p.live.go(q[1], q[2], q[3], quick); else p.step(q[1]);
  if (p.by) p.by.classList.toggle('wait', !q[3]); p.days.forEach((d, i) => d.classList.toggle('on', i === q[1]));
}
function draw() {
  if (!vh) return; const at = BAR + 80;
  runs.forEach(p => { const top = p.e.getBoundingClientRect().top, x = (at - top) / vh; if (top > innerHeight + 80 || x > p.len + 1.1) { if (p.cue && !p.away) { p.away = true; press(p, x < 0 ? 0 : p.len, true); } return; } p.away = false;
    press(p, x, !p.cue); const near = smooth(part(x, .02, .2)) * (1 - smooth(part(x, p.len - .14, p.len))), come = smooth(part(x, -.8, -.05)); // it comes up, comes closer, and goes back before the page moves on
    const z = (.92 + .08 * come) * (1 + (p.z - 1) * near), y = (1 - come) * 54; p.tv.style.transform = z === 1 && !y ? '' : `translateY(${y.toFixed(1)}px) scale(${z.toFixed(4)})`;
    /* the light behind the glass drifts, and a gleam crosses the glass once while its TV is up */
    p.orbs.style.transform = `translate3d(${(-5 * clamp(x / p.len + .2)).toFixed(2)}%,${(4 * clamp(x + .6)).toFixed(2)}%,0) scale(1.16)`; p.sheen.style.transform = `translate3d(${(-130 + 330 * smooth(part(x, -.5, p.len * .8))).toFixed(1)}%,0,0) skewX(-18deg)`;
    p.bar.style.transform = `scaleX(${clamp(x / p.len).toFixed(4)})`; });
}
/* The first TV: pick an app, below it or on the screen itself */
const first = $('.first5', main), home = launcher($('.act', first)), chips = all('[data-app5]', main), show = k => { const was = first.classList.contains('live-on'); first.classList.add('live-on'); home.go(k, 0, 0, !was); if (!was) $('.act', first).animate([{opacity: 0}, {opacity: 1}], {duration: 420, easing: E}); chips.forEach(c => c.setAttribute('aria-pressed', c.dataset.app5 === k)); };
chips.forEach(c => { c.onclick = () => show(c.dataset.app5); }); $('.screen', first).onclick = e => { const d = e.target.closest('.d'); if (d && chips.some(c => c.dataset.app5 === d.dataset.d)) show(d.dataset.d); };
addEventListener('resize', () => { if (main.offsetHeight) { measure(); draw(); } }); calm.addEventListener('change', () => location.reload());
measure(); draw(); window.blendFlow = {measure, draw, runs, home, state: () => runs.map(p => p.live ? p.live.state() : p.cue ? p.cue[1] : '-').join(' ')};
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (main.offsetHeight) { measure(); draw(); } });
if (scrollY < 40) { [...$('.top4', main).children, first].forEach((e, i) => e.animate([{opacity: 0, transform: `translateY(${i === 2 ? 60 : 34}px)`}, {opacity: 1, transform: 'none'}], {duration: 950, delay: 80 + i * 120, easing: E, fill: 'backwards'})); }
/* The plain sections rise in, a little after one another */
const wait = new Map(); all('.intro5 h2,.intro5 .lead,.after h2,.after .lead,.after .glass,.after .boxes>div,.after .two>div,.after .qa .list', main).forEach(e => { if (e.parentElement.closest('.glass,.two>div,.boxes>div')) return; const a = e.animate([{opacity: 0, transform: 'translateY(44px) scale(.98)'}, {opacity: 1, transform: 'none'}], {duration: 800, easing: E, fill: 'backwards'}); a.pause(); wait.set(e, a); });
const seen = new IntersectionObserver(l => { let m = 0; l.forEach(({isIntersecting: i, target: e}) => { if (!i) return; seen.unobserve(e); const a = wait.get(e); wait.delete(e); if (a) setTimeout(() => a.play(), Math.min(m++, 6) * 70); }); }, {rootMargin: '0px 0px -6% 0px'}); wait.forEach((_, e) => seen.observe(e));
const showAll = () => { wait.forEach(a => a.finish()); wait.clear(); }; addEventListener('beforeprint', showAll); document.addEventListener('focusin', e => { if (e.target.closest('.l5 .after')) showAll(); });
})();

/* The scroll drives the blend, once per drawn frame */
if (window.blendFlow) { let due = 0; addEventListener('scroll', () => { due = due || requestAnimationFrame(() => { due = 0; window.blendFlow.draw(); }); }, {passive: true});
  addEventListener('load', () => { let e = null; try { e = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch { /* not a place on this page */ } if (e) e.scrollIntoView({behavior: 'instant'}); }); }
