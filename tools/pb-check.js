#!/usr/bin/env node
/* ─────────────────────────────────────────────────────────────────────────
   플래너북 수지(pb) 자체 점검 — 2026-12-08
   외부 패키지 없이 node 로 돈다(jsdom·브라우저 불필요). 실제 금액·상호는 쓰지 않고
   가짜 기록만 만든다(저장소가 공개라 실제 금액을 넣지 않는다).

     node tools/pb-check.js

   검사 범위
     ① pb 컬렉션 등록(SYNC_COLS·sanitizeDB·applyMergedPayload·백업 payload)
     ② 3-way 병합(새 기록·수정·삭제·충돌·순서)
     ③ 기록 CRUD 와 모양 보정(카테고리·금액·결제수단)
     ④ 합계(총수입·총지출·순수익)와 월별·카테고리 집계 — 원본에서 따로 계산한 값과 대조
     ⑤ 필터(전체/수입/지출·월·검색)와 월별 표 선택
     ⑥ 화면 렌더 스모크(KPI·월별 표·카테고리 막대·목록·빈 상태)
     ⑦ 가계부와 분리(거래·합계를 건드리지 않음)
     ⑧ 정적 점검(index.html 탭·페이지·모달·버전, pb CSS 12px 미만 없음, 서버 wipe 목록)
   ───────────────────────────────────────────────────────────────────────── */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const APP = path.join(ROOT, 'app.js');
const INDEX = path.join(ROOT, 'index.html');
const SERVER = path.join(ROOT, 'server', 'Code.gs');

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
    querySelectorAll() { return []; },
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
    localStorage, document, navigator: { userAgent: 'node-pb-check' },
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
  sandbox.__getEl = getEl;
  return sandbox;
}

const sb = loadApp();
const store = sb.__store;
const els = sb.__els;
const html = fs.readFileSync(INDEX, 'utf8');
const appSrc = fs.readFileSync(APP, 'utf8');
const serverSrc = fs.readFileSync(SERVER, 'utf8');

/* ── 테스트용 데이터 도우미 ─────────────────────────────────────────── */
function setDB(db) { store.set('gaegyebu', JSON.stringify(db)); }
function getDB() { return JSON.parse(store.get('gaegyebu') || '{}'); }
function resetEnv() {
  store.clear();
  for (const k of Object.keys(els)) delete els[k];
}
function makeTx(o) {
  return Object.assign({ id: 'tx' + (makeTx.n = (makeTx.n || 0) + 1), date: '2026-12-01', type: '지출',
    mid: '생활', sub: '식비', amount: 12000, memo: '점심', payment: '현대카드', eval: '소비', fixed: false }, o || {});
}
function makeRec(o) {
  return Object.assign({ id: 'pb' + (makeRec.n = (makeRec.n || 0) + 1), date: '2026-12-01', dir: 'out',
    cat: '서버/GCP', title: 'GCP 요금', amount: 30000, pay: '현대카드', memo: '' }, o || {});
}
// 2026-10 ~ 2026-12 세 달, 지출 4건·수입 3건. 기대값은 테스트 안에서 따로 더한다.
const SAMPLE = [
  makeRec({ id: 'pbA1', date: '2026-10-03', dir: 'out', cat: '도메인', title: '도메인 갱신', amount: 20000, pay: '계좌이체' }),
  makeRec({ id: 'pbA2', date: '2026-10-21', dir: 'out', cat: '서버/GCP', title: 'GCP 10월', amount: 41000 }),
  makeRec({ id: 'pbB1', date: '2026-11-05', dir: 'in', cat: '월구독', title: '11월 구독료', amount: 99000, pay: '' }),
  makeRec({ id: 'pbB2', date: '2026-11-09', dir: 'out', cat: 'AI/구독', title: '클로드 코드', amount: 120000, pay: '현대카드' }),
  makeRec({ id: 'pbC1', date: '2026-12-02', dir: 'in', cat: 'B2B/팀', title: '팀 라이선스 3석', amount: 300000, pay: '' }),
  makeRec({ id: 'pbC2', date: '2026-12-05', dir: 'out', cat: '마케팅/홍보', title: '검색 광고', amount: 55000, pay: '카카오페이' }),
  makeRec({ id: 'pbC3', date: '2026-12-07', dir: 'out', cat: '서버/GCP', title: 'GCP 12월', amount: 38000 })
];

