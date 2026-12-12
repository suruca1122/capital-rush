const socket = io();
const $ = (id) => document.getElementById(id);

const params = new URLSearchParams(location.search);
let session = JSON.parse(localStorage.getItem('cr-player') || 'null');   // { code, playerId, name, avatar, acc }
let me = { avatar: AVATARS[Math.floor(Math.random() * AVATARS.length)], acc: '' };
let timer = null;
let currentQ = null;
let answered = false;

// Aspecto (oscuro / claro): lo decide el profesorado al crear la partida
function applyTheme(theme) {
  document.body.classList.toggle('light', theme === 'light');
  try { localStorage.setItem('cr-player-theme', theme); } catch (e) {}
}
try { if (localStorage.getItem('cr-player-theme') === 'light') document.body.classList.add('light'); } catch (e) {}

// ---------- Selector de avatar ----------
if (session) { me.avatar = session.avatar || me.avatar; me.acc = session.acc || ''; $('name').value = session.name || ''; }
$('code').value = (params.get('c') || (session && session.code) || '').toUpperCase();
if (params.get('c') && session && session.code !== params.get('c').toUpperCase()) session = null;

function renderPicker() {
  $('preview').innerHTML = avatarHTML(me.avatar, me.acc);
  $('avatarGrid').innerHTML = AVATARS.map((a) => `<button type="button" class="${a === me.avatar ? 'sel' : ''}" data-a="${a}">${a}</button>`).join('');
  $('accGrid').innerHTML = ACCESSORIES.map((a) => `<button type="button" class="${a.e === me.acc ? 'sel' : ''} ${a.e ? '' : 'none'}" data-e="${a.e}" title="${a.label}">${a.e || 'Nada'}</button>`).join('');
}
$('avatarGrid').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; me.avatar = b.dataset.a; renderPicker(); Sfx.unlock(); Sfx.pop(); };
$('accGrid').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; me.acc = b.dataset.e; renderPicker(); Sfx.unlock(); Sfx.pop(); };
renderPicker();

// ---------- Competición multigrupo ----------
let roomInfo = null;      // { code, multigroup, closed, groups }
function loadRoomInfo(code, then) {
  if (code.length !== 4) { roomInfo = null; $('groupBox').classList.add('hidden'); return; }
  socket.emit('room:info', { code }, (res) => {
    roomInfo = res && res.ok ? { code, ...res } : null;
    const on = !!(roomInfo && roomInfo.multigroup);
    $('groupBox').classList.toggle('hidden', !on);
    if (on) {
      const prev = currentGroup() || (session && session.group) || '';
      $('groupSel').classList.toggle('hidden', !roomInfo.closed);
      $('groupInp').classList.toggle('hidden', roomInfo.closed);
      if (roomInfo.closed) {
        $('groupSel').innerHTML = '<option value="">— Elige tu grupo —</option>' + roomInfo.groups.map((g) => `<option>${esc(g)}</option>`).join('');
        if (roomInfo.groups.includes(prev)) $('groupSel').value = prev;
      } else {
        // lista de sugerencias con los grupos que ya han escrito otras personas
        let dl = document.getElementById('groupList');
        if (!dl) { dl = document.createElement('datalist'); dl.id = 'groupList'; document.body.appendChild(dl); $('groupInp').setAttribute('list', 'groupList'); }
        dl.innerHTML = roomInfo.groups.map((g) => `<option value="${esc(g)}">`).join('');
        if (!$('groupInp').value && prev) $('groupInp').value = prev;
      }
    }
    if (then) then();
  });
}
const currentGroup = () => (roomInfo && roomInfo.multigroup ? (roomInfo.closed ? $('groupSel').value : $('groupInp').value.trim()) : '');
$('code').addEventListener('input', () => loadRoomInfo($('code').value.trim().toUpperCase()));
if ($('code').value.trim().length === 4) setTimeout(() => loadRoomInfo($('code').value.trim().toUpperCase()), 300);

