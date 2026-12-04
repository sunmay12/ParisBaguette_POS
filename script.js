/* 상품 데이터 */
const N = null;
const D = {
  "본사생크림": [
    [["초코바닐라마블쉬폰", 29000], ["초코반딸기반케이크", 32000], ["클래식고구마케익", 31000], ["블루베리쉬폰", 23000], ["마스카포네티라미수", 31000]],
    [["생딸기요거트케이크", 29000], ["고구마반생크림반", 32000], ["클래식치즈케이크", 31000], N, N],
    [N, ["마이넘버원", 33000], ["생딸기프레지에", 32000], ["상큼한블루베리쉬폰", 33000], N],
    [N, N, N, N, N],
    [["딸기블라썸케이크", 19000], N, N, N, N]],
  "선물류": [
    [["실키롤케익", 13000], ["벌꿀)명가카스테라", 14000], ["만월빵", 16000], ["양갱미감", 26000], ["벨지엄쿠키세트", 24000]],
    [["산딸기듬뿍롤케익", 14000], ["말차)명가카스테라", 14000], ["마이허니마들렌컬렉션", 17000], ["화과자명가(대)", 28000], ["프렌치구움과자컬렉션", 25000]],
    [["블루베리듬뿍롤", 14000], ["천혜향)명가카스테라", 14000], N, ["정일품전병", 30000], ["쁘띠파운드컬렉션", 26000]],
    [["카페모카롤케익", 14000], ["허니레몬파운드케익", 15000], ["에쉬레랑그드샤", 19500], N, ["우리쌀모나카", 28000]],
    [["호두파운드1호", 15000], ["정통파운드", 15000], ["청송사과롤케익", 15000], ["화과자명가(소)", 16000], N]],
  "휴면반죽단과자": [
    [["소보루(성형)", 1700], ["메론크림빵", 2600], N, ["우유생크림빵(인생)", 2900], ["종이쇼핑백(중)", 100]],
    [["단팥빵NEW", 1700], N, N, ["소보루생크림빵(인생)", 2900], ["종이쇼핑백(대)", 200]],
    [["슈크림빵NEW", 1700], N, N, ["단팥생크림빵(인생)", 2900], ["일회용포크", 100]],
    [["소보루완두앙금빵", 1900], N, N, ["인생크림빵_딸기우유크림", 2900], N],
    [["기타", 1], N, N, N, N]],
  "페스츄리": [
    [["프렌치크라상", 2300], ["NEW치즈소시지페스츄리", 3100], ["촉촉한몽블랑", 4900], ["NEW미니초코칩트위스트(5", 4000], N],
    [["프렌치뀐아망", 2900], N, N, N, N],
    [N, ["달콤바삭크룽지", 1500], N, N, N],
    [N, N, N, N, N], [N, N, N, N, N]],
  "도우넛": [
    [["찹쌀도넛NEW", 1800], ["다크초코츄잉스타", 1900], ["명품고기잡채고로케", 2900], ["옛날왕슈크림도넛", 2000], ["미니찹쌀도넛(5개입)", 4500]],
    [["단팥도넛NEW", 1800], N, ["야채감자샐러드고로케", 2900], N, N],
    [["NEW달콤꽈배기도넛", 1800], ["달콤한우리찹쌀왕꽈배기", 1900], ["피자고로케", 3100], N, N],
    [["추억의생도나스(2개입)", 2600], N, N, N, N],
    [N, N, ["NEW돌돌말린소시지도넛", 3000], N, N]],
  "파이류": [
    [["사각사각애플파이", 3500], ["조각)로스팅호두듬뿍호", 3900], N, ["롱스틱파이", 2700], N],
    [["달콤한딸기롤파이", 1200], N, N, N, N],
    [N, N, N, N, N],
    [["호두파이", 23000], N, N, N, N],
    [N, N, N, N, N]],
  "완제기타": [
    [["촉촉한치즈케익", 1800], ["카스테라", 2300], ["오리지널머핀", 2900], ["허니 본델리슈", 5500], ["앙팡마들렌", 5200]],
    [["촉촉한고구마케익", 1800], N, ["초콜릿머핀", 3100], ["그린말차본델리슈", 5500], N],
    [["우유가좋은뽀로로케익", 1900], N, ["콰트로 치즈머핀", 3100], N, N],
    [N, N, N, N, N], [N, N, N, N, N]],
  "쇼트": [
    [["우유생크림슈", 1300], ["딸기가나슈마카롱", 2100], ["청포도)후르티아오젤리", 3900], ["알록달록레인보우케이크(조", 5900], ["딥초코가나슈케이크(조각)", 5900]],
    [N, ["블루베리마카롱", 2100], ["복숭아)후르티아오젤리", 3900], ["체리포레누아(조각)", 5900], ["피치얼그레이케이크(조각)", 5900]],
    [["정통 에그타르트", 2200], ["초코마카롱", 2100], N, ["부드러운초코가나슈케이크(", 5900], ["딥초코말차가나슈케이크(조", 5900]],
    [N, N, ["알록달록레인보우케이크(조", 5900], ["촉촉한클래식치즈케이크(조", 5900], ["딸기크레이프케이크(조각)", 6300]],
    [N, N, N, ["레어치즈타르트(쇼트)", 6900], N]],
  "제조음료": [
    [["아메리카노", 2900], ["카페라떼", 3400], ["아이스바닐라라떼", 4800], ["핫초코", 3500], ["허브티", 3000]],
    [["아이스아메리카노", 3400], ["아이스카페라떼", 3900], ["아이스카라멜마끼아또", 4800], ["아이스초코", 4000], ["아이스허브티", 3500]],
    [["카푸치노", 3400], ["바닐라라떼", 4300], ["아이스카페모카", 4800], ["녹차라떼", 4000], N],
    [["복숭아아이스티(L)", 3500], ["카페모카", 4300], N, ["아이스녹차라떼", 4500], ["거침없이하이볼(비알코올)", 3000]],
    [["스팀밀크", 2800], ["카라멜마끼아또", 4300], ["빅아이스아메리카노", 4300], N, N]],
  "빙과": [
    [["커피아이스바", 1500], ["팥아이스캔디", 1500], ["생초코프리미엄아이스바", 2500], ["화이트요거트콘아이스크림", 2500], ["쿠키앤크림마카롱아이스크", 3900]],
    [["딸기아이스바", 1500], ["장수막걸리향아이스캔디", 1500], ["밀크망고프리미엄아이스바", 2500], ["순수(秀)우유콘 아이스크림", 2500], ["프리티바딸기하트", 3900]],
    [["바닐라아이스바", 1500], ["그릭요거트 아이스캔디", 1500], ["우유모나카아이스크림", 2800], ["초코콘아이스크림", 2700], N],
    [["녹차아이스바", 1500], N, N, N, N],
    [["초코아이스바", 1500], N, N, ["꾸안꾸치즈아이스", 6900], N]],
  "버터케익": [
    [["해피버스데이케익", 23000], N, ["벨기에화이트초코", 31000], ["벨리곰이축하해!", 31000], ["호두버터아몬드", 38000]],
    [["해피스마일", 25000], ["클래식모카케이크", 27000], ["안녕!판다케이크", 31000], ["삐뽀소방차케이크", 31000], ["클래식가또쇼콜라", 38000]],
    [["블라썸러브", 25000], ["로즈밀크티쇼콜라", 27000], ["별이빛나는밤에", 32000], ["화산섬공룡케이크", 32000], N],
    [["준식이와파티파티", 27000], ["뽀로로의해피데이", 29000], ["부기가해볼게케익", 33000], ["뽀로로와풍선여행!", 32000], N],
    [["라인슬리핑브라운", 27000], ["슈퍼히어로파워퍼프걸", 29000], ["파리생제르망축구공케이크", 33000], ["상어가족과파티파티!", 34000], N]],
  "점포생크림케익": [
    [["1호(시즌)우유생크림케이크", 28000], ["(15CM)딸기시그니처우유생", 33000], ["우유가득생크림1호", 31000], ["우유가득생크림2호", 35000], N],
    [["2호)우유듬뿍생크림케이크(", 33000], N, N, N, N],
    [["3호)우유듬뿍생크림케이크(", 38000], N, N, ["우유풍당생크림케이크1호", 31000], ["우유풍당생크림케이크2호", 35000]],
    [N, N, N, N, N], [N, N, N, N, N]],
  "휴면반죽기타": [
    [["더 부드러워진 아다지오 커피", 3100], ["쫀득치즈스틱(3개입)", 2700], ["치즈듬뿍 어니언", 3900], ["플레인베이글(두번쫄깃RTP)", 2800], ["발효버터소금빵", 2700]],
    [["NEW추억의소시지빵", 2900], ["(반제)에그듬뿍햄치즈든든", 3100], ["양파치즈브레드", 4500], ["어니언베이글(두번쫄깃RTP)", 3100], N],
    [N, N, N, N, ["크림치즈프레즐", 1900]],
    [N, ["롱롱소시지빵", 3900], ["갈릭버터바게뜨(핫바게뜨)", 2500], ["쫀득흑당호떡", 2700], N],
    [N, N, N, N, N]],
  "휴면반죽식빵": [
    [["카페모카빵", 4400], ["달콤부드러운후레쉬크림샌", 5200], ["맘모스브레드", 4900], ["NEW밤식빵", 6400], ["NEW모카크림식빵", 6100]],
    [N, N, ["달콤고소한밤소보루브레드", 5100], N, N],
    [["부드러운갈릭브레드", 3700], ["우유듬뿍연유브레드", 4900], ["쫄깃담백한)뜯어먹는롤치즈", 5600], ["호두아몬드크림치즈빵", 4500], ["우리찹쌀모카찰떡빵", 4500]],
    [["고다치즈와체다치즈를넣은", 3900], N, N, N, N],
    [["꼬소한시골곡물빵(1/2)", 3900], N, ["고구마슈크림식빵", 6300], N, N]],
  "바게뜨": [
    [["달콤바삭연유바게뜨", 3400], ["정통바게뜨", 3700], ["쫄깃담백토종효모빵", 3600], N, ["마늘빵", 3500]],
    [["블랙올리브치즈아바타", 3500], N, N, N, N],
    [["시골치즈빵(1/2)(23치즈)", 3900], N, N, N, N],
    [N, N, N, N, N],
    [["시골치즈빵(23치즈)", 7800], N, N, N, N]],
  "완제단과자": [
    [["한입에두번반한단팥크림빵", 1700], ["땅콩크림빵(완제)", 1500], ["고소한버터핑거스틱", 2600], ["순수우유후레쉬번", 3700], N],
    [["모카크림빵", 1500], N, N, N, N],
    [["콘소보루크림빵", 1900], ["New후레쉬크림빵(완제)", 1700], N, N, N],
    [["생(生)유산균플러스딸기", 1900], ["달콤연유 크림브레드", 1900], N, N, N],
    [["초코 왕소라빵플러스", 2200], N, N, N, N]],
  "완제식빵": [
    [["오늘도신선한식빵", 2500], ["부드러운 정통우유식빵", 3400], ["굿모닝롤", 3800], ["에쉬레우유식빵", 3100], N],
    [["호밀호두 플러스 식빵", 3200], ["그대로토스트", 3600], ["부드러운 상미종생(生)식빵", 3800], N, N],
    [["고소한옥수수식빵", 3800], N, ["건강가득통밀브레드", 4300], N, N],
    [["귀리가득홀그레인오트식빵", 3900], ["고(高)식이섬유1cm통밀식", 4900], N, N, N],
    [N, N, N, N, N]],
  "샌드위치": [
    [["완제)통밀에그샐러드샌드위", 6100], ["NEW)BLT샌드위치", 6400], ["미니버거샌드위치", 6900], N, ["NEW)로스트치킨에그샐러드", 7000]],
    [["완제)통밀디럭스샌드위치", 6100], ["NEW)크랜베리치킨통밀샌", 6400], ["완)3가지맛 굿모닝샌드위치", 6900], N, ["NEW)크리스피치킨샐러드", 7100]],
    [["신)건강한치킨커틀릿샐러드", 6100], N, ["건강한토종효모빵햄에그샌", 6900], N, N],
    [["건강한불고기에그샐러드랩", 6500], N, ["건강한통밀빵튜나햄치즈샌", 6900], N, N],
    [["건강한치폴레치킨샐러드랩", 6100], ["건강한랩샐러드랩", 6100], N, N, N]],
  "일반": [], "행사": []
};
const ROW1 = ["일반", "본사생크림", "선물류", "휴면반죽단\n과자", "페스츄리", "도우넛", "파이류", "완제기타", "쇼트", "제조음료", "빙과"];
const KEY1 = ["일반", "본사생크림", "선물류", "휴면반죽단과자", "페스츄리", "도우넛", "파이류", "완제기타", "쇼트", "제조음료", "빙과"];
const ROW2 = ["행사", "버터케익", "점포생크림\n케익", "휴면반죽기\n타", "휴면반죽식\n빵", "바게뜨", "완제단과자", "완제식빵", "샌드위치"];
const KEY2 = ["행사", "버터케익", "점포생크림케익", "휴면반죽기타", "휴면반죽식빵", "바게뜨", "완제단과자", "완제식빵", "샌드위치"];

