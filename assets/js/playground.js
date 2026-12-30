/*
 * Playground: run real SQL in the browser with sql.js (SQLite compiled to WebAssembly, MIT licence).
 * sql.js 1.17.0 is loaded from jsDelivr only when the Playground opens. The database lives in memory:
 * "Reset database" reloads the course's sample tables (assets/js/sampledb.js).
 * Route: #/playground  or  #/playground/<url-encoded SQL>  (lessons link here with "Try it").
 */
const SQLJS = 'https://cdn.jsdelivr.net/npm/sql.js@1.17.0/dist/';
const PG = { SQL: null, db: null, loading: null };

function pgLoad() {
  if (PG.loading) return PG.loading;
  PG.loading = loadScript(SQLJS + 'sql-wasm.js')
    .then(() => initSqlJs({ locateFile: f => SQLJS + f }))
    .then(SQL => { PG.SQL = SQL; pgReset(); return SQL; });
  return PG.loading;
}
function pgReset() {
  if (PG.db) PG.db.close();
  PG.db = new PG.SQL.Database();
  PG.db.exec(SAMPLE_DB);
}
function pgSchema() {
  const t = PG.db.exec("SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY rowid")[0];
  if (!t) return [];
  return t.values.map(([name]) => {
    const cols = PG.db.exec(`PRAGMA table_info(${JSON.stringify(name)})`)[0];
    const n = PG.db.exec(`SELECT COUNT(*) FROM ${JSON.stringify(name)}`)[0].values[0][0];
    return { name, rows: n, cols: cols ? cols.values.map(c => ({ name: c[1], type: c[2], pk: c[5] > 0 })) : [] };
  });
}
function pgRun(sql) {
  // Run statement by statement, so every SELECT shows a result (also "0 rows"), and an error keeps the earlier results.
  const out = [];
  try {
    if (typeof PG.db.iterateStatements === 'function') {
      for (const st of PG.db.iterateStatements(sql)) {
        const cols = st.getColumnNames();
        const rows = [];
        while (st.step()) rows.push(st.get());
        if (cols.length) out.push({ cols, rows });
      }
    } else {
      PG.db.exec(sql).forEach(r => out.push({ cols: r.columns, rows: r.values }));
    }
    if (!out.length) {
      const n = PG.db.getRowsModified();
      out.push({ msg: '✅ Done. ' + (n > 0 ? 'Rows affected by the last INSERT, UPDATE or DELETE: ' + n : 'No rows returned.') });
    }
  } catch (e) {
    out.push({ err: e.message });
  }
  return out;
}
const pgCell = v => v === null ? '<span class="pg-null">NULL</span>' : esc(v);

async function renderPlayground(initialSql) {
  setTab('playground');
  document.body.dataset.view = 'wide';
  pause();
  renderSidebar(null);
  $('#view').innerHTML = `<section class="main-pane playground">
    <h1>▶ Playground <small>run real SQL in your browser</small></h1>
    <p class="sub">The sample college database is loaded: <b>Department, Student, Instructor, Course, Enrollment, Employee, Account</b>. Type a query and press <kbd>Ctrl</kbd>+<kbd>Enter</kbd>. Nothing you do here can break anything: <b>Reset database</b> brings the original tables back.</p>
    <div class="pg-grid">
      <div class="pg-main">
        <div class="pg-bar">
          <button class="btn btn--primary" data-pg="run">▶ Run</button>
          <select data-pg="examples"><option value="">Examples…</option>${SAMPLE_QUERIES.map(([t], i) => `<option value="${i}">${esc(t)}</option>`).join('')}</select>
          <button class="btn btn--ghost" data-pg="reset">⟲ Reset database</button>
          <span class="pg-status" id="pg-status">Loading SQLite…</span>
        </div>
        <textarea id="pg-sql" spellcheck="false" aria-label="SQL editor">${esc(initialSql || 'SELECT * FROM Student;')}</textarea>
        <div id="pg-out" class="pg-out"></div>
      </div>
      <aside class="pg-side"><h3>Tables</h3><div id="pg-schema">…</div>
        <div class="explain pg-note"><b>About this playground:</b> it runs <b>SQLite</b> (through sql.js). Standard SQL works: SELECT, joins, GROUP BY, subqueries, window functions, INSERT / UPDATE / DELETE, CREATE TABLE, views, transactions. SQLite has <b>no stored procedures and no GRANT / REVOKE</b>; the lessons show those in MySQL / PostgreSQL syntax instead. Foreign keys are switched on here (<code>PRAGMA foreign_keys = ON</code>).</div>
      </aside>
    </div></section>`;
  const ta = $('#pg-sql'), status = $('#pg-status');
  const drawSchema = () => {
    $('#pg-schema').innerHTML = pgSchema().map(t => `<details class="pg-table"><summary><b>${esc(t.name)}</b> <small>${t.rows} rows</small></summary>
      <ul>${t.cols.map(c => `<li>${c.pk ? '🔑 ' : ''}<code>${esc(c.name)}</code> <small>${esc(c.type)}</small></li>`).join('')}</ul>
      <button class="ghost" data-q="SELECT * FROM ${esc(t.name)};">SELECT * FROM ${esc(t.name)}</button></details>`).join('');
    $('#pg-schema').querySelectorAll('[data-q]').forEach(b => b.onclick = () => { ta.value = b.dataset.q; run(); });
  };
  const run = () => {
    if (!PG.db) return;
    const t0 = performance.now();
    const out = pgRun(ta.value);
    $('#pg-out').innerHTML = out.map(r => r.err ? `<div class="pg-err">❌ ${esc(r.err)}</div>`
      : r.msg ? `<div class="pg-msg">${esc(r.msg)}</div>`
      : `<div class="tbl-wrap"><table class="tbl pg-res"><tr>${r.cols.map(c => `<th>${esc(c)}</th>`).join('')}</tr>${r.rows.map(row => `<tr>${row.map(v => `<td>${pgCell(v)}</td>`).join('')}</tr>`).join('')}</table><p class="blk__cap">${r.rows.length} row${r.rows.length === 1 ? '' : 's'}</p></div>`).join('');
    status.textContent = `Ran in ${Math.round(performance.now() - t0)} ms`;
    drawSchema();
  };
  ta.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); run(); } });
  $('[data-pg=run]').onclick = run;
  $('[data-pg=reset]').onclick = () => { if (PG.SQL) { pgReset(); status.textContent = 'Database reset to the sample tables.'; drawSchema(); $('#pg-out').innerHTML = ''; } };
  $('[data-pg=examples]').onchange = e => { const q = SAMPLE_QUERIES[+e.target.value]; if (q) { ta.value = q[1]; run(); } e.target.value = ''; };
  try {
    await pgLoad();
    status.textContent = 'SQLite ready.';
    drawSchema();
    if (initialSql) run();
  } catch (e) {
    console.warn(e);
    status.textContent = '⚠️ Could not load SQLite (sql.js) from the internet. Check your connection and reload.';
  }
}
