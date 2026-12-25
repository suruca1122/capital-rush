const express = require('express');
const http = require('http');
const os = require('os');
const path = require('path');
const crypto = require('crypto');
const QRCode = require('qrcode');
const { Server } = require('socket.io');
const { generateQuestion, TOPICS, EDITION, shuffle } = require('./questions');

const PORT = process.env.PORT || 3000;
const TRACK = 1000;           // longitud de la pista (metros)
const MAX_PLAYERS = 40;
const MIN_PLAYERS = 2;

const app = express();
const server = http.createServer(app);
const io = new Server(server, { pingInterval: 10000, pingTimeout: 20000 });

// En otras ediciones (cultura general) las páginas salen ya con su nombre, sin parpadeo del nombre original
const fs = require('fs');
const PAGES = {};
function page(file) {
  if (!PAGES[file]) {
    let html = fs.readFileSync(path.join(__dirname, 'public', file), 'utf8');
    if (EDITION.key !== 'admin') {
      for (const [from, to] of EDITION.replace || []) html = html.split(from).join(to);
      html = html.replace(/<title>Skills Rey Don García/g, '<title>' + EDITION.docTitle)
        .replace(/SKILLS<br>REY DON GARCÍA/g, EDITION.nameHtml)
        .replace(/SKILLS REY DON GARCÍA/g, EDITION.name)
        .replace(/FAMILIA DE ADMINISTRACIÓN Y GESTIÓN<br>IES REY DON GARCÍA/g, EDITION.small)
        .replace(/Ej: 1º GA IES Rey Don García/g, 'Ej: 1º Bachillerato A');
    }
    PAGES[file] = html;
  }
  return PAGES[file];
}
const sendPage = (file, type = 'html') => (_, res) => res.type(type).send(page(file));
app.get(['/', '/index.html'], sendPage('index.html'));
app.get(['/profe', '/pantalla', '/host.html'], sendPage('host.html'));
app.get('/js/common.js', sendPage('js/common.js', 'js'));
app.get('/js/host.js', sendPage('js/host.js', 'js'));
app.get('/js/player.js', sendPage('js/player.js', 'js'));
app.use(express.static(path.join(__dirname, 'public')));
// Banderas en SVG (paquete flag-icons, licencia MIT) para el bloque de banderas
app.use('/flags', express.static(path.join(__dirname, 'node_modules', 'flag-icons', 'flags', '4x3'), { maxAge: '7d' }));
// /profe y /pantalla (pantalla de aula: copia en directo de la del profesorado, solo para ver) usan host.html
app.get('/qr', async (req, res) => {
  try {
    const svg = await QRCode.toString(String(req.query.text || ''), { type: 'svg', margin: 1, color: { dark: '#0b0420', light: '#ffffff' } });
    res.type('image/svg+xml').send(svg);
  } catch { res.status(400).end(); }
});
app.get('/api/info', (_, res) => {
  const ips = [];
  for (const list of Object.values(os.networkInterfaces())) {
    for (const n of list || []) if (n.family === 'IPv4' && !n.internal) ips.push(n.address);
  }
  res.json({ ips, port: PORT, edition: EDITION, topics: Object.fromEntries(Object.entries(TOPICS).map(([k, t]) => [k, { name: t.name, icon: t.icon, color: t.color, group: t.group }])) });
});

// ---------------------------------------------------------------------
const rooms = new Map();

function newCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let c;
  do { c = Array.from({ length: 4 }, () => chars[crypto.randomInt(chars.length)]).join(''); } while (rooms.has(c));
  return c;
}

// Competición multigrupo: nombre de grupo limpio y, si ya existe con otra forma de escribirlo (mayúsculas, espacios), el mismo
const cleanGroup = (g) => String(g || '').replace(/\s+/g, ' ').trim().slice(0, 24);
const groupKey = (g) => cleanGroup(g).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[\s.ºª°]/g, '');
function resolveGroup(room, g) {
  const key = groupKey(g);
  if (!key) return null;
  const known = [...room.settings.groups, ...[...room.players.values()].map((p) => p.group).filter(Boolean)];
  const same = known.find((x) => groupKey(x) === key);
  if (same) return same;
  return room.settings.groups.length ? null : cleanGroup(g);   // con lista cerrada, solo valen los grupos de la lista
}
const publicPlayer = (p) => ({ id: p.id, name: p.name, group: p.group || '', avatar: p.avatar, acc: p.acc, pos: p.pos, connected: p.connected, correct: p.correct, streak: p.streak });