/* 상태 */
let cart = [], discount = 0, received = 0, buf = "", cur = "본사생크림";
const $ = s => document.querySelector(s);
const won = n => n.toLocaleString("ko-KR") + "원";

/* 탭 */
function buildTabs() {
  const t = $("#tabs"); t.innerHTML = "";
  const add = (label, key, dark) => {
    const d = document.createElement("div");
    d.className = "tab" + (dark ? " dark" : "") + (key === cur ? " sel" : "");
    d.textContent = label;
    d.onclick = () => { cur = key; buildTabs(); buildGrid() };
    t.appendChild(d);
  };
  ROW1.forEach((l, i) => add(l, KEY1[i], i === 0));
  ROW2.forEach((l, i) => add(l, KEY2[i], i === 0));
  const b = document.createElement("div"); b.className = "tab blank"; t.appendChild(b);
  const ar = document.createElement("div"); ar.className = "tab blank"; ar.innerHTML = "<span style='color:#888'>■</span>&nbsp;&nbsp;&nbsp;<span>▶</span>"; t.appendChild(ar);
}

/* 상품 그리드 */
function buildGrid() {
  const g = $("#grid"); g.innerHTML = "";
  const rows = D[cur] || [];
  for (let r = 0; r < 5; r++)for (let c = 0; c < 5; c++) {
    const it = (rows[r] || [])[c];
    const d = document.createElement("div");
    if (it) {
      d.className = "cell has";
      d.innerHTML = it[0] + "<span class='p'>" + it[1].toLocaleString("ko-KR") + "</span>";
      d.onclick = () => { addItem(it); d.classList.add("flash"); setTimeout(() => d.classList.remove("flash"), 120) };
    } else d.className = "cell";
    g.appendChild(d);
  }
  const last = g.children[24], prev = g.children[23];
  prev.className = "cell nav"; prev.innerHTML = "■"; prev.style.color = "#8a8fb0";
  last.className = "cell nav"; last.innerHTML = "▶";
  if (D[cur] && D[cur][4] && D[cur][4][4]) { }
}

