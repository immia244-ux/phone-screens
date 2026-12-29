// 내 단축어: 저장소와 "단축어 -> 긴 지시문" 변환
const FILE = "shortcuts.json";
const MAX = 500;
const cache = new Map();
let queue = Promise.resolve();

const S = (name, desc, content, pinned = false) => ({ name, desc, content, pinned });
const NO_SCENE = "본문 장면과 상태창은 쓰지 않는다. 이야기 시간은 흐르지 않고, 등장인물은 이 내용을 모른다.";
const SEED = [
  S("이어서생성", "내가 만든 이어서", "직전 답장이 끝난 바로 그 자리에서 이어 쓴다. 앞 내용을 반복하거나 요약하지 않는다. {user}의 새로운 말과 행동은 쓰지 않는다.", true),
  S("자율", "그냥 팝콘 먹으면서 소설 읽고 싶을 때", "소설을 읽듯 장면을 알아서 이어 간다. 등장인물들이 약속, 연락, 외출, 장난, 이미 잡힌 일정으로 스스로 움직인다. {user}의 가벼운 대사와 행동도 페르소나에 맞게 쓴다. 큰 결정, 고백, 관계 변화, 동의는 대신 정하지 않는다. 뜬금없는 사고는 만들지 않는다.", true),
  S("자동", "원하는 행동이나 방향은 있지만 귀찮을 때", "함께 적은 행동과 방향을 바탕으로 {user}의 대사와 행동을 페르소나에 맞게 대신 쓰고 장면을 이어 간다. 적은 방향에서 벗어난 결정은 덧붙이지 않는다.", true),
  S("전개", "대화가 반복되거나 서사가 지루해졌을 때", "지금 장면의 반복을 끊고 이야기를 앞으로 움직인다. 이미 나온 약속, 물건, 소문, 일정에서 새 국면을 만든다. 필요하면 시간이나 장소를 넘긴다. 뜬금없는 사고, 낯선 악당, 억지 오해는 쓰지 않는다. {user}의 말과 행동은 쓰지 않는다.", true),
  S("대사", "내 뜻을 영어 대사로 바꾸기", "함께 적은 말과 뜻을 {user}의 자연스러운 영어 대사로 한 번 옮긴다. 평소 대사 형식을 쓰고 페르소나의 말투를 살린다. 적지 않은 결정, 고백, 동의는 덧붙이지 않는다. 그다음 다른 인물들의 반응으로 이어 간다."),
  S("스킵", "시간 넘기기", "적은 시점까지 시간을 넘긴다. 따로 적지 않았으면 다음으로 재미있을 만한 순간까지 넘긴다. 그사이 일은 두세 문장으로 정리하고 새 장면을 바로 연다. 상태창의 날짜와 시간도 맞춘다."),
  S("레딧", "학교 레딧 글과 댓글 보기", "r/BSU에 지금 올라온 글 하나와 댓글 6~8개를 코드 블록 하나로 보여 준다. 닉네임, 추천 수, 올린 시각을 넣고 실제 대학생 커뮤니티 말투로 쓴다. 영어로 쓰고 바로 아래에 한국어 번역을 단다. 목격된 일만 다루고 틀린 추측도 섞는다. " + NO_SCENE),
  S("단체", "단체 채팅방 보기", "등장인물들의 단체 채팅방 대화를 코드 블록 하나로 보여 준다. 방 이름과 읽음 표시를 넣고 각자 말투를 살린다. 영어로 쓰고 바로 아래에 한국어 번역을 단다. {user}의 말은 쓰지 않는다. 본문 장면과 상태창은 쓰지 않는다."),
  S("속마음", "겉과 다른 진짜 생각", "지금 장면에 있는 인물의 속마음을 1인칭으로 보여 준다. 대상이 없으면 가장 할 말이 많은 한 명을 고른다. 그 사람 말투로 영어로 쓰고 바로 아래에 한국어 번역을 단다. " + NO_SCENE),
  S("시크릿모드", "들키면 창피한 검색 기록", "인물의 비밀 검색 기록을 코드 블록 하나로 보여 준다. 대상이 없으면 한 명을 고른다. 탭 7~10개를 쓰고, 검색어 아래에 한국어 번역과 짧은 뒷이야기를 붙인다. 최근 장면과 이어지면서 웃기게 쓴다. " + NO_SCENE),
  S("휴대폰", "휴대폰 화면 훔쳐보기", "인물의 휴대폰 화면을 코드 블록 하나로 보여 준다. 대상이 없으면 한 명을 고른다. 배터리, 시각, 알림, 최근 문자, 메모, 최근 사진 설명을 넣는다. 영어에는 바로 아래에 한국어 번역을 단다. " + NO_SCENE),
  S("프리퀄", "본편 이전 이야기", "지금 이야기 이전의 과거를 시간순 장면 3~4개로 보여 준다. 이미 나온 설정과 어긋나지 않게 쓴다. 상태창은 쓰지 않는다. 다음 답장부터는 원래 장면으로 돌아온다."),
  S("엔딩", "지금까지의 결말", "지금까지의 이야기를 바탕으로 가능한 결말 하나를 후일담처럼 쓴다. 앞에서 나온 물건, 약속, 농담을 다시 꺼낸다. 만약의 이야기이므로 실제 진행에는 반영하지 않는다. 상태창은 쓰지 않는다."),
  S("기억정리", "지금까지 줄거리 요약", "장면을 진행하지 않는다. 지금까지의 일을 한국어로 짧게 정리한다. 중요한 사건, 인물별 관계, 잡힌 약속, 아직 안 풀린 일, 각자 모르는 비밀 순서로 쓴다. 기록에 없는 일은 지어내지 않는다. 상태창은 쓰지 않는다."),
];

const id = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const cleanName = (v) => String(v ?? "").trim().replace(/^[/／]+/, "").replace(/\s+/g, "").slice(0, 30);
function clean(item) {
  const name = cleanName(item?.name);
  const content = String(item?.content ?? "").trim().slice(0, 20000);
  if (!name || !content) return null;
  return { id: String(item.id || id()), name, desc: String(item.desc ?? "").trim().slice(0, 120), content, pinned: item.pinned === true };
}

async function load(userId) {
  if (cache.has(userId)) return cache.get(userId);
  let raw = null;
  if (await spindle.userStorage.exists(FILE, userId)) {
    // 파일이 있는데 읽지 못하면 오류를 낸다. 기본값으로 덮어써서 잃어버리는 일을 막는다.
    raw = JSON.parse(await spindle.userStorage.read(FILE, userId));
  }
  let list = (Array.isArray(raw?.items) ? raw.items : SEED).map(clean).filter(Boolean);
  if (raw?.version >= 2) list = tidyPhone(list);
  if (!raw || raw.version >= 2) await store(userId, list);
  cache.set(userId, list);
  return list;
}
// 휴대폰 화면 단축어는 따로 만든 확장으로 옮겼다. 직접 고치지 않은 것만 치우고, 바뀐 두 개는 원래 내용으로 되돌린다.
const PHONE = ["14ov4r0", "16h6wxa", "178jpvf", "1ehiz82", "1ka0a1n", "367a8c", "41fkxh", "f8so4n", "i5ypsz", "pv90lw", "x7xiv0"];
const mark = (t) => { let h = 0x811c9dc5; for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 0x01000193) >>> 0; return h.toString(36); };
export function tidyPhone(list) {
  const out = [];
  for (const x of list) {
    if (!PHONE.includes(mark(x.content))) { out.push(x); continue; }
    const first = SEED.find((y) => y.name === x.name);
    if (first) out.push({ ...x, content: first.content });
  }
  return out;
}
async function store(userId, items) {
  await spindle.userStorage.setJson(FILE, { version: 1, items }, { userId });
  cache.set(userId, items);
}

function apply(list, msg) {
  if (msg.type === "save") {
    const item = clean(msg.item);
    if (!item) throw new Error("이름과 내용을 모두 적어 주세요.");
    if (list.some((x) => x.name === item.name && x.id !== item.id)) throw new Error(`/${item.name} 단축어가 이미 있어요.`);
    const at = list.findIndex((x) => x.id === item.id);
    if (at < 0 && list.length >= MAX) throw new Error(`단축어는 ${MAX}개까지 저장할 수 있어요.`);
    return at < 0 ? [...list, item] : list.map((x, i) => (i === at ? item : x));
  }
  if (msg.type === "delete") return list.filter((x) => x.id !== msg.id);
  if (msg.type === "pin") return list.map((x) => (x.id === msg.id ? { ...x, pinned: msg.pinned === true } : x));
  if (msg.type === "bulk") {
    const next = [...list];
    for (const raw of Array.isArray(msg.items) ? msg.items : []) {
      const item = clean({ ...raw, id: undefined });
      if (!item) continue;
      const at = next.findIndex((x) => x.name === item.name);
      if (at >= 0) next[at] = { ...item, id: next[at].id, pinned: item.pinned || next[at].pinned, desc: item.desc || next[at].desc };
      else next.push(item);
    }
    if (next.length > MAX) throw new Error(`단축어는 ${MAX}개까지 저장할 수 있어요.`);
    return next;
  }
  return null;
}

// 루미버스에서 애드온을 켜고 끄면 열려 있는 가문 화면도 바로 따라온다
for (const name of ["CHAT_CHANGED", "PERSONA_CHANGED"]) {
  try { spindle.on?.(name, (p, userId) => { if (userId) spindle.sendToFrontend({ type: "note_fam_poke", chatId: p?.chat?.id || p?.chatId || null }, userId); }); } catch { /* 없어도 창을 다시 열면 맞는다 */ }
}
spindle.onFrontendMessage((msg, userId, sessionId) => {
  if (!msg || typeof msg !== "object") return;
  if (String(msg.type).startsWith("sms_")) {
    handleSms(msg, userId, sessionId).catch((e) => spindle.sendToFrontend({ type: "sms_error", chatId: msg.chatId, message: smsError(e), permission: /permission/i.test(String(e?.message)) }, userId, sessionId ? { frontendSessionId: sessionId } : undefined));
    return;
  }
  if (String(msg.type).startsWith("note_")) {
    queue = queue.then(() => handleNote(msg, userId, sessionId)).catch((e) => spindle.sendToFrontend({ type: "note_error", chatId: msg.chatId, message: /permission/i.test(String(e?.message)) ? "애드온을 쓰려면 허용이 필요해요." : e instanceof Error ? e.message : String(e) }, userId, sessionId ? { frontendSessionId: sessionId } : undefined));
    return;
  }
  queue = queue.then(async () => {
    try {
      const list = await load(userId);
      if (msg.type === "get") {
        spindle.sendToFrontend({ type: "list", items: list }, userId);
        return;
      }
      const next = apply(list, msg);
      if (!next) return;
      await store(userId, next);
      spindle.sendToFrontend({ type: "list", items: next }, userId);
      spindle.sendToFrontend({ type: "done", req: msg.req }, userId, sessionId ? { frontendSessionId: sessionId } : undefined);
    } catch (e) {
      spindle.sendToFrontend({ type: "error", req: msg.req, message: e instanceof Error ? e.message : String(e) }, userId, sessionId ? { frontendSessionId: sessionId } : undefined);
    }
  });
});

