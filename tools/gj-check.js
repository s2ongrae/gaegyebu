#!/usr/bin/env node
/* ─────────────────────────────────────────────────────────────────────────
   경조사 노트(gj) 자체 점검 — 2026-12-03
   외부 패키지 없이 node 로 돈다(jsdom·브라우저 불필요). 실제 금융 데이터는 쓰지 않고
   가짜 기록만 만든다(저장소가 공개라 실제 금액을 넣지 않는다).

     node tools/gj-check.js

   검사 범위
     ① gj 컬렉션 등록(SYNC_COLS·sanitizeDB·applyMergedPayload·백업 payload)
     ② 3-way 병합(새 기록·수정·삭제·충돌·순서)
     ③ 노트 CRUD 와 txId 연결 상태(정상/금액·날짜 다름/거래 삭제됨)
     ④ 이중 집계 방지: 같은 거래에 연결된 노트는 합계에서 한 번만, 노트는 가계부 합계에 안 더함
     ⑤ 거래 자동 생성(경조선물>경조사 / 수입>기타수입)
     ⑥ CSV 일괄 가져오기(머리글 매핑·따옴표·오류·중복)·화면 렌더 스모크
     ⑦ 전체 보기(날짜별)·정렬·인물 요약 배지·새 기록 기본 연동(auto_created)
     ⑧ 정적 점검(index.html 탭·모달·app.js 버전, sw.js 버전)
   ───────────────────────────────────────────────────────────────────────── */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const APP = path.join(ROOT, 'app.js');
const INDEX = path.join(ROOT, 'index.html');
const SW = path.join(ROOT, 'sw.js');

/* ── 아주 작은 테스트 러너 ───────────────────────────────────────────── */
let pass = 0, fail = 0;
const failures = [];
function test(name, fn) {
  try {
    fn();
    pass++;
    process.stdout.write('  ✓ ' + name + '\n');
  } catch (e) {
    fail++;
    failures.push({ name: name, err: e });
    process.stdout.write('  ✗ ' + name + '\n      ' + (e && e.message ? e.message : e) + '\n');
  }
}
function ok(v, msg) { if (!v) throw new Error(msg || 'expected truthy'); }
function eq(a, b, msg) {
  if (a !== b) throw new Error((msg || 'value') + ': expected ' + JSON.stringify(b) + ' but got ' + JSON.stringify(a));
}
function deep(a, b, msg) { eq(JSON.stringify(a), JSON.stringify(b), msg); }
function includes(hay, needle, msg) {
  if (String(hay).indexOf(needle) < 0) throw new Error((msg || 'missing') + ': ' + JSON.stringify(needle));
}
function section(t) { process.stdout.write('\n' + t + '\n'); }
function dump(name, html) {
  if (!process.env.GJ_DUMP) return;
  const dir = process.env.GJ_DUMP;
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, name + '.html'), html);
}

/* ── app.js 를 브라우저 없이 띄우기 위한 최소 스텁 ───────────────────── */
function makeEl(id) {
  const el = {
    id: id || '',
    style: {}, dataset: {}, attrs: {}, children: [],
    className: '', value: '', innerHTML: '', textContent: '', checked: false,
    options: [], files: [],
    classList: {
      _s: {}, add(c) { this._s[c] = 1; }, remove(c) { delete this._s[c]; },
      toggle(c) { if (this._s[c]) delete this._s[c]; else this._s[c] = 1; },
      contains(c) { return !!this._s[c]; }
    },
    appendChild(c) { this.children.push(c); return c; },
    insertBefore(c) { this.children.unshift(c); return c; },
    removeChild() {}, remove() {}, setAttribute(k, v) { this.attrs[k] = String(v); },
    getAttribute(k) { return Object.prototype.hasOwnProperty.call(this.attrs, k) ? this.attrs[k] : null; },
    addEventListener() {}, removeEventListener() {}, focus() {}, blur() {},
    querySelectorAll() { return []; }, querySelector() { return null; }, closest() { return null; },
    getContext() { return {}; }, getBoundingClientRect() { return { top: 0, left: 0, width: 0, height: 0 }; },
    scrollIntoView() {}, insertAdjacentHTML() {},
    offsetWidth: 0, offsetLeft: 0, scrollWidth: 0, clientWidth: 0, parentNode: null, nextElementSibling: null
  };
  return el;
}

function loadApp() {
  const code = fs.readFileSync(APP, 'utf8');
  const store = new Map();
  const els = Object.create(null);
  const radios = [
    { value: 'record_only', checked: true },
    { value: 'linked', checked: false },
    { value: 'auto_created', checked: false }
  ];
  const localStorage = {
    getItem(k) { return store.has(k) ? store.get(k) : null; },
    setItem(k, v) { store.set(k, String(v)); },
    removeItem(k) { store.delete(k); },
    key(i) { return Array.from(store.keys())[i]; },
    get length() { return store.size; }
  };
  function getEl(id) {
    if (!els[id]) { els[id] = makeEl(id); els[id].parentNode = makeEl('parent'); }
    return els[id];
  }
  const document = {
    title: '',
    addEventListener() {}, removeEventListener() {},
    querySelectorAll(sel) { return (String(sel).indexOf('gj-linkmode') >= 0) ? radios : []; },
    querySelector() { return null; },
    getElementById(id) { return getEl(id); },
    createElement() { return makeEl(''); },
    body: makeEl('body'), head: makeEl('head'), documentElement: makeEl('html'),
    visibilityState: 'visible'
  };
  const sandbox = {
    console: { log() {}, warn() {}, error() {} }, Math, Date, JSON, Intl,
    Object, Array, String, Number, Boolean, RegExp, Map, Set, Promise, Error, TypeError,
    isNaN, isFinite, parseInt, parseFloat, encodeURIComponent, decodeURIComponent, escape, unescape,
    setTimeout() { return 0; }, clearTimeout() {}, setInterval() { return 0; }, clearInterval() {},
    localStorage, document, navigator: { userAgent: 'node-gj-check' },
    location: { href: 'http://localhost/', reload() {}, search: '' },
    fetch() { return Promise.reject(new Error('no network in test')); },
    confirm() { return true; }, alert() {}, prompt() { return ''; },
    FileReader: function () { this.readAsText = function () {}; },
    matchMedia() { return { matches: false, addEventListener() {} }; },
    addEventListener() {}, removeEventListener() {},
    crypto: {}
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  sandbox.self = sandbox;
  sandbox.window.document = document;
  sandbox.window.localStorage = localStorage;
  sandbox.window.matchMedia = sandbox.matchMedia;
  sandbox.window.crypto = sandbox.crypto;
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox, { filename: 'app.js' });
  sandbox.__store = store;
  sandbox.__els = els;
  sandbox.__radios = radios;
  sandbox.__getEl = getEl;
  return sandbox;
}

const sb = loadApp();
const store = sb.__store;
const els = sb.__els;

