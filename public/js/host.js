const socket = io();
const $ = (id) => document.getElementById(id);

let info = { ips: [], port: 3000, topics: {} };
let room = null;          // { code, token }
let players = [];         // lista pública de jugadores
let track = 1000;
let goal = 10;          // mínimo de aciertos para llegar al trono
let roomState = 'lobby';
let timerRAF = null;
let answeredIds = new Set();
let lastPodium = null;
let roomSettings = {};    // ajustes de la partida (multigrupo, grupos…)
// Pantalla de aula (/pantalla?c=CÓDIGO): copia en directo de esta pantalla, sin controles
const VIEW = location.pathname.replace(/\/+$/, '') === '/pantalla';
if (VIEW) document.body.classList.add('viewer');

// ---------- Fondo con billetes flotantes ----------
(function floaters() {
  const fx = document.querySelector('.bg-fx');
  const icons = ['👑', '💰', '📈', '🪙', '📒', '🧾', '%'];
  for (let i = 0; i < 14; i++) {
    const s = document.createElement('span');
    s.className = 'float';
    s.textContent = icons[i % icons.length];
    s.style.left = Math.random() * 100 + 'vw';
    s.style.animationDuration = 14 + Math.random() * 18 + 's';
    s.style.animationDelay = -Math.random() * 30 + 's';
    fx.appendChild(s);
  }
})();

// ---------- Configuración ----------
fetch('/api/info').then((r) => r.json()).then((d) => {
  info = d;
  const tile = ([k, t]) => `
    <input type="checkbox" id="tp-${k}" value="${k}" data-g="${t.group}" checked>
    <label for="tp-${k}" style="--tc:${t.color}"><span class="ic">${t.icon}</span>${t.name}</label>`;
  const entries = Object.entries(d.topics);
  $('topicPickFin').innerHTML = entries.filter(([, t]) => t.group === 'fin').map(tile).join('');
  $('topicPickCont').innerHTML = entries.filter(([, t]) => t.group === 'cont').map(tile).join('');
  $('topicPickRrhh').innerHTML = entries.filter(([, t]) => t.group === 'rrhh').map(tile).join('');
  $('topicPickIpe1').innerHTML = entries.filter(([, t]) => t.group === 'ipe1').map(tile).join('');
  $('topicPickIpe2').innerHTML = entries.filter(([, t]) => t.group === 'ipe2').map(tile).join('');
  $('topicPickJur').innerHTML = entries.filter(([, t]) => t.group === 'jur').map(tile).join('');
  $('topicPickMkt').innerHTML = entries.filter(([, t]) => t.group === 'mkt').map(tile).join('');
  $('topicPickCv').innerHTML = entries.filter(([, t]) => t.group === 'cv').map(tile).join('');
  $('topicPickLg').innerHTML = entries.filter(([, t]) => t.group === 'lg').map(tile).join('');
  $('topicPickOfi').innerHTML = entries.filter(([, t]) => t.group === 'ofi').map(tile).join('');
  // Edición de cultura general: una sola cuadrícula con todos los temas
  if (d.edition && d.edition.key !== 'admin') {
    $('adminTopics').classList.add('hidden'); $('quickAdmin').classList.add('hidden'); $('finNote').classList.add('hidden');
    $('cultTopics').classList.remove('hidden'); $('quickCult').classList.remove('hidden');
    $('topicPickCult').innerHTML = entries.map(tile).join('');
    $('timeFin').classList.add('hidden'); $('time').value = '30';   // preguntas de cultura: no hay que calcular
    $('difficulty').closest('.field').classList.add('hidden');   // sin niveles: se mezclan todas
  }
  applyEdition(d.edition);
  document.querySelectorAll('.topic-pick input').forEach((i) => i.addEventListener('change', updateDtypeRow));
  updateDtypeRow();
});
// Nombre de la edición en los logotipos y en la pestaña del navegador
function applyEdition(e) {
  if (!e) return;
  document.querySelectorAll('.logo small').forEach((s) => { s.innerHTML = e.small; });
  document.title = document.title.replace(/^Skills Rey Don García/, e.docTitle);
}

// El selector de tipo de descuento solo se muestra si hay algún tema de descuento marcado
// Cada tema de descuento tiene su propio selector, visible solo si el tema está marcado
const DISCOUNT_TOPICS = ['sdiscount', 'cdiscount'];
function updateDtypeRow() {
  DISCOUNT_TOPICS.forEach((k) => {
    const el = document.getElementById('tp-' + k);
    $('dtype-' + k).classList.toggle('hidden', !(el && el.checked));
  });
  const any = DISCOUNT_TOPICS.some((k) => { const el = document.getElementById('tp-' + k); return el && el.checked; });
  $('dtypeHelp').classList.toggle('hidden', !any);
}

// ---------- Aspecto (oscuro / claro) ----------
function applyTheme(theme) {
  document.body.classList.toggle('light', theme === 'light');
  const el = document.getElementById(theme === 'light' ? 'th-light' : 'th-dark');
  if (el) el.checked = true;
}
const savedTheme = (() => { try { return localStorage.getItem('cr-theme'); } catch (e) { return null; } })();
applyTheme(savedTheme === 'light' ? 'light' : 'dark');
document.querySelectorAll('input[name="theme"]').forEach((i) => i.addEventListener('change', () => {
  applyTheme(i.value);
  try { localStorage.setItem('cr-theme', i.value); } catch (e) {}
}));
const currentTheme = () => ((document.querySelector('input[name="theme"]:checked') || {}).value === 'light' ? 'light' : 'dark');