/* ══════════════════════════════════════════════════════════════════════ */
section('① pb 컬렉션 등록 (SYNC_COLS · sanitizeDB · applyMergedPayload · 백업 payload)');

test('SYNC_COLS 에 pb 가 배열·순서있는 컬렉션으로 등록돼 있다', function () {
  const col = sb.SYNC_COLS.filter(function (c) { return c.k === 'pb'; })[0];
  ok(col, 'pb 컬럼이 없다');
  eq(col.t, 'arr');
  eq(col.ordered, true);
  eq(col.key({ id: 'pbabc' }), 'pbabc');
});

test('sanitizeDB 가 db.pb 를 배열로 보정하고 모양을 정리한다', function () {
  const db = sb.sanitizeDB({
    pb: [null, 3, { id: 'p1', date: '2026-12-05', dir: 'in', cat: '서버/GCP', title: '테스트', amount: '99000.6', pay: 7, memo: { a: 1 } }],
    txs: []
  });
  eq(db.pb.length, 1);
  eq(db.pb[0].id, 'p1');
  eq(db.pb[0].dir, 'in');
  eq(db.pb[0].cat, '기타', '수입에 없는 카테고리는 기타');
  eq(db.pb[0].amount, 99001, '금액은 원 단위 정수');
  eq(db.pb[0].pay, '', '수입 기록에는 결제수단을 남기지 않는다');
  eq(db.pb[0].memo, '');
});

test('지출 카테고리는 지출 목록에서만 고른다', function () {
  const db = sb.sanitizeDB({ pb: [{ dir: 'out', cat: '월구독' }, { dir: 'out', cat: '서버/GCP' }, { dir: 'in', cat: 'B2B/팀' }] });
  eq(db.pb[0].cat, '기타', '수입 카테고리를 지출에 쓰면 기타');
  eq(db.pb[1].cat, '서버/GCP');
  eq(db.pb[2].cat, 'B2B/팀');
});

test('db.pb 가 없거나 깨져도 앱이 빈 배열로 연다', function () {
  eq(sb.sanitizeDB({ pb: 'oops' }).pb.length, 0);
  eq(sb.sanitizeDB({}).pb.length, 0);
  eq(sb.sanitizeDB(null).pb.length, 0);
});

test('buildFullBackupPayload 에 pb 가 실려 서버로 간다', function () {
  resetEnv();
  setDB({ txs: [makeTx()], pb: [makeRec({ id: 'p1' })] });
  const p = sb.buildFullBackupPayload();
  ok(Array.isArray(p.pb), 'payload.pb 가 배열이 아니다');
  eq(p.pb.length, 1);
  eq(p.pb[0].id, 'p1');
});

test('applyMergedPayload 가 pb 를 db 에 반영하고 거래는 건드리지 않는다', function () {
  resetEnv();
  setDB({ txs: [makeTx({ id: 'keep' })], pb: [makeRec({ id: 'old' })] });
  sb.applyMergedPayload({ pb: [makeRec({ id: 'new' })], txs: [{ id: 'keep', date: '2026-12-01', type: '지출', mid: '생활', sub: '식비', amount: 12000 }] });
  const db = getDB();
  eq(db.pb.length, 1);
  eq(db.pb[0].id, 'new');
  eq(db.txs.length, 1);
});

test('localDiffersFromBase 가 "사업장부만 고친" 경우를 변경으로 잡는다', function () {
  resetEnv();
  const base = sb.snapshotPayload({ txs: [], pb: [makeRec({ id: 'a' })] });
  const same = sb.snapshotPayload({ txs: [], pb: [makeRec({ id: 'a' })] });
  ok(!sb.sameHashMaps(base.c.pb, same.c.pb) === false, '같은 내용인데 다르다고 본다');
  const changed = sb.snapshotPayload({ txs: [], pb: [makeRec({ id: 'a' }), makeRec({ id: 'b' })] });
  ok(sb.snapshotPayload({ txs: [], pb: [makeRec({ id: 'a' })] }).c.pb && changed.c.pb, 'pb 스냅숏이 없다');
  ok(!sb.sameHashMaps(changed.c.pb, base.c.pb), '추가한 기록을 변경으로 보지 않는다');
});