// ---------------- Puntuación ----------------
// «rounds» = mínimo de aciertos para llegar al trono. Cada pregunta vale 10 puntos internos:
// el 1.º en acertar se lleva 10 (100 %), el 2.º 9 (90 %), el 3.º 8 (80 %)… y nunca menos de 5 (50 %).
// Fallar o no responder: 0. Se llega al trono con 10 × rounds puntos (solo posible con el mínimo de
// aciertos si se es siempre el primero). En pantalla los puntos se muestran como metros de la pista.
const pointsForPlace = (place) => Math.max(5, 10 - place);       // place: 0 = primero en acertar
const goalPoints = (room) => 10 * room.settings.rounds;
const metres = (room, pts) => Math.round((Math.min(pts, goalPoints(room)) * TRACK) / goalPoints(room));

// Orden: más avance; si empatan, quien acertó antes la última pregunta; después más aciertos y menos tiempo total
function ranking(room) {
  const lt = (p) => (p.lastTime == null ? Infinity : p.lastTime);
  return [...room.players.values()].sort((a, b) => b.pts - a.pts || lt(a) - lt(b) || b.correct - a.correct || a.totalTime - b.totalTime);
}

// Clasificación por grupos (competición multigrupo con podio de grupos):
// gana la MEDIA de metros por participante (justo aunque los grupos tengan distinto número de miembros);
// desempata la media de aciertos y luego el mejor puesto individual.
function groupRanking(room) {
  if (!room.settings.multigroup || !room.settings.groupPodium) return null;
  const rank = ranking(room);
  const m = new Map();
  rank.forEach((p, i) => {
    const k = p.group || '';
    if (!m.has(k)) m.set(k, { group: k, metres: 0, correct: 0, members: [], best: i });
    const g = m.get(k);
    g.metres += Math.min(p.pos, TRACK); g.correct += p.correct;
    g.members.push({ name: p.name, avatar: p.avatar, acc: p.acc });
  });
  for (const g of m.values()) { g.avgExact = g.metres / g.members.length; g.correctAvg = g.correct / g.members.length; }
  const list = [...m.values()].sort((a, b) => b.avgExact - a.avgExact || b.correctAvg - a.correctAvg || a.best - b.best);
  return list.map((g) => ({ group: g.group, metres: g.metres, correct: g.correct, count: g.members.length, avg: Math.round(g.avgExact), members: g.members }));
}
function groupResult(groups, p) {
  if (!groups || groups.length < 2) return null;
  const i = groups.findIndex((g) => g.group === (p.group || ''));
  return i < 0 ? null : { name: p.group, position: i + 1, total: groups.length, metres: groups[i].metres, avg: groups[i].avg };
}

function lobbyState(room) {
  return { code: room.code, state: room.state, settings: room.settings, round: room.round, track: TRACK, players: [...room.players.values()].map(publicPlayer) };
}

function emitLobby(room) {
  io.to(room.code).emit('lobby', lobbyState(room));
}

function clearTimers(room) {
  clearTimeout(room.timer); clearTimeout(room.earlyTimer);
}

// Rotación de bloques: se pregunta una vez de cada bloque seleccionado, en orden aleatorio,
// antes de volver a repetir ninguno (y nunca el mismo bloque dos veces seguidas).
// Además, cada partida empieza por un bloque distinto de los que abrieron las partidas anteriores
// (se recuerdan los últimos bloques iniciales, tantos como bloques marcados menos uno).
const recentStarts = [];
function nextTopic(room) {
  if (!room.topicBag.length) {
    const bag = shuffle(room.settings.topics);
    const firstOfGame = room.lastTopic === null;
    if (bag.length > 1) {
      const avoid = firstOfGame
        ? new Set(recentStarts.filter((t) => bag.includes(t)).slice(-(bag.length - 1)))
        : new Set([room.lastTopic]);
      const j = bag.findIndex((t) => !avoid.has(t));
      if (j > 0) [bag[0], bag[j]] = [bag[j], bag[0]];
    }
    if (firstOfGame) { recentStarts.push(bag[0]); if (recentStarts.length > 60) recentStarts.shift(); }
    room.topicBag = bag;
  }
  room.lastTopic = room.topicBag.shift();
  return room.lastTopic;
}

