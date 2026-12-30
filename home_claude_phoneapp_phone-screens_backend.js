// 폰 화면: 등장인물의 휴대폰을 앱 화면 모양으로 보여 준다.
// 1) 채팅에 넣기: 내 메시지의 📱[스냅챗 · 줄리안] 표시를 AI에게 줄 설명으로 바꾼다. 저장된 글은 그대로다.
// 2) 몰래 보기: 채팅 밖에서 화면만 만들어 따로 저장한다. 이야기에는 들어가지 않는다.
const GUIDE = {
  group: `- 다 큰 어른 남자들끼리 하는 말이다. 욕, 허세, 서로 까기, 19금 드립이 거리낌 없이 나온다. 무리에서 제일 시끄럽고 능글맞은 사람이 제일 심하다(줄리안이 있으면 줄리안이다). 야한 말장난과 과장을 쉬지 않고 던지고, 까여도 신나서 한술 더 뜬다.
- 드립은 웃기려고 치는 말이다. 설교, 갑작스러운 고백, 성행위를 길게 설명하는 글로 흐르지 않는다.
- 최근 장면에서 실제로 있었던 일을 물고 늘어진다. 같은 자리에 있으면서 옆에서 폰으로 떠드는 것도 좋다.
- 이름을 가려도 누가 말했는지 알 수 있게 말수와 말투, 이모지 쓰는 버릇을 다르게 쓴다. 말수 적은 사람은 한두 단어로 끝내고, 말리던 사람도 결국 말려든다.
- 메시지 16~24개. 사진 1~2장, 캡처나 입력 중 같은 알림 1~3개를 섞는다.`,
  ai: `- 요금제는 형편과 성격에 맞게, 아이디는 본인이 지었을 법하게 정한다. 이미 나온 요금제와 아이디가 있으면 그대로 쓴다.
- 남에게는 못 물어볼 것을 묻는다. 최근 장면에서 생긴 일이 진짜 이유인데, 친구 얘기나 과제인 척 돌려 말한다. 위로는 필요 없다거나 그 얘기는 꺼내지 말라는 식으로 조건을 먼저 걸면서 묻지도 않은 속사정을 흘린다. 질문하는 방식에서 성격이 드러나야 한다.
- AI의 말투는 앱마다 다르다. ChatGPT는 싹싹하고 이모지를 붙이며, Claude는 신중하게 되묻고, Gemini는 번호를 매겨 정리한다. 모두 공손한데 눈치 없이 정곡을 찌른다. 대답은 한마디로 끝내지 않고 진짜 AI처럼 두세 문장이나 번호 목록으로 쓴다.
- 세 번에서 다섯 번 주고받고, 마지막은 사람이 발끈하거나 대화를 지우거나 못 들은 척하며 끝낸다.`,
  photos: `- 앨범 4~6개, 최근 사진 5~6장, 제일 아끼는 사진 1장을 쓴다. 앨범 이름은 본인이 지은 티가 나게 하고, 남이 보면 안 되는 잠긴 앨범을 하나 넣는다.
- 최근 사진은 최근 장면에서 이 사람이 실제로 찍거나 저장했을 만한 것이다. 흔들린 사진, 캡처, 실수로 찍힌 사진도 섞는다.
- 아끼는 사진에는 혼자 붙여 둔 말을 이 사람 말투로 단다. 왜 저장했는지 속이 훤히 보여야 한다.`,
  private: `- 비공개 창에 열어 둔 탭 8개와 본 영상 2개를 쓴다. 뒤로 갈수록 속마음이 드러나거나 엉뚱한 데로 새는 흐름을 만든다.
- 최근 장면에서 들은 말, 신경 쓰이는 사람, 걱정거리에서 검색이 시작된다. 들키면 창피한 야한 검색도 성격에 맞으면 한두 개 섞는다. 제목과 뒷이야기로 웃기고, 내용을 자세히 풀어 쓰지는 않는다.
- 뒷이야기에는 어디까지 읽다 멈췄는지, 눌렀다 취소했는지, 왜 비공개 창인지 같은 구체적인 흔적을 쓴다.`,
  notes: `- 혼자만 보려고 적은 메모 4개. 할 일, 보내지 못한 문자 초안, 혼잣말, 이상한 목록처럼 종류를 섞는다. 지웠다 다시 쓴 흔적이나 갑자기 끊긴 문장도 좋다. 메모마다 2~5줄.`,
  mind: `- 겉으로 하는 말과 행동 밑에서 지금 이 순간 굴러가는 생각을 1인칭 독백으로 쓴다. 여섯에서 여덟 토막으로 나누고, 토막마다 세 문장에서 여섯 문장이다.
- 생각은 정리되어 있지 않다. 딴생각으로 새고, 스스로 말을 뒤집고, 인정하기 싫은 대목에서 말을 돌린다. 욕과 말버릇도 그 사람 그대로다.
- 본인이 보고 들은 것만 안다. 남의 속마음은 추측할 뿐이고 틀려도 된다.`,
  dream: `- 진지할수록 웃긴 상상이다. 몇 년 뒤의 결혼식, 우승 인터뷰, 멋진 복수, 별것 아닌 아침 커피처럼 사람마다 상상하는 장면과 적는 방식이 다르다. 누구는 장면 번호를 매기고, 누구는 보고서처럼 쓰고, 말수 적은 사람은 몇 단어로 끝낸다.
- 최근 장면에서 나온 말과 물건을 상상 속에 다시 등장시킨다. 상상이 본인 뜻대로 안 되고 자꾸 딴 데로 새는 순간을 하나 넣는다.
- 야한 상상도 성격에 맞으면 스쳐 간다. 암시와 농담으로 넘기고 행위를 자세히 쓰지 않는다. 어디까지나 상상이고 실제 관계나 과거를 바꾸지 않는다.`,
};
const BOTH = "영어로 쓰고 || 뒤에 자연스러운 한국어 반말 뜻을 꼭 붙인다.";
const FORM = {
  ai: `# 앱 이름과 요금제 | 아이디 | conversation title || 한국어 제목
Q: what they typed || 한국어 뜻
A: what the AI answered || 한국어 뜻
(한 사람의 대화는 # 줄 하나로 시작한다. Q는 사람, A는 AI다. 번호 목록은 A: 아래에 1. 2. 3.으로 한 줄씩 쓰고 줄마다 || 뜻을 붙인다. ${BOTH})`,
  photos: `# Albums
앨범 이름 | 장수 | 무엇이 들었는지 한국어 한 줄
잠긴 앨범 이름 | Locked | 한국어 한 줄
# Recent
사진 속 모습 한국어 한 줄 (사진마다 한 줄)
# Favorite
사진 속 모습 한국어 한두 문장
Caption: words in their voice || 한국어 뜻`,
  private: `[사이트 이름] what they searched or the page title || 한국어 뜻 || 뒷이야기 한국어 한두 문장
[Video] video title || 한국어 뜻 || 어디까지 봤는지 한국어 한 줄
(탭 하나에 한 줄. 번호는 붙이지 않는다.)`,
  notes: `# note title || 한국어 제목
one line of the note || 한국어 뜻
(${BOTH})`,
  mind: `one block of thought || 한국어 뜻
(생각 한 토막을 줄바꿈 없이 한 줄에 쓴다. ${BOTH} 따옴표로 감싸지 않는다.)`,
  dream: `상상을 한국어로 쓴다. 문단 사이는 한 줄 비운다.`,
};
// 캐릭터 그림이 있으면 화면 속 사진 자리에 그 그림을 쓴다
const artLine = (art) => (art ? `\n인물이 나오는 사진이면 그 줄의 영어나 한국어 설명 끝에 @인물:사진이름을 붙인다. 아래 목록에 있는 것만 그대로 쓰고, 상황과 맞지 않으면 붙이지 않는다. 같은 사진을 두 번 쓰지 않는다.\n사진 목록: ${art}` : "");
const viewForm = (kind, art = "") => `[화면 쓰는 법]
이 내용은 아래 표시 사이에만 쓴다. 전용 화면으로 바뀌는 표시이므로 모양을 그대로 지키고, 코드 블록으로 감싸지 않는다. 여러 사람이면 사람마다 표시를 따로 쓴다.
<peek-view kind="${kind}" owner="그 사람의 영어 이름"${/^(?:ai|photos|private)$/.test(kind) ? ' time="지금 장면 시각, 예: 10:46 PM" battery="남은 배터리 숫자"' : ""}${kind === "dream" ? ' title="본인이 붙였을 법한 한국어 제목"' : ""}>
${FORM[kind]}
</peek-view>${kind === "photos" ? artLine(art) : ""}`;
const groupForm = (art = "") => `[단톡방 쓰는 법]
단톡방 대화는 아래 표시 사이에만 쓴다. 휴대폰 화면으로 바뀌는 표시이므로 모양을 그대로 지키고, 코드 블록으로 감싸지 않는다.
<group-chat name="방 이름" owner="폰 주인의 영어 이름" time="지금 장면 시각, 예: 10:46 PM" battery="남은 배터리 숫자">
Name: message in English || 자연스러운 한국어 반말 뜻
Name: message that got reactions || 한국어 뜻 || 😂💀
Name: [photo: short description] || [사진: 짧은 설명]
(Name screenshotted the chat) || (누가 대화를 캡처함)
(Name is typing...) || (누가 입력 중)
</group-chat>
한 줄에 메시지 하나만 쓴다. 반응 이모지는 대여섯 메시지에 하나쯤만 단다. 이름은 영어 이름만 쓰고, 이름과 메시지를 따옴표로 감싸지 않는다. 메시지는 영어로 쓰고 || 뒤에 한국어 뜻을 꼭 붙인다. 실제 미국 대학생 단톡방처럼 짧게 끊고 소문자, 줄임말, 이모지를 사람마다 다르게 쓴다. 방 이름은 이 사람들이 지었을 법하게 짓고, 이미 나온 방 이름이 있으면 그대로 쓴다.${artLine(art)}`;
const AI = { gpt: "ChatGPT", cla: "Claude", gem: "Gemini" };
const AROUND = "- 앞에는 그 사람이 지금 무엇을 하는 중인지 보여 주는 지문 한두 문단, 뒤에는 장면으로 돌아오는 지문 한 문단을 쓴다. {{user}}의 말과 행동은 쓰지 않는다. 상태창은 평소대로 쓴다.\n- 화면에 나온 내용은 그 사람만 안다. 본문에서 직접 본 사람이 있을 때만 그 사람도 안다.";
// 앱마다 할 일. what은 사용자가 고쳐 쓸 수 있다.
export const APPS = {
  group: { name: "스냅챗", kind: "group", what: `남자 주요 인물들만 있는 단톡방에서 벌어지는 락커룸 토크다. 여자 인물들과 {{user}}는 이 방에 없고, 이런 대화가 있는 줄도 모른다. 이 작품에 남자가 둘이 안 되면 제일 친한 무리의 단톡방으로 바꾼다.\n${GUIDE.group}` },
  gpt: { name: "ChatGPT", kind: "ai", what: `인물 한 명이 ChatGPT와 나눈 대화 하나다.\n${GUIDE.ai}` },
  cla: { name: "Claude", kind: "ai", what: `인물 한 명이 Claude와 나눈 대화 하나다.\n${GUIDE.ai}` },
  gem: { name: "Gemini", kind: "ai", what: `인물 한 명이 Gemini와 나눈 대화 하나다.\n${GUIDE.ai}` },
  photos: { name: "사진첩", kind: "photos", what: `인물 한 명의 휴대폰 사진첩이다.\n${GUIDE.photos}` },
  private: { name: "시크릿모드", kind: "private", what: `인물 한 명이 비공개 창으로 몰래 찾아본 것이다.\n${GUIDE.private}` },
  notes: { name: "메모", kind: "notes", what: `인물 한 명의 메모 앱이다.\n${GUIDE.notes}` },
  mind: { name: "속마음", kind: "mind", what: `인물 한 명의 속마음이다.\n${GUIDE.mind}` },
  dream: { name: "망상", kind: "dream", what: `인물 한 명이 머릿속에서 멋대로 펼치는 상상이다. 다섯 줄에서 열 줄이다.\n${GUIDE.dream}` },
};
const formOf = (id, art) => {
  const k = APPS[id].kind; if (k === "group") return groupForm(art);
  const f = viewForm(k, art); return AI[id] ? f.replace("# 앱 이름과 요금제", `# ${AI[id]} (요금제)`) : f;
};