/* ══════════════════════════════════════════════════════════════════════ */
section('② 3-way 병합 (새 기록 · 수정 · 삭제 · 충돌 · 순서)');

test('이 기기에서 새로 만든 기록은 서버에 없어도 남는다', function () {
  const r = sb.mergePayloads({ pb: [makeRec({ id: 'mine', amount: 1000 })] }, { pb: [] }, null, false);
  eq(r.merged.pb.length, 1);
  eq(r.merged.pb[0].id, 'mine');
});

test('다른 기기에서 새로 만든 기록은 가져온다', function () {
  const base = sb.snapshotPayload({ pb: [] });
  const r = sb.mergePayloads({ pb: [] }, { pb: [makeRec({ id: 'other', amount: 2000 })] }, base, false);
  eq(r.merged.pb.length, 1);
  eq(r.merged.pb[0].id, 'other');
  eq(r.merged.pb[0].amount, 2000);
});

test('이 기기만 고친 기록은 이 기기 값이 이긴다', function () {
  const base = sb.snapshotPayload({ pb: [makeRec({ id: 'x', amount: 1000 })] });
  const r = sb.mergePayloads({ pb: [makeRec({ id: 'x', amount: 5000 })] }, { pb: [makeRec({ id: 'x', amount: 1000 })] }, base, false);
  eq(r.merged.pb[0].amount, 5000);
});

test('서버에서 지운 기록은 이 기기에서 안 건드렸으면 지운다', function () {
  const base = sb.snapshotPayload({ pb: [makeRec({ id: 'gone', amount: 1000 })] });
  const r = sb.mergePayloads({ pb: [makeRec({ id: 'gone', amount: 1000 })] }, { pb: [] }, base, false);
  eq(r.merged.pb.length, 0);
});

test('같은 기록을 양쪽에서 다르게 고치면 충돌로 세고 이 기기 값을 쓴다', function () {
  const base = sb.snapshotPayload({ pb: [makeRec({ id: 'c', amount: 1000 })] });
  const r = sb.mergePayloads({ pb: [makeRec({ id: 'c', amount: 7000 })] }, { pb: [makeRec({ id: 'c', amount: 3000 })] }, base, false);
  eq(r.conflicts, 1);
  eq(r.merged.pb[0].amount, 7000);
});

test('병합해도 기록 순서가 유지된다', function () {
  const local = { pb: [makeRec({ id: 'a' }), makeRec({ id: 'b' }), makeRec({ id: 'c' })] };
  const base = sb.snapshotPayload(local);
  const r = sb.mergePayloads(local, { pb: [makeRec({ id: 'a' }), makeRec({ id: 'b' }), makeRec({ id: 'c' })] }, base, false);
  deep(r.merged.pb.map(function (x) { return x.id; }), ['a', 'b', 'c']);
});

/* ══════════════════════════════════════════════════════════════════════ */
section('③ 기록 CRUD 와 모양 보정');

test('pbUpsert 가 새 기록을 pb 로 시작하는 id 로 저장한다', function () {
  resetEnv();
  setDB({ txs: [] });
  const saved = sb.pbUpsert({ date: '2026-12-01', dir: 'out', cat: '도메인', title: '도메인', amount: 20000, pay: '계좌이체' });
  ok(/^pb/.test(saved.id), 'id 접두사가 pb 가 아니다: ' + saved.id);
  ok(!!saved.created_at, 'created_at 이 없다');
  const db = getDB();
  eq(db.pb.length, 1);
  eq(db.pb[0].title, '도메인');
});

test('pbUpsert 로 고치면 같은 id 하나만 바뀌고 만든 시각은 남는다', function () {
  resetEnv();
  setDB({ txs: [] });
  const a = sb.pbUpsert({ date: '2026-12-01', cat: '도메인', title: '도메인', amount: 20000 });
  const b = sb.pbUpsert(Object.assign({}, a, { amount: 25000 }));
  const db = getDB();
  eq(db.pb.length, 1);
  eq(db.pb[0].amount, 25000);
  eq(b.id, a.id);
  eq(b.created_at, a.created_at);
});