// Nivel de la pregunta. En "progresivas" (valor interno mix) depende de los aciertos del alumno que más lleva, respecto al mínimo:
//   primer tercio -> fáciles · segundo tercio -> cada vez más avanzadas · último tercio -> avanzadas
function levelFor(room) {
  // Cultura general: no hay elección de nivel; cada pregunta sale al azar de fáciles y avanzadas mezcladas
  if (EDITION.key !== 'admin') return Math.random() < 0.5 ? 'basic' : 'advanced';
  const d = room.settings.difficulty;
  if (d === 'basic' || d === 'advanced') return d;
  const best = Math.max(0, ...[...room.players.values()].map((p) => p.correct));
  const progress = Math.min(1, best / room.settings.rounds);
  if (progress < 1 / 3) return 'basic';
  if (progress >= 2 / 3) return 'advanced';
  return Math.random() < (progress - 1 / 3) * 3 ? 'advanced' : 'basic';
}

function nextQuestion(room) {
  clearTimers(room);
  room.round++;
  const q = generateQuestion({ topic: nextTopic(room), level: levelFor(room), avoid: room.recent, used: room.used, discountTypes: room.settings.discountTypes });
  room.recent = [...room.recent.slice(-4), q.sig];
  room.question = q;
  room.answers = new Map();
  room.state = 'question';
  room.qStart = Date.now();
  const duration = room.settings.time * 1000;
  io.to(room.code).emit('question', questionPayload(room));
  room.timer = setTimeout(() => reveal(room), duration + 300);
}

function questionPayload(room) {
  const q = room.question, duration = room.settings.time * 1000;
  return {
    round: room.round, goal: room.settings.rounds, topic: q.topic, topicName: q.topicName, topicIcon: q.topicIcon, topicColor: q.topicColor, group: q.group, level: EDITION.key === 'admin' ? q.level : null,
    text: q.text, options: q.options, duration, remaining: Math.max(0, duration - (Date.now() - room.qStart)),
  };
}

function reveal(room) {
  if (room.state !== 'question') return;
  clearTimers(room);
  room.state = 'reveal';
  const q = room.question;
  // Orden de pulsación entre los que aciertan (los que fallan no cuentan para el orden)
  const correctOnes = [...room.answers.entries()].filter(([, a]) => a.idx === q.correctIndex).sort((a, b) => a[1].time - b[1].time);
  const placeOf = new Map(correctOnes.map(([id], i) => [id, i]));
  const results = {};
  const counts = [0, 0, 0, 0];
  for (const a of room.answers.values()) counts[a.idx]++;

  for (const p of room.players.values()) {
    const a = room.answers.get(p.id);
    const from = p.pos;
    const r = { answered: !!a, correct: false, advance: 0, time: a ? a.time : null, place: null, fastest: false, from };
    p.lastTime = null;
    if (a && placeOf.has(p.id)) {
      const place = placeOf.get(p.id);
      p.pts += pointsForPlace(place);
      p.correct++; p.streak++;
      p.totalTime += a.time;
      p.lastTime = a.time;
      r.correct = true;
      r.place = place + 1;
      r.fastest = place === 0;
    } else {
      p.streak = 0;
    }
    p.pos = metres(room, p.pts);
    r.advance = p.pos - from;
    r.to = p.pos;
    results[p.id] = r;
  }

  const rank = ranking(room);
  // Gana el primero en llegar al trono (si llegan varios a la vez, el que más ha avanzado)
  const finished = rank.some((p) => p.pts >= goalPoints(room));
  if (finished) room.state = 'finished';

  const order = correctOnes.map(([id]) => id);
  const groups = finished ? groupRanking(room) : null;
  const payload = {
    round: room.round, correctIndex: q.correctIndex, formula: q.formula, steps: q.steps, counts,
    results, order, finished, track: TRACK, goal: room.settings.rounds,
    players: rank.map(publicPlayer),
    podium: finished ? rank.map((p) => ({ ...publicPlayer(p) })) : null,
    groupPodium: groups,
  };
  io.to(room.hostRoom).to(room.viewRoom).emit('reveal', payload);
  for (const p of room.players.values()) {
    if (!p.socketId) continue;
    const position = rank.findIndex((x) => x.id === p.id) + 1;
    io.to(p.socketId).emit('result', {
      ...results[p.id], correctIndex: q.correctIndex, correctText: q.options[q.correctIndex],
      formula: q.formula, steps: q.steps, position, total: rank.length, pos: p.pos, track: TRACK,
      correctCount: p.correct, goal: room.settings.rounds,
      finished, winner: finished ? publicPlayer(rank[0]) : null, streak: p.streak, groupResult: groupResult(groups, p),
    });
  }
}