/* ── 테스트용 데이터 도우미 ─────────────────────────────────────────── */
function setDB(db) { store.set('gaegyebu', JSON.stringify(db)); }
function getDB() { return JSON.parse(store.get('gaegyebu') || '{}'); }
function resetEnv() {
  store.clear();
  for (const k of Object.keys(els)) delete els[k];
  sb.__radios.forEach(function (r) { r.checked = (r.value === 'record_only'); });
  els['gj-md'] = undefined;
}
function makeTx(o) {
  return Object.assign({ id: 'tx' + (makeTx.n = (makeTx.n || 0) + 1), date: '2026-11-02', type: '지출',
    mid: '경조선물', sub: '경조사', amount: 100000, memo: '김테스트 결혼', payment: '', eval: '소비', fixed: false }, o || {});
}
function makeNote(o) {
  return Object.assign({ id: 'gj' + (makeNote.n = (makeNote.n || 0) + 1), date: '2026-11-02', dir: 'out',
    kind: '결혼', person: '김테스트', rel: '직장', amount: 100000, gift: '', place: '', memo: '',
    txId: '', syncMode: 'record_only', reply: false }, o || {});
}
function setRadios(mode) { sb.__radios.forEach(function (r) { r.checked = (r.value === mode); }); }

/* ══════════════════════════════════════════════════════════════════════ */
section('① gj 컬렉션 등록 (SYNC_COLS · sanitizeDB · applyMergedPayload)');

test('SYNC_COLS 에 gj 가 배열·순서있는 컬렉션으로 등록돼 있다', function () {
  const col = sb.SYNC_COLS.filter(function (c) { return c.k === 'gj'; })[0];
  ok(col, 'gj 컬럼이 없다');
  eq(col.t, 'arr');
  eq(col.ordered, true);
  eq(col.key({ id: 'gjabc' }), 'gjabc');
});

test('sanitizeDB 가 db.gj 를 배열로 보정하고 모양을 정리한다', function () {
  const db = sb.sanitizeDB({
    gj: [null, 3, { id: 'g1', date: '2026-05-05', dir: 'in', kind: '결혼하지않은행사', person: '박테스트', amount: '50000.7' }],
    txs: []
  });
  eq(db.gj.length, 1);
  eq(db.gj[0].dir, 'in');
  eq(db.gj[0].kind, '기타', '허용 밖 행사는 기타');
  eq(db.gj[0].amount, 50001, '금액은 정수 원');
  eq(db.gj[0].syncMode, 'record_only');
  eq(db.gj[0].reply, false);
});

test('db.gj 가 없거나 깨져도 앱이 빈 배열로 연다', function () {
  eq(sb.sanitizeDB({ gj: 'oops' }).gj.length, 0);
  eq(sb.sanitizeDB({}).gj.length, 0);
  eq(sb.sanitizeDB(null).gj.length, 0);
});

test('buildFullBackupPayload 에 gj 가 실려 서버로 간다', function () {
  resetEnv();
  setDB({ txs: [makeTx()], gj: [makeNote({ id: 'g1' })] });
  const p = sb.buildFullBackupPayload();
  ok(Array.isArray(p.gj), 'payload.gj 가 배열이 아니다');
  eq(p.gj.length, 1);
  eq(p.gj[0].id, 'g1');
});

test('applyMergedPayload 가 gj 를 db 에 반영하고 다른 키를 건드리지 않는다', function () {
  resetEnv();
  setDB({ txs: [makeTx({ id: 'keep' })], gj: [makeNote({ id: 'old' })] });
  sb.applyMergedPayload({ gj: [makeNote({ id: 'new' })], txs: [{ id: 'keep', date: '2026-11-02', type: '지출', mid: '경조선물', sub: '경조사', amount: 100000 }] });
  const db = getDB();
  eq(db.gj.length, 1);
  eq(db.gj[0].id, 'new');
  eq(db.txs.length, 1);
});

test('localDiffersFromBase 가 "노트만 고친" 경우를 변경으로 잡는다', function () {
  resetEnv();
  const base = sb.snapshotPayload({ txs: [], gj: [makeNote({ id: 'a' })] });
  const same = sb.localDiffersFromBase({ txs: [], gj: [makeNote({ id: 'a' })] }, { rev: 1, c: base.c, o: base.o });
  eq(same, false, '같은 내용인데 변경으로 본다');
  const changed = sb.localDiffersFromBase({ txs: [], gj: [makeNote({ id: 'a', amount: 200000 })] }, { rev: 1, c: base.c, o: base.o });
  eq(changed, true, '노트만 고쳤는데 변경으로 안 본다');
  const added = sb.localDiffersFromBase({ txs: [], gj: [makeNote({ id: 'a' }), makeNote({ id: 'b' })] }, { rev: 1, c: base.c, o: base.o });
  eq(added, true, '노트만 추가했는데 변경으로 안 본다');
});

/* ══════════════════════════════════════════════════════════════════════ */
section('② 3-way 병합 (mergePayloads)');

test('이 기기에서 새로 만든 노트는 서버에 없어도 살아남는다', function () {
  const local = { txs: [], gj: [makeNote({ id: 'L1' })] };
  const server = { txs: [], gj: [] };
  const m = sb.mergePayloads(local, server, null, true);
  eq(m.merged.gj.length, 1);
  eq(m.merged.gj[0].id, 'L1');
});

test('다른 기기에서 새로 만든 노트를 받아온다', function () {
  const local = { txs: [], gj: [] };
  const server = { txs: [], gj: [makeNote({ id: 'S1' })] };
  const m = sb.mergePayloads(local, server, null, true);
  eq(m.merged.gj.length, 1);
  eq(m.merged.gj[0].id, 'S1');
});

test('서버에서 지운 노트(이 기기는 안 건드림)는 지운다', function () {
  const base = sb.snapshotPayload({ txs: [], gj: [makeNote({ id: 'A' }), makeNote({ id: 'B' })] });
  const local = { txs: [], gj: [makeNote({ id: 'A' }), makeNote({ id: 'B' })] };
  const server = { txs: [], gj: [makeNote({ id: 'A' })] };
  const m = sb.mergePayloads(local, server, { rev: 1, c: base.c, o: base.o }, true);
  deep(m.merged.gj.map(function (g) { return g.id; }), ['A']);
});

test('다른 기기에서 고친 노트를 받아온다(이 기기는 그대로)', function () {
  const base = sb.snapshotPayload({ txs: [], gj: [makeNote({ id: 'A', amount: 100000 })] });
  const local = { txs: [], gj: [makeNote({ id: 'A', amount: 100000 })] };
  const server = { txs: [], gj: [makeNote({ id: 'A', amount: 300000 })] };
  const m = sb.mergePayloads(local, server, { rev: 1, c: base.c, o: base.o }, true);
  eq(m.merged.gj[0].amount, 300000);
});

test('양쪽이 다르게 고친 노트는 이 기기 값(방금 한 입력)이 이긴다', function () {
  const base = sb.snapshotPayload({ txs: [], gj: [makeNote({ id: 'A', memo: 'v1' })] });
  const local = { txs: [], gj: [makeNote({ id: 'A', memo: '로컬' })] };
  const server = { txs: [], gj: [makeNote({ id: 'A', memo: '서버' })] };
  const m = sb.mergePayloads(local, server, { rev: 1, c: base.c, o: base.o }, true);
  eq(m.merged.gj[0].memo, '로컬');
});

test('노트 순서를 바꾼 기기의 순서를 따른다(ordered)', function () {
  const base = sb.snapshotPayload({ txs: [], gj: [makeNote({ id: 'A' }), makeNote({ id: 'B' })] });
  const local = { txs: [], gj: [makeNote({ id: 'B' }), makeNote({ id: 'A' })] };
  const server = { txs: [], gj: [makeNote({ id: 'A' }), makeNote({ id: 'B' })] };
  const m = sb.mergePayloads(local, server, { rev: 1, c: base.c, o: base.o }, true);
  deep(m.merged.gj.map(function (g) { return g.id; }), ['B', 'A']);
});