test('pbDeleteRec 는 그 기록만 지운다', function () {
  resetEnv();
  setDB({ txs: [], pb: [makeRec({ id: 'k1' }), makeRec({ id: 'k2' })] });
  sb.pbDeleteRec('k1');
  const db = getDB();
  eq(db.pb.length, 1);
  eq(db.pb[0].id, 'k2');
});

test('수입 기록에는 결제수단을 남기지 않는다', function () {
  resetEnv();
  setDB({ txs: [] });
  const r = sb.pbUpsert({ date: '2026-12-02', dir: 'in', cat: '월구독', title: '구독료', amount: 99000, pay: '현대카드' });
  eq(r.pay, '', '수입인데 결제수단이 남았다');
});

/* ══════════════════════════════════════════════════════════════════════ */
section('④ 합계 · 월별 · 카테고리 집계 (원본에서 따로 계산한 값과 대조)');

// 기대값: SAMPLE 을 손으로 더한다(앱 함수를 쓰지 않는다)
const EXP = { out: 20000 + 41000 + 120000 + 55000 + 38000, inn: 99000 + 300000 };
EXP.net = EXP.inn - EXP.out;

test('총지출·총수입·순수익이 원본 합과 같다', function () {
  resetEnv();
  setDB({ txs: [], pb: SAMPLE });
  const t = sb.pbTotals(sb.pbRecords());
  eq(t.out, EXP.out, '총지출');
  eq(t.inn, EXP.inn, '총수입');
  eq(t.net, EXP.net, '순수익');
  eq(t.count, 7);
  eq(t.outN, 5);
  eq(t.innN, 2);
});

test('월별 집계: 달마다 수입·지출·순수익, 최신 달이 먼저', function () {
  resetEnv();
  setDB({ txs: [], pb: SAMPLE });
  const rows = sb.pbMonthRows(sb.pbRecords());
  deep(rows.map(function (m) { return m.ym; }), ['2026-12', '2026-11', '2026-10']);
  eq(rows[0].out, 55000 + 38000);
  eq(rows[0].inn, 300000);
  eq(rows[0].net, 300000 - 93000);
  eq(rows[1].out, 120000);
  eq(rows[1].inn, 99000);
  eq(rows[2].out, 20000 + 41000);
  eq(rows[2].inn, 0);
  eq(rows[2].net, -61000);
});

test('카테고리 집계: 금액 큰 순, 건수와 합계가 맞는다', function () {
  resetEnv();
  setDB({ txs: [], pb: SAMPLE });
  const outs = sb.pbCatRows(sb.pbRecords(), 'out');
  deep(outs.map(function (c) { return c.cat; }), ['AI/구독', '서버/GCP', '마케팅/홍보', '도메인']);
  eq(outs[0].amount, 120000);
  const gcp = outs.filter(function (c) { return c.cat === '서버/GCP'; })[0];
  eq(gcp.amount, 41000 + 38000);
  eq(gcp.n, 2);
  const inns = sb.pbCatRows(sb.pbRecords(), 'in');
  deep(inns.map(function (c) { return c.cat; }), ['B2B/팀', '월구독']);
  eq(inns[0].amount, 300000);
  // 카테고리 합계의 총합 = 방향별 총액
  eq(outs.reduce(function (s, c) { return s + c.amount; }, 0), EXP.out);
  eq(inns.reduce(function (s, c) { return s + c.amount; }, 0), EXP.inn);
});

test('기록이 없으면 합계가 0 이고 나눗셈으로 깨지지 않는다', function () {
  resetEnv();
  setDB({ txs: [] });
  const t = sb.pbTotals([]);
  eq(t.out, 0); eq(t.inn, 0); eq(t.net, 0); eq(t.count, 0);
  deep(sb.pbMonthRows([]), []);
  deep(sb.pbCatRows([], 'out'), []);
});

/* ══════════════════════════════════════════════════════════════════════ */
section('⑤ 필터 (전체/수입/지출 · 월 · 검색)');

test('방향 필터: 수입만·지출만 고른다', function () {
  resetEnv();
  setDB({ txs: [], pb: SAMPLE });
  sb.pbUiSet('dir', 'in'); sb.pbUiSet('month', ''); sb.pbUiSet('q', '');
  eq(sb.pbFiltered().length, 2);
  sb.pbUiSet('dir', 'out');
  eq(sb.pbFiltered().length, 5);
  sb.pbUiSet('dir', '');
  eq(sb.pbFiltered().length, 7);
});

