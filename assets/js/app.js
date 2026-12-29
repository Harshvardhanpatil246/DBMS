/*
 * DBMS Visual Guide: the app shell.
 * Routes:  #/                      course home
 *          #/learn/<lessonId>/<n>  lesson, step n (1-based)
 *          #/exercises             all question banks
 *          #/exercises/<lessonId>  one lesson's question bank
 *          #/playground, #/reference
 * Lessons live in lessons/NN-<id>/lesson.js and call DBMS.lesson({...}); banks in questions.js call DBMS.bank(id, {...}).
 */
const DBMS = {
  lessons: {}, banks: {}, _wait: {},
  lesson(o) { this.lessons[o.id] = o; },
  bank(id, o) { this.banks[id] = o; },
};

/* ---------- helpers ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const pad2 = n => String(n).padStart(2, '0');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
/* tiny markdown: **bold**, *italic*, `code`, [text](url) — input is trusted lesson text.
   Code spans are set aside first, so a * inside code (SELECT *) is never read as italics. */
function md(s) {
  const codes = [];
  s = String(s).replace(/`([^`]+)`/g, (m, c) => { codes.push('<code>' + esc(c) + '</code>'); return '\u0000' + (codes.length - 1) + '\u0000'; });
  s = s.replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
    .replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\w)/g, '$1<i>$2</i>')
    .replace(/\[([^\]]+)\]\((https?:[^)\s]+|#[^)\s]*)\)/g, (m, t, u) => u.startsWith('#') ? `<a href="${u}">${t}</a>` : `<a href="${u}" target="_blank" rel="noopener">${t}</a>`);
  return s.replace(/\u0000(\d+)\u0000/g, (m, i) => codes[i]);
}
/* text for the voice: code kept (with * read as "star"), formatting marks removed */
const plain = s => String(s)
  .replace(/`([^`]+)`/g, (m, c) => c.replace(/\*/g, ' star '))
  .replace(/<[^>]+>/g, '').replace(/\*\*/g, '').replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\w)/g, '$1$2')
  .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');

const ALL = COURSE.modules.flatMap(m => m.lessons.map(l => ({ ...l, module: m })));
const byId = Object.fromEntries(ALL.map(l => [l.id, l]));
const folder = l => `lessons/${pad2(l.n)}-${l.id}/`;

const loaded = {};
function loadScript(src) {
  if (!loaded[src]) loaded[src] = new Promise((res, rej) => {
    const s = document.createElement('script');
    s.src = src; s.onload = res; s.onerror = () => rej(new Error('Could not load ' + src));
    document.head.appendChild(s);
  });
  return loaded[src];
}
const loadLesson = l => loadScript(folder(l) + 'lesson.js').then(() => DBMS.lessons[l.id]);
const loadBank = l => loadScript(folder(l) + 'questions.js').then(() => DBMS.banks[l.id]);

/* ---------- progress (saved in this browser) ---------- */
const Progress = {
  data: JSON.parse(localStorage.getItem('dbms-progress') || '{}'),
  save() { localStorage.setItem('dbms-progress', JSON.stringify(this.data)); },
  seen(id, i, last) {
    const p = this.data[id] || (this.data[id] = { max: 0, done: false });
    p.max = Math.max(p.max, i);
    if (i >= last) p.done = true;
    this.save();
    localStorage.setItem('dbms-last', JSON.stringify({ id, step: i + 1 }));
  },
  state(id) { const p = this.data[id]; return !p ? 'todo' : p.done ? 'done' : 'started'; },
};

/* ---------- theme ---------- */
const root = document.documentElement;
root.dataset.theme = localStorage.getItem('dbms-theme') || 'dark';
function syncThemeBtn() { $('[data-theme-toggle]').textContent = root.dataset.theme === 'dark' ? '☀️' : '🌙'; }