document.querySelectorAll('.quick [data-q]').forEach((b) => (b.onclick = () => {
  const g = b.dataset.q;
  document.querySelectorAll('.topic-pick input').forEach((i) => (i.checked = g === 'all' || i.dataset.g === g));
  updateDtypeRow();
  Sfx.unlock(); Sfx.pop();
}));

document.querySelectorAll('input[name="mg"]').forEach((i) => i.addEventListener('change', () => {
  document.querySelectorAll('.mg-groups').forEach((el) => el.classList.toggle('hidden', !$('mg-on').checked));
}));

$('createBtn').onclick = () => {
  readAutoSettings();
  Sfx.unlock(); Sfx.pop();
  const topics = [...document.querySelectorAll('.topic-pick input:checked')].map((i) => i.value);
  if (!topics.length) return alert('Elige al menos un tema');
  const discountTypes = Object.fromEntries(DISCOUNT_TOPICS.map((k) => [k, (document.querySelector(`input[name="dt-${k}"]:checked`) || {}).value || 'both']));
  socket.emit('host:create', { topics, time: $('time').value, rounds: $('rounds').value, difficulty: $('difficulty').value, discountTypes, theme: currentTheme(),
    multigroup: $('mg-on').checked, groupPodium: $('gp-on').checked, groups: $('mgGroups').value.split(/[\n,;]+/).map((g) => g.trim()).filter(Boolean) }, (res) => {
    if (!res.ok) return;
    room = { code: res.code, token: res.token };
    sessionStorage.setItem('cr-host', JSON.stringify(room));
    applyLobby(res.lobby);
    showLobby();
  });
};

// Reconexión de la pantalla del profesorado (si se recarga la página)
function tryRejoin() {
  const saved = JSON.parse(sessionStorage.getItem('cr-host') || 'null');
  if (!saved) return;
  socket.emit('host:rejoin', saved, (res) => {
    if (!res.ok) { sessionStorage.removeItem('cr-host'); return; }
    room = saved;
    applyLobby(res.lobby);
    if (res.lobby.state === 'lobby') showLobby();
    else { readAutoSettings(); show('game'); buildLanes(); phase = 'race'; lastReveal = { finished: false, round: res.lobby.round }; setMode('race'); $('nextBtn').classList.remove('hidden'); $('skipBtn').classList.add('hidden'); }
  });
}
socket.on('connect', () => { if (VIEW) viewJoin(); else if (room) socket.emit('host:rejoin', room, () => {}); else tryRejoin(); });

// ---------- Pantalla de aula ----------
function viewJoin(code) {
  code = (code || (room && room.code) || new URLSearchParams(location.search).get('c') || '').trim().toUpperCase();
  if (!code) { show('viewJoin'); return; }
  socket.emit('viewer:join', { code }, (res) => {
    if (!res.ok) { show('viewJoin'); $('viewCode').value = code; $('viewMsg').textContent = res.error; return; }
    const first = !room;
    room = { code: res.code };
    if (first) history.replaceState(null, '', '/pantalla?c=' + res.code);
    applyLobby(res.lobby);
    if (res.lobby.state === 'lobby') showLobby();
    else if (res.question) onQuestion(res.question);
    else if (first || !$('game').classList.contains('active')) { show('game'); buildLanes(); phase = 'race'; setMode('race'); }
  });
}
if (VIEW) {
  show('viewJoin');
  $('viewForm').onsubmit = (e) => { e.preventDefault(); $('viewMsg').textContent = ''; viewJoin($('viewCode').value); };
  $('viewSound').classList.remove('hidden');
  const unlock = () => { Sfx.unlock(); $('viewSound').classList.add('hidden'); document.removeEventListener('pointerdown', unlock); };
  document.addEventListener('pointerdown', unlock);
  socket.on('view', ({ action }) => {
    if (action === 'countdown') countdown();
    else if (action === 'race') goRace();
    else if (action === 'podium-groups') showPodiumView('groups');
    else if (action === 'podium-solo') showPodiumView('solo');
  });
  // Cuenta atrás «Siguiente pregunta en N» (la marca la pantalla del profesorado)
  socket.on('prepare', (d) => {
    if (d.cancel || !(d.seconds > 0)) { auto.big = false; showBigCount(false); return; }
    auto.big = true; auto.remaining = d.seconds; auto.paused = !!d.paused;
    $('nextCountNum').textContent = d.seconds; $('raceCountNum').textContent = d.seconds;
    showBigCount(true);
    if (d.seconds <= 3 && !d.paused) Sfx.tock();
  });
}

function joinUrl() {
  const local = ['localhost', '127.0.0.1', '::1'].includes(location.hostname);
  if (local && info.ips.length) return `http://${info.ips[0]}:${location.port || info.port}`;
  return location.origin;
}