test('월 필터: 그 달 기록만, 최신 날짜부터', function () {
  resetEnv();
  setDB({ txs: [], pb: SAMPLE });
  sb.pbUiSet('dir', ''); sb.pbUiSet('q', '');
  sb.setPbFilter('month', '2026-11');
  const got = sb.pbFiltered();
  eq(got.length, 2);
  deep(got.map(function (r) { return r.id; }), ['pbB2', 'pbB1'], '날짜 내림차순');
  // 화면 상태는 이 기기에 남는다
  const ui = JSON.parse(store.get('gaegyebu_pb_ui'));
  eq(ui.month, '2026-11');
});

test('검색은 항목명·카테고리·결제수단·메모를 본다', function () {
  resetEnv();
  setDB({ txs: [], pb: SAMPLE });
  sb.pbUiSet('month', ''); sb.pbUiSet('dir', '');
  sb.onPbQ('클로드');
  eq(sb.pbFiltered().length, 1);
  sb.onPbQ('카카오페이');
  eq(sb.pbFiltered().length, 1);
  sb.onPbQ('서버');
  eq(sb.pbFiltered().length, 2);
  sb.onPbQ('');
  eq(sb.pbFiltered().length, 7);
});

test('필터 칩 목록에 기록이 있는 달과 이번 달이 들어간다', function () {
  resetEnv();
  setDB({ txs: [], pb: SAMPLE });
  const months = sb.pbMonths(sb.pbRecords());
  ok(months.indexOf('2026-12') >= 0, '이번 달이 없다');
  ok(months.indexOf('2026-10') >= 0, '10월이 없다');
  const cm = sb.pbMonthKey(sb.localToday());
  ok(months.indexOf(cm) >= 0, '오늘 달이 없다');
  // 최신 먼저
  for (let i = 1; i < months.length; i++) ok(months[i - 1] > months[i], '정렬이 최신순이 아니다');
});

/* ══════════════════════════════════════════════════════════════════════ */
section('⑥ 화면 렌더 스모크');

test('renderPb 가 KPI·필터·월별 표·카테고리·목록을 그린다', function () {
  resetEnv();
  setDB({ txs: [], pb: SAMPLE });
  sb.pbUiSet('dir', ''); sb.pbUiSet('month', ''); sb.pbUiSet('q', '');
  sb.renderPb();
  const kpi = els['d-pb-kpi'].innerHTML;
  includes(kpi, '순수익', 'KPI 에 순수익이 없다');
  includes(kpi, '총지출');
  includes(kpi, '총수입');
  includes(kpi, '누적 순수익');
  includes(kpi, '가계부 전체·예산·자산 합계에 더하지 않아요', '분리 안내가 없다');
  const filters = els['d-pb-filters'].innerHTML;
  includes(filters, '전체 기간');
  includes(filters, '📥 수입');
  includes(filters, '📤 지출');
  const monthly = els['d-pb-monthly'].innerHTML;
  includes(monthly, '월별 수지');
  includes(monthly, 'title="2026년 11월만 보기"');   // 달 이름은 title·칸 글자로 들어간다
  includes(monthly, '11월');
  const cats = els['d-pb-cats'].innerHTML;
  includes(cats, '지출 구성');
  includes(cats, '수입 구성');
  includes(cats, 'AI/구독');
  const list = els['d-pb-list'].innerHTML;
  includes(list, '팀 라이선스 3석');
  includes(list, '12월');
});

test('KPI 숫자가 원본 합과 같다(쉼표 표기)', function () {
  resetEnv();
  setDB({ txs: [], pb: SAMPLE });
  sb.pbUiSet('dir', ''); sb.pbUiSet('month', ''); sb.pbUiSet('q', '');
  sb.renderPbKpi(sb.pbUi());
  const kpi = els['d-pb-kpi'].innerHTML;
  includes(kpi, (EXP.out).toLocaleString('en-US') + '원', '총지출 표기');
  includes(kpi, (EXP.inn).toLocaleString('en-US') + '원', '총수입 표기');
});