// ---------- Unirse ----------
function join(auto = false) {
  const code = $('code').value.trim().toUpperCase();
  const name = $('name').value.trim();
  if (!auto) {
    if (code.length !== 4) return ($('joinErr').textContent = 'El código tiene 4 caracteres');
    if (!name) return ($('joinErr').textContent = 'Escribe tu nombre');
    if (roomInfo && roomInfo.code === code && roomInfo.multigroup && !currentGroup()) return ($('joinErr').textContent = roomInfo.closed ? 'Elige tu grupo' : 'Escribe tu grupo (aula, centro…)');
  }
  const playerId = session && session.code === code ? session.playerId : null;
  $('joinBtn').disabled = true;
  socket.emit('player:join', { code, name, avatar: me.avatar, acc: me.acc, playerId, group: currentGroup() }, (res) => {
    $('joinBtn').disabled = false;
    if (!res.ok) {
      if (auto) { localStorage.removeItem('cr-player'); session = null; show('join'); return; }
      $('joinErr').textContent = res.error;
      if (res.needGroup) loadRoomInfo(code);
      return;
    }
    $('joinErr').textContent = '';
    me = { ...me, ...res.player };
    session = { code, playerId: res.playerId, name: res.player.name, avatar: res.player.avatar, acc: res.player.acc, group: res.player.group || '' };
    localStorage.setItem('cr-player', JSON.stringify(session));
    $('waitAvatar').innerHTML = avatarHTML(me.avatar, me.acc);
    $('waitName').textContent = me.name;
    $('waitGroup').textContent = me.group ? '👥 ' + me.group : '';
    $('waitGroup').classList.toggle('hidden', !me.group);
    if (res.state === 'lobby') show('wait');
    else if (res.state === 'finished') showFinal(res.position, res.total, res.groupResult);
    else if (res.state === 'reveal') { show('wait'); }
    // si está en 'question', el servidor reenvía la pregunta
  });
}
$('joinBtn').onclick = () => { Sfx.unlock(); join(false); };
$('name').addEventListener('keydown', (e) => e.key === 'Enter' && join(false));
$('code').addEventListener('input', (e) => (e.target.value = e.target.value.toUpperCase()));

socket.on('connect', () => {
  $('conn').classList.add('hidden');
  if (session && session.playerId) join(true);
});
socket.on('disconnect', () => $('conn').classList.remove('hidden'));
socket.on('kicked', () => {
  localStorage.removeItem('cr-player'); session = null;
  show('join'); $('joinErr').textContent = 'El profe te ha sacado de la partida';
});
socket.on('lobby', (l) => {
  if (l.settings && l.settings.theme) applyTheme(l.settings.theme);
  if (l.state === 'lobby' && !$('join').classList.contains('active') && !$('wait').classList.contains('active')) show('wait');
});

// ---------- Aviso de la siguiente pregunta ----------
socket.on('prepare', (d) => {
  if (d.cancel || !d.seconds) { $('prep').classList.add('hidden'); return; }
  $('prepNum').textContent = d.seconds;
  $('prepPaused').classList.toggle('hidden', !d.paused);
  $('prep').classList.toggle('paused', !!d.paused);
  $('prep').classList.remove('hidden');
  if (d.seconds <= 3 && !d.paused && navigator.vibrate) navigator.vibrate(40);
});

// ---------- Pregunta ----------
socket.on('question', (q) => {
  $('prep').classList.add('hidden');
  currentQ = q;
  answered = !!q.alreadyAnswered;
  if (answered) { showSent(null, null); return; }
  $('pRound').textContent = 'P' + q.round;
  const t = $('pTopic'); t.style.setProperty('--tc', q.topicColor); t.textContent = `${q.topicIcon} ${q.topicName}`;
  setLevel($('pLevel'), q.level);
  $('pText').innerHTML = q.text;
  $('pOpts').classList.toggle('long', q.options.some((o) => o.replace(/<[^>]+>/g, '').length > 34));
  $('pOpts').innerHTML = q.options.map((o, i) => `<button class="p-opt opt-${LETTERS[i]}" data-i="${i}"><span class="letter">${LETTERS[i]}</span><span>${o}</span></button>`).join('');
  show('question');
  window.scrollTo(0, 0);
  requestAnimationFrame(fitPlayer); setTimeout(fitPlayer, 400);
  runTimer(q.duration, q.remaining);
  if (navigator.vibrate) navigator.vibrate(80);
});

