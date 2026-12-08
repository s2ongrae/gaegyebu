
/* ── C. 카테고리/상수 정의 ── */
var CATS={
  '식비':{'p':'지출','s':['외식','배달','식자재','커피']},
  '생활':{'p':'지출','s':['생활서비스','생활용품','가구/가전','기타생활비']},
  '꾸밈':{'p':'지출','s':['의류','화장품','미용실','기타꾸밈비']},
  '교통':{'p':'지출','s':['대중교통','택시','철도','기타교통비']},
  '자동차':{'p':'지출','s':['주유','주차/통행료','유지비 등','자동차 세금','자동차 보험','자동차 할부','자동차 벌금']},
  '주거':{'p':'지출','s':['관리비','가스비','전기요금','대출이자','월세']},
  '통신':{'p':'지출','s':['휴대폰','인터넷/TV','기타통신비']},
  '건강':{'p':'지출','s':['병원','약국','건강식품','운동','기타건강관리']},
  '금융지출':{'p':'지출','s':['보험료','투자손실','기타금융지출','이자/대출']},
  '문화여가':{'p':'지출','s':['영화관람','풋살','런닝','구독료','기타문화비']},
  '교육':{'p':'지출','s':['학원/강의','교육투자','기타교육비']},
  '유흥':{'p':'지출','s':['음주','대리비','기타유흥']},
  '데이트':{'p':'지출','s':['식비','여행','선물','교통비']},
  '반려동물':{'p':'지출','s':['펫보험/병원','메리용품','메리사료/간식','반려동물 기타']},
  '경조선물':{'p':'지출','s':['경조사','선물','엄마적금','엄마보험','기타경조사']},
  '여행':{'p':'지출','s':['항공권','숙박비','기타여행비']},
  '업무지출':{'p':'지출','s':['교통비','기타업무지출','중고업무지출','보험업무지출']},
  '수입':{'p':'수입','s':['레드윗 급여','AZ 급여','투자수입','돌보미수입','보험금수입','중고거래수입','기타수입']},
  '저축':{'p':'저축','s':['주택청약','ISA','IRP','연금저축펀드','종신(KDB)','종신(라이나)','대출상환']}
};
var CATS_DEFAULT=JSON.parse(JSON.stringify(CATS)); // 기본 카테고리 원본 사본 - 삭제 기록을 되돌릴 때(rebuildCatsFromStores) 기본 카테고리를 다시 만드는 데 쓴다
var SUB_ICON={
  // 식비
  '외식':'🍽️','배달':'🛵','식자재':'🛒','커피':'☕','식비':'🍽️',
  // 생활
  '생활서비스':'🔧','생활용품':'📦','가구/가전':'🛋️','기타생활비':'🏠',
  // 꾸밈
  '의류':'👔','화장품':'💄','미용실':'✂️','기타꾸밈비':'🪞',
  // 교통
  '대중교통':'🚌','택시':'🚕','철도':'🚆','기타교통비':'🚗',
  // 자동차
  '주유':'⛽','주차/통행료':'🅿️','유지비 등':'🔩','자동차 세금':'📋','자동차 보험':'🛡️','자동차 할부':'💳','자동차 벌금':'🚨',
  // 주거
  '관리비':'🏢','가스비':'🔥','전기요금':'⚡','대출이자':'🏦','월세':'🏠',
  // 통신
  '휴대폰':'📱','인터넷/TV':'📡','기타통신비':'📞',
  // 건강
  '병원':'🏥','약국':'💊','건강식품':'🥗','운동':'💪','기타건강관리':'🩺',
  // 금융
  '보험료':'🛡️','투자손실':'📉','기타금융지출':'💰','이자/대출':'📉','투자':'📈',
  // 문화여가
  '영화관람':'🎬','풋살':'⚽','런닝':'🏃','구독료':'📺','기타문화비':'🎮',
  // 교육
  '학원/강의':'📚','교육투자':'🎓','기타교육비':'📝',
  // 유흥
  '음주':'🍻','대리비':'🚖','기타유흥':'🎉',
  // 반려동물
  '펫보험/병원':'🐾','메리용품':'🐱','메리사료/간식':'🐟','반려동물 기타':'🐾',
  // 경조선물
  '경조사':'💐','선물':'🎁','엄마적금':'💝','엄마보험':'💝','기타경조사':'🎊',
  // 여행
  '항공권':'✈️','숙박비':'🏨','기타여행비':'🧳',
  // 업무
  '교통비':'🚌','기타업무지출':'💼','중고업무지출':'♻️','보험업무지출':'📋',
  // 수입
  '레드윗 급여':'💰','AZ 급여':'💰','투자수입':'📈','돌보미수입':'👶',
  '보험금수입':'🛡️','중고거래수입':'♻️','기타수입':'💵',
  // 저축
  '주택청약':'🏠','ISA':'📊','IRP':'🔐','연금저축펀드':'💎',
  '종신(KDB)':'🛡️','종신(라이나)':'🛡️','대출상환':'🏦'
};

var PAYS=['현금','하나카드(신)','신한카드(신)','롯데카드(신)','토스카드(체)','농협카드'];
// 뱅크샐러드 등에서 가져온 결제수단 문자열을, 새로 만들지 않고 기존 PAYS 7개 중 하나로 매핑한다.
function normalizePayment(raw){
  if(!raw)return'현금';
  var s=raw.toString();
  if(/토스뱅크|토스\s*간편결제|토스카드/.test(s))return'토스카드(체)';
  if(/Mr\.?\s*Life/i.test(s))return'신한카드(신)';
  if(/신한/.test(s))return'신한카드(신)';
  if(/MG\+|하나카드|트래블로그/.test(s))return'하나카드(신)';
  if(/LOCA|로카/i.test(s))return'롯데카드(신)';
  if(/롯데/.test(s))return'롯데카드(신)';
  if(/현대/.test(s))return'현대카드(신)';
  if(/농협|NH/.test(s))return'농협카드';
  // 통장/예금/예탁금/계좌 = 은행계좌 직결이니 현금으로, 머니/포인트도 실질적으로 현금과 동일하게 취급
  if(/통장|예금|예탁금|계좌|펀드|ISA|청약/.test(s))return'현금';
  if(/머니|포인트/.test(s))return'현금';
  if(/간편결제|네이버페이|카카오페이/.test(s))return'현금';
  return'현금';
}
var PAYS_CUSTOM_KEY='gaegyebu_pays_custom';
// (2026-12-04) 앱을 켤 때마다 이 목록을 비우고 해당 거래의 결제수단을 바꾸던 옛 정리 코드(migratePaysCleanup)는 지웠다.
// 같은 저장 칸을 '거래출처 관리'가 쓰게 되면서, 추가한 결제수단이 다음에 켤 때 사라지고 거래까지 바뀌었기 때문이다. 다시 만들지 말 것.

// ── 거래출처 관리(설정 화면) ──────────────────────────────────
// 기본 PAYS 7개는 코드에 하드코딩돼 있으므로 지울 수 없고, 사용자가 직접 추가한 것만 관리 가능하다.
// 추가한 값은 PAYS_CUSTOM_KEY(gaegyebu_pays_custom)에만 저장. 입력 화면 드롭다운은 기본+추가를 합쳐 만든다.
function readPayMgrExtra(){
  return readArrKey(PAYS_CUSTOM_KEY).filter(function(x){return typeof x==="string";});
}
function writePayMgrExtra(list){
  localStorage.setItem(PAYS_CUSTOM_KEY,JSON.stringify(list));scheduleSync();
}
function allPaysList(){
  var seen={},out=[];
  PAYS.forEach(function(p){if(!seen[p]){seen[p]=true;out.push(p);}});
  readPayMgrExtra().forEach(function(p){if(!seen[p]){seen[p]=true;out.push(p);}});
  return out;
}
function addPayMgr(){
  var v=(document.getElementById("paymgr-new").value||"").trim();
  var res=document.getElementById("paymgr-res");
  if(!v){if(res)res.innerHTML="<div class=\"al wrn\" style=\"font-size:11px\">이름을 입력해주세요.</div>";return;}
  if(PAYS.indexOf(v)>=0){if(res)res.innerHTML="<div class=\"al wrn\" style=\"font-size:11px\">"+escCatHtml(v)+"는 기본 목록에 있는 값이에요. 기본 값은 지울 수 없어요.</div>";return;}
  if(readPayMgrExtra().indexOf(v)>=0){if(res)res.innerHTML="<div class=\"al inf\" style=\"font-size:11px\">이미 추가된 값이에요.</div>";return;}
  var list=readPayMgrExtra();list.push(v);writePayMgrExtra(list);
  document.getElementById("paymgr-new").value="";
  renderPayMgr();
  if(res)res.innerHTML="<div class=\"al suc\" style=\"font-size:11px\">"+escCatHtml(v)+" 추가했어요.</div>";
  refreshPaySelects();
}
function removePayMgr(p){
  var list=readPayMgrExtra().filter(function(x){return x!==p;});
  writePayMgrExtra(list);
  renderPayMgr();
  refreshPaySelects();
  var res=document.getElementById("paymgr-res");if(res)res.innerHTML="<div class=\"al suc\" style=\"font-size:11px\">"+escCatHtml(p)+"를 목록에서 뺐어요. 이미 적은 내역은 그대로예요.</div>";
}
function renderPayMgr(){
  var el=document.getElementById("paymgr-list");if(!el)return;
  var extra=readPayMgrExtra();
  if(!extra.length){el.innerHTML="<span style=\"font-size:12px;color:var(--mu)\">추가한 결제수단이 없어요. 아래에서 추가할 수 있어요.</span>";return;}
  el.innerHTML=extra.map(function(p){return "<span style=\"display:inline-flex;align-items:center;gap:4px;background:var(--sf2);border:1px solid var(--bd2);border-radius:14px;padding:3px 8px;font-size:12px\">"+escCatHtml(p)+" <button data-p=\""+escCatHtml(p)+"\" onclick=\"removePayMgr(this.dataset.p)\" style=\"border:none;background:none;color:var(--br);cursor:pointer;font-size:14px;line-height:1;padding:0 2px\" title=\"제거\">🗑️</button></span>";}).join("");
}
function refreshPaySelects(){
  ["ti-pay","em-pay"].forEach(function(id){
    var sel=document.getElementById(id);if(!sel)return;
    var cur=sel.value;
    var html="";
    allPaysList().forEach(function(p){html+="<option value=\""+escCatHtml(p)+"\">"+escCatHtml(p)+"</option>";});
    sel.innerHTML=html;
    if(cur&&Array.prototype.some.call(sel.options,function(o){return o.value===cur;}))sel.value=cur;
  });
}
var MC={'식비':'#06b6d4','생활':'#94a3b8','꾸밈':'#ec4899','교통':'#f97316','자동차':'#64748b','주거':'#84cc16','통신':'#22d3ee','건강':'#f43f5e','금융지출':'#a78bfa','문화여가':'#fbbf24','교육':'#34d399','유흥':'#ef4444','데이트':'#f472b6','반려동물':'#fb923c','경조선물':'#e879f9','여행':'#38bdf8','업무지출':'#6366f1','수입':'#10b981','저축':'#3b82f6'};
var CE={'식비':'🍱','생활':'🏠','꾸밈':'👔','교통':'🚌','자동차':'🚗','주거':'🏡','통신':'📱','건강':'💊','금융지출':'💳','문화여가':'🎬','교육':'📚','유흥':'🍻','데이트':'💑','반려동물':'🐱','경조선물':'🎁','여행':'✈️','업무지출':'💼','수입':'💰','저축':'🏦'};
// ── 사용자 정의(커스텀) 대분류: 앱에 기본 내장된 CATS/MC/CE 위에 사용자가 추가한 대분류를 병합한다 ──
// 기존 17개 기본 카테고리는 절대 건드리지 않고, 여기 저장된 것만 얹어서 확장한다.
var USER_CATS_KEY='gaegyebu_user_cats';
// 저장된 원본 목록만 순수하게 읽어온다 (CATS/CE/MC에는 영향 주지 않음) - 저장/수정 로직에서 사용.
function readUserCatsRaw(){
  return readArrKey(USER_CATS_KEY).filter(function(x){return isPlainObj(x)&&typeof x.mid==='string';});
}
// 앱 시작 시 1회 호출: 저장된 사용자 카테고리를 CATS/CE/MC에 병합한다.
function loadUserCats(){
  var list=readUserCatsRaw();
  list.forEach(function(c){
    if(!c||!c.mid)return;
    CATS[c.mid]={p:c.p,s:(c.s||[]).slice()};
    if(c.icon)CE[c.mid]=c.icon;
    if(c.color)MC[c.mid]=c.color;
  });
  return list;
}
function saveUserCats(list){localStorage.setItem(USER_CATS_KEY,JSON.stringify(list));scheduleSync();}
// 새 대분류 추가. 이름 중복(기본 카테고리 포함) 방지.
function addUserCategory(mid,p,icon,color){
  mid=(mid||'').trim();
  if(!mid)return{ok:false,msg:'카테고리 이름을 입력해주세요.'};
  if(CATS[mid])return{ok:false,msg:'이미 있는 카테고리 이름이에요.'};
  clearCatDeletedFor(mid,null);
  var list=readUserCatsRaw();
  list.push({mid:mid,p:p,s:[],icon:icon,color:color});
  saveUserCats(list);
  CATS[mid]={p:p,s:[]};
  if(icon)CE[mid]=icon;
  if(color)MC[mid]=color;
  return{ok:true};
}
function readExtraSubsRaw(){
  var exs=readObjKey(EXTRA_SUBS_KEY);Object.keys(exs).forEach(function(k){if(!Array.isArray(exs[k]))delete exs[k];});return exs;
}
function saveExtraSubs(map){localStorage.setItem(EXTRA_SUBS_KEY,JSON.stringify(map));scheduleSync();}
// 앱 시작 시 1회 호출: 기본 카테고리에 저장돼 있던 추가 소분류를 CATS에 병합한다. (loadUserCats와 함께 initApp에서 호출)
function loadExtraSubs(){
  var map=readExtraSubsRaw();
  Object.keys(map).forEach(function(mid){
    var cat=CATS[mid];
    if(!cat)return; // 카테고리 개편 등으로 대분류 자체가 사라졌으면 건드리지 않음(이미 있는 "사라진 항목" 안내 로직이 처리)
    (map[mid]||[]).forEach(function(sub){
      if(cat.s.indexOf(sub)<0)cat.s.push(sub);
    });
  });
}
// 소분류 이름을 바꾼 뒤, 예전 이름이 더 이상 아무데도(BT/거래) 안 쓰이면 카테고리 목록에서 완전히 제거한다.
// skipBtIndex: 방금 이름이 바뀐 그 BT 항목 자신은 "예전 이름을 쓰는 항목" 집계에서 빼야 하므로 인덱스를 받아 제외한다.
function removeSubCategoryIfUnused(mid,oldSub,skipBtIndex,destSub){
  var stillUsedInBT=BT.some(function(b,idx){return idx!==skipBtIndex&&b.mid===mid&&b.sub===oldSub;});
  var stillUsedInTxs=(loadDB().txs||[]).some(function(t){return t.mid===mid&&t.sub===oldSub;});
  if(stillUsedInBT||stillUsedInTxs)return; // 다른 곳에서 아직 쓰고 있으면 안전하게 그대로 둔다
  var cat=CATS[mid];
  if(!cat)return;
  var pos=cat.s.indexOf(oldSub);
  if(pos<0)return;
  cat.s.splice(pos,1);
  // 기본 카테고리는 코드에 하드코딩돼 있어서 메모리에서만 지우면 새로고침 때 되살아난다.
  // 그래서 "예전 이름 → 새 이름" 삭제 기록을 영구 저장해 두고, 시작할 때마다 다시 적용한다.
  if(destSub){var rgd=readCatDeleted();rgd['sub:'+mid+'|'+oldSub]=mid+'|'+destSub;saveCatDeleted(rgd);}
  // 사용자 정의 대분류라면 USER_CATS에서도 반영
  var list=readUserCatsRaw();
  var idx=list.findIndex(function(c){return c.mid===mid;});
  if(idx>=0){
    list[idx].s=cat.s.slice();saveUserCats(list);
  }else{
    // 기본 카테고리라면, 혹시 EXTRA_SUBS에 이 이름이 저장돼 있었을 경우(사용자가 나중에 추가한 소분류였던 경우)만 같이 지운다.
    var map=readExtraSubsRaw();
    if(map[mid]){
      var epos=map[mid].indexOf(oldSub);
      if(epos>=0){map[mid].splice(epos,1);saveExtraSubs(map);}
    }
  }
}
// 대분류(mid)에 새 소분류(sub) 추가 - 기본 카테고리든 사용자 카테고리든 상관없이 그 카테고리의 소분류 목록에 추가한다.
// 사용자 정의 대분류라면 USER_CATS(gaegyebu_user_cats)에, 기본 카테고리(식비/여행 등 17개)라면
// 아래 EXTRA_SUBS(gaegyebu_extra_subs)에 각각 저장해서 새로고침 후에도 유지되게 한다.
// (예전 버그: 기본 카테고리에 추가한 소분류는 저장할 곳 자체가 없어서, 메모리에서만 잠깐 보이고
//  새로고침하면 사라져 "예산 항목은 남아있는데 카테고리에선 안 보이는" 불일치가 생겼었음)
var EXTRA_SUBS_KEY='gaegyebu_extra_subs';
function addSubCategory(mid,sub){
  sub=(sub||'').trim();
  if(!sub)return{ok:false,msg:'소분류 이름을 입력해주세요.'};
  var cat=CATS[mid];
  if(!cat)return{ok:false,msg:'대분류를 먼저 선택해주세요.'};
  if(cat.s.indexOf(sub)>=0)return{ok:false,msg:'이미 있는 소분류예요.'};
  cat.s.push(sub);
  clearCatDeletedFor(mid,sub); // 예전에 삭제했던 이름을 다시 만들면 삭제 기록을 풀어서, 새 내역이 엉뚱한 곳으로 옮겨지지 않게 한다
  // 사용자 정의 대분류라면 USER_CATS에 저장
  var list=readUserCatsRaw();
  var idx=list.findIndex(function(c){return c.mid===mid;});
  if(idx>=0){
    list[idx].s=cat.s.slice();saveUserCats(list);
  }else{
    // 기본 카테고리(식비/여행 등)에 추가한 소분류는 EXTRA_SUBS에 저장
    var map=readExtraSubsRaw();
    if(!map[mid])map[mid]=[];
    if(map[mid].indexOf(sub)<0)map[mid].push(sub);
    saveExtraSubs(map);
  }
  return{ok:true};
}
var FX=[
  // ── 수입 ──────────────────────────────────────────────────
  {type:'수입',mid:'수입',sub:'레드윗 급여',  memo:'고정수입',                  amt:0,      pay:'현금',        eval:''},
  {type:'수입',mid:'수입',sub:'AZ 급여',       memo:'변동수입',                  amt:0,      pay:'현금',        eval:''},
  {type:'수입',mid:'수입',sub:'돌보미수입',    memo:'고정수입',                  amt:0,      pay:'현금',        eval:''},
  {type:'수입',mid:'수입',sub:'투자수입',      memo:'주식 배당금 + 순수익',      amt:0,      pay:'현금',        eval:''},
  {type:'수입',mid:'수입',sub:'기타수입',      memo:'네이버 멤버쉽',             amt:0,      pay:'',            eval:''},
  {type:'수입',mid:'수입',sub:'기타수입',      memo:'다이소 쿠폰(알뜰폰)',       amt:0,      pay:'',            eval:''},
  // ── 저축 ──────────────────────────────────────────────────
  {type:'저축',mid:'저축',sub:'주택청약',      memo:'지속적',                    amt:20000,  pay:'현금',        eval:''},
  {type:'저축',mid:'저축',sub:'ISA',           memo:'2027년 10월 만기',           amt:0,      pay:'현금',        eval:''},
  {type:'저축',mid:'저축',sub:'IRP',           memo:'개인형 퇴직연금',            amt:250000, pay:'현금',        eval:''},
  {type:'저축',mid:'저축',sub:'연금저축펀드',  memo:'연금저축',                  amt:500000, pay:'현금',        eval:''},
  {type:'저축',mid:'저축',sub:'종신(KDB)',      memo:'37년 3월 / 인생탄탄유니버셜종신보험3종고급형', amt:103957, pay:'현금', eval:''},
  {type:'저축',mid:'저축',sub:'종신(라이나)',   memo:'2035년 1월 만기 / 저축',    amt:202240, pay:'롯데카드(신)', eval:''},
  // ── 경조선물 ───────────────────────────────────────────────
  {type:'지출',mid:'경조선물',sub:'엄마보험',  memo:'메리츠 (상해)',              amt:83160,  pay:'현금',        eval:'투자'},
  {type:'지출',mid:'경조선물',sub:'엄마적금',  memo:'회비5',                     amt:50000,  pay:'현금',        eval:'투자'},
  // ── 통신 ──────────────────────────────────────────────────
  {type:'지출',mid:'통신',sub:'휴대폰',        memo:'휴대폰요금',                amt:23100,  pay:'롯데카드(신)', eval:'소비'},
  {type:'지출',mid:'통신',sub:'인터넷/TV',     memo:'인터넷',                    amt:43990,  pay:'신한카드(신)', eval:'소비'},
  // ── 주거 ──────────────────────────────────────────────────
  {type:'지출',mid:'주거',sub:'대출이자',      memo:'LH전세대출',                amt:170500, pay:'롯데카드(신)', eval:'소비'},
  {type:'지출',mid:'주거',sub:'관리비',        memo:'관리비',                    amt:0,      pay:'현금',        eval:'소비'},
  {type:'지출',mid:'주거',sub:'가스비',        memo:'가스비',                    amt:0,      pay:'신한카드(신)', eval:'소비'},
  {type:'지출',mid:'주거',sub:'전기요금',        memo:'한전 - 전기요금',             amt:0,      pay:'롯데카드(신)', eval:'소비'},
  {type:'지출',mid:'주거',sub:'월세',          memo:'월세',                      amt:100000, pay:'현금',        eval:'소비'},
  // ── 자동차 ────────────────────────────────────────────────
  {type:'지출',mid:'자동차',sub:'자동차 할부', memo:'G80 할부',                  amt:511070, pay:'하나카드(신)', eval:'투자'},
  {type:'지출',mid:'자동차',sub:'자동차 보험', memo:'6개월 할부 3/6',            amt:246921, pay:'하나카드(신)', eval:'투자'},
  {type:'지출',mid:'자동차',sub:'유지비 등',   memo:'제네시스 커넥티드',         amt:5670,   pay:'신한카드(신)', eval:'소비'},
  // ── 반려동물 ───────────────────────────────────────────────
  {type:'지출',mid:'반려동물',sub:'펫보험/병원',memo:'메리펫보험(KB)',           amt:39211,  pay:'신한카드(신)', eval:'투자'},
  // ── 금융지출 - 보험료 ──────────────────────────────────────
  {type:'지출',mid:'금융지출',sub:'보험료',    memo:'실비(농협생명)',            amt:11890,  pay:'롯데카드(신)', eval:'투자'},
  {type:'지출',mid:'금융지출',sub:'보험료',    memo:'종플랜(삼성화재)',          amt:0,      pay:'신한카드(신)', eval:'투자'},
  {type:'지출',mid:'금융지출',sub:'보험료',    memo:'물리치료(삼성화재)',        amt:10410,  pay:'현금',        eval:'투자'},
  {type:'지출',mid:'금융지출',sub:'보험료',    memo:'독감(삼성화재)',            amt:684,    pay:'현금',        eval:'소비'},
  {type:'지출',mid:'금융지출',sub:'보험료',    memo:'종플랜(한화생명)',          amt:27671,  pay:'현금',        eval:'투자'},
  {type:'지출',mid:'금융지출',sub:'보험료',    memo:'종합(DB손해)',              amt:65800,  pay:'롯데카드(신)', eval:'투자'},
  {type:'지출',mid:'금융지출',sub:'보험료',    memo:'운전자(DB손해)',            amt:22380,  pay:'롯데카드(신)', eval:'투자'},
  {type:'지출',mid:'금융지출',sub:'보험료',    memo:'운전자(카카오페이)',        amt:7063,   pay:'신한카드(신)', eval:'투자'},
  {type:'지출',mid:'금융지출',sub:'보험료',    memo:'고혈압(KDB생명)',           amt:0,      pay:'롯데카드(신)', eval:'투자'},
  {type:'지출',mid:'금융지출',sub:'보험료',    memo:'골절,창상,상해,응급(라이나손해)', amt:14550, pay:'롯데카드(신)', eval:'투자'},
  {type:'지출',mid:'금융지출',sub:'보험료',    memo:'미니암(미래에셋)',          amt:550,    pay:'현금',        eval:'투자'},
  {type:'지출',mid:'금융지출',sub:'보험료',    memo:'흥국화재(용종)',            amt:10235,  pay:'신한카드(신)', eval:'투자'},
  {type:'지출',mid:'금융지출',sub:'보험료',    memo:'삼성생명(용종)',            amt:7956,   pay:'현금',        eval:'투자'},
  {type:'지출',mid:'금융지출',sub:'이자/대출', memo:'마통이자(우리은행)',        amt:0,      pay:'현금',        eval:'투자'},
  // ── 업무지출 ───────────────────────────────────────────────
  {type:'지출',mid:'업무지출',sub:'기타업무지출',memo:'원드라이브 구독',         amt:0,      pay:'롯데카드(신)', eval:'투자'},
  {type:'지출',mid:'업무지출',sub:'보험업무지출',memo:'보험 비서비',             amt:90000,  pay:'현금',        eval:'투자'},
  {type:'지출',mid:'업무지출',sub:'기타업무지출',memo:'카카오 톡서랍 구독',      amt:1900,   pay:'현금',        eval:'투자'},
  // ── 문화여가 ───────────────────────────────────────────────
  {type:'지출',mid:'문화여가',sub:'구독료',    memo:'유튜브 구독',               amt:0,      pay:'신한카드(신)', eval:'소비'},
  {type:'지출',mid:'문화여가',sub:'풋살',      memo:'AZ 풋살',                   amt:0,      pay:'현금',        eval:'투자'}
];
var FX_KEYS=FX.map(function(f){return f.mid+'|'+f.sub+'|'+f.memo;});

function loadFX(){
  var v=safeParse(localStorage.getItem('gaegyebu_fx2'),null);
  if(Array.isArray(v))FX=v.filter(function(f){return isPlainObj(f)&&typeof f.mid==='string'&&typeof f.sub==='string';});
  FX_KEYS=FX.map(function(f){return f.mid+'|'+f.sub+'|'+f.memo;});
}

function saveFX(){
  localStorage.setItem('gaegyebu_fx2', JSON.stringify(FX));
  FX_KEYS=FX.map(function(f){return f.mid+'|'+f.sub+'|'+f.memo;});
  scheduleSync();
}

function addFxItem(item){FX.push(item);saveFX();}
function removeFxItem(i){FX.splice(i,1);saveFX();}
var DEFAULT_AI=[
  {n:'주식계좌',emoji:'📈',cat:'투자',d:false},{n:'ISA',emoji:'📊',cat:'절세계좌',d:false},
  {n:'퇴직연금IRP',emoji:'🔐',cat:'연금',d:false},{n:'퇴직연금DC',emoji:'🏢',cat:'연금',d:false},
  {n:'연금저축펀드',emoji:'💎',cat:'연금',d:false},{n:'KDB종신',emoji:'🛡️',cat:'보험저축',d:false},
  {n:'라이나종신',emoji:'🛡️',cat:'보험저축',d:false},{n:'주택청약',emoji:'🏠',cat:'저축',d:false},
  {n:'자동차(G80)',emoji:'🚗',cat:'부동산',d:false},{n:'전세보증금',emoji:'🏡',cat:'부동산',d:false},
  {n:'비트코인',emoji:'₿',cat:'투자',d:false},{n:'현금/예금',emoji:'💵',cat:'기타',d:false},
  {n:'마통(신용대출)',emoji:'⚠️',cat:'부채',d:true,rate:0},{n:'자동차 할부 잔액',emoji:'🚗',cat:'부채',d:true,rate:0},
  {n:'신용카드 미결제',emoji:'💳',cat:'부채',d:true,rate:0}
];
// AI(자산 항목)는 사용자가 추가/수정/삭제 가능 → localStorage에 영구 저장
var AI=[];
var AI_KEY='gaegyebu_ai';
function loadAI(){
  // 저장값이 없거나 모양이 깨졌으면 기본 항목으로. (빈 배열 [] 은 "항목을 다 지운 상태"라서 그대로 둔다)
  var v=safeParse(localStorage.getItem(AI_KEY),null);
  AI=Array.isArray(v)?v.filter(function(a){return isPlainObj(a)&&typeof a.n==='string';}):JSON.parse(JSON.stringify(DEFAULT_AI));
}
function saveAI(){localStorage.setItem(AI_KEY,JSON.stringify(AI));scheduleSync();}
// ── 자산 항목 삭제 기록(영구) ──────────────────────────────────────
// 서버 설정을 새로 넣은 기기(동기화 기준점 없음)는 "서버엔 없고 나한테만 있는 항목"을 새 항목으로 보고 다시 올려서,
// 지운 항목이 되살아났다(2026-10 자동차 할부 잔액·신용카드 미결제). 그래서 지운 이름을 기록해 기기끼리 공유하고,
// 시작할 때/서버 데이터를 받을 때/가져오기 후마다 enforceDeletedAssets()로 다시 지운다. 같은 이름을 다시 추가하면 기록에서 뺀다.
//   키: 항목 이름  →  값: 지운 시각(ISO)
var AI_DELETED_KEY='gaegyebu_deleted_assets';
function readAssetDeleted(){return readObjKey(AI_DELETED_KEY);}
function saveAssetDeleted(m){localStorage.setItem(AI_DELETED_KEY,JSON.stringify(m));scheduleSync();}
function unmarkAssetDeleted(name){var reg=readAssetDeleted();if(Object.prototype.hasOwnProperty.call(reg,name)){delete reg[name];saveAssetDeleted(reg);}}
function enforceDeletedAssets(){
  var reg=readAssetDeleted(),n=AI.length;
  AI=AI.filter(function(a){return!Object.prototype.hasOwnProperty.call(reg,a.n);});
  if(AI.length!==n)saveAI();
  return n-AI.length;
}
function addAssetItem(item){unmarkAssetDeleted(item.n);AI.push(item);saveAI();}
// ── 자산 항목 순서 바꾸기 ──────────────────────────────────────
// 순서는 AI 배열의 순서 그대로다(=화면 순서). 그룹(투자/연금/부채…)은 항목의 cat으로 정해지므로
// 옮기기는 "같은 그룹 안에서만" 한다. 그래야 순서를 바꾸다 항목이 다른 그룹으로 튀지 않는다.
var astReorder=false;
function toggleAstReorder(){astReorder=!astReorder;renderAst();}
function astGroupOf(a){
  var cg={'투자':'투자/절세계좌','절세계좌':'투자/절세계좌','연금':'연금','보험저축':'저축/보험','저축':'저축/보험','부동산':'부동산','기타':'기타','부채':'부채'};
  return cg[a.cat]||'기타';
}
// i번 항목을 같은 그룹의 이웃 항목과 자리만 맞바꾼다(dir: -1 위, +1 아래).
function moveAssetItem(i,dir){
  if(!AI[i])return;
  var g=astGroupOf(AI[i]);
  var idxs=[];AI.forEach(function(a,k){if(astGroupOf(a)===g)idxs.push(k);});
  var at=idxs.indexOf(i),to=at+dir;
  if(at<0||to<0||to>=idxs.length)return;
  var j=idxs[to],t=AI[i];AI[i]=AI[j];AI[j]=t;
  saveAI();renderAst();
}
function resetAssetOrder(){
  AI.sort(function(a,b){
    var order=['투자/절세계좌','연금','저축/보험','부동산','기타','부채'];
    var d=order.indexOf(astGroupOf(a))-order.indexOf(astGroupOf(b));
    return d!==0?d:a.n.localeCompare(b.n,'ko');
  });
  saveAI();renderAst();showToast('자산 항목을 그룹별 이름순으로 정리했어요.');
}
function updateAssetItem(i,item){
  var oldName=AI[i]?AI[i].n:null;
  if(item.n!==oldName)unmarkAssetDeleted(item.n); // 지웠던 이름으로 바꾸면 그 이름은 다시 쓰는 것
  AI[i]=item;saveAI();
  // 이름이 바뀌면 이전 월별 자산값 키도 함께 이전 (데이터 유실 방지)
  if(oldName&&oldName!==item.n){
    var db=loadDB();
    if(db.assets){
      Object.keys(db.assets).forEach(function(ym){
        var am=db.assets[ym];
        if(am&&am[oldName]!==undefined&&am[item.n]===undefined){
          am[item.n]=am[oldName];delete am[oldName];
        }
      });
      saveDB(db);
    }
  }
}
function removeAssetItem(i){
  if(!AI[i])return;
  var reg=readAssetDeleted();reg[AI[i].n]=new Date().toISOString();saveAssetDeleted(reg);
  AI.splice(i,1);saveAI();
}
var curPage='dash',curYM='',calYM='';
var dC=null,rC=null,nwC=null,levC=null,editId=null,syncTimer=null;
var SERVER_URL_KEY='gaegyebu_server_url';
var DB_KEY='gaegyebu';
var SERVER_KEY_KEY='gaegyebu_server_key'; // 서버 비밀 키: 코드에 넣지 않고 각 기기 설정 화면에서 한 번 입력

// ── 안전한 저장값 읽기 ──────────────────────────────────────────────
// localStorage 값이 깨졌거나(JSON 오류) 예상과 다른 모양(배열이어야 하는데 객체 등)이면 앱 전체가 터지던 문제를 막는다.
function safeParse(raw,fallback){try{var v=JSON.parse(raw);return(v===undefined||v===null)?fallback:v;}catch(e){return fallback;}}
function isPlainObj(v){return !!v&&typeof v==='object'&&!Array.isArray(v);}
function readObjKey(key){var v=safeParse(localStorage.getItem(key),null);return isPlainObj(v)?v:{};}
function readArrKey(key){var v=safeParse(localStorage.getItem(key),null);return Array.isArray(v)?v:[];}
// DB 모양 보정: 거래 목록에서 객체가 아닌 항목(null 등)만 걸러낸다. 값이 이상한 거래는 데이터라서 지우지 않는다.
function sanitizeDB(db){
  if(!isPlainObj(db))db={};
  db.txs=Array.isArray(db.txs)?db.txs.filter(function(t){return isPlainObj(t);}):[];
  // 문자열이어야 하는 필드가 없거나 이상하면 빈 문자열로, 금액이 숫자가 아니면 숫자로(안 되면 0) 맞춘다.
  // (날짜가 없는 거래 하나 때문에 date.slice 에서 연간 결산 같은 화면이 통째로 터지던 문제)
  db.txs.forEach(function(t){
    if(typeof t.date!=='string')t.date='';
    if(typeof t.type!=='string')t.type='';
    if(typeof t.mid!=='string')t.mid='';
    if(typeof t.sub!=='string')t.sub='';
    if(typeof t.memo!=='string')t.memo=(t.memo==null||typeof t.memo==='object')?'':String(t.memo);
    if(typeof t.payment!=='string')t.payment=(t.payment==null||typeof t.payment==='object')?'':String(t.payment);
    if(typeof t.amount!=='number'||!isFinite(t.amount)){var nn=Number(t.amount);t.amount=isFinite(nn)?nn:0;}
  });
  db.gj=Array.isArray(db.gj)?db.gj.filter(isPlainObj).map(gjSanitizeRecord):[];
  db.pb=Array.isArray(db.pb)?db.pb.filter(isPlainObj).map(pbSanitizeRecord):[];   // 📔 플래너북 수지(2026-12-08)
  if(!isPlainObj(db.assets))db.assets={};
  if(!isPlainObj(db.budgets))db.budgets={};
  return db;
}
function loadDB(){return sanitizeDB(safeParse(localStorage.getItem(DB_KEY),{}));}
// 읽기 전용 DB: 저장값이 같으면 파싱 결과를 재사용한다(전체 탭 한 번에 loadDB가 147번 불려서 렌더링의 2/3를 JSON 파싱에 쓰던 문제).
// 반환값은 절대 수정하면 안 된다. 수정할 땐 loadDB()로 새로 읽어서 saveDB()로 저장한다.
var _dbROraw=null,_dbROobj=null;
function loadDBRO(){
  var raw=localStorage.getItem(DB_KEY)||'{}';
  if(raw!==_dbROraw){_dbROobj=sanitizeDB(safeParse(raw,{}));_dbROraw=raw;}
  return _dbROobj;
}
function saveDB(db){
  try{localStorage.setItem(DB_KEY,JSON.stringify(db));}
  catch(e){
    console.error('[가계부] 저장 실패',e);
    if(typeof showToast==='function')showToast('⚠️ 저장 공간이 부족해서 저장하지 못했어요. "이전 기록"을 정리하거나 백업(📤)을 먼저 받아주세요.');
    return false;
  }
  scheduleSync();return true;
}
function getTxs(ym){var all=loadDBRO().txs||[];return ym?all.filter(function(t){return t.date&&t.date.indexOf(ym)===0;}):all.slice();}
function getTxsByDate(date){var db=loadDB();return(db.txs||[]).filter(function(t){return t.date===date;});}
function addTx(tx){var db=loadDB();if(!db.txs)db.txs=[];tx.id=mkId();tx.fixed=tx.fixed||false;{var rgd=readCatDeleted();if(rgd['sub:'+tx.mid+'|'+tx.sub]||rgd['mid:'+tx.mid]){var rr=resolveCatRedirect(tx.mid,tx.sub,rgd);tx.mid=rr.mid;tx.sub=rr.sub;}}db.txs.push(tx);saveDB(db);}
function updateTx(id,upd){var db=loadDB();var idx=-1;(db.txs||[]).forEach(function(t,i){if(t.id===id)idx=i;});if(idx>=0){db.txs[idx]=Object.assign({},db.txs[idx],upd);if(db.txs[idx].auto)db.txs[idx].auto=false;}saveDB(db);} // 마통 자동 기록 거래를 수정하면 '직접 입력'으로 취급(다음 계산에서 덮어쓰지 않음)
function deleteTx(id){if(String(id).indexOf('auto-mt-')===0){var sk=readAutoMtSkip();sk[String(id).slice(8)]=true;saveAutoMtSkip(sk);} var db=loadDB();db.txs=(db.txs||[]).filter(function(t){return t.id!==id;});saveDB(db);}
function getBudget(ym){var db=loadDBRO();return(db.budgets&&db.budgets[ym])||{};}
function saveBudgetItem(ym,mid,sub,amt){var db=loadDB();if(!db.budgets)db.budgets={};if(!db.budgets[ym])db.budgets[ym]={};if(!db.budgets[ym][mid])db.budgets[ym][mid]={};db.budgets[ym][mid][sub]=amt;saveDB(db);}
function clearBudgetItem(ym,mid,sub){var db=loadDB();if(db.budgets&&db.budgets[ym]&&db.budgets[ym][mid])delete db.budgets[ym][mid][sub];saveDB(db);}

// ── 예산 항목 템플릿: 고정거래(FX)처럼 매달 자동 적용되는 "기본 예산" 목록 ──
// 사용자가 직접 추가/수정/삭제 가능. {mid, sub, amount}
var BT_KEY='gaegyebu_budget_template';
var BT=[];
// ── 재무 목표 (순자산/부채상환/자산모으기) ──────────────────────
var GOALS_KEY='gaegyebu_goals';
var GOALS=[];
function loadGoals(){
  GOALS=readArrKey(GOALS_KEY).filter(isPlainObj);
}
function saveGoals(){localStorage.setItem(GOALS_KEY,JSON.stringify(GOALS));scheduleSync();}
function addGoal(g){GOALS.push(g);saveGoals();}
function updateGoal(i,g){GOALS[i]=g;saveGoals();}
function removeGoal(i){GOALS.splice(i,1);saveGoals();}
function getLatestAssetSnapshot(){
  var db=loadDB();var assetsAll=db.assets||{};
  var months=Object.keys(assetsAll).sort();
  if(!months.length)return null;
  var lastM=months[months.length-1];
  return{ym:lastM,am:assetsAll[lastM]};
}
// 연결 항목 이름들: 부채 목표는 여러 대출을 합칠 수 있음(linkedNames). 예전 목표(linkedName 하나)도 그대로 동작.
// linkedName 에는 첫 항목을 같이 남겨 둔다(아직 새 앱을 안 받은 기기에서도 최소한 첫 항목으로 보이게).
function goalLinkedNames(goal){
  var ns=(goal.type==='debt'&&Array.isArray(goal.linkedNames)&&goal.linkedNames.length)?goal.linkedNames:(goal.linkedName?[goal.linkedName]:[]);
  return ns.filter(function(n,i){return typeof n==='string'&&n&&ns.indexOf(n)===i;});
}
// "거래연동(autoSub)" 자산은 스냅샷(am)에 원시값이 저장되지 않고 항상 실시간 계산되므로,
// 자산 탭과 동일하게 getAssetItemValue를 거쳐야 정확한 값이 나온다.
function goalItemValue(name,am,ym){
  var it=AI.filter(function(a){return a.n===name;})[0];
  return it?getAssetItemValue(it,am,ym):(Number(am[name])||0);
}
function goalMetricValue(goal,am,ym){
  if(goal.type==='networth')return calcNW(am,ym).nw;
  return goalLinkedNames(goal).reduce(function(s,n){return s+goalItemValue(n,am,ym);},0);
}
function computeGoalProgress(goal){
  if(goal.type==='duration'){
    var start=new Date(goal.startDate);
    var now=new Date();
    var elapsed=(now.getFullYear()-start.getFullYear())*12+(now.getMonth()-start.getMonth());
    if(now.getDate()<start.getDate())elapsed--;
    elapsed=Math.max(0,elapsed);
    var totalM=Math.round((goal.targetYears||0)*12);
    var pctD=totalM>0?Math.min(100,Math.max(0,Math.round(elapsed/totalM*100))):0;
    return{cur:elapsed,target:totalM,pct:pctD,done:elapsed>=totalM};
  }
  var snap=getLatestAssetSnapshot();
  var am=snap?snap.am:{};
  var cur=goalMetricValue(goal,am,snap?snap.ym:null);
  if(goal.type==='debt'){
    var start2=goal.startBalance>0?goal.startBalance:cur;
    var paid=start2-cur;
    var pct=start2>0?Math.min(100,Math.max(0,Math.round(paid/start2*100))):(cur<=0?100:0);
    return{cur:cur,target:0,start:start2,pct:pct,done:cur<=0};
  }
  var pct2=goal.target>0?Math.min(100,Math.max(0,Math.round(cur/goal.target*100))):0;
  return{cur:cur,target:goal.target,pct:pct2,done:cur>=goal.target};
}
// 최근 3개월 추세로 "이 속도면 몇 개월 후 도달"을 추정 (데이터 부족/역방향 추세면 null)
function estimateMonthsToGoal(goal){
  if(goal.type==='duration'){
    var p=computeGoalProgress(goal);
    return Math.max(0,p.target-p.cur);
  }
  var db=loadDB();var assetsAll=db.assets||{};
  var months=Object.keys(assetsAll).sort();
  if(months.length<3)return null;
  var recent=months.slice(-3);
  var vals=recent.map(function(ym){return goalMetricValue(goal,assetsAll[ym],ym);});
  var avgChange=(vals[vals.length-1]-vals[0])/(vals.length-1);
  if(goal.type==='debt'){
    if(avgChange>=0)return null;
    var remain=vals[vals.length-1];
    if(remain<=0)return 0;
    return Math.ceil(remain/(-avgChange));
  }
  if(avgChange<=0)return null;
  var remain2=goal.target-vals[vals.length-1];
  if(remain2<=0)return 0;
  return Math.ceil(remain2/avgChange);
}
function getTopExpenseCategoryThisMonth(){
  var ym=gYM();var s=getMonthSummary(ym);
  var best=null,bestAmt=0;
  Object.keys(s.byMid).forEach(function(m){if(s.byMid[m]>bestAmt){bestAmt=s.byMid[m];best=m;}});
  return best?{mid:best,amt:bestAmt}:null;
}
function estimateMonthsToGoalWithExtra(goal,extraPerMonth){
  if(goal.type==='duration')return null;
  var db=loadDB();var assetsAll=db.assets||{};
  var months=Object.keys(assetsAll).sort();
  if(months.length<3)return null;
  var recent=months.slice(-3);
  var vals=recent.map(function(ym){return goalMetricValue(goal,assetsAll[ym],ym);});
  var avgChange=(vals[vals.length-1]-vals[0])/(vals.length-1);
  if(goal.type==='debt'){
    var newChange=avgChange-extraPerMonth;
    if(newChange>=0)return null;
    var remain=vals[vals.length-1];
    if(remain<=0)return 0;
    return Math.ceil(remain/(-newChange));
  }
  var newChange2=avgChange+extraPerMonth;
  if(newChange2<=0)return null;
  var remain2=goal.target-vals[vals.length-1];
  if(remain2<=0)return 0;
  return Math.ceil(remain2/newChange2);
}
function renderGoalsCard(){
  var html='<div class="card mb12"><div class="card-title">🎯 목표 현황<button onclick="openAddGoal()" class="btn bpu2 bsm" style="margin-left:auto;padding:3px 9px;font-size:11px">＋ 목표 추가</button></div>';
  // 자동차 할부 잔금 카드: GOALS와 별개로, 할부관리(INSTALLMENTS)에 등록된 "자동차>자동차 할부" 항목이 있으면 자동으로 노출한다.
  // (사용자가 따로 "목표"를 만들 필요 없이, 할부관리에 등록만 해두면 여기 잔금이 자동으로 보임)
  var carLoanCards='';
  var ym0=gYM();
  INSTALLMENTS.filter(function(item){return item.mid==='자동차'&&item.sub==='자동차 할부';}).forEach(function(item,ci){
    var st=getInsStatus(item,ym0);
    if(st.done)return; // 완납된 할부는 표시 안 함
    var pct=Math.round((item.principal-st.remaining)/item.principal*100);
    var rowId='dtl-carloan-'+ci;
    carLoanCards+='<div class="dtl-card goal-c" id="'+rowId+'" onclick="goalTap(this,1)" style="background:var(--sf2);border-radius:var(--r);padding:14px;position:relative">'
      +'<div class="goal-h goal-t" style="font-size:13px;font-weight:700;margin-bottom:6px">🚗 '+(item.name||'자동차 할부')+' 잔금</div>'
      +'<div class="goal-p" style="font-size:20px;font-weight:900;color:var(--pu);margin-bottom:4px">'+pct+'%</div>'
      +'<div class="goal-bar" style="height:6px;background:var(--sf3);border-radius:3px;overflow:hidden;margin-bottom:6px">'
      +'<div style="width:'+pct+'%;height:100%;background:var(--pu);border-radius:3px"></div></div>'
      +'<div class="goal-l" style="font-size:11px;color:var(--mu)">남은 잔금 '+ff(st.remaining)+' · 원금 '+ff(item.principal)+'</div>'
      +'<div class="goal-e" style="font-size:11px;color:var(--bl);margin-top:4px">📅 '+st.num+'/'+item.totalMonths+'회차 · 매달 '+ff(st.perMonth)+'</div>'
      +'<div class="dtl-hint">눌러서 상세 보기 ▾</div>'
      +'<div class="dtl-body">'
      +'<div style="font-size:11px;color:var(--mu2);display:flex;justify-content:space-between;padding:2px 0"><span>지금까지 납입</span><b style="color:var(--tx)">'+ff(item.principal-st.remaining)+'</b></div>'
      +'<div style="font-size:11px;color:var(--mu2);display:flex;justify-content:space-between;padding:2px 0"><span>이자율</span><b style="color:var(--tx)">'+(Number(item.rate)||0)+'%</b></div>'
      +'<div style="font-size:11px;color:var(--mu2);display:flex;justify-content:space-between;padding:2px 0"><span>시작월</span><b style="color:var(--tx)">'+item.firstYm+'</b></div>'
      +'</div>'
      +'</div>';
  });
  if(!GOALS.length&&!carLoanCards){
    html+='<div class="em">아직 등록된 목표가 없어요. "순자산 1억 모으기", "마통 다 갚기" 같은 목표를 추가해보세요.</div></div>';
    return html;
  }
  var topCat=getTopExpenseCategoryThisMonth();
  var reduceAmt=topCat?Math.round(topCat.amt*0.2/1000)*1000:0;
  html+='<div class="g4 goal-list" style="align-items:stretch">';
  // 순자산 목표(networth)를 맨 앞에 오도록, GOALS를 표시 순서용으로 재정렬(원본 배열/저장 순서는 건드리지 않음)
  var sortedGoals=GOALS.slice().sort(function(a,b){
    if(a.type==='networth'&&b.type!=='networth')return-1;
    if(b.type==='networth'&&a.type!=='networth')return 1;
    return 0;
  });
  html+=carLoanCards;
  sortedGoals.forEach(function(g){
    var i=GOALS.indexOf(g); // 표시 순서를 바꿨으니 수정·삭제는 원래 자리로
    var p=computeGoalProgress(g);
    var eta=estimateMonthsToGoal(g);
    var color=g.type==='debt'?(p.done?'var(--gn)':'var(--rd)'):(p.done?'var(--gn)':'var(--pu)');
    var curLabel,targetLabel,etaLabel;
    if(g.type==='duration'){
      curLabel='경과 '+p.cur+'개월';
      targetLabel='목표 '+p.target+'개월('+g.targetYears+'년)';
      etaLabel=p.done?null:'📅 앞으로 '+eta+'개월('+Math.floor(eta/12)+'년 '+(eta%12)+'개월) 더 지나면 목표 시점이에요';
    }else if(g.type==='debt'){
      curLabel='남은 잔액 '+ff(p.cur);
      targetLabel='시작 '+ff(p.start);
      etaLabel=(eta!==null)?'📅 이 속도라면 약 '+(eta===0?'이번달':eta+'개월 후')+' 도달 예상':null;
    }else if(g.type==='maturity'){
      curLabel='현재 '+ff(p.cur);
      targetLabel='만기 시 예상 '+ff(p.target);
      if(g.maturityDate){
        var md=new Date(g.maturityDate+'T00:00:00');var now2=new Date();
        var diffDays=Math.ceil((md-now2)/(1000*60*60*24));
        if(diffDays>0){
          var yrs=Math.floor(diffDays/365),mons=Math.floor((diffDays%365)/30);
          etaLabel='📅 만기일 '+g.maturityDate+' · '+(yrs>0?yrs+'년 ':'')+mons+'개월 남음(D-'+diffDays+')';
        }else{
          etaLabel='📅 만기일('+g.maturityDate+')이 지났어요 — 실제 수령했는지 확인해보세요';
        }
      }else{
        etaLabel=(eta!==null)?'📅 이 속도라면 약 '+(eta===0?'이번달':eta+'개월 후')+' 도달 예상':null;
      }
    }else{
      curLabel='현재 '+ff(p.cur);
      targetLabel='목표 '+ff(p.target);
      etaLabel=(eta!==null)?'📅 이 속도라면 약 '+(eta===0?'이번달':eta+'개월 후')+' 도달 예상':null;
    }
    // 절감 시뮬레이션 (기간형 목표, 이미 달성된 목표는 제외)
    var simText=null;
    if(!p.done&&g.type!=='duration'&&topCat&&reduceAmt>0&&eta!==null){
      var newEta=estimateMonthsToGoalWithExtra(g,reduceAmt);
      if(newEta!==null&&newEta<eta){
        var monthsSaved=eta-newEta;
        if(monthsSaved>0)simText='💡 이번달 "'+topCat.mid+'" 지출을 20%('+ff(reduceAmt)+') 줄이면, 목표가 약 '+monthsSaved+'개월 당겨져요';
      }
    }
    html+='<div class="goal-c '+(simText?'dtl-card':'')+'" id="dtl-goal-'+i+'" onclick="goalTap(this,'+(simText?1:0)+')" style="background:var(--sf2);border-radius:var(--r);padding:14px;position:relative">'
      +'<div class="goal-h" style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px">'
      +'<span class="goal-t" style="font-size:13px;font-weight:700">'+(p.done?'✅ ':'')+escCatHtml(g.label)+'</span>'
      +'<span class="goal-b" style="display:flex;gap:2px">'
      +'<button class="btn bg2 bsm" style="padding:2px 6px;font-size:11px" onclick="event.stopPropagation();openEditGoal('+i+')">⚙️</button>'
      +'<button class="btn bg2 bsm" style="padding:2px 6px;font-size:11px" onclick="event.stopPropagation();deleteGoal('+i+')">🗑️</button>'
      +'</span></div>'
      +'<div class="goal-p" style="font-size:20px;font-weight:900;color:'+color+';margin-bottom:4px">'+p.pct+'%</div>'
      +'<div class="goal-bar" style="height:6px;background:var(--sf3);border-radius:3px;overflow:hidden;margin-bottom:6px">'
      +'<div style="width:'+p.pct+'%;height:100%;background:'+color+';border-radius:3px"></div></div>'
      +'<div class="goal-l" style="font-size:11px;color:var(--mu)">'+curLabel+' · '+targetLabel+'</div>'
      +(g.type==='debt'&&goalLinkedNames(g).length>1?'<div class="goal-names">🔗 '+goalLinkedNames(g).length+'개 합산 · '+goalLinkedNames(g).map(escCatHtml).join(' · ')+'</div>':'')
      +(etaLabel?'<div class="goal-e" style="font-size:11px;color:var(--bl);margin-top:4px">'+etaLabel+'</div>':'')
      +(simText?('<div class="dtl-hint">눌러서 절감 시뮬레이션 보기 ▾</div><div class="dtl-body"><div style="font-size:11px;color:var(--pu);font-weight:700">'+simText+'</div></div>'):'')
      +'</div>';
  });
  html+='</div></div>';
  return html;
}
function goalLinkOptions(type,selected){
  var pool=type==='debt'?AI.filter(function(a){return a.d;}):AI.filter(function(a){return!a.d;});
  return pool.map(function(a){return'<option value="'+a.n+'"'+(a.n===selected?' selected':'')+'>'+a.n+'</option>';}).join('');
}
// 부채 목표: 합칠 대출을 체크박스로 고름(지금 잔액·선택 합계 표시). 카드 결제금액류는 '대출만' 빠른 선택에서 뺌
function goalIsCardDebt(n){return /카드|결제금액|미결제/.test(n);}
function goalDebtChecksHtml(prefix,selected){
  var snap=getLatestAssetSnapshot(),am=snap?snap.am:{},ym=snap?snap.ym:null,sel=selected||[];
  var pool=AI.filter(function(a){return a.d;});
  if(!pool.length)return'<div class="em">자산 탭에 부채 항목이 없어요.</div>';
  return'<div class="goal-debts" id="'+prefix+'-debts">'
    +'<div class="goal-debts-bar"><button type="button" class="btn bg2 bsm" onclick="goalPickDebts(\''+prefix+'\',\'loan\')">대출만 모두</button><button type="button" class="btn bg2 bsm" onclick="goalPickDebts(\''+prefix+'\',\'all\')">전체</button><button type="button" class="btn bg2 bsm" onclick="goalPickDebts(\''+prefix+'\',\'none\')">해제</button></div>'
    +pool.map(function(a){return'<label class="goal-debt"><input type="checkbox" value="'+escCatHtml(a.n)+'"'+(sel.indexOf(a.n)>=0?' checked':'')+' onchange="goalDebtSum(\''+prefix+'\')"><span>'+escCatHtml(a.n)+'</span><small>'+ff(goalItemValue(a.n,am,ym))+'</small></label>';}).join('')
    +'<div class="goal-debt-sum" id="'+prefix+'-debtsum">'+goalDebtSumText(sel)+'</div></div>';
}
function goalCheckedDebts(prefix){return Array.prototype.slice.call(document.querySelectorAll('#'+prefix+'-debts input[type=checkbox]:checked')).map(function(c){return c.value;});}
function goalDebtsNow(names){var snap=getLatestAssetSnapshot();return snap?names.reduce(function(s,n){return s+goalItemValue(n,snap.am,snap.ym);},0):0;}
function goalDebtSumText(names){return names.length?'선택 '+names.length+'개 · 지금 잔액 합계 <b>'+ff(goalDebtsNow(names))+'</b>':'갚을 대출을 하나 이상 골라 주세요.';}
function goalDebtSum(prefix){var el=document.getElementById(prefix+'-debtsum');if(el)el.innerHTML=goalDebtSumText(goalCheckedDebts(prefix));}
function goalPickDebts(prefix,mode){
  document.querySelectorAll('#'+prefix+'-debts input[type=checkbox]').forEach(function(c){c.checked=mode==='all'||(mode==='loan'&&!goalIsCardDebt(c.value));});
  goalDebtSum(prefix);
}
// 부채 목표 저장값: 고른 대출들 + 원금(입력값, 비우면 keepStart 또는 지금 잔액 합계)
function goalDebtFields(prefix,goal,keepStart){
  var names=goalCheckedDebts(prefix);
  if(!names.length){showToast('⚠️ 갚을 대출을 하나 이상 골라 주세요.');return false;}
  goal.linkedNames=names;goal.linkedName=names[0];goal.target=0;
  var raw=document.getElementById(prefix+'-target').value.trim();
  goal.startBalance=raw!==''?(Number(raw)||0):(keepStart>0?keepStart:goalDebtsNow(names));
  return true;
}
function onGoalTypeChange(prefix){
  var type=document.getElementById(prefix+'-type').value;
  var linkWrap=document.getElementById(prefix+'-link-wrap');
  var targetWrap=document.getElementById(prefix+'-target-wrap');
  var startWrap=document.getElementById(prefix+'-startdate-wrap');
  var yearsWrap=document.getElementById(prefix+'-years-wrap');
  var maturityWrap=document.getElementById(prefix+'-maturity-wrap');
  if(linkWrap)linkWrap.style.display=(type==='networth'||type==='duration')?'none':'';
  // 부채 상환 목표(debt)도 이제 "목표 금액" 칸을 원금 입력용으로 그대로 쓴다(라벨만 바꿈).
  // 예전엔 debt 타입일 때 이 칸 자체를 숨기고 최신 자산 스냅샷 값을 자동으로 원금으로 써버려서,
  // 사용자가 원금을 직접 지정할 방법이 없었던 문제가 있었음.
  if(targetWrap)targetWrap.style.display=type==='duration'?'none':'';
  if(startWrap)startWrap.style.display=type==='duration'?'':'none';
  if(yearsWrap)yearsWrap.style.display=type==='duration'?'':'none';
  if(maturityWrap)maturityWrap.style.display=type==='maturity'?'':'none';
  if(targetWrap){
    var lbl=targetWrap.querySelector('label');
    var inp=targetWrap.querySelector('input');
    if(type==='debt'){lbl.textContent='원금(대출 시작 시 금액, 원) - 비워두면 고른 대출들의 지금 잔액 합계';inp.placeholder='예: 30000000 (비우면 자동)';}
    else if(type==='maturity'){lbl.textContent='만기 시 예상 수령액(원)';inp.placeholder='예: 100000000';}
    else{lbl.textContent='목표 금액(원)';inp.placeholder='예: 100000000';}
  }
  var linkSel=document.getElementById(prefix+'-link');
  if(linkSel){linkSel.innerHTML=goalLinkOptions(type==='maturity'?'asset':type);linkSel.style.display=type==='debt'?'none':'';}
  var dw=document.getElementById(prefix+'-debts-wrap');if(dw)dw.style.display=type==='debt'?'':'none';
  var ll=document.getElementById(prefix+'-link-label');if(ll)ll.textContent=type==='debt'?'합칠 대출(여러 개 고를 수 있어요)':'연결할 항목';
}
function openAddGoal(){
  var existing=document.getElementById('add-goal-md');if(existing)existing.remove();
  var md=document.createElement('div');md.className='mdbg on';md.id='add-goal-md';
  md.innerHTML='<div class="md">'
    +'<div class="mdh"><h3>➕ 목표 추가</h3><button class="mdc" onclick="document.getElementById(\'add-goal-md\').remove()">✕</button></div>'
    +'<div><label>목표 이름</label><input type="text" id="agoal-label" placeholder="예: 순자산 1억 모으기" class="md-input"></div>'
    +'<div class="mt8"><label>목표 종류</label><select id="agoal-type" onchange="onGoalTypeChange(\'agoal\')" class="md-input">'
    +'<option value="networth">순자산 목표 (예: 순자산 1억 모으기)</option>'
    +'<option value="debt">부채 상환 목표 (예: 마통 다 갚기)</option>'
    +'<option value="asset">자산 모으기 목표 (예: 비상금 3천만원 모으기)</option>'
    +'<option value="maturity">만기 보험/적금 목표 (예: 라이나종신 만기 시 수령액)</option>'
    +'<option value="duration">기간형 목표 (예: 종신보험 10년납 완료)</option>'
    +'</select></div>'
    +'<div class="mt8" id="agoal-link-wrap" style="display:none"><label id="agoal-link-label">연결할 항목</label><select id="agoal-link" class="md-input">'+goalLinkOptions('debt')+'</select><div id="agoal-debts-wrap" style="display:none">'+goalDebtChecksHtml('agoal',[])+'</div></div>'
    +'<div class="mt8" id="agoal-target-wrap"><label>목표 금액(원)</label><input type="number" id="agoal-target" placeholder="예: 100000000" class="md-input"></div>'
    +'<div class="mt8" id="agoal-maturity-wrap" style="display:none"><label>만기일(예상)</label><input type="date" id="agoal-maturity" class="md-input"></div>'
    +'<div class="mt8" id="agoal-startdate-wrap" style="display:none"><label>시작일(가입일)</label><input type="date" id="agoal-startdate" class="md-input"></div>'
    +'<div class="mt8" id="agoal-years-wrap" style="display:none"><label>목표 기간(년)</label><input type="number" id="agoal-years" placeholder="예: 10" step="0.5" class="md-input"></div>'
    +'<div class="fx g8 mt8">'
    +'<button class="btn bp" onclick="confirmAddGoal()">💾 추가</button>'
    +'<button class="btn bg2" onclick="document.getElementById(\'add-goal-md\').remove()">취소</button>'
    +'</div>'
    +'</div>';
  document.body.appendChild(md);
}
function confirmAddGoal(){
  var label=document.getElementById('agoal-label').value.trim();
  if(!label){showToast('⚠️ 목표 이름을 입력해주세요.');return;}
  var type=document.getElementById('agoal-type').value;
  if(type==='duration'){
    var startDate=document.getElementById('agoal-startdate').value;
    var years=Number(document.getElementById('agoal-years').value)||0;
    if(!startDate||years<=0){showToast('⚠️ 시작일과 목표 기간을 입력해주세요.');return;}
    addGoal({label:label,type:'duration',startDate:startDate,targetYears:years});
    document.getElementById('add-goal-md').remove();
    renderDash();
    showToast('✅ 목표가 추가됐어요!');
    return;
  }
  var linkedName=type!=='networth'?document.getElementById('agoal-link').value:null;
  var targetInputVal=Number(document.getElementById('agoal-target').value)||0;
  var target=type!=='debt'?targetInputVal:0;
  if(type!=='debt'&&target<=0){showToast('⚠️ 목표 금액을 입력해주세요.');return;}
  var goal={label:label,type:type,linkedName:linkedName,target:target};
  if(type==='maturity'){
    goal.maturityDate=document.getElementById('agoal-maturity').value||'';
  }
  if(type==='debt'&&!goalDebtFields('agoal',goal,0))return; // 원금을 비우면 고른 대출들의 지금 잔액 합계
  addGoal(goal);
  document.getElementById('add-goal-md').remove();
  renderDash();
  showToast('✅ 목표가 추가됐어요!');
}
function openEditGoal(i){
  var g=GOALS[i];if(!g)return;
  var existing=document.getElementById('edit-goal-md');if(existing)existing.remove();
  var md=document.createElement('div');md.className='mdbg on';md.id='edit-goal-md';
  // 부채 상환 목표는 "목표 금액" 칸을 원금(startBalance) 입력용으로 재사용한다.
  var targetFieldValue=g.type==='debt'?(g.startBalance||''):(g.target||'');
  var targetFieldLabel=g.type==='maturity'?'만기 시 예상 수령액(원)':(g.type==='debt'?'원금(대출 시작 시 금액, 원)':'목표 금액(원)');
  md.innerHTML='<div class="md">'
    +'<div class="mdh"><h3>⚙️ 목표 수정</h3><button class="mdc" onclick="document.getElementById(\'edit-goal-md\').remove()">✕</button></div>'
    +'<div><label>목표 이름</label><input type="text" id="egoal-label" value="'+g.label.replace(/"/g,'&quot;')+'" class="md-input"></div>'
    +'<div class="mt8"><label>목표 종류</label><select id="egoal-type" onchange="onGoalTypeChange(\'egoal\')" class="md-input">'
    +'<option value="networth"'+(g.type==='networth'?' selected':'')+'>순자산 목표</option>'
    +'<option value="debt"'+(g.type==='debt'?' selected':'')+'>부채 상환 목표</option>'
    +'<option value="asset"'+(g.type==='asset'?' selected':'')+'>자산 모으기 목표</option>'
    +'<option value="maturity"'+(g.type==='maturity'?' selected':'')+'>만기 보험/적금 목표</option>'
    +'<option value="duration"'+(g.type==='duration'?' selected':'')+'>기간형 목표</option>'
    +'</select></div>'
    +'<div class="mt8" id="egoal-link-wrap" style="display:'+((g.type==='networth'||g.type==='duration')?'none':'')+'"><label id="egoal-link-label">'+(g.type==='debt'?'합칠 대출(여러 개 고를 수 있어요)':'연결할 항목')+'</label><select id="egoal-link" class="md-input" style="display:'+(g.type==='debt'?'none':'')+'">'+goalLinkOptions(g.type==='maturity'?'asset':((g.type==='networth'||g.type==='duration')?'debt':g.type),g.linkedName)+'</select><div id="egoal-debts-wrap" style="display:'+(g.type==='debt'?'':'none')+'">'+goalDebtChecksHtml('egoal',g.type==='debt'?goalLinkedNames(g):[])+'</div></div>'
    +'<div class="mt8" id="egoal-target-wrap" style="display:'+(g.type==='duration'?'none':'')+'"><label>'+targetFieldLabel+'</label><input type="number" id="egoal-target" value="'+targetFieldValue+'" placeholder="'+(g.type==='debt'?'비우면 지금 잔액 사용':'')+'" class="md-input"></div>'
    +'<div class="mt8" id="egoal-maturity-wrap" style="display:'+(g.type==='maturity'?'':'none')+'"><label>만기일(예상)</label><input type="date" id="egoal-maturity" value="'+(g.maturityDate||'')+'" class="md-input"></div>'
    +'<div class="mt8" id="egoal-startdate-wrap" style="display:'+(g.type==='duration'?'':'none')+'"><label>시작일(가입일)</label><input type="date" id="egoal-startdate" value="'+(g.startDate||'')+'" class="md-input"></div>'
    +'<div class="mt8" id="egoal-years-wrap" style="display:'+(g.type==='duration'?'':'none')+'"><label>목표 기간(년)</label><input type="number" id="egoal-years" value="'+(g.targetYears||'')+'" step="0.5" class="md-input"></div>'
    +'<div class="fx g8 mt8">'
    +'<button class="btn bp" onclick="confirmEditGoal('+i+')">💾 저장</button>'
    +'<button class="btn bg2" onclick="document.getElementById(\'edit-goal-md\').remove()">취소</button>'
    +'</div>'
    +'</div>';
  document.body.appendChild(md);
}
function confirmEditGoal(i){
  var old=GOALS[i];
  var label=document.getElementById('egoal-label').value.trim();
  if(!label){showToast('⚠️ 목표 이름을 입력해주세요.');return;}
  var type=document.getElementById('egoal-type').value;
  if(type==='duration'){
    var startDate=document.getElementById('egoal-startdate').value;
    var years=Number(document.getElementById('egoal-years').value)||0;
    if(!startDate||years<=0){showToast('⚠️ 시작일과 목표 기간을 입력해주세요.');return;}
    updateGoal(i,{label:label,type:'duration',startDate:startDate,targetYears:years});
    document.getElementById('edit-goal-md').remove();
    renderDash();
    showToast('✅ 목표가 수정됐어요!');
    return;
  }
  var linkedName=type!=='networth'?document.getElementById('egoal-link').value:null;
  var targetInputVal=Number(document.getElementById('egoal-target').value)||0;
  var target=type!=='debt'?targetInputVal:0;
  var goal={label:label,type:type,linkedName:linkedName,target:target};
  if(type==='maturity'){
    goal.maturityDate=document.getElementById('egoal-maturity').value||'';
  }
  // 원금을 비우면: 고른 대출이 예전과 같으면 원래 원금 유지, 바뀌었으면 지금 잔액 합계(0 입력도 직접 지정으로 인정)
  if(type==='debt'&&!goalDebtFields('egoal',goal,(old&&old.type==='debt'&&JSON.stringify(goalLinkedNames(old))===JSON.stringify(goalCheckedDebts('egoal')))?old.startBalance:0))return;
  updateGoal(i,goal);
  document.getElementById('edit-goal-md').remove();
  renderDash();
  showToast('✅ 목표가 수정됐어요!');
}
function deleteGoal(i){
  var g=GOALS[i];if(!g)return;
  if(!confirm('"'+g.label+'" 목표를 삭제할까요?'))return;
  removeGoal(i);
  renderDash();
  showToast('🗑️ 삭제됐어요.');
}

function loadBT(){
  var v=safeParse(localStorage.getItem(BT_KEY),null);
  if(Array.isArray(v)){
    BT=v.filter(function(b){return isPlainObj(b)&&typeof b.mid==='string'&&typeof b.sub==='string';});
  }else{
    // 처음 도입했거나 저장값이 깨졌을 때: 기존에 입력해뒀던 월별 예산값들을 그대로 항목으로 옮겨온다 (데이터 유실 방지)
    try{BT=migrateBTFromExistingBudgets();saveBT();}catch(e){BT=[];}
  }
}
// 예산 항목(BT)에는 있지만 카테고리 트리(CATS)엔 없는 소분류를 찾아서 자동 복구한다.
// 대분류(mid) 자체는 CATS에 존재하는데 소분류(sub)만 없는 경우에만 복구 대상으로 삼는다 -
// 대분류 자체가 없어진 경우(진짜 카테고리 개편)는 기존 "사라진 예산 항목" 안내로 남겨둬야 하므로 건드리지 않는다.
// 수입/저축 거래에 남아있는 지출유형(eval)을 비운다. 앱 시작 시 + 서버에서 데이터를 받은 직후에 호출한다.
// (서버 데이터가 로컬을 덮어쓰기 때문에, 시작 시 한 번만 정리하면 서버에 남은 오염 값이 다시 살아난다)
// 날짜 형식 검사: YYYY-MM-DD 이고 실제 달력에 있는 날짜인지(연도는 4자리, 1990~2099).
// 날짜칸(type=date)은 연도를 5자리까지 받아서 '32026-09-30' 같은 값이 저장되면 그 거래는 어느 달에도 잡히지 않았다.
function isValidYMD(s){
  if(typeof s!=='string'||!/^(19[9]\d|20\d\d)-\d{2}-\d{2}$/.test(s))return false;
  var y=+s.slice(0,4),m=+s.slice(5,7),d=+s.slice(8,10);
  if(m<1||m>12||d<1)return false;
  return d<=new Date(y,m,0).getDate();
}
// 자동차 할부 상환은 지출로 기록하되 성격은 '저축'으로 본다(갚은 원금만큼 부채가 줄어드는 상환이라, 대출 순상환과 같은 원칙).
// 저축률(수입−지출)은 type 기준이라 이 성격 값으로는 바뀌지 않는다.
function isCarLoanCat(mid,sub){return mid==='자동차'&&sub==='자동차 할부';}
// 2026-10-19 확인된 잘못 입력 거래 바로잡기(레이 확인). 잘못된 값과 정확히 같을 때만 고치므로 여러 번 실행해도 안전하다.
var LOTTO_FIX_IDS=['msh8lr6v4dom','msh8lr6vdp5f','msh8mcq78frj','msh8mcq74nyh'];
var KNOWN_TX_FIXES=[
  {id:'msh8mcvyngq6',field:'date',from:'2025-10-10470',to:'2025-09-30'}, // 가스비 21,880원: 메모 '9월 1일 / 9월 30일 두개'의 두 번째 결제
  {id:'mung8qdxg3r5',field:'date',from:'32026-09-30',to:'2026-09-30'},    // 커피 2,000원(레이 확인)
  {id:'msh8lr6v9ztq',field:'date',from:'2025-04-31',to:'2025-04-30'},     // 런닝 27,000원: 없는 날짜(4/31). 실제 날짜를 몰라 같은 달 마지막 날로(4월 합계는 그대로)
  {id:'ms8ar588fgpi',field:'memo',from:'G80 자동차 할부 할부(4/48)',to:'G80 자동차 할부 할부(3/48)'} // 2026-07은 3회차(시작월 2026-05)
];
function repairKnownTxs(){
  var db=loadDB();var changed=false;
  (db.txs||[]).forEach(function(t){
    KNOWN_TX_FIXES.forEach(function(f){if(t.id===f.id&&t[f.field]===f.from){t[f.field]=f.to;changed=true;}});
    if(t.type==='지출'&&isCarLoanCat(t.mid,t.sub)&&t.eval!=='저축'){t.eval='저축';changed=true;}
    // 2026-10-29 사용자 확인: 2025-04·05 로또 4건(투자손실)이 종류 '저축'으로 잘못 기록돼 순투자수입 계산에서 빠졌음 → 다른 로또와 같게(지출·투자·현금)
    if(LOTTO_FIX_IDS.indexOf(t.id)>=0&&t.type==='저축'&&isInvestLossTx(t)){t.type='지출';if(!t.eval)t.eval='투자';if(!t.payment)t.payment='현금';changed=true;}
  });
  if(changed){localStorage.setItem(DB_KEY,JSON.stringify(db));scheduleSync();}
  var fxChanged=false;
  if(Array.isArray(FX))FX.forEach(function(fi){if(fi.type==='지출'&&isCarLoanCat(fi.mid,fi.sub)&&fi.eval!=='저축'){fi.eval='저축';fxChanged=true;}});
  if(fxChanged)saveFX();
  return changed||fxChanged;
}
function normalizeEvalOfIncomeSaving(){
  var db=loadDB();var changed=false;
  (db.txs||[]).forEach(function(t){
    if((t.type==='수입'||t.type==='저축')&&t.eval){t.eval='';changed=true;}
  });
  if(changed){localStorage.setItem(DB_KEY,JSON.stringify(db));scheduleSync();}
  return changed;
}
// ── 마통 순상환 → 저축(대출상환) 자동 반영 ───────────────────────────
// 마통은 넣었다 뺐다를 자주 해서 거래를 일일이 입력하기 힘들다. 대신 자산 탭에 입력한 월별 마통 잔액만으로,
// "마통 합계가 전월보다 줄어든 만큼"을 그 달의 저축>대출상환 거래로 자동 기록한다.
// - 계좌별이 아니라 '합계'로 계산한다. (한 마통을 갚으면서 다른 마통을 새로 쓰는 갈아타기는 상환이 아니라서)
// - 합계가 늘어난 달은 기록하지 않는다. (빌린 건 수입/지출이 아니라 부채 증가일 뿐)
// - 그 달에 직접 입력한 대출상환(저축)이 있으면 중복을 피하려고 건너뛴다.
// - 전월 스냅샷이 없거나, 전월에 있던 마통 항목이 이번 달에 비어 있으면(입력 중) 계산하지 않는다.
// - 자동 기록 거래를 수정하면 '직접 입력'으로 바뀌고, 삭제하면 그 달은 다시 만들지 않는다.
var AUTO_MT_PREFIX='auto-mt-';
var AUTO_MT_OFF_KEY='gaegyebu_auto_mt_off';
var AUTO_MT_SKIP_KEY='gaegyebu_auto_mt_skip';
var AUTO_MT_FIRST_FLAG='gaegyebu_auto_mt_first_done_v1';
function isAutoMarTongOn(){return localStorage.getItem(AUTO_MT_OFF_KEY)!=='1';}
function isAutoMtTx(t){return !!(t&&t.auto&&String(t.id).indexOf(AUTO_MT_PREFIX)===0);}
function readAutoMtSkip(){return readObjKey(AUTO_MT_SKIP_KEY);}
function saveAutoMtSkip(m){localStorage.setItem(AUTO_MT_SKIP_KEY,JSON.stringify(m));scheduleSync();}
// 대출성 부채(마통·보험대출 등): 부채 항목 중 이름이 '마통'으로 시작하거나 '대출'이 들어간 것. 카드 결제금액/할부 잔액은 대출 상환이 아니라서 제외.
function getLoanNames(){return(AI||[]).filter(function(a){return a.d&&/^마통|대출/.test(a.n);}).map(function(a){return a.n;});}
function getMarTongNames(){return getLoanNames();}
// 순수 계산 함수(저장하지 않음) - 검증하기 쉽도록 분리해 둠
function computeAutoMarTongSavings(assets,txs,names,skip){
  var out=[];
  if(!names||!names.length)return out;
  var manual={};
  (txs||[]).forEach(function(t){
    if(!t.auto&&t.type==='저축'&&t.sub==='대출상환'&&t.date)manual[t.date.slice(0,7)]=true;
  });
  var now=new Date();
  var todayYm=now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0');
  var todayStr=todayYm+'-'+String(now.getDate()).padStart(2,'0');
  Object.keys(assets||{}).sort().forEach(function(cur){
    var prev=getPrevYM(cur);
    var a0=assets[prev],a1=assets[cur];
    if(!a0||!a1)return;
    var prevNames=names.filter(function(n){return a0[n]!==undefined;});
    if(!prevNames.length)return;
    if(prevNames.some(function(n){return a1[n]===undefined;}))return;
    if(manual[cur]||(skip&&skip[cur]))return;
    var sum0=0,sum1=0;
    names.forEach(function(n){sum0+=Number(a0[n])||0;sum1+=Number(a1[n])||0;});
    var dec=sum0-sum1;
    if(dec<=0)return;
    var lastDay=new Date(Number(cur.slice(0,4)),Number(cur.slice(5,7)),0).getDate();
    var date=cur+'-'+String(lastDay).padStart(2,'0');
    if(cur===todayYm&&todayStr<date)date=todayStr;
    out.push({id:AUTO_MT_PREFIX+cur,date:date,type:'저축',mid:'저축',sub:'대출상환',amount:dec,memo:'대출 순상환 (전월 대비 자동계산)',payment:'',eval:'',fixed:false,auto:true});
  });
  return out;
}
function syncAutoMarTongSavings(){
  try{
    var db=loadDB();var txs=db.txs||[];
    var desired=isAutoMarTongOn()?computeAutoMarTongSavings(db.assets||{},txs,getMarTongNames(),readAutoMtSkip()):[];
    var existing=txs.filter(isAutoMtTx);
    var same=existing.length===desired.length&&desired.every(function(d){
      return existing.some(function(e){return e.id===d.id&&e.date===d.date&&Number(e.amount)===d.amount&&e.memo===d.memo;});
    });
    if(same)return;
    // 처음 자동 기록이 생기기 직전에 체크포인트를 한 번 남겨서, 마음에 안 들면 "이전 기록"으로 되돌릴 수 있게 한다.
    if(!localStorage.getItem(AUTO_MT_FIRST_FLAG)&&desired.length){
      saveCheckpoint('마통 자동 저축 반영 직전');
      localStorage.setItem(AUTO_MT_FIRST_FLAG,'1');
    }
    db.txs=txs.filter(function(t){return !isAutoMtTx(t);}).concat(desired);
    saveDB(db);
  }catch(e){console.error('마통 자동 저축 계산 실패:',e);}
}
function setAutoMarTongSavings(on){
  if(on)localStorage.removeItem(AUTO_MT_OFF_KEY);else localStorage.setItem(AUTO_MT_OFF_KEY,'1');
  syncAutoMarTongSavings();
  renderAst();
  showToast(on?'🔁 대출 순상환 자동 저축을 켰어요.':'⏸️ 대출 순상환 자동 저축을 껐어요. (자동 기록은 삭제됐어요)');
}
// ── 입력 폼에서 새 카테고리/소분류 추가 ────────────────────────────
// 중분류 <select>(입력 폼 ti-mid, 수정 모달 em-mid)를 CATS 기준으로 다시 만든다. 새 카테고리를 만든 직후에도 호출한다.
function buildMidSelectOptions(){
  ['ti-mid','em-mid'].forEach(function(elId){
    var ms=document.getElementById(elId);if(!ms)return;
    var cur=ms.value;
    ms.innerHTML='<option value="">-- 선택 --</option>';
    ['지출','수입','저축'].forEach(function(g){
      var og=document.createElement('optgroup');og.label=g;
      Object.keys(CATS).forEach(function(m){
        if(CATS[m].p===g){var o=document.createElement('option');o.value=o.textContent=m;og.appendChild(o);}
      });
      ms.appendChild(og);
    });
    if(cur&&CATS[cur])ms.value=cur;
  });
}
function toggleTiNewCat(){
  var f=document.getElementById('ti-newcat-form');if(!f)return;
  var open=f.style.display==='none'||!f.style.display;
  f.style.display=open?'block':'none';
  if(open){
    var curMid=document.getElementById('ti-mid').value;
    var curP=curMid&&CATS[curMid]?CATS[curMid].p:'지출';
    document.getElementById('ti-nc-type').value=curP;
    onTiNcTypeChange(curMid);
    document.getElementById('ti-nc-res').innerHTML='';
  }
}
function onTiNcTypeChange(preferMid){
  var p=document.getElementById('ti-nc-type').value;
  var sel=document.getElementById('ti-nc-mid');
  sel.innerHTML='';
  Object.keys(CATS).forEach(function(m){
    if(CATS[m].p===p){var o=document.createElement('option');o.value=o.textContent=m;sel.appendChild(o);}
  });
  var no=document.createElement('option');no.value='__new__';no.textContent='➕ 새 카테고리 만들기';sel.appendChild(no);
  if(preferMid&&CATS[preferMid]&&CATS[preferMid].p===p)sel.value=preferMid;
  onTiNcMidChange();
}
function onTiNcMidChange(){
  var isNew=document.getElementById('ti-nc-mid').value==='__new__';
  document.getElementById('ti-nc-newmid-wrap').style.display=isNew?'':'none';
}
function submitTiNewCat(){
  var res=document.getElementById('ti-nc-res');
  function fail(msg){res.innerHTML='<span style="color:var(--rd)">⚠️ '+msg+'</span>';}
  var p=document.getElementById('ti-nc-type').value;
  var mid=document.getElementById('ti-nc-mid').value;
  var sub=document.getElementById('ti-nc-subname').value.trim();
  if(mid==='__new__'){
    var name=document.getElementById('ti-nc-midname').value.trim();
    var icon=document.getElementById('ti-nc-icon').value.trim();
    var r=addUserCategory(name,p,icon||'📌','#64748b');
    if(!r.ok)return fail(r.msg);
    mid=name;
    if(!sub)sub='기타'; // 소분류가 하나도 없는 중분류는 입력 폼에서 고를 수 없으니 기본 소분류를 만들어 준다
  }
  if(!mid)return fail('카테고리를 선택해주세요.');
  if(!sub)return fail('새 소분류 이름을 입력해주세요.');
  var r2=addSubCategory(mid,sub);
  if(!r2.ok)return fail(r2.msg);
  buildMidSelectOptions();
  document.getElementById('ti-mid').value=mid;
  onMid();
  document.getElementById('ti-sub').value=sub;
  onTiSubChange();
  ['ti-nc-midname','ti-nc-icon','ti-nc-subname'].forEach(function(id){document.getElementById(id).value='';});
  document.getElementById('ti-newcat-form').style.display='none';
  showToast('✅ "'+mid+' > '+sub+'" 추가하고 바로 선택해뒀어요!');
}
// ── 카테고리 삭제(영구) ──────────────────────────────────────────
// 기본 카테고리는 코드에 하드코딩돼 있어서 메모리에서만 지우면 새로고침 때 되살아나고, 서버의 오래된 거래가
// 삭제 전 카테고리로 되돌릴 수도 있다. 그래서 삭제를 "삭제한 카테고리 → 옮길 카테고리" 기록으로 영구 저장하고,
// 시작할 때/서버 데이터를 받을 때/가져오기 후마다 enforceDeletedCats()로 다시 적용한다.
//   키 형식: 'sub:대분류|소분류' 또는 'mid:대분류'  →  값: '옮길대분류|옮길소분류'
var CAT_DELETED_KEY='gaegyebu_deleted_cats';
function readCatDeleted(){return readObjKey(CAT_DELETED_KEY);}
function saveCatDeleted(m){localStorage.setItem(CAT_DELETED_KEY,JSON.stringify(m));scheduleSync();}
function clearCatDeletedFor(mid,sub){
  var reg=readCatDeleted(),ch=false;
  if(sub){if(reg['sub:'+mid+'|'+sub]){delete reg['sub:'+mid+'|'+sub];ch=true;}}
  else{Object.keys(reg).forEach(function(k){if(k==='mid:'+mid||k.indexOf('sub:'+mid+'|')===0){delete reg[k];ch=true;}});}
  if(ch)saveCatDeleted(reg);
}
// 삭제된 카테고리의 최종 이동처를 찾는다(이동처가 나중에 또 삭제됐을 수 있어 체인을 따라가되, 순환 방지로 6단계까지만).
function resolveCatRedirect(mid,sub,reg){
  for(var n=0;n<6;n++){
    var to=reg['sub:'+mid+'|'+sub]||reg['mid:'+mid];
    if(!to)break;
    var p=to.split('|');
    if(p[0]===mid&&p[1]===sub)break;
    mid=p[0];sub=p[1];
  }
  return{mid:mid,sub:sub};
}
function buildSearchMidOptions(){
  var sm=document.getElementById('s-mid');if(!sm)return;
  var cur=sm.value;
  sm.innerHTML='<option value="">전 카테고리</option>';
  Object.keys(CATS).forEach(function(m){var o=document.createElement('option');o.value=o.textContent=m;sm.appendChild(o);});
  if(cur&&CATS[cur])sm.value=cur;
}
// 삭제 기록을 모든 곳에 (다시) 적용한다. 몇 번을 불러도 결과가 같다(멱등).
function enforceDeletedCats(){
  var reg=readCatDeleted();
  var stats={tx:0,fx:0,ins:0,bt:0,cats:0};
  var keys=Object.keys(reg);
  if(!keys.length)return stats;
  function isDel(mid,sub){return !!(reg['sub:'+mid+'|'+sub]||reg['mid:'+mid]);}
  // 1) 카테고리 목록(메모리)
  keys.forEach(function(k){
    if(k.indexOf('sub:')===0){
      var p=k.slice(4).split('|');var cat=CATS[p[0]];
      if(cat){var ix=cat.s.indexOf(p[1]);if(ix>=0){cat.s.splice(ix,1);stats.cats++;}}
    }else if(k.indexOf('mid:')===0){
      var m=k.slice(4);if(CATS[m]){delete CATS[m];stats.cats++;}
    }
  });
  // 2) 저장소(사용자 카테고리 / 추가 소분류) - 서버 병합으로 되살아난 항목도 정리
  var ul=readUserCatsRaw(),ulCh=false;
  ul=ul.filter(function(cu){
    if(!cu)return false;
    if(reg['mid:'+cu.mid]){ulCh=true;return false;}
    var b=(cu.s||[]).length;cu.s=(cu.s||[]).filter(function(s){return !reg['sub:'+cu.mid+'|'+s];});
    if(cu.s.length!==b)ulCh=true;
    return true;
  });
  if(ulCh)saveUserCats(ul);
  var ex=readExtraSubsRaw(),exCh=false;
  Object.keys(ex).forEach(function(m){
    if(reg['mid:'+m]){delete ex[m];exCh=true;return;}
    var b=(ex[m]||[]).length;ex[m]=(ex[m]||[]).filter(function(s){return !reg['sub:'+m+'|'+s];});
    if(ex[m].length!==b)exCh=true;
  });
  if(exCh)saveExtraSubs(ex);
  // 3) 거래 + 월별 예산 입력값
  var db=loadDB(),dbCh=false;
  (db.txs||[]).forEach(function(t){
    if(isDel(t.mid,t.sub)){
      var r=resolveCatRedirect(t.mid,t.sub,reg);
      if(r.mid!==t.mid||r.sub!==t.sub){t.mid=r.mid;t.sub=r.sub;stats.tx++;dbCh=true;}
    }
  });
  if(db.budgets){
    Object.keys(db.budgets).forEach(function(ym){
      var bm=db.budgets[ym]||{};
      Object.keys(bm).forEach(function(m){
        if(reg['mid:'+m]){delete bm[m];dbCh=true;return;}
        Object.keys(bm[m]||{}).forEach(function(s){if(reg['sub:'+m+'|'+s]){delete bm[m][s];dbCh=true;}});
      });
    });
  }
  if(dbCh)saveDB(db);
  // 4) 예산 항목(BT) - 삭제한 카테고리의 예산 설정은 함께 삭제
  var btB=BT.length;BT=BT.filter(function(b){return !isDel(b.mid,b.sub);});
  if(BT.length!==btB){stats.bt=btB-BT.length;saveBT();}
  // 5) 고정거래(FX) - 이동처로 옮기고, 옮긴 결과가 기존 항목과 똑같아지면 중복 제거
  var fxCh=false,seen={},nf=[];
  FX.forEach(function(fi){
    var moved=false;
    if(isDel(fi.mid,fi.sub)){var r=resolveCatRedirect(fi.mid,fi.sub,reg);if(r.mid!==fi.mid||r.sub!==fi.sub){fi.mid=r.mid;fi.sub=r.sub;moved=true;stats.fx++;fxCh=true;}}
    var key=fi.mid+'|'+fi.sub+'|'+(fi.memo||'');
    if(moved&&seen[key])return;
    seen[key]=true;nf.push(fi);
  });
  if(fxCh){FX=nf;saveFX();}
  // 6) 할부
  if(typeof INSTALLMENTS!=='undefined'&&INSTALLMENTS.length){
    var insCh=false;
    INSTALLMENTS.forEach(function(ins){
      if(isDel(ins.mid,ins.sub)){var r=resolveCatRedirect(ins.mid,ins.sub,reg);if(r.mid!==ins.mid||r.sub!==ins.sub){ins.mid=r.mid;ins.sub=r.sub;stats.ins++;insCh=true;}}
    });
    if(insCh)saveIns();
  }
  // 7) 고정거래 예상일 수정값(키: 대분류|소분류|메모|YYYY-MM)
  var ov=readFixedDateOverrides(),ovCh=false,nov={};
  Object.keys(ov).forEach(function(k){
    var mm=k.match(/^([^|]*)\|([^|]*)\|(.*)\|(\d{4}-\d{2})$/);
    if(mm&&isDel(mm[1],mm[2])){var r=resolveCatRedirect(mm[1],mm[2],reg);nov[r.mid+'|'+r.sub+'|'+mm[3]+'|'+mm[4]]=ov[k];ovCh=true;}
    else nov[k]=ov[k];
  });
  if(ovCh)saveFixedDateOverrides(nov);
  if(stats.cats||stats.tx||stats.fx||stats.ins||stats.bt){buildMidSelectOptions();buildSearchMidOptions();}
  return stats;
}
// 이전 기록으로 되돌릴 때: 기본 카테고리 원본 + 저장된 사용자 카테고리/추가 소분류 + (되돌려진) 삭제 기록으로 CATS를 처음부터 다시 만든다.
function rebuildCatsFromStores(){
  Object.keys(CATS).forEach(function(k){delete CATS[k];});
  Object.keys(CATS_DEFAULT).forEach(function(k){CATS[k]={p:CATS_DEFAULT[k].p,s:CATS_DEFAULT[k].s.slice()};});
  loadUserCats();loadExtraSubs();
  enforceDeletedCats();
  buildMidSelectOptions();buildSearchMidOptions();
}
// 코드가 이름으로 직접 참조해서 지우면 통계가 깨지는 소분류/대분류는 삭제를 막는다.
var PROTECTED_SUBS={'금융지출|투자손실':'투자 손익 계산에 쓰이는 항목이라','수입|투자수입':'투자 손익 계산에 쓰이는 항목이라','저축|대출상환':'마통 자동 저축·대출 상환 통계에 쓰이는 항목이라'};
var PROTECTED_MIDS={'수입':'기본 구조라','저축':'기본 구조라'};
function getCatDeleteDestOptions(mid,sub){
  var out=[];if(!CATS[mid])return out;
  var p=CATS[mid].p;
  Object.keys(CATS).forEach(function(m){
    if(CATS[m].p!==p)return;
    CATS[m].s.forEach(function(s){
      if(sub?(m===mid&&s===sub):(m===mid))return;
      out.push({mid:m,sub:s});
    });
  });
  return out;
}
function getCatDeleteBlockReason(mid,sub){
  var cat=CATS[mid];
  if(!cat)return '이미 없는 카테고리예요.';
  if(sub){
    if(PROTECTED_SUBS[mid+'|'+sub])return '"'+mid+' > '+sub+'"는 '+PROTECTED_SUBS[mid+'|'+sub]+' 삭제할 수 없어요.';
    if(cat.s.length<=1)return '"'+mid+'"의 마지막 소분류라서 삭제할 수 없어요. 카테고리 전체를 지우려면 카드 제목의 🗑️를 눌러주세요.';
  }else{
    if(PROTECTED_MIDS[mid])return '"'+mid+'"는 '+PROTECTED_MIDS[mid]+' 삭제할 수 없어요.';
    var bad=cat.s.filter(function(s){return PROTECTED_SUBS[mid+'|'+s];});
    if(bad.length)return '"'+mid+'"에는 삭제할 수 없는 항목('+bad.join(', ')+')이 있어서 통째로 지울 수 없어요.';
  }
  if(!getCatDeleteDestOptions(mid,sub).length)return '내역을 옮길 다른 카테고리가 없어서 삭제할 수 없어요.';
  return '';
}
function countCatUsage(mid,sub){
  var u={tx:0,fx:0,ins:0,bt:0,first:'',last:''};
  (loadDB().txs||[]).forEach(function(t){
    if(t.mid===mid&&(!sub||t.sub===sub)){u.tx++;if(!u.first||t.date<u.first)u.first=t.date;if(!u.last||t.date>u.last)u.last=t.date;}
  });
  u.fx=FX.filter(function(f){return f.mid===mid&&(!sub||f.sub===sub);}).length;
  u.ins=(typeof INSTALLMENTS!=='undefined'?INSTALLMENTS:[]).filter(function(i){return i.mid===mid&&(!sub||i.sub===sub);}).length;
  u.bt=BT.filter(function(b){return b.mid===mid&&(!sub||b.sub===sub);}).length;
  return u;
}
function escCatHtml(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function openDeleteCategory(mid,sub,ym){
  var why=getCatDeleteBlockReason(mid,sub);
  var isRow=!!sub;
  if(why&&!isRow){showToast('⚠️ '+why);return;}
  var ex=document.getElementById('del-cat-md');if(ex)ex.remove();
  window.__delCat={mid:mid,sub:sub,ym:ym};
  var u=countCatUsage(mid,sub);
  var title=sub?(mid+' > '+sub):(mid+' (소분류 '+CATS[mid].s.length+'개 전체)');
  var opts=why?[]:getCatDeleteDestOptions(mid,sub);
  // 기본 이동처: 같은 대분류의 "기타…" 소분류 > 같은 대분류의 다른 소분류 > 같은 종류의 "기타…" > 첫 번째
  var defIdx=0,best=-1;
  opts.forEach(function(o,i){
    var score=(o.mid===mid?2:0)+(o.sub.indexOf('기타')===0?1:0);
    if(score>best){best=score;defIdx=i;}
  });
  var optHtml='',lastMid=null;
  opts.forEach(function(o,i){
    if(o.mid!==lastMid){if(lastMid!==null)optHtml+='</optgroup>';optHtml+='<optgroup label="'+escCatHtml((CE[o.mid]||'')+' '+o.mid)+'">';lastMid=o.mid;}
    optHtml+='<option value="'+escCatHtml(o.mid+'|'+o.sub)+'"'+(i===defIdx?' selected':'')+'>'+escCatHtml(o.mid+' > '+o.sub)+'</option>';
  });
  if(lastMid!==null)optHtml+='</optgroup>';
  var usage='거래 '+u.tx+'건'+(u.tx?' ('+u.first+' ~ '+u.last+')':'')+(u.fx?' · 고정거래 '+u.fx+'개':'')+(u.ins?' · 할부 '+u.ins+'개':'');
  var md=document.createElement('div');md.className='mdbg on';md.id='del-cat-md';
  md.innerHTML='<div class="md">'
    +'<div class="mdh"><h3>🗑️ 카테고리 삭제</h3><button class="mdc" onclick="document.getElementById(\'del-cat-md\').remove()">✕</button></div>'
    +'<div style="font-size:14px;font-weight:800;margin-bottom:8px">'+escCatHtml(title)+'</div>'
    +(isRow?'<div style="display:flex;flex-direction:column;gap:6px;margin-bottom:10px;font-size:12px">'
      +'<label style="display:flex;gap:6px;align-items:flex-start;cursor:pointer"><input type="radio" name="dcat-mode" value="full" onchange="onDelCatModeChange()"'+(why?' disabled':' checked')+'><span><b>카테고리 완전 삭제</b> — 이 카테고리로 입력된 내역은 다른 카테고리로 옮겨요</span></label>'
      +'<label style="display:flex;gap:6px;align-items:flex-start;cursor:pointer"><input type="radio" name="dcat-mode" value="budget" onchange="onDelCatModeChange()"'+(why?' checked':'')+'><span><b>예산 설정만 삭제</b> — 카테고리는 그대로 두고 예산 금액만 지워요</span></label>'
      +'</div>':'')
    +(why?'<div class="al wrn" style="font-size:11px">'+escCatHtml(why)+'</div>':'')
    +'<div id="dcat-full-wrap" style="'+(why?'display:none':'')+'">'
      +'<div class="al inf" style="font-size:11px;line-height:1.55">이 카테고리로 입력돼 있던 <b>'+usage+'</b>을(를) 아래 카테고리로 <b>옮겨요</b>. 이 카테고리의 예산 설정은 함께 삭제되고, 앞으로 가져오기 등으로 이 이름이 들어와도 아래 카테고리로 정리돼요.</div>'
      +'<label>옮길 카테고리 <span style="font-weight:400;color:var(--mu)">(같은 종류만 선택 가능)</span></label>'
      +'<select id="dcat-dest" class="md-input">'+optHtml+'</select>'
      +'<div style="font-size:11px;color:var(--mu);margin-top:6px">삭제 직전 상태는 "🕐 이전 기록"에 자동 저장돼서 되돌릴 수 있어요.</div>'
    +'</div>'
    +'<div class="fx g8 mt8"><button class="btn bp" onclick="confirmDeleteCategory()">🗑️ 삭제</button><button class="btn bg2" onclick="document.getElementById(\'del-cat-md\').remove()">취소</button></div>'
    +'</div>';
  document.body.appendChild(md);
}
function onDelCatModeChange(){
  var chk=document.querySelector('input[name="dcat-mode"]:checked');
  var w=document.getElementById('dcat-full-wrap');
  if(w)w.style.display=(chk&&chk.value==='budget')?'none':'';
}
function confirmDeleteCategory(){
  var st=window.__delCat;if(!st)return;
  var chk=document.querySelector('input[name="dcat-mode"]:checked');
  var mode=chk?chk.value:'full';
  var label=st.sub?(st.mid+' > '+st.sub):st.mid;
  if(mode==='budget'){
    // 같은 대분류|소분류의 예산 항목은 전부 지운다(혹시 중복돼 있어도 일부만 남지 않도록 뒤에서부터 제거)
    for(var bi=BT.length-1;bi>=0;bi--){if(BT[bi].mid===st.mid&&BT[bi].sub===st.sub)removeBudgetTemplateItem(bi);}
    if(st.ym)clearBudgetItem(st.ym,st.mid,st.sub);
    document.getElementById('del-cat-md').remove();
    renderBud();
    showToast('🗑️ "'+label+'" 예산 설정을 삭제했어요.');
    return;
  }
  var destSel=document.getElementById('dcat-dest');
  var dv=destSel?destSel.value:'';
  if(!dv){showToast('⚠️ 옮길 카테고리를 선택해주세요.');return;}
  var dp=dv.split('|');
  var r=deleteCategoryNow(st.mid,st.sub,dp[0],dp[1]);
  if(!r.ok){showToast('⚠️ '+r.msg);return;}
  document.getElementById('del-cat-md').remove();
  showToast('🗑️ "'+label+'" 삭제 완료 · 거래 '+r.usage.tx+'건을 "'+r.dest+'"로 옮겼어요');
}
function deleteCategoryNow(mid,sub,destMid,destSub){
  var why=getCatDeleteBlockReason(mid,sub);
  if(why)return{ok:false,msg:why};
  var okDest=getCatDeleteDestOptions(mid,sub).some(function(o){return o.mid===destMid&&o.sub===destSub;});
  if(!okDest)return{ok:false,msg:'옮길 카테고리가 올바르지 않아요.'};
  var usage=countCatUsage(mid,sub);
  saveCheckpoint('카테고리 삭제 직전: '+mid+(sub?' > '+sub:''));
  var reg=readCatDeleted();
  reg[sub?('sub:'+mid+'|'+sub):('mid:'+mid)]=destMid+'|'+destSub;
  saveCatDeleted(reg);
  var stats=enforceDeletedCats();
  // 지금 입력 폼에서 삭제한 카테고리를 고르고 있었다면 선택을 풀어준다
  var tm=document.getElementById('ti-mid');
  if(tm&&!tm.value){onMid();}
  renderBud();
  return{ok:true,usage:usage,stats:stats,dest:destMid+' > '+destSub};
}
function recoverOrphanedBTCategories(){
  var recovered=false;
  BT.forEach(function(item){
    var cat=CATS[item.mid];
    if(!cat)return; // 대분류 자체가 없으면 손대지 않음(진짜 카테고리 개편 케이스)
    if(cat.s.indexOf(item.sub)>=0)return; // 이미 정상적으로 있으면 스킵
    cat.s.push(item.sub);
    // 기본 카테고리의 소분류 복구분은 EXTRA_SUBS에 영구 저장해서, 다음부턴 이 복구 로직 없이도 유지되게 한다.
    var map=readExtraSubsRaw();
    if(!map[item.mid])map[item.mid]=[];
    if(map[item.mid].indexOf(item.sub)<0){map[item.mid].push(item.sub);recovered=true;}
    saveExtraSubs(map);
  });
  if(recovered)console.log('[가계부] 예산 항목에만 있던 카테고리를 자동 복구했어요.');
}
// 일회성 정정: "커피"를 "커피/음료"로 이름을 바꿨는데, 그때 만든 일괄변경 기능이 그 시점 "이후"에
// 수정한 예산 항목에만 적용돼서, 이미 예전부터 "커피"로 입력돼 있던 과거 거래들은 안 바뀐 채 남아있었다.
// 이번엔 남은 "커피" 거래를 전부 "커피/음료"로 먼저 바꾸고, 그 다음 카테고리 목록도 정리한다.
// (v2로 새로 만든 이유: 이전 버전(v1)은 카테고리 목록 정리만 했고, 거래 자체를 바꾸는 부분이 없었음)
var COFFEE_RENAME_CLEANUP_FLAG_V2='gaegyebu_coffee_rename_cleanup_v2';
function cleanupCoffeeRename(){
  // v3: 앞서 정리해도 새로고침하면 "커피"가 기본 카테고리로 되살아나던 문제를 영구 삭제 기록으로 마무리한다(1회).
  if(!localStorage.getItem('gaegyebu_coffee_rename_cleanup_v3')){
    localStorage.setItem('gaegyebu_coffee_rename_cleanup_v3','1');
    if(CATS['식비']&&CATS['식비'].s.indexOf('커피/음료')>=0){
      var rgc=readCatDeleted();
      if(!rgc['sub:식비|커피']){rgc['sub:식비|커피']='식비|커피/음료';saveCatDeleted(rgc);}
    }
  }
  if(localStorage.getItem(COFFEE_RENAME_CLEANUP_FLAG_V2))return;
  localStorage.setItem(COFFEE_RENAME_CLEANUP_FLAG_V2,'1');
  var db=loadDB();
  var txs=db.txs||[];
  var changedCount=0;
  txs.forEach(function(t){
    if(t.mid==='식비'&&t.sub==='커피'){t.sub='커피/음료';changedCount++;}
  });
  if(changedCount>0){
    saveDB(db);
    console.log('[가계부] "식비 > 커피" 거래 '+changedCount+'건을 "커피/음료"로 일괄 변경했어요.');
  }
  // BT(예산 항목)에도 아직 "커피"로 남은 게 있으면 "커피/음료"로 맞춰준다(둘 다 있으면 커피 쪽을 지움).
  var btCoffeeIdx=BT.findIndex(function(b){return b.mid==='식비'&&b.sub==='커피';});
  if(btCoffeeIdx>=0){
    var hasCoffeeDrink=BT.some(function(b){return b.mid==='식비'&&b.sub==='커피/음료';});
    if(hasCoffeeDrink)BT.splice(btCoffeeIdx,1);
    else BT[btCoffeeIdx].sub='커피/음료';
    saveBT();
  }
  if(CATS['식비']&&CATS['식비'].s.indexOf('커피')>=0&&CATS['식비'].s.indexOf('커피/음료')>=0){
    removeSubCategoryIfUnused('식비','커피',-1);
    console.log('[가계부] "식비 > 커피" 이름 변경 잔재를 정리했어요.');
  }
}
// 데이터 정정: "투자손실/투자수입" 거래인데 fixed:true(고정거래)로 잘못 표시된 것이 있었음(수동 입력 실수로 추정).
// 투자손익은 매달 금액이 다른 비정기 거래라 고정거래일 수가 없는데, 이게 fixed=true면
// - 지출타입(금융지출>투자손실)인 경우 isFixed(t)가 true를 반환해서, 비상금 커버리지의 "평균 고정지출" 계산에 잘못 합산됨
// 실행 1회만 하고 다시 실행 안 되도록 플래그로 막는다.
var FIX_INVEST_FIXED_FLAG='gaegyebu_fix_invest_fixed_v1';
function fixMisflaggedInvestTxFixed(){
  if(localStorage.getItem(FIX_INVEST_FIXED_FLAG))return;
  var db=loadDB();var txs=db.txs||[];
  var fixed=0;
  txs.forEach(function(t){
    if((t.sub==='투자손실'||t.sub==='투자수입')&&t.fixed){
      t.fixed=false;fixed++;
    }
  });
  if(fixed>0)saveDB(db);
  localStorage.setItem(FIX_INVEST_FIXED_FLAG,'1');
  if(fixed>0)console.log('[가계부] 투자손익 거래 중 잘못 고정거래로 표시된 '+fixed+'건을 정정했어요.');
}
function migrateBTFromExistingBudgets(){
  var db=loadDB();
  var budgets=db.budgets||{};
  var items={}; // 'mid|sub' → {mid,sub,amount} (가장 최근 달에 입력된 값을 기본값으로 사용)
  Object.keys(budgets).sort().forEach(function(ym){
    var bym=budgets[ym]||{};
    Object.keys(bym).forEach(function(mid){
      Object.keys(bym[mid]||{}).forEach(function(sub){
        var amt=Number(bym[mid][sub])||0;
        if(amt>0)items[mid+'|'+sub]={mid:mid,sub:sub,amount:amt};
      });
    });
  });
  return Object.keys(items).map(function(k){return items[k];});
}
function saveBT(){localStorage.setItem(BT_KEY,JSON.stringify(BT));scheduleSync();}
function addBudgetTemplateItem(item){BT.push(item);saveBT();}
function updateBudgetTemplateItem(i,item){BT[i]=item;saveBT();}
function removeBudgetTemplateItem(i){BT.splice(i,1);saveBT();}
// 예산탭이 수입/저축 목표도 지원하게 된 뒤 처음 접속하는 기존 사용자를 위한 1회성 백필용 초기값.
// ⚠️ 이 배열은 백필(최초 1회) 용도로만 쓴다. 실제 목표값은 예산탭(BT)에 저장된 값이 항상 최신이므로,
//    화면 표시용 로직(renderAnnual 등)에서는 절대 이 배열을 직접 참조하지 말고 getEffectiveBudget()을 통해야 한다.
//    (과거에 renderAnnual이 이 배열을 직접 참조해서, 예산탭에서 값을 고쳐도 연간결산엔 반영 안 되는 버그가 있었음)
var ANNUAL_INCOME_GOALS=[
  {sub:'레드윗 급여', goal:38890404},{sub:'AZ 급여',goal:18000000},
  {sub:'투자수입',goal:6000000},{sub:'돌보미수입',goal:3600000},
  {sub:'보험금수입',goal:2400000},{sub:'중고거래수입',goal:2300000},{sub:'기타수입',goal:2400000}
];
var ANNUAL_SAVING_GOALS=[
  {sub:'주택청약',goal:1040000},{sub:'ISA',goal:1200000},{sub:'IRP',goal:1500000},
  {sub:'연금저축펀드',goal:2000000},{sub:'종신(KDB)',goal:1203957},
  {sub:'종신(라이나)',goal:1345767},{sub:'대출상환',goal:20400000}
];
// 이미 수입/저축 항목이 하나라도 BT에 있으면(직접 추가했든, 이미 백필됐든) 다시 건드리지 않는다.
function backfillIncomeSavingsGoals(){
  var hasNonExpense=BT.some(function(b){var cat=CATS[b.mid];return cat&&(cat.p==='수입'||cat.p==='저축');});
  if(hasNonExpense)return;
  var added=false;
  ANNUAL_INCOME_GOALS.forEach(function(g){
    if(BT.some(function(b){return b.mid==='수입'&&b.sub===g.sub;}))return;
    BT.push({mid:'수입',sub:g.sub,amount:Math.round(g.goal/12/1000)*1000});
    added=true;
  });
  ANNUAL_SAVING_GOALS.forEach(function(g){
    if(BT.some(function(b){return b.mid==='저축'&&b.sub===g.sub;}))return;
    BT.push({mid:'저축',sub:g.sub,amount:Math.round(g.goal/12/1000)*1000});
    added=true;
  });
  if(added)saveBT();
}
// 현재 CATS 구조상 유효한 항목인지 (카테고리 개편으로 mid/sub가 사라졌는지) 확인
function isBTItemValid(item){
  var cat=CATS[item.mid];
  return!!(cat&&cat.s.indexOf(item.sub)>=0);
}
// 특정 월에 "실제로 적용되는" 예산/목표 계산: 이번달 명시값 > 항목 기본값 > 전월실적 95% 순으로 우선.
// wantType('지출' 또는 '저축')으로 지출예산과 저축목표를 분리해서 계산 - 둘의 의미(초과=나쁨 vs 초과=좋음)가 다르기 때문.
// renderBud(월별 화면)와 renderAnnual(연간 결산)이 같은 로직을 공유해서 두 탭 숫자가 항상 일치하게 한다.
function getEffectiveBudget(ym,wantType){
  wantType=wantType||'지출';
  var bg=getBudget(ym);
  var prevTxs=getTxs(getPrevYM(ym));
  var bySub={},byMid={},tags={},total=0;
  BT.forEach(function(item){
    if(!isBTItemValid(item))return;
    var cat=CATS[item.mid];
    if(!cat||cat.p!==wantType)return;
    var bgm=bg[item.mid]||{};
    var amt,tag;
    if(bgm[item.sub]!==undefined){amt=bgm[item.sub];tag='explicit';}
    else if(item.amount>=0){amt=item.amount;tag='template';}
    else{
      var prevActual=0;
      prevTxs.forEach(function(t){prevActual+=budgetLineAmt(t,wantType,item.mid,item.sub);});
      if(wantType==='지출'){
        amt=prevActual>0?Math.round(prevActual*0.95/1000)*1000:0;
        tag=prevActual>0?'prev95':null;
      }else{
        // 수입/저축 목표를 굳이 5% 깎아서 제안하면 "덜 벌고 덜 모으기"를 유도하는 셈이라, 전월과 동일한 금액을 기본 제안
        amt=prevActual>0?Math.round(prevActual/1000)*1000:0;
        tag=prevActual>0?'prev100':null;
      }
    }
    var key=item.mid+'|'+item.sub;
    bySub[key]=amt;tags[key]=tag;
    byMid[item.mid]=(byMid[item.mid]||0)+amt;
    total+=amt;
  });
  return{bySub:bySub,byMid:byMid,tags:tags,total:total};
}
function getAssets(ym){var db=loadDB();return(db.assets&&db.assets[ym])||{};}
function saveAssetItem(ym,name,amt){var db=loadDB();if(!db.assets)db.assets={};if(!db.assets[ym])db.assets[ym]={};db.assets[ym][name]=amt;saveDB(db);syncAutoMarTongSavings();}
function getAllMonths(){var all=loadDBRO().txs||[];var m={};all.forEach(function(t){if(t.date)m[t.date.slice(0,7)]=true;});return Object.keys(m).sort();}
function isFixed(tx){return tx.fixed||FX_KEYS.indexOf(tx.mid+'|'+tx.sub+'|'+tx.memo)>=0;}
// 고정수입(근로) 판정: "고정거래 목록에 등록됐는지"와는 별개로, 실제로 매달 끊이지 않는 근로소득만 고정으로 본다.
// (AZ 급여/투자수입/돌보미수입은 FX에 등록되어 있어도 사실상 변동수입이라 여기서 제외)
var FIXED_INCOME_SUBS=['레드윗 급여'];
function isFixedIncome(tx){return FIXED_INCOME_SUBS.indexOf(tx.sub)>=0;}
function getCumulativeSavings(sub,ym){
  var db=loadDB();var txs=db.txs||[];var sum=0;
  txs.forEach(function(t){
    if(t.type==='저축'&&t.sub===sub&&t.date&&t.date.slice(0,7)<=ym)sum+=Number(t.amount)||0;
  });
  return sum;
}
function getAssetItemValue(a,am,ym){
  if(a.autoSub&&ym)return getCumulativeSavings(a.autoSub,ym)+(Number(a.autoOffset)||0);
  return Number(am[a.n])||0;
}
function calibrateAutoAsset(i){
  var a=AI[i];if(!a||!a.autoSub)return;
  var ym=gYM();
  var raw=getCumulativeSavings(a.autoSub,ym);
  var cur=raw+(Number(a.autoOffset)||0);
  var input=prompt('"'+a.n+'"의 지금 실제 잔액(은행/증권사 앱에서 확인한 값)을 입력해주세요.\n(거래 기록만 더한 값은 '+ff(raw)+'원, 이자/수익 반영 전이라 실제랑 다를 수 있어요)', cur||'');
  if(input===null)return;
  var trueVal=Number(String(input).replace(/[^0-9.-]/g,''));
  if(isNaN(trueVal)){showToast('⚠️ 숫자를 입력해주세요.');return;}
  AI[i].autoOffset=trueVal-raw;
  saveAI();
  renderAst();
  showToast('✅ 보정 완료! 이제부터 이 차이만큼 자동으로 더해서 보여드려요.');
}
// ── 과거 이름으로 남은 부채 ──────────────────────────────────────────────
// 이름이 바뀌거나 구조가 바뀌어서 지금 자산 목록엔 없지만, 과거 자산 스냅샷에 남아 있는 "부채" 기록들.
// 순자산에 포함하되, 같은 부채를 두 번 세지 않도록 달마다 한쪽만 쓴다.
//  · 신용카드 미결제: 지금은 카드별 항목으로 쪼개져 있다. 그 달에 카드별 항목에 값이 있으면 같은 부채라서 옛 값은 쓰지 않는다.
//  · 자동차 할부 잔액: 지금은 할부 계산기(G80)가 대신한다. 옛 값이 있는 달은 계산 대신 직접 적은 옛 값을 쓴다(같은 대출).
var LEGACY_CARD_NAME='신용카드 미결제';
var LEGACY_CARD_NEW=['하나카드 결제금액','신한카드 결제금액','롯데카드 결제금액'];
var LEGACY_CAR_NAME='자동차 할부 잔액';
var LEGACY_CAR_INSTALLMENT='G80 자동차 할부';
function getLegacyDebts(am){
  am=am||{};
  var card=Number(am[LEGACY_CARD_NAME])||0,car=Number(am[LEGACY_CAR_NAME])||0;
  var newHas=LEGACY_CARD_NEW.some(function(n){return(Number(am[n])||0)>0;});
  return{card:(card>0&&!newHas)?card:0,cardRaw:card,cardDup:card>0&&newHas,car:car>0?car:0};
}
function calcNW(am,ym){
  var ta=AI.filter(function(a){return!a.d;}).reduce(function(s,a){return s+getAssetItemValue(a,am,ym);},0);
  var td=AI.filter(function(a){return a.d;}).reduce(function(s,a){return s+getAssetItemValue(a,am,ym);},0);
  var lg=getLegacyDebts(am);
  var insDebt=0;
  if(ym&&typeof INSTALLMENTS!=='undefined'){
    INSTALLMENTS.forEach(function(item){
      var st=getInsStatus(item,ym);
      // 직접 적어둔 옛 자동차 할부 잔액이 있는 달은 그 값을 쓴다(할부 계산과 더하면 같은 대출이 두 번 잡힘)
      if(lg.car>0&&item.name===LEGACY_CAR_INSTALLMENT)insDebt+=lg.car;
      // 할부가 시작되기 전 달에는 아직 대출이 없으므로 0원(예전엔 원금 전액이 과거 모든 달의 부채로 잡혔다)
      else insDebt+=st.notStarted?0:st.remaining;
    });
  }
  td+=insDebt+lg.card;
  return{ta:ta,td:td,nw:ta-td,insDebt:insDebt,legacyCard:lg.card,legacyCar:lg.car};
}
function isInvestLossTx(t){return t.mid==='금융지출'&&t.sub==='투자손실';}
// ── 순투자수입 규칙 ──────────────────────────────────────────────
// 투자손실(금융지출>투자손실)은 생활비 지출이 아니라 "투자수입의 마이너스"로 본다.
// 그래서 수입 합계·누적 수입·항목별 수입에서는 투자수입에서 투자손실을 뺀 값(순투자수입)을 쓰고,
// 지출 실적(예산·카테고리 순위·이상치)에서는 지금처럼 뺀다. (예전엔 손실이 수입에도 지출에도 안 잡혀 수입·저축률이 부풀었다)
// 손실로 치는 건 종류가 '지출'인 투자손실만(월 요약 getMonthSummary와 같은 기준)
function isIncomeLoss(t){return t.type==='지출'&&isInvestLossTx(t);}
function incomeAmt(t){if(t.type==='수입')return Number(t.amount)||0;if(isIncomeLoss(t))return -(Number(t.amount)||0);return 0;}
function isIncomeLike(t){return t.type==='수입'||isIncomeLoss(t);}
function incomeSubOf(t){return isIncomeLoss(t)?'투자수입':t.sub;}
// 예산 줄(종류·대분류·소분류) 하나에 이 거래가 더하는 금액 — 예산 탭·예산 이월·월평균이 같은 규칙을 쓰도록.
// 수입 줄: 순투자수입 규칙(투자손실은 '수입>투자수입'의 마이너스) / 지출 줄: 투자손실 제외 / 저축 줄: 그대로
function budgetLineAmt(t,type,mid,sub){
  if(type==='수입'){
    if(!isIncomeLike(t))return 0;
    var tm=isIncomeLoss(t)?'수입':t.mid;if(tm!==mid)return 0;
    if(sub!=null&&incomeSubOf(t)!==sub)return 0;
    return incomeAmt(t);
  }
  if(t.type!==type||t.mid!==mid)return 0;
  if(type==='지출'&&isInvestLossTx(t))return 0;
  if(sub!=null&&t.sub!==sub)return 0;
  return Number(t.amount)||0;
}
function getMonthSummary(ym){
  var txs=getTxs(ym);var income=0,expense=0,incomeFixed=0,incomeVar=0,investLoss=0,loanRepay=0;var byMid={},evalMap={'소비':0,'낭비':0,'투자':0,'저축':0};
  txs.forEach(function(t){
    var a=Number(t.amount)||0;
    if(t.type==='수입'){
      income+=a;
      if(isFixedIncome(t))incomeFixed+=a;else incomeVar+=a;
    }
    else if(t.type==='저축'){if(t.sub==='대출상환')loanRepay+=a;if(t.eval&&evalMap[t.eval]!==undefined)evalMap[t.eval]+=a;}
    else{
      // 투자손실(금융지출>투자손실)은 "실제 소비/생활비 실적"이 아니라 투자 손익이므로,
      // 예산 실적/카테고리 순위/이상치 감지 등 "지출 실적" 집계에서는 제외한다.
      // (지출성격 breakdown의 "투자" 항목엔 그대로 남겨서 자금 흐름 파악은 가능하게 함)
      var isInvestLoss=isInvestLossTx(t);
      if(isInvestLoss){investLoss+=a;income-=a;incomeVar-=a;}
      else{expense+=a;byMid[t.mid]=(byMid[t.mid]||0)+a;}
      if(t.eval&&evalMap[t.eval]!==undefined)evalMap[t.eval]+=a;
    }
  });
  return{income:income,grossIncome:income+investLoss,expense:expense,incomeFixed:incomeFixed,incomeVar:incomeVar,investLoss:investLoss,loanRepay:loanRepay,savingsRate:income>0?((income-expense)/income*100).toFixed(1):'0',byMid:byMid,evalMap:evalMap};
}
function getServerURL(){return localStorage.getItem(SERVER_URL_KEY)||'';}
function getServerKey(){return localStorage.getItem(SERVER_KEY_KEY)||'';}
function serverReady(){return !!(getServerURL()&&getServerKey());}
// 서버 호출은 전부 이 함수 하나로 한다. 비밀 키는 주소창이 아니라 요청 본문에 실어 보낸다(주소·로그에 안 남도록 POST만 사용).
function serverCall(obj,timeoutMs){
  var url=getServerURL(),key=getServerKey();
  if(!url||!key)return Promise.reject(new Error('no_config'));
  var ctrl=(typeof AbortController!=='undefined')?new AbortController():null;
  var timer=(ctrl&&timeoutMs)?setTimeout(function(){ctrl.abort();},timeoutMs):null;
  var opt={method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify(Object.assign({k:key},obj))};
  if(ctrl)opt.signal=ctrl.signal;
  return fetch(url,opt).then(function(r){return r.json();}).then(
    function(res){if(timer)clearTimeout(timer);return res;},
    function(e){if(timer)clearTimeout(timer);throw e;});
}
function isAuthError(res){return !!(res&&(res.error==='unauthorized'||res.error==='no_key_configured'));}
function onServerAuthFail(res){
  setSyncStatus('err',res&&res.error==='no_key_configured'?'서버에 비밀 키가 아직 없어요':'서버 키가 맞지 않아요');
  showToast('🔑 서버 키가 맞지 않아요. ⚙️ 서버 설정에서 다시 입력해 주세요.');
}
// 마지막으로 서버 백업(POST)이 성공한 시각을 기억해서, 상태 표시줄에 "마지막 서버 백업 N분 전"으로 보여준다.
// (데이터가 사라진 사고가 있었기 때문에, 백업이 오래 안 되고 있으면 눈에 띄게 알려준다)
var LAST_BACKUP_KEY='gaegyebu_last_backup_ok';
function lastBackupAgo(){
  var t=Number(localStorage.getItem(LAST_BACKUP_KEY));
  if(!t)return{text:'서버 백업 기록 없음',days:null};
  var diff=Math.max(0,Date.now()-t),min=Math.floor(diff/60000);
  return{text:'마지막 동기화 '+(min<1?'방금':min<60?min+'분 전':min<1440?Math.floor(min/60)+'시간 전':Math.floor(min/1440)+'일 전'),days:diff/86400000};
}
// 서버가 알려 준 드라이브 백업 상태({last:'2026-11-06', error}). 하루 첫 저장 직전에 드라이브에 백업 파일이 생김
var DRIVE_BACKUP_KEY='gaegyebu_drive_backup';
function readDriveBackup(){var b=safeParse(localStorage.getItem(DRIVE_BACKUP_KEY),null);return isPlainObj(b)?b:null;}
function noteDriveBackup(b){
  if(!isPlainObj(b))return;
  var prev=readDriveBackup();
  try{localStorage.setItem(DRIVE_BACKUP_KEY,JSON.stringify({last:b.last||null,error:b.error||null}));}catch(e){}
  if(b.error&&(!prev||prev.error!==b.error))showToast('⚠️ 서버의 드라이브 백업이 실패했어요: '+b.error);
}
function driveBackupText(){var b=readDriveBackup();if(!b)return'';if(b.error)return' · ⚠️ 드라이브 백업 실패';return b.last?' · 드라이브 백업 '+b.last.slice(5).replace('-','/'):'';}
function setSyncStatus(s,msg){
  var dot=document.getElementById('sync-dot');var txt=document.getElementById('sync-status');
  dot.className='sync-dot '+(s==='ok'?'ok':s==='err'?'err':s==='syn'?'syn':'');
  var ag=lastBackupAgo();
  var db=readDriveBackup();
  txt.textContent=((s==='syn'||msg.indexOf('동기화 완료')===0)?msg:msg+' · '+ag.text)+(s==='syn'?'':driveBackupText());
  txt.title=ag.text+driveBackupText();
  txt.style.color=(s!=='syn'&&((ag.days!==null&&ag.days>=2)||(db&&db.error)))?'var(--rd)':'';
}
var _syncMute=0;
function scheduleSync(){if(_syncMute>0)return;clearTimeout(syncTimer);syncTimer=setTimeout(function(){syncNow();},3000);}
// 마지막으로 서버가 우리 데이터를 갖고 있다고 확인된 시각(상태줄의 "마지막 서버 백업 N분 전")
function markBackupOk(){localStorage.setItem(LAST_BACKUP_KEY,String(Date.now()));}
function setSyncIdle(){setSyncStatus('','서버 미연결 — ⚙️에서 주소와 키를 입력하세요');}
var _syncBusy=false,_syncQueued=false,_syncForce=false,_syncShrinkBlocked=null,_syncWipeBlocked=null;
// 동기화 한 번: ① 이 기기 변경이 없으면 아무것도 안 보냄 ② 서버 개정번호(rev)가 내가 마지막으로 본 것과 같을 때만 저장
// ③ 그 사이 다른 기기가 저장했으면(충돌) 서버 데이터를 받아 합친 뒤 다시 저장. 어떤 경우에도 한쪽을 통째로 덮어쓰지 않는다.
function syncNow(opts){
  opts=opts||{};
  if(!serverReady()){setSyncIdle();return;}
  if(opts.force)_syncForce=true;
  if(_syncBusy){_syncQueued=true;return;}
  _syncBusy=true;
  setSyncStatus('syn','동기화 중...');
  var tries=0,mergedAny=false;
  function finish(){_syncBusy=false;if(_syncQueued){_syncQueued=false;setTimeout(function(){syncNow();},300);}}
  function fail(msg){_syncForce=false;setSyncStatus('err',msg);finish();} // force 는 그 한 번에만: 실패 뒤 자동 동기화가 보호 장치를 건너뛰지 않게(2026-11-06)
  function attempt(){
    var base=readSyncBase();
    if(base.rev===null||base.rev===undefined){ // 서버 상태를 아직 모름(처음 연결) → 먼저 불러와서 합친다
      pullFromServer({timeout:20000}).then(function(p){
        if(p&&p.auth){finish();return;}
        if(readSyncBase().rev===null){fail('서버 연결 실패 (로컬에 저장됨)');return;}
        if(p&&p.changed)mergedAny=true;
        attempt();
      }).catch(function(e){console.error('[가계부] 동기화 오류',e);fail('서버 연결 실패 (로컬에 저장됨)');});
      return;
    }
    var payload=buildFullBackupPayload();
    if(!_syncForce&&!localDiffersFromBase(payload,base)){
      markBackupOk();setSyncStatus('ok','동기화 완료 · '+new Date().toLocaleTimeString());
      if(mergedAny)refreshAfterMerge();
      finish();return;
    }
    serverCall({action:'save',baseRev:base.rev,payload:payload,force:_syncForce},30000).then(function(res){
      if(isAuthError(res)){onServerAuthFail(res);finish();return;}
      if(res&&res.ok){
        _syncForce=false;_syncShrinkBlocked=null;_syncWipeBlocked=null;
        commitSyncBase(payload,Number(res.rev)||0);markBackupOk();noteDriveBackup(res.backup);
        setSyncStatus('ok','동기화 완료 · '+new Date().toLocaleTimeString()+(mergedAny?' (다른 기기 변경 반영)':''));
        if(mergedAny)refreshAfterMerge();
        finish();return;
      }
      if(res&&res.conflict){
        tries++;if(tries>4){fail('동기화 충돌이 계속돼요. 잠시 뒤 다시 시도해 주세요.');return;}
        var r=mergeServerData(res.data,Number(res.rev)||0);
        if(r.adopted>0)mergedAny=true;
        attempt();return;
      }
      if(res&&res.error==='busy'){tries++;if(tries>4){fail('서버가 바빠요. 잠시 뒤 다시 시도해 주세요.');return;}setTimeout(attempt,1500);return;}
      if(res&&res.error==='wipe_guard'){ // 서버가 막음: 이 기기에서 자산 항목·예산 항목·목표·할부가 통째로 비어 있음(2026-11-04 같은 사고 방지)
        var WN={ai:'자산 항목',bt:'예산 항목',gj:'경조사 기록',goals:'목표',installments:'할부',assets:'월별 자산값',budgets:'월별 예산'};
        _syncWipeBlocked={names:(res.lists||[]).map(function(k){return WN[k]||k;})};
        fail('동기화 멈춤: 이 기기에서 '+_syncWipeBlocked.names.join('·')+'이(가) 비었거나 크게 줄어서, 서버 데이터를 지키려고 저장을 막았어요. 다른 기기에서 확인하거나 📥 가져오기로 복원해 주세요. 일부러 지운 거면 🔄를 눌러 확인해 주세요.');return;
      }
      if(res&&res.error==='shrink'){
        _syncShrinkBlocked={serverCount:res.serverCount,incomingCount:res.incomingCount};
        fail('동기화 멈춤: 이 기기 거래가 서버보다 훨씬 적어요 ('+res.incomingCount+' < '+res.serverCount+'건). 🔄 버튼으로 확인해 주세요.');return;
      }
      if(res&&(res.error==='data_missing'||res.error==='data_corrupt')){fail('동기화 멈춤: 서버의 데이터 파일이 '+(res.error==='data_missing'?'없어졌어요(드라이브에서 옮겨지거나 지워짐)':'깨져 있어요')+'. 이 기기 데이터는 그대로예요. 드라이브 \'가계부\' 폴더를 확인해 주세요.');return;}
      fail('동기화 실패'+(res&&res.error?' ('+res.error+')':''));
    }).catch(function(e){console.error('[가계부] 동기화 오류',e);fail('서버 연결 실패 (로컬에 저장됨)');});
  }
  attempt();
}
// "🔄 동기화" 버튼을 직접 눌렀을 때만 호출되는 함수 - 그 시점을 "이전 기록"(체크포인트)에도 남긴다.
// 폰에서는 도구줄이 좁아서 자주 쓰는 것(⚙️ 🔄)만 두고 나머지는 ⋯ 로 접어 둔다. 데스크톱에서는 ⋯ 버튼이 안 보이고 전부 펼쳐져 있다.
function toggleSbarMore(force){
  var bar=document.querySelector('.sbar'),btn=document.getElementById('sm-more');if(!bar)return;
  var open=(typeof force==='boolean')?force:!bar.classList.contains('more');
  bar.classList.toggle('more',open);if(btn)btn.setAttribute('aria-expanded',open?'true':'false');
}
document.addEventListener('click',function(e){var t=e.target;if(t&&t.closest&&t.closest('.sm-sec'))toggleSbarMore(false);});
// ── 앱으로 설치(PWA) ───────────────────────────────────────────
// 홈 화면에 아이콘이 생기고, 주소창 없이 전체 화면으로 열리며, 인터넷이 없어도 화면이 열린다(sw.js).
var _installEvt=null;
function isStandalone(){try{return(window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches)||window.navigator.standalone===true;}catch(e){return false;}}
function updateInstallBtn(){var b=document.getElementById('install-btn');if(b)b.style.display=isStandalone()?'none':'';}
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();_installEvt=e;updateInstallBtn();});
window.addEventListener('appinstalled',function(){_installEvt=null;updateInstallBtn();showToast('✅ 앱이 설치됐어요! 홈 화면에서 열어 보세요.');});
function installPlatform(){
  var ua=navigator.userAgent||'';
  if(/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1))return'ios';
  if(/Android/.test(ua))return'android';
  return'desktop';
}
function openInstall(){
  if(_installEvt){ // 크롬·엣지 등: 브라우저의 설치 창을 바로 띄운다
    var ev=_installEvt;_installEvt=null;ev.prompt();
    if(ev.userChoice&&ev.userChoice.then)ev.userChoice.then(function(c){if(c&&c.outcome!=='accepted')showToast('설치를 취소했어요. ⋯ → 📲 앱 설치에서 다시 할 수 있어요.');});
    return;
  }
  showInstallHelp();
}
function showInstallHelp(){
  var old=document.getElementById('install-md');if(old)old.remove();
  var pf=installPlatform();
  var steps={
    ios:['Safari로 이 페이지를 열어요(다른 브라우저에는 메뉴가 없을 수 있어요).','화면 아래 공유 버튼(네모에 위쪽 화살표)을 눌러요.','"홈 화면에 추가"를 누르고 오른쪽 위 "추가"를 눌러요.'],
    android:['Chrome 오른쪽 위 ⋮ 메뉴를 눌러요.','"앱 설치" 또는 "홈 화면에 추가"를 눌러요.','홈 화면에 생긴 아이콘으로 열어요.'],
    desktop:['Chrome·Edge 주소창 오른쪽의 설치 아이콘(⊕ 또는 모니터 모양)을 눌러요.','"설치"를 누르면 독립된 창으로 열려요.']
  }[pf];
  var title={ios:'아이폰·아이패드',android:'안드로이드',desktop:'PC'}[pf];
  var note=pf==='ios'?'<div class="al wrn" style="margin-top:10px">아이폰의 홈 화면 앱은 Safari와 저장 공간이 따로예요. 처음 열면 비어 있으니 <b>⚙️ 서버 설정에서 주소와 키를 한 번 입력</b>하면 데이터가 불러와져요.</div>':'';
  var md=document.createElement('div');md.className='mdbg on';md.id='install-md';
  md.innerHTML='<div class="md" style="width:380px;max-width:94vw"><div class="mdh"><h3>📲 앱으로 설치 · '+title+'</h3><button class="mdc" onclick="document.getElementById(\'install-md\').remove()">✕</button></div>'
    +'<ol style="padding-left:20px;font-size:13px;line-height:1.9;color:var(--tx)">'+steps.map(function(t){return'<li>'+escCatHtml(t)+'</li>';}).join('')+'</ol>'
    +'<div style="font-size:12px;color:var(--mu2);margin-top:8px">설치하면 주소창 없이 전체 화면으로 열리고, 인터넷이 없어도 화면이 열려요. 서버 동기화는 연결되면 자동으로 이어져요.</div>'+note
    +'<div style="text-align:right;margin-top:12px"><button class="btn bp bsm" onclick="document.getElementById(\'install-md\').remove()">확인</button></div></div>';
  md.addEventListener('click',function(e){if(e.target===md)md.remove();});
  document.body.appendChild(md);
}
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol)){
  window.addEventListener('load',function(){
    navigator.serviceWorker.register('./sw.js').then(function(reg){
      reg.addEventListener('updatefound',function(){
        var nw=reg.installing;if(!nw)return;
        nw.addEventListener('statechange',function(){if(nw.state==='installed'&&navigator.serviceWorker.controller)showToast('🔄 앱 업데이트가 준비됐어요. 앱을 닫았다 다시 열면 새 버전이 적용돼요.');});
      });
    }).catch(function(e){console.warn('[가계부] 오프라인 기능 등록 실패',e);});
  });
}
setTimeout(updateInstallBtn,0);
function manualSyncNow(){
  saveCheckpoint('수동 동기화 시점');
  if(_syncWipeBlocked){
    if(!confirm('이 기기에서 '+_syncWipeBlocked.names.join('·')+'이(가) 비었거나 크게 줄었어요.\n일부러 지운 게 맞나요? 맞으면 이 기기 내용으로 서버를 바꿔요.\n(잘 모르겠으면 취소하고 다른 기기에서 먼저 확인해 주세요)'))return;
    syncNow({force:true,manual:true});return;
  }
  if(_syncShrinkBlocked){
    if(!confirm('이 기기의 거래가 서버보다 훨씬 적어요 (서버 '+_syncShrinkBlocked.serverCount+'건 · 이 기기 '+_syncShrinkBlocked.incomingCount+'건).\n정말 이 기기 내용으로 서버를 덮어쓸까요?'))return;
    syncNow({force:true,manual:true});return;
  }
  if(!serverReady()||_syncBusy){syncNow({manual:true});return;}
  // 버튼은 "받기 + 보내기": 먼저 서버의 새 내용을 합쳐 가져오고, 이 기기에 올릴 게 있으면 올린다(변경이 없을 때도 최신으로 맞춰진다)
  setSyncStatus('syn','동기화 중...');
  pullFromServer({timeout:20000}).then(function(p){
    if(p&&p.auth)return;
    if(p&&p.changed){refreshAfterMerge();showToast('🔄 다른 기기에서 바뀐 내용을 합쳤어요.');}
    syncNow({manual:true});
  }).catch(function(e){console.error('[가계부] 동기화 오류',e);setSyncStatus('err','서버 연결 실패 (로컬에 저장됨)');});
}
// syncNow/initApp 공용: 지금 이 브라우저에 있는 모든 로컬 전용 데이터를 서버로 보낼 payload 하나로 모은다.
function buildFullBackupPayload(){
  var payload=loadDB();
  payload.bt=BT;
  payload.ai=AI;
  payload.goals=GOALS;
  payload.installments=INSTALLMENTS;
  payload.fx=FX;
  payload.userCats=readUserCatsRaw();
  payload.extraSubs=readExtraSubsRaw();
  payload.taxLimits=loadTaxLimits();
  payload.prepay=getPrepayAmounts();
  payload.stockPrincipalHist=loadStockPrincipalHist();
  payload.fixedDateOverrides=readFixedDateOverrides();
  payload.autoMtSkip=readAutoMtSkip();
  payload.deletedCats=readCatDeleted();
  payload.deletedAssets=readAssetDeleted();
  payload.stockFx=loadStockFx();
  return payload;
}
// ══ 동기화 병합 엔진 (3-way 병합) ════════════════════════════════
// 서버에서 받은 데이터를 이 기기 데이터로 "통째로 바꾸지" 않고, 항목(거래 id, 자산 칸, 예산 칸…) 단위로 합친다.
// 기준점(base)은 "마지막으로 서버와 맞췄을 때 각 항목의 해시"이고, 이걸로 누가 무엇을 바꿨는지 알 수 있다.
//   · 이 기기만 바꿈 → 이 기기 값 / 서버만 바꿈 → 서버 값 / 양쪽이 다르게 바꿈 → 충돌(아래 규칙)
//   · 이 기기에서 새로 만듦 → 유지 / 다른 기기에서 새로 만듦 → 가져옴
//   · 한쪽에서 지웠는데 다른 쪽에서 안 건드렸다 → 지움 / 다른 쪽에서 고쳤다 → 고친 쪽을 살림(지우기보다 수정이 우선)
// 충돌 규칙: 기준점이 있으면 이 기기 값(방금 한 입력), 기준점이 없으면(처음 연결) 서버 값. 두 경우 모두 새로 만든 항목은 절대 잃지 않는다.
var SYNC_BASE_KEY='gaegyebu_syncbase';
var SYNC_SEP='\u0001';
var SYNC_BAD={'__proto__':1,'constructor':1,'prototype':1};
var SYNC_COLS=[
  {k:'txs',t:'arr',ordered:false,key:function(x){return x&&x.id;}},
  {k:'gj',t:'arr',ordered:true,key:function(x){return x&&x.id;}},   // 💐 경조사 노트(2026-12-03)
  {k:'pb',t:'arr',ordered:true,key:function(x){return x&&x.id;}},   // 📔 플래너북 수지(2026-12-08)
  {k:'bt',t:'arr',ordered:true,key:function(x){return x.mid+'|'+x.sub;}},
  {k:'ai',t:'arr',ordered:true,key:function(x){return x.n;}},
  {k:'goals',t:'arr',ordered:true,key:function(x){return x.label;}},
  {k:'installments',t:'arr',ordered:true,key:function(x){return x.id;}},
  {k:'fx',t:'arr',ordered:true,key:function(x){return x.mid+'|'+x.sub+'|'+x.memo;}},
  {k:'userCats',t:'arr',ordered:true,key:function(x){return x.mid;}},
  {k:'assets',t:'leaf',depth:2},
  {k:'budgets',t:'leaf',depth:3},
  {k:'extraSubs',t:'obj'},{k:'taxLimits',t:'obj'},{k:'prepay',t:'obj'},{k:'stockPrincipalHist',t:'obj'},
  {k:'fixedDateOverrides',t:'obj'},{k:'autoMtSkip',t:'obj'},{k:'deletedCats',t:'obj'},{k:'deletedAssets',t:'obj'},{k:'stockFx',t:'obj'}
];
function cyrb53(str){
  var h1=0xdeadbeef,h2=0x41c6ce57;
  for(var i=0,ch;i<str.length;i++){ch=str.charCodeAt(i);h1=Math.imul(h1^ch,2654435761);h2=Math.imul(h2^ch,1597334677);}
  h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);
  h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);
  return 4294967296*(2097151&h2)+(h1>>>0);
}
function stableStr(v){
  if(v===null||v===undefined)return'null';
  if(typeof v!=='object')return JSON.stringify(v);
  if(Array.isArray(v))return'['+v.map(stableStr).join(',')+']';
  return'{'+Object.keys(v).sort().map(function(k){return JSON.stringify(k)+':'+stableStr(v[k]);}).join(',')+'}';
}
function hashOf(v){return cyrb53(stableStr(v)).toString(36);}
function flattenInto(m,keys,obj,depth,prefix){
  Object.keys(obj).forEach(function(k){
    if(SYNC_BAD[k])return;
    var v=obj[k],key=prefix===null?k:prefix+SYNC_SEP+k;
    if(depth>1&&isPlainObj(v))flattenInto(m,keys,v,depth-1,key);
    else{m[key]=v;keys.push(key);}
  });
}
function unflattenMap(m,keys){
  var root={};
  keys.forEach(function(key){
    var parts=key.split(SYNC_SEP),cur=root,bad=false;
    parts.forEach(function(p){if(SYNC_BAD[p])bad=true;});
    if(bad)return;
    for(var i=0;i<parts.length-1;i++){if(!isPlainObj(cur[parts[i]]))cur[parts[i]]={};cur=cur[parts[i]];}
    cur[parts[parts.length-1]]=m[key];
  });
  return root;
}
// 컬렉션을 {키→항목} 맵으로(같은 키가 겹치면 #2, #3을 붙여 구분 — 항목을 잃지 않도록)
function colToMap(col,val){
  var m=Object.create(null),keys=[];
  if(col.t==='arr'){
    (Array.isArray(val)?val:[]).forEach(function(x,i){
      var k0=col.key(x);if(k0===undefined||k0===null||k0==='')k0='#'+i;
      k0=String(k0);if(SYNC_BAD[k0])k0='_'+k0;
      var k=k0,n=1;while(k in m){n++;k=k0+'#'+n;}
      m[k]=x;keys.push(k);
    });
  }else if(col.t==='leaf'){
    if(isPlainObj(val))flattenInto(m,keys,val,col.depth,null);
  }else if(isPlainObj(val)){
    Object.keys(val).forEach(function(k){if(SYNC_BAD[k])return;m[k]=val[k];keys.push(k);});
  }
  return{m:m,keys:keys};
}
function mapToCol(col,out,keys,lv,sv){
  if(col.t==='arr')return keys.map(function(k){return out[k];});
  if(col.t==='leaf'){
    var obj=unflattenMap(out,keys);
    [lv,sv].forEach(function(src){if(isPlainObj(src))Object.keys(src).forEach(function(k){if(!SYNC_BAD[k]&&!(k in obj))obj[k]={};});});
    return obj;
  }
  var o={};keys.forEach(function(k){o[k]=out[k];});return o;
}
function snapshotPayload(payload){
  var c={},o={};
  SYNC_COLS.forEach(function(col){
    if(payload[col.k]===undefined)return;
    var cm=colToMap(col,payload[col.k]),hm={};
    cm.keys.forEach(function(k){hm[k]=hashOf(cm.m[k]);});
    c[col.k]=hm;if(col.ordered)o[col.k]=cm.keys;
  });
  return{c:c,o:o};
}
function sameHashMaps(a,b){
  var ka=Object.keys(a||{}),kb=Object.keys(b||{});
  if(ka.length!==kb.length)return false;
  for(var i=0;i<ka.length;i++){if(a[ka[i]]!==b[ka[i]])return false;}
  return true;
}
function snapshotsEqual(x,y){
  return SYNC_COLS.every(function(col){
    var a=x.c[col.k],b=y.c[col.k];
    if(!a&&!b)return true;
    if(!a||!b)return false;
    if(!sameHashMaps(a,b))return false;
    return !col.ordered||JSON.stringify(x.o[col.k])===JSON.stringify(y.o[col.k]);
  });
}
// 기준점: rev(서버에서 마지막으로 합친 개정번호, 모르면 null) · c(항목별 해시, 없으면 null=처음 연결) · o(순서)
function readSyncBase(){
  var b=safeParse(localStorage.getItem(SYNC_BASE_KEY),null);
  if(!isPlainObj(b))return{rev:null,c:null,o:null};
  return{rev:(typeof b.rev==='number'&&isFinite(b.rev))?b.rev:null,c:isPlainObj(b.c)?b.c:null,o:isPlainObj(b.o)?b.o:null};
}
function writeSyncBase(b){try{localStorage.setItem(SYNC_BASE_KEY,JSON.stringify(b));}catch(e){console.error('[가계부] 동기화 기준점 저장 실패',e);}}
function setSyncBaseRev(rev){var b=readSyncBase();b.rev=rev;writeSyncBase(b);}
function commitSyncBase(payload,rev){var sn=snapshotPayload(payload);writeSyncBase({rev:rev,c:sn.c,o:sn.o});}
function localDiffersFromBase(payload,base){
  if(!base||!base.c)return true;
  var sn=snapshotPayload(payload);
  return SYNC_COLS.some(function(col){
    if(!sn.c[col.k])return false;
    if(!base.c[col.k])return true;
    if(!sameHashMaps(sn.c[col.k],base.c[col.k]))return true;
    return !!col.ordered&&JSON.stringify(sn.o[col.k])!==JSON.stringify((base.o||{})[col.k]);
  });
}
function mergeMaps(Lm,Sm,Bh,hasBase,preferLocal){
  var out=Object.create(null),conflicts=0,adopted=0,seen=Object.create(null),keys=[];
  Object.keys(Lm).concat(Object.keys(Sm)).concat(hasBase?Object.keys(Bh):[]).forEach(function(k){if(!seen[k]){seen[k]=1;keys.push(k);}});
  keys.forEach(function(k){
    var inL=k in Lm,inS=k in Sm;
    var hl=inL?hashOf(Lm[k]):null,hs=inS?hashOf(Sm[k]):null;
    var hb=(hasBase&&(k in Bh))?Bh[k]:null;
    var pick=0; // 0 없앰 · 1 이 기기 값 · 2 서버 값
    if(inL&&inS){
      if(hl===hs)pick=1;
      else if(hb!==null&&hl===hb)pick=2;
      else if(hb!==null&&hs===hb)pick=1;
      else{conflicts++;pick=(hasBase||preferLocal)?1:2;}
    }else if(inL){
      if(hb===null)pick=1;        // 이 기기에서 새로 만든 것
      else if(hl===hb)pick=0;     // 서버에서 지웠고 이 기기는 안 건드림 → 지움
      else pick=1;                // 서버에서 지웠지만 이 기기에서 고침 → 살림
    }else{
      if(hb===null)pick=2;        // 다른 기기에서 새로 만든 것
      else if(hs===hb)pick=0;     // 이 기기에서 지웠고 서버는 안 건드림 → 지움
      else pick=2;                // 이 기기에서 지웠지만 서버에서 고침 → 살림
    }
    if(pick===1)out[k]=Lm[k];else if(pick===2)out[k]=Sm[k];
    if(pick===0){if(inL)adopted++;}
    else if(pick===2&&(!inL||hl!==hs))adopted++;
  });
  return{out:out,conflicts:conflicts,adopted:adopted};
}
// 순서가 의미 있는 목록(자산 항목 등): 이 기기에서 순서를 바꿨으면 이 기기 순서, 아니면 서버 순서(기준점이 없으면 서버 순서)
function orderKeys(col,out,Lk,Sk,Bk){
  var inOut=function(k){return k in out;};
  var lo=Lk.filter(inOut),so=Sk.filter(inOut),primary,secondary;
  if(col.ordered&&Bk){
    var bset={},lset={};Bk.forEach(function(k){bset[k]=1;});lo.forEach(function(k){lset[k]=1;});
    var changed=JSON.stringify(lo.filter(function(k){return bset[k];}))!==JSON.stringify(Bk.filter(function(k){return lset[k];}));
    primary=changed?lo:so;secondary=changed?so:lo;
  }else if(col.ordered){primary=so;secondary=lo;}
  else{primary=lo;secondary=so;}
  var seen={},res=[];
  primary.concat(secondary).forEach(function(k){if(!seen[k]){seen[k]=1;res.push(k);}});
  return res;
}
function mergePayloads(local,server,base,preferLocal){
  var merged={},conflicts=0,adopted=0;
  SYNC_COLS.forEach(function(col){
    var sv=server[col.k],lv=local[col.k];
    var okS=(col.t==='arr')?Array.isArray(sv):isPlainObj(sv);
    if(!okS){if(lv!==undefined)merged[col.k]=lv;return;} // 서버에 이 항목이 없거나 이상하면 이 기기 값을 그대로 둔다(지우지 않음)
    var Lc=colToMap(col,lv),Sc=colToMap(col,sv);
    var hasBase=!!(base&&base.c&&base.c[col.k]);
    var r=mergeMaps(Lc.m,Sc.m,hasBase?base.c[col.k]:null,hasBase,preferLocal);
    var keys=orderKeys(col,r.out,Lc.keys,Sc.keys,(hasBase&&base.o)?base.o[col.k]:null);
    conflicts+=r.conflicts;adopted+=r.adopted;
    merged[col.k]=mapToCol(col,r.out,keys,lv,sv);
  });
  return{merged:merged,conflicts:conflicts,adopted:adopted};
}
// 합친 결과를 이 기기 저장소에 정확히 반영(병합이 아니라 "이 값으로 맞춤"). 거래 저장을 가장 먼저 해서, 공간 부족이면 아무것도 바꾸지 않고 멈춘다.
function applyMergedPayload(m){
  _syncMute++;
  try{
    var db=loadDB();
    if(Array.isArray(m.txs))db.txs=m.txs;
    if(Array.isArray(m.gj))db.gj=m.gj;
    if(Array.isArray(m.pb))db.pb=m.pb;
    if(isPlainObj(m.assets))db.assets=m.assets;
    if(isPlainObj(m.budgets))db.budgets=m.budgets;
    localStorage.setItem(DB_KEY,JSON.stringify(db));
    if(Array.isArray(m.bt)){BT=m.bt;saveBT();}
    if(Array.isArray(m.ai)){AI=m.ai;saveAI();}
    if(Array.isArray(m.goals)){GOALS=m.goals;saveGoals();}
    if(Array.isArray(m.installments)){INSTALLMENTS=m.installments;saveIns();}
    if(Array.isArray(m.fx)){FX=m.fx;saveFX();}
    if(Array.isArray(m.userCats))saveUserCats(m.userCats);
    if(isPlainObj(m.extraSubs))saveExtraSubs(m.extraSubs);
    if(isPlainObj(m.taxLimits))saveTaxLimits(m.taxLimits);
    if(isPlainObj(m.prepay))localStorage.setItem(PREPAY_KEY,JSON.stringify(m.prepay));
    if(isPlainObj(m.stockPrincipalHist))saveStockPrincipalHist(m.stockPrincipalHist);
    if(isPlainObj(m.fixedDateOverrides))saveFixedDateOverrides(m.fixedDateOverrides);
    if(isPlainObj(m.autoMtSkip))saveAutoMtSkip(m.autoMtSkip);
    if(isPlainObj(m.deletedCats))saveCatDeleted(m.deletedCats);
    if(isPlainObj(m.deletedAssets))saveAssetDeleted(m.deletedAssets);
    if(isPlainObj(m.stockFx))saveStockFx(m.stockFx);
  }finally{_syncMute--;}
}
// 서버 데이터를 받은 직후에 항상 다시 적용하는 정리 규칙(서버의 오래된 값이 삭제한 카테고리나 잘못된 성격을 되살리지 못하게)
function postSyncFixups(){
  _syncMute++;
  try{normalizeEvalOfIncomeSaving();repairKnownTxs();enforceDeletedCats();enforceDeletedAssets();syncAutoMarTongSavings();}
  finally{_syncMute--;}
}
// 서버 데이터(data, 개정번호 rev)를 이 기기 데이터와 합쳐 저장한다. 반환: {adopted, conflicts, inSync}
function mergeServerData(data,rev){
  var server={};Object.keys(data||{}).forEach(function(k){if(k!=='__rev')server[k]=data[k];});
  var local=buildFullBackupPayload(),base=readSyncBase();
  // 안전장치(2026-11-06): 서버 개정번호가 이 기기가 마지막으로 본 것보다 작으면 서버 파일이 새로 만들어졌거나 옛 상태로 되돌아간 것.
  // 이때 "기준점엔 있는데 서버엔 없음 = 서버에서 지움"으로 판단하면 이 기기 데이터가 지워지므로, 기준점 없이 합친다(양쪽 항목 모두 남기고, 다르면 이 기기 값).
  var rolledBack=base.rev!==null&&rev<base.rev;
  if(rolledBack)showToast('⚠️ 서버 데이터가 예전 상태로 바뀌어 있어서, 이 기기 데이터를 지우지 않고 합쳤어요.');
  var r=mergePayloads(local,server,rolledBack?null:base,rolledBack);
  applyMergedPayload(r.merged);
  postSyncFixups();
  setSyncBaseRev(rev);
  // 서버와 완전히 같아졌다면 기준점을 최신으로 올린다(다음 병합에서 삭제 판단이 정확해지도록). 이 기기에만 있는 변경이 남았으면 올리지 않는다.
  var after=buildFullBackupPayload();
  r.inSync=snapshotsEqual(snapshotPayload(after),snapshotPayload(server));
  if(r.inSync)commitSyncBase(after,rev);
  if(r.conflicts>0)showToast('⚠️ 같은 항목이 두 기기에서 다르게 바뀐 것이 '+r.conflicts+'건 있었어요.');
  return r;
}
function pullFromServer(opts){
  opts=opts||{};
  return serverCall({action:'load'},opts.timeout||15000).then(function(res){
    if(isAuthError(res)){onServerAuthFail(res);return{ok:false,auth:true};}
    if(!res||!res.ok||!res.data)throw new Error((res&&res.error)||'bad_response');
    var rev=Number(res.rev)||0,data=res.data;
    if(!Array.isArray(data.txs)||data.txs.length===0){setSyncBaseRev(rev);return{ok:true,rev:rev,changed:false,serverEmpty:true};} // 서버가 비어 있음(처음 연결): 이 기기 데이터를 올린다
    var r=mergeServerData(data,rev);
    return{ok:true,rev:rev,changed:r.adopted>0,conflicts:r.conflicts,serverEmpty:false};
  });
}
function refreshAfterMerge(){try{if(curPage!=='inp')go(curPage);}catch(e){}}
// 앱을 열 때 / 서버 연결 직후: 서버와 합치고, 이 기기에 올릴 게 있으면 올린다.
function syncOnOpen(){
  if(!serverReady()){setSyncIdle();return;}
  setSyncStatus('syn','서버 동기화 중...');
  pullFromServer({timeout:15000}).then(function(p){
    if(!p||p.auth)return;
    if(p.changed){refreshAfterMerge();showToast('🔄 다른 기기에서 바뀐 내용을 합쳤어요.');}
    if(localDiffersFromBase(buildFullBackupPayload(),readSyncBase()))syncNow();
    else{markBackupOk();setSyncStatus('ok','서버 연결됨 · '+new Date().toLocaleTimeString());}
  }).catch(function(e){console.error('[가계부] 서버 불러오기 오류',e);setSyncStatus('err','서버 연결 실패 (로컬 데이터 사용)');});
}
// 탭을 다시 열었을 때(폰에서 오래 켜둔 화면 등) 다른 기기 변경이 있는지 가볍게 확인
var _lastPullAt=0;
function refreshFromServerIfStale(){
  if(!serverReady()||_syncBusy||Date.now()-_lastPullAt<60000)return;
  _lastPullAt=Date.now();
  serverCall({action:'meta'},10000).then(function(res){
    if(isAuthError(res)){onServerAuthFail(res);return;}
    if(!res||!res.ok)return;
    noteDriveBackup(res.backup);
    var base=readSyncBase();
    if(base.rev!==null&&base.rev!==undefined&&Number(res.rev)===Number(base.rev)){
      if(localDiffersFromBase(buildFullBackupPayload(),base))syncNow();
      return;
    }
    pullFromServer({timeout:15000}).then(function(p){
      if(p&&p.changed){refreshAfterMerge();showToast('🔄 다른 기기에서 바뀐 내용을 합쳤어요.');}
      if(p&&p.ok&&localDiffersFromBase(buildFullBackupPayload(),readSyncBase()))syncNow();
    }).catch(function(){});
  }).catch(function(){});
}
if(typeof document!=='undefined'){
  document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible')refreshFromServerIfStale();});
  window.addEventListener('online',function(){_lastPullAt=0;refreshFromServerIfStale();});
}
function saveServerURL(){
  var url=document.getElementById('server-url').value.trim();
  var key=document.getElementById('server-key').value.trim();
  var res=document.getElementById('setup-res');
  if(!url||!key){res.innerHTML='<div class="al wrn">주소와 비밀 키를 둘 다 입력해주세요.</div>';return;}
  if(!/^https:\/\/script\.google\.com\/.+\/exec$/.test(url)){res.innerHTML='<div class="al wrn">Apps Script 웹 앱 주소(…/exec)가 맞는지 확인해주세요.</div>';return;}
  var oldUrl=getServerURL(),oldKey=getServerKey();
  localStorage.setItem(SERVER_URL_KEY,url);localStorage.setItem(SERVER_KEY_KEY,key);
  res.innerHTML='<div class="al inf">연결 테스트 중...</div>';
  serverCall({action:'ping'},15000).then(function(r){
    if(r&&r.ok){
      if(url!==oldUrl)try{localStorage.removeItem(SYNC_BASE_KEY);}catch(e){} // 다른 서버로 바꾸면 "마지막으로 맞춘 기준점"도 새로 시작
      res.innerHTML='<div class="al suc">✅ 연결 성공! 서버와 합치는 중이에요.</div>';
      closeMd('setup-md');syncOnOpen();
    }else{
      localStorage.setItem(SERVER_URL_KEY,oldUrl);localStorage.setItem(SERVER_KEY_KEY,oldKey);
      if(!oldUrl)localStorage.removeItem(SERVER_URL_KEY);if(!oldKey)localStorage.removeItem(SERVER_KEY_KEY);
      res.innerHTML='<div class="al wrn">❌ '+(isAuthError(r)?'비밀 키가 맞지 않아요.':'연결 실패')+' (이전 설정을 그대로 두었어요)</div>';
    }
  }).catch(function(){
    localStorage.setItem(SERVER_URL_KEY,oldUrl);localStorage.setItem(SERVER_KEY_KEY,oldKey);
    if(!oldUrl)localStorage.removeItem(SERVER_URL_KEY);if(!oldKey)localStorage.removeItem(SERVER_KEY_KEY);
    res.innerHTML='<div class="al wrn">❌ 연결 실패 — 주소를 확인해주세요. (이전 설정을 그대로 두었어요)</div>';
  });
}
function clearServerURL(){
  localStorage.removeItem(SERVER_URL_KEY);localStorage.removeItem(SERVER_KEY_KEY);localStorage.removeItem(SYNC_BASE_KEY);
  setSyncIdle();document.getElementById('setup-res').innerHTML='<div class="al wrn">연결 해제됐어요. 이 기기 데이터는 그대로 남아 있어요.</div>';
}
function openSetup(){
  var url=getServerURL(),key=getServerKey();
  document.getElementById('server-url').value=url||'';document.getElementById('server-key').value=key||'';
  document.getElementById('setup-res').innerHTML='';
  document.getElementById('setup-md').classList.add('on');
  renderPayMgr();
  renderQuickMgr();
}
// 내보내기는 서버 백업과 똑같은 "전체" 데이터를 저장한다(예산 항목·목표·할부·자산 정의까지 포함해야 이 파일만으로 완전히 복구된다).
function exportJSON(){var blob=new Blob([JSON.stringify(buildFullBackupPayload(),null,2)],{type:'application/json'});var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='가계부_백업_'+localToday()+'.json';a.click();showToast('✅ 내보내기 완료!');}
// 가져오기: 파일 내용이 그대로 이 기기 데이터가 되고(파일에 있는 항목만 교체), 서버에도 그 내용이 반영된다.
function importJSON(e){
  var file=e.target.files[0];if(!file)return;
  var reader=new FileReader();
  reader.onload=function(ev){
    try{
      var parsed=JSON.parse(ev.target.result);
      var db=sanitizeDB(parsed);
      // 안전장치(2026-11-06): 잘못 고른 파일로 바로 덮어쓰지 않게 확인하고, 되돌릴 수 있게 직전 상태를 체크포인트로 남긴다
      var curN=(loadDBRO().txs||[]).length,newN=db.txs.length;
      if(!newN&&curN){showToast('❌ 이 파일에는 거래가 없어요. 가계부 백업 파일이 맞는지 확인해 주세요.');return;}
      if(!confirm('이 파일로 이 기기와 서버 데이터를 바꿀까요?\n파일 거래 '+newN.toLocaleString()+'건 · 지금 거래 '+curN.toLocaleString()+'건\n(바꾸기 전 상태는 🕐 이전 기록에 남겨요)'))return;
      saveCheckpoint('가져오기 직전');
      applyMergedPayload(Object.assign({},parsed,{txs:db.txs,assets:db.assets,budgets:db.budgets}));
      enforceDeletedCats();
      enforceDeletedAssets(); // 옛 백업에 지운 자산 항목이 들어 있어도 다시 지움
      showToast('✅ 가져오기 완료!');
      go(curPage);
      syncNow({force:true}); // 가져오기는 의도한 큰 변경이라 바로 서버에 반영(줄어듦 방지를 통과)
    }catch(err){showToast('❌ 파일 오류입니다.');}
  };
  reader.readAsText(file);e.target.value='';
}
function f(n){if(n==null||isNaN(n))return'0';var a=Math.abs(Number(n));if(a>=100000000)return(n/100000000).toFixed(1)+'억';if(a>=10000)return Math.round(n/10000).toLocaleString()+'만';return Number(n).toLocaleString();}
function ff(n){return Math.round(Number(n)||0).toLocaleString()+'원';}
function gYM(){return document.getElementById('gYM').value;}
function closeMd(id){document.getElementById(id).classList.remove('on');}
function mkId(){return Date.now().toString(36)+Math.random().toString(36).slice(2,6);}
function isPhoneView(){try{return!!(window.matchMedia&&window.matchMedia('(max-width:700px)').matches);}catch(e){return false;}}
// 목표 카드: 폰에서는 누르면 예상 시점·설정 버튼이 펼쳐진다. 절감 시뮬레이션이 있으면 기존처럼 함께 펼친다.
function goalTap(el,hasSim){if(isPhoneView())el.classList.toggle('m-open');if(hasSim)toggleDtl(el.id);}
function showToast(msg){var t=document.createElement('div');t.style.cssText='position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:#1e1e2a;border:1px solid #ffffff22;color:#f1f5f9;padding:10px 16px;border-radius:8px;font-size:13px;line-height:1.5;z-index:999;font-family:inherit;max-width:calc(100vw - 24px);width:max-content;text-align:center;white-space:normal;word-break:keep-all';t.textContent=msg;document.body.appendChild(t);setTimeout(function(){t.remove();},Math.max(2500,Math.min(6000,msg.length*90)));}
// 탭이 화면 폭보다 많아 가로 스크롤될 때(폰), 선택한 탭이 항상 보이도록 상단 탭바를 그 탭 위치로 옮긴다.
function scrollNavToTab(p){
  var nav=document.querySelector('.nav'),nb=document.getElementById('nb-'+p);
  if(nav&&nb&&nav.scrollWidth>nav.clientWidth)nav.scrollLeft=nb.offsetLeft-(nav.clientWidth-nb.offsetWidth)/2;
}
// ── 안정성: 화면 오류 경계 / 전역 오류 / 차트 정리 ──────────────────────────
// 한 화면을 그리다 예외가 나도 앱 전체가 멈추지 않게 하고, 데이터는 그대로라는 걸 알려준다.
function showRenderError(p,e){
  var host=document.getElementById('pg-'+p);if(!host)return;
  var old=document.getElementById('render-error');if(old)old.remove();
  var box=document.createElement('div');box.id='render-error';box.className='al rd';box.style.cssText='margin:10px 0;padding:12px;font-size:12px;line-height:1.6';
  box.innerHTML='⚠️ <b>이 화면을 그리는 중 문제가 생겼어요.</b> 저장된 데이터는 그대로예요.<br><span style="color:var(--mu)">'+escCatHtml(String(e&&e.message||e).slice(0,120))+'</span><br>'
    +'<button class="btn bp bsm" style="margin-top:6px" onclick="location.reload()">🔄 새로고침</button> <button class="btn bg2 bsm" style="margin-top:6px" onclick="openVersionLog()">🕐 이전 기록 보기</button>';
  host.insertBefore(box,host.firstChild);
}
function go(p){
  var ok=true;
  try{pruneCharts();goInner(p);}
  catch(e){ok=false;console.error('[가계부] 화면 렌더 오류',p,e);showRenderError(p,e);}
  if(ok){var old=document.getElementById('render-error');if(old)old.remove();}
  scheduleChartPrune();
}
// 화면에서 사라진 캔버스의 차트를 정리한다(탭을 오갈 때마다 차트 인스턴스가 쌓여 메모리를 먹던 문제).
function pruneCharts(){
  if(typeof Chart==='undefined'||!Chart.instances)return;
  Object.keys(Chart.instances).forEach(function(k){
    var ch=Chart.instances[k];
    if(ch&&ch.canvas&&!document.body.contains(ch.canvas)){try{ch.destroy();}catch(e){}}
  });
}
var _cpTimer=null;
function scheduleChartPrune(){clearTimeout(_cpTimer);_cpTimer=setTimeout(pruneCharts,800);}
var _errToastAt=0;
window.addEventListener('error',function(ev){
  console.error('[가계부] 처리되지 않은 오류',ev.message,ev.filename+':'+ev.lineno);
  if(Date.now()-_errToastAt>15000&&typeof showToast==='function'){_errToastAt=Date.now();showToast('⚠️ 예상치 못한 오류가 났어요. 화면이 이상하면 새로고침해 주세요(데이터는 안전해요).');}
});
window.addEventListener('unhandledrejection',function(ev){console.error('[가계부] 처리되지 않은 Promise 오류',ev.reason);});
function goInner(p){document.querySelectorAll('.pg').forEach(function(e){e.classList.remove('on');});document.querySelectorAll('.nb').forEach(function(e){e.classList.remove('on');});document.getElementById('pg-'+p).classList.add('on');document.getElementById('nb-'+p).classList.add('on');scrollNavToTab(p);curPage=p;syncYmBar(p);if(p==='dash')renderDash();else if(p==='mon')renderCal();else if(p==='inp'){renderInpDash();renderHis();buildFixed();renderInsList();setTimeout(initTxAc,50);}else if(p==='bud')renderBud();else if(p==='ast')renderAst();else if(p==='stk')renderStock();else if(p==='gj')renderGj();else if(p==='pb')renderPb();}
function shiftYM(delta){
  var ySel=document.getElementById('gY'),mSel=document.getElementById('gM');
  if(!ySel||!mSel)return;
  var y=Number(ySel.value),m=Number(mSel.value);
  var total=y*12+(m-1)+delta;
  var newY=Math.floor(total/12),newM=total%12+1;
  // 연도 옵션에 없으면(범위 밖으로 이동) 새로 추가
  if(!Array.prototype.some.call(ySel.options,function(o){return Number(o.value)===newY;})){
    var opt=document.createElement('option');opt.value=newY;opt.textContent=newY+'년';
    var years=Array.prototype.map.call(ySel.options,function(o){return Number(o.value);});
    var insertBefore=null;
    for(var i=0;i<ySel.options.length;i++){if(Number(ySel.options[i].value)<newY){insertBefore=ySel.options[i];break;}}
    if(insertBefore)ySel.insertBefore(opt,insertBefore);else ySel.appendChild(opt);
  }
  ySel.value=newY;
  mSel.value=newM;
  onYMPart();
}
function onYMPart(){
  var y=document.getElementById('gY').value;
  var m=document.getElementById('gM').value;
  var v=y+'-'+String(m).padStart(2,'0');
  var hidden=document.getElementById('gYM');
  if(hidden)hidden.value=v;
  onYM();
}
function onYM(){
  curYM=gYM();
  calYM=curYM;
  if(curPage==='dash')renderDash();
  else if(curPage==='mon'){calYM=curYM;renderCal();}
  else if(curPage==='inp'){
    renderInpDash();
    // 상단 연/월 선택기(또는 ‹›로 월 이동)로 넘어온 경우, "이 달을 보고 싶다"는 의도가 명확하므로
    // 거래 내역의 날짜 범위 필터도 새로 선택된 달 기준으로 리셋한다.
    // (예전엔 날짜 필드에 이전 달 범위가 그대로 남아있어서, 월을 옮겨도 거래 목록이 그 이전 달에 머물러 있는 문제가 있었음)
    var fromEl=document.getElementById('s-date-from'),toEl=document.getElementById('s-date-to');
    if(fromEl)fromEl.value='';
    if(toEl)toEl.value='';
    renderHis();
    buildFixed();renderInsList();
  }
  else if(curPage==='bud')renderBud();
  else if(curPage==='ast')renderAst();
  else if(curPage==='stk')renderStock();
}
// ── 앱 잠금(비밀번호) ──────────────────────────────────────────
// 주의: 이건 브라우저/기기를 남이 잠깐 들여다볼 때 막는 용도의 화면잠금이지,
// 데이터 자체를 암호화하는 건 아니라서 완전한 보안은 아니에요.
var PIN_KEY='gaegyebu_pin_hash';
var UNLOCK_SESSION_KEY='gaegyebu_unlocked';
async function sha256(text){
  if(window.crypto&&window.crypto.subtle){
    try{
      var enc=new TextEncoder().encode(text);
      var buf=await crypto.subtle.digest('SHA-256',enc);
      return Array.from(new Uint8Array(buf)).map(function(b){return b.toString(16).padStart(2,'0');}).join('');
    }catch(e){}
  }
  // 폴백(비보안 컨텍스트 등 SubtleCrypto 사용 불가 시) - 평문 저장만은 피함
  var hash=0;
  for(var i=0;i<text.length;i++){hash=((hash<<5)-hash+text.charCodeAt(i))|0;}
  return 'fb_'+Math.abs(hash).toString(16);
}
// ── 자동 잠금 ──────────────────────────────────────────────────────
// 예전엔 한 번 풀면 같은 탭이 살아 있는 동안(폰에서 앱을 백그라운드에 뒀다 다시 열어도) 계속 열려 있었다.
// 이제는 앱이 숨겨져 있거나 조작이 없는 시간이 LOCK_AFTER_MS 를 넘으면 다시 잠근다.
// (PIN 은 이 브라우저/기기의 localStorage 에만 저장돼서, PIN 이 없는 기기는 잠금 없이 열린다 - 상단 버튼이 🔓 로 표시된다)
var LOCK_AFTER_MS=5*60*1000;
var LAST_ACTIVE_KEY='gaegyebu_last_active';
function touchActive(force){
  var n=Date.now();
  if(!force&&n-(window.__lastTouch||0)<15000)return;
  window.__lastTouch=n;
  try{sessionStorage.setItem(LAST_ACTIVE_KEY,String(n));}catch(e){}
}
function isUnlocked(){
  var pinHash=localStorage.getItem(PIN_KEY);
  if(!pinHash)return true;
  if(sessionStorage.getItem(UNLOCK_SESSION_KEY)!=='1')return false;
  var last=Number(sessionStorage.getItem(LAST_ACTIVE_KEY))||0;
  if(last&&Date.now()-last>LOCK_AFTER_MS){sessionStorage.removeItem(UNLOCK_SESSION_KEY);return false;}
  return true;
}
function lockIfNeeded(){
  if(!localStorage.getItem(PIN_KEY))return;
  if(!isUnlocked()){
    var ls=document.getElementById('lock-screen');
    if(ls&&ls.style.display!=='flex')showLockScreen();
  }
}
['click','keydown','touchstart','scroll','mousemove'].forEach(function(ev){window.addEventListener(ev,function(){if(isUnlocked())touchActive(false);},{passive:true,capture:true});});
document.addEventListener('visibilitychange',function(){
  if(document.visibilityState==='hidden'){if(isUnlocked())touchActive(true);}   // 숨겨지는 순간의 시각을 기록
  else lockIfNeeded();                                                           // 다시 보일 때 오래 숨겨져 있었으면 잠금
});
window.addEventListener('pageshow',function(){lockIfNeeded();});
setInterval(lockIfNeeded,30000);                                                 // 화면은 켜져 있지만 아무 조작도 없는 경우
// 상단 🔒 버튼: PIN 이 설정된 기기 = 🔒, 아닌 기기 = 🔓 (눌러서 설정)
function updateLockButton(){
  var b=document.getElementById('lock-btn');if(!b)return;
  var has=!!localStorage.getItem(PIN_KEY);
  b.textContent=has?'🔒':'🔓';
  b.title=has?'비밀번호 잠금이 켜져 있어요(이 기기). 눌러서 변경/해제':'이 기기에는 비밀번호가 없어요. 눌러서 설정(기기마다 따로 설정해야 해요)';
  b.setAttribute('aria-label',b.title);
}
// ── 4자리 PIN 키패드 (잠금해제 / 잠금설정 공용) ──────────────────────
var pinBuffer='';
function renderPinKeypad(containerId,onDigit,onBackspace){
  var wrap=document.getElementById(containerId);
  if(!wrap)return;
  wrap.innerHTML='';
  ['1','2','3','4','5','6','7','8','9','','0','⌫'].forEach(function(k){
    var btn=document.createElement('button');
    btn.type='button';
    btn.style.cssText='padding:16px 0;font-size:20px;font-weight:700;border-radius:var(--r);border:1px solid var(--bd2);background:var(--sf2);color:var(--tx);cursor:pointer;font-family:inherit';
    if(k===''){btn.style.visibility='hidden';btn.disabled=true;}
    else if(k==='⌫'){btn.onclick=onBackspace;btn.style.color='var(--rd)';}
    else btn.onclick=function(){onDigit(k);};
    btn.textContent=k;
    wrap.appendChild(btn);
  });
}
function renderPinDots(containerId,len,max){
  var wrap=document.getElementById(containerId);
  if(!wrap)return;
  wrap.innerHTML='';
  for(var i=0;i<max;i++){
    var dot=document.createElement('div');
    dot.style.cssText='width:16px;height:16px;border-radius:50%;border:2px solid var(--bl);'+(i<len?'background:var(--bl)':'background:transparent');
    wrap.appendChild(dot);
  }
}
function showLockScreen(){
  var el=document.getElementById('lock-screen');
  if(!el)return;
  el.style.display='flex';
  pinBuffer='';
  renderPinDots('lock-pin-dots',0,4);
  var errEl=document.getElementById('lock-error');if(errEl)errEl.textContent='';
  renderPinKeypad('lock-keypad',onLockDigit,onLockBackspace);
}
function onLockDigit(d){
  if(pinBuffer.length>=4)return;
  pinBuffer+=d;
  renderPinDots('lock-pin-dots',pinBuffer.length,4);
  if(pinBuffer.length===4)setTimeout(tryUnlock,150);
}
function onLockBackspace(){
  pinBuffer=pinBuffer.slice(0,-1);
  renderPinDots('lock-pin-dots',pinBuffer.length,4);
}
async function tryUnlock(){
  var val=pinBuffer;
  var hash=await sha256(val);
  if(hash===localStorage.getItem(PIN_KEY)){
    sessionStorage.setItem(UNLOCK_SESSION_KEY,'1');
    touchActive(true);
    document.getElementById('lock-screen').style.display='none';
    if(window.__appInited)return;   // 앱이 이미 떠 있는 상태에서 다시 잠갔다 푼 경우엔 초기화를 다시 하지 않는다
    initApp();
  }else{
    var errEl=document.getElementById('lock-error');
    if(errEl)errEl.textContent='비밀번호가 틀렸어요';
    pinBuffer='';
    renderPinDots('lock-pin-dots',0,4);
  }
}
// ── 비밀번호 설정: 4자리 키패드 (현재확인 → 새 PIN → 재확인 3단계) ──
var setupBuffer='';
var setupNewPin='';
var setupStep='new'; // 'verify' | 'new' | 'confirm'
function openPinSetup(){
  var hasPin=!!localStorage.getItem(PIN_KEY);
  var existing=document.getElementById('pin-setup-md');if(existing)existing.remove();
  setupBuffer='';setupNewPin='';setupStep=hasPin?'verify':'new';
  var md=document.createElement('div');md.className='mdbg on';md.id='pin-setup-md';
  md.innerHTML='<div class="md" style="max-width:300px;text-align:center">'
    +'<div class="mdh"><h3 id="pin-setup-title"></h3><button class="mdc" onclick="document.getElementById(\'pin-setup-md\').remove()">✕</button></div>'
    +'<div id="pin-setup-dots" style="display:flex;justify-content:center;gap:14px;margin:16px 0"></div>'
    +'<div id="pin-setup-error" style="color:var(--rd);font-size:12px;margin-bottom:8px;min-height:16px"></div>'
    +'<div id="pin-setup-keypad" style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:220px;margin:0 auto"></div>'
    +'<div style="font-size:11px;color:var(--mu);margin-top:12px">⚠️ 같은 기기/브라우저에서 남이 화면을 슬쩍 보는 걸 막는 정도예요. 데이터 자체를 암호화하는 건 아니에요.</div>'
    +(hasPin?'<button class="btn bg2" style="width:100%;margin-top:10px" onclick="removePinLock()">🔓 비밀번호 잠금 없애기</button>':'')
    +'</div>';
  document.body.appendChild(md);
  renderPinSetupStep();
}
function renderPinSetupStep(){
  var titles={verify:'현재 비밀번호 입력',new:'새 비밀번호 (4자리)',confirm:'다시 한번 입력해주세요'};
  var titleEl=document.getElementById('pin-setup-title');if(titleEl)titleEl.textContent='🔒 '+titles[setupStep];
  renderPinDots('pin-setup-dots',setupBuffer.length,4);
  var errEl=document.getElementById('pin-setup-error');if(errEl)errEl.textContent='';
  renderPinKeypad('pin-setup-keypad',onSetupDigit,onSetupBackspace);
}
function onSetupDigit(d){
  if(setupBuffer.length>=4)return;
  setupBuffer+=d;
  renderPinDots('pin-setup-dots',setupBuffer.length,4);
  if(setupBuffer.length===4)setTimeout(advancePinSetup,150);
}
function onSetupBackspace(){
  setupBuffer=setupBuffer.slice(0,-1);
  renderPinDots('pin-setup-dots',setupBuffer.length,4);
}
async function advancePinSetup(){
  if(setupStep==='verify'){
    var hash=await sha256(setupBuffer);
    if(hash!==localStorage.getItem(PIN_KEY)){
      var errEl=document.getElementById('pin-setup-error');if(errEl)errEl.textContent='현재 비밀번호가 틀렸어요';
      setupBuffer='';renderPinDots('pin-setup-dots',0,4);
      return;
    }
    setupStep='new';setupBuffer='';renderPinSetupStep();
  }else if(setupStep==='new'){
    setupNewPin=setupBuffer;
    setupStep='confirm';setupBuffer='';renderPinSetupStep();
  }else if(setupStep==='confirm'){
    if(setupBuffer!==setupNewPin){
      var errEl2=document.getElementById('pin-setup-error');if(errEl2)errEl2.textContent='입력한 비밀번호가 서로 달라요, 다시 시도해주세요';
      setupStep='new';setupBuffer='';setupNewPin='';renderPinSetupStep();
      return;
    }
    var newHash=await sha256(setupNewPin);
    localStorage.setItem(PIN_KEY,newHash);touchActive(true);sessionStorage.setItem(UNLOCK_SESSION_KEY,'1');updateLockButton();
    sessionStorage.setItem(UNLOCK_SESSION_KEY,'1');
    showToast('✅ 비밀번호가 설정됐어요.');
    var md=document.getElementById('pin-setup-md');if(md)md.remove();
  }
}
function removePinLock(){
  if(!confirm('비밀번호 잠금을 없앨까요?'))return;
  localStorage.removeItem(PIN_KEY);updateLockButton();
  sessionStorage.removeItem(UNLOCK_SESSION_KEY);
  showToast('🔓 비밀번호 잠금이 해제됐어요.');
  var md=document.getElementById('pin-setup-md');if(md)md.remove();
}
document.addEventListener('keydown',function(e){
  var lockVisible=document.getElementById('lock-screen')&&document.getElementById('lock-screen').style.display==='flex';
  var setupVisible=!!document.getElementById('pin-setup-md');
  if(!lockVisible&&!setupVisible)return;
  if(e.key>='0'&&e.key<='9'){
    if(lockVisible)onLockDigit(e.key);else if(setupVisible)onSetupDigit(e.key);
  }else if(e.key==='Backspace'){
    if(lockVisible)onLockBackspace();else if(setupVisible)onSetupBackspace();
  }
});

window.onload=function(){
  updateLockButton();
  if(!isUnlocked()){showLockScreen();return;}
  // 이 기기에 비밀번호가 없으면(폰/PC 를 같이 쓰거나 저장 데이터를 지운 경우) 처음 한 번만 알려준다
  if(!localStorage.getItem(PIN_KEY)&&!localStorage.getItem('gaegyebu_pin_hint_shown')){
    localStorage.setItem('gaegyebu_pin_hint_shown','1');
    setTimeout(function(){if(typeof showToast==='function')showToast('🔓 이 기기에는 비밀번호 잠금이 없어요. 상단 🔓 버튼에서 설정할 수 있어요(기기마다 따로 설정).');},2500);
  }
  initApp();
};
function initApp(){
  window.__appInited=true;touchActive(true);
  // 구버전 FX 키 전부 삭제
  ['gaegyebu_fx','gaegyebu_fx_ver','gaegyebu_fx_removed','gaegyebu_fx_added','gaegyebu_fx_edited'].forEach(function(k){localStorage.removeItem(k);});
  // 주식 원금 히스토리 초기화(1회성): 마이그레이션 버그로 엉뚱한 달에 값이 박혔던 것을 사용자 요청으로 전부 정리.
  // 오늘 날짜 기준월 값만(있다면) 남기고 나머지는 다 지운다 — 과거 어느 시점 원금이었는지는 사용자도 모른다고 하셨음.
  if(!localStorage.getItem('gaegyebu_stock_principal_reset_v1')){
    localStorage.removeItem('gaegyebu_stock_principal');
    var todayYm=(function(){var d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');})();
    try{
      var h=readObjKey('gaegyebu_stock_principal_hist');
      var keep={};
      if(h[todayYm])keep[todayYm]=h[todayYm];
      localStorage.setItem('gaegyebu_stock_principal_hist',JSON.stringify(keep));
    }catch(e){localStorage.setItem('gaegyebu_stock_principal_hist','{}');}
    localStorage.setItem('gaegyebu_stock_principal_reset_v1','1');
  }
  loadFX();
  loadUserCats();
  loadExtraSubs();
  loadAI();
  enforceDeletedAssets(); // 지운 자산 항목이 다른 기기 동기화로 되살아나 있으면 다시 지움
  try{tossAutoApply();}catch(e){console.warn('[가계부] 토스 자동 반영 실패',e);}
  loadBT();
  enforceDeletedCats(); // 삭제한 카테고리를 목록·예산 항목·내역에 다시 적용(복원 안전망보다 먼저 실행해야 되살아나지 않음)
  // 안전망: 예산 항목(BT)엔 있는데 카테고리 트리(CATS)엔 없는 소분류가 있으면 자동 복구한다.
  // (기본 카테고리에 새 소분류를 추가할 때 저장 위치가 없어서 새로고침 시 사라지던 예전 버그로 생긴 데이터를 구제)
  recoverOrphanedBTCategories();
  fixMisflaggedInvestTxFixed();
  loadGoals();
  loadIns();
  cleanupCoffeeRename();
  enforceDeletedCats(); // 할부(INSTALLMENTS)까지 로드된 뒤 한 번 더
  syncAutoMarTongSavings();
  trimVersionLog();
  maybeSaveDailyCheckpoint();
  backfillIncomeSavingsGoals();
  // 카테고리 개편 마이그레이션: 식비>식비→외식, 생활>생필품→생활용품, 꾸밈>잡화→기타꾸밈비, 주거>전기세→전기요금
  (function(){
    var CAT_RENAME=[
      {mid:'식비',from:'식비',to:'외식'},
      {mid:'생활',from:'생필품',to:'생활용품'},
      {mid:'꾸밈',from:'잡화',to:'기타꾸밈비'},
      {mid:'주거',from:'전기세',to:'전기요금'}
    ];
    var db=loadDB();var changed=false;
    (db.txs||[]).forEach(function(t){
      CAT_RENAME.forEach(function(r){
        if(t.mid===r.mid&&t.sub===r.from){t.sub=r.to;changed=true;}
      });
    });
    if(db.budgets){
      Object.keys(db.budgets).forEach(function(ym){
        var bym=db.budgets[ym];
        CAT_RENAME.forEach(function(r){
          if(bym[r.mid]&&bym[r.mid][r.from]!==undefined){
            bym[r.mid][r.to]=(bym[r.mid][r.to]||0)+bym[r.mid][r.from];
            delete bym[r.mid][r.from];
            changed=true;
          }
        });
      });
    }
    if(changed){localStorage.setItem('gaegyebu',JSON.stringify(db));scheduleSync();}
    var fxChanged=false;
    FX.forEach(function(f){CAT_RENAME.forEach(function(r){if(f.mid===r.mid&&f.sub===r.from){f.sub=r.to;fxChanged=true;}});});
    if(fxChanged)saveFX();
    var btChanged=false;
    BT.forEach(function(b){CAT_RENAME.forEach(function(r){if(b.mid===r.mid&&b.sub===r.from){b.sub=r.to;btChanged=true;}});});
    if(btChanged)saveBT();
    var insChanged=false;
    INSTALLMENTS.forEach(function(ins){CAT_RENAME.forEach(function(r){if(ins.mid===r.mid&&ins.sub===r.from){ins.sub=r.to;insChanged=true;}});});
    if(insChanged)saveIns();
  })();
  normalizeEvalOfIncomeSaving(); // 수입/저축 거래의 eval 정리 (서버 데이터를 받은 직후에도 다시 호출됨)
  repairKnownTxs();
  var now=new Date();
  curYM=now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0');
  calYM=curYM;
  document.getElementById('ti-date').value=localYMD(now);_tiAutoDate=localYMD(now);
  initTxKeys();
  var ps=document.getElementById('ti-pay');var eps=document.getElementById('em-pay');
  allPaysList().forEach(function(p){var o=document.createElement('option');o.value=o.textContent=p;ps.appendChild(o);var o2=document.createElement('option');o2.value=o2.textContent=p;eps.appendChild(o2);});
  buildMidSelectOptions();
  var sm=document.getElementById('s-mid');Object.keys(CATS).forEach(function(m){var o=document.createElement('option');o.value=o.textContent=m;sm.appendChild(o);});
  // 로컬 데이터 먼저 즉시 렌더링
  renderDash();
  // 서버에서 최신 데이터 백그라운드로 불러오기
  // 서버와 "합치기"(통째로 바꾸지 않음): 이 기기에서 아직 못 보낸 입력도 살리고, 다른 기기의 변경도 가져온다.
  // (예전엔 서버 거래로 이 기기 거래를 통째로 교체해서, 전송 전에 앱을 닫거나 로딩 중에 입력한 거래가 사라질 수 있었다)
  if(serverReady()){
    syncOnOpen();
  }else{
    setSyncIdle();
    if((loadDB().txs||[]).length)showToast('⚠️ 서버 주소·키가 설정돼 있지 않아요. ⚙️ 서버 설정에서 입력하면 다시 동기화돼요.');
  }
}
function onMid(){var m=document.getElementById('ti-mid').value;var c=CATS[m];document.getElementById('ti-type').value=c?c.p:'';var ss=document.getElementById('ti-sub');ss.innerHTML='';if(c)c.s.forEach(function(s){var o=document.createElement('option');o.value=o.textContent=s;ss.appendChild(o);});var p=c?c.p:'';document.getElementById('ti-evg').style.visibility=(p==='지출'||p==='저축')?'visible':'hidden';if(p==='저축')document.getElementById('ti-ev').value='저축';else if(p==='지출')document.getElementById('ti-ev').value='소비';
  var ptg=document.getElementById('ti-ptg');
  if(ptg){
    ptg.style.display=p==='지출'?'':'none';
    if(p!=='지출'){document.getElementById('ti-ptype').value='일시불';onPayTypeChange();}
  }
  onTiSubChange();
}
// ── 소분류별 자동완성(결제수단/지출유형 학습) ──────────────────
// 그동안 이 카테고리에 뭘로 결제하고 어떻게 평가했는지 학습해서, 소분류 고르면 자동으로 채워준다.
function getSubSuggestion(mid,sub,validPays){
  var db=loadDB();var txs=db.txs||[];
  var evalCount={},total=0;
  // 자동 결제수단 추천 끄기: 더 이상 자동으로 채우지 않음
  // 사용자가 직접 선택해야 함
  function mode(obj){
    var best=null,bestN=0;
    Object.keys(obj).forEach(function(k){if(obj[k]>bestN){best=k;bestN=obj[k];}});
    return{val:best,n:bestN};
  }
  txs.forEach(function(t){
    if(t.mid===mid&&t.sub===sub){
      total++;
      if(t.eval)evalCount[t.eval]=(evalCount[t.eval]||0)+1;
    }
  });
  var evalMode=mode(evalCount);
  // 결제수단 자동 추천 끄기 (payment: null)
  return{payment:null,paymentN:0,paymentTotal:0,paymentBasis:'',eval:evalMode.val,evalN:evalMode.n,total:total};
}
// 이력 학습과 상관없이 항상 같은 거래출처로 채워야 하는 소분류들 (mid|sub -> 거래출처).
// 택시는 이력이 1건 이하여도, 과거에 다른 카드로 쓴 적이 있어도 신한카드로 고정한다.
var SUB_PAY_OVERRIDE={'교통|택시':'신한카드(신)'};
function onTiSubChange(){
  var mid=document.getElementById('ti-mid').value;
  var sub=document.getElementById('ti-sub').value;
  var hint=document.getElementById('ti-suggest-hint');
  if(!mid||!sub||!hint){if(hint)hint.style.display='none';return;}
  var paySel=document.getElementById('ti-pay');
  var forcedPay=SUB_PAY_OVERRIDE[mid+'|'+sub];
  var forcedApplied=false;
  if(forcedPay&&paySel&&Array.prototype.some.call(paySel.options,function(o){return o.value===forcedPay;})){
    paySel.value=forcedPay;forcedApplied=true;
    paySel.dataset.forcedVal=forcedPay;
  }else if(paySel&&paySel.dataset.forcedVal){
    // 직전에 택시처럼 '고정 설정'으로 채운 값이 다른 소분류로 바꿨는데도 그대로 남아 잘못 저장되는 걸 막는다.
    // (사용자가 직접 다른 값으로 바꿨으면 건드리지 않는다)
    if(paySel.value===paySel.dataset.forcedVal&&paySel.options.length)paySel.value=paySel.options[0].value;
    delete paySel.dataset.forcedVal;
  }
  var validPays=paySel?Array.prototype.map.call(paySel.options,function(o){return o.value;}):null;
  var s=getSubSuggestion(mid,sub,validPays);
  if(s.total<2&&!forcedApplied){hint.style.display='none';return;} // 데이터가 너무 적으면(1건 이하) 학습 신뢰도 낮으니 생략
  var parts=[];
  if(forcedApplied)parts.push('거래출처 <b>'+forcedPay+'</b>(고정 설정)');
  if(s.total>=2){
    if(!forcedApplied&&s.payment){
      if(paySel&&Array.prototype.some.call(paySel.options,function(o){return o.value===s.payment;})){
        paySel.value=s.payment;
        parts.push('거래출처 <b>'+s.payment+'</b>('+s.paymentBasis+' '+s.paymentN+'/'+s.paymentTotal+'건)');
      }
    }
    var evg=document.getElementById('ti-evg');
    if(s.eval&&evg&&evg.style.visibility!=='hidden'){
      var evSel=document.getElementById('ti-ev');
      if(evSel&&Array.prototype.some.call(evSel.options,function(o){return o.value===s.eval;})){
        evSel.value=s.eval;
        parts.push('지출유형 <b>'+s.eval+'</b>('+s.evalN+'/'+s.total+'건)');
      }
    }
  }
  if(parts.length){
    hint.innerHTML='💡 이 항목은 '+(forcedApplied&&s.total<2?'':'보통 ')+parts.join(' · ')+' 로 '+(forcedApplied&&s.total<2?'자동 설정했어요.':'입력하셨어요 — 자동으로 채워드렸어요.');
    hint.style.display='block';
  }else{
    hint.style.display='none';
  }
}
function onEmMid(){var m=document.getElementById('em-mid').value;var c=CATS[m];var p=c?c.p:'';document.getElementById('em-type').value=p;var ss=document.getElementById('em-sub');ss.innerHTML='';if(c)c.s.forEach(function(s){var o=document.createElement('option');o.value=o.textContent=s;ss.appendChild(o);});var evg=document.getElementById('em-evg');if(evg)evg.style.display=(p==='지출'||p==='저축')?'':'none';if(p==='저축')document.getElementById('em-ev').value='저축';else if(p==='지출')document.getElementById('em-ev').value='소비';}
// ── 자동완성 검색 데이터 생성 ─────────────────────────────
function buildAcData(){
  var data=[];
  Object.keys(CATS).forEach(function(mid){
    var cat=CATS[mid];
    cat.s.forEach(function(sub){
      data.push({mid:mid,sub:sub,type:cat.p,icon:CE[mid]||'',subIcon:SUB_ICON[sub]||''});
    });
  });
  return data;
}

function initTxAc(){
  var inp=document.getElementById('ti-ac');
  var drop=document.getElementById('ti-ac-drop');
  if(!inp||!drop)return;

  // 이미 이벤트 등록됐으면 스킵
  if(inp._acInit)return;
  inp._acInit=true;

  var selIdx=-1;

  function renderDrop(kw){
    drop.innerHTML='';selIdx=-1;
    var kw2=(kw||'').trim().toLowerCase();
    var acData=buildAcData(); // 새 카테고리가 방금 추가됐을 수 있으니 검색할 때마다 최신 목록을 다시 만든다
    var results=kw2
      ?acData.filter(function(d){
          return d.mid.toLowerCase().includes(kw2)||d.sub.toLowerCase().includes(kw2);
        })
      :[];
    if(!results.length){drop.classList.remove('open');return;}
    results.slice(0,25).forEach(function(d,i){
      var item=document.createElement('div');item.className='ac-item';
      item.innerHTML='<span style="font-size:14px">'+(d.subIcon||d.icon||'')+'</span>'
        +'<span class="ac-main">'+d.mid+'</span>'
        +'<span style="color:var(--mu);font-size:12px;margin:0 4px">/</span>'
        +'<span style="font-size:12px;color:var(--tx)">'+d.sub+'</span>'
        +'<span class="ac-sub ac-badge '+(d.type==='수입'?'bg':d.type==='저축'?'bb':'br')+'" style="margin-left:auto">'+d.type+'</span>';
      item.onmousedown=function(e){
        e.preventDefault();
        // 중분류 select 업데이트
        var midSel=document.getElementById('ti-mid');
        if(midSel){midSel.value=d.mid;onMid();}
        // 소분류 select 업데이트 (onMid 후에) — 자동완성으로 고른 경우에도
        // "과거 이력 기반 결제수단/지출유형 추천"이 똑같이 동작하도록 onTiSubChange()를 명시적으로 호출한다.
        // (예전엔 .value만 바꾸고 change 이벤트가 안 일어나서, 자동완성으로 선택했을 때만 추천이 안 뜨는 문제가 있었음)
        setTimeout(function(){
          var subSel=document.getElementById('ti-sub');
          if(subSel){subSel.value=d.sub;onTiSubChange();}
        },50);
        // 대분류 업데이트
        var typeSel=document.getElementById('ti-type');
        if(typeSel)typeSel.value=d.type;
        // 지출유형 표시
        var evg=document.getElementById('ti-evg');
        if(evg)evg.style.visibility=(d.type==='지출')?'visible':'hidden';
        // 입력창 표시
        inp.value=d.mid+' / '+d.sub;
        drop.classList.remove('open');
      };
      drop.appendChild(item);
    });
    drop.classList.add('open');
  }

  inp.addEventListener('input',function(){renderDrop(inp.value);});
  inp.addEventListener('focus',function(){if(inp.value)renderDrop(inp.value);});
  inp.addEventListener('blur',function(){setTimeout(function(){drop.classList.remove('open');},150);});
  inp.addEventListener('keydown',function(e){
    var items=drop.querySelectorAll('.ac-item');
    if(!items.length)return;
    if(e.key==='ArrowDown'){e.preventDefault();selIdx=Math.min(selIdx+1,items.length-1);}
    else if(e.key==='ArrowUp'){e.preventDefault();selIdx=Math.max(selIdx-1,0);}
    else if(e.key==='Enter'&&selIdx>=0){items[selIdx].onmousedown(e);return;}
    else if(e.key==='Escape'){drop.classList.remove('open');return;}
    items.forEach(function(it,i){it.classList.toggle('sel',i===selIdx);});
    if(selIdx>=0)items[selIdx].scrollIntoView({block:'nearest'});
  });
}


function onPayTypeChange(){
  var ptype=document.getElementById('ti-ptype').value;
  var wrap=document.getElementById('ti-inst-wrap');
  if(wrap)wrap.style.display=ptype==='할부'?'':'none';
  if(ptype==='할부')onInstFieldsChange();
}
function onInstFieldsChange(){
  var principal=Number(document.getElementById('ti-inst-principal').value)||0;
  var totalMonths=Number(document.getElementById('ti-inst-months').value)||0;
  var rate=Number(document.getElementById('ti-inst-rate').value)||0;
  var current=Number(document.getElementById('ti-inst-current').value)||1;
  if(!principal||!totalMonths)return;
  var monthly=calcInsMonthlyAmount(principal,totalMonths,rate);
  var amt=monthly;
  if(current>=totalMonths){
    var prevRemain=getInsRemaining(principal,totalMonths,rate,totalMonths-1);
    amt=rate>0?(prevRemain+Math.round(prevRemain*(rate/100/12))):prevRemain;
  }
  document.getElementById('ti-amt').value=amt;
}
function saveTx(){
  var id=document.getElementById('edit-id').value;
  var btn=document.getElementById('ti-btn');btn.disabled=true;
  var ptype=document.getElementById('ti-ptg')&&document.getElementById('ti-ptg').style.display!=='none'?document.getElementById('ti-ptype').value:'일시불';
  var date=document.getElementById('ti-date').value;
  var mid=document.getElementById('ti-mid').value,sub=document.getElementById('ti-sub').value;
  var tx={date:date,mid:mid,sub:sub,type:document.getElementById('ti-type').value,amount:Number(document.getElementById('ti-amt').value)||0,memo:document.getElementById('ti-memo').value,payment:document.getElementById('ti-pay').value,eval:document.getElementById('ti-ev').value,fixed:false};
  // 수입 거래에는 지출유형(소비/낭비/투자/저축)이 의미가 없다. 수입을 고르면 이 칸은 숨겨지기만 하고
  // 직전에 골랐던 값(낭비 등)이 그대로 남아 있어서 같이 저장되던 문제를 입력 시점에서 막는다.
  if(tx.type==='수입')tx.eval='';
  if(!tx.date||!tx.mid||!tx.amount){document.getElementById('ti-res').innerHTML='<div class="al wrn">⚠️ 날짜, 카테고리, 금액은 필수예요.</div>';btn.disabled=false;return;}
  if(tx.amount<0||Math.floor(tx.amount)!==tx.amount){document.getElementById('ti-res').innerHTML='<div class="al wrn">⚠️ 금액은 0보다 큰 원 단위 숫자로 입력해 주세요.</div>';btn.disabled=false;return;}
  if(!id){var warn=txSaveWarnings(tx);if(warn&&_txWarnSig!==txWarnSig(tx)){_txWarnSig=txWarnSig(tx);document.getElementById('ti-res').innerHTML='<div class="al wrn">'+warn+'<br><b>맞으면 💾 저장을 한 번 더 눌러 주세요.</b></div>';btn.disabled=false;return;}}
  _txWarnSig=null;
  if(!isValidYMD(tx.date)){document.getElementById('ti-res').innerHTML='<div class="al wrn">⚠️ 날짜가 이상해요('+escCatHtml(tx.date)+'). 연도는 4자리로 입력해 주세요.</div>';btn.disabled=false;return;}

  if(ptype==='할부'&&!id){
    var principal=Number(document.getElementById('ti-inst-principal').value)||0;
    var totalMonths=Number(document.getElementById('ti-inst-months').value)||0;
    var rate=Number(document.getElementById('ti-inst-rate').value)||0;
    var current=Number(document.getElementById('ti-inst-current').value)||1;
    if(!principal||!totalMonths){document.getElementById('ti-res').innerHTML='<div class="al wrn">⚠️ 할부 총 원금과 개월수를 입력해주세요.</div>';btn.disabled=false;return;}
    var billingDay=Number(date.split('-')[2]);
    var firstYm=addMonthsToYm(date.slice(0,7),-(current-1));
    var monthlyAmt=calcInsMonthlyAmount(principal,totalMonths,rate);
    tx.amount=current>=totalMonths?(function(){var pr=getInsRemaining(principal,totalMonths,rate,totalMonths-1);return rate>0?(pr+Math.round(pr*(rate/100/12))):pr;})():monthlyAmt;
    var insId='ins_'+Date.now();
    addIns({id:insId,name:(tx.memo||sub||mid),mid:mid,sub:sub,payment:tx.payment,principal:principal,totalMonths:totalMonths,firstYm:firstYm,billingDay:billingDay,rate:rate});
    tx.installmentId=insId;
  }

  if(id){updateTx(id,tx);document.getElementById('ti-res').innerHTML='<div class="al suc">✅ 수정 완료!</div>';document.getElementById('edit-id').value='';document.getElementById('ti-btn').textContent='💾 저장';document.getElementById('inp-title').textContent='✏️ 거래 입력';}
  else{addTx(tx);afterTxSaved(tx);document.getElementById('ti-res').innerHTML=ptype==='할부'?'<div class="al suc">✅ 저장 완료! 할부로 등록돼서 다음달부터 💳 할부 관리에서 자동으로 안내해드려요.</div>':'<div class="al suc">✅ 저장 완료!</div>';}
  document.getElementById('ti-amt').value='';document.getElementById('ti-memo').value='';btn.disabled=false;updateAmtSay();
  var acBox=document.getElementById('ti-ac');if(acBox)acBox.value='';
  if(!(window.matchMedia&&matchMedia('(pointer:coarse)').matches))document.getElementById('ti-amt').focus(); // PC는 같은 분류로 이어서 입력하기 쉽게(폰은 키보드가 다시 튀어나오지 않게 그대로)
  document.getElementById('ti-ptype').value='일시불';onPayTypeChange();
  document.getElementById('ti-inst-principal').value='';document.getElementById('ti-inst-months').value='';document.getElementById('ti-inst-rate').value='0';document.getElementById('ti-inst-current').value='1';
  // 월별 카드 삽입
  setTimeout(function(){document.getElementById('ti-res').innerHTML='';},2500);renderHis();renderInsList();
}
function resetTx(){var acBox=document.getElementById('ti-ac');if(acBox)acBox.value='';_txWarnSig=null;document.getElementById('edit-id').value='';document.getElementById('inp-title').textContent='✏️ 거래 입력';document.getElementById('ti-btn').textContent='💾 저장';document.getElementById('ti-mid').value='';document.getElementById('ti-type').value='';document.getElementById('ti-sub').innerHTML='';document.getElementById('ti-amt').value='';document.getElementById('ti-memo').value='';document.getElementById('ti-evg').style.visibility='hidden';var ptg=document.getElementById('ti-ptg');if(ptg)ptg.style.display='none';document.getElementById('ti-ptype').value='일시불';onPayTypeChange();}
// select 옵션에 없는 값(더 이상 안 쓰는 결제수단 등)이 저장되어 있어도,
// 그 값을 잃어버리지 않게 임시로 옵션을 추가해서 안전하게 보존한다.
function ensureSelectHasValue(selId,val){
  if(!val)return;
  var sel=document.getElementById(selId);if(!sel)return;
  var exists=Array.prototype.some.call(sel.options,function(o){return o.value===val;});
  if(!exists){
    var o=document.createElement('option');o.value=val;o.textContent=val+' (더 이상 안 씀)';
    sel.appendChild(o);
  }
}
function openEdit(id){
  var db=loadDB();var tx=(db.txs||[]).find(function(t){return t.id===id;});if(!tx)return;
  editId=id;
  document.getElementById('em-date').value=tx.date||'';
  ensureSelectHasValue('em-mid',tx.mid);document.getElementById('em-mid').value=tx.mid||'';onEmMid();
  ensureSelectHasValue('em-sub',tx.sub);document.getElementById('em-sub').value=tx.sub||''; // 목록에 없는 소분류도 그대로(예전엔 50ms 뒤 첫 소분류로 조용히 바뀔 수 있었음)
  document.getElementById('em-type').value=tx.type||'';
  document.getElementById('em-amt').value=tx.amount||'';
  document.getElementById('em-memo').value=tx.memo||'';
  ensureSelectHasValue('em-pay',tx.payment);
  document.getElementById('em-pay').value=tx.payment||'';
  document.getElementById('em-ev').value=tx.eval||'소비';
  // 이미 같은 mid/sub/memo로 등록된 고정거래가 있으면 체크된 상태로 보여주고, 체크박스를 비활성화(중복 등록 방지)
  var alreadyFixed=FX.some(function(f){return f.mid===tx.mid&&f.sub===tx.sub&&(f.memo||'')===(tx.memo||'');});
  var fixedCb=document.getElementById('em-mkfixed');
  fixedCb.checked=alreadyFixed;
  fixedCb.disabled=alreadyFixed;
  var fixedLabel=fixedCb.nextElementSibling;
  if(fixedLabel)fixedLabel.textContent=alreadyFixed?'🔁 이미 고정지출로 등록된 항목이에요 (입력/내역 탭의 고정거래 관리에서 수정하세요)':'🔁 이 거래를 고정지출로 등록 (매달 반복되는 항목이면 체크하세요 · 같은 메모의 고정거래가 이미 있으면 중복 등록 안 돼요)';
  // 경조사 거래(또는 노트와 연결된 거래)면 노트로 건너가는 줄을 보여준다 — 노트↔거래 양방향 이동(2026-12-03)
  var gjRow=document.getElementById('em-gj-row');
  if(gjRow){
    var gnote=gjRecordForTx(tx.id);
    gjRow.style.display=(tx.mid==='경조선물'||gnote)?'flex':'none';
    var gtxt=document.getElementById('em-gj-txt');
    if(gtxt)gtxt.textContent=gnote?('💐 연결된 노트: '+(gnote.person||'이름 없음')+' · '+gnote.kind+' · '+ff(gnote.amount)):'💐 경조사 거래예요 — 노트에 인물·관계를 남겨 두면 인물별로 볼 수 있어요.';
  }
  document.getElementById('edit-md').classList.add('on');
}
function saveEdit(){
  if(!editId)return;
  var tx={date:document.getElementById('em-date').value,mid:document.getElementById('em-mid').value,sub:document.getElementById('em-sub').value,type:document.getElementById('em-type').value,amount:Number(document.getElementById('em-amt').value)||0,memo:document.getElementById('em-memo').value,payment:document.getElementById('em-pay').value,eval:document.getElementById('em-ev').value};
  // 수정 모달은 eval이 비어 있으면 '소비'로 채워서 보여주기 때문에, 수입 거래를 수정만 해도 '소비'가 붙던 문제를 막는다.
  if(tx.type==='수입')tx.eval='';
  if(!isValidYMD(tx.date)){showToast('⚠️ 날짜가 이상해요('+tx.date+'). 연도는 4자리로 입력해 주세요.');return;}
  if(!tx.mid){showToast('⚠️ 카테고리를 골라 주세요.');return;}
  if(!(tx.amount>0)||Math.floor(tx.amount)!==tx.amount){showToast('⚠️ 금액은 0보다 큰 원 단위 숫자로 입력해 주세요.');return;}
  updateTx(editId,tx);
  // "고정지출로 등록" 체크박스가 켜져 있고, 아직 등록 안 된 경우에만 FX에 새로 추가
  var mkFixed=document.getElementById('em-mkfixed');
  if(mkFixed&&mkFixed.checked&&!mkFixed.disabled){
    var dup=FX.some(function(f){return f.mid===tx.mid&&f.sub===tx.sub&&(f.memo||'')===(tx.memo||'');});
    if(!dup){
      addFxItem({type:tx.type,mid:tx.mid,sub:tx.sub,memo:tx.memo||'',amt:tx.amount,pay:tx.payment,eval:tx.eval||''});
      showToast('✅ 수정 완료! 🔁 고정지출로도 등록했어요.');
      closeMd("edit-md");renderHis();
      return;
    }
  }
  closeMd("edit-md");renderHis();showToast('✅ 수정 완료!');
}
function deleteFromEdit(){
  if(!editId)return;if(!confirm('이 거래를 삭제할까요?'))return;
  var gone=(loadDB().txs||[]).find(function(t){return t.id===editId;});
  var gnote=gjRecordForTx(editId);
  deleteTx(editId);closeMd("edit-md");renderHis();
  if(gnote)showToastAction('🗑️ 거래를 지웠어요. 💐 "'+(gnote.person||'이름 없음')+'" 노트는 "거래 삭제됨"으로 남습니다.','되돌리기',function(){restoreTx(gone);});
  else if(gone&&String(gone.id).indexOf('auto-mt-')!==0)showToastAction('🗑️ 삭제됐어요.','되돌리기',function(){restoreTx(gone);});
  else showToast('🗑️ 삭제됐어요.');
}
// ── 입력 도우미(2026-11-12) ────────────────────────────────────────────
// 지운 거래를 같은 번호 그대로 되살림(동기화는 번호 기준이라 다른 기기에서도 그대로 살아남)
function restoreTx(tx){var db=loadDB();if(!db.txs)db.txs=[];if(!db.txs.some(function(t){return t.id===tx.id;})){db.txs.push(tx);saveDB(db);}renderHis();showToast('↩️ 되돌렸어요.');}
// 버튼이 달린 알림(6초)
function showToastAction(msg,label,fn){
  var t=document.createElement('div');t.className='toast-act';
  var sp=document.createElement('span');sp.textContent=msg;t.appendChild(sp);
  var b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=function(){t.remove();fn();};t.appendChild(b);
  document.body.appendChild(t);setTimeout(function(){t.remove();},6000);
}
// 저장 직후: 무엇이 저장됐는지 + [되돌리기]
function afterTxSaved(tx){
  var d=tx.date.slice(5).replace('-','/');
  showToastAction('✅ '+d+' '+tx.mid+'>'+tx.sub+' '+ff(tx.amount)+' 저장'+(tx.date.slice(0,7)!==gYM()?' (다른 달이라 지금 보는 내역엔 안 보여요)':''),'되돌리기',function(){deleteTx(tx.id);renderHis();showToast('↩️ 저장을 취소했어요.');});
}
// 같은 소분류의 최근 금액 중간값(평소 금액). 거래가 3건 미만이면 0
function subMedianAmount(mid,sub){
  var a=(loadDBRO().txs||[]).filter(function(t){return t.mid===mid&&t.sub===sub&&Number(t.amount)>0;}).sort(function(x,y){return x.date<y.date?1:-1;}).slice(0,30).map(function(t){return Number(t.amount);}).sort(function(x,y){return x-y;});
  return a.length>=3?a[Math.floor(a.length/2)]:0;
}
// 저장 전 확인할 것: (지출만) 평소보다 5배 넘게 큰 금액 · 같은 날 같은 분류·금액 거래(중복 정리와 같은 기준)
function txSaveWarnings(tx){
  var w=[],med=subMedianAmount(tx.mid,tx.sub);
  if(tx.type==='지출'&&med>0&&tx.amount>=med*5)w.push('💡 이 소분류는 평소 '+ff(med)+' 정도인데 '+ff(tx.amount)+'이에요. 0을 하나 더 치지 않았는지 확인해 주세요.');
  var dup=(loadDBRO().txs||[]).find(function(t){return t.date===tx.date&&t.type===tx.type&&t.mid===tx.mid&&t.sub===tx.sub&&Number(t.amount)===tx.amount;});
  if(dup)w.push('⚠️ 같은 날 같은 분류·금액 거래가 이미 있어요'+(dup.memo?'(메모: '+escCatHtml(dup.memo)+')':'')+'.');
  return w.join('<br>');
}
var _txWarnSig=null;
function txWarnSig(tx){return[tx.date,tx.mid,tx.sub,tx.amount].join('|');}
// 금액을 "5만 2천원"처럼 읽어 주기
function amtKorean(n){
  n=Math.floor(Math.abs(n));if(!n)return'';
  var eok=Math.floor(n/1e8),man=Math.floor(n%1e8/1e4),rest=n%1e4,out=[];
  if(eok)out.push(eok.toLocaleString()+'억');if(man)out.push(man.toLocaleString()+'만');
  if(rest){var ch=Math.floor(rest/1000),r2=rest%1000;out.push((ch?ch+'천':'')+(r2?(ch?' ':'')+r2:''));}
  return out.join(' ')+'원';
}
function updateAmtSay(){
  var el=document.getElementById('ti-amt-say'),v=Number(document.getElementById('ti-amt').value);if(!el)return;
  if(!v){el.textContent='';el.className='ti-hint';return;}
  var bad=v<0||Math.floor(v)!==v;
  el.className='ti-hint'+(bad?' wrn':'');
  el.textContent=bad?'⚠️ 0보다 큰 원 단위 숫자만 저장돼요':ff(v)+' ('+amtKorean(v)+')';
  _txWarnSig=null;
}
// 날짜: [오늘][어제] · 오늘이 아니면 칸 아래에 표시 · 다음 날 앱을 다시 열면(자동으로 넣은 날짜 그대로면) 오늘로
var _tiAutoDate=null;
function setTiDate(off){var d=new Date();d.setDate(d.getDate()+off);var v=localYMD(d);document.getElementById('ti-date').value=v;_tiAutoDate=off===0?v:null;updateTiDateHint();}
function updateTiDateHint(){
  var el=document.getElementById('ti-date-hint'),v=document.getElementById('ti-date').value;if(!el)return;
  var t=localYMD(new Date()),y=new Date();y.setDate(y.getDate()-1);
  if(!v||v===t){el.textContent='';el.className='ti-hint';return;}
  var dd=new Date(v+'T00:00:00'),wd='일월화수목금토'.charAt(dd.getDay());
  el.className='ti-hint wrn';el.textContent=v===localYMD(y)?'어제('+wd+') 날짜예요':'⚠️ '+(dd.getMonth()+1)+'월 '+dd.getDate()+'일('+wd+') 날짜예요';
}
document.addEventListener('visibilitychange',function(){
  if(document.visibilityState!=='visible')return;
  var el=document.getElementById('ti-date');if(!el)return;
  var t=localYMD(new Date());
  if(_tiAutoDate&&el.value===_tiAutoDate&&_tiAutoDate!==t){el.value=t;_tiAutoDate=t;}
  updateTiDateHint();
});
// Enter: 금액 → 메모로, 메모 → 저장
function initTxKeys(){
  var a=document.getElementById('ti-amt'),m=document.getElementById('ti-memo');if(!a||!m||a._keys)return;a._keys=true;
  a.addEventListener('keydown',function(e){if(e.key==='Enter'&&!e.isComposing){e.preventDefault();m.focus();}});
  m.addEventListener('keydown',function(e){if(e.key==='Enter'&&!e.isComposing){e.preventDefault();saveTx();}});
}
// 수정 창의 거래를 입력 폼에 복사(날짜는 오늘)
function copyFromEdit(){
  var g=function(id){return document.getElementById(id).value;};
  var mid=g('em-mid'),sub=g('em-sub'),amt=g('em-amt'),memo=g('em-memo'),pay=g('em-pay');
  closeMd('edit-md');if(curPage!=='inp')go('inp');
  fillTxForm({mid:mid,sub:sub,amount:amt,memo:memo,payment:pay});setTiDate(0);
  showToast('📄 입력 칸에 복사했어요. 금액만 확인하고 저장하세요.');
}
// 입력 폼 채우기(분류 → 소분류 추천 → 메모·결제수단·금액) 후 금액 칸으로
function fillTxForm(o){
  var midSel=document.getElementById('ti-mid');if(!midSel||!CATS[o.mid])return;
  midSel.value=o.mid;onMid();
  ensureSelectHasValue('ti-sub',o.sub);document.getElementById('ti-sub').value=o.sub;onTiSubChange();
  if(o.memo!=null)document.getElementById('ti-memo').value=o.memo;
  if(o.payment){ensureSelectHasValue('ti-pay',o.payment);document.getElementById('ti-pay').value=o.payment;}
  if(o.amount)document.getElementById('ti-amt').value=o.amount;
  var acBox=document.getElementById('ti-ac');if(acBox)acBox.value=o.mid+' / '+o.sub;
  updateAmtSay();_txWarnSig=null;
  var a=document.getElementById('ti-amt');if(a){a.focus();if(a.select)a.select();}
}
// 자주 쓰는 거래: 최근 90일에 3번 이상 같은 (분류·소분류·메모·결제수단)으로 넣은 변동 거래, 많이 쓴 순 8개(한 줄, 옆으로 밀어 보기)
var _quickCache={key:'',list:[]};
function quickTxList(){
  var txs=loadDBRO().txs||[],key=txs.length+'|'+(txs.length?txs[txs.length-1].id:'');
  if(_quickCache.key===key)return _quickCache.list;
  var from=localYMD(new Date(Date.now()-90*864e5)),m={};
  var EXCL_PAYS=['현대카드','현대카드(신)'];
  function isExcludedPay(p){return EXCL_PAYS.indexOf(p)>=0;}
  txs.forEach(function(t){
    if(!t.date||t.date<from||!t.mid||!t.sub||t.installmentId||String(t.id).indexOf('auto-')===0||isFixed(t))return; // 고정 거래(보험료 등)는 고정 거래 카드에서
    // 현대카드 등 더 이상 쓰지 않는 결제수단은 자동으로 제외
    if(isExcludedPay(t.payment))return;
    var k=[t.mid,t.sub,t.memo||'',t.payment||''].join('\u0001');
    var e=m[k]||(m[k]={mid:t.mid,sub:t.sub,memo:t.memo||'',payment:t.payment||'',n:0,last:'',amount:0});
    e.n++;if(t.date>=e.last){e.last=t.date;e.amount=Number(t.amount)||0;}
  });
  var list=Object.keys(m).map(function(k){return m[k];}).filter(function(e){return e.n>=3;}).sort(function(a,b){return b.n-a.n||(a.last<b.last?1:-1);}).slice(0,8);
  _quickCache={key:key,list:list};return list;
}
function renderTiQuick(){
  var el=document.getElementById('ti-quick');if(!el)return;
  el.innerHTML='';
}
function pickQuickTx(i){var e=quickTxList()[i];if(e)fillTxForm({mid:e.mid,sub:e.sub,memo:e.memo,payment:e.payment,amount:e.amount});}

// ── 자주 쓰는 거래 관리(설정 화면) ──────────────────────────────
// 사용자가 직접 제외한 (mid|sub|memo|payment) 조합을 localStorage에 저장해서,
// quickTxList()가 자동으로 잡는 목록에서 강제로 빼낸다. 재계산 버튼으로 다시 갱신 가능.
var QUICK_EXCL_KEY="gaegyebu_quick_excl";
function readQuickExcl(){
  return readArrKey(QUICK_EXCL_KEY).filter(function(x){return typeof x==="string";});
}
function writeQuickExcl(list){
  localStorage.setItem(QUICK_EXCL_KEY,JSON.stringify(list));scheduleSync();
}
function quickExclKey(e){
  return [e.mid,e.sub,e.memo||"",e.payment||""].join("");
}
function quickTxListExcl(){
  var excl={};readQuickExcl().forEach(function(k){excl[k]=true;});
  return quickTxList().filter(function(e){return !excl[quickExclKey(e)];});
}
// 화면 목록의 i번째 거래를 '제외 목록'에 넣는다(목록에서 빠짐)
function removeQuickExcl(i){
  var e=quickTxListExcl()[i];if(!e)return;
  var k=quickExclKey(e),list=readQuickExcl();
  if(list.indexOf(k)<0)list.push(k);
  writeQuickExcl(list);
  renderQuickMgr();
  var res=document.getElementById("quickmgr-res");if(res)res.innerHTML="<div class=\"al suc\" style=\"font-size:11px\">목록에서 제외했어요. '전체 제외 해제'를 누르면 다시 나와요.</div>";
}
function refreshQuickMgr(){
  _quickCache.key="";
  renderQuickMgr();
  var res=document.getElementById("quickmgr-res");if(res)res.innerHTML="<div class=\"al inf\" style=\"font-size:11px\">목록을 다시 계산했어요.</div>";
}
function clearQuickMgr(){
  writeQuickExcl([]);
  renderQuickMgr();
  var res=document.getElementById("quickmgr-res");if(res)res.innerHTML="<div class=\"al inf\" style=\"font-size:11px\">제외 목록을 모두 지웠어요. 🔄 재계산으로 최신 목록을 확인할 수 있어요.</div>";
}
function renderQuickMgr(){
  var el=document.getElementById("quickmgr-list");if(!el)return;
  var list=quickTxListExcl();
  if(!list.length){el.innerHTML="<span style=\"font-size:12px;color:var(--mu)\">자주 쓰는 거래가 없어요. 🔄 재계산으로 최신 상태를 확인하거나, 거래를 더 입력해보세요.</span>";return;}
  el.innerHTML=list.map(function(e,i){return "<span style=\"display:inline-flex;align-items:center;gap:4px;background:var(--sf2);border:1px solid var(--bd2);border-radius:14px;padding:3px 8px;font-size:12px\">"+(SUB_ICON[e.sub]||CE[e.mid]||"")+" "+escCatHtml(e.memo||e.sub)+" <span style=\"color:var(--mu);font-size:11px\">· "+escCatHtml(e.mid+"/"+e.sub)+(e.payment?" · "+escCatHtml(e.payment):"")+" · "+e.n+"번</span> <button onclick=\"removeQuickExcl("+i+")\" style=\"border:none;background:none;color:var(--br);cursor:pointer;font-size:14px;line-height:1;padding:0 2px\" title=\"목록에서 제거\">🗑️</button></span>";}).join("");
}
// 카테고리 검색에서 과거 메모(가게 이름)도 찾기: 메모 → 가장 많이 쓴 분류·결제수단
var _memoIdxCache={key:'',idx:null};
function memoIndex(){
  var txs=loadDBRO().txs||[],key=txs.length+'|'+(txs.length?txs[txs.length-1].id:'');
  if(_memoIdxCache.key===key)return _memoIdxCache.idx;
  var m={};
  txs.forEach(function(t){
    var memo=(t.memo||'').trim();if(!memo||!t.mid||!t.sub||!CATS[t.mid])return;
    var e=m[memo]||(m[memo]={memo:memo,n:0,c:{}});e.n++;
    var k=t.mid+'\u0001'+t.sub+'\u0001'+(t.payment||'');e.c[k]=(e.c[k]||0)+1;
  });
  var idx=Object.keys(m).map(function(k){var e=m[k],best=Object.keys(e.c).sort(function(a,b){return e.c[b]-e.c[a];})[0].split('\u0001');return{memo:e.memo,n:e.n,mid:best[0],sub:best[1],payment:best[2]};});
  _memoIdxCache={key:key,idx:idx};return idx;
}
// ── 할부 관리 ────────────────────────────────────────────────
// 총 원금과 총 개월수만 넣어두면, 매달 회차와 이번달 납부액을 자동 계산해서 알려준다.
var INS_KEY='gaegyebu_installments';
var INSTALLMENTS=[];
function loadIns(){
  INSTALLMENTS=readArrKey(INS_KEY).filter(isPlainObj);
}
function saveIns(){localStorage.setItem(INS_KEY,JSON.stringify(INSTALLMENTS));scheduleSync();}
function addIns(item){INSTALLMENTS.push(item);saveIns();}
function updateIns(i,item){INSTALLMENTS[i]=item;saveIns();}
function removeIns(i){INSTALLMENTS.splice(i,1);saveIns();}
function monthsBetweenYm(fromYm,toYm){
  var f=fromYm.split('-').map(Number),t=toYm.split('-').map(Number);
  return(t[0]-f[0])*12+(t[1]-f[1]);
}
function addMonthsToYm(ym,delta){
  var p=ym.split('-').map(Number);
  var total=p[0]*12+(p[1]-1)+delta;
  var y=Math.floor(total/12),m=total%12+1;
  return y+'-'+String(m).padStart(2,'0');
}
function calcInsMonthlyAmount(principal,totalMonths,rate){
  if(rate>0){
    var r=rate/100/12;
    return Math.round(principal*r/(1-Math.pow(1+r,-totalMonths)));
  }
  return Math.floor(principal/totalMonths);
}
function getInsRemaining(principal,totalMonths,rate,paidCount){
  paidCount=Math.min(Math.max(paidCount,0),totalMonths);
  if(rate>0){
    var r=rate/100/12,N=totalMonths;
    if(paidCount<=0)return principal;
    if(paidCount>=N)return 0;
    var val=principal*(Math.pow(1+r,N)-Math.pow(1+r,paidCount))/(Math.pow(1+r,N)-1);
    return Math.round(val);
  }
  var perMonth=Math.floor(principal/totalMonths);
  var paidSoFar=paidCount>=totalMonths?principal:paidCount*perMonth;
  return Math.max(principal-paidSoFar,0);
}
function getInsStatus(item,ym){
  var num=monthsBetweenYm(item.firstYm,ym)+1;
  var notStarted=num<1;
  var done=num>item.totalMonths;
  var rate=Number(item.rate)||0;
  var paidCount=Math.min(Math.max(num-1,0),item.totalMonths);
  var remaining=getInsRemaining(item.principal,item.totalMonths,rate,paidCount);
  var paidSoFar=item.principal-remaining;
  var monthly=calcInsMonthlyAmount(item.principal,item.totalMonths,rate);
  var amount=0;
  if(!notStarted&&!done){
    if(num===item.totalMonths){
      var prevRemain=getInsRemaining(item.principal,item.totalMonths,rate,item.totalMonths-1);
      amount=rate>0?(prevRemain+Math.round(prevRemain*(rate/100/12))):prevRemain;
    }else{
      amount=monthly;
    }
  }
  return{num:num,amount:amount,done:done,notStarted:notStarted,perMonth:monthly,paidSoFar:paidSoFar,remaining:remaining};
}
function renderInsList(){
  var wrap=document.getElementById('ins-list');if(!wrap)return;
  var ym=gYM();
  if(!INSTALLMENTS.length){wrap.innerHTML='<div class="em">📭 등록된 할부가 없어요.</div>';return;}
  var thisTxs=getTxs(ym);
  wrap.innerHTML='';
  INSTALLMENTS.forEach(function(item,i){
    var st=getInsStatus(item,ym);
    var recorded=thisTxs.some(function(t){return t.installmentId===item.id;});
    var row=document.createElement('div');row.className='fxi';
    var pct=Math.min(100,Math.round(st.paidSoFar/item.principal*100));
    var statusText=st.notStarted?'시작 전':st.done?'완납 🎉':(st.num+'/'+item.totalMonths+'회차');
    row.innerHTML='<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px">'
      +'<span style="font-weight:700;font-size:13px">'+(CE[item.mid]||'💳')+' '+item.name+'</span>'
      +'<span class="bk '+(st.done?'bg':'bpu')+'" style="font-size:11px">'+statusText+'</span>'
      +'</div>'
      +'<div style="font-size:11px;color:var(--mu);margin-bottom:6px">'+item.mid+' &gt; '+item.sub+' · 원금 '+ff(item.principal)+(item.rate>0?' · 연 '+item.rate+'%':' · 무이자')+' · 남은금액 '+ff(st.remaining)+' · 매달 '+(item.billingDay||1)+'일 결제</div>'
      +'<div style="height:5px;background:var(--sf3);border-radius:3px;overflow:hidden;margin-bottom:8px"><div style="width:'+pct+'%;height:100%;background:var(--pu);border-radius:3px"></div></div>';
    var actionRow=document.createElement('div');actionRow.className='fx g8';
    if(!st.done&&!st.notStarted){
      var payBtn=document.createElement('button');
      payBtn.className='btn '+(recorded?'bg2':'bs');payBtn.style.fontSize='11px';
      payBtn.textContent=recorded?'✓ 이번달 기록됨':'💾 이번달 납부('+ff(st.amount)+') 기록';
      payBtn.disabled=recorded;
      (function(ii){payBtn.onclick=function(){recordInsPayment(ii);};})(i);
      actionRow.appendChild(payBtn);
    }
    var editBtn=document.createElement('button');editBtn.className='btn bg2 bsm';editBtn.textContent='⚙️';
    (function(ii){editBtn.onclick=function(){openEditIns(ii);};})(i);
    actionRow.appendChild(editBtn);
    var delBtn=document.createElement('button');delBtn.className='btn bg2 bsm';delBtn.textContent='🗑️';
    (function(ii){delBtn.onclick=function(){deleteIns(ii);};})(i);
    actionRow.appendChild(delBtn);
    row.appendChild(actionRow);
    wrap.appendChild(row);
  });
}
function recordInsPayment(i){
  var item=INSTALLMENTS[i];if(!item)return;
  var ym=gYM();var st=getInsStatus(item,ym);
  if(st.done||st.notStarted)return;
  var day=item.billingDay||1;
  var daysInMonth=new Date(Number(ym.split('-')[0]),Number(ym.split('-')[1]),0).getDate();
  var date=ym+'-'+String(Math.min(day,daysInMonth)).padStart(2,'0');
  addTx({date:date,mid:item.mid,sub:item.sub,type:'지출',amount:st.amount,memo:item.name+' 할부('+st.num+'/'+item.totalMonths+')',payment:item.payment,eval:isCarLoanCat(item.mid,item.sub)?'저축':'소비',fixed:false,installmentId:item.id});
  renderInsList();renderHis();
  showToast('✅ '+item.name+' '+st.num+'회차 기록됐어요!');
}
function insMidOptions(selectedMid){
  return Object.keys(CATS).filter(function(m){return CATS[m].p==='지출';}).map(function(m){
    return'<option value="'+m+'"'+(m===selectedMid?' selected':'')+'>'+m+'</option>';
  }).join('');
}
function openAddIns(){
  var existing=document.getElementById('add-ins-md');if(existing)existing.remove();
  var mids=Object.keys(CATS).filter(function(m){return CATS[m].p==='지출';});
  var defMid=mids[0];
  var md=document.createElement('div');md.className='mdbg on';md.id='add-ins-md';
  md.innerHTML='<div class="md">'
    +'<div class="mdh"><h3>➕ 할부 추가</h3><button class="mdc" onclick="document.getElementById(\'add-ins-md\').remove()">✕</button></div>'
    +'<div><label>상품명</label><input type="text" id="ains-name" placeholder="예: 노트북" class="md-input"></div>'
    +'<div class="fg c2 mt8">'
    +'<div><label>대분류</label><select id="ains-mid" onchange="fillBudgetSubOptions(\'ains-sub\',this.value)" class="md-input">'+insMidOptions(defMid)+'</select></div>'
    +'<div><label>소분류</label><select id="ains-sub" class="md-input"></select></div>'
    +'</div>'
    +'<div><label>결제수단</label><select id="ains-pay" class="md-input">'+PAYS.map(function(p){return'<option value="'+p+'">'+p+'</option>';}).join('')+'</select></div>'
    +'<div class="fg c4 mt8">'
    +'<div><label>총 원금(원)</label><input type="number" id="ains-principal" placeholder="예: 1200000" class="md-input"></div>'
    +'<div><label>총 할부 개월</label><input type="number" id="ains-months" placeholder="예: 12" class="md-input"></div>'
    +'<div><label>연 이자율(%)</label><input type="number" step="0.01" id="ains-rate" placeholder="무이자면 0" value="0" class="md-input"></div>'
    +'<div><label>현재 회차</label><input type="number" id="ains-current" placeholder="예: 1" value="1" class="md-input"></div>'
    +'</div>'
    +'<div class="mt8"><label>매달 결제일(1~28)</label><input type="number" id="ains-billday" placeholder="예: 15" min="1" max="28" value="1" class="md-input"></div>'
    +'<div style="font-size:11px;color:var(--mu);margin-top:6px">"현재 회차"는 이번달 기준 몇 번째 납부인지예요. 예: 이번이 3번째 결제면 3 입력.</div>'
    +'<div class="fx g8 mt8">'
    +'<button class="btn bp" onclick="confirmAddIns()">💾 추가</button>'
    +'<button class="btn bg2" onclick="document.getElementById(\'add-ins-md\').remove()">취소</button>'
    +'</div>'
    +'</div>';
  document.body.appendChild(md);
  fillBudgetSubOptions('ains-sub',defMid);
}
function confirmAddIns(){
  var name=document.getElementById('ains-name').value.trim();
  if(!name){showToast('⚠️ 상품명을 입력해주세요.');return;}
  var mid=document.getElementById('ains-mid').value;
  var sub=document.getElementById('ains-sub').value;
  var payment=document.getElementById('ains-pay').value;
  var principal=Number(document.getElementById('ains-principal').value)||0;
  var totalMonths=Number(document.getElementById('ains-months').value)||0;
  var current=Number(document.getElementById('ains-current').value)||1;
  var billingDay=Number(document.getElementById('ains-billday').value)||1;
  var rate=Number(document.getElementById('ains-rate').value)||0;
  if(!principal||!totalMonths){showToast('⚠️ 총 원금과 할부 개월을 입력해주세요.');return;}
  var firstYm=addMonthsToYm(gYM(),-(current-1));
  addIns({id:'ins_'+Date.now(),name:name,mid:mid,sub:sub,payment:payment,principal:principal,totalMonths:totalMonths,firstYm:firstYm,billingDay:billingDay,rate:rate});
  document.getElementById('add-ins-md').remove();
  renderInsList();
  showToast('✅ 할부가 추가됐어요!');
}
function openEditIns(i){
  var item=INSTALLMENTS[i];if(!item)return;
  var ym=gYM();var st=getInsStatus(item,ym);
  var existing=document.getElementById('edit-ins-md');if(existing)existing.remove();
  var md=document.createElement('div');md.className='mdbg on';md.id='edit-ins-md';
  md.innerHTML='<div class="md">'
    +'<div class="mdh"><h3>⚙️ 할부 수정</h3><button class="mdc" onclick="document.getElementById(\'edit-ins-md\').remove()">✕</button></div>'
    +'<div><label>상품명</label><input type="text" id="eins-name" value="'+item.name.replace(/"/g,'&quot;')+'" class="md-input"></div>'
    +'<div class="fg c2 mt8">'
    +'<div><label>대분류</label><select id="eins-mid" onchange="fillBudgetSubOptions(\'eins-sub\',this.value)" class="md-input">'+insMidOptions(item.mid)+'</select></div>'
    +'<div><label>소분류</label><select id="eins-sub" class="md-input"></select></div>'
    +'</div>'
    +'<div><label>결제수단</label><select id="eins-pay" class="md-input">'+PAYS.map(function(p){return'<option value="'+p+'"'+(p===item.payment?' selected':'')+'>'+p+'</option>';}).join('')+(item.payment&&PAYS.indexOf(item.payment)<0?'<option value="'+item.payment+'" selected>'+item.payment+' (더 이상 안 씀)</option>':'')+'</select></div>'
    +'<div class="fg c4 mt8">'
    +'<div><label>총 원금(원)</label><input type="number" id="eins-principal" value="'+item.principal+'" class="md-input"></div>'
    +'<div><label>총 할부 개월</label><input type="number" id="eins-months" value="'+item.totalMonths+'" class="md-input"></div>'
    +'<div><label>연 이자율(%)</label><input type="number" step="0.01" id="eins-rate" value="'+(item.rate||0)+'" class="md-input"></div>'
    +'<div><label>현재 회차</label><input type="number" id="eins-current" value="'+st.num+'" class="md-input"></div>'
    +'</div>'
    +'<div class="mt8"><label>매달 결제일(1~28)</label><input type="number" id="eins-billday" value="'+(item.billingDay||1)+'" min="1" max="28" class="md-input"></div>'
    +'<div class="fx g8 mt8">'
    +'<button class="btn bp" onclick="confirmEditIns('+i+')">💾 저장</button>'
    +'<button class="btn bg2" onclick="document.getElementById(\'edit-ins-md\').remove()">취소</button>'
    +'</div>'
    +'</div>';
  document.body.appendChild(md);
  fillBudgetSubOptions('eins-sub',item.mid,item.sub);
}
function confirmEditIns(i){
  var name=document.getElementById('eins-name').value.trim();
  if(!name){showToast('⚠️ 상품명을 입력해주세요.');return;}
  var mid=document.getElementById('eins-mid').value;
  var sub=document.getElementById('eins-sub').value;
  var payment=document.getElementById('eins-pay').value;
  var principal=Number(document.getElementById('eins-principal').value)||0;
  var totalMonths=Number(document.getElementById('eins-months').value)||0;
  var current=Number(document.getElementById('eins-current').value)||1;
  var billingDay=Number(document.getElementById('eins-billday').value)||1;
  var rate=Number(document.getElementById('eins-rate').value)||0;
  if(!principal||!totalMonths){showToast('⚠️ 총 원금과 할부 개월을 입력해주세요.');return;}
  var firstYm=addMonthsToYm(gYM(),-(current-1));
  var old=INSTALLMENTS[i];
  updateIns(i,{id:old.id,name:name,mid:mid,sub:sub,payment:payment,principal:principal,totalMonths:totalMonths,firstYm:firstYm,billingDay:billingDay,rate:rate});
  document.getElementById('edit-ins-md').remove();
  renderInsList();
  showToast('✅ 할부가 수정됐어요!');
}
function deleteIns(i){
  var item=INSTALLMENTS[i];if(!item)return;
  if(!confirm('"'+item.name+'" 할부 관리를 중단할까요? (이미 기록된 거래는 남아있어요)'))return;
  removeIns(i);
  renderInsList();
  showToast('🗑️ 삭제됐어요.');
}

// ── 로컬(사용자 시간대) 날짜 헬퍼 ──────────────────────────────────
// Date.toISOString()은 UTC 기준이라, 한국(UTC+9)에서는 새벽 0~9시에 "어제" 날짜가 나오고
// 로컬 자정 Date를 변환하면 하루 전 날짜가 나온다. 날짜 문자열은 항상 이 헬퍼(로컬 기준)로 만든다.
function pad2(n){return String(n).padStart(2,'0');}
function localYMD(d){return d.getFullYear()+'-'+pad2(d.getMonth()+1)+'-'+pad2(d.getDate());}
function localToday(){return localYMD(new Date());}
// ── 고정거래 예상 날짜 계산 (과거 이력 분석 + 영업일 보정) ──────────────
// 2026~2027년 한국 공휴일(대체공휴일 포함). 주말과 함께 "비영업일" 판정에 쓴다.
// 음력 명절(설날/추석)은 그 연도 양력 날짜를 직접 하드코딩했다 - 매년 자동 계산은 복잡해서,
// 필요할 때마다 이 배열에 해를 추가해주는 방식으로 유지보수한다.
var KR_HOLIDAYS=[
  '2026-01-01','2026-02-16','2026-02-17','2026-02-18','2026-03-01','2026-03-02',
  '2026-05-01','2026-05-05','2026-05-24','2026-05-25','2026-06-06','2026-07-17',
  '2026-08-15','2026-08-17','2026-09-24','2026-09-25','2026-09-26','2026-10-03',
  '2026-10-05','2026-10-09','2026-12-25',
  '2027-01-01','2027-02-06','2027-02-07','2027-02-08','2027-03-01','2027-05-01',
  '2027-05-05','2027-06-06','2027-07-17','2027-08-15','2027-09-14','2027-09-15',
  '2027-09-16','2027-10-03','2027-10-09','2027-12-25'
];
function isBusinessDay(dateStr){
  var d=new Date(dateStr+'T00:00:00');
  var dow=d.getDay(); // 0=일요일, 6=토요일
  if(dow===0||dow===6)return false;
  if(KR_HOLIDAYS.indexOf(dateStr)>=0)return false;
  return true;
}
// 비영업일이면 다음 영업일로 날짜를 밀어준다 (최대 10일까지만 탐색 - 무한루프 방지용 안전장치)
function nextBusinessDay(dateStr){
  var d=new Date(dateStr+'T00:00:00');
  for(var i=0;i<10;i++){
    var ds=localYMD(d);
    if(isBusinessDay(ds))return ds;
    d.setDate(d.getDate()+1);
  }
  return dateStr; // 혹시 몰라 안전장치(여기까지 올 일은 거의 없음)
}
// 과거 거래 이력에서 "이 고정거래가 보통 매달 며칠에 나갔는지" 추정한다.
// 최근 6개월 이내의 실제 거래 날짜(day-of-month)를 모아서 최빈값을 쓰고,
// 동률이면 더 최근 것을 우선한다. 이력이 하나도 없으면 null을 반환(추정 불가).
function estimateFixedExpenseDay(fi,beforeYm){
  var db=loadDBRO();var txs=db.txs||[];
  var months=getAllMonths().filter(function(m){return m<beforeYm;}).slice(-6);
  if(!months.length)return null;
  var dayCount={};// day(1~31) -> {count, lastYm}
  txs.forEach(function(t){
    if(t.mid!==fi.mid||t.sub!==fi.sub)return;
    if(fi.memo&&t.memo!==fi.memo)return;
    var ym=t.date.slice(0,7);
    if(months.indexOf(ym)<0)return;
    var day=Number(t.date.slice(8,10));
    if(!dayCount[day])dayCount[day]={count:0,lastYm:''};
    dayCount[day].count++;
    if(ym>dayCount[day].lastYm)dayCount[day].lastYm=ym;
  });
  var keys=Object.keys(dayCount);
  if(!keys.length)return null;
  keys.sort(function(a,b){
    var diff=dayCount[b].count-dayCount[a].count;
    if(diff!==0)return diff;
    return dayCount[b].lastYm>dayCount[a].lastYm?1:-1;
  });
  return Number(keys[0]);
}
// 특정 월(ym)에 대해, 이 고정거래의 "예상 결제일"을 최종 계산한다.
// 1) 사용자가 그 달에 직접 날짜를 지정해뒀으면 그 값을 그대로 사용(최우선)
// 2) 아니면 과거 이력으로 추정한 날짜를, 그 달의 실제 달력에 맞게 보정(31일 지정했는데 그 달이 30일까지면 말일로)하고
// 3) 비영업일이면 다음 영업일로 밀어서 최종 날짜를 만든다.
function getFixedExpectedDate(fi,ym){
  var lastDay=new Date(Number(ym.slice(0,4)),Number(ym.slice(5,7)),0).getDate();
  var overrideKey=fi.mid+'|'+fi.sub+'|'+(fi.memo||'')+'|'+ym;
  var overrides=readFixedDateOverrides();
  if(overrides[overrideKey])return overrides[overrideKey];
  var day=estimateFixedExpenseDay(fi,ym);
  if(!day)return null;
  day=Math.min(day,lastDay);
  var rawDate=ym+'-'+String(day).padStart(2,'0');
  return nextBusinessDay(rawDate);
}
// 사용자가 직접 수정한 예상 날짜(고정거래별, 월별)를 저장하는 곳. BT 등과 마찬가지로
// 로컬 전용 데이터라 이제 서버 백업 대상에도 포함시킨다(buildFullBackupPayload/applyServerBackup 참고).
var FIXED_DATE_OVERRIDE_KEY='gaegyebu_fixed_date_overrides';
function readFixedDateOverrides(){return readObjKey(FIXED_DATE_OVERRIDE_KEY);}
function saveFixedDateOverrides(m){localStorage.setItem(FIXED_DATE_OVERRIDE_KEY,JSON.stringify(m));scheduleSync();}
function setFixedDateOverride(fi,ym,dateStr){
  var m=readFixedDateOverrides();
  var key=fi.mid+'|'+fi.sub+'|'+(fi.memo||'')+'|'+ym;
  if(dateStr)m[key]=dateStr;else delete m[key];
  saveFixedDateOverrides(m);
}
function buildFixed(){
  var today=localToday();
  var ym=gYM();
  var w=document.getElementById('fi-list');
  if(!w)return;

  // ── 이번달 입력된 고정거래 (fi.memo → tx)
  // 주의: 고정거래 저장 버튼을 거치지 않고 일반 입력/CSV가져오기로 기록된 경우도
  // '완료'로 인식해야 하므로 t.fixed 여부와 무관하게 이번달 전체 거래에서 매칭한다.
  var thisTxs=getTxs(ym);
  // doneMap: 보험료처럼 같은 mid|sub 여러개인 건 memo로, 나머지는 mid|sub만으로
  var doneMap={};
  thisTxs.forEach(function(t){
    var k=t.mid+'|'+t.sub+'|'+(t.memo||'');
    doneMap[k]=t;
    // mid|sub만으로도 저장 (fallback용)
    var k2=t.mid+'|'+t.sub;
    if(!doneMap[k2])doneMap[k2]=t;
  });

  // ── 지난달 고정거래 (예시값용)
  var prevTxs=getTxs(getPrevYM(ym));
  var prevMap={};
  prevTxs.forEach(function(t){
    var k=t.mid+'|'+t.sub+'|'+(t.memo||'');
    prevMap[k]=t;
    var k2=t.mid+'|'+t.sub;
    if(!prevMap[k2])prevMap[k2]=t;
  });

  // ── 그룹 분류 + 미입력 먼저 정렬
  var grpI=[],grpS=[],grpE=[];
  FX.forEach(function(fi,i){
    var k=fi.mid+'|'+fi.sub+'|'+(fi.memo||'');
    var k2=fi.mid+'|'+fi.sub;
    var sameCount=FX.filter(function(f){return f.mid===fi.mid&&f.sub===fi.sub;}).length;
    // memo 완전일치 우선. mid|sub만으로의 폴백은 "이 고정거래 자체에 메모가 없고(=특정 항목을 지칭하지 않음)"
    // 같은 mid|sub로 등록된 고정거래가 이것 하나뿐일 때만 허용한다.
    // (메모가 있는 고정거래인데 다른 메모의 거래를 "완료"로 잘못 인식하는 걸 방지)
    var tx=doneMap[k]||((!fi.memo&&sameCount===1)?doneMap[k2]:null)||null;
    var prev=prevMap[k]||((!fi.memo&&sameCount===1)?prevMap[k2]:null)||null;
    var done=!!tx;
    // 예상 결제일: 완료됐으면 실제 거래일, 아니면 과거 이력 기반 추정일(영업일 보정 포함).
    // 이력이 전혀 없어서 추정이 안 되면(estimateFixedExpenseDay가 null) 정렬상 맨 뒤로 보내기 위해 큰 날짜값을 둔다.
    var expectedDate=done?tx.date:getFixedExpectedDate(fi,ym);
    var obj={fi:fi,i:i,done:done,tx:tx,prev:prev,expectedDate:expectedDate};
    if(fi.type==='수입')grpI.push(obj);
    else if(fi.type==='저축')grpS.push(obj);
    else grpE.push(obj);
  });
  // 정렬 기준: "완료 여부"를 1순위로, 그 안에서 "예상(또는 실제) 결제일이 빠른 순"을 2순위로 둔다.
  // (레이 요청: 이미 입력 완료한 건 날짜와 무관하게 맨 아래로 - 아직 처리 안 한 것부터 눈에 띄어야 하니까)
  function sortGrp(g){return g.sort(function(a,b){
    if(a.done!==b.done)return a.done-b.done; // 미완료(false=0)가 먼저, 완료(true=1)가 나중
    var da=a.expectedDate||'9999-99-99',db2=b.expectedDate||'9999-99-99';
    if(da!==db2)return da<db2?-1:1;
    return 0;
  });}
  sortGrp(grpI);sortGrp(grpS);sortGrp(grpE);

  // ── 각 항목 DOM 생성
  function mkRow(obj){
    var fi=obj.fi,i=obj.i,done=obj.done,tx=obj.tx,prev=obj.prev;

    // 기본값: 입력됐으면 그 값, 아니면 지난달 값, 아니면 FX 기본값
    var defAmt  = done?(tx.amount):(prev?prev.amount:(fi.amt||0));
    var defPay  = done?(tx.payment):(prev?prev.payment:fi.pay);
    // 예상 결제일: 이미 완료됐으면 실제 거래일을 그대로 보여주고,
    // 아직이면 "과거 이력으로 추정한 날짜(영업일 보정 포함)"를 기본값으로 채운다 - 직접 수정하면 그 값이 저장됨.
    var expectedDate=obj.expectedDate;
    var defDate = done?(tx.date):(expectedDate||today);

    var wrap=document.createElement('div');
    wrap.id='fxi-'+i;
    wrap.className='fxi';
    if(done)wrap.style.cssText='border-left:3px solid var(--gn);background:rgba(39,103,73,.04)';

    // 헤더
    var head=document.createElement('div');head.className='fxi-head';

    // 이름 + 뱃지
    var info=document.createElement('div');info.className='fxi-info';
    var nameDiv=document.createElement('div');nameDiv.className='fxi-name';
    var dispName=(fi.sub==='보험료'||fi.sub==='기타업무지출'||fi.sub==='기타수입')
      ?(CE[fi.mid]||'')+' '+fi.memo
      :(CE[fi.mid]||'')+' '+fi.sub;
    nameDiv.textContent=dispName+' ';
    var badge=document.createElement('span');
    badge.className='bk '+(done?'bg':'byw');
    badge.style.fontSize='11px';
    badge.textContent=done?('✓ '+ff(tx.amount)):'미입력';
    nameDiv.appendChild(badge);
    // 기본값 배지: FX 기본값이 있고, 실제 표시값과 다를 때 보여줌
    if(fi.amt>0){
      var defBadge=document.createElement('span');
      defBadge.className='bk bgy';
      defBadge.style.cssText='font-size:11px;margin-left:3px';
      defBadge.title='FX 기본값';
      defBadge.textContent='기본 '+ff(fi.amt);
      nameDiv.appendChild(defBadge);
    }
    info.appendChild(nameDiv);

    var subDiv=document.createElement('div');subDiv.className='fxi-sub';
    // 중분류 select
    var midSel=document.createElement('select');
    midSel.id='fx-mid-'+i;
    midSel.style.cssText='background:var(--sf3);border:1px solid var(--bd2);color:var(--mu2);padding:2px 4px;border-radius:4px;font-size:11px;cursor:pointer;font-family:inherit';
    midSel.onchange=function(){onFxMid(i);};
    Object.keys(CATS).filter(function(m){return CATS[m].p===(fi.type||'지출');}).forEach(function(m){
      var o=document.createElement('option');o.value=o.textContent=m;
      if(m===fi.mid)o.selected=true;midSel.appendChild(o);
    });
    subDiv.appendChild(midSel);
    // 소분류 select
    var subSel=document.createElement('select');
    subSel.id='fx-sub-'+i;
    subSel.style.cssText='background:var(--sf3);border:1px solid var(--bd2);color:var(--mu2);padding:2px 4px;border-radius:4px;font-size:11px;cursor:pointer;font-family:inherit';
    if(CATS[fi.mid])CATS[fi.mid].s.forEach(function(s){
      var o=document.createElement('option');o.value=o.textContent=s;
      if(s===fi.sub)o.selected=true;subSel.appendChild(o);
    });
    subSel.id='fx-sub-'+i;subDiv.appendChild(subSel);
    if(fi.eval){
      var ev=document.createElement('span');
      ev.className='bk '+(fi.eval==='투자'?'bpu':fi.eval==='낭비'?'br':'bgy');
      ev.style.fontSize='11px';ev.textContent=fi.eval;subDiv.appendChild(ev);
    }
    info.appendChild(subDiv);
    head.appendChild(info);

    // 금액 입력
    var rgt=document.createElement('div');rgt.className='fx fxc g8';
    var amtInp=document.createElement('input');
    amtInp.type='number';amtInp.id='fx-amt-'+i;
    amtInp.value=defAmt||'';
    amtInp.placeholder=fi.amt>0?('기본: '+fi.amt):'금액';
    amtInp.min='0';
    amtInp.style.cssText='width:85px;background:var(--sf3);border:1px solid var(--bd2);'
      +'color:'+(done?'var(--gn)':'var(--tx)')+';padding:4px 7px;border-radius:var(--rs);'
      +'font-size:12px;font-weight:700;outline:none;text-align:right;font-family:inherit';
    rgt.appendChild(amtInp);
    var memoBtn=document.createElement('button');
    memoBtn.textContent='💬';
    memoBtn.style.cssText='background:none;border:none;color:var(--mu);cursor:pointer;font-size:12px;padding:2px';
    (function(bodyId){memoBtn.onclick=function(){toggleFxi(bodyId);};}('fxi-body-'+i));
    rgt.appendChild(memoBtn);
    head.appendChild(rgt);
    wrap.appendChild(head);

    // 메모/결제 영역
    var body=document.createElement('div');body.className='fxi-body';body.id='fxi-body-'+i;
    var bodyRow=document.createElement('div');bodyRow.className='fx fxc g8 mt8';
    var paySel=document.createElement('select');
    paySel.id='fx-pay-'+i;
    paySel.style.cssText='background:var(--sf3);border:1px solid var(--bd2);color:var(--mu2);padding:4px 7px;border-radius:var(--rs);font-size:11px;cursor:pointer;font-family:inherit';
    PAYS.forEach(function(p){var o=document.createElement('option');o.value=o.textContent=p;if(p===defPay)o.selected=true;paySel.appendChild(o);});
    bodyRow.appendChild(paySel);
    var memoInp=document.createElement('input');
    memoInp.type='text';memoInp.id='fx-memo-'+i;memoInp.value=fi.memo;memoInp.placeholder='메모';
    memoInp.style.cssText='flex:1;background:var(--sf3);border:1px solid var(--bd2);color:var(--tx);padding:4px 7px;border-radius:var(--rs);font-size:11px;outline:none;font-family:inherit';
    bodyRow.appendChild(memoInp);
    body.appendChild(bodyRow);
    wrap.appendChild(body);

    // 날짜 + 버튼 행
    var btnRow=document.createElement('div');btnRow.className='fx fxc g8 mt8';
    btnRow.style.cssText='padding-top:8px;border-top:1px solid var(--bd)';
    var dateInp=document.createElement('input');
    dateInp.type='date';dateInp.id='fx-date-'+i;dateInp.value=defDate;
    dateInp.style.cssText='flex:1;background:var(--sf3);border:1px solid var(--bd2);color:var(--tx);padding:5px 8px;border-radius:var(--rs);font-size:12px;outline:none;font-family:inherit';
    // 아직 완료 안 된 항목에서 날짜를 직접 바꾸면, 그 값을 이 달의 "확정 예상일"로 저장해서
    // 다음에 이 화면을 다시 열어도 그대로 유지되고 정렬에도 반영되게 한다.
    if(!done){
      (function(fi2,ym2){
        dateInp.addEventListener('change',function(){
          setFixedDateOverride(fi2,ym2,dateInp.value);
          buildFixed();
        });
      })(fi,ym);
    }
    btnRow.appendChild(dateInp);
    var saveBtn=document.createElement('button');
    saveBtn.className='btn bsm '+(done?'bor':'bs');
    saveBtn.textContent=done?'✏️ 수정':'💾 저장';
    saveBtn.style.whiteSpace='nowrap';
    (function(ii){saveBtn.onclick=function(){saveSingleFixed(ii);};}(i));
    btnRow.appendChild(saveBtn);
    var editFxBtn=document.createElement('button');
    editFxBtn.className='btn bg2 bsm';editFxBtn.textContent='⚙️';
    editFxBtn.style.padding='4px 7px';
    (function(ii){editFxBtn.onclick=function(){openEditFx(ii);};}(i));
    btnRow.appendChild(editFxBtn);
    var delBtn=document.createElement('button');
    delBtn.className='btn bg2 bsm';delBtn.textContent='🗑️';
    delBtn.style.padding='4px 7px';
    (function(ii){delBtn.onclick=function(){deleteFxItem(ii);};}(i));
    btnRow.appendChild(delBtn);
    wrap.appendChild(btnRow);
    return wrap;
  }

  w.innerHTML='';
  function makeSection(label,color,items){
    if(!items.length)return;
    var sec=document.createElement('div');sec.className='tx-section';
    var title=document.createElement('div');title.className='tx-section-title';
    title.style.cssText='color:'+color+';border-bottom-color:'+color+'44';
    title.textContent=label;sec.appendChild(title);
    items.forEach(function(obj){sec.appendChild(mkRow(obj));});
    w.appendChild(sec);
  }
  makeSection('💰 수입','var(--gn)',grpI);
  makeSection('🏦 저축/투자','var(--bl)',grpS);
  makeSection('💸 지출 고정','var(--rd)',grpE);
}

function saveSingleFixed(i){
  var fi=FX[i];
  var dateEl=document.getElementById('fx-date-'+i);
  var date=dateEl?dateEl.value:'';
  if(!date){showToast('⚠️ 날짜를 선택해주세요.');return;}

  var amtEl=document.getElementById('fx-amt-'+i);
  var amt=Number(amtEl?amtEl.value:'');
  if(!amt){showToast('⚠️ 금액을 입력해주세요.');return;}

  var mid=document.getElementById('fx-mid-'+i)?document.getElementById('fx-mid-'+i).value:fi.mid;
  var sub=document.getElementById('fx-sub-'+i)?document.getElementById('fx-sub-'+i).value:fi.sub;
  var pay=document.getElementById('fx-pay-'+i)?document.getElementById('fx-pay-'+i).value:fi.pay;
  // 입력창의 현재 메모값 사용 (fi.memo 아님!)
  var memo=document.getElementById('fx-memo-'+i)?document.getElementById('fx-memo-'+i).value:fi.memo;
  var type=fi.type||(CATS[mid]?CATS[mid].p:'지출');
  var evalVal=type==='수입'?'':(fi.eval||(type==='저축'?'저축':'소비'));
  var ym=gYM();

  // 기존 거래 찾기: 고정거래 저장 버튼을 거치지 않고 일반 입력/CSV가져오기로
  // 이미 기록된 경우도 '같은 항목'으로 인식해서 업데이트해야 중복 생성을 막을 수 있다.
  // → t.fixed 여부와 무관하게 이번달 전체 거래에서 매칭한다.
  var txsThisMonth=getTxs(ym);
  var sameInFX=FX.filter(function(f){return f.mid===mid&&f.sub===sub;});
  var existing=txsThisMonth.find(function(t){
    return t.mid===mid&&t.sub===sub&&(t.memo||'')===(fi.memo||'');
  })||txsThisMonth.find(function(t){
    return t.mid===mid&&t.sub===sub&&(t.memo||'')===(memo||'');
  })||(sameInFX.length===1?txsThisMonth.find(function(t){return t.mid===mid&&t.sub===sub;})||null:null);

  if(existing){
    updateTx(existing.id,{date:date,mid:mid,sub:sub,type:type,amount:amt,memo:memo,payment:pay,eval:evalVal,fixed:true});
    showToast('✅ '+sub+' 수정 완료!');
  }else{
    addTx({date:date,mid:mid,sub:sub,type:type,amount:amt,memo:memo,payment:pay,eval:evalVal,fixed:true});
    showToast('✅ '+sub+' 저장 완료!');
  }

  buildFixed();
  renderHis();
}

function getPrevYM(ym){
  var p=ym.split('-');var y=parseInt(p[0]),m=parseInt(p[1]);
  m--;if(m<1){m=12;y--;}
  return y+'-'+String(m).padStart(2,'0');
}

function toggleFxi(idOrBtn){var id=typeof idOrBtn==='string'?idOrBtn:(idOrBtn.dataset&&idOrBtn.dataset.fxi?idOrBtn.dataset.fxi:idOrBtn);if(typeof id==='string'){var el=document.getElementById(id);if(el)el.classList.toggle('open');}}
function onFxMid(i){var m=document.getElementById('fx-mid-'+i).value;var ss=document.getElementById('fx-sub-'+i);if(!ss||!CATS[m])return;ss.innerHTML=CATS[m].s.map(function(s){return'<option value="'+s+'">'+s+'</option>';}).join('');}
// ── 🤖 AI검색: "AI검색" 체크박스가 켜져 있으면, 검색창 텍스트를 실시간 필터가 아니라
// 자연어 질의로 취급해서 Enter 입력 시에만 서버(Gemini)에 보내 필터 조건으로 변환한다.
// (평소엔 기존 키워드 검색 그대로 쓰고, 체크박스 켰을 때만 API를 호출해서 사용량을 가볍게 유지)
function onSearchKwInput(){
  var aiMode=document.getElementById('s-ai-mode').checked;
  if(aiMode)return; // AI모드에서는 타이핑할 때마다 검색하지 않고 Enter를 기다린다
  renderHis();
}
function onSearchKwKeydown(ev){
  var aiMode=document.getElementById('s-ai-mode').checked;
  if(!aiMode)return; // 일반 모드는 oninput만으로 충분(엔터 특별 처리 없음)
  if(ev.key!=='Enter')return;
  ev.preventDefault();
  runAiSearch();
}
function runAiSearch(){
  var query=document.getElementById('s-kw').value.trim();
  if(!query){showToast('⚠️ 검색할 내용을 입력해주세요.');return;}
  var statusEl=document.getElementById('s-ai-status');
  statusEl.textContent='🤖 해석 중...';
  if(!serverReady()){statusEl.textContent='';showToast('⚠️ 서버가 연결돼 있지 않아요. ⚙️ 서버 설정에서 주소와 키를 입력해 주세요.');return;}
  // 서버(Google Apps Script)에 자연어 질의를 보내고, {type, mid, eval, fixed, dateFrom, dateTo, keyword} 형태의 필터 조건 JSON을 돌려받는다.
  var todayStr=localToday();
  serverCall({action:'aiSearchParse',query:query,today:todayStr,categories:Object.keys(CATS)},30000)
    .then(function(res){
      statusEl.textContent='';
      if(isAuthError(res)){onServerAuthFail(res);return;}
      if(!res||!res.ok){showToast('❌ AI 검색 실패: '+(res&&res.error||'서버 응답이 올바르지 않아요.'));return;}
      applyAiSearchFilters(res.filters||{});
    })
    .catch(function(e){statusEl.textContent='';showToast('❌ AI 검색 실패: '+e.message);});
}
// 서버가 돌려준 필터 조건을 실제 검색 UI(select/input)에 반영하고 renderHis()를 호출한다.
function applyAiSearchFilters(filters){
  if(filters.type)document.getElementById('s-type').value=filters.type;
  if(filters.mid){
    var midSel=document.getElementById('s-mid');
    if([].some.call(midSel.options,function(o){return o.value===filters.mid;}))midSel.value=filters.mid;
  }
  if(filters.eval)document.getElementById('s-eval').value=filters.eval;
  if(filters.fixed)document.getElementById('s-fixed').value=filters.fixed;
  // dateScope로 기간 의도를 구분해서 처리한다:
  // - "all": "전체"라고 명시했으니 날짜 필터를 아예 비워서 전체 기간을 검색하게 함
  // - "range": 구체적 기간을 말했으니 그 날짜로 채움
  // - "unspecified"(또는 값 자체가 없을 때): 기간 언급이 없었단 뜻이니, 지금 화면에 이미 설정된 기간을 그대로 둠
  //   (예전엔 이 구분이 없어서, "전체 기간"이라고 말해도 화면에 남아있던 "이번달" 필터가 안 지워지는 문제가 있었음)
  if(filters.dateScope==='all'){
    // 그냥 비워두면 renderHis()의 "빈 값이면 이번달로 자동 채움" 로직에 걸려 도로 이번달로 돌아가 버리므로,
    // "전체" 버튼(setHisDateRangeAll)과 동일하게 실제 최초 거래일~오늘 날짜를 채워서 진짜 전체 기간이 유지되게 한다.
    // setHisDateRangeAll이 이미 renderHis()까지 내부에서 호출하니, 여기선 키워드 세팅만 마저 하고 중복 호출은 피한다.
    setHisDateRangeAll();
    document.getElementById('s-kw').value=filters.keyword||'';
    if(filters.keyword)renderHis();
    showToast('✅ AI가 조건을 적용했어요.');
    return;
  }else if(filters.dateScope==='range'){
    if(filters.dateFrom)document.getElementById('s-date-from').value=filters.dateFrom;
    if(filters.dateTo)document.getElementById('s-date-to').value=filters.dateTo;
  }
  // AI가 이해 못한 나머지 키워드가 있으면 검색창엔 그 키워드만 남기고, 없으면 비운다(필터만으로 충분하므로)
  document.getElementById('s-kw').value=filters.keyword||'';
  renderHis();
  showToast('✅ AI가 조건을 적용했어요.');
}
function clearHisDateRange(){
  document.getElementById('s-date-from').value='';
  document.getElementById('s-date-to').value='';
  renderHis();
}
// "전체 기간" 버튼: 가장 오래된 거래일부터 오늘까지 전부 검색 범위로 잡는다.
function setHisDateRangeAll(){
  var months=getAllMonths();
  if(!months.length){showToast('거래 내역이 없어요.');return;}
  var db=loadDB();
  var allTxs=db.txs||[];
  var earliestDate=allTxs.reduce(function(min,t){return(t.date&&(!min||t.date<min))?t.date:min;},null);
  var todayStr=localToday();
  document.getElementById('s-date-from').value=earliestDate||(months[0]+'-01');
  document.getElementById('s-date-to').value=todayStr;
  renderHis();
}
function renderHis(){
  var ym=gYM();
  var dateFrom=document.getElementById('s-date-from').value;
  var dateTo=document.getElementById('s-date-to').value;
  var useRange=!!(dateFrom||dateTo);
  var kw=(document.getElementById('s-kw').value||'').toLowerCase();
  var tf=document.getElementById('s-type').value;
  var mf=document.getElementById('s-mid').value;
  var ef=document.getElementById('s-eval').value;
  var ff2=document.getElementById('s-fixed').value;
  // 기간 지정(날짜 범위) 시: 전체 거래 중 [dateFrom, dateTo] 범위로 필터링해서 이번달 제한을 넘어 과거까지 검색 가능하게 함.
  // 날짜 범위를 비우면(이번달만 보기) 현재 선택된 월(gYM())의 1일~말일을 두 입력창에 채워서 보여준다.
  var baseTxs=useRange?getTxs():getTxs(ym);
  if(!useRange){
    var ymParts=ym.split('-');
    var lastDay=new Date(Number(ymParts[0]),Number(ymParts[1]),0).getDate();
    document.getElementById('s-date-from').value=ym+'-01';
    document.getElementById('s-date-to').value=ym+'-'+String(lastDay).padStart(2,'0');
  }else{
    if(dateFrom)baseTxs=baseTxs.filter(function(t){return t.date&&t.date>=dateFrom;});
    if(dateTo)baseTxs=baseTxs.filter(function(t){return t.date&&t.date<=dateTo;});
  }
  var txs=baseTxs.filter(function(t){
    if(tf&&t.type!==tf)return false;
    if(mf&&t.mid!==mf)return false;
    if(ef&&t.eval!==ef)return false;
    if(ff2==='fixed'&&!isFixed(t))return false;
    if(ff2==='variable'&&isFixed(t))return false;
    if(kw){
      var memo=(t.memo||'').toLowerCase();
      var mid=(t.mid||'').toLowerCase();
      var sub=(t.sub||'').toLowerCase();
      var pay=(t.payment||'').toLowerCase(),kwNum=kw.replace(/[,원\s]/g,'');
      if(!memo.includes(kw)&&!mid.includes(kw)&&!sub.includes(kw)&&!pay.includes(kw)&&!(/^\d+$/.test(kwNum)&&String(t.amount).indexOf(kwNum)>=0))return false;
    }
    return true;
  });
  var ord=new Map();txs.forEach(function(t,i){ord.set(t,i);}); // 같은 날짜면 나중에 넣은 거래(목록 뒤쪽)가 위로
  txs.sort(function(a,b){return b.date>a.date?1:b.date<a.date?-1:ord.get(b)-ord.get(a);});
  renderTiQuick();

  // 요약
  var tot={수입:0,지출:0,저축:0};
  txs.forEach(function(t){if(tot[t.type]!==undefined)tot[t.type]+=Number(t.amount)||0;});
  var sumEl=document.getElementById('d-his-sum');
  sumEl.innerHTML='';
  var sumDiv=document.createElement('div');sumDiv.className='fx g8';sumDiv.style.flexWrap='wrap';
  [{cls:'bg',txt:'수입 '+ff(tot['수입'])},{cls:'br',txt:'지출 '+ff(tot['지출'])},{cls:'bb',txt:'저축 '+ff(tot['저축'])},{cls:'bgy',txt:txs.length+'건'}]
    .forEach(function(x){var s=document.createElement('span');s.className='bk '+x.cls;s.textContent=x.txt;sumDiv.appendChild(s);});
  sumEl.appendChild(sumDiv);

  var bulkBar=document.getElementById('his-bulk-bar');
  if(bulkBar)bulkBar.style.display='flex';
  var w=document.getElementById('d-his');
  if(!txs.length){
    w.innerHTML='<div class="em">📭 거래 내역이 없어요</div>';
    if(bulkBar)bulkBar.style.display='none';
    return;
  }

  var DAYS=['일','월','화','수','목','금','토'];
  var TC={'수입':'bg','지출':'br','저축':'bb'};
  var EC={'소비':'bgy','낭비':'br','투자':'bpu','저축':'bb'};

  // 날짜별 그룹핑
  var groups={};
  var groupOrder=[];
  txs.forEach(function(t){
    var d=t.date||'';
    if(!d)return;  // 날짜 없는 거래 스킵
    if(!groups[d]){groups[d]=[];groupOrder.push(d);}
    groups[d].push(t);
  });

  w.innerHTML='';
  groupOrder.forEach(function(date){
    var dayTxs=groups[date];
    // 날짜 헤더
    var dp=date.split('-');
    var dateObj=new Date(parseInt(dp[0]),parseInt(dp[1])-1,parseInt(dp[2]));
    var dow=DAYS[dateObj.getDay()];
    var mm=parseInt(dp[1]);
    var dd=parseInt(dp[2]);

    // 당일 수입/지출 합계
    var dayInc=0,dayExp=0;
    dayTxs.forEach(function(t){
      var a=Number(t.amount)||0;
      if(t.type==='수입')dayInc+=a;
      else if(t.type==='지출'&&!isInvestLossTx(t))dayExp+=a;
    });

    // 날짜 헤더 행
    var headerWrap=document.createElement('div');
    headerWrap.className='his-day-hd';headerWrap.style.cssText='display:flex;align-items:center;gap:8px;padding:12px 6px 6px;border-bottom:2px solid var(--bd2);margin-top:8px;background:var(--sf2);border-radius:var(--rs) var(--rs) 0 0';
    var dateLabel=document.createElement('div');
    dateLabel.style.cssText='font-size:14px;font-weight:900;color:var(--tx)';
    dateLabel.textContent=mm+'월 '+dd+'일';
    var dowLabel=document.createElement('div');
    dowLabel.style.cssText='font-size:12px;font-weight:700;padding:2px 7px;border-radius:12px;'
      +(dow==='일'?'background:#2d0a0a;color:#f87171':dow==='토'?'background:#1e3a5f;color:#60a5fa':'background:var(--sf3);color:var(--mu2)');
    dowLabel.textContent=dow;
    headerWrap.appendChild(dateLabel);
    headerWrap.appendChild(dowLabel);
    // 당일 합계
    var daySum=document.createElement('div');
    daySum.style.cssText='margin-left:auto;display:flex;gap:8px;font-size:11px';
    if(dayInc>0){var si=document.createElement('span');si.style.color='var(--gn)';si.style.fontWeight='700';si.textContent='+'+ff(dayInc);daySum.appendChild(si);}
    if(dayExp>0){var se=document.createElement('span');se.style.color='var(--rd)';se.style.fontWeight='700';se.textContent='-'+ff(dayExp);daySum.appendChild(se);}
    headerWrap.appendChild(daySum);
    w.appendChild(headerWrap);

    // 당일 거래 목록
    dayTxs.forEach(function(t){
      var row=document.createElement('div');
      row.id='his-row-'+t.id;
      row.className='his-row-grid';
      row.style.cursor='pointer';

      // 타입 뱃지
      var badge=document.createElement('span');
      badge.className='bk hb-type '+(TC[t.type]||'bgy');
      badge.style.cssText='font-size:11px;text-align:center;white-space:nowrap;justify-self:start';
      badge.textContent=t.type;
      row.appendChild(badge);

      // 고정/변동 뱃지 (수입은 FIXED_INCOME_SUBS 기준, 나머지는 FX 등록 기준)
      var isFix=t.type==='수입'?isFixedIncome(t):isFixed(t);
      var fb=document.createElement('span');
      fb.className='bk '+(isFix?'bcy':'bgy hb-common');fb.style.cssText='font-size:11px;justify-self:start';
      fb.textContent=isFix?'고정':'변동';row.appendChild(fb);

      // 할부 뱃지
      var ib=document.createElement('span');
      if(t.installmentId){
        ib.className='bk bpu';ib.style.cssText='font-size:11px;justify-self:start';ib.textContent='할부';
      }
      row.appendChild(ib);

      // 카테고리
      var cat=document.createElement('span');
      cat.style.cssText='font-size:12px;color:var(--mu2);overflow:hidden;text-overflow:ellipsis;white-space:nowrap';
      cat.textContent=(CE[t.mid]||'')+' '+(t.mid||'');
      row.appendChild(cat);

      // 소분류 (아이콘 포함)
      var sub=document.createElement('span');
      sub.style.cssText='font-size:11px;color:var(--mu2);display:flex;align-items:center;gap:3px;overflow:hidden';
      var subIcon=SUB_ICON[t.sub]||'';
      sub.innerHTML=(subIcon?'<span style="font-size:12px">'+subIcon+'</span>':'')+
        '<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+((t.sub)||'')+'</span>';
      row.appendChild(sub);

      // 내용(메모)
      var memo=document.createElement('span');
      memo.style.cssText='font-size:12px;font-weight:700;color:var(--tx);overflow:hidden;text-overflow:ellipsis;white-space:nowrap';
      memo.textContent=t.memo||'';
      row.appendChild(memo);

      // 결제수단
      var pay=document.createElement('span');
      pay.style.cssText='font-size:11px;color:var(--mu);text-align:right;overflow:hidden;text-overflow:ellipsis;white-space:nowrap';
      pay.textContent=t.payment||'';
      row.appendChild(pay);

      // 금액
      var amtSpan=document.createElement('span');
      var col=t.type==='수입'?'var(--gn)':t.type==='저축'?'var(--bl)':'var(--tx)';
      amtSpan.style.cssText='font-size:13px;font-weight:900;color:'+col+';text-align:right;white-space:nowrap';
      amtSpan.textContent=(t.type==='수입'?'+':t.type==='저축'?'':'-')+ff(t.amount);
      row.appendChild(amtSpan);

      // 평가 (수입 거래는 소비/낭비 같은 지출유형 대신 "수입" 태그를 보여준다)
      var ev=document.createElement('span');
      if(t.type==='수입'){
        ev.className='bk bg hb-common';
        ev.style.cssText='font-size:11px;text-align:center;justify-self:center;white-space:nowrap';
        ev.textContent='수입';
      }else if(t.eval){
        ev.className='bk '+(EC[t.eval]||'bgy')+(t.eval==='소비'?' hb-common':'');
        ev.style.cssText='font-size:11px;text-align:center;justify-self:center;white-space:nowrap';
        ev.textContent=t.eval;
      }
      row.appendChild(ev);

      // 수정버튼
      var btn=document.createElement('button');
      btn.className='btn bg2 bsm';
      btn.style.cssText='padding:3px 7px;font-size:11px;justify-self:end';
      btn.textContent='✏️';
      (function(id){btn.onclick=function(e){e.stopPropagation();openEdit(id);};})(t.id);
      row.appendChild(btn);
      // 폰에서는 ✏️ 버튼을 숨기고 행 전체를 누르면 수정 창이 열린다(PC는 기존대로 ✏️ 버튼)
      (function(id){row.addEventListener('click',function(){if(isPhoneView())openEdit(id);});})(t.id);
      // 폰 화면에서 3줄 카드로 나누기 위한 줄바꿈 표시(데스크톱에서는 display:none이라 표에 영향 없음)
      for(var bi=0;bi<2;bi++){var br=document.createElement('i');br.className='his-br';br.setAttribute('aria-hidden','true');row.appendChild(br);}

      w.appendChild(row);
    });
  });
}

function calMove(d){var p=calYM.split('-');var y=parseInt(p[0]),m=parseInt(p[1]);m+=d;if(m>12){m=1;y++;}if(m<1){m=12;y--;}calYM=y+'-'+String(m).padStart(2,'0');renderCal();}
// ── 카드 실적 관리 (하나 MG+S / 신한 Mr.Life / 롯데 LOCA 365) ──────────────
// 혜택 정보는 2026-08 기준 조사 자료. 카드사 정책은 예고 없이 바뀔 수 있어서 대략적인 참고용이에요.
// 2026-11-11: 약관상 실적에서 빠지는 결제(공과금·보험료·세금 등)를 자동으로 빼고 "인정 실적"으로 구간을 판단한다.
//  예) 2026-09 롯데 LOCA 365: 총 결제 600,711원 중 대출이자·보험료·전기요금 등 466,226원이 제외 → 인정 134,485원(미달성).
// 카드사 앱에서 확인한 실제 실적(피클이 서버 saveCardPerf 로 넣음)이 있으면 그 숫자를 가장 먼저 쓴다.
var CARD_BENEFIT_INFO={
  '하나카드(신)':{
    name:'하나카드 MG+ S',
    tiers:[
      {min:300000,discount:15000,label:'30만원'},
      {min:600000,discount:30000,label:'60만원'},
      {min:1000000,discount:60000,label:'100만원'}
    ],
    desc:'간편결제(네이버·카카오·토스페이 등, 건당 1만원↑) 10% 청구할인 · 영상스트리밍/디지털멤버십 50% 할인 (공과금·관리비·세금·상품권은 실적 제외)'
  },
  '신한카드(신)':{
    name:'신한카드 Mr.Life',
    tiers:[
      {min:300000,discount:13000,label:'30~50만원'},
      {min:500000,discount:27000,label:'50~100만원'},
      {min:1000000,discount:40000,label:'100만원↑'}
    ],
    desc:'공과금(전기·가스·통신) 10% 할인 · TIME할인(편의점·병원·약국·택시·커피·온라인, 밤9시~아침9시+주말) 10% · 대형마트 10% · 주유 리터당 60원 (할인받은 공과금·TIME 결제도 실적 인정, 세금·상품권은 제외)'
  },
  '롯데카드(신)':{
    name:'롯데카드 LOCA 365',
    tiers:[
      {min:500000,discount:16500,label:'50만원↑(단일구간)'}
    ],
    desc:'아파트관리비/도시가스/전기 10%할인(각 5천원 한도) · 교통/통신/배달앱 10%할인 · 스트리밍(OTT) 1,500원 할인 (⚠️ 할인받은 결제·보험료·공과금·세금·대출이자는 실적 제외)'
  }
};
// 실적 제외 판별에 쓰는 분류(가계부 CATS 이름 그대로). 메모는 뜻이 분명한 단어만 본다("보험 상담 커피" 같은 일반 결제가 빠지지 않게).
var CARD_EX_UTIL=['관리비','가스비','전기요금','월세'];
var CARD_EX_INS_SUB=['보험료','엄마보험','자동차 보험','보험업무지출'];
var CARD_EX_TAX_SUB=['자동차 세금','자동차 벌금'];
var CARD_EX_TAX_MEMO=/국세|지방세|재산세|자동차세|소득세|과태료|범칙금/;
var CARD_EX_GIFT_MEMO=/상품권|기프트카드|선불\s*충전|충전금/;
function cardTxIsLoan(t){return(t.mid==='주거'&&(t.sub==='대출이자'||t.sub.indexOf('대출')>=0))||t.sub==='이자/대출';}
function cardTxIsInsurance(t){return CARD_EX_INS_SUB.indexOf(t.sub)>=0||(t.sub==='펫보험/병원'&&/보험/.test(t.memo||''));} // 펫보험/병원은 메모에 '보험'이 있을 때만(병원비는 실적 인정)
function cardTxIsTax(t){return CARD_EX_TAX_SUB.indexOf(t.sub)>=0||CARD_EX_TAX_MEMO.test(t.memo||'');}
function cardTxIsGift(t){return CARD_EX_GIFT_MEMO.test(t.memo||'');}
// 반환: 제외 이유 문자열(실적에서 뺌) | null(실적 인정)
function getCardExclusionReason(pay,t){
  var mid=t.mid||'',sub=t.sub||'';
  if(pay==='롯데카드(신)'){
    if(mid==='주거'&&CARD_EX_UTIL.indexOf(sub)>=0)return'관리비·공과금(할인 결제 실적 제외)';
    if(cardTxIsLoan(t))return'대출이자(실적 제외)';
    if(mid==='통신')return'통신요금(할인 결제 실적 제외)';
    if(cardTxIsInsurance(t))return'보험료(실적 제외)';
    if(cardTxIsTax(t))return'세금·벌과금(실적 제외)';
    if(cardTxIsGift(t))return'상품권·선불충전(실적 제외)';
  }else if(pay==='하나카드(신)'){
    if(mid==='주거'&&CARD_EX_UTIL.indexOf(sub)>=0)return'공과금·관리비(실적 제외)';
    if(cardTxIsLoan(t))return'대출이자(실적 제외)';
    if(cardTxIsTax(t))return'세금·벌과금(실적 제외)';
    if(cardTxIsGift(t))return'상품권·선불충전(실적 제외)';
  }else if(pay==='신한카드(신)'){
    if(cardTxIsTax(t))return'세금·벌과금(실적 제외)';
    if(cardTxIsGift(t))return'상품권·선불충전(실적 제외)';
  }
  return null;
}
// ── 카드사 앱에서 확인한 실제 실적(서버 가계부_카드실적.json) ──
// 피클이 서버 saveCardPerf 로 넣고, 앱은 loadCardPerf 로 읽어 사본(localStorage)만 둔다. 앱에서 이 값을 고쳐 저장하지 않는다.
var CARDPERF_CACHE_KEY='gaegyebu_cardperf_verified';
var _cardPerfLastFetch=0,_cardPerfFetching=false;
function loadCardPerfCache(){var d=safeParse(localStorage.getItem(CARDPERF_CACHE_KEY),null);return(isPlainObj(d)&&isPlainObj(d.months))?d:{months:{}};}
function getCardPerfVerified(ym,pay){
  var m=loadCardPerfCache().months[ym],v=isPlainObj(m)?m[pay]:null;
  if(!isPlainObj(v))return null;
  var n=Number(v.amount);
  return(isFinite(n)&&n>=0)?{amount:n,at:String(v.at||''),note:String(v.note||''),source:String(v.source||'')}:null;
}
function fetchCardPerf(force){
  if(!serverReady()||_cardPerfFetching)return Promise.resolve(false);
  if(!force&&Date.now()-_cardPerfLastFetch<300000)return Promise.resolve(false);
  _cardPerfFetching=true;_cardPerfLastFetch=Date.now();
  return serverCall({action:'loadCardPerf'},15000).then(function(r){
    _cardPerfFetching=false;
    if(!r||!r.ok||!isPlainObj(r.months))return false; // 서버가 아직 옛 버전(unknown_action)이면 조용히 넘어감
    var before=localStorage.getItem(CARDPERF_CACHE_KEY),next=JSON.stringify({months:r.months,fetchedAt:Date.now()});
    try{localStorage.setItem(CARDPERF_CACHE_KEY,next);}catch(e){}
    return !before||JSON.stringify(safeParse(before,{}).months)!==JSON.stringify(r.months);
  }).catch(function(e){_cardPerfFetching=false;console.warn('[가계부] 카드 실적 불러오기 실패',e);return false;});
}
// 카드 하나의 한 달 실적 계산(월별 카드·월 총평이 같은 숫자를 쓰도록 한 곳에서)
function computeCardPerf(pay,ym,txs){
  txs=txs||getTxs(ym).filter(function(t){return t.type==='지출';});
  var cTxs=txs.filter(function(t){return t.payment===pay;});
  var total=0,excluded=0,excludedList=[];
  cTxs.forEach(function(t){
    var amt=Number(t.amount)||0;total+=amt;
    var reason=getCardExclusionReason(pay,t);
    if(reason){excluded+=amt;excludedList.push({t:t,reason:reason,amount:amt});}
  });
  var auto=Math.max(0,total-excluded),verified=getCardPerfVerified(ym,pay);
  return{total:total,excluded:excluded,excludedList:excludedList,auto:auto,verified:verified,spent:verified?verified.amount:auto};
}
function renderCardPerf(ym){
  var wrap=document.getElementById('d-cardperf');
  if(!wrap)return;
  fetchCardPerf(false).then(function(changed){if(changed&&calYM===ym){renderCardPerf(ym);renderMonthlyReview(ym);}});
  var txs=getTxs(ym).filter(function(t){return t.type==='지출';});
  var cardKeys=Object.keys(CARD_BENEFIT_INFO);
  var hasAny=false;
  var html='<div class="card"><div class="card-title">💳 카드 실적 관리 <span class="sub">· 약관상 실적 제외(공과금·보험료·세금 등)를 뺀 인정 실적 · 정확한 조건은 카드사 앱에서 다시 확인하세요</span></div>';
  cardKeys.forEach(function(pay,ci){
    var info=CARD_BENEFIT_INFO[pay];
    var cp=computeCardPerf(pay,ym,txs),spent=cp.spent,verified=cp.verified;
    if(cp.total>0||verified)hasAny=true;
    var tiers=info.tiers;
    var curTierIdx=-1;
    for(var i=0;i<tiers.length;i++){if(spent>=tiers[i].min)curTierIdx=i;}
    var curTier=curTierIdx>=0?tiers[curTierIdx]:null;
    var nextTier=tiers[curTierIdx+1];
    var floor=curTierIdx>=0?tiers[curTierIdx].min:0;
    var ceil=nextTier?nextTier.min:tiers[tiers.length-1].min;
    var pct=ceil>floor?Math.min(Math.round((spent-floor)/(ceil-floor)*100),100):100;
    var barColor=curTier?'var(--gn)':'var(--mu2)';
    var rowId='cardperf-'+ci;
    var subLine=verified
      ?'카드사 확인 실적'+(verified.at?' · '+escCatHtml(verified.at.slice(0,10)):'')+' (가계부 계산 '+ff(cp.auto)+')'
      :(cp.excluded>0?'총 결제 '+ff(cp.total)+' − 실적 제외 '+ff(cp.excluded):'');
    html+='<div style="background:var(--sf2);border-radius:var(--r);padding:12px 14px;margin-bottom:10px;cursor:pointer" onclick="toggleCatSub(\''+rowId+'\')">'
      +'<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">'
      +'<span style="font-size:13px;font-weight:700">'+info.name+(verified?' <span style="font-size:10px;padding:2px 6px;border-radius:8px;background:rgba(16,185,129,.2);color:var(--gn)">카드사 확인</span>':'')+'</span>'
      +'<span style="text-align:right"><span style="font-size:13px;font-weight:900;color:var(--tx)">'+ff(spent)+'</span>'
      +(subLine?'<span style="font-size:10px;color:var(--mu2);display:block">'+subLine+'</span>':'')
      +'</span>'
      +'</div>'
      +'<div style="height:6px;background:var(--sf3);border-radius:3px;overflow:hidden;margin-bottom:6px">'
      +'<div style="width:'+pct+'%;height:100%;background:'+barColor+';border-radius:3px"></div></div>'
      +'<div style="font-size:11px;color:var(--mu2);display:flex;justify-content:space-between">'
      +'<span>'+(curTier?('✅ 현재 "'+curTier.label+'" 구간 달성 · 할인한도 '+ff(curTier.discount)):'❌ 최소구간('+tiers[0].label+') 미달성')+'</span>'
      +'<span>'+(nextTier?('다음 구간("'+nextTier.label+'")까지 '+ff(nextTier.min-spent)):'🏆 최고구간 달성!')+'</span>'
      +'</div>'
      +'<div id="'+rowId+'" style="display:none;margin-top:8px;padding-top:8px;border-top:1px solid var(--bd);font-size:11px;color:var(--mu)">'
      +info.desc
      +(verified&&verified.note?'<div style="margin-top:6px;color:var(--gn)">카드사 확인 메모: '+escCatHtml(verified.note)+'</div>':'');
    if(cp.excludedList.length){
      html+='<div style="margin-top:8px;padding:8px 10px;background:rgba(239,68,68,.08);border-radius:6px;border:1px solid rgba(239,68,68,.2)">'
        +'<div style="font-weight:700;color:var(--rd);margin-bottom:4px">🚫 실적 제외 '+cp.excludedList.length+'건 · '+ff(cp.excluded)+'</div>'
        +'<div style="display:flex;flex-direction:column;gap:3px;max-height:120px;overflow-y:auto">'
        +cp.excludedList.map(function(x){
          return'<div style="display:flex;justify-content:space-between;gap:8px;color:var(--mu2)">'
            +'<span>• '+escCatHtml(x.t.date.slice(5))+' '+escCatHtml(x.t.mid)+'>'+escCatHtml(x.t.sub)+(x.t.memo?' ('+escCatHtml(x.t.memo)+')':'')+' <span style="font-size:9.5px;color:var(--mu)">['+escCatHtml(x.reason)+']</span></span>'
            +'<span style="font-weight:600;white-space:nowrap">'+ff(x.amount)+'</span></div>';
        }).join('')
        +'</div></div>';
    }
    html+='<div style="margin-top:8px;display:flex;gap:10px;flex-wrap:wrap">'
      +tiers.map(function(t){return'<span style="padding:2px 8px;border-radius:10px;background:'+(spent>=t.min?'rgba(16,185,129,.15)':'var(--sf3)')+';color:'+(spent>=t.min?'var(--gn)':'var(--mu)')+'">'+t.label+' → 한도 '+ff(t.discount)+'</span>';}).join('')
      +'</div>'
      +'</div>'
      +'</div>';
  });
  if(!hasAny){
    html+='<div class="em">이번달엔 이 카드들로 결제한 내역이 없어요.</div>';
  }
  html+='</div>';
  wrap.innerHTML=html;
}
// ── 월별 탭: 고정지출(구독료/통신비/보험료/월세 등 매달 나가는 지출) 요약 카드 ──
// FX(고정거래 목록) 중 지출성 항목만 추려서, 이번달에 이미 결제됐는지 여부와 함께 보여준다.
// (수입/저축 고정거래는 "입력/내역" 탭의 고정거래 관리에서 이미 다루므로 여기선 지출만 대상으로 함)
// 이번달 고정지출 행 목록(월별 탭 카드와 예산 탭 "자유 예산" 계산이 같은 기준을 쓰도록 공용으로 분리).
// done=이번달 결제(입력) 여부, amt=결제 금액(미결제면 고정거래에 등록한 금액), date=결제일(미결제면 과거 이력으로 추정한 예정일)
// 등록 금액이 0원인 고정거래(급여·관리비·전기요금 등)는 "최근 3개월 실제 평균"으로 예정 금액을 추정한다.
// unique=같은 소분류에 고정거래 항목이 하나뿐이면 메모가 달라도 같은 항목으로 본다.
function estimateFixedAmount(fi,ym,unique){
  var reg=Number(fi.amt)||0;
  if(reg>0)return{amt:reg,est:false};
  var ms=getAllMonths().filter(function(m){return m<ym;}).slice(-3),sums=[];
  ms.forEach(function(m){
    var s=0;
    getTxs(m).forEach(function(t){
      if(t.type!==fi.type||t.mid!==fi.mid||t.sub!==fi.sub)return;
      if(!unique&&(t.memo||'')!==(fi.memo||''))return;
      s+=Number(t.amount)||0;
    });
    if(s>0)sums.push(s);
  });
  var avg=sums.length?Math.round(sums.reduce(function(a,b){return a+b;},0)/sums.length):0;
  return{amt:avg,est:avg>0};
}
// 이번달 고정거래 행(type='지출' 또는 '수입'). done=결제/입금 확인 여부, est=금액이 추정치인지
function getFixedRows(ym,type){
  var items=FX.filter(function(fi){return fi.type===type;});
  var doneMap={},byK2={};
  getTxs(ym).forEach(function(t){
    var k=t.mid+'|'+t.sub+'|'+(t.memo||'');
    doneMap[k]=t;
    var k2=t.mid+'|'+t.sub;
    if(!doneMap[k2])doneMap[k2]=t;
    (byK2[k2]=byK2[k2]||[]).push(t);
  });
  return items.map(function(fi){
    var k=fi.mid+'|'+fi.sub+'|'+(fi.memo||'');
    var k2=fi.mid+'|'+fi.sub;
    var sameCount=items.filter(function(f){return f.mid===fi.mid&&f.sub===fi.sub;}).length;
    // 수입 항목은 메모가 "고정수입" 같은 설명인 경우가 많아서, 같은 소분류 항목이 하나뿐이면 소분류만으로 입금 여부를 판단한다.
    var tx=doneMap[k]||(((!fi.memo||type==='수입')&&sameCount===1)?doneMap[k2]:null)||null;
    var done=!!tx,amt,date,est=false;
    if(done){
      amt=Number(tx.amount)||0;date=tx.date||null;
      // 수입은 한 달에 여러 번 나눠 들어오는 경우(배당·돌보미 등)가 많아서, 같은 소분류가 하나뿐이면 그 달 입금 합계로 본다.
      if(type==='수입'&&sameCount===1&&byK2[k2]){
        amt=byK2[k2].reduce(function(s,t2){return s+(Number(t2.amount)||0);},0);
        date=byK2[k2].reduce(function(d,t2){return(t2.date||'')>d?(t2.date||''):d;},'')||date;
      }
    }else{
      var e=estimateFixedAmount(fi,ym,sameCount===1);
      amt=e.amt;est=e.est;date=getFixedExpectedDate(fi,ym);
    }
    return{fi:fi,done:done,amt:amt,est:est,date:date};
  });
}
function getFixedExpenseRows(ym){return getFixedRows(ym,'지출');}
// 정렬: 미결제(예정일 빠른 순, 예정일을 모르면 맨 뒤) → 결제 완료(결제일 순). 같은 날이면 금액 큰 순.
function cmpFixedRow(a,b){
  if(a.done!==b.done)return a.done-b.done;
  var da=a.date||'9999-99-99',db2=b.date||'9999-99-99';
  if(da!==db2)return da<db2?-1:1;
  return b.amt-a.amt;
}
// 현금성 자산(자산 항목 중 분류가 '기타'인 것: 현금/예금 등) - ym 이전 가장 최근에 입력된 값을 쓴다.
function getCashAssets(ym){
  var assets=(loadDB().assets)||{};
  var names=AI.filter(function(a){return !a.d&&a.cat==='기타';}).map(function(a){return a.n;});
  if(!names.length)return null;
  var yms=Object.keys(assets).filter(function(m){return m<=ym;}).sort();
  for(var i=yms.length-1;i>=0;i--){
    var am=assets[yms[i]]||{},sum=0,any=false;
    names.forEach(function(n){if(am[n]!==undefined){any=true;sum+=Number(am[n])||0;}});
    if(any)return{ym:yms[i],cash:sum};
  }
  return null;
}
function renderFixedExpenseCard(ym){renderFixedFlowCard(ym,'지출');}
function renderFixedIncomeCard(ym){renderFixedFlowCard(ym,'수입');}
function renderFixedFlowCard(ym,type){
  var isInc=(type==='수입');
  var wrap=document.getElementById(isInc?'d-fixedinc':'d-fixedexp');
  if(!wrap)return;
  var rows=getFixedRows(ym,type);
  if(!rows.length){wrap.innerHTML='';return;}
  rows.sort(cmpFixedRow);
  var V=isInc
    ?{icon:'💵',name:'고정수입',desc:'급여·배당·부수입 등 정기적으로 들어오는 돈',doneWord:'입금',total:'총 고정수입',doneL:'들어온 고정수입',pendL:'예정 고정수입',doneCol:'var(--gn)',cardBg:'rgba(39,103,73,.10)',cardBd:'rgba(39,103,73,.35)',statusCol:'var(--gn)'}
    :{icon:'🔁',name:'고정지출',desc:'구독료·통신비·보험료·월세 등 매달 나가는 지출',doneWord:'결제',total:'총 고정지출',doneL:'나간 고정지출',pendL:'예정 고정지출',doneCol:'var(--bl)',cardBg:'rgba(37,99,235,.10)',cardBd:'rgba(37,99,235,.35)',statusCol:'var(--bl)'};

  var today=localToday();
  var isCur=(ym===today.slice(0,7));
  var lim=new Date();lim.setDate(lim.getDate()+7);var limStr=localYMD(lim);
  function dayDiff(a,b){return Math.round((new Date(b+'T00:00:00')-new Date(a+'T00:00:00'))/86400000);}
  function md(d){return d.slice(5).replace('-','/');}
  var total=0,doneAmt=0,pendAmt=0,doneCount=0,pendCount=0,soonCount=0,soonAmt=0,lateCount=0;
  rows.forEach(function(r){
    total+=r.amt;
    if(r.done){doneAmt+=r.amt;doneCount++;}
    else{
      pendAmt+=r.amt;pendCount++;
      if(isCur&&r.date){
        if(r.date<today)lateCount++;
        else if(r.date<=limStr){soonCount++;soonAmt+=r.amt;}
      }
    }
  });
  var donePct=total>0?Math.round(doneAmt/total*100):0;

  // 카테고리(대분류)별로 묶되, 항목이 1~2개뿐인 소규모 카테고리들은 "기타"로 한데 몰아서 보여준다.
  var byMid={};
  rows.forEach(function(r){(byMid[r.fi.mid]=byMid[r.fi.mid]||[]).push(r);});
  var MIN_GROUP_SIZE=3;
  var sections=[],etcRows=[];
  Object.keys(byMid).forEach(function(mid){
    var group=byMid[mid];
    if(group.length>=MIN_GROUP_SIZE)sections.push({title:mid,icon:CE[mid]||'',rows:group.slice().sort(cmpFixedRow)});
    else etcRows=etcRows.concat(group);
  });
  // 섹션 순서: 아직 남은 게 있는 카테고리를 먼저(가장 빠른 예정일 순), 전부 끝난 카테고리는 뒤로. 같으면 총액 큰 순.
  function secKey(sec){var p=sec.rows.filter(function(r){return !r.done;});return p.length?(p[0].date||'9999-99-98'):'9999-99-99';}
  function secSum(sec){return sec.rows.reduce(function(s2,r){return s2+r.amt;},0);}
  // "기타"는 여러 카테고리를 이어 붙인 것이라 반드시 다시 정렬해야 한다. 기타도 다른 섹션과 같은 기준(가장 이른 미결제 예정일)으로 순서에 참여한다.
  if(etcRows.length)sections.push({title:'기타',icon:'🔹',rows:etcRows.slice().sort(cmpFixedRow)});
  sections.sort(function(a,b){
    var ka=secKey(a),kb=secKey(b);
    if(ka!==kb)return ka<kb?-1:1;
    if((a.title==='기타')!==(b.title==='기타'))return a.title==='기타'?1:-1;
    return secSum(b)-secSum(a);
  });

  function renderCard(r){
    var fi=r.fi;
    var icon=CE[fi.mid]||'';
    var cardStyle=r.done?'background:'+V.cardBg+';border:1px solid '+V.cardBd:'background:var(--sf);border:1px solid var(--bd)';
    var statusText,statusColor;
    if(r.done){
      statusText='✅ '+(r.date?md(r.date)+' '+V.doneWord:V.doneWord+' 완료');statusColor=V.statusCol;
    }else if(isCur&&r.date){
      var dd=dayDiff(today,r.date);
      var late=dd<0;
      statusText=(late?'⚠️ ':'⏳ ')+md(r.date)+' 예정 · '+(dd===0?'오늘':dd>0?'D-'+dd:(-dd)+'일 지남');
      statusColor=late?'var(--rd)':(dd<=3?'var(--yw)':'var(--mu)');
    }else{
      statusText='⏳ 미확인';statusColor='var(--mu)';
    }
    return'<div class="fx-card" data-done="'+(r.done?1:0)+'" data-date="'+(r.date||'')+'" data-est="'+(r.est?1:0)+'" data-amt="'+r.amt+'" style="'+cardStyle+';border-radius:var(--rs);padding:9px 10px">'
      +'<div style="font-size:12px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+icon+' '+escCatHtml(fi.memo||fi.sub)+'</div>'
      +'<div style="font-size:10.5px;color:var(--mu);margin-top:1px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+escCatHtml(fi.mid)+' &gt; '+escCatHtml(fi.sub)+'</div>'
      +'<div style="font-size:13px;font-weight:900;margin-top:5px"'+(r.est?' title="등록된 금액이 없어서 최근 3개월 실제 평균으로 추정했어요"':'')+'>'+(r.est?'≈ ':'')+ff(r.amt)+'</div>'
      +'<div style="font-size:11px;color:'+statusColor+';font-weight:700;margin-top:3px">'+statusText+'</div>'
      +'</div>';
  }

  // 현금 흐름(고정지출 카드에만): 현금성 자산 + 예정 고정수입 − 예정 고정지출 = 정리 후 현금
  var flowHtml='';
  if(!isInc){
    var cash=getCashAssets(ym);
    var pendIncRows=getFixedRows(ym,'수입').filter(function(r){return !r.done;});
    var pendInc=pendIncRows.reduce(function(s,r){return s+r.amt;},0);
    if(cash&&ym>=today.slice(0,7)&&(pendAmt>0||pendInc>0)){
      var after=cash.cash+pendInc-pendAmt;
      var ft=function(l,v,s){return'<div class="ft"><span class="l">'+l+'</span><b>'+v+'</b><span class="s">'+s+'</span></div>';};
      flowHtml='<div class="fxk-cash '+(after>=0?'good':'bad')+'" data-cash="'+cash.cash+'" data-pi="'+pendInc+'" data-pe="'+pendAmt+'" data-after="'+after+'"><div class="fxk-flow">'
        +ft('💵 현금성 자산',ff(cash.cash),'('+cash.ym+' 기준)')+'<span class="op">＋</span>'
        +ft('예정 고정수입',ff(pendInc),'미입금 '+pendIncRows.length+'건'+(pendIncRows.some(function(r){return r.est;})?' · ≈추정 포함':''))+'<span class="op">−</span>'
        +ft('예정 고정지출',ff(pendAmt),'미결제 '+pendCount+'건')+'<span class="op">＝</span>'
        +'<div class="ft res"><span class="l">정리 후 현금</span><b>'+(after<0?'−':'')+ff(Math.abs(after))+'</b><span class="s">'+(after>=0?'변동지출 쓰기 전 · 여유':'⚠️ 부족해요')+'</span></div>'
        +'</div></div>';
    }
  }
  function kpi(label,val,color,sub){return'<div class="kpi"><div class="kl">'+label+'</div><div class="kv" style="font-size:18px;color:'+color+'">'+val+'</div><div class="ks">'+sub+'</div><div class="kb" style="background:'+color+'"></div></div>';}
  var pendSub=pendCount+'건'+(lateCount?' · <span style="color:var(--rd);font-weight:700">'+lateCount+'건 지남</span>':'')+(soonCount?' · 7일 내 '+soonCount+'건 '+f(soonAmt):'');

  var html='<div class="card"><div class="card-title">'+V.icon+' 이번달 '+V.name+' <span class="sub">· '+V.desc+' · '+doneCount+'/'+rows.length+'건 '+V.doneWord+' 확인됨</span></div>'
    +'<div class="fxk-row">'
      +kpi(V.total,f(total),'var(--pu)',rows.length+'건')
      +kpi(V.doneL,f(doneAmt),V.doneCol,doneCount+'건 · '+donePct+'%')
      +kpi(V.pendL,f(pendAmt),'var(--yw)',pendSub)
    +'</div>'
    +'<div class="bs-bar" style="height:8px;margin:2px 0 4px"><div class="bs-bar-fill" style="width:'+donePct+'%;background:'+V.doneCol+'"></div></div>'
    +'<div style="font-size:11px;color:var(--mu);margin-bottom:8px">금액 기준 '+donePct+'% '+V.doneWord+' · 미'+V.doneWord+' 금액은 등록한 금액이고, 등록 금액이 없으면 최근 3개월 평균(≈ 표시, 추정)이에요</div>'
    +flowHtml
    +sections.map(function(sec,si){
      return(si>0?'<div style="margin-top:14px"></div>':'')
        +'<div style="font-size:11px;font-weight:700;color:var(--mu2);margin-bottom:6px">'+sec.icon+' '+sec.title+' <span style="font-weight:400;color:var(--mu)">('+sec.rows.length+'건 · '+ff(secSum(sec))+')</span></div>'
        +'<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px">'
        +sec.rows.map(renderCard).join('')
        +'</div>';
    }).join('')
    +'</div>';
  wrap.innerHTML=html;
}
function renderCal(){
  var p=calYM.split('-');var y=parseInt(p[0]),m=parseInt(p[1]);
  document.getElementById('cal-title').textContent=y+'년 '+m+'월';
  var sm=getMonthSummary(calYM);var ns=sm.income-sm.expense;
  renderCardPerf(calYM);
  renderFixedIncomeCard(calYM);
  renderFixedExpenseCard(calYM);
  renderMonCumulative(calYM);
  renderMonthlyReview(calYM);
  // KPI
  var kpiEl=document.getElementById('cal-kpi');
  kpiEl.innerHTML='';
  function mkKpi(label,val,color,raw,sub){
    var d=document.createElement('div');d.className='kpi';
    var displayVal=raw?val:f(val);
    d.innerHTML='<div class="kl">'+label+'</div><div class="kv" style="color:'+color+'">'+displayVal+'</div>'+(sub?'<div class="ks">'+sub+'</div>':'')+'<div class="kb" style="background:'+color+'"></div>';
    kpiEl.appendChild(d);
  }
  // 전월 대비: 이번 달이 진행 중이면 "전월 같은 날까지"와 비교하고(동기 대비), 끝난 달이면 전월 전체와 비교한다.
  var kpiToday=localToday(),isCurM=(calYM===kpiToday.slice(0,7)),prevYM2=addMonthsYM(calYM,-1);
  function sumUpTo(mm,day){
    var inc=0,exp=0;
    getTxs(mm).forEach(function(t){
      var dd=Number((t.date||'').slice(8,10));if(dd>day)return;
      var a=Number(t.amount)||0;
      if(isIncomeLike(t))inc+=incomeAmt(t);else if(t.type==='지출')exp+=a;
    });
    return{income:inc,expense:exp};
  }
  var pv=sumUpTo(prevYM2,isCurM?Number(kpiToday.slice(8,10)):99),hasPrevM=(pv.income>0||pv.expense>0);
  var cmpLabel=isCurM?'전월 동기 대비':'전월 대비';
  function dl(cur,prev,invert){
    if(!hasPrevM)return'';
    var d=cur-prev;if(!d)return cmpLabel+' 같아요';
    var good=invert?d<0:d>0;
    return'<span style="color:'+(good?'var(--gn)':'var(--rd)')+';font-weight:700">'+(d>0?'▲ +':'▼ −')+f(Math.abs(d))+'</span> '+cmpLabel;
  }
  var rateSub='';
  if(!isCurM&&pv.income>0&&sm.income>0){
    var dpp=(ns/sm.income*100)-((pv.income-pv.expense)/pv.income*100);
    rateSub='<span style="color:'+(dpp>=0?'var(--gn)':'var(--rd)')+';font-weight:700">'+(dpp>=0?'▲ +':'▼ −')+Math.abs(dpp).toFixed(1)+'%p</span> '+cmpLabel;
  }
  mkKpi('이달 수입',sm.income,'var(--gn)',false,dl(sm.income,pv.income,false));
  mkKpi('이달 지출',sm.expense,'var(--rd)',false,dl(sm.expense,pv.expense,true));
  mkKpi('순저축',ns,ns>=0?'var(--bl)':'var(--rd)',false,dl(ns,pv.income-pv.expense,false));
  mkKpi('저축률',sm.savingsRate+'%','var(--yw)',true,rateSub);
  // 날짜별 집계
  var txs=getTxs(calYM);var byDate={};
  txs.forEach(function(t){
    var d=t.date;if(!d)return;
    if(!byDate[d])byDate[d]={income:0,expense:0,saving:0};
    var a=Number(t.amount)||0;
    if(t.type==='수입')byDate[d].income+=a;
    // 투자손실(금융지출>투자손실)은 실제 생활비 지출이 아니라 투자 손익이므로,
    // getMonthSummary와 동일하게 캘린더 배경색/일별 지출 집계에서도 제외한다.
    // (이걸 빼먹었을 때, 투자손실이 크게 잡힌 날이 실제 생활비와 무관하게 캘린더에서 과도하게 "지출 많은 날"로 표시되는 문제가 있었음)
    else if(t.type==='지출'&&!isInvestLossTx(t))byDate[d].expense+=a;
    else if(t.type==='저축')byDate[d].saving+=a;
  });
  var firstDay=new Date(y,m-1,1).getDay();
  var daysInMonth=new Date(y,m,0).getDate();
  var today=new Date();
  var todayStr=today.getFullYear()+'-'+String(today.getMonth()+1).padStart(2,'0')+'-'+String(today.getDate()).padStart(2,'0');
  // 배경색 기준값: 이달 하루 수입/지출 각각의 최댓값 대비 비율로 강도를 정한다.
  // 그날 수입이 더 크면 파랑, 지출이 더 크면 빨강, 둘 다 없으면 흰 배경 그대로.
  var maxDayIncome=0,maxDayExpense=0;
  Object.keys(byDate).forEach(function(k){
    if(byDate[k].income>maxDayIncome)maxDayIncome=byDate[k].income;
    if(byDate[k].expense>maxDayExpense)maxDayExpense=byDate[k].expense;
  });
  function dayBg(bd){
    if(!bd)return'';
    var inc=bd.income||0,exp=bd.expense||0;
    if(inc===0&&exp===0)return'';
    if(inc>=exp){
      if(maxDayIncome<=0)return'';
      var ratio=inc/maxDayIncome;
      if(ratio>=0.66)return'rgba(37,99,235,.28)';
      if(ratio>=0.33)return'rgba(37,99,235,.16)';
      return'rgba(37,99,235,.08)';
    }else{
      if(maxDayExpense<=0)return'';
      var ratio2=exp/maxDayExpense;
      if(ratio2>=0.66)return'rgba(220,38,38,.28)';
      if(ratio2>=0.33)return'rgba(220,38,38,.16)';
      return'rgba(220,38,38,.08)';
    }
  }
  // 그리드 빌드 - DOM 방식
  var grid=document.getElementById('cal-grid');
  grid.innerHTML='';
  // 요일 헤더
  ['일','월','화','수','목','금','토'].forEach(function(d){
    var el=document.createElement('div');el.className='cal-dow';el.textContent=d;grid.appendChild(el);
  });
  // 빈 칸
  for(var i=0;i<firstDay;i++){
    var el=document.createElement('div');el.className='cal-day other-month';grid.appendChild(el);
  }
  // 날짜 칸
  for(var d2=1;d2<=daysInMonth;d2++){
    var ds=calYM+'-'+String(d2).padStart(2,'0');
    var bd=byDate[ds];
    var el=document.createElement('div');
    var cls='cal-day';
    if(ds===todayStr)cls+=' today';
    el.className=cls;
    el.id='calday-'+ds;
    if(bd){var hb=dayBg(bd);el.style.background=hb?('linear-gradient('+hb+','+hb+'), var(--sf)'):'var(--sf)';}
    // 날짜 숫자
    var num=document.createElement('div');num.className='cal-day-num';num.textContent=d2;el.appendChild(num);
    // 수입/지출/저축을 한 줄에 배지로 표시
    if(bd&&(bd.income||bd.expense||bd.saving)){
      var sum=document.createElement('div');sum.className='cal-day-sum';
      if(bd.income){var bi=document.createElement('span');bi.className='cds cds-in';bi.innerHTML='<span class="cds-pre">수입 </span>+'+f(bd.income);sum.appendChild(bi);}
      if(bd.expense){var be=document.createElement('span');be.className='cds cds-ex';be.innerHTML='<span class="cds-pre">지출 </span>-'+f(bd.expense);sum.appendChild(be);}
      if(bd.saving){var bs=document.createElement('span');bs.className='cds cds-sv';bs.textContent='저축 '+f(bd.saving);sum.appendChild(bs);}
      el.appendChild(sum);
    }
    // 클릭 이벤트
    (function(dateStr){el.onclick=function(){calSelect(dateStr);};})(ds);
    grid.appendChild(el);
  }
  document.getElementById('cal-detail').style.display='none';
  renderMonExtra();
  loadCalEvents(calYM);
}

// ── 구글 캘린더 연동 (읽기 전용) ──────────────────────────────
var CAL_EVENTS={};
function loadCalEvents(ym){
  if(!serverReady())return;
  serverCall({action:'getCalendarEvents',ym:ym},20000)
    .then(function(res){
      if(!res||!res.ok)return; // 캘린더 연동은 선택 기능 - 실패해도 조용히 무시
      if(calYM!==ym)return; // 그 사이 다른 달로 이동했으면 무시
      CAL_EVENTS=res.events||{};
      applyCalEventDots();
      var sel=document.querySelector('.cal-day.selected');
      if(sel&&sel.id)calSelect(sel.id.replace('calday-',''));
    })
    .catch(function(){});
}
function applyCalEventDots(){
  Object.keys(CAL_EVENTS).forEach(function(ds){
    var el=document.getElementById('calday-'+ds);
    var list=CAL_EVENTS[ds];
    if(!el||!list||!list.length||el.querySelector('.cal-day-evt'))return;
    // 최대 2개까지 제목 표시, 나머지는 +N개
    var shown=list.slice(0,2);
    shown.forEach(function(e){
      var tag=document.createElement('div');tag.className='cal-day-evt';
      tag.textContent=(e.allDay?'':e.time+' ')+e.title;
      tag.title=e.title;
      el.appendChild(tag);
    });
    if(list.length>shown.length){
      var more=document.createElement('div');more.className='cal-day-evt-more';
      more.textContent='+'+(list.length-shown.length)+'개 더';
      el.appendChild(more);
    }
  });
}

function calSelect(ds){
  document.querySelectorAll('.cal-day.selected').forEach(function(e){e.classList.remove('selected');});
  var el=document.getElementById('calday-'+ds);
  if(el)el.classList.add('selected');
  var txs=getTxsByDate(ds);
  var evts=CAL_EVENTS[ds]||[];
  var det=document.getElementById('cal-detail');
  if(!txs.length&&!evts.length){det.style.display='none';return;}
  txs.sort(function(a,b){return a.type>b.type?1:-1;});
  var TC={'수입':'bg','지출':'br','저축':'bb'};
  var EC={'소비':'bgy','낭비':'br','투자':'bpu','저축':'bb'};
  var inc=txs.reduce(function(s,t){return s+incomeAmt(t);},0); // 순투자수입 규칙(투자손실은 수입의 마이너스)
  var exp=txs.filter(function(t){return t.type==='지출'&&!isInvestLossTx(t);}).reduce(function(s,t){return s+(Number(t.amount)||0);},0);
  // 헤더
  det.style.display='block';
  det.innerHTML='';
  var hdr=document.createElement('div');
  hdr.style.cssText='font-size:14px;font-weight:700;margin-bottom:10px;display:flex;align-items:center;justify-content:space-between';
  var pArr=ds.split('-');
  var lft=document.createElement('span');lft.textContent=parseInt(pArr[2])+'일'+(txs.length?' ('+txs.length+'건)':'');hdr.appendChild(lft);
  var rgt=document.createElement('div');rgt.className='fx g8';
  if(inc){var si=document.createElement('span');si.className='tg fw';si.textContent='+'+ff(inc);rgt.appendChild(si);}
  if(exp){var se=document.createElement('span');se.className='trd fw';se.textContent='-'+ff(exp);rgt.appendChild(se);}
  hdr.appendChild(rgt);det.appendChild(hdr);
  // 구글 캘린더 일정
  if(evts.length){
    var evWrap=document.createElement('div');
    evWrap.style.cssText='background:var(--sf2);border-radius:8px;padding:8px 10px;margin-bottom:10px';
    var evTitle=document.createElement('div');evTitle.style.cssText='font-size:11px;font-weight:700;color:var(--mu2);margin-bottom:4px';evTitle.textContent='📅 오늘 일정';
    evWrap.appendChild(evTitle);
    evts.forEach(function(e){
      var row=document.createElement('div');
      row.style.cssText='display:flex;align-items:center;gap:6px;font-size:12px;padding:2px 0';
      if(!e.allDay){var t=document.createElement('span');t.style.cssText='color:var(--mu2);font-weight:700;min-width:38px';t.textContent=e.time;row.appendChild(t);}
      var ti=document.createElement('span');ti.textContent=e.title;row.appendChild(ti);
      evWrap.appendChild(row);
    });
    det.appendChild(evWrap);
  }
  // 거래 목록
  txs.forEach(function(t){
    var row=document.createElement('div');
    row.style.cssText='display:flex;align-items:center;justify-content:space-between;padding:7px 0;border-bottom:1px solid var(--bd)';
    var col=t.type==='수입'?'var(--gn)':t.type==='저축'?'var(--bl)':'var(--tx)';
    var lft2=document.createElement('div');lft2.className='fx fxc g8';
    var badge=document.createElement('span');badge.className='bk '+(TC[t.type]||'bgy');badge.style.fontSize='11px';badge.textContent=t.type;lft2.appendChild(badge);
    var cat=document.createElement('span');cat.style.fontSize='12px';cat.textContent=(CE[t.mid]||'')+' '+(t.mid||'');lft2.appendChild(cat);
    var memo=document.createElement('span');memo.className='tm';memo.style.fontSize='12px';memo.textContent=t.memo||t.sub||'';lft2.appendChild(memo);
    if(t.eval){var ev=document.createElement('span');ev.className='bk '+(EC[t.eval]||'bgy');ev.style.fontSize='11px';ev.textContent=t.eval;lft2.appendChild(ev);}
    row.appendChild(lft2);
    var rgt2=document.createElement('div');rgt2.className='fx fxc g8';
    var amt=document.createElement('span');amt.className='fw';amt.style.cssText='color:'+col+';font-size:13px;white-space:nowrap';amt.textContent=(t.type==='수입'?'+':'')+ff(t.amount);rgt2.appendChild(amt);
    var btn=document.createElement('button');btn.className='btn bg2 bsm';btn.style.cssText='padding:3px 7px;font-size:11px';btn.textContent='✏️';
    (function(id){btn.onclick=function(){openEdit(id);};})(t.id);
    rgt2.appendChild(btn);row.appendChild(rgt2);
    det.appendChild(row);
  });
}

// ── 지출 이상치 자동감지: 카테고리(대분류>소분류)별로 이번달 지출이 그동안 평균 대비 확 튀었는지 감지 ──
function detectSpendingAnomalies(curYM2){
  var priorMonths=getAllMonths().filter(function(m){return m<curYM2;});
  if(priorMonths.length<2)return{high:[],low:[]}; // 비교할 과거 데이터가 너무 적으면 판단 보류

  var db=loadDB();var allTxs2=db.txs||[];
  var curMap={}; // 'mid|sub' -> 이번달 합계
  allTxs2.forEach(function(t){
    if(t.type==='지출'&&t.date&&t.date.slice(0,7)===curYM2){
      var k=t.mid+'|'+t.sub;curMap[k]=(curMap[k]||0)+(Number(t.amount)||0);
    }
  });

  // 후보군 = 이번달에 쓴 항목 ∪ 과거에 쓴 적 있는 항목 (이번달 0원으로 뚝 끊긴 것도 잡아야 하므로)
  var candidateKeys={};
  Object.keys(curMap).forEach(function(k){candidateKeys[k]=true;});
  allTxs2.forEach(function(t){
    if(t.type==='지출'&&t.date&&t.date.slice(0,7)<curYM2){
      candidateKeys[t.mid+'|'+t.sub]=true;
    }
  });

  var histMap={}; // 'mid|sub' -> [과거 각 달의 합계] (없으면 0)
  Object.keys(candidateKeys).forEach(function(k){histMap[k]=priorMonths.map(function(){return 0;});});
  allTxs2.forEach(function(t){
    if(t.type!=='지출'||!t.date)return;
    var mm=t.date.slice(0,7);
    var idx=priorMonths.indexOf(mm);
    if(idx<0)return;
    var k=t.mid+'|'+t.sub;
    if(!histMap[k])return;
    histMap[k][idx]+=(Number(t.amount)||0);
  });

  var high=[],low=[];
  Object.keys(candidateKeys).forEach(function(k){
    var parts=k.split('|');var mid=parts[0],sub=parts[1];
    var cur=curMap[k]||0;
    var hist=histMap[k]||[];
    var avg=hist.length?hist.reduce(function(a,b){return a+b;},0)/hist.length:0;
    if(avg<=0)return; // 처음 생긴 항목은 비교 대상 없음
    var diff=cur-avg;
    var pct=Math.round((cur/avg-1)*100);
    if(diff>=20000&&cur>=avg*1.3){
      high.push({mid:mid,sub:sub,cur:cur,avg:avg,diff:diff,pct:pct});
    }else if(avg>=30000&&cur<=avg*0.5){
      low.push({mid:mid,sub:sub,cur:cur,avg:avg,diff:avg-cur,pct:pct});
    }
  });
  high.sort(function(a,b){return b.diff-a.diff;});
  low.sort(function(a,b){return b.diff-a.diff;});
  return{high:high.slice(0,5),low:low.slice(0,3)};
}
// 이상치 무시(dismiss) 목록: '연월|mid|sub' 단위로 저장 - 확인했으면 그 달엔 다시 안 뜨게
var ANOM_DISMISS_KEY='gaegyebu_anomaly_dismissed';
function getDismissedAnomalies(){
  return readArrKey(ANOM_DISMISS_KEY);
}
function dismissAnomaly(ev,ym2,mid,sub){
  if(ev)ev.stopPropagation();
  var list=getDismissedAnomalies();
  var key=ym2+'|'+mid+'|'+sub;
  if(list.indexOf(key)<0)list.push(key);
  localStorage.setItem(ANOM_DISMISS_KEY,JSON.stringify(list));
  renderDash();
}
// 범용 토글 상세보기: 카드 헤더 클릭하면 그 안의 상세 데이터가 펼쳐짐
function toggleDtl(id,ev){
  if(ev)ev.stopPropagation();
  var el=document.getElementById(id);
  if(el)el.classList.toggle('open');
}
// ── 대표카테고리(mid) 클릭 시 소분류 내역을 토글로 보여주는 공통 헬퍼 ──
function getSubBreakdown(txList,mid){
  var m={};
  txList.forEach(function(t){if(t.mid===mid)m[t.sub]=(m[t.sub]||0)+(Number(t.amount)||0);});
  return Object.keys(m).map(function(s){return{sub:s,amt:m[s]};}).sort(function(a,b){return b.amt-a.amt;});
}
// getSubBreakdown과 형태는 같지만(renderSubBreakdownRows 재사용 위해), 특정 mid 하나가 아니라
// 주어진 거래 목록 전체를 "대분류(mid)" 기준으로 묶어서 보여줄 때 쓴다 (예: 평가값/고정·변동별 상세보기)
function getSubBreakdownByMid(txList){
  var m={};
  txList.forEach(function(t){m[t.mid]=(m[t.mid]||0)+(Number(t.amount)||0);});
  return Object.keys(m).map(function(mid){return{sub:mid,amt:m[mid]};}).sort(function(a,b){return b.amt-a.amt;});
}
// 소분류(또는 대분류) 목록을 렌더링한다. txList와 groupKeyField를 함께 넘기면,
// 각 행을 클릭했을 때 그 소분류에 해당하는 "개별 거래 내역"(날짜/메모/결제수단/금액)까지 한 번 더 펼쳐볼 수 있다.
// - groupKeyField: 'sub'(소분류 breakdown일 때) 또는 'mid'(대분류 breakdown일 때) — subRanked의 각 항목을 txList와 매칭할 필드명
// - rowIdPrefix: 펼침 상태를 저장할 DOM id 접두사 (같은 화면에 여러 breakdown이 있을 때 id 충돌 방지용)
// - budgetInfo: {mid: 대분류명, bySub: getEffectiveBudget().bySub} 선택적으로 넘기면, 각 소분류 옆에 "예산 대비 실적"을 같이 보여준다.
//   (groupKeyField가 'sub'일 때만 의미가 있음 - 대분류 breakdown에는 소분류별 예산 개념이 없으므로 무시됨)
function renderSubBreakdownRows(subRanked,indent,iconMap,txList,groupKeyField,rowIdPrefix,budgetInfo,colorMap){
  indent=indent||36;
  iconMap=iconMap||SUB_ICON;
  if(!subRanked.length)return'<div style="font-size:11px;color:var(--mu);padding:4px '+indent+'px">세부 내역 없음</div>';
  var total=subRanked.reduce(function(s,x){return s+x.amt;},0);
  var clickable=!!(txList&&groupKeyField);
  var showBudget=!!(budgetInfo&&budgetInfo.mid&&budgetInfo.bySub&&groupKeyField==='sub');
  return subRanked.map(function(s,si){
    var rowId=clickable?(rowIdPrefix||'subbrk')+'-'+si:null;
    var budgetHtml='';
    if(showBudget){
      var budget=budgetInfo.bySub[budgetInfo.mid+'|'+s.sub];
      if(budget!==undefined&&budget>0){
        var pct=Math.min(Math.round(s.amt/budget*100),999);
        var color=pct>100?'var(--rd)':pct>80?'var(--yw)':'var(--gn)';
        budgetHtml='<span style="font-size:10.5px;color:var(--mu);margin-left:6px">예산 '+ff(budget)+' <span style="color:'+color+';font-weight:700">('+pct+'%)</span></span>';
      }else{
        budgetHtml='<span style="font-size:10.5px;color:var(--mu);margin-left:6px">예산 미설정</span>';
      }
    }
    // colorMap이 있으면(위쪽 "월별 추이" 차트에서 이 소분류가 어떤 색으로 그려졌는지 알고 있으면),
    // 그 색과 똑같은 작은 점을 이름 앞에 찍어줘서 "차트의 이 색 = 이 소분류"라는 걸 바로 연결해 보여준다.
    var dotHtml=(colorMap&&colorMap[s.sub])?'<span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:'+colorMap[s.sub]+';margin-right:5px"></span>':'';
    var row='<div'+(clickable?' style="display:flex;justify-content:space-between;align-items:center;font-size:11px;padding:4px '+indent+'px;color:var(--mu2);border-bottom:1px solid var(--bd);cursor:pointer" onclick="toggleCatSub(\''+rowId+'\')"':' style="display:flex;justify-content:space-between;align-items:center;font-size:11px;padding:4px '+indent+'px;color:var(--mu2);border-bottom:1px solid var(--bd)"')+'>'
      +'<span>'+dotHtml+(iconMap[s.sub]||'')+' '+s.sub+budgetHtml+'</span>'
      +'<span><b style="color:var(--tx)">'+ff(s.amt)+'</b> <span style="color:var(--mu)">('+(total?Math.round(s.amt/total*100):0)+'%)</span></span>'
      +'</div>';
    if(!clickable)return row;
    // 이 소분류(또는 대분류)에 속한 개별 거래를 최신순으로 나열
    var itemTxs=txList.filter(function(t){return t[groupKeyField]===s.sub;})
      .slice().sort(function(a,b){return(b.date||'')>(a.date||'')?1:-1;});
    var detail=itemTxs.length?itemTxs.map(function(t){
      return'<div style="display:flex;justify-content:space-between;font-size:11px;padding:3px '+(indent+16)+'px;color:var(--mu);border-bottom:1px dashed var(--bd)">'
        +'<span>'+t.date+' '+escCatHtml(t.memo||'(메모 없음)')+'</span>'
        +'<span>'+ff(Number(t.amount)||0)+(t.payment?' · '+t.payment:'')+'</span>'
        +'</div>';
    }).join(''):'<div style="font-size:11px;color:var(--mu);padding:3px '+(indent+16)+'px">거래 내역 없음</div>';
    return row+'<div id="'+rowId+'" style="display:none">'+detail+'</div>';
  }).join('');
}
function toggleCatSub(id){
  var el=document.getElementById(id);
  if(!el)return;
  var showVal=el.tagName==='TR'?'table-row':'block';
  el.style.display=(el.style.display==='none'||!el.style.display)?showVal:'none';
}
// 예산 탭 결산 표: 카테고리 행을 누르면 소분류만 펼쳐지고(거래 상세는 닫힌 채), 소분류 행을 누르면 그 거래 내역만 펼쳐진다.
// (예전 toggleSubGroup은 소분류 행과 거래 상세 행을 같은 그룹으로 묶어서, 카테고리를 펼치면 모든 소분류의 거래 상세가
//  한꺼번에 열려 '거래 내역 없음' 줄이 도배되던 문제가 있었다)
function toggleBudCat(ri){
  var subs=document.querySelectorAll('.bs-sub-'+ri);
  if(!subs.length)return;
  var open=subs[0].style.display==='none'||!subs[0].style.display;
  subs.forEach(function(r){r.style.display=open?'table-row':'none';});
  if(!open){
    document.querySelectorAll('.bs-det-'+ri).forEach(function(r){r.style.display='none';});
    document.querySelectorAll('.bs-sub-'+ri+' .bs-caret').forEach(function(cr){if(cr.textContent)cr.textContent='▸';});
  }
  var cr2=document.getElementById('bs-caret-'+ri);if(cr2)cr2.textContent=open?'▾':'▸';
}
function toggleBudSub(detId,caretId){
  var el=document.getElementById(detId);if(!el)return;
  var open=el.style.display==='none'||!el.style.display;
  el.style.display=open?'table-row':'none';
  var cr=document.getElementById(caretId);if(cr)cr.textContent=open?'▾':'▸';
}
function toggleBudAll(open){
  var n=document.querySelectorAll('.bs-cat').length;
  for(var i=0;i<n;i++){
    var subs=document.querySelectorAll('.bs-sub-'+i);if(!subs.length)continue;
    var isOpen=subs[0].style.display==='table-row';
    if(isOpen!==open)toggleBudCat(i);
  }
}
// 카테고리별 지출/수입/저축 순위 표에서 행을 클릭했을 때, 소분류 목록과 "월별 추이 미니차트"를 함께 토글한다.
// 차트는 처음 펼칠 때 딱 한 번만 그리고(두 번째부터는 캔버스를 재사용), 데이터는 window.__catMonthlyChartData에
// buildRankedMonthlyTable이 미리 등록해둔 {labels, values, color} 를 그대로 가져다 쓴다.
window.__catMonthlyChartData=window.__catMonthlyChartData||{};
window.__catMonthlyChartInstances=window.__catMonthlyChartInstances||{};
function toggleCatSubWithChart(subId){
  toggleCatSub(subId);
  var chartWrap=document.getElementById(subId+'-chart-wrap');
  if(chartWrap){
    var nowHidden=chartWrap.style.display==='none'||!chartWrap.style.display;
    chartWrap.style.display=nowHidden?'table-row':'none';
    if(nowHidden){
      // 이 표는 월별 열이 많아서 테이블 자체의 "실제 폭"이 화면보다 넓고(가로 스크롤 중), 일반적인
      // width:100%는 <td> 레이아웃 특성상 그 실제 폭을 제대로 못 물려받는다. 그래서 표(<table>)의
      // 실제 렌더링된 전체 폭(scrollWidth, 스크롤로 가려진 부분까지 포함)을 직접 읽어서 차트 컨테이너의
      // 폭으로 픽셀 단위 강제 지정한다 - 이렇게 해야 표를 끝까지 스크롤했을 때 차트도 그만큼 넓게 보인다.
      var tableEl=chartWrap.closest('table');
      var chartOuter=document.getElementById(subId+'-chart-outer');
      if(tableEl&&chartOuter){
        chartOuter.style.width=tableEl.scrollWidth+'px';
      }
    }
    if(nowHidden&&!window.__catMonthlyChartInstances[subId]){
      var canvas=document.getElementById(subId+'-chart');
      var chartData=window.__catMonthlyChartData[subId];
      if(canvas&&chartData){
        // 선그래프 + 소분류별 누적 영역(stacked area): 가장 금액 큰 소분류가 맨 아래, 그 위로 작은 것들이 쌓인다.
        // 맨 위 선(전체 높이)은 카테고리 합계와 같고, 색깔은 바로 아래 소분류 목록의 점 색과 정확히 일치한다.
        var datasets=(chartData.stackSeries||[]).map(function(s){
          return{
            label:s.name,
            data:s.values,
            borderColor:s.color,
            backgroundColor:s.color+'cc', // 거의 불투명하게 - 반투명이 겹치면 색이 섞여 보여서 "어느 층이 큰지" 헷갈리는 문제가 있었음
            fill:true,
            stack:'cat',
            tension:0.25,
            pointRadius:2,
            pointBackgroundColor:s.color,
            borderWidth:1.5
          };
        });
        window.__catMonthlyChartInstances[subId]=new Chart(canvas,{
          type:'line',
          data:{labels:chartData.labels,datasets:datasets},
          options:{responsive:true,maintainAspectRatio:false,
            interaction:{mode:'index',intersect:false},
            plugins:{
              legend:{display:false}, // 범례는 생략 - 바로 아래 소분류 목록의 점이 이미 같은 색으로 범례 역할을 한다
              tooltip:{callbacks:{label:function(c){return c.dataset.label+': '+ff(c.raw);}}}
            },
            scales:{
              x:{stacked:true,ticks:{color:'#4a6fa5',font:{size:9}},grid:{display:false}},
              y:{stacked:true,ticks:{color:'#4a6fa5',font:{size:9},callback:function(v){return f(v);}},grid:{color:'rgba(0,0,0,.06)'}}
            }
          }
        });
      }
    }
  }
}
function toggleAnomalyRow(rowId){
  var el=document.getElementById(rowId);
  if(el)el.classList.toggle('open');
}
function deleteTxFromAnomaly(ev,txId){
  if(ev)ev.stopPropagation();
  if(!confirm('이 거래를 삭제할까요?'))return;
  deleteTx(txId);
  renderDash();
  showToast('🗑️ 삭제됐어요.');
}
function renderAnomalyDetailRows(ym2,mid,sub){
  var txs=getTxs(ym2).filter(function(t){return t.mid===mid&&t.sub===sub&&t.type==='지출';});
  txs.sort(function(a,b){return(b.date||'')>(a.date||'')?1:-1;});
  return txs.map(function(t){
    return'<div style="display:flex;align-items:center;gap:8px;padding:5px 8px;font-size:11px;border-top:1px solid rgba(0,0,0,.06)">'
      +'<span style="color:var(--mu);min-width:42px">'+(t.date||'').slice(5)+'</span>'
      +'<span style="flex:1">'+escCatHtml(t.memo||'-')+'</span>'
      +'<span style="font-weight:700;color:var(--rd)">'+ff(t.amount)+'</span>'
      +'<button class="btn bg2 bsm" style="padding:2px 6px;font-size:11px" onclick="deleteTxFromAnomaly(event,\''+t.id+'\')">🗑️</button>'
      +'</div>';
  }).join('')||'<div style="font-size:11px;color:var(--mu);padding:6px 8px">거래 내역이 없어요</div>';
}
// ── 다음달 예상 수지 (캐시플로우 예측) ──────────────────────────
// ── 이번달 총평: 예산초과/이상치/카드실적/다음달전망을 한 화면 이야기로 묶어서, 매달 한 번 훑어보는 리츄얼 ──
var REVIEW_DONE_KEY='gaegyebu_review_done';
function isMonthReviewed(ym){return !!readObjKey(REVIEW_DONE_KEY)[ym];}
function markMonthReviewed(ym){
  var d=readObjKey(REVIEW_DONE_KEY);
  if(d[ym])delete d[ym];else d[ym]=true;
  localStorage.setItem(REVIEW_DONE_KEY,JSON.stringify(d));
  renderMonthlyReview(ym);
}
function renderMonthlyReview(ym){
  var wrap=document.getElementById('d-monthreview');
  if(!wrap)return;
  var months=getAllMonths();
  if(months.indexOf(ym)<0&&!getTxs(ym).length){wrap.innerHTML='';return;}
  var sm=getMonthSummary(ym);
  var prevYm=getPrevYM(ym);
  var prevSm=getMonthSummary(prevYm);
  var ns=sm.income-sm.expense,prevNs=prevSm.income-prevSm.expense;
  var lines=[];

  // 예산초과
  var eb=getEffectiveBudget(ym,'지출');
  var overs=[];
  Object.keys(eb.byMid||{}).forEach(function(mid){
    var budget=eb.byMid[mid];var actual=sm.byMid[mid]||0;
    if(budget>0&&actual>budget)overs.push({mid:mid,over:actual-budget,pct:Math.round(actual/budget*100)});
  });
  overs.sort(function(a,b){return b.over-a.over;});
  overs.slice(0,2).forEach(function(o){
    lines.push({icon:'⚠️',text:'"'+o.mid+'" 예산을 '+ff(o.over)+' 초과했어요 (목표의 '+o.pct+'%)',color:'var(--rd)'});
  });

  // 이상치
  var anomalies=detectSpendingAnomalies(ym);
  (anomalies.high||[]).slice(0,2).forEach(function(a){
    lines.push({icon:'🔍',text:'"'+a.sub+'" 지출이 평소보다 확 늘었어요 ('+ff(a.cur)+', 평소 대비 +'+a.pct+'%)',color:'var(--yw)'});
  });

  // 카드실적 미달성
  var txs=getTxs(ym).filter(function(t){return t.type==='지출';});
  Object.keys(CARD_BENEFIT_INFO).forEach(function(pay){
    var info=CARD_BENEFIT_INFO[pay];
    var cp=computeCardPerf(pay,ym,txs),spent=cp.spent;
    if((cp.total>0||cp.verified)&&spent<info.tiers[0].min){
      lines.push({icon:'💳',text:info.name+' 최소 실적구간까지 '+ff(info.tiers[0].min-spent)+' 남았어요',color:'var(--mu2)'});
    }
  });

  var reviewed=isMonthReviewed(ym);
  var nsChange=ns-prevNs;
  var html='<div class="card mb12" style="border:2px solid '+(reviewed?'var(--bd)':'var(--pu)')+'">'
    +'<div class="card-title">📝 '+ym+' 총평'+(reviewed?' <span class="bk bg" style="font-size:11px;margin-left:6px;text-transform:none;letter-spacing:0">✓ 확인함</span>':'')+'</div>'
    +'<div style="font-size:13px;line-height:1.7;margin-bottom:10px">'
    +'이번달 수입 <b>'+ff(sm.income)+'</b> · 지출 <b style="color:var(--rd)">'+ff(sm.expense)+'</b> · 저축률 <b style="color:var(--bl)">'+sm.savingsRate+'%</b>'+(sm.loanRepay>0?' <span style="color:var(--mu2)" title="저축률은 (수입−지출)÷수입이에요. 대출 상환은 지출이 아니라 저축 거래로 기록되니, 더하지 않아도 이미 지출에서 빠져 있어요.">(대출 상환 '+ff(sm.loanRepay)+'은 지출이 아니라 저축으로 기록)</span>':'')
    +(prevSm.income>0||prevSm.expense>0?(' (순저축 전월대비 '+(nsChange>=0?'+':'')+ff(nsChange)+')'):'')
    +'</div>'
    +(lines.length?lines.map(function(l){return'<div style="font-size:12px;padding:6px 0;border-bottom:1px solid var(--bd);color:'+l.color+'">'+l.icon+' '+l.text+'</div>';}).join(''):'<div style="font-size:12px;color:var(--gn);padding:6px 0">👍 이번달은 예산초과·이상치 없이 무난하게 지나갔어요.</div>')
    +'<button class="btn '+(reviewed?'bg2':'bp')+'" style="width:100%;margin-top:10px" onclick="markMonthReviewed(\''+ym+'\')">'+(reviewed?'✓ 확인 완료 (다시 누르면 취소)':'✓ 이번달 다 봤어요')+'</button>'
    +'</div>';
  wrap.innerHTML=html;
}
// "완결된 달"만 골라 최근 N개월 평균을 낼 때 쓰는 헬퍼.
// 문제였던 지점: 이번달처럼 아직 안 끝난 달은 월급이 아직 안 들어왔거나 지출도 다 안 찍힌 상태라,
// 이걸 다른 완결된 달과 똑같이 평균에 넣으면 "수입은 실제보다 훨씬 적고, 지출 비중만 커 보이는" 착시가 생긴다.
// 그래서 실제 오늘 날짜 기준으로 아직 진행 중인 달은 항상 제외하고, 그 이전 달들만 대상으로 삼는다.
function getRecentCompleteMonths(beforeYm,count){
  var todayYm=localToday().slice(0,7);
  var months=getAllMonths().filter(function(m){return m<=beforeYm&&m<todayYm;});
  return months.slice(-count);
}
function renderForecastCard(curYM2){
  var recentMonths=getRecentCompleteMonths(curYM2,3);
  if(recentMonths.length<2)return'';
  var nextYm=addMonthsToYm(curYM2,1);
  var n=recentMonths.length;
  var fixedIncSum=0,varIncSum=0,fixedExpSum=0,varExpSum=0;
  recentMonths.forEach(function(ym){
    var s=getMonthSummary(ym);
    fixedIncSum+=s.incomeFixed;varIncSum+=s.incomeVar;
    getTxs(ym).forEach(function(t){
      if(t.type==='지출'&&!t.installmentId&&!isInvestLossTx(t)){
        if(isFixed(t))fixedExpSum+=Number(t.amount)||0;
        else varExpSum+=Number(t.amount)||0;
      }
    });
  });
  var avgFixedInc=fixedIncSum/n,avgVarInc=varIncSum/n,avgFixedExp=fixedExpSum/n,avgVarExp=varExpSum/n;
  var insDue=0,insRows=[];
  INSTALLMENTS.forEach(function(item){
    var st=getInsStatus(item,nextYm);
    if(!st.done&&!st.notStarted){insDue+=st.amount;insRows.push({name:item.name,amt:st.amount});}
  });
  var expectedIncome=avgFixedInc+avgVarInc;
  var expectedExpense=avgFixedExp+avgVarExp+insDue;
  var expectedBalance=expectedIncome-expectedExpense;
  var color=expectedBalance>=0?'var(--gn)':'var(--rd)';
  var html='<div class="card mb12"><div class="card-title">📅 '+nextYm+' 예상 수지 <span class="sub">· 최근 3개월 평균 기준 전망</span></div>'
    +'<div class="dtl-card" id="dtl-forecast" onclick="toggleDtl(\'dtl-forecast\')">'
    +'<div class="g3 mb8">'
    +'<div class="kpi"><div class="kl">예상 수입</div><div class="kv" style="font-size:16px;color:var(--gn)">'+f(Math.round(expectedIncome))+'</div><div class="kb" style="background:var(--gn)"></div></div>'
    +'<div class="kpi"><div class="kl">예상 지출(할부 포함)</div><div class="kv" style="font-size:16px;color:var(--rd)">'+f(Math.round(expectedExpense))+'</div><div class="kb" style="background:var(--rd)"></div></div>'
    +'<div class="kpi"><div class="kl">예상 순잉여</div><div class="kv" style="font-size:16px;color:'+color+'">'+(expectedBalance>=0?'+':'')+f(Math.round(expectedBalance))+'</div><div class="kb" style="background:'+color+'"></div></div>'
    +'</div>'
    +(expectedBalance<0?'<div style="font-size:11px;color:var(--rd);font-weight:700">⚠️ 이 페이스면 '+nextYm+'에 적자가 예상돼요. 변동지출을 좀 줄여볼 타이밍이에요.</div>':'<div style="font-size:11px;color:var(--mu)">이 페이스대로면 '+nextYm+'에 여유가 있을 것 같아요.</div>')
    +'<div class="dtl-hint">눌러서 계산 내역보기 ▾</div>'
    +'<div class="dtl-body">'
    +'<div class="summary-row"><span>평균 고정수입</span><span style="font-weight:700">'+ff(Math.round(avgFixedInc))+'</span></div>'
    +'<div class="summary-row"><span>평균 변동수입</span><span style="font-weight:700">'+ff(Math.round(avgVarInc))+'</span></div>'
    +'<div class="summary-row"><span>평균 고정지출</span><span style="font-weight:700;color:var(--rd)">'+ff(Math.round(avgFixedExp))+'</span></div>'
    +'<div class="summary-row"><span>평균 변동지출</span><span style="font-weight:700;color:var(--rd)">'+ff(Math.round(avgVarExp))+'</span></div>'
    +(insRows.length?insRows.map(function(x){return'<div class="summary-row"><span>💳 '+x.name+'(할부)</span><span style="font-weight:700;color:var(--rd)">'+ff(x.amt)+'</span></div>';}).join(''):'')
    +'<div style="font-size:11px;color:var(--mu);margin-top:6px">⚠️ 실제 통장 잔액이 아니라, 최근 3개월 흐름을 그대로 다음달에 적용했을 때의 "예상 잉여자금"이에요. 일시적 지출(경조사 등)은 반영 안 돼요.</div>'
    +'</div>'
    +'</div></div>';
  return html;
}

function renderAnomalyCard(curYM2){
  var res=detectSpendingAnomalies(curYM2);
  // 아직 끝나지 않은 달은 지출이 다 나가기 전이라 "평소보다 적게 쓴 항목"이 의미가 없다(월초엔 거의 모든 항목이 해당돼 오해를 줌).
  // 많이 쓴 항목은 이미 평소 수준을 넘었다는 뜻이라 진행 중에도 의미가 있어 그대로 보여준다.
  var monthInProgress=(curYM2===localToday().slice(0,7));
  if(monthInProgress)res.low=[];
  var dismissed=getDismissedAnomalies();
  res.high=res.high.filter(function(a){return dismissed.indexOf(curYM2+'|'+a.mid+'|'+a.sub)<0;});
  if(!res.high.length&&!res.low.length)return'';
  var html='<div class="card mb12" style="border:1px solid rgba(239,68,68,.3)">'
    +'<div class="card-title">🚨 이번달 지출 이상 신호 <span class="sub">· 최근 '+getAllMonths().filter(function(m){return m<curYM2;}).length+'개월 평균과 비교 · 클릭하면 내역이 보여요'+(monthInProgress?' · 월 진행 중이라 많이 쓴 항목만 표시':'')+'</span></div>';
  if(res.high.length){
    html+=res.high.map(function(a,idx){
      var rowId='anom-row-'+idx;
      return'<div class="anom-row" id="'+rowId+'" style="padding:8px 10px;background:rgba(239,68,68,.06);border-radius:8px;margin-bottom:6px;cursor:pointer" onclick="toggleAnomalyRow(\''+rowId+'\')">'
        +'<div class="anom-hd" style="display:flex;align-items:center;gap:10px">'
        +'<span class="anom-ic" style="font-size:16px">'+(CE[a.mid]||'⚠️')+'</span>'
        +'<span class="anom-nm" style="flex:1;font-size:12px;font-weight:700">'+a.mid+' &gt; '+a.sub+'</span>'
        +'<span class="anom-av" style="font-size:11px;color:var(--mu)">평소 '+ff(Math.round(a.avg))+'</span>'
        +'<span class="anom-cu" style="font-size:13px;font-weight:900;color:var(--rd)">'+ff(a.cur)+'</span>'
        +'<span class="bk br anom-pc" style="font-size:11px">+'+a.pct+'%</span>'
        +'<button class="btn bg2 bsm anom-x" style="padding:2px 6px;font-size:11px" title="이번달은 무시하기" onclick="dismissAnomaly(event,\''+curYM2+'\',\''+a.mid+'\',\''+a.sub+'\')">✕</button>'
        +'</div>'
        +'<div class="anom-detail">'+renderAnomalyDetailRows(curYM2,a.mid,a.sub)+'</div>'
        +'</div>';
    }).join('');
  }
  if(res.low.length){
    html+='<div style="font-size:11px;color:var(--mu);margin:8px 0 4px">💚 평소보다 적게 쓴 항목</div>'
      +res.low.map(function(a){
        return'<div class="anom-lo" style="display:flex;align-items:center;gap:10px;padding:6px 10px;background:rgba(16,185,129,.06);border-radius:8px;margin-bottom:4px">'
          +'<span style="font-size:14px">'+(CE[a.mid]||'💚')+'</span>'
          +'<span class="anom-nm" style="flex:1;font-size:12px">'+a.mid+' &gt; '+a.sub+'</span>'
          +'<span style="font-size:11px;color:var(--mu)">평소 '+ff(Math.round(a.avg))+'</span>'
          +'<span style="font-size:12px;font-weight:700;color:var(--gn)">'+ff(a.cur)+'</span>'
          +'</div>';
      }).join('');
  }
  html+='</div>';
  return html;
}

// ── 전체탭 집계 기간 선택 (이번달 / 연도별 / 전체 버튼) ──────────────────
var DASH_RANGE_KEY='gaegyebu_dash_range';
function getDashRange(){return readObjKey(DASH_RANGE_KEY);}
function setDashRangeMode(mode){var r=getDashRange();r.mode=mode;localStorage.setItem(DASH_RANGE_KEY,JSON.stringify(r));renderDash();}
function getDashRangeMode(){var r=getDashRange();return r.mode||('year:'+curYM.slice(0,4));}
// {start, end} 반환. start/end가 null이면 무제한.
function getDashRangeBounds(){
  var mode=getDashRangeMode();
  // 년/전체 필터는 상단에서 고른 월과 무관하게 "그 해 전체 / 전체 기간"을 본다.
  // (예전엔 상단 월까지만 잘라서, 상단이 6월이면 "2026년"을 골라도 1~6월 6개월 평균이 나오고,
  //  상단이 2025년이면 "2026년"을 골라도 "데이터 없음"이 나오는 문제가 있었음)
  if(mode==='all')return{start:null,end:null};
  if(mode==='month')return{start:curYM,end:curYM};
  if(mode.indexOf('year:')===0){
    var y=mode.slice(5);
    return{start:y+'-01',end:y+'-12'};
  }
  // 직접 설정 기간: "range:2026-04:2026-09"
  if(mode.indexOf('range:')===0){var rp=mode.split(':');return{start:rp[1]||null,end:rp[2]||null};}
  // 최근 N개월: 집계 가능한 마지막 달(상단 월과 실제 오늘 달 중 늦은 쪽)까지 N개월
  if(mode.indexOf('last:')===0){var ln=Math.max(1,Math.min(60,Number(mode.slice(5))||6));var le=dashMonthCap();return{start:addMonthsYM(le,-(ln-1)),end:le};}
  return{start:curYM.slice(0,4)+'-01',end:curYM.slice(0,4)+'-12'};
}
// 년/전체 필터에서 집계할 수 있는 마지막 달: 상단 월과 "실제 오늘 달" 중 늦은 쪽(아직 오지 않은 미래 달이 평균에 섞이지 않게).
function dashMonthCap(){
  var n=new Date();
  var real=n.getFullYear()+'-'+String(n.getMonth()+1).padStart(2,'0');
  return curYM>real?curYM:real;
}
function renderDashRangeBtns(){
  var wrap=document.getElementById('dashRangeBtns');
  if(!wrap)return;
  var mode=getDashRangeMode();
  var cap=dashMonthCap();
  var allM=getAllMonths().filter(function(m){return m<=cap;});
  var years=Array.from(new Set(allM.map(function(m){return m.slice(0,4);})));
  if(years.indexOf(curYM.slice(0,4))<0)years.push(curYM.slice(0,4));
  years.sort().reverse();
  var btns=[{key:'month',label:'이번달'},{key:'last:3',label:'최근 3개월'},{key:'last:6',label:'최근 6개월'},{key:'last:12',label:'최근 12개월'}]
    .concat(years.map(function(y){return{key:'year:'+y,label:y+'년'};}))
    .concat([{key:'all',label:'전체'},{key:'custom',label:'📅 직접 설정'}]);
  wrap.innerHTML='';
  var isRange=mode.indexOf('range:')===0;
  btns.forEach(function(b){
    var btn=document.createElement('button');
    var active=(b.key==='custom')?(isRange||window.__dashRangeOpen):(mode===b.key);
    btn.className='btn '+(active?'bp':'bg2')+' bsm';
    btn.style.cssText='padding:5px 12px;font-size:12px';
    btn.textContent=b.label;
    btn.onclick=function(){
      if(b.key==='custom'){window.__dashRangeOpen=!window.__dashRangeOpen;renderDashRangeBtns();}
      else{window.__dashRangeOpen=false;setDashRangeMode(b.key);}
    };
    wrap.appendChild(btn);
  });
  // 직접 설정 패널: 시작월 ~ 종료월 (Firefox 는 <input type="month"> 를 지원하지 않아서 select 로 만든다)
  var row=wrap.parentNode;
  var panel=document.getElementById('dashRangePanel');
  if(panel)panel.remove();
  if(!(isRange||window.__dashRangeOpen))return;
  var first=allM.length?allM[0]:cap;
  var opts=[];for(var m=first;m<=cap;m=addMonthsYM(m,1))opts.push(m);
  var cur=getDashRange(),bd=getDashRangeBounds();
  var defEnd=isRange&&bd.end?bd.end:(cur.ce||cap);
  var defStart=isRange&&bd.start?bd.start:(cur.cs||addMonthsYM(cap,-5));
  if(opts.indexOf(defStart)<0)defStart=opts[0];
  if(opts.indexOf(defEnd)<0)defEnd=opts[opts.length-1];
  function sel(id,val){return'<select id="'+id+'" class="md-input" style="width:auto;min-height:32px;padding:4px 8px;font-size:12px">'+opts.map(function(o){return'<option value="'+o+'"'+(o===val?' selected':'')+'>'+o.slice(0,4)+'년 '+parseInt(o.slice(5))+'월</option>';}).join('')+'</select>';}
  panel=document.createElement('div');
  panel.id='dashRangePanel';
  panel.style.cssText='flex:1 1 100%;display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding-top:8px;margin-top:4px;border-top:1px dashed var(--bd)';
  panel.innerHTML='<span style="font-size:12px;font-weight:700;color:var(--mu2)">시작</span>'+sel('dr-start',defStart)+'<span style="font-size:12px;color:var(--mu2)">~ 종료</span>'+sel('dr-end',defEnd)
    +'<button class="btn bp bsm" style="padding:5px 14px;font-size:12px" onclick="applyDashCustomRange()">적용</button>'
    +'<span style="font-size:11px;color:var(--mu)">선택한 두 달을 포함해 그 사이 누적으로 보여줘요</span>';
  row.appendChild(panel);
}
function applyDashCustomRange(){
  var s=document.getElementById('dr-start'),e=document.getElementById('dr-end');
  if(!s||!e)return;
  var a=s.value,b=e.value;
  if(a>b){var t=a;a=b;b=t;}  // 시작이 종료보다 늦으면 자동으로 바꿔준다
  var r=getDashRange();r.cs=a;r.ce=b;localStorage.setItem(DASH_RANGE_KEY,JSON.stringify(r));
  window.__dashRangeOpen=true;
  setDashRangeMode('range:'+a+':'+b);
}
// 기간 누적 하이라이트(2개월 이상): ① 지출 하이라이트(최다·최소 달) ② 저축 하이라이트(최고·최소 달: 저축률 % + 금액) ③ 누적 지출 TOP 3
function renderDashHighlightsHtml(months){
  var meta=dashPeriodMeta(months);
  if(meta.isMonth||months.length<2)return'';
  var curMonth=localToday().slice(0,7);
  var sums=months.map(function(ym){var s=getMonthSummary(ym);return{ym:ym,income:s.income,expense:s.expense,net:s.income-s.expense,byMid:s.byMid||{}};});
  // 아직 끝나지 않은 달은 일부만 쌓여 있어서 최다/최소/저축률 비교에서 뺀다(누적 합계에는 포함)
  var excluded=sums.some(function(x){return x.ym>=curMonth;});
  var fullExp=sums.filter(function(x){return x.ym<curMonth&&x.expense>0;});
  var fullSav=sums.filter(function(x){return x.ym<curMonth&&x.income>0;});
  function mlabel(ym){return ym.slice(2).replace('-','/');}
  function pctTxt(v){return(v>0?'+':v<0?'−':'')+Math.abs(v).toFixed(1)+'%';}
  var note=excluded?'진행 중인 달은 비교에서 제외':'';
  // ① 지출 하이라이트
  var expCard='';
  if(fullExp.length>=2){
    var mx=fullExp.reduce(function(a,x){return x.expense>a.expense?x:a;},fullExp[0]);
    var mn=fullExp.reduce(function(a,x){return x.expense<a.expense?x:a;},fullExp[0]);
    var avg=fullExp.reduce(function(s,x){return s+x.expense;},0)/fullExp.length;
    function expRow(k,badge,col,bg,x,widthBase){
      var dv=(x.expense/avg-1)*100;
      return'<div class="hl-row" data-k="'+k+'" data-ym="'+x.ym+'" data-v="'+x.expense+'"><div class="hl-badge" style="background:'+bg+';color:'+col+'">'+badge+'</div><div class="hl-main">'
        +'<div class="hl-line"><span class="hl-m">'+mlabel(x.ym)+'</span><span class="hl-amt" style="color:'+col+'">'+f(x.expense)+'</span></div>'
        +'<div class="hl-meter"><i style="width:'+Math.round(x.expense/widthBase*100)+'%;background:'+col+'"></i></div>'
        +'<div class="hl-sub">평균보다 <b style="color:'+col+'">'+pctTxt(dv)+'</b> · '+ff(x.expense)+'</div></div></div>';
    }
    expCard='<div class="hl-card" data-k="exp" style="--ac:var(--rd)"><div class="hl-card-h"><span>💸 지출 하이라이트</span><span class="s">'+note+'</span></div>'
      +expRow('exp-max','▲ 최다','var(--rd)','rgba(197,48,48,.12)',mx,mx.expense)
      +expRow('exp-min','▼ 최소','var(--gn)','rgba(39,103,73,.13)',mn,mx.expense)
      +'</div>';
  }else{
    expCard='<div class="hl-card" data-k="exp" style="--ac:var(--bd2)"><div class="hl-card-h"><span>💸 지출 하이라이트</span></div><div class="hl-empty">완료된 달이 2개월 이상이어야 최다·최소 달을 비교해요</div></div>';
  }
  // ② 저축 하이라이트: 저축률(%)과 순저축 금액(수입−지출)을 함께
  var savCard='';
  if(fullSav.length>=2){
    function rate(x){return(x.income-x.expense)/x.income*100;}
    var bst=fullSav.reduce(function(a,x){return rate(x)>rate(a)?x:a;},fullSav[0]);
    var wst=fullSav.reduce(function(a,x){return rate(x)<rate(a)?x:a;},fullSav[0]);
    function savRow(k,badge,x){
      var r=rate(x),col=r>=0?'var(--gn)':'var(--rd)',bg=r>=0?'rgba(39,103,73,.13)':'rgba(197,48,48,.12)';
      return'<div class="hl-row" data-k="'+k+'" data-ym="'+x.ym+'" data-rate="'+(Math.round(r*10)/10)+'" data-v="'+x.net+'"><div class="hl-badge" style="background:'+bg+';color:'+col+'">'+badge+'</div><div class="hl-main">'
        +'<div class="hl-line"><span class="hl-m">'+mlabel(x.ym)+'</span><span class="hl-amt" style="color:'+col+'">'+pctTxt(r)+'</span><span class="hl-net" style="color:'+col+'">'+(x.net>=0?'+':'−')+f(Math.abs(x.net))+'</span></div>'
        +'<div class="hl-meter"><i style="width:'+Math.min(100,Math.round(Math.abs(r)))+'%;background:'+col+'"></i></div>'
        +'<div class="hl-sub">수입 '+f(x.income)+' − 지출 '+f(x.expense)+' = '+(x.net>=0?'+':'−')+ff(Math.abs(x.net))+(Math.abs(r)>100?' <span class="hl-warn">· 수입이 적어 비율이 크게 나왔어요</span>':'')+'</div></div></div>';
    }
    savCard='<div class="hl-card" data-k="sav" style="--ac:var(--bl)"><div class="hl-card-h"><span>🏦 저축 하이라이트</span><span class="s">저축률 · 순저축</span></div>'
      +savRow('sav-max','▲ 최고',bst)+savRow('sav-min','▼ 최소',wst)
      +'</div>';
  }else{
    savCard='<div class="hl-card" data-k="sav" style="--ac:var(--bd2)"><div class="hl-card-h"><span>🏦 저축 하이라이트</span></div><div class="hl-empty">수입이 있는 완료된 달이 2개월 이상이어야 비교해요</div></div>';
  }
  // ③ 누적 지출 TOP 3 카테고리
  var cat={};sums.forEach(function(x){Object.keys(x.byMid).forEach(function(k){cat[k]=(cat[k]||0)+(Number(x.byMid[k])||0);});});
  var catTot=Object.keys(cat).reduce(function(a,k){return a+cat[k];},0);
  var top=Object.keys(cat).map(function(k){return{k:k,v:cat[k]};}).sort(function(a,b){return b.v-a.v;}).slice(0,3);
  var topMax=top.length?top[0].v:1,medals=['🥇','🥈','🥉'];
  var topCard='<div class="hl-card" data-k="top" style="--ac:var(--pu)"><div class="hl-card-h"><span>🏁 누적 지출 TOP 3</span><span class="s">카테고리</span></div>'
    +(top.length?top.map(function(t,i){
      return'<div class="hl-t-row" data-k="'+escCatHtml(t.k)+'" data-v="'+t.v+'"><div class="hl-line"><span class="hl-medal">'+medals[i]+'</span><span class="hl-tk">'+(CE[t.k]||'')+' '+escCatHtml(t.k)+'</span><span class="hl-amt">'+f(t.v)+'</span><span class="hl-p">'+(catTot>0?Math.round(t.v/catTot*100)+'%':'')+'</span></div>'
        +'<div class="hl-meter"><i style="width:'+Math.round(t.v/topMax*100)+'%;background:var(--pu)"></i></div></div>';}).join(''):'<div class="hl-empty">지출 데이터가 없어요</div>')
    +'</div>';
  return'<div class="sec-sub-t">🏁 기간 누적 하이라이트 <span class="sub">· '+months[0]+' ~ '+months[months.length-1]+' ('+months.length+'개월)</span></div><div class="hl-cards">'+expCard+savCard+topCard+'</div>';
}
// 전체 탭 "스냅샷"/"수입 구조" 카드의 문구를 집계 기간(이번달/연도/전체)에 맞춰 만든다.
// (예전엔 기간과 상관없이 "누적 수입" + "이번달 이전 누적 기준"이라고 써서, '이번달'을 고르면 1개월치만 보이는데도
//  누적 수치가 사라진 것처럼 보이는 혼란이 있었다.)
function dashPeriodMeta(months){
  var mode=getDashRangeMode();
  var n=months.length;
  function fmt(ym){return ym.slice(0,4)+'년 '+parseInt(ym.slice(5,7))+'월';}
  var first=n?months[0]:curYM,last=n?months[n-1]:curYM;
  var now=new Date();
  var realYm=now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0');
  var meta={isMonth:mode==='month',word:'누적',title:'',text:'',progress:''};
  if(mode==='month'){
    var mw=(curYM===realYm)?'이번달':parseInt(curYM.slice(5,7))+'월';
    meta.word=mw;meta.title='💰 '+mw+' 현황';meta.text=fmt(curYM)+' 한 달 기준';
  }else if(mode.indexOf('last:')===0){
    meta.title='💰 최근 '+mode.slice(5)+'개월 요약';meta.text='최근 '+mode.slice(5)+'개월 누적 · '+fmt(first)+' ~ '+fmt(last)+' ('+n+'개월)';
  }else if(mode.indexOf('range:')===0){
    meta.title='💰 선택 기간 요약';meta.text='선택 기간 누적 · '+fmt(first)+' ~ '+fmt(last)+' ('+n+'개월)';
  }else if(mode==='all'){
    meta.title='💰 전체 기간 요약';meta.text='전체 기간 누적 · '+fmt(first)+' ~ '+fmt(last)+' ('+n+'개월)';
  }else{
    var y=mode.indexOf('year:')===0?mode.slice(5):curYM.slice(0,4);
    meta.title='💰 '+y+'년 요약';meta.text=y+'년 누적 · '+parseInt(first.slice(5,7))+'월 ~ '+parseInt(last.slice(5,7))+'월 ('+n+'개월)';
  }
  if(last===realYm){
    var dim=new Date(now.getFullYear(),now.getMonth()+1,0).getDate();
    meta.progress='이번달은 '+(now.getMonth()+1)+'/'+now.getDate()+'까지의 내역 · 월 '+Math.round(now.getDate()/dim*100)+'% 경과';
  }
  return meta;
}
function renderDashSnapshotHtml(c){
  var m=dashPeriodMeta(c.months),w=m.word;
  var ytd=null;
  if(m.isMonth){
    // 이번달만 볼 때도 "올해 누적"을 보조 줄로 같이 보여준다.
    var yms=getAllMonths().filter(function(x){return x<=curYM&&x.slice(0,4)===curYM.slice(0,4);});
    var yi=0,ye=0;yms.forEach(function(x){var s=getMonthSummary(x);yi+=s.income;ye+=s.expense;});
    ytd={income:yi,expense:ye,sv:yi-ye,sr:yi>0?((yi-ye)/yi*100).toFixed(1):'0'};
  }
  function kpi(label,val,cls,sub,color){return'<div class="kpi"><div class="kl">'+label+'</div><div class="kv '+cls+'">'+val+'</div><div class="ks">'+sub+'</div><div class="kb" style="background:'+color+'"></div></div>';}
  return'<div class="sec-divider">'+m.title+'</div>'
    +'<div class="dash-range-note">📅 '+m.text+(m.progress?'<span class="prog">'+m.progress+'</span>':'')+'</div>'
    +'<div class="g5 mb12">'
    +kpi(w+' 수입',f(c.tot.income),'tg',m.isMonth?'올해 누적 '+f(ytd.income):'월평균 '+f(c.ai),'var(--gn)')
    +kpi(w+' 지출',f(c.tot.expense),'trd',m.isMonth?'올해 누적 '+f(ytd.expense):'월평균 '+f(c.ae),'var(--rd)')
    +kpi(w+' 순저축',f(c.sv),'tb',m.isMonth?'올해 누적 '+f(ytd.sv):'수입-지출','var(--bl)')
    +kpi(m.isMonth?w+' 저축률':'평균 저축률',c.sr+'%','ty',m.isMonth?'올해 평균 '+ytd.sr+'%':c.months.length+'개월','var(--yw)')
    +kpi('현재 순자산',f(c.latestNW),'tpu','최신 자산 기준','var(--pu)')
    +'</div>';
}
function renderDashIncomeStructHtml(c){
  // 수입 구조 카드: 고정수입(근로) / 변동수입 두 칸만 크게 두고, 월평균·비중은 총액 옆 한 줄로 붙이고,
  // 각 칸 안에 실제 수입 항목(레드윗 급여, AZ 급여, 투자수입 …)별 금액을 보여준다.
  // (예전엔 누적 고정/변동/비중/평균 고정/평균 변동 5칸이 따로 있어서, 숫자는 많은데 "무슨 수입이 얼마인지"는 안 보였다)
  var m=dashPeriodMeta(c.months),w=m.word,n=c.months.length;
  // ① 선택 기간의 수입을 소분류별로 합산 (분류 기준은 getMonthSummary와 같다: FIXED_INCOME_SUBS만 고정, 나머지는 변동)
  var amt={};
  c.months.forEach(function(ym){getTxs(ym).forEach(function(t){if(isIncomeLike(t)){var k=incomeSubOf(t);amt[k]=(amt[k]||0)+incomeAmt(t);}});});
  // ② 비교 기준(평균): 년/전체 = 그 기간 월평균, 이번달 = 지난 3개월 평균(이번달 급여가 아직 안 들어왔는지 비교할 수 있게)
  var avg={},avgLabel,base;
  if(m.isMonth){
    var prev=getAllMonths().filter(function(x){return x<curYM;}).slice(-3);
    prev.forEach(function(ym){getTxs(ym).forEach(function(t){if(isIncomeLike(t)){var k=incomeSubOf(t);avg[k]=(avg[k]||0)+incomeAmt(t);}});});
    base=prev.length;avgLabel=base?'지난 '+base+'개월 평균':'';
    Object.keys(avg).forEach(function(k){avg[k]=Math.round(avg[k]/base);});
  }else{
    base=n;avgLabel='월평균';
    Object.keys(amt).forEach(function(k){avg[k]=n?Math.round(amt[k]/n):0;});
  }
  var totalInc=c.totIncomeFixed+c.totIncomeVar;
  var fixedSubs=FIXED_INCOME_SUBS.slice();
  var varSubs=Object.keys(Object.assign({},amt,avg)).filter(function(k){return fixedSubs.indexOf(k)<0&&((amt[k]||0)>0||(avg[k]||0)>0);})
    .sort(function(x,y){return((amt[y]||0)-(amt[x]||0))||((avg[y]||0)-(avg[x]||0));});
  // 막대 길이는 두 칸 전체에서 가장 큰 항목을 100%로 맞춘다(고정/변동 항목끼리 크기를 같은 기준으로 비교). 퍼센트 숫자는 전체 수입 대비 실제 비중.
  var maxAmt=0;fixedSubs.concat(varSubs).forEach(function(k){if((amt[k]||0)>maxAmt)maxAmt=amt[k]||0;});
  function share(v){return totalInc>0?Math.round(v/totalInc*100):0;}
  function row(sub,color){
    var v=amt[sub]||0,av=avg[sub]||0;
    var bw=maxAmt>0?Math.max(v>0?3:0,Math.round(v/maxAmt*100)):0;
    return'<div class="inc-row" data-sub="'+escCatHtml(sub)+'" data-amt="'+v+'">'
      +'<span class="inc-n">'+(SUB_ICON[sub]||'')+' '+escCatHtml(sub)+'</span>'
      +'<span class="inc-bar"><i style="width:'+bw+'%;background:'+color+'"></i></span>'
      +'<span class="inc-a'+(v>0?'':' zero')+'">'+f(v)+'</span>'
      +'<span class="inc-p">'+(v>0?share(v)+'%':'')+'</span>'
      +'<span class="inc-avg">'+(avgLabel&&av>0?avgLabel+' '+f(av):'')+'</span></div>';
  }
  function box(cls,color,label,total,subs,groupAvg,pct,empty){
    return'<div class="inc-box '+cls+'" style="--ac:'+color+'">'
      +'<div class="inc-lab">'+label+'</div>'
      +'<div class="inc-head"><span class="inc-big">'+f(total)+'</span>'
        +'<span class="inc-meta">'+(avgLabel&&groupAvg!==null?avgLabel+' <b>'+f(groupAvg)+'</b> · ':'')+'비중 <b>'+pct+'</b></span></div>'
      +'<div class="inc-rows">'+(subs.length?subs.map(function(s){return row(s,color);}).join(''):'<div class="inc-empty">'+empty+'</div>')+'</div></div>';
  }
  function sumAvg(subs){var s=0;subs.forEach(function(k){s+=avg[k]||0;});return base?s:null;}
  var fPct=totalInc>0?share(c.totIncomeFixed):0,vPct=totalInc>0?100-fPct:0;
  var splitHtml=totalInc>0
    ?'<div class="inc-split"><div style="width:'+fPct+'%;background:#3b82f6">'+(fPct>=12?'고정 '+fPct+'%':'')+'</div><div style="width:'+vPct+'%;background:#f59e0b">'+(vPct>=12?'변동 '+vPct+'%':'')+'</div></div>'
    :'<div class="inc-split empty">'+w+' 수입이 아직 없어요</div>';
  return'<div class="card mb12"><div class="card-title">💰 수입 구조: 고정수입(근로) vs 변동수입(사업/투자)</div>'
    +splitHtml
    +'<div class="inc-grid">'
    +box('inc-fixed','#3b82f6',w+' 고정수입(근로)',c.totIncomeFixed,fixedSubs,sumAvg(fixedSubs),totalInc>0?fPct+'%':'-','고정수입 내역이 없어요')
    +box('inc-var','#f59e0b',w+' 변동수입(사업/투자)',c.totIncomeVar,varSubs,sumAvg(varSubs),totalInc>0?vPct+'%':'-','변동수입 내역이 없어요')
    +'</div></div>';
}
// ── 추이 그래프 공용 ──────────────────────────────────────────────────
// 카드 HTML을 만들 때 canvas id 와 "그리는 함수"를 큐에 넣어두고, 화면에 붙은 뒤(타이머) 한꺼번에 그린다.
var __chartQueue=[];
window.__chartData=window.__chartData||{};
function queueChart(id,build){__chartQueue.push({id:id,build:build});runChartQueue();}
var __cqTimer=null;
function runChartQueue(){
  clearTimeout(__cqTimer);
  __cqTimer=setTimeout(function(){
    var q=__chartQueue;__chartQueue=[];
    q.forEach(function(it){
      var cv=document.getElementById(it.id);
      if(!cv||typeof Chart==='undefined')return;
      try{it.build(cv);}catch(e){console.error('[가계부] 차트 오류',it.id,e);}
    });
  },110);
}
function chartCard(title,sub,id,height,note,cls){
  return'<div class="card '+(cls||'')+'"><div class="card-title">'+title+(sub?' <span class="sub">· '+sub+'</span>':'')+'</div>'
    +'<div style="position:relative;height:'+(height||210)+'px"><canvas id="'+id+'"></canvas></div>'
    +(note?'<div class="chart-note">'+note+'</div>':'')+'</div>';
}
var TR_COLORS=['#5b7fd6','#e08b6d','#58a98f','#e3b75a','#9a7bc4','#a0aec0','#d9778f','#4aa3b5'];
var TR_FIXED={'할부 잔액':'#4aa3b5','신용카드 미결제(옛 기록)':'#8a6d3b'};
function trColor(name,i){
  if(TR_FIXED[name])return TR_FIXED[name];
  var pal=TR_COLORS.filter(function(x){return Object.keys(TR_FIXED).every(function(k){return TR_FIXED[k]!==x;});});
  return pal[i%pal.length];
}
function trScales(stacked,pct){
  var tick={color:'#486ca1',font:{size:11}};
  return{
    y:{stacked:!!stacked,ticks:Object.assign({},tick,{callback:function(v){return pct?v+'%':f(v);}}),grid:{color:function(c){return(c.tick&&c.tick.value===0)?'#486ca1':'rgba(0,0,0,.06)';}}},
    x:{stacked:!!stacked,ticks:tick,grid:{display:false}}
  };
}
function mLabel(ym){return ym.slice(2).replace('-','/');}
// 추이 그래프에 쓸 달: 선택한 기간이 3개월 이상이면 그 기간, 아니면(이번달 등) 최근 12개월
function trendMonths(months){
  if(months.length>=3)return{list:months,fromRange:true};
  var cap=dashMonthCap();
  return{list:getAllMonths().filter(function(m){return m<=cap;}).slice(-12),fromRange:false};
}
// ① 전체 탭: 저축률 / 지출 성격 / 결제수단 추이 (3장)
function renderDashTrendCharts(months){
  var tm=trendMonths(months),list=tm.list;
  if(list.length<2)return'';
  var curMonth=localToday().slice(0,7),stamp=Date.now();
  var labels=list.map(mLabel),idx={};list.forEach(function(m,i){idx[m]=i;});
  var summ=list.map(function(ym){var s=getMonthSummary(ym);return{ym:ym,income:s.income,expense:s.expense};});
  var subRange=tm.fromRange?'선택 기간 '+list.length+'개월':'최근 '+list.length+'개월';
  // 저축률 (아직 끝나지 않은 달과 수입이 없는 달은 비워둔다)
  var rates=summ.map(function(x){return(x.ym<curMonth&&x.income>0)?Math.round((x.income-x.expense)/x.income*1000)/10:null;});
  var valid=rates.filter(function(v){return v!==null;});
  // 평균은 "월별 비율의 평균"이 아니라 합계 기준((수입합−지출합)÷수입합) - 전체 탭 KPI의 '평균 저축률'과 같은 방식이고, 수입이 거의 없는 달의 극단값에 흔들리지 않는다.
  function wRate(items){var inc=0,net=0;items.forEach(function(x){inc+=x.income;net+=x.income-x.expense;});return inc>0?Math.round(net/inc*1000)/10:null;}
  var fullItems=summ.filter(function(x){return x.ym<curMonth&&x.income>0;});
  var avgRate=wRate(fullItems);
  var hf=Math.floor(fullItems.length/2),earlyR=wRate(fullItems.slice(0,fullItems.length-hf)),recentR=wRate(fullItems.slice(-Math.max(1,hf)));
  var rateNote=fullItems.length>=2?'기간 평균 <b>'+avgRate+'%</b> (합계 기준) · 최근 절반 '+recentR+'% / 앞 절반 '+earlyR+'% · 진행 중인 달 제외':'비교할 완료된 달이 부족해요';
  // 수입이 아주 적은 달은 저축률이 -700% 처럼 튀어서 축이 납작해지므로, 축 범위를 데이터에 맞추고(최대 ±100%) 벗어난 점은 가장자리에 삼각형으로 표시한다.
  var inRange=valid.filter(function(v){return Math.abs(v)<=100;});
  var lo=Math.min.apply(null,inRange.concat([0])),hi=Math.max.apply(null,inRange.concat([0]));
  var yMin=Math.max(-100,Math.floor((lo-10)/10)*10),yMax=Math.min(100,Math.ceil((hi+10)/10)*10);
  var shown=rates.map(function(v){return v===null?null:Math.max(yMin,Math.min(yMax,v));});
  var isOut=rates.map(function(v){return v!==null&&(v<yMin||v>yMax);});
  window.__chartData.rate={labels:labels,values:rates,avg:avgRate,yMin:yMin,yMax:yMax,outliers:isOut};
  var idRate='trRate_'+stamp;
  queueChart(idRate,function(cv){
    var ds=[{label:'저축률',data:shown,borderColor:'#5b7fd6',backgroundColor:'rgba(91,127,214,.12)',fill:true,tension:.25,borderWidth:2.5,spanGaps:true,
      pointStyle:isOut.map(function(o){return o?'triangle':'circle';}),pointRadius:isOut.map(function(o){return o?7:3;}),pointBackgroundColor:isOut.map(function(o){return o?'#e08b6d':'#5b7fd6';})}];
    if(avgRate!==null)ds.push({label:'기간 평균',data:labels.map(function(){return Math.max(yMin,Math.min(yMax,avgRate));}),borderColor:'#e3b75a',borderDash:[6,4],borderWidth:1.5,pointRadius:0,fill:false});
    var sc=trScales(false,true);sc.y.min=yMin;sc.y.max=yMax;
    new Chart(cv,{type:'line',data:{labels:labels,datasets:ds},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:true,position:'bottom',labels:{boxWidth:10,font:{size:11}}},tooltip:{callbacks:{label:function(c){
      if(c.datasetIndex===1)return '기간 평균: '+avgRate+'%';
      var real=rates[c.dataIndex];return '저축률: '+real+'%'+(isOut[c.dataIndex]?' (범위를 벗어나 가장자리에 표시)':'');}}}},scales:sc}});
  });
  // 지출 성격(소비/투자/낭비) - 투자손실은 지출 성격 분석에서 제외(지출 통계와 같은 기준)
  var EV=['소비','투자','낭비','저축','기타'],evBy=EV.map(function(){return list.map(function(){return 0;});});
  var payTot={},payBy={};
  getTxs().forEach(function(t){
    if(t.type!=='지출'||isInvestLossTx(t))return;
    var i=idx[(t.date||'').slice(0,7)];if(i===undefined)return;
    var amt=Number(t.amount)||0;
    var ek=(t.eval==='소비'||t.eval==='투자'||t.eval==='낭비'||t.eval==='저축')?t.eval:'기타';
    evBy[EV.indexOf(ek)][i]+=amt;
    var pk=t.payment||'미지정';payTot[pk]=(payTot[pk]||0)+amt;
    (payBy[pk]=payBy[pk]||list.map(function(){return 0;}))[i]+=amt;
  });
  var wasteSum=0,allSum=0;list.forEach(function(m,i){if(m>=curMonth)return;var tot=evBy.reduce(function(s,a){return s+a[i];},0);wasteSum+=evBy[2][i];allSum+=tot;});
  var lastFull=-1;list.forEach(function(m,i){if(m<curMonth)lastFull=i;});
  var lastTot=lastFull>=0?evBy.reduce(function(s,a){return s+a[lastFull];},0):0;
  var evNote=allSum>0?'낭비 비중 평균 <b>'+Math.round(wasteSum/allSum*100)+'%</b>'+(lastFull>=0&&lastTot>0?' · 최근 완료한 달('+mLabel(list[lastFull])+') '+Math.round(evBy[2][lastFull]/lastTot*100)+'%':'')+' · 진행 중인 달 제외':'지출 데이터가 없어요';
  window.__chartData.eval={labels:labels,cats:EV,series:evBy};
  var idEv='trEval_'+stamp,evColors={소비:'#5b7fd6',투자:'#58a98f',낭비:'#e08b6d',저축:'#8b7fd6',기타:'#a0aec0'};
  queueChart(idEv,function(cv){
    new Chart(cv,{type:'bar',data:{labels:labels,datasets:EV.map(function(k,i){return{label:k,data:evBy[i],backgroundColor:evColors[k],borderRadius:2};})},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'bottom',labels:{boxWidth:10,font:{size:11}}},tooltip:{callbacks:{label:function(c){return c.dataset.label+': '+ff(c.raw);}}}},scales:trScales(true,false)}});
  });
  // 결제수단: 합계 상위 5개 + 나머지는 "기타"
  var payNames=Object.keys(payTot).sort(function(a,b){return payTot[b]-payTot[a];});
  var top=payNames.slice(0,5),rest=payNames.slice(5);
  var paySeries=top.map(function(k){return{name:k,vals:payBy[k]};});
  if(rest.length)paySeries.push({name:'기타',vals:list.map(function(m,i){return rest.reduce(function(s,k){return s+payBy[k][i];},0);})});
  var payGrand=payNames.reduce(function(s,k){return s+payTot[k];},0);
  var cashShare=payGrand>0?Math.round((payTot['현금']||0)/payGrand*100):0;
  var payNote=payGrand>0?'1위 <b>'+escCatHtml(top[0])+'</b> '+Math.round(payTot[top[0]]/payGrand*100)+'% · 현금 '+cashShare+'% · 카드 등 '+(100-cashShare)+'%':'지출 데이터가 없어요';
  window.__chartData.pay={labels:labels,series:paySeries};
  var idPay='trPay_'+stamp;
  queueChart(idPay,function(cv){
    new Chart(cv,{type:'bar',data:{labels:labels,datasets:paySeries.map(function(s,i){return{label:s.name,data:s.vals,backgroundColor:TR_COLORS[i%TR_COLORS.length],borderRadius:2};})},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'bottom',labels:{boxWidth:10,font:{size:11}}},tooltip:{callbacks:{label:function(c){return c.dataset.label+': '+ff(c.raw);}}}},scales:trScales(true,false)}});
  });
  return'<div class="trend-grid">'
    +chartCard('📉 월별 저축률 추이',subRange,idRate,210,rateNote)
    +chartCard('🧮 지출 성격 추이',subRange,idEv,210,evNote)
    +chartCard('💳 결제수단별 지출 추이',subRange,idPay,210,payNote)
    +'</div>';
}
// ② 예산 탭: 최근 12개월 예산 대비 실적 + 수입(지출을 수입이 감당했는지)
function renderBudTrendHtml(ym){
  var all=getAllMonths().filter(function(m){return m<=ym;}).slice(-12);
  if(all.length<2)return'';
  var curMonth=localToday().slice(0,7);
  var rows=all.map(function(m){var s0=getMonthSummary(m);return{ym:m,actual:s0.expense,income:s0.income,budget:getEffectiveBudget(m,'지출').total};});
  var done=rows.filter(function(r){return r.budget>0&&r.ym<curMonth;});
  var ok=done.filter(function(r){return r.actual<=r.budget;}).length;
  var avgUse=done.length?Math.round(done.reduce(function(s,r){return s+r.actual/r.budget;},0)/done.length*100):null;
  var fullM=rows.filter(function(r){return r.ym<curMonth&&(r.income>0||r.actual>0);});
  var cover=fullM.filter(function(r){return r.income>=r.actual;}).length;
  var note=(done.length?'예산을 지킨 달 <b>'+ok+' / '+done.length+'개월</b> · 평균 사용률 '+avgUse+'%':'예산이 설정된 지난 달이 아직 없어요')
    +(fullM.length?' · 수입이 지출 이상이었던 달 <b>'+cover+' / '+fullM.length+'개월</b>':'')+' · 진행 중인 달 제외';
  window.__chartData.budTrend={labels:rows.map(function(r){return mLabel(r.ym);}),actual:rows.map(function(r){return r.actual;}),budget:rows.map(function(r){return r.budget;}),income:rows.map(function(r){return r.income;})};
  var id='budTr_'+Date.now();
  queueChart(id,function(cv){
    new Chart(cv,{type:'bar',data:{labels:rows.map(function(r){return mLabel(r.ym);}),datasets:[
      {type:'bar',label:'지출 실적',data:rows.map(function(r){return r.actual;}),backgroundColor:rows.map(function(r){return(r.budget>0&&r.actual>r.budget)?'#e08b6d':'#5b7fd6';}),borderRadius:3,order:3},
      {type:'line',label:'지출 예산',data:rows.map(function(r){return r.budget>0?r.budget:null;}),borderColor:'#9a7bc4',borderWidth:2,borderDash:[6,4],pointRadius:3,fill:false,spanGaps:false,order:2},
      {type:'line',label:'수입',data:rows.map(function(r){return r.income;}),borderColor:'#276749',backgroundColor:'#276749',borderWidth:2.5,pointRadius:3,fill:false,tension:.2,order:1}
    ]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'bottom',labels:{boxWidth:10,font:{size:11}}},tooltip:{callbacks:{label:function(c){return c.dataset.label+': '+ff(c.raw);}}}},scales:trScales(false,false)}});
  });
  return chartCard('📊 예산 대비 실적','최근 '+rows.length+'개월 · 빨간 막대 = 예산 초과 · 초록 선 = 수입',id,230,note,'mb12');
}
// ③ 월별 탭: 일별 누적 수입·지출(이 달) + 지난달 지출 곡선 + 예산. 수입선과 지출선 사이는 흑자(초록)/적자(빨강) 영역으로 칠한다.
function renderMonCumulative(ym){
  var host=document.getElementById('d-mon-cum');if(!host)return;
  var today=localToday(),curMonth=today.slice(0,7);
  if(ym>curMonth){host.innerHTML='';return;}
  var dim=new Date(Number(ym.slice(0,4)),Number(ym.slice(5,7)),0).getDate();
  var prevYM=addMonthsYM(ym,-1),dimP=new Date(Number(prevYM.slice(0,4)),Number(prevYM.slice(5,7)),0).getDate();
  function cum(m,days,kind){
    var arr=[];for(var i=0;i<days;i++)arr.push(0);
    getTxs(m).forEach(function(t){
      if(kind==='지출'){if(t.type!=='지출'||isInvestLossTx(t))return;}
      else if(!isIncomeLike(t))return; // 누적 수입도 순투자수입 규칙(투자손실은 수입의 마이너스)
      var d=Number((t.date||'').slice(8,10));if(d>=1&&d<=days)arr[d-1]+=(kind==='지출'?(Number(t.amount)||0):incomeAmt(t));
    });
    for(var k=1;k<days;k++)arr[k]+=arr[k-1];
    return arr;
  }
  var cur=cum(ym,dim,'지출'),inc=cum(ym,dim,'수입'),prev=cum(prevYM,dimP,'지출');
  if(!cur[dim-1]&&!inc[dim-1]&&!prev[dimP-1]){host.innerHTML='';return;}
  var upTo=(ym===curMonth)?Number(today.slice(8,10)):dim;
  var curData=cur.map(function(v,i){return i<upTo?v:null;}),incData=inc.map(function(v,i){return i<upTo?v:null;});
  var budget=getEffectiveBudget(ym,'지출').total;
  var days=[];for(var d=1;d<=dim;d++)days.push(d);
  var cmpDay=Math.min(upTo,dimP);
  var diff=cur[upTo-1]-prev[cmpDay-1];
  var net=inc[upTo-1]-cur[upTo-1];
  var chips='<div class="cum-chips">'
    +'<span class="cum-chip" data-k="inc" style="color:var(--gn)">💰 누적 수입 <b>'+ff(inc[upTo-1])+'</b></span>'
    +'<span class="cum-chip" data-k="exp" style="color:var(--bl)">💸 누적 지출 <b>'+ff(cur[upTo-1])+'</b></span>'
    +'<span class="cum-chip" data-k="net" style="color:'+(net>=0?'var(--gn)':'var(--rd)')+'">'+(net>=0?'🟢 흑자':'🔴 적자')+' <b>'+(net>=0?'+':'−')+ff(Math.abs(net))+'</b></span></div>';
  var note=chips+(ym===curMonth?'<b>'+upTo+'일</b> 기준':'<b>월 전체</b>')+' 지난달 같은 날보다 <b style="color:'+(diff>0?'var(--rd)':'var(--gn)')+'">'+(diff>0?'+':'−')+ff(Math.abs(diff))+'</b> '+(diff>0?'더 썼어요':'덜 썼어요')+' (이번 '+ff(cur[upTo-1])+' / 지난달 '+ff(prev[cmpDay-1])+')'+(budget>0?' · 예산 '+ff(budget):'');
  window.__chartData.cum={ym:ym,days:days,cur:cur,prev:prev,inc:inc,upTo:upTo,budget:budget,diff:diff,net:net};
  var id='monCum_'+Date.now();
  host.innerHTML=chartCard('📈 일별 누적 수입·지출',parseInt(ym.slice(5))+'월 vs 지난달 지출',id,230,note,'mb12');
  queueChart(id,function(cv){
    var m=parseInt(ym.slice(5));
    var ds=[
      {label:m+'월 누적 수입',data:incData,borderColor:'#276749',backgroundColor:'rgba(39,103,73,.10)',fill:false,tension:.1,pointRadius:0,borderWidth:2.5,spanGaps:false,order:2},
      {label:m+'월 누적 지출',data:curData,borderColor:'#5b7fd6',fill:{target:'-1',above:'rgba(197,48,48,.14)',below:'rgba(39,103,73,.14)'},tension:.1,pointRadius:0,borderWidth:2.5,spanGaps:false,order:1},
      {label:'지난달 지출',data:days.map(function(d){return d<=dimP?prev[d-1]:null;}),borderColor:'#a0aec0',borderDash:[5,4],borderWidth:1.8,pointRadius:0,fill:false,order:3}
    ];
    if(budget>0)ds.push({label:'지출 예산',data:days.map(function(){return budget;}),borderColor:'#e08b6d',borderDash:[6,4],borderWidth:1.5,pointRadius:0,fill:false,order:4});
    new Chart(cv,{type:'line',data:{labels:days.map(function(d){return d+'일';}),datasets:ds},options:{responsive:true,maintainAspectRatio:false,interaction:{mode:'index',intersect:false},plugins:{legend:{position:'bottom',labels:{boxWidth:10,font:{size:11}}},tooltip:{callbacks:{label:function(c){return c.dataset.label+': '+ff(c.raw);}}}},scales:trScales(false,false)}});
  });
}
// ④-1 자산 탭: 그룹별 자산 추이(아래 부채 추이의 짝). 항목 합계가 총자산과 정확히 같도록 남는 차이는 '기타'에 넣는다.
function renderAstAssetTrendHtml(ym){
  var assets=loadDBRO().assets||{};
  var ms=Object.keys(assets).filter(function(m){return m<=ym&&Object.keys(assets[m]||{}).length;}).sort().slice(-12);
  if(ms.length<2)return'';
  var cg={'투자':'투자/절세계좌','절세계좌':'투자/절세계좌','연금':'연금','보험저축':'저축/보험','저축':'저축/보험','부동산':'부동산','기타':'기타'};
  var GROUPS=['투자/절세계좌','연금','저축/보험','부동산','기타'];
  var vals={};GROUPS.forEach(function(g){vals[g]=ms.map(function(){return 0;});});
  var totals=ms.map(function(m){return calcNW(assets[m],m).ta;});
  ms.forEach(function(m,i){
    AI.forEach(function(a){
      if(a.d)return;
      var g=cg[a.cat]||'기타';if(!vals[g])g='기타';
      vals[g][i]+=getAssetItemValue(a,assets[m],m);
    });
  });
  ms.forEach(function(m,i){var s=0;GROUPS.forEach(function(g){s+=vals[g][i];});vals['기타'][i]+=Math.round(totals[i]-s);});
  var n=ms.length,last=n-1;
  var series=GROUPS.map(function(g){return{name:g,vals:vals[g]};}).filter(function(s){return s.vals.some(function(v){return v>0;});})
    .sort(function(a,b){return b.vals[last]-a.vals[last];});
  if(!series.length)return'';
  var chg=totals[last]-totals[0],top=series[0],topShare=totals[last]>0?Math.round(top.vals[last]/totals[last]*100):0;
  var note='총자산 <b>'+f(totals[last])+'</b> · '+n+'개월 전('+mLabel(ms[0])+') 대비 <b style="color:'+(chg>=0?'var(--gn)':'var(--rd)')+'">'+(chg>=0?'+':'−')+f(Math.abs(chg))+'</b> · 가장 큰 그룹 <b>'+escCatHtml(top.name)+'</b> '+topShare+'%';
  window.__chartData.asset={labels:ms.map(mLabel),series:series,totals:totals};
  var id='astAsset_'+Date.now();
  queueChart(id,function(cv){
    new Chart(cv,{type:'bar',data:{labels:ms.map(mLabel),datasets:series.map(function(s,i){return{label:s.name,data:s.vals,backgroundColor:trColor(s.name,i),borderRadius:2};})},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'bottom',labels:{boxWidth:10,font:{size:11}}},tooltip:{callbacks:{label:function(c){return c.dataset.label+': '+ff(c.raw);}}}},scales:trScales(true,false)}});
  });
  return'<div class="flow-card"><div class="flow-title">📈 자산 추이 <span class="sub">· 최근 '+n+'개월 · 그룹별</span></div><div style="position:relative;height:210px"><canvas id="'+id+'"></canvas></div><div class="chart-note">'+note+'</div></div>';
}
// ④ 자산 탭: 부채 추이(항목별 쌓은 막대)
function renderAstDebtTrendHtml(ym){
  var assets=loadDBRO().assets||{};
  var ms=Object.keys(assets).filter(function(m){return m<=ym&&Object.keys(assets[m]||{}).length;}).sort().slice(-12);
  if(ms.length<2)return'';
  var series=AI.filter(function(a){return a.d&&!a.autoSub;}).map(function(a){
    return{name:a.n,rate:a.rate||0,vals:ms.map(function(m){return Number(assets[m][a.n])||0;})};
  }).filter(function(s){return s.vals.some(function(v){return v>0;});});
  var totals=ms.map(function(m){return calcNW(assets[m],m).td;});
  // 옛 이름으로 남은 신용카드 미결제는 따로 보여주고, 총부채에서 남는 차이 = 할부 잔액(계산 또는 옛 자동차 할부 잔액)
  var legacyCardArr=ms.map(function(m){return getLegacyDebts(assets[m]).card;});
  var inst=totals.map(function(t,i){var s=legacyCardArr[i];series.forEach(function(x){s+=x.vals[i];});return Math.max(0,Math.round(t-s));});
  if(inst.some(function(v){return v>0;}))series.push({name:'할부 잔액',rate:0,vals:inst});
  if(legacyCardArr.some(function(v){return v>0;}))series.push({name:'신용카드 미결제(옛 기록)',rate:0,vals:legacyCardArr});
  if(!series.length)return'';
  var n=totals.length,chg=totals[n-1]-totals[0];
  var intr=0;series.forEach(function(s){if(s.rate>0)intr+=s.vals[n-1]*s.rate/100/12;});
  var note='총부채 <b>'+f(totals[n-1])+'</b> · '+n+'개월 전('+mLabel(ms[0])+') 대비 <b style="color:'+(chg<=0?'var(--gn)':'var(--rd)')+'">'+(chg>0?'+':'−')+f(Math.abs(chg))+'</b>'+(intr>0?' · 월 이자(추정) 약 '+ff(Math.round(intr)):'');
  window.__chartData.debt={labels:ms.map(mLabel),series:series,totals:totals};
  var id='astDebt_'+Date.now();
  queueChart(id,function(cv){
    new Chart(cv,{type:'bar',data:{labels:ms.map(mLabel),datasets:series.map(function(s,i){return{label:s.name,data:s.vals,backgroundColor:trColor(s.name,i),borderRadius:2};})},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'bottom',labels:{boxWidth:10,font:{size:11}}},tooltip:{callbacks:{label:function(c){return c.dataset.label+': '+ff(c.raw);}}}},scales:trScales(true,false)}});
  });
  return'<div class="flow-card"><div class="flow-title">📉 부채 추이 <span class="sub">· 최근 '+n+'개월 · 항목별</span></div><div style="position:relative;height:210px"><canvas id="'+id+'"></canvas></div><div class="chart-note">'+note+'</div></div>';
}
function renderDash(){
  scheduleChartPrune();
  renderDashRangeBtns();
  var db=loadDB();var assets=db.assets||{};var allAM=Object.keys(assets).sort();
  var nwData=allAM.filter(function(m){return m<=curYM;}).map(function(ym){var r=calcNW(assets[ym]||{},ym);return{ym:ym,nw:r.nw};}).filter(function(d){return d.nw!==0;});
  var latestNW=nwData.length?nwData[nwData.length-1].nw:0;
  var rangeBounds=getDashRangeBounds();
  var months=getAllMonths().filter(function(m){return m<=dashMonthCap()&&(!rangeBounds.start||m>=rangeBounds.start)&&(!rangeBounds.end||m<=rangeBounds.end);});
  var rangeLabelEl=document.getElementById('dashRangeLabel');
  if(rangeLabelEl)rangeLabelEl.textContent=months.length?(months[0]+' ~ '+months[months.length-1]+' · '+months.length+'개월'):'데이터 없음';
  // 항상 즉시 렌더링 (데이터 없으면 안내 메시지, 단 목표 카드는 데이터 유무와 무관하게 항상 표시)
  if(!months.length&&!nwData.length){
    var emptyDiv=document.createElement('div');emptyDiv.className='card';
    var alDiv=document.createElement('div');alDiv.className='al inf';alDiv.textContent='📭 거래 데이터가 없어요. JSON 가져오기로 기존 데이터를 불러오거나 거래를 직접 입력해주세요!';emptyDiv.appendChild(alDiv);
    var btnDiv=document.createElement('div');btnDiv.className='fx g8';
    var b1=document.createElement('button');b1.className='btn bp';b1.textContent='✏️ 거래 입력하기';b1.onclick=function(){go('inp');};btnDiv.appendChild(b1);
    var b2=document.createElement('button');b2.className='btn bg2';b2.textContent='📥 JSON 가져오기';b2.onclick=function(){document.getElementById('importFile').click();};btnDiv.appendChild(b2);
    emptyDiv.appendChild(btnDiv);
    document.getElementById('d-dash').innerHTML=renderGoalsCard();
    document.getElementById('d-dash').appendChild(emptyDiv);
    return;
  }
  var sums=months.map(function(ym){var s=getMonthSummary(ym);return{ym:ym,income:s.income,expense:s.expense,incomeFixed:s.incomeFixed,incomeVar:s.incomeVar,expBudget:getEffectiveBudget(ym,'지출').total};});
  var tot=sums.reduce(function(a,s){return{income:a.income+s.income,expense:a.expense+s.expense};},{income:0,expense:0});
  var ai=sums.length?Math.round(tot.income/sums.length):0;var ae=sums.length?Math.round(tot.expense/sums.length):0;
  var sv=tot.income-tot.expense;var sr=tot.income>0?(sv/tot.income*100).toFixed(1):'0';
  var totIncomeFixed=sums.reduce(function(a,s){return a+s.incomeFixed;},0);
  var totIncomeVar=sums.reduce(function(a,s){return a+s.incomeVar;},0);
  var incFixedPct=tot.income>0?Math.round(totIncomeFixed/tot.income*100):0;
  // 월별 상세 현황: 카테고리 매트릭스 표와 같은 축 구성(행=지표, 열=월)으로 통일 - 여러 달을 가로로 훑으며 비교하기 좋게
  var monCardsWrap = document.createElement('div');
  monCardsWrap.style.cssText='overflow-x:auto';
  var monMonths=sums.map(function(s){return s.ym;}); // 오래된 달 → 최신 달 순 (카테고리 매트릭스와 동일한 방향)
  var monTable=document.createElement('table');
  monTable.style.cssText='width:100%;border-collapse:collapse;white-space:nowrap';
  var METRIC_ROWS=[
    {key:'income',label:'수입',color:'var(--gn)'},
    {key:'expense',label:'지출',color:'var(--rd)'},
    {key:'net',label:'순저축',color:null},
    {key:'rate',label:'저축률',color:null},
    {key:'nw',label:'순자산',color:'var(--pu)'}
  ];
  monTable.innerHTML='<thead><tr>'
    +'<th style="text-align:left;font-size:11px;color:var(--mu);font-weight:700;padding:6px 8px;border-bottom:2px solid var(--bd);position:sticky;left:0;background:var(--sf)">지표</th>'
    +monMonths.map(function(ym){return'<th style="text-align:right;font-size:11px;color:var(--mu2);font-weight:700;padding:6px 8px;border-bottom:2px solid var(--bd);border-left:1px solid var(--bd)">'+ym.slice(2).replace('-','/')+'</th>';}).join('')
    +'</tr></thead><tbody></tbody>';
  var monTbody=monTable.querySelector('tbody');
  var sumsByYm={};sums.forEach(function(s){sumsByYm[s.ym]=s;});
  // 각 지표(수입/지출/순저축/저축률)별로 평균·표준편차를 구해서, 평소보다 눈에 띄게 튄 달을 자동으로 감지한다.
  // 기준: 평균에서 표준편차의 1.3배 이상 벗어나면 "특이"로 표시 (그리고 저축률은 마이너스면 항상 경고로 잡는다).
  function stats(arr){
    var n=arr.length;if(!n)return{avg:0,sd:0};
    var avg=arr.reduce(function(s,v){return s+v;},0)/n;
    var variance=arr.reduce(function(s,v){return s+Math.pow(v-avg,2);},0)/n;
    return{avg:avg,sd:Math.sqrt(variance)};
  }
  var incomeVals=monMonths.map(function(ym){return sumsByYm[ym].income;});
  var expenseVals=monMonths.map(function(ym){return sumsByYm[ym].expense;});
  var rateVals=monMonths.map(function(ym){var s=sumsByYm[ym];return s.income>0?((s.income-s.expense)/s.income*100):0;});
  var incomeStat=stats(incomeVals),expenseStat=stats(expenseVals),rateStat=stats(rateVals);
  var FLAG_THRESHOLD=1.3;
  function flagFor(metricKey,ym){
    var s=sumsByYm[ym];
    if(metricKey==='income'&&incomeStat.sd>0){
      var z=(s.income-incomeStat.avg)/incomeStat.sd;
      if(z>=FLAG_THRESHOLD)return{icon:'🔺',bg:'rgba(39,103,73,.14)',title:'평소보다 수입이 눈에 띄게 많아요 (평균 '+ff(Math.round(incomeStat.avg))+')'};
      if(z<=-FLAG_THRESHOLD)return{icon:'🔻',bg:'rgba(197,48,48,.10)',title:'평소보다 수입이 눈에 띄게 적어요 (평균 '+ff(Math.round(incomeStat.avg))+')'};
    }
    if(metricKey==='expense'&&expenseStat.sd>0){
      var s0=s.income-s.expense;
      var ez=(s.expense-expenseStat.avg)/expenseStat.sd;
      if(ez>=FLAG_THRESHOLD)return{icon:'⚠️',bg:'rgba(197,48,48,.14)',title:'평소보다 지출이 눈에 띄게 많아요 (평균 '+ff(Math.round(expenseStat.avg))+')'};
    }
    if(metricKey==='rate'){
      var ns=s.income-s.expense;
      var sr=s.income>0?(ns/s.income*100):0;
      if(sr<0)return{icon:'🆘',bg:'rgba(197,48,48,.16)',title:'이 달은 적자예요(지출이 수입보다 많음)'};
      if(rateStat.sd>0){
        var rz=(sr-rateStat.avg)/rateStat.sd;
        if(rz<=-FLAG_THRESHOLD)return{icon:'⚠️',bg:'rgba(183,121,31,.14)',title:'평소보다 저축률이 눈에 띄게 낮아요 (평균 '+rateStat.avg.toFixed(1)+'%)'};
      }
    }
    return null;
  }
  METRIC_ROWS.forEach(function(metric){
    var row=document.createElement('tr');
    var cellsHtml=monMonths.map(function(ym,yi){
      var s=sumsByYm[ym];
      var ns=s.income-s.expense;
      var sr2=s.income>0?((ns/s.income)*100).toFixed(1):'0';
      var nwv=calcNW(assets[ym]||{},ym).nw;
      var cellId='mon-detail-'+yi;
      var display,color;
      if(metric.key==='income'){display='+'+f(s.income);color=metric.color;}
      else if(metric.key==='expense'){display='-'+f(s.expense);color=metric.color;}
      else if(metric.key==='net'){display=(ns>=0?'+':'')+f(ns);color=ns>=0?'var(--gn)':'var(--rd)';}
      else if(metric.key==='rate'){display=sr2+'%';color=Number(sr2)>=30?'var(--gn)':Number(sr2)>=0?'var(--yw)':'var(--rd)';}
      else{display=nwv?f(nwv):'-';color=metric.color;}
      var flag=(metric.key==='income'||metric.key==='expense'||metric.key==='rate')?flagFor(metric.key,ym):null;
      var bg=flag?flag.bg:'';
      var flagIcon=flag?'<span title="'+flag.title+'" style="margin-right:3px">'+flag.icon+'</span>':'';
      return'<td style="text-align:right;font-size:12px;font-weight:700;padding:6px 8px;border-bottom:1px solid var(--bd);border-left:1px solid var(--bd);color:'+color+';cursor:pointer;background:'+bg+'" onclick="toggleCatSub(\''+cellId+'\')">'+flagIcon+display+'</td>';
    }).join('');
    row.innerHTML='<td style="font-size:12px;font-weight:700;padding:6px 8px;border-bottom:1px solid var(--bd);position:sticky;left:0;background:var(--sf)">'+metric.label+'</td>'+cellsHtml;
    monTbody.appendChild(row);
  });
  // 각 월의 상세 내역(수입/지출/저축 breakdown)은 표 아래에 한 줄씩(그 달 클릭 시 펼침)
  monMonths.forEach(function(ym,yi){
    var bodyId='mon-detail-'+yi;
    var detailRow=document.createElement('tr');
    var detailTd=document.createElement('td');
    detailTd.colSpan=monMonths.length+1;
    detailTd.style.cssText='padding:0;border-bottom:1px solid var(--bd)';
    var detailDiv=document.createElement('div');
    detailDiv.id=bodyId;
    detailDiv.className='mon-card-body';
    detailDiv.style.display='none';
    detailDiv.addEventListener('click',function(e){
      var tab=e.target.closest('.sec-tab');
      if(tab&&tab.dataset.target)swMon(tab,tab.dataset.target);
    });
    var header=document.createElement('div');
    header.style.cssText='font-size:11px;font-weight:700;color:var(--mu2);padding:8px 8px 0';
    header.textContent=ym+' 상세';
    detailDiv.appendChild(header);
    var body=document.createElement('div');
    body.innerHTML=renderMonDetail(ym);
    detailDiv.appendChild(body);
    detailTd.appendChild(detailDiv);
    detailRow.appendChild(detailTd);
    monTbody.appendChild(detailRow);
  });
  monCardsWrap.appendChild(monTable);

  document.getElementById('d-dash').innerHTML=
    renderAnomalyCard(curYM)
    +'<div class="sec-divider">🎯 목표 &amp; 다음달 전망 <span class="sec-sub">지금 챙겨야 할 것</span></div>'
    +renderGoalsCard()
    +'<div class="sec-divider">📊 자산 &amp; 수입 구조</div>'
    +(function(){try{return'<div class="card mb12">'+renderAssetComp()+'</div>';}catch(e){console.error('assetComp error',e);return'';}})()
    +renderDashSnapshotHtml({months:months,tot:tot,ai:ai,ae:ae,sv:sv,sr:sr,latestNW:latestNW})
    +renderDashHighlightsHtml(months)
    +renderDashIncomeStructHtml({months:months,totIncomeFixed:totIncomeFixed,totIncomeVar:totIncomeVar,incFixedPct:incFixedPct})
    +renderForecastCard(curYM)
    +'<div class="sec-divider">📈 추이 &amp; 히스토리</div>'
    +'<div class="card mb12"><div class="card-title">📈 월별 수입·지출 &amp; 순자산 추이 <span class="sub">· 수입은 고정(파랑)+변동(주황) 구성으로 표시</span></div><div style="position:relative;height:260px"><canvas id="dC"></canvas></div></div>'
    +'<div class="card"><div class="card-title">📅 월별 상세 현황</div><div id="mon-cards-container"></div></div>'
    +renderDashTrendCharts(months)
    +'<div class="sec-divider">📋 연간 결산 <span class="sec-sub">자세히 들여다보기</span></div>'
    +(function(){try{return renderAnnual(months);}catch(e){console.error('annual:',e);return '';}})()
  // 월별 상세 카드 삽입
  var mc=document.getElementById('mon-cards-container');
  if(mc)mc.appendChild(monCardsWrap);
  setTimeout(function(){
    var lb=sums.map(function(s){return s.ym.replace('-','/');});
    if(dC)dC.destroy();
    var nwByYm={};nwData.forEach(function(d){nwByYm[d.ym]=d.nw;});
    var nwAligned=sums.map(function(s){return nwByYm.hasOwnProperty(s.ym)?nwByYm[s.ym]:null;});
    var hasNw=nwData.length>1;
    // 수입 막대를 고정(파랑)/변동(주황) 두 색으로 쌓아서, 별도의 "수입 구조 누적" 그래프 없이도
    // 이 그래프 하나에서 수입의 구성(고정 vs 변동)과 지출·순자산 추이를 한 번에 볼 수 있게 한다.
    dC=new Chart(document.getElementById('dC'),{type:'bar',data:{labels:lb,datasets:[
      {label:'고정수입(근로)',data:sums.map(function(s){return s.incomeFixed;}),backgroundColor:'rgba(43,108,176,.85)',stack:'inc',borderRadius:0,yAxisID:'y'},
      {label:'변동수입(사업/투자)',data:sums.map(function(s){return s.incomeVar;}),backgroundColor:'rgba(43,108,176,.4)',stack:'inc',borderRadius:5,borderSkipped:false,yAxisID:'y'},
      {label:'지출',data:sums.map(function(s){return s.expense;}),backgroundColor:'rgba(197,48,48,.55)',stack:'exp',borderRadius:5,borderSkipped:false,yAxisID:'y'}
    ].concat(hasNw?[{label:'순자산',data:nwAligned,type:'line',borderColor:'#553c9a',backgroundColor:'rgba(85,60,154,.08)',fill:false,borderWidth:2.5,pointRadius:3,pointBackgroundColor:'#553c9a',tension:0.35,spanGaps:true,yAxisID:'y1'}]:[])},
      options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{labels:{color:'#2b6cb0',font:{size:11},boxRadius:3,filter:function(item){return item.text!=='지출예산(막대마다)';}}},tooltip:{callbacks:{label:function(c){return c.dataset.label+': '+ff(c.raw);}}}},
        scales:{x:{stacked:true,ticks:{color:'#4a6fa5',autoSkip:true,maxTicksLimit:12},grid:{color:'rgba(0,0,0,.08)'}},
          y:{stacked:true,position:'left',ticks:{color:'#4a6fa5',callback:function(v){return f(v);}},grid:{color:'rgba(0,0,0,.08)'}},
          y1:{position:'right',display:hasNw,ticks:{color:'#553c9a',callback:function(v){return f(v);}},grid:{drawOnChartArea:false}}
        }},
      plugins:[{
        // 지출예산 기준선을 각 달의 "지출" 막대 폭 안에서만 짧게 그리는 커스텀 플러그인.
        // (line 타입 데이터셋을 쓰면 Chart.js가 달과 달 사이도 자동으로 이어버려서,
        //  "예산이 점점 변하는 추세선"처럼 잘못 보이는 문제가 있었음 - 그래서 각 막대 위에만 따로 그린다)
        id:'expBudgetMarker',
        afterDatasetsDraw:function(chart){
          var expDatasetIndex=chart.data.datasets.findIndex(function(d){return d.label==='지출';});
          if(expDatasetIndex<0)return;
          var meta=chart.getDatasetMeta(expDatasetIndex);
          var yScale=chart.scales.y;
          var ctx=chart.ctx;
          ctx.save();
          ctx.strokeStyle='#c53030';
          ctx.lineWidth=2;
          ctx.setLineDash([5,3]);
          meta.data.forEach(function(bar,idx){
            var budget=sums[idx]&&sums[idx].expBudget;
            if(!budget||budget<=0)return;
            // getProps로 애니메이션이 끝난 최종 좌표를 안전하게 가져온다(직접 bar.x/bar.width를 읽으면
            // 애니메이션 도중의 중간값이 잡힐 수 있어서, Chart.js 공식 권장 방식을 그대로 썼다).
            var props=bar.getProps(['x','width'],true);
            var yPix=yScale.getPixelForValue(budget);
            var halfW=props.width/2;
            ctx.beginPath();
            ctx.moveTo(props.x-halfW,yPix);
            ctx.lineTo(props.x+halfW,yPix);
            ctx.stroke();
          });
          ctx.restore();
        }
      }]});
  },100);
}
function renderMonDetail(ym){
  var txs=getTxs(ym);
  txs.sort(function(a,b){return b.date>a.date?1:-1;});
  if(!txs.length)return '<div class="em" style="padding:16px">거래 데이터가 없어요</div>';
  var incTxs=txs.filter(isIncomeLike);
  var expTxs=txs.filter(function(t){return t.type==='지출'&&!isInvestLossTx(t);});
  var savTxs=txs.filter(function(t){return t.type==='저축';});
  var incTotal=incTxs.reduce(function(s,t){return s+incomeAmt(t);},0); // 투자손실은 수입의 마이너스
  var expTotal=expTxs.reduce(function(s,t){return s+(Number(t.amount)||0);},0);
  var savTotal=savTxs.reduce(function(s,t){return s+(Number(t.amount)||0);},0);
  var EC={'소비':'bgy','낭비':'br','투자':'bpu','저축':'bb'};
  var uid='md'+ym.replace('-','');

  function mkRow(t,col){
    var fix=isFixed(t)?'<span class="bk bcy" style="font-size:11px;margin-left:2px">고정</span>':'';
    return'<div class="fx fxb fxc" style="padding:5px 0;border-bottom:1px solid var(--bd)">'
      +'<div class="fx fxc g8"><span class="tm" style="font-size:11px;min-width:42px">'+(t.date||'').slice(5)+'</span>'
      +fix
      +'<span style="font-size:12px">'+(CE[t.mid]||'')+' '+(t.mid||'')+'</span>'
      +'<span class="tm" style="font-size:11px">'+(t.sub||'')+'</span>'
      +'<span class="tm" style="font-size:11px">'+escCatHtml(t.memo||'')+'</span>'
      +(t.eval?'<span class="bk '+(EC[t.eval]||'bgy')+'" style="font-size:11px">'+t.eval+'</span>':'')
      +'</div>'
      +'<span class="fw" style="color:'+col+';font-size:12px;white-space:nowrap">'+ff(t.amount)+'</span>'
      +'</div>';
  }

  var fixExp=expTxs.filter(isFixed);
  var varExp=expTxs.filter(function(t){return!isFixed(t);});
  var fixT=fixExp.reduce(function(s,t){return s+(Number(t.amount)||0);},0);
  var varT=varExp.reduce(function(s,t){return s+(Number(t.amount)||0);},0);
  var byMid={};
  expTxs.forEach(function(t){byMid[t.mid]=(byMid[t.mid]||0)+(Number(t.amount)||0);});
  var expRanked=Object.keys(byMid).map(function(k){return{name:k,amt:byMid[k]};})
    .sort(function(a,b){return b.amt-a.amt;});
  var maxAmt=expRanked.length?expRanked[0].amt:1;

  var incId=uid+'-inc';
  var expId=uid+'-exp';
  var savId=uid+'-sav';

  var tabsHtml='<div class="sec-tabs">'
    +'<button class="sec-tab income on" data-target="'+incId+'">💚 수입 '+f(incTotal)+'</button>'
    +'<button class="sec-tab expense" data-target="'+expId+'">❤️ 지출 '+f(expTotal)+'</button>'
    +'<button class="sec-tab saving" data-target="'+savId+'">💙 저축 '+f(savTotal)+'</button>'
    +'</div>';

  var incHtml='<div class="sec-content on" id="'+incId+'" style="padding:10px 14px">'
    +(incTxs.length?incTxs.map(function(t){return mkRow(t,'var(--gn)');}).join(''):'<div class="em" style="padding:10px">없음</div>')
    +'</div>';

  var expHtml='<div class="sec-content" id="'+expId+'" style="padding:10px 14px">'
    +'<div class="g2" style="margin-bottom:10px">'
    +'<div><div class="tx-section-title">📌 고정 <span>'+ff(fixT)+'</span></div>'
    +(fixExp.length?fixExp.map(function(t){return mkRow(t,'var(--rd)');}).join(''):'<div class="em" style="padding:6px;font-size:11px">없음</div>')
    +'</div>'
    +'<div><div class="tx-section-title">✏️ 변동 <span>'+ff(varT)+'</span></div>'
    +(varExp.length?varExp.map(function(t){return mkRow(t,'var(--rd)');}).join(''):'<div class="em" style="padding:6px;font-size:11px">없음</div>')
    +'</div></div>'
    +'<div class="tx-section-title" style="margin-top:8px">🏆 카테고리별 <span style="font-weight:400;font-size:10.5px;color:var(--mu)">(눌러서 소분류 보기)</span></div>'
    +expRanked.map(function(x,i){
      var p=Math.round(x.amt/maxAmt*100);
      var c=MC[x.name]||'var(--bl)';
      var subId=uid+'-catsub-'+i;
      var subRows=renderSubBreakdownRows(getSubBreakdown(expTxs,x.name));
      return'<div style="border-bottom:1px solid var(--bd)">'
        +'<div class="fx fxc g8" style="padding:4px 0;cursor:pointer" onclick="toggleCatSub(\''+subId+'\')">'
        +'<span style="font-size:11px;min-width:16px;color:var(--mu)">'+(i+1)+'</span>'
        +'<span style="font-size:12px;min-width:80px">'+(CE[x.name]||'')+' '+x.name+'</span>'
        +'<div style="flex:1;height:4px;background:var(--sf3);border-radius:2px;overflow:hidden">'
        +'<div style="width:'+p+'%;height:100%;background:'+c+';border-radius:2px"></div></div>'
        +'<span style="font-size:11px;font-weight:700;color:var(--rd);min-width:55px;text-align:right">'+ff(x.amt)+'</span>'
        +'<span style="font-size:11px;color:var(--mu);min-width:35px;text-align:right">'+(expTotal?Math.round(x.amt/expTotal*100)+'%':'')+'</span>'
        +'</div>'
        +'<div id="'+subId+'" style="display:none">'+subRows+'</div>'
        +'</div>';
    }).join('')
    +'</div>';

  var savHtml='<div class="sec-content" id="'+savId+'" style="padding:10px 14px">'
    +(savTxs.length?savTxs.map(function(t){return mkRow(t,'var(--bl)');}).join(''):'<div class="em" style="padding:10px">없음</div>')
    +'</div>';

  return tabsHtml+incHtml+expHtml+savHtml;
}

function swMon(el,secId){
  var tabs=el.parentElement.querySelectorAll('.sec-tab');
  tabs.forEach(function(t){t.classList.remove('on');});
  el.classList.add('on');
  var parent=el.closest('.mon-card-body')||el.parentElement.parentElement;
  parent.querySelectorAll('.sec-content').forEach(function(c){c.classList.remove('on');});
  var target=document.getElementById(secId);
  if(target)target.classList.add('on');
}

// ── 예산탭 상단: 이번달 결산 카드 (전체탭의 연간결산과 같은 스타일, 범위만 '이번달') ──
function renderBudMonthSummary(ym,eb,sm,savActual){
  var wrap=document.getElementById('d-bud-summary');
  if(!wrap)return;
  var p=ym.split('-');var label=p[0]+'년 '+parseInt(p[1])+'월';
  var ebExp=eb['지출'],ebInc=eb['수입'],ebSav=eb['저축'];

  var expBudget=ebExp.total,expActual=sm.expense;
  var expPct=expBudget>0?Math.round(expActual/expBudget*100):0;

  if(!expBudget&&!ebInc.total&&!ebSav.total){
    wrap.innerHTML='<div class="card mb12"><div class="card-title">📊 '+label+' 결산</div>'
      +'<div class="em">아직 이번달에 적용된 예산/목표가 없어요. 아래에서 항목을 추가해보세요.</div></div>';
    return;
  }

  // 상태 구분(색/문구). 기준은 기존과 같다: 100% 초과=초과(빨강), 80% 초과=주의(노랑), 그 외=여유(초록)
  function stateOf(pct,hasBudget){
    if(!hasBudget)return{key:'none',color:'var(--bd2)',text:'예산 없음',bg:'var(--sf3)',fg:'var(--mu2)'};
    if(pct>100)return{key:'over',color:'var(--rd)',text:'예산 초과',bg:'rgba(197,48,48,.13)',fg:'var(--rd)'};
    if(pct>80)return{key:'warn',color:'var(--yw)',text:'주의',bg:'rgba(183,121,31,.15)',fg:'var(--yw)'};
    return{key:'ok',color:'var(--gn)',text:'여유',bg:'rgba(39,103,73,.13)',fg:'var(--gn)'};
  }
  function usageBar(pct,st){
    return'<div class="bs-usage-in"><div class="bs-usage-bar"><i style="width:'+Math.min(pct,100)+'%;background:'+st.color+'"></i></div>'
      +'<span class="bs-usage-pct" style="color:'+st.fg+'">'+pct+'%</span></div>';
  }

  // 이번 달이 "지금 진행 중인 달"이면 오늘이 월의 몇 % 지점인지 막대에 표시해서, 쓴 속도가 빠른지 한눈에 보이게 한다.
  var now=new Date();
  var realYm=now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0');
  var inProgress=(ym===realYm);
  var dim=new Date(Number(p[0]),Number(p[1]),0).getDate();
  var elapsedPct=inProgress?Math.round(now.getDate()/dim*100):null;

  var html='<div class="card mb12"><div class="card-title">📊 '+label+' 결산</div>';

  // ① 한 장짜리 결산 카드: 지출 예산 사용 그래프 + 수입/저축 목표 달성 막대 + 배분 한 줄 요약.
  // (예전엔 "수입 목표 = 지출 예산 + 저축 목표 + 부족분" 칩 줄과 수입/저축 목표 카드가 따로 있어서 같은 숫자가 두 번씩 나왔다)
  function goalRow(icon,title,budget,actual){
    if(!budget)return'<div class="bs-grow"><div class="bs-grow-l">'+icon+' '+title+'</div><div class="bs-grow-e">'+title+'를 추가하면 여기 표시돼요</div></div>';
    var gp=Math.round(actual/budget*100);
    var gcol=gp>=100?'var(--gn)':gp>=70?'var(--yw)':'var(--rd)';
    return'<div class="bs-grow"><div class="bs-grow-l">'+icon+' '+title+'</div>'
      +'<div class="bs-bar"><div class="bs-bar-fill" style="width:'+Math.min(gp,100)+'%;background:'+gcol+'"></div></div>'
      +'<div class="bs-grow-pct" style="color:'+gcol+'">'+gp+'%</div>'
      +'<div class="bs-grow-n">실적 <b>'+ff(actual)+'</b> / 목표 '+ff(budget)+'</div></div>';
  }
  var hasGoals=!!(ebInc.total||ebSav.total);
  var goalsHtml=hasGoals?'<div class="bs-goalbox'+(expBudget?'':' solo')+'">'+goalRow('💰','수입 목표',ebInc.total,sm.income)+goalRow('🏦','저축 목표',ebSav.total,savActual)+'</div>':'';
  var noteHtml='',warnLine='';
  if(ebInc.total>0&&(expBudget>0||ebSav.total>0)){
    var leftover=ebInc.total-(expBudget+ebSav.total);
    var calc='수입 목표 '+ff(ebInc.total)+' − 지출 예산 '+ff(expBudget)+' − 저축 목표 '+ff(ebSav.total)+' = '+(leftover<0?'부족분 ':'여윳돈 ')+ff(Math.abs(leftover));
    noteHtml=leftover<0
      ?'<div class="bs-note bad" title="'+calc+'">⚠️ 수입 목표로는 지출 예산과 저축 목표를 다 못 채워요 — <b>'+ff(-leftover)+'</b> 부족</div>'
      :'<div class="bs-note good" title="'+calc+'">✅ 수입 목표로 지출 예산과 저축 목표를 채우고 <b>'+ff(leftover)+'</b>이 남아요</div>';
    // 같은 내용을 제목 줄 바로 아래 한 줄로도 만든다(지출 예산 카드 안에서 바로 보이도록 - 별도 박스는 지출 예산이 없을 때만 쓴다)
    warnLine=leftover<0
      ?'<span class="bs-warnline bad" title="'+calc+'">⚠️ 수입 목표 대비 <b>'+ff(-leftover)+'</b> 부족</span>'
      :'<span class="bs-warnline good" title="'+calc+'">✅ 수입 목표 대비 <b>'+ff(leftover)+'</b> 여윳돈</span>';
  }
  if(expBudget){
    var hs=stateOf(expPct,true);
    var remain0=expBudget-expActual;
    // 고정지출과 연계: 이번달에 아직 안 나간 고정지출(예정) 중 예산에 잡혀 있는 만큼은 이미 쓸 곳이 정해진 돈이다.
    // 소분류마다 "남은 예산"과 "예정 고정지출" 중 작은 쪽만 빼서(예산에 없는 고정지출은 빼지 않음) 이중 차감을 막는다.
    var pendTotal=0,reserved=0,doneFixedAmt=0,pendCnt=0,projTotal=null,projPct=null,perDay=0,remDays=0;
    if(inProgress){
      var pendBySub={},actualSubAll={};
      getFixedExpenseRows(ym).forEach(function(r){if(!r.done){var pk=r.fi.mid+'|'+r.fi.sub;pendBySub[pk]=(pendBySub[pk]||0)+r.amt;pendCnt++;}else doneFixedAmt+=r.amt;});
      getTxs(ym).forEach(function(t){if(t.type==='지출'&&!isInvestLossTx(t)){var ak=t.mid+'|'+t.sub;actualSubAll[ak]=(actualSubAll[ak]||0)+(Number(t.amount)||0);}});
      Object.keys(pendBySub).forEach(function(k){
        pendTotal+=pendBySub[k];
        reserved+=Math.min(Math.max(0,(ebExp.bySub[k]||0)-(actualSubAll[k]||0)),pendBySub[k]);
      });
      // 월말 예상 지출 = 지금까지 + 예정 고정지출 + (변동지출 하루 평균 × 남은 일수). 월 초반(5일 미만)은 하루 평균이 불안정해서 계산하지 않는다.
      var dNow=now.getDate();remDays=dim-dNow;
      if(dNow>=5){
        perDay=Math.max(0,expActual-doneFixedAmt)/dNow;
        projTotal=expActual+pendTotal+Math.round(perDay*remDays);
        projPct=Math.round(projTotal/expBudget*100);
      }
    }
    var freeAmt=remain0-(inProgress?reserved:0);
    // 구간 막대: [쓴 금액][예정 고정지출(예산 반영분)][자유 예산] — 예산을 넘겼으면 쓴 금액이 막대 전체
    var resShown=inProgress?Math.min(reserved,Math.max(0,remain0)):0;
    var barTotal=Math.max(expBudget,expActual);
    var wUsed=expActual/barTotal*100,wRes=resShown/barTotal*100,wFree=Math.max(0,remain0-resShown)/barTotal*100;
    var seg='<i class="s-used" style="width:'+wUsed.toFixed(2)+'%;background:'+hs.color+'"></i>'
      +(wRes>0?'<i class="s-res" style="width:'+wRes.toFixed(2)+'%"></i>':'')
      +(wFree>0?'<i class="s-free" style="width:'+wFree.toFixed(2)+'%"></i>':'')
      +(elapsedPct!==null?'<div class="bs-bar-today" style="left:'+(elapsedPct/100*expBudget/barTotal*100).toFixed(2)+'%"></div>':'')
      +(expActual>expBudget?'<div class="bs-bar-budget" style="left:'+(expBudget/barTotal*100).toFixed(2)+'%" title="예산"></div>':'');
    // 사용률 링: 시계 12시부터 사용률만큼 채우고, 오늘이 월의 몇 % 지점인지 눈금으로 표시
    var R=44,C=2*Math.PI*R,ringTick='';
    if(elapsedPct!==null){var ang=(-90+360*elapsedPct/100)*Math.PI/180;ringTick='<line x1="'+(55+(R-10)*Math.cos(ang)).toFixed(1)+'" y1="'+(55+(R-10)*Math.sin(ang)).toFixed(1)+'" x2="'+(55+(R+9)*Math.cos(ang)).toFixed(1)+'" y2="'+(55+(R+9)*Math.sin(ang)).toFixed(1)+'" stroke="#1a3a5c" stroke-width="3" stroke-linecap="round"/>';}
    var ring='<svg viewBox="0 0 110 110" width="124" height="124" role="img" aria-label="예산 사용률 '+expPct+'%"><circle cx="55" cy="55" r="'+R+'" fill="none" stroke="#c9ddf2" stroke-width="12"/>'
      +'<circle cx="55" cy="55" r="'+R+'" fill="none" stroke="'+hs.color+'" stroke-width="12" stroke-linecap="round" stroke-dasharray="'+(C*Math.min(expPct,100)/100).toFixed(1)+' '+C.toFixed(1)+'" transform="rotate(-90 55 55)"/>'+ringTick
      +'<text x="55" y="'+(expPct>=100?56:58)+'" text-anchor="middle" font-size="'+(expPct>=100?24:27)+'" font-weight="900" fill="'+hs.fg+'">'+expPct+'%</text><text x="55" y="75" text-anchor="middle" font-size="10.5" font-weight="700" fill="#486ca1">예산 사용</text></svg>';
    // 숫자 카드(막대의 범례 역할: 카드 왼쪽 색 띠 = 막대 구간 색)
    function tile(k,color,label,val,sub,v,tip){return'<div class="bs-tile" data-k="'+k+'" data-v="'+v+'" style="--ac:'+color+'"'+(tip?' title="'+tip+'"':'')+'><div class="t-l">'+label+'</div><div class="t-v">'+ff(val)+'</div><div class="t-s">'+sub+'</div></div>';}
    var tiles=tile('used',hs.color,'💸 쓴 금액',expActual,'예산의 '+expPct+'% 사용',expActual);
    if(inProgress){
      if(pendTotal>0)tiles+=tile('reserved','#b7791f','📌 예정 고정지출',reserved,'미결제 '+pendCnt+'건 중 예산 반영분',reserved,'예정 고정지출 전체 '+ff(pendTotal)+' 중 예산에 잡혀 있는 '+ff(reserved)+'만 계산했어요');
      tiles+=tile('free',freeAmt>=0?'var(--gn)':'var(--rd)','🟢 자유 예산',Math.max(freeAmt,0),freeAmt<0?ff(-freeAmt)+' 부족':(pendTotal>0?'남은 예산 − 예정 고정지출':'남은 예산'),freeAmt);
      if(projTotal!==null)tiles+=tile('proj',projPct>100?'var(--rd)':projPct>80?'var(--yw)':'var(--gn)','📈 월말 예상',projTotal,'예산의 '+projPct+'% · '+(projTotal>expBudget?ff(projTotal-expBudget)+' 초과 예상':ff(expBudget-projTotal)+' 여유 예상'),projTotal,'월말 예상 = 지금까지 '+ff(expActual)+' + 예정 고정지출 '+ff(pendTotal)+' + 변동지출 하루 평균 '+ff(Math.round(perDay))+' × 남은 '+remDays+'일 (단순 추정이에요)');
    }else{
      tiles+=tile('free',remain0>=0?'var(--gn)':'var(--rd)',remain0>=0?'🟢 남은 예산':'🔴 초과한 금액',Math.abs(remain0),remain0>=0?'예산의 '+(100-expPct)+'%':'예산의 '+(expPct-100)+'% 초과',remain0);
    }
    var pills='';
    if(elapsedPct!==null){
      var diff=expPct-elapsedPct;
      pills+='<span class="bs-pill '+(diff>5?'bad':diff<-5?'good':'')+'" data-k="pace">'+(diff>5?'⚠️ 월 진행률 '+elapsedPct+'%보다 '+diff+'%p 빠름':diff<-5?'👍 월 진행률 '+elapsedPct+'%보다 '+(-diff)+'%p 여유':'월 진행률 '+elapsedPct+'%와 비슷')+'</span>';
    }
    pills+=warnLine;
    html+='<div class="bs-hero">'
      +'<div class="bs-hero-grid">'
        +'<div class="bs-ring-wrap" data-pct="'+expPct+'">'+ring+'</div>'
        +'<div class="bs-hero-main">'
          +'<div class="bs-hero-top"><div class="bs-title">'+(inProgress?'이번달':parseInt(p[1])+'월')+' 지출 예산 <span class="bs-chip" style="background:'+hs.bg+';color:'+hs.fg+'">'+hs.text+'</span></div>'
          +'<div class="bs-budget-lbl" data-v="'+expBudget+'">예산 <b>'+ff(expBudget)+'</b></div></div>'
          +(pills?'<div class="bs-pills">'+pills+'</div>':'')
          +'<div class="bs-seg">'+seg+'</div>'
          +(elapsedPct!==null?'<div class="bs-seg-legend"><span class="tick"></span>오늘 ('+(now.getMonth()+1)+'/'+now.getDate()+') · 월 '+elapsedPct+'% 경과 지점</div>':'')
        +'</div>'
      +'</div>'
      +'<div class="bs-tiles">'+tiles+'</div>'
      +goalsHtml
      +'</div>';

  }else if(goalsHtml||noteHtml){
    // 지출 예산이 없을 때(드문 경우)는 목표 달성 막대만 한 카드로 보여준다
    html+='<div class="bs-hero"><div class="bs-title" style="margin-bottom:12px">이번달 목표</div>'+goalsHtml+noteHtml+'</div>';
  }

  // ③ 카테고리별 표 (카테고리를 누르면 소분류, 소분류를 누르면 그 거래 내역)
  var ranked=Object.keys(ebExp.byMid).map(function(m){
    return{name:m,budget:ebExp.byMid[m],actual:sm.byMid[m]||0};
  }).sort(function(a,b){return(b.actual-a.actual)||(b.budget-a.budget);});

  if(ranked.length){
    var monthTxs=getTxs(ym);
    html+='<div class="bs-legend"><span><i style="background:var(--gn)"></i>여유 (80% 이하)</span><span><i style="background:var(--yw)"></i>주의 (80% 초과)</span><span><i style="background:var(--rd)"></i>초과 (100% 초과)</span>'
      +'<span class="bs-legend-act"><a onclick="toggleBudAll(true)">모두 펼치기</a> · <a onclick="toggleBudAll(false)">모두 접기</a></span></div>'
      +'<div class="bs-wrap"><table class="bs-tbl"><thead><tr><th>카테고리</th><th class="bs-c-bud">예산</th><th>실적</th><th class="bs-c-rem">잔액</th><th style="text-align:left;padding-left:18px">사용률</th></tr></thead><tbody>'
      +ranked.map(function(r,ri){
        var pct=r.budget>0?Math.min(Math.round(r.actual/r.budget*100),999):0;
        var st=stateOf(pct,r.budget>0);
        var remain=r.budget-r.actual;

        // 소분류 = 이번달 실적이 있는 것 + 예산이 설정된 것
        var actualBySub={};
        monthTxs.forEach(function(t){if(t.mid===r.name)actualBySub[t.sub]=(actualBySub[t.sub]||0)+(Number(t.amount)||0);});
        var subNames={};
        Object.keys(actualBySub).forEach(function(sb){subNames[sb]=true;});
        Object.keys(ebExp.bySub).forEach(function(key){if(key.indexOf(r.name+'|')===0)subNames[key.slice(r.name.length+1)]=true;});
        var subRows=Object.keys(subNames).map(function(sb){
          return{sub:sb,budget:ebExp.bySub[r.name+'|'+sb]||0,actual:actualBySub[sb]||0};
        }).sort(function(a,b){return(b.actual-a.actual)||(b.budget-a.budget);});

        var subHtml=subRows.map(function(sr,si){
          var spct=sr.budget>0?Math.min(Math.round(sr.actual/sr.budget*100),999):0;
          var sst=stateOf(spct,sr.budget>0);
          var sremain=sr.budget-sr.actual;
          var itemTxs=monthTxs.filter(function(t){return t.mid===r.name&&t.sub===sr.sub;})
            .slice().sort(function(a,b){return(b.date||'')>(a.date||'')?1:-1;});
          var hasTx=itemTxs.length>0;
          var detId='bs-det-'+ri+'-'+si,caretId='bs-subcaret-'+ri+'-'+si;
          var rowHtml='<tr class="bs-sub bs-sub-'+ri+(hasTx?' clk':'')+'" style="display:none;--st:'+sst.color+'"'+(hasTx?' onclick="toggleBudSub(\''+detId+'\',\''+caretId+'\')"':'')+'>'
            +'<td class="bs-subname"><span class="bs-caret" id="'+caretId+'">'+(hasTx?'▸':'')+'</span>'+(SUB_ICON[sr.sub]||'')+' '+escCatHtml(sr.sub)+(sr.budget>0?'':'<span class="bs-tag">예산 미설정</span>')+'</td>'
            +'<td class="bs-num bs-muted bs-c-bud">'+(sr.budget>0?ff(sr.budget):'-')+'</td>'
            +'<td class="bs-num '+(sr.actual>0?'bs-act'+(sst.key==='over'?' over':''):'bs-zero')+'">'+ff(sr.actual)+(sr.budget>0?'<span class="bs-m-sub '+(sremain>=0?'pos':'neg')+'">'+(sremain>=0?'남음 '+ff(sremain):'초과 '+ff(-sremain))+'</span>':'')+'</td>'
            +'<td class="bs-num bs-rem bs-c-rem '+(sr.budget>0?(sremain>=0?'pos':'neg'):'bs-muted')+'">'+(sr.budget>0?(sremain>=0?ff(sremain):'초과 '+ff(-sremain)):'-')+'</td>'
            +'<td class="bs-usage" style="padding-left:18px">'+(sr.budget>0?usageBar(spct,sst):'')+'</td>'
            +'</tr>';
          if(hasTx){
            rowHtml+='<tr id="'+detId+'" class="bs-det bs-det-'+ri+'" style="display:none"><td colspan="5"><div class="bs-det-list">'
              +itemTxs.map(function(t){
                return'<div class="bs-det-row"><span class="bs-det-d">'+(t.date||'').slice(5).replace('-','/')+'</span>'
                  +'<span class="bs-det-m">'+(t.memo?escCatHtml(t.memo):'<span class="bs-muted">(메모 없음)</span>')+'</span>'
                  +'<span>'+(t.payment?'<span class="bs-det-p">'+escCatHtml(t.payment)+'</span>':'')+'</span>'
                  +'<span class="bs-det-a">'+ff(Number(t.amount)||0)+'</span></div>';
              }).join('')
              +'</div></td></tr>';
          }
          return rowHtml;
        }).join('');

        var hasKids=subRows.length>0;
        return'<tr class="bs-cat'+(hasKids?'':' nokid')+'" style="--st:'+st.color+'"'+(hasKids?' onclick="toggleBudCat('+ri+')"':'')+'>'
          +'<td class="bs-name"><span class="bs-caret" id="bs-caret-'+ri+'">'+(hasKids?'▸':'')+'</span>'+(CE[r.name]||'')+' '+escCatHtml(r.name)+'</td>'
          +'<td class="bs-num bs-muted bs-c-bud">'+ff(r.budget)+'</td>'
          +'<td class="bs-num '+(r.actual>0?'bs-act'+(st.key==='over'?' over':''):'bs-zero')+'">'+ff(r.actual)+(r.budget>0?'<span class="bs-m-sub '+(remain>=0?'pos':'neg')+'">'+(remain>=0?'남음 '+ff(remain):'초과 '+ff(-remain))+'</span>':'')+'</td>'
          +'<td class="bs-num bs-rem bs-c-rem '+(remain>=0?'pos':'neg')+'">'+(remain>=0?ff(remain):'초과 '+ff(-remain))+'</td>'
          +'<td class="bs-usage" style="padding-left:18px">'+usageBar(pct,st)+'</td>'
          +'</tr>'+subHtml;
      }).join('')
      +'</tbody></table></div>';
  }
  html+='</div>';
  wrap.innerHTML=html+renderBudTrendHtml(ym);
}

// 예산/목표 카드 하나를 만드는 공용 함수 (지출 섹션과, 나란히 배치되는 수입/저축 섹션이 함께 사용)
function buildBudgetCard(m,groups,sectionEb,sec,isExpense,monthTxs,getHistAvg,ym,curYear){
  var items=groups[m]||[];
  var itemBySub={};
  items.forEach(function(o){itemBySub[o.item.sub]=o;});
  // 소분류 목록은 이제 "BT(예산 항목 템플릿)에 실제로 등록된 것"이 아니라
  // "이 카테고리에 정의된 전체 소분류(CATS[m].s)"를 기준으로 만든다.
  // (예전엔 BT에 한 번도 예산을 입력 안 한 소분류는 카드 자체에서 통째로 빠져서,
  //  "여행" 카테고리에 숙박비만 예산을 넣었을 때 항공권/기타여행비가 안 보이는 문제가 있었음)
  var allSubs=(CATS[m]&&CATS[m].s)||Object.keys(itemBySub);
  var rows=allSubs.map(function(sub){
    var o=itemBySub[sub];
    var key=m+'|'+sub;
    return{i:o?o.i:-1,sub:sub,amount:sectionEb.bySub[key]||0,autoTag:sectionEb.tags[key]};
  });
  var totalBudget=sectionEb.byMid[m]||0;
  var actual=0;
  monthTxs.forEach(function(t){actual+=budgetLineAmt(t,sec.type,m,null);});
  var pct2=totalBudget>0?Math.min(Math.round(actual/totalBudget*100),999):0;
  var over=isExpense&&totalBudget>0&&pct2>100;
  var achieved=!isExpense&&totalBudget>0&&pct2>=100;
  var barColor=isExpense?(pct2>100?'var(--rd)':pct2>80?'var(--yw)':'var(--gn)')
                        :(pct2>=100?'var(--gn)':pct2>=70?'var(--yw)':'var(--rd)');
  var badgeCls=isExpense?(over?'br':'bgy'):(achieved?'bg':(pct2>=70?'bgy':'br'));

  var card=document.createElement('div');card.className='bud-card';
  var head=document.createElement('div');head.className='bud-card-head';
  var name=document.createElement('div');name.className='bud-card-name';
  name.textContent=(CE[m]||'')+' '+m+' ';
  if(totalBudget){var badge=document.createElement('span');badge.className='bk '+badgeCls;badge.style.fontSize='11px';badge.textContent=pct2+'%';name.appendChild(badge);}
  // 카테고리(대분류) 통째로 삭제하는 버튼
  var catDel=document.createElement('button');catDel.className='btn bg2 bsm';catDel.textContent='🗑️';catDel.title='이 카테고리 전체 삭제';
  catDel.style.cssText='padding:1px 5px;margin-left:6px;font-size:11px;vertical-align:middle';
  (function(mm){catDel.onclick=function(ev){ev.stopPropagation();openDeleteCategory(mm,null,ym);};})(m);
  name.appendChild(catDel);
  head.appendChild(name);
  var total=document.createElement('div');total.className='bud-card-total';
  total.innerHTML=totalBudget?('예산 '+ff(totalBudget)+'<span style="display:block;font-size:11px;font-weight:700;color:'+(isExpense?(over?'var(--rd)':'var(--mu2)'):'var(--gn)')+';margin-top:1px">실적 '+ff(actual)+'</span>'):(actual?('미설정<span style="display:block;font-size:11px;font-weight:700;color:var(--mu2);margin-top:1px">실적 '+ff(actual)+'</span>'):'미설정');
  head.appendChild(total);
  card.appendChild(head);
  if(totalBudget){
    var prg=document.createElement('div');prg.className='prg mb8';
    var prb=document.createElement('div');prb.className='prb';prb.style.cssText='width:'+Math.min(pct2,100)+'%;background:'+barColor;
    prg.appendChild(prb);card.appendChild(prg);
  }
  rows.forEach(function(r){
    var act=0;
    monthTxs.forEach(function(t){act+=budgetLineAmt(t,sec.type,m,r.sub);});
    var row=document.createElement('div');row.className='bud-sub-row';
    var info=document.createElement('div');info.className='bud-sub-info';
    var l1=document.createElement('div');l1.className='bud-sub-l1';
    var subName=document.createElement('span');subName.className='bud-sub-name';subName.textContent=r.sub;subName.title=r.sub;
    l1.appendChild(subName);
    // 배지는 아이콘만 보여서 줄바꿈이 생기지 않게 하고, 설명은 마우스를 올리면(폰은 길게 누르면) 툴팁으로 보여준다.
    function addTag(icon,tip){var tg=document.createElement('span');tg.className='bud-tag';tg.textContent=icon;tg.title=tip;l1.appendChild(tg);}
    if(r.autoTag==='prev95')addTag('🔁','전월 실사용액의 95%로 자동 채워졌어요.');
    else if(r.autoTag==='prev100')addTag('🔁','전월 실적과 동일한 금액이 목표로 자동 채워졌어요.');
    else if(r.autoTag==='template')addTag('📌','설정해두신 기본값이 적용됐어요. 이번달만 다르게 하려면 값을 바꾸고 포커스를 옮기세요.');
    info.appendChild(l1);
    row.appendChild(info);
    var histAvg=getHistAvg(m,r.sub,sec.type);
    if(histAvg>0){
      var avgEl=document.createElement('div');avgEl.className='bud-sub-avg';
      avgEl.title='올해('+curYear+') 데이터 기준 월평균 (예산 잡을 때 참고하세요)';
      avgEl.textContent='평균 '+ff(histAvg);
      info.appendChild(avgEl);
    }
    var actEl=document.createElement('span');actEl.className='bud-sub-actual';if(act)actEl.textContent=ff(act);row.appendChild(actEl);
    var inp=document.createElement('input');inp.type='number';inp.value=r.amount||'';inp.placeholder=isExpense?'예산':'목표';inp.min='0';inp.className='bud-sub-input';inp.setAttribute('inputmode','numeric');
    if(r.autoTag)inp.style.borderColor='rgba(8,151,160,.4)';
    (function(ym2,m2,s2){
      inp.onfocus=function(){this.style.borderColor='var(--bl)';};
      inp.onblur=function(){onBud(this,ym2,m2,s2);};
    })(ym,m,r.sub);
    row.appendChild(inp);
    // BT에 아직 등록 안 된 소분류(r.i===-1)여도, 이제 다른 항목들과 똑같이 수정/삭제 버튼을 항상 보여준다.
    // (예전엔 "지울 항목 자체가 없다"는 이유로 숨겼는데, 사용자 입장에선 카드마다 버튼이 있다 없다 하는 게 더 헷갈렸음)
    // 클릭하는 순간, 아직 BT 항목이 없으면 그 자리에서 하나 만들어서(지금 입력값 또는 0원) 정상적인 수정/삭제 흐름을 타게 한다.
    var editBtn=document.createElement('button');editBtn.className='btn bg2 bsm';editBtn.textContent='⚙️';editBtn.classList.add('bud-ib');editBtn.title='항목 수정';
    (function(ii,mid2,sub2,curAmt){
      editBtn.onclick=function(){
        var realIdx=ii;
        if(realIdx<0){
          realIdx=BT.length;
          addBudgetTemplateItem({mid:mid2,sub:sub2,amount:curAmt||0});
        }
        openEditBudgetItem(realIdx);
      };
    })(r.i,m,r.sub,r.amount);
    row.appendChild(editBtn);
    var delBtn=document.createElement('button');delBtn.className='btn bg2 bsm';delBtn.textContent='🗑️';delBtn.classList.add('bud-ib');delBtn.title='항목 삭제';
    // 🗑️는 이제 "카테고리 완전 삭제"(내역은 다른 카테고리로 이동) 또는 "예산 설정만 삭제" 중에서 고르는 창을 연다.
    // (예전엔 예산 금액 항목만 지워서, 카테고리 목록에 행이 그대로 남아 "삭제가 안 되는" 것처럼 보였음)
    (function(mid2,sub2){
      delBtn.onclick=function(){openDeleteCategory(mid2,sub2,ym);};
    })(m,r.sub);
    row.appendChild(delBtn);
    card.appendChild(row);
  });
  return card;
}
function renderBud(){
  var ym=gYM();var sm=getMonthSummary(ym);
  var container=document.getElementById('d-bud');
  var warnEl=document.getElementById('d-bud-warn');
  container.innerHTML='';
  if(warnEl)warnEl.innerHTML='';

  // 유효하지 않은 항목(카테고리 개편으로 mid/sub가 사라짐) 분리
  var validItems=[],invalidItems=[];
  BT.forEach(function(item,i){
    if(isBTItemValid(item))validItems.push({item:item,i:i});
    else invalidItems.push({item:item,i:i});
  });

  var eb={'지출':getEffectiveBudget(ym,'지출'),'수입':getEffectiveBudget(ym,'수입'),'저축':getEffectiveBudget(ym,'저축')};
  // 이 달 거래를 한 번만 가져와서(비용이 큰 localStorage 조회+필터링) 아래에서 재사용 - 카테고리/소분류별로 매번 다시 조회하면 렌더링이 느려짐
  var monthTxs=getTxs(ym);
  var savActual=0;
  monthTxs.forEach(function(t){if(t.type==='저축')savActual+=Number(t.amount)||0;});
  renderBudMonthSummary(ym,eb,sm,savActual);

  // 항목별 "올해 월평균 실적" 계산용 (예산 잡을 때 참고하라고 보여줌) - 당해년도 데이터만 사용
  var curYear=ym.slice(0,4);
  var yearTxs=(loadDB().txs||[]).filter(function(t){return t.date&&t.date.slice(0,4)===curYear;});
  var yearMonthsCount=getAllMonths().filter(function(m){return m.slice(0,4)===curYear;}).length||1;
  function getHistAvg(mid,sub,type){
    var sum=0;
    yearTxs.forEach(function(t){sum+=budgetLineAmt(t,type,mid,sub);});
    return Math.round(sum/yearMonthsCount);
  }

  if(invalidItems.length&&warnEl){
    var warn=document.createElement('div');
    warn.className='card mb12';
    warn.style.cssText='border:1px solid rgba(239,68,68,.4);background:rgba(239,68,68,.06)';
    var wt=document.createElement('div');
    wt.style.cssText='font-size:13px;font-weight:800;color:var(--rd);margin-bottom:8px';
    wt.textContent='⚠️ 카테고리 개편으로 사라진 예산 항목 ('+invalidItems.length+'개)';
    warn.appendChild(wt);
    var wd=document.createElement('div');
    wd.style.cssText='font-size:11px;color:var(--mu);margin-bottom:10px';
    wd.textContent='아래 항목이 가리키는 대분류/소분류가 더 이상 없어서 반영되지 않고 있어요. 새 카테고리로 다시 설정하거나 삭제해주세요.';
    warn.appendChild(wd);
    invalidItems.forEach(function(o){
      var row=document.createElement('div');
      row.style.cssText='display:flex;align-items:center;gap:8px;background:var(--sf2);border-radius:8px;padding:8px 10px;margin-bottom:6px';
      row.innerHTML='<span style="font-size:12px;color:var(--rd);font-weight:700;flex:1">'+(o.item.mid||'?')+' &gt; '+(o.item.sub||'?')+'</span>'
        +'<span style="font-size:11px;color:var(--mu)">기본 '+ff(o.item.amount||0)+'</span>';
      var editBtn=document.createElement('button');editBtn.className='btn bg2 bsm';editBtn.textContent='⚙️ 재설정';editBtn.style.cssText='padding:4px 8px';
      (function(ii){editBtn.onclick=function(){openEditBudgetItem(ii);};})(o.i);
      row.appendChild(editBtn);
      var delBtn=document.createElement('button');delBtn.className='btn bg2 bsm';delBtn.textContent='🗑️';delBtn.style.cssText='padding:4px 8px';
      (function(ii){delBtn.onclick=function(){deleteBudgetTemplateItem(ii);};})(o.i);
      row.appendChild(delBtn);
      warn.appendChild(row);
    });
    warnEl.appendChild(warn);
  }

  if(!validItems.length){
    container.innerHTML='<div class="em">🎯 아직 예산/목표 항목이 없어요. 위 "＋ 항목추가"로 지출 예산은 물론, 수입·저축 목표도 추가해보세요.</div>';
    return;
  }

  var sections=[
    {type:'지출',title:'🎯 지출 예산'},
    {type:'수입',title:'💰 수입 목표'},
    {type:'저축',title:'🏦 저축 목표'}
  ];

  // 수입/저축은 각각 대분류가 하나뿐이라 카드가 1개씩만 나오는데, 예전엔 섹션 헤더가 grid-column:1/-1이라
  // 항상 줄바꿈이 생겨서 세로로 떨어져 보였음. 이제 이 둘만 한 줄에 반반(2열)으로 나란히 배치한다.
  var incSec=sections[1],savSec=sections[2];
  var incItems=validItems.filter(function(o){var c=CATS[o.item.mid];return c&&c.p===incSec.type;});
  var savItems=validItems.filter(function(o){var c=CATS[o.item.mid];return c&&c.p===savSec.type;});
  if(incItems.length||savItems.length){
    var pairWrap=document.createElement('div');
    pairWrap.className='bud-pair-wrap';
    pairWrap.style.cssText='grid-column:1/-1;display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:8px';
    container.appendChild(pairWrap);
    [{sec:incSec,items:incItems},{sec:savSec,items:savItems}].forEach(function(pair){
      if(!pair.items.length)return;
      var col=document.createElement('div');
      var sectionEb=eb[pair.sec.type];
      var isExpense=false;
      var secHead=document.createElement('div');
      secHead.style.cssText='font-size:13px;font-weight:800;color:var(--tx);margin-bottom:8px;padding-bottom:6px;border-bottom:2px solid var(--bd)';
      secHead.textContent=pair.sec.title;
      col.appendChild(secHead);
      var groups={};
      pair.items.forEach(function(o){
        var m=o.item.mid;
        if(!groups[m])groups[m]=[];
        groups[m].push(o);
      });
      Object.keys(groups).forEach(function(m){
        col.appendChild(buildBudgetCard(m,groups,sectionEb,pair.sec,isExpense,monthTxs,getHistAvg,ym,curYear));
      });
      pairWrap.appendChild(col);
    });
  }

  sections.forEach(function(sec){
    if(sec.type==='수입'||sec.type==='저축')return; // 위에서 이미 나란히 처리함
    var itemsOfType=validItems.filter(function(o){var c=CATS[o.item.mid];return c&&c.p===sec.type;});
    if(!itemsOfType.length)return;
    var sectionEb=eb[sec.type];
    var isExpense=sec.type==='지출';

    var secHead=document.createElement('div');
    secHead.style.cssText='grid-column:1/-1;font-size:13px;font-weight:800;color:var(--tx);margin:18px 0 8px;padding-bottom:6px;border-bottom:2px solid var(--bd)';
    secHead.textContent=sec.title;
    container.appendChild(secHead);

    var groups={};
    itemsOfType.forEach(function(o){
      var m=o.item.mid;
      if(!groups[m])groups[m]=[];
      groups[m].push(o);
    });

    Object.keys(groups).forEach(function(m){
      container.appendChild(buildBudgetCard(m,groups,sectionEb,sec,isExpense,monthTxs,getHistAvg,ym,curYear));
    });
  });
}

// ── 예산 항목 추가/수정/삭제 모달 ──────────────────────────────
function budgetMidOptions(selectedMid){
  var expOpts=Object.keys(CATS).filter(function(m){return CATS[m].p==='지출';}).map(function(m){
    return'<option value="'+m+'"'+(m===selectedMid?' selected':'')+'>'+m+'</option>';
  }).join('');
  var incOpts=Object.keys(CATS).filter(function(m){return CATS[m].p==='수입';}).map(function(m){
    return'<option value="'+m+'"'+(m===selectedMid?' selected':'')+'>'+m+'</option>';
  }).join('');
  var savOpts=Object.keys(CATS).filter(function(m){return CATS[m].p==='저축';}).map(function(m){
    return'<option value="'+m+'"'+(m===selectedMid?' selected':'')+'>'+m+'</option>';
  }).join('');
  return'<optgroup label="지출(예산)">'+expOpts+'</optgroup><optgroup label="수입(목표)">'+incOpts+'</optgroup><optgroup label="저축(목표)">'+savOpts+'</optgroup>';
}
function fillBudgetSubOptions(selId,mid,selectedSub){
  var el=document.getElementById(selId);if(!el)return;
  var cat=CATS[mid];
  var subs=cat?cat.s:[];
  // select가 아니라 datalist를 쓰는 input인 경우(자유 입력 지원)
  if(el.tagName==='DATALIST'){
    el.innerHTML=subs.map(function(s){return'<option value="'+s+'">';}).join('');
    return;
  }
  el.innerHTML=subs.map(function(s){return'<option value="'+s+'"'+(s===selectedSub?' selected':'')+'>'+s+'</option>';}).join('');
}
// 새 대분류 생성 미니폼을 펼치거나 접는다 (예산 항목 추가/수정 모달 공용)
function toggleNewCatForm(prefix){
  var el=document.getElementById(prefix+'-newcat-form');
  if(!el)return;
  el.style.display=el.style.display==='none'?'block':'none';
}
function confirmNewCategory(prefix,midSelId,subDatalistId){
  var name=document.getElementById(prefix+'-newcat-name').value.trim();
  var p=document.getElementById(prefix+'-newcat-type').value;
  var icon=document.getElementById(prefix+'-newcat-icon').value.trim()||'📌';
  var color=document.getElementById(prefix+'-newcat-color').value;
  var res=addUserCategory(name,p,icon,color);
  if(!res.ok){showToast('⚠️ '+res.msg);return;}
  showToast('✅ "'+name+'" 카테고리를 만들었어요!');
  var midEl=document.getElementById(midSelId);
  if(midEl){
    midEl.innerHTML=budgetMidOptions(name);
    midEl.value=name;
    fillBudgetSubOptions(subDatalistId,name);
  }
  document.getElementById(prefix+'-newcat-form').style.display='none';
  document.getElementById(prefix+'-newcat-name').value='';
}
function openAddBudgetItem(){
  var existing=document.getElementById('add-bud-md');if(existing)existing.remove();
  var mids=Object.keys(CATS).filter(function(m){return CATS[m].p==='지출';});
  var defMid=mids[0];
  var md=document.createElement('div');md.className='mdbg on';md.id='add-bud-md';
  md.innerHTML='<div class="md">'
    +'<div class="mdh"><h3>➕ 예산 항목 추가</h3><button class="mdc" onclick="document.getElementById(\'add-bud-md\').remove()">✕</button></div>'
    +'<div class="fg c2">'
    +'<div><label>대분류</label><select id="abud-mid" onchange="fillBudgetSubOptions(\'abud-sub-dl\',this.value)" class="md-input">'+budgetMidOptions(defMid)+'</select></div>'
    +'<div><label>소분류 <span style="font-weight:400;color:var(--mu);font-size:11px">(직접 입력 가능)</span></label><input type="text" id="abud-sub" list="abud-sub-dl" placeholder="예: 세차" class="md-input"><datalist id="abud-sub-dl"></datalist></div>'
    +'</div>'
    +'<div style="margin-top:4px"><a href="javascript:void(0)" onclick="toggleNewCatForm(\'abud\')" style="font-size:11px;color:var(--bl)">➕ 새 대분류 만들기</a></div>'
    +'<div id="abud-newcat-form" style="display:none;background:var(--sf2);border-radius:var(--rs);padding:10px;margin-top:8px">'
    +'<div class="fg c2">'
    +'<div><label style="font-size:11px">카테고리 이름</label><input type="text" id="abud-newcat-name" placeholder="예: 자기계발" class="md-input-sm"></div>'
    +'<div><label style="font-size:11px">종류</label><select id="abud-newcat-type" class="md-input-sm"><option value="지출">지출</option><option value="수입">수입</option><option value="저축">저축</option></select></div>'
    +'</div>'
    +'<div class="fg c2" style="margin-top:6px">'
    +'<div><label style="font-size:11px">아이콘(이모지)</label><input type="text" id="abud-newcat-icon" placeholder="📌" maxlength="4" class="md-input-sm"></div>'
    +'<div><label style="font-size:11px">색상</label><input type="color" id="abud-newcat-color" value="#64748b" style="width:100%;height:32px;background:var(--sf);border:1px solid var(--bd2);border-radius:var(--rs);cursor:pointer"></div>'
    +'</div>'
    +'<button class="btn bpu2 bsm" style="width:100%;margin-top:8px" onclick="confirmNewCategory(\'abud\',\'abud-mid\',\'abud-sub-dl\')">＋ 카테고리 만들기</button>'
    +'</div>'
    +'<div style="margin-top:10px"><label>기본 금액(원) · 지출=예산 / 수입·저축=목표</label><input type="number" id="abud-amt" placeholder="예: 100000" class="md-input"></div>'
    +'<div style="font-size:11px;color:var(--mu);margin-top:6px">매달 이 금액이 기본으로 적용돼요. 특정 달만 다르게 하고 싶으면 예산탭에서 그 달 값만 수정하면 돼요.</div>'
    +'<div class="fx g8 mt8">'
    +'<button class="btn bp" onclick="confirmAddBudgetItem()">💾 추가</button>'
    +'<button class="btn bg2" onclick="document.getElementById(\'add-bud-md\').remove()">취소</button>'
    +'</div>'
    +'</div>';
  document.body.appendChild(md);
  fillBudgetSubOptions('abud-sub',defMid);
}
function confirmAddBudgetItem(){
  var mid=document.getElementById('abud-mid').value;
  var sub=document.getElementById('abud-sub').value.trim();
  if(!sub){showToast('⚠️ 소분류를 입력해주세요.');return;}
  if(BT.some(function(b){return b.mid===mid&&b.sub===sub;})){showToast('⚠️ 이미 추가된 항목이에요.');return;}
  // 아직 카테고리 트리(CATS)에 없는 소분류 이름이면(직접 입력) 그 대분류에 새 소분류로 등록
  var cat=CATS[mid];
  if(cat&&cat.s.indexOf(sub)<0){
    var subRes=addSubCategory(mid,sub);
    if(!subRes.ok){showToast('⚠️ '+subRes.msg);return;}
  }
  var amount=Number(document.getElementById('abud-amt').value)||0;
  addBudgetTemplateItem({mid:mid,sub:sub,amount:amount});
  document.getElementById('add-bud-md').remove();
  renderBud();
  showToast('✅ 예산 항목 추가됐어요!');
}
function openEditBudgetItem(i){
  var item=BT[i];if(!item)return;
  var existing=document.getElementById('edit-bud-md');if(existing)existing.remove();
  var valid=isBTItemValid(item);
  var mids=Object.keys(CATS).filter(function(m){return CATS[m].p==='지출';});
  var defMid=valid?item.mid:mids[0];
  var md=document.createElement('div');md.className='mdbg on';md.id='edit-bud-md';
  md.innerHTML='<div class="md">'
    +'<div class="mdh"><h3>⚙️ 예산 항목 수정</h3><button class="mdc" onclick="document.getElementById(\'edit-bud-md\').remove()">✕</button></div>'
    +(valid?'':'<div class="al inf mb8" style="font-size:11px;color:var(--rd)">이전 카테고리("'+item.mid+' &gt; '+item.sub+'")가 더 이상 없어서, 새 대분류/소분류를 다시 선택해주세요.</div>')
    +'<div class="fg c2">'
    +'<div><label>대분류</label><select id="ebud-mid" onchange="fillBudgetSubOptions(\'ebud-sub-dl\',this.value)" class="md-input">'+budgetMidOptions(defMid)+'</select></div>'
    +'<div><label>소분류 <span style="font-weight:400;color:var(--mu);font-size:11px">(직접 입력 가능)</span></label><input type="text" id="ebud-sub" list="ebud-sub-dl" value="'+(valid?item.sub:'')+'" class="md-input"><datalist id="ebud-sub-dl"></datalist></div>'
    +'</div>'
    +'<div style="margin-top:4px"><a href="javascript:void(0)" onclick="toggleNewCatForm(\'ebud\')" style="font-size:11px;color:var(--bl)">➕ 새 대분류 만들기</a></div>'
    +'<div id="ebud-newcat-form" style="display:none;background:var(--sf2);border-radius:var(--rs);padding:10px;margin-top:8px">'
    +'<div class="fg c2">'
    +'<div><label style="font-size:11px">카테고리 이름</label><input type="text" id="ebud-newcat-name" placeholder="예: 자기계발" class="md-input-sm"></div>'
    +'<div><label style="font-size:11px">종류</label><select id="ebud-newcat-type" class="md-input-sm"><option value="지출">지출</option><option value="수입">수입</option><option value="저축">저축</option></select></div>'
    +'</div>'
    +'<div class="fg c2" style="margin-top:6px">'
    +'<div><label style="font-size:11px">아이콘(이모지)</label><input type="text" id="ebud-newcat-icon" placeholder="📌" maxlength="4" class="md-input-sm"></div>'
    +'<div><label style="font-size:11px">색상</label><input type="color" id="ebud-newcat-color" value="#64748b" style="width:100%;height:32px;background:var(--sf);border:1px solid var(--bd2);border-radius:var(--rs);cursor:pointer"></div>'
    +'</div>'
    +'<button class="btn bpu2 bsm" style="width:100%;margin-top:8px" onclick="confirmNewCategory(\'ebud\',\'ebud-mid\',\'ebud-sub-dl\')">＋ 카테고리 만들기</button>'
    +'</div>'
    +'<div style="margin-top:10px"><label>기본 금액(원) · 지출=예산 / 수입·저축=목표</label><input type="number" id="ebud-amt" value="'+(item.amount||0)+'" class="md-input"></div>'
    +'<div class="fx g8 mt8">'
    +'<button class="btn bp" onclick="confirmEditBudgetItem('+i+')">💾 저장</button>'
    +'<button class="btn bg2" onclick="document.getElementById(\'edit-bud-md\').remove()">취소</button>'
    +'</div>'
    +'</div>';
  document.body.appendChild(md);
  fillBudgetSubOptions('ebud-sub-dl',defMid,valid?item.sub:null);
}
function confirmEditBudgetItem(i){
  var mid=document.getElementById('ebud-mid').value;
  var sub=document.getElementById('ebud-sub').value.trim();
  if(!sub){showToast('⚠️ 소분류를 입력해주세요.');return;}
  if(BT.some(function(b,idx){return idx!==i&&b.mid===mid&&b.sub===sub;})){showToast('⚠️ 이미 있는 항목이에요.');return;}
  var oldItem=BT[i];
  var isRename=oldItem&&oldItem.mid===mid&&oldItem.sub&&oldItem.sub!==sub;
  var renameCount=0;
  if(isRename){
    renameCount=(loadDB().txs||[]).filter(function(t){return t.mid===mid&&t.sub===oldItem.sub;}).length;
  }
  // 소분류 이름 자체를 바꾼 경우(같은 대분류 안에서 sub만 달라짐), 예전 이름으로 이미 입력된 거래들도
  // 물어보고 새 이름으로 일괄 변경한다. 예전엔 예산 항목 이름만 바뀌고 과거 거래는 그대로라,
  // "이름을 바꿨는데 예전 내역이 안 따라온다"는 문제가 있었음.
  if(isRename&&renameCount>0){
    if(!confirm('"'+mid+' > '+oldItem.sub+'"로 이미 입력된 거래 '+renameCount+'건이 있어요.\n이 거래들도 전부 "'+mid+' > '+sub+'"로 함께 바꿀까요?\n(취소하면 예산 항목 이름만 바뀌고, 기존 거래는 그대로 유지돼요)'))isRename=false;
  }
  var cat=CATS[mid];
  if(cat&&cat.s.indexOf(sub)<0){
    var subRes=addSubCategory(mid,sub);
    if(!subRes.ok){showToast('⚠️ '+subRes.msg);return;}
  }
  var amount=Number(document.getElementById('ebud-amt').value)||0;
  updateBudgetTemplateItem(i,{mid:mid,sub:sub,amount:amount});
  if(isRename&&renameCount>0){
    var db=loadDB();
    (db.txs||[]).forEach(function(t){if(t.mid===mid&&t.sub===oldItem.sub)t.sub=sub;});
    saveDB(db);
  }
  // 이름 변경이 확정된 경우, 예전 이름("커피" 등)을 아직 쓰는 거래나 다른 예산 항목이
  // 하나도 안 남았으면 카테고리 목록(CATS)에서도 예전 이름을 완전히 지운다.
  // (안 지우면 "커피"와 "커피/음료"가 카테고리 목록에 둘 다 남아서, 새 거래 입력할 때 예전 이름이 계속 자동완성에 뜨는 문제가 있었음)
  if(isRename){
    removeSubCategoryIfUnused(mid,oldItem.sub,i,sub);
  }
  document.getElementById('edit-bud-md').remove();
  renderBud();
  showToast(isRename&&renameCount>0?('✅ 예산 항목과 거래 '+renameCount+'건을 함께 수정했어요!'):'✅ 예산 항목 수정됐어요!');
}
function deleteBudgetTemplateItem(i){
  var item=BT[i];if(!item)return;
  if(!confirm('"'+(item.mid||'?')+' > '+(item.sub||'?')+'" 예산 항목을 삭제할까요?'))return;
  removeBudgetTemplateItem(i);
  renderBud();
  showToast('🗑️ 삭제됐어요.');
}

// ── 지난달 변동지출 95%로 예산 일괄설정 (고정지출은 건드리지 않음) ──
function openBulkVarBudget(){
  var ym=gYM();var prevYm=getPrevYM(ym);
  var prevTxs=getTxs(prevYm).filter(function(t){return t.type==='지출'&&!isFixed(t)&&!isInvestLossTx(t);});
  var sums={};
  prevTxs.forEach(function(t){
    var key=t.mid+'|'+t.sub;
    sums[key]=(sums[key]||0)+(Number(t.amount)||0);
  });
  var proposals=Object.keys(sums).map(function(key){
    var parts=key.split('|');var mid=parts[0],sub=parts[1];
    var actual=sums[key];
    var suggested=Math.round(actual*0.95/1000)*1000;
    var btIdx=BT.findIndex(function(b){return b.mid===mid&&b.sub===sub;});
    var oldAmt=btIdx>=0?(BT[btIdx].amount||0):null;
    return{mid:mid,sub:sub,actual:actual,suggested:suggested,btIdx:btIdx,oldAmt:oldAmt};
  }).sort(function(a,b){return b.actual-a.actual;});

  if(!proposals.length){showToast('📭 '+prevYm+'에 변동 지출 내역이 없어요.');return;}

  var existing=document.getElementById('bulk-bud-md');if(existing)existing.remove();
  var md=document.createElement('div');md.className='mdbg on';md.id='bulk-bud-md';
  var totalActual=proposals.reduce(function(s,p){return s+p.actual;},0);
  var totalSuggested=proposals.reduce(function(s,p){return s+p.suggested;},0);
  var rows=proposals.map(function(p,i){
    var changeNote=p.oldAmt===null?'<span class="bk bcy" style="font-size:10.5px">신규</span>':(p.oldAmt!==p.suggested?'<span class="bk bgy" style="font-size:10.5px">'+ff(p.oldAmt)+' → 변경</span>':'<span class="bk bg2" style="font-size:10.5px">동일</span>');
    return'<label style="display:flex;align-items:center;gap:8px;padding:6px 4px;border-bottom:1px solid var(--bd);cursor:pointer">'
      +'<input type="checkbox" class="bulk-bud-chk" data-idx="'+i+'" checked style="width:15px;height:15px">'
      +'<span style="flex:1;font-size:12px">'+(CE[p.mid]||'')+' '+p.mid+' &gt; '+p.sub+'</span>'
      +'<span style="font-size:11px;color:var(--mu)">'+prevYm.split('-')[1]+'월 '+ff(p.actual)+'</span>'
      +'<span style="font-size:12px;font-weight:700;color:var(--pu);min-width:80px;text-align:right">'+ff(p.suggested)+'</span>'
      +changeNote
      +'</label>';
  }).join('');
  md.innerHTML='<div class="md" style="max-width:560px">'
    +'<div class="mdh"><h3>🪄 '+prevYm+' 변동지출 95%로 예산 설정</h3><button class="mdc" onclick="document.getElementById(\'bulk-bud-md\').remove()">✕</button></div>'
    +'<div style="font-size:11px;color:var(--mu);margin-bottom:8px">'+prevYm+'에 <strong>고정거래로 등록되지 않은</strong> 변동 지출만 대상으로, 실사용액의 95%를 '+ym+' 예산 기본값으로 제안해요. 필요없는 항목은 체크 해제하세요.</div>'
    +'<div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:8px;padding:8px;background:var(--sf2);border-radius:8px">'
    +'<span>'+prevYm+' 변동지출 합계 <strong>'+ff(totalActual)+'</strong></span>'
    +'<span>→ 제안 총액 <strong style="color:var(--pu)">'+ff(totalSuggested)+'</strong></span>'
    +'</div>'
    +'<div style="max-height:340px;overflow-y:auto">'+rows+'</div>'
    +'<div class="fx g8 mt8">'
    +'<button class="btn bp" onclick="confirmBulkVarBudget()">💾 선택 항목 적용</button>'
    +'<button class="btn bg2" onclick="document.getElementById(\'bulk-bud-md\').remove()">취소</button>'
    +'</div>'
    +'</div>';
  document.body.appendChild(md);
  window._bulkBudProposals=proposals;
}
function confirmBulkVarBudget(){
  var proposals=window._bulkBudProposals||[];
  var checked=Array.prototype.slice.call(document.querySelectorAll('.bulk-bud-chk:checked'));
  var applied=0;
  checked.forEach(function(chk){
    var p=proposals[Number(chk.dataset.idx)];if(!p)return;
    if(p.btIdx>=0){
      updateBudgetTemplateItem(p.btIdx,{mid:p.mid,sub:p.sub,amount:p.suggested});
    }else{
      addBudgetTemplateItem({mid:p.mid,sub:p.sub,amount:p.suggested});
    }
    applied++;
  });
  document.getElementById('bulk-bud-md').remove();
  renderBud();
  showToast('✅ '+applied+'개 항목 예산 반영됐어요!');
}

function onBud(el,ym,m,s){
  var raw=el.value.trim();
  if(raw===''){
    // 입력칸을 완전히 비우면 "이번달 특이값 없음"으로 되돌린다 (기본값/전월기준 자동채움으로 복귀)
    el.style.borderColor='var(--bl)';
    clearBudgetItem(ym,m,s);
    el.style.borderColor='var(--gn)';
    setTimeout(function(){el.style.borderColor='';renderBud();},700);
    return;
  }
  var a=Number(raw);
  if(isNaN(a)||a<0)return; // 숫자가 아니거나 음수면 무시 (0은 정상적으로 저장돼야 함)
  el.style.borderColor='var(--bl)';
  saveBudgetItem(ym,m,s,a);
  el.style.borderColor='var(--gn)';
  setTimeout(function(){el.style.borderColor='';renderBud();},700);
}
// ── 자산 탭 서브탭(개요/절세/리스크) 전환. 마지막 선택은 이 기기에 기억 ──────────────────────────────
var AST_SUB_KEY='gaegyebu_ast_sub',AST_SUBS=['overview','tax','risk'];
function switchAstSub(name){
  if(AST_SUBS.indexOf(name)<0)name='overview';
  if(name==='tax'){try{renderTaxHub();}catch(e){console.error('[가계부] 절세 화면 오류',e);}}
  AST_SUBS.forEach(function(k){
    var panel=document.getElementById('ast-panel-'+k);if(panel)panel.style.display=(k===name?'':'none');
    var tab=document.getElementById('ast-sub-'+k);if(tab)tab.classList.toggle('on',k===name);
  });
  try{localStorage.setItem(AST_SUB_KEY,name);}catch(e){}
}
function restoreAstSub(){var v=null;try{v=localStorage.getItem(AST_SUB_KEY);}catch(e){}switchAstSub(v||'overview');}
// ── 주식 탭 서브탭(개요=월별 주식계좌·실현손익 / 보유 현황=토스 연동 종목 / 분석 / 공모주) 전환. 마지막 선택은 이 기기에 기억 ──
var STK_SUB_KEY='gaegyebu_stk_sub',STK_SUBS=['overview','hold','ana','ipo'];
function switchStkSub(name){
  if(STK_SUBS.indexOf(name)<0)name='overview';
  if(name==='ana')try{renderStockAna();}catch(e){console.error('[가계부] 주식 분석 오류',e);}
  if(name==='ipo')try{renderIpo();}catch(e){console.error('[가계부] 공모주 오류',e);}
  STK_SUBS.forEach(function(k){
    var panel=document.getElementById('stk-panel-'+k);if(panel)panel.style.display=(k===name?'':'none');
    var tab=document.getElementById('stk-sub-'+k);if(tab)tab.classList.toggle('on',k===name);
  });
  try{localStorage.setItem(STK_SUB_KEY,name);}catch(e){}
  if(name==='hold'&&_tossChart&&_tossChart.resize){try{_tossChart.resize();}catch(e){}} // 숨겨진 채 그려진 차트 크기 바로잡기
}
function restoreStkSub(){var v=null;try{v=localStorage.getItem(STK_SUB_KEY);}catch(e){}switchStkSub(v||'overview');}
// 부채·리스크 탭을 열지 않아도 위험 신호가 보이도록 하위 탭에 배지를 붙인다.
// 기준은 레버리지 카드와 똑같다(부채 ÷ 순자산: 20% 미만 안전 / 40% 미만 주의 / 그 이상 위험).
function updateAstRiskBadge(r){
  var b=document.getElementById('ast-risk-badge');if(!b)return;
  if(!r||r.td<=0){b.style.display='none';b.textContent='';return;}
  var ratio=r.nw>0?Math.round(r.td/r.nw*100):999;
  if(ratio<40){b.style.display='none';b.textContent='';return;}
  b.style.display='';b.textContent=ratio>=999?'위험':ratio+'%';
  b.title='부채 ÷ 순자산 = '+(ratio>=999?'순자산 0 이하':ratio+'%')+' · 40% 이상이면 위험 구간이에요';
}
// 자산 탭 맨 위 안내: 이 달 순자산에 "과거 이름으로 남은 부채"가 어떻게 반영됐는지(없으면 표시 안 함)
function renderAstLegacyNote(ym,am){
  var lg=getLegacyDebts(am);
  if(!(lg.card>0||lg.car>0||lg.cardDup))return'';
  var rows=[];
  if(lg.card>0)rows.push('<span class="lg-chip">💳 신용카드 미결제 <b>'+ff(lg.card)+'</b> <span class="s">카드별 항목이 생기기 전 기록 · 부채에 포함</span></span>');
  if(lg.cardDup)rows.push('<span class="lg-chip dim">💳 신용카드 미결제 '+ff(lg.cardRaw)+' <span class="s">카드별 항목과 같은 부채라 중복 제외</span></span>');
  if(lg.car>0)rows.push('<span class="lg-chip">🚗 자동차 할부 잔액 <b>'+ff(lg.car)+'</b> <span class="s">할부 계산 대신 이 값을 부채로 사용</span></span>');
  return'<div class="flow-check lg-note" data-card="'+lg.card+'" data-car="'+lg.car+'"><div class="flow-check-top"><b>📜 과거 이름으로 기록된 부채 반영</b></div><div class="flow-chips" style="margin-top:6px">'+rows.join('')+'</div></div>';
}
// ── 자산 탭: 흐름(전월 대비 · 변화 원인 · 목표 · 입력 체크) ───────────────────────────
function ymDiff(a,b){return(Number(b.slice(0,4))-Number(a.slice(0,4)))*12+(Number(b.slice(5,7))-Number(a.slice(5,7)));}
function addMonthsYM(ym,n){var y=Number(ym.slice(0,4)),m=Number(ym.slice(5,7))-1+n;y+=Math.floor(m/12);m=((m%12)+12)%12;return y+'-'+pad2(m+1);}
// ym보다 앞서 자산 값이 입력된 가장 가까운 달(전월에 입력이 없어도 그 이전 달을 찾는다)
function getPrevAssetYM(ym){
  var assets=loadDB().assets||{};
  var ms=Object.keys(assets).filter(function(m){return m<ym&&Object.keys(assets[m]||{}).length;}).sort();
  return ms.length?ms[ms.length-1]:null;
}
// 월별 순자산 시계열(자산 값이 입력된 달만, ym까지)
function getNWSeries(ym){
  var assets=loadDB().assets||{};
  return Object.keys(assets).filter(function(m){return m<=ym&&Object.keys(assets[m]||{}).length;}).sort().map(function(m){
    var r=calcNW(assets[m],m);return{ym:m,nw:r.nw,ta:r.ta,td:r.td};
  });
}
function astKpiChg(cur,prev,invert,hasPrev){
  if(!hasPrev||prev==null)return'';
  var d=cur-prev;
  if(!d)return'전월과 같아요';
  var good=invert?d<0:d>0;
  return'<span style="color:'+(good?'var(--gn)':'var(--rd)')+';font-weight:700">'+(d>0?'▲ +':'▼ −')+f(Math.abs(d))+'</span> 전월 대비'+(prev?' ('+(d>0?'+':'−')+Math.abs(d/prev*100).toFixed(1)+'%)':'');
}
// 순자산 흐름 카드: 지난달 → 이번달 변화를 "저축(수입−지출)"과 "자산 평가·기타 변동"으로 나누고, 목표 진행/도달 예상/추이 그래프를 보여준다.
function renderAstFlowCard(ym,r,prevYM,prevR){
  var series=getNWSeries(ym).slice(-12);
  var am=getAssets(ym);
  var hasSnap=Object.keys(am).length>0;
  var missCount=0;
  var h='<div class="flow-card"><div class="flow-title">📈 순자산 흐름 <span class="sub">· '+ym+' 기준</span></div>';
  // ① 지난달 → 이번달 변화 분해
  if(hasSnap&&prevYM&&prevR){
    var months=getAllMonths().filter(function(m){return m>prevYM&&m<=ym;});
    var inc=0,exp=0;months.forEach(function(m){var s=getMonthSummary(m);inc+=s.income;exp+=s.expense;});
    var saving=inc-exp,dn=r.nw-prevR.nw;
    var prevAm=getAssets(prevYM);
    // 이 달에 아직 입력하지 않은 항목은 0으로 계산돼서, 지난 기록에 값이 있던 항목이 통째로 사라진 것처럼 순자산이 줄어 보인다.
    // 이 착시를 "평가 변동"으로 잘못 설명하지 않도록 따로 떼어서 보여준다.
    var missEffect=0;
    AI.forEach(function(a){
      if(a.autoSub)return;
      if(am[a.n]===undefined&&prevAm[a.n]!==undefined){var pv0=Number(prevAm[a.n])||0;if(pv0){missEffect+=a.d?pv0:-pv0;missCount++;}}
    });
    var other=dn-saving-missEffect;
    var stockD=(Number(am['주식계좌'])||0)-(Number(prevAm['주식계좌'])||0);
    var mx=Math.max(Math.abs(saving),Math.abs(other),Math.abs(missEffect),1);
    function brow(label,v,note,colorOverride){
      var col=colorOverride||(v>=0?'var(--gn)':'var(--rd)');
      return'<div class="flow-row"><span class="l">'+label+'</span><span class="bar"><i style="width:'+Math.round(Math.abs(v)/mx*100)+'%;background:'+col+'"></i></span><span class="v" style="color:'+col+'">'+(v>=0?'+':'−')+f(Math.abs(v))+'</span></div>'+(note?'<div class="flow-note">'+note+'</div>':'');
    }
    var dom=Math.abs(saving)>=Math.abs(other);
    var msg=dn>=0
      ?'순자산이 <b>'+f(dn)+'</b> 늘었어요 — '+(dom?'대부분 <b>저축(수입−지출)</b> 덕분이에요':'대부분 <b>자산 평가 변동</b> 덕분이에요')
      :'순자산이 <b>'+f(-dn)+'</b> 줄었어요 — '+(dom?'<b>지출이 수입보다 많았기</b> 때문이에요':'대부분 <b>자산 평가 변동(주식 등)</b> 때문이에요');
    if(missCount)msg=(dn>=0?'순자산이 <b>'+f(dn)+'</b> 늘어 보여요':'순자산이 <b>'+f(-dn)+'</b> 줄어 보여요')+' — 그런데 <b>아직 입력 안 한 항목 '+missCount+'개</b>(지난 기록 합계 '+f(Math.abs(missEffect))+')가 빠져 있어서 실제와 달라요. 위 <b>"채우기"</b>를 먼저 눌러보세요';
    h+='<div class="flow-msg" style="border-color:'+(dn>=0?'var(--gn)':'var(--rd)')+'">'+(dn>=0?'📈 ':'📉 ')+msg+'</div>'
      +'<div class="flow-bridge">'
      +'<div class="flow-row"><span class="l">지난 기록('+prevYM+') 순자산</span><span class="bar"></span><span class="v">'+f(prevR.nw)+'</span></div>'
      +brow('＋ 저축(수입 − 지출)',saving,'수입 '+f(inc)+' − 지출 '+f(exp)+(months.length>1?' ('+months.length+'개월 합계)':''))
      +(missCount?brow('＋ 아직 입력 안 한 항목 '+missCount+'개',missEffect,'지난 기록 값이 빠져서 생긴 착시예요','var(--yw)'):'')
      +brow('＋ 자산 평가·기타 변동',other,(stockD?'주식계좌 평가금액 변화 '+(stockD>0?'+':'−')+f(Math.abs(stockD))+' 포함 · ':'')+'주식·코인 시세, 가계부에 적지 않은 입출금 등이 섞여 있어요')
      +'<div class="flow-row tot"><span class="l">＝ 이번 기록('+ym+') 순자산</span><span class="bar"></span><span class="v">'+f(r.nw)+'</span></div>'
      +'</div>';
  }else{
    h+='<div class="flow-msg" style="border-color:var(--bd2)">'+(hasSnap?'비교할 지난 자산 기록이 없어요. 다음 달부터 변화 원인이 표시돼요.':'이 달 자산 값을 입력하면, 지난달 대비 변화 원인(저축 vs 평가 변동)이 여기 표시돼요.')+'</div>';
  }
  // ② 목표 진행 + 도달 예상
  var goal=(typeof GOALS!=='undefined'?GOALS:[]).filter(function(g){return g.type==='networth'&&g.target>0;})[0];
  var target=goal?goal.target:0;
  if(goal&&hasSnap){
    var pct=Math.max(0,Math.min(100,Math.round(r.nw/goal.target*100)));
    var eta='';
    if(r.nw>=goal.target)eta='🎉 목표를 달성했어요!';
    else{
      // 입력 전 항목이 있으면 이 달 값은 왜곡돼 있어서, 도달 예상은 그 이전 기록으로만 계산한다
      var pts=(missCount>0&&series.length&&series[series.length-1].ym===ym?series.slice(0,-1):series).slice(-4);
      if(pts.length>=2){
        var span=ymDiff(pts[0].ym,pts[pts.length-1].ym);
        var avg=span>0?(pts[pts.length-1].nw-pts[0].nw)/span:0;
        if(avg>0){var nMo=Math.ceil((goal.target-r.nw)/avg);eta='최근 '+span+'개월 평균 <b>+'+f(Math.round(avg))+'/월</b> 기준 약 <b>'+nMo+'개월 후('+addMonthsYM(ym,nMo)+')</b> 도달 예상';}
        else eta='최근 '+span+'개월 평균 순자산이 늘지 않고 있어서 도달 시점을 계산할 수 없어요';
      }
    }
    h+='<div class="flow-goal"><div class="flow-goal-top"><span>🎯 '+escCatHtml(goal.label||'순자산 목표')+'</span><span><b>'+pct+'%</b> · 목표 '+f(goal.target)+' 중 '+f(Math.max(r.nw,0))+' · <b>'+(r.nw>=goal.target?'달성':f(goal.target-r.nw)+' 남음')+'</b></span></div>'
      +'<div class="bs-bar" style="height:10px"><div class="bs-bar-fill" style="width:'+pct+'%;background:var(--pu)"></div></div>'
      +(eta?'<div class="flow-eta">'+eta+'</div>':'')+'</div>';
  }
  // ③ 추이 그래프
  if(series.length>=2){
    var cid='astTrend_'+Date.now();
    h+='<div style="position:relative;height:170px;margin-top:10px"><canvas id="'+cid+'"></canvas></div>';
    window.__astTrend={id:cid,labels:series.map(function(x){return x.ym.slice(2).replace('-','/');}),values:series.map(function(x){return x.nw;}),target:target};
  }else window.__astTrend=null;
  return h+'</div>';
}
function drawAstTrendChart(){
  var t=window.__astTrend;if(!t)return;
  setTimeout(function(){
    var cv=document.getElementById(t.id);if(!cv||typeof Chart==='undefined')return;
    var ds=[{label:'순자산',data:t.values,borderColor:'#553c9a',backgroundColor:'rgba(85,60,154,.10)',fill:true,tension:.3,pointRadius:3,borderWidth:2.5}];
    if(t.target)ds.push({label:'목표 '+f(t.target),data:t.labels.map(function(){return t.target;}),borderColor:'#d69e2e',borderDash:[6,4],borderWidth:1.5,pointRadius:0,fill:false});
    new Chart(cv,{type:'line',data:{labels:t.labels,datasets:ds},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:!!t.target,position:'bottom',labels:{boxWidth:10,font:{size:10}}},tooltip:{callbacks:{label:function(c){return c.dataset.label+': '+ff(c.raw);}}}},scales:{y:{ticks:{color:'#4a6fa5',font:{size:10},callback:function(v){return f(v);}},grid:{color:'rgba(0,0,0,.06)'}},x:{ticks:{color:'#4a6fa5',font:{size:10}},grid:{display:false}}}}});
  },80);
}
// 월말 자산 입력 체크리스트: 이 달에 아직 값을 안 넣은 항목을 보여주고, 지난 기록 값으로 한 번에 채울 수 있게 한다.
function renderAstChecklist(ym){
  var am=getAssets(ym);
  var items=AI.filter(function(a){return!a.autoSub;});
  var missing=items.filter(function(a){return am[a.n]===undefined;});
  if(!items.length||!missing.length)return'';
  var done=items.length-missing.length;
  var prev=getPrevAssetYM(ym),pam=prev?getAssets(prev):{};
  var copyable=prev?missing.filter(function(a){return pam[a.n]!==undefined;}).length:0;
  var chips=missing.slice(0,8).map(function(a){return'<span class="flow-chip">'+escCatHtml(a.n)+'</span>';}).join('')+(missing.length>8?'<span class="flow-chip">외 '+(missing.length-8)+'개</span>':'');
  return'<div class="flow-check"><div class="flow-check-top"><b>📝 '+parseInt(ym.slice(5,7))+'월 자산 입력</b><span>'+done+' / '+items.length+' 완료</span></div>'
    +'<div class="bs-bar" style="height:8px;margin:6px 0"><div class="bs-bar-fill" style="width:'+Math.round(done/items.length*100)+'%;background:var(--bl)"></div></div>'
    +'<div class="flow-chips">아직 입력 전: '+chips+'</div>'
    +(copyable?'<div style="margin-top:8px"><button class="btn bp bsm" style="max-width:100%;white-space:normal;text-align:left" onclick="fillAssetsFromPrev(\''+ym+'\')">📋 지난 기록('+prev+') 값으로 빈 항목 '+copyable+'개 채우기</button><span class="flow-chk-hint"> 바뀐 항목만 직접 고치면 돼요</span></div>':'')
    +'</div>';
}
function fillAssetsFromPrev(ym){
  var prev=getPrevAssetYM(ym);
  if(!prev){showToast('복사할 지난 자산 기록이 없어요.');return;}
  var pam=getAssets(prev),am=getAssets(ym);
  var list=AI.filter(function(a){return!a.autoSub&&am[a.n]===undefined&&pam[a.n]!==undefined;});
  if(!list.length){showToast('채울 항목이 없어요.');return;}
  if(!confirm(ym+'의 비어 있는 자산 항목 '+list.length+'개를 지난 기록('+prev+') 값으로 채울까요?\n(이미 입력한 항목은 건드리지 않아요. 직전 상태는 "이전 기록"에 자동 저장돼요)'))return;
  saveCheckpoint('자산 전월 값 복사 직전('+ym+')');
  list.forEach(function(a){saveAssetItem(ym,a.n,Number(pam[a.n])||0);});
  renderAst();
  showToast('✅ '+list.length+'개 항목을 지난 기록 값으로 채웠어요. 바뀐 항목만 고쳐주세요.');
}
function renderAst(){
  scheduleChartPrune();
  restoreAstSub(); // 탭 이동 시 .nb의 on 표시가 지워지므로 서브탭 표시를 다시 맞춤 (마지막 선택 기억)
  var ym=gYM();var am=getAssets(ym);var r=calcNW(am,ym);
  var prevYMast=getPrevAssetYM(ym);var prevAm=prevYMast?getAssets(prevYMast):null;var prevR=prevYMast?calcNW(prevAm,prevYMast):null;
  renderLiquidityCard(am,r);
  renderDsrCard(ym);
  renderTaxLimitCard(ym);
  renderLeverageCard(ym,am,r);
  renderRefiCard();
  updateAstRiskBadge(r);
  // 절세 한도 카드는 내용이 있을 때만 접힌 채로 보여준다(올해 ISA/연금저축/IRP 납입이 없으면 빈 카드라 숨김)
  var taxWrap=document.getElementById('ast-tax-wrap'),taxCard=document.getElementById('d-taxlimit');
  if(taxWrap)taxWrap.style.display=(taxCard&&taxCard.innerHTML.trim())?'':'none';
  // KPI
  var kpiEl=document.getElementById('d-ast-kpi');kpiEl.innerHTML='';
  function mkKpi(label,val,color,sub){var d=document.createElement('div');d.className='kpi';d.innerHTML='<div class="kl">'+label+'</div><div class="kv" style="color:'+color+'">'+f(val)+'</div>'+(sub?'<div class="ks">'+sub+'</div>':'')+'<div class="kb" style="background:'+color+'"></div>';kpiEl.appendChild(d);}
  var hasPrevAst=!!prevR&&Object.keys(am).length>0;
  mkKpi('총 자산',r.ta,'var(--bl)',astKpiChg(r.ta,prevR&&prevR.ta,false,hasPrevAst));mkKpi('총 부채',r.td,'var(--rd)',astKpiChg(r.td,prevR&&prevR.td,true,hasPrevAst));mkKpi('순자산',r.nw,r.nw>=0?'var(--pu)':'var(--rd)',astKpiChg(r.nw,prevR&&prevR.nw,false,hasPrevAst));
  // 자산 목록
  var groups={'투자/절세계좌':[],'연금':[],'저축/보험':[],'부동산':[],'기타':[],'부채':[]};
  var cg={'투자':'투자/절세계좌','절세계좌':'투자/절세계좌','연금':'연금','보험저축':'저축/보험','저축':'저축/보험','부동산':'부동산','기타':'기타','부채':'부채'};
  AI.forEach(function(a,i){var g=cg[a.cat]||'기타';if(groups[g])groups[g].push({a:a,i:i});});
  var container=document.getElementById('d-ast');container.innerHTML='';
  var roBtn=document.getElementById('ast-reorder-btn');
  if(roBtn){roBtn.textContent=astReorder?'✓ 순서 완료':'↕ 순서';roBtn.className='btn '+(astReorder?'bp':'bg2')+' bsm';}
  if(astReorder){
    var roTip=document.createElement('div');roTip.className='al pur mb12';roTip.id='ast-reorder-tip';
    roTip.innerHTML='▲▼로 항목 순서를 바꿔요. 같은 묶음(투자·연금·부채 등) 안에서만 옮겨집니다. 순서는 모든 기기에 함께 저장돼요. '
      +'<button class="btn bg2 bsm" style="margin-left:6px;padding:3px 8px;font-size:11px" onclick="resetAssetOrder()">이름순 정리</button>';
    container.appendChild(roTip);
  }
  // 흐름: 이 달 입력 체크리스트 → 순자산 흐름(변화 원인·목표·추이) → 구성(도넛) → 항목 목록
  try{
    var flowBox=document.createElement('div');flowBox.className='ast-flow-box';
    flowBox.innerHTML=renderAstChecklist(ym)+renderAstLegacyNote(ym,am)+renderAstFlowCard(ym,r,prevYMast,prevR)+renderAstAssetTrendHtml(ym)+renderAstDebtTrendHtml(ym);
    container.appendChild(flowBox);
    drawAstTrendChart();
  }catch(err){console.error('astFlow error',err);}
  // 전체 탭에 있는 "자산 구성 현황"(자산 구성 / 순자산 vs 부채 도넛)을 자산 탭에서도 바로 볼 수 있게 맨 위에 둔다.
  try{
    var compBox=document.createElement('div');
    compBox.className='ast-comp-box';
    compBox.innerHTML=renderAssetComp();
    container.appendChild(compBox);
  }catch(err){console.error('assetComp(ast) error',err);}
  Object.keys(groups).forEach(function(gname){
    var items=groups[gname];if(!items.length)return;
    var isDebt=gname==='부채';
    var gtotal=items.reduce(function(s,o){return s+getAssetItemValue(o.a,am,ym);},0);
    var grp=document.createElement('div');grp.className='asset-group';
    var gtitle=document.createElement('div');gtitle.className='asset-group-title';
    gtitle.textContent=gname+' ';
    var gamt=document.createElement('span');gamt.style.cssText='color:'+(isDebt?'var(--rd)':'var(--mu)')+';font-weight:400';gamt.textContent=ff(gtotal);
    gtitle.appendChild(gamt);
    if(prevYMast&&prevAm){
      var gprev=items.reduce(function(s,o){return s+getAssetItemValue(o.a,prevAm,prevYMast);},0),gd=gtotal-gprev;
      if(gd){var gchip=document.createElement('span');gchip.className='ast-chg '+((isDebt?gd<0:gd>0)?'up':'down');gchip.textContent='전월 '+(gd>0?'▲ +':'▼ −')+f(Math.abs(gd));gtitle.appendChild(gchip);}
    }
    if(isDebt){
      // 부채 금리로 추정한 월 이자(마통 등): 매달 새는 돈이 얼마인지 바로 보이게
      var monthInt=items.reduce(function(s,o){var v=getAssetItemValue(o.a,am,ym);return s+(o.a.rate>0?v*o.a.rate/100/12:0);},0);
      if(monthInt>0){var ichip=document.createElement('span');ichip.className='ast-chg down';ichip.title='잔액 × 금리 ÷ 12 로 추정한 값이에요(실제 이자와 다를 수 있어요)';ichip.textContent='월 이자(추정) 약 '+ff(Math.round(monthInt));gtitle.appendChild(ichip);}
    }
    grp.appendChild(gtitle);
    items.forEach(function(o){
      var a=o.a,i=o.i;
      var val=getAssetItemValue(a,am,ym);
      var item=document.createElement('div');item.className='asset-item';
      // 아이콘
      var icon=document.createElement('div');icon.className='asset-icon';
      icon.style.background=isDebt?'rgba(239,68,68,.12)':'rgba(59,130,246,.1)';
      icon.textContent=a.emoji;item.appendChild(icon);
      // 정보
      var info=document.createElement('div');info.className='asset-info';
      var aname=document.createElement('div');aname.className='asset-name';aname.style.color=isDebt?'var(--rd)':'var(--tx)';aname.textContent=a.n;info.appendChild(aname);
      var acat=document.createElement('div');acat.className='asset-cat';acat.textContent=a.cat+(isDebt&&a.rate?' · 금리 '+a.rate+'%':'')+(!isDebt&&a.cat==='투자'?' · 이번달 말 기준 평가금액':'');
      if(val){acat.textContent+=' · ';var vspan=document.createElement('span');vspan.style.color=isDebt?'var(--rd)':'var(--gn)';vspan.textContent=ff(val);acat.appendChild(vspan);}
      // 전월 대비 증감 칩(자산은 늘면 초록, 부채는 줄면 초록)
      if(prevYMast&&prevAm){
        var dv=val-getAssetItemValue(a,prevAm,prevYMast);
        if(dv){var chip=document.createElement('span');chip.className='ast-chg '+((isDebt?dv<0:dv>0)?'up':'down');chip.textContent=(dv>0?'▲ +':'▼ −')+f(Math.abs(dv));chip.title='지난 기록('+prevYMast+') 대비';acat.appendChild(chip);}
      }
      info.appendChild(acat);item.appendChild(info);
      if(a.autoSub){
        var abadge=document.createElement('span');abadge.className='bk bpu';abadge.style.cssText='font-size:11px;margin-right:6px;white-space:nowrap';abadge.title='"'+a.autoSub+'" 저축 거래 누적 합계 + 보정값이 자동으로 반영돼요';abadge.textContent='🔗 거래연동';
        item.appendChild(abadge);
        var valDisp=document.createElement('span');valDisp.style.cssText='font-weight:700;color:var(--gn);min-width:100px;text-align:right;font-size:13px';valDisp.textContent=ff(val);
        item.appendChild(valDisp);
        var calBtn=document.createElement('button');calBtn.className='btn bg2 bsm';calBtn.textContent='🎯';calBtn.title='거래 기록만으론 이자/수익이 안 잡혀서 실제 잔액이랑 다를 수 있어요. 눌러서 실제 잔액으로 맞춰보세요.';calBtn.style.cssText='padding:4px 7px;margin-left:4px';
        (function(ii){calBtn.onclick=function(){calibrateAutoAsset(ii);};})(i);
        item.appendChild(calBtn);
      }else{
        // 입력
        var inp=document.createElement('input');inp.type='number';inp.value=val||'';inp.placeholder='0';inp.className='asset-input';
        inp.style.borderColor=isDebt?'rgba(239,68,68,.3)':'var(--bd2)';
        inp.onfocus=function(){this.style.borderColor='var(--bl)';};
        (function(ym2,n2){inp.onblur=function(){onAst(this,ym2,n2);};})(ym,a.n);
        item.appendChild(inp);
      }
      // 순서 바꾸기: 같은 그룹 안에서 위/아래로
      if(astReorder){
        var gIdx=items.indexOf(o);
        var upBtn=document.createElement('button');upBtn.className='btn bg2 bsm';upBtn.textContent='▲';
        upBtn.style.cssText='padding:4px 7px;margin-left:4px';upBtn.disabled=gIdx===0;upBtn.setAttribute('aria-label','위로');
        (function(ii){upBtn.onclick=function(){moveAssetItem(ii,-1);};})(i);
        item.appendChild(upBtn);
        var dnBtn=document.createElement('button');dnBtn.className='btn bg2 bsm';dnBtn.textContent='▼';
        dnBtn.style.cssText='padding:4px 7px;margin-left:4px';dnBtn.disabled=gIdx===items.length-1;dnBtn.setAttribute('aria-label','아래로');
        (function(ii){dnBtn.onclick=function(){moveAssetItem(ii,1);};})(i);
        item.appendChild(dnBtn);
      }
      // 수정/삭제 버튼
      var editBtn=document.createElement('button');editBtn.className='btn bg2 bsm';editBtn.textContent='⚙️';
      editBtn.style.cssText='padding:4px 7px;margin-left:4px';
      (function(ii){editBtn.onclick=function(){openEditAsset(ii);};})(i);
      item.appendChild(editBtn);
      var delBtn=document.createElement('button');delBtn.className='btn bg2 bsm';delBtn.textContent='🗑️';
      delBtn.style.cssText='padding:4px 7px;margin-left:4px';
      (function(ii){delBtn.onclick=function(){deleteAssetItem(ii);};})(i);
      item.appendChild(delBtn);
      grp.appendChild(item);
    });
    container.appendChild(grp);
  });

  // 할부: 별도 그룹으로 자동계산해서 표시 (수동 입력 불필요)
  var activeIns=INSTALLMENTS.map(function(item,i){return{item:item,i:i,st:getInsStatus(item,ym)};}).filter(function(x){return!x.st.done&&!x.st.notStarted;});
  if(activeIns.length){
    var insTotal=activeIns.reduce(function(s,x){return s+x.st.remaining;},0);
    var insGrp=document.createElement('div');insGrp.className='asset-group';
    var insTitle=document.createElement('div');insTitle.className='asset-group-title';
    insTitle.textContent='할부 ';
    var insAmt=document.createElement('span');insAmt.style.cssText='color:var(--rd);font-weight:400';insAmt.textContent=ff(insTotal);
    insTitle.appendChild(insAmt);insGrp.appendChild(insTitle);
    activeIns.forEach(function(x){
      var item=x.item,st=x.st;
      var row=document.createElement('div');row.className='asset-item';
      var icon=document.createElement('div');icon.className='asset-icon';icon.style.background='rgba(239,68,68,.12)';icon.textContent='💳';row.appendChild(icon);
      var info=document.createElement('div');info.className='asset-info';
      var nm=document.createElement('div');nm.className='asset-name';nm.style.color='var(--rd)';nm.textContent=item.name+' ('+st.num+'/'+item.totalMonths+'회차)';info.appendChild(nm);
      var cat=document.createElement('div');cat.className='asset-cat';
      cat.textContent='할부'+(item.rate>0?' · 연 '+item.rate+'%':' · 무이자')+' · ';
      var vspan=document.createElement('span');vspan.style.color='var(--rd)';vspan.textContent=ff(st.remaining);cat.appendChild(vspan);
      info.appendChild(cat);row.appendChild(info);
      var badge=document.createElement('span');badge.className='bk bpu';badge.style.cssText='font-size:11px;margin-right:6px;white-space:nowrap';badge.textContent='🔗 자동계산';row.appendChild(badge);
      var editBtn=document.createElement('button');editBtn.className='btn bg2 bsm';editBtn.textContent='⚙️';editBtn.style.cssText='padding:4px 7px;margin-left:4px';
      (function(ii){editBtn.onclick=function(){openEditIns(ii);};})(x.i);
      row.appendChild(editBtn);
      var delBtn=document.createElement('button');delBtn.className='btn bg2 bsm';delBtn.textContent='🗑️';delBtn.style.cssText='padding:4px 7px;margin-left:4px';
      (function(ii){delBtn.onclick=function(){deleteIns(ii);renderAst();};})(x.i);
      row.appendChild(delBtn);
      insGrp.appendChild(row);
    });
    var hint=document.createElement('div');hint.style.cssText='font-size:11px;color:var(--mu);margin-top:4px';hint.textContent='할부는 남은 금액이 자동으로 총부채·순자산에 반영돼요. 추가/결제 기록은 입력·내역 탭에서 해주세요.';
    insGrp.appendChild(hint);
    container.appendChild(insGrp);
  }
  // 마통 순상환 → 저축 자동 반영 설정 박스
  var mtNames=getMarTongNames();
  if(mtNames.length){
    var on=isAutoMarTongOn();
    var autoCnt=(loadDB().txs||[]).filter(isAutoMtTx).length;
    var autoBox=document.createElement('div');
    autoBox.style.cssText='margin-top:12px;padding:10px 12px;background:var(--sf2);border:1px solid var(--bd);border-radius:var(--rs);font-size:12px';
    autoBox.innerHTML='<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">'
      +'<div style="flex:1;min-width:220px"><b>🔁 대출 순상환 → 저축 자동 반영</b>'
      +'<div style="font-size:11px;color:var(--mu);margin-top:3px;line-height:1.5">대출 합계('+mtNames.join(' + ')+')가 전월보다 줄어든 만큼을 그 달 「저축 &gt; 대출상환」으로 자동 기록해요. 잔액이 늘어난 달은 기록하지 않고, 그 달에 직접 입력한 대출상환이 있으면 중복을 피하려고 건너뛰어요. 현재 자동 기록 '+autoCnt+'건.</div></div>'
      +'<button class="btn '+(on?'bp':'bg2')+' bsm" onclick="setAutoMarTongSavings('+(on?'false':'true')+')">'+(on?'켜짐 · 끄기':'꺼짐 · 켜기')+'</button></div>';
    container.appendChild(autoBox);
  }
}

function onAst(el,ym,n){var a=Number(el.value)||0;el.style.borderColor='var(--bl)';saveAssetItem(ym,n,a);el.style.borderColor='var(--gn)';setTimeout(function(){el.style.borderColor='';renderAst();},500);}

// ── 레버리지/리스크 대시보드 ────────────────────────────────────
// 부채(특히 마통 같은 신용대출)로 투자자산을 키우고 있는 정도와, 그게 흔들렸을 때의 충격을 보여준다.
function getLeverageHistory(){
  var db=loadDB();var assetsAll=db.assets||{};
  return Object.keys(assetsAll).sort().map(function(ym2){
    var am2=assetsAll[ym2];var r2=calcNW(am2,ym2);
    var ratio=r2.nw>0?Math.round(r2.td/r2.nw*100):(r2.td>0?999:0);
    return{ym:ym2,debt:r2.td,nw:r2.nw,ratio:ratio};
  });
}
// ── 실질 자산 손익 분석 ──────────────────────────────────────────
// 단순 "잔고가 얼마 늘었다"가 아니라, 그 이면의 진짜 비용/수익을 걷어내서 보여준다:
// 1) 레버리지(마통 등) 이자비용을 뺀 "진짜" 주식투자 성과
// 2) 보험 납입액 대비 실제로 받은 돈 (해지/만기/보험금 등)
function renderRealPLCard(){
  var wrap=document.getElementById('d-realpl');
  if(!wrap)return;
  var db=loadDB();var assetsAll=db.assets||{};
  var curYm2=gYM();
  var months=Object.keys(assetsAll).sort().filter(function(m){return m<=curYm2;});
  var hasAssetHistory=months.length>=2;

  // ── 1) 레버리지 조정 투자손익 ──
  var investNames=AI.filter(function(a){return!a.d&&a.cat==='투자';}).map(function(a){return a.n;});
  var debtRated=AI.filter(function(a){return a.d&&a.rate>0;});
  var firstIdx=-1,hasInvest=false,investGain=0,totalInterestCost=0;
  if(hasAssetHistory){
    var investSeries=months.map(function(ym){
      var am=assetsAll[ym];
      return investNames.reduce(function(s,n){return s+(Number(am[n])||0);},0);
    });
    firstIdx=investSeries.findIndex(function(v){return v>0;});
    hasInvest=firstIdx>=0;
    if(hasInvest){
      investGain=investSeries[investSeries.length-1]-investSeries[firstIdx];
      for(var i=firstIdx;i<months.length;i++){
        var am2=assetsAll[months[i]];
        debtRated.forEach(function(d){
          var bal=Number(am2[d.n])||0;
          totalInterestCost+=bal*d.rate/100/12;
        });
      }
    }
  }
  var currentInvestVal=hasInvest?investSeries[investSeries.length-1]:0;

  // ── 2) 보장성 보험료 대비 보험금 수령 비교 ──
  // 종신(저축성) 보험은 적금 개념이라 여기서 제외하고, 실제 "보장성" 보험료(금융지출>보험료)만
  // 보험금수입과 짝지어 비교한다 (사고/질병 대비 보장의 실질 손익).
  var allTxs=db.txs||[];
  var premiumPaid=0,insuranceReceived=0;
  allTxs.forEach(function(t){
    if(t.mid==='금융지출'&&t.sub==='보험료'&&t.type==='지출')premiumPaid+=Number(t.amount)||0;
    if(t.type==='수입'&&t.sub==='보험금수입')insuranceReceived+=Number(t.amount)||0;
  });
  var hasInsurance=premiumPaid>0||insuranceReceived>0;

  // ── 3) 순 투자손익 (실현, 거래 기준: 수입>투자수입 - 지출>금융지출>투자손실) ──
  var investIncomeRows=allTxs.filter(function(t){return t.type==='수입'&&t.sub==='투자수입';});
  var investLossRows=allTxs.filter(function(t){return t.type==='지출'&&t.mid==='금융지출'&&t.sub==='투자손실';});
  var totalInvestIncome=investIncomeRows.reduce(function(s,t){return s+(Number(t.amount)||0);},0);
  var totalInvestLoss=investLossRows.reduce(function(s,t){return s+(Number(t.amount)||0);},0);
  var hasNetInvest=totalInvestIncome>0||totalInvestLoss>0;
  var netInvestPL=totalInvestIncome-totalInvestLoss;
  // 이번달 순투자손익
  var curInvestIncome=investIncomeRows.filter(function(t){return t.date&&t.date.slice(0,7)===curYm2;}).reduce(function(s,t){return s+(Number(t.amount)||0);},0);
  var curInvestLoss=investLossRows.filter(function(t){return t.date&&t.date.slice(0,7)===curYm2;}).reduce(function(s,t){return s+(Number(t.amount)||0);},0);
  var curNetInvestPL=curInvestIncome-curInvestLoss;

  if(!hasInvest&&!hasInsurance&&!hasNetInvest){wrap.innerHTML='';return;}

  var html='<div class="card"><div class="card-title">💡 실질 자산 손익 분석 <span class="sub">· 표면 숫자가 아닌 진짜 손익</span></div>';

  if(hasInvest){
    var principal2=getStockPrincipal(months[months.length-1]);
    var usePrincipal=principal2>0;
    // 원금이 있으면: (현재평가액-원금)=진짜 미실현손익. 원금이 없으면: 표면증가(첫 추적월 대비 변화, 신규입금액 섞인 근사치)로 폴백.
    var unrealizedPL=usePrincipal?(currentInvestVal-principal2):investGain;
    var totalPerf=unrealizedPL+netInvestPL-totalInterestCost;
    var realColor=totalPerf>=0?'var(--gn)':'var(--rd)';
    var perfPct=usePrincipal?((totalPerf/principal2)*100).toFixed(1):null;
    var interestByMonth=[];
    for(var i2=firstIdx;i2<months.length;i2++){
      var amX=assetsAll[months[i2]];var mCost=0;
      debtRated.forEach(function(d){mCost+=(Number(amX[d.n])||0)*d.rate/100/12;});
      if(mCost>0)interestByMonth.push({ym:months[i2],cost:mCost});
    }
    html+='<div class="dtl-card" id="dtl-invest" onclick="toggleDtl(\'dtl-invest\')" style="border-radius:var(--r);margin-bottom:12px">'
      +'<div style="font-size:12px;font-weight:700;margin-bottom:8px">📈 레버리지 조정 주식투자 성과 ('+(usePrincipal?'원금 대비':months[firstIdx]+' ~ '+months[months.length-1])+')</div>'
      +'<div class="g4 mb8">'
      +'<div class="kpi"><div class="kl">'+(usePrincipal?'현재평가액 − 원금(미실현)':'주식자산 표면 증가(미실현)')+'</div><div class="kv" style="font-size:15px;color:'+(unrealizedPL>=0?'var(--tx)':'var(--rd)')+'">'+(usePrincipal&&unrealizedPL>=0?'+':'')+f(unrealizedPL)+'</div><div class="kb" style="background:var(--mu2)"></div></div>'
      +'<div class="kpi"><div class="kl">+ 실현손익(투자수입-투자손실)</div><div class="kv" style="font-size:15px;color:'+(netInvestPL>=0?'var(--gn)':'var(--rd)')+'">'+(netInvestPL>=0?'+':'')+f(netInvestPL)+'</div><div class="kb" style="background:'+(netInvestPL>=0?'var(--gn)':'var(--rd)')+'"></div></div>'
      +'<div class="kpi"><div class="kl">− 레버리지 이자비용(추정)</div><div class="kv" style="font-size:15px;color:var(--rd)">'+f(Math.round(totalInterestCost))+'</div><div class="kb" style="background:var(--rd)"></div></div>'
      +'<div class="kpi"><div class="kl">= 총 투자성과</div><div class="kv" style="font-size:15px;color:'+realColor+'">'+(totalPerf>=0?'+':'')+f(Math.round(totalPerf))+(perfPct?' ('+(totalPerf>=0?'+':'')+perfPct+'%)':'')+'</div><div class="kb" style="background:'+realColor+'"></div></div>'
      +'</div>'
      +'<div class="mb8" onclick="event.stopPropagation()" style="display:flex;align-items:center;gap:8px;background:var(--sf2);border-radius:var(--rs);padding:8px 10px">'
      +'<span style="font-size:11px;color:var(--mu2);white-space:nowrap">📌 내가 넣은 원금(총 투입액)</span>'
      +'<input type="number" value="'+(principal2||'')+'" placeholder="예: 50000000" onblur="onStockPrincipalChange(this,\''+months[months.length-1]+'\')" style="flex:1;min-width:0;background:var(--sf3);border:1px solid var(--bd2);color:var(--tx);padding:5px 8px;border-radius:var(--rs);font-size:13px;font-weight:700;font-family:inherit">'
      +'<span style="font-size:11px;color:var(--mu)">(주식탭과 같은 값이에요)</span>'
      +'</div>'
      +(usePrincipal?'<div style="font-size:11px;color:var(--mu)">현재평가액 '+ff(currentInvestVal)+' − 원금 '+ff(principal2)+' = '+(unrealizedPL>=0?'+':'')+ff(unrealizedPL)+'을 기준으로 계산했어요 (원금을 입력해두면 이 방식이 훨씬 정확해요 — 표면증가 방식은 추적 시작월 잔액과 비교하는 거라, 그 사이 새로 입금한 돈까지 수익으로 잡히는 오차가 있어요).</div>':'<div style="font-size:11px;color:var(--pu);margin-bottom:6px">💡 위에 원금을 입력하면 "현재평가액-원금" 기준으로 훨씬 정확하게 계산돼요. 지금은 원금이 없어서 표면증가(추적 시작월 대비 변화) 방식으로 근사치만 보여드려요 — 이 경우 신규 입금액이 수익처럼 섞여 보일 수 있어요.</div>')
      +'<div style="font-size:11px;color:var(--mu)">⚠️ 이자비용은 부채 항목에 설정해둔 <b>현재 금리</b>를 과거 잔액에도 그대로 적용한 추정치예요 (실제 계약 금리가 매달 바뀌었다면 오차가 있을 수 있어요).</div>'
      +'<div class="dtl-hint">눌러서 월별 이자비용 내역보기 ▾</div>'
      +'<div class="dtl-body">'
      +(interestByMonth.length?interestByMonth.map(function(x){return'<div class="summary-row"><span>'+x.ym+'</span><span style="font-weight:700;color:var(--rd)">'+ff(Math.round(x.cost))+'</span></div>';}).join(''):'<div style="font-size:11px;color:var(--mu)">이자 발생 내역 없음</div>')
      +'</div>'
      +'</div>';
  }

  if(hasInsurance){
    var netCost=premiumPaid-insuranceReceived;
    var insColor='var(--mu)'; // 보장성 보험은 손익 개념이 아니라서 항상 중립색
    var premiumRows=allTxs.filter(function(t){return t.mid==='금융지출'&&t.sub==='보험료'&&t.type==='지출';});
    var receivedRows=allTxs.filter(function(t){return t.type==='수입'&&t.sub==='보험금수입';});
    html+='<div class="dtl-card" id="dtl-ins" onclick="toggleDtl(\'dtl-ins\')" style="border-radius:var(--r)">'
      +'<div style="font-size:12px;font-weight:700;margin-bottom:8px">🛡️ 보장성 보험료 대비 보험금 수령 (전체 기간 누적)</div>'
      +'<div class="g3 mb8">'
      +'<div class="kpi"><div class="kl">누적 보험료(보장성)</div><div class="kv" style="font-size:16px;color:var(--rd)">'+f(premiumPaid)+'</div><div class="kb" style="background:var(--rd)"></div></div>'
      +'<div class="kpi"><div class="kl">실제 수령액(보험금수입)</div><div class="kv" style="font-size:16px;color:var(--gn)">'+f(insuranceReceived)+'</div><div class="kb" style="background:var(--gn)"></div></div>'
      +'<div class="kpi"><div class="kl">순부담(보험료-수령액)</div><div class="kv" style="font-size:16px;color:'+insColor+'">'+f(netCost)+'</div><div class="kb" style="background:'+insColor+'"></div></div>'
      +'</div>'
      +'<div style="font-size:11px;color:var(--mu)">💡 여긴 종신(저축성) 보험은 빼고, 실비·자동차·정기보험 같은 <b>보장성 보험료</b>만 봐요. 순부담이 (+)인 게 정상이에요 — 사고·질병이 없었단 뜻이니까요. 오히려 수령액이 크면 그만큼 어떤 일이 있었다는 신호예요.</div>'
      +'<div class="dtl-hint">눌러서 납입/수령 내역보기 ▾</div>'
      +'<div class="dtl-body">'
      +'<div style="font-size:11px;font-weight:700;margin-bottom:4px">보험료 납입 내역</div>'
      +(premiumRows.length?premiumRows.sort(function(a,b){return(b.date||'')>(a.date||'')?1:-1;}).map(function(t){return'<div class="summary-row"><span>'+t.date+' '+escCatHtml(t.memo||'')+'</span><span style="font-weight:700">'+ff(t.amount)+'</span></div>';}).join(''):'<div style="font-size:11px;color:var(--mu)">없음</div>')
      +'<div style="font-size:11px;font-weight:700;margin:8px 0 4px">보험금 수령 내역</div>'
      +(receivedRows.length?receivedRows.map(function(t){return'<div class="summary-row"><span>'+t.date+' '+escCatHtml(t.memo||'')+'</span><span style="font-weight:700;color:var(--gn)">'+ff(t.amount)+'</span></div>';}).join(''):'<div style="font-size:11px;color:var(--mu)">없음</div>')
      +'</div>'
      +'</div>';
  }

  if(hasNetInvest){
    var netColor=netInvestPL>=0?'var(--gn)':'var(--rd)';
    var curColor=curNetInvestPL>=0?'var(--gn)':'var(--rd)';
    var allInvestRows=investIncomeRows.map(function(t){return{date:t.date,memo:t.memo,amount:t.amount,gain:true};})
      .concat(investLossRows.map(function(t){return{date:t.date,memo:t.memo,amount:-t.amount,gain:false};}))
      .sort(function(a,b){return(b.date||'')>(a.date||'')?1:-1;});
    html+='<div class="dtl-card" id="dtl-netinvest" onclick="toggleDtl(\'dtl-netinvest\')" style="border-radius:var(--r);margin-bottom:12px">'
      +'<div style="font-size:12px;font-weight:700;margin-bottom:8px">💹 순 투자손익 (실현, 수입&gt;투자수입 − 지출&gt;금융지출&gt;투자손실)</div>'
      +'<div class="g3 mb8">'
      +'<div class="kpi"><div class="kl">'+curYm2+' 이번달 순손익</div><div class="kv" style="font-size:16px;color:'+curColor+'">'+(curNetInvestPL>=0?'+':'')+f(curNetInvestPL)+'</div><div class="kb" style="background:'+curColor+'"></div></div>'
      +'<div class="kpi"><div class="kl">누적 투자수입 − 투자손실</div><div class="kv" style="font-size:16px">'+f(totalInvestIncome)+' − '+f(totalInvestLoss)+'</div><div class="kb" style="background:var(--mu2)"></div></div>'
      +'<div class="kpi"><div class="kl">= 누적 순투자손익</div><div class="kv" style="font-size:16px;color:'+netColor+'">'+(netInvestPL>=0?'+':'')+f(netInvestPL)+'</div><div class="kb" style="background:'+netColor+'"></div></div>'
      +'</div>'
      +'<div style="font-size:11px;color:var(--mu)">💡 이번달 손실 났으면 지출 &gt; 금융지출 &gt; <b>투자손실</b>로 기록해두세요. "지출유형"은 투자로 선택하면, 소비/낭비랑 안 섞이고 여기서 수익과 상계돼서 진짜 순손익이 나와요.</div>'
      +'<div class="dtl-hint">눌러서 개별 내역보기 ▾</div>'
      +'<div class="dtl-body">'
      +(allInvestRows.length?allInvestRows.map(function(t){
        return'<div class="summary-row"><span>'+escCatHtml(t.date||'')+' '+escCatHtml(t.memo||(t.gain?'투자수입':'투자손실'))+'</span><span style="font-weight:700;color:'+(t.amount>=0?'var(--gn)':'var(--rd)')+'">'+(t.amount>=0?'+':'')+ff(t.amount)+'</span></div>';
      }).join(''):'<div style="font-size:11px;color:var(--mu)">없음</div>')
      +'</div>'
      +'</div>';
  }

  html+='</div>';
  wrap.innerHTML=html;
}

// ── 유동성 비율 & 비상금 커버리지 ──────────────────────────────
function renderLiquidityCard(am,r){
  var wrap=document.getElementById('d-liquidity');
  if(!wrap)return;
  if(r.ta<=0){wrap.innerHTML='';return;}

  // 유동자산: 현금/예금 등 '기타'류 + 주식 등 '투자'류 (즉시 현금화 가능)
  // 비유동자산: 연금/보험저축/저축(청약 등)/부동산 (묶여있는 자산)
  var liquidItems=[],illiquidItems=[];
  AI.filter(function(a){return!a.d;}).forEach(function(a){
    var v=Number(am[a.n])||0;
    if(!v)return;
    if(a.cat==='기타'||a.cat==='투자'||a.cat==='절세계좌')liquidItems.push({n:a.n,v:v});
    else illiquidItems.push({n:a.n,v:v});
  });
  var liquid=liquidItems.reduce(function(s,x){return s+x.v;},0);
  var illiquid=illiquidItems.reduce(function(s,x){return s+x.v;},0);
  var liquidPct=r.ta>0?Math.round(liquid/r.ta*100):0;

  // 비상금(현금성자산=cat 기타) ÷ 월평균 고정지출
  var cashItems=AI.filter(function(a){return!a.d&&a.cat==='기타';}).map(function(a){return{n:a.n,v:Number(am[a.n])||0};}).filter(function(x){return x.v>0;});
  var cashOnly=cashItems.reduce(function(s,x){return s+x.v;},0);
  var allTxs=loadDB().txs||[];
  var fixedExpByMonth={};
  allTxs.forEach(function(t){
    if(t.type==='지출'&&isFixed(t)){
      var mm=t.date.slice(0,7);
      fixedExpByMonth[mm]=(fixedExpByMonth[mm]||0)+(Number(t.amount)||0);
    }
  });
  var fixedMonths=Object.keys(fixedExpByMonth).sort();
  var avgFixedExp=fixedMonths.length?fixedMonths.reduce(function(s,m){return s+fixedExpByMonth[m];},0)/fixedMonths.length:0;
  var coverMonths=avgFixedExp>0?(cashOnly/avgFixedExp):null;

  var covColor=coverMonths===null?'var(--mu)':coverMonths>=6?'var(--gn)':coverMonths>=3?'var(--yw)':'var(--rd)';
  var covLabel=coverMonths===null?'고정지출 데이터가 없어요':coverMonths.toFixed(1)+'개월치';

  function itemRows(items,color){
    return items.length?items.sort(function(a,b){return b.v-a.v;}).map(function(x){
      return'<div class="summary-row"><span>'+escCatHtml(x.n)+'</span><span style="font-weight:700;color:'+color+'">'+ff(x.v)+'</span></div>';
    }).join(''):'<div style="font-size:11px;color:var(--mu);padding:4px 0">없음</div>';
  }

  var html='<div class="card"><div class="card-title">💧 유동성 &amp; 비상금 분석</div>'
    +'<div class="dtl-card" id="dtl-liq" onclick="toggleDtl(\'dtl-liq\')">'
    +'<div class="g2">'
    +'<div style="background:var(--sf2);border-radius:var(--r);padding:14px">'
    +'<div style="font-size:12px;font-weight:700;margin-bottom:8px">유동성 비율</div>'
    +'<div style="font-size:24px;font-weight:900;color:var(--bl);margin-bottom:6px">'+liquidPct+'%</div>'
    +'<div style="height:8px;background:var(--sf3);border-radius:4px;overflow:hidden;margin-bottom:6px">'
    +'<div style="width:'+liquidPct+'%;height:100%;background:var(--bl);border-radius:4px"></div></div>'
    +'<div style="font-size:11px;color:var(--mu)">즉시 현금화 가능 '+ff(liquid)+' · 묶여있는 자산(연금·보험·저축·부동산) '+ff(illiquid)+'</div>'
    +'</div>'
    +'<div style="background:var(--sf2);border-radius:var(--r);padding:14px">'
    +'<div style="font-size:12px;font-weight:700;margin-bottom:8px">비상금 커버리지</div>'
    +'<div style="font-size:24px;font-weight:900;color:'+covColor+';margin-bottom:6px">'+covLabel+'</div>'
    +(coverMonths!==null?'<div style="height:8px;background:var(--sf3);border-radius:4px;overflow:hidden;margin-bottom:6px"><div style="width:'+Math.min(coverMonths/6*100,100)+'%;height:100%;background:'+covColor+';border-radius:4px"></div></div>':'')
    +'<div style="font-size:11px;color:var(--mu)">현금/예금 '+ff(cashOnly)+' ÷ 월평균 고정지출 '+ff(Math.round(avgFixedExp))+' · 통상 3~6개월치 권장</div>'
    +'</div>'
    +'</div>'
    +'<div class="dtl-hint">눌러서 항목별 상세보기 ▾</div>'
    +'<div class="dtl-body">'
    +'<div class="g2">'
    +'<div><div style="font-size:11px;font-weight:700;color:var(--bl);margin-bottom:4px">💧 유동자산 항목</div>'+itemRows(liquidItems,'var(--bl)')+'</div>'
    +'<div><div style="font-size:11px;font-weight:700;color:var(--mu2);margin-bottom:4px">🔒 비유동자산 항목</div>'+itemRows(illiquidItems,'var(--mu2)')+'</div>'
    +'</div>'
    +'<div style="margin-top:10px"><div style="font-size:11px;font-weight:700;margin-bottom:4px">📅 고정지출 월별 내역 (최근 6개월)</div>'
    +(fixedMonths.slice(-6).map(function(m){
      return'<div class="summary-row"><span>'+m+'</span><span style="font-weight:700;color:var(--rd)">'+ff(fixedExpByMonth[m])+'</span></div>';
    }).join('')||'<div style="font-size:11px;color:var(--mu)">데이터 없음</div>')
    +'</div>'
    +'</div>'
    +'</div></div>';
  wrap.innerHTML=html;
}

// ── DSR 유사 지표 (상환부담률) ──────────────────────────────────
function renderDsrCard(ym){
  var wrap=document.getElementById('d-dsr');
  if(!wrap)return;

  // 이번달 할부 납입예정액
  var insDue=0;var insRows=[];
  INSTALLMENTS.forEach(function(item){
    var st=getInsStatus(item,ym);
    if(!st.done&&!st.notStarted){insDue+=st.amount;insRows.push({name:item.name,amt:st.amount,num:st.num,total:item.totalMonths});}
  });
  // 부채 이자비용 추정 (레버리지 카드와 동일 로직)
  var am=getAssets(ym);
  var debtInterest=0;var debtRows=[];
  AI.filter(function(a){return a.d&&a.rate>0;}).forEach(function(a){
    var bal=Number(am[a.n])||0;
    var interest=Math.round(bal*a.rate/100/12);
    debtInterest+=interest;
    if(interest>0)debtRows.push({name:a.n,bal:bal,rate:a.rate,interest:interest});
  });
  // 대출상환(원금상환 성격) 이번달 기록액
  var loanRepay=0;var loanRows=[];
  getTxs(ym).forEach(function(t){
    if(t.type==='저축'&&t.sub==='대출상환'){loanRepay+=Number(t.amount)||0;loanRows.push(t);}
  });

  var totalBurden=insDue+debtInterest+loanRepay;
  if(!totalBurden){wrap.innerHTML='';return;}

  // 평균 월수입(전체 기간, 총수입 vs 고정수입)
  var months=getAllMonths();
  var totalInc=0,totalFixedInc=0;
  var allTxs=loadDB().txs||[];
  allTxs.forEach(function(t){
    if(isIncomeLike(t)){totalInc+=incomeAmt(t);if(t.type==='수입'&&FIXED_INCOME_SUBS.indexOf(t.sub)>=0)totalFixedInc+=Number(t.amount)||0;}
  });
  var avgInc=months.length?totalInc/months.length:0;
  var avgFixedInc=months.length?totalFixedInc/months.length:0;

  var dsrTotal=avgInc>0?Math.round(totalBurden/avgInc*100):0;
  var dsrFixed=avgFixedInc>0?Math.round(totalBurden/avgFixedInc*100):0;
  function dsrColor(v){return v>=40?'var(--rd)':v>=25?'var(--yw)':'var(--gn)';}

  var html='<div class="card"><div class="card-title">💳 상환부담률 (DSR 유사) <span class="sub">· '+ym+' 기준</span></div>'
    +'<div class="dtl-card" id="dtl-dsr" onclick="toggleDtl(\'dtl-dsr\')">'
    +'<div class="g4 mb12">'
    +'<div class="kpi"><div class="kl">할부 납입</div><div class="kv" style="font-size:16px">'+f(insDue)+'</div><div class="kb" style="background:var(--mu2)"></div></div>'
    +'<div class="kpi"><div class="kl">부채 이자(추정)</div><div class="kv" style="font-size:16px">'+f(debtInterest)+'</div><div class="kb" style="background:var(--mu2)"></div></div>'
    +'<div class="kpi"><div class="kl">대출상환</div><div class="kv" style="font-size:16px">'+f(loanRepay)+'</div><div class="kb" style="background:var(--mu2)"></div></div>'
    +'<div class="kpi"><div class="kl">월 상환부담 합계</div><div class="kv" style="font-size:16px;color:var(--rd)">'+f(totalBurden)+'</div><div class="kb" style="background:var(--rd)"></div></div>'
    +'</div>'
    +'<div class="g2 mb8">'
    +'<div class="kpi"><div class="kl">평균 총수입 대비</div><div class="kv" style="color:'+dsrColor(dsrTotal)+'">'+dsrTotal+'%</div><div class="kb" style="background:'+dsrColor(dsrTotal)+'"></div></div>'
    +'<div class="kpi"><div class="kl">평균 고정수입 대비</div><div class="kv" style="color:'+dsrColor(dsrFixed)+'">'+dsrFixed+'%</div><div class="kb" style="background:'+dsrColor(dsrFixed)+'"></div></div>'
    +'</div>'
    +'<div style="font-size:11px;color:var(--mu)">통상 40% 이상이면 상환부담이 높은 편으로 봐요. 변동수입 의존도가 높다면 "고정수입 대비" 쪽을 더 보수적으로 참고하세요.</div>'
    +'<div class="dtl-hint">눌러서 구성 내역 상세보기 ▾</div>'
    +'<div class="dtl-body">'
    +(insRows.length?'<div style="font-size:11px;font-weight:700;margin-bottom:4px">💳 할부 항목</div>'+insRows.map(function(x){return'<div style="display:flex;justify-content:space-between;font-size:11px;padding:5px 2px;border-bottom:1px solid var(--bd)"><span>'+x.name+' ('+x.num+'/'+x.total+'회차)</span><span style="font-weight:700">'+ff(x.amt)+'</span></div>';}).join(''):'')
    +(debtRows.length?'<div style="font-size:11px;font-weight:700;margin:10px 0 4px">⚠️ 부채별 이자</div>'+debtRows.map(function(x){return'<div style="display:flex;justify-content:space-between;font-size:11px;padding:5px 2px;border-bottom:1px solid var(--bd)"><span>'+x.name+' (잔액 '+ff(x.bal)+' · 금리 '+x.rate+'%)</span><span style="font-weight:700;color:var(--rd)">'+ff(x.interest)+'</span></div>';}).join(''):'')
    +(loanRows.length?'<div style="font-size:11px;font-weight:700;margin:10px 0 4px">🏦 대출상환 내역</div>'+loanRows.map(function(t){return'<div style="display:flex;justify-content:space-between;font-size:11px;padding:5px 2px;border-bottom:1px solid var(--bd)"><span>'+(t.date||'').slice(5)+' '+escCatHtml(t.memo||'')+'</span><span style="font-weight:700">'+ff(t.amount)+'</span></div>';}).join(''):'')
    +'</div>'
    +'</div>'
    +'</div>';
  wrap.innerHTML=html;
}

// ── 절세계좌 한도 활용률 (ISA / 연금저축 / IRP) ──────────────────
// 기본값은 2026년 기준 통상적인 한도예요. 세법은 계속 바뀌니 직접 수정할 수 있게 해뒀어요.
var TAXLIMIT_KEY='gaegyebu_tax_limits';
var DEFAULT_TAX_LIMITS={isa:40000000,pension:6000000,combined:9000000};
function loadTaxLimits(){
  var tlv=readObjKey(TAXLIMIT_KEY);return Object.keys(tlv).length?tlv:Object.assign({},DEFAULT_TAX_LIMITS);
}
function saveTaxLimits(t){localStorage.setItem(TAXLIMIT_KEY,JSON.stringify(t));scheduleSync();}
function renderTaxLimitCard(ym){
  var wrap=document.getElementById('d-taxlimit');
  if(!wrap)return;
  var year=ym.slice(0,4);
  var limits=loadTaxLimits();
  var allTxs=loadDB().txs||[];
  var isaPaid=0,pensionPaid=0,irpPaid=0;
  var isaRows=[],pensionRows=[],irpRows=[];
  allTxs.forEach(function(t){
    if(t.date&&t.date.slice(0,4)===year&&(t.type==='저축'||t.type==='지출')){
      if(t.sub==='ISA'){isaPaid+=Number(t.amount)||0;isaRows.push(t);}
      else if(t.sub==='연금저축펀드'){pensionPaid+=Number(t.amount)||0;pensionRows.push(t);}
      else if(t.sub==='IRP'){irpPaid+=Number(t.amount)||0;irpRows.push(t);}
    }
  });
  if(!isaPaid&&!pensionPaid&&!irpPaid){wrap.innerHTML='';return;}

  var jeonguemEligible=Math.min(pensionPaid,limits.pension);
  var irpEligible=Math.min(irpPaid,Math.max(limits.combined-jeonguemEligible,0));
  var combinedEligible=jeonguemEligible+irpEligible;
  var isaPct=limits.isa>0?Math.round(isaPaid/limits.isa*100):0;
  var combinedPct=limits.combined>0?Math.round(combinedEligible/limits.combined*100):0;

  function mkBar(label,paid,limit,pct,note){
    var color=pct>=100?'var(--gn)':pct>=70?'var(--bl)':pct>=40?'var(--yw)':'var(--rd)';
    return'<div style="margin-bottom:10px">'
      +'<div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:3px">'
      +'<span style="font-weight:700">'+label+'</span>'
      +'<span>'+ff(paid)+' / '+ff(limit)+' <b style="color:'+color+'">('+pct+'%)</b></span>'
      +'</div>'
      +'<div style="height:8px;background:var(--sf3);border-radius:4px;overflow:hidden">'
      +'<div style="width:'+Math.min(pct,100)+'%;height:100%;background:'+color+';border-radius:4px"></div></div>'
      +(note?'<div style="font-size:11px;color:var(--mu);margin-top:2px">'+note+'</div>':'')
      +'</div>';
  }
  function txRows(rows){
    return rows.length?rows.sort(function(a,b){return(b.date||'')>(a.date||'')?1:-1;}).map(function(t){
      return'<div class="summary-row"><span>'+(t.date||'')+' '+escCatHtml(t.memo||'')+'</span><span style="font-weight:700">'+ff(t.amount)+'</span></div>';
    }).join(''):'<div style="font-size:11px;color:var(--mu)">내역 없음</div>';
  }

  var html='<div class="card"><div class="card-title">🏦 '+year+'년 절세계좌 한도 활용률 <button onclick="openTaxLimitSetup()" class="btn bg2 bsm" style="margin-left:auto;padding:3px 9px;font-size:11px">⚙️ 한도 수정</button></div>'
    +'<div class="dtl-card" id="dtl-tax" onclick="toggleDtl(\'dtl-tax\')">';
  if(isaPaid>0)html+=mkBar('ISA (연간 납입한도)',isaPaid,limits.isa,isaPct);
  if(pensionPaid>0||irpPaid>0){
    html+=mkBar('연금저축+IRP (세액공제 합산한도)',combinedEligible,limits.combined,combinedPct,'연금저축 '+ff(pensionPaid)+' + IRP '+ff(irpPaid)+' 납입 중 세액공제 인정분 기준');
    if(combinedPct<100){
      var remain=limits.combined-combinedEligible;
      html+='<div style="font-size:11px;color:var(--pu);font-weight:700">💡 연말까지 '+ff(remain)+' 더 넣으면 한도를 다 채울 수 있어요 (놓치면 세액공제 기회 손실)</div>';
    }
  }
  html+='<div class="dtl-hint">눌러서 납입 내역 상세보기 ▾</div>'
    +'<div class="dtl-body">'
    +(isaPaid>0?'<div style="font-size:11px;font-weight:700;margin-bottom:4px">ISA 납입 내역</div>'+txRows(isaRows):'')
    +(pensionPaid>0?'<div style="font-size:11px;font-weight:700;margin:8px 0 4px">연금저축펀드 납입 내역</div>'+txRows(pensionRows):'')
    +(irpPaid>0?'<div style="font-size:11px;font-weight:700;margin:8px 0 4px">IRP 납입 내역</div>'+txRows(irpRows):'')
    +'</div>'
    +'</div>'
    +'</div>';
  wrap.innerHTML=html;
}
// ── 절세 관리 탭 렌더링 ──────────────────────────────
function renderTaxHub(){
  var wrap=document.getElementById('d-taxhub');
  if(!wrap)return;
  var ym=gYM();
  var year=ym.slice(0,4);
  var limits=loadTaxLimits();
  var allTxs=loadDB().txs||[];

  // 연도별 누적 계산
  var isaPaid=0, pensionPaid=0, irpPaid=0, cheongyakPaid=0;
  var cardPaid=0, cashPaid=0, insurancePaid=0, rentPaid=0;
  var isaRows=[], pensionRows=[], irpRows=[], cheongyakRows=[];
  var cardRows=[], cashRows=[], insuranceRows=[], rentRows=[];

  allTxs.forEach(function(t){
    if(!t.date||t.date.slice(0,4)!==year)return;
    var amt=Number(t.amount)||0;
    if(t.type==='저축'){
      if(t.sub==='ISA'){isaPaid+=amt;isaRows.push(t);}
      else if(t.sub==='연금저축펀드'){pensionPaid+=amt;pensionRows.push(t);}
      else if(t.sub==='IRP'){irpPaid+=amt;irpRows.push(t);}
      else if(t.sub==='주택청약'){cheongyakPaid+=amt;cheongyakRows.push(t);}
    }
    if(t.type==='지출'){
      var isCard=!/현금|머니|포인트|간편결제|네이버페이|카카오페이|통장|예금|예탁금|계좌|펀드|ISA|청약/.test(t.payment||'');
      if(isCard){cardPaid+=amt;cardRows.push(t);}
      else{cashPaid+=amt;cashRows.push(t);}
      if(t.mid==='금융지출'&&t.sub==='보험료'){insurancePaid+=amt;insuranceRows.push(t);}
      if(t.mid==='주거'&&t.sub==='월세'){rentPaid+=amt;rentRows.push(t);}
    }
  });

  var TAX_LIMITS={
    isa:{paid:isaPaid,limit:limits.isa,name:'ISA',icon:'🏦',rows:isaRows},
    pension:{paid:pensionPaid,limit:limits.pension,name:'연금저축',icon:'🏦',rows:pensionRows},
    irp:{paid:irpPaid,limit:Math.max(limits.combined-limits.pension,0),name:'IRP',icon:'🏦',rows:irpRows},
    combined:{paid:pensionPaid+irpPaid,limit:limits.combined,name:'연금저축+IRP',icon:'🏦',rows:pensionRows.concat(irpRows)},
    cheongyak:{paid:cheongyakPaid,limit:24000000,name:'주택청약',icon:'🏠',rows:cheongyakRows},
    card:{paid:cardPaid,limit:15000000,name:'신용카드 등 소득공제',icon:'💳',rows:cardRows,note:'총급여 70% 한도(1,500만)'},
    cash:{paid:cashPaid,limit:2500000,name:'현금영수증',icon:'🧾',rows:cashRows},
    insurance:{paid:insurancePaid,limit:12000000,name:'보험료 소득공제',icon:'🛡️',rows:insuranceRows},
    rent:{paid:rentPaid,limit:7500000,name:'월세 세액공제',icon:'🏠',rows:rentRows,note:'연소득 7,000만 이하, 무주택자'}
  };

  function mkBar(key){
    var v=TAX_LIMITS[key];
    if(!v)return '';
    var paid=v.paid||0, limit=v.limit||1, pct=Math.min(100,Math.round(paid/limit*100));
    var color=pct>=100?'var(--rd)':pct>=70?'var(--bl)':pct>=40?'var(--yw)':'var(--gn)';
    var remain=limit-paid;
    var noteHtml='';
    if(v.note)noteHtml='<div style="font-size:11px;color:var(--mu);margin-top:2px">'+v.note+'</div>';
    if(paid>limit)noteHtml='<div style="font-size:11px;color:var(--rd);font-weight:700">⚠️ 한도 초과 '+ff(paid-limit)+' — 공제 불가능분 발생</div>';
    else if(remain>0)noteHtml='<div style="font-size:11px;color:var(--pu);font-weight:700">💡 '+ff(remain)+' 더 넣으면 한도 달성</div>';
    var icon=v.icon||'🏦';
    var label=icon+' '+v.name;
    return'<div style="margin-bottom:10px">'
      +'<div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:3px">'
      +'<span style="font-weight:700">'+label+'</span>'
      +'<span>'+ff(paid)+' / '+ff(limit)+' <b style="color:'+color+'">('+pct+'%)</b></span>'
      +'</div>'
      +'<div style="height:10px;background:var(--sf3);border-radius:5px;overflow:hidden">'
      +'<div style="width:'+Math.min(pct,100)+'%;height:100%;background:'+color+';border-radius:5px"></div></div>'
      +noteHtml
      +'</div>';
  }

  function txRowsDetail(rows){
    if(!rows.length)return '<div style="font-size:11px;color:var(--mu)">내역 없음</div>';
    return rows.sort(function(a,b){return(b.date||'')>(a.date||'')?1:-1;}).map(function(t){
      return'<div class="summary-row" style="display:flex;justify-content:space-between;padding:4px 0;border-bottom:1px solid var(--bd2);font-size:12px">'
        +'<span>'+(t.date||'').slice(5)+' '+escCatHtml(t.memo||t.sub||'')+'</span>'
        +'<span style="font-weight:700">'+ff(t.amount)+'</span></div>';
    }).join('');
  }

  var html='';
  // 절세계좌
  html+='<div class="card"><div class="card-title">🏦 절세계좌 한도 활용률 <button onclick="openTaxLimitSetup()" class="btn bg2 bsm" style="margin-left:auto;padding:3px 9px;font-size:11px">⚙️ 한도 수정</button></div>';
  html+='<div style="display:grid;gap:10px">'+mkBar('isa')+mkBar('pension')+mkBar('irp')+mkBar('combined')+mkBar('cheongyak')+'</div></div>';

  // 일상 절세
  html+='<div class="card mt12"><div class="card-title">💳 일상 절세 한도 활용률</div>';
  html+='<div style="display:grid;gap:10px">'+mkBar('card')+mkBar('cash')+mkBar('insurance')+mkBar('rent')+'</div></div>';

  // 내역 상세 (접이식)
  html+='<div class="card mt12"><div class="card-title">📋 납입·사용 내역 상세</div>';
  var detailKeys=['isa','pension','irp','cheongyak','card','cash','insurance','rent'];
  var detailLabels={'isa':'ISA','pension':'연금저축','irp':'IRP','cheongyak':'주택청약','card':'신용카드','cash':'현금영수증','insurance':'보험료','rent':'월세'};
  detailKeys.forEach(function(key){
    var v=TAX_LIMITS[key];
    if(!v||!v.rows.length)return;
    html+='<details class="fold-card" style="margin-top:8px">'
      +'<summary class="cv-sec" style="display:flex;align-items:center;gap:8px">'
      +'<span class="badge" style="background:var(--sf2);color:var(--bl)">'+detailLabels[key]+' '+v.rows.length+'건</span>'
      +'<span style="color:var(--mu);font-size:12px">누적 '+ff(v.paid)+' / 한도 '+ff(v.limit)+'</span>'
      +'</summary>'
      +'<div style="padding-top:8px">'+txRowsDetail(v.rows)+'</div>'
      +'</details>';
  });
  html+='</div>';

  wrap.innerHTML=html;
}

function openTaxLimitSetup(){
  var limits=loadTaxLimits();
  var existing=document.getElementById('taxlimit-md');if(existing)existing.remove();
  var md=document.createElement('div');md.className='mdbg on';md.id='taxlimit-md';
  md.innerHTML='<div class="md">'
    +'<div class="mdh"><h3>⚙️ 절세계좌 한도 수정</h3><button class="mdc" onclick="document.getElementById(\'taxlimit-md\').remove()">✕</button></div>'
    +'<div style="font-size:11px;color:var(--mu);margin-bottom:8px">세법 개정으로 한도가 바뀌면 여기서 직접 수정하세요.</div>'
    +'<div><label>ISA 연간 납입한도(원)</label><input type="number" id="tl-isa" value="'+limits.isa+'" class="md-input"></div>'
    +'<div class="mt8"><label>연금저축 세액공제 한도(원)</label><input type="number" id="tl-pension" value="'+limits.pension+'" class="md-input"></div>'
    +'<div class="mt8"><label>연금저축+IRP 합산 세액공제 한도(원)</label><input type="number" id="tl-combined" value="'+limits.combined+'" class="md-input"></div>'
    +'<div class="fx g8 mt8">'
    +'<button class="btn bp" onclick="confirmTaxLimitSetup()">💾 저장</button>'
    +'<button class="btn bg2" onclick="document.getElementById(\'taxlimit-md\').remove()">취소</button>'
    +'</div>'
    +'</div>';
  document.body.appendChild(md);
}
function confirmTaxLimitSetup(){
  var limits={
    isa:Number(document.getElementById('tl-isa').value)||DEFAULT_TAX_LIMITS.isa,
    pension:Number(document.getElementById('tl-pension').value)||DEFAULT_TAX_LIMITS.pension,
    combined:Number(document.getElementById('tl-combined').value)||DEFAULT_TAX_LIMITS.combined
  };
  saveTaxLimits(limits);
  document.getElementById('taxlimit-md').remove();
  renderAst();
  showToast('✅ 한도가 저장됐어요!');
}

function renderLeverageCard(ym,am,r){
  var wrap=document.getElementById('d-leverage');
  if(!wrap)return;

  if(r.td<=0){
    wrap.innerHTML='<div class="card"><div class="card-title">⚠️ 레버리지 리스크</div><div class="em">등록된 부채가 없어요 — 레버리지 리스크 없이 순자산을 쌓고 계세요 👍</div></div>';
    return;
  }

  var ratio=r.nw>0?Math.round(r.td/r.nw*100):999;
  var riskColor=ratio<20?'var(--gn)':ratio<40?'var(--yw)':'var(--rd)';
  var riskLabel=ratio<20?'안전':ratio<40?'주의':'위험';

  // 투자성 자산(주식/코인 등 cat='투자')만 시장충격 스트레스 테스트 대상으로 삼는다.
  // (연금/보험/부동산 등은 원금 변동성이 낮거나 다른 성격의 자산이라 제외)
  var investAssetTotal=AI.filter(function(a){return!a.d&&a.cat==='투자';})
    .reduce(function(s,a){return s+(Number(am[a.n])||0);},0);
  var otherAssetTotal=r.ta-investAssetTotal;
  var scenarios=[0,-10,-20,-30,-40].map(function(dropPct){
    var newInvest=Math.round(investAssetTotal*(1+dropPct/100));
    var newTa=otherAssetTotal+newInvest;
    var newNw=newTa-r.td;
    var newRatio=newNw>0?Math.round(r.td/newNw*100):999;
    return{drop:dropPct,nw:newNw,ratio:newRatio};
  });

  // 부채 이자 부담: 부채 항목 중 금리(rate) 설정된 것들의 예상 월 이자 합
  var debtItems=AI.filter(function(a){return a.d;});
  var monthlyInterest=0;
  debtItems.forEach(function(a){
    var bal=Number(am[a.n])||0;
    if(a.rate>0)monthlyInterest+=Math.round(bal*a.rate/100/12);
  });
  // 평균 고정 월수입 (전체 기간, FIXED_INCOME_SUBS 기준)
  var allTxs2=loadDB().txs||[];
  var allMonths2=getAllMonths();
  var fixedIncTotal=0;
  allTxs2.forEach(function(t){if(t.type==='수입'&&FIXED_INCOME_SUBS.indexOf(t.sub)>=0)fixedIncTotal+=Number(t.amount)||0;});
  var avgFixedInc=allMonths2.length?Math.round(fixedIncTotal/allMonths2.length):0;
  var interestBurdenPct=avgFixedInc>0?Math.round(monthlyInterest/avgFixedInc*100):0;

  var hist=getLeverageHistory();

  var card=document.createElement('div');card.className='card';
  var html='<div class="card-title">⚠️ 레버리지 리스크 대시보드 <span class="sub">· 부채로 투자자산을 키우고 있는 정도</span></div>';
  html+='<div class="dtl-card" id="dtl-lev" onclick="toggleDtl(\'dtl-lev\')">';

  // 1) 레버리지 비율 게이지
  html+='<div style="display:flex;align-items:center;justify-content:space-between;background:var(--sf2);border-radius:var(--r);padding:14px;margin-bottom:12px">'
    +'<div><div style="font-size:12px;color:var(--mu2);margin-bottom:2px">레버리지 비율 (부채 ÷ 순자산)</div>'
    +'<div style="font-size:11px;color:var(--mu)">부채 '+ff(r.td)+' · 순자산 '+ff(r.nw)+'</div></div>'
    +'<div style="text-align:right"><div style="font-size:26px;font-weight:900;color:'+riskColor+'">'+ratio+'%</div>'
    +'<span class="bk" style="background:'+riskColor+';color:#fff;font-size:11px">'+riskLabel+'</span></div>'
    +'</div>';

  // 2) 스트레스 테스트
  html+='<div style="font-size:12px;font-weight:700;margin-bottom:6px">📉 투자자산 하락 시나리오 (연금·보험·부동산 등 제외, 주식·코인성 자산 '+ff(investAssetTotal)+' 대상)</div>'
    +'<div style="overflow-x:auto;margin-bottom:12px"><table style="width:100%;border-collapse:collapse;min-width:420px"><thead><tr>'
    +scenarios.map(function(s){return'<th style="text-align:center;font-size:11px;color:var(--mu);font-weight:700;padding:5px 4px;border-bottom:1px solid var(--bd)">'+(s.drop===0?'현재':s.drop+'%')+'</th>';}).join('')
    +'</tr></thead><tbody><tr>'
    +scenarios.map(function(s){
      var c=s.ratio>=40?'var(--rd)':s.ratio>=20?'var(--yw)':'var(--gn)';
      return'<td style="text-align:center;padding:6px 4px"><div style="font-size:12px;font-weight:700;color:'+(s.nw<0?'var(--rd)':'var(--tx)')+'">'+f(s.nw)+'</div><div style="font-size:11px;color:'+c+';font-weight:700">레버리지 '+s.ratio+'%</div></td>';
    }).join('')
    +'</tr></tbody></table></div>';

  // 3) 이자부담
  if(monthlyInterest>0){
    html+='<div class="'+(avgFixedInc>0?'g2':'')+' mb12">'
      +'<div class="kpi"><div class="kl">예상 월 이자비용</div><div class="kv" style="font-size:16px;color:var(--rd)">'+f(monthlyInterest)+'</div><div class="kb" style="background:var(--rd)"></div></div>'
      +(avgFixedInc>0?'<div class="kpi"><div class="kl">평균 고정 월수입 대비</div><div class="kv" style="font-size:16px;color:'+(interestBurdenPct>15?'var(--rd)':'var(--tx)')+'">'+interestBurdenPct+'%</div><div class="kb" style="background:'+(interestBurdenPct>15?'var(--rd)':'var(--mu2)')+'"></div></div>':'')
      +'</div>';
  }

  html+='<div class="dtl-hint">눌러서 항목별 상세보기 ▾</div>'
    +'<div class="dtl-body">'
    +'<div style="font-size:11px;font-weight:700;margin-bottom:4px">📈 투자자산 항목 (스트레스 테스트 대상)</div>'
    +(AI.filter(function(a){return!a.d&&a.cat==='투자';}).map(function(a){
      var v=Number(am[a.n])||0;if(!v)return'';
      return'<div class="summary-row"><span>'+a.n+'</span><span style="font-weight:700">'+ff(v)+'</span></div>';
    }).join('')||'<div style="font-size:11px;color:var(--mu)">없음</div>')
    +'<div style="font-size:11px;font-weight:700;margin:8px 0 4px">⚠️ 부채 항목</div>'
    +(debtItems.map(function(a){
      var v=Number(am[a.n])||0;if(!v)return'';
      return'<div class="summary-row"><span>'+a.n+(a.rate?' (금리 '+a.rate+'%)':' (금리 미설정)')+'</span><span style="font-weight:700;color:var(--rd)">'+ff(v)+'</span></div>';
    }).join('')||'<div style="font-size:11px;color:var(--mu)">없음</div>')
    +'</div>'
    +'</div>';

  // 4) 추이 차트
  if(hist.length>1){
    html+='<div style="font-size:12px;font-weight:700;margin-bottom:6px">📈 레버리지 비율 추이</div>'
      +'<div style="position:relative;height:180px"><canvas id="levC"></canvas></div>';
  }

  card.innerHTML=html;
  wrap.innerHTML='';wrap.appendChild(card);

  if(hist.length>1&&document.getElementById('levC')){
    if(levC)levC.destroy();
    levC=new Chart(document.getElementById('levC'),{
      type:'line',
      data:{labels:hist.map(function(h){var p=h.ym.split('-');return p[0].slice(2)+'/'+p[1];}),
        datasets:[{label:'레버리지 비율(%)',data:hist.map(function(h){return Math.min(h.ratio,200);}),borderColor:'#dc2626',backgroundColor:'rgba(220,38,38,.1)',fill:true,borderWidth:2,pointRadius:3,tension:0.3}]},
      options:{responsive:true,maintainAspectRatio:false,
        plugins:{legend:{display:false},tooltip:{callbacks:{label:function(ctx){
          var real=hist[ctx.dataIndex].ratio;
          return '레버리지 '+real+'%'+(real>200?' (자산보다 부채가 훨씬 많아 위험 구간이에요)':'');
        }}}},
        scales:{x:{ticks:{color:'#4a6fa5',autoSkip:true,maxTicksLimit:12},grid:{color:'rgba(0,0,0,.08)'}},
        y:{min:0,max:200,ticks:{color:'#4a6fa5',callback:function(v){return v+(v>=200?'%+':'%');}},grid:{color:'rgba(0,0,0,.08)'}}}}
    });
  }
}

// ── 대환(리파이낸싱) 이자 절감 계산기 ──────────────────────────
var PREPAY_KEY='gaegyebu_prepay_amounts';
function getPrepayAmounts(){return readObjKey(PREPAY_KEY);}
function setPrepayAmount(name,amt){
  var m=getPrepayAmounts();
  if(amt>0)m[name]=amt;else delete m[name];
  localStorage.setItem(PREPAY_KEY,JSON.stringify(m));
  scheduleSync();
}
function onPrepayInput(el){
  setPrepayAmount(el.dataset.name,Number(el.value)||0);
  renderRefiCard();
}
function renderRefiCard(){
  var wrap=document.getElementById('d-refi');
  if(!wrap)return;
  var ym=gYM();var am=getAssets(ym);
  var prepay=getPrepayAmounts();
  var debtItems=AI.map(function(a,i){return{a:a,i:i};}).filter(function(o){return o.a.d;});
  var rated=debtItems.filter(function(o){return Number(o.a.rate)>0&&(Number(am[o.a.n])||0)>0;});

  var html='<div class="card"><div class="card-title">💰 선납(중도상환) 시 예상 이자 절감액 <span class="sub">· 미리 갚을 금액을 입력해보세요</span></div>';

  if(!debtItems.length){
    html+='<div class="em">등록된 부채 항목이 없어요. "＋ 항목추가"로 부채 항목을 만들어보세요.</div></div>';
    wrap.innerHTML=html;return;
  }
  if(!rated.length){
    html+='<div class="em">부채 항목(⚙️ 수정)에 "현재 금리"와 이번달 잔액을 입력하면 계산돼요.</div></div>';
    wrap.innerHTML=html;return;
  }

  var totalPrepay=0,totalAnnual=0,totalMonthly=0;
  html+='<div style="display:flex;flex-direction:column;gap:8px;margin-bottom:12px">';
  rated.forEach(function(o){
    var a=o.a;var bal=Number(am[a.n])||0;var rate=Number(a.rate)||0;
    var pv=Math.min(Number(prepay[a.n])||0,bal);
    var annual=Math.round(pv*rate/100);
    var monthly=Math.round(annual/12);
    var newBal=bal-pv;
    totalPrepay+=pv;totalAnnual+=annual;totalMonthly+=monthly;
    html+='<div style="background:var(--sf2);border-radius:8px;padding:10px 12px">'
      +'<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">'
      +'<span style="font-size:16px">'+a.emoji+'</span>'
      +'<span style="font-size:12px;font-weight:700;min-width:110px">'+a.n+'</span>'
      +'<span style="font-size:11px;color:var(--mu);flex:1">잔액 '+ff(bal)+' · 금리 '+rate+'%</span>'
      +'<span style="font-size:11px;color:var(--mu2);white-space:nowrap">선납액(원)</span>'
      +'<input type="number" data-name="'+a.n.replace(/"/g,'&quot;')+'" onblur="onPrepayInput(this)" value="'+(pv||'')+'" placeholder="0" style="width:120px;background:var(--sf3);border:1px solid var(--bd2);color:var(--tx);padding:5px 8px;border-radius:var(--rs);font-size:12px;font-weight:700;text-align:right;font-family:inherit">'
      +'</div>'
      +(pv>0?('<div style="display:flex;gap:16px;margin-top:8px;font-size:11px;color:var(--mu);flex-wrap:wrap">'
        +'<span>선납 후 잔액 <b style="color:var(--tx)">'+ff(newBal)+'</b></span>'
        +'<span>연간 이자절감 <b style="color:var(--gn)">'+ff(annual)+'</b></span>'
        +'<span>월간 이자절감 <b style="color:var(--gn)">'+ff(monthly)+'</b></span>'
        +'</div>'):'')
      +'</div>';
  });
  html+='</div>';

  html+='<div class="g3">'
    +'<div class="kpi"><div class="kl">총 선납 예정액</div><div class="kv" style="font-size:16px">'+f(totalPrepay)+'</div><div class="kb" style="background:var(--mu2)"></div></div>'
    +'<div class="kpi"><div class="kl">예상 연간 이자절감</div><div class="kv" style="font-size:16px;color:'+(totalAnnual>0?'var(--gn)':'var(--mu)')+'">'+f(totalAnnual)+'</div><div class="kb" style="background:'+(totalAnnual>0?'var(--gn)':'var(--mu2)')+'"></div></div>'
    +'<div class="kpi"><div class="kl">예상 월간 이자절감</div><div class="kv" style="font-size:16px;color:'+(totalMonthly>0?'var(--gn)':'var(--mu)')+'">'+f(totalMonthly)+'</div><div class="kb" style="background:'+(totalMonthly>0?'var(--gn)':'var(--mu2)')+'"></div></div>'
    +'</div>'
    +'</div>';

  wrap.innerHTML=html;
}

// ── 자산 항목 추가/수정/삭제 ──────────────────────────────────
var AST_CATS=['투자','절세계좌','연금','보험저축','저축','부동산','기타','부채'];
function openAddAsset(){
  var existing=document.getElementById('add-asset-md');if(existing)existing.remove();
  var md=document.createElement('div');md.className='mdbg on';md.id='add-asset-md';
  md.innerHTML='<div class="md">'
    +'<div class="mdh"><h3>➕ 자산 항목 추가</h3><button class="mdc" onclick="document.getElementById(\'add-asset-md\').remove()">✕</button></div>'
    +'<div class="fg c2">'
    +'<div><label>이름</label><input type="text" id="aast-name" placeholder="예: 청년도약계좌" class="md-input"></div>'
    +'<div><label>이모지</label><input type="text" id="aast-emoji" placeholder="💰" value="💰" class="md-input"></div>'
    +'</div>'
    +'<div class="fg c2">'
    +'<div><label>카테고리</label><select id="aast-cat" onchange="onAastCat()" class="md-input">'
    +AST_CATS.map(function(c){return'<option value="'+c+'">'+c+'</option>';}).join('')
    +'</select></div>'
    +'<div id="aast-rate-wrap" style="display:none"><label>현재 금리(%)</label><input type="number" step="0.01" id="aast-rate" placeholder="예: 6.5" class="md-input"></div>'
    +'</div>'
    +'<div id="aast-auto-wrap" class="mt8"><label>저축 거래 자동연동 (선택)</label><select id="aast-auto" class="md-input">'
    +'<option value="">직접 입력(수동)</option>'
    +CATS['저축'].s.map(function(s){return'<option value="'+s+'">'+s+' 거래 누적으로 자동계산</option>';}).join('')
    +'</select><div style="font-size:11px;color:var(--mu);margin-top:4px">연동하면 매달 잔액을 직접 안 넣어도, 해당 저축 거래를 기록할 때마다 자동으로 쌓여요 (이자 없이 원금만 쌓이는 항목에 적합해요).</div></div>'
    +'<div class="fx g8 mt8">'
    +'<button class="btn bp" onclick="confirmAddAsset()">💾 추가</button>'
    +'<button class="btn bg2" onclick="document.getElementById(\'add-asset-md\').remove()">취소</button>'
    +'</div>'
    +'</div>';
  document.body.appendChild(md);
}
function onAastCat(){
  var cat=document.getElementById('aast-cat').value;
  var rw=document.getElementById('aast-rate-wrap');
  if(rw)rw.style.display=cat==='부채'?'':'none';
  var aw=document.getElementById('aast-auto-wrap');
  if(aw)aw.style.display=cat==='부채'?'none':'';
}
function confirmAddAsset(){
  var name=document.getElementById('aast-name').value.trim();
  if(!name){showToast('⚠️ 이름을 입력해주세요.');return;}
  if(AI.some(function(a){return a.n===name;})){showToast('⚠️ 이미 있는 이름이에요.');return;}
  var emoji=document.getElementById('aast-emoji').value.trim()||'💰';
  var cat=document.getElementById('aast-cat').value;
  var isDebt=cat==='부채';
  var rate=isDebt?(Number(document.getElementById('aast-rate').value)||0):0;
  var autoSub=isDebt?'':(document.getElementById('aast-auto').value||'');
  addAssetItem({n:name,emoji:emoji,cat:cat,d:isDebt,rate:rate,autoSub:autoSub});
  document.getElementById('add-asset-md').remove();
  renderAst();
  showToast('✅ 자산 항목 추가됐어요!');
}
function openEditAsset(i){
  var a=AI[i];if(!a)return;
  var existing=document.getElementById('edit-asset-md');if(existing)existing.remove();
  var md=document.createElement('div');md.className='mdbg on';md.id='edit-asset-md';
  md.innerHTML='<div class="md">'
    +'<div class="mdh"><h3>⚙️ 자산 항목 수정</h3><button class="mdc" onclick="document.getElementById(\'edit-asset-md\').remove()">✕</button></div>'
    +'<div class="fg c2">'
    +'<div><label>이름</label><input type="text" id="east-name" value="'+a.n.replace(/"/g,'&quot;')+'" class="md-input"></div>'
    +'<div><label>이모지</label><input type="text" id="east-emoji" value="'+a.emoji+'" class="md-input"></div>'
    +'</div>'
    +'<div class="fg c2">'
    +'<div><label>카테고리</label><select id="east-cat" onchange="onEastCat()" class="md-input">'
    +AST_CATS.map(function(c){return'<option value="'+c+'"'+(c===a.cat?' selected':'')+'>'+c+'</option>';}).join('')
    +'</select></div>'
    +'<div id="east-rate-wrap" style="display:'+(a.d?'':'none')+'"><label>현재 금리(%)</label><input type="number" step="0.01" id="east-rate" value="'+(a.rate||'')+'" class="md-input"></div>'
    +'</div>'
    +'<div id="east-auto-wrap" class="mt8" style="display:'+(a.d?'none':'')+'"><label>저축 거래 자동연동 (선택)</label><select id="east-auto" class="md-input">'
    +'<option value="">직접 입력(수동)</option>'
    +CATS['저축'].s.map(function(s){return'<option value="'+s+'"'+(a.autoSub===s?' selected':'')+'>'+s+' 거래 누적으로 자동계산</option>';}).join('')
    +'</select><div style="font-size:11px;color:var(--mu);margin-top:4px">연동하면 매달 잔액을 직접 안 넣어도, 해당 저축 거래를 기록할 때마다 자동으로 쌓여요.</div></div>'
    +'<div class="fx g8 mt8">'
    +'<button class="btn bp" onclick="confirmEditAsset('+i+')">💾 저장</button>'
    +'<button class="btn bg2" onclick="document.getElementById(\'edit-asset-md\').remove()">취소</button>'
    +'</div>'
    +'</div>';
  document.body.appendChild(md);
}
function onEastCat(){
  var cat=document.getElementById('east-cat').value;
  var rw=document.getElementById('east-rate-wrap');
  if(rw)rw.style.display=cat==='부채'?'':'none';
  var aw=document.getElementById('east-auto-wrap');
  if(aw)aw.style.display=cat==='부채'?'none':'';
}
function confirmEditAsset(i){
  var name=document.getElementById('east-name').value.trim();
  if(!name){showToast('⚠️ 이름을 입력해주세요.');return;}
  var emoji=document.getElementById('east-emoji').value.trim()||'💰';
  var cat=document.getElementById('east-cat').value;
  var isDebt=cat==='부채';
  var rate=isDebt?(Number(document.getElementById('east-rate').value)||0):0;
  var autoSub=isDebt?'':(document.getElementById('east-auto').value||'');
  var oldName=AI[i]?AI[i].n:null;
  var migratedMonths=0;
  if(oldName&&oldName!==name){
    // 이름이 바뀌면, 과거 월별 자산 스냅샷에 남아있던 옛 이름의 값도 새 이름으로 같이 옮겨준다.
    // (안 그러면 "아반떼"였던 시절 값이 "자동차(G80)"라는 새 이름과 연결이 끊겨서 과거 달에는 안 보이게 됨)
    var db=loadDB();var assets=db.assets||{};var changed=false;
    Object.keys(assets).forEach(function(ym){
      var am=assets[ym];if(!am)return;
      if(Object.prototype.hasOwnProperty.call(am,oldName)){
        if(!Object.prototype.hasOwnProperty.call(am,name)){
          am[name]=am[oldName];
          migratedMonths++;
        }
        delete am[oldName];
        changed=true;
      }
    });
    if(changed){saveDB(db);}
  }
  updateAssetItem(i,{n:name,emoji:emoji,cat:cat,d:isDebt,rate:rate,autoSub:autoSub});
  document.getElementById('edit-asset-md').remove();
  renderAst();
  showToast('✅ 자산 항목 수정됐어요!'+(migratedMonths>0?(' 과거 '+migratedMonths+'개월치 데이터도 새 이름으로 옮겼어요.'):''));
}
function deleteAssetItem(i){
  var a=AI[i];if(!a)return;
  if(!confirm('"'+a.n+'" 항목을 삭제할까요?\n(과거 월별 입력값은 자산 데이터에 남아있지만 더는 표시되지 않아요)'))return;
  removeAssetItem(i);
  renderAst();
  showToast('🗑️ 삭제됐어요.');
}
// ── 뱅크샐러드 CSV 가져오기 ──────────────────────────────
// 뱅크샐러드 카테고리 → 가계부 중분류/소분류 매핑
// 뱅크샐러드 실제 엑셀 내보내기 형식: 대분류|소분류 조합 → 가계부 mid/sub
var BS_CAT_MAP={
  '금융|보험':'금융지출|보험료','금융|이자/대출':'금융지출|이자/대출','금융|업무 투자':'금융지출|기타금융지출',
  '금융|저축':'금융지출|기타금융지출','금융|투자':'금융지출|기타금융지출','금융|카드':'금융지출|기타금융지출','금융|미분류':'금융지출|기타금융지출',
  '식비|배달':'식비|배달','식비|밥값':'식비|외식','식비|식재료':'식비|식자재','식비|식료품':'식비|식자재','식비|미분류':'식비|외식',
  '유흥|술':'유흥|음주','유흥|대리':'유흥|대리비','유흥|담배':'유흥|기타유흥','유흥|미분류':'유흥|기타유흥',
  '교통|택시':'교통|택시','교통|철도':'교통|철도','교통|대중교통':'교통|대중교통','교통|시외버스':'교통|기타교통비',
  '카페/간식|커피/음료':'식비|커피','카페/간식|미분류':'식비|커피','카페/간식|기타간식':'식비|커피',
  '데이트|식비':'데이트|식비','데이트|여행':'데이트|여행','데이트|선물':'데이트|선물','데이트|교통':'데이트|교통비','데이트|기타':'데이트|식비','데이트|미분류':'데이트|식비',
  '온라인쇼핑|미분류':'생활|생활용품','온라인쇼핑|화장품 구매':'꾸밈|화장품','온라인쇼핑|의류 구매':'꾸밈|의류',
  '온라인쇼핑|서비스구독':'문화여가|구독료','온라인쇼핑|기타 구매':'생활|기타생활비',
  '경조/선물|선물':'경조선물|선물','경조/선물|엄마 보험/회비':'경조선물|엄마보험','경조/선물|축의금':'경조선물|경조사','경조/선물|부의금':'경조선물|경조사',
  '자동차|통행료':'자동차|주차/통행료','자동차|정비/수리':'자동차|유지비 등','자동차|주유':'자동차|주유',
  '자동차|차량보험':'자동차|자동차 보험','자동차|세차':'자동차|유지비 등','자동차|자동차세':'자동차|자동차 세금',
  '자동차|주차':'자동차|주차/통행료','자동차|미분류':'자동차|유지비 등',
  '생활|생필품':'생활|생활용품','생활|미분류':'생활|생활용품','생활|가구/가전':'생활|가구/가전','생활|생활서비스':'생활|생활서비스','생활|세탁':'생활|생활서비스',
  '주거/통신|휴대폰':'통신|휴대폰','주거/통신|월세':'주거|월세','주거/통신|가스비':'주거|가스비','주거/통신|전기세':'주거|전기요금','주거/통신|관리비':'주거|관리비',
  '건강/미용/관리|병원':'건강|병원','건강/미용/관리|미용':'꾸밈|미용실','건강/미용/관리|치과':'건강|병원','건강/미용/관리|약국':'건강|약국',
  '건강/미용/관리|피부과':'건강|병원','건강/미용/관리|건강용품':'건강|건강식품','건강/미용/관리|미분류':'건강|기타건강관리',
  '문화/여가|스포츠':'건강|운동','문화/여가|미분류':'문화여가|기타문화비','문화/여가|영화':'문화여가|영화관람','문화/여가|취미/체험':'문화여가|기타문화비',
  '반려동물|펫용품':'반려동물|메리용품','반려동물|동물병원':'반려동물|펫보험/병원','반려동물|사료/간식':'반려동물|메리사료/간식',
  '여행/숙박|여행':'여행|기타여행비','여행/숙박|숙박비':'여행|숙박비','여행/숙박|미분류':'여행|기타여행비','여행/숙박|항공권':'여행|항공권',
  // 수입
  '투자수입|미분류':'수입|투자수입','중고거래|미분류':'수입|중고거래수입','기타수입|미분류':'수입|기타수입','보험금|미분류':'수입|보험금수입',
  'AZ 급여|미분류':'수입|AZ 급여','레드윗 급여|미분류':'수입|레드윗 급여','앱테크|미분류':'수입|기타수입','돌보미 급여|미분류':'수입|돌보미수입','용돈|미분류':'수입|기타수입'
};
// 이체>저축 항목은 소분류가 다 "미분류"라서, 내용/메모/결제수단 텍스트에서 키워드로 어느 저축상품인지 추정한다
function classifySavingsSub(text){
  if(/IRP|퇴직연금/.test(text))return'IRP';
  if(/청약/.test(text))return'주택청약';
  if(/KDB/i.test(text))return'종신(KDB)';
  if(/라이나/.test(text))return'종신(라이나)';
  if(/ISA/i.test(text))return'ISA';
  if(/연금저축|연저/.test(text))return'연금저축펀드';
  if(/청년/.test(text))return'연금저축펀드';
  return null;
}

// ── 예산 템플릿(BT)에 아직 등록 안 된 카테고리에, 최근 실적 평균을 "초안"으로 채워두는 함수 ──
// BT에 추가만 하고 값은 평균 지출액이라, 예산탭에서 그대로 확정해도 되고 원하는 값으로 고쳐도 됨.
// (전월 95% 자동채움과 달리, 최근 최대 6개월 평균을 써서 카테고리 신설 초반의 값 튐을 줄인다.)
function fillMissingBudgetTemplates(){
  var allMonths=getAllMonths();
  var recentMonths=allMonths.slice(-6); // 최근 최대 6개월
  if(!recentMonths.length)return;
  var db=loadDB();var txs=db.txs||[];
  var recentTxs=txs.filter(function(t){return t.date&&recentMonths.indexOf(t.date.slice(0,7))>=0;});
  // 이미 BT에 등록된 mid|sub 조합은 건너뜀
  var existing={};
  BT.forEach(function(item){existing[item.mid+'|'+item.sub]=true;});
  // 카테고리 트리(CATS)에 정의된 모든 지출 대분류/소분류 조합 중, 실제 실적이 있고 BT에 없는 것만 대상으로 함
  var sumBySubKey={};
  recentTxs.forEach(function(t){
    if(t.type!=='지출')return;
    var key=t.mid+'|'+t.sub;
    sumBySubKey[key]=(sumBySubKey[key]||0)+(Number(t.amount)||0);
  });
  var added=0;
  Object.keys(CATS).forEach(function(mid){
    var cat=CATS[mid];if(cat.p!=='지출')return;
    cat.s.forEach(function(sub){
      var key=mid+'|'+sub;
      if(existing[key])return; // 이미 예산 설정돼 있음
      var sum=sumBySubKey[key]||0;
      if(sum<=0)return; // 실적 자체가 없으면 채울 근거가 없으니 건너뜀(계속 "예산 미설정"으로 남아 눈에 띄게 함)
      var avg=Math.round(sum/recentMonths.length/1000)*1000;
      if(avg<=0)return;
      BT.push({mid:mid,sub:sub,amount:avg});
      added++;
    });
  });
  if(added>0)saveBT();
  return added;
}
// 예산 탭 버튼에서 수동으로 호출하는 진입점 (확인창 + 결과 안내 + 화면 갱신)
function fillMissingBudgetTemplatesManual(){
  if(!confirm('예산이 설정 안 된 카테고리(예: 데이트)에, 최근 최대 6개월 지출 평균으로 예산 초안을 채울까요?\n이미 예산이 설정된 카테고리는 건드리지 않아요. 채워진 값은 예산탭에서 언제든 수정할 수 있어요.'))return;
  var added=fillMissingBudgetTemplates();
  if(added>0)showToast('📊 예산 미설정 카테고리 '+added+'개에 최근 평균 지출로 예산 초안을 채워뒀어요. 확인/수정해주세요.');
  else showToast('채울 카테고리가 없어요. 이미 다 설정돼 있거나, 최근 실적이 없는 카테고리예요.');
  if(curPage==='bud')renderBud();
}

// 엑셀 도구(SheetJS, 약 1MB)는 앱을 열 때마다 받지 않고 엑셀 가져오기를 누를 때만 불러온다(2026-11-10 가볍게). 주소·무결성 값은 예전 <script> 태그와 같음
var XLSX_SRC='https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js',XLSX_SRI='sha384-EnyY0/GSHQGSxSgMwaIPzSESbqoOLSexfnSMN2AP+39Ckmn92stwABZynq1JyzdT';
var _xlsxLoading=null;
function loadXLSX(){
  if(typeof XLSX!=='undefined')return Promise.resolve();
  if(_xlsxLoading)return _xlsxLoading;
  _xlsxLoading=new Promise(function(res,rej){
    var sc=document.createElement('script');sc.src=XLSX_SRC;sc.integrity=XLSX_SRI;sc.crossOrigin='anonymous';
    sc.onload=function(){res();};sc.onerror=function(){_xlsxLoading=null;rej(new Error('xlsx'));};
    document.head.appendChild(sc);
  });
  return _xlsxLoading;
}
function importBankSalad(e){
  var file=e.target.files[0];if(!file)return;
  var isExcel=/\.xlsx?$/i.test(file.name);
  if(isExcel&&typeof XLSX==='undefined'){ // 처음이면 엑셀 도구를 받은 뒤 같은 파일로 다시
    showToast('📥 엑셀 도구를 불러오는 중…');
    loadXLSX().then(function(){importBankSalad({target:{files:[file],value:''}});}).catch(function(){showToast('❌ 엑셀 도구를 불러오지 못했어요. 인터넷 연결을 확인해 주세요.');});
    e.target.value='';return;
  }
  var reader=new FileReader();
  reader.onload=function(ev){
    try{
      var rows; // 2차원 배열: rows[0]=헤더, rows[i]=[날짜,시간,타입,대분류,소분류,내용,금액,화폐,결제수단,메모]
      if(isExcel){
        var wb=XLSX.read(ev.target.result,{type:'array',cellDates:true});
        // "가계부 내역" 시트를 우선 찾고, 없으면 첫 시트 사용
        var sheetName=wb.SheetNames.find(function(n){return n.indexOf('가계부')>=0;})||wb.SheetNames[0];
        rows=XLSX.utils.sheet_to_json(wb.Sheets[sheetName],{header:1,raw:false,dateNF:'yyyy-mm-dd'});
      }else{
        var text=ev.target.result;
        if(text.charCodeAt(0)===0xFEFF)text=text.slice(1);
        rows=text.split('\n').filter(function(l){return l.trim();}).map(function(l){
          return l.split(',').map(function(c){return c.trim().replace(/"/g,'');});
        });
      }
      if(!rows||rows.length<2){showToast('❌ 빈 파일이에요.');return;}

      var header=rows[0].map(function(h){return(h||'').toString().trim();});
      function findCol(names){
        for(var i=0;i<names.length;i++){
          var idx=header.findIndex(function(h){return h.indexOf(names[i])>=0;});
          if(idx>=0)return idx;
        }
        return -1;
      }
      var dateIdx=findCol(['날짜','일자','거래일']);
      var typeIdx=findCol(['타입','수입/지출','구분']);
      var midIdx=findCol(['대분류','카테고리','분류']);
      var subIdx=findCol(['소분류']);
      var contentIdx=findCol(['내용','적요','가맹점']);
      var amtIdx=findCol(['금액','거래금액']);
      var payIdx=findCol(['결제수단','계좌','카드']);
      var memoIdx2=findCol(['메모']);

      if(dateIdx<0||amtIdx<0){
        showToast('❌ 형식을 인식 못했어요. 헤더를 확인해주세요.');
        console.log('헤더목록:', header);
        return;
      }

      var imported=[];var skipped=0;var skippedTransfer=0;var skippedUnknownSaving=0;
      for(var i=1;i<rows.length;i++){
        var cols=rows[i];if(!cols||!cols.length)continue;
        var dateRaw=(cols[dateIdx]||'').toString();
        var typeRaw=typeIdx>=0?(cols[typeIdx]||'').toString():'지출';
        var midRaw=midIdx>=0?(cols[midIdx]||'').toString().trim():'';
        var subRaw=subIdx>=0?(cols[subIdx]||'').toString().trim():'';
        var contentRaw=contentIdx>=0?(cols[contentIdx]||'').toString():'';
        var amtRaw=(cols[amtIdx]||'0').toString();
        var payRaw=payIdx>=0?(cols[payIdx]||'').toString():'';
        var memoRaw2=memoIdx2>=0?(cols[memoIdx2]||'').toString():'';

        // 날짜 파싱
        var dateStr=dateRaw.replace(/[./]/g,'-').slice(0,10);
        if(dateStr.length!==10||dateStr[4]!=='-'||dateStr[7]!=='-'){skipped++;continue;}

        // 금액 파싱 (뱅크샐러드는 지출 음수/수입 양수로 나옴 → 절대값)
        var amt=Math.abs(parseInt(amtRaw.replace(/[^0-9-]/g,''))||0);
        if(!amt){skipped++;continue;}

        // 타입 판단
        var txType='지출';
        if(typeRaw.indexOf('수입')>=0)txType='수입';
        else if(typeRaw.indexOf('이체')>=0)txType='이체';

        var mid,sub;
        if(txType==='이체'){
          // 저축성 이체만 살리고(내용/메모/결제수단에서 상품 추정), 나머지 내부계좌이체는 건너뜀
          if(midRaw!=='저축'){skippedTransfer++;continue;}
          var guessSub=classifySavingsSub(contentRaw+' '+memoRaw2+' '+payRaw);
          if(!guessSub){skippedUnknownSaving++;continue;}
          txType='저축';mid='저축';sub=guessSub;
        }else{
          var key=midRaw+'|'+subRaw;
          var mapped=BS_CAT_MAP[key];
          if(!mapped){
            // 소분류 매핑 실패시 대분류만으로 재시도(같은 대분류의 "미분류" 매핑을 폴백으로 사용)
            mapped=BS_CAT_MAP[midRaw+'|미분류'];
          }
          if(mapped){
            var parts=mapped.split('|');mid=parts[0];sub=parts[1];
          }else{
            mid=txType==='수입'?'수입':'생활';sub=txType==='수입'?'기타수입':'기타생활비';
          }
        }

        var payNorm=normalizePayment(payRaw);

        imported.push({
          id:mkId(),date:dateStr,type:txType,
          mid:mid,sub:sub,
          amount:amt,memo:contentRaw||memoRaw2,payment:payNorm,
          eval:txType==='지출'?'소비':'',fixed:false
        });
      }

      if(!imported.length){showToast('❌ 가져올 데이터가 없어요.');return;}

      showBsPreview(imported, skipped, skippedTransfer, skippedUnknownSaving, []);
    }catch(err){
      console.error('가져오기 파싱 오류:', err);
      showToast('❌ 파싱 오류: '+err.message);
    }
  };
  if(isExcel)reader.readAsArrayBuffer(file);
  else reader.readAsText(file,'UTF-8');
  e.target.value='';
}

function showBsPreview(txs, skipped, skippedTransfer, skippedUnknownSaving, newPays){
  var existing=document.getElementById('bs-preview-md');
  if(existing)existing.remove();

  var md=document.createElement('div');
  md.className='mdbg on';md.id='bs-preview-md';
  var inner=document.createElement('div');
  inner.className='md';
  inner.style.cssText='width:700px;max-width:96vw;max-height:85vh;overflow-y:auto';

  // 헤더
  var mdh=document.createElement('div');mdh.className='mdh';
  var mdh_h3=document.createElement('h3');mdh_h3.textContent='🏦 뱅크샐러드 가져오기 미리보기';mdh.appendChild(mdh_h3);
  var mdh_x=document.createElement('button');mdh_x.className='mdc';mdh_x.textContent='✕';mdh_x.onclick=function(){document.getElementById('bs-preview-md').remove();};mdh.appendChild(mdh_x);
  inner.appendChild(mdh);
  var info=document.createElement('div');info.className='al inf mb8';
  info.textContent=txs.length+'건 인식됨'+(skipped?' · 형식오류 '+skipped+'건 제외':'');
  inner.appendChild(info);
  if(skippedTransfer||skippedUnknownSaving){
    var info2=document.createElement('div');info2.className='al wrn mb8';
    info2.style.fontSize='11px';
    info2.textContent='ℹ️ '+(skippedTransfer?'내 계좌 간 이체 '+skippedTransfer+'건':'')+(skippedTransfer&&skippedUnknownSaving?', ':'')+(skippedUnknownSaving?'어느 저축상품인지 특정 못한 이체 '+skippedUnknownSaving+'건':'')+'은 수입/지출이 아니라서 가져오기에서 제외했어요. 필요하면 직접 입력해주세요.';
    inner.appendChild(info2);
  }
  if(newPays&&newPays.length){
    var info3=document.createElement('div');info3.className='al suc mb8';
    info3.style.fontSize='11px';
    info3.textContent='💳 새로운 결제수단 '+newPays.length+'개('+newPays.join(', ')+')를 거래입력 폼 선택지에 자동으로 추가했어요.';
    inner.appendChild(info3);
  }

  // 샘플 테이블 (최대 30건)
  var sample=txs.slice(0,30);
  var tbl='<div class="ovx" style="max-height:380px;overflow-y:auto"><table class="tbl"><thead><tr>'
    +'<th>날짜</th><th>유형</th><th>카테고리(매핑)</th><th>내용</th><th class="tr">금액</th>'
    +'</tr></thead><tbody>';
  tbl+=sample.map(function(t){
    var tc=t.type==='수입'?'tg':t.type==='저축'?'tb':'trd';
    return'<tr><td style="font-size:11px">'+t.date+'</td>'
      +'<td><span class="bk '+(t.type==='수입'?'bg':t.type==='저축'?'bb':'br')+'" style="font-size:11px">'+t.type+'</span></td>'
      +'<td style="font-size:11px">'+(CE[t.mid]||'')+' '+t.mid+' / '+t.sub+'</td>'
      +'<td style="font-size:11px;color:var(--mu2)">'+escCatHtml(t.memo||'')+'</td>'
      +'<td class="tr fw '+tc+'" style="font-size:11px">'+ff(t.amount)+'</td>'
      +'</tr>';
  }).join('');
  if(txs.length>30)tbl+='<tr><td colspan="5" style="text-align:center;color:var(--mu);font-size:12px;padding:8px">... 외 '+(txs.length-30)+'건</td></tr>';
  tbl+='</tbody></table></div>';
  inner.innerHTML+=tbl;

  var btnRow=document.createElement('div');btnRow.className='fx g8 mt12';
  var b1=document.createElement('button');b1.className='btn bp';b1.textContent='📥 전체 가져오기 ('+txs.length+'건)';b1.onclick=confirmBsImport;btnRow.appendChild(b1);
  var b2=document.createElement('button');b2.className='btn bg2';b2.textContent='취소';b2.onclick=function(){document.getElementById('bs-preview-md').remove();};btnRow.appendChild(b2);
  inner.appendChild(btnRow);

  md.appendChild(inner);
  document.body.appendChild(md);
  window._bsTxs=txs;
}

// ── 중복 거래 찾기/정리 ──────────────────────────────────────────
// 같은 날짜·타입·대분류·소분류·금액인데 메모/결제수단만 다른 경우까지 잡아낸다
// (수기입력과 뱅크샐러드 가져오기가 메모 표기만 달라서 중복체크를 피해간 케이스를 잡기 위함)
function findDuplicateGroups(){
  var db=loadDB();var txs=db.txs||[];
  var groups={};
  txs.forEach(function(t){
    var key=[t.date,t.type,t.mid,t.sub,t.amount].join('|');
    if(!groups[key])groups[key]=[];
    groups[key].push(t);
  });
  return Object.keys(groups).map(function(k){return groups[k];})
    .filter(function(g){return g.length>=2;})
    .sort(function(a,b){return(b.length*b[0].amount)-(a.length*a[0].amount);});
}
function openDupeCheck(){
  var groups=findDuplicateGroups();
  var existing=document.getElementById('dupe-md');if(existing)existing.remove();
  var md=document.createElement('div');md.className='mdbg on';md.id='dupe-md';
  if(!groups.length){
    md.innerHTML='<div class="md"><div class="mdh"><h3>🔍 중복 거래 정리</h3><button class="mdc" onclick="document.getElementById(\'dupe-md\').remove()">✕</button></div><div class="em">중복으로 보이는 거래가 없어요 👍</div></div>';
    document.body.appendChild(md);return;
  }
  var totalExtra=groups.reduce(function(s,g){return s+(g.length-1);},0);
  var totalExtraAmt=groups.reduce(function(s,g){return s+(g.length-1)*g[0].amount;},0);
  var html='<div class="md" style="width:720px;max-width:96vw;max-height:85vh;overflow-y:auto">'
    +'<div class="mdh"><h3>🔍 중복 거래 정리</h3><button class="mdc" onclick="document.getElementById(\'dupe-md\').remove()">✕</button></div>'
    +'<div class="al wrn mb8" style="font-size:12px">같은 날짜·금액·카테고리로 2번 이상 잡힌 그룹 '+groups.length+'개, 초과분 '+totalExtra+'건(약 '+ff(totalExtraAmt)+') 발견했어요. 메모/결제수단이 달라도 같은 거래로 보고 잡았어요 — 진짜 중복인지 아래에서 확인하고 정리하세요.</div>'
    +'<div class="fx g8 mb8"><button class="btn br" onclick="cleanupAllDupes()">🧹 전체 일괄 정리 (그룹당 가장 오래된 1건만 남기기)</button></div>'
    +'<div id="dupe-list">';
  groups.forEach(function(g,gi){
    var t0=g[0];
    html+='<div id="dupe-grp-'+gi+'" style="background:var(--sf2);border-radius:8px;padding:10px;margin-bottom:8px">'
      +'<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px">'
      +'<span style="font-size:12px;font-weight:700">'+t0.date+' · '+(CE[t0.mid]||'')+' '+t0.mid+' &gt; '+t0.sub+' · '+ff(t0.amount)+'</span>'
      +'<span style="display:flex;gap:6px;align-items:center">'
      +'<span class="bk br" style="font-size:11px">'+g.length+'건 중복</span>'
      +'<button class="btn bg2 bsm" style="padding:3px 8px;font-size:11px" onclick="cleanupOneDupe('+gi+')">1건만 남기기</button>'
      +'</span></div>'
      +'<div style="font-size:11px;color:var(--mu);margin-top:4px">'+g.map(function(t){return'"'+escCatHtml(t.memo||'(메모없음)')+'"'+(t.payment?' · '+t.payment:'');}).join('&nbsp;&nbsp;/&nbsp;&nbsp;')+'</div>'
      +'</div>';
  });
  html+='</div></div>';
  md.innerHTML=html;
  document.body.appendChild(md);
  window._dupeGroups=groups;
}
// ── 버전 로그(체크포인트): 위험한 작업(가져오기/중복정리) 전에 스냅샷을 남겨두고,
// 나중에 로그에서 골라서 그 시점으로 되돌릴 수 있게 한다.
// (구글드라이브 자체 버전기록은 서버쪽에 있어서 클라이언트에서 바로 못 가져오니, 앱 안에 로컬로 따로 남긴다)
var VERSION_LOG_KEY='gaegyebu_version_log';
var VERSION_LOG_MAX=4; // 서버가 하루 1번 14일치 백업을 따로 보관하므로, 이 기기에는 최근 몇 개만(브라우저 저장공간 보호)
var VERSION_LOG_MAX_CHARS=1500000;
function loadVersionLog(){return readArrKey(VERSION_LOG_KEY).filter(isPlainObj);}
function saveCheckpoint(label){
  try{
    var log=loadVersionLog();
    // 체크포인트도 이제 거래/자산/예산(budgets)뿐 아니라 BT/AI/GOALS/INSTALLMENTS 등 전체를 스냅샷 찍는다.
    // (예전엔 loadDB()만 찍어서, "이전 기록"으로 되돌려도 예산 항목/목표/자산정의는 안 돌아가는 반쪽 복구였음)
    var snapshot={ts:new Date().toISOString(),label:label,data:JSON.stringify(buildFullBackupPayload())};
    var last=log[log.length-1];
    if(last&&last.data===snapshot.data&&label==='수동 동기화 시점')return; // 내용이 같으면 칸만 차지하므로 건너뜀
    log.push(snapshot);
    trimCheckpoints(log);
    localStorage.setItem(VERSION_LOG_KEY,JSON.stringify(log));
  }catch(e){
    // 용량 초과 등으로 실패해도 앱 동작 자체는 막지 않는다
    console.error('체크포인트 저장 실패:',e);
    try{
      var log2=loadVersionLog();
      log2.shift();
      localStorage.setItem(VERSION_LOG_KEY,JSON.stringify(log2));
    }catch(e2){}
  }
}
// 개수·크기를 넘으면 오래된 것부터 지우되, 가장 최근 '일반 자동 체크포인트'(하루 1번, 사고 전 상태일 가능성이 큼)는 마지막까지 남긴다(2026-11-06)
function trimCheckpoints(log){
  var dropOne=function(){
    var keep=-1;for(var i=log.length-1;i>=0;i--){if(log[i].label==='일반 자동 체크포인트'){keep=i;break;}}
    var idx=(keep===0&&log.length>1)?1:0;
    log.splice(idx,1);
  };
  while(log.length>VERSION_LOG_MAX)dropOne();
  while(log.length>1&&JSON.stringify(log).length>VERSION_LOG_MAX_CHARS)dropOne();
  return log;
}
// 예전 버전이 쌓아둔 많은 스냅샷을 줄여서 브라우저 저장공간을 돌려준다(앱을 열 때 한 번)
function trimVersionLog(){
  try{
    var log=loadVersionLog(),n0=log.length;
    trimCheckpoints(log);
    if(log.length!==n0)localStorage.setItem(VERSION_LOG_KEY,JSON.stringify(log));
  }catch(e){}
}
function maybeSaveDailyCheckpoint(){
  var today=localToday();
  var lastDay=localStorage.getItem('gaegyebu_last_checkpoint_day');
  if(lastDay===today)return;
  localStorage.setItem('gaegyebu_last_checkpoint_day',today);
  saveCheckpoint('일반 자동 체크포인트');
}
function openVersionLog(){
  var log=loadVersionLog().slice().reverse();
  var existing=document.getElementById('versionlog-md');if(existing)existing.remove();
  var md=document.createElement('div');md.className='mdbg on';md.id='versionlog-md';
  var html='<div class="md" style="width:520px;max-width:96vw;max-height:85vh;overflow-y:auto">'
    +'<div class="mdh"><h3>🕐 이전 기록으로 돌리기</h3><button class="mdc" onclick="document.getElementById(\'versionlog-md\').remove()">✕</button></div>'
    +'<div class="al inf mb8" style="font-size:12px">가져오기·중복정리 같은 큰 작업 직전, 그리고 하루에 한 번 자동으로 체크포인트를 남겨둬요. 최근 '+VERSION_LOG_MAX+'개까지 보관돼요. 되돌리면 지금 상태는 사라지니, 되돌리기 전에도 체크포인트가 하나 자동으로 남아요.</div>';
  if(!log.length){
    html+='<div class="em">아직 저장된 체크포인트가 없어요.</div>';
  }else{
    log.forEach(function(snap,revIdx){
      var i=log.length-1-revIdx; // 실제 배열 인덱스(오래된순 기준)
      var d=new Date(snap.ts);
      var parsed=null;try{parsed=JSON.parse(snap.data);}catch(e){}
      var txCount=parsed&&parsed.txs?parsed.txs.length:'?';
      html+='<div style="background:var(--sf2);border-radius:8px;padding:10px 12px;margin-bottom:8px;display:flex;justify-content:space-between;align-items:center">'
        +'<div><div style="font-size:12px;font-weight:700">'+snap.label+'</div>'
        +'<div style="font-size:11px;color:var(--mu)">'+d.toLocaleString()+' · 거래 '+txCount+'건</div></div>'
        +'<button class="btn bp bsm" onclick="restoreCheckpoint('+i+')">복원</button>'
        +'</div>';
    });
  }
  html+='</div>';
  md.innerHTML=html;
  document.body.appendChild(md);
}
function restoreCheckpoint(i){
  var log=loadVersionLog();
  var snap=log[i];if(!snap)return;
  if(!confirm('"'+snap.label+'" ('+new Date(snap.ts).toLocaleString()+') 시점으로 되돌릴까요?\n지금 상태는 되돌리기 전에 체크포인트로 자동 저장돼요.'))return;
  saveCheckpoint('되돌리기 직전 상태(자동 저장)');
  try{
    var data=JSON.parse(snap.data);
    var rdb=sanitizeDB(data);
    // 되돌리기는 이 스냅샷을 절대 기준으로 삼는다: 스냅샷에 들어 있는 항목은 정확히 그 값으로 맞추고(없는 항목은 건드리지 않음),
    // 서버에도 이 상태가 반영되도록 "의도한 큰 변경"으로 표시한다(줄어듦 방지를 통과).
    applyMergedPayload(Object.assign({},data,{txs:rdb.txs,assets:rdb.assets,budgets:rdb.budgets}));
    saveCatDeleted(data.deletedCats||{}); // 카테고리 삭제 기록도 그 시점 상태로(스냅샷 이후 삭제한 카테고리는 다시 살아남)
    saveAssetDeleted(data.deletedAssets||{}); // 자산 항목 삭제 기록도 그 시점 상태로
    if(isPlainObj(data.stockFx))saveStockFx(data.stockFx); // 해외 평균 매수 환율(옛 체크포인트엔 없음 → 지금 값 유지)
    rebuildCatsFromStores(); // 삭제로 지워졌던 기본/사용자 카테고리를 목록에 다시 만든다
    syncNow({force:true}); // 되돌리기도 의도한 큰 변경이라 바로 서버에 반영
    showToast('↩️ 이전 상태로 되돌렸어요.');
    var md=document.getElementById('versionlog-md');if(md)md.remove();
    go(curPage);
  }catch(e){
    showToast('❌ 복원 중 오류가 발생했어요.');
  }
}

function cleanupOneDupe(gi){
  var groups=window._dupeGroups||[];
  var g=groups[gi];if(!g||g.length<2)return;
  saveCheckpoint('중복정리 직전(1건)');
  var db=loadDB();
  var removeIds=g.slice(1).map(function(t){return t.id;});
  db.txs=db.txs.filter(function(t){return removeIds.indexOf(t.id)<0;});
  saveDB(db);
  var row=document.getElementById('dupe-grp-'+gi);
  if(row)row.remove();
  showToast('🧹 '+removeIds.length+'건 정리했어요.');
  if(curPage==='inp'){renderInpDash();renderHis();}
  else if(curPage==='dash')renderDash();
}
function cleanupAllDupes(){
  var groups=window._dupeGroups||[];
  if(!groups.length)return;
  var totalExtra=groups.reduce(function(s,g){return s+(g.length-1);},0);
  if(!confirm('총 '+totalExtra+'건을 삭제해서 정리할게요 (각 그룹 가장 오래된 1건만 남김). 계속할까요?'))return;
  saveCheckpoint('중복 일괄정리 직전');
  var db=loadDB();
  var removeIds=[];
  groups.forEach(function(g){g.slice(1).forEach(function(t){removeIds.push(t.id);});});
  var removeSet={};removeIds.forEach(function(id){removeSet[id]=true;});
  db.txs=db.txs.filter(function(t){return!removeSet[t.id];});
  saveDB(db);
  var mdEl=document.getElementById('dupe-md');if(mdEl)mdEl.remove();
  showToast('🧹 '+removeIds.length+'건 일괄 정리 완료!');
  if(curPage==='inp'){renderInpDash();renderHis();}
  else if(curPage==='dash')renderDash();
}

function confirmBsImport(){
  var txs=window._bsTxs||[];
  if(!txs.length)return;
  saveCheckpoint('가져오기 직전 ('+txs.length+'건 시도)');
  var db=loadDB();
  if(!db.txs)db.txs=[];
  // 중복 체크 (날짜+금액+대분류+소분류+메모 - 메모까지 다 같아야 중복으로 봄)
  var existKeys={};
  db.txs.forEach(function(t){existKeys[t.date+'|'+t.amount+'|'+t.mid+'|'+t.sub+'|'+t.memo]=true;});
  var added=0,badDate=0;
  txs.forEach(function(t){
    if(!isValidYMD(t.date)){badDate++;return;}
    var key=t.date+'|'+t.amount+'|'+t.mid+'|'+t.sub+'|'+t.memo;
    if(!existKeys[key]){db.txs.push(t);added++;}
  });
  saveDB(db);
  enforceDeletedCats(); // 삭제한 카테고리로 매핑된 거래가 들어와도 옮겨진 카테고리로 정리
  document.getElementById('bs-preview-md').remove();
  showToast('✅ '+added+'건 가져오기 완료! (중복 '+(txs.length-added-badDate)+'건 스킵'+(badDate?', 날짜 오류 '+badDate+'건 제외':'')+')'+(added>0?' · 실수했으면 ⋮더보기 > "이전 기록으로 돌리기"로 되돌릴 수 있어요':''));
  if(curPage==='inp'){renderInpDash();renderHis();}
  else if(curPage==='dash')renderDash();
}

function openEditFx(i){
  var fi=FX[i];
  var existing=document.getElementById('edit-fx-md');
  if(existing)existing.remove();

  var md=document.createElement('div');
  md.className='mdbg on';md.id='edit-fx-md';

  var inner=document.createElement('div');inner.className='md';
  inner.style.cssText='width:480px;max-width:96vw';

  // 헤더
  var hdr=document.createElement('div');hdr.className='mdh';
  var h3=document.createElement('h3');h3.textContent='⚙️ 고정 항목 수정';hdr.appendChild(h3);
  var xBtn=document.createElement('button');xBtn.className='mdc';xBtn.textContent='✕';
  xBtn.onclick=function(){document.getElementById('edit-fx-md').remove();};
  hdr.appendChild(xBtn);inner.appendChild(hdr);

  // 안내
  var info=document.createElement('div');
  info.className='al inf mb12';
  info.textContent='FX 기본값을 수정합니다. 이번달 이미 입력된 거래는 별도로 수정해주세요.';
  inner.appendChild(info);

  // 폼
  var form=document.createElement('div');form.className='fg c2';

  function mkField(label, id, val, type){
    var wrap=document.createElement('div');
    var lbl=document.createElement('label');lbl.textContent=label;wrap.appendChild(lbl);
    var inp=document.createElement('input');
    inp.type=type||'text';inp.id=id;inp.value=val||'';
    inp.style.cssText='width:100%;background:var(--sf2);border:1px solid var(--bd2);color:var(--tx);padding:8px;border-radius:var(--rs);font-family:inherit';
    wrap.appendChild(inp);return wrap;
  }
  function mkSelect(label, id, options, val){
    var wrap=document.createElement('div');
    var lbl=document.createElement('label');lbl.textContent=label;wrap.appendChild(lbl);
    var sel=document.createElement('select');sel.id=id;
    sel.style.cssText='width:100%;background:var(--sf2);border:1px solid var(--bd2);color:var(--tx);padding:8px;border-radius:var(--rs);font-family:inherit';
    options.forEach(function(o){
      var opt=document.createElement('option');opt.value=o;opt.textContent=o;
      if(o===val)opt.selected=true;sel.appendChild(opt);
    });
    if(val&&options.indexOf(val)<0){
      var opt2=document.createElement('option');opt2.value=val;opt2.textContent=val+' (더 이상 안 씀)';opt2.selected=true;
      sel.appendChild(opt2);
    }
    wrap.appendChild(sel);return wrap;
  }

  // 대분류
  var typeWrap=document.createElement('div');typeWrap.appendChild(mkSelect('대분류','efx-type',['수입','저축','지출'],fi.type));
  form.appendChild(typeWrap);

  // 중분류
  var midSel=document.createElement('div');
  var midLabel=document.createElement('label');midLabel.textContent='중분류';midSel.appendChild(midLabel);
  var midSelect=document.createElement('select');midSelect.id='efx-mid';
  midSelect.style.cssText='width:100%;background:var(--sf2);border:1px solid var(--bd2);color:var(--tx);padding:8px;border-radius:var(--rs);font-family:inherit';
  Object.keys(CATS).filter(function(m){return CATS[m].p===fi.type;}).forEach(function(m){
    var o=document.createElement('option');o.value=o.textContent=m;
    if(m===fi.mid)o.selected=true;midSelect.appendChild(o);
  });
  midSel.appendChild(midSelect);form.appendChild(midSel);

  // 소분류
  var subWrap=document.createElement('div');
  var subLabel=document.createElement('label');subLabel.textContent='소분류';subWrap.appendChild(subLabel);
  var subSelect=document.createElement('select');subSelect.id='efx-sub';
  subSelect.style.cssText='width:100%;background:var(--sf2);border:1px solid var(--bd2);color:var(--tx);padding:8px;border-radius:var(--rs);font-family:inherit';
  if(CATS[fi.mid])CATS[fi.mid].s.forEach(function(s){
    var o=document.createElement('option');o.value=o.textContent=s;
    if(s===fi.sub)o.selected=true;subSelect.appendChild(o);
  });
  subWrap.appendChild(subSelect);form.appendChild(subWrap);

  // 기본금액
  form.appendChild(mkField('기본금액','efx-amt',fi.amt||'','number'));

  // 결제수단
  form.appendChild(mkSelect('결제수단','efx-pay',PAYS,fi.pay));

  // 평가 (지출/저축만)
  if(fi.type==='지출'||fi.type==='저축'){
    form.appendChild(mkSelect('지출유형','efx-eval',['소비','낭비','투자','저축'],fi.eval||(fi.type==='저축'?'저축':'소비')));
  }

  // 메모
  var memoWrap=document.createElement('div');memoWrap.style.gridColumn='1/-1';
  var memoLabel=document.createElement('label');memoLabel.textContent='메모(보험사명 등)';memoWrap.appendChild(memoLabel);
  var memoInp=document.createElement('input');memoInp.type='text';memoInp.id='efx-memo';memoInp.value=fi.memo||'';
  memoInp.style.cssText='width:100%;background:var(--sf2);border:1px solid var(--bd2);color:var(--tx);padding:8px;border-radius:var(--rs);font-family:inherit';
  memoWrap.appendChild(memoInp);form.appendChild(memoWrap);

  inner.appendChild(form);

  // 버튼
  var btnRow=document.createElement('div');btnRow.className='fx g8 mt12';
  var saveBtn=document.createElement('button');saveBtn.className='btn bp';saveBtn.textContent='💾 저장';
  saveBtn.onclick=function(){
    var newFi={
      type:document.getElementById('efx-type').value,
      mid:document.getElementById('efx-mid').value,
      sub:document.getElementById('efx-sub').value,
      amt:Number(document.getElementById('efx-amt').value)||0,
      pay:document.getElementById('efx-pay').value,
      memo:document.getElementById('efx-memo').value,
      eval:document.getElementById('efx-eval')?document.getElementById('efx-eval').value:''
    };
    FX[i]=newFi;
    // ⚙️ 수정 내용 별도 저장
    FX[i]=newFi;
    saveFX();
    // 이번달 이미 입력된 거래도 업데이트할지 확인
    var ym=gYM();
    var fixedKey=newFi.mid+'|'+newFi.sub+'|'+(newFi.memo||'');
    var existingTx=getTxs(ym).find(function(t){
      return t.fixed&&(t.mid+'|'+t.sub+'|'+(t.memo||''))===fixedKey;
    });
    if(existingTx&&confirm('이번달 이미 입력된 "'+newFi.sub+'" 거래도 기본값으로 업데이트할까요?\n현재: '+ff(existingTx.amount)+'원 → 변경: '+ff(newFi.amt)+'원')){
      updateTx(existingTx.id,{amount:newFi.amt,payment:newFi.pay,eval:newFi.eval||existingTx.eval});
      renderHis();
    }
    document.getElementById('edit-fx-md').remove();
    buildFixed();
    showToast('✅ 항목 수정 완료!');
  };
  btnRow.appendChild(saveBtn);
  var cancelBtn=document.createElement('button');cancelBtn.className='btn bg2';cancelBtn.textContent='취소';
  cancelBtn.onclick=function(){document.getElementById('edit-fx-md').remove();};
  btnRow.appendChild(cancelBtn);
  inner.appendChild(btnRow);
  md.appendChild(inner);
  document.body.appendChild(md);
}

// ── 📈 주식 탭 대시보드 ──────────────────────────────────
function renderMonExtra(){
  var el=document.getElementById('mon-extra');
  if(!el)return;
  var ym=calYM;
  var db=loadDB();
  var txs=getTxs(ym);
  if(!txs.length){el.innerHTML='';return;}

  // 수입 항목별
  var incBySub={};
  txs.filter(isIncomeLike).forEach(function(t){
    var k=incomeSubOf(t);incBySub[k]=(incBySub[k]||0)+incomeAmt(t);
  });
  var incTotal=Object.values(incBySub).reduce(function(s,v){return s+v;},0);
  var incRanked=Object.keys(incBySub).map(function(k){return{name:k,amt:incBySub[k]};}).sort(function(a,b){return b.amt-a.amt;});

  // 지출 항목별(카테고리)
  var expByMid={};
  txs.filter(function(t){return t.type==='지출'&&!isInvestLossTx(t);}).forEach(function(t){
    expByMid[t.mid]=(expByMid[t.mid]||0)+(Number(t.amount)||0);
  });
  var expTotal=Object.values(expByMid).reduce(function(s,v){return s+v;},0);
  var expRanked=Object.keys(expByMid).map(function(k){return{name:k,amt:expByMid[k]};}).sort(function(a,b){return b.amt-a.amt;});

  // 저축 항목별 (어디에 쌓였는지)
  var savBySub={};
  txs.filter(function(t){return t.type==='저축';}).forEach(function(t){
    savBySub[t.sub]=(savBySub[t.sub]||0)+(Number(t.amount)||0);
  });
  var savTotal=Object.values(savBySub).reduce(function(s,v){return s+v;},0);
  var savRanked=Object.keys(savBySub).map(function(k){return{name:k,amt:savBySub[k]};}).sort(function(a,b){return b.amt-a.amt;});

  var cidInc='monInc_'+Date.now();
  var cidExp='monExp_'+Date.now();
  var cidSav='monSav_'+Date.now();

  function donutCard(title, total, ranked, cid, colorFn, emptyMsg, subTxList){
    if(!ranked.length){
      return '<div class="card"><div class="card-title">'+title+'</div><div class="em" style="padding:12px;font-size:12px">'+emptyMsg+'</div></div>';
    }
    var h='<div class="card"><div class="card-title">'+title+' <span class="sub">총 '+ff(total)+'</span></div>';
    h+='<div style="display:flex;align-items:center;gap:14px">';
    h+='<div style="position:relative;width:110px;height:110px;flex-shrink:0"><canvas id="'+cid+'" width="110" height="110"></canvas></div>';
    h+='<div style="flex:1;min-width:0">';
    ranked.forEach(function(x,i){
      var pct=total>0?Math.round(x.amt/total*100):0;
      var color=colorFn(i);
      var subId=cid+'-sub-'+i;
      h+='<div'+(subTxList?' style="cursor:pointer" onclick="toggleCatSub(\''+subId+'\')"':'')+'>';
      h+='<div style="display:flex;align-items:center;gap:6px;margin-bottom:4px">';
      h+='<div style="width:8px;height:8px;border-radius:2px;background:'+color+';flex-shrink:0"></div>';
      h+='<span style="font-size:11px;flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+(CE[x.name]||'')+x.name+'</span>';
      h+='<span style="font-size:11px;font-weight:700;color:'+color+'">'+pct+'%</span>';
      h+='<span style="font-size:11px;color:var(--mu2);min-width:55px;text-align:right">'+ff(x.amt)+'</span>';
      h+='</div>';
      if(subTxList)h+='<div id="'+subId+'" style="display:none;margin-bottom:4px">'+renderSubBreakdownRows(getSubBreakdown(subTxList,x.name),20)+'</div>';
      h+='</div>';
    });
    h+='</div></div></div>';
    return h;
  }

  var incColors=['#276749','#2f855a','#38a169','#48bb78','#68d391','#9ae6b4'];
  var expColors=['#c53030','#e53e3e','#f56565','#fc8181','#feb2b2','#fed7d7'];
  var savColors=['#2b6cb0','#3182ce','#4299e1','#63b3ed','#90cdf4','#bee3f8'];

  var html='<div class="donut-grid">';
  html+=donutCard('💰 수입 현황', incTotal, incRanked, cidInc, function(i){return incColors[i%incColors.length];}, '이달 수입 내역이 없어요');
  html+=donutCard('💸 지출 현황', expTotal, expRanked, cidExp, function(i){return expColors[i%expColors.length];}, '이달 지출 내역이 없어요', txs.filter(function(t){return t.type==='지출'&&!isInvestLossTx(t);}));
  html+=donutCard('🏦 저축 현황', savTotal, savRanked, cidSav, function(i){return savColors[i%savColors.length];}, '이달 저축 내역이 없어요');
  html+='</div>';

  // ── 자산 변화 매핑 카드 ────────────────────────────────────
  // 저축 거래 sub명을 AI(자산 항목) 매핑해서 어디로 늘었는지 표시
  var assetMap={
    '주택청약':'주택청약','ISA':'ISA','IRP':'퇴직연금IRP','연금저축펀드':'연금저축펀드',
    '종신(KDB)':'KDB종신','종신(라이나)':'라이나종신','대출상환':'마통(신용대출)'
  };
  var prevAm=db.assets&&db.assets[getPrevYM(ym)]?db.assets[getPrevYM(ym)]:{};
  var curAm=db.assets&&db.assets[ym]?db.assets[ym]:{};
  var savDetail=savRanked.map(function(x){
    var assetKey=assetMap[x.name]||x.name;
    var before=Number(prevAm[assetKey])||0;
    var after=Number(curAm[assetKey])||0;
    var diff=after-before;
    return {name:x.name, txAmt:x.amt, assetKey:assetKey, before:before, after:after, diff:diff};
  });

  if(savDetail.length){
    html+='<div class="card mt12"><div class="card-title">📊 이달 저축이 늘어난 자산 항목</div>';
    html+='<div class="ovx"><table class="tbl"><thead><tr>';
    html+='<th>저축 항목</th><th class="tr">이달 납입액</th><th class="tr">'+getPrevYM(ym).slice(5)+'월말</th><th class="tr">'+ym.slice(5)+'월말</th><th class="tr">실제 증가</th>';
    html+='</tr></thead><tbody>';
    savDetail.forEach(function(x){
      var diffColor=x.diff>=0?'var(--gn)':'var(--rd)';
      var note=(x.before===0&&x.after===0)?'<span style="font-size:11px;color:var(--mu)">(자산탭 미입력)</span>':'';
      html+='<tr>'
        +'<td style="font-size:12px">'+(CE[x.assetKey]||'')+' '+x.name+'</td>'
        +'<td class="tr fw" style="font-size:12px;color:var(--bl)">'+ff(x.txAmt)+'</td>'
        +'<td class="tr" style="font-size:12px;color:var(--mu2)">'+ff(x.before)+'</td>'
        +'<td class="tr" style="font-size:12px;color:var(--mu2)">'+ff(x.after)+'</td>'
        +'<td class="tr fw" style="font-size:12px;color:'+diffColor+'">'+(x.diff>=0?'+':'')+ff(x.diff)+' '+note+'</td>'
        +'</tr>';
    });
    html+='</tbody></table></div>';
    html+='<div style="font-size:11px;color:var(--mu);margin-top:6px;padding:0 4px">💡 "실제 증가"는 자산탭에 입력한 월말 잔액 기준이라 이자/평가손익이 포함될 수 있어요.</div>';
    html+='</div>';
  }

  el.innerHTML=html;

  setTimeout(function(){
    function drawDonut(cid, ranked, colorFn){
      var c=document.getElementById(cid);
      if(!c||typeof Chart==='undefined'||!ranked.length)return;
      new Chart(c,{type:'doughnut',data:{
        labels:ranked.map(function(x){return x.name;}),
        datasets:[{data:ranked.map(function(x){return x.amt;}),
          backgroundColor:ranked.map(function(x,i){return colorFn(i);}),
          borderWidth:2,borderColor:'#ffffff',hoverOffset:6}]
      },options:{responsive:false,cutout:'62%',plugins:{legend:{display:false}}}});
    }
    drawDonut(cidInc, incRanked, function(i){return incColors[i%incColors.length];});
    drawDonut(cidExp, expRanked, function(i){return expColors[i%expColors.length];});
    drawDonut(cidSav, savRanked, function(i){return savColors[i%savColors.length];});
  },150);
}


var STOCK_PRINCIPAL_KEY='gaegyebu_stock_principal'; // 구버전(단일값) - 마이그레이션 용도로만 참조
var STOCK_PRINCIPAL_HIST_KEY='gaegyebu_stock_principal_hist';
function loadStockPrincipalHist(){return readObjKey(STOCK_PRINCIPAL_HIST_KEY);}
function saveStockPrincipalHist(h){localStorage.setItem(STOCK_PRINCIPAL_HIST_KEY,JSON.stringify(h));scheduleSync();}
// 해당 월에 직접 입력한 값이 있으면 그 값, 없으면 "그 이전 달 중 가장 최근에 입력된 값"을 그대로 이어서 보여준다(안 건드리면 원금은 그대로라는 뜻).
// 그보다 이전에 입력된 값이 하나도 없으면(즉 아직 원금을 넣기 전 시점) 0(=값 없음)을 반환한다.
function getRealTodayYM(){var d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');}
function getStockPrincipal(ym){
  var h=loadStockPrincipalHist();
  if(!Object.keys(h).length){
    // 구버전 단일값 마이그레이션: 있으면 "실제 오늘 날짜" 기준월로 1회성 이전 (보고 있던 달 아님!)
    var old=Number(localStorage.getItem(STOCK_PRINCIPAL_KEY));
    if(!isNaN(old)&&old>0){h[getRealTodayYM()]=old;saveStockPrincipalHist(h);localStorage.removeItem(STOCK_PRINCIPAL_KEY);}
  }
  if(!ym)ym=gYM();
  var months=Object.keys(h).sort().filter(function(m){return m<=ym;});
  if(!months.length)return 0;
  return Number(h[months[months.length-1]])||0;
}
function setStockPrincipal(v,ym){
  var h=loadStockPrincipalHist();
  if(!ym)ym=gYM();
  h[ym]=Number(v)||0;
  saveStockPrincipalHist(h);
}
function onStockPrincipalChange(el,ym){
  setStockPrincipal(Number(el.value)||0,ym||gYM());
  if(curPage==='stk')renderStock();
  else if(curPage==='ast')renderRealPLCard();
}
// 주식 탭 "이번 달 한눈에": 문장 대신 카드 5장(고점 대비 게이지 · 월간 변화 막대 · 올해 입금/시장 손익 막대 · 원금 대비 · 하락 충격)
function stkSpark(ch){
  var n=ch.length,bw=16,gap=6,W=n*bw+(n-1)*gap,H=48,mid=H/2;
  var mx=Math.max.apply(null,ch.map(function(v){return Math.abs(v.d);}).concat([1]));
  var s='<svg viewBox="0 0 '+W+' '+H+'" width="100%" height="'+H+'" preserveAspectRatio="xMidYMid meet" role="img" aria-label="월간 평가금액 변화">'
    +'<line x1="0" x2="'+W+'" y1="'+mid+'" y2="'+mid+'" stroke="#7bc0ef" stroke-width="1"/>';
  ch.forEach(function(v,i){
    var h=Math.max(2,Math.abs(v.d)/mx*(mid-3));
    s+='<rect class="spk-bar" data-v="'+v.d+'" x="'+(i*(bw+gap))+'" y="'+(v.d>=0?mid-h:mid)+'" width="'+bw+'" height="'+h+'" rx="2" fill="'+(v.d>=0?'#276749':'#c53030')+'"><title>'+v.ym+' '+(v.d>=0?'+':'')+ff(v.d)+'</title></rect>';
  });
  return s+'</svg>';
}
function buildStockInsightHtml(hist,latestYM,stockVal,latestAm){
  if(!hist.length)return'';
  var cur=hist[hist.length-1],cards=[],info={};
  var peak=hist.reduce(function(m,x){return x.val>m.val?x:m;},hist[0]);
  function card(k,accent,head,big,bigColor,visual,cap){
    return'<div class="stk-ic" data-k="'+k+'" style="--ac:'+accent+'"><div class="stk-ic-h">'+head+'</div>'
      +'<div class="stk-ic-big" style="color:'+bigColor+'">'+big+'</div>'+(visual||'')+'<div class="stk-ic-s">'+cap+'</div></div>';
  }
  // ① 고점 대비
  var atPeak=hist.length>1&&cur.val>=peak.val;
  if(atPeak){
    info.peak={atPeak:true};
    cards.push(card('peak','var(--gn)','🏆 고점 대비','역대 최고','var(--gn)','<div class="stk-meter"><i style="width:100%;background:var(--gn)"></i></div>','지금이 <b>역대 최고</b> 평가금액이에요 ('+ff(cur.val)+')'));
  }else if(peak.val>cur.val){
    var dd=cur.val-peak.val,ddPct=dd/peak.val*100,fill=Math.max(2,Math.round(cur.val/peak.val*100));
    var ac=ddPct<=-20?'var(--rd)':ddPct<=-10?'var(--yw)':'var(--gn)';
    info.peak={atPeak:false,peakYM:peak.ym,peakVal:peak.val,dd:dd,ddPct:Math.round(ddPct*10)/10,fill:fill};
    cards.push(card('peak',ac,'⛰️ 고점 대비',(ddPct>0?'+':'−')+Math.abs(ddPct).toFixed(1)+'%',ac,
      '<div class="stk-meter"><i style="width:'+fill+'%;background:'+ac+'"></i></div><div class="stk-ends"><span>지금 '+f(cur.val)+'</span><span>고점 '+f(peak.val)+' ('+peak.ym.slice(2).replace('-','/')+')</span></div>',
      '고점까지 <b>+'+ff(peak.val-cur.val)+'</b> (+'+((peak.val/cur.val-1)*100).toFixed(1)+'%) 오르면 회복'));
  }
  // ② 월간 변화 + 연속 추세
  var chs=[];for(var q=Math.max(1,hist.length-8);q<hist.length;q++)chs.push({ym:hist[q].ym,d:hist[q].val-hist[q-1].val});
  var streak=0,dir=0,ssum=0;
  for(var k=hist.length-1;k>0;k--){var d=hist[k].val-hist[k-1].val;if(!d)break;var sg=d>0?1:-1;if(!dir)dir=sg;if(sg!==dir)break;streak++;ssum+=d;}
  if(chs.length){
    var last=chs[chs.length-1];
    var tc=streak>=2?(dir>0?'var(--gn)':'var(--rd)'):(last.d>=0?'var(--gn)':'var(--rd)');
    info.trend={streak:streak,dir:dir,sum:ssum,n:chs.length};
    cards.push(card('trend',tc,'📊 최근 월간 변화',streak>=2?streak+'개월 연속 '+(dir>0?'상승':'하락'):('이번 달 '+(last.d>=0?'+':'−')+f(Math.abs(last.d))),tc,
      '<div class="stk-spark">'+stkSpark(chs)+'</div>',
      streak>=2?'누적 <b>'+(ssum>0?'+':'−')+ff(Math.abs(ssum))+'</b> · 최근 '+chs.length+'개월 막대(초록=상승, 빨강=하락)':'최근 '+chs.length+'개월 월간 변화 막대(초록=상승, 빨강=하락)'));
  }
  // ③ 올해 (작년 마지막 기록 대비)
  var y=latestYM.slice(0,4);
  var base=hist.filter(function(x){return x.ym<y+'-01';}).pop()||hist.filter(function(x){return x.ym>=y+'-01';})[0];
  var prNow=getStockPrincipal(cur.ym),prCur=prNow;
  if(base&&base.ym!==cur.ym){
    var delta=cur.val-base.val,prBase=getStockPrincipal(base.ym);
    if(prNow>0&&prBase>0){
      var dep=prNow-prBase,mkt=delta-dep,tot=Math.abs(dep)+Math.abs(mkt)||1;
      var mc=mkt>=0?'var(--gn)':'var(--rd)';
      info.ytd={base:base.ym,delta:delta,dep:dep,mkt:mkt};
      cards.push(card('ytd',mc,'🗓️ 올해 손익('+base.ym+' 대비)',(mkt>=0?'+':'−')+f(Math.abs(mkt)),mc,
        '<div class="stk-meter"><i style="width:'+Math.round(Math.abs(dep)/tot*100)+'%;background:#5b7fd6"></i><i style="width:'+Math.round(Math.abs(mkt)/tot*100)+'%;background:'+(mkt>=0?'#276749':'#c53030')+'"></i></div>'
        +'<div class="stk-chips"><span class="stk-chip" style="color:#3b5bb5">■ 입금 '+(dep>=0?'+':'−')+f(Math.abs(dep))+'</span><span class="stk-chip" style="color:'+mc+'">■ 시장 손익 '+(mkt>=0?'+':'−')+f(Math.abs(mkt))+'</span></div>',
        '평가금액 '+(delta>=0?'+':'−')+ff(Math.abs(delta))+' = 입금 + <b>시장 손익</b>'));
    }else{
      var dc=delta>=0?'var(--gn)':'var(--rd)';
      info.ytd={base:base.ym,delta:delta,noPrincipal:true};
      cards.push(card('ytd',dc,'🗓️ 올해 평가금액 변화',(delta>=0?'+':'−')+f(Math.abs(delta)),dc,
        '<div class="stk-chips"><span class="stk-chip">'+base.ym+' → '+latestYM+'</span>'+(base.val>0?'<span class="stk-chip" style="color:'+dc+'">'+(delta>=0?'+':'')+(delta/base.val*100).toFixed(1)+'%</span>':'')+'</div>',
        '입금이 섞여 있어요. <b>원금을 입력</b>하면 시장 손익만 따로 볼 수 있어요'));
    }
  }
  // ④ 원금 대비
  if(prCur>0){
    var pl=cur.val-prCur,pc=pl>=0?'var(--gn)':'var(--rd)',totalW=Math.max(prCur,cur.val);
    var blueW=Math.round(Math.min(cur.val,prCur)/totalW*100),extraW=100-blueW;
    info.principal={principal:prCur,pl:pl,pct:Math.round(pl/prCur*1000)/10};
    cards.push(card('principal',pc,'💰 원금 대비',(pl>=0?'+':'−')+Math.abs(pl/prCur*100).toFixed(1)+'%',pc,
      '<div class="stk-meter"><i style="width:'+blueW+'%;background:#5b7fd6"></i>'+(extraW?'<i style="width:'+extraW+'%;background:'+(pl>=0?'#276749':'repeating-linear-gradient(45deg,#c53030,#c53030 4px,#e8a0a0 4px,#e8a0a0 8px)')+'"></i>':'')+'</div>'
      +'<div class="stk-ends"><span>원금 '+f(prCur)+'</span><span>평가 '+f(cur.val)+'</span></div>',
      '<b>'+(pl>=0?'+':'−')+ff(Math.abs(pl))+'</b> '+(pl>=0?'수익(초록 구간)':'손실(빗금 구간)')));
  }else{
    info.principal={missing:true};
    cards.push(card('principal','var(--bd2)','✍️ 원금 대비','원금 입력','var(--mu2)',
      '<button class="btn bp bsm stk-cta" onclick="focusStockPrincipal()">원금 입력하러 가기</button>',
      '내가 넣은 원금을 입력하면 <b>수익률</b>과 입금/시장 손익이 계산돼요'));
  }
  // ⑤ 하락 충격: 주식이 10%/20% 빠지면 순자산이 얼마나 줄어드는지
  var nw=calcNW(latestAm,latestYM).nw;
  if(stockVal>0&&nw>0){
    var l10=Math.round(stockVal*0.1),l20=Math.round(stockVal*0.2);
    var s10=Math.round(l10/nw*100),s20=Math.round(l20/nw*100);
    info.shock={l10:l10,l20:l20,s10:s10,s20:s20,stockShare:Math.round(stockVal/nw*100)};
    cards.push(card('shock','var(--yw)','⚠️ 하락 충격','−'+f(l10),'var(--yw)',
      '<div class="stk-meter"><i style="width:'+Math.min(100,s10)+'%;background:#c53030"></i><i style="width:'+Math.max(0,Math.min(100,s20)-Math.min(100,s10))+'%;background:#e8a0a0"></i></div>'
      +'<div class="stk-chips"><span class="stk-chip" style="color:#c53030">■ −10% = 순자산의 '+s10+'%</span><span class="stk-chip" style="color:#b05555">■ −20% = −'+f(l20)+' ('+s20+'%)</span></div>',
      '주식 평가금액이 순자산의 <b>'+Math.round(stockVal/nw*100)+'%</b>예요'+(stockVal>nw?'(빌린 돈이 섞인 레버리지)':'')));
  }
  window.__stkInsight=info;
  return'<div class="card mb12"><div class="card-title">📌 이번 달 한눈에 <span class="sub">· '+latestYM+' 기준</span></div><div class="stk-cards">'+cards.join('')+'</div></div>';
}
function focusStockPrincipal(){
  var inp=document.querySelector('#d-stk input[placeholder^="예: 50000000"]');
  if(!inp)return;
  inp.scrollIntoView({block:'center',behavior:'smooth'});
  setTimeout(function(){inp.focus();},350);
}
// ══ 토스증권 보유 현황 (주식 탭 맨 위) ═══════════════════════════════
// 데이터 흐름: tools/toss-sync → 가계부 서버(가계부_주식스냅샷.json) → 여기서 loadStockSnapshot 으로 읽음.
// 토스 키는 이 앱에 없다. 서버가 없거나 오프라인이면 마지막으로 받은 사본(localStorage)을 보여준다.
var TOSS_CACHE_KEY='gaegyebu_toss_snap',TOSS_PREF_KEY='gaegyebu_toss_pref';
var _tossLastFetch=0,_tossFetching=false,_tossChart=null;

function tossPref(){var p=safeParse(localStorage.getItem(TOSS_PREF_KEY),null);return isPlainObj(p)?p:{};}
function setTossPref(k,v){var p=tossPref();p[k]=v;try{localStorage.setItem(TOSS_PREF_KEY,JSON.stringify(p));}catch(e){}}
function loadTossCache(){
  var d=safeParse(localStorage.getItem(TOSS_CACHE_KEY),null);
  if(d&&d.latest&&(d.latest.source==='pickle-agent'||d.latest.syncedBy==='pickle')){
    try{localStorage.removeItem(TOSS_CACHE_KEY);}catch(e){}
    d=null;
  }
  return(isPlainObj(d)&&('latest' in d))?d:null;
}
function saveTossCache(d){try{localStorage.setItem(TOSS_CACHE_KEY,JSON.stringify(d));}catch(e){console.warn('[가계부] 토스 사본 저장 실패',e);}}
// 서버에서 최신 스냅샷을 받아 사본으로 저장(5분에 한 번, force면 바로)
function fetchTossSnapshot(force){
  if(!serverReady()||_tossFetching)return Promise.resolve(null);
  if(!force&&Date.now()-_tossLastFetch<300000)return Promise.resolve(null);
  _tossFetching=true;_tossLastFetch=Date.now();
  return serverCall({action:'loadStockSnapshot'},15000).then(function(r){
    _tossFetching=false;
    if(isAuthError(r)){onServerAuthFail(r);return null;}
    if(!r||!r.ok)return null;
    var d={latest:isPlainObj(r.latest)?r.latest:null,history:Array.isArray(r.history)?r.history:[],sync:isPlainObj(r.sync)?r.sync:null,fetchedAt:Date.now()};
    saveTossCache(d);tossAutoApply();return d;
  }).catch(function(e){_tossFetching=false;console.warn('[가계부] 토스 스냅샷 불러오기 실패',e);return null;});
}
function tossNum(v){var n=Number(v);return isFinite(n)?n:0;}
function tossPct(r,dig){if(r==null||!isFinite(r))return'-';return(r>=0?'+':'')+(r*100).toFixed(dig==null?2:dig)+'%';}
function tossSigned(v){v=Math.round(tossNum(v));return(v>0?'+':v<0?'-':'')+Math.abs(v).toLocaleString()+'원';}
function tossCls(v){v=tossNum(v);return v>0?'tk-up':v<0?'tk-dn':'';}
function tossAge(at){var t=Date.parse(at);if(!isFinite(t))return{h:Infinity,label:'시각 정보 없음'};var h=(Date.now()-t)/36e5;
  return{h:h,label:h<1?Math.max(1,Math.round(h*60))+'분 전':h<24?Math.round(h)+'시간 전':Math.round(h/24)+'일 전'};}
function tossAssetName(){var a=AI.find(function(x){return x.n==='주식계좌';})||AI.find(function(x){return x.cat==='투자'&&!x.d;});return a?a.n:'주식계좌';}
// 위험 신호: 한 종목·상위 3종목 집중, 해외 비중, 오늘 큰 변동
function tossAlerts(s){
  var out=[],it=s.items||[],w=it.map(function(x){return tossNum(x.weight);});
  if(w[0]>=0.4)out.push({lv:'wrn',t:'한 종목('+escCatHtml(it[0].name)+') 비중이 '+Math.round(w[0]*100)+'%예요. 한 종목이 크게 움직이면 전체가 함께 흔들려요.'});
  var top3=w.slice(0,3).reduce(function(a,b){return a+b;},0);
  if(it.length>=4&&top3>=0.75)out.push({lv:'inf',t:'상위 3종목이 전체의 '+Math.round(top3*100)+'%를 차지해요.'});
  var us=it.filter(function(x){return x.currency==='USD';}).reduce(function(a,x){return a+tossNum(x.weight);},0);
  if(us>0)out.push({lv:'inf',t:'해외(달러) 종목 비중 '+Math.round(us*100)+'% · 원화 금액은 '+(s.fx?'매매기준율 '+tossNum(s.fx.usdkrw).toLocaleString()+'원':'환율 정보 없이')+' 기준이에요.'});
  var dr=s.totals&&s.totals.dailyRate;
  if(dr!=null&&Math.abs(dr)>=0.03)out.push({lv:dr<0?'wrn':'suc',t:'오늘 평가금액이 '+tossPct(dr,1)+' 움직였어요.'});
  return out;
}
function tossSorted(items){
  var k=tossPref().sort||'value';
  var key={value:function(x){return tossNum(x.valueKRW);},rate:function(x){return tossNum(x.plRate);},daily:function(x){return tossNum(x.dailyKRW);}}[k]||function(x){return tossNum(x.valueKRW);};
  return items.slice().sort(function(a,b){return key(b)-key(a);});
}
function setTossSort(k){setTossPref('sort',k);renderTossCard();}
function setTossCash(on){setTossPref('cash',!!on);tossAutoApply();renderStock();}
var TOSS_GROUP_SHOW=10;
function tossIsForeign(x){return x.country?x.country!=='KR':x.currency==='USD';}
function toggleTossGroup(k){setTossPref('open_'+k,!tossPref()['open_'+k]);renderTossCard();}
function tossCashIncluded(){var p=tossPref();return p.cash!==false;} // 기본: 예수금 포함(증권 계좌 잔고 = 주식 평가금액 + 현금)
function tossAssetValue(s){return Math.round(tossNum(s.totals.value.krwTotal)+(tossCashIncluded()?tossNum(s.cash&&s.cash.krwTotal):0));}
function tossApplyAsset(){
  var d=loadTossCache();if(!d||!d.latest)return;var s=d.latest,ym=gYM(),name=tossAssetName(),v=tossAssetValue(s),cur=Number(getAssets(ym)[name])||0;
  if(!confirm(ym+' "'+name+'" 값을\n'+ff(cur)+' → '+ff(v)+'\n(토스증권 '+s.date+' 기준'+(tossCashIncluded()?', 예수금 포함':', 예수금 제외')+')\n으로 바꿀까요?'))return;
  saveAssetItem(ym,name,v);showToast('✅ '+ym+' '+name+'에 반영했어요.');renderStock();
}
function tossApplyPrincipal(){
  var d=loadTossCache();if(!d||!d.latest)return;var s=d.latest,ym=gYM(),v=tossPrincipalOf(s).v,cur=getStockPrincipal(ym);
  if(!confirm(ym+' 주식 원금을\n'+ff(cur)+' → '+ff(v)+'\n(토스증권 투자원금, '+s.date+' 기준)\n으로 바꿀까요?'))return;
  setStockPrincipal(v,ym);showToast('✅ '+ym+' 원금에 반영했어요.');renderStock();
}
// 원금 = 국내 매입금액 + 해외 달러 매입금액 × 해외 평균 매수 환율. 토스 API 는 해외 원금을 '오늘 환율'로만 줘서, 토스 앱(살 때 환율) 원금과 달라짐.
// 그래서 토스 앱 원금을 한 번 입력받아 환율을 거꾸로 맞춰 두고(기기끼리 공유: stockFx) 그 환율로 계산. 맞춘 적 없으면 API 값(오늘 환율).
var STOCK_FX_KEY='gaegyebu_stock_fx';
function loadStockFx(){return readObjKey(STOCK_FX_KEY);}
function saveStockFx(m){localStorage.setItem(STOCK_FX_KEY,JSON.stringify(m));scheduleSync();}
function tossPrincipalOf(s){
  var pu=(s&&s.totals&&s.totals.purchase)||{},r=Number(loadStockFx().rate);
  if(r>0&&pu.krw!=null)return{v:Math.round(tossNum(pu.krw)+tossNum(pu.usd)*r),rate:r};
  return{v:Math.round(tossNum(pu.krwTotal)),rate:null};
}
function tossCalibrateFx(){
  var d=loadTossCache(),s=d&&d.latest,pu=s&&s.totals&&s.totals.purchase;if(!pu)return;
  if(!(tossNum(pu.usd)>0)){showToast('해외 주식 매입금액이 없어서 환율을 맞출 필요가 없어요.');return;}
  var inp=prompt('토스증권 앱에 보이는 투자 원금(원)을 입력하세요.\n해외 주식 평균 매수 환율을 이 숫자에 맞춰요(토스 '+s.date+' 현황 기준).',String(tossPrincipalOf(s).v));
  if(inp==null)return;
  var app=Number(String(inp).replace(/[^0-9.]/g,'')),rate=(app-tossNum(pu.krw))/tossNum(pu.usd);
  if(!(app>0)||!(rate>=500&&rate<=3000)){alert('입력한 원금으로 계산한 환율('+(isFinite(rate)?rate.toFixed(1):'-')+'원)이 이상해요. 숫자를 다시 확인해 주세요.');return;}
  saveStockFx({rate:rate,appPrincipal:app,krw:tossNum(pu.krw),usd:tossNum(pu.usd),snapAt:s.at,at:new Date().toISOString()});
  tossAutoApply();showToast('✅ 해외 평균 매수 환율을 '+rate.toFixed(1)+'원으로 맞췄어요.');renderStock();
}
// 토스 현황 자동 반영: 새 현황을 받으면 그 날짜가 속한 달의 주식계좌(평가금액, 체크 시 예수금 포함)와 원금(위 tossPrincipalOf)을 맞춤.
// TOSS_AUTO_FROM 이전 달은 건드리지 않음(사용자 결정 2026-10-27: 이번 달부터). 값이 같으면 저장하지 않음(동기화 낭비 방지).
var TOSS_AUTO_FROM='2026-10';
function tossAutoOn(){return tossPref().auto!==false;}
function setTossAuto(on){setTossPref('auto',!!on);if(on)tossAutoApply();renderStock();}
function tossAutoApply(){
  if(!tossAutoOn())return[];
  var d=loadTossCache(),s=d&&d.latest;
  if(!s||!s.totals||!s.totals.value||!s.totals.purchase||!/^\d{4}-\d{2}/.test(String(s.date||'')))return[];
  var ym=String(s.date).slice(0,7);if(ym<TOSS_AUTO_FROM)return[];
  var name=tossAssetName(),v=tossAssetValue(s),p=tossPrincipalOf(s).v,ch=[];
  if(v>0&&(Number(getAssets(ym)[name])||0)!==v){saveAssetItem(ym,name,v);ch.push('asset');}
  if(p>0&&Number(loadStockPrincipalHist()[ym])!==p){setStockPrincipal(p,ym);ch.push('principal');}
  return ch;
}
// 주식 탭 🔄: 서버에서 보유 현황·뉴스를 다시 받고, 서버에 뉴스 다시 모으기를 부탁(30분에 한 번). 토스 현황 자체는 노트북 동기화로만 새로 생김.
var NEWS_REFRESH_WAIT=75000,NEWS_REFRESH_TRIES=4; // 75초마다 최대 4번(약 5분) 다 모였는지 확인
// 서버가 새로 다 모았으면(모으는 중이 아니고 모은 시각이 바뀜) 다시 그림
function waitFreshNews(prevAt,tries){
  setTimeout(function(){fetchStockNews(true).then(function(nd){
    if(nd&&nd.status!=='running'&&nd.updatedAt&&nd.updatedAt!==prevAt){if(curPage==='stk'){renderStockAna();renderIpo();}showToast('📰 뉴스를 새로 받았어요.');}
    else if(tries>1)waitFreshNews(prevAt,tries-1);
  });},NEWS_REFRESH_WAIT);
}
// 토스 현황: 서버에 '받아 와 줘' 표시 → 노트북 대기 프로그램(tools/toss-sync/agent.js, 20초마다 확인)이 받아 올림 → 새 현황이 올 때까지 10초마다 확인
var TOSS_WAIT_MS=10000,TOSS_WAIT_TRIES=15,TOSS_AGENT_ALIVE_MS=120000; // 10초마다 최대 2분 30초(실측: 요청→새 현황 약 1분 15초)
function waitFreshToss(prevAt,tries){
  setTimeout(function(){fetchTossSnapshot(true).then(function(d){
    if(d&&d.latest&&d.latest.at!==prevAt){showToast('📈 토스 현황을 새로 받았어요('+String(d.latest.at).slice(11,16)+' 기준).');if(curPage==='stk')renderStock();}
    else if(tries>1)waitFreshToss(prevAt,tries-1);
    else showToast('💡 토스 현황은 🔄를 누르면 노트북 대기 프로그램이 토스에서 받아 와요(노트북이 켜져 있고 집 와이파이일 때).');
  });},TOSS_WAIT_MS);
}
// 보유 현황 카드: 노트북 동기화가 실패했으면 이유와 해결 방법을 계속 보여 줌(서버 sync 정보: 성공하면 실패 이유가 지워짐)
function tossSyncStatusHtml(sy){
  if(!sy)return'';
  var err=String(sy.agentError||'').replace(/^\[SERVER\]\s*/,''),seen=Date.parse(sy.agentSeenAt||''),h='';
  var ago=function(t){var m=Math.round((Date.now()-t)/60000);return m<1?'방금':m<60?m+'분 전':newsAgo(new Date(t).toISOString());};
  if(err){
    var ip=(err.match(/\d{1,3}(?:\.\d{1,3}){3}/)||[])[0];
    h+=/허용 IP/.test(err)
      ?'<div class="al wrn mb8 tk-sync-err">⚠️ <b>토스가 노트북 인터넷 주소'+(ip?'('+escCatHtml(ip)+')':'')+'를 막고 있어서</b> 새 현황을 못 받아요.<br>토스증권 웹 → 설정 → Open API → <b>허용 IP 관리</b>에 '+(ip?'<b>'+escCatHtml(ip)+'</b>를':'지금 주소를')+' 추가한 뒤 🔄를 눌러 주세요. 집 인터넷 주소는 통신사 사정으로 가끔 바뀌어요.</div>'
      :'<div class="al wrn mb8 tk-sync-err">⚠️ 지난번 동기화 실패: '+escCatHtml(err)+'</div>';
  }
  if(isFinite(seen)&&Date.now()-seen>TOSS_AGENT_ALIVE_MS)h+='<div class="al inf mb8 tk-sync-err">🖥 노트북 대기 프로그램이 '+ago(seen)+' 마지막으로 확인했어요. 노트북이 꺼져 있거나 절전 중이면 🔄로 받아 올 수 없어요.</div>';
  return h;
}
function tossSyncMsg(q,s,prevAt){
  if(q&&q.ok){var c=loadTossCache();if(c){c.sync={agentSeenAt:q.agentSeenAt||null,agentError:q.agentError||null,requestedAt:q.requestedAt||null,savedAt:q.savedAt||null};saveTossCache(c);}}
  if(s&&s.at!==prevAt)return'📈 토스 현황: '+(s.syncedBy==='pickle'?'피클 동기화 ':'')+s.date+' '+tossAge(s.at).label+' 자료';
  // 토스 숫자는 노트북 대기 프로그램(tools/toss-sync/agent.js)이 토스 Open API로만 받아 온다. 🔄 는 그 프로그램에 '받아 와 줘' 요청만 남긴다.
  // (2026-11-05: 화면을 보고 숫자를 만들어 넣는 방식은 서버가 거절 — 출처·합계·시각 검사)
  if(!q||!q.ok)return'📈 토스 현황: 최신 사본 표시 중 (🔄로 노트북에 업데이트 요청 가능)';
  var seen=Date.parse(q.agentSeenAt||''),err=q.agentError?' · 지난번 실패: '+q.agentError:'';
  if(!isFinite(seen))return'📈 토스 현황: 노트북 대기 프로그램(agent.js)이 아직 연결된 적이 없어요. 노트북에서 켜 두면 🔄로 받아 와요';
  var mins=Math.round((Date.now()-seen)/60000);
  if(Date.now()-seen>TOSS_AGENT_ALIVE_MS)return'📈 토스 현황: 노트북 대기 프로그램이 '+(mins<60?mins+'분 전':newsAgo(q.agentSeenAt))+' 마지막으로 확인했어요(꺼짐·절전 중일 수 있음) · 노트북을 켜면 요청을 이어서 처리해요'+err;
  waitFreshToss(prevAt,TOSS_WAIT_TRIES);
  return'📈 토스 현황을 확인하는 중이에요(1~2분)'+err;
}
function stkRefreshAll(){
  if(!serverReady()){showToast('⚠️ 서버가 연결돼 있지 않아요(⚙️ 서버 설정).');return;}
  var b=document.getElementById('stk-refresh');if(b){if(b.disabled)return;b.disabled=true;b.classList.add('spin');}
  var nc=loadNewsCache(),prevAt=nc&&nc.updatedAt,req=serverCall({action:'requestNewsRefresh'},20000).catch(function(){return null;});
  var tc0=loadTossCache(),prevToss=tc0&&tc0.latest&&tc0.latest.at,treq=serverCall({action:'requestTossSync'},20000).catch(function(){return null;});
  Promise.all([fetchTossSnapshot(true),fetchStockNews(true),req,treq]).then(function(r){
    if(b){b.disabled=false;b.classList.remove('spin');}
    var tc=loadTossCache(),s=tc&&tc.latest,q=r[2],msg=[];
    msg.push(tossSyncMsg(r[3],s,prevToss));
    if(q&&q.ok&&q.started){msg.push('📰 뉴스를 새로 모으는 중(1~2분)');waitFreshNews(prevAt,NEWS_REFRESH_TRIES);}
    else if(q&&q.ok&&q.skipped==='recent')msg.push('📰 뉴스는 '+newsAgo(q.updatedAt)+' 모은 게 최신(30분에 한 번)');
    else if(q&&q.ok&&q.skipped==='running')msg.push('📰 뉴스를 이미 모으는 중');
    else msg.push('📰 뉴스 다시 모으기 요청 실패');
    showToast(msg.join(' · '));renderStock();
  });
}
function renderTossCard(){
  var el=document.getElementById('d-toss');if(!el)return;
  var d=loadTossCache();
  if(serverReady()&&Date.now()-_tossLastFetch>=300000)fetchTossSnapshot(false).then(function(nd){if(nd&&(!d||JSON.stringify(nd.latest)!==JSON.stringify(d.latest)||nd.history.length!==(d.history||[]).length))renderTossCard();});
  if(!d||!d.latest){
    el.innerHTML='<div class="card tk-card"><div class="card-title">📈 토스증권 보유 현황</div>'
      +'<div class="al inf">아직 받은 보유 현황이 없어요. 토스증권 동기화가 실행되면 여기 표시돼요.'+(serverReady()?'':' (⚙️ 서버 연결도 필요해요)')+'</div></div>';
    return;
  }
  var s=d.latest,t=s.totals||{},age=tossAge(s.at),stale=age.h>72;
  var items=tossSorted(s.items||[]),hist=(d.history||[]).filter(function(h){return h&&h.date;});
  var h='<div class="card tk-card"><div class="card-title">📈 토스증권 보유 현황 <span class="sub">· '+escCatHtml(String(s.date))+' 기준 · '+age.label+'</span>'
    +'<button id="tk-refresh" class="btn bg2 bsm" style="margin-left:auto" onclick="stkRefreshAll()" title="보유 현황·뉴스 새로 받기">🔄</button></div>';
  var syncH=tossSyncStatusHtml(d.sync);
  h+=syncH;
  if(stale&&!syncH)h+='<div class="al inf mb8">💡 '+age.label+' 기준 자료예요. 최신 현황은 동기화 실행 시 자동 갱신돼요.</div>';
  h+='<div class="g4 tk-kpi">'
    +'<div class="kc"><div class="kl">총 평가금액</div><div class="kv">'+ff(t.value&&t.value.krwTotal)+'</div><div class="ks">세후 '+ff(t.valueAfterCost&&t.valueAfterCost.krwTotal)+'</div></div>'
    +'<div class="kc"><div class="kl">평가손익</div><div class="kv '+tossCls(t.pl&&t.pl.krwTotal)+'">'+tossSigned(t.pl&&t.pl.krwTotal)+'</div><div class="ks '+tossCls(t.plRate)+'">'+tossPct(t.plRate)+' · 원금 '+f(t.purchase&&t.purchase.krwTotal)+'</div></div>'
    +'<div class="kc"><div class="kl">오늘 손익</div><div class="kv '+tossCls(t.daily&&t.daily.krwTotal)+'">'+tossSigned(t.daily&&t.daily.krwTotal)+'</div><div class="ks '+tossCls(t.dailyRate)+'">'+tossPct(t.dailyRate)+'</div></div>'
    +'<div class="kc"><div class="kl">예수금(현금)</div><div class="kv">'+ff(s.cash&&s.cash.krwTotal)+'</div><div class="ks">'+(s.fx?'1달러 '+tossNum(s.fx.usdkrw).toLocaleString()+'원':'종목 '+items.length+'개')+'</div></div>'
    +'</div>';
  tossAlerts(s).forEach(function(a){h+='<div class="al '+a.lv+' mb8 tk-alert">'+a.t+'</div>';});
  // 비중 막대(상위 6개 + 기타)
  var top=items.slice().sort(function(a,b){return tossNum(b.weight)-tossNum(a.weight);}),COL=['#2b6cb0','#553c9a','#2f855a','#c05621','#b83280','#2c7a7b'];
  var seg=top.slice(0,6).map(function(x,i){return{n:x.name,w:tossNum(x.weight),c:COL[i]};}),rest=top.slice(6).reduce(function(a,x){return a+tossNum(x.weight);},0);
  if(rest>0)seg.push({n:'기타 '+(top.length-6)+'개',w:rest,c:'#a0aec0'});
  h+='<div class="tk-bar" aria-label="종목 비중">'+seg.map(function(x){return'<span style="width:'+(x.w*100).toFixed(2)+'%;background:'+x.c+'" title="'+escCatHtml(x.n)+' '+(x.w*100).toFixed(1)+'%"></span>';}).join('')+'</div>'
    +'<div class="tk-legend">'+seg.map(function(x){return'<span><i style="background:'+x.c+'"></i>'+escCatHtml(x.n)+' '+Math.round(x.w*100)+'%</span>';}).join('')+'</div>';
  // 반영 버튼
  var ym=gYM(),an=tossAssetName(),av=tossAssetValue(s),acur=Number(getAssets(ym)[an])||0,pv=tossPrincipalOf(s).v,pcur=getStockPrincipal(ym);
  var aym=String(s.date||'').slice(0,7),auto=tossAutoOn()&&aym>=TOSS_AUTO_FROM,chk='<label class="tk-chk"><input type="checkbox" '+(tossAutoOn()?'checked':'')+' onchange="setTossAuto(this.checked)"> 자동 반영</label><label class="tk-chk"><input type="checkbox" '+(tossCashIncluded()?'checked':'')+' onchange="setTossCash(this.checked)"> 예수금 포함</label>';
  if(auto){
    var am=getAssets(aym),apr=Number(loadStockPrincipalHist()[aym])||0,fxr=tossPrincipalOf(s).rate;
    h+='<div class="tk-auto"><div class="tk-auto-hd">🔗 자산 탭에 자동 반영 중 <small>'+escCatHtml(aym)+' · 토스 '+escCatHtml(String(s.date))+' 현황 기준</small></div>'
      +'<div class="tk-auto-row"><span>💼 '+escCatHtml(an)+'</span><b>'+ff(Number(am[an])||0)+'</b></div>'
      +'<div class="tk-auto-row"><span>💰 원금(투자원금)</span><b>'+ff(apr)+'</b></div>'
      +'<div class="tk-auto-fx">'+(fxr?'해외분은 평균 매수 환율 1달러 '+fxr.toFixed(1)+'원으로 계산':'해외분은 오늘 환율로 계산 중(토스 앱 원금과 다를 수 있어요)')+' <button class="btn bg2 bsm" onclick="tossCalibrateFx()">'+(fxr?'🎯 다시 맞추기':'🎯 토스 앱 원금으로 맞추기')+'</button></div>'
      +'<div class="tk-apply">'+chk+'</div></div>';
  }else{
    h+='<div class="tk-apply">'
    +'<button class="btn bp bsm" onclick="tossApplyAsset()">💼 '+escCatHtml(ym)+' '+escCatHtml(an)+'에 반영 <span class="tk-diff">'+f(acur)+' → '+f(av)+'</span></button>'
    +'<button class="btn bg2 bsm" onclick="tossApplyPrincipal()">💰 원금에 반영 <span class="tk-diff">'+f(pcur)+' → '+f(pv)+'</span></button>'
    +chk+'</div>';
  }
  // 보유 종목
  var sk=tossPref().sort||'value';
  h+='<div class="tk-sorts">정렬 '+[['value','평가금액'],['rate','수익률'],['daily','오늘']].map(function(o){return'<button class="btn '+(sk===o[0]?'bp':'bg2')+' bsm" onclick="setTossSort(\''+o[0]+'\')">'+o[1]+'</button>';}).join('')+'</div>';
  // 국내/해외로 나눠 각각 소계 + 종목 표. 종목이 많아 처음엔 그룹마다 TOSS_GROUP_SHOW개만 보이고 "더 보기"로 펼침
  var groups=[{k:'kr',t:'🏠 국내',xs:items.filter(function(x){return !tossIsForeign(x);})},{k:'us',t:'🌎 해외',xs:items.filter(tossIsForeign)}];
  groups.forEach(function(g){
    if(!g.xs.length)return;
    var gv=0,gp=0,gl=0,gd=0;g.xs.forEach(function(x){gv+=tossNum(x.valueKRW);gp+=tossNum(x.purchaseKRW);gl+=tossNum(x.plKRW);gd+=tossNum(x.dailyKRW);});
    var tv=tossNum(t.value&&t.value.krwTotal),open=!!tossPref()['open_'+g.k],more=g.xs.length-TOSS_GROUP_SHOW;
    h+='<div class="tk-grp" id="tk-grp-'+g.k+'"><div class="tk-grp-hd"><span class="tk-grp-nm"><b>'+g.t+'</b><small>'+g.xs.length+'종목 · 비중 '+(tv>0?Math.round(gv/tv*100):0)+'%</small></span>'
      +'<span class="tk-grp-sum">'+ff(gv)+'<small class="'+tossCls(gl)+'">'+tossSigned(gl)+' ('+tossPct(gp>0?gl/gp:null)+')</small><small class="'+tossCls(gd)+'">오늘 '+tossSigned(gd)+'</small></span></div>';
    h+='<div class="tk-list"><div class="tk-row tk-hd"><span>종목</span><span>평균단가</span><span>현재가</span><span>평가금액</span><span>손익</span><span>오늘</span><span>비중</span></div>';
    g.xs.forEach(function(x,i){
      var cur=x.currency==='USD',unit=function(v){return cur?('$'+tossNum(v).toLocaleString(undefined,{maximumFractionDigits:2})):tossNum(v).toLocaleString()+'원';};
      // 단가: 원화는 원 단위로 반올림(토스가 평균단가를 68,397.356처럼 소수로 줘서), 달러는 센트까지. 현재가는 평균보다 높으면 빨강·낮으면 파랑(수익·손실 색과 같은 규칙)
      var pxFmt=function(v){return cur?('$'+tossNum(v).toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})):Math.round(tossNum(v)).toLocaleString()+'원';};
      var pxCls=tossNum(x.last)>tossNum(x.avg)?'tk-up':(tossNum(x.last)<tossNum(x.avg)?'tk-dn':'');
      h+='<div class="tk-row tk-click'+(!open&&i>=TOSS_GROUP_SHOW?' tk-more':'')+'"'+stkClickAttr(x.symbol)+'>'
        +'<span class="tk-nm"><b>'+escCatHtml(x.name)+'</b><small>'+escCatHtml(x.symbol)+(cur?' · 🇺🇸':'')+' · '+tossNum(x.qty).toLocaleString()+'주</small></span>'
        +'<span class="tk-pxs"><span class="tk-av"><i>평균</i>'+pxFmt(x.avg)+'</span><span class="tk-px '+pxCls+'"><i>현재</i>'+pxFmt(x.last)+'</span></span>'
        +'<span class="tk-v">'+ff(x.valueKRW)+(cur?'<small>'+unit(x.value)+'</small>':'')+'</span>'
        +'<span class="tk-pl '+tossCls(x.plKRW)+'">'+tossSigned(x.plKRW)+'<small>'+tossPct(x.plRate)+'</small></span>'
        +'<span class="tk-dl '+tossCls(x.dailyKRW)+'">'+tossSigned(x.dailyKRW)+'<small>'+tossPct(x.dailyRate)+'</small></span>'
        +'<span class="tk-w">'+(tossNum(x.weight)*100).toFixed(1)+'%</span></div>';
    });
    h+='</div>';
    if(more>0)h+='<button class="btn bg2 bsm tk-morebtn" onclick="toggleTossGroup(\''+g.k+'\')">'+(open?'▲ 접기':'▼ 나머지 '+more+'종목 더 보기')+'</button>';
    h+='</div>';
  });
  // 추이
  h+='<div class="tk-sec">📉 평가금액 추이 <span class="sub">· 날짜별 기록 '+hist.length+'일</span></div>';
  h+=hist.length>=2?'<div class="tk-chart"><canvas id="tk-chart"></canvas></div>':'<div class="em" style="padding:10px">동기화 기록이 이틀 이상 쌓이면 추이가 보여요.</div>';
  // 최근 체결
  var od=(s.orders||[]).slice(0,10);
  if(od.length){
    h+='<div class="tk-sec">🧾 최근 체결 <span class="sub">· 최근 31일 '+(s.orders||[]).length+'건</span></div><div class="tk-orders">';
    od.forEach(function(o){var cur=o.currency==='USD';
      h+='<div class="tk-od"><span class="bk '+(o.side==='BUY'?'br':'bb')+'">'+(o.side==='BUY'?'매수':'매도')+'</span><span class="tk-odn">'+escCatHtml(o.name||o.symbol)+'<small>'+escCatHtml(String(o.filledAt||'').slice(0,10))+' · '+tossNum(o.qty).toLocaleString()+'주 @ '+(cur?'$':'')+tossNum(o.price).toLocaleString()+(cur?'':'원')+'</small></span><span class="tk-oda">'+(cur?'$'+tossNum(o.amount).toLocaleString():ff(o.amount))+'</span></div>';});
    h+='</div>';
  }
  h+='<div class="tk-foot">토스증권 Open API(조회 전용) · 계좌 '+(s.accounts||[]).map(function(a){return escCatHtml(String(a.no||''));}).join(', ')+'</div></div>';
  el.innerHTML=h;
  if(hist.length>=2&&typeof Chart!=='undefined'){
    try{
      if(_tossChart&&_tossChart.destroy)_tossChart.destroy();
      var last=hist.slice(-180),cv=document.getElementById('tk-chart');
      _tossChart=new Chart(cv,{type:'line',data:{labels:last.map(function(x){return x.date.slice(5).replace('-','/');}),
        datasets:[{label:'평가금액',data:last.map(function(x){return x.value;}),borderColor:'#2b6cb0',backgroundColor:'rgba(43,108,176,.08)',fill:true,tension:.25,pointRadius:last.length>40?0:2},
                  {label:'원금',data:last.map(function(x){return x.purchase;}),borderColor:'#a0aec0',borderDash:[4,4],fill:false,tension:0,pointRadius:0}]},
        options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:true,labels:{boxWidth:10,font:{size:11}}},tooltip:{callbacks:{label:function(c){return c.dataset.label+' '+ff(c.parsed.y);}}}},
          scales:{y:{ticks:{callback:function(v){return f(v);},font:{size:11}}},x:{ticks:{maxTicksLimit:6,font:{size:11}}}}}});
    }catch(e){console.warn('[가계부] 토스 추이 차트 오류',e);}
  }
}
// ── 주식 탭 🔍 분석 · 🗓 공모주 ───────────────────────────────────────────
// 분석: 토스 스냅샷으로 집중도·국내/해외·손익 상하위를 계산. 아침 뉴스: 서버가 매일 아침 구글 뉴스 RSS 로 모아 둔 종목별 기사·공모주 기사 링크.
var NEWS_CACHE_KEY='gaegyebu_stock_news';
var _newsLastFetch=0,_newsFetching=false;
function loadNewsCache(){var d=safeParse(localStorage.getItem(NEWS_CACHE_KEY),null);return isPlainObj(d)?d:null;}
function fetchStockNews(force){
  if(!serverReady()||_newsFetching)return Promise.resolve(null);
  if(!force&&Date.now()-_newsLastFetch<600000)return Promise.resolve(null);
  _newsFetching=true;_newsLastFetch=Date.now();
  return serverCall({action:'loadStockNews'},20000).then(function(r){
    _newsFetching=false;
    if(isAuthError(r)){onServerAuthFail(r);return null;}
    if(!r||!r.ok||!isPlainObj(r.data))return null;
    try{localStorage.setItem(NEWS_CACHE_KEY,JSON.stringify(r.data));}catch(e){console.warn('[가계부] 아침 뉴스 사본 저장 실패',e);}
    return r.data;
  }).catch(function(e){_newsFetching=false;console.warn('[가계부] 아침 뉴스 불러오기 실패',e);return null;});
}
// 받아 둔 사본으로 먼저 그리고, 서버에 새 내용이 있으면 다시 그림
function withFreshNews(rerender){
  var d=loadNewsCache();
  fetchStockNews(false).then(function(nd){if(nd&&JSON.stringify(nd)!==JSON.stringify(d))rerender();});
  return d;
}
function newsWhen(iso){var t=Date.parse(iso);return isFinite(t)?new Date(t).toLocaleString('ko-KR',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'}):'-';}
function newsTodayKST(){return new Date(Date.now()+9*36e5).toISOString().slice(0,10);}
function newsStatusHtml(d){
  if(!d)return'<div class="al inf">아직 받은 아침 뉴스가 없어요. 서버에서 <b>setupNewsTrigger</b>를 한 번 실행하면 매일 아침 8시 전에 채워져요.'+(serverReady()?'':' (⚙️ 서버 연결도 필요해요)')+'</div>';
  var h='';
  if(d.day!==newsTodayKST())h+='<div class="al wrn mb8">⚠️ 오늘 아침 뉴스가 아직 없어요. 마지막으로 모은 날: '+escCatHtml(String(d.day||'-'))+'</div>';
  if(d.status==='running')h+='<div class="al inf mb8">⏳ 기사를 모으는 중이에요'+(d.run&&d.run.left?' (남은 '+d.run.left+'개)':'')+'. 잠시 뒤 다시 열어 보세요.</div>';
  if(d.error)h+='<div class="al wrn mb8">'+escCatHtml(String(d.error))+'</div>';
  return h;
}
function newsDay(iso){var t=Date.parse(iso);return isFinite(t)?new Date(t).toLocaleDateString('ko-KR',{month:'numeric',day:'numeric'}):'';}
// "3시간 전"처럼 지금으로부터 얼마나 지났는지(7일 넘으면 날짜)
function newsAgo(iso,now){
  var t=Date.parse(iso);if(!isFinite(t))return'';
  var h=((now||Date.now())-t)/36e5;
  if(h<1)return'방금';if(h<24)return Math.floor(h)+'시간 전';if(h<24*7)return Math.floor(h/24)+'일 전';
  return newsDay(iso);
}
function newsList(r){return(r&&Array.isArray(r.news)?r.news:[]).filter(function(n){return n&&/^https:\/\//.test(String(n.link||''));});}
// 기사 목록(제목 링크 · 언론사 · 얼마 전 · 실적 기사 표시). 제목은 글자로만 넣고 링크는 새 창으로
function newsLinkHtml(n,now,tags){
  return'<li><a href="'+escCatHtml(n.link)+'" target="_blank" rel="noopener noreferrer">'+(n.earn?'<span class="nw-earn">실적</span>':'')+escCatHtml(String(n.title||''))+'</a>'
    +'<small>'+(tags||'')+escCatHtml(String(n.source||''))+(n.date?' · '+newsAgo(n.date,now):'')+'</small></li>';
}
function newsListHtml(r,now){
  if(!r)return'';
  var ns=newsList(r);
  if(!ns.length)return r.error?'<div class="al wrn">기사를 못 가져왔어요: '+escCatHtml(String(r.error))+'</div>':'<div class="em">최근 7일 기사가 없어요.</div>';
  return'<ul class="nw-list">'+ns.map(function(n){return newsLinkHtml(n,now);}).join('')+'</ul>';
}
var NEWS_FOOT='<div class="nw-foot">구글 뉴스 검색에서 모은 최근 7일 기사 링크예요(요약 아님). 내용은 원문에서 확인하세요. 투자 추천이 아니에요.</div>';

// ── 📋 오늘의 브리핑: 모아 둔 기사 중 주요 이슈 10개 ─────────────────────
// AI 없이 정해진 점수로 고름(이유를 칩으로 보여 줌): 최신일수록 · 비중이 클수록 · 오늘 많이 움직일수록 · 실적/공시 같은 낱말 · 48시간 안 기사 수.
// 같은 종목은 2개까지(두 번째는 점수 깎음), 제목이 거의 같은 기사는 하나만(다른 종목끼리는 더 엄격하게: 같은 시황 기사가 여러 종목에 걸린 경우).
var BRIEF_N=10;
var BRIEF_KW=/공시|급등|급락|상한가|하한가|신고가|잠정|흑자|적자|인수|합병|계약|수주|승인|허가|FDA|임상|유상증자|무상증자|자사주|배당|분할|상장|earnings|guidance|upgrade|downgrade|acquisition|merger|approval|lawsuit|beats?\b|miss(es)?\b|surge|plunge|soar|tumble/i;
function briefBigrams(s){s=String(s||'').toLowerCase().replace(/[^0-9a-z가-힣]/g,'');var o={};for(var i=0;i<s.length-1;i++)o[s.substr(i,2)]=1;return o;}
function briefSimilar(a,b,lim){var ka=Object.keys(a),n=0;if(!ka.length)return false;ka.forEach(function(k){if(b[k])n++;});return n/Math.min(ka.length,Object.keys(b).length||1)>lim;}
function buildBriefing(d,snap,now){
  now=now||Date.now();
  var bySym={};((snap&&snap.items)||[]).forEach(function(x){bySym[x.symbol]=x;});
  var items=(d&&Array.isArray(d.items))?d.items:[];
  var wOf=function(x){var s=bySym[x.symbol];return tossNum(x.weight!=null?x.weight:s&&s.weight);};
  var maxW=items.reduce(function(m,x){return Math.max(m,wOf(x));},0),cands=[];
  items.forEach(function(x){
    var ns=newsList(x),sx=bySym[x.symbol],w=wOf(x),dr=sx?tossNum(sx.dailyRate):null;
    var hot=ns.filter(function(n){var t=Date.parse(n.date);return isFinite(t)&&now-t<48*36e5;}).length;
    ns.forEach(function(n){
      var t=Date.parse(n.date),age=isFinite(t)?Math.max(0,(now-t)/36e5):168,kw=String(n.title||'').match(BRIEF_KW);
      var sc=3*Math.max(0,1-age/168)+2*Math.sqrt(maxW>0?w/maxW:0)+Math.min(2,Math.abs(dr||0)*40)+(n.earn?1.5:0)+(kw?1:0)+Math.min(1,hot/4);
      cands.push({n:n,x:x,w:w,dr:dr,hot:hot,age:age,kw:kw&&!n.earn?kw[0]:'',sc:sc,bg:briefBigrams(n.title)});
    });
  });
  var picked=[],cnt={};
  while(picked.length<BRIEF_N&&cands.length){
    var bi=-1,bv=-1e9;
    cands.forEach(function(c,i){var v=c.sc-1.5*(cnt[c.x.symbol]||0);if((cnt[c.x.symbol]||0)<2&&v>bv){bv=v;bi=i;}});
    if(bi<0)break;
    var c=cands.splice(bi,1)[0];
    if(picked.some(function(p){return briefSimilar(c.bg,p.bg,p.x.symbol===c.x.symbol?0.6:0.85);}))continue;
    cnt[c.x.symbol]=(cnt[c.x.symbol]||0)+1;picked.push(c);
  }
  return picked;
}
function briefingHtml(d,snap,now){
  var ps=buildBriefing(d,snap,now);
  if(!ps.length)return'';
  return'<ol class="br-list">'+ps.map(function(c,i){
    var tags='';
    if(c.dr!=null&&Math.abs(c.dr)>=0.02)tags+='<span class="br-tag '+tossCls(c.dr)+'">오늘 '+tossPct(c.dr,1)+'</span>';
    if(c.n.earn)tags+='<span class="br-tag earn">실적</span>';
    if(c.kw)tags+='<span class="br-tag">#'+escCatHtml(c.kw)+'</span>';
    return'<li><a class="br-it" href="'+escCatHtml(c.n.link)+'" target="_blank" rel="noopener noreferrer"><span class="br-no">'+(i+1)+'</span><span class="br-bd">'
      +'<span class="br-top"><b class="br-stk">'+escCatHtml(String(c.x.name||c.x.symbol))+'</b>'+(c.w?'<small>비중 '+(c.w*100).toFixed(1)+'%</small>':'')+'</span>'
      +'<span class="br-tt">'+escCatHtml(String(c.n.title||''))+'</span>'
      +'<span class="br-meta">'+tags+'<span class="br-src">'+escCatHtml(String(c.n.source||''))+(c.n.date?' · '+newsAgo(c.n.date,now):'')+'</span></span>'
      +'</span></a></li>';
  }).join('')+'</ol>';
}

// ── 🔍 보유 종목 분석 ──────────────────────────────────────────────────────
// 막대(가로 비율 막대): parts=[{v:비율0~1, c:색, t:설명}]
function anBar(parts){return'<div class="an-bar">'+parts.map(function(p){return'<i style="width:'+Math.max(0,Math.min(100,p.v*100)).toFixed(1)+'%;background:'+p.c+'" title="'+escCatHtml(p.t||'')+'"></i>';}).join('')+'</div>';}
var AN_LISTS=[['loss','📉 손실'],['gain','📈 수익'],['move','⚡ 오늘 등락']];
function setAnList(k){
  setTossPref('an_list',k);
  var g=document.getElementById('an-grid');if(!g)return;
  AN_LISTS.forEach(function(x){g.classList.toggle('an-show-'+x[0],x[0]===k);var b=document.getElementById('an-seg-'+x[0]);if(b)b.classList.toggle('on',x[0]===k);});
}
// ── 📰 종목별 뉴스 거르기 ──────────────────────────────────────────────────
var NEWS_FILTERS=[['all','전체'],['kr','🏠 국내'],['us','🌎 해외'],['earn','실적'],['move','⚡ 오늘 ±2%']];
function setNewsFilter(f){
  setTossPref('nw_f',f);
  var box=document.getElementById('nw-box');if(!box)return;
  var shown=0;
  box.querySelectorAll('.nw-item').forEach(function(e){var ok=f==='all'||e.getAttribute('data-'+f)==='1';e.hidden=!ok;if(ok)shown++;});
  NEWS_FILTERS.forEach(function(x){var b=document.getElementById('nw-f-'+x[0]);if(b)b.classList.toggle('on',x[0]===f);});
  var em=document.getElementById('nw-none');if(em)em.hidden=shown>0;
}
// ── 종목 상세(보유 현황·분석·정리 목록에서 종목을 누르면) ─────────────────────
// 지금 현황(수량·평균단가·현재가·손익) + 본전까지 + 날짜별 추이(서버 종목별 기록, 동기화한 날마다 1개) + 최근 31일 체결 + 모아 둔 뉴스
var _stkHistCache={};
function stkItemBySym(sym){var tc=loadTossCache(),s=tc&&tc.latest;return s?(s.items||[]).filter(function(x){return x.symbol===sym;})[0]:null;}
function stkMoney(x,v){return x.currency==='USD'?('$'+tossNum(v).toLocaleString(undefined,{maximumFractionDigits:2})):Math.round(tossNum(v)).toLocaleString()+'원';}
function stkClickAttr(sym){return' onclick="openStockDetail(this.getAttribute(\'data-sym\'))" data-sym="'+escCatHtml(String(sym))+'" role="button" tabindex="0"';}
function loadStockItemHistory(sym){
  var c=_stkHistCache[sym];if(c&&Date.now()-c.at<300000)return Promise.resolve(c.points);
  if(!serverReady())return Promise.resolve(null);
  return serverCall({action:'loadStockItemHistory',symbol:sym},15000).then(function(r){
    if(!r||!r.ok||!Array.isArray(r.points))return null;
    _stkHistCache[sym]={at:Date.now(),points:r.points};return r.points;
  }).catch(function(){return null;});
}
// 작은 추이선(평가금액). 점이 2개 이상일 때만
function stkTrendHtml(ps){
  if(ps===null)return'<div class="em">추이를 불러오지 못했어요(⚙️ 서버 연결 확인).</div>';
  ps=(ps||[]).filter(function(p){return p&&p.date&&isFinite(Number(p.v));});
  if(ps.length<2)return'<div class="em">추이는 토스 현황을 받을 때마다 하루 1개씩 쌓여요(지금 '+ps.length+'일치).</div>';
  var vs=ps.map(function(p){return Number(p.v);}),mn=Math.min.apply(null,vs),mx=Math.max.apply(null,vs),W=300,H=64,pad=4;
  var pts=vs.map(function(v,i){return(pad+(W-2*pad)*i/(vs.length-1)).toFixed(1)+','+(H-pad-(mx>mn?(v-mn)/(mx-mn):0.5)*(H-2*pad)).toFixed(1);}).join(' ');
  var d=vs[vs.length-1]-vs[0];
  return'<svg class="stk-dt-svg" viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="none" role="img" aria-label="평가금액 추이"><polyline points="'+pts+'" fill="none" stroke="#2b6cb0" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>'
    +'<div class="stk-dt-tr"><span>'+escCatHtml(ps[0].date.slice(5))+' '+ff(vs[0])+'</span><b class="'+tossCls(d)+'">'+tossSigned(d)+'</b><span>'+escCatHtml(ps[ps.length-1].date.slice(5))+' '+ff(vs[vs.length-1])+'</span></div>';
}
function stockDetailHtml(s,x){
  var byV=(s.items||[]).slice().sort(function(a,b){return tossNum(b.valueKRW)-tossNum(a.valueKRW);}),rank=byV.map(function(y){return y.symbol;}).indexOf(x.symbol)+1;
  var last=tossNum(x.last),avg=tossNum(x.avg),be=(last>0&&avg>0)?avg/last-1:null;
  var row=function(k,v){return'<div class="stk-dt-row"><span>'+k+'</span><b>'+v+'</b></div>';};
  var h='<div class="mdh"><h3>'+escCatHtml(x.name)+' <small class="stk-dt-sym">'+escCatHtml(x.symbol)+' · '+(tossIsForeign(x)?'🌎 해외':'🏠 국내')+'</small></h3><button class="mdc" onclick="closeStockDetail()">✕</button></div>'
    +'<div class="stk-dt-kpi"><div><div class="kl">평가금액</div><div class="kv">'+ff(x.valueKRW)+'</div>'+(x.currency==='USD'?'<div class="ks">'+stkMoney(x,x.value)+'</div>':'')+'</div>'
    +'<div><div class="kl">평가손익</div><div class="kv '+tossCls(x.plKRW)+'">'+tossSigned(x.plKRW)+'</div><div class="ks '+tossCls(x.plRate)+'">'+tossPct(x.plRate)+'</div></div></div>'
    +row('수량',tossNum(x.qty).toLocaleString(undefined,{maximumFractionDigits:6})+'주')
    +row('평균단가 → 현재가',stkMoney(x,avg)+' → '+stkMoney(x,last))
    +row('원금(매입금액)',ff(x.purchaseKRW))
    +row('오늘','<span class="'+tossCls(x.dailyKRW)+'">'+tossSigned(x.dailyKRW)+' ('+tossPct(x.dailyRate)+')</span>')
    +row('비중',(tossNum(x.weight)*100).toFixed(1)+'% · '+byV.length+'종목 중 '+rank+'위');
  if(be!==null&&Math.abs(be)>=0.0005)h+='<div class="al '+(be>0?'wrn':'suc')+' stk-dt-be">'+(be>0?'📍 본전(평균단가)까지 지금 가격에서 <b>'+tossPct(be,1)+'</b> 올라야 해요.':'📍 지금 가격이 평균단가보다 <b>'+tossPct(-be/(1+be),1)+'</b> 높아요.')+'</div>';
  h+='<div class="stk-dt-sec">📈 평가금액 추이</div><div id="stk-dt-trend"><div class="em">불러오는 중…</div></div>';
  var od=(s.orders||[]).filter(function(o){return o&&o.symbol===x.symbol;}).sort(function(a,b){return String(b.filledAt).localeCompare(String(a.filledAt));});
  h+='<div class="stk-dt-sec">🧾 최근 31일 체결 <small>'+od.length+'건</small></div>';
  h+=od.length?od.slice(0,10).map(function(o){var buy=o.side==='BUY';return'<div class="stk-dt-od"><span class="'+(buy?'tk-up':'tk-dn')+'">'+(buy?'매수':'매도')+'</span><span>'+escCatHtml(String(o.filledAt||'').slice(5,16).replace('T',' '))+'</span><span>'+tossNum(o.qty).toLocaleString(undefined,{maximumFractionDigits:6})+'주 · '+stkMoney(x,o.price)+'</span><b>'+stkMoney(x,o.amount)+'</b></div>';}).join('')+(od.length>10?'<div class="em">최근 10건만 보여요.</div>':''):'<div class="em">최근 31일 체결이 없어요.</div>';
  var nc=loadNewsCache(),ni=nc&&Array.isArray(nc.items)?nc.items.filter(function(n){return n.symbol===x.symbol;})[0]:null;
  h+='<div class="stk-dt-sec">📰 뉴스</div>'+(ni?newsListHtml(ni,Date.now()):'<div class="em">아침 뉴스는 비중 상위 20종목만 모아요.</div>');
  h+='<div class="nw-foot">토스증권 '+escCatHtml(String(s.date))+' 현황 기준 · 투자 추천이 아니에요.</div>';
  return h;
}
function closeStockDetail(){var m=document.getElementById('stk-dt-md');if(m)m.remove();}
function openStockDetail(sym){
  var tc=loadTossCache(),s=tc&&tc.latest,x=stkItemBySym(sym);if(!s||!x)return;
  closeStockDetail();
  var md=document.createElement('div');md.className='mdbg on';md.id='stk-dt-md';
  md.innerHTML='<div class="md stk-dt">'+stockDetailHtml(s,x)+'</div>';
  md.addEventListener('click',function(e){if(e.target===md)closeStockDetail();});
  document.body.appendChild(md);
  loadStockItemHistory(sym).then(function(ps){var el=document.getElementById('stk-dt-trend');if(el&&document.getElementById('stk-dt-md'))el.innerHTML=stkTrendHtml(ps);});
}
function renderStockAna(){
  var el=document.getElementById('d-stk-ana');if(!el)return;
  var tc=loadTossCache(),s=tc&&tc.latest,h='',now=Date.now();
  var d=withFreshNews(renderStockAna);
  // 1) 브리핑
  var brief=d?briefingHtml(d,s,now):'';
  h+='<div class="card mb12"><div class="card-title">📋 오늘의 브리핑 <span class="sub">· 보유 종목 주요 이슈 '+BRIEF_N+'개'+(d&&d.updatedAt?' · '+newsWhen(d.updatedAt)+' 모음':'')+'</span></div>'+newsStatusHtml(d)
    +(brief||(d?'<div class="em">고를 기사가 아직 없어요.</div>':''))
    +(brief?'<details class="br-how"><summary>어떻게 골랐나요?</summary>최근 7일 기사 중 <b>최신일수록 · 보유 비중이 클수록 · 오늘 많이 움직인 종목일수록 · 실적·공시·계약 같은 낱말이 있을수록 · 48시간 안 기사가 많을수록</b> 점수를 높게 매겨 고른 순서예요. 한 종목은 2개까지, 제목이 거의 같은 기사는 하나만 넣어요. AI 요약이 아니라 기사 제목이에요.</details>':'')
    +'</div>';
  // 2) 보유 종목 분석
  if(s&&Array.isArray(s.items)&&s.items.length){
    var it=s.items,tv=tossNum(s.totals&&s.totals.value&&s.totals.value.krwTotal)||it.reduce(function(a,x){return a+tossNum(x.valueKRW);},0);
    var byV=it.slice().sort(function(a,b){return tossNum(b.valueKRW)-tossNum(a.valueKRW);});
    var share=function(n){return tv>0?byV.slice(0,n).reduce(function(a,x){return a+tossNum(x.valueKRW);},0)/tv:0;};
    var fv=it.filter(tossIsForeign).reduce(function(a,x){return a+tossNum(x.valueKRW);},0),fr=tv>0?fv/tv:0,up=it.filter(function(x){return tossNum(x.plKRW)>0;}).length,dn=it.filter(function(x){return tossNum(x.plKRW)<0;}).length;
    var s1=share(1),s3=share(3),s10=share(10);
    var list=function(k,title,xs,val,fmt){
      var mx=xs.reduce(function(m,x){return Math.max(m,Math.abs(val(x)));},0);
      return'<div class="an-box an-'+k+'"><div class="an-hd">'+title+'</div>'+(xs.length?xs.map(function(x){var v=val(x);
        return'<div class="an-row tk-click '+(v>0?'up':'dn')+'"'+stkClickAttr(x.symbol)+' style="--p:'+(mx>0?Math.abs(v)/mx*100:0).toFixed(1)+'%"><span>'+escCatHtml(x.name)+(tossIsForeign(x)?' <small>해외</small>':'')+'</span><b class="'+tossCls(v)+'">'+fmt(x)+'</b></div>';}).join(''):'<div class="em">해당 종목 없음</div>')+'</div>';
    };
    var al=tossPref().an_list;if(!AN_LISTS.some(function(x){return x[0]===al;}))al='loss';
    h+='<div class="card mb12"><div class="card-title">🔍 보유 종목 분석 <span class="sub">· 토스증권 '+escCatHtml(String(s.date))+' 기준 · '+it.length+'종목</span></div>'
      +'<div class="g4 tk-kpi">'
      +'<div class="kc"><div class="kl">1위 종목 비중</div><div class="kv">'+Math.round(s1*100)+'%</div>'+anBar([{v:s1,c:'var(--bl)',t:'1위'}])+'<div class="ks">'+escCatHtml(byV[0].name)+'</div></div>'
      +'<div class="kc"><div class="kl">상위 3 · 10종목 비중</div><div class="kv">'+Math.round(s3*100)+'% · '+Math.round(s10*100)+'%</div>'+anBar([{v:s3,c:'var(--bl)',t:'상위 3'},{v:s10-s3,c:'#90cdf4',t:'4~10위'}])+'<div class="ks">나머지 '+Math.max(0,it.length-10)+'종목 '+Math.round((1-s10)*100)+'%</div></div>'
      +'<div class="kc"><div class="kl">국내 · 해외</div><div class="kv">'+Math.round((1-fr)*100)+'% · '+Math.round(fr*100)+'%</div>'+anBar([{v:1-fr,c:'var(--bl)',t:'국내'},{v:fr,c:'var(--cy)',t:'해외'}])+'<div class="ks">평가금액 기준</div></div>'
      +'<div class="kc"><div class="kl">수익 · 손실 종목</div><div class="kv"><span class="tk-up">'+up+'</span> · <span class="tk-dn">'+dn+'</span></div>'+anBar([{v:up/it.length,c:'var(--rd)',t:'수익'},{v:dn/it.length,c:'var(--bl)',t:'손실'}])+'<div class="ks">손익 0원 '+(it.length-up-dn)+'종목</div></div>'
      +'</div>'
      +'<div class="an-seg">'+AN_LISTS.map(function(x){return'<button class="nw-chip'+(x[0]===al?' on':'')+'" id="an-seg-'+x[0]+'" onclick="setAnList(\''+x[0]+'\')">'+x[1]+'</button>';}).join('')+'</div>'
      +'<div class="an-grid an-show-'+al+'" id="an-grid">'
      +list('loss','📉 손실 큰 5종목',it.filter(function(x){return tossNum(x.plKRW)<0;}).sort(function(a,b){return tossNum(a.plKRW)-tossNum(b.plKRW);}).slice(0,5),function(x){return tossNum(x.plKRW);},function(x){return tossSigned(x.plKRW)+' <small>'+tossPct(x.plRate,1)+'</small>';})
      +list('gain','📈 수익 큰 5종목',it.filter(function(x){return tossNum(x.plKRW)>0;}).sort(function(a,b){return tossNum(b.plKRW)-tossNum(a.plKRW);}).slice(0,5),function(x){return tossNum(x.plKRW);},function(x){return tossSigned(x.plKRW)+' <small>'+tossPct(x.plRate,1)+'</small>';})
      +list('move','⚡ 오늘 많이 움직인 5종목',it.filter(function(x){return tossNum(x.dailyRate)!==0;}).sort(function(a,b){return Math.abs(tossNum(b.dailyRate))-Math.abs(tossNum(a.dailyRate));}).slice(0,5),function(x){return tossNum(x.dailyRate);},function(x){return tossPct(x.dailyRate,1)+' <small>'+tossSigned(x.dailyKRW)+'</small>';})
      +'</div></div>';
  }else{
    h+='<div class="card mb12"><div class="card-title">🔍 보유 종목 분석</div><div class="al inf">토스증권 보유 현황을 받으면 집중도·손익 분석이 보여요(📈 보유 현황 탭 참고).</div></div>';
  }
  // 3) 종목별 뉴스
  var items=(d&&Array.isArray(d.items))?d.items:[],bySym={};
  ((s&&s.items)||[]).forEach(function(x){bySym[x.symbol]=x;});
  h+='<div class="card"><div class="card-title">📰 종목별 뉴스 <span class="sub">· 보유 비중 상위 '+(items.length||20)+'종목 최근 7일 기사</span></div>';
  if(items.length){
    var nf=tossPref().nw_f;if(!NEWS_FILTERS.some(function(x){return x[0]===nf;}))nf='all';
    var flag=function(x){var sx=bySym[x.symbol],ns=newsList(x),dr=sx?tossNum(sx.dailyRate):0;
      return{kr:x.country?x.country==='KR':!(sx&&tossIsForeign(sx)),earn:ns.some(function(n){return n.earn;}),move:Math.abs(dr)>=0.02,dr:sx?dr:null,ns:ns};};
    var fl=items.map(flag),cnt={all:items.length,kr:0,us:0,earn:0,move:0};
    fl.forEach(function(f){if(f.kr)cnt.kr++;else cnt.us++;if(f.earn)cnt.earn++;if(f.move)cnt.move++;});
    h+='<div class="nw-chips">'+NEWS_FILTERS.map(function(x){return'<button class="nw-chip'+(x[0]===nf?' on':'')+'" id="nw-f-'+x[0]+'" onclick="setNewsFilter(\''+x[0]+'\')">'+x[1]+' <small>'+cnt[x[0]]+'</small></button>';}).join('')+'</div><div id="nw-box">';
    items.forEach(function(x,i){
      var f=fl[i],ns=f.ns,top=ns[0],ok=nf==='all'||(nf==='kr'?f.kr:nf==='us'?!f.kr:f[nf]);
      h+='<details class="nw-item" data-kr="'+(f.kr?1:0)+'" data-us="'+(f.kr?0:1)+'" data-earn="'+(f.earn?1:0)+'" data-move="'+(f.move?1:0)+'"'+(ok?'':' hidden')+'><summary>'
        +'<span class="nw-hd"><span class="nw-nm"><b>'+escCatHtml(String(x.name||x.symbol))+'</b> <small>'+escCatHtml(String(x.symbol||''))+(x.weight!=null?' · 비중 '+(tossNum(x.weight)*100).toFixed(1)+'%':'')+'</small></span>'
        +'<span class="nw-badges">'+(f.earn?'<span class="nw-earn">실적</span>':'')+(f.dr!=null?'<span class="nw-dr '+tossCls(f.dr)+'">'+tossPct(f.dr,1)+'</span>':'')+'<span class="nw-cnt">'+(x.error&&!ns.length?'⚠️':ns.length+'건')+'</span></span></span>'
        +(top?'<span class="nw-prev"><span>'+escCatHtml(String(top.title||''))+'</span><small>'+newsAgo(top.date,now)+'</small></span>':'')
        +'</summary>'+newsListHtml(x,now)+'</details>';
    });
    h+='<div class="em" id="nw-none"'+(items.some(function(x,i){var f=fl[i];return nf==='all'||(nf==='kr'?f.kr:nf==='us'?!f.kr:f[nf]);})?' hidden':'')+'>조건에 맞는 종목이 없어요.</div></div>'+NEWS_FOOT;
  }else if(d&&d.status!=='running'&&!d.error){
    h+='<div class="em">모은 종목이 없어요.</div>';
  }else if(!d){
    h+='<div class="em">아침 뉴스가 모이면 여기에 보여요.</div>';
  }
  el.innerHTML=h+'</div>';
}
// ── 🗓 공모주: 캘린더형 보기 · 리스트형 보기 · 종목명/청약기간/발행일/증권사 ──
var DEFAULT_IPO_ITEMS=[
  {name:'바로팜',market:'코스닥',broker:'미래에셋증권',start:'2026-11-02',end:'2026-11-03',price:'16,400원',refund:'2026-11-05',listing:'2026-11-11'},
  {name:'동원파츠',market:'코스닥',broker:'삼성증권',start:'2026-11-02',end:'2026-11-03',price:'26,500원',refund:'2026-11-05',listing:'2026-11-10'},
  {name:'넥스아이',market:'코스닥',broker:'한국투자증권',start:'2026-11-03',end:'2026-11-04',price:'8,000원',refund:'2026-11-06',listing:'2026-11-12'},
  {name:'영광와이케이엠씨',market:'코스닥',broker:'대신증권',start:'2026-11-04',end:'2026-11-05',price:'9,400~11,000원',refund:'2026-11-09',listing:'2026-11-18'},
  {name:'옵토닉스',market:'코스닥',broker:'한국투자증권',start:'2026-11-05',end:'2026-11-06',price:'12,000원',refund:'2026-11-10',listing:'2026-11-17'},
  {name:'에이엘로봇',market:'코스닥',broker:'대신증권',start:'2026-11-06',end:'2026-11-09',price:'15,700~17,600원',refund:'2026-11-11',listing:'2026-11-20'},
  {name:'하나에어로다이내믹스',market:'코스닥',broker:'IBK투자증권',start:'2026-11-10',end:'2026-11-11',price:'4,700~5,700원',refund:'2026-11-13',listing:'2026-11-25'},
  {name:'씨앤엠',market:'코스닥',broker:'한국투자증권',start:'2026-11-12',end:'2026-11-13',price:'10,000~13,000원',refund:'2026-11-17',listing:'2026-11-26'},
  {name:'제이앤티지',market:'코스닥',broker:'대신, NH투자',start:'2026-11-12',end:'2026-11-13',price:'26,400~31,900원',refund:'2026-11-17',listing:'2026-11-27'},
  {name:'엠비디',market:'코스닥',broker:'하나증권',start:'2026-11-12',end:'2026-11-13',price:'9,600~11,700원',refund:'2026-11-17',listing:'2026-11-26'},
  {name:'에스에프씨',market:'코스피',broker:'미래, 한투, 삼성',start:'2026-11-18',end:'2026-11-19',price:'31,600~36,100원',refund:'2026-11-23',listing:'2026-11-27'},
  {name:'유캐스트',market:'코스닥',broker:'유진, 신영증권',start:'2026-11-18',end:'2026-11-19',price:'19,000~23,000원',refund:'2026-11-23',listing:'2026-11-27'},
  {name:'아델',market:'코스닥',broker:'삼성, 미래에셋',start:'2026-11-23',end:'2026-11-24',price:'18,000~25,000원',refund:'2026-11-26',listing:'2026-12-03'},
  {name:'제논',market:'코스닥',broker:'삼성증권',start:'2026-11-24',end:'2026-11-25',price:'9,700~12,200원',refund:'2026-11-27',listing:'2026-12-04'},
  {name:'케이엠에프',market:'코스닥',broker:'IBK투자증권',start:'2026-11-24',end:'2026-11-25',price:'15,000~17,800원',refund:'2026-11-27',listing:'2026-12-04'},
  {name:'에이엔에이치스트럭쳐',market:'코스닥',broker:'NH투자증권',start:'2026-11-27',end:'2026-11-30',price:'11,200~13,600원',refund:'2026-12-02',listing:'2026-12-08'}
];
var IPO_FILTER_KEY='gaegyebu_ipo_my_only';
var MY_BROKERS=['삼성','한국투자','NH','나무','미래에셋'];

function isMyBroker(broker){
  return MY_BROKERS.some(function(b){return (broker||'').indexOf(b)!==-1;});
}
function setIpoMyOnly(on){
  try{localStorage.setItem(IPO_FILTER_KEY,on?'1':'0');}catch(e){}
  renderIpo();
}
function getIpoItems(d){
  if(d&&d.ipo&&Array.isArray(d.ipo.items)&&d.ipo.items.length)return d.ipo.items;
  return DEFAULT_IPO_ITEMS;
}
function setIpoFilter(b){/* 호환성 유지용 빈 함수 */}

function renderIpo(){
  var el=document.getElementById('d-ipo');if(!el)return;
  var d=withFreshNews(renderIpo);
  var allItems=getIpoItems(d);
  var today=localToday();
  var myOnly=(localStorage.getItem(IPO_FILTER_KEY)==='1');
  var items=myOnly?allItems.filter(function(i){return isMyBroker(i.broker);}):allItems;
  var myCount=allItems.filter(function(i){return isMyBroker(i.broker);}).length;

  var h='<div class="card">'
    +'<div class="card-title" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px">'
    +'<span>🗓 11월 공모주 청약 목록 <span class="sub">· '+(myOnly?'내 증권사 '+items.length+'개':'전체 '+items.length+'개')+'</span></span>'
    +'<div style="display:flex;gap:4px">'
    +'<button class="btn bsm" style="font-size:11px;padding:3px 8px;border-radius:6px;'+(myOnly?'background:var(--sf2);color:var(--mu)':'background:var(--bl);color:#fff;font-weight:700')+'" onclick="setIpoMyOnly(false)">전체('+allItems.length+')</button>'
    +'<button class="btn bsm" style="font-size:11px;padding:3px 8px;border-radius:6px;'+(myOnly?'background:var(--gn);color:#fff;font-weight:700':'background:var(--sf2);color:var(--mu)')+'" onclick="setIpoMyOnly(true)">⭐ 내 증권사만('+myCount+')</button>'
    +'</div></div>'
    +'<div class="ipo-list-wrap">';

  items.forEach(function(it){
    var isAct=(today>=it.start&&today<=it.end);
    var isSoon=(today<it.start);
    var stBadge=isAct?'<span class="ipo-tag act">● 오늘 청약</span>':(isSoon?'<span class="ipo-tag soon">청약 예정</span>':'<span class="ipo-tag end">종료</span>');
    var isMine=isMyBroker(it.broker);
    var mineBadge=isMine?'<span style="font-size:12px;padding:1px 5px;border-radius:4px;background:#fef3c7;color:#92400e;font-weight:700;margin-left:4px">⭐ 내 증권사</span>':'';
    var cardBorderCls=isAct?' ipo-card-act':(isSoon?' ipo-card-soon':'');

    h+='<div class="ipo-card'+cardBorderCls+'">'
      +'<div class="ipo-card-top">'
      +'<span class="ipo-card-nm">'+escCatHtml(it.name)+' <span class="ipo-mkt">'+escCatHtml(it.market)+'</span>'+mineBadge+'</span>'
      +stBadge
      +'</div>'
      +'<div class="ipo-card-grid">'
      +'<div class="ipo-cg-item"><span class="ipo-cg-lbl">주관 증권사</span><span class="ipo-cg-val hl-bl">'+escCatHtml(it.broker)+'</span></div>'
      +'<div class="ipo-cg-item"><span class="ipo-cg-lbl">확정 공모가</span><span class="ipo-cg-val">'+escCatHtml(it.price)+'</span></div>'
      +'<div class="ipo-cg-item"><span class="ipo-cg-lbl">청약 기간</span><span class="ipo-cg-val hl-dt">'+it.start.slice(5)+' ~ '+it.end.slice(5)+'</span></div>'
      +'<div class="ipo-cg-item"><span class="ipo-cg-lbl">상장일(발행일)</span><span class="ipo-cg-val">'+it.listing.slice(5)+' <small>(환불 '+it.refund.slice(5)+')</small></span></div>'
      +'</div>'
      +'</div>';
  });

  h+='</div></div>';
  el.innerHTML=h;
}
function renderStock(){
  scheduleChartPrune();
  restoreStkSub(); // 탭 이동 시 .nb 의 on 표시가 지워지므로 서브탭 표시를 다시 맞춤
  try{renderTossCard();}catch(e){console.error('[가계부] 토스증권 카드 오류',e);}
  var el=document.getElementById('d-stk');
  if(!el)return;
  var db=loadDB();
  var assets=db.assets||{};
  var allAM=Object.keys(assets).sort().filter(function(m){return m<=curYM;});
  if(!allAM.length){el.innerHTML='<div class="em">자산 데이터가 없어요</div>';return;}

  var latestYM=allAM[allAM.length-1];
  var latestAm=assets[latestYM]||{};
  var stockVal=Number(latestAm['주식계좌'])||0;
  var debt=AI.filter(function(a){return a.d;}).reduce(function(s,a){return s+(Number(latestAm[a.n])||0);},0);

  // 월별 주식계좌 변화
  var stockHist=allAM.map(function(ym){
    return {ym:ym, val:Number(assets[ym]['주식계좌'])||0};
  }).filter(function(x){return x.val>0;});

  // 월별 투자수입(실현수익) - 투자수입은 더하고, 투자손실은 빼서 순손익으로 계산
  var txs=db.txs||[];
  var investByMonth={};
  txs.filter(function(t){return t.type==='수입'&&t.sub==='투자수입';}).forEach(function(t){
    var ym=(t.date||'').slice(0,7);
    if(!ym||ym>curYM)return;
    investByMonth[ym]=(investByMonth[ym]||0)+(Number(t.amount)||0);
  });
  txs.filter(function(t){return t.type==='지출'&&t.mid==='금융지출'&&t.sub==='투자손실';}).forEach(function(t){
    var ym=(t.date||'').slice(0,7);
    if(!ym||ym>curYM)return;
    investByMonth[ym]=(investByMonth[ym]||0)-(Number(t.amount)||0);
  });
  var investMonths=Object.keys(investByMonth).sort();
  var totalRealized=Object.values(investByMonth).reduce(function(s,v){return s+v;},0);

  // 주식 순자산/부채 투입 비율
  // 가정: 주식계좌 자금 중 마통(부채)으로 투입된 비율 = min(debt, stockVal)/stockVal
  var debtInStock=Math.min(debt, stockVal);
  var equityInStock=Math.max(stockVal-debtInStock,0);
  var leverageRatio=stockVal>0?Math.round(debtInStock/stockVal*100):0;

  // 전월 대비 변화
  var prevVal=stockHist.length>1?stockHist[stockHist.length-2].val:stockVal;
  var momChange=stockVal-prevVal;
  var momPct=prevVal>0?((momChange/prevVal)*100).toFixed(1):'0';

  // 최초~현재 누적 성장

  var html='';

  var peakVal=stockHist.reduce(function(m,x){return x.val>m?x.val:m;},0);
  html+=buildStockInsightHtml(stockHist,latestYM,stockVal,latestAm);
  // KPI 카드 5개
  html+='<div class="stk-kpi-row">';
  function kpi(label,val,color,sub){
    return '<div style="background:var(--sf);border:1px solid var(--bd);border-radius:var(--r);padding:10px 12px;position:relative;overflow:hidden">'
      +'<div style="font-size:11px;color:var(--mu);margin-bottom:3px">'+label+'</div>'
      +'<div style="font-size:16px;font-weight:900;color:'+color+'">'+val+'</div>'
      +(sub?'<div style="font-size:11px;color:var(--mu);margin-top:2px">'+sub+'</div>':'')
      +'<div style="position:absolute;bottom:0;left:0;right:0;height:2px;background:'+color+'"></div></div>';
  }
  html+=kpi('주식계좌 평가금액', ff(stockVal), 'var(--gn)', latestYM+' 기준');
  html+=kpi('전월대비', (momChange>=0?'+':'')+ff(momChange), momChange>=0?'var(--gn)':'var(--rd)', momPct+'%');
  html+=kpi('순자산 투입', ff(equityInStock), 'var(--pu)', stockVal>0?Math.round(equityInStock/stockVal*100)+'%':'0%');
  html+=kpi('부채(빌린돈) 투입', ff(debtInStock), 'var(--rd)', leverageRatio+'% 레버리지');
  html+=kpi('실현수익 총액', ff(totalRealized), 'var(--yw)', investMonths.length+'개월 누적');
  html+='</div>';
  html+='<div class="stk-note">※ "부채(빌린돈) 투입"은 총부채(마통·대출 등)가 모두 주식계좌에 들어갔다고 가정한 추정치예요.</div>';

  // 원금 대비 손익률
  var principal=getStockPrincipal(latestYM);
  var stockPL=stockVal-principal;
  var stockPLPct=principal>0?((stockPL/principal)*100).toFixed(1):null;
  var plColor=stockPL>=0?'var(--gn)':'var(--rd)';
  html+='<div class="card mb12"><div class="card-title">💰 원금 대비 손익 <span class="sub">· '+latestYM+' 기준 · 실제로 넣은 돈 기준 손익률</span></div>'
    +'<div class="g3">'
    +'<div class="kpi"><div class="kl">내가 넣은 원금(직접입력)</div><input type="number" value="'+(principal||'')+'" placeholder="예: 50000000" onblur="onStockPrincipalChange(this,\''+latestYM+'\')" style="width:100%;background:var(--sf2);border:1px solid var(--bd2);color:var(--tx);padding:6px 8px;border-radius:var(--rs);font-size:14px;font-weight:700;font-family:inherit;margin-top:2px"><div class="kb" style="background:var(--mu2)"></div></div>'
    +'<div class="kpi"><div class="kl">현재 평가금액</div><div class="kv" style="font-size:16px">'+f(stockVal)+'</div><div class="kb" style="background:var(--mu2)"></div></div>'
    +'<div class="kpi"><div class="kl">손익 / 수익률</div><div class="kv" style="font-size:16px;color:'+(principal>0?plColor:'var(--mu)')+'">'+(principal>0?((stockPL>=0?'+':'')+f(stockPL)+' ('+(stockPL>=0?'+':'')+stockPLPct+'%)'):'원금을 입력해주세요')+'</div><div class="kb" style="background:'+(principal>0?plColor:'var(--mu2)')+'"></div></div>'
    +'</div></div>';

  // 차트 영역 - 2단
  var cid1='stkGrowth_'+Date.now();
  var cid2='stkRealized_'+Date.now();
  var cid3='stkLevPie_'+Date.now();

  html+='<div class="stock-2col-grid">';

  // 주식 성장 곡선
  html+='<div class="card"><div class="card-title">📈 주식계좌 성장 곡선 <span class="sub">· 점선 = 고점 '+f(peakVal)+'</span></div>';
  html+='<div style="position:relative;height:240px;width:100%;max-height:240px;overflow:hidden"><canvas id="'+cid1+'"></canvas></div></div>';

  // 순자산/부채 투입 비율 도넛
  html+='<div class="card"><div class="card-title">⚖️ 자금 구성</div>';
  html+='<div class="stock-fund-row">';
  html+='<div class="stock-fund-donut">';
  html+='<canvas id="'+cid3+'" width="140" height="140"></canvas>';
  html+='<div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);text-align:center;pointer-events:none">';
  html+='<div style="font-size:11px;color:var(--mu)">레버리지</div><div style="font-size:16px;font-weight:900;color:'+(leverageRatio>50?'var(--rd)':'var(--gn)')+'">'+leverageRatio+'%</div></div></div>';
  html+='<div style="flex:1;min-width:0;width:100%">';
  html+='<div style="display:flex;align-items:center;gap:6px;margin-bottom:8px">';
  html+='<div style="width:10px;height:10px;border-radius:2px;background:#553c9a"></div>';
  html+='<span style="font-size:12px;font-weight:700;flex:1">내 자본</span>';
  html+='<span style="font-size:12px;font-weight:700;color:var(--pu)">'+ff(equityInStock)+'</span></div>';
  html+='<div style="display:flex;align-items:center;gap:6px">';
  html+='<div style="width:10px;height:10px;border-radius:2px;background:#c53030"></div>';
  html+='<span style="font-size:12px;font-weight:700;flex:1">빌린 돈(부채)</span>';
  html+='<span style="font-size:12px;font-weight:700;color:var(--rd)">'+ff(debtInStock)+'</span></div>';
  var debtBreakdown=AI.filter(function(a){return a.d&&(Number(latestAm[a.n])||0)>0;});
  if(debtBreakdown.length){
    html+='<div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--bd)">';
    debtBreakdown.forEach(function(a){
      html+='<div style="display:flex;justify-content:space-between;font-size:11px;color:var(--mu);padding:2px 0">'
        +'<span>'+a.emoji+' '+a.n+'</span><span style="font-weight:700;color:var(--rd)">'+ff(Number(latestAm[a.n])||0)+'</span></div>';
    });
    html+='</div>';
  }
  if(leverageRatio>50){
    html+='<div class="al' +' '+'rd mt8" style="font-size:11px;padding:8px">⚠️ 빌린 돈 비중이 자본보다 높아요. 하락 시 리스크가 커요.</div>';
  }
  html+='</div></div></div>';

  html+='</div>'; // 2단 그리드 끝

  // 월간 실현수익 바 차트
  html+='<div class="card mb12"><div class="card-title">💰 월간 실현수익(투자수입) 현황</div>';
  html+='<div style="position:relative;height:220px;width:100%"><canvas id="'+cid2+'"></canvas></div></div>';

  // 월별 상세 테이블
  html+='<div class="card"><div class="card-title">📋 월별 주식계좌 변화 내역</div>';
  html+='<div class="ovx"><table class="tbl"><thead><tr>';
  html+='<th>월</th><th class="tr">원금</th><th class="tr">평가금액</th><th class="tr">전월대비</th><th class="tr" title="원금이 늘어난 만큼(직접 입력한 원금 변화)">입금</th><th class="tr" title="전월대비 변화 − 입금">시장 손익</th><th class="tr">원금대비 손익</th><th class="tr">실현수익</th>';
  html+='</tr></thead><tbody>';
  stockHist.slice().reverse().forEach(function(x,idx){
    var realIdx=stockHist.length-1-idx;
    var prev=realIdx>0?stockHist[realIdx-1].val:x.val;
    var chg=x.val-prev;
    var chgColor=chg>=0?'var(--gn)':'var(--rd)';
    var realized=investByMonth[x.ym]||0;
    var hasRealized=Object.prototype.hasOwnProperty.call(investByMonth,x.ym);
    var realizedColor=realized>=0?'var(--gn)':'var(--rd)';
    var pr=getStockPrincipal(x.ym);
    var prPL=pr>0?x.val-pr:null;
    var prPct=pr>0?((prPL/pr)*100).toFixed(1):null;
    var prColor=prPL!==null&&prPL>=0?'var(--gn)':'var(--rd)';
    // 입금 = 원금이 늘어난 만큼, 시장 손익 = 전월대비 변화 − 입금 (원금을 안 바꾼 달은 입금 0으로 본다)
    var prevPr=realIdx>0?getStockPrincipal(stockHist[realIdx-1].ym):0;
    var dep=(realIdx>0&&pr>0&&prevPr>0)?pr-prevPr:null;
    var mktPL=dep!==null?chg-dep:null;
    html+='<tr>'
      +'<td style="font-size:12px">'+x.ym.replace('-','년 ')+'월</td>'
      +'<td class="tr" style="font-size:12px;color:var(--mu2)">'+(pr>0?ff(pr):'-')+'</td>'
      +'<td class="tr fw" style="font-size:12px">'+ff(x.val)+'</td>'
      +'<td class="tr" style="font-size:12px;color:'+chgColor+'">'+(chg>=0?'+':'')+ff(chg)+'</td>'
      +'<td class="tr" style="font-size:12px;color:var(--mu2)">'+(dep!==null?((dep>=0?'+':'')+ff(dep)):'-')+'</td>'
      +'<td class="tr" style="font-size:12px;font-weight:700;color:'+(mktPL===null?'var(--mu)':mktPL>=0?'var(--gn)':'var(--rd)')+'">'+(mktPL!==null?((mktPL>=0?'+':'')+ff(mktPL)):'-')+'</td>'
      +'<td class="tr" style="font-size:12px;color:'+(pr>0?prColor:'var(--mu)')+'">'+(pr>0?((prPL>=0?'+':'')+ff(prPL)+' ('+(prPL>=0?'+':'')+prPct+'%)'):'-')+'</td>'
      +'<td class="tr" style="font-size:12px;color:'+(hasRealized?realizedColor:'var(--mu)')+'">'+(hasRealized?((realized>=0?'+':'')+ff(realized)):'-')+'</td>'
      +'</tr>';
  });
  html+='</tbody></table></div></div>';

  el.innerHTML=html;
  renderRealPLCard(); // 자산 탭에 있던 '실질 자산 손익'은 주식 성과 분석이라 주식 탭으로 옮겼다

  // 차트 그리기
  setTimeout(function(){
    var c1=document.getElementById(cid1);
    if(c1&&typeof Chart!=='undefined'){
      var myMoneySeries=stockHist.map(function(x){
        var p=getStockPrincipal(x.ym);
        if(!p)return null;
        var amX=assets[x.ym]||{};
        var debtAtYm=AI.filter(function(a){return a.d;}).reduce(function(s,a){return s+(Number(amX[a.n])||0);},0);
        return Math.max(p-debtAtYm,0);
      });
      var principalTotalSeries=stockHist.map(function(x){return getStockPrincipal(x.ym)||null;});
      var hasPrincipalData=principalTotalSeries.some(function(v){return v!==null;});
      new Chart(c1,{type:'line',data:{
        labels:stockHist.map(function(x){return x.ym.slice(5)+'월';}),
        datasets:(hasPrincipalData?[
          {label:'원금 - 내 돈',data:myMoneySeries,
          borderColor:'#276749',backgroundColor:'rgba(39,103,73,.22)',fill:'origin',tension:.3,pointRadius:0,spanGaps:true,order:3},
          {label:'원금 - 빌린 돈(레버리지)',data:principalTotalSeries,
          borderColor:'#c53030',backgroundColor:'rgba(197,48,48,.18)',fill:'-1',tension:.3,pointRadius:0,spanGaps:true,order:2}
        ]:[]).concat([
          {label:'평가금액',data:stockHist.map(function(x){return x.val;}),
          borderColor:'#553c9a',backgroundColor:'rgba(85,60,154,0)',fill:false,borderWidth:2.5,tension:.3,pointRadius:3,order:1},
          {label:'고점',data:stockHist.map(function(){return peakVal;}),borderColor:'#d69e2e',borderDash:[6,4],borderWidth:1.5,pointRadius:0,fill:false,order:0}
        ])
      },options:{responsive:true,maintainAspectRatio:false,
        plugins:{legend:{display:true,position:'top',labels:{boxWidth:10,font:{size:11}}}},
        scales:{y:{ticks:{color:'#4a6fa5',callback:function(v){return f(v);}},grid:{color:'rgba(0,0,0,.06)'}},
                x:{ticks:{color:'#4a6fa5'},grid:{display:false}}}}});
    }
    var c2=document.getElementById(cid2);
    if(c2&&typeof Chart!=='undefined'){
      var zeroLinePlugin={
        id:'zeroLine_'+cid2,
        afterDraw:function(chart){
          var yScale=chart.scales.y;if(!yScale)return;
          var yZero=yScale.getPixelForValue(0);
          var ctx=chart.ctx;var area=chart.chartArea;
          ctx.save();
          ctx.strokeStyle='#4a6fa5';ctx.lineWidth=1.5;ctx.setLineDash([]);
          ctx.beginPath();ctx.moveTo(area.left,yZero);ctx.lineTo(area.right,yZero);ctx.stroke();
          ctx.restore();
        }
      };
      new Chart(c2,{type:'bar',data:{
        labels:investMonths.map(function(m){return m.slice(5)+'월';}),
        datasets:[{label:'실현수익',data:investMonths.map(function(m){return investByMonth[m];}),
          backgroundColor:investMonths.map(function(m){return investByMonth[m]>=0?'#276749':'#c53030';}),
          borderRadius:4}]
      },options:{responsive:true,maintainAspectRatio:false,
        plugins:{legend:{display:false}},
        scales:{y:{ticks:{color:'#4a6fa5',callback:function(v){return f(v);}},grid:{color:'rgba(0,0,0,.06)'}},
                x:{ticks:{color:'#4a6fa5'},grid:{display:false}}}},
        plugins:[zeroLinePlugin]});
    }
    var c3=document.getElementById(cid3);
    if(c3&&typeof Chart!=='undefined'){
      new Chart(c3,{type:'doughnut',data:{
        labels:['내 자본','빌린 돈(부채)'],
        datasets:[{data:[equityInStock,debtInStock],
          backgroundColor:['#553c9a','#c53030'],borderWidth:2,borderColor:'#ffffff',hoverOffset:6}]
      },options:{responsive:false,cutout:'70%',plugins:{legend:{display:false}}}});
    }
  },150);
}


function renderInpDash(){
  var ym=gYM();
  var sm=getMonthSummary(ym);
  var db=loadDB();
  var ns=sm.income-sm.expense;
  var sr=sm.income>0?((ns/sm.income)*100).toFixed(1):'0';

  // 예산 사용 현황 계산: 예산 탭과 같은 "실제 적용 예산"(예산 템플릿 + 월별 수정 + 자동 채움)을 쓴다.
  // (예전엔 그 달에 직접 입력한 값만 더해서, 같은 달인데 예산 탭은 20%인데 여기선 259%처럼 서로 다른 숫자가 나왔다)
  var totalBudget=getEffectiveBudget(ym,'지출').total;
  var budPct=totalBudget>0?Math.min(Math.round(sm.expense/totalBudget*100),999):0;
  var budColor=budPct>100?'var(--rd)':budPct>80?'var(--yw)':'var(--gn)';

  // 카테고리별 지출 top5
  var expTop=Object.entries(sm.byMid||{})
    .filter(function(e){return e[1]>0;})
    .sort(function(a,b){return b[1]-a[1];})
    .slice(0,5);
  var maxExp=expTop.length?expTop[0][1]:1;

  var el=document.getElementById('inp-dash');
  if(!el)return;
  el.innerHTML='';

  // KPI 행
  var kpiWrap=document.createElement('div');
  kpiWrap.className='inp-kpi-row';

  function mkK(label,val,color,sub2){
    var d=document.createElement('div');
    d.style.cssText='background:var(--sf);border:1px solid var(--bd);border-radius:var(--r);padding:10px 12px;position:relative;overflow:hidden';
    d.innerHTML='<div style="font-size:11px;color:var(--mu);margin-bottom:3px">'+label+'</div>'
      +'<div style="font-size:16px;font-weight:900;color:'+color+'">'+((typeof val==='string'&&isNaN(Number(val.replace('%',''))))||typeof val==='string'&&val.includes('%')?val:f(val))+'</div>'
      +(sub2?'<div style="font-size:11px;color:var(--mu);margin-top:2px">'+sub2+'</div>':'')
      +'<div style="position:absolute;bottom:0;left:0;right:0;height:2px;background:'+color+'"></div>';
    return d;
  }
  kpiWrap.appendChild(mkK('이달 수입',sm.income,'var(--gn)',ym.replace('-','년 ')+'월'));
  kpiWrap.appendChild(mkK('이달 지출',sm.expense,'var(--rd)',sm.income>0?'수입의 '+(sm.income>0?Math.round(sm.expense/sm.income*100):0)+'%':''));
  kpiWrap.appendChild(mkK('순저축',ns,ns>=0?'var(--bl)':'var(--rd)','수입-지출'));
  kpiWrap.appendChild(mkK('저축률',sr+'%','var(--yw)',''));
  // 예산 사용률
  var bd=document.createElement('div');
  bd.style.cssText='background:var(--sf);border:1px solid var(--bd);border-radius:var(--r);padding:10px 12px;position:relative;overflow:hidden';
  bd.innerHTML='<div style="font-size:11px;color:var(--mu);margin-bottom:3px">예산 사용률</div>'
    +'<div style="font-size:16px;font-weight:900;color:'+budColor+'">'+(totalBudget?budPct+'%':'미설정')+'</div>'
    +(totalBudget?'<div style="font-size:11px;color:var(--mu);margin-top:2px">'+ff(sm.expense)+' / '+ff(totalBudget)+'</div>':'<div style="font-size:11px;color:var(--mu);margin-top:2px">예산탭에서 설정하세요</div>')
    +'<div style="position:absolute;bottom:0;left:0;right:0;height:2px;background:'+budColor+'"></div>';
  kpiWrap.appendChild(bd);
  el.appendChild(kpiWrap);

  // 하단: 지출 top5 바 + 소비/낭비/투자
  var bottomWrap=document.createElement('div');
  bottomWrap.style.cssText='display:grid;grid-template-columns:1fr 1fr;gap:8px';

  // 지출 top5
  var topCard=document.createElement('div');
  topCard.style.cssText='background:var(--sf);border:1px solid var(--bd);border-radius:var(--r);padding:12px 14px';
  var topTitle=document.createElement('div');
  topTitle.style.cssText='font-size:11px;font-weight:700;color:var(--mu2);text-transform:uppercase;letter-spacing:.05em;margin-bottom:10px';
  topTitle.textContent='🏆 이달 지출 TOP5';
  topCard.appendChild(topTitle);
  if(expTop.length){
    var expTxsAll=getTxs(ym).filter(function(t){return t.type==='지출'&&!isInvestLossTx(t);});
    expTop.forEach(function(e,ti){
      var name=e[0],amt=e[1];
      var pct2=Math.round(amt/maxExp*100);
      var color=MC[name]||'var(--bl)';
      var rowId='inpdash-top5-'+ti;
      var row=document.createElement('div');
      row.style.cssText='margin-bottom:7px;cursor:pointer';
      row.innerHTML='<div style="display:flex;align-items:center;gap:8px">'
        +'<span style="font-size:11px;color:var(--tx);min-width:70px">'+(CE[name]||'')+' '+name+'</span>'
        +'<div style="flex:1;height:5px;background:var(--sf3);border-radius:3px;overflow:hidden">'
        +'<div style="width:'+pct2+'%;height:100%;background:'+color+';border-radius:3px"></div></div>'
        +'<span style="font-size:11px;font-weight:700;color:var(--mu2);min-width:50px;text-align:right">'+f(amt)+'</span>'
        +'</div>'
        +'<div id="'+rowId+'" style="display:none;margin-top:4px">'+renderSubBreakdownRows(getSubBreakdown(expTxsAll,name),20)+'</div>';
      row.onclick=function(){toggleCatSub(rowId);};
      topCard.appendChild(row);
    });
  }else{
    topCard.innerHTML+='<div style="text-align:center;padding:10px;color:var(--mu);font-size:12px">지출 없음</div>';
  }
  bottomWrap.appendChild(topCard);

  // 소비/낭비/투자 + 고정/변동
  var evalCard=document.createElement('div');
  evalCard.style.cssText='background:var(--sf);border:1px solid var(--bd);border-radius:var(--r);padding:12px 14px';
  var evalTitle=document.createElement('div');
  evalTitle.style.cssText='font-size:11px;font-weight:700;color:var(--mu2);text-transform:uppercase;letter-spacing:.05em;margin-bottom:10px';
  evalTitle.textContent='📊 지출 성격 분석';
  evalCard.appendChild(evalTitle);

  var txs=getTxs(ym);
  var evalMap={소비:0,낭비:0,투자:0,저축:0};
  var fixAmt=0,varAmt=0;
  txs.filter(function(t){return t.type==='지출';}).forEach(function(t){
    var a=Number(t.amount)||0;
    if(evalMap[t.eval]!==undefined)evalMap[t.eval]+=a;
    // 투자손실은 "투자" 성격 분석에는 남기되(자금 흐름 파악용), 고정/변동 비중 계산에서는 뺀다.
    // (이걸 안 뺐을 때, 투자손실 거래 하나가 실수로 fixed=true로 잘못 표시돼서 "고정지출" 비중이 크게 왜곡된 적이 있었음)
    if(!isInvestLossTx(t)){if(isFixed(t))fixAmt+=a;else varAmt+=a;}
  });
  txs.filter(function(t){return t.type==='저축';}).forEach(function(t){
    var a=Number(t.amount)||0;
    if(evalMap[t.eval]!==undefined)evalMap[t.eval]+=a;
  });
  // 퍼센트 계산 기준(totalE)은 sm.expense(투자손실 제외된 "진짜 지출") 기준이라,
  // "투자" 항목처럼 투자손실이 섞여 분자가 더 큰 경우엔 100%를 넘을 수 있다 — 의도된 동작(자금흐름 전체를 보여주기 위함).
  var totalE=sm.expense||1;

  [{k:'소비',c:'var(--mu2)'},{k:'낭비',c:'var(--rd)'},{k:'투자',c:'var(--pu)'},{k:'저축',c:'var(--bl)'}].forEach(function(x,xi){
    if(!evalMap[x.k])return;
    var v=evalMap[x.k]||0;var p=Math.round(v/totalE*100);
    var rowId='inpdash-eval-'+xi;
    var evalTxs=txs.filter(function(t){return(t.type==='지출'||t.type==='저축')&&t.eval===x.k;});
    var breakdown=getSubBreakdownByMid(evalTxs);
    var row=document.createElement('div');
    row.style.cssText='margin-bottom:6px;cursor:pointer';
    row.innerHTML='<div style="display:flex;align-items:center;gap:8px">'
      +'<span style="font-size:11px;font-weight:700;color:'+x.c+';min-width:28px">'+x.k+'</span>'
      +'<div style="flex:1;height:5px;background:var(--sf3);border-radius:3px;overflow:hidden">'
      +'<div style="width:'+p+'%;height:100%;background:'+x.c+';border-radius:3px"></div></div>'
      +'<span style="font-size:11px;color:'+x.c+';font-weight:700;min-width:30px">'+p+'%</span>'
      +'<span style="font-size:11px;color:var(--mu);min-width:45px;text-align:right">'+f(v)+'</span>'
      +'</div>'
      +'<div id="'+rowId+'" style="display:none;margin-top:4px">'+renderSubBreakdownRows(breakdown,20,CE)+'</div>';
    row.onclick=function(){toggleCatSub(rowId);};
    evalCard.appendChild(row);
  });
  // 구분선
  var div2=document.createElement('div');div2.style.cssText='border-top:1px solid var(--bd);margin:8px 0';evalCard.appendChild(div2);
  [{k:'고정',v:fixAmt,c:'var(--bl)',fixed:true},{k:'변동',v:varAmt,c:'var(--cy)',fixed:false}].forEach(function(x,xi){
    var p=Math.round(x.v/totalE*100);
    var rowId='inpdash-fixvar-'+xi;
    var fixVarTxs=txs.filter(function(t){return t.type==='지출'&&!isInvestLossTx(t)&&isFixed(t)===x.fixed;});
    var breakdown=getSubBreakdownByMid(fixVarTxs);
    var row=document.createElement('div');
    row.style.cssText='margin-bottom:4px;cursor:pointer';
    row.innerHTML='<div style="display:flex;align-items:center;gap:8px">'
      +'<span style="font-size:11px;font-weight:700;color:'+x.c+';min-width:28px">'+x.k+'</span>'
      +'<div style="flex:1;height:5px;background:var(--sf3);border-radius:3px;overflow:hidden">'
      +'<div style="width:'+p+'%;height:100%;background:'+x.c+';border-radius:3px"></div></div>'
      +'<span style="font-size:11px;color:'+x.c+';font-weight:700;min-width:30px">'+p+'%</span>'
      +'<span style="font-size:11px;color:var(--mu);min-width:45px;text-align:right">'+f(x.v)+'</span>'
      +'</div>'
      +'<div id="'+rowId+'" style="display:none;margin-top:4px">'+renderSubBreakdownRows(breakdown,20,CE)+'</div>';
    row.onclick=function(){toggleCatSub(rowId);};
    evalCard.appendChild(row);
  });
  bottomWrap.appendChild(evalCard);
  el.appendChild(bottomWrap);
}

function renderAssetComp(){
  var db=loadDB();
  var assets=db.assets||{};
  var allAM=Object.keys(assets).sort().filter(function(m){return m<=curYM;});
  if(!allAM.length)return'<div class="em">자산 데이터 없음</div>';
  var latestYM=allAM[allAM.length-1];
  var am=assets[latestYM]||{};
  var r=calcNW(am,latestYM);

  // 자산 항목 색상: AI(사용자가 추가/수정/삭제 가능한 자산항목) 기반으로 동적 생성
  var ASSET_PALETTE=['#2563eb','#3b82f6','#60a5fa','#7c3aed','#8b5cf6','#a78bfa','#c4b5fd','#059669','#10b981','#34d399','#d97706','#f59e0b','#fbbf24','#06b6d4','#22d3ee','#0e7490'];
  var DEBT_PALETTE=['#dc2626','#ef4444','#f87171','#fca5a5','#b91c1c'];
  var assetItems=AI.filter(function(a){return!a.d;}).map(function(a,i){
    return{name:a.n,color:ASSET_PALETTE[i%ASSET_PALETTE.length]};
  });
  var debtItems=AI.filter(function(a){return a.d;}).map(function(a){return a.n;});
  var debtColors=AI.filter(function(a){return a.d;}).map(function(a,i){return DEBT_PALETTE[i%DEBT_PALETTE.length];});

  var totalAsset=r.ta;
  var totalDebt=r.td;

  // 차트 데이터 (값 있는 것만)
  var chartData=assetItems.map(function(a){
    return{name:a.name,val:Number(am[a.name])||0,color:a.color};
  }).filter(function(x){return x.val>0;});

  var debtData=debtItems.map(function(n,i){
    return{name:n,val:Number(am[n])||0,color:debtColors[i]};
  }).filter(function(x){return x.val>0;});

  var cid1='ac1_'+Date.now();
  var cid2='ac2_'+Date.now();

  var wrap=document.createElement('div');
  var title=document.createElement('div');
  title.className='card-title';
  title.style.marginBottom='16px';
  title.innerHTML='🏦 자산 구성 현황 <span class="sub">'+latestYM+' 기준</span>';
  wrap.appendChild(title);

  var grid=document.createElement('div');
  grid.className='asset-comp-grid';

  // ── 왼쪽: 자산 구성 ─────────────────────────────────────
  var leftDiv=document.createElement('div');
  leftDiv.innerHTML='<div style="font-size:11px;font-weight:700;color:var(--mu2);text-transform:uppercase;letter-spacing:.05em;margin-bottom:14px">자산 구성</div>';

  var leftRow=document.createElement('div');
  leftRow.className='asset-comp-row';

  // 도넛
  var cw1=document.createElement('div');
  cw1.className='asset-comp-donut';
  var cv1=document.createElement('canvas');cv1.id=cid1;cv1.width=200;cv1.height=200;
  var cl1=document.createElement('div');
  cl1.style.cssText='position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);text-align:center;pointer-events:none';
  cl1.innerHTML='<div style="font-size:11px;color:var(--mu)">총 자산</div><div style="font-size:16px;font-weight:900;color:var(--bl)">'+f(totalAsset)+'</div>';
  cw1.appendChild(cv1);cw1.appendChild(cl1);
  leftRow.appendChild(cw1);

  // 세부 범례 (항목별)
  var leg1=document.createElement('div');
  leg1.style.cssText='flex:1;min-width:0;display:flex;flex-direction:column;gap:4px;justify-content:center';
  chartData.forEach(function(d){
    var pct=Math.round(d.val/totalAsset*100);
    if(!pct&&d.val<totalAsset*0.005)return; // 0.5% 미만 숨김
    var row=document.createElement('div');
    row.style.cssText='display:flex;align-items:center;gap:7px';
    row.innerHTML='<div style="width:9px;height:9px;border-radius:2px;background:'+d.color+';flex-shrink:0"></div>'
      +'<span style="font-size:11px;color:var(--mu2);flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+d.name+'</span>'
      +'<span style="font-size:11px;font-weight:700;color:var(--tx);min-width:26px;text-align:right">'+pct+'%</span>'
      +'<span style="font-size:11px;color:var(--mu);min-width:70px;text-align:right">'+ff(d.val)+'</span>';
    leg1.appendChild(row);
  });
  leftRow.appendChild(leg1);
  leftDiv.appendChild(leftRow);
  grid.appendChild(leftDiv);

  // ── 오른쪽: 순자산 vs 부채 ──────────────────────────────
  var rightDiv=document.createElement('div');
  rightDiv.innerHTML='<div style="font-size:11px;font-weight:700;color:var(--mu2);text-transform:uppercase;letter-spacing:.05em;margin-bottom:14px">순자산 VS 부채</div>';

  var rightRow=document.createElement('div');
  rightRow.className='asset-comp-row';

  var cw2=document.createElement('div');
  cw2.className='asset-comp-donut';
  var cv2=document.createElement('canvas');cv2.id=cid2;cv2.width=200;cv2.height=200;
  var cl2=document.createElement('div');
  cl2.style.cssText='position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);text-align:center;pointer-events:none';
  cl2.innerHTML='<div style="font-size:11px;color:var(--mu)">순자산</div><div style="font-size:16px;font-weight:900;color:'+(r.nw>=0?'var(--pu)':'var(--rd)')+'">'+f(r.nw)+'</div>';
  cw2.appendChild(cv2);cw2.appendChild(cl2);
  rightRow.appendChild(cw2);

  // 범례2
  var leg2=document.createElement('div');
  leg2.style.cssText='flex:1;min-width:0;display:flex;flex-direction:column;gap:6px;justify-content:center';

  // 순자산
  var nwPct=totalAsset>0?Math.round(r.nw/totalAsset*100):0;
  var nwRow=document.createElement('div');
  nwRow.style.cssText='display:flex;align-items:center;gap:7px;padding-bottom:8px;border-bottom:1px solid var(--bd);margin-bottom:4px';
  nwRow.innerHTML='<div style="width:9px;height:9px;border-radius:2px;background:#8b5cf6;flex-shrink:0"></div>'
    +'<span style="font-size:12px;font-weight:700;color:var(--tx);flex:1">순자산</span>'
    +'<span style="font-size:12px;font-weight:700;color:var(--pu);min-width:26px;text-align:right">'+nwPct+'%</span>'
    +'<span style="font-size:11px;color:var(--mu2);min-width:70px;text-align:right">'+ff(r.nw)+'</span>';
  leg2.appendChild(nwRow);

  // 부채 세부
  debtData.forEach(function(d){
    var dp=totalDebt>0?Math.round(d.val/totalDebt*100):0;
    var dPctOfTotal=totalAsset>0?Math.round(d.val/totalAsset*100):0;
    var row=document.createElement('div');
    row.style.cssText='display:flex;align-items:center;gap:7px';
    row.innerHTML='<div style="width:9px;height:9px;border-radius:2px;background:'+d.color+';flex-shrink:0"></div>'
      +'<span style="font-size:11px;color:var(--rd);flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+d.name+'</span>'
      +'<span style="font-size:11px;font-weight:700;color:var(--rd);min-width:26px;text-align:right">'+dPctOfTotal+'%</span>'
      +'<span style="font-size:11px;color:var(--mu2);min-width:70px;text-align:right">-'+ff(d.val)+'</span>';
    leg2.appendChild(row);
  });

  // 부채비율 바
  var dRatio=totalAsset>0?Math.round(totalDebt/totalAsset*100):0;
  var bColor=dRatio>50?'var(--rd)':dRatio>30?'var(--yw)':'var(--gn)';
  var dbar=document.createElement('div');
  dbar.style.cssText='margin-top:10px;padding-top:10px;border-top:1px solid var(--bd)';
  dbar.innerHTML='<div style="display:flex;justify-content:space-between;margin-bottom:5px">'
    +'<span style="font-size:11px;color:var(--mu)">부채 비율</span>'
    +'<span style="font-size:12px;font-weight:900;color:'+bColor+'">'+dRatio+'%</span></div>'
    +'<div style="height:7px;background:var(--sf3);border-radius:4px;overflow:hidden">'
    +'<div style="width:'+Math.min(dRatio,100)+'%;height:100%;background:'+bColor+';border-radius:4px"></div></div>';
  leg2.appendChild(dbar);
  rightRow.appendChild(leg2);
  rightDiv.appendChild(rightRow);
  grid.appendChild(rightDiv);
  wrap.appendChild(grid);

  // 차트
  setTimeout(function(){
    var c1=document.getElementById(cid1);
    var c2=document.getElementById(cid2);
    if(c1&&typeof Chart!=='undefined'){
      new Chart(c1,{type:'doughnut',data:{
        labels:chartData.map(function(d){return d.name;}),
        datasets:[{data:chartData.map(function(d){return d.val;}),
          backgroundColor:chartData.map(function(d){return d.color;}),
          borderWidth:2,borderColor:'#ffffff',hoverOffset:8}]
      },options:{responsive:false,cutout:'65%',plugins:{legend:{display:false},
        tooltip:{callbacks:{label:function(c){return c.label+': '+ff(c.raw)+' ('+Math.round(c.raw/totalAsset*100)+'%)';}}}}
      }});
    }
    if(c2&&typeof Chart!=='undefined'){
      var c2data=[{name:'순자산',val:Math.max(r.nw,0),color:'#8b5cf6'}].concat(debtData);
      new Chart(c2,{type:'doughnut',data:{
        labels:c2data.map(function(d){return d.name;}),
        datasets:[{data:c2data.map(function(d){return d.val;}),
          backgroundColor:c2data.map(function(d){return d.color;}),
          borderWidth:2,borderColor:'#ffffff',hoverOffset:8}]
      },options:{responsive:false,cutout:'65%',plugins:{legend:{display:false},
        tooltip:{callbacks:{label:function(c){return c.label+': '+ff(c.raw);}}}}}});
    }
  },200);

  return wrap.outerHTML;
}

function renderAnnual(months){
  // 이 표가 다시 그려질 때마다(월 변경, 페이지 재방문 등) 기존에 만들어둔 월별 추이 미니차트 인스턴스를
  // 전부 정리한다. 안 지우면 같은 id의 캔버스가 재사용되면서 Chart.js가 "Canvas is already in use" 에러를 낸다.
  if(window.__catMonthlyChartInstances){
    Object.keys(window.__catMonthlyChartInstances).forEach(function(k){
      try{window.__catMonthlyChartInstances[k].destroy();}catch(e){}
    });
  }
  window.__catMonthlyChartInstances={};
  window.__catMonthlyChartData={};
  // 연간 총 예산/목표: 하드코딩 숫자 대신, 해당 연도 각 달에 "실제로 적용된" 예산/목표(예산탭과 동일 로직)를 합산
  // (이렇게 해야 예산탭에서 값을 수정하면 여기도 항상 같이 바뀐다 — 전에는 지출만 이 방식이고 수입/저축은 하드코딩이라 서로 안 맞았음)
  //
  // 중요: "목표"는 그 해 1~12월 전체 기준이어야 하고, "실적"은 지금까지의 데이터만 반영해야 한다.
  // months가 특정 연도(예: 2026년 1~9월, 오늘까지)로 한정된 경우, 목표까지 9개월치만 더하면
  // "24만원 목표"가 "18만원 목표"처럼 실제보다 작게 나오는 문제가 있었다.
  // → months가 단일 연도에 속하면 그 해 1~12월 전체를 goalMonths로 써서 목표를 계산하고,
  //   "전체" 기간처럼 여러 해에 걸치는 경우엔 기존처럼 months 그대로를 goalMonths로 쓴다.
  var goalMonths=months;
  if(months.length){
    var firstYear=months[0].slice(0,4);
    var lastYear=months[months.length-1].slice(0,4);
    if(firstYear===lastYear){
      goalMonths=[];
      for(var mi=1;mi<=12;mi++)goalMonths.push(firstYear+'-'+String(mi).padStart(2,'0'));
    }
  }
  var ANNUAL_BUDGET_TOTAL=0;
  var ANNUAL_BUDGET_BY_MID={};
  var ANNUAL_BUDGET_BY_SUB={}; // 'mid|sub' -> 연간 누적 예산 (카테고리 클릭 시 펼쳐지는 소분류별 예산 대비 실적 표시에 사용)
  var incGoalBySub={},savGoalBySub={};
  goalMonths.forEach(function(monthYm){
    var eb=getEffectiveBudget(monthYm,'지출');
    ANNUAL_BUDGET_TOTAL+=eb.total;
    Object.keys(eb.byMid).forEach(function(m){ANNUAL_BUDGET_BY_MID[m]=(ANNUAL_BUDGET_BY_MID[m]||0)+eb.byMid[m];});
    Object.keys(eb.bySub).forEach(function(key){ANNUAL_BUDGET_BY_SUB[key]=(ANNUAL_BUDGET_BY_SUB[key]||0)+eb.bySub[key];});
    var ebInc=getEffectiveBudget(monthYm,'수입');
    Object.keys(ebInc.bySub).forEach(function(key){
      var sub=key.split('|')[1];
      incGoalBySub[sub]=(incGoalBySub[sub]||0)+ebInc.bySub[key];
    });
    var ebSav=getEffectiveBudget(monthYm,'저축');
    Object.keys(ebSav.bySub).forEach(function(key){
      var sub=key.split('|')[1];
      savGoalBySub[sub]=(savGoalBySub[sub]||0)+ebSav.bySub[key];
    });
  });
  var db=loadDB();
  var allTxs=(db.txs||[]).filter(function(t){return months.indexOf(t.date.slice(0,7))>=0;});

  // 수입별 현황
  var incMap={};
  allTxs.filter(isIncomeLike).forEach(function(t){
    var k=incomeSubOf(t);incMap[k]=(incMap[k]||0)+incomeAmt(t);
  });
  var totalInc=Object.values(incMap).reduce(function(s,v){return s+v;},0);
  var totalIncGoal=Object.values(incGoalBySub).reduce(function(s,v){return s+v;},0);

  // 저축별 현황
  var savMap={};
  allTxs.filter(function(t){return t.type==='저축';}).forEach(function(t){
    savMap[t.sub]=(savMap[t.sub]||0)+(Number(t.amount)||0);
  });
  var totalSav=Object.values(savMap).reduce(function(s,v){return s+v;},0);
  var totalSavGoal=Object.values(savGoalBySub).reduce(function(s,v){return s+v;},0);

  // 지출별 현황 (투자손실은 실제 생활비 실적이 아니므로 제외)
  var expMap={};
  allTxs.filter(function(t){return t.type==='지출'&&!isInvestLossTx(t);}).forEach(function(t){
    expMap[t.mid]=(expMap[t.mid]||0)+(Number(t.amount)||0);
  });
  var totalExp=Object.values(expMap).reduce(function(s,v){return s+v;},0);
  var expRanked=Object.keys(expMap).map(function(k){return{name:k,amt:expMap[k]};})
    .filter(function(x){return x.amt>0;})
    .sort(function(a,b){return b.amt-a.amt;});

  // 소비/낭비/투자/저축 (투자손실은 여기 "투자" 항목엔 그대로 남겨서 자금흐름 파악용으로 유지)
  var evalMap={소비:0,낭비:0,투자:0,저축:0};
  allTxs.filter(function(t){return t.type==='지출'||t.type==='저축';}).forEach(function(t){
    if(evalMap[t.eval]!==undefined)evalMap[t.eval]+=(Number(t.amount)||0);
  });
  // 고정/변동 (투자손실 제외)
  var fixExp=0,varExp=0;
  allTxs.filter(function(t){return t.type==='지출'&&!isInvestLossTx(t);}).forEach(function(t){
    if(isFixed(t))fixExp+=(Number(t.amount)||0);
    else varExp+=(Number(t.amount)||0);
  });

  function mkGoalRow(name,val,goal,color,numMonths,rowId,txList){
    var pct=goal>0?Math.min(Math.round(val/goal*100),999):0;
    var oc=(pct>100||val<0)?'var(--rd)':color; // 초과 또는 마이너스(예: 순투자수입이 손실)는 빨간색
    var w=Math.max(0,Math.min(pct,100)); // 음수 폭은 화면이 무시해서 막대가 꽉 차 보였음 → 0으로
    var avg=numMonths?Math.round(val/numMonths):0;
    var detailRows=(txList||[]).slice().sort(function(a,b){return(b.date||'')>(a.date||'')?1:-1;})
      .map(function(t){
        var amt=Number(t.amount)||0;
        var rowColor=amt<0?'var(--rd)':color; // 손실(마이너스)로 합쳐진 항목은 빨간색으로 구분되게
        return'<div style="display:flex;justify-content:space-between;font-size:11px;padding:3px 16px;color:var(--mu2);border-bottom:1px solid var(--bd)"><span>'+t.date+' '+escCatHtml(t.memo||'')+'</span><span style="font-weight:700;color:'+rowColor+'">'+(amt>=0?'':'')+ff(amt)+'</span></div>';
      }).join('');
    return '<div'+(rowId?' style="cursor:pointer"'+' onclick="toggleCatSub(\''+rowId+'\')"':'')+'>'
      +'<div class="gr" style="display:flex;align-items:center;padding:6px 0;border-bottom:1px solid var(--bd);gap:8px">'
      +'<span class="gr-n" style="flex:1;font-size:12px;color:var(--tx)">'+name+'</span>'
      +'<span class="gr-g" style="font-size:11px;color:var(--mu2);min-width:60px;text-align:right">'+f(goal)+'</span>'
      +'<span class="gr-a" style="font-size:11px;color:var(--pu);min-width:55px;text-align:right" title="월평균">'+f(avg)+'/월</span>'
      +'<span class="gr-v" style="font-size:12px;font-weight:700;color:'+color+';min-width:65px;text-align:right">'+f(val)+'</span>'
      +'<div class="gr-p" style="width:80px">'
      +'<div style="height:4px;background:var(--sf3);border-radius:2px;overflow:hidden">'
      +'<div style="width:'+w+'%;height:100%;background:'+oc+';border-radius:2px"></div></div>'
      +'<span style="font-size:11px;color:'+oc+';font-weight:700">'+pct+'%</span>'
      +'</div>'
      +'</div>'
      +(rowId?'<div id="'+rowId+'" style="display:none">'+(detailRows||'<div style="font-size:11px;color:var(--mu);padding:4px 16px">내역 없음</div>')+'</div>':'')
      +'</div>';
  }

  var budPct=ANNUAL_BUDGET_TOTAL>0?Math.round(totalExp/ANNUAL_BUDGET_TOTAL*100):0;
  var budColor=budPct>100?'var(--rd)':budPct>80?'var(--yw)':'var(--gn)';

  var rangeTitle=months.length?(months[0].slice(0,4)===months[months.length-1].slice(0,4)?months[0].slice(0,4)+'년':months[0]+' ~ '+months[months.length-1]):'';
  return ''
    // 연간 예산 현황
    +'<div class="card"><div class="card-title">📊 '+rangeTitle+' 결산</div>'
    // 총 예산 vs 실적
    +'<div style="background:var(--sf2);border-radius:var(--r);padding:14px;margin-bottom:12px">'
    +'<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">'
    +'<span style="font-size:13px;font-weight:700">연간 총 예산 사용률</span>'
    +'<span style="font-size:18px;font-weight:900;color:'+budColor+'">'+budPct+'%</span>'
    +'</div>'
    +'<div style="display:flex;gap:16px;font-size:12px;margin-bottom:8px">'
    +'<span style="color:var(--mu2)">예산 <strong style="color:var(--tx)">'+ff(ANNUAL_BUDGET_TOTAL)+'</strong></span>'
    +'<span style="color:var(--mu2)">실적 <strong style="color:var(--rd)">'+ff(totalExp)+'</strong></span>'
    +'<span style="color:var(--mu2)">잔액 <strong style="color:'+(ANNUAL_BUDGET_TOTAL-totalExp>=0?'var(--gn)':'var(--rd)')+'">'+ff(ANNUAL_BUDGET_TOTAL-totalExp)+'</strong></span>'
    +'</div>'
    +'<div style="height:10px;background:var(--sf3);border-radius:5px;overflow:hidden">'
    +'<div style="width:'+Math.min(budPct,100)+'%;height:100%;background:'+budColor+';border-radius:5px;transition:width .5s"></div>'
    +'</div>'
    +'</div>'

    // 소비/낭비/투자 + 고정/변동
    +'<div class="g2" style="margin-bottom:12px">'
    +'<div style="background:var(--sf2);border-radius:var(--rs);padding:12px">'
    +'<div style="font-size:11px;font-weight:700;color:var(--mu2);margin-bottom:8px;text-transform:uppercase;letter-spacing:.05em">지출 성격 <span style="text-transform:none;font-weight:400;font-size:10.5px">(눌러서 카테고리 보기)</span></div>'
    +['소비','낭비','투자','저축'].filter(function(k){return evalMap[k]>0;}).map(function(k,ki){
      var v=evalMap[k]||0;var pct2=totalExp>0?Math.round(v/totalExp*100):0;
      var c=k==='낭비'?'var(--rd)':k==='투자'?'var(--pu)':k==='저축'?'var(--bl)':'var(--mu2)';
      var rowId='eval-sub-'+ki;
      var subMap={};
      allTxs.filter(function(t){return(t.type==='지출'||t.type==='저축')&&t.eval===k;}).forEach(function(t){subMap[t.mid]=(subMap[t.mid]||0)+(Number(t.amount)||0);});
      var subRanked=Object.keys(subMap).map(function(m){return{sub:m,amt:subMap[m]};}).sort(function(a,b){return b.amt-a.amt;});
      return '<div style="cursor:pointer" onclick="toggleCatSub(\''+rowId+'\')">'
        +'<div style="display:flex;align-items:center;gap:8px;margin-bottom:5px">'
        +'<span style="font-size:12px;color:'+c+';font-weight:700;min-width:28px">'+k+'</span>'
        +'<div style="flex:1;height:5px;background:var(--sf3);border-radius:3px;overflow:hidden">'
        +'<div style="width:'+pct2+'%;height:100%;background:'+c+';border-radius:3px"></div></div>'
        +'<span style="font-size:11px;color:'+c+';font-weight:700;min-width:35px">'+pct2+'%</span>'
        +'<span style="font-size:11px;color:var(--mu2);min-width:50px;text-align:right">'+f(v)+'</span>'
        +'</div>'
        +'<div id="'+rowId+'" style="display:none;margin:2px 0 6px">'+renderSubBreakdownRows(subRanked,20)+'</div>'
        +'</div>';
    }).join('')
    +'</div>'
    +'<div style="background:var(--sf2);border-radius:var(--rs);padding:12px">'
    +'<div style="font-size:11px;font-weight:700;color:var(--mu2);margin-bottom:8px;text-transform:uppercase;letter-spacing:.05em">고정 vs 변동 <span style="text-transform:none;font-weight:400;font-size:10.5px">(눌러서 카테고리 보기)</span></div>'
    +[{k:'고정',v:fixExp,c:'var(--bl)'},{k:'변동',v:varExp,c:'var(--cy)'}].map(function(x,xi){
      var pct2=totalExp>0?Math.round(x.v/totalExp*100):0;
      var rowId='fixvar-sub-'+xi;
      var subMap={};
      allTxs.filter(function(t){return t.type==='지출'&&!isInvestLossTx(t)&&isFixed(t)===(x.k==='고정');}).forEach(function(t){subMap[t.mid]=(subMap[t.mid]||0)+(Number(t.amount)||0);});
      var subRanked=Object.keys(subMap).map(function(m){return{sub:m,amt:subMap[m]};}).sort(function(a,b){return b.amt-a.amt;});
      return '<div style="cursor:pointer" onclick="toggleCatSub(\''+rowId+'\')">'
        +'<div style="display:flex;align-items:center;gap:8px;margin-bottom:5px">'
        +'<span style="font-size:12px;color:'+x.c+';font-weight:700;min-width:28px">'+x.k+'</span>'
        +'<div style="flex:1;height:5px;background:var(--sf3);border-radius:3px;overflow:hidden">'
        +'<div style="width:'+pct2+'%;height:100%;background:'+x.c+';border-radius:3px"></div></div>'
        +'<span style="font-size:11px;color:'+x.c+';font-weight:700;min-width:35px">'+pct2+'%</span>'
        +'<span style="font-size:11px;color:var(--mu2);min-width:50px;text-align:right">'+f(x.v)+'</span>'
        +'</div>'
        +'<div id="'+rowId+'" style="display:none;margin:2px 0 6px">'+renderSubBreakdownRows(subRanked,20)+'</div>'
        +'</div>';
    }).join('')
    +'</div></div>'

    // 수입 목표
    +'<div class="g2 goal-progress-grid">'
    +'<div>'
    +'<div style="font-size:12px;font-weight:700;color:var(--gn);margin-bottom:8px;display:flex;align-items:center;justify-content:space-between">'
    +'<span>💰 수입 목표 달성률</span>'
    +'<span style="font-size:11px;color:var(--mu2)">목표 '+f(totalIncGoal)+' / 현황 '+f(totalInc)+'</span>'
    +'</div>'
    +(CATS['수입'].s.filter(function(sub){return(incGoalBySub[sub]||0)>0||(incMap[sub]||0)>0;}).map(function(sub,gi){
      var v=incMap[sub]||0;
      var goal=incGoalBySub[sub]||0;
      var rowId='inc-goal-sub-'+gi;
      var txList=allTxs.filter(function(t){return t.type==='수입'&&t.sub===sub;});
      // "투자수입"만큼은 배당/순수익(수입)뿐 아니라 실제 투자 손실(금융지출>투자손실)도 순액으로 반영한다.
      // 이렇게 안 하면 "손해 난 달"이 여기 전혀 안 잡혀서, 실제로는 마이너스인데 화면엔 수익만 쌓인 것처럼 보이는 문제가 있었음.
      if(sub==='투자수입'){
        // 금액(v)은 incMap이 이미 순액(투자수입 − 투자손실)이라 여기서 또 빼지 않는다(예전엔 여기서만 뺐음 → 공통 규칙으로 옮김)
        var lossTxs=allTxs.filter(isIncomeLoss);
        // 상세 내역에도 손실 건을 마이너스로 같이 보여준다 (날짜순 정렬은 mkGoalRow 내부에서 처리)
        txList=txList.concat(lossTxs.map(function(t){return Object.assign({},t,{amount:-(Number(t.amount)||0)});}));
      }
      return mkGoalRow(sub,v,goal,'var(--gn)',months.length,rowId,txList);
    }).join(''))
    +'</div>'
    +'<div>'
    +'<div style="font-size:12px;font-weight:700;color:var(--bl);margin-bottom:8px;display:flex;align-items:center;justify-content:space-between">'
    +'<span>🏦 저축 목표 달성률</span>'
    +'<span style="font-size:11px;color:var(--mu2)">목표 '+f(totalSavGoal)+' / 현황 '+f(totalSav)+'</span>'
    +'</div>'
    +(CATS['저축'].s.filter(function(sub){return(savGoalBySub[sub]||0)>0||(savMap[sub]||0)>0;}).map(function(sub,gi){
      var v=savMap[sub]||0;
      var goal=savGoalBySub[sub]||0;
      var rowId='sav-goal-sub-'+gi;
      var txList=allTxs.filter(function(t){return t.type==='저축'&&t.sub===sub;});
      return mkGoalRow(sub,v,goal,'var(--bl)',months.length,rowId,txList);
    }).join(''))
    +'</div></div>'

    // ── 카테고리(또는 소분류) 순위 + 목표/예산 대비 + 월별 매트릭스 통합 테이블을 만드는 공용 함수 ──
    // 지출표에서 먼저 이 구조를 만들었는데, 수입/저축도 "행=카테고리, 열=월"이라는 같은 틀이 잘 맞아서
    // 함수로 뽑아 세 군데(지출/수입/저축)에서 재사용한다.
    // - ranked: [{name, amt}] 형태, 이미 amt 내림차순 정렬된 배열
    // - goalByName: {name: 목표/예산 금액} 맵
    // - opts.txField: 그 항목의 개별 거래를 찾을 때 비교할 필드('mid' 또는 'sub')
    // - opts.txType: '지출'|'수입'|'저축'
    // - opts.goodWhenOver: true면 목표 초과가 좋은 일(수입/저축), false면 나쁜 일(지출)이라 색상 로직이 반대가 됨
    // - opts.goalLabel/opts.remainLabel: 표 헤더에 쓸 라벨("예산"/"잔액" vs "목표"/"초과분")
    +(function(){
      function buildRankedMonthlyTable(ranked,goalByName,opts){
        var matrixMonths=months.slice(-12);
        var byNameMonth={}; // name -> ym -> amount
        allTxs.forEach(function(t){
          var lossInc=(opts.txType==='수입'&&isIncomeLoss(t)); // 수입 표에서는 투자손실을 "투자수입"의 마이너스로
          if(t.type!==opts.txType&&!lossInc)return;
          if(opts.txType==='지출'&&isInvestLossTx(t))return;
          var ym=t.date.slice(0,7);
          if(matrixMonths.indexOf(ym)<0)return;
          var name=lossInc?'투자수입':t[opts.txField];
          if(!byNameMonth[name])byNameMonth[name]={};
          byNameMonth[name][ym]=(byNameMonth[name][ym]||0)+(lossInc?-1:1)*(Number(t.amount)||0);
        });
        var showMonthCols=matrixMonths.length>=2;
        var maxCell=0;
        if(showMonthCols){
          ranked.forEach(function(x){matrixMonths.forEach(function(ym){var v=(byNameMonth[x.name]||{})[ym]||0;if(v>maxCell)maxCell=v;});});
        }
        function cellBg(v){
          if(!v||maxCell<=0)return'';
          var ratio=v/maxCell;
          var c=opts.cellColor;
          if(ratio>=0.66)return c.strong;
          if(ratio>=0.33)return c.mid;
          return c.weak;
        }
        var monthTotals=showMonthCols?matrixMonths.map(function(ym){
          return ranked.reduce(function(s,x){return s+((byNameMonth[x.name]||{})[ym]||0);},0);
        }):[];

        var html='<div style="margin-top:14px">'
          +'<div style="font-size:12px;font-weight:700;color:'+opts.titleColor+';margin-bottom:8px">'+opts.icon+' '+opts.title+' <span style="font-weight:400;font-size:11px;color:var(--mu)">(항목 클릭 시 소분류, 월별 금액 클릭 시 그 달 소분류 보기)</span></div>'
          +'<div style="overflow-x:auto">'
          +'<table style="width:100%;border-collapse:collapse;white-space:nowrap"><thead><tr>'
          +'<th style="text-align:left;font-size:11px;color:var(--mu);font-weight:700;padding:5px 6px;border-bottom:1px solid var(--bd);width:28px">순위</th>'
          +'<th style="text-align:left;font-size:11px;color:var(--mu);font-weight:700;padding:5px 6px;border-bottom:1px solid var(--bd);position:sticky;left:0;background:var(--sf)">'+opts.nameColLabel+'</th>'
          +(showMonthCols?matrixMonths.map(function(ym){return'<th style="text-align:right;font-size:11px;color:var(--mu2);font-weight:700;padding:5px 6px;border-bottom:1px solid var(--bd);border-left:1px solid var(--bd)">'+ym.slice(2).replace('-','/')+'</th>';}).join(''):'')
          +'<th style="text-align:right;font-size:11px;color:var(--mu);font-weight:700;padding:5px 6px;border-bottom:1px solid var(--bd);border-left:2px solid var(--bd2)">'+opts.goalLabel+'</th>'
          +'<th style="text-align:right;font-size:11px;color:var(--mu);font-weight:700;padding:5px 6px;border-bottom:1px solid var(--bd)">실적</th>'
          +'<th style="text-align:right;font-size:11px;color:var(--pu);font-weight:700;padding:5px 6px;border-bottom:1px solid var(--bd)">월평균</th>'
          +'<th style="text-align:right;font-size:11px;color:var(--mu);font-weight:700;padding:5px 6px;border-bottom:1px solid var(--bd)">'+opts.remainLabel+'</th>'
          +'<th style="font-size:11px;color:var(--mu);font-weight:700;padding:5px 6px;border-bottom:1px solid var(--bd);width:90px">달성률</th>'
          +'</tr></thead><tbody>'
          +ranked.map(function(x,idx){
            var avg=months.length?Math.round(x.amt/months.length):0;
            var goal=goalByName[x.name]||0;
            var hasGoal=goal>0;
            var pct=hasGoal?Math.min(Math.round(x.amt/goal*100),999):0;
            var remain=goal-x.amt;
            var color;
            if(!hasGoal)color='var(--mu)';
            else if(opts.goodWhenOver)color=pct>=100?'var(--gn)':pct>=70?'var(--yw)':'var(--rd)';
            else color=pct>100?'var(--rd)':pct>80?'var(--yw)':'var(--gn)';
            var w=Math.min(pct,100);
            var subId=opts.idPrefix+'-sub-'+idx;
            var colCount=7+(showMonthCols?matrixMonths.length:0);
            // 이 카테고리의 월별 추이 미니차트용 데이터를 전역에 등록해둔다(클릭해서 펼칠 때 toggleCatSubWithChart가 사용).
            // 소분류별(sub)로 월별 금액을 쪼개서, "선 아래 영역을 소분류 비율로 색칠"할 수 있게 한다.
            // 소분류가 너무 많으면 색이 지저분해지니, 금액 큰 상위 5개만 각자 색을 주고 나머지는 "기타"로 묶는다.
            if(showMonthCols){
              // 색 배정 기준을 "연간 전체 실적"(opts.subBreakdown과 동일한 기간)으로 맞춘다.
              // 예전엔 여기서 matrixMonths(최근 10~12개월)만 집계해서 순위를 매겼는데,
              // 화면에 보이는 소분류 실적 금액(표 아래 목록)은 연간 전체 기준이라 서로 기준이 달랐다.
              // 그 결과 "1년에 한두 번만 내는" 보험료/세금 같은 항목이 최근 몇 달엔 거래가 없어 순위에서 밀려
              // 전부 회색(기타)으로 깔리고, 매달 꾸준히 나가는 항목 하나만 색이 들어간 것처럼 보였다.
              var subTotals=opts.subBreakdown(x.name).map(function(s){return{name:s.sub,total:s.amt};});
              var subByMonth={}; // sub -> ym -> amount (차트/점 색 배정이 아니라, 월별 칸 계산에는 그대로 필요)
              allTxs.forEach(function(t){
                var lossInc=(opts.txType==='수입'&&isIncomeLoss(t));
                if(t.type!==opts.txType&&!lossInc)return;
                if(opts.txType==='지출'&&isInvestLossTx(t))return;
                if((lossInc?'투자수입':t[opts.txField])!==x.name)return;
                var ym=t.date.slice(0,7);
                if(matrixMonths.indexOf(ym)<0)return;
                var subName=t[opts.subGroupField];
                if(!subByMonth[subName])subByMonth[subName]={};
                subByMonth[subName][ym]=(subByMonth[subName][ym]||0)+(lossInc?-1:1)*(Number(t.amount)||0);
              });
              var TOP_N=5;
              var topSubs=subTotals.slice(0,TOP_N);
              var etcSubs=subTotals.slice(TOP_N);
              // 이 앱의 연한 하늘색 배경 위에서도 서로 확실히 구분되도록, 채도 높고 색조가 뚜렷이 다른 5색으로 구성.
              // (예전 팔레트는 진초록·올리브 계열이 배경 톤과 비슷해서 거의 안 보이는 문제가 있었음)
              var STACK_COLORS=['#5b7fd6','#e08b6d','#58a98f','#e3b75a','#9a7bc4'];
              // 위 팔레트: 쨍한 원색 대신 채도를 낮춘 톤(소프트 블루/테라코타/세이지 그린/머스타드/라벤더)으로 구성해서
              // 앱 전체의 차분한 하늘색 배경과 어울리게 하되, 5색이 서로 확실히 구분되도록 색조를 멀리 떨어뜨렸다.
              // "어느 소분류가 어떤 색인지" 맵 - 아래 소분류 목록의 점 색과, 차트의 누적 영역 색을 정확히 일치시킨다.
              var subColorMap={};
              topSubs.forEach(function(s,si){subColorMap[s.name]=STACK_COLORS[si%STACK_COLORS.length];});
              etcSubs.forEach(function(s){subColorMap[s.name]='#a0aec0';});
              // 차트용 누적 영역 시리즈: 금액이 가장 큰 소분류를 맨 먼저(=맨 아래에 쌓이도록) 배열에 넣는다.
              // Chart.js의 stacked line/area는 dataset 배열 순서대로 아래→위로 쌓이므로, topSubs가 이미
              // 금액 큰 순으로 정렬돼 있는 걸 그대로 쓰면 "가장 큰 금액이 맨 아래"가 자연히 만족된다.
              var stackSeries=topSubs.map(function(s){
                return{name:s.name,color:subColorMap[s.name],values:matrixMonths.map(function(ym){return(subByMonth[s.name]||{})[ym]||0;})};
              });
              if(etcSubs.length){
                stackSeries.push({
                  name:'기타',color:'#a0aec0',
                  values:matrixMonths.map(function(ym){return etcSubs.reduce(function(sum,s){return sum+((subByMonth[s.name]||{})[ym]||0);},0);})
                });
              }
              window.__catMonthlyChartData[subId]={
                labels:matrixMonths.map(function(ym){return ym.slice(2).replace('-','/');}),
                values:matrixMonths.map(function(ym){return(byNameMonth[x.name]||{})[ym]||0;}),
                color:opts.chartColor, // CSS 변수(var(--rd) 등)는 canvas fillStyle에서 해석이 안 되므로, 차트 전용으로 실제 hex 값을 쓴다
                subColorMap:subColorMap,
                stackSeries:stackSeries
              };
            }
            var clickFn=showMonthCols?'toggleCatSubWithChart':'toggleCatSub';
            return'<tr>'
              +'<td style="font-size:11px;font-weight:700;color:var(--mu2);padding:5px 6px;border-bottom:1px solid var(--bd);cursor:pointer" onclick="'+clickFn+'(\''+subId+'\')">'+(idx+1)+'</td>'
              +'<td style="font-size:11px;padding:5px 6px;border-bottom:1px solid var(--bd);cursor:pointer;position:sticky;left:0;background:var(--sf)" onclick="'+clickFn+'(\''+subId+'\')">'+(opts.icon2?(opts.icon2(x.name)+' '):'')+x.name+'</td>'
              +(showMonthCols?matrixMonths.map(function(ym,yi){
                var v=(byNameMonth[x.name]||{})[ym]||0;
                var bg=cellBg(v);
                var cellId=opts.idPrefix+'-cell-'+idx+'-'+yi;
                if(!v)return'<td style="text-align:right;font-size:11px;padding:5px 6px;border-bottom:1px solid var(--bd);border-left:1px solid var(--bd);color:var(--mu)">-</td>';
                return'<td style="text-align:right;font-size:11px;padding:5px 6px;border-bottom:1px solid var(--bd);border-left:1px solid var(--bd);cursor:pointer;background:'+bg+'" onclick="toggleCatSub(\''+cellId+'\')" title="눌러서 그 달 소분류 보기">'+f(v)+'</td>';
              }).join(''):'')
              +'<td style="text-align:right;font-size:11px;color:var(--mu2);padding:5px 6px;border-bottom:1px solid var(--bd);border-left:2px solid var(--bd2);cursor:pointer" onclick="'+clickFn+'(\''+subId+'\')">'+(hasGoal?ff(goal):'-')+'</td>'
              +'<td style="text-align:right;font-weight:700;font-size:11px;color:'+opts.actualColor+';padding:5px 6px;border-bottom:1px solid var(--bd);cursor:pointer" onclick="'+clickFn+'(\''+subId+'\')">'+ff(x.amt)+'</td>'
              +'<td style="text-align:right;font-size:11px;color:var(--pu);padding:5px 6px;border-bottom:1px solid var(--bd);cursor:pointer" onclick="'+clickFn+'(\''+subId+'\')">'+ff(avg)+'</td>'
              +'<td style="text-align:right;font-size:11px;padding:5px 6px;border-bottom:1px solid var(--bd);cursor:pointer;color:'+(!hasGoal?'var(--mu)':(opts.goodWhenOver?(remain<=0?'var(--gn)':'var(--rd)'):(remain>=0?'var(--gn)':'var(--rd)')))+'" onclick="'+clickFn+'(\''+subId+'\')">'+(hasGoal?ff(remain):'-')+'</td>'
              +'<td style="padding:5px 6px;border-bottom:1px solid var(--bd);cursor:pointer" onclick="'+clickFn+'(\''+subId+'\')">'
              +(hasGoal?('<div style="display:flex;align-items:center;gap:3px">'
                +'<div style="flex:1;height:4px;background:var(--sf3);border-radius:2px;overflow:hidden">'
                +'<div style="width:'+w+'%;height:100%;background:'+color+';border-radius:2px"></div></div>'
                +'<span style="font-size:11px;font-weight:700;color:'+color+';min-width:28px">'+pct+'%</span>'
                +'</div>'):'<span style="font-size:11px;color:var(--mu)">'+opts.goalLabel+' 미설정</span>')
              +'</td>'
              +'</tr>'
              +(showMonthCols?'<tr><td colspan="'+colCount+'" style="padding:0;border-bottom:1px solid var(--bd)"><div id="'+subId+'-chart-wrap" style="display:none;padding:10px 16px;background:var(--sf2)">'
                // 표 열 폭(글자 수 기준으로 가변)과 차트 칸 폭(Chart.js가 전체를 N등분)은 계산 방식 자체가 달라서
                // 억지로 들여쓰기해 맞추면 오히려 차트만 좁아져 보기 안 좋아진다. 그 대신 제목에 월 범위를 명확히 적어서
                // "이 그래프가 표의 어느 월 구간과 같은 데이터인지"를 바로 알 수 있게 하는 쪽을 택했다.
                // 패딩/배경은 바깥 <td>가 아니라 반드시 이 안쪽 div에 둬야 한다 - <td>에 두면 display:none이어도
                // <td> 자체의 패딩만큼 빈 줄이 항상 보여서, 구분선이 두 줄로 겹쳐 보이는 문제가 생긴다.
                +'<div style="font-size:11px;font-weight:700;color:var(--mu2);margin-bottom:4px">📈 '+x.name+' 월별 추이 ('+matrixMonths[0].slice(2).replace('-','/')+' ~ '+matrixMonths[matrixMonths.length-1].slice(2).replace('-','/')+')</div>'
                +'<div id="'+subId+'-chart-outer" style="position:relative;height:140px"><canvas id="'+subId+'-chart"></canvas></div>'
                +'</div></td></tr>':'')
              +'<tr><td colspan="'+colCount+'" style="padding:0;border-bottom:1px solid var(--bd)"><div id="'+subId+'" style="display:none">'+renderSubBreakdownRows(opts.subBreakdown(x.name),16,SUB_ICON,allTxs.filter(function(t){return t.type===opts.txType&&t[opts.txField]===x.name&&(opts.txType!=='지출'||!isInvestLossTx(t));}),opts.subGroupField,opts.idPrefix+'-detail-'+idx,opts.budgetBySub?{mid:x.name,bySub:opts.budgetBySub}:null,showMonthCols?window.__catMonthlyChartData[subId].subColorMap:null)+'</div></td></tr>'
              +(showMonthCols?matrixMonths.map(function(ym,yi){
                var v=(byNameMonth[x.name]||{})[ym]||0;
                if(!v)return'';
                var cellId=opts.idPrefix+'-cell-'+idx+'-'+yi;
                var monthTxs=allTxs.filter(function(t){var li=(opts.txType==='수입'&&isIncomeLoss(t));return(t.type===opts.txType||li)&&(li?'투자수입':t[opts.txField])===x.name&&t.date.slice(0,7)===ym&&(opts.txType!=='지출'||!isInvestLossTx(t));}); // 칸 숫자(순투자수입)와 상세 목록이 맞도록 손실 포함
                return'<tr><td colspan="'+colCount+'" style="padding:0;border-bottom:1px solid var(--bd)"><div id="'+cellId+'" style="display:none;padding:6px 8px 6px 32px;background:var(--sf2)">'
                  +'<div style="font-size:11px;font-weight:700;color:var(--mu2);margin-bottom:3px">'+ym+' '+x.name+'</div>'
                  +renderSubBreakdownRows(opts.monthSubBreakdown(monthTxs,x.name),4)
                  +'</div></td></tr>';
              }).join(''):'');
          }).join('')
          +'</tbody>'
          +(showMonthCols?'<tfoot><tr>'
            +'<td colspan="2" style="padding:6px 6px;border-top:2px solid var(--bd);font-weight:800;position:sticky;left:0;background:var(--sf)">월별 합계</td>'
            +monthTotals.map(function(v){return'<td style="text-align:right;padding:6px 6px;border-top:2px solid var(--bd);border-left:1px solid var(--bd);font-weight:800;font-size:11px">'+f(v)+'</td>';}).join('')
            +'<td colspan="5" style="border-top:2px solid var(--bd);border-left:2px solid var(--bd2)"></td>'
            +'</tr></tfoot>':'')
          +'</table>'
          +'</div>'
          +'</div>';
        return html;
      }

      var incRankedTbl=CATS['수입'].s.map(function(s){return{name:s,amt:incMap[s]||0};})
        .filter(function(x){return x.amt>0;}).sort(function(a,b){return b.amt-a.amt;});
      var savRankedTbl=CATS['저축'].s.map(function(s){return{name:s,amt:savMap[s]||0};})
        .filter(function(x){return x.amt>0;}).sort(function(a,b){return b.amt-a.amt;});

      var expTable=buildRankedMonthlyTable(expRanked,ANNUAL_BUDGET_BY_MID,{
        txType:'지출',txField:'mid',subGroupField:'sub',idPrefix:'annualcat',
        icon:'🏆',title:'카테고리별 지출 순위 & 예산 대비',titleColor:'var(--rd)',
        nameColLabel:'카테고리',goalLabel:'예산',remainLabel:'잔액',
        goodWhenOver:false,actualColor:'var(--rd)',chartColor:'#c53030',
        icon2:function(name){return CE[name]||'';},
        cellColor:{strong:'rgba(220,38,38,.30)',mid:'rgba(220,38,38,.16)',weak:'rgba(220,38,38,.07)'},
        subBreakdown:function(name){return getSubBreakdown(allTxs.filter(function(t){return t.type==='지출'&&!isInvestLossTx(t);}),name);},
        monthSubBreakdown:function(txs,name){return getSubBreakdown(txs,name);},
        budgetBySub:ANNUAL_BUDGET_BY_SUB
      });

      var incTable=buildRankedMonthlyTable(incRankedTbl,incGoalBySub,{
        txType:'수입',txField:'sub',subGroupField:'mid',idPrefix:'annualinc',
        icon:'💰',title:'항목별 수입 순위 & 목표 대비',titleColor:'var(--gn)',
        nameColLabel:'항목',goalLabel:'목표',remainLabel:'부족분',
        goodWhenOver:true,actualColor:'var(--gn)',chartColor:'#276749',
        icon2:function(name){return SUB_ICON[name]||'';},
        cellColor:{strong:'rgba(39,103,73,.30)',mid:'rgba(39,103,73,.16)',weak:'rgba(39,103,73,.07)'},
        subBreakdown:function(name){var m={};allTxs.forEach(function(t){if(isIncomeLike(t)&&incomeSubOf(t)===name)m[t.mid]=(m[t.mid]||0)+incomeAmt(t);});return Object.keys(m).map(function(k){return{sub:k,amt:m[k]};}).sort(function(a,b){return b.amt-a.amt;});},
        monthSubBreakdown:function(txs,name){var m={};txs.forEach(function(t){m[t.mid]=(m[t.mid]||0)+(isIncomeLoss(t)?-1:1)*(Number(t.amount)||0);});return Object.keys(m).map(function(k){return{sub:k,amt:m[k]};}).sort(function(a,b){return b.amt-a.amt;});}
      });

      var savTable=buildRankedMonthlyTable(savRankedTbl,savGoalBySub,{
        txType:'저축',txField:'sub',subGroupField:'mid',idPrefix:'annualsav',
        icon:'🏦',title:'항목별 저축 순위 & 목표 대비',titleColor:'var(--bl)',
        nameColLabel:'항목',goalLabel:'목표',remainLabel:'부족분',
        goodWhenOver:true,actualColor:'var(--bl)',chartColor:'#2b6cb0',
        icon2:function(name){return SUB_ICON[name]||'';},
        cellColor:{strong:'rgba(43,108,176,.30)',mid:'rgba(43,108,176,.16)',weak:'rgba(43,108,176,.07)'},
        subBreakdown:function(name){var m={};allTxs.forEach(function(t){if(t.type==='저축'&&t.sub===name)m[t.mid]=(m[t.mid]||0)+(Number(t.amount)||0);});return Object.keys(m).map(function(k){return{sub:k,amt:m[k]};}).sort(function(a,b){return b.amt-a.amt;});},
        monthSubBreakdown:function(txs,name){var m={};txs.forEach(function(t){m[t.mid]=(m[t.mid]||0)+(isIncomeLoss(t)?-1:1)*(Number(t.amount)||0);});return Object.keys(m).map(function(k){return{sub:k,amt:m[k]};}).sort(function(a,b){return b.amt-a.amt;});}
      });

      return expTable+incTable+savTable;
    })()

    +'</div>';
}

function openAddFx(){
  var md=document.createElement('div');
  md.className='mdbg on';
  md.id='add-fx-md';
  md.innerHTML='<div class="md">'
    +'<div class="mdh"><h3>➕ 고정 거래 추가</h3><button class="mdc" onclick="document.getElementById(\'add-fx-md\').remove()">✕</button></div>'
    +'<div class="fg c2">'
    +'<div><label>대분류</label><select id="afx-type" onchange="onAfxType()" class="md-input">'
    +'<option value="수입">수입</option><option value="저축">저축</option><option value="지출" selected>지출</option>'
    +'</select></div>'
    +'<div><label>중분류</label><select id="afx-mid" onchange="onAfxMid()" class="md-input"></select></div>'
    +'</div>'
    +'<div class="fg c2">'
    +'<div><label>소분류</label><select id="afx-sub" class="md-input"></select></div>'
    +'<div><label>기본금액</label><input type="number" id="afx-amt" min="0" placeholder="0" class="md-input"></div>'
    +'</div>'
    +'<div class="fg c2">'
    +'<div><label>결제수단</label><select id="afx-pay" class="md-input">'
    +['현금','하나카드(신)','신한카드(신)','롯데카드(신)','현대카드(신)','토스카드(체)'].map(function(p){return'<option>'+p+'</option>';}).join('')
    +'</select></div>'
    +'<div><label>지출유형</label><select id="afx-eval" class="md-input">'
    +'<option value="소비">소비</option><option value="낭비">낭비</option><option value="투자">투자</option><option value="저축">저축</option>'
    +'</select></div>'
    +'</div>'
    +'<div class="fg"><label>메모</label><input type="text" id="afx-memo" placeholder="메모" class="md-input"></div>'
    +'<div class="fx g8 mt8">'
    +'<button class="btn bp" onclick="confirmAddFx()">💾 추가</button>'
    +'<button class="btn bg2" onclick="document.getElementById(\'add-fx-md\').remove()">취소</button>'
    +'</div>'
    +'</div>';
  document.body.appendChild(md);
  onAfxType();
}
function onAfxType(){
  var type=document.getElementById('afx-type').value;
  var midSel=document.getElementById('afx-mid');
  midSel.innerHTML='';
  Object.keys(CATS).filter(function(m){return CATS[m].p===type;}).forEach(function(m){
    var o=document.createElement('option');o.value=o.textContent=m;midSel.appendChild(o);
  });
  var evalSel=document.getElementById('afx-eval');
  if(evalSel)evalSel.value=type==='저축'?'저축':'소비';
  onAfxMid();
}
function onAfxMid(){
  var m=document.getElementById('afx-mid').value;
  var ss=document.getElementById('afx-sub');ss.innerHTML='';
  if(CATS[m])CATS[m].s.forEach(function(s){var o=document.createElement('option');o.value=o.textContent=s;ss.appendChild(o);});
}
function confirmAddFx(){
  var type=document.getElementById('afx-type').value;
  var mid=document.getElementById('afx-mid').value;
  var sub=document.getElementById('afx-sub').value;
  var amt=Number(document.getElementById('afx-amt').value)||0;
  var pay=document.getElementById('afx-pay').value;
  var memo=document.getElementById('afx-memo').value;
  var eval2=type==='수입'?'':document.getElementById('afx-eval').value;
  if(!mid||!sub){showToast('⚠️ 카테고리를 선택해주세요.');return;}
  addFxItem({type:type,mid:mid,sub:sub,memo:memo,amt:amt,pay:pay,eval:eval2});
  document.getElementById('add-fx-md').remove();
  buildFixed();
  showToast('✅ 고정 항목 추가됐어요!');
}
function deleteFxItem(i){
  if(!confirm('이 고정 항목을 삭제할까요?'))return;
  removeFxItem(i);
  buildFixed();
  showToast('🗑️ 삭제됐어요.');
}

/* ══════════════════════════════════════════════════════════════════════════
   💐 경조사 노트 (gj) — 2026-12-03
   ─ 누적형 탭: 몇 년 치 사건을 인물 기준으로 모아 본다. 전역 연/월(curYM)과 무관.
   ─ 저장: db.gj 배열(3-way 병합 대상 — SYNC_COLS 에 'gj' 로 등록해야 기기 간에 합쳐진다)
   ─ 거래(txs)와의 관계는 txId 하나로만 잇는다.
       · record_only  노트에만 기록(가계부 거래와 무관) — 기본값, 가장 안전
       · linked       이미 있는 가계부 거래에 txId 로 연결(금액·날짜의 진실은 거래)
       · auto_created 이 노트가 만든 거래(txId 보유). 노트를 고치면 거래도 함께 고친다
   ─ 이중 집계 방지: 노트 금액은 가계부 합계(전체·예산·월별)에 절대 더하지 않는다.
       통계(gjTotals)에서도 같은 txId 에 연결된 노트는 한 번만 센다.
   ══════════════════════════════════════════════════════════════════════════ */
var GJ_KINDS=['결혼','장례','돌','개업','병문안','기타'];
var GJ_KIND_ICON={'결혼':'💒','장례':'🕯️','돌':'🎂','개업':'🎊','병문안':'🌷','기타':'💐'};
var GJ_RELS=['가족','직장','친구','지인','기타'];
var GJ_MODES=['record_only','linked','auto_created'];
var GJ_MODE_LABEL={record_only:'노트에만',linked:'거래 연결',auto_created:'거래 자동 생성'};
var GJ_OUT_CAT={mid:'경조선물',sub:'경조사'};   // 보냄(지출) — 기존 '경조선물 > 경조사' 카테고리를 그대로 쓴다
var GJ_IN_CAT={mid:'수입',sub:'기타수입'};        // 받음(수입) — 수입 쪽에 경조사 소분류가 없어 '기타수입'
var GJ_UI_KEY='gaegyebu_gj_ui';
var gjEditId=null, gjCsvRows=null;

function gjEsc(s){return escCatHtml(s==null?'':String(s));}
function gjNewId(){return 'gj'+mkId();}
function gjDayDiff(a,b){
  var x=new Date(String(a||'')+'T00:00:00'),y=new Date(String(b||'')+'T00:00:00');
  var dx=x.getTime(),dy=y.getTime();
  if(!isFinite(dx)||!isFinite(dy))return 9999;
  return Math.abs(Math.round((dx-dy)/86400000));
}
// 한 건의 모양 보정. 값이 이상해도 지우지 않고 기본값으로 맞춘다(데이터는 사용자 것).
function gjSanitizeRecord(g){
  if(!isPlainObj(g))g={};
  var o={};
  o.id=(typeof g.id==='string'&&g.id)?g.id:String(g.id==null?'':g.id);
  o.date=(typeof g.date==='string')?g.date.slice(0,10):'';
  o.dir=(g.dir==='in')?'in':'out';
  o.kind=(GJ_KINDS.indexOf(g.kind)>=0)?g.kind:'기타';
  o.person=(typeof g.person==='string')?g.person:(g.person==null?'':String(g.person));
  o.rel=(GJ_RELS.indexOf(g.rel)>=0)?g.rel:'기타';
  var amt=Number(g.amount);
  o.amount=isFinite(amt)?Math.max(0,Math.round(amt)):0;
  o.gift=(typeof g.gift==='string')?g.gift:'';
  o.place=(typeof g.place==='string')?g.place:'';
  o.memo=(typeof g.memo==='string')?g.memo:'';
  o.txId=(typeof g.txId==='string')?g.txId:'';
  o.syncMode=(GJ_MODES.indexOf(g.syncMode)>=0)?g.syncMode:(o.txId?'linked':'record_only');
  if(!o.txId)o.syncMode='record_only';
  o.reply=!!g.reply;
  o.created_at=(typeof g.created_at==='string')?g.created_at:'';
  o.updated_at=(typeof g.updated_at==='string')?g.updated_at:'';
  return o;
}
function gjRecords(){
  var db=loadDBRO();
  return Array.isArray(db.gj)?db.gj:[];
}
function gjAllTxs(){return (loadDBRO().txs||[]).filter(isPlainObj);}
function gjTxMap(){
  var m={},a=(loadDBRO().txs||[]);
  for(var i=0;i<a.length;i++){var t=a[i];if(isPlainObj(t)&&t.id)m[t.id]=t;}
  return m;
}
function gjFind(id){
  var a=gjRecords();
  for(var i=0;i<a.length;i++){if(a[i].id===id)return a[i];}
  return null;
}
function gjRecordForTx(txId){
  if(!txId)return null;
  var a=gjRecords();
  for(var i=0;i<a.length;i++){if(a[i].txId===txId)return a[i];}
  return null;
}
// 저장(있으면 고치고, 없으면 새로). 반환값은 저장된 레코드.
function gjUpsert(rec){
  var db=loadDB();
  if(!Array.isArray(db.gj))db.gj=[];
  var r=gjSanitizeRecord(rec);
  var now=new Date().toISOString();
  if(!r.id)r.id=gjNewId();
  var idx=-1;
  for(var i=0;i<db.gj.length;i++){if(db.gj[i]&&db.gj[i].id===r.id){idx=i;break;}}
  r.updated_at=now;
  if(idx>=0){
    if(!r.created_at)r.created_at=db.gj[idx].created_at||now;
    db.gj[idx]=r;
  }else{
    if(!r.created_at)r.created_at=now;
    db.gj.push(r);
  }
  saveDB(db);
  return r;
}
function gjDeleteRec(id){
  var db=loadDB();
  db.gj=(db.gj||[]).filter(function(g){return g&&g.id!==id;});
  saveDB(db);
}
// 노트에서 연결을 푼다(노트는 그대로). 거래가 지워졌을 때는 연결을 자동으로 지우지 않고
// '거래 삭제됨'으로 표시해 두었다가, 사용자가 다시 연결하거나 이 함수로 끊는다(2026-12-03, 뷔투 스키마 검토 반영).
function gjUnlink(id){
  var g=gjFind(id);
  if(!g)return null;
  return gjUpsert(Object.assign({},g,{txId:'',syncMode:'record_only'}));
}
// 연결 상태: 연결 없음 / 정상 / 금액·날짜가 거래와 다름 / 연결된 거래가 사라짐
function gjLinkState(g,txm){
  if(!g||!g.txId)return{state:'unlinked',tx:null,reasons:[]};
  var map=txm||gjTxMap();
  var t=map[g.txId];
  if(!t)return{state:'missing',tx:null,reasons:['missing']};
  var bad=[];
  if(Math.round(Number(t.amount)||0)!==Math.round(Number(g.amount)||0))bad.push('amount');
  if((t.date||'')!==(g.date||''))bad.push('date');
  return{state:bad.length?'mismatch':'ok',tx:t,reasons:bad};
}
function gjDuplicateLinkIds(recs){
  var list=recs||gjRecords(),seen={},dup={};
  list.forEach(function(g){
    if(!g||!g.txId)return;
    if(seen[g.txId])dup[g.txId]=1;else seen[g.txId]=1;
  });
  return Object.keys(dup);
}
// 합계: 같은 txId 에 노트가 두 건 연결돼 있어도 한 번만 센다(이중 집계 방지).
// year 를 주면 그 해만. pending = 받은 기록 중 답례 미완료 건수.
function gjTotals(recs,opts){
  opts=opts||{};
  var list=recs||gjRecords();
  var seen={},t={out:0,inn:0,net:0,count:0,pending:0};
  list.forEach(function(g,i){
    if(!g)return;
    if(opts.year&&String(g.date||'').slice(0,4)!==opts.year)return;
    var key=g.txId?('tx:'+g.txId):('id:'+(g.id||('#'+i)));
    if(seen[key])return;
    seen[key]=1;
    t.count++;
    if(g.dir==='in'){t.inn+=Number(g.amount)||0;if(!g.reply)t.pending++;}
    else t.out+=Number(g.amount)||0;
  });
  t.net=t.inn-t.out;
  return t;
}
function gjYears(recs){
  var list=recs||gjRecords(),set={},out=[];
  list.forEach(function(g){
    var y=String(g&&g.date||'').slice(0,4);
    if(y&&!set[y]){set[y]=1;out.push(y);}
  });
  var cy=localToday().slice(0,4);
  if(!set[cy])out.push(cy);
  out.sort(function(a,b){return a<b?1:-1;});
  return out;
}
function gjPersons(recs){
  var list=recs||gjRecords(),set={},out=[];
  list.forEach(function(g){
    var p=(g&&g.person)||'';
    if(p&&!set[p]){set[p]=1;out.push(p);}
  });
  out.sort(function(a,b){return a<b?-1:1;});
  return out;
}
// 화면 상태(필터·보기)는 이 기기에만 남긴다(동기화 대상 아님)
function gjUi(){
  var u=readObjKey(GJ_UI_KEY);
  return{
    view:(u.view==='year'||u.view==='date')?u.view:'person',
    sort:(u.sort==='asc')?'asc':'desc',
    dir:(u.dir==='in'||u.dir==='out')?u.dir:'',
    year:(typeof u.year==='string')?u.year:'',
    rel:(GJ_RELS.indexOf(u.rel)>=0)?u.rel:'',
    kind:(GJ_KINDS.indexOf(u.kind)>=0)?u.kind:'',
    q:(typeof u.q==='string')?u.q:'',
    open:(typeof u.open==='string')?u.open:''
  };
}
function gjUiSet(k,v){
  var u=gjUi();u[k]=v;
  try{localStorage.setItem(GJ_UI_KEY,JSON.stringify(u));}catch(e){}
}
function setGjFilter(k,v){gjUiSet(k,v);renderGj();}
function switchGjView(v){gjUiSet('view',(v==='year'||v==='date')?v:'person');renderGj();}
// 정렬: 최신순(desc, 기본) / 오래된순(asc) — 인물별·연도별·날짜별 보기에 모두 적용
function setGjSort(v){gjUiSet('sort',v==='asc'?'asc':'desc');renderGj();}
function onGjQ(v){gjUiSet('q',v);renderGjList(gjUi());}
function onGjPersonToggle(el){
  if(!el)return;
  var name=el.getAttribute('data-name')||'';
  if(el.open)gjUiSet('open',name);
  else if(gjUi().open===name)gjUiSet('open','');
}
function gjFiltered(){
  var ui=gjUi();
  var kw=String(ui.q||'').trim().toLowerCase();
  return gjRecords().filter(function(g){
    if(!g)return false;
    if(ui.dir&&g.dir!==ui.dir)return false;
    if(ui.year&&String(g.date||'').slice(0,4)!==ui.year)return false;
    if(ui.rel&&g.rel!==ui.rel)return false;
    if(ui.kind&&g.kind!==ui.kind)return false;
    if(kw){
      var hay=[g.person,g.memo,g.place,g.gift,g.kind,g.rel,String(g.date||'').replace(/-/g,'.')].join(' ').toLowerCase();
      if(hay.indexOf(kw)<0)return false;
    }
    return true;
  }).sort(function(a,b){
    var da=a.date||'',db=b.date||'';
    if(da!==db)return (ui.sort==='asc')?((da<db)?-1:1):((da<db)?1:-1);
    var ia=String(a.id||''),ib=String(b.id||'');
    if(ia!==ib)return (ui.sort==='asc')?((ia<ib)?-1:1):((ia<ib)?1:-1);
    return 0;
  });
}
// 같은 금액의 가계부 거래 후보(±3일). 이미 노트에 연결된 거래는 빼고 준다.
function gjSuggestLinks(g,txs,recs){
  if(!g||g.txId)return[];
  var linked={};
  (recs||gjRecords()).forEach(function(r){if(r&&r.txId)linked[r.txId]=1;});
  var out=[];
  var arr=Array.isArray(txs)?txs:gjAllTxs();
  arr.forEach(function(t){
    if(!t||!t.id||linked[t.id])return;
    if(Math.round(Number(t.amount)||0)!==Math.round(Number(g.amount)||0))return;
    if(gjDayDiff(t.date,g.date)>3)return;
    if(g.dir==='in'){if(t.mid!=='수입')return;}
    else{if(t.mid!=='경조선물')return;}
    out.push(t);
  });
  out.sort(function(a,b){return gjDayDiff(a.date,g.date)-gjDayDiff(b.date,g.date);});
  return out.slice(0,3);
}
// 노트에 연결할 수 있는 거래 목록(최근 3년, 경조선물/수입). 이미 다른 노트에 연결된 거래는 표시만 하고 뺀다.
function gjLinkCandidates(g){
  var linked={};
  gjRecords().forEach(function(r){if(r&&r.txId&&(!g||r.id!==g.id))linked[r.txId]=1;});
  var since=String(Number(localToday().slice(0,4))-3)+'-01';
  var out=[];
  gjAllTxs().forEach(function(t){
    if(t.mid!=='경조선물'&&t.mid!=='수입')return;
    if(!t.date||t.date<since)return;
    if(linked[t.id])return;
    out.push(t);
  });
  out.sort(function(a,b){
    var da=gjDayDiff(a.date,g&&g.date),db=gjDayDiff(b.date,g&&g.date);
    if(da!==db)return da-db;
    return (a.date||'')<(b.date||'')?1:-1;
  });
  return out.slice(0,80);
}
function gjTxLabel(t){
  if(!t)return '';
  var d=String(t.date||'').replace(/-/g,'.');
  return d+' · '+ff(t.amount)+' · '+(t.memo||((t.mid||'')+'>'+(t.sub||'')));
}
function gjTxCatFor(dir){return dir==='in'?GJ_IN_CAT:GJ_OUT_CAT;}
function gjTxPayload(g){
  var cat=gjTxCatFor(g.dir);
  return{
    date:g.date,
    type:(g.dir==='in')?'수입':'지출',
    mid:cat.mid,
    sub:cat.sub,
    amount:Number(g.amount)||0,
    memo:[g.person,g.kind,g.place].filter(function(x){return !!x;}).join(' ').slice(0,60),
    payment:'',
    eval:(g.dir==='in')?'':'소비'
  };
}
// 노트 → 가계부 거래 새로 만들기. addTx 가 id 를 붙여 주므로 만든 id 를 돌려준다.
function gjCreateTx(g){
  var tx=gjTxPayload(g);
  addTx(tx);
  return tx.id||'';
}

/* ── 화면 ─────────────────────────────────────────────────────────────── */
// 전역 연/월 바로 경조사 노트는 자기 필터를 쓰므로 월 컨트롤(‹ gY gM ›)을 숨긴다(index.html 의 .ymc).
function syncYmBar(p){
  var els=document.querySelectorAll('.ymc');
  for(var i=0;i<els.length;i++){els[i].style.display=(p==='gj'||p==='pb')?'none':'';}
}
function renderGj(){
  if(!document.getElementById('pg-gj'))return;
  var ui=gjUi();
  var vids={person:'gj-view-person',year:'gj-view-year',date:'gj-view-date'};
  Object.keys(vids).forEach(function(k){
    var el=document.getElementById(vids[k]);
    if(el)el.classList[(ui.view===k)?'add':'remove']('on');
  });
  var sd=document.getElementById('gj-sort-desc'),sa=document.getElementById('gj-sort-asc');
  if(sd)sd.classList[(ui.sort==='desc')?'add':'remove']('on');
  if(sa)sa.classList[(ui.sort==='asc')?'add':'remove']('on');
  renderGjKpi();
  renderGjFilters(ui);
  renderGjList(ui);
}
function renderGjKpi(){
  var host=document.getElementById('d-gj-kpi');if(!host)return;
  var all=gjTotals(gjRecords());
  var cy=localToday().slice(0,4);
  var yr=gjTotals(gjRecords(),{year:cy});
  var dups=gjDuplicateLinkIds();
  var h='<div class="gj-kpis">'
    +'<div class="kpi"><div class="gj-k">누적 차액</div><div class="gj-v '+(all.net>0?'gj-vp':all.net<0?'gj-vn':'')+'">'+(all.net>0?'+':'')+ff(all.net)+'</div>'
      +'<div class="gj-s">받음 '+ff(all.inn)+' · 보냄 '+ff(all.out)+'</div></div>'
    +'<div class="kpi"><div class="gj-k">올해 '+gjEsc(cy)+'</div><div class="gj-v">'+yr.count+'건</div>'
      +'<div class="gj-s">보냄 '+ff(yr.out)+' · 받음 '+ff(yr.inn)+'</div></div>'
    +'<div class="kpi"><div class="gj-k">답례 필요</div><div class="gj-v '+(yr.pending?'gj-vw':'')+'">'+yr.pending+'건</div>'
      +'<div class="gj-s">올해 받은 기록 중 미완료</div></div>'
    +'<div class="kpi"><div class="gj-k">전체 기록</div><div class="gj-v">'+all.count+'건</div>'
      +'<div class="gj-s">'+gjYears(gjRecords()).length+'개 연도 · 노트 합계</div></div>'
  +'</div>';
  if(dups.length)h+='<div class="al wrn" style="font-size:12px;margin-top:8px">⚠️ 같은 가계부 기록에 노트가 두 건 연결돼 있어요('+dups.length+'건). 합계는 한 번만 세지만, 연결을 정리해 주세요.</div>';
  host.innerHTML=h;
}
function gjChip(field,val,label){
  var ui=gjUi();
  var on=String(ui[field]||'')===String(val||'');
  return '<button type="button" class="gj-chip'+(on?' on':'')+'" onclick="setGjFilter(\''+field+'\',\''+String(val).replace(/'/g,'')+'\')">'+gjEsc(label)+'</button>';
}
function renderGjFilters(ui){
  var host=document.getElementById('d-gj-filters');if(!host)return;
  var recs=gjRecords();
  var years=gjYears(recs);
  var h='<div class="gj-searchrow"><input id="gj-q" class="search-input gj-q" type="search" placeholder="🔎 이름·메모·장소 검색" value="'+gjEsc(ui.q)+'"></div>'
    +'<div class="gj-chiprows">'
    +'<div class="gj-chiprow">'+gjChip('dir','','전체')+gjChip('dir','out','📤 보냄')+gjChip('dir','in','📥 받음')+'</div>'
    +'<div class="gj-chiprow">'+gjChip('year','','전체 연도')+years.map(function(y){return gjChip('year',y,y+'년');}).join('')+'</div>'
    +'<div class="gj-chiprow">'+gjChip('rel','','관계 전체')+GJ_RELS.map(function(r){return gjChip('rel',r,r);}).join('')+'</div>'
    +'<div class="gj-chiprow">'+gjChip('kind','','행사 전체')+GJ_KINDS.map(function(k){return gjChip('kind',k,(GJ_KIND_ICON[k]||'')+k);}).join('')+'</div>'
    +'</div>';
  host.innerHTML=h;
  var q=document.getElementById('gj-q');
  if(q){
    q.oninput=function(){onGjQ(this.value);};
    // 다시 그려도 입력 중이던 글자·커서가 유지되게
    q.value=ui.q;
  }
}
function gjRowHtml(g,txm,dups){
  if(!g)return '';
  var ls=gjLinkState(g,txm);
  var isDup=!!(g.txId&&dups&&dups.indexOf(g.txId)>=0);
  var dirCls=(g.dir==='in')?'in':'out';
  var dd=String(g.date||'');
  var dt=dd.length>=10?(dd.slice(5,7)+'.'+dd.slice(8,10)):(dd||'—');
  var badges=[];
  if(g.syncMode==='auto_created'&&ls.state!=='missing')badges.push('<span class="gj-bdg gj-b-auto">자동 생성</span>');
  else if(g.syncMode==='linked'&&ls.state==='ok')badges.push('<span class="gj-bdg gj-b-link">거래 연결</span>');
  if(isDup)badges.push('<span class="gj-bdg gj-b-bad">중복 연결</span>');
  if(ls.state==='mismatch')badges.push('<button type="button" class="gj-bdg gj-b-warn" onclick="gjFixMismatch(\''+gjEsc(g.id)+'\')" title="가계부 기록과 금액·날짜가 달라요. 눌러서 노트를 거래에 맞추기">⚠️ 가계부와 다름</button>');
  if(ls.state==='missing'){
    badges.push('<button type="button" class="gj-bdg gj-b-bad" onclick="gjFixMissing(\''+gjEsc(g.id)+'\')" title="연결된 가계부 기록이 없어요. 눌러서 다시 만들기">⚠️ 거래 삭제됨 · 다시 만들기</button>');
    badges.push('<button type="button" class="gj-bdg gj-b-sug" onclick="gjUnlinkRow(\''+gjEsc(g.id)+'\')" title="연결만 풀고 노트는 남깁니다">연결 해제</button>');
  }
  if(g.dir==='in'&&!g.reply)badges.push('<span class="gj-bdg gj-b-reply">답례 필요</span>');
  var sug=(!g.txId&&g.amount>0)?gjSuggestLinks(g,txm):[];
  if(sug.length)badges.push('<button type="button" class="gj-bdg gj-b-sug" onclick="openGjEdit(\''+gjEsc(g.id)+'\')" title="같은 금액의 가계부 기록이 있어요. 수정 창에서 연결할 수 있어요">🔗 연결할 기록 있음</button>');
  var sub=[(GJ_KIND_ICON[g.kind]||'')+' '+g.kind,g.gift,g.place,g.memo].filter(function(x){return !!x;}).join(' · ');
  var h='<div class="gj-row">'
    +'<div class="gj-dt"><b>'+gjEsc(dt)+'</b><span class="gj-db '+dirCls+'">'+(g.dir==='in'?'받음':'보냄')+'</span></div>'
    +'<div class="gj-mainc"><div class="gj-tt">'+gjEsc(g.person||'이름 없음')+'</div>'
      +'<div class="gj-sub">'+gjEsc(sub)+'</div>'
      +(badges.length?'<div class="gj-bdgs">'+badges.join('')+'</div>':'')
    +'</div>'
    +'<div class="gj-amtc"><b class="gj-amt '+dirCls+'">'+(g.dir==='in'?'+':'-')+ff(g.amount)+'</b>'
      +'<span class="gj-rowbtns">'
      +(ls.tx?'<button type="button" class="btn bg2 bsm gj-ib" onclick="gjJumpTx(\''+gjEsc(g.id)+'\')" title="가계부 기록 열기" aria-label="가계부 기록 열기">📊</button>':'')
      +'<button type="button" class="btn bg2 bsm gj-ib" onclick="openGjEdit(\''+gjEsc(g.id)+'\')" title="수정" aria-label="수정">✏️</button>'
      +'</span></div>'
  +'</div>';
  return h;
}
// 날짜 표기: 올해면 '11.02', 다른 해면 '25.11.02' (요약 줄 좁은 곳용)
function gjMDD(d){
  var s=String(d||'');
  if(!/^\d{4}-\d{2}-\d{2}$/.test(s))return s||'—';
  var cy=localToday().slice(0,4);
  return (s.slice(0,4)===cy)?(Number(s.slice(5,7))+'.'+s.slice(8,10)):(s.slice(2,4)+'.'+Number(s.slice(5,7))+'.'+s.slice(8,10));
}
// 한 사람의 행사 유형별 건수(요약 배지용)
function gjKindCounts(list){
  var c={},out=[];
  (list||[]).forEach(function(g){var k=(g&&GJ_KINDS.indexOf(g.kind)>=0)?g.kind:'기타';c[k]=(c[k]||0)+1;});
  GJ_KINDS.forEach(function(k){if(c[k])out.push({k:k,n:c[k]});});
  return out;
}
function gjPersonListHtml(recs,txm,dups,ui){
  var sort=(ui&&ui.sort==='asc')?'asc':'desc';
  var groups={},order=[],last={};
  recs.forEach(function(g){
    var k=g.person||'(이름 없음)';
    if(!groups[k]){groups[k]=[];order.push(k);}
    groups[k].push(g);
    if(!last[k]||(g.date||'')>(last[k]||''))last[k]=g.date||'';
  });
  order.sort(function(a,b){
    if((last[a]||'')!==(last[b]||'')){
      if(sort==='asc')return (last[a]||'')<(last[b]||'')?-1:1;
      return (last[a]||'')<(last[b]||'')?1:-1;
    }
    return a<b?-1:1;
  });
  var h='';
  order.forEach(function(name){
    var list=groups[name].slice().sort(function(a,b){
      if((a.date||'')!==(b.date||''))return sort==='asc'?((a.date||'')<(b.date||'')?-1:1):((a.date||'')<(b.date||'')?1:-1);
      return String(a.id||'')<String(b.id||'')?-1:1;
    });
    var t=gjTotals(list);
    var rel='';
    for(var i=0;i<list.length;i++){if(list[i].rel&&list[i].rel!=='기타'){rel=list[i].rel;break;}}
    var open=(ui&&ui.open===name)?' open':'';
    // 요약 줄: 토글을 열지 않아도 최근 날짜·건수·행사 유형·보냄/받음이 보이게
    // (정렬을 오래된순으로 바꿔도 '최근'은 실제 가장 늦은 기록을 가리킨다)
    var recent={};
    for(var ri=0;ri<list.length;ri++){if(!recent.date||(list[ri].date||'')>(recent.date||''))recent=list[ri];}
    var rdir=(recent.dir==='in')?'in':'out';
    var rkind=(GJ_KINDS.indexOf(recent.kind)>=0)?recent.kind:'기타';
    var kinds=gjKindCounts(list);
    var kb=kinds.slice(0,3).map(function(x){
      return '<span class="gj-pk" title="'+gjEsc(x.k)+' '+x.n+'건">'+(GJ_KIND_ICON[x.k]||'')+'<b>'+x.n+'</b></span>';
    }).join('');
    if(kinds.length>3)kb+='<span class="gj-pk" title="그 밖의 행사">+'+(kinds.length-3)+'</span>';
    var amtH=(t.out?'<span class="gj-po">보냄 '+ff(t.out)+'</span>':'')+(t.inn?'<span class="gj-pi">받음 '+ff(t.inn)+'</span>':'');
    var h2='<details class="fold-card gj-person" data-name="'+gjEsc(name)+'"'+(open?' open':'')+' ontoggle="onGjPersonToggle(this)">'
      +'<summary><span class="gj-pname">'+gjEsc(name)+'</span>'
        +(rel?'<span class="gj-prel">'+gjEsc(rel)+'</span>':'')
        +'<span class="gj-psum"><b>'+t.count+'건</b>'
          +(recent.date?'<span class="gj-pdate" title="최근 기록 '+gjEsc(recent.date)+'">최근 '+gjEsc(gjMDD(recent.date))+'</span>':'')+'</span>'
        +'<span class="gj-pline">'
          +(recent.date?'<span class="gj-pdir '+rdir+'" title="최근 기록 · '+gjEsc(rkind)+' · '+(rdir==='in'?'받음':'보냄')+'">'+(rdir==='in'?'📥 받음':'📤 보냄')+'</span>':'')
          +(kb?'<span class="gj-pkinds">'+kb+'</span>':'')
          +amtH
          +'<b class="gj-pnet '+(t.net>0?'gj-vp':t.net<0?'gj-vn':'')+'">'+(t.net>0?'+':'')+ff(t.net)+'</b>'
        +'</span>'
      +'</summary>'
      +'<div class="gj-tl">'+list.map(function(g){return gjRowHtml(g,txm,dups);}).join('')+'</div>'
    +'</details>';
    h+=h2;
  });
  return h;
}
function gjYearListHtml(recs,txm,dups,ui){
  var sort=(ui&&ui.sort==='asc')?'asc':'desc';
  var groups={},years=[];
  recs.forEach(function(g){
    var y=String(g.date||'').slice(0,4)||'날짜없음';
    if(!groups[y]){groups[y]=[];years.push(y);}
    groups[y].push(g);
  });
  years.sort(function(a,b){return sort==='asc'?(a<b?-1:1):(a<b?1:-1);});
  var cy=localToday().slice(0,4);
  var h='';
  years.forEach(function(y){
    var list=groups[y].slice().sort(function(a,b){
      if((a.date||'')!==(b.date||''))return sort==='asc'?((a.date||'')<(b.date||'')?-1:1):((a.date||'')<(b.date||'')?1:-1);
      return String(a.id||'')<String(b.id||'')?-1:1;
    });
    var t=gjTotals(list);
    h+='<details class="fold-card gj-year"'+(y===cy?' open':'')+'>'
      +'<summary><span class="gj-pname">'+gjEsc(y)+'</span><span class="gj-prel">'+t.count+'건</span>'
      +'<span class="gj-psum"><span class="gj-po">보냄 '+ff(t.out)+'</span><span class="gj-pi">받음 '+ff(t.inn)+'</span>'
      +'<b class="'+(t.net>0?'gj-vp':t.net<0?'gj-vn':'')+'">'+(t.net>0?'+':'')+ff(t.net)+'</b></span></summary>'
      +'<div class="gj-tl">'+list.map(function(g){return gjRowHtml(g,txm,dups);}).join('')+'</div>'
    +'</details>';
  });
  return h;
}
// 날짜별 보기: 인물·연도로 접지 않고 모든 기록을 날짜순으로 바로 보여 준다(월 머리말로 구분).
function gjDateListHtml(recs,txm,dups,ui){
  var sort=(ui&&ui.sort==='asc')?'asc':'desc';
  var groups={},order=[];
  recs.forEach(function(g){
    var m=String(g.date||'').slice(0,7)||'날짜없음';
    if(!groups[m]){groups[m]=[];order.push(m);}
    groups[m].push(g);
  });
  order.sort(function(a,b){return sort==='asc'?(a<b?-1:1):(a<b?1:-1);});
  var h='';
  order.forEach(function(m){
    var list=groups[m];
    var t=gjTotals(list);
    var label=/^\d{4}-\d{2}$/.test(m)?(m.slice(0,4)+'년 '+Number(m.slice(5,7))+'월'):'날짜없음';
    var mt=[];
    if(t.out)mt.push('보냄 '+ff(t.out));
    if(t.inn)mt.push('받음 '+ff(t.inn));
    h+='<div class="card gj-month">'
      +'<div class="gj-mhead"><b>'+gjEsc(label)+'</b><span>'+list.length+'건</span>'
      +'<span class="gj-mamt">'+(mt.length?mt.join(' · '):'')+'</span></div>'
      +'<div class="gj-tl gj-mtl">'+list.map(function(g){return gjRowHtml(g,txm,dups);}).join('')+'</div>'
    +'</div>';
  });
  return h;
}
function renderGjList(ui){
  var host=document.getElementById('d-gj-list');if(!host)return;
  ui=ui||gjUi();
  var recs=gjFiltered();
  if(!recs.length){
    var any=gjRecords().length;
    host.innerHTML='<div class="card"><div class="gj-empty">'
      +(any?'🔎 조건에 맞는 기록이 없어요. 필터를 풀어 보세요.':'💐 아직 경조사 기록이 없어요.<br>오른쪽 아래 ＋ 로 첫 기록을 남겨 보세요.')
      +'</div></div>';
    return;
  }
  var txm=gjTxMap();
  var dups=gjDuplicateLinkIds(recs);
  host.innerHTML=(ui.view==='year')?gjYearListHtml(recs,txm,dups,ui)
    :(ui.view==='date')?gjDateListHtml(recs,txm,dups,ui)
    :gjPersonListHtml(recs,txm,dups,ui);
}

/* ── 입력/수정 창 ────────────────────────────────────────────────────── */
function gjBuildPersonList(){
  var dl=document.getElementById('gj-persons');if(!dl)return;
  dl.innerHTML=gjPersons(gjRecords()).map(function(p){return '<option value="'+gjEsc(p)+'"></option>';}).join('');
}
function setGjDir(d){
  var box=document.getElementById('gj-md');if(!box)return;
  box.setAttribute('data-dir',d==='in'?'in':'out');
  var o=document.getElementById('gj-dir-out'),i=document.getElementById('gj-dir-in');
  if(o)o.classList[d==='in'?'remove':'add']('on');
  if(i)i.classList[d==='in'?'add':'remove']('on');
}
function gjDirNow(){
  var box=document.getElementById('gj-md');
  return (box&&box.getAttribute('data-dir')==='in')?'in':'out';
}
function gjSetKind(k){
  // 선택된 행사 하나만 on
  var host=document.getElementById('gj-kinds');if(!host)return;
  host.setAttribute('data-kind',k);
  var btns=host.querySelectorAll('.gj-chip');
  for(var i=0;i<btns.length;i++){
    if(btns[i].getAttribute('data-k')===k)btns[i].classList.add('on');else btns[i].classList.remove('on');
  }
}
function gjKindNow(){
  var host=document.getElementById('gj-kinds');
  var k=host?host.getAttribute('data-kind'):'';
  return GJ_KINDS.indexOf(k)>=0?k:'기타';
}
function gjQuickAmt(v){
  var el=document.getElementById('gj-amt');
  if(!el)return;
  el.value=String(Number(v)||0);
  el.focus();
}
function onGjLinkMode(){
  var mode=gjLinkModeNow();
  var pick=document.getElementById('gj-link-pick');
  var note=document.getElementById('gj-link-note');
  if(pick)pick.style.display=(mode==='linked')?'block':'none';
  if(note){
    if(mode==='auto_created'){
      note.style.display='block';
      note.innerHTML='저장하면 <b>'+(gjDirNow()==='in'?'수입&gt;기타수입':'경조선물&gt;경조사')+'</b> 거래를 만들어 이 노트에 연결합니다. 가계부 합계에도 그 금액이 한 번 들어갑니다(노트 합계와는 따로 셉니다).';
    }else if(mode==='linked'){
      note.style.display='block';
      note.innerHTML='이미 있는 가계부 기록에 연결합니다. 금액·날짜는 <b>가계부 기록이 기준</b>이고, 노트는 인물·관계를 담당합니다.';
    }else{
      note.style.display='none';note.innerHTML='';
    }
  }
  if(mode==='linked')gjFillTxSelect(gjEditId?gjFind(gjEditId):null);
}
function gjLinkModeNow(){
  var rs=document.querySelectorAll('input[name="gj-linkmode"]');
  for(var i=0;i<rs.length;i++){if(rs[i].checked)return rs[i].value;}
  return 'record_only';
}
function gjFillTxSelect(g,keepTxId){
  var sel=document.getElementById('gj-txsel');if(!sel)return;
  var want=keepTxId||(g&&g.txId)||'';
  var cands=gjLinkCandidates(g||{});
  var h='<option value="">-- 가계부 기록 고르기 --</option>';
  if(want&&!cands.some(function(t){return t.id===want;})){
    var cur=gjTxMap()[want];
    if(cur)cands=[cur].concat(cands);
  }
  cands.forEach(function(t){h+='<option value="'+gjEsc(t.id)+'"'+(t.id===want?' selected':'')+'>'+gjEsc(gjTxLabel(t))+'</option>';});
  sel.innerHTML=h;
  var hint=document.getElementById('gj-txsel-hint');
  if(hint){
    var near=(g&&g.amount>0)?gjSuggestLinks({amount:g.amount,date:g.date||localToday(),dir:gjDirNow(),txId:''},null,null):[];
    hint.textContent=cands.length?(near.length?'💡 같은 금액·비슷한 날짜의 기록이 위에 있어요.':'최근 3년 경조선물·수입 기록입니다.'):'연결할 거래가 없어요. "자동 만들기"를 고르면 새로 만듭니다.';
  }
}
function setGjForm(g){
  document.getElementById('gj-date').value=(g&&g.date)?g.date:localToday();
  document.getElementById('gj-amt').value=String((g&&g.amount)||'');
  document.getElementById('gj-person').value=(g&&g.person)||'';
  document.getElementById('gj-rel').value=(g&&GJ_RELS.indexOf(g.rel)>=0)?g.rel:'지인';
  document.getElementById('gj-place').value=(g&&g.place)||'';
  document.getElementById('gj-gift').value=(g&&g.gift)||'';
  document.getElementById('gj-memo').value=(g&&g.memo)||'';
  document.getElementById('gj-reply').checked=!!(g&&g.reply);
  setGjDir((g&&g.dir==='in')?'in':'out');
  gjSetKind((g&&GJ_KINDS.indexOf(g.kind)>=0)?g.kind:'결혼');
  var mode=(g&&GJ_MODES.indexOf(g.syncMode)>=0)?g.syncMode:'auto_created';
  var rs=document.querySelectorAll('input[name="gj-linkmode"]');
  for(var i=0;i<rs.length;i++)rs[i].checked=(rs[i].value===mode);
  onGjLinkMode();
  if(mode==='linked')gjFillTxSelect(g||null,(g&&g.txId)||'');
  var res=document.getElementById('gj-md-res');if(res)res.innerHTML='';
  var syncBtn=document.getElementById('gj-sync-btn');
  if(syncBtn)syncBtn.style.display=(g&&g.txId)?'inline-flex':'none';
}
function openGjNew(prefill){
  gjEditId=null;
  var p=prefill||{};
  setGjForm({date:p.date||localToday(),dir:p.dir||'out',kind:p.kind||'결혼',rel:p.rel||'지인',amount:p.amount||0,
    person:p.person||'',place:p.place||'',gift:p.gift||'',memo:p.memo||'',reply:!!p.reply,
    // 새 기록의 기본값은 '가계부에도 자동 추가(auto_created)' — 직접 해제할 때만 노트 전용
    syncMode:p.syncMode||'auto_created',txId:p.txId||''});
  if(p.txId){gjFillTxSelect({txId:p.txId},p.txId);}
  var t=document.getElementById('gj-md-title');if(t)t.textContent='💐 경조사 기록 추가';
  var d=document.getElementById('gj-delbtn');if(d)d.style.display='none';
  gjBuildPersonList();
  document.getElementById('gj-md').classList.add('on');
  var amt=document.getElementById('gj-amt');
  if(amt&&!p.amount)setTimeout(function(){try{amt.focus();}catch(e){}},80);
}
function openGjEdit(id){
  var g=gjFind(id);if(!g)return;
  gjEditId=id;
  setGjForm(g);
  var t=document.getElementById('gj-md-title');if(t)t.textContent='✏️ 경조사 기록 수정';
  var d=document.getElementById('gj-delbtn');if(d)d.style.display='inline-flex';
  gjBuildPersonList();
  document.getElementById('gj-md').classList.add('on');
}
function saveGj(){
  var res=document.getElementById('gj-md-res');
  var date=document.getElementById('gj-date').value;
  var person=(document.getElementById('gj-person').value||'').trim();
  var amount=Number(document.getElementById('gj-amt').value)||0;
  var mode=gjLinkModeNow();
  var txId='';
  if(!/^\d{4}-\d{2}-\d{2}$/.test(date)){if(res)res.innerHTML='<span style="color:var(--rd)">⚠️ 날짜를 골라 주세요.</span>';return;}
  if(amount<=0||Math.floor(amount)!==amount){if(res)res.innerHTML='<span style="color:var(--rd)">⚠️ 금액은 0보다 큰 원 단위로 넣어 주세요.</span>';return;}
  if(!person){if(res)res.innerHTML='<span style="color:var(--rd)">⚠️ 인물 이름을 넣어 주세요.</span>';return;}
  if(mode==='linked'){
    var sel=document.getElementById('gj-txsel');
    txId=sel?sel.value:'';
    if(!txId){if(res)res.innerHTML='<span style="color:var(--rd)">⚠️ 연결할 가계부 기록을 골라 주세요. 없으면 "자동 만들기"를 선택하세요.</span>';return;}
    var other=gjRecordForTx(txId);
    if(other&&other.id!==gjEditId){if(res)res.innerHTML='<span style="color:var(--rd)">⚠️ 그 기록은 이미 "'+gjEsc(other.person||'이름 없음')+'" 노트에 연결돼 있어요.</span>';return;}
  }
  var rec={
    id:gjEditId||'',
    date:date,
    dir:gjDirNow(),
    kind:gjKindNow(),
    person:person,
    rel:document.getElementById('gj-rel').value||'기타',
    amount:amount,
    gift:(document.getElementById('gj-gift').value||'').trim(),
    place:(document.getElementById('gj-place').value||'').trim(),
    memo:(document.getElementById('gj-memo').value||'').trim(),
    reply:!!document.getElementById('gj-reply').checked,
    txId:txId,
    syncMode:mode
  };
  var prev=gjEditId?gjFind(gjEditId):null;
  var wasAuto=!!(prev&&prev.syncMode==='auto_created');
  // 자동 생성 노트를 고치는 경우: 연결된 거래를 새로 만들지 않고 그 거래를 고친다.
  if(mode==='auto_created'&&!txId&&prev&&prev.txId)txId=prev.txId;
  var createdTx=false,updatedTx=false;
  if(mode==='auto_created'){
    if(!txId){
      txId=gjCreateTx(rec);
      rec.txId=txId;createdTx=true;
    }else if(wasAuto){
      // 이 노트가 만든 거래라면 금액·날짜·메모를 함께 맞춘다(노트가 주인).
      var payload=gjTxPayload(rec);
      updateTx(txId,{date:payload.date,amount:payload.amount,memo:payload.memo,mid:payload.mid,sub:payload.sub,type:payload.type,eval:payload.eval});
      updatedTx=true;
    }
  }
  if(mode!=='linked')rec.txId=txId;
  var saved=gjUpsert(rec);
  closeMd('gj-md');
  renderGj();
  var msg=createdTx?'✅ 저장하고 가계부 기록도 만들었어요.':(updatedTx?'✅ 저장하고 가계부 기록도 맞췄어요.':'✅ 저장했어요.');
  showToast(msg);
  // 연결은 했는데 금액·날짜가 다르면 바로 알려 준다(노트는 거래 기준으로 맞추는 게 기본)
  if(mode==='linked'){
    var ls=gjLinkState(saved);
    if(ls.state==='mismatch'){
      showToastAction('⚠️ 노트와 가계부 기록의 금액·날짜가 달라요.','가계부 기준으로 맞추기',function(){gjFixMismatch(saved.id,true);});
    }
  }
}
function deleteGj(){
  if(!gjEditId)return;
  var g=gjFind(gjEditId);if(!g)return;
  var ls=gjLinkState(g);
  var msg='이 경조사 기록을 삭제할까요?';
  if(ls.tx)msg+='\n\n연결된 가계부 기록('+ff(ls.tx.amount)+')은 그대로 두고 연결만 끊습니다.';
  if(!confirm(msg))return;
  gjDeleteRec(gjEditId);
  var txId=g.txId;
  gjEditId=null;
  closeMd('gj-md');
  renderGj();
  if(ls.tx){
    showToastAction('🗑️ 노트를 지웠어요. 가계부 기록은 남아 있어요.','가계부 기록도 삭제',function(){
      if(!confirm('가계부 기록까지 지울까요?\n'+gjTxLabel(ls.tx)))return;
      deleteTx(txId);
      renderGj();
      showToast('🗑️ 가계부 기록도 지웠어요.');
    });
  }else{
    showToast('🗑️ 삭제했어요.');
  }
}
// 노트 → 연결된 거래로 점프(수정 창 열기)
function gjJumpTx(id){
  var g=gjFind(id);if(!g||!g.txId)return;
  var txId=g.txId;
  closeMd('gj-md');
  go('inp');
  openEdit(txId);
}
// 거래 → 노트로 점프(수정 창에 붙인 버튼)
function gjFromTxEdit(){
  if(!editId)return;
  var tx=(loadDB().txs||[]).find(function(t){return t.id===editId;});
  if(!tx)return;
  var g=gjRecordForTx(tx.id);
  closeMd('edit-md');
  go('gj');
  if(g){openGjEdit(g.id);}
  else{
    openGjNew({date:tx.date,dir:tx.type==='수입'?'in':'out',amount:Number(tx.amount)||0,kind:'기타',
      syncMode:'linked',txId:tx.id,memo:tx.memo||''});
    showToast('💐 이 거래에 연결할 노트를 만듭니다.');
  }
}
// 노트를 가계부 기록에 맞추기(금액·날짜). asToast=true 면 확인 없이 바로.
function gjFixMismatch(id,asToast){
  var g=gjFind(id);if(!g)return;
  var ls=gjLinkState(g);
  if(!ls.tx)return;
  var msg='노트의 금액·날짜를 가계부 기록에 맞출까요?\n\n가계부: '+gjTxLabel(ls.tx)+'\n노트: '+g.date+' · '+ff(g.amount);
  if(!asToast&&!confirm(msg))return;
  var upd=Object.assign({},g,{date:ls.tx.date,amount:Number(ls.tx.amount)||0});
  gjUpsert(upd);
  renderGj();
  showToast('✅ 가계부 기록에 맞췄어요.');
}
// 연결된 거래가 사라졌을 때: 같은 내용으로 다시 만들기
function gjFixMissing(id){
  var g=gjFind(id);if(!g)return;
  if(!confirm('연결된 가계부 기록이 없어요.\n같은 내용으로 다시 만들까요?\n\n'+g.date+' · '+ff(g.amount)))return;
  var txId=gjCreateTx(g);
  var upd=Object.assign({},g,{txId:txId,syncMode:'auto_created'});
  gjUpsert(upd);
  renderGj();
  showToast('✅ 가계부 기록을 다시 만들었어요.');
}
function gjUnlinkRow(id){
  var r=gjUnlink(id);
  if(r){renderGj();showToast('🔓 연결을 풀었어요. 노트는 그대로 있어요.');}
}
// 수정 창: 노트 값을 거래에도 반영(노트가 기준일 때)
function gjPushToTx(){
  if(!gjEditId)return;
  var g=gjFind(gjEditId);if(!g||!g.txId)return;
  var date=document.getElementById('gj-date').value;
  var amount=Number(document.getElementById('gj-amt').value)||0;
  if(!confirm('가계부 기록의 금액·날짜도 이 노트 값으로 바꿀까요?\n\n'+date+' · '+ff(amount)))return;
  updateTx(g.txId,{date:date,amount:amount});
  var upd=Object.assign({},g,{date:date,amount:amount});
  gjUpsert(upd);
  closeMd('gj-md');renderGj();
  showToast('✅ 가계부 기록도 함께 고쳤어요.');
}

/* ── CSV/엑셀 일괄 가져오기 ──────────────────────────────────────────── */
var GJ_CSV_COLS={
  date:['일자','날짜','date','Date'],
  person:['성명','이름','인물','person','name'],
  dir:['구분','방향','dir'],
  kind:['행사','경조사','종류','kind'],
  amount:['금액','amount'],
  rel:['관계','rel'],
  memo:['메모','비고','memo'],
  place:['장소','place'],
  gift:['화환','물품','gift']
};
function gjCsvSplit(text,sep){
  var rows=[],row=[],cur='',q=false,i=0,s=String(text||'');
  while(i<s.length){
    var ch=s.charAt(i);
    if(q){
      if(ch==='"'&&s.charAt(i+1)==='"'){cur+='"';i+=2;continue;}
      if(ch==='"'){q=false;i++;continue;}
      cur+=ch;i++;continue;
    }
    if(ch==='"'){q=true;i++;continue;}
    if(ch===sep){row.push(cur);cur='';i++;continue;}
    if(ch==='\n'){row.push(cur);rows.push(row);row=[];cur='';i++;continue;}
    if(ch==='\r'){i++;continue;}
    cur+=ch;i++;
  }
  if(cur!==''||row.length){row.push(cur);rows.push(row);}
  return rows;
}
function gjCsvNum(v){
  var s=String(v==null?'':v).replace(/[,\s원₩]/g,'');
  if(!s)return 0;
  var n=Number(s);
  return isFinite(n)?Math.round(n):NaN;
}
function gjCsvDate(v){
  var s=String(v==null?'':v).trim();
  var m=s.match(/^(\d{4})[.\-/](\d{1,2})[.\-/](\d{1,2})$/);
  if(m)return m[1]+'-'+String(m[2]).padStart(2,'0')+'-'+String(m[3]).padStart(2,'0');
  m=s.match(/^(\d{4})(\d{2})(\d{2})$/);
  if(m)return m[1]+'-'+m[2]+'-'+m[3];
  return '';
}
function gjCsvDir(v){
  var s=String(v==null?'':v).trim().toLowerCase();
  if(s==='받음'||s==='수입'||s==='in'||s==='입금'||s==='들어옴')return 'in';
  if(s==='보냄'||s==='지출'||s==='out'||s==='출금'||s==='나감')return 'out';
  return '';
}
// 표 → 레코드. 헤더 이름으로 칸을 찾고, 못 찾으면 순서(일자·성명·구분·행사·금액·관계·메모)로 본다.
function gjCsvMap(text){
  var raw=String(text||'').replace(/^\uFEFF/,'');
  var sep=text.indexOf('\t')>=0?'\t':',';
  var rows=gjCsvSplit(raw,sep).filter(function(r){return r.some(function(c){return String(c).trim()!=='';});});
  if(!rows.length)return{rows:[],ok:[],errors:[]};
  var head=rows[0].map(function(h){return String(h).trim();});
  var idx={};
  Object.keys(GJ_CSV_COLS).forEach(function(k){
    for(var i=0;i<head.length;i++){if(GJ_CSV_COLS[k].indexOf(head[i])>=0){idx[k]=i;return;}}
  });
  var hasHead=Object.keys(idx).length>=2;
  var order=['date','person','dir','kind','amount','rel','memo'];
  if(!hasHead){order.forEach(function(k,i){idx[k]=i;});}
  var out=[],ok=[],errors=[];
  var start=hasHead?1:0;
  for(var r=start;r<rows.length;r++){
    var cells=rows[r];
    var cell=function(k){var i=idx[k];return (i===undefined||i<0)?'':String(cells[i]==null?'':cells[i]).trim();};
    var rec={
      date:gjCsvDate(cell('date')),
      person:cell('person'),
      dir:gjCsvDir(cell('dir'))||'out',
      kind:GJ_KINDS.indexOf(cell('kind'))>=0?cell('kind'):'기타',
      amount:gjCsvNum(cell('amount')),
      rel:GJ_RELS.indexOf(cell('rel'))>=0?cell('rel'):'기타',
      place:cell('place'),
      gift:cell('gift'),
      memo:cell('memo'),
      syncMode:'record_only',   // 일괄 가져오기는 기록 전용이 기본(이중 집계 방지) — 사용자가 건별로 연결한다
      txId:'',
      reply:false
    };
    var errs=[];
    if(!rec.date)errs.push('날짜');
    if(!rec.person)errs.push('성명');
    if(!(rec.amount>0))errs.push('금액');
    var item={line:r+1,rec:rec,errors:errs};
    out.push(item);
    if(errs.length)errors.push(item);else ok.push(item);
  }
  return{rows:out,ok:ok,errors:errors,sep:sep,headered:hasHead};
}
function gjCsvDupCount(recs){
  var have={};
  gjRecords().forEach(function(g){have[(g.date||'')+'|'+(g.person||'')+'|'+(g.amount||0)]=1;});
  var n=0;
  recs.forEach(function(it){if(have[(it.rec.date||'')+'|'+(it.rec.person||'')+'|'+(it.rec.amount||0)])n++;});
  return n;
}
function openGjCsv(){
  var box=document.getElementById('gj-csv-md');if(!box)return;
  var ta=document.getElementById('gj-csv-text');if(ta)ta.value='';
  var pv=document.getElementById('gj-csv-prev');if(pv)pv.innerHTML='';
  box.classList.add('on');
}
function previewGjCsv(){
  var ta=document.getElementById('gj-csv-text');
  var pv=document.getElementById('gj-csv-prev');
  var res=gjCsvMap(ta?ta.value:'');
  gjCsvRows=res;
  if(!res.rows.length){if(pv)pv.innerHTML='<div class="al wrn" style="font-size:12px">읽을 줄이 없어요. 엑셀에서 복사(열 포함)해 붙여넣어 주세요.</div>';return;}
  var dups=gjCsvDupCount(res.ok);
  var h='<div class="al '+(res.errors.length?'wrn':'inf')+'" style="font-size:12px">총 '+res.rows.length+'줄 · 저장 가능 '+res.ok.length+'건'
    +(res.errors.length?' · 오류 '+res.errors.length+'줄':'')
    +(dups?' · 이미 있는 기록과 같은 내용 '+dups+'건':'')
    +'</div>';
  h+='<div class="gj-csv-tb">';
  res.rows.slice(0,30).forEach(function(it){
    h+='<div class="gj-csv-r'+(it.errors.length?' bad':'')+'">'
      +'<span class="gj-csv-l">'+it.line+'</span>'
      +'<span class="gj-csv-c">'+(it.rec.date||'—')+' · '+gjEsc(it.rec.person||'—')+' · '+(it.rec.dir==='in'?'받음':'보냄')+' · '+gjEsc(it.rec.kind)+' · '+ff(it.rec.amount)+'</span>'
      +(it.errors.length?'<span class="gj-csv-e">'+it.errors.join('·')+' 빠짐</span>':'')
    +'</div>';
  });
  if(res.rows.length>30)h+='<div class="gj-csv-more">… 외 '+(res.rows.length-30)+'줄</div>';
  h+='</div>';
  if(pv)pv.innerHTML=h;
}
function importGjCsv(){
  var res=gjCsvRows;
  if(!res||!res.ok.length){showToast('⚠️ 먼저 미리보기를 눌러 주세요.');return;}
  var skipDup=!!(document.getElementById('gj-csv-skip')&&document.getElementById('gj-csv-skip').checked);
  var have={};
  gjRecords().forEach(function(g){have[(g.date||'')+'|'+(g.person||'')+'|'+(g.amount||0)]=1;});
  var db=loadDB();
  if(!Array.isArray(db.gj))db.gj=[];
  var now=new Date().toISOString(),n=0,skip=0;
  res.ok.forEach(function(it){
    var key=(it.rec.date||'')+'|'+(it.rec.person||'')+'|'+(it.rec.amount||0);
    if(skipDup&&have[key]){skip++;return;}
    var rec=gjSanitizeRecord(it.rec);
    rec.id=gjNewId();rec.created_at=now;rec.updated_at=now;
    db.gj.push(rec);have[key]=1;n++;
  });
  saveDB(db);
  closeMd('gj-csv-md');
  renderGj();
  showToast('✅ '+n+'건 가져왔어요.'+(skip?' (중복 '+skip+'건 건너뜀)':''));
}
// 붙여넣기 파일 선택(.csv/.txt)
function gjCsvFile(ev){
  var f=ev&&ev.target&&ev.target.files&&ev.target.files[0];
  if(!f)return;
  var rd=new FileReader();
  rd.onload=function(){
    var ta=document.getElementById('gj-csv-text');
    if(ta)ta.value=String(rd.result||'');
    previewGjCsv();
  };
  rd.readAsText(f,'utf-8');
  try{ev.target.value='';}catch(e){}
}


/* ══════════════════════════════════════════════════════════════════════════
   📔 플래너북 수지 (pb) — 2026-12-08
   ─ 플래너북(SaaS 사업)에 나간 돈과 들어온 돈만 따로 모으는 사업장부.
   ─ 저장: db.pb 배열(3-way 병합 대상 — SYNC_COLS 에 'pb' 로 등록해야 기기 간에 합쳐진다)
   ─ 가계부(txs)와 섞지 않는다. 이 화면의 금액은 전체·월별·예산·자산 합계에 더하지 않는다
     (경조사 노트와 같은 원칙 — 이중 집계를 막고 생활비 통계를 흔들지 않는다).
   ─ 금액은 원 단위 정수, 날짜는 YYYY-MM-DD. 월 단위 필터는 화면 안 칩으로 한다.
   ══════════════════════════════════════════════════════════════════════════ */
var PB_OUT_CATS=['서버/GCP','도메인','AI/구독','마케팅/홍보','외주','기타'];
var PB_IN_CATS=['월구독','B2B/팀','기타'];
var PB_CAT_ICON={'서버/GCP':'🖥️','도메인':'🌐','AI/구독':'🤖','마케팅/홍보':'📣','외주':'🧑‍💻','월구독':'🔁','B2B/팀':'🏢','기타':'📦'};
var PB_UI_KEY='gaegyebu_pb_ui';
var pbEditId=null;

function pbEsc(s){return escCatHtml(s==null?'':String(s));}
function pbCats(dir){return dir==='in'?PB_IN_CATS:PB_OUT_CATS;}
function pbCatIcon(c){return PB_CAT_ICON[c]||'📦';}
function pbNewId(){return 'pb'+mkId();}
// 한 건의 모양 보정. 값이 이상해도 지우지 않고 기본값으로 맞춘다(데이터는 사용자 것).
function pbSanitizeRecord(r){
  if(!isPlainObj(r))r={};
  var o={};
  o.id=(typeof r.id==='string'&&r.id)?r.id:String(r.id==null?'':r.id);
  o.date=(typeof r.date==='string')?r.date.slice(0,10):'';
  o.dir=(r.dir==='in')?'in':'out';
  var cats=pbCats(o.dir)||[];
  o.cat=(cats.indexOf(r.cat)>=0)?r.cat:'기타';
  o.title=(typeof r.title==='string')?r.title:(r.title==null||typeof r.title==='object'?'':String(r.title));
  var amt=Number(r.amount);
  o.amount=isFinite(amt)?Math.max(0,Math.round(amt)):0;
  o.pay=(o.dir==='in')?'':((typeof r.pay==='string')?r.pay:(r.pay==null||typeof r.pay==='object'?'':String(r.pay)));
  o.memo=(typeof r.memo==='string')?r.memo:(r.memo==null||typeof r.memo==='object'?'':String(r.memo));
  o.created_at=(typeof r.created_at==='string')?r.created_at:'';
  o.updated_at=(typeof r.updated_at==='string')?r.updated_at:'';
  return o;
}
function pbRecords(){
  var db=loadDBRO();
  return Array.isArray(db.pb)?db.pb:[];
}
function pbFind(id){
  var a=pbRecords();
  for(var i=0;i<a.length;i++){if(a[i]&&a[i].id===id)return a[i];}
  return null;
}
// 저장(있으면 고치고, 없으면 새로). 반환값은 저장된 레코드.
function pbUpsert(rec){
  var db=loadDB();
  if(!Array.isArray(db.pb))db.pb=[];
  var r=pbSanitizeRecord(rec);
  var now=new Date().toISOString();
  if(!r.id)r.id=pbNewId();
  var idx=-1;
  for(var i=0;i<db.pb.length;i++){if(db.pb[i]&&db.pb[i].id===r.id){idx=i;break;}}
  r.updated_at=now;
  if(idx>=0){
    if(!r.created_at)r.created_at=db.pb[idx].created_at||now;
    db.pb[idx]=r;
  }else{
    if(!r.created_at)r.created_at=now;
    db.pb.push(r);
  }
  saveDB(db);
  return r;
}
function pbDeleteRec(id){
  var db=loadDB();
  db.pb=(db.pb||[]).filter(function(r){return r&&r.id!==id;});
  saveDB(db);
}
// 합계: 기간(월) 필터는 부르는 쪽에서 목록을 잘라 넘긴다.
function pbTotals(recs){
  var list=recs||pbRecords();
  var t={out:0,inn:0,net:0,count:0,outN:0,innN:0};
  list.forEach(function(r){
    if(!r)return;
    var a=Number(r.amount)||0;
    t.count++;
    if(r.dir==='in'){t.inn+=a;t.innN++;}
    else{t.out+=a;t.outN++;}
  });
  t.net=t.inn-t.out;
  return t;
}
function pbMonthKey(d){var s=String(d||'');return /^\d{4}-\d{2}/.test(s)?s.slice(0,7):'';}
function pbMonthLabel(ym){
  var s=String(ym||'');
  if(!/^\d{4}-\d{2}$/.test(s))return '날짜 없음';
  return s.slice(0,4)+'년 '+Number(s.slice(5,7))+'월';
}
function pbMonthChipLabel(ym){
  var s=String(ym||'');
  if(!/^\d{4}-\d{2}$/.test(s))return '날짜 없음';
  var cy=localToday().slice(0,4);
  return (s.slice(0,4)===cy)?(Number(s.slice(5,7))+'월'):(s.slice(2,4)+'.'+Number(s.slice(5,7)));
}
// 월별 집계(최신 달 먼저). 달마다 건수·수입·지출·순수익.
function pbMonthRows(recs){
  var list=recs||pbRecords(),map={},order=[];
  list.forEach(function(r){
    if(!r)return;
    var k=pbMonthKey(r.date);
    if(!map[k]){map[k]={ym:k,out:0,inn:0,net:0,count:0,outN:0,innN:0};order.push(k);}
    var m=map[k],a=Number(r.amount)||0;
    m.count++;
    if(r.dir==='in'){m.inn+=a;m.innN++;}else{m.out+=a;m.outN++;}
    m.net=m.inn-m.out;
  });
  order.sort(function(a,b){return a<b?1:(a>b?-1:0);});
  return order.map(function(k){return map[k];});
}
// 필터 칩에 쓸 달 목록(기록이 있는 달 + 이번 달, 최신 먼저)
function pbMonths(recs){
  var set={},out=[];
  pbMonthRows(recs).forEach(function(m){if(m.ym&&!set[m.ym]){set[m.ym]=1;out.push(m.ym);}});
  var cm=pbMonthKey(localToday());
  if(cm&&!set[cm])out.push(cm);
  out.sort(function(a,b){return a<b?1:(a>b?-1:0);});
  return out;
}
// 카테고리 집계(금액 큰 순). dir 을 주면 그 방향만.
function pbCatRows(recs,dir){
  var list=recs||pbRecords(),map={},out=[];
  list.forEach(function(r){
    if(!r)return;
    if(dir&&r.dir!==dir)return;
    var c=r.cat||'기타';
    if(!map[c]){map[c]={cat:c,amount:0,n:0};out.push(map[c]);}
    map[c].amount+=Number(r.amount)||0;
    map[c].n++;
  });
  out.sort(function(a,b){
    if(b.amount!==a.amount)return b.amount-a.amount;
    return a.cat<b.cat?-1:1;
  });
  return out;
}
// 화면 상태(필터)는 이 기기에만 남긴다(동기화 대상 아님)
function pbUi(){
  var u=readObjKey(PB_UI_KEY);
  return{
    dir:(u.dir==='in'||u.dir==='out')?u.dir:'',
    month:(typeof u.month==='string')?u.month:'',
    q:(typeof u.q==='string')?u.q:''
  };
}
function pbUiSet(k,v){
  var u=pbUi();u[k]=v;
  try{localStorage.setItem(PB_UI_KEY,JSON.stringify(u));}catch(e){}
}
function setPbFilter(k,v){pbUiSet(k,typeof v==='string'?v:'');renderPb();}
function onPbQ(v){pbUiSet('q',v);renderPbList(pbUi());}
function pbFiltered(){
  var ui=pbUi();
  var kw=String(ui.q||'').trim().toLowerCase();
  return pbRecords().filter(function(r){
    if(!r)return false;
    if(ui.dir&&r.dir!==ui.dir)return false;
    if(ui.month&&pbMonthKey(r.date)!==ui.month)return false;
    if(kw){
      var hay=[r.title,r.cat,r.pay,r.memo,String(r.date||'').replace(/-/g,'.')].join(' ').toLowerCase();
      if(hay.indexOf(kw)<0)return false;
    }
    return true;
  }).sort(function(a,b){
    var da=a.date||'',db=b.date||'';
    if(da!==db)return da<db?1:-1;
    var ia=String(a.id||''),ib=String(b.id||'');
    if(ia!==ib)return ia<ib?1:-1;
    return 0;
  });
}

/* ── 화면 ─────────────────────────────────────────────────────────────── */
function renderPb(){
  if(!document.getElementById('pg-pb'))return;
  var ui=pbUi();
  renderPbKpi(ui);
  renderPbFilters(ui);
  renderPbMonthly(ui);
  renderPbCats(ui);
  renderPbList(ui);
}
function renderPbKpi(ui){
  var host=document.getElementById('d-pb-kpi');if(!host)return;
  ui=ui||pbUi();
  var all=pbTotals(pbRecords());
  var scoped=ui.month?pbRecords().filter(function(r){return pbMonthKey(r.date)===ui.month;}):pbRecords();
  var t=pbTotals(scoped);
  var scope=ui.month?pbMonthLabel(ui.month):'전체 기간';
  var h='<div class="pb-kpis">'
    +'<div class="kpi"><div class="pb-k">순수익 · '+pbEsc(scope)+'</div><div class="pb-v '+(t.net>0?'pb-vp':t.net<0?'pb-vn':'')+'">'+(t.net>0?'+':'')+ff(t.net)+'</div>'
      +'<div class="pb-s">수입 '+ff(t.inn)+' · 지출 '+ff(t.out)+'</div></div>'
    +'<div class="kpi"><div class="pb-k">총수입</div><div class="pb-v pb-vp">'+ff(t.inn)+'</div>'
      +'<div class="pb-s">'+t.innN+'건'+(t.inn&&!ui.month?' · 월평균 '+ff(t.inn/(pbMonthRows(scoped).length||1)):'')+'</div></div>'
    +'<div class="kpi"><div class="pb-k">총지출</div><div class="pb-v">'+ff(t.out)+'</div>'
      +'<div class="pb-s">'+t.outN+'건'+(t.out&&!ui.month?' · 월평균 '+ff(t.out/(pbMonthRows(scoped).length||1)):'')+'</div></div>'
    +'<div class="kpi"><div class="pb-k">누적 순수익</div><div class="pb-v '+(all.net>0?'pb-vp':all.net<0?'pb-vn':'')+'">'+(all.net>0?'+':'')+ff(all.net)+'</div>'
      +'<div class="pb-s">기록 '+all.count+'건 · 수입 '+ff(all.inn)+'</div></div>'
  +'</div>';
  h+='<div class="pb-note">📔 플래너북 사업장부예요. 여기 금액은 가계부 전체·예산·자산 합계에 더하지 않아요(이중 집계 방지).</div>';
  host.innerHTML=h;
}
function pbChip(field,val,label){
  var ui=pbUi();
  var on=String(ui[field]||'')===String(val||'');
  return '<button type="button" class="pb-chip'+(on?' on':'')+'" onclick="setPbFilter(\''+field+'\',\''+String(val).replace(/'/g,'')+'\')">'+pbEsc(label)+'</button>';
}
function renderPbFilters(ui){
  var host=document.getElementById('d-pb-filters');if(!host)return;
  ui=ui||pbUi();
  var months=pbMonths(pbRecords());
  // 고른 달의 기록을 모두 지웠을 때도 칩이 보이게(고른 달을 목록에 끼워 넣는다)
  if(ui.month&&months.indexOf(ui.month)<0)months=[ui.month].concat(months);
  var h='<div class="pb-searchrow"><input id="pb-q" class="search-input pb-q" type="search" placeholder="🔎 항목·메모·결제수단 검색" value="'+pbEsc(ui.q)+'"></div>'
    +'<div class="pb-chiprows">'
    +'<div class="pb-chiprow">'+pbChip('dir','','전체')+pbChip('dir','in','📥 수입')+pbChip('dir','out','📤 지출')+'</div>'
    +'<div class="pb-chiprow">'+pbChip('month','','전체 기간')+months.map(function(m){return pbChip('month',m,pbMonthChipLabel(m));}).join('')+'</div>'
    +'</div>';
  host.innerHTML=h;
  var q=document.getElementById('pb-q');
  if(q){q.oninput=function(){onPbQ(this.value);};q.value=ui.q;}
}
function renderPbMonthly(ui){
  var host=document.getElementById('d-pb-monthly');if(!host)return;
  ui=ui||pbUi();
  var rows=pbMonthRows(pbRecords());
  if(!rows.length){
    host.innerHTML='';
    return;
  }
  var all=pbTotals(pbRecords());
  var h='<div class="card"><div class="card-title">📅 월별 수지 <span class="sub">· 달을 누르면 그 달만 봐요</span></div>'
    +'<div class="pb-tbwrap"><table class="pb-tb"><thead><tr><th>월</th><th>수입</th><th>지출</th><th>순수익</th></tr></thead><tbody>';
  rows.forEach(function(m){
    var on=(ui.month&&ui.month===m.ym)?' pb-on':'';
    var label=m.ym?pbMonthLabel(m.ym):'날짜 없음';
    h+='<tr class="pb-clk'+on+'" onclick="setPbFilter(\'month\',\''+pbEsc(m.ym)+'\')" title="'+pbEsc(label)+'만 보기">'
      +'<td>'+pbEsc(m.ym?pbMonthChipLabel(m.ym):'—')+'</td>'
      +'<td>'+(m.inn?ff(m.inn):'—')+'</td>'
      +'<td>'+(m.out?ff(m.out):'—')+'</td>'
      +'<td class="'+(m.net>0?'pb-vp':m.net<0?'pb-vn':'')+'">'+(m.net>0?'+':'')+ff(m.net)+'</td>'
    +'</tr>';
  });
  h+='</tbody><tfoot><tr><td>전체</td><td>'+ff(all.inn)+'</td><td>'+ff(all.out)+'</td><td class="'+(all.net>0?'pb-vp':all.net<0?'pb-vn':'')+'">'+(all.net>0?'+':'')+ff(all.net)+'</td></tr></tfoot></table></div></div>';
  host.innerHTML=h;
}
function pbCatCardHtml(title,list,total,dirCls){
  var h='<div class="card"><div class="card-title">'+title+'</div>';
  if(!list.length){
    h+='<div class="pb-catempty">기록이 없어요.</div></div>';
    return h;
  }
  list.forEach(function(c){
    var pct=total>0?Math.round(c.amount/total*100):0;
    h+='<div class="pb-cat">'
      +'<div class="pb-cat-h"><span>'+pbCatIcon(c.cat)+' '+pbEsc(c.cat)+'</span><b>'+ff(c.amount)+'</b></div>'
      +'<div class="pb-bar '+dirCls+'"><i style="width:'+Math.max(pct,2)+'%"></i></div>'
      +'<div class="pb-cat-s">'+c.n+'건 · '+pct+'%</div>'
    +'</div>';
  });
  h+='</div>';
  return h;
}
function renderPbCats(ui){
  var host=document.getElementById('d-pb-cats');if(!host)return;
  ui=ui||pbUi();
  var list=pbFiltered();
  var outs=pbCatRows(list,'out'),inns=pbCatRows(list,'in');
  var sumOut=0,sumIn=0;
  outs.forEach(function(c){sumOut+=c.amount;});
  inns.forEach(function(c){sumIn+=c.amount;});
  var scope=ui.month?pbMonthLabel(ui.month):'전체 기간';
  host.innerHTML='<div class="pb-cats2">'
    +pbCatCardHtml('📤 지출 구성 <span class="sub">· '+pbEsc(scope)+'</span>',outs,sumOut,'out')
    +pbCatCardHtml('📥 수입 구성 <span class="sub">· '+pbEsc(scope)+'</span>',inns,sumIn,'in')
  +'</div>';
}
function pbMDD(d){
  var s=String(d||'');
  if(!/^\d{4}-\d{2}-\d{2}$/.test(s))return s||'—';
  var cy=localToday().slice(0,4);
  return (s.slice(0,4)===cy)?(Number(s.slice(5,7))+'.'+s.slice(8,10)):(s.slice(2,4)+'.'+Number(s.slice(5,7))+'.'+s.slice(8,10));
}
function pbRowHtml(r){
  if(!r)return '';
  var dirCls=(r.dir==='in')?'in':'out';
  var sub=[pbCatIcon(r.cat)+' '+r.cat,r.pay,r.memo].filter(function(x){return !!x;}).join(' · ');
  return '<div class="pb-row">'
    +'<div class="pb-dt"><b>'+pbEsc(pbMDD(r.date))+'</b><span class="pb-db '+dirCls+'">'+(r.dir==='in'?'수입':'지출')+'</span></div>'
    +'<div class="pb-mainc"><div class="pb-tt">'+pbEsc(r.title||'항목명 없음')+'</div>'
      +'<div class="pb-sub">'+pbEsc(sub)+'</div></div>'
    +'<div class="pb-amtc"><b class="pb-amt '+dirCls+'">'+(r.dir==='in'?'+':'-')+ff(r.amount)+'</b>'
      +'<button type="button" class="btn bg2 bsm pb-ib" onclick="openPbEdit(\''+pbEsc(r.id)+'\')" title="수정" aria-label="수정">✏️</button>'
    +'</div>'
  +'</div>';
}
function renderPbList(ui){
  var host=document.getElementById('d-pb-list');if(!host)return;
  ui=ui||pbUi();
  var recs=pbFiltered();
  var any=pbRecords().length;
  if(!any){
    host.innerHTML='<div class="card"><div class="pb-empty">📔 아직 플래너북 기록이 없어요.<br>오른쪽 아래 ＋ 로 첫 지출(서버·도메인·구독)을 남겨 보세요.</div></div>';
    return;
  }
  if(!recs.length){
    host.innerHTML='<div class="card"><div class="pb-empty">🔎 조건에 맞는 기록이 없어요. 필터를 풀어 보세요.</div></div>';
    return;
  }
  var groups={},order=[];
  recs.forEach(function(r){
    var k=pbMonthKey(r.date);
    if(!groups[k]){groups[k]=[];order.push(k);}
    groups[k].push(r);
  });
  order.sort(function(a,b){return a<b?1:(a>b?-1:0);});
  var h='';
  order.forEach(function(k){
    var list=groups[k],t=pbTotals(list);
    var parts=[];
    if(t.inn)parts.push('수입 '+ff(t.inn));
    if(t.out)parts.push('지출 '+ff(t.out));
    h+='<div class="card pb-month">'
      +'<div class="pb-mhead"><b>'+pbEsc(k?pbMonthLabel(k):'날짜 없음')+'</b><span>'+list.length+'건</span>'
      +'<span class="pb-mamt">'+(parts.length?parts.join(' · '):'')+'</span></div>'
      +'<div class="pb-tl">'+list.map(pbRowHtml).join('')+'</div>'
    +'</div>';
  });
  host.innerHTML=h;
}

/* ── 입력/수정 창 ────────────────────────────────────────────────────── */
function pbDirNow(){
  var box=document.getElementById('pb-md');
  var d=box?box.getAttribute('data-dir'):'';
  return d==='in'?'in':'out';
}
function pbRenderCatChips(dir,sel){
  var host=document.getElementById('pb-cats');if(!host)return;
  var cats=pbCats(dir);
  var want=(cats.indexOf(sel)>=0)?sel:cats[0];
  host.setAttribute('data-cat',want);
  host.innerHTML=cats.map(function(c){
    return '<button type="button" class="pb-chip'+(c===want?' on':'')+'" data-pbc="'+pbEsc(c)+'" onclick="pbSetCat(\''+pbEsc(c).replace(/'/g,'')+'\')">'+pbCatIcon(c)+' '+pbEsc(c)+'</button>';
  }).join('');
}
function pbSetCat(c){
  var host=document.getElementById('pb-cats');if(!host)return;
  var cats=pbCats(pbDirNow());
  var want=cats.indexOf(c)>=0?c:cats[0];
  host.setAttribute('data-cat',want);
  var btns=host.children||[];
  for(var i=0;i<btns.length;i++){
    var b=btns[i];
    if(b&&b.getAttribute&&b.getAttribute('data-pbc')===want)b.classList.add('on');else if(b&&b.classList)b.classList.remove('on');
  }
}
function pbCatNow(){
  var host=document.getElementById('pb-cats');
  var c=host?host.getAttribute('data-cat'):'';
  var cats=pbCats(pbDirNow());
  return cats.indexOf(c)>=0?c:'기타';
}
function setPbDir(d){
  var box=document.getElementById('pb-md');if(!box)return;
  var dir=d==='in'?'in':'out';
  box.setAttribute('data-dir',dir);
  var o=document.getElementById('pb-dir-out'),i=document.getElementById('pb-dir-in');
  if(o)o.classList[dir==='in'?'remove':'add']('on');
  if(i)i.classList[dir==='in'?'add':'remove']('on');
  var payWrap=document.getElementById('pb-pay-wrap');
  if(payWrap)payWrap.style.display=(dir==='in')?'none':'';
  pbRenderCatChips(dir,pbCatNow());
}
function pbQuickAmt(v){
  var el=document.getElementById('pb-amt');
  if(!el)return;
  el.value=String(Number(v)||0);
  el.focus();
}
function pbPayList(){
  var dl=document.getElementById('pb-pays');if(!dl)return;
  var set={},out=[];
  pbRecords().forEach(function(r){
    var p=String((r&&r.pay)||'').trim();
    if(p&&!set[p]){set[p]=1;out.push(p);}
  });
  out.sort(function(a,b){return a<b?-1:1;});
  dl.innerHTML=out.map(function(p){return '<option value="'+pbEsc(p)+'"></option>';}).join('');
}
function pbSetForm(r){
  setPbDir(r&&r.dir==='in'?'in':'out');
  document.getElementById('pb-date').value=(r&&r.date)?r.date:localToday();
  document.getElementById('pb-amt').value=String((r&&r.amount)||'');
  document.getElementById('pb-title').value=(r&&r.title)||'';
  document.getElementById('pb-pay').value=(r&&r.pay)||'';
  document.getElementById('pb-memo').value=(r&&r.memo)||'';
  pbRenderCatChips(pbDirNow(),(r&&r.cat)||'');
  var res=document.getElementById('pb-md-res');if(res)res.innerHTML='';
  var del=document.getElementById('pb-delbtn');if(del)del.style.display=(r&&r.id)?'inline-flex':'none';
  pbPayList();
}
function openPbNew(prefill){
  pbEditId=null;
  var p=prefill||{};
  pbSetForm({date:p.date||localToday(),dir:p.dir||'out',cat:p.cat||'',title:p.title||'',amount:p.amount||0,pay:p.pay||'',memo:p.memo||''});
  var del=document.getElementById('pb-delbtn');if(del)del.style.display='none';
  var t=document.getElementById('pb-md-title');if(t)t.textContent='📔 플래너북 지출 추가';
  if(p.dir==='in'){var tt=document.getElementById('pb-md-title');if(tt)tt.textContent='📔 플래너북 수입 추가';}
  document.getElementById('pb-md').classList.add('on');
  var amt=document.getElementById('pb-amt');
  if(amt&&!p.amount)setTimeout(function(){try{amt.focus();}catch(e){}},80);
}
function openPbEdit(id){
  var r=pbFind(id);if(!r)return;
  pbEditId=id;
  pbSetForm(r);
  var del=document.getElementById('pb-delbtn');if(del)del.style.display='inline-flex';
  var t=document.getElementById('pb-md-title');if(t)t.textContent='✏️ 플래너북 기록 수정';
  document.getElementById('pb-md').classList.add('on');
}
function savePb(){
  var res=document.getElementById('pb-md-res');
  var date=String(document.getElementById('pb-date').value||'').slice(0,10);
  var amount=Number(document.getElementById('pb-amt').value)||0;
  var title=String(document.getElementById('pb-title').value||'').trim();
  if(!/^\d{4}-\d{2}-\d{2}$/.test(date)){if(res)res.innerHTML='<span style="color:var(--rd)">⚠️ 날짜를 골라 주세요.</span>';return;}
  if(amount<=0||Math.floor(amount)!==amount){if(res)res.innerHTML='<span style="color:var(--rd)">⚠️ 금액은 0보다 큰 원 단위로 넣어 주세요.</span>';return;}
  if(!title){if(res)res.innerHTML='<span style="color:var(--rd)">⚠️ 항목명을 넣어 주세요(예: GCP 12월 요금).</span>';return;}
  var rec={
    id:pbEditId||'',
    date:date,
    dir:pbDirNow(),
    cat:pbCatNow(),
    title:title,
    amount:amount,
    pay:(pbDirNow()==='in')?'':String(document.getElementById('pb-pay').value||'').trim(),
    memo:String(document.getElementById('pb-memo').value||'').trim()
  };
  var saved=pbUpsert(rec);
  var wasEdit=!!pbEditId;
  pbEditId=null;
  closeMd('pb-md');
  renderPb();
  showToast(wasEdit?'✅ 수정했어요.':'✅ '+(saved.dir==='in'?'수입':'지출')+' '+ff(saved.amount)+' 기록했어요.');
}
function deletePb(){
  if(!pbEditId)return;
  var r=pbFind(pbEditId);if(!r)return;
  if(!confirm('이 기록을 삭제할까요?\n\n'+r.date+' · '+r.title+' · '+ff(r.amount)))return;
  pbDeleteRec(pbEditId);
  pbEditId=null;
  closeMd('pb-md');
  renderPb();
  showToast('🗑️ 삭제했어요.');
}