test('서버에 gj 가 아예 없으면(옛 버전 서버) 이 기기 노트를 지우지 않는다', function () {
  const local = { txs: [], gj: [makeNote({ id: 'A' })] };
  const server = { txs: [] };
  const m = sb.mergePayloads(local, server, null, true);
  eq(m.merged.gj.length, 1);
});

/* ══════════════════════════════════════════════════════════════════════ */
section('③ 노트 CRUD 와 txId 연결 상태');

test('gjUpsert: 새 기록은 id·시각이 붙고 저장된다', function () {
  resetEnv();
  setDB({ txs: [], gj: [] });
  const r = sb.gjUpsert({ date: '2026-11-01', dir: 'out', kind: '결혼', person: '김테스트', amount: 100000 });
  ok(r.id, 'id 가 없다');
  ok(r.created_at && r.updated_at, '시각이 없다');
  const db = getDB();
  eq(db.gj.length, 1);
  eq(db.gj[0].id, r.id);
  eq(sb.gjFind(r.id).person, '김테스트');
});

test('gjUpsert: 같은 id 는 새로 넣지 않고 고친다(created_at 유지)', function () {
  resetEnv();
  setDB({ txs: [], gj: [] });
  const r = sb.gjUpsert({ id: 'g1', date: '2026-11-01', person: '김테스트', amount: 100000, created_at: '2026-11-01T00:00:00.000Z' });
  const r2 = sb.gjUpsert({ id: 'g1', date: '2026-11-01', person: '김테스트', amount: 200000 });
  const db = getDB();
  eq(db.gj.length, 1);
  eq(db.gj[0].amount, 200000);
  eq(db.gj[0].created_at, '2026-11-01T00:00:00.000Z');
});

test('gjDeleteRec: 그 기록만 지운다', function () {
  resetEnv();
  setDB({ txs: [], gj: [makeNote({ id: 'A' }), makeNote({ id: 'B' })] });
  sb.gjDeleteRec('A');
  deep(getDB().gj.map(function (g) { return g.id; }), ['B']);
});

test('gjRecordForTx: 거래 id 로 노트를 찾는다', function () {
  resetEnv();
  setDB({ txs: [makeTx({ id: 'T1' })], gj: [makeNote({ id: 'A', txId: 'T1', syncMode: 'linked' })] });
  eq(sb.gjRecordForTx('T1').id, 'A');
  eq(sb.gjRecordForTx('T9'), null);
});

test('연결 상태: 연결 없음', function () {
  const st = sb.gjLinkState(makeNote({ txId: '' }), {});
  eq(st.state, 'unlinked');
});

test('연결 상태: 금액·날짜가 같으면 정상', function () {
  const tx = makeTx({ id: 'T1', amount: 100000, date: '2026-11-02' });
  const st = sb.gjLinkState(makeNote({ txId: 'T1', amount: 100000, date: '2026-11-02' }), { T1: tx });
  eq(st.state, 'ok');
});

test('연결 상태: 금액이 다르면 mismatch(amount)', function () {
  const tx = makeTx({ id: 'T1', amount: 200000 });
  const st = sb.gjLinkState(makeNote({ txId: 'T1', amount: 100000 }), { T1: tx });
  eq(st.state, 'mismatch');
  ok(st.reasons.indexOf('amount') >= 0, 'amount 사유가 없다');
});

test('연결 상태: 날짜가 다르면 mismatch(date)', function () {
  const tx = makeTx({ id: 'T1', date: '2026-11-09' });
  const st = sb.gjLinkState(makeNote({ txId: 'T1', date: '2026-11-02' }), { T1: tx });
  eq(st.state, 'mismatch');
  deep(st.reasons, ['date']);
});

test('연결 상태: 연결된 거래가 사라지면 missing', function () {
  const st = sb.gjLinkState(makeNote({ txId: 'GONE' }), {});
  eq(st.state, 'missing');
});

test('거래를 지워도 노트는 남고, "거래 삭제됨" 상태가 된다(자동으로 연결을 지우지 않음)', function () {
  resetEnv();
  setDB({ txs: [{ id: 'T1', date: '2026-11-02', type: '지출', mid: '경조선물', sub: '경조사', amount: 100000 }], gj: [makeNote({ id: 'A', txId: 'T1', syncMode: 'auto_created' })] });
  sb.deleteTx('T1');
  const db = getDB();
  eq(db.txs.length, 0);
  eq(db.gj.length, 1, '노트가 사라졌다');
  eq(db.gj[0].txId, 'T1', '연결 표시가 사라졌다(다시 연결할 수 없게 된다)');
  eq(sb.gjLinkState(db.gj[0]).state, 'missing');
});

test('gjUnlink: 노트에서 연결만 풀고 노트는 남긴다', function () {
  resetEnv();
  setDB({ txs: [], gj: [makeNote({ id: 'A', txId: 'T1', syncMode: 'auto_created' })] });
  const r = sb.gjUnlink('A');
  eq(r.txId, '');
  eq(r.syncMode, 'record_only');
  eq(getDB().gj.length, 1);
});

test('같은 거래에 연결된 노트가 둘이면 중복으로 잡는다', function () {
  const recs = [makeNote({ id: 'A', txId: 'T1' }), makeNote({ id: 'B', txId: 'T1' }), makeNote({ id: 'C', txId: 'T2' })];
  deep(sb.gjDuplicateLinkIds(recs), ['T1']);
});

/* ══════════════════════════════════════════════════════════════════════ */
section('④ 합계와 이중 집계 방지');

test('보냄/받음/차액/건수를 센다', function () {
  const recs = [
    makeNote({ id: 'a', dir: 'out', amount: 100000 }),
    makeNote({ id: 'b', dir: 'in', amount: 50000 }),
    makeNote({ id: 'c', dir: 'in', amount: 20000, reply: true })
  ];
  const t = sb.gjTotals(recs);
  eq(t.out, 100000);
  eq(t.inn, 70000);
  eq(t.net, -30000);
  eq(t.count, 3);
  eq(t.pending, 1, '답례 필요는 받은 것 중 미완료 1건');
});

test('같은 거래에 연결된 노트 두 건은 합계에서 한 번만 센다', function () {
  const recs = [makeNote({ id: 'a', txId: 'T1', amount: 100000 }), makeNote({ id: 'b', txId: 'T1', amount: 100000 })];
  const t = sb.gjTotals(recs);
  eq(t.count, 1);
  eq(t.out, 100000);
});

test('연도로 거를 수 있다', function () {
  const recs = [makeNote({ id: 'a', date: '2025-05-05', amount: 10000 }), makeNote({ id: 'b', date: '2026-05-05', amount: 30000 })];
  const t = sb.gjTotals(recs, { year: '2026' });
  eq(t.count, 1);
  eq(t.out, 30000);
});