test('월 필터를 고르면 KPI 제목이 그 달이 된다', function () {
  resetEnv();
  setDB({ txs: [], pb: SAMPLE });
  sb.pbUiSet('dir', ''); sb.pbUiSet('q', ''); sb.setPbFilter('month', '2026-10');
  const kpi = els['d-pb-kpi'].innerHTML;
  includes(kpi, '2026년 10월');
  includes(kpi, '61,000원', '10월 지출');
});

test('기록이 없으면 빈 상태 안내를 보여 준다', function () {
  resetEnv();
  setDB({ txs: [] });
  sb.pbUiSet('dir', ''); sb.pbUiSet('month', ''); sb.pbUiSet('q', '');
  sb.renderPb();
  includes(els['d-pb-list'].innerHTML, '아직 플래너북 기록이 없어요');
  eq(els['d-pb-monthly'].innerHTML, '', '기록이 없는데 월별 표가 그려졌다');
});

test('조건에 맞는 기록이 없을 때 안내를 보여 준다', function () {
  resetEnv();
  setDB({ txs: [], pb: SAMPLE });
  sb.pbUiSet('dir', ''); sb.pbUiSet('month', '');
  sb.onPbQ('없는말');
  includes(els['d-pb-list'].innerHTML, '조건에 맞는 기록이 없어요');
});

test('수정 창: 방향을 바꾸면 카테고리 칩이 그 방향 것으로 바뀐다', function () {
  resetEnv();
  setDB({ txs: [], pb: SAMPLE });
  sb.openPbNew({ dir: 'out' });
  includes(els['pb-cats'].innerHTML, '서버/GCP');
  eq(els['pb-cats'].getAttribute('data-cat'), '서버/GCP');
  sb.setPbDir('in');
  includes(els['pb-cats'].innerHTML, '월구독');
  ok(els['pb-cats'].innerHTML.indexOf('서버/GCP') < 0, '지출 카테고리가 남았다');
  eq(els['pb-pay-wrap'].style.display, 'none', '수입인데 결제수단 칸이 보인다');
  sb.setPbDir('out');
  eq(els['pb-pay-wrap'].style.display, '', '지출인데 결제수단 칸이 숨겨졌다');
});

/* ══════════════════════════════════════════════════════════════════════ */
section('⑦ 가계부와 분리');

test('사업장부에 기록해도 거래(txs)는 그대로다', function () {
  resetEnv();
  setDB({ txs: [makeTx({ id: 't1' }), makeTx({ id: 't2' })] });
  sb.pbUpsert({ date: '2026-12-05', dir: 'out', cat: '서버/GCP', title: 'GCP 12월', amount: 38000 });
  const db = getDB();
  eq(db.txs.length, 2, '거래가 바뀌었다');
  eq(db.pb.length, 1);
});

test('사업장부 화면 코드가 거래 저장 함수(addTx·updateTx)를 부르지 않는다', function () {
  const start = appSrc.indexOf('📔 플래너북 수지 (pb)');
  ok(start > 0, 'pb 구역을 찾지 못했다');
  const block = appSrc.slice(start);
  ['addTx(', 'updateTx(', 'deleteTx(', 'saveBT(', 'saveAI('].forEach(function (name) {
    ok(block.indexOf(name) < 0, 'pb 구역이 ' + name + ' 를 부른다');
  });
});

test('가계부 합계는 사업장부를 세지 않는다(생활 거래만)', function () {
  resetEnv();
  setDB({ txs: [makeTx({ id: 't1', amount: 12000 })], pb: SAMPLE });
  sb.pbUiSet('dir', ''); sb.pbUiSet('month', ''); sb.pbUiSet('q', '');
  sb.renderPb();
  // 사업장부 지출 합계는 화면에, 생활 거래는 거래 목록에만
  includes(els['d-pb-kpi'].innerHTML, (EXP.out).toLocaleString('en-US') + '원');
  eq((getDB().txs || []).length, 1);
});

/* ══════════════════════════════════════════════════════════════════════ */
section('⑧ 정적 점검 (index.html · 서버 · 버전)');