$('pOpts').onclick = (e) => {
  const b = e.target.closest('.p-opt');
  if (!b || answered) return;
  answered = true;
  const idx = Number(b.dataset.i);
  socket.emit('player:answer', idx, (res) => {
    if (res && res.ok) showSent(idx, res.time);
    else showSent(idx, null, true);
  });
  Sfx.unlock(); Sfx.pop();
};

function showSent(idx, time, late = false) {
  clearInterval(timer);
  const box = $('sentOpt');
  if (idx !== null && currentQ) {
    box.className = `sent-opt opt-${LETTERS[idx]}`;
    box.innerHTML = `<span class="letter">${LETTERS[idx]}</span>${currentQ.options[idx]}`;
    box.classList.remove('hidden');
  } else box.classList.add('hidden');
  $('sentTime').textContent = late ? '⏰ Fuera de tiempo' : time != null ? `⏱️ Respondiste en ${fmtSec(time)}` : '✅ Respuesta registrada';
  document.querySelector('#sent h2').textContent = '¡Respuesta enviada!';
  document.querySelector('#sent .sent-ico').textContent = '🚀';
  show('sent');
}

function runTimer(duration, remaining) {
  clearInterval(timer);
  const end = Date.now() + remaining;
  const fill = $('tbarFill'), txt = $('pTime');
  const tick = () => {
    const left = Math.max(0, end - Date.now());
    fill.style.transform = `scaleX(${left / duration})`;
    const s = Math.ceil(left / 1000);
    txt.textContent = s;
    txt.classList.toggle('warn', s <= 5);
    if (left <= 0) {
      clearInterval(timer);
      if (!answered) {
        answered = true;
        $('sentOpt').classList.add('hidden');
        $('sentTime').textContent = '¡No te ha dado tiempo!';
        document.querySelector('#sent h2').textContent = '⏰ ¡Tiempo!';
        document.querySelector('#sent .sent-ico').textContent = '⌛';
        show('sent');
      }
    }
  };
  tick();
  timer = setInterval(tick, 100);
}

// ---------- Resultado ----------
socket.on('result', (r) => {
  clearInterval(timer);
  const box = $('result');
  box.classList.toggle('ok', r.correct);
  box.classList.toggle('ko', !r.correct);
  if (r.correct) {
    $('resIco').textContent = r.place === 1 ? '🥇' : r.place === 2 ? '🥈' : r.place === 3 ? '🥉' : '✅';
    $('resTitle').textContent = pickOne(['¡Correcto!', '¡Bien hecho!', '¡Crack!', '¡Máquina!', '¡A tope!']);
    $('resGain').textContent = `+${r.advance} m`;
    Sfx.correct();
    if (navigator.vibrate) navigator.vibrate([60, 40, 60]);
  } else {
    $('resIco').textContent = r.answered ? '❌' : '💤';
    $('resTitle').textContent = r.answered ? pickOne(['¡Ups!', '¡Casi!', 'Esta no…', '¡Fallo!']) : 'Sin respuesta';
    $('resGain').textContent = 'Te quedas en el sitio';
    Sfx.wrong();
    if (navigator.vibrate) navigator.vibrate(300);
  }
  $('resFast').classList.toggle('hidden', !r.correct);
  if (r.correct) $('resFast').textContent = r.place === 1 ? '⚡ ¡Has acertado antes que nadie!' : `Has acertado en ${r.place}.º lugar`;
  $('resCorrect').innerHTML = `${LETTERS[r.correctIndex]}) ${r.correctText}`;
  $('resSteps').innerHTML = `${r.formula}<br>${r.steps}`;
  $('mtMe').innerHTML = avatarHTML(me.avatar, me.acc);
  const fromPct = (r.from / r.track) * 100, toPct = (r.pos / r.track) * 100;
  $('mtFill').style.transition = 'none'; $('mtMe').style.transition = 'none';
  $('mtFill').style.width = fromPct + '%'; $('mtMe').style.left = fromPct + '%';
  $('mtPos').textContent = `${r.position}º de ${r.total}`;
  $('mtMeters').textContent = `${r.pos} / ${r.track} m · ${r.correctCount}/${r.goal} ✔`;
  show('result');
  requestAnimationFrame(fitPlayer); setTimeout(fitPlayer, 400);
  requestAnimationFrame(() => requestAnimationFrame(() => {
    $('mtFill').style.transition = ''; $('mtMe').style.transition = '';
    $('mtFill').style.width = toPct + '%'; $('mtMe').style.left = toPct + '%';
  }));
  if (r.finished) setTimeout(() => showFinal(r.position, r.total, r.groupResult), 5000);
});