/* 계산 */
function addItem(it) {
  const f = cart.find(x => x.n === it[0]);
  if (f) f.q++; else cart.push({ n: it[0], p: it[1], q: 1 });
  received = 0; render();
}
function sum() { return cart.reduce((a, x) => a + x.p * x.q, 0) }
function qty() { return cart.reduce((a, x) => a + x.q, 0) }
function total() { return Math.max(0, sum() - discount) }
function render() {
  $("#tot").innerHTML = qty() + "개 &nbsp;" + won(sum());
  $("#dis").textContent = won(discount);
  $("#rec").textContent = won(received);
  $("#chg").textContent = won(Math.max(0, received - total()));
  $("#inp").textContent = buf;
}
function toast(m, ms = 1400) { const t = $("#toast"); t.textContent = m; t.style.display = "block"; clearTimeout(t._t); t._t = setTimeout(() => t.style.display = "none", ms) }
function resetAll() { cart = []; discount = 0; received = 0; buf = ""; render() }

/* 키패드/버튼 */
document.querySelectorAll("[data-k]").forEach(e => e.onclick = () => {
  const k = e.dataset.k; if (k === "+" || k === "-") return;
  if (buf.length < 9) { buf += k; render() }
});
document.querySelectorAll("[data-f]").forEach(e => e.onclick = () => {
  const f = e.dataset.f, n = parseInt(buf || "0", 10);
  switch (f) {
    case "bs": buf = buf.slice(0, -1); render(); break;
    case "qty":
      if (cart.length && n > 0) { cart[cart.length - 1].q = n; buf = ""; received = 0; render() } else toast("수량을 입력하세요"); break;
    case "disc":
      if (n > 0) { discount = Math.min(n, sum()); buf = ""; received = 0; render() } else toast("할인금액을 숫자로 입력하세요"); break;
    case "undo":
      if (cart.length) { const l = cart[cart.length - 1]; if (l.q > 1) l.q--; else cart.pop(); received = 0; render() } break;
    case "clear": resetAll(); break;
    case "cash":
      if (!cart.length) return; received = n > 0 ? n : total(); buf = ""; render(); break;
    case "enter":
      if (!cart.length) return; received = n > 0 ? n : total(); buf = ""; render(); break;
    case "card":
      if (!cart.length) return; received = total(); buf = ""; render(); break;
    case "pay":
      if (!cart.length) { toast("판매 상품이 없습니다"); return }
      if (received < total()) { toast("받은금액이 부족합니다\n(현금/신용카드 먼저 누르세요)"); return }
      if (practice) { finishOrder(); return }
      toast("결제 완료\n총 " + won(total()) + " / 거스름돈 " + won(received - total()), 2200); resetAll(); break;
    default: toast("연습용: 지원하지 않는 기능입니다");
  }
});