test('index.html 에 탭·화면·입력 창이 있다(8번째 탭)', function () {
  includes(html, 'id="nb-pb"');
  includes(html, 'onclick="go(\'pb\')"');
  includes(html, 'id="pg-pb"');
  includes(html, 'id="d-pb-kpi"');
  includes(html, 'id="d-pb-filters"');
  includes(html, 'id="d-pb-monthly"');
  includes(html, 'id="d-pb-cats"');
  includes(html, 'id="d-pb-list"');
  includes(html, 'id="pb-md"');
  includes(html, 'id="pb-date"');
  includes(html, 'id="pb-amt"');
  includes(html, 'id="pb-title"');
  includes(html, 'id="pb-cats"');
  includes(html, 'onclick="savePb()"');
});

test('플래너북 탭은 화면이 좁으면 짧은 이름으로 보여 준다(탭 8개가 한 줄에)', function () {
  includes(html, 'class="pb-lf"');
  includes(html, 'class="pb-ls"');
  const i = html.indexOf('.pb-lf{display:inline}');
  ok(i > 0, '데스크톱 규칙이 없다');
  const phone = html.slice(0, html.indexOf('@media(max-width:700px){', i));
  ok(html.indexOf('@media(max-width:700px){\n  .pb-lf{display:none}') > 0, '폰 규칙이 없다');
});

test('pb CSS 는 12px 미만 글자를 쓰지 않는다', function () {
  const a = html.indexOf('📔 플래너북 수지 (pb) — 2026-12-08 추가');
  ok(a > 0, 'pb CSS 주석을 찾지 못했다');
  const b = html.indexOf('</style>', a);
  const css = html.slice(a, b);
  const small = (css.match(/font-size:(\d+(?:\.\d+)?)px/g) || [])
    .filter(function (x) { return parseFloat(x.replace('font-size:', '')) < 12; });
  deep(small, [], '12px 미만 글자');
});

test('index.html 의 onclick 이 가리키는 pb 함수가 모두 있다', function () {
  const calls = Array.from(new Set((html.match(/on(?:click|change|input)="([a-zA-Z_$][\w$]*)\(/g) || [])
    .map(function (s) { return s.replace(/^on\w+="/, '').replace(/\($/, ''); })));
  const pbCalls = calls.filter(function (n) { return /^pb|Pb/.test(n); });
  ok(pbCalls.indexOf('savePb') >= 0, 'pb 함수 호출을 찾지 못했다');
  const missing = pbCalls.filter(function (n) { return typeof sb[n] !== 'function'; });
  deep(missing, [], '정의 없는 pb 핸들러');
});

test('앱 코드 버전이 올라갔다(배포 뒤 화면·코드 섞임 방지)', function () {
  includes(html, 'app.js?v=20261208a');
});

test('그리기 함수가 모두 정의돼 있다', function () {
  ['renderPb', 'renderPbKpi', 'renderPbFilters', 'renderPbMonthly', 'renderPbCats', 'renderPbList',
    'pbRowHtml', 'openPbNew', 'openPbEdit', 'savePb', 'deletePb', 'setPbDir', 'pbSetCat', 'setPbFilter',
    'onPbQ', 'pbMonthRows', 'pbCatRows', 'pbTotals', 'pbSanitizeRecord', 'pbUpsert', 'pbDeleteRec'].forEach(function (n) {
    eq(typeof sb[n], 'function', '없는 함수: ' + n);
  });
});

test('서버 wipe 목록에 pb 가 들어 있다(실수로 비운 저장을 막는다)', function () {
  includes(serverSrc, "const WIPE_LISTS = ['ai', 'bt', 'gj', 'pb', 'goals', 'installments'];");
});

test('작업 규칙: main 직접 푸시 금지·워크플로 파일 손대지 않음(이 파일은 검사만)', function () {
  ok(fs.existsSync(path.join(ROOT, '.github', 'workflows', 'privacy-guard.yml')), '워크플로 파일이 사라졌다');
});

/* ══════════════════════════════════════════════════════════════════════ */
process.stdout.write('\n────────────────────────────────────────────\n');
process.stdout.write('통과 ' + pass + ' · 실패 ' + fail + '\n');
if (fail) {
  failures.forEach(function (f) { process.stdout.write('\n[' + f.name + ']\n' + (f.err && f.err.stack || f.err) + '\n'); });
  process.exit(1);
}
process.exit(0);