/* ---------- sidebar ---------- */
const openMods = new Set(JSON.parse(localStorage.getItem('dbms-open-mods') || '[]'));
function renderSidebar(activeId) {
  const total = ALL.length, done = ALL.filter(l => Progress.state(l.id) === 'done').length;
  const act = activeId && byId[activeId];
  if (act) openMods.add(act.module.id);
  $('#sidebar').innerHTML = `
    <div class="tree-root"><span class="tree-root__title">Course</span><span class="tree-root__meta">${total} lessons</span>
      <button class="tool-btn drawer-close" data-menu-close aria-label="Close menu">✕</button></div>
    <nav class="toc">${COURSE.modules.map((m, mi) => {
      const mdone = m.lessons.filter(l => Progress.state(l.id) === 'done').length;
      const open = openMods.has(m.id);
      return `<section class="toc-chapter${open ? ' is-open' : ''}${act && act.module.id === m.id ? ' is-active' : ''}" data-mod="${m.id}">
        <button class="toc-chapter__head"><span class="toc-chapter__icon">${m.icon || '📘'}</span>
          <span class="toc-chapter__title">${pad2(mi + 1)}. ${esc(m.title)}</span><span class="toc-chapter__count">${mdone}/${m.lessons.length}</span></button>
        <div class="toc-chapter__body">${m.lessons.map(l => {
          const st = Progress.state(l.id);
          const mark = st === 'done' ? '●' : st === 'started' ? '◐' : '○';
          return l.ready
            ? `<a class="toc-lesson is-${st}${l.id === activeId ? ' is-current' : ''}" href="#/learn/${l.id}/1"><span class="toc-lesson__mark">${mark}</span><span class="toc-lesson__title">${esc(l.title)}</span></a>`
            : `<span class="toc-lesson is-soon" title="Coming soon"><span class="toc-lesson__mark">·</span><span class="toc-lesson__title">${esc(l.title)}</span><small>soon</small></span>`;
        }).join('')}</div></section>`;
    }).join('')}</nav>
    <div class="course-progress" role="status"><strong>Progress</strong><span class="meter"><i style="width:${total ? done / total * 100 : 0}%"></i></span><span class="course-progress__count">${done} / ${total}</span></div>`;
  $('#sidebar').querySelectorAll('.toc-chapter__head').forEach(b => b.onclick = () => {
    const sec = b.parentElement, id = sec.dataset.mod;
    sec.classList.toggle('is-open');
    sec.classList.contains('is-open') ? openMods.add(id) : openMods.delete(id);
    localStorage.setItem('dbms-open-mods', JSON.stringify([...openMods]));
  });
  $('#sidebar').querySelectorAll('[data-menu-close], .toc-lesson').forEach(e => e.addEventListener('click', () => document.body.classList.remove('menu-open')));
}