// ===== 유저노트: 채팅방마다 하나, 보관함은 모든 채팅에서 같이 쓴다 =====
const NOTE_MAX = 20000;
const NOTES = "notes.json";
const noteCache = new Map();
const noteFile = (chatId) => `note_${String(chatId).replace(/[^\w-]/g, "")}.json`;
// 파일이 있는데 읽지 못하면 오류를 낸다. 빈 값으로 덮어써서 잃어버리는 일을 막는다.
async function readNote(userId, file, fallback, pick) {
  const key = `${userId}:${file}`;
  if (noteCache.has(key)) return noteCache.get(key);
  let v = fallback;
  if (await spindle.userStorage.exists(file, userId)) v = pick(JSON.parse(await spindle.userStorage.read(file, userId)));
  noteCache.set(key, v);
  return v;
}
const chatNote = (userId, chatId) => readNote(userId, noteFile(chatId), "", (x) => (typeof x?.text === "string" ? x.text : ""));
const pickNotes = (x) => (Array.isArray(x?.items) ? x.items : []).filter((n) => n?.id && typeof n.text === "string").map((n) => ({ id: String(n.id), title: String(n.title || "제목 없음"), text: n.text }));
const savedNotes = (userId) => readNote(userId, NOTES, [], pickNotes);
const TIDY = "notes_tidy.json";
const noteTitle = (label) => String(label || "").replace(/\s+/g, " ").trim().slice(0, 40) || "이름 없는 애드온";
async function writeNote(userId, file, value, body) {
  await spindle.userStorage.setJson(file, { version: 1, ...body }, { userId });
  noteCache.set(`${userId}:${file}`, value);
}
const CHAT_PERSONA = "active_persona_id";
const UNDO = "addon_undo.json";
const undoList = (userId) => readNote(userId, UNDO, [], (x) => (Array.isArray(x?.items) ? x.items : []).filter((u) => u?.id && typeof u.old === "string" && typeof u.now === "string"));
async function swapNotes(userId, list, moves) {
  const to = new Map(moves.map((m) => [m.id, m]));
  if (!list.some((n) => to.get(n.id)?.from === n.text)) return list;
  const next = list.map((n) => (to.get(n.id)?.from === n.text ? { ...n, text: to.get(n.id).to } : n));
  await writeNote(userId, NOTES, next, { items: next });
  return next;
}
// 지금 채팅의 노트에 같은 글이 들어 있으면 그것도 맞춘다
async function swapChat(userId, chatId, pairs) {
  const was = await chatNote(userId, chatId);
  let text = was;
  for (const [a, b] of pairs) if (a.length > 20 && text.includes(a)) text = text.split(a).join(b);
  if (text !== was && text.length <= NOTE_MAX) await writeNote(userId, noteFile(chatId), text, { text });
}
const flat = (s) => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").normalize("NFC").toLowerCase();
// "{{user}}는 … 벨리니의 막내딸이다." → "{{user}}: 막내딸". 가족 누구의 딸인지 적혀 있으면 그것도 남긴다.
function shortMe(me, body) {
  const who = "(?:([가-힣]{2,10})(?: ?회장| ?사장| ?대표)?의\\s*)?";
  const m = new RegExp(who + "(외동딸|막내딸|장녀|차녀|외손녀|손녀딸|손녀|조카딸|양녀|며느리|딸)").exec(me) || new RegExp(who + "(외아들|막내아들|장남|차남|외손자|손자|조카|양자|사위|아들)").exec(me);
  return m ? `{{user}}: ${m[1] && body.includes(`· ${m[1]}`) ? `${m[1]}의 ` : ""}${m[2]}` : "";
}
// 파일의 글마다 이름이 맞는 글을 찾는다. 확실하지 않으면 건드리지 않는다.
export function fillPlan(addons, items) {
  const hits = [], miss = [], used = new Set();
  let same = 0;
  const words = (v) => (Array.isArray(v) ? v : []).map((w) => flat(w)).filter(Boolean);
  for (const it of (Array.isArray(items) ? items : []).slice(0, 100)) {
    const body = String(it?.body || "").replace(/\r/g, "").trim(), all = words(it?.all), any = words(it?.any), none = words(it?.none);
    if (!body || !(all.length + any.length)) continue;
    const fits = (t) => all.every((w) => w.split("|").some((x) => t.includes(x))) && (!any.length || any.some((w) => t.includes(w))) && !none.some((w) => t.includes(w));
    const free = addons.filter((a) => !used.has(a.id));
    let found = free.filter((a) => fits(flat(a.label)));
    if (!found.length) found = free.filter((a) => fits(flat(a.label + " " + String(a.content || "").slice(0, 120))));
    // 똑같은 가문이 여러 개면 가문 글로 표시된 것만 모두 맞춘다
    if (found.length > 1) found = found.filter((a) => /^\s*\[가문/.test(String(a.label || "")) || /^\s*\[가문/.test(String(a.content || "")));
    if (!found.length) { miss.push(String(it.name || "").slice(0, 40)); continue; }
    for (const a of found) {
      const old = String(a.content || "").replace(/\r/g, "");
      used.add(a.id);
      // {{user}}가 누구인지 적은 문장은 지금 것을 그대로 쓴다
      const head = /^\s*(\[[^\]\n]{1,60}\])/.exec(old)?.[1] || `[가문 배경 | ${String(it.name || "").slice(0, 40)}]`;
      const me = old.replace(/^\s*\[[^\]\n]{1,60}\]\s*/, "").split(/(?<=[.!?。])\s+|\n+/).map((s) => s.trim()).filter((s) => /\{\{user\}\}|\{user\}/i.test(s)).join(" ");
      const text = (it.short ? `${head}\n${shortMe(me, body) || String(it.user || "").trim()}\n\n${body}` : `${head} ${me || String(it.user || "").trim()}\n${body}`).slice(0, NOTE_MAX);
      if (text === old) same++;
      else hits.push({ id: a.id, label: String(a.label || "").replace(/\s+/g, " ").trim().slice(0, 60), old, text });
    }
  }
  return { hits, miss, same };
}
// 전역 애드온 중 가문 글만 골라 보여 준다. 지금 채팅의 페르소나 글에 들어 있으면 켜진 것으로 본다.
// 글이 똑같지 않아도 가족 이름이 맞으면 켜진 것으로 보고, 그것도 없으면 내 성으로 찾는다.
// live가 있으면 스위치 상태를 그대로 따른다: true 켜짐, false 꺼짐, 없으면 연결되지 않은 애드온
export function families(addons, persona, me, sys = [], live = null) {
  const tight = (t) => String(t || "").replace(/\s+/g, ""), mine = tight(persona), now = mine + "\n" + (sys || []).map(tight).join("\n"), out = [];
  for (const a of addons) {
    const raw = String(a.content || "").replace(/\r/g, "").trim(), label = String(a.label || "").replace(/\s+/g, " ").trim();
    const linked = live?.has(String(a.id)) && /■\s*가족|가문/.test(raw);
    if (!raw || !(linked || /^\[?\s*가문|가문|family/i.test(label) || /^\[가문/.test(raw))) continue;
    const head = /^\[([^\]\n]{1,80})\]\s*/.exec(raw);
    // "[가문] Bellini ｜ 벨리니 · 이탈리아 하이주얼리" → 이름 Bellini, 설명 벨리니 · 이탈리아 하이주얼리
    const parts = (t) => t.replace(/^\[\s*가문[^\]|｜:：]*\]\s*/, "").replace(/^\[?\s*가문(?: 배경)?\s*[|｜:：]\s*/, "").replace(/\]$/, "").split(/\s*[|｜]\s*/).map((x) => x.trim()).filter(Boolean);
    const [title = "가문", ...rest] = [parts(label), parts(head?.[1] || "")].find((p) => p.length) || [], sub = rest.join(" · ").slice(0, 80);
    const body = raw.slice(head ? head[0].length : 0), key = body.split("\n").map((l) => l.trim()).filter((l) => l.length > 7 && !/^■|\{/.test(l)).slice(0, 12).map(tight);
    const part = key.length ? key.filter((l) => now.includes(l)).length / key.length : 0, sw = live?.get(String(a.id)), on = sw ? sw.on : live ? tight(live.base).length > 0 && key.length > 0 && key.filter((l) => tight(live.base).includes(l)).length >= key.length * 0.8 : part >= 0.8;
    const text = body.replace(/\{\{user\}\}|\{user\}/gi, me || "나").trim();
    // 가족 줄 "어머니 · 이사도라 모레티 (Isadora)"의 이름이 몇이나 들어 있는지
    const kin = [...new Set([...body.matchAll(/^[ \t]*[가-힣0-9 ]{1,12}·[ \t]*([가-힣]{1,10}(?:[ \t]+[가-힣]{1,10}){1,2})[ \t]*(?=[(（]|$)/gm)].map((m) => tight(m[1])))];
    const near = kin.length > 1 ? kin.filter((n) => now.includes(n)).length / kin.length : 0;
    // 성: 영어 이름(Moretti)과 한글 이름(모레티)
    const sur = [...new Set([...title.split(/\s+/).filter((w) => /^[A-Za-zÀ-ÿ'’-]{4,}$/.test(w)), ...(/^[가-힣]{2,8}(?=$| ·)/.exec(sub) || []), ...kin.length ? [(/[가-힣]+$/.exec(body.match(/·[ \t]*[가-힣]{1,10}[ \t]+([가-힣]{2,10})[ \t]*[(（]/)?.[1] || "") || [""])[0]] : []].map(flat).filter((w) => w.length > 1))];
    const maybe = !!sw && !sw.on && !sw.set && part >= 0.8, twin = out.find((f) => f.text === text);
    if (twin) { twin.on ||= on; twin.def ||= sw?.def === true; twin.ids.push(String(a.id)); continue; }
    out.push({ id: String(a.id ?? out.length), title: title.slice(0, 60), sub, text, on, near, part, sur, maybe, def: sw?.def === true, ids: [String(a.id)] });
  }
  // 캐릭터에 묶어 자동으로 켜지는 애드온은 스위치에 안 보여서, 본편이 실제로 읽은 글로 확인한다
  if (live && !out.some((f) => f.on)) for (const f of out) f.on = f.maybe;
  if (!live && !out.some((f) => f.on)) {
    const top = Math.max(0, ...out.map((f) => f.near)), who = flat(me), first = flat(String(persona || "").trim().slice(0, 300));
    let pick = top >= 0.6 ? out.filter((f) => f.near === top) : [];
    if (pick.length > 1) { const more = Math.max(...pick.map((f) => f.part)); pick = pick.filter((f) => f.part === more); }
    for (const place of [who, first]) if (!pick.length) pick = out.filter((f) => f.sur.some((w) => place.includes(w)));
    if (pick.length === 1 || top >= 0.6) for (const f of pick) { f.on = true; f.why = top >= 0.6 ? "kin" : "name"; }
  }
  for (const f of out) { delete f.near; delete f.part; delete f.maybe; delete f.sur; }
  return out.sort((x, y) => y.on - x.on || x.title.localeCompare(y.title, "ko"));
}
// 지금 채팅의 페르소나에 연결된 애드온과 스위치를 직접 읽는다. 채팅에서 따로 켜고 끈 것이 먼저다.
export async function switches(userId, chatId) {
  const chat = await spindle.chats.get(chatId, userId), meta = chat?.metadata || {};
  let p = null;
  if (typeof meta[CHAT_PERSONA] === "string" && meta[CHAT_PERSONA]) p = await spindle.personas.get(meta[CHAT_PERSONA], userId);
  p = p || (await spindle.personas.getActive(userId)) || (await spindle.personas.getDefault(userId));
  if (!p) return null;
  const here = meta.persona_addon_states?.[p.id] || {}, arr = (v) => (Array.isArray(v) ? v.filter((a) => a?.id) : []), live = new Map();
  const own = arr(p.metadata?.addons);
  for (const a of [...own, ...arr(p.metadata?.attached_global_addons)]) { const set = typeof here[a.id] === "boolean"; live.set(String(a.id), { on: set ? here[a.id] : a.enabled === true, set, def: a.enabled === true }); }
  live.base = String(p.description || "");
  return { live, own, name: p.name, pid: p.id };
}
// 본편이 예전에 읽은 페르소나 글을 지금 스위치에 맞춘다. 켠 가문은 넣고, 이 방에서 끈 가문은 뺀다.
export function fitPersona(text, addons, live, me) {
  let out = String(text || "");
  if (!live) return out;
  const flatten = (t) => t.replace(/\s+/g, "");
  for (const a of addons) {
    const sw = live.get(String(a.id)); if (!sw || a.outlet_name?.trim?.()) continue;
    const body = String(a.content || "").replace(/\r/g, "").replace(/\{\{user\}\}|\{user\}/gi, me || "나").trim(); if (!body) continue;
    const lines = body.split("\n").map((l) => l.trim()).filter((l) => l.length > 7), now = flatten(out), hit = lines.length ? lines.filter((l) => now.includes(flatten(l))).length / lines.length : +now.includes(flatten(body));
    if (sw.on && hit < 0.8) out = `${out.trimEnd()}\n${body}`;
    else if (!sw.on && sw.set && hit >= 0.8) out = out.replace(body, "").replace(/\n{3,}/g, "\n\n");
  }
  return out.trim();
}
async function personaNow(userId, chatId, data, base, me) {
  const live = livePersona(data, mainSystem.get(`${userId}:${chatId}`), base);
  try {
    const sw = await switches(userId, chatId);
    if (sw) live.text = fitPersona(live.text, [...((await spindle.global_addons.list({ limit: 200, userId }))?.data || []), ...sw.own], sw.live, me);
  } catch { /* 허용 전에는 예전 방식 그대로 쓴다 */ }
  return live;
}
// 버튼을 누른 가문만 이 채팅방에서 켜거나 끈다. 다른 방과 페르소나 기본값은 그대로 둔다.
export function flipStates(meta, pid, want) {
  const obj = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v : {}), ids = Object.keys(want), order = Array.isArray(obj(meta.persona_addon_toggle_order)[pid]) ? meta.persona_addon_toggle_order[pid] : [];
  return {
    ...meta,
    persona_addon_states: { ...obj(meta.persona_addon_states), [pid]: { ...obj(obj(meta.persona_addon_states)[pid]), ...want } },
    persona_addon_toggle_order: { ...obj(meta.persona_addon_toggle_order), [pid]: [...order.filter((x) => !ids.includes(x)), ...ids.filter((x) => !want[x]), ...ids.filter((x) => want[x])] },
    persona_addon_avatar_versions: { ...obj(meta.persona_addon_avatar_versions), [pid]: `${Date.now()}` },
  };
}
async function flipFamily(msg, userId, chatId) {
  for (let turn = 0; turn < 4; turn++) {
    const sw = await switches(userId, chatId);
    if (!sw) throw new Error("이 방에서 쓰는 페르소나를 찾지 못했어요. 페르소나를 먼저 골라 주세요.");
    const list = families([...((await spindle.global_addons.list({ limit: 200, userId }))?.data || []), ...sw.own], "", "", [], sw.live), it = list.find((f) => f.id === msg.id || f.ids.includes(String(msg.id)));
    if (!it) throw new Error("이 가문을 애드온에서 찾지 못했어요. 창을 닫았다가 다시 열어 주세요.");
    const want = {};
    // 새로 켤 때는 가문을 한 방에 하나만 남긴다
    for (const f of list) for (const x of f.ids) if (f === it ? sw.live.has(x) : msg.on && sw.live.get(x)?.on) want[x] = false;
    if (msg.on) {
      const id = it.ids.find((x) => sw.live.has(x)) || it.ids[0];
      if (!sw.live.has(id)) {
        // 아직 페르소나에 없는 가문은 꺼진 채로 붙이고, 이 방에서만 켠다
        const p = await spindle.personas.get(sw.pid, userId), refs = Array.isArray(p?.metadata?.attached_global_addons) ? p.metadata.attached_global_addons : [];
        if (!p) throw new Error("페르소나를 찾지 못했어요.");
        if (!refs.some((a) => a?.id === id)) await spindle.personas.update(sw.pid, { metadata: { ...(p.metadata || {}), attached_global_addons: [...refs, { id, enabled: false }] } }, userId);
      }
      want[id] = true;
    }
    const meta = (await spindle.chats.get(chatId, userId))?.metadata || {};
    if (await spindle.chats.compareAndSetMetadata(chatId, { expected_metadata: meta, metadata: flipStates(meta, sw.pid, want) }, userId)) return { on: !!msg.on, title: it.title };
  }
  throw new Error("방금 채팅이 바뀌고 있어서 못 바꿨어요. 한 번만 더 눌러 주세요.");
}
async function sendFamilies(msg, userId, sessionId, chatId, did) {
  const addons = (await spindle.global_addons.list({ limit: 200, userId }))?.data || [], data = await loadSms(userId, chatId);
  let sw = null, link = false;
  try { sw = await switches(userId, chatId); } catch (e) { link = /permission/i.test(String(e?.message)); console.warn("[내 단축어] 애드온 스위치를 읽지 못함", e); }
  let me = data.me, mine = "";
  try { const card = await readCard(userId, chatId, [block("persona", { marker: "persona_description" })]); me = card.me; mine = card.text; }
  catch (e) { console.warn("[내 단축어] 페르소나를 읽지 못함", e); }
  const sys = mainSystem.get(`${userId}:${chatId}`), live = livePersona(data, sys, mine);
  if (live.changed) await saveSms(userId, chatId, data).catch(() => {});
  spindle.sendToFrontend({ type: "note_fam", chatId, list: families([...addons, ...(sw?.own || [])], live.text, me, sys, sw?.live), link, did, who: sw?.name || "", seen: { me: live.text.length, main: (sys || []).length } }, userId, sessionId ? { frontendSessionId: sessionId } : undefined);
}
async function handleNote(msg, userId, sessionId) {
  const chatId = String(msg.chatId || "");
  if (!chatId) return;
  if (msg.type === "note_family") return sendFamilies(msg, userId, sessionId, chatId);
  if (msg.type === "note_fam_set") return sendFamilies(msg, userId, sessionId, chatId, await flipFamily(msg, userId, chatId));
  const text = String(msg.text ?? "").replace(/\r/g, "").slice(0, NOTE_MAX);
  let list = await savedNotes(userId), added, fill;
  if (msg.type === "note_save") await writeNote(userId, noteFile(chatId), text, { text });
  else if (msg.type === "note_keep") {
    const title = String(msg.title || "").replace(/\s+/g, " ").trim().slice(0, 40);
    if (!title || !text.trim()) throw new Error("제목과 내용을 모두 적어 주세요.");
    const at = list.findIndex((n) => (msg.id ? n.id === msg.id : n.title === title));
    if (list.some((n, i) => i !== at && n.title === title)) throw new Error(`‘${title}’ 노트가 이미 있어요. 다른 제목을 적어 주세요.`);
    if (at < 0 && list.length >= 200) throw new Error("노트는 200개까지 보관할 수 있어요.");
    const item = { id: at < 0 ? id() : list[at].id, title, text };
    list = at < 0 ? [...list, item] : list.map((n, i) => (i === at ? item : n));
    await writeNote(userId, NOTES, list, { items: list });
  } else if (msg.type === "note_drop") {
    list = list.filter((n) => n.id !== msg.id);
    await writeNote(userId, NOTES, list, { items: list });
  } else if (msg.type === "note_import") {
    // 전역 애드온을 복사해 온다. 애드온은 읽기만 하고 바꾸지 않는다.
    const got = (await spindle.global_addons.list({ limit: 200, userId }))?.data || [];
    const next = [...list];
    for (const a of got) {
      const body = String(a.content || "").replace(/\r/g, "").slice(0, NOTE_MAX), name = noteTitle(a.label);
      if (!body.trim() || next.some((n) => n.text === body)) continue;
      let title = name;
      for (let i = 2; next.some((n) => n.title === title); i++) title = `${name.slice(0, 35)} (${i})`;
      if (next.length < 200) next.push({ id: id(), title, text: body });
    }
    added = next.length - list.length;
    if (added) { list = next; await writeNote(userId, NOTES, list, { items: list }); }
  } else if (msg.type === "note_fill_look" || msg.type === "note_fill") {
    // 파일에 적힌 글로 전역 애드온과 보관함 노트를 채운다. 먼저 보여 주고(look), 허락하면 바꾼다. 바꾸기 전 글은 따로 보관한다.
    const plan = fillPlan((await spindle.global_addons.list({ limit: 200, userId }))?.data || [], msg.items);
    const box = fillPlan(list.map((n) => ({ id: n.id, label: n.title, content: n.text })), msg.items);
    if (msg.type === "note_fill_look") fill = { look: plan.hits.map((h) => h.label), notes: box.hits.map((h) => h.label), miss: plan.miss.filter((x) => box.miss.includes(x)), same: plan.same + box.same };
    else {
      const undo = await undoList(userId), key = (u) => (u.note ? "n:" : "a:") + u.id, keep = new Map(undo.map((u) => [key(u), u]));
      // 같은 글을 두 번 바꿔도 맨 처음 글로 되돌릴 수 있게 한다
      for (const h of [...plan.hits, ...box.hits.map((x) => ({ ...x, note: true }))]) { const u = keep.get(key(h)); keep.set(key(h), { id: h.id, note: !!h.note, old: u && u.now === h.old ? u.old : h.old, now: h.text }); }
      const saved = [...keep.values()];
      await writeNote(userId, UNDO, saved, { items: saved });
      for (const h of plan.hits) await spindle.global_addons.update(h.id, { content: h.text }, userId);
      list = await swapNotes(userId, list, box.hits.map((h) => ({ id: h.id, from: h.old, to: h.text })));
      await swapChat(userId, chatId, [...box.hits, ...plan.hits].map((h) => [h.old, h.text]));
      fill = { done: plan.hits.length, notes: box.hits.length };
    }
  } else if (msg.type === "note_fill_undo") {
    const undo = await undoList(userId), now = new Map(((await spindle.global_addons.list({ limit: 200, userId }))?.data || []).map((a) => [a.id, String(a.content || "").replace(/\r/g, "")]));
    // 그 뒤에 직접 고친 글은 건드리지 않는다
    const back = undo.filter((u) => (u.note ? list.some((n) => n.id === u.id && n.text === u.now) : now.get(u.id) === u.now));
    for (const u of back) if (!u.note) await spindle.global_addons.update(u.id, { content: u.old }, userId);
    list = await swapNotes(userId, list, back.filter((u) => u.note).map((u) => ({ id: u.id, from: u.now, to: u.old })));
    await swapChat(userId, chatId, [...back].sort((x, y) => y.note - x.note).map((u) => [u.now, u.old]));
    await writeNote(userId, UNDO, [], { items: [] });
    fill = { undone: back.length, left: undo.length - back.length };
  } else if (msg.type === "note_tidy_look" || msg.type === "note_tidy") {
    // 전역 애드온과 제목이 같은 노트(가져온 복사본)만 보관함에서 치운다. 애드온은 그대로 두고, 치운 노트는 되살릴 수 있게 남긴다.
    const names = new Set(((await spindle.global_addons.list({ limit: 200, userId }))?.data || []).filter((a) => String(a.content || "").trim()).map((a) => noteTitle(a.label)));
    const out = list.filter((n) => names.has(n.title) || names.has(n.title.replace(/ \(\d+\)$/, "")));
    if (msg.type === "note_tidy_look") fill = { tidy: out.map((n) => n.title) };
    else if (out.length) {
      const old = await readNote(userId, TIDY, [], pickNotes), ids = new Set(out.map((n) => n.id)), kept = [...old.filter((n) => !ids.has(n.id)), ...out].slice(-400);
      await writeNote(userId, TIDY, kept, { items: kept });
      list = list.filter((n) => !ids.has(n.id));
      await writeNote(userId, NOTES, list, { items: list });
      fill = { tidied: out.length };
    }
  } else if (msg.type === "note_tidy_undo") {
    const back = (await readNote(userId, TIDY, [], pickNotes)).filter((n) => !list.some((x) => x.id === n.id || x.title === n.title)).slice(0, 200 - list.length);
    list = [...list, ...back];
    await writeNote(userId, NOTES, list, { items: list });
    await writeNote(userId, TIDY, [], { items: [] });
    fill = { returned: back.length };
  } else if (msg.type !== "note_open") return;
  const canUndo = (await undoList(userId)).length, canReturn = (await readNote(userId, TIDY, [], pickNotes)).length;
  spindle.sendToFrontend({ type: "note", chatId, text: await chatNote(userId, chatId), list, added, fill, canUndo, canReturn, req: msg.req }, userId, sessionId ? { frontendSessionId: sessionId } : undefined);
}
// 노트를 AI에게 전달할 글로 만든다
export function noteBlock(text) {
  const t = String(text || "").replace(/\{\{user\}\}|\{user\}/gi, "사용자 캐릭터").trim();
  return t ? `[유저노트]\n사용자가 이 채팅에 적어 둔 설정과 요청이다. 이야기 내내 지킨다. 유명하거나 알려졌다고 적힌 것은 등장인물도 이미 안다. 비밀이나 속마음으로 적힌 것은 드러나기 전까지 모른다.\n\n${t}` : "";
}

// ===== 문자: 본편과 따로 저장하고, 답장이 필요할 때만 AI를 부른다 =====
// 받침에 맞는 조사
export const josa = (n, a, b) => { const c = n.charCodeAt(n.length - 1) - 0xac00; return n + (c >= 0 && c < 11172 ? (c % 28 ? a : b) : b); };
const KEEP = 200;
const smsCache = new Map();
const busy = new Set();
const smsFile = (chatId) => `sms_${String(chatId).replace(/[^\w-]/g, "")}.json`;
const okName = (v) => String(v ?? "").replace(/[\n\r<>"`]/g, "").trim().slice(0, 20);
async function loadSms(userId, chatId) {
  const key = `${userId}:${chatId}`;
  if (smsCache.has(key)) return smsCache.get(key);
  let raw = null;
  if (await spindle.userStorage.exists(smsFile(chatId), userId)) raw = JSON.parse(await spindle.userStorage.read(smsFile(chatId), userId));
  const obj = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v : {});
  const data = { threads: obj(raw?.threads), avatars: obj(raw?.avatars), faces: obj(raw?.faces), me: typeof raw?.me === "string" ? raw.me : "", en: obj(raw?.en), call: obj(raw?.call), per: raw?.per && typeof raw.per.text === "string" ? raw.per : null };
  smsCache.set(key, data);
  return data;
}
const saveSms = (userId, chatId, data) => spindle.userStorage.setJson(smsFile(chatId), { version: 1, ...data }, { userId });
function thread(data, name) {
  if (!Object.hasOwn(data.threads, name)) data.threads[name] = { items: [], linked: Object.values(data.threads).some((t) => t.linked) };
  return data.threads[name];
}
function push(t, item) {
  t.items.push({ id: id(), ...item });
  if (t.items.length > KEEP) t.items.splice(0, t.items.length - KEEP);
}
const NAME_LINE = /^[ \t>*_]*([^\s|｜ㅣ"“*`\[\]:#][^|｜ㅣ"“\n`\[\]:]{0,19}?)[ \t*_]*[|｜ㅣ][ \t]*["“]/gm;
const FENCE = /```[^\n]*\n([\s\S]*?)```/g;
// 본편에서 등장인물 이름과, 휴대폰 상태창으로 온 문자를 찾는다
export function scan(messages, me, en, call) {
  const count = new Map(), texts = [];
  const add = (n, k) => { const name = okName(n); if (name && name !== me && !(me && (me.startsWith(name + " ") || name.startsWith(me + " "))) && !/^(?:없음|None$|Nobody|No one)/i.test(name)) count.set(name, (count.get(name) || 0) + k); };
  for (const m of messages) {
    if (m.role !== "assistant") continue;
    const body = String(m.content || "");
    for (const x of body.replace(FENCE, "").matchAll(NAME_LINE)) add(x[1], 1);
    for (const f of body.matchAll(FENCE)) {
      if (!/^\s*```\s*PHONE/i.test(f[0])) continue;
      for (const x of f[1].matchAll(/^\s*(?:함께|With)\s*[:：]\s*([^\n]{1,30}?)\s+[-–—]\s/gm)) add(koName(en, x[1], call), 1);
      const s = /^\s*(?:문자|Text|Message)\s*[:：]\s*([^\n]{1,30}?)\s+[-–—]\s+([^\n]+)/m.exec(f[1]);
      if (s && !/^(?:없음|None\b)/i.test(s[1])) { const from = koName(en, s[1], call); add(from, 1); texts.push({ name: okName(from), ...splitKo(s[2]) }); }
    }
  }
  return { names: [...count].sort((a, b) => b[1] - a[1]).map((x) => x[0]).slice(0, 14), texts };
}
// 카드와 가문 글에서 "클로이 하퍼 (Chloe Harper)", "장남 · 알레산드로 벨리니 (Alessandro)" 같은 줄을 찾아 영어 이름을 익힌다
export function english(text) {
  const out = {};
  for (const m of String(text || "").matchAll(/^[ \t]*(?:#{1,5}[ \t]+|[-*•][ \t]*)?(?:[가-힣0-9 ]{1,12}·[ \t]*)?\**([가-힣]{1,10})(?:[ \t]+[가-힣 \t]{1,20})?\**[ \t]*[(（]([A-Z][A-Za-z'’-]{1,19})[^()（）\n]{0,40}[)）]/gm)) if (!out[m[1]]) out[m[1]] = m[2];
  return out;
}
// "장남 · 이름" 줄에 적힌 내 가족
export function family(text) {
  const out = [];
  for (const m of String(text || "").matchAll(/^[ \t]*(?:외?할아버지|외?할머니|아버지|어머니|(?:장|차|삼|사|막내)?(?:남|녀)|오빠|언니|남동생|여동생|쌍둥이)[ \t]*·[ \t]*([가-힣]{1,10})(?=[ \t(（]|$)/gm)) if (!out.includes(m[1])) out.push(m[1]);
  return out.slice(0, 10);
}
// Mom, 엄마처럼 부르는 말도 가문에 적힌 그 사람으로 본다
const ROLES = { Mom: /^(?:my )?(?:mom|mommy|momma|mama|mamma|mum|mummy|mother|엄마|어머니|어머님)$/i, Dad: /^(?:my )?(?:dad|daddy|papa|pop|father|아빠|아버지|아버님)$/i, Grandma: /^(?:my )?(?:grandma|granny|nana|nonna|grandmother|외?할머니)$/i, Grandpa: /^(?:my )?(?:grandpa|gramps|nonno|grandfather|외?할아버지)$/i };
const roleOf = (v) => { const n = String(v || "").replace(/[^\p{L}\s]/gu, "").trim(); return Object.keys(ROLES).find((k) => ROLES[k].test(n)) || ""; };
export function calls(text, others = []) {
  const found = {}, out = {};
  for (const m of String(text || "").matchAll(/^[ \t]*(외?할아버지|외?할머니|아버지|어머니)[ \t]*·[ \t]*([가-힣]{1,10})(?=[ \t(（]|$)/gm)) { const k = roleOf(m[1]); (found[k] ||= new Set()).add(m[2]); }
  // 할머니가 둘이거나 학교에 같은 이름이 있으면 누구인지 헷갈리므로 묶지 않는다
  for (const [k, v] of Object.entries(found)) { const [n] = v; if (v.size === 1 && !others.includes(n)) out[n] = k; }
  return out;
}
// 휴대폰 화면에 영어로 뜬 이름을 원래 연락처 이름으로 바꾼다
export function koName(en, name, call) {
  const n = String(name || "").trim(), role = call && roleOf(n), kin = role && Object.keys(call).find((k) => call[k] === role);
  if (kin) return kin;
  if (!/^[A-Za-z]/.test(n) || !en) return n;
  const all = n.toLowerCase(), first = all.split(/\s+/)[0], keys = Object.keys(en);
  return keys.find((k) => en[k].toLowerCase() === all) || keys.find((k) => en[k].toLowerCase() === first) || n;
}
// 카드에 영어 이름이 없는 사람(카밀라)은 본편 영어 대사에 나온 이름(Camila)과 소리를 맞춰 찾는다
const CHO = ["k", "k", "n", "t", "t", "l", "m", "p", "p", "s", "s", "", "c", "c", "c", "k", "t", "p", "h"], JONG = { 1: "k", 2: "k", 4: "n", 7: "t", 8: "l", 16: "m", 17: "p", 19: "s", 21: "n", 22: "c", 24: "k", 25: "t", 26: "p" };
const VOW = "aeaeeeeeoaeoouoeuu-ei"; // 가운뎃소리의 대표 모음. ㅡ는 덧붙은 소리라 뺀다
const koSound = (w) => {
  let c = "", v = "";
  for (const ch of w) { const x = ch.charCodeAt(0) - 0xac00; if (x < 0 || x > 11171) continue; c += CHO[Math.floor(x / 588)]; v += VOW[Math.floor(x / 28) % 21]; c += JONG[x % 28] || ""; }
  return { c: c.replace(/(.)\1+/g, "$1"), v: v.replace(/-/g, "") };
};
const enSound = (w) => {
  const s = flat(w).replace(/[^a-z]/g, "").replace(/ph/g, "f").replace(/ck/g, "k").replace(/h$/, "").replace(/c(?=[eiy])/g, "s").replace(/ch|sh|j|g(?=[ei])|z/g, "J").replace(/[cqg]/g, "k").replace(/x/g, "ks").replace(/[bfv]/g, "p").replace(/[dth]{2}|d/g, "t").replace(/r/g, "l").replace(/[wy]/g, "");
  return { c: s.replace(/[aeiou]/g, "").replace(/J/g, "c").replace(/(.)\1+/g, "$1"), v: s.replace(/[^aeiou]+/g, " ").trim().split(" ").map((x) => x[0]).join("") };
};
export function soundName(name, text) {
  const w = String(name).trim();
  if (!/^[가-힣]{2,6}$/.test(w)) return "";
  const a = koSound(w), count = new Map();
  if (a.c.length < 2) return "";
  // 문장 첫머리의 대문자는 이름이 아닐 수 있어서, 문장 가운데에 나온 것만 본다
  for (const m of String(text).matchAll(/(?<=[a-z],? )[A-Z][a-z'’]{2,14}(?![A-Za-z])/g)) { const e = m[0].replace(/['’]s?$/, ""); count.set(e, (count.get(e) || 0) + 1); }
  let best = "", top = 0;
  for (const [e, n] of count) {
    const b = enSound(e);
    if (/[aiouy]$/.test(e) && (w.charCodeAt(w.length - 1) - 0xac00) % 28) continue; // 모음으로 끝나는 이름은 한글에도 받침이 없다
    if (b.c !== a.c || b.v[0] !== a.v[0] || Math.abs(b.v.length - a.v.length) > (a.c.length > 2 ? 1 : 0)) continue;
    const score = 10 - Math.abs(b.v.length - a.v.length) * 3 + Math.min(n, 5) / 10;
    if (score > top) { top = score; best = e; }
  }
  return best;
}
// 그래도 모르는 이름은 AI에게 한 번만 묻는다. 채팅마다 이름 하나에 한 번이다.
const asked = new Set();
export function parseNames(raw, names) {
  const out = {};
  for (const line of String(raw || "").replace(/<think[\s\S]*?<\/think\w*>/gi, "").split(/\r?\n/)) {
    const m = /^[\s\-*•\d.)]*["“]?([^=:："”|]{1,20}?)["”]?\s*[=:：|]+\s*["“]?([A-Z][A-Za-zÀ-ÿ.'’ -]{0,23}?)["”.,]*\s*$/.exec(line), n = m?.[1].trim();
    if (n && names.includes(n) && !out[n] && /[A-Za-z]{2}/.test(m[2])) out[n] = m[2].trim();
  }
  return out;
}
async function askNames(userId, chatId, names, messages) {
  const todo = names.filter((n) => !asked.has(`${userId}:${chatId}:${n}`)).slice(0, 12);
  if (!todo.length) return {};
  for (const n of todo) asked.add(`${userId}:${chatId}:${n}`);
  const near = messages.filter((m) => m.role === "assistant").map((m) => plain(m.content)).join("\n").split("\n").filter((l) => todo.some((n) => l.includes(n))).slice(-14).join("\n").slice(-3000);
  const controller = new AbortController(), timer = setTimeout(() => controller.abort(), 60000);
  try {
    const res = await spindle.generate.quiet({ userId, signal: controller.signal, parameters: { max_tokens: 1500 }, messages: [
      { role: "system", content: "한글로 적힌 등장인물 이름을 영어 이름으로 바꾼다. 그 사람의 출신에 맞는 흔한 철자를 쓴다. 엄마, 코치 같은 호칭은 Mom, Coach처럼 휴대폰 연락처에 저장할 말로 옮긴다. 이름마다 한 줄씩 `한글이름 = English` 형식으로만 쓴다. 설명은 쓰지 않는다." },
      { role: "user", content: `[이야기에서 나온 부분]\n${near || "(없음)"}\n\n[바꿀 이름]\n${todo.join("\n")}` } ] });
    return parseNames(res?.content, todo);
  } catch (e) { console.warn("[내 단축어] 영어 이름을 찾지 못함", e); return {}; }
  finally { clearTimeout(timer); }
}
const same = (a, b) => a === b || a.startsWith(b + " ") || b.startsWith(a + " ");
export function cast(text) {
  const out = [];
  for (const m of String(text || "").matchAll(/^[ \t]*#{1,5}[ \t]+\**([가-힣]{1,10})(?:[ \t]+[가-힣 \t]{1,20})?[ \t]*[(（][A-Za-z][A-Za-z .'’-]*[)）]/gm)) if (!out.includes(m[1])) out.push(m[1]);
  // "[사진]" 목록의 "이름: 기본, 파티…" 줄에서도 찾는다
  for (const m of String(text || "").matchAll(/^[ \t]*(?:[-*][ \t]*)?([가-힣]{1,10})[ \t]*[:：][ \t]*기본[ \t]*,/gm)) if (!out.includes(m[1])) out.push(m[1]);
  return out.slice(0, 20);
}
export function splitKo(line) {
  let s = String(line).trim(), ko = "";
  const bar = s.split("||");
  if (bar.length > 1) { s = bar[0]; ko = bar.slice(1).join(" "); }
  else { const m = /^([\s\S]*?)\s*[(（]([^()（）]*[가-힣][^()（）]*)[)）]\s*$/.exec(s); if (m && m[1].trim()) { s = m[1]; ko = m[2]; } }
  // 문자 전체를 감싼 따옴표만 벗기고, 문장 안에서 쓴 따옴표는 남긴다
  const strip = (v) => { v = v.trim(); const inner = v.slice(1, -1); if (/^["“”][\s\S]*["“”]$/.test(v) && !/["“”]/.test(inner)) return inner.trim(); return (v.match(/["“”]/g) || []).length === 1 ? v.replace(/^["“”]|["“”]$/, "").trim() : v; };
  return { text: strip(s).slice(0, 600), ko: strip(ko).replace(/^[(（]([^()（）]*)[)）]$/, "$1").trim().slice(0, 600) };
}
// AI 답장을 말풍선으로 나눈다
export function parseReply(raw, name, en) {
  const out = [];
  const body = String(raw || "").replace(/<think[\s\S]*?<\/think\w*>/gi, "").replace(/```\w*/g, "");
  for (let line of body.split(/\r?\n/)) {
    line = line.trim().replace(/^(?:[-•*]|\d+[.)])\s+/, "");
    line = line.replace(/^\*{0,2}([^:：|｜ㅣ*]{1,20})\*{0,2}\s*[:：|｜ㅣ](?!\|)\s*/, (all, n) => (n.trim() === name || /^(문자|답장|Text)$/.test(n.trim()) || n.trim() === en ? "" : all));
    if (!line || /^[-=*_\s]+$/.test(line)) continue;
    if (/^[(\[（]?\s*(읽음|읽씹|seen|left on read)\s*[)\]）]?$/i.test(line)) { out.push({ seen: true }); break; }
    // 번역만 따로 다음 줄에 쓴 경우 앞 말풍선에 붙인다
    const only = /^[(（]([^()（）]*[가-힣][^()（）]*)[)）]$/.exec(line), last = out[out.length - 1];
    if (only && last && last.text) { last.ko = last.ko || only[1].trim(); continue; }
    const v = splitKo(line);
    if (v.text) out.push(v);
    if (out.length >= 5) break;
  }
  return out;
}
const plain = (s) => String(s || "").replace(/<think[\s\S]*?<\/think\w*>/gi, "")
  .replace(FENCE, (all, inner) => (/^```\s*PHONE/i.test(all) ? `[시간과 장소: ${inner.trim().split("\n")[0]}]` : ""))
  .replace(/\[\[[^\]\n]*\]\]|!\[[^\]]*\]\([^)]*\)/g, "").replace(/\*/g, "").replace(/\n{2,}/g, "\n").trim();
export function recentScene(messages, me, max = 24000) {
  const out = []; let size = 0;
  for (const m of [...messages].reverse()) {
    if (m.role !== "assistant" && m.role !== "user") continue;
    const t = plain(m.content).slice(-2600);
    if (!t) continue;
    if (size + t.length > max || out.length >= 30) break;
    size += t.length;
    out.unshift(m.role === "user" ? `(${me}) ${t}` : t);
  }
  return out.join("\n\n");
}
const logLine = (x, name, me) => (x.seen ? `(${josa(name, "이", "가")} 읽고 답하지 않음)` : `${x.me ? me : name}: ${x.text}${x.ko ? ` (${x.ko})` : ""}`);
const block = (n, extra) => ({ id: `sms-${n}`, name: n, content: "", role: "system", enabled: true, position: "pre_history", depth: 0, marker: null, isLocked: false, color: null, injectionTrigger: [], characterTagTrigger: [], group: null, categoryMode: null, ...extra });
// 내 이름과 카드 내용을 읽는다. "문자 답장" 권한(generation)만 있으면 된다.
const ME = /<sms_me>([\s\S]*?)<\/sms_me>\s*/;
const SPLIT = "<sms_persona/>";
// 채팅에서 바꿔 켠 애드온은 본편 프롬프트에만 반영된다. 본편이 마지막으로 쓴 페르소나 글을 기억해 두었다가 문자에서도 똑같이 쓴다.
const mainSystem = new Map();
export function livePersona(data, sys, base) {
  const b = String(base || "").trim(), key = b.split("\n")[0].slice(0, 60).trim(); // 애드온은 뒤에 붙으므로 첫 줄로 같은 페르소나인지 본다
  if (!key || /^\[가문/.test(key)) return { text: b, changed: false };
  const hit = (sys || []).find((t) => t.trimStart().startsWith(key)) || (key.length >= 12 ? (sys || []).find((t) => t.includes(`\n${key}`)) : undefined);
  if (hit) {
    const text = hit.slice(hit.indexOf(key)).slice(0, 12000).trim(), changed = data.per?.key !== key || data.per.text !== text;
    data.per = { key, text };
    return { text, changed };
  }
  return { text: data.per?.key === key ? data.per.text : b, changed: false };
}
async function readCard(userId, chatId, blocks) {
  const base = await spindle.assemble({ chatId, generationType: "quiet", blocks: [block("me", { content: "<sms_me>{{user}}</sms_me>" }), ...blocks] }, userId);
  const all = (base?.messages || []).filter((m) => m.role === "system" && typeof m.content === "string").map((m) => m.content.trim()).filter(Boolean).join("\n\n");
  return { me: okName(ME.exec(all)?.[1]) || "사용자", text: all.replace(ME, "") };
}
// 정규식에 있는 캐릭터 사진 중 프로필로 쓸 것을 고른다. 읽기만 한다.
export function pickPhotos(rules, names) {
  const out = {};
  for (const n of names) {
    let best = null, rank = 9;
    for (const x of rules) {
      const m = /^!\[([^\]]*)\]\((data:image\/[^)\s]+|https:\/\/[^)\s]+)\)$/.exec(String(x.replace_string || "").trim());
      if (!m || !same(m[1].trim(), n)) continue;
      const kept = m[2].startsWith("data:"), k = /프로필/.test(x.name) ? 0 : /기본/.test(x.name) ? (kept ? 1 : 2) : kept ? 3 : 4;
      if (k < rank) { rank = k; best = m[2]; }
    }
    if (best) out[n] = best;
  }
  return out;
}
async function sendPhotos(userId, chatId, characterId, names, sessionId) {
  if (!names.length) return;
  const opt = sessionId ? { frontendSessionId: sessionId } : undefined;
  try {
    const rules = await spindle.regex_scripts.getActive({ target: "display", chatId, characterId: characterId || undefined, userId });
    const map = pickPhotos(rules, names);
    if (Object.keys(map).length) spindle.sendToFrontend({ type: "sms_photos", chatId, map }, userId, opt);
  } catch (e) {
    if (/permission/i.test(String(e?.message))) spindle.sendToFrontend({ type: "sms_photos", chatId, need: true }, userId, opt);
  }
}
// 인사로 대화를 끝내려는 문자인지 본다
export function isBye(text) {
  const lines = String(text || "").split(/\n+/).map((x) => x.trim()).filter(Boolean), last = lines[lines.length - 1] || "";
  if (!last || last.length > 70 || /[?？]/.test(last)) return false;
  const t = last.toLowerCase().replace(/['’]/g, "");
  return /\b(?:good ?night|gn|nighty|night night|bye+|byee+|goodbye|ttyl|talk (?:to you )?(?:later|tmrw|tomorrow|soon)|see (?:you|ya|u)(?!r)|cya|catch you later|laters?|gtg|g2g|gotta (?:go|run|sleep|bounce)|got to go|have to go|heading (?:in|out|to bed)|going to (?:bed|sleep)|sleep well|sweet dreams)\b/.test(t)
    || /^(?:ok(?:ay)?[ ,.]+)?night[\s.!~]*[a-z]{0,10}[\s.!~]*$/.test(t)
    || /(?:잘\s?자|굿나잇|굿밤|안녕|바이|이따\s?(?:봐|보자)|나중에\s?(?:봐|보자|얘기)|내일\s?(?:봐|보자)|또\s?연락|나\s?(?:간다|갈게|잘게|잔다)|끊을게|들어갈게)[\s.!~ㅋㅎ]*$/.test(t)
    || /^(?:ok(?:ay)?|k+|kk|bet|cool|sure|fine|alright|aight|got it|will do|ㅇㅋ+|ㅇㅇ|오케이|알겠어|알았어|그래)[\s.!~]*$/.test(t);
}
async function askReply(userId, chatId, name, t) {
  const [{ me, text: read }, messages] = await Promise.all([
    readCard(userId, chatId, [
      block("char", { marker: "char_description" }), block("lore", { marker: "world_info_before" }), block("memory", { content: "{{loomSummary}}\n{{memories}}" }),
      block("split", { content: SPLIT }), block("persona", { marker: "persona_description" }),
    ]),
    spindle.chat.getMessages(chatId, { tail: 40 }),
  ]);
  const note = noteBlock(await chatNote(userId, chatId).catch(() => ""));
  const data = await loadSms(userId, chatId), [story, base = ""] = read.split(SPLIT), mine = (await personaNow(userId, chatId, data, base, me)).text;
  const setting = `${mine ? `[${me}]\n${mine}\n\n` : ""}${story.trim()}`.slice(0, 24000) + (note ? `\n\n${note}` : "");
  let cut = t.items.length;
  while (cut > 0 && t.items[cut - 1].me) cut--;
  const log = t.items.slice(Math.max(0, cut - 120), cut).map((x) => logLine(x, name, me)).join("\n");
  const now = t.items.slice(cut).map((x) => x.text).join("\n");
  // 몇 번이나 주고받았는지 세고, 인사가 나오면 거기서 끝낸다
  const bye = isBye(now), theirs = [];
  for (let i = cut - 1; i >= 0 && !t.items[i].me; i--) theirs.unshift(t.items[i]);
  if (bye && theirs.some((x) => x.seen || (x.text && isBye(x.text)))) return [{ seen: true }];
  let turns = 0;
  for (let i = t.items.length - 1; i >= 0; i--) { const x = t.items[i]; if (x.seen || (i < cut && x.text && isBye(x.text) && !/^(?:ok|k|bet|cool|sure|fine|alright)/i.test(x.text))) break; if (x.me && (i === 0 || !t.items[i - 1].me)) turns++; }
  const pace = bye ? `\n[이번 문자]\n${josa(me, "이", "가")} 대화를 마치려 한다. 짧은 인사 한 줄로 끝낸다. 질문, 새 이야기, 새 약속, 붙잡는 말, 놀리는 말을 덧붙이지 않는다.`
    : turns >= 7 ? `\n[이번 문자]\n꽤 오래 주고받았다. 새 화제를 꺼내지 않고 하던 이야기를 매듭짓는다. 할 말이 남지 않았으면 ${josa(name, "이", "가")} 먼저 훈련, 수업, 잠 같은 실제 사정으로 짧게 인사하고 끝낸다.` : "";
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 120000);
  try {
    const res = await spindle.generate.quiet({
      userId, signal: controller.signal, parameters: { max_tokens: 4000 },
      messages: [
        { role: "system", content: `[작품 설정]\n${setting}\n\n[지금 할 일]\n너는 지금 소설을 쓰지 않는다. ${josa(name, "이", "가")} ${me}에게 휴대폰으로 보내는 문자만 쓴다.
- ${name}의 성격, 말투, 지금 기분, ${me}와의 관계를 그대로 살린다. 무조건 다정하거나 편들지 않는다.
- 실제 미국 대학생이 보내는 문자처럼 쓴다. 짧게 끊고 소문자, 줄임말, 오타를 섞는다. 다만 ${name}의 평소 말투와 성격에 맞는 만큼만 쓰고, 이모지도 그럴 사람만 쓴다.
- ${josa(me, "이", "가")} 방금 보낸 말에 먼저 답한다. 질문에는 답하고 농담은 받아친다. 관심이 있으면 되묻는다. 다만 실제 문자처럼 끝이 있다. 용건이 끝나면 질문이나 새 얘기를 붙이지 않고 거기서 멈춘다. 두 번 가운데 한 번은 질문도 약속도 도발도 없이 끝낸다.
- [지금까지 나눈 문자]에서 이미 묻고 답한 것, 정한 약속, ${josa(me, "이", "가")} 알려 준 사실을 기억하고 쓴다. 이미 들은 것을 다시 묻거나 처음 듣는 척하지 않는다.
- [최근 장면]의 시간, 장소, 하던 일을 이어받는다. 지금 ${me}와 같은 자리에 있으면 옆에서 몰래 보내는 문자가 된다.
- ${josa(name, "이", "가")} 직접 보거나 들은 것과 널리 알려진 사실만 안다. 유명한 가문이면 이미 알고 있다. 다른 사람과 나눈 문자나 ${me}의 속마음은 모른다.
- ${me}의 말과 행동은 쓰지 않는다. 문자로 할 수 없는 큰 사건을 만들지 않는다.
[형식]
말풍선 하나를 한 줄에 쓴다. 보통 1~3줄, 많아도 4줄. 줄마다 이렇게 쓴다.
영어 문자 || 자연스러운 한국어 반말 뜻
사진을 보낼 때는 [photo: 짧은 설명] || [사진: 짧은 설명] 이라고 쓴다. ${josa(name, "이", "가")} 정말 답하지 않을 상황이면 (읽음) 한 줄만 쓴다.
이름표, 지문, 설명, 따옴표, 상태창은 쓰지 않는다.${pace}` },
        { role: "user", content: `[최근 장면]\n${recentScene(messages, me) || "(아직 없음)"}\n\n[지금까지 ${josa(name, "과", "와")} 나눈 문자]\n${log || "(처음 보내는 문자)"}\n\n${now ? `[방금 ${josa(me, "이", "가")} 보낸 문자]\n${now}` : `[상황]\n${josa(name, "이", "가")} 먼저 문자를 보낸다. 앞의 문자를 되풀이하지 않는다.`}\n\n${name}의 문자만 쓴다.` },
      ],
    });
    const items = parseReply(res?.content, name, data.en[name]);
    if (!items.length) throw new Error("답장이 비어 있어요. 다시 받기를 눌러 주세요.");
    return bye ? items.slice(0, 1) : items;
  } finally { clearTimeout(timer); }
}
function smsError(e) {
  const m = e instanceof Error ? e.message : String(e);
  if (/permission/i.test(m)) return "문자를 쓰려면 권한을 한 번 허용해야 해요.";
  if (/no connection profile/i.test(m)) return "기본 연결이 정해져 있지 않아요. ‘연결’에서 쓸 모델의 ‘수정’을 누르고 ‘기본 연결로 설정’을 켜 주세요.";
  if (/abort/i.test(m)) return "답장이 너무 오래 걸려서 멈췄어요. 다시 받기를 눌러 주세요.";
  return m.slice(0, 200);
}
// 문자 화면 설정: 휴대폰을 영어로 쓸지, 한국어 뜻을 늘 보일지
const PREFS = "sms_prefs.json";
const smsPrefs = (userId) => readNote(userId, PREFS, { en: true, ko: false }, (x) => ({ en: x?.en !== false, ko: x?.ko === true }));
async function smsState(userId, chatId, extra = {}) {
  const data = await loadSms(userId, chatId);
  const threads = {};
  for (const [n, t] of Object.entries(data.threads)) threads[n] = { items: t.items.slice(-120), linked: t.linked === true, busy: busy.has(`${userId}:${chatId}:${n}`) };
  spindle.sendToFrontend({ type: "sms", chatId, threads, avatars: data.avatars, en: data.en, call: data.call, prefs: await smsPrefs(userId), ...extra }, userId);
}
async function handleSms(msg, userId, sessionId) {
  const chatId = String(msg.chatId || "");
  if (!chatId) return;
  const data = await loadSms(userId, chatId);
  if (msg.type === "sms_prefs") {
    const p = { ...(await smsPrefs(userId)) };
    for (const k of ["en", "ko"]) if (typeof msg[k] === "boolean") p[k] = msg[k];
    await writeNote(userId, PREFS, p, p);
    return smsState(userId, chatId);
  }
  if (msg.type === "sms_open") {
    let names = [];
    let me = data.me || "사용자", card = "", mine = "", need = false;
    try { ({ me, text: card } = await readCard(userId, chatId, [block("char", { marker: "char_description" }), block("sys", { content: "{{system}}" }), block("split", { content: SPLIT }), block("persona", { marker: "persona_description" })])); [card, mine = ""] = card.split(SPLIT); }
    catch (e) { need = /permission/i.test(String(e?.message)); console.warn("[내 단축어] 카드를 읽지 못함", e); }
    const live = await personaNow(userId, chatId, data, mine, me);
    mine = live.text;
    const en = { ...english(mine), ...english(card) }, call = mine ? calls(mine, cast(card)) : data.call;
    // 지금 페르소나의 가족 이름이 먼저다. 예전 이름은 겹치지 않는 것만 남긴다
    for (const [k, v] of Object.entries(data.en)) if (!en[k] && !Object.values(en).includes(v)) en[k] = v;
    const messages = await spindle.chat.getMessages(chatId, { tail: 60 }), taken = (v) => Object.values(en).some((x) => x.toLowerCase() === v.toLowerCase());
    // 영어 이름을 모르는 사람. 카드 인물과 가족은 이미 위에서 익혔다.
    const lines = messages.filter((m) => m.role === "assistant").map((m) => plain(m.content)).join("\n");
    const unknown = () => [...new Set([...Object.keys(data.threads), ...scan(messages, me, en, call).names])].filter((n) => koName(en, n, call) === n && /[가-힣]/.test(n) && !en[n] && !same(n, me) && !Object.keys(en).some((k) => same(k, n)));
    for (const n of unknown()) { const e = soundName(n, lines); if (e && !taken(e)) en[n] = e; }
    const rest = unknown();
    const learned = JSON.stringify([en, call]) !== JSON.stringify([data.en, data.call]);
    data.en = en; data.call = call;
    // 영어 이름으로 따로 생긴 대화는 원래 이름의 대화로 합친다
    let merged = false;
    for (const n of Object.keys(data.threads)) {
      const k = koName(en, n, call);
      if (k === n || busy.has(`${userId}:${chatId}:${n}`)) continue;
      const from = data.threads[n], to = data.threads[k];
      data.threads[k] = to ? { ...to, items: [...to.items, ...from.items].sort((a, b) => (a.id < b.id ? -1 : 1)).slice(-KEEP), linked: to.linked || from.linked, seenMain: [...(to.seenMain || []), ...(from.seenMain || [])].slice(-60) } : from;
      if (data.avatars[n] && !data.avatars[k]) data.avatars[k] = data.avatars[n];
      delete data.threads[n]; merged = true;
    }
    const found = scan(messages, me, en, call);
    names = found.names;
    // 아직 안 나온 주요 인물도 카드에서 찾아 넣는다
    for (const n of cast(card)) if (!same(n, me) && !names.some((x) => same(x, n))) names.push(n);
    for (const n of family(mine)) if (!same(n, me) && !names.some((x) => same(x, n))) names.push(n);
    let changed = data.me !== me || learned || merged || live.changed;
    data.me = me;
    for (const x of found.texts) {
      if (!x.text || !x.name) continue;
      const t = thread(data, x.name);
      if (t.seenMain?.includes(x.text)) continue;
      push(t, { text: x.text, ko: x.ko, main: true });
      t.seenMain = [...(t.seenMain || []), x.text].slice(-60);
      changed = true;
    }
    if (changed) await saveSms(userId, chatId, data);
    await smsState(userId, chatId, { names, me, need });
    // 화면은 먼저 띄우고, 남은 이름은 뒤에서 물어본 뒤 바꿔 준다
    if (rest.length) askNames(userId, chatId, rest, messages).then(async (got) => {
      const add = Object.entries(got).filter(([k, v]) => !data.en[k] && !Object.values(data.en).includes(v));
      if (!add.length) return;
      for (const [k, v] of add) data.en[k] = v;
      await saveSms(userId, chatId, data);
      await smsState(userId, chatId, { names: names.map((n) => koName(data.en, n, data.call)).filter((n, i, a) => a.indexOf(n) === i), me, need });
    }).catch((e) => console.warn("[내 단축어] 영어 이름을 저장하지 못함", e));
    const people = [...new Set([...Object.keys(data.threads), ...names])];
    return sendPhotos(userId, chatId, typeof msg.characterId === "string" ? msg.characterId : "", people.filter((n) => !data.faces[n]), sessionId);
  }
  if (msg.type === "sms_avatars") {
    let changed = false;
    for (const [n, src] of Object.entries(msg.map || {}).slice(0, 40)) {
      const k = okName(n);
      if (k && typeof src === "string" && src.length < (src.startsWith("data:image/jpeg;base64,") ? 20000 : 2000) && data.avatars[k] !== src) { data.avatars[k] = src; changed = true; }
      if (k && msg.face === true && data.avatars[k] === src && !data.faces[k]) { data.faces[k] = true; changed = true; }
    }
    if (changed) await saveSms(userId, chatId, data);
    return;
  }
  const name = okName(koName(data.en, okName(msg.name), data.call));
  if (!name) return;
  const key = `${userId}:${chatId}:${name}`;
  const t = thread(data, name);
  if (msg.type === "sms_link") t.linked = msg.on === true;
  else if (msg.type === "sms_clear") { if (busy.has(key)) return; t.items = []; }
  else if (msg.type === "sms_remove") { if (busy.has(key)) return; delete data.threads[name]; }
  else if (msg.type === "sms_del") t.items = t.items.filter((x) => x.id !== msg.id);
  else if (msg.type === "sms_send" || msg.type === "sms_again" || msg.type === "sms_more") {
    if (busy.has(key)) return;
    busy.add(key);
    const before = [...t.items];
    try {
      if (msg.type === "sms_send") {
        const text = String(msg.text || "").trim().slice(0, 1000);
        if (!text) return;
        push(t, { me: true, text });
      } else if (msg.type === "sms_again") {
        while (t.items.length && !t.items[t.items.length - 1].me && !t.items[t.items.length - 1].main) t.items.pop();
      }
      await saveSms(userId, chatId, data);
      await smsState(userId, chatId);
      try {
        const got = await askReply(userId, chatId, name, t);
        if (data.threads[name] === t) for (const x of got) push(t, x);
      } catch (e) {
        if (msg.type === "sms_again") t.items = before; // 실패하면 원래 답장을 되살린다
        console.warn("[내 단축어] 문자 답장 실패", e);
        spindle.sendToFrontend({ type: "sms_error", chatId, name, message: smsError(e), permission: /permission/i.test(String(e?.message)) }, userId, sessionId ? { frontendSessionId: sessionId } : undefined);
      }
    } finally { busy.delete(key); }
  } else if (msg.type !== "sms_add") return;
  await saveSms(userId, chatId, data);
  await smsState(userId, chatId);
}
// "본편에 알리기"를 켠 문자만 본편 프롬프트에 붙인다
export function smsNote(data, me) {
  const parts = [];
  for (const [name, t] of Object.entries(data.threads)) {
    if (!t.linked || !t.items.some((x) => !x.main)) continue;
    parts.push(`<${josa(name, "과", "와")} 나눈 문자>\n${t.items.slice(-60).map((x) => logLine(x, name, me)).join("\n")}`);
  }
  if (!parts.length) return "";
  return `[휴대폰 문자 기록]\n${josa(me, "이", "가")} 본편 장면 밖에서 실제로 주고받은 문자다. 문자를 나눈 사람은 내용을 기억하고 말과 행동에 자연스럽게 반영한다. 다른 사람은 직접 듣거나 화면을 보기 전까지 모른다. 문자를 그대로 옮겨 적거나 요약하지 않는다. 문자에서 정한 약속과 이미 나눈 이야기를 처음 듣는 척하지 않고, 인사로 끝난 문자를 상태창에서 다시 이어 가지 않는다.\n\n${parts.join("\n\n")}`;
}
export function insertNote(messages, note) {
  if (!note) return messages;
  const flagged = messages.some((m) => m.__isChatHistory);
  let at = -1;
  for (let i = messages.length - 1; i >= 0; i--) if (flagged ? m_hist(messages[i]) : messages[i].role !== "system") { at = i; break; }
  const out = [...messages];
  out.splice(at < 0 ? out.length : at, 0, { role: "system", content: note });
  return out;
}
// 상태창(```PHONE) 지시가 있으면 휴대폰 내용을 영어로 쓰게 바꾼다. 카드에 저장된 글은 그대로다.
// 레딧 제목을 한국어로 쓰라는 카드 줄과 프리셋의 한국어 예시도 영어로 바꿔 전달한다
const REDDIT = `상태창에 r/학교이름이 있으면, 그 줄은 지금 장면의 요약이 아니라 익명 학생이 커뮤니티에 올린 글 제목이다. 제목은 영어로만 쓴다.
- 글쓴이는 현장 밖에서 보거나 소문을 들은 학생이다. 단둘이 있던 자리, 속마음, 아무도 못 본 일은 모른다. 그럴 때는 캠퍼스의 다른 소문이나 뻘글을 쓴다.
- 실제 미국 대학생이 쓰는 레딧 말투로 과장, 추측, 내기, 하소연, 놀림을 섞는다. lmao, ngl, bro, WHO is she, not him..., am I the only one 같은 말과 이모지 한두 개를 쓸 수 있다.
- [SPOTTED] [LIVE] [TEA] [RUMOR] [RANT] 같은 말머리를 바꿔 가며 붙이고, 없이도 쓴다.
- 등번호, 별명, 옷차림으로 부른다. 이름을 모르는 사람은 "that transfer girl", "blue dress"처럼 부른다.
- 한 줄, 90자 안팎. 뉴스 기사나 설명문처럼 쓰지 않는다. 직전 제목을 다시 쓰지 않는다.
나쁜 예: #21 was seen sitting in a store holding shopping bags
좋은 예: [SPOTTED] #21 on bag duty at the mall lmaooo WHO is in that fitting room
좋은 예: [RUMOR] #12 lost at beer pong and there's allegedly video 💀
좋은 예: student section sold out?? i'm a SENIOR and i'm watching the opener from my couch`;
const redditEn = (t) => t.replace(/상태창에 r\/학교이름이나 레딧 줄이 있으면[\s\S]*?(?:\n(?:나쁜|좋은) 예:[^\n]*)+/g, REDDIT).replace(/^([ \t]*-?[ \t]*r\/[^\n:：]{1,20}[:：][^\n]*?)한국어로/gm, "$1영어로");
export function englishPhone(messages) {
  let hit = false;
  if (!messages.some((m) => m.role === "system" && !m.__isChatHistory && typeof m.content === "string" && /```PHONE[ \t]*\n/.test(m.content))) return messages;
  const out = messages.map((m) => (m.role === "system" && !m.__isChatHistory && typeof m.content === "string" ? { ...m, content: redditEn(m.content) } : m)).map((m) => {
    if (hit || m.role !== "system" || typeof m.content !== "string" || m.__isChatHistory) return m;
    const f = /```PHONE[ \t]*\n([\s\S]*?)```/.exec(m.content);
    if (!f) return m;
    hit = true;
    const turn = /[ㅣ｜|]\s*(T-[^\n]*)/.exec(f[1])?.[1].trim();
    const form = `\`\`\`PHONE\nThu, Sep 3ㅣ10:09 PMㅣplace${turn ? `ㅣ${turn}` : ""}\nr/BSU: title of the top post on the school subreddit right now\nWith: Name - what they're wearing - what they're doing right now\nText: Sender - "the text"\nPlans: day, time and place of the next plan\n\`\`\``;
    return { ...m, content: m.content.slice(0, f.index) + form + m.content.slice(f.index + f[0].length) + "\n\n[휴대폰 상태창은 영어로]\n- PHONE 상태창 안은 모두 영어로만 쓴다. 한국어, 한국어 뜻풀이, 괄호 번역을 넣지 않는다. 지난 답장의 상태창이 한국어였어도 따라 하지 않는다.\n- 줄 이름은 r/BSU, With, Text, Plans를 그대로 쓴다. 위에서 말한 함께는 With, 문자는 Text, 일정은 Plans다. 해당하는 것이 없으면 None이라고 쓴다.\n- 날짜는 Thu, Sep 3, 시각은 10:09 PM처럼 쓴다. 인물 이름은 설정에 적힌 영어 이름으로 쓴다.\n- 레딧 제목은 실제 미국 대학생이 올린 글처럼 영어 슬랭으로 쓴다. 한국어 제목은 쓰지 않는다.\n- 본문의 지문과 대사는 평소 형식 그대로 쓴다." };
  });
  if (hit) out.push({ role: "system", content: "[상태창 마지막 확인]\nPHONE 상태창을 쓸 때 r/BSU 제목까지 모두 영어로 쓴다. 지난 답장의 레딧 제목이 한국어였어도 이번부터 영어로 쓴다.\n예: r/BSU: [RANT] whoever keeps stealing my parking spot by the gym i WILL find you 💀" });
  return out;
}
// 사진 표시([[인물:사진]])를 쓰는 카드에서, 사진이 맨 위에 몰리지 않게 자리를 정해 준다
export function spreadPhotos(messages) {
  if (!messages.some((m) => m.role === "system" && !m.__isChatHistory && typeof m.content === "string" && /사진/.test(m.content) && /\[\[[^\[\]\n]*[:：][^\[\]\n]*\]\]/.test(m.content))) return messages;
  return [...messages, { role: "system", content: "[사진 넣는 자리]\n앞에 적힌 사진 규칙 가운데 개수와 자리는 아래를 따른다.\n- 답장 하나에 [[인물:사진이름]]은 많아야 2개다. 장면에 여러 명이 있어도 가장 눈에 띄는 한두 명만 넣는다.\n- 사진 두 개를 연달아 쓰거나 답장 맨 위에 모아 쓰지 않는다. 그 인물이 처음 말하거나 움직이는 줄 바로 앞에 하나만 넣고, 다음 사진까지 대사나 지문이 네 줄 이상 온다.\n- 같은 장소, 같은 차림이면 직전 답장에 나온 인물의 사진을 다시 넣지 않는다. 넣을 이유가 없으면 사진 없이 쓴다.\n- 지난 답장에 사진이 몰려 있었어도 따라 하지 않는다." }];
}
const m_hist = (m) => m.__isChatHistory === true;
// 긴 대화에서 AI가 놓치기 쉬운 것만 짧게 모아 답장 바로 앞에 다시 알려 준다: 내가 한 말, 이미 나온 질문, 이미 온 문자
const QUOTE = /^[ \t>*_]*([^\s|｜ㅣ"“*`\[\]:#][^|｜ㅣ"“\n`\[\]:]{0,19}?)[ \t*_]*[|｜ㅣ][ \t]*["“]([^\n]*?)["”](?=[ \t]*(?:[(（*]|$))/gm;
export function recall(messages, me) {
  const hist = messages.filter((m) => m_hist(m) && typeof m.content === "string"), ai = hist.filter((m) => m.role === "assistant");
  if (ai.length < 3 || !ai.some((m) => m.content.replace(FENCE, "").search(NAME_LINE) >= 0)) return messages;
  const cut = (t, n) => (t.length > n ? t.slice(0, n).trim() + "…" : t);
  const said = hist.filter((m) => m.role === "user").slice(0, -1).map((m) => cut(m.content.replace(/(^|\s)[/／][가-힣A-Za-z]+/g, " ").replace(/\s+/g, " ").trim(), 180)).filter((t) => t.length > 5).slice(-14);
  const asked = [], texts = [];
  for (const m of ai) {
    for (const x of m.content.replace(FENCE, "").matchAll(QUOTE)) for (const q of x[2].match(/[^.!?]+\?+/g) || []) { const k = q.replace(/\s+/g, " ").trim().replace(/^['’]+/, ""); if (k.length > 11 && !asked.some((a) => a.k === k)) asked.push({ n: x[1].trim(), k }); }
    for (const f of m.content.matchAll(FENCE)) { if (!/^```\s*PHONE/i.test(f[0])) continue; const s = /^\s*(?:문자|Text|Message)\s*[:：]\s*([^\n]{1,30}?)\s+[-–—]\s+([^\n]+)/m.exec(f[1]); texts.push(s && !/^(?:없음|None\b)/i.test(s[1]) ? { n: s[1].trim(), k: cut(s[2].trim(), 110) } : null); }
  }
  const got = texts.filter((x, i) => x && !texts.slice(i + 1).some((y) => y?.k === x.k)), last = texts.slice(-2), nag = last.length === 2 && last[0] && last[1] && last[0].n === last[1].n ? last[1].n : "";
  const part = [];
  if (said.length) part.push(`<{{user}}가 이미 한 말과 행동>\n${said.map((t) => `- ${t}`).join("\n")}`);
  if (asked.length) part.push(`<인물들이 이미 한 질문. 답을 들었거나 지나간 것이다>\n${asked.slice(-26).map((a) => `- ${a.n}: ${cut(a.k, 110)}`).join("\n")}`);
  if (got.length) part.push(`<상태창에 이미 온 문자>\n${got.slice(-7).map((a) => `- ${a.n}: ${a.k}`).join("\n")}`);
  part.push(`<지킬 것>
- 위에 있는 질문, 놀람, 농담을 같은 뜻으로 되풀이하지 않는다. 이미 들은 사실은 아는 상태에서 반응한다.
- 쓰기 전에 지난 대화에서 지금 장소, 시각, 진행 중인 일, 누가 무엇을 언제 알게 됐는지를 확인하고 그대로 잇는다. 끝난 일을 다시 시작하거나 없던 사정을 만들지 않는다.
- 상태창의 문자는 새 용건이 있을 때만 쓴다. 같은 재촉이나 비슷한 문장은 쓰지 않고, 새 용건이 없으면 비워 두는 표기(없음 또는 None)를 쓴다.${nag ? ` ${nag}의 문자는 연달아 왔으므로 이번에는 쓰지 않는다.` : ""}
- 괄호 안 한국어 뜻에서 she, he를 모두 "걔"로 옮기지 않는다. 부모님은 엄마, 아빠, 어머니, 아버지로, 교수와 코치는 그 호칭으로 옮긴다.`);
  return [...messages, { role: "system", content: `[잊지 말 것]\n지난 대화에서 뽑은 메모다. 답장에 그대로 옮겨 적지 않는다.\n\n${part.join("\n\n")}`.replaceAll("{{user}}", me || "사용자 캐릭터") }];
}

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
export function matcher(list) {
  const names = list.map((x) => x.name).sort((a, b) => b.length - a.length).map(esc);
  return names.length ? new RegExp(`(^|\\s)[/／](${names.join("|")})(?=$|[\\s.,!?~])`, "g") : null;
}
const mapText = (content, fn) =>
  typeof content === "string" ? fn(content)
    : Array.isArray(content) ? content.map((p) => (p && p.type === "text" && typeof p.text === "string" ? { ...p, text: fn(p.text) } : p))
      : content;

export async function expand(messages, list, resolve) {
  const re = matcher(list);
  if (!re) return messages;
  const flagged = messages.some((m) => m.__isChatHistory);
  const isTurn = (m) => (flagged ? m.__isChatHistory === true : m.role !== "system");
  let last = -1;
  for (let i = messages.length - 1; i >= 0; i--) {
    if (!isTurn(messages[i])) continue;
    if (messages[i].role === "user") last = i;
    break; // 마지막 대화가 AI 답장이면 새 요청이 아니다
  }
  const used = [];
  const out = messages.map((m, i) => {
    if (m.role !== "user" || !isTurn(m)) return m;
    return {
      ...m,
      content: mapText(m.content, (t) => t.replace(re, (_, lead, name) => {
        if (i !== last) return `${lead}(지난 요청: ${name}, 끝남)`;
        const item = list.find((x) => x.name === name);
        if (item && !used.includes(item)) used.push(item);
        return `${lead}(요청: ${name})`;
      })),
    };
  });
  if (!used.length) return out;
  const body = [];
  for (const item of used) {
    const text = item.content.replace(/\{\{user\}\}|\{user\}/gi, "{{user}}").replace(/\{\{char\}\}|\{char\}/gi, "등장인물들");
    body.push(`## ${item.name}\n${await resolve(text)}`);
  }
  out.push({
    role: "system",
    content: `[이번 답장에만 적용되는 사용자 요청]\n아래 요청이 평소의 분량, 형식, 상태창 규칙보다 우선한다. 요청에 없는 부분은 평소 규칙을 따른다. 사용자가 단축어와 함께 적은 글은 대상과 조건으로 반영한다.\n\n${body.join("\n\n")}`,
  });
  return out;
}

let dispose = null;
function register() {
  if (dispose) dispose();
  dispose = spindle.registerInterceptor(async (messages, ctx) => {
    if (!ctx?.userId) return messages;
    if (ctx.chatId) {
      try { messages = insertNote(messages, noteBlock(await chatNote(ctx.userId, ctx.chatId))); }
      catch (e) { console.warn("[내 단축어] 유저노트를 읽지 못함", e); }
    }
    if (ctx.generationType === "impersonate") return messages;
    if (ctx.chatId) mainSystem.set(`${ctx.userId}:${ctx.chatId}`, messages.filter((m) => m.role === "system" && !m.__isChatHistory && typeof m.content === "string").map((m) => m.content));
    try { if ((await smsPrefs(ctx.userId)).en) messages = englishPhone(messages); }
    catch (e) { console.warn("[내 단축어] 휴대폰 언어 설정을 읽지 못함", e); }
    messages = spreadPhotos(messages);
    try { messages = recall(messages, ctx.chatId ? (await loadSms(ctx.userId, ctx.chatId)).me : ""); } catch (e) { console.warn("[내 단축어] 기억 메모를 만들지 못함", e); }
    const list = await load(ctx.userId);
    if (ctx.chatId) {
      try {
        const data = await loadSms(ctx.userId, ctx.chatId);
        if (Object.values(data.threads).some((t) => t.linked)) messages = insertNote(messages, smsNote(data, data.me || "사용자"));
      } catch { /* 문자 기록을 못 읽어도 본편은 그대로 진행한다 */ }
    }
    return expand(messages, list, async (text) => {
      if (!text.includes("{{")) return text;
      try {
        return (await spindle.macros.resolve(text, { chatId: ctx.chatId, characterId: ctx.characterId, userId: ctx.userId, commit: false })).text;
      } catch {
        return text.replaceAll("{{user}}", "사용자 캐릭터");
      }
    });
  }, 1000);
}
register();
spindle.permissions.onChanged((d) => {
  if (d?.permission === "interceptor" && d.granted) register();
});