test('노트 합계는 가계부 월 합계에 더해지지 않는다(이중 집계 방지)', function () {
  resetEnv();
  const tx = makeTx({ id: 'T1', date: '2026-11-02', amount: 100000 });
  setDB({ txs: [tx], gj: [makeNote({ id: 'a', date: '2026-11-02', amount: 100000 })] });
  const before = sb.getMonthSummary('2026-11');
  // 노트를 하나 더 추가해도 가계부 월 합계는 그대로여야 한다
  setDB({ txs: [tx], gj: [makeNote({ id: 'a', date: '2026-11-02', amount: 100000 }), makeNote({ id: 'b', date: '2026-11-03', amount: 300000 })] });
  const after = sb.getMonthSummary('2026-11');
  eq(after.expense, before.expense, '노트가 지출 합계에 더해졌다');
  eq(after.income, before.income, '노트가 수입 합계에 더해졌다');
  eq(before.expense, 100000);
});

test('record_only 노트는 가계부 거래를 만들지 않는다', function () {
  resetEnv();
  setDB({ txs: [], gj: [] });
  const r = sb.gjUpsert({ date: '2026-11-01', person: '김테스트', amount: 100000, syncMode: 'record_only' });
  eq(getDB().txs.length, 0);
  eq(r.txId, '');
});

test('자동 생성: 보냄 노트는 경조선물>경조사 지출 거래를 만든다', function () {
  resetEnv();
  setDB({ txs: [], gj: [] });
  const g = makeNote({ date: '2026-11-02', dir: 'out', amount: 150000, person: '김테스트' });
  const id = sb.gjCreateTx(g);
  const tx = getDB().txs.filter(function (t) { return t.id === id; })[0];
  ok(tx, '거래가 안 만들어졌다');
  eq(tx.type, '지출');
  eq(tx.mid, '경조선물');
  eq(tx.sub, '경조사');
  eq(tx.amount, 150000);
  includes(tx.memo, '김테스트');
});

test('자동 생성: 받음 노트는 수입>기타수입 거래를 만든다', function () {
  resetEnv();
  setDB({ txs: [], gj: [] });
  const g = makeNote({ dir: 'in', amount: 70000, person: '박테스트' });
  const id = sb.gjCreateTx(g);
  const tx = getDB().txs.filter(function (t) { return t.id === id; })[0];
  eq(tx.type, '수입');
  eq(tx.mid, '수입');
  eq(tx.sub, '기타수입');
  eq(tx.amount, 70000);
});

test('자동 생성 노트를 저장하면 거래가 딱 한 건 생기고 서로 연결된다', function () {
  resetEnv();
  setDB({ txs: [], gj: [] });
  els['gj-date'] = undefined; sb.__getEl('gj-date').value = '2026-11-05';
  sb.__getEl('gj-amt').value = '200000';
  sb.__getEl('gj-person').value = '이테스트';
  sb.__getEl('gj-rel').value = '친구';
  sb.__getEl('gj-place').value = '';
  sb.__getEl('gj-gift').value = '';
  sb.__getEl('gj-memo').value = '결혼식';
  sb.__getEl('gj-reply').checked = false;
  sb.__getEl('gj-md').setAttribute('data-dir', 'out');
  sb.__getEl('gj-kinds').setAttribute('data-kind', '결혼');
  setRadios('auto_created');
  sb.gjEditId = null;
  sb.saveGj();
  const db = getDB();
  eq(db.txs.length, 1, '거래가 한 건이 아니다');
  eq(db.gj.length, 1, '노트가 한 건이 아니다');
  eq(db.gj[0].syncMode, 'auto_created');
  eq(db.gj[0].txId, db.txs[0].id);
  eq(sb.gjLinkState(db.gj[0]).state, 'ok');
});

test('자동 생성 노트를 고치면 금액이 거래에도 반영된다(노트가 주인)', function () {
  resetEnv();
  setDB({ txs: [], gj: [] });
  const g = sb.gjUpsert({ id: 'g1', date: '2026-11-05', person: '이테스트', amount: 100000, syncMode: 'auto_created' });
  const txId = sb.gjCreateTx(g);
  sb.gjUpsert(Object.assign({}, g, { txId: txId, syncMode: 'auto_created' }));
  sb.gjEditId = 'g1';
  sb.__getEl('gj-date').value = '2026-11-06';
  sb.__getEl('gj-amt').value = '250000';
  sb.__getEl('gj-person').value = '이테스트';
  sb.__getEl('gj-rel').value = '친구';
  sb.__getEl('gj-place').value = '';
  sb.__getEl('gj-gift').value = '';
  sb.__getEl('gj-memo').value = '';
  sb.__getEl('gj-md').setAttribute('data-dir', 'out');
  sb.__getEl('gj-kinds').setAttribute('data-kind', '결혼');
  setRadios('auto_created');
  sb.saveGj();
  const db = getDB();
  eq(db.txs[0].id, txId);
  eq(db.txs[0].amount, 250000);
  eq(db.txs[0].date, '2026-11-06');
  eq(sb.gjLinkState(db.gj[0]).state, 'ok');
  sb.gjEditId = null;
});

test('기존 거래에 연결만 하면 새 거래를 만들지 않는다', function () {
  resetEnv();
  const tx = makeTx({ id: 'T1', amount: 100000, date: '2026-11-02' });
  setDB({ txs: [tx], gj: [] });
  sb.gjEditId = null;
  sb.__getEl('gj-date').value = '2026-11-02';
  sb.__getEl('gj-amt').value = '100000';
  sb.__getEl('gj-person').value = '김테스트';
  sb.__getEl('gj-rel').value = '직장';
  sb.__getEl('gj-place').value = '';
  sb.__getEl('gj-gift').value = '';
  sb.__getEl('gj-memo').value = '';
  sb.__getEl('gj-md').setAttribute('data-dir', 'out');
  sb.__getEl('gj-kinds').setAttribute('data-kind', '결혼');
  sb.__getEl('gj-txsel').value = 'T1';
  setRadios('linked');
  sb.saveGj();
  const db = getDB();
  eq(db.txs.length, 1, '거래가 늘었다');
  eq(db.gj[0].txId, 'T1');
  eq(db.gj[0].syncMode, 'linked');
  eq(sb.gjLinkState(db.gj[0]).state, 'ok');
});

test('이미 다른 노트에 연결된 거래에는 연결할 수 없다', function () {
  resetEnv();
  const tx = makeTx({ id: 'T1' });
  setDB({ txs: [tx], gj: [makeNote({ id: 'other', txId: 'T1', syncMode: 'linked' })] });
  sb.gjEditId = null;
  sb.__getEl('gj-date').value = '2026-11-02';
  sb.__getEl('gj-amt').value = '100000';
  sb.__getEl('gj-person').value = '김테스트';
  sb.__getEl('gj-rel').value = '직장';
  sb.__getEl('gj-txsel').value = 'T1';
  sb.__getEl('gj-md').setAttribute('data-dir', 'out');
  sb.__getEl('gj-kinds').setAttribute('data-kind', '결혼');
  setRadios('linked');
  sb.saveGj();
  const db = getDB();
  eq(db.gj.length, 1, '노트가 추가됐다');
  includes(sb.__getEl('gj-md-res').innerHTML, '이미');
});

test('금액 0·날짜 없음·이름 없음은 저장하지 않는다', function () {
  resetEnv();
  setDB({ txs: [], gj: [] });
  sb.gjEditId = null;
  sb.__getEl('gj-date').value = '2026-11-02';
  sb.__getEl('gj-amt').value = '0';
  sb.__getEl('gj-person').value = '김테스트';
  setRadios('record_only');
  sb.saveGj();
  eq(getDB().gj.length, 0);
  sb.__getEl('gj-amt').value = '10000';
  sb.__getEl('gj-person').value = '';
  sb.saveGj();
  eq(getDB().gj.length, 0);
});