function endGame(room) {
  clearTimers(room);
  room.state = 'finished';
  const rank = ranking(room);
  const groups = groupRanking(room);
  io.to(room.hostRoom).to(room.viewRoom).emit('podium', { players: rank.map(publicPlayer), track: TRACK, groupPodium: groups });
  rank.forEach((p, i) => p.socketId && io.to(p.socketId).emit('gameover', { position: i + 1, total: rank.length, winner: publicPlayer(rank[0]), groupResult: groupResult(groups, p) }));
}

// ---------------------------------------------------------------------
io.on('connection', (socket) => {
  // ---------- PROFESOR ----------
  socket.on('host:create', (settings, cb) => {
    const code = newCode();
    const token = crypto.randomBytes(16).toString('hex');
    const topics = (settings.topics || []).filter((t) => TOPICS[t]);
    const room = {
      code, token, hostRoom: 'host:' + code, viewRoom: 'view:' + code,
      settings: {
        topics: topics.length ? topics : Object.keys(TOPICS),
        time: Math.min(180, Math.max(10, Number(settings.time) || 60)),
        rounds: Math.min(30, Math.max(5, Number(settings.rounds) || 10)),
        difficulty: ['basic', 'mix', 'advanced'].includes(settings.difficulty) ? settings.difficulty : 'basic',
        theme: settings.theme === 'light' ? 'light' : 'dark',
        multigroup: !!settings.multigroup,
        groupPodium: !!settings.multigroup && settings.groupPodium !== false,
        groups: settings.multigroup ? [...new Set((Array.isArray(settings.groups) ? settings.groups : []).map(cleanGroup).filter(Boolean))].slice(0, 20) : [],
        discountTypes: Object.fromEntries(['sdiscount', 'cdiscount'].map((k) => {
          const v = (settings.discountTypes || {})[k];
          return [k, ['both', 'commercial', 'rational'].includes(v) ? v : 'both'];
        })),
      },
      players: new Map(), state: 'lobby', round: 0, recent: [], used: new Set(), topicBag: [], lastTopic: null, answers: new Map(), created: Date.now(), lastActivity: Date.now(),
    };
    rooms.set(code, room);
    socket.join(code); socket.join(room.hostRoom);
    socket.data = { role: 'host', code };
    cb({ ok: true, code, token, lobby: lobbyState(room) });
  });

  socket.on('host:rejoin', ({ code, token }, cb) => {
    const room = rooms.get(code);
    if (!room || room.token !== token) return cb({ ok: false });
    socket.join(code); socket.join(room.hostRoom);
    socket.data = { role: 'host', code };
    cb({ ok: true, code, token, lobby: lobbyState(room) });
  });

  const hostRoom = () => {
    const d = socket.data || {};
    if (d.role !== 'host') return null;
    const room = rooms.get(d.code);
    if (room) room.lastActivity = Date.now();
    return room;
  };

  socket.on('host:start', (cb) => {
    const room = hostRoom(); if (!room) return;
    if (room.players.size < MIN_PLAYERS) return cb && cb({ ok: false, error: `Se necesitan al menos ${MIN_PLAYERS} jugadores` });
    for (const p of room.players.values()) { p.pos = 0; p.pts = 0; p.correct = 0; p.streak = 0; p.totalTime = 0; p.lastTime = null; }
    room.round = 0; room.used = new Set(); room.topicBag = []; room.lastTopic = null; room.recent = [];
    emitLobby(room);
    nextQuestion(room);
    cb && cb({ ok: true });
  });
  // Aviso «Siguiente pregunta en N» para los móviles (lo marca la pantalla del profesorado)
  socket.on('host:prepare', (d) => {
    const room = hostRoom(); if (!room || room.state !== 'reveal') return;
    const seconds = Math.max(0, Math.min(60, Math.round(Number((d || {}).seconds) || 0)));
    io.to(room.code).except(room.hostRoom).emit('prepare', { seconds, paused: !!(d || {}).paused, cancel: !!(d || {}).cancel });
  });
  // Momentos que solo marca la pantalla del profesorado (cuenta atrás inicial, paso a la carrera): se copian en las pantallas de aula
  socket.on('host:view', (d) => {
    const room = hostRoom(); if (!room) return;
    const action = (d || {}).action;
    if (['countdown', 'race', 'podium-groups', 'podium-solo'].includes(action)) io.to(room.viewRoom).emit('view', { action });
  });
  socket.on('host:next', () => { const room = hostRoom(); if (room && room.state === 'reveal') nextQuestion(room); });
  socket.on('host:skip', () => { const room = hostRoom(); if (room && room.state === 'question') reveal(room); });
  socket.on('host:end', () => { const room = hostRoom(); if (room && room.state !== 'lobby') endGame(room); });
  socket.on('host:podium', () => { const room = hostRoom(); if (room) endGame(room); });
  socket.on('host:restart', () => {
    const room = hostRoom(); if (!room) return;
    clearTimers(room);
    room.state = 'lobby'; room.round = 0;
    for (const p of room.players.values()) { p.pos = 0; p.pts = 0; p.correct = 0; p.streak = 0; p.totalTime = 0; p.lastTime = null; }
    emitLobby(room);
  });
  socket.on('host:kick', (id) => {
    const room = hostRoom(); if (!room) return;
    const p = room.players.get(id); if (!p) return;
    if (p.socketId) io.to(p.socketId).emit('kicked');
    room.players.delete(id);
    emitLobby(room);
  });

  // ---------- ALUMNOS ----------
  // ---------- PANTALLA DE AULA (solo ver) ----------
  socket.on('viewer:join', ({ code } = {}, cb) => {
    if (typeof cb !== 'function') return;
    code = String(code || '').trim().toUpperCase();
    const room = rooms.get(code);
    if (!room) return cb({ ok: false, error: 'No existe ninguna partida con ese código.' });
    socket.join(code); socket.join(room.viewRoom);
    socket.data = { role: 'viewer', code };
    cb({ ok: true, code, lobby: lobbyState(room), question: room.state === 'question' ? questionPayload(room) : null });
  });

  // Antes de entrar, el móvil pregunta si la partida es multigrupo y qué grupos hay
  socket.on('room:info', ({ code } = {}, cb) => {
    if (typeof cb !== 'function') return;
    const room = rooms.get(String(code || '').toUpperCase().trim());
    if (!room) return cb({ ok: false });
    const groups = [...new Set([...room.settings.groups, ...[...room.players.values()].map((p) => p.group).filter(Boolean)])];
    cb({ ok: true, multigroup: room.settings.multigroup, closed: room.settings.groups.length > 0, groups });
  });

  socket.on('player:join', ({ code, name, avatar, acc, playerId, group }, cb) => {
    code = String(code || '').toUpperCase().trim();
    const room = rooms.get(code);
    if (!room) return cb({ ok: false, error: 'No existe ninguna partida con ese código' });
    name = String(name || '').trim().slice(0, 14);
    let p = playerId && room.players.get(playerId);
    if (!p) {
      if (!name) return cb({ ok: false, error: 'Escribe tu nombre' });
      if (room.state !== 'lobby') return cb({ ok: false, error: 'La partida ya ha empezado' });
      if (room.players.size >= MAX_PLAYERS) return cb({ ok: false, error: `La partida está llena (máx. ${MAX_PLAYERS})` });
      if ([...room.players.values()].some((x) => x.name.toLowerCase() === name.toLowerCase())) return cb({ ok: false, error: 'Ese nombre ya está cogido' });
      let g = '';
      if (room.settings.multigroup) {
        g = resolveGroup(room, group);
        if (!g) return cb({ ok: false, needGroup: true, error: room.settings.groups.length ? 'Elige tu grupo' : 'Escribe tu grupo (aula, centro…)' });
      }
      p = { id: crypto.randomBytes(8).toString('hex'), name, group: g, avatar: String(avatar || '🦙').slice(0, 8), acc: String(acc || '').slice(0, 8), pos: 0, pts: 0, correct: 0, streak: 0, totalTime: 0, lastTime: null };
      room.players.set(p.id, p);
    } else if (room.state === 'lobby' && name) {
      p.name = name; p.avatar = String(avatar || p.avatar).slice(0, 8); p.acc = String(acc ?? p.acc).slice(0, 8);
      if (room.settings.multigroup && group) p.group = resolveGroup(room, group) || p.group;
    }
    p.socketId = socket.id; p.connected = true;
    socket.join(code);
    socket.data = { role: 'player', code, id: p.id };
    room.lastActivity = Date.now();
    const position = ranking(room).findIndex((x) => x.id === p.id) + 1;
    cb({ ok: true, playerId: p.id, player: publicPlayer(p), state: room.state, position, total: room.players.size, track: TRACK,
      groupResult: room.state === 'finished' ? groupResult(groupRanking(room), p) : null });
    emitLobby(room);
    // Si se reconecta en mitad de una pregunta, se la reenviamos
    if (room.state === 'question') {
      const q = room.question;
      const duration = room.settings.time * 1000;
      socket.emit('question', {
        round: room.round, goal: room.settings.rounds, topic: q.topic, topicName: q.topicName, topicIcon: q.topicIcon, topicColor: q.topicColor, group: q.group, level: EDITION.key === 'admin' ? q.level : null,
        text: q.text, options: q.options, duration, remaining: Math.max(0, duration - (Date.now() - room.qStart)),
        alreadyAnswered: room.answers.has(p.id),
      });
    }
  });

  socket.on('player:answer', (idx, cb) => {
    const d = socket.data || {};
    const room = rooms.get(d.code);
    if (!room || d.role !== 'player' || room.state !== 'question') return cb && cb({ ok: false });
    if (room.answers.has(d.id)) return cb && cb({ ok: false });
    idx = Number(idx);
    if (!(idx >= 0 && idx < 4)) return;
    const time = Date.now() - room.qStart;
    if (time > room.settings.time * 1000 + 500) return cb && cb({ ok: false, late: true });
    room.answers.set(d.id, { idx, time });
    cb && cb({ ok: true, time });
    io.to(room.hostRoom).to(room.viewRoom).emit('answered', { id: d.id, count: room.answers.size });
    const active = [...room.players.values()].filter((p) => p.connected);
    if (active.every((p) => room.answers.has(p.id))) {
      clearTimeout(room.earlyTimer);
      room.earlyTimer = setTimeout(() => reveal(room), 1200);
    }
  });

  socket.on('disconnect', () => {
    const d = socket.data || {};
    if (d.role !== 'player') return;
    const room = rooms.get(d.code);
    const p = room && room.players.get(d.id);
    if (p && p.socketId === socket.id) {
      p.connected = false; p.socketId = null;
      if (room.state === 'question') {
        const active = [...room.players.values()].filter((x) => x.connected);
        if (active.length && active.every((x) => room.answers.has(x.id))) { clearTimeout(room.earlyTimer); room.earlyTimer = setTimeout(() => reveal(room), 1200); }
      }
      if (room.state === 'lobby') {
        // en la sala de espera, damos 60 s para volver antes de borrar
        setTimeout(() => { if (!p.connected && room.state === 'lobby') { room.players.delete(p.id); emitLobby(room); } }, 60000);
      }
      emitLobby(room);
    }
  });
});

// Limpieza de partidas abandonadas (3 h sin actividad)
setInterval(() => {
  const now = Date.now();
  for (const [code, room] of rooms) if (now - room.lastActivity > 3 * 3600e3) { clearTimers(room); rooms.delete(code); }
}, 10 * 60e3);

server.listen(PORT, () => {
  console.log(`\n👑 ${EDITION.key === 'admin' ? 'SKILLS REY DON GARCÍA' : EDITION.name} en marcha`);
  console.log(`   Profesor:  http://localhost:${PORT}/profe`);
  for (const list of Object.values(os.networkInterfaces())) for (const n of list || []) if (n.family === 'IPv4' && !n.internal) console.log(`   Alumnos:   http://${n.address}:${PORT}`);
  console.log('');
});