/* 랜덤 주문 연습 */
let practice = null, hist = [], tmr = null;
const ALL = [];
Object.values(D).forEach(rows => rows.forEach(r => r.forEach(it => {
  if (it && it[1] >= 1000 && !/쇼핑백|포크/.test(it[0]) && !ALL.find(x => x[0] === it[0])) ALL.push(it);
})));
const rnd = n => Math.floor(Math.random() * n);
const fmt = ms => (ms / 1000).toFixed(1) + "초";
function startOrder() {
  resetAll(); $("#result").style.display = "none";
  const n = 1 + rnd(4), items = [];
  while (items.length < n) { const it = ALL[rnd(ALL.length)]; if (!items.find(x => x[0] === it[0])) items.push(it) }
  const lines = items.map(it => ({ n: it[0], p: it[1], q: it[1] >= 10000 ? 1 : 1 + rnd(3) }));
  const tot = lines.reduce((a, x) => a + x.p * x.q, 0);
  const pay = Math.random() < .5 ? "card" : "cash";
  const cands = [1000, 5000, 10000, 50000].map(u => Math.ceil(tot / u) * u).filter(v => v <= tot + 50000);
  const cash = cands[rnd(cands.length)];
  practice = { lines, tot, pay, cash, t0: performance.now() };
  const tk = $("#ticket");
  tk.innerHTML = "<h3>🙋 손님 주문<span id='tk'>0.0초</span></h3><div class='say'>\"이거 주세요~\"</div><ul>" +
    lines.map(x => "<li>• " + x.n + "<b>× " + x.q + "개</b></li>").join("") + "</ul>" +
    "<div class='pinfo'>" + (pay === "card" ? "💳 신용카드로 계산할게요" : "💵 현금 " + won(cash) + " 드릴게요") + "</div>" +
    "<div class='quit' onclick='endPractice()'>연습 종료</div>";
  tk.style.display = "block";
  clearInterval(tmr);
  tmr = setInterval(() => {
    const s = fmt(performance.now() - practice.t0);
    const a = $("#tk"), b = $("#timer"); if (a) a.textContent = s; if (b) b.textContent = "⏱ " + s
  }, 100);
}
function endPractice() {
  clearInterval(tmr); practice = null; $("#ticket").style.display = "none";
  $("#timer").textContent = ""; $("#result").style.display = "none"; resetAll();
}
function finishOrder() {
  const ms = performance.now() - practice.t0; clearInterval(tmr);
  const errs = [], want = {}, got = {};
  practice.lines.forEach(x => want[x.n] = x.q); cart.forEach(x => got[x.n] = x.q);
  Object.keys(want).forEach(k => {
    if (!got[k]) errs.push("빠진 상품: " + k + " × " + want[k]);
    else if (got[k] !== want[k]) errs.push(k + " 수량 오류 (정답 " + want[k] + "개, 입력 " + got[k] + "개)");
  });
  Object.keys(got).forEach(k => { if (!want[k]) errs.push("주문에 없는 상품: " + k) });
  if (discount > 0) errs.push("할인이 적용되었어요 (" + won(discount) + ")");
  if (practice.pay === "cash" && received !== practice.cash) errs.push("받은금액 오류 (정답 " + won(practice.cash) + ", 입력 " + won(received) + ")");
  if (practice.pay === "card" && received !== practice.tot) errs.push("카드 결제인데 받은금액이 총액과 달라요");
  const ok = errs.length === 0;
  hist.push({ ms, ok });
  const oks = hist.filter(h => h.ok), avg = oks.length ? oks.reduce((a, h) => a + h.ms, 0) / oks.length : 0, best = oks.length ? Math.min(...oks.map(h => h.ms)) : 0;
  const change = practice.pay === "cash" ? practice.cash - practice.tot : 0;
  $("#rbox").innerHTML =
    "<div class='big " + (ok ? "ok" : "ng") + "'>" + (ok ? "✅ 정답!" : "❌ 틀렸어요") + "</div>" +
    "<div class='time'>" + fmt(ms) + "</div>" +
    (ok ? "" : "<div>" + errs.map(e => "• " + e).join("<br>") + "</div>") +
    "<div style='margin-top:8px'>정답 총액: <b>" + won(practice.tot) + "</b>" + (practice.pay === "cash" ? " / 거스름돈: <b>" + won(change) + "</b>" : "") + "</div>" +
    "<div class='sm' style='margin-top:8px'>이번 세션 " + hist.length + "회 · 정답 " + oks.length + "회" + (oks.length ? " · 정답 평균 " + fmt(avg) + " · 최고 " + fmt(best) : "") + "</div>" +
    "<div class='btns'><button onclick='startOrder()'>다음 주문 ▶</button><button class='g' onclick='endPractice()'>종료</button></div>";
  $("#result").style.display = "flex";
  $("#ticket").style.display = "none"; $("#timer").textContent = "";
  practice = null;
}

/* 시계, 날짜, 화면 맞춤 */
function tick() {
  const d = new Date(), p = n => String(n).padStart(2, "0"), w = "일월화수목금토"[d.getDay()];
  const ds = d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()) + "(" + w + ")";
  $("#date").textContent = ds;
  $("#clock").textContent = ds + " " + p(d.getHours()) + ":" + p(d.getMinutes()) + ":" + p(d.getSeconds());
}
setInterval(tick, 1000); tick();
function fit() {
  const s = Math.min(innerWidth / 1024, innerHeight / 768);
  $("#wrap").style.transform = "translate(-50%,-50%) scale(" + s + ")";
}
addEventListener("resize", fit); fit();
buildTabs(); buildGrid(); render();