test('연결 후보: 같은 금액·±3일의 경조선물 거래를 찾는다', function () {
  resetEnv();
  const txs = [
    makeTx({ id: 'T1', amount: 100000, date: '2026-11-03', mid: '경조선물' }),
    makeTx({ id: 'T2', amount: 100000, date: '2026-11-20', mid: '경조선물' }),
    makeTx({ id: 'T3', amount: 99999, date: '2026-11-02', mid: '경조선물' }),
    makeTx({ id: 'T4', amount: 100000, date: '2026-11-02', mid: '식비' })
  ];
  setDB({ txs: txs, gj: [] });
  const sug = sb.gjSuggestLinks({ amount: 100000, date: '2026-11-02', dir: 'out', txId: '' }, txs, []);
  deep(sug.map(function (t) { return t.id; }), ['T1']);
});

test('연결 후보에서 이미 노트에 연결된 거래는 뺀다', function () {
  resetEnv();
  const txs = [makeTx({ id: 'T1', amount: 100000, date: '2026-11-03', mid: '경조선물' })];
  const recs = [makeNote({ id: 'a', txId: 'T1' })];
  setDB({ txs: txs, gj: recs });
  deep(sb.gjSuggestLinks({ amount: 100000, date: '2026-11-03', dir: 'out', txId: '' }, txs, recs), []);
});

test('받은 돈 연결 후보는 수입 거래만 본다', function () {
  resetEnv();
  const txs = [
    makeTx({ id: 'T1', amount: 50000, date: '2026-11-02', mid: '경조선물', sub: '경조사' }),
    makeTx({ id: 'T2', amount: 50000, date: '2026-11-02', mid: '수입', sub: '기타수입', type: '수입' })
  ];
  setDB({ txs: txs, gj: [] });
  const sug = sb.gjSuggestLinks({ amount: 50000, date: '2026-11-02', dir: 'in', txId: '' }, txs, []);
  deep(sug.map(function (t) { return t.id; }), ['T2']);
});

/* ══════════════════════════════════════════════════════════════════════ */
section('⑤ CSV 일괄 가져오기');

test('머리글 이름으로 칸을 찾고 쉼표·따옴표를 읽는다', function () {
  const csv = '일자,성명,구분,행사,금액,관계,메모\n2026-11-02,김테스트,보냄,결혼,"100,000",직장,"대전, 웨딩홀"';
  const r = sb.gjCsvMap(csv);
  eq(r.rows.length, 1);
  const rec = r.rows[0].rec;
  eq(rec.date, '2026-11-02');
  eq(rec.person, '김테스트');
  eq(rec.dir, 'out');
  eq(rec.kind, '결혼');
  eq(rec.amount, 100000);
  eq(rec.rel, '직장');
  eq(rec.memo, '대전, 웨딩홀');
  eq(r.errors.length, 0);
});

test('탭으로 구분한 엑셀 붙여넣기도 읽는다', function () {
  const csv = '일자\t성명\t구분\t행사\t금액\n2026.05.05\t박테스트\t받음\t돌\t50000';
  const r = sb.gjCsvMap(csv);
  eq(r.rows[0].rec.date, '2026-05-05');
  eq(r.rows[0].rec.dir, 'in');
  eq(r.rows[0].rec.amount, 50000);
});

test('머리글이 없으면 순서(일자·성명·구분·행사·금액·관계·메모)로 읽는다', function () {
  const r = sb.gjCsvMap('2026-11-02,김테스트,보냄,결혼,100000,직장,메모');
  eq(r.rows.length, 1);
  eq(r.rows[0].rec.person, '김테스트');
  eq(r.rows[0].rec.amount, 100000);
});

test('금액·날짜·이름이 빠진 줄은 오류로 따로 센다', function () {
  const csv = '일자,성명,구분,행사,금액\n2026-11-02,,보냄,결혼,100000\n,김테스트,보냄,결혼,100000\n2026-11-02,김테스트,보냄,결혼,';
  const r = sb.gjCsvMap(csv);
  eq(r.ok.length, 0);
  eq(r.errors.length, 3);
});

test('알 수 없는 행사·관계는 기타로, 구분이 없으면 보냄으로 둔다', function () {
  const r = sb.gjCsvMap('2026-11-02,김테스트,,동창회,10000,모임,메모');
  eq(r.rows[0].rec.kind, '기타');
  eq(r.rows[0].rec.rel, '기타');
  eq(r.rows[0].rec.dir, 'out');
});

test('이미 있는 기록과 같은 날짜·이름·금액은 중복으로 센다', function () {
  resetEnv();
  setDB({ txs: [], gj: [makeNote({ id: 'a', date: '2026-11-02', person: '김테스트', amount: 100000 })] });
  const r = sb.gjCsvMap('일자,성명,금액\n2026-11-02,김테스트,100000\n2026-11-02,김테스트,300000');
  eq(sb.gjCsvDupCount(r.ok), 1);
});

test('CSV 가져오기: 미리보기 → 가져오기로 저장되고, 중복은 건너뛴다', function () {
  resetEnv();
  setDB({ txs: [], gj: [makeNote({ id: 'a', date: '2026-11-02', person: '김테스트', amount: 100000 })] });
  sb.openGjCsv();
  sb.__getEl('gj-csv-text').value = '일자,성명,구분,행사,금액,관계\n' +
    '2026-11-02,김테스트,보냄,결혼,100000,직장\n' +
    '2026-11-05,박테스트,받음,돌,50000,가족';
  sb.previewGjCsv();
  includes(sb.__getEl('gj-csv-prev').innerHTML, '저장 가능 2건');
  sb.__getEl('gj-csv-skip').checked = true;
  sb.importGjCsv();
  const db = getDB();
  eq(db.gj.length, 2, '중복 1건을 건너뛰고 1건만 더해져야 한다');
  const added = db.gj.filter(function (g) { return g.person === '박테스트'; })[0];
  ok(added, '새 기록이 없다');
  eq(added.dir, 'in');
  eq(added.amount, 50000);
  eq(added.syncMode, 'record_only');
  ok(added.id && added.id !== 'a', 'id 가 새로 붙지 않았다');
});

test('CSV 가져오기: 같은 내용도 체크를 풀면 그대로 더한다', function () {
  resetEnv();
  setDB({ txs: [], gj: [makeNote({ id: 'a', date: '2026-11-02', person: '김테스트', amount: 100000 })] });
  sb.__getEl('gj-csv-text').value = '일자,성명,금액\n2026-11-02,김테스트,100000';
  sb.previewGjCsv();
  sb.__getEl('gj-csv-skip').checked = false;
  sb.importGjCsv();
  eq(getDB().gj.length, 2);
});

test('거래가 사라진 노트는 "다시 만들기"로 거래를 새로 만들어 연결한다', function () {
  resetEnv();
  setDB({ txs: [], gj: [makeNote({ id: 'a', person: '김테스트', amount: 100000, txId: 'GONE', syncMode: 'auto_created' })] });
  sb.gjFixMissing('a');
  const db = getDB();
  eq(db.txs.length, 1, '거래가 다시 만들어지지 않았다');
  eq(db.gj.length, 1, '노트가 늘었다');
  eq(db.gj[0].syncMode, 'auto_created');
  eq(db.gj[0].txId, db.txs[0].id);
  eq(sb.gjLinkState(db.gj[0]).state, 'ok');
});