// Nombre de la edición (administración o cultura general)
fetch('/api/info').then((r) => r.json()).then((d) => {
  const e = d.edition; if (!e) return;
  document.querySelectorAll('.logo small').forEach((s) => { s.innerHTML = e.small; });
  document.title = document.title.replace(/^Skills Rey Don García/, e.docTitle);
}).catch(() => {});

socket.on('gameover', (g) => showFinal(g.position, g.total, g.groupResult));

function showFinal(position, total, gr) {
  const medals = { 1: '🥇', 2: '🥈', 3: '🥉' };
  $('finalMedal').textContent = medals[position] || '🏁';
  $('finalTitle').textContent = position === 1 ? '👑 ¡LA CORONA ES TUYA! 👑' : position <= 3 ? '¡Al podio de la corte!' : '¡Carrera terminada!';
  $('finalAvatar').innerHTML = avatarHTML(me.avatar, me.acc);
  $('finalTxt').innerHTML = `Has quedado <b>${position}º</b> de ${total}`
    + (gr ? `<span class="final-group">${gr.position === 1 ? '🏆 ' : '👥 '}Tu grupo, <b>${esc(gr.name)}</b>, ha quedado <b>${gr.position}º</b> de ${gr.total}</span>` : '');
  show('final');
  if (position === 1) { Sfx.fanfare(); confetti(5000); }
}

const pickOne = (a) => a[Math.floor(Math.random() * a.length)];

// ---------- Tamaño de letra según el espacio disponible ----------
// Busca el mayor factor de escala con el que la pantalla entera cabe sin desplazarse.
// Si ni al mínimo cabe, se deja la pantalla desplazable.
function bestScale(min, max, fits) {
  if (!fits(min)) return null;
  let lo = min, hi = max;
  for (let i = 0; i < 14; i++) { const mid = (lo + hi) / 2; if (fits(mid)) lo = mid; else hi = mid; }
  return lo;
}
function fitScreen(screen, varName, lastSel, maxK) {
  if (!screen.classList.contains('active')) return;
  screen.classList.add('fit');
  const fits = (k) => {
    screen.style.setProperty(varName, k);
    const last = screen.querySelector(lastSel);
    const bottom = last ? last.getBoundingClientRect().bottom : 0;
    const wideOk = [...screen.querySelectorAll('.p-opt, .p-text, .res-card')].every((e) => e.scrollWidth <= e.clientWidth + 1);
    return bottom <= window.innerHeight - 14 && wideOk;
  };
  // Mínimo 1 = el tamaño que tenía antes: si no cabe ni así, mejor desplazar que leer letra pequeña
  const k = bestScale(1, Math.max(1.05, maxK), fits);
  if (k === null) { screen.classList.remove('fit'); screen.style.setProperty(varName, 1); return; }
  let v = Math.floor(k * 0.98 * 1000) / 1000;                 // a la baja y con margen
  for (let i = 0; i < 8 && !fits(v) && v > 1; i++) v = Math.max(1, Math.round(v * 0.95 * 1000) / 1000);
  if (!fits(v)) { screen.classList.remove('fit'); v = 1; }
  screen.style.setProperty(varName, v);
}
function fitPlayer() {
  const h = window.innerHeight;
  // Topes: el enunciado no pasa del 5,5 % de la altura ni el resultado se vuelve desproporcionado
  fitScreen($("question"), "--ps", ".p-opts", Math.min((h * 0.055) / 19.5, 3));
  fitScreen($('result'), '--rs', '.mini-track', Math.min((h * 0.05) / 16, 2.6));
}
window.addEventListener('resize', () => requestAnimationFrame(fitPlayer));
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => fitPlayer());
