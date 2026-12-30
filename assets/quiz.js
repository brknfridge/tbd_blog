// /quiz/play/ - the quiz, live. One view at a time; the host clicks, every team writes.
(() => {
  const Q = window.QUIZ;
  if (!Q) return;
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const dot = (s) => esc(String(s).replace(/\.$/, '')) + '<span class="per">.</span>';
  const pad = (n, l = 2) => String(n).padStart(l, '0');
  const SEP = '&nbsp;&nbsp;<span class="dim">/</span>&nbsp;&nbsp;';
  const round = (num) => Q.rounds.find((r) => r.num === num);
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (_) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {} },
  };

  // ---- The running order ------------------------------------------------
  const slides = [{ type: 'title' }, { type: 'rules' }];
  const divider = (num) => slides.push({ type: 'divider', r: num });
  divider('01');
  Q.gk.forEach((x, i) => slides.push({ type: 'mc', r: '01', kick: esc(Q.rounds[0].name), tag: `Question ${pad(i + 1)} / ${Q.gk.length}`, pts: '1 point', steps: 1, x }));
  slides.push({ type: 'score', r: '01' });
  divider('02');
  Q.celebs.forEach((x, i) => slides.push({ type: 'celeb', r: '02', kick: 'The picture round' + SEP + 'Zoomed in', tag: `Picture ${pad(i + 1)} / ${5 + Q.films.length}`, pts: '2 points', steps: 1, x }));
  Q.films.forEach((x, i) => slides.push({ type: 'film', r: '02', kick: 'The picture round' + SEP + esc(x.industry), tag: `Picture ${pad(i + 6)} / ${5 + Q.films.length}`, pts: '2 points', steps: 1, x, i }));
  slides.push({ type: 'score', r: '02' });
  divider('03');
  Q.links.forEach((x, i) => slides.push({ type: 'link', r: '03', kick: 'Connections', tag: `Set ${pad(i + 1)} / ${Q.links.length}`, pts: '5 or 3 points', steps: 2, x }));
  slides.push({ type: 'score', r: '03' });
  divider('04');
  Q.close.forEach((x, i) => slides.push({ type: 'close', r: '04', kick: 'Closest wins' + SEP + esc(x.where), tag: `Question ${pad(i + 1)} / ${Q.close.length}`, pts: '3 points, 5 if exact', steps: 1, x }));
  slides.push({ type: 'score', r: '04' });
  divider('05');
  slides.push({ type: 'board', r: '05' });
  slides.push({ type: 'score', r: '05' });
  slides.push({ type: 'end' });
  slides.push({ type: 'credits' });
  const BOARD = slides.findIndex((s) => s.type === 'board');

  // ---- State ------------------------------------------------------------
  const state = { i: 0, step: 0, tile: null, tstep: 0 };
  let used = store.get('tbd-quiz-board', []);
  let scores = store.get('tbd-quiz-scores', null) || { teams: ['Team one', 'Team two', 'Team three', 'Team four'].map((name) => ({ name, s: ['', '', '', '', ''] })) };
  const total = (t) => t.s.reduce((a, v) => a + (parseFloat(v) || 0), 0);

  // ---- Views ------------------------------------------------------------
  const kick = (num, label, right) => `<p class="kick meta"><span><span class="n">${num}</span>&nbsp;&nbsp;-&nbsp;&nbsp;${label}</span><span>${right || ''}</span></p>`;
  const rail = (cur) => `<nav class="rail meta" aria-label="Rounds">${Q.rounds.map((r) => `<button type="button" data-go="${r.id}"${r.num === cur ? ' class="cur"' : ''}><span>${esc(r.name)}</span><span class="n">${r.num}</span></button>`).join('')}</nav>`;
  const size = (a) => (a.length > 22 ? 'small' : a.length > 13 ? 'mid' : '');
  const answer = (x, cls) => `<div class="answer reveal"><p class="label meta">Answer</p><p class="a ${cls || size(x.a)}">${dot(x.a)}</p>${x.unit ? `<p class="unit meta">${esc(x.unit)}</p>` : ''}${x.note ? `<p class="note">${esc(x.note)}</p>` : ''}</div>`;
  const qClass = (q) => 'question' + (q.length > 80 ? ' long' : '');

  const views = {
    title: () => `<p class="kick meta"><span><span class="tri"><i></i><i></i><i></i></span>Games night</span><span></span></p>
      <div class="view statement">${rail(null)}
        <h1>Five rounds,<br>one winner, to<br>be <em>defined</em><span class="per">.</span></h1>
        <p class="lede">A quiz in five rounds. Free to play, expensive to lose.</p></div>`,
    rules: () => `${kick('00', 'How it works', 'House rules')}
      <div class="view"><h2 class="title">${dot('Five rounds. The stakes rise as you go.')}</h2>
        <div class="rows">${Q.rounds.map((r) => `<div><span class="meta dim">${r.num}</span><span class="name">${esc(r.name)}</span><span class="meta rules">${r.rules.map(esc).join(SEP)}</span></div>`).join('')}</div></div>`,
    divider: (s) => { const r = round(s.r); return `${kick(r.num, `Round ${r.num} of 05`, r.rules.map(esc).join(SEP))}
      <div class="view statement">${rail(r.num)}<h1>${dot(r.name)}</h1><p class="lede">${esc(r.lede)}</p></div>`; },
    q: (s, on) => `${kick(s.r, s.kick, s.tag)}
      <div class="view indent${on ? ' on' : ''}"><h2 class="${qClass(s.x.q)}">${esc(s.x.q)}</h2>${answer(s.x)}</div>`,
    mc: (s, on) => `${kick(s.r, s.kick, s.tag)}
      <div class="view mc${on ? ' on' : ''}"><h2 class="question${s.x.q.length > 110 ? ' long' : ''}">${esc(s.x.q)}</h2>
        <ol class="opts">${s.x.opts.map((o, j) => `<li class="${on ? (j === s.x.a ? 'right' : 'wrong') : ''}"><span class="meta k">${'ABCD'[j]}</span><span class="t">${esc(o)}${on && j === s.x.a ? '<span class="per">.</span>' : ''}</span></li>`).join('')}</ol>
        ${s.x.note ? `<p class="note reveal">${esc(s.x.note)}</p>` : ''}</div>`,
    close: (s, on) => `${kick(s.r, s.kick, s.tag)}
      <div class="view indent${on ? ' on' : ''}"><h2 class="${qClass(s.x.q)}">${esc(s.x.q)}</h2>${answer(s.x, 'num')}<p class="hint meta">Every team writes down one number</p></div>`,
    celeb: (s, on) => {
      const c = s.x, fh = c.frac * c.ar;
      const z = 1 / c.frac;
      const zt = `translate(${(-(c.cx - c.frac / 2) * 100 * z).toFixed(3)}%,${(-(c.cy - fh / 2) * 100 * z).toFixed(3)}%) scale(${z})`;
      const ft = `translate(0%,${(-(1 - c.ar) * c.fy).toFixed(3)}%) scale(1)`;
      return `${kick(s.r, s.kick, s.tag)}
      <div class="view duo${on ? ' on' : ''}"><div><h2 class="question">Whose face is this?</h2>${on ? '' : '<p class="lede">A Bollywood star, far too close.</p>'}${answer({ a: c.name }, c.name.length > 13 ? 'small' : 'mid')}</div>
        <div class="frame zoom"><img${on ? ' class="full"' : ''} src="/images/quiz/${c.img}.jpg" alt="${on ? esc(c.name) : 'A zoomed-in photograph'}" style="--zt:${zt};--ft:${ft}"></div></div>`;
    },
    film: (s, on) => `${kick(s.r, s.kick, s.tag)}
      <div class="view duo filmq${on ? ' on' : ''}"><div><h2 class="question">${'Which film is this a clue to?'}</h2>
        <ol class="opts one">${s.x.opts.map((o, j) => `<li class="${on ? (j === s.x.a ? 'right' : 'wrong') : ''}"><span class="meta k">${'ABCD'[j]}</span><span class="t">${esc(o)}${on && j === s.x.a ? '<span class="per">.</span>' : ''}</span></li>`).join('')}</ol>
        <p class="note reveal">${esc(s.x.note)}</p></div>
        <div class="frame still"><img src="/images/quiz/films/${s.x.img}.jpg" alt="A picture clue to a film"></div></div>`,
    link: (s, on, step) => `${kick(s.r, s.kick, s.tag)}
      <div class="view"><div class="linkhead"><h2${step === 2 ? ' class="new"' : ''}>${step === 2 ? dot(s.x.a) : 'What links these pictures?'}</h2><p class="meta${step === 2 ? ' new' : ''}">${step === 2 ? esc(s.x.note) : step === 1 ? '3 points now' : '5 points now'}</p></div>
        <div class="trio">${s.x.items.map(([img, label], j) => { const wait = j === 2 && step === 0; return `<figure><div class="frame${wait ? ' wait' : ''}">${wait ? '?' : `<img${j === 2 && step === 1 ? ' class="new"' : ''} src="/images/quiz/${img}.jpg" alt="${step === 2 ? esc(label) : 'Picture ' + (j + 1)}">`}</div><figcaption class="meta"><span class="n">${pad(j + 1)}</span>${step === 2 ? '&nbsp;&nbsp;-&nbsp;&nbsp;' + esc(label) : ''}</figcaption></figure>`; }).join('')}</div></div>`,
    score: (s) => `${kick(s.r, 'Score check', 'Type the scores in')}
      <div class="view"><h2 class="title">${dot(`Scores after round ${s.r}.`)}</h2>${scoreTable(s.r)}
        <p class="tools meta"><button type="button" data-act="add-team">+ Add a team</button><button type="button" data-act="drop-team">- Remove the last</button><button type="button" data-act="clear-scores">Clear the scores</button></p></div>`,
    board: () => `${kick('05', 'The final' + SEP + 'The board', 'Teams take turns')}
      <div class="view"><div class="board">${Q.grid.map((g, c) => `<p class="cat meta" style="grid-column:${c + 1};grid-row:1"><span class="n">${pad(c + 1)}</span>${esc(g.cat)}</p>`).join('')}
        ${Q.points.map((p, r) => Q.grid.map((g, c) => `<button type="button" class="tile${used.includes(c + '-' + r) ? ' used' : ''}" style="grid-column:${c + 1};grid-row:${r + 2}" data-tile="${c}-${r}" aria-label="${esc(g.cat)} for ${p}">${p}</button>`).join('')).join('')}</div>
        <p class="tools meta"><button type="button" data-act="reset-board">Reset the board</button></p></div>`,
    tile: (c, r, on) => { const g = Q.grid[c], x = g.qs[r]; return `${kick('05', 'The final' + SEP + esc(g.cat), `${Q.points[r]} points`)}
      <div class="view indent${on ? ' on' : ''}"><h2 class="${qClass(x.q)}">${esc(x.q)}</h2>${answer(x)}<button type="button" class="back meta" data-act="to-board">Back to the board &rarr;</button></div>`; },
    end: () => { const rank = scores.teams.filter((t) => total(t) > 0).sort((a, b) => total(b) - total(a));
      return `${kick('06', 'Final scores', 'Thank you for playing')}
      <div class="view statement">${rank.length ? `<div class="podium meta">${rank.map((t, i) => `<div><span><span class="n">${pad(i + 1)}</span>${esc(t.name)}</span><span>${total(t)}</span></div>`).join('')}</div>` : ''}
        <h1>The winner is no longer to be <em>defined</em><span class="per">.</span></h1><p class="lede">Add up the scores and name the champions.</p></div>`; },
    credits: () => `${kick('07', 'Picture credits', 'Wikimedia Commons')}
      <div class="view"><div class="credits">${Q.credits.map(([what, who, lic]) => `<p>${esc(what)} <span>- ${esc(who)} - ${esc(lic)}</span></p>`).join('')}</div></div>`,
  };
  function scoreTable(cur) {
    const heads = ['Round 01', 'Round 02', 'Round 03', 'Round 04', 'The final'];
    return `<table class="scores"><thead><tr class="meta"><th>Team</th>${heads.map((h, j) => `<th${pad(j + 1) === cur ? ' class="cur"' : ''}>${h}</th>`).join('')}<th>Total</th></tr></thead><tbody>${scores.teams.map((t, i) => `<tr><td><input class="team" data-team="${i}" value="${esc(t.name)}" aria-label="Team name"></td>${t.s.map((v, j) => `<td><input type="number" inputmode="numeric" data-team="${i}" data-col="${j}" value="${esc(v)}" aria-label="${esc(t.name)}, ${heads[j]}"></td>`).join('')}<td class="total" data-total="${i}">${total(t) || ''}</td></tr>`).join('')}</tbody></table>`;
  }

  // ---- Render and navigation --------------------------------------------
  const stage = $('#stage');
  let lastKey = '';
  function render(stepped) {
    const s = slides[state.i];
    const inTile = !!state.tile;
    document.body.classList.toggle('ink', !inTile && (s.type === 'divider' || s.type === 'end'));
    const key = inTile ? 't' + state.tile.join('-') : 's' + state.i;
    stage.className = 'stage' + (key !== lastKey ? ' fresh' : stepped ? ' step' : '');
    lastKey = key;
    stage.innerHTML = inTile ? views.tile(state.tile[0], state.tile[1], state.tstep > 0) : views[s.type](s, state.step > 0, state.step);
    stage.querySelectorAll('.still img').forEach((img) => {
      const fail = () => img.parentNode.classList.add('empty');
      img.addEventListener('error', fail);
      if (img.complete && !img.naturalWidth) fail();
    });
    const r = s.r ? round(s.r) : null;
    $('#where').innerHTML = 'Games night' + SEP + 'The quiz';
    $('#folio-left').innerHTML = r ? `Round ${r.num}${SEP}${esc(r.name)}` : s.type === 'end' ? 'Close' : s.type === 'credits' ? 'Credits' : 'Index';
    const pts = inTile ? `${Q.points[state.tile[1]]} points` : s.pts;
    $('#folio-right').innerHTML = `${pts ? esc(pts) + SEP : ''}No. ${pad(state.i + 1, 3)}`;
    $('#btn-prev').disabled = state.i === 0 && state.step === 0 && !inTile;
    $('#btn-next').disabled = state.i === slides.length - 1 && !inTile;
    try { history.replaceState(null, '', '#s' + (state.i + 1)); } catch (_) {}
  }
  function go(i) { state.i = Math.max(0, Math.min(slides.length - 1, i)); state.step = 0; state.tile = null; state.tstep = 0; closeMenu(); render(); }
  function markUsed() { const k = state.tile.join('-'); if (!used.includes(k)) { used.push(k); store.set('tbd-quiz-board', used); } }
  function next() {
    const s = slides[state.i];
    if (state.tile) { if (state.tstep === 0) { state.tstep = 1; markUsed(); return render(true); } state.tile = null; state.tstep = 0; return render(); }
    if (state.step < (s.steps || 0)) { state.step += 1; return render(true); }
    if (state.i < slides.length - 1) go(state.i + 1);
  }
  function prev() {
    if (state.tile) { if (state.tstep > 0) state.tstep = 0; else state.tile = null; return render(); }
    if (state.step > 0) { state.step -= 1; return render(); }
    if (state.i > 0) go(state.i - 1);
  }
  function jump(id) { const r = Q.rounds.find((x) => x.id === id); if (r) go(slides.findIndex((s) => s.type === 'divider' && s.r === r.num)); }

  // ---- Menu, full screen, keys ------------------------------------------
  const menu = $('#menu'), btnRounds = $('#btn-rounds');
  menu.innerHTML = `<button type="button" data-slide="0"><span>Index</span><span class="n">00</span></button>` + Q.rounds.map((r) => `<button type="button" data-go="${r.id}"><span>${esc(r.name)}</span><span class="n">${r.num}</span></button>`).join('') + `<button type="button" data-slide="${BOARD}"><span>The board</span><span class="n">&rarr;</span></button>`;
  function closeMenu() { menu.hidden = true; btnRounds.setAttribute('aria-expanded', 'false'); }
  btnRounds.addEventListener('click', () => { menu.hidden = !menu.hidden; btnRounds.setAttribute('aria-expanded', String(!menu.hidden)); });
  const fsBtn = $('#btn-fs');
  function fullscreen() { if (document.fullscreenElement) document.exitFullscreen(); else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {}); }
  fsBtn.addEventListener('click', fullscreen);
  document.addEventListener('fullscreenchange', () => { fsBtn.textContent = document.fullscreenElement ? 'Exit full screen' : 'Full screen'; });
  $('#btn-prev').addEventListener('click', prev);
  $('#btn-next').addEventListener('click', next);

  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-go],[data-slide],[data-tile],[data-act]');
    if (!t) { if (!menu.hidden && !e.target.closest('#menu,#btn-rounds')) closeMenu(); return; }
    if (t.dataset.go) return jump(t.dataset.go);
    if (t.dataset.slide) return go(+t.dataset.slide);
    if (t.dataset.tile) { state.tile = t.dataset.tile.split('-').map(Number); state.tstep = 0; return render(); }
    const act = t.dataset.act;
    if (act === 'to-board') { state.tile = null; state.tstep = 0; }
    if (act === 'reset-board') { used = []; store.set('tbd-quiz-board', used); }
    if (act === 'add-team' && scores.teams.length < 8) scores.teams.push({ name: 'Team ' + (scores.teams.length + 1), s: ['', '', '', '', ''] });
    if (act === 'drop-team' && scores.teams.length > 1) scores.teams.pop();
    if (act === 'clear-scores') scores.teams.forEach((x) => { x.s = ['', '', '', '', '']; });
    store.set('tbd-quiz-scores', scores);
    render();
  });
  // A click on a question view moves it on, like a slide. Controls keep their own clicks.
  stage.addEventListener('click', (e) => {
    if (e.target.closest('button,a,input,table')) return;
    const s = slides[state.i];
    if (state.tile || ['q', 'close', 'celeb', 'film', 'link'].includes(s.type)) next();
  });
  stage.addEventListener('input', (e) => {
    const el = e.target, t = scores.teams[+el.dataset.team];
    if (!t) return;
    if (el.classList.contains('team')) t.name = el.value; else t.s[+el.dataset.col] = el.value;
    store.set('tbd-quiz-scores', scores);
    const cell = stage.querySelector(`[data-total="${el.dataset.team}"]`);
    if (cell) cell.textContent = total(t) || '';
  });
  document.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const el = e.target instanceof Element ? e.target : document.body;
    const typing = el.matches('input,textarea');
    if (e.key === 'Escape') { if (!menu.hidden) closeMenu(); else if (state.tile) { state.tile = null; state.tstep = 0; render(); } return; }
    if (typing) return;
    if (['ArrowRight', 'PageDown', ' ', 'Enter'].includes(e.key)) { if (el.matches('button') && e.key !== 'ArrowRight' && e.key !== 'PageDown') return; e.preventDefault(); next(); }
    else if (['ArrowLeft', 'PageUp', 'Backspace'].includes(e.key)) { e.preventDefault(); prev(); }
    else if (e.key === 'f' || e.key === 'F') fullscreen();
    else if (e.key === 'b' || e.key === 'B') go(BOARD);
  });

  // ---- Start ------------------------------------------------------------
  function fromHash() {
    const h = location.hash.slice(1);
    if (/^r[1-5]$/.test(h)) return jump(h);
    const m = h.match(/^s(\d+)$/);
    go(m ? +m[1] - 1 : 0);
  }
  window.addEventListener('hashchange', () => { const h = location.hash.slice(1); if (/^r[1-5]$/.test(h)) jump(h); });
  fromHash();
  // Fetch every picture up front so nothing pops in mid-reveal.
  const warm = () => [...Q.celebs.map((c) => c.img), ...Q.links.flatMap((l) => l.items.map((x) => x[0]))].forEach((n) => { new Image().src = `/images/quiz/${n}.jpg`; });
  if ('requestIdleCallback' in window) requestIdleCallback(warm); else setTimeout(warm, 600);
})();