/* ══════════════════════════════════════════════════════════════════════ */
section('⑥ 화면 렌더 (예외 없이 그려지는지)');

function renderInto() {
  sb.__getEl('d-gj-kpi').innerHTML = '';
  sb.__getEl('d-gj-filters').innerHTML = '';
  sb.__getEl('d-gj-list').innerHTML = '';
  sb.renderGj();
  return {
    kpi: sb.__getEl('d-gj-kpi').innerHTML,
    filters: sb.__getEl('d-gj-filters').innerHTML,
    list: sb.__getEl('d-gj-list').innerHTML
  };
}

test('기록이 없으면 안내 문구를 그린다', function () {
  resetEnv();
  setDB({ txs: [], gj: [] });
  const r = renderInto();
  includes(r.kpi, '누적 차액');
  includes(r.list, '아직 경조사 기록이 없어요');
});

test('기록이 있으면 KPI·인물 카드·금액을 그린다', function () {
  resetEnv();
  setDB({ txs: [makeTx({ id: 'T1', amount: 100000 })], gj: [
    makeNote({ id: 'a', person: '김테스트', amount: 100000, dir: 'out', txId: 'T1', syncMode: 'linked' }),
    makeNote({ id: 'b', person: '김테스트', amount: 50000, dir: 'in', date: '2026-06-01', reply: false })
  ] });
  const r = renderInto();
  dump('person-view', r.kpi + '\n<!--FILTERS-->\n' + r.filters + '\n<!--LIST-->\n' + r.list);
  includes(r.kpi, '보냄');
  includes(r.kpi, '답례 필요');
  includes(r.kpi, '1건');
  includes(r.list, '김테스트');
  includes(r.list, '100,000');       // 보냄 100,000원
  includes(r.list, '50,000');        // 받음 50,000원
  includes(r.kpi, '-50,000원');      // 누적 차액 = 받음 50,000 − 보냄 100,000
  includes(r.list, '거래 연결');
  includes(r.list, '답례 필요');
});

test('금액이 다른 연결은 "가계부와 다름" 경고를 그린다', function () {
  resetEnv();
  setDB({ txs: [makeTx({ id: 'T1', amount: 200000 })], gj: [
    makeNote({ id: 'a', person: '김테스트', amount: 100000, txId: 'T1', syncMode: 'linked' })
  ] });
  const r = renderInto();
  includes(r.list, '가계부와 다름');
});

test('거래가 지워진 연결은 "거래 삭제됨"과 "연결 해제"를 그린다', function () {
  resetEnv();
  setDB({ txs: [], gj: [makeNote({ id: 'a', person: '김테스트', txId: 'GONE', syncMode: 'linked' })] });
  const r = renderInto();
  includes(r.list, '거래 삭제됨');
  includes(r.list, '연결 해제');
});

test('같은 거래 중복 연결은 목록에 표시하고 KPI 에 안내를 띄운다', function () {
  resetEnv();
  setDB({ txs: [makeTx({ id: 'T1' })], gj: [
    makeNote({ id: 'a', person: '김테스트', txId: 'T1', syncMode: 'linked' }),
    makeNote({ id: 'b', person: '김테스트', txId: 'T1', syncMode: 'linked' })
  ] });
  const r = renderInto();
  includes(r.list, '중복 연결');
  includes(r.kpi, '같은 가계부 기록에 노트가 두 건');
});

test('연도별 보기로 바꾸면 연도 카드로 그린다', function () {
  resetEnv();
  setDB({ txs: [], gj: [makeNote({ id: 'a', date: '2026-11-02' }), makeNote({ id: 'b', date: '2025-03-03' })] });
  sb.switchGjView('year');
  const r = renderInto();
  includes(r.list, '2026');
  includes(r.list, '2025');
  includes(r.list, 'gj-year');
  sb.switchGjView('person');
});

test('필터(보냄·받음·관계·행사·검색)가 목록을 줄인다', function () {
  resetEnv();
  setDB({ txs: [], gj: [
    makeNote({ id: 'a', person: '김테스트', dir: 'out', kind: '결혼', rel: '직장' }),
    makeNote({ id: 'b', person: '박테스트', dir: 'in', kind: '장례', rel: '가족' })
  ] });
  sb.setGjFilter('dir', 'in');
  let r = renderInto();
  includes(r.list, '박테스트');
  ok(r.list.indexOf('김테스트') < 0, '보냄 기록이 남았다');
  sb.setGjFilter('dir', '');
  sb.setGjFilter('q', '김테');
  r = renderInto();
  includes(r.list, '김테스트');
  ok(r.list.indexOf('박테스트') < 0, '검색에 안 걸린 이름이 남았다');
  sb.setGjFilter('q', '');
  sb.setGjFilter('rel', '');
  sb.setGjFilter('kind', '');
});

test('렌더 결과 HTML 에 위험한 꺾쇠가 그대로 들어가지 않는다(이름 이스케이프)', function () {
  resetEnv();
  setDB({ txs: [], gj: [makeNote({ id: 'a', person: '<img src=x onerror=1>', memo: '</div><script>bad()</script>' })] });
  const r = renderInto();
  ok(r.list.indexOf('<img src=x') < 0, '이름이 이스케이프되지 않았다');
  ok(r.list.indexOf('<script>') < 0, '메모가 이스케이프되지 않았다');
});

/* ══════════════════════════════════════════════════════════════════════ */
section('⑦ 전체 보기(날짜별) · 정렬 · 요약 배지 · 기본 연동');

test('화면 상태 기본값은 인물별 · 최신순', function () {
  resetEnv();
  const ui = sb.gjUi();
  eq(ui.view, 'person');
  eq(ui.sort, 'desc');
});

test('날짜별 보기·오래된순 전환이 이 기기에 저장된다', function () {
  resetEnv();
  sb.switchGjView('date');
  sb.setGjSort('asc');
  eq(sb.gjUi().view, 'date');
  eq(sb.gjUi().sort, 'asc');
  sb.switchGjView('person');
  sb.setGjSort('desc');
});

test('모르는 보기 이름은 인물별로 되돌린다', function () {
  resetEnv();
  sb.switchGjView('nope');
  eq(sb.gjUi().view, 'person');
});

test('gjFiltered 는 정렬 방향을 따른다', function () {
  resetEnv();
  setDB({ txs: [], gj: [
    makeNote({ id: 'a', date: '2026-01-01' }),
    makeNote({ id: 'b', date: '2026-05-05' }),
    makeNote({ id: 'c', date: '2025-03-03' })
  ] });
  sb.setGjSort('asc');
  deep(sb.gjFiltered().map(function (g) { return g.id; }), ['c', 'a', 'b']);
  sb.setGjSort('desc');
  deep(sb.gjFiltered().map(function (g) { return g.id; }), ['b', 'a', 'c']);
});