function showLobby() {
  roomState = 'lobby';
  show('lobby');
  const url = joinUrl();
  $('joinUrl').textContent = url.replace(/^https?:\/\//, '');
  $('roomCode').textContent = room.code;
  $('qr').src = '/qr?text=' + encodeURIComponent(`${url}/?c=${room.code}`);
  $('viewLink').innerHTML = `📺 Otras aulas pueden ver esta pantalla en directo en <b>${location.origin.replace(/^https?:\/\//, '')}/pantalla?c=${room.code}</b>`;
  renderLobby();
}

// ---------- Estado de la sala ----------
function applyLobby(l) {
  const before = new Set(players.map((p) => p.id));
  players = l.players;
  track = l.track;
  if (l.settings && l.settings.rounds) goal = l.settings.rounds;
  if (l.settings) roomSettings = l.settings;
  if (l.settings && l.settings.theme) applyTheme(l.settings.theme);
  roomState = l.state;
  if (l.state === 'lobby' && players.some((p) => !before.has(p.id)) && before.size >= 0 && document.getElementById('lobby').classList.contains('active')) Sfx.pop();
}

socket.on('lobby', (l) => {
  applyLobby(l);
  if (VIEW && l.state === 'lobby' && room && !$('lobby').classList.contains('active')) { $('podium').classList.remove('active'); showLobby(); return; }
  if ($('lobby').classList.contains('active')) renderLobby();
  if ($('game').classList.contains('active')) updateLaneLabels();
});

function renderLobby() {
  $('playerCount').textContent = players.length;
  $('lobbyPlayers').classList.toggle('many', players.length > 14);
  $('startBtn').disabled = players.length < 2;
  $('startHint').textContent = players.length < 2 ? 'Se necesitan al menos 2 participantes' : '¡Todo listo! Pulsa para arrancar';
  const box = $('lobbyPlayers');
  const mg = !!roomSettings.multigroup;
  box.classList.toggle('grouped', mg);
  if (!mg) box.querySelectorAll('.lg-group').forEach((g) => g.remove());
  const existing = new Map([...box.querySelectorAll('.lp')].map((el) => [el.dataset.id, el]));
  // En multigrupo, una caja por grupo (primero los de la lista del profesorado, aunque estén vacíos)
  const groupBox = (name) => {
    let g = [...box.querySelectorAll('.lg-group')].find((x) => x.dataset.g === name);
    if (!g) {
      g = document.createElement('div');
      g.className = 'lg-group card'; g.dataset.g = name;
      g.style.setProperty('--gc', groupColor(name));
      g.innerHTML = `<div class="lg-head"><span class="lg-name">${esc(name || 'Sin grupo')}</span><span class="lg-count"></span></div><div class="lg-list"></div>`;
      box.appendChild(g);
    }
    return g;
  };
  if (mg) {
    const order = [...(roomSettings.groups || [])];
    players.forEach((p) => { if (!order.includes(p.group || '')) order.push(p.group || ''); });
    order.forEach((n) => box.appendChild(groupBox(n)));   // recoloca en orden
    box.querySelectorAll('.lg-group').forEach((g) => { if (!order.includes(g.dataset.g)) g.remove(); });
  }
  players.forEach((p) => {
    let el = existing.get(p.id);
    if (!el) {
      el = document.createElement('div');
      el.className = 'lp card';
      el.dataset.id = p.id;
    }
    const parent = mg ? groupBox(p.group || '').querySelector('.lg-list') : box;
    if (el.parentElement !== parent) parent.appendChild(el);
    el.classList.toggle('off', !p.connected);
    el.innerHTML = `<button class="kick" title="Expulsar">✕</button>${avatarHTML(p.avatar, p.acc)}<div class="nm">${esc(p.name)}</div>`;
    el.querySelector('.kick').onclick = () => { if (confirm(`¿Expulsar a ${p.name}?`)) socket.emit('host:kick', p.id); };
    existing.delete(p.id);
  });
  existing.forEach((el) => el.remove());
  if (mg) box.querySelectorAll('.lg-group').forEach((g) => {
    const n = g.querySelector('.lg-list').children.length;
    g.querySelector('.lg-count').textContent = n;
    g.classList.toggle('empty', n === 0);
  });
}
// Color fijo para cada grupo
const GROUP_COLORS = ['#00e5ff', '#ff2bd6', '#ffd400', '#39ff88', '#ff9f1c', '#b388ff', '#ff5d73', '#4dabf7', '#a9e34b', '#f783ac'];
function groupColor(name) {
  const list = [...(roomSettings.groups || [])];
  players.forEach((p) => { if (p.group && !list.includes(p.group)) list.push(p.group); });
  const i = list.indexOf(name);
  return GROUP_COLORS[(i < 0 ? 0 : i) % GROUP_COLORS.length];
}

$('startBtn').onclick = async () => {
  Sfx.unlock();
  socket.emit('host:view', { action: 'countdown' });
  await countdown();
  socket.emit('host:start', (res) => { if (!res.ok) alert(res.error); });
};

function countdown() {
  return new Promise((resolve) => {
    const el = $('countdown');
    el.classList.remove('hidden');
    const seq = ['3', '2', '1', '¡YA!'];
    let i = 0;
    const step = () => {
      if (i === seq.length) { el.classList.add('hidden'); return resolve(); }
      el.innerHTML = `<span>${seq[i]}</span>`;
      i === seq.length - 1 ? Sfx.go() : Sfx.tock();
      i++;
      setTimeout(step, i === seq.length ? 700 : 850);
    };
    step();
  });
}

// ---------- Pista ----------
function buildLanes() {
  const lanes = $('lanes');
  if (roomSettings.multigroup) {
    const order = [...(roomSettings.groups || [])];
    players.forEach((p) => { if (!order.includes(p.group || '')) order.push(p.group || ''); });
    players = [...players].sort((a, b) => order.indexOf(a.group || '') - order.indexOf(b.group || ''));
  }
  lanes.style.setProperty('--n', players.length);
  $('track').style.setProperty('--n', players.length);
  lanes.innerHTML = players.map((p) => `
    <div class="lane" data-id="${p.id}">
      <div class="lane-label"><span class="rk"></span><span class="lb"><span class="nm">${esc(p.name)}</span><span class="st">${roomSettings.multigroup && p.group ? `<span class="gp" style="--gc:${groupColor(p.group)}">${esc(p.group)}</span>` : ''}<span class="m"></span><span class="ac"></span></span></span></div>
      <div class="lane-road"><div class="runner" style="--p:${Math.min(p.pos, track) / track}">
        <span class="trail"></span>${avatarHTML(p.avatar, p.acc)}<span class="place hidden"></span>
      </div></div>
    </div>`).join('');
  sizeLanes();
  updateLaneLabels();
}
// Si los carriles no caben con una altura cómoda en una columna, se reparten en dos
function sizeLanes() {
  const lanes = $('lanes');
  if (!players.length) return;
  const minLane = window.innerWidth <= 820 ? 28 : 32;
  lanes.classList.remove('two');
  const avail = lanes.clientHeight;
  const two = players.length > 1 && avail > 0 && avail / players.length < minLane && window.innerWidth > 600;
  lanes.classList.toggle('two', two);
  const rows = two ? Math.ceil(players.length / 2) : players.length;
  lanes.style.setProperty('--rows', rows);
  $('track').classList.toggle('two', two);
  const h = Math.min(90, (lanes.clientHeight || avail) / rows);
  lanes.style.setProperty('--lh', h + 'px');
  fitLabels();
}
// Etiquetas de los carriles: el nombre se ve entero. Con carriles altos, nombre arriba y metros/aciertos debajo;
// con carriles bajos, todo en una línea. El ancho se ajusta al nombre más largo y, si no cabe, se reduce la letra.
function fitLabels() {
  const lanes = $('lanes');
  const labels = [...lanes.querySelectorAll('.lane-label')];
  if (!labels.length || !lanes.clientWidth) return;
  const h = parseFloat(lanes.style.getPropertyValue('--lh')) || 40;
  lanes.classList.toggle('compact', h < 40);
  const two = lanes.classList.contains('two');
  const colW = two ? (lanes.clientWidth - 18) / 2 : lanes.clientWidth;
  const maxW = colW * (window.innerWidth <= 820 ? 0.5 : 0.38);
  lanes.style.setProperty('--nmk', 1);
  lanes.style.setProperty('--lw', 'max-content');
  const need = Math.max(...labels.map((l) => l.getBoundingClientRect().width)) + 2;
  let k = need > maxW ? Math.max(0.55, maxW / need) : 1;
  lanes.style.setProperty('--nmk', k);
  // comprobación: si aún hay algún nombre cortado, se reduce un poco más
  lanes.style.setProperty('--lw', Math.ceil(Math.min(need * k, maxW)) + 'px');
  for (let i = 0; i < 10 && k > 0.5 && labels.some((l) => l.scrollWidth > l.clientWidth + 1); i++) {
    k = Math.round(k * 0.94 * 1000) / 1000; lanes.style.setProperty('--nmk', k);
  }
}
window.addEventListener('resize', sizeLanes);

function updateLaneLabels() {
  const sorted = [...players].sort((a, b) => b.pos - a.pos);
  const leaderPos = sorted[0] ? sorted[0].pos : 0;
  players.forEach((p) => {
    const lane = document.querySelector(`.lane[data-id="${p.id}"]`);
    if (!lane) return;
    const rank = sorted.findIndex((x) => x.id === p.id) + 1;
    lane.querySelector('.rk').textContent = p.pos > 0 ? rank + 'º' : '–';
    lane.querySelector('.m').textContent = Math.min(p.pos, track) + ' m';
    lane.querySelector('.ac').textContent = `${p.correct || 0}/${goal} ✔`;
    lane.classList.toggle('off', !p.connected);
    lane.querySelector('.runner').classList.toggle('leader', p.pos > 0 && p.pos === leaderPos);
  });
  fitLabels();
}

// ---------- Fases de la pantalla ----------
// 'question' → 'solution' → (Siguiente) → 'race' → (Siguiente) → nueva pregunta
let phase = 'question';
let lastReveal = null;
function setMode(mode) {
  const g = $('game');
  g.classList.toggle('mode-question', mode === 'question');
  g.classList.toggle('mode-race', mode === 'race');
  if (window.innerWidth <= 820) window.scrollTo(0, 0);
  requestAnimationFrame(() => { if (mode === 'race') sizeLanes(); else fitQuestion(); });
}

// ---------- Modo automático ----------
const auto = {
  on: false, paused: false, sol: 10, race: 10,
  timer: null, remaining: 0, onDone: null, big: false, lastSent: null,
};
(function loadAuto() {
  try {
    const saved = JSON.parse(localStorage.getItem('cr-auto') || 'null');
    if (saved) {
      if (saved.sol) $('autoSol').value = String(saved.sol);
      if (saved.race) $('autoRace').value = String(saved.race);
    }
  } catch (e) {}
})();
function readAutoSettings() {
  auto.on = (document.querySelector('input[name="auto"]:checked') || {}).value === 'on';
  auto.sol = Number($('autoSol').value) || 10;
  auto.race = Number($('autoRace').value) || 10;
  try { localStorage.setItem('cr-auto', JSON.stringify({ on: auto.on, sol: auto.sol, race: auto.race })); } catch (e) {}
  renderAutoBtn();
}
function renderAutoBtn() {
  $('autoState').textContent = auto.on ? 'Sí' : 'No';
  $('autoBtn').classList.toggle('on', auto.on);
  const counting = auto.on && auto.timer !== null;
  $('pauseBtn').classList.toggle('hidden', !counting);
  $('pauseBtn').textContent = auto.paused ? '▶️ Continuar' : '⏸️ Pausar';
  $('pauseBtn').classList.toggle('paused', auto.paused);
}
function sendPrepare(extra = {}) {
  if (!auto.big && !extra.cancel && !extra.force) return;
  const key = JSON.stringify([Math.ceil(auto.remaining), auto.paused, !!extra.cancel]);
  if (key === auto.lastSent && !extra.force) return;
  auto.lastSent = key;
  socket.emit('host:prepare', { seconds: Math.ceil(auto.remaining), paused: auto.paused, cancel: !!extra.cancel });
}
// Cuenta atrás de la carrera: en grande en la cabecera y, los 3 últimos segundos, en el centro de la pantalla
function showBigCount(on) {
  const sec = Math.max(0, Math.ceil(auto.remaining));
  $('raceCount').classList.toggle('hidden', !on);
  $('raceCount').classList.toggle('paused', on && auto.paused);
  $('raceCountPaused').classList.toggle('hidden', !(on && auto.paused));
  $('nextCount').classList.toggle('hidden', !(on && sec <= 3 && sec > 0));
  $('nextCount').classList.toggle('paused', on && auto.paused);
}
function autoTick() {
  if (auto.paused) return;
  auto.remaining -= 0.1;
  const sec = Math.max(0, Math.ceil(auto.remaining));
  $('nextCountSmall').textContent = ' ' + sec;
  if (auto.big) {
    $('nextCountNum').textContent = sec;
    $('raceCountNum').textContent = sec;
    showBigCount(true);
    if (sec <= 3 && sec > 0 && String(sec) !== $('nextCount').dataset.last) Sfx.tock();
    $('nextCount').dataset.last = String(sec);
    sendPrepare();
  }
  if (auto.remaining <= 0) {
    const done = auto.onDone;
    autoStop(false);
    if (done) done();
  }
}
// Inicia una cuenta atrás; con big = true se muestra en grande (y en los móviles) «Siguiente pregunta en N»
function autoStart(seconds, onDone, big = false) {
  autoStop(false);
  auto.remaining = seconds; auto.onDone = onDone; auto.big = big; auto.paused = false; auto.lastSent = null;
  $('nextCountSmall').textContent = ' ' + seconds;
  if (big) { $('nextCountNum').textContent = seconds; $('raceCountNum').textContent = seconds; showBigCount(true); sendPrepare({ force: true }); }
  auto.timer = setInterval(autoTick, 100);
  renderAutoBtn();
}
function autoStop(cancelPhones = true) {
  if (auto.timer !== null) clearInterval(auto.timer);
  if (cancelPhones && auto.big) sendPrepare({ cancel: true, force: true });
  auto.timer = null; auto.onDone = null; auto.paused = false; auto.big = false;
  $('nextCountSmall').textContent = '';
  showBigCount(false);
  renderAutoBtn();
}
// Arranca la cuenta atrás que corresponde a la fase actual (si el modo automático está activo)
function autoForPhase() {
  if (!auto.on) return;
  if (phase === 'solution') autoStart(auto.sol, goRace);
  else if (phase === 'race' && lastReveal && !lastReveal.finished) autoStart(auto.race, () => goNextQuestion(true), true);
}
$('autoBtn').onclick = () => {
  auto.on = !auto.on;
  if (auto.on) autoForPhase(); else autoStop();
  try { localStorage.setItem('cr-auto', JSON.stringify({ on: auto.on, sol: auto.sol, race: auto.race })); } catch (e) {}
  renderAutoBtn();
};
$('pauseBtn').onclick = () => {
  if (auto.timer === null) return;
  auto.paused = !auto.paused;
  showBigCount(auto.big);
  if (auto.big) sendPrepare({ force: true });
  renderAutoBtn();
};

// ---------- Pregunta ----------
socket.on('question', (q) => onQuestion(q));
function onQuestion(q) {
  if (q.round === 1 || !$('game').classList.contains('active') || $('lanes').children.length !== players.length) { show('game'); buildLanes(); }
  autoStop(false);
  $('countdown').classList.add('hidden');
  phase = 'question'; lastReveal = null;
  setMode('question');
  roomState = 'question';
  answeredIds = new Set();
  if (q.goal) goal = q.goal;
  $('roundChip').textContent = `Pregunta ${q.round}`;
  $('answeredChip').textContent = `0 / ${players.filter((p) => p.connected).length} han respondido`;
  const tc = $('topicChip');
  tc.style.setProperty('--tc', q.topicColor);
  tc.textContent = `${q.topicIcon} ${q.topicName}`;
  setLevel($('levelChip'), q.level);
  $('qText').innerHTML = '<div>' + q.text + '</div>';
  document.querySelector('.q-panel').classList.toggle('tall', q.text.includes('xl-sheet'));
  const plain = (o) => o.replace(/<[^>]+>/g, '');
  const longOpts = q.options.some((o) => plain(o).length > 34);
  $('qOpts').classList.toggle('long', longOpts);
  $('exTitle').textContent = q.group === 'fin' ? '📐 Resolución' : '💡 Solución';
  $('qOpts').innerHTML = q.options.map((o, i) => `
    <div class="q-opt opt-${LETTERS[i]}"><span class="bar"></span><span class="letter">${LETTERS[i]}</span><span>${o}</span><span class="cnt"></span></div>`).join('');
  document.querySelector('.q-main').classList.remove('revealed');
  $('explain').classList.add('hidden');
  $('nextBtn').classList.add('hidden');
  $('skipBtn').classList.remove('hidden');
  requestAnimationFrame(fitQuestion);
  setTimeout(fitQuestion, 450);
  startTimer(q.duration, q.remaining);
  Sfx.whoosh();
  // Preguntas de melodías: la pantalla la toca sola al aparecer (y se puede repetir con el botón)
  const mel = $('qText').querySelector('.q-melody');
  if (mel && q.remaining > 5000) setTimeout(() => { if ($('qText').contains(mel)) Sfx.melody(mel.dataset.mel, +mel.dataset.bpm || 120); }, 900);
}

// Ajusta el tamaño de la letra de la pregunta al espacio disponible: crece todo lo que quepa (para que se lea
// desde lejos) y se reduce si no cabe. Busca el mayor factor de escala con el que todo entra con holgura.
const BASE_TEXT = 30, BASE_OPT = 24, BASE_FORMULA = 28;
function bestScale(min, max, fits) {
  if (!fits(min)) return min;
  let lo = min, hi = max;
  for (let i = 0; i < 14; i++) { const mid = (lo + hi) / 2; if (fits(mid)) lo = mid; else hi = mid; }
  return lo;
}
function fitQuestion() {
  const g = $('game'), main = document.querySelector('.q-main'), txt = $('qText');
  txt.style.fontSize = '';
  if (!g.classList.contains('mode-question')) return;
  if (window.innerWidth <= 820) { main.style.setProperty('--qs', 1); $('explain').style.setProperty('--es', 1); return; }
  // 1) Primero el panel de la solución (su tamaño no debe cambiar después el espacio de la pregunta)
  const ex = $('explain');
  if (!ex.classList.contains('hidden')) {
    const exFits = (k) => { ex.style.setProperty('--es', k); return ex.scrollHeight <= ex.clientHeight + 1 && ex.scrollWidth <= ex.clientWidth + 1; };
    const k = Math.floor(bestScale(0.35, Math.max(0.6, (window.innerHeight * 0.055) / BASE_FORMULA), exFits) * 0.98 * 1000) / 1000;
    ex.style.setProperty('--es', k);
    ex.classList.toggle('scroll', !exFits(k));     // último recurso: se puede desplazar en lugar de cortarse
  }
  // 2) Después, la pregunta y las opciones
  const opts = [...document.querySelectorAll('.q-opt')];
  // Mientras se ajusta, las palabras no se pueden partir: si una no cabe entera, se reduce la letra
  const spans = opts.map((e) => e.querySelector(':scope > span:nth-child(3)')).filter(Boolean);
  spans.forEach((s) => (s.style.overflowWrap = 'normal'));
  const wordsOk = () => spans.every((s) => s.scrollWidth <= s.clientWidth + 1);
  const fits = (k) => {
    main.style.setProperty('--qs', k);
    const gap = Math.max(14, k * 18);                // separación mínima entre enunciado y opciones
    const mb = main.getBoundingClientRect().bottom;
    const ob = Math.max(...opts.map((e) => e.getBoundingClientRect().bottom));
    const inner = txt.firstElementChild;
    const textOk = txt.scrollHeight <= txt.clientHeight + 1 && (!inner || inner.getBoundingClientRect().height <= txt.clientHeight - gap);
    const wideOk = opts.every((e) => e.scrollWidth <= e.clientWidth + 1);   // nada cortado por la derecha
    return ob <= mb - 12 && textOk && wideOk && wordsOk();
  };
  // Topes: el enunciado no pasa del 7,5 % de la altura de la pantalla ni las opciones del 6 %
  const max = Math.min((window.innerHeight * 0.075) / BASE_TEXT, (window.innerHeight * 0.06) / BASE_OPT);
  let k = Math.floor(bestScale(0.35, Math.max(0.6, max), fits) * 0.98 * 1000) / 1000;   // a la baja y con margen
  // Comprobación final con el valor aplicado: si aun así no cabe, se reduce un poco más
  for (let i = 0; i < 12 && !fits(k) && k > 0.35; i++) k = Math.round(k * 0.95 * 1000) / 1000;
  main.style.setProperty('--qs', k);
  spans.forEach((s) => (s.style.overflowWrap = ''));   // último recurso con la letra mínima: partir antes que cortar
}
window.addEventListener('resize', () => { if ($('game').classList.contains('active')) fitQuestion(); });

function startTimer(duration, remaining) {
  cancelAnimationFrame(timerRAF);
  const end = performance.now() + remaining;
  const ring = $('timerRing'), txt = $('timerTxt'), box = $('timer');
  let lastSec = null;
  const C = 276.5;
  const frame = (now) => {
    const left = Math.max(0, end - now);
    ring.style.strokeDashoffset = C * (1 - left / duration);
    const sec = Math.ceil(left / 1000);
    txt.textContent = sec;
    box.classList.toggle('warn', sec <= 5);
    if (sec !== lastSec && sec <= 5 && sec > 0) Sfx.tick();
    lastSec = sec;
    if (left > 0) timerRAF = requestAnimationFrame(frame);
  };
  timerRAF = requestAnimationFrame(frame);
}
function stopTimer() { cancelAnimationFrame(timerRAF); $('timer').classList.remove('warn'); }

socket.on('answered', ({ id, count }) => {
  answeredIds.add(id);
  $('answeredChip').textContent = `${count} / ${players.filter((p) => p.connected).length} han respondido`;
  Sfx.pop();
});

// ---------- Solución (aciertos), sin la pista ----------
socket.on('reveal', (r) => {
  stopTimer();
  roomState = r.finished ? 'finished' : 'reveal';
  phase = 'solution'; lastReveal = r;
  $('timerTxt').textContent = '0';
  $('skipBtn').classList.add('hidden');
  const main = document.querySelector('.q-main');
  main.classList.add('revealed');
  const total = r.counts.reduce((a, b) => a + b, 0) || 1;
  document.querySelectorAll('.q-opt').forEach((el, i) => {
    el.classList.add(i === r.correctIndex ? 'right' : 'wrong');
    el.querySelector('.cnt').textContent = r.counts[i];
    setTimeout(() => (el.querySelector('.bar').style.width = (r.counts[i] / total) * 100 + '%'), 50);
  });
  $('exFormula').innerHTML = r.formula;
  $('exSteps').innerHTML = r.steps;
  const n = r.order.length, of = r.players.length;
  $('exFast').innerHTML = n ? `✅ <b>${n} de ${of}</b> ${n === 1 ? 'ha acertado' : 'han acertado'}.${VIEW ? '' : ' Pulsa <b>Siguiente</b> para ver la carrera.'}` : '😱 ¡Nadie ha acertado!';
  $('explain').classList.remove('hidden');
  requestAnimationFrame(fitQuestion);
  setTimeout(fitQuestion, 450);   // de nuevo, cuando la pantalla ha terminado de recolocarse
  Sfx.reveal();
  $('nextBtn').classList.remove('hidden');
  autoForPhase();
});

// ---------- Carrera a pantalla completa ----------
function goRace() {
  if (phase !== 'solution' || !lastReveal) return;
  const r = lastReveal;
  autoStop(false);
  phase = 'race';
  if (!VIEW) socket.emit('host:view', { action: 'race' });
  $('raceSub').textContent = `tras la pregunta ${r.round}`;
  setMode('race');
  $('nextBtn').classList.add('hidden');
  document.querySelectorAll('.runner .place').forEach((e) => { e.className = 'place hidden'; e.textContent = ''; });
  // Primero se ve la posición anterior y después avanzan
  setTimeout(() => {
    sizeLanes();
    players = players.map((p) => ({ ...p, ...(r.players.find((x) => x.id === p.id) || {}) }));
    let anyMove = false;
    r.players.forEach((p) => {
      const res = r.results[p.id];
      const runner = document.querySelector(`.lane[data-id="${p.id}"] .runner`);
      if (!runner || !res) return;
      const badge = runner.querySelector('.place');
      if (res.correct) {
        anyMove = true;
        runner.style.setProperty('--p', Math.min(p.pos, track) / track);
        runner.classList.add('moving');
        setTimeout(() => runner.classList.remove('moving'), 2300);
        badge.textContent = `${res.place}º${res.fastest ? ' ⚡' : ''}`;
        badge.className = 'place' + (res.place === 1 ? ' first' : '');
      } else {
        badge.textContent = res.answered ? '✖' : '💤';
        badge.className = 'place miss';
      }
    });
    if (anyMove) Sfx.whoosh();
    setTimeout(updateLaneLabels, 2300);
    if (r.finished) {
      lastPodium = r.podium;
      setTimeout(() => showPodium(r.podium, r.groupPodium), 2300 + 5000);     // se ve la llegada y a los 5 s, el podio
    } else {
      setTimeout(() => {
        if (phase !== 'race') return;
        $('nextBtn').classList.remove('hidden');
        autoForPhase();
      }, 1200);
    }
  }, 500);
}

// Paso a la siguiente pregunta. En automático la cuenta atrás grande ya se ha visto;
// al pulsar Siguiente a mano se muestra una cuenta atrás de 3 s (también en los móviles).
function goNextQuestion(fromAuto = false) {
  if (phase !== 'race') return;
  phase = 'prep';
  $('nextBtn').classList.add('hidden');
  if (fromAuto) { autoStop(false); socket.emit('host:next'); return; }
  autoStop(false);
  let n = 3;
  const el = $('countdown');
  const step = () => {
    if (n === 0) { el.classList.add('hidden'); socket.emit('host:next'); return; }
    el.innerHTML = `<div class="cd-wrap"><div class="cd-label">Siguiente pregunta en</div><span>${n}</span></div>`;
    el.classList.remove('hidden');
    socket.emit('host:prepare', { seconds: n });
    Sfx.tock();
    n--;
    setTimeout(step, 1000);
  };
  step();
}

$('nextBtn').onclick = () => {
  if (phase === 'solution') goRace();
  else if (phase === 'race') goNextQuestion(false);
};
$('skipBtn').onclick = () => socket.emit('host:skip');
$('endBtn').onclick = () => { if (confirm('¿Terminar la carrera ahora? Ganará quien vaya primero.')) { autoStop(); socket.emit('host:end'); } };
$('muteBtn').onclick = () => { $('muteBtn').textContent = Sfx.toggle() ? '🔇' : '🔊'; };
document.addEventListener('keydown', (e) => {
  if (VIEW) return;
  if ((e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowRight') && !$('nextBtn').classList.contains('hidden') && $('game').classList.contains('active')) {
    e.preventDefault(); $('nextBtn').click();
  }
});

// ---------- Podio ----------
socket.on('podium', (d) => showPodium(d.players, d.groupPodium));

// Con podio de grupos, primero se ve el individual y a los 10 s el de grupos;
// el botón permite alternar (las pantallas de aula siguen a la del profesorado).
let podiumData = null, podiumTimer = null;
const SOLO_TITLE = '<span class="wt-crown">👑</span><span class="logo">¡LARGA VIDA AL REY O A LA REINA!</span><span class="wt-crown">👑</span>';
const GROUP_TITLE = '<span class="wt-crown">🏆</span><span class="logo">¡GRUPO CAMPEÓN!</span><span class="wt-crown">🏆</span>';
function showPodium(list, groups) {
  if ($('podium').classList.contains('active')) return;
  stopTimer();
  autoStop();
  show('podium');
  podiumData = { list, groups: groups && groups.length >= 2 ? groups : null };
  clearTimeout(podiumTimer);
  $('podViewBtn').classList.toggle('hidden', !podiumData.groups);
  showPodiumView('solo', true);
  if (podiumData.groups && !VIEW) podiumTimer = setTimeout(() => setPodiumView('groups'), 10000);
}
function setPodiumView(view) {
  clearTimeout(podiumTimer);
  showPodiumView(view);
  socket.emit('host:view', { action: view === 'groups' ? 'podium-groups' : 'podium-solo' });
}
$('podViewBtn').onclick = () => setPodiumView($('podium').dataset.view === 'groups' ? 'solo' : 'groups');
function showPodiumView(view, first = false) {
  if (!podiumData) return;
  if (view === 'groups' && !podiumData.groups) return;
  if (!first && $('podium').dataset.view === view) return;
  $('podium').dataset.view = view;
  $('podViewBtn').textContent = view === 'groups' ? '👤 Ver podio individual' : '👥 Ver podio de grupos';
  if (view === 'groups') renderGroupPodium(podiumData.groups);
  else renderSoloPodium(podiumData.list);
  Sfx.fanfare();
  setTimeout(() => confetti(view === 'groups' ? 5000 : 6000), first ? 1200 : 400);
}
function renderGroupPodium(groups) {
  document.querySelector('#podium .winner-title').innerHTML = GROUP_TITLE;
  const top = groups.slice(0, 3);
  const order = [1, 0, 2].filter((i) => top[i]);
  const faces = (g) => g.members.slice(0, 8).map((m) => avatarHTML(m.avatar, m.acc)).join('') + (g.count > 8 ? `<span class="more">+${g.count - 8}</span>` : '');
  $('podiumWrap').innerHTML = order.map((i) => {
    const g = top[i];
    return `<div class="pod gpod p${i + 1}" style="--gc:${groupColor(g.group)}">
      <div class="gfaces">${faces(g)}</div>
      <div class="nm">${i === 0 ? '🏆 ' : ''}<span class="gname">${esc(g.group || 'Sin grupo')}</span></div>
      <div class="meta"><b>media ${g.avg} m</b><br>${g.count} ${g.count === 1 ? 'participante' : 'participantes'} · ${g.metres} m en total · ${g.correct} ${g.correct === 1 ? 'acierto' : 'aciertos'}</div>
      <div class="block">${i + 1}</div></div>`;
  }).join('');
  $('restList').innerHTML = groups.slice(3).map((g, i) => `<div class="ri"><span class="muted">${i + 4}º</span><span class="gp" style="--gc:${groupColor(g.group)}">${esc(g.group || 'Sin grupo')}</span> <span class="muted"><b>media ${g.avg} m</b> · ${g.count} part. · ${g.metres} m en total</span></div>`).join('');
}
function renderSoloPodium(list) {
  document.querySelector('#podium .winner-title').innerHTML = SOLO_TITLE;
  const top = list.slice(0, 3);
  const order = [1, 0, 2].filter((i) => top[i]);
  $('podiumWrap').innerHTML = order.map((i) => {
    const p = top[i];
    return `<div class="pod p${i + 1}">
      ${avatarHTML(p.avatar, p.acc)}<div class="nm">${i === 0 ? '👑 ' : ''}${esc(p.name)}</div>
      ${p.group ? `<div class="pod-group" style="--gc:${groupColor(p.group)}">👥 ${esc(p.group)}</div>` : ''}<div class="meta">${Math.min(p.pos, track)} m · ${p.correct} ${p.correct === 1 ? 'acierto' : 'aciertos'}</div>
      <div class="block">${i + 1}</div></div>`;
  }).join('');
  $('restList').innerHTML = list.slice(3).map((p, i) => `<div class="ri"><span class="muted">${i + 4}º</span>${avatarHTML(p.avatar, p.acc)}${esc(p.name)}${p.group ? ` <span class="gp" style="--gc:${groupColor(p.group)}">${esc(p.group)}</span>` : ''} <span class="muted">${Math.min(p.pos, track)} m</span></div>`).join('');
}

$('againBtn').onclick = () => {
  autoStop();
  clearTimeout(podiumTimer);
  socket.emit('host:restart');
  $('podium').classList.remove('active');
  showLobby();
};
$('newBtn').onclick = () => { sessionStorage.removeItem('cr-host'); location.reload(); };