// ===== 저장 =====
const cache = new Map();
const safe = (v) => String(v).replace(/[^\w-]/g, "");
async function read(userId, file, fallback) {
  const key = `${userId}:${file}`;
  if (cache.has(key)) return cache.get(key);
  let v = fallback;
  if (await spindle.userStorage.exists(file, userId)) { const raw = JSON.parse(await spindle.userStorage.read(file, userId)); if (raw?.data && typeof raw.data === "object" && !Array.isArray(raw.data)) v = raw.data; }
  cache.set(key, v); return v;
}
async function write(userId, file, data) { await spindle.userStorage.setJson(file, { version: 1, data }, { userId }); cache.set(`${userId}:${file}`, data); }
const EDITS = "edits.json", PREFS = "prefs.json", peekFile = (chatId) => `peek_${safe(chatId)}.json`, newFile = (chatId) => `new_${safe(chatId)}.json`;
const whatOf = async (userId, id) => { const e = await read(userId, EDITS, {}).catch(() => ({})); return typeof e[id] === "string" && e[id].trim() ? e[id] : APPS[id].what; };

// ===== 인물과 그림 =====
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
export const josa = (n, a, b) => { const c = n.charCodeAt(n.length - 1) - 0xac00; return n + (c >= 0 && c < 11172 ? (c % 28 ? a : b) : b); };
const same = (a, b) => a === b || a.startsWith(b + " ") || b.startsWith(a + " ");
const okName = (v) => String(v ?? "").replace(/[\n\r<>"`\[\]·]/g, "").trim().slice(0, 40);
const flat = (v) => v.toLowerCase();
const NAME_LINE = /^[ \t>*_]*([^\s|｜ㅣ"“*`\[\]:#][^|｜ㅣ"“\n`\[\]:]{0,19}?)[ \t*_]*[|｜ㅣ][ \t]*["“]/gm;
const FENCE = /```[^\n]*\n([\s\S]*?)```/g;
// 카드와 가문 글에서 "클로이 하퍼 (Chloe Harper)", "장남 · 알레산드로 벨리니 (Alessandro)" 같은 줄을 찾아 영어 이름을 익힌다
export function english(text) {
  const out = {};
  for (const m of String(text || "").matchAll(/^[ \t]*(?:#{1,5}[ \t]+|[-*•][ \t]*)?(?:[가-힣0-9 ]{1,12}·[ \t]*)?\**([가-힣]{1,10})(?:[ \t]+[가-힣 \t]{1,20})?\**[ \t]*[(（]([A-Z][A-Za-z'’-]{1,19})[^()（）\n]{0,40}[)）]/gm)) if (!out[m[1]]) out[m[1]] = m[2];
  return out;
}
export function cast(text) {
  const out = [];
  for (const m of String(text || "").matchAll(/^[ \t]*#{1,5}[ \t]+\**([가-힣]{1,10})(?:[ \t]+[가-힣 \t]{1,20})?[ \t]*[(（][A-Za-z][A-Za-z .'’-]*[)）]/gm)) if (!out.includes(m[1])) out.push(m[1]);
  // "[사진]" 목록의 "이름: 기본, 파티…" 줄에서도 찾는다
  for (const m of String(text || "").matchAll(/^[ \t]*(?:[-*][ \t]*)?([가-힣]{1,10})[ \t]*[:：][ \t]*기본[ \t]*,/gm)) if (!out.includes(m[1])) out.push(m[1]);
  return out.slice(0, 20);
}
const SCREENS = /<(group-chat|peek-view)\b([^>]*)>([\s\S]*?)<\/\1>/gi;
const noScreen = (t) => String(t || "").replace(SCREENS, "");
export function speakers(messages, me) {
  const count = new Map();
  for (const m of messages) { if (m.role !== "assistant") continue; for (const x of noScreen(m.content).replace(FENCE, "").matchAll(NAME_LINE)) { const n = okName(x[1]); if (n && !same(n, me)) count.set(n, (count.get(n) || 0) + 1); } }
  return [...count].sort((a, b) => b[1] - a[1]).map((x) => x[0]).slice(0, 14);
}
export function artOf(rules) {
  const out = {};
  for (const x of rules || []) {
    const m = /^!\[([^\]]*)\]\((data:image\/[^)\s]+|https:\/\/[^)\s]+)\)$/.exec(String(x.replace_string || "").trim()), who = m?.[1].trim();
    if (!who) continue;
    const tag = new RegExp(`\\\\\\[\\\\\\[${esc(who)}:(?:\\\\s|\\[ \\]|[*+?])*([^\\\\\\]\\[]{1,20})`).exec(String(x.find_regex || ""))?.[1] || String(x.name || "").replace(who, "");
    const key = `${who}:${tag.replace(/\s+/g, "")}`;
    if (tag.trim() && !out[key]) out[key] = m[2];
  }
  return out;
}
async function artMap(userId, chatId, characterId) {
  try { return artOf(await spindle.regex_scripts.getActive({ target: "display", chatId: chatId || undefined, characterId: characterId || undefined, userId })); } catch { return {}; }
}
// 지금 이야기에 나오는 사람 그림만 고른다. 다른 작품의 그림이 섞이지 않게 한다.
export const artList = (map, text) => Object.keys(map).filter((k) => !/:프로필/.test(k) && text.includes(k.split(":")[0])).join(", ");

const plain = (t) => String(t || "").replace(/<think[\s\S]*?<\/think\w*>/gi, "")
  .replace(SCREENS, (_, tag, a, inner) => { const who = /owner="([^"]*)"/.exec(a)?.[1] || "본인", label = tag.toLowerCase() === "group-chat" ? "단톡방에 있는 사람" : who; return `[${label}만 아는 내용]\n${inner.trim()}\n[${label}만 아는 내용 끝]`; })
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
const block = (n, extra) => ({ id: `phone-${n}`, name: n, content: "", role: "system", enabled: true, position: "pre_history", depth: 0, marker: null, isLocked: false, color: null, injectionTrigger: [], characterTagTrigger: [], group: null, categoryMode: null, ...extra });
const SPLIT = "<phone_split/>";
async function readCard(userId, chatId) {
  const base = await spindle.assemble({ chatId, generationType: "quiet", blocks: [
    block("me", { content: "<phone_me>{{user}}</phone_me>\n<phone_char>{{char}}</phone_char>" }), block("char", { marker: "char_description" }), block("lore", { marker: "world_info_before" }), block("memory", { content: "{{loomSummary}}\n{{memories}}" }),
    block("split", { content: SPLIT }), block("persona", { marker: "persona_description" }) ] }, userId);
  const all = (base?.messages || []).filter((m) => m.role === "system" && typeof m.content === "string").map((m) => m.content.trim()).filter(Boolean).join("\n\n");
  const me = okName(/<phone_me>([\s\S]*?)<\/phone_me>/.exec(all)?.[1]) || "사용자", char = okName(/<phone_char>([\s\S]*?)<\/phone_char>/.exec(all)?.[1]);
  const [card, persona = ""] = all.replace(/<phone_(me|char)>[\s\S]*?<\/phone_\1>\s*/g, "").split(SPLIT);
  return { me, char, card: card.trim(), persona: persona.trim() };
}

// ===== 창 =====
const busy = new Set();
const jobs = (userId, chatId) => [...busy].filter((k) => k.startsWith(`${userId}|${chatId}|`)).map((k) => k.split("|").slice(2).join("|"));
async function sendState(userId, chatId, extra = {}) {
  spindle.sendToFrontend({ type: "ph_state", chatId, phones: await read(userId, peekFile(chatId), {}), fresh: await read(userId, newFile(chatId), {}), busy: jobs(userId, chatId), edits: await read(userId, EDITS, {}), prefs: await read(userId, PREFS, {}), ...extra }, userId);
}
export function errorText(e) {
  const m = e instanceof Error ? e.message : String(e);
  if (/permission/i.test(m)) return "화면을 만들려면 권한을 한 번 허용해야 해요.";
  if (/no connection profile/i.test(m)) return "기본 연결이 정해져 있지 않아요. ‘연결’에서 쓸 모델의 ‘수정’을 누르고 ‘기본 연결로 설정’을 켜 주세요.";
  if (/abort/i.test(m)) return "너무 오래 걸려서 멈췄어요. 한 번 더 눌러 주세요.";
  return m.slice(0, 200);
}
const GOOD = { group: /^[^\n:]{1,40}:\s*\S/m, ai: /^\s*Q\s*[:：]/im, photos: /^\s*#/m, private: /\|\|/, notes: /^\s*#/m, mind: /\S{3}/, dream: /\S{3}/ };
// AI가 쓴 글에서 화면 표시만 남긴다. 표시를 빼먹었으면 붙여 준다.
export function tidy(raw, id, who) {
  const kind = APPS[id].kind, t = String(raw || "").replace(/<think[\s\S]*?<\/think\w*>/gi, "").replace(/^```\w*[ \t]*$/gm, "").trim(), tag = kind === "group" ? "group-chat" : "peek-view";
  const hit = [...t.matchAll(SCREENS)].filter((m) => m[1].toLowerCase() === tag && m[3].trim()).map((m) => m[0]);
  if (hit.length) return GOOD[kind].test(hit.join("\n").replace(/<[^>\n]*>/g, "")) ? hit.slice(0, 4).join("\n").slice(0, 16000) : "";
  const body = t.replace(/<\/?(?:group-chat|peek-view)\b[^>]*>/gi, "").trim();
  if (!GOOD[kind].test(body) || ((kind === "mind" || kind === "dream") && /^(?:죄송|미안|I('m| am) sorry|I can)/i.test(body))) return "";
  const owner = who.replace(/["<>]/g, "");
  return (kind === "group" ? `<group-chat name="" owner="${owner}">\n${body}\n</group-chat>` : `<peek-view kind="${kind}" owner="${owner}">\n${body}\n</peek-view>`).slice(0, 16000);
}
async function make(userId, chatId, characterId, id, who, before) {
  const [{ me, card, persona }, messages, map] = await Promise.all([readCard(userId, chatId), spindle.chat.getMessages(chatId, { tail: 40 }), /^(?:group|photos)$/.test(APPS[id].kind) ? artMap(userId, chatId, characterId) : {}]);
  const scene = recentScene(messages, me), setting = `${persona ? `[${me}]\n${persona}\n\n` : ""}${card}`.slice(0, 24000), en = english(card);
  const target = who ? `${APPS[id].kind === "group" ? "휴대폰 주인" : "대상"}은 ${who}${en[who] ? `(${en[who]})` : ""}이다.` : APPS[id].kind === "group" ? "휴대폰 주인은 방에 있는 사람 가운데 한 명이다." : "대상은 지금 가장 재미있는 것이 나올 만한 한 명이다. 그 사람 것만 쓴다.";
  const seen = String(before || "").replace(/<[^>\n]*>/g, "").split("\n").filter((x) => x.trim() && !/^\s*A\s*:/.test(x)).map((x) => `- ${x.split("||")[0].trim().slice(0, 110)}`).slice(0, 24).join("\n");
  const controller = new AbortController(), timer = setTimeout(() => controller.abort(), 150000);
  try {
    const res = await spindle.generate.quiet({ userId, signal: controller.signal, parameters: { max_tokens: 6000 }, messages: [
      { role: "system", content: `[작품 설정]\n${setting}\n\n[지금 할 일]\n너는 지금 소설을 쓰지 않는다. 몰래 들여다본 화면 하나만 그대로 옮겨 적는다.\n${target}\n${(await whatOf(userId, id)).replaceAll("{{user}}", me)}\n- 겉으로는 절대 말하지 않을 것이 새어 나와야 재미있다. 최근 장면과 이어 쓰고, 본인이 보거나 들은 것만 나온다. ${me}의 속마음은 모른다.\n- 설정과 어긋나는 과거, 새로운 큰 사건, 고백, 사귀는 관계를 만들지 않는다.\n- 표시 밖에는 아무것도 쓰지 않는다. 지문, 인사, 상태창도 쓰지 않는다. 괄호 안 설명은 옮겨 적지 않는다.\n\n${formOf(id, artList(map, `${setting}\n${scene}`))}` },
      { role: "user", content: `[최근 장면]\n${scene || "(아직 없음)"}${seen ? `\n\n[지난번에 본 내용. 되풀이하지 않는다]\n${seen}` : ""}\n\n화면만 쓴다.` },
    ] });
    const got = tidy(res?.content, id, en[who] || who);
    if (!got) throw new Error("화면이 비어 있어요. 한 번 더 눌러 주세요.");
    return got;
  } finally { clearTimeout(timer); }
}
async function open(userId, chatId, characterId) {
  let people = [], en = {}, need = false;
  try {
    const { me, char, card } = await readCard(userId, chatId), messages = await spindle.chat.getMessages(chatId, { tail: 60 }).catch(() => []);
    en = english(card);
    people = cast(card).filter((n) => !same(n, me));
    for (const n of speakers(messages, me)) { const k = Object.keys(en).find((x) => flat(en[x]) === flat(n)) || n; if (!people.some((x) => same(x, k))) people.push(k); }
    if (!people.length && char && !same(char, me)) people.push(char);
  } catch (e) { need = /permission/i.test(String(e?.message)); console.warn("[폰 화면] 카드를 읽지 못함", e); }
  await sendState(userId, chatId, { people: people.slice(0, 24), en, need, defaults: Object.fromEntries(Object.entries(APPS).map(([k, v]) => [k, v.what])) });
}
let marking = Promise.resolve();
function mark(userId, chatId, who, id, on) {
  return (marking = marking.catch(() => {}).then(async () => {
    const all = { ...(await read(userId, newFile(chatId), {})) }, key = `${who}|${id}`;
    if (!!all[key] === on) return;
    if (on) all[key] = 1; else delete all[key];
    await write(userId, newFile(chatId), all);
  }));
}
async function handle(msg, userId, sessionId) {
  const chatId = String(msg.chatId || ""), characterId = typeof msg.characterId === "string" ? msg.characterId : "", here = sessionId ? { frontendSessionId: sessionId } : undefined;
  if (!chatId) return;
  if (msg.type === "ph_open") return open(userId, chatId, characterId);
  if (msg.type === "ph_faces") {
    let en = {}; try { en = english((await readCard(userId, chatId)).card); } catch { /* 이름 첫 글자로 보인다 */ }
    return spindle.sendToFrontend({ type: "ph_faces", chatId, en, prefs: await read(userId, PREFS, {}) }, userId, here);
  }
  if (msg.type === "ph_art") {
    const all = await artMap(userId, chatId, characterId), map = {};
    for (const k of (Array.isArray(msg.keys) ? msg.keys : []).slice(0, 40).map(String)) if (Object.hasOwn(all, k)) map[k] = all[k];
    return spindle.sendToFrontend({ type: "ph_art", chatId, map }, userId, here);
  }
  if (msg.type === "ph_ko") { await write(userId, PREFS, { ...(await read(userId, PREFS, {})), ko: msg.on === true }); return; }
  const id = String(msg.app || ""); if (!Object.hasOwn(APPS, id)) return;
  if (msg.type === "ph_edit") {
    const e = { ...(await read(userId, EDITS, {})) }, text = String(msg.text || "").trim().slice(0, 8000);
    if (text && text !== APPS[id].what.trim()) e[id] = text; else delete e[id];
    await write(userId, EDITS, e); return sendState(userId, chatId);
  }
  // 빨간 점: 새로 만들고 아직 안 본 화면에만 붙는다
  if (msg.type === "ph_seen") return mark(userId, chatId, okName(msg.who), id, false);
  if (msg.type !== "ph_make") return;
  const who = okName(msg.who), key = `${userId}|${chatId}|${who}|${id}`;
  if (busy.has(key)) return;
  busy.add(key);
  try {
    await sendState(userId, chatId);
    const got = await make(userId, chatId, characterId, id, who, (await read(userId, peekFile(chatId), {}))[who]?.[id]);
    const now = await read(userId, peekFile(chatId), {});
    await write(userId, peekFile(chatId), { ...now, [who]: { ...(now[who] || {}), [id]: got } });
    await mark(userId, chatId, who, id, true);
  } catch (e) {
    console.warn("[폰 화면] 만들지 못함", e);
    spindle.sendToFrontend({ type: "ph_error", chatId, message: errorText(e), permission: /permission/i.test(String(e?.message)) }, userId, here);
  } finally { busy.delete(key); }
  await sendState(userId, chatId);
}
spindle.onFrontendMessage((msg, userId, sessionId) => {
  if (!msg || typeof msg !== "object" || !String(msg.type).startsWith("ph_")) return;
  handle(msg, userId, sessionId).catch((e) => spindle.sendToFrontend({ type: "ph_error", chatId: msg.chatId, message: errorText(e), permission: /permission/i.test(String(e?.message)) }, userId, sessionId ? { frontendSessionId: sessionId } : undefined));
});

// ===== 채팅에 넣기 =====
const ID = Object.fromEntries(Object.entries(APPS).map(([k, v]) => [v.name, k]));
export const TOKEN = new RegExp(`📱\\s*\\[\\s*(${Object.values(APPS).map((x) => esc(x.name)).join("|")})(?:\\s*·\\s*([^\\]\\n]{1,40}))?\\s*\\]`, "g");
const mapText = (content, fn) => (typeof content === "string" ? fn(content) : Array.isArray(content) ? content.map((p) => (p && p.type === "text" && typeof p.text === "string" ? { ...p, text: fn(p.text) } : p)) : content);
export async function expand(messages, { what, art, resolve }) {
  const flagged = messages.some((m) => m.__isChatHistory), isTurn = (m) => (flagged ? m.__isChatHistory === true : m.role !== "system"), used = [];
  let last = -1;
  for (let i = messages.length - 1; i >= 0; i--) { if (!isTurn(messages[i])) continue; if (messages[i].role === "user") last = i; break; }
  const out = messages.map((m, i) => (m.role !== "user" || !isTurn(m) ? m : { ...m, content: mapText(m.content, (t) => t.replace(TOKEN, (_, name, who) => {
    const label = `${name}${who ? `, ${who.trim()}` : ""}`;
    if (i !== last) return `(지난 폰 화면 요청: ${label}, 끝남)`;
    if (used.length < 3 && !used.some((x) => x.id === ID[name] && x.who === (who || "").trim())) used.push({ id: ID[name], who: (who || "").trim() });
    return `(폰 화면 요청: ${label})`;
  })) }));
  const had = out.some((m) => m.role === "assistant" && isTurn(m) && typeof m.content === "string" && /<(?:group-chat|peek-view)\b/i.test(m.content));
  if (had) out.push({ role: "system", content: `[지난 화면]\n지난 답장의 <group-chat>과 <peek-view> 화면은 따로 요청했을 때만 쓰는 것이다. ${used.length ? "이번에 요청한 화면만 쓴다." : "이번 답장에는 쓰지 않는다."} 단톡방 내용은 그 방에 있는 사람만, 속마음과 휴대폰 화면은 그 사람만 안다. 장면에서 직접 본 사람이 아니면 다른 인물은 내용도 있었다는 사실도 모른다.` });
  if (!used.length) return out;
  const text = messages.map((m) => (typeof m.content === "string" ? m.content : "")).join("\n"), body = [];
  for (const { id, who } of used) {
    const k = APPS[id].kind, pics = /^(?:group|photos)$/.test(k) ? artList(await art(), text) : "";
    const target = who ? `${k === "group" ? "휴대폰 주인" : "대상"}: ${who}` : k === "group" ? "휴대폰 주인: 지금 장면에 있는 방 사람 가운데 한 명" : k === "dream" ? "대상: 지금 장면에 있는 인물들. 네 명까지 고르고, 사람이 바뀔 때마다 짧은 지문으로 이어 준다." : "대상: 지금 장면에서 가장 재미있는 것이 나올 만한 한 명";
    body.push(await resolve(`## ${APPS[id].name}\n${target}\n${await what(id)}\n${AROUND}\n${formOf(id, pics)}`));
  }
  out.push({ role: "system", content: `[이번 답장에만 적용되는 폰 화면 요청]\n아래 요청이 평소의 분량과 형식 규칙보다 우선한다. 요청에 없는 부분은 평소 규칙을 따른다. 사용자가 함께 적은 글은 대상과 조건으로 반영한다.\n\n${body.join("\n\n")}` });
  return out;
}
let dispose = null;
function register() {
  if (dispose) dispose();
  dispose = spindle.registerInterceptor(async (messages, ctx) => {
    if (!ctx?.userId || ctx.generationType === "impersonate") return messages;
    let map = null;
    try {
      return await expand(messages, {
        what: (id) => whatOf(ctx.userId, id),
        art: async () => (map ||= await artMap(ctx.userId, ctx.chatId, ctx.characterId)),
        resolve: async (t) => { try { return (await spindle.macros.resolve(t, { chatId: ctx.chatId, characterId: ctx.characterId, userId: ctx.userId, commit: false })).text; } catch { return t.replaceAll("{{user}}", "사용자 캐릭터"); } },
      });
    } catch (e) { console.warn("[폰 화면] 요청을 넣지 못함", e); return messages; }
  }, 1000);
}
register();
spindle.permissions.onChanged((d) => { if (d?.permission === "interceptor" && d.granted) register(); });