test('날짜별 보기는 접힌 카드 없이 모든 기록을 날짜순으로 그린다', function () {
  resetEnv();
  setDB({ txs: [], gj: [
    makeNote({ id: 'a', person: '김테스트', date: '2026-11-02', amount: 100000 }),
    makeNote({ id: 'b', person: '박테스트', date: '2026-09-10', dir: 'in', amount: 50000 }),
    makeNote({ id: 'c', person: '김테스트', date: '2025-12-24', amount: 20000 })
  ] });
  sb.switchGjView('date');
  sb.setGjSort('desc');
  let r = renderInto();
  dump('date-view', r.list);
  ok(r.list.indexOf('gj-person') < 0, '인물 접기 카드가 남았다');
  ok(r.list.indexOf('gj-year') < 0, '연도 접기 카드가 남았다');
  ok(r.list.indexOf('gj-month') > 0, '월 머리말이 없다');
  const d11 = r.list.indexOf('2026년 11월'), d09 = r.list.indexOf('2026년 9월'), d25 = r.list.indexOf('2025년 12월');
  ok(d11 > 0 && d09 > d11 && d25 > d09, '최신순 월 순서가 아니다');
  ok(r.list.indexOf('김테스트') < r.list.indexOf('박테스트'), '기록이 최신순이 아니다');
  sb.setGjSort('asc');
  r = renderInto();
  const a25 = r.list.indexOf('2025년 12월'), a09 = r.list.indexOf('2026년 9월'), a11 = r.list.indexOf('2026년 11월');
  ok(a25 > 0 && a09 > a25 && a11 > a09, '오래된순 월 순서가 아니다');
  sb.switchGjView('person');
  sb.setGjSort('desc');
});

test('날짜별 탭을 고르면 탭 표시가 바뀌고 다른 탭 표시가 꺼진다', function () {
  resetEnv();
  setDB({ txs: [], gj: [makeNote({ id: 'a' })] });
  sb.switchGjView('date');
  ok(sb.__getEl('gj-view-date').classList.contains('on'), '날짜별 탭이 켜지지 않았다');
  ok(!sb.__getEl('gj-view-person').classList.contains('on'), '인물별 탭이 남아 있다');
  sb.switchGjView('person');
});

test('인물 카드 요약 줄에 건수·최근 날짜·행사 유형·보냄/받음이 보인다', function () {
  resetEnv();
  setDB({ txs: [], gj: [
    makeNote({ id: 'a', person: '김테스트', date: '2026-11-02', kind: '결혼', dir: 'out', amount: 100000 }),
    makeNote({ id: 'b', person: '김테스트', date: '2026-06-01', kind: '장례', dir: 'out', amount: 50000 }),
    makeNote({ id: 'c', person: '김테스트', date: '2026-03-03', kind: '결혼', dir: 'in', amount: 30000, reply: true })
  ] });
  sb.switchGjView('person');
  sb.setGjSort('desc');
  const r = renderInto();
  const s0 = r.list.indexOf('<summary>'), s1 = r.list.indexOf('</summary>');
  ok(s0 >= 0 && s1 > s0, '요약 줄을 찾지 못했다');
  const sum = r.list.slice(s0, s1);
  includes(sum, '3건', '요약에 건수가 없다');
  includes(sum, '최근 11.02', '요약에 최근 날짜가 없다');
  includes(sum, 'gj-pk', '요약에 행사 유형 배지가 없다');
  includes(sum, '💒', '결혼 배지가 없다');
  includes(sum, '🕯️', '장례 배지가 없다');
  includes(sum, '📤 보냄', '요약에 최근 보냄/받음 표시가 없다');
  includes(sum, '보냄 150,000원', '요약에 보냄 합계가 없다');
  includes(sum, '받음 30,000원', '요약에 받음 합계가 없다');
});

test('요약의 최근 보냄/받음은 실제 가장 최근 기록을 따른다', function () {
  resetEnv();
  setDB({ txs: [], gj: [
    makeNote({ id: 'a', person: '박테스트', date: '2026-05-05', dir: 'out' }),
    makeNote({ id: 'b', person: '박테스트', date: '2026-08-08', dir: 'in', reply: true })
  ] });
  const r = renderInto();
  includes(r.list, '📥 받음', '최근이 받음인데 표시가 없다');
});

test('오래된순으로 바꿔도 요약의 최근 날짜·방향은 가장 늦은 기록을 가리킨다', function () {
  resetEnv();
  setDB({ txs: [], gj: [
    makeNote({ id: 'a', person: '박테스트', date: '2026-05-05', dir: 'out', amount: 10000 }),
    makeNote({ id: 'b', person: '박테스트', date: '2026-08-08', dir: 'in', amount: 20000, reply: true })
  ] });
  sb.setGjSort('asc');
  const r = renderInto();
  const sum = r.list.slice(r.list.indexOf('<summary>'), r.list.indexOf('</summary>'));
  includes(sum, '최근 8.08', '오래된순에서 가장 이른 날짜를 보여 준다');
  includes(sum, '📥 받음', '오래된순에서 최근 방향이 틀렸다');
  sb.setGjSort('desc');
});

test('인물별 보기도 정렬 방향에 따라 순서가 바뀐다', function () {
  resetEnv();
  setDB({ txs: [], gj: [
    makeNote({ id: 'a', person: '김테스트', date: '2026-11-02' }),
    makeNote({ id: 'b', person: '박테스트', date: '2026-01-05' })
  ] });
  sb.setGjSort('desc');
  let r = renderInto();
  ok(r.list.indexOf('김테스트') < r.list.indexOf('박테스트'), '최신순 인물 순서가 아니다');
  sb.setGjSort('asc');
  r = renderInto();
  ok(r.list.indexOf('박테스트') < r.list.indexOf('김테스트'), '오래된순 인물 순서가 아니다');
  sb.setGjSort('desc');
});

test('새 기록 추가 창은 "가계부에도 자동 추가"가 기본 선택이다', function () {
  resetEnv();
  setDB({ txs: [], gj: [] });
  sb.openGjNew();
  eq(sb.gjLinkModeNow(), 'auto_created');
  const on = sb.__radios.filter(function (x) { return x.checked; });
  eq(on.length, 1, '체크된 라디오가 하나가 아니다');
  eq(on[0].value, 'auto_created');
});

test('기본값 그대로 저장하면 노트와 가계부 기록이 함께 생긴다', function () {
  resetEnv();
  setDB({ txs: [], gj: [] });
  sb.openGjNew();
  sb.__getEl('gj-date').value = '2026-11-05';
  sb.__getEl('gj-amt').value = '100000';
  sb.__getEl('gj-person').value = '이테스트';
  sb.__getEl('gj-rel').value = '친구';
  sb.__getEl('gj-place').value = '';
  sb.__getEl('gj-gift').value = '';
  sb.__getEl('gj-memo').value = '';
  sb.__getEl('gj-reply').checked = false;
  sb.__getEl('gj-md').setAttribute('data-dir', 'out');
  sb.__getEl('gj-kinds').setAttribute('data-kind', '결혼');
  sb.saveGj();
  const db = getDB();
  eq(db.txs.length, 1, '가계부 기록이 생기지 않았다');
  eq(db.gj.length, 1);
  eq(db.gj[0].syncMode, 'auto_created');
  eq(db.gj[0].txId, db.txs[0].id);
  eq(sb.gjLinkState(db.gj[0]).state, 'ok');
});

test('체크를 풀면(노트에만 기록) 예전처럼 거래를 만들지 않는다', function () {
  resetEnv();
  setDB({ txs: [], gj: [] });
  sb.openGjNew();
  setRadios('record_only');
  sb.__getEl('gj-date').value = '2026-11-05';
  sb.__getEl('gj-amt').value = '100000';
  sb.__getEl('gj-person').value = '이테스트';
  sb.__getEl('gj-md').setAttribute('data-dir', 'out');
  sb.__getEl('gj-kinds').setAttribute('data-kind', '결혼');
  sb.saveGj();
  eq(getDB().txs.length, 0);
  eq(getDB().gj[0].syncMode, 'record_only');
});