/* ---------- blocks in the step card ---------- */
const TONES = { insight: ['💡', 'Key idea'], tip: ['✅', 'Tip'], warning: ['⚠️', 'Careful'], interview: ['🎯', 'Interview'], exam: ['📝', 'GATE / Govt exams'], mistake: ['❌', 'Common mistake'], note: ['📌', 'Note'], real: ['🌍', 'Real world'] };
const SQLKW = /\b(SELECT|FROM|WHERE|GROUP BY|ORDER BY|HAVING|INSERT INTO|VALUES|UPDATE|SET|DELETE|CREATE TABLE|CREATE INDEX|CREATE VIEW|ALTER TABLE|DROP TABLE|TRUNCATE|PRIMARY KEY|FOREIGN KEY|REFERENCES|UNIQUE|NOT NULL|CHECK|DEFAULT|INNER JOIN|LEFT JOIN|RIGHT JOIN|FULL OUTER JOIN|CROSS JOIN|JOIN|ON|AS|AND|OR|NOT|IN|EXISTS|BETWEEN|LIKE|IS NULL|IS NOT NULL|NULL|DISTINCT|UNION ALL|UNION|INTERSECT|EXCEPT|LIMIT|OFFSET|BEGIN|COMMIT|ROLLBACK|SAVEPOINT|GRANT|REVOKE|COUNT|SUM|AVG|MIN|MAX|CASE|WHEN|THEN|ELSE|END|OVER|PARTITION BY|ROW_NUMBER|RANK|DENSE_RANK|WITH|INT|INTEGER|VARCHAR|CHAR|DATE|DECIMAL|TEXT|INDEX|TABLE|VIEW|TRIGGER|PROCEDURE|ASC|DESC)\b/g;
const hlSQL = line => esc(line).replace(/(--.*$)/, '<span class="c-cm">$1</span>').replace(/('[^']*')/g, '<span class="c-st">$1</span>')
  .replace(SQLKW, m => `<span class="c-kw">${m}</span>`);
function renderBlock(b) {
  switch (b.type) {
    case 'callout': { const [ic, lab] = TONES[b.tone] || TONES.note; return `<div class="blk callout callout--${b.tone || 'note'}"><span class="callout__ic">${ic}</span><div><b class="callout__lab">${esc(b.title || lab)}</b><div>${md(b.text)}</div></div></div>`; }
    case 'table': return `<div class="blk tbl-wrap"><table class="tbl">${b.head ? `<tr>${b.head.map(h => `<th>${md(h)}</th>`).join('')}</tr>` : ''}${b.rows.map(r => `<tr>${r.map(c => `<td>${md(c)}</td>`).join('')}</tr>`).join('')}</table>${b.caption ? `<p class="blk__cap">${md(b.caption)}</p>` : ''}</div>`;
    case 'code': return `<figure class="blk code"><pre><code>${b.lines.map(l => (b.lang || 'sql') === 'sql' ? hlSQL(l) : esc(l)).join('\n')}</code></pre>${b.caption ? `<figcaption>${md(b.caption)}</figcaption>` : ''}${b.try ? `<a class="try-btn" href="#/playground/${encodeURIComponent(b.lines.join('\n'))}">▶ Try it in the Playground</a>` : ''}</figure>`;
    case 'checklist': return `<ul class="blk checklist">${b.items.map(i => `<li>${md(i)}</li>`).join('')}</ul>`;
    case 'steps': return `<ol class="blk seq">${b.items.map(i => `<li>${md(i)}</li>`).join('')}</ol>`;
    case 'compare': return `<div class="blk compare">${[b.left, b.right].map(s => `<div class="compare__col"><b>${md(s.title)}</b><ul>${s.items.map(i => `<li>${md(i)}</li>`).join('')}</ul></div>`).join('')}</div>`;
    case 'formula': return `<div class="blk formula"><div class="formula__f">${md(b.text)}</div>${b.note ? `<p>${md(b.note)}</p>` : ''}</div>`;
    case 'number': return `<div class="blk number"><b>${esc(b.value)}</b><span>${md(b.text)}</span></div>`;
    case 'say': return `<blockquote class="blk say"><span class="say__lab">🗣️ ${esc(b.title || 'Say it like this')}</span>${md(b.text)}</blockquote>`;
    case 'qa': return `<div class="blk qa">${b.items.map(it => `<details><summary>${md(it.q)}</summary><div>${md(it.a)}</div></details>`).join('')}</div>`;
    case 'pre': return `<pre class="blk pre">${esc(b.text)}</pre>`;
    default: return '';
  }
}
const KINDS = { concept: 'Concept', why: 'Why it matters', how: 'How it works', example: 'Example', compare: 'Differences', interview: 'Interview', exam: 'GATE / Govt', mistake: 'Common mistake', drill: 'Practice drill', recap: 'Recap' };

/* ---------- lesson player ---------- */
const P = { l: null, meta: null, i: 0, playing: false, speed: 1, stage: null, timer: null, speech: null, stepDone: false, stepStart: 0 };
const stepText = s => s.say || s.body.map(plain).join(' ');

async function go(i, speak = false) {
  const L = P.l, last = L.steps.length - 1;
  i = Math.max(0, Math.min(last, i));
  P.i = i;
  clearTimeout(P.timer);
  if (Narrator.owner === P) Narrator.stop();
  P.speech = null;
  history.replaceState(null, '', `#/learn/${L.id}/${i + 1}`);
  if (P.stage) P.stage.dead = true;
  const svg = $('#stage-svg');
  const st = new Stage(svg);
  st.speed = P.speed;
  P.stage = st;
  P.stepDone = false;
  try {
    L.build(st);
    svg.classList.add('instant');
    for (let j = 0; j < i; j++) await (L.steps[j].run ? L.steps[j].run(st, false) : null);
  } catch (e) { console.error(e); }
  if (st.dead) return;
  void svg.getBoundingClientRect();
  svg.classList.remove('instant');
  renderStep();
  Progress.seen(L.id, i, last);
  renderSidebar(L.id);
  if ((speak || P.playing) && Narrator.active()) P.speech = Narrator.say(stepText(L.steps[i]), P.speed, P);
  P.stepStart = performance.now();
  await new Promise(r => requestAnimationFrame(r));
  try { await (L.steps[i].run ? L.steps[i].run(st, true) : null); } catch (e) { console.error(e); }
  if (st.dead) return;
  P.stepDone = true;
  if (P.playing) scheduleNext();
}
function scheduleNext() {
  const st = P.stage, L = P.l, last = L.steps.length - 1;
  const advance = () => {
    if (!P.playing || st.dead) return;
    if (P.i < last) go(P.i + 1);
    else { P.playing = false; syncHud(); }
  };
  const readMs = () => (1800 + stepText(L.steps[P.i]).length * 40) / P.speed;
  if (Narrator.active()) {
    if (!P.speech) { P.speech = Narrator.say(stepText(L.steps[P.i]), P.speed, P); P.stepStart = performance.now(); }
    const sp = P.speech;
    sp.then(kind => {
      if (sp !== P.speech || !P.playing || st.dead) return;
      let wait = 800 / P.speed;
      if (kind !== 'end') wait = Math.max(wait, readMs() - (performance.now() - P.stepStart)); // voice failed: give reading time
      P.timer = setTimeout(advance, wait);
    });
  } else P.timer = setTimeout(advance, readMs());
}
function play() { P.playing = true; syncHud(); if (P.i === P.l.steps.length - 1 && P.stepDone) go(0); else if (P.stepDone) scheduleNext(); }
function pause() { P.playing = false; clearTimeout(P.timer); if (Narrator.owner === P) Narrator.stop(); P.speech = null; syncHud(); }
function syncHud() {
  const b = $('[data-a=play]'); if (!b) return;
  const last = P.l.steps.length - 1;
  b.textContent = P.playing ? '⏸ Pause' : (P.i === last && P.stepDone ? '↻ Play again' : '▶ Play lesson');
  $('.stage').classList.toggle('is-playing', P.playing);
}

function renderStep() {
  const L = P.l, s = L.steps[P.i], last = L.steps.length - 1, n = P.i + 1;
  $('#step-card').innerHTML = `
    <header class="step-card__head"><span class="step-card__count">Step ${n} of ${last + 1}</span><span class="kind kind--${s.kind}">${KINDS[s.kind] || s.kind}</span></header>
    <div class="step-card__content"><h2 class="step-card__title">${md(s.title)}</h2>
      <div class="step-card__body">${s.body.map(p => `<p>${md(p)}</p>`).join('')}${(s.blocks || []).map(renderBlock).join('')}</div></div>`;
  const goals = L.goals || [];
  const gdone = goals.filter(g => g.step <= n).length;
  $('#learn-card').innerHTML = `<h3 class="learn-card__title">You'll learn <span class="learn-card__count">${gdone}/${goals.length}</span></h3>
    <ol class="goals">${goals.map(g => `<li class="goal${g.step <= n ? ' is-done' : ''}${g.step === n ? ' is-new' : ''}"><span class="goal__mark">${g.step <= n ? '✓' : ''}</span><span class="goal__text">${md(g.text)}</span></li>`).join('')}</ol>`;
  document.querySelectorAll('.stepper__step').forEach((a, k) => { a.className = 'stepper__step ' + (k < P.i ? 'is-done' : k === P.i ? 'is-current' : 'is-todo'); });
  $('[data-go=prev]').disabled = P.i === 0;
  const nx = $('[data-go=next] .btn__label');
  const nextL = ALL[ALL.indexOf(P.meta) + 1];
  nx.textContent = P.i < last ? 'Next' : nextL && nextL.ready ? 'Next lesson' : 'Course home';
  $('#step-card').scrollTop = 0;
  syncHud();
}

async function renderLesson(id, stepNo) {
  const meta = byId[id];
  if (!meta || !meta.ready) return renderHome();
  setTab('learn');
  document.body.dataset.view = 'lesson';
  pause();
  const L = await loadLesson(meta).catch(e => { console.error(e); return null; });
  if (!L) { $('#view').innerHTML = `<section class="main-pane"><p>Could not load this lesson.</p></section>`; return; }
  P.l = L; P.meta = meta;
  const mi = COURSE.modules.indexOf(meta.module);
  const bankCount = meta.q ? `${meta.q} questions` : 'Question bank';
  $('#view').innerHTML = `
    <section class="lesson" id="main">
      <div class="lesson__top">
        <div class="lesson__intro"><h1 class="lesson__title">${esc(meta.title)}</h1><p class="lesson__summary">${md(L.summary)}</p></div>
        <nav class="crumbs" aria-label="Breadcrumb"><a href="#/">Tutorials</a><span>›</span><span>${esc(meta.module.title)}</span><span>›</span><span class="pill pill--${meta.priority}">${PRIO[meta.priority] || ''}</span></nav>
      </div>
      <div class="stage">
        <svg id="stage-svg" class="stage__svg" viewBox="${L.viewBox || '0 0 800 560'}" role="img" aria-label="${esc(meta.title)}"></svg>
        <div class="stage__hud">
          <button class="hud-btn hud-btn--primary" data-a="play">▶ Play lesson</button>
          <button class="hud-btn" data-a="replay" title="Replay this step">⟲ Replay step</button>
          <label class="hud-speed">Speed <select data-a="speed"><option value="0.75">0.75×</option><option value="1" selected>1×</option><option value="1.25">1.25×</option><option value="1.5">1.5×</option></select></label>
          <span class="hud-hint"><kbd>Space</kbd> play · <kbd>←</kbd><kbd>→</kbd> steps</span>
        </div>
      </div>
    </section>
    <aside class="rail" aria-label="Step">
      <section class="card step-card" id="step-card"></section>
      <section class="card learn-card" id="learn-card"></section>
      ${L.askedAs && L.askedAs.length ? `<section class="card asked-card"><h3>📌 Asked in interviews as</h3><ul>${L.askedAs.map(a => `<li>${md(a.q)}${a.src ? `<small>${md(a.src)}</small>` : ''}</li>`).join('')}</ul></section>` : ''}
      <a class="card bank-card" href="#/exercises/${meta.id}">🧩 Practise this lesson <b>${bankCount}</b> →</a>
    </aside>
    <footer class="lessonbar">
      <div class="lessonbar__meta"><span class="lessonbar__icon">${meta.module.icon || '📘'}</span>
        <span class="lessonbar__text"><small class="lessonbar__sub">Module ${mi + 1} · Lesson ${meta.n} of ${ALL.length} · ${L.minutes || 10} min</small><strong class="lessonbar__title">${esc(meta.title)}</strong></span></div>
      <nav class="stepper" aria-label="Steps">${L.steps.map((s, k) => `<a class="stepper__step" href="#/learn/${id}/${k + 1}" data-k="${k}" title="${esc(s.short || s.title)}"><span class="stepper__num">${k + 1}</span><span class="stepper__title">${esc(s.short || s.title)}</span></a>`).join('')}</nav>
      <div class="lessonbar__nav"><button class="btn btn--ghost" data-go="prev">← <span class="btn__text">Previous</span></button><button class="btn btn--primary" data-go="next"><span class="btn__label">Next</span> →</button></div>
    </footer>`;
  $('[data-a=play]').onclick = () => P.playing ? pause() : play();
  $('[data-a=replay]').onclick = () => { pause(); go(P.i, true); };
  $('[data-a=speed]').onchange = e => { P.speed = +e.target.value; if (P.stage) P.stage.speed = P.speed; };
  document.querySelectorAll('.stepper__step').forEach(a => a.onclick = e => { e.preventDefault(); pause(); go(+a.dataset.k, true); });
  $('[data-go=prev]').onclick = () => { pause(); go(P.i - 1, true); };
  $('[data-go=next]').onclick = () => {
    pause();
    if (P.i < P.l.steps.length - 1) return go(P.i + 1, true);
    const nextL = ALL[ALL.indexOf(P.meta) + 1];
    location.hash = nextL && nextL.ready ? `#/learn/${nextL.id}/1` : '#/';
  };
  renderSidebar(id);
  go(Math.max(0, (stepNo || 1) - 1));
}
const PRIO = { must: '🔴 Must learn', imp: '🟡 Important', aware: '🟢 Awareness', gate: '🎯 GATE / Govt' };

/* ---------- home ---------- */
function renderHome() {
  setTab('learn');
  document.body.dataset.view = 'wide';
  pause();
  const last = JSON.parse(localStorage.getItem('dbms-last') || 'null');
  const first = ALL.find(l => l.ready);
  const cont = last && byId[last.id] && byId[last.id].ready ? last : first ? { id: first.id, step: 1 } : null;
  const ready = ALL.filter(l => l.ready).length;
  const qs = ALL.reduce((a, l) => a + (l.q || 0), 0);
  $('#view').innerHTML = `<section class="main-pane home">
    <div class="hero"><h1>Database Management Systems, <span class="grad">explained with animations</span></h1>
      <p>${md(COURSE.intro)}</p>
      <div class="hero__cta">${cont ? `<a class="btn btn--primary" href="#/learn/${cont.id}/${cont.step}">${last ? '▶ Continue: ' + esc(byId[cont.id].title) : '▶ Start lesson 1'}</a>` : ''}<a class="btn btn--ghost" href="#/exercises">🧩 Question banks</a></div>
      <div class="hero__stats"><span><b>${ready}</b> of ${ALL.length} lessons ready</span><span><b>${qs}</b> practice questions</span><span>🔊 Voice narration (Indian English)</span></div>
      <div class="legend">${Object.entries(PRIO).map(([k, v]) => `<span class="pill pill--${k}">${v}</span>`).join('')}</div>
    </div>
    <div class="modgrid">${COURSE.modules.map((m, mi) => `<div class="modcard"><h3>${m.icon || '📘'} Module ${mi + 1}: ${esc(m.title)}</h3><ol>${m.lessons.map(l => l.ready
      ? `<li><a href="#/learn/${l.id}/1">${pad2(l.n)}. ${esc(l.title)}</a> <span class="pill pill--${l.priority}">${(PRIO[l.priority] || '').split(' ')[0]}</span></li>`
      : `<li class="is-soon">${pad2(l.n)}. ${esc(l.title)} <small>soon</small></li>`).join('')}</ol></div>`).join('')}</div>
  </section>`;
  renderSidebar(null);
}

/* ---------- exercises ---------- */
async function renderExercises(id) {
  setTab('exercises');
  document.body.dataset.view = 'wide';
  pause();
  if (!id) {
    $('#view').innerHTML = `<section class="main-pane"><h1>🧩 Exercises: question banks</h1>
      <p class="sub">Every lesson has a question bank built from real interview lists and past exam papers (PYQs). Written questions open the model answer only after you try; MCQs and true/false check you at once. Progress is saved in this browser.</p>
      <div class="modgrid">${COURSE.modules.map((m, mi) => `<div class="modcard"><h3>${m.icon || '📘'} Module ${mi + 1}: ${esc(m.title)}</h3><ol>${m.lessons.map(l => l.ready
        ? `<li><a href="#/exercises/${l.id}">${pad2(l.n)}. ${esc(l.title)}</a>${l.q ? ` <small>${l.q} Q</small>` : ''}</li>`
        : `<li class="is-soon">${pad2(l.n)}. ${esc(l.title)} <small>soon</small></li>`).join('')}</ol></div>`).join('')}</div></section>`;
    return renderSidebar(null);
  }
  const meta = byId[id];
  if (!meta || !meta.ready) return renderExercises();
  const bank = await loadBank(meta).catch(() => null);
  $('#view').innerHTML = `<section class="main-pane bank-page">
    <a class="back" href="#/exercises">← All question banks</a>
    <h1>Lesson ${meta.n}: ${esc(meta.title)} <small>question bank</small></h1>
    <p class="sub"><a href="#/learn/${meta.id}/1">▶ Open the animated lesson</a></p>
    ${bank ? renderBankIntro(bank) : '<p>This bank is not ready yet.</p>'}
    <div class="bank-bar"><span id="progress-count"></span>
      <div class="filters">${[['all', 'All'], ['todo', 'Not attempted yet'], ['verified', '✅ Seen in list'], ['pyq', '📜 Past exam'], ['core', '📚 Core'], ['mcq', '📝 MCQ'], ['new', '✨ New']].map(([f, t], k) => `<button data-f="${f}"${k ? '' : ' class="active"'}>${t}</button>`).join('')}</div>
      <button id="reset-progress" class="ghost">Reset</button></div>
    <div id="bank"></div></section>`;
  if (bank) renderBank($('#bank'), bank, 'dbms-bank-' + meta.id, meta.id);
  renderSidebar(meta.id);
}
const renderBankIntro = b => (b.intro ? `<div class="explain">${b.intro}</div>` : '');

function renderPlaceholder(tab, title, text) {
  setTab(tab);
  document.body.dataset.view = 'wide';
  pause();
  $('#view').innerHTML = `<section class="main-pane"><h1>${title}</h1><p class="sub">${text}</p><p><a class="btn btn--primary" href="#/">← Back to the course</a></p></section>`;
  renderSidebar(null);
}

/* ---------- search (Ctrl K) ---------- */
function openSearch() {
  const box = $('#search');
  box.hidden = false;
  const inp = $('#search input'), list = $('#search ul');
  const draw = () => {
    const q = inp.value.trim().toLowerCase();
    const hits = ALL.filter(l => !q || (l.title + ' ' + l.module.title + ' ' + (l.keys || '')).toLowerCase().includes(q)).slice(0, 12);
    list.innerHTML = hits.map((l, k) => `<li${k ? '' : ' class="is-sel"'}><a href="${l.ready ? `#/learn/${l.id}/1` : '#/'}"><b>${pad2(l.n)}. ${esc(l.title)}</b><small>${esc(l.module.title)}${l.ready ? '' : ' · coming soon'}</small></a></li>`).join('') || '<li class="empty">No lesson matches.</li>';
  };
  inp.value = ''; draw(); inp.focus();
  inp.oninput = draw;
  inp.onkeydown = e => {
    if (e.key === 'Enter') { const a = list.querySelector('a'); if (a) { location.hash = a.getAttribute('href'); closeSearch(); } }
    if (e.key === 'Escape') closeSearch();
  };
  list.onclick = e => { if (e.target.closest('a')) closeSearch(); };
}
function closeSearch() { $('#search').hidden = true; }

/* ---------- voice menu ---------- */
function setupVoice() {
  const btn = $('[data-voice]'), menu = $('#voice-menu');
  const sync = () => {
    btn.textContent = Narrator.active() ? '🔊' : '🔇';
    btn.title = Narrator.supported ? (Narrator.on ? 'Voice narration: on' : 'Voice narration: off') : 'Voice not supported in this browser';
    if (!Narrator.supported) { menu.innerHTML = '<p>Voice narration is not supported in this browser. Try Microsoft Edge or Google Chrome.</p>'; return; }
    const cur = Narrator.pick();
    menu.innerHTML = `<button class="vm-toggle">${Narrator.on ? '🔊 Voice narration: ON' : '🔇 Voice narration: OFF'}</button>
      <label>Voice <select class="vm-voice">${Narrator.voices.map(v => `<option value="${esc(v.name)}"${cur && cur.name === v.name ? ' selected' : ''}>${esc(v.name.replace(/^Microsoft /, '').replace(/ Online \(Natural\)/, ' (natural)'))}</option>`).join('') || '<option>Default voice</option>'}</select></label>
      <button class="vm-test">▶ Test voice</button>
      <p class="vm-tip">Tip: open in <b>Microsoft Edge</b> for natural Indian-English voices (Neerja / Prabhat).</p>`;
    menu.querySelector('.vm-toggle').onclick = () => Narrator.setOn(!Narrator.on);
    menu.querySelector('.vm-voice').onchange = e => Narrator.setVoice(e.target.value);
    menu.querySelector('.vm-test').onclick = () => { pause(); if (!Narrator.on) Narrator.setOn(true); Narrator.say('Hello! I will explain each step of this lesson in simple words.', 1); };
  };
  Narrator.listeners.push(sync);
  sync();
  btn.onclick = e => { e.stopPropagation(); menu.hidden = !menu.hidden; };
  document.addEventListener('click', e => { if (!menu.hidden && !menu.contains(e.target) && e.target !== btn) menu.hidden = true; });
}

/* ---------- router ---------- */
function setTab(t) { document.querySelectorAll('.topnav__item').forEach(a => a.classList.toggle('is-active', a.dataset.tab === t)); }
function route() {
  const [, a, b, c] = (location.hash || '#/').replace(/^#/, '').split('/');
  if (a === 'learn' && b) return renderLesson(b, +c || 1);
  if (a === 'exercises') return renderExercises(b);
  if (a === 'playground') { const sql = location.hash.split('#/playground/')[1]; return renderPlayground(sql ? decodeURIComponent(sql) : ''); }
  if (a === 'reference') return renderPlaceholder('reference', '📚 Reference', 'Coming soon: one-page cheat sheets (SQL syntax, normal forms, keys, ACID, isolation levels, indexing) for quick revision.');
  return renderHome();
}
window.addEventListener('hashchange', () => {
  // step changes made by go() use replaceState, so this only fires for real navigation
  const m = location.hash.match(/^#\/learn\/([^/]+)\/(\d+)/);
  if (m && P.l && P.l.id === m[1] && document.body.dataset.view === 'lesson') { pause(); return go(+m[2] - 1, true); }
  route();
});

/* ---------- keys & boot ---------- */
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); return; }
  if (e.key === 'Escape') { closeSearch(); document.body.classList.remove('menu-open'); }
  if (document.body.dataset.view !== 'lesson' || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || !$('#search').hidden) return;
  if (e.key === 'ArrowRight') { e.preventDefault(); pause(); go(P.i + 1, true); }
  if (e.key === 'ArrowLeft') { e.preventDefault(); pause(); go(P.i - 1, true); }
  if (e.key === ' ') { e.preventDefault(); P.playing ? pause() : play(); }
});
$('[data-search]').onclick = openSearch;
$('#search').addEventListener('click', e => { if (e.target.id === 'search') closeSearch(); });
$('[data-theme-toggle]').onclick = () => { root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; localStorage.setItem('dbms-theme', root.dataset.theme); syncThemeBtn(); };
document.querySelectorAll('[data-menu]').forEach(b => b.onclick = () => document.body.classList.add('menu-open'));
document.querySelector('.scrim').onclick = () => document.body.classList.remove('menu-open');
syncThemeBtn();
setupVoice();
route();
// Tag boxes are measured when drawn; if the web font arrives later, measure them again.
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (P.stage && !P.stage.dead) P.stage.refit(); });