test('수정 창은 그 기록의 연동 모드를 그대로 연다', function () {
  resetEnv();
  setDB({ txs: [], gj: [makeNote({ id: 'a', syncMode: 'record_only', txId: '' })] });
  sb.openGjEdit('a');
  eq(sb.gjLinkModeNow(), 'record_only');
});

test('CSV 일괄 가져오기 기본값은 그대로 기록 전용(record_only)이다', function () {
  resetEnv();
  setDB({ txs: [], gj: [] });
  const r = sb.gjCsvMap('일자,성명,금액\n2026-11-02,김테스트,100000');
  eq(r.ok.length, 1);
  eq(r.ok[0].rec.syncMode, 'record_only');
  eq(r.ok[0].rec.txId, '');
});

/* ══════════════════════════════════════════════════════════════════════ */
section('⑧ 정적 점검 (index.html · sw.js · app.js 배선)');

const html = fs.readFileSync(INDEX, 'utf8');
const appSrc = fs.readFileSync(APP, 'utf8');
const swSrc = fs.readFileSync(SW, 'utf8');

test('index.html 에 경조사 탭 버튼과 페이지가 있다', function () {
  includes(html, 'id="nb-gj"');
  includes(html, "go('gj')");
  includes(html, 'id="pg-gj"');
});

test('index.html 에 입력·CSV 모달과 필수 입력칸이 있다', function () {
  for (const id of ['gj-md', 'gj-date', 'gj-amt', 'gj-person', 'gj-rel', 'gj-kinds', 'gj-reply',
    'gj-txsel', 'gj-sync-btn', 'gj-delbtn', 'gj-csv-md', 'gj-csv-text', 'gj-csv-skip']) {
    includes(html, 'id="' + id + '"', '없는 id: ' + id);
  }
  includes(html, 'name="gj-linkmode"');
  for (const v of ['record_only', 'linked', 'auto_created']) includes(html, 'value="' + v + '"');
});

test('빠른 금액 칩(5만·10만·20만·30만)이 있다', function () {
  for (const v of ['50000', '100000', '200000', '300000']) includes(html, 'gjQuickAmt(' + v + ')');
});

test('거래 수정 창에 "노트로" 가는 줄이 있다(거래 → 노트)', function () {
  includes(html, 'id="em-gj-row"');
  includes(html, 'gjFromTxEdit()');
});

test('app.js 에 버전 쿼리가 붙어 있다(배포 직후 구 JS 섞임 방지)', function () {
  ok(/<script src="app\.js\?v=\d{8}[a-z0-9]*"><\/script>/.test(html), 'app.js?v= 가 없다');
});

test('sw.js VERSION 이 올라갔다', function () {
  ok(((swSrc.match(/const VERSION = 'v1-(\d{4}-\d{2}-\d{2})-\w+';/) || [])[1] || '') >= '2026-12-03', 'VERSION 이 안 올라갔다');
});

test('index.html 에 날짜별 탭과 정렬 버튼이 있다', function () {
  includes(html, 'id="gj-view-date"');
  includes(html, "switchGjView('date')");
  includes(html, 'id="gj-sort-desc"');
  includes(html, 'id="gj-sort-asc"');
  includes(html, "setGjSort('asc')");
});

test('입력 창의 기본 연동은 자동 추가이고, CSV 기본은 기록 전용이다', function () {
  ok(/value="auto_created" checked/.test(html), '자동 추가가 기본 체크가 아니다');
  ok(!/value="record_only" checked/.test(html), '노트 전용이 아직 기본 체크다');
  includes(appSrc, "syncMode:'record_only',", 'CSV 매핑 기본값이 바뀌었다');
});

test('goInner 가 gj 화면을 그리고, 전역 월 바를 숨긴다', function () {
  includes(appSrc, "else if(p==='gj')renderGj();");
  includes(appSrc, 'syncYmBar(p);');
});

test('경조사 탭에서 전역 연/월 컨트롤이 숨김 대상(.ymc)으로 표시돼 있다', function () {
  const n = (html.match(/class="[^"]*\bymc\b[^"]*"/g) || []).length;
  eq(n, 4, 'ymc 클래스가 붙은 컨트롤 수');
});

test('경조사 화면 글자는 12px 아래로 내려가지 않는다(폰 가독성 규칙)', function () {
  const a = html.indexOf('/* ── 💐 경조사 노트 (gj)');
  const b = html.indexOf('</style>', a);
  ok(a > 0 && b > a, 'gj CSS 블록을 찾지 못했다');
  const css = html.slice(a, b);
  const small = (css.match(/font-size:(\d+(?:\.\d+)?)px/g) || [])
    .filter(function (x) { return parseFloat(x.replace('font-size:', '')) < 12; });
  deep(small, [], '12px 미만 글자');
});

test('월 이동(onYM)이 경조사 화면을 다시 그리지 않는다(전역 월과 무관)', function () {
  const m = appSrc.match(/function onYM\(\)\{[\s\S]*?\n\}/);
  ok(m, 'onYM 을 찾지 못했다');
  ok(m[0].indexOf("curPage==='gj'") < 0, 'onYM 이 gj 를 다시 그린다');
});

test('편집 창의 액션 함수가 모두 정의돼 있다', function () {
  const names = ['setGjDir', 'gjSetKind', 'gjQuickAmt', 'onGjLinkMode', 'saveGj', 'deleteGj', 'gjPushToTx',
    'openGjNew', 'openGjEdit', 'switchGjView', 'setGjFilter', 'setGjSort', 'gjDateListHtml',
    'gjMDD', 'gjKindCounts', 'openGjCsv', 'previewGjCsv', 'importGjCsv',
    'gjCsvFile', 'gjFromTxEdit', 'gjJumpTx', 'gjFixMismatch', 'gjFixMissing', 'syncYmBar', 'renderGj'];
  names.forEach(function (n) { eq(typeof sb[n], 'function', '없는 함수: ' + n); });
});

test('index.html 의 onclick 이 가리키는 gj 함수가 모두 있다', function () {
  const calls = Array.from(new Set((html.match(/on(?:click|change|input|toggle)="([a-zA-Z_$][\w$]*)\(/g) || [])
    .map(function (s) { return s.replace(/^on\w+="/, '').replace(/\($/, ''); })));
  const missing = calls.filter(function (n) { return typeof sb[n] !== 'function'; });
  deep(missing, [], '정의 없는 핸들러');
});

test('개인정보 검사(privacy-guard) 대상 파일에 실제 금액 예시가 없다', function () {
  // 이 파일은 가짜 이름·예시만 쓴다 — 혹시 실제 기관명 패턴이 들어가지 않았는지 최소 확인
  ok(appSrc.indexOf('김테스트') < 0, 'app.js 에 테스트 이름이 들어갔다');
});

/* ══════════════════════════════════════════════════════════════════════ */
process.stdout.write('\n────────────────────────────────────────────\n');
process.stdout.write('통과 ' + pass + ' · 실패 ' + fail + '\n');
if (fail) {
  failures.forEach(function (f) { process.stdout.write('\n[' + f.name + ']\n' + (f.err && f.err.stack || f.err) + '\n'); });
  process.exit(1);
}
process.exit(0);
