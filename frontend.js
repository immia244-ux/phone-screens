// 내 단축어: 입력창 위에 뜨는 목록, 추가/수정 화면
const CSS = `
.msc-panel{position:absolute;left:0;right:0;bottom:calc(100% + 8px);z-index:30;display:flex;flex-direction:column;overflow:hidden;
 max-height:min(430px,calc(52dvh / var(--lumiverse-ui-scale,1)));border:1px solid var(--lumiverse-border,#8883);border-radius:16px;
 background:var(--lumiverse-bg-elevated,#1c1c1e);color:var(--lumiverse-text,#eee);box-shadow:0 10px 30px rgba(0,0,0,.22);font-size:14px;line-height:1.45;text-align:left}
.msc-panel[hidden]{display:none}
.msc-panel *{box-sizing:border-box}
.msc-list{overflow-y:auto;overscroll-behavior:contain;padding:6px;flex:1 1 auto;min-height:0}
.msc-row{display:flex;align-items:center;border-radius:11px}
.msc-row[data-on]{background:var(--lumiverse-fill,rgba(128,128,128,.14))}
.msc-pick{flex:1;min-width:0;display:block;padding:9px 10px;border:0;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}
.msc-name{font-weight:600;font-size:15px;display:flex;align-items:center;gap:6px}
.msc-name svg{opacity:.55;flex:none}
.msc-desc{display:block;color:var(--lumiverse-text-muted,#999);font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.msc-more{flex:none;width:44px;height:44px;border:0;border-radius:10px;background:none;color:var(--lumiverse-text-muted,#999);font:700 17px/1 sans-serif;cursor:pointer}
.msc-menu{display:flex;flex-wrap:wrap;gap:6px;padding:2px 10px 10px}
.msc-foot{display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:8px 10px;border-top:1px solid var(--lumiverse-border,#8883);flex:none}
.msc-sp{flex:1}
.msc-btn{min-height:36px;padding:6px 13px;border:0;border-radius:10px;background:var(--lumiverse-fill,rgba(128,128,128,.16));color:inherit;font:inherit;cursor:pointer}
.msc-btn.main{background:var(--lumiverse-text,#eee);color:var(--lumiverse-bg-elevated,#111);font-weight:600}
.msc-btn.bad{color:var(--lumiverse-danger,#e5484d)}
.msc-btn:disabled{opacity:.5}
.msc-form{display:flex;flex-direction:column;gap:9px;padding:14px;overflow-y:auto;overscroll-behavior:contain;flex:1 1 auto;min-height:0}
.msc-form label{display:flex;flex-direction:column;gap:4px;font-size:13px;color:var(--lumiverse-text-muted,#999)}
.msc-form input,.msc-form textarea{width:100%;padding:9px 11px;border:1px solid var(--lumiverse-border,#8884);border-radius:10px;background:var(--lumiverse-fill-subtle,rgba(128,128,128,.08));color:var(--lumiverse-text,#eee);font:inherit;font-size:16px}
.msc-form textarea{min-height:120px;resize:vertical;line-height:1.5}
.msc-note{margin:0;font-size:13px;color:var(--lumiverse-text-muted,#999)}
.msc-err{margin:0;font-size:13px;color:var(--lumiverse-danger,#e5484d)}
.msc-warn{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:10px 14px;border-bottom:1px solid var(--lumiverse-border,#8883);font-size:13px;flex:none}
.msc-empty{padding:20px 14px;text-align:center;color:var(--lumiverse-text-muted,#999)}
.msc-slash{width:36px;height:40px;border:0;border-radius:12px;background:transparent;color:var(--lumiverse-text-dim,var(--lumiverse-text-muted,#999));font:600 18px/1 sans-serif;cursor:pointer;padding:0}
.msc-slash[data-on],.msc-slash:hover{color:var(--lumiverse-text,#eee);background:var(--lumiverse-fill,rgba(128,128,128,.14))}
:root{--ph-sms:block;--ph-rep:none}
.sms{--b:#fff;--h:#fff5f7;--t:#241a1e;--m:#7a666d;--l:#f0dfe4;--o:#f1f0f3;--p:#d92f62;--pt:#fff;--f:#f7f3f5;position:fixed;inset:0;z-index:10001;display:grid;place-items:center;padding:20px;background:rgba(20,8,14,.42);font:15.5px/1.5 var(--lumiverse-font-family,system-ui,sans-serif);color:var(--t);word-break:keep-all;overflow-wrap:anywhere;text-align:left}
html[data-theme-mode="dark"] .sms{--b:#161214;--h:#21181c;--t:#f7eff2;--m:#b7a2aa;--l:#382a30;--o:#2c2629;--p:#d92f62;--f:#251d21}
.sms[hidden]{display:none}
.sms *{box-sizing:border-box}
.sms button,.sms textarea,.sms input{font:inherit;color:inherit}
.sms-win{display:flex;flex-direction:column;width:min(430px,100%);height:min(760px,100%);overflow:hidden;border-radius:26px;background:var(--b);box-shadow:0 18px 60px rgba(0,0,0,.35)}
.sms-top{flex:none;display:flex;align-items:center;gap:8px;min-height:62px;padding:8px 10px 8px 14px;background:var(--h);border-bottom:1px solid var(--l)}
.sms-top h2{flex:1;min-width:0;margin:0;font-size:19px;line-height:1.35;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sms-ib{flex:none;display:grid;place-items:center;width:44px;height:44px;padding:0;border:0;border-radius:50%;background:transparent;cursor:pointer}
.sms-ib:hover{background:var(--f)}
.sms-ib svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.sms-av{flex:none;display:grid;place-items:center;width:52px;height:52px;border-radius:50%;background:#8a5d74 center 22%/cover;color:#fff;font-size:20px;font-weight:700}
.sms-av.s{width:38px;height:38px;font-size:15px}
.sms-list{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:6px 0}
.sms-row{display:flex;align-items:center;gap:13px;width:100%;padding:10px 16px;border:0;background:transparent;text-align:left;cursor:pointer}
.sms-row:hover{background:var(--f)}
.sms-row div{flex:1;min-width:0}
.sms-row b,.sms-row small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sms-row b{font-size:16.5px;font-weight:600}
.sms-row small{font-size:14px;color:var(--m)}
.sms-add{display:flex;gap:8px;padding:12px 16px}
.sms-add input{flex:1;min-width:0;min-height:44px;padding:8px 14px;border:1px solid var(--l);border-radius:12px;background:var(--b);font-size:16px}
.sms-btn{min-height:44px;padding:8px 16px;border:0;border-radius:12px;background:var(--f);font-weight:600;cursor:pointer}
.sms-btn.main{background:var(--p);color:var(--pt)}
.sms .sms-btn.bad{color:#d3283c}
html[data-theme-mode="dark"] .sms .sms-btn.bad{color:#ff8a98}
.sms-know{flex:none;display:flex;align-items:center;gap:10px;min-height:46px;padding:6px 16px;border-bottom:1px solid var(--l);font-size:14px;color:var(--m);cursor:pointer}
.sms-know span{flex:1}
.sms-know input{appearance:none;flex:none;position:relative;width:46px;height:28px;margin:0;border-radius:99px;background:#b9acb1;cursor:pointer}
.sms-know input::after{content:"";position:absolute;left:3px;top:3px;width:22px;height:22px;border-radius:50%;background:#fff}
.sms-know input:checked{background:var(--p)}
.sms-know input:checked::after{left:21px}
.sms-log{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:16px 14px 10px;display:flex;flex-direction:column;gap:4px}
.sms-log>:first-child{margin-top:auto}
.sms-b{max-width:80%;padding:9px 14px;border:0;border-radius:20px;background:var(--o);text-align:left;white-space:pre-wrap;cursor:pointer;align-self:flex-start}
.sms-b em{display:block;margin-top:1px;font-style:normal;font-size:14px;color:var(--m)}
.sms-b.me{align-self:flex-end;background:var(--p);color:var(--pt)}
.sms .sms-b.me{color:var(--pt)}
.sms-b.me:has(+.sms-b:not(.me)),.sms-b:not(.me):has(+.sms-b.me){margin-bottom:10px}
.sms-note{align-self:center;margin:6px 0;font-size:13px;color:var(--m);text-align:center}
.sms-seen{align-self:flex-end;margin:1px 6px 6px;font-size:12.5px;color:var(--m)}
.sms-acts{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 8px}
.sms-acts.r{justify-content:flex-end}
.sms-acts button{min-height:38px;padding:4px 13px;border:1px solid var(--l);border-radius:99px;background:transparent;font-size:13.5px;color:var(--m);cursor:pointer}
.sms-dots{display:flex;gap:5px;align-self:flex-start;padding:15px 16px;border-radius:20px;background:var(--o)}
.sms-dots i{width:8px;height:8px;border-radius:50%;background:var(--m);animation:smsd 1.1s infinite}
.sms-dots i:nth-child(2){animation-delay:.18s}.sms-dots i:nth-child(3){animation-delay:.36s}
@keyframes smsd{0%,60%,100%{opacity:.35}30%{opacity:1}}
@media (prefers-reduced-motion:reduce){.sms-dots i{animation:none}}
.sms-err{flex:none;display:flex;flex-wrap:wrap;align-items:center;gap:10px;padding:10px 16px;background:#fde8eb;color:#8c1428;font-size:14px}
.sms-tip{display:flex;align-items:center;gap:10px;padding:10px 16px;font-size:13px;line-height:1.45;color:var(--m)}.sms-tip span{flex:1}
.sms-err span{flex:1;min-width:180px}
.sms-in{flex:none;display:flex;align-items:flex-end;gap:8px;padding:10px 12px calc(12px + env(safe-area-inset-bottom,0px));border-top:1px solid var(--l)}
.sms-in textarea{flex:1;min-width:0;height:44px;max-height:130px;padding:10px 16px;border:1px solid var(--l);border-radius:22px;background:var(--f);font-size:16px;line-height:22px;resize:none;outline:none}
.sms-in textarea:focus{border-color:var(--p)}
.sms-in .go{background:var(--p);color:#fff}
.sms-in .go:hover{background:var(--p)}
.sms-in .go:disabled{opacity:.45;cursor:default}
.sms button:focus-visible,.sms input:focus-visible{outline:2px solid var(--p);outline-offset:2px}
@media (max-width:600px){.sms{padding:0;place-items:start stretch}.sms-win{width:100%;height:100%;border-radius:0}.sms-top{padding-top:calc(8px + env(safe-area-inset-top,0px))}}
.sms.tx{--b:#fff;--h:rgba(249,249,251,.98);--t:#0b0b0d;--m:#6c6c73;--l:#d9d9de;--o:#e7e7ec;--p:#0a70eb;--pt:#fff;--f:#f1f1f4;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Pretendard",system-ui,sans-serif;font-size:16.5px;line-height:1.34}
html[data-theme-mode="dark"] .sms.tx{--b:#000;--h:rgba(22,22,24,.98);--t:#f7f7f9;--m:#98989f;--l:#2b2b2f;--o:#28282c;--p:#0a70eb;--f:#1c1c1f}
.tx .sms-win{position:relative}
.tx-top{flex:none;position:relative;display:grid;grid-template-columns:52px minmax(0,1fr) 52px;align-items:start;padding:8px 6px 9px;background:var(--h);border-bottom:1px solid var(--l)}
.tx-top .sms-ib{color:var(--p)}
.tx-top .sms-ib:last-child{justify-self:end}
.tx-top .sms-ib svg{width:25px;height:25px}
.tx-who{display:flex;flex-direction:column;align-items:center;gap:4px;min-width:0;min-height:44px;padding:0 4px;border:0;background:transparent;cursor:pointer}
.tx-who span:last-child{display:flex;align-items:center;gap:1px;max-width:100%;font-size:13px;line-height:1.3}
.tx-who svg{width:12px;height:12px;fill:none;stroke:var(--m);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.tx .sms-log{gap:2px;padding:12px 16px 8px}
.tx .sms-b{position:relative;max-width:76%;padding:7px 13px 8px;border-radius:19px;font-size:16.5px;line-height:1.32;z-index:0}
.tx .sms-b.me{background:var(--p);color:#fff}
.tx .sms-b.end{margin-bottom:9px}
.tx .sms-b.end::before,.tx .sms-b.end::after{content:"";position:absolute;bottom:0;height:17px;z-index:-1}
.tx .sms-b.end::before{left:-6px;width:19px;background:var(--o);border-bottom-right-radius:15px}
.tx .sms-b.end::after{left:-9px;width:9px;background:var(--b);border-bottom-right-radius:9px}
.tx .sms-b.me.end::before{left:auto;right:-6px;background:var(--p);border-radius:0 0 0 15px}
.tx .sms-b.me.end::after{left:auto;right:-9px;border-radius:0 0 0 9px}
.tx .sms-b em{display:none}
.tx-ko{align-self:flex-start;max-width:80%;margin:1px 0 6px 13px;font-size:14px;line-height:1.45;color:var(--m)}
.tx-ko.r{align-self:flex-end;margin:1px 13px 6px 0;text-align:right}
.tx .sms-seen{margin:-4px 4px 8px;font-size:12px;font-weight:600}
.tx .sms-note{margin:4px 0 12px;font-size:12.5px}
.tx .sms-note b{font-weight:600}
.tx .sms-dots{padding:14px 14px;border-radius:19px;margin-bottom:8px}
.tx .sms-acts{margin:0 0 8px}
.tx .sms-acts button{min-height:36px;padding:2px 12px;border:0;color:var(--p);font-size:14px}
.tx .sms-acts .bad{color:#d3283c}
html[data-theme-mode="dark"] .tx .sms-acts button{color:#4b9bff}
html[data-theme-mode="dark"] .tx .sms-acts .bad{color:#ff7a88}
.tx .sms-in{position:relative;padding:8px 14px calc(10px + env(safe-area-inset-bottom,0px));border-top:0}
.tx .sms-in textarea{height:40px;padding:8px 46px 8px 15px;border-radius:21px;background:transparent;font-size:16.5px;line-height:22px}
.tx .sms-in textarea::placeholder{color:var(--m)}
.tx .sms-in textarea:focus{border-color:var(--l);box-shadow:none}
.tx .sms-in .go{position:absolute;right:14px;bottom:calc(10px + env(safe-area-inset-bottom,0px));width:40px;height:40px;background:transparent}
.tx .sms-in .go::before{content:"";position:absolute;inset:5px;border-radius:50%;background:var(--p)}
.tx .sms-in .go svg{position:relative;width:18px;height:18px;stroke-width:2.7}
.tx .sms-in .go:disabled{display:none}
.tx-h{flex:none;display:flex;align-items:center;justify-content:flex-end;padding:8px 6px 0}
.tx-h .sms-ib{color:var(--p)}
.tx h2.big{flex:none;margin:0;padding:0 18px 8px;font-size:32px;line-height:1.2;font-weight:700;letter-spacing:-.01em}
.tx .sms-row{position:relative;gap:12px;padding:9px 18px 10px}
.tx .sms-row::after{content:"";position:absolute;left:82px;right:0;bottom:0;height:1px;background:var(--l)}
.tx .sms-row b{font-size:16.5px}
.tx .sms-row small{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;white-space:normal;font-size:14.5px;line-height:1.35}
.tx .sms-row>svg{flex:none;width:15px;height:15px;fill:none;stroke:var(--m);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;opacity:.7}
.tx .sms-av{background-color:#8f94a3}
.tx .sms-av.s{width:50px;height:50px;font-size:20px}
.tx .sms-add{padding-bottom:calc(12px + env(safe-area-inset-bottom,0px));border-top:1px solid var(--l)}
.tx .sms-add input{border-radius:21px;background:transparent}
.tx .sms-btn{border-radius:21px;color:var(--p)}
.tx .sms-btn.main{color:#fff}
.tx-info{flex:1;min-height:0;overflow-y:auto;padding:6px 16px 20px;background:var(--f)}
.tx-card{margin:14px 0;border-radius:14px;background:var(--b);overflow:hidden}
html[data-theme-mode="dark"] .tx-info{background:#000}
html[data-theme-mode="dark"] .tx-card{background:#1c1c1f}
.tx-card>*{display:flex;align-items:center;gap:12px;width:100%;min-height:50px;padding:9px 16px;border:0;border-bottom:1px solid var(--l);background:transparent;text-align:left;font-size:16px;cursor:pointer}
.tx-card>:last-child{border-bottom:0}
.tx-card span{flex:1}
.tx-card small{display:block;margin-top:1px;font-size:13px;color:var(--m)}
.tx-card .bad{color:#d3283c}
html[data-theme-mode="dark"] .tx-card .bad{color:#ff7a88}
.tx-card input{appearance:none;flex:none;position:relative;width:50px;height:30px;margin:0;border-radius:99px;background:#b4b4bb;cursor:pointer}
.tx-card input::after{content:"";position:absolute;left:2px;top:2px;width:26px;height:26px;border-radius:50%;background:#fff}
.tx-card input:checked{background:#1d9a45}
.tx-card input:checked::after{left:22px}
@media (max-width:600px){.sms.tx .tx-top,.sms.tx .tx-h{padding-top:calc(8px + env(safe-area-inset-top,0px))}}
.sms.note textarea,.sms.note input{width:100%;border:1px solid var(--l);border-radius:14px;background:var(--f);font-size:16px;line-height:1.65;outline:none}
.sms.note textarea:focus,.sms.note input:focus{border-color:var(--p)}
.sms.note textarea{flex:1;min-height:120px;padding:14px 16px;resize:none;overscroll-behavior:contain}
.sms.note input{min-height:46px;padding:8px 16px}
.nt-tabs{flex:none;display:flex;gap:4px;padding:10px 16px 0}
.nt-tabs button{min-height:44px;padding:6px 14px;border:0;border-bottom:2px solid transparent;background:transparent;color:var(--m);font-weight:600;cursor:pointer}
.nt-tabs button[aria-selected=true]{color:var(--t);border-color:var(--p)}
.nt-body{flex:1;min-height:0;display:flex;flex-direction:column;gap:10px;padding:14px 16px calc(14px + env(safe-area-inset-bottom,0px));overflow-y:auto}
.nt-body p{margin:0;font-size:14px;color:var(--m)}
.nt-chips{flex:none;display:flex;gap:8px;overflow-x:auto;padding-bottom:2px;scrollbar-width:none}
.nt-chips button{flex:none;max-width:220px;min-height:40px;padding:6px 15px;border:1px solid var(--l);border-radius:99px;background:transparent;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;cursor:pointer}
.nt-line{flex:none;display:flex;align-items:center;gap:8px;font-size:13px;color:var(--m)}
.nt-line output{flex:1;text-align:right}
.nt-acts{flex:none;display:flex;gap:8px}
.nt-acts .sms-btn{min-height:50px}
.nt-acts .main{flex:1;font-size:16.5px}
.sms .nt-acts .main,.sms .nt-ask .main{color:var(--pt)}
.sms-btn:disabled{opacity:.45;cursor:default}
.nt-ask{flex:none;display:flex;flex-direction:column;gap:10px;padding:14px;border-radius:14px;background:var(--o)}
.nt-ask p{color:var(--t)}
.sms .nt-more{flex-direction:column;align-items:stretch;padding:12px;border-radius:14px;background:var(--o)}.sms .nt-more .sms-btn{flex:none;width:100%;background:var(--b)}
.nt-names{margin:0;padding:0 0 0 18px;max-height:min(34dvh,260px);overflow:auto;color:var(--t);font-size:14px;line-height:1.6;list-style:disc}
.nt-ask div{display:flex;flex-wrap:wrap;gap:8px}
.nt-chips button[aria-pressed=true]{background:var(--p);border-color:var(--p);color:var(--pt);font-weight:600}
.nt-fam{display:flex;flex-direction:column;gap:10px;color:var(--t);font-size:15.5px;line-height:1.6;user-select:text;-webkit-user-select:text}
.nt-fam h3{margin:4px 2px 0;font-size:20px;line-height:1.35;font-weight:700}
.nt-fam h3 small{margin-left:8px;font-size:13px;font-weight:600;color:var(--p)}
.nt-body .nt-fam .nt-sub{margin:-7px 2px 2px;color:var(--m);font-size:14px}
.nt-body>.sms-btn{flex:none;min-height:46px}
.nt-fam section{padding:13px 16px 14px;border-radius:14px;background:var(--o)}
.nt-fam h4{margin:0 0 5px;font-size:13.5px;font-weight:700;color:var(--p)}
.nt-fam h5{margin:11px 0 1px;font-size:16px;font-weight:700}
.nt-fam h4+h5{margin-top:0}
.nt-body .nt-fam p{margin:0;color:inherit;font-size:inherit}
.nt-fam ul{margin:0;padding:0 0 0 17px;list-style:disc}
.nt-fam li{margin:2px 0}
.nt-fam li::marker{color:var(--m)}
.nt-ask .sms-btn:not(.main){background:var(--b)}
.nt-body .sms-row{padding:10px 4px;border-bottom:1px solid var(--l)}
[class*="_addonCard_"] textarea[class*="_addonContent_"]{min-height:200px;max-height:52vh;max-height:52dvh;field-sizing:content;padding:12px 14px;font-size:16px;line-height:1.65}
[class*="_addonCard_"] input[class*="_addonLabelInput_"]{min-height:40px;font-size:16px}
[class*="_modal_"]:has([class*="_addonCard_"]){max-width:min(860px,100%)!important}
.msc-panel button:focus-visible,.msc-slash:focus-visible{outline:2px solid currentColor;outline-offset:-2px}
`;
const PIN = '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16 2 8 2v2l1 1v6l-3 3v2h5v6l1 1 1-1v-6h5v-2l-3-3V5l1-1z"/></svg>';

// 여러 개 한꺼번에 넣기: 첫 줄 "/이름 | 설명", 다음 줄부터 내용, 구분은 === 한 줄
export function parseBulk(text) {
  return text.replace(/\r/g, "").split(/^[ \t]*={3,}[ \t]*$/m).map((b) => b.trim()).filter(Boolean).map((b) => {
    const cut = b.indexOf("\n");
    const head = (cut < 0 ? b : b.slice(0, cut)).trim();
    const bar = head.search(/[|｜]/);
    return {
      name: (bar < 0 ? head : head.slice(0, bar)).trim().replace(/^[/／]+/, "").replace(/\s+/g, ""),
      desc: bar < 0 ? "" : head.slice(bar + 1).trim(),
      content: cut < 0 ? "" : b.slice(cut + 1).trim(),
    };
  });
}
export const toBulk = (items) => items.map((x) => `/${x.name}${x.desc ? ` | ${x.desc}` : ""}\n${x.content}`).join("\n===\n");
export function findQuery(text, caret) {
  const m = /(^|\s)[/／]([^\s/／]*)$/.exec(text.slice(0, caret));
  return m ? { start: m.index + m[1].length, end: caret, q: m[2] } : null;
}
export function filterItems(items, q) {
  const k = q.toLowerCase();
  const hit = (x) => (x.name.toLowerCase().startsWith(k) ? 0 : x.name.toLowerCase().includes(k) ? 1 : x.desc.toLowerCase().includes(k) ? 2 : 9);
  return items.map((x, i) => ({ x, i, h: k ? hit(x) : 0 })).filter((r) => r.h < 9)
    .sort((a, b) => a.h - b.h || Number(b.x.pinned) - Number(a.x.pinned) || a.i - b.i).map((r) => r.x);
}

const ICON = {
  fam: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 5-3.500 7.500-8 9-4.500-1.500-8-4-8-9V6zM9 11.500l2 2 4-4"/></svg>',
  back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
  x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  more: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3.4"/></svg>',
  note: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 3h14v12l-6 6H5zM13 21v-6h6M9 8h6M9 12h3"/></svg>',
  chat: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v11H10l-5 4v-4H4z"/></svg>',
  next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
  up: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',
};
// 받침에 맞는 조사
const josa = (n, a, b) => { const c = n.charCodeAt(n.length - 1) - 0xac00; return n + (c >= 0 && c < 11172 ? (c % 28 ? a : b) : b); };
// 휴대폰 문자 화면
function setupSms(ctx, el) {
  const composer = ctx.composer;
  let chat = null, names = [], threads = {}, avatars = {}, open = false, who = null, error = "", needPermission = false, needPhotos = false, menu = false, sure = "", picked = null, adding = "", loading = false, en = {}, call = {}, prefs = { en: true, ko: false };
  const drafts = new Map();
  const root = el("div", "sms tx");
  root.hidden = true;
  root.setAttribute("role", "dialog"); root.setAttribute("aria-modal", "true"); root.setAttribute("aria-label", "Messages");
  document.body.append(root);
  const send = (msg) => ctx.sendToBackend({ chatId: chat, ...msg });
  const button = (cls, label, fn, text) => {
    const b = el("button", cls, text); b.type = "button"; if (label) b.setAttribute("aria-label", label);
    b.addEventListener("click", fn); return b;
  };
  const icon = (name, label, fn, cls = "") => { const b = button(`sms-ib ${cls}`.trim(), label, fn); b.innerHTML = ICON[name]; return b; };
  // 채팅에 나온 캐릭터 그림을 프로필로 쓴다
  const same = (a, b) => a === b || a.startsWith(b + " ") || b.startsWith(a + " ");
  // 파일에 담긴 사진은 길어서 작은 프로필 크기로 줄여 쓴다
  function thumb(img) {
    const w = img.naturalWidth, h = img.naturalHeight, side = Math.min(w, h);
    if (!side) return "";
    try {
      const c = document.createElement("canvas"); c.width = c.height = 160;
      c.getContext("2d").drawImage(img, (w - side) / 2, (h - side) / 2, side, side, 0, 0, 160, 160);
      return c.toDataURL("image/jpeg", 0.82);
    } catch { return ""; }
  }
  function findPhoto(name) {
    for (const img of document.querySelectorAll('[data-component="MessageContent"] img[alt]')) {
      const alt = img.getAttribute("alt").trim();
      if (alt && same(alt, name)) {
        const src = img.getAttribute("src") || "";
        if (/^(https?:|\/)/.test(src)) return src;
        if (/^data:image\//.test(src)) { const t = thumb(img); if (t) return t; }
      }
    }
    return "";
  }
  function avatar(name, small) {
    const a = el("span", small ? "sms-av s" : "sms-av"); a.setAttribute("aria-hidden", "true");
    const src = avatars[name] || findPhoto(name);
    if (src) a.style.backgroundImage = `url("${src.replace(/["\\()\s]/g, (c) => "%" + c.charCodeAt(0).toString(16).padStart(2, "0"))}")`;
    else a.textContent = label(name)[0] || "?";
    return a;
  }
  // 화면에는 영어 이름을 보이고, 안에서는 원래 이름으로 찾는다
  const label = (n) => (call[n] ? `${call[n]} (${en[n] || n})` : en[n] || n);
  const keyOf = (n) => { const kin = n && Object.keys(call).find((k) => call[k].toLowerCase() === n.trim().toLowerCase()); if (kin) return kin; if (!n || !/^[A-Za-z]/.test(n)) return n; const first = n.split(/\s+/)[0].toLowerCase(); return Object.keys(en).find((k) => en[k].toLowerCase() === first) || n; };
  function openApp(name) {
    const id = composer.getState().chatId;
    if (!id) return;
    if (chat !== id) { threads = {}; names = []; avatars = {}; en = {}; call = {}; }
    chat = id; open = true; who = keyOf(name) || null; error = ""; menu = false; picked = null; sure = ""; loading = true;
    root.hidden = false;
    needPhotos = false;
    ask();
    render(true);
  }
  function ask() {
    let characterId = "";
    try { const c = ctx.getActiveChat(); if (c.chatId === chat) characterId = c.characterId || ""; } catch { /* 없어도 된다 */ }
    send({ type: "sms_open", characterId });
  }
  // 정규식의 캐릭터 사진을 작은 프로필로 줄여 저장한다
  function takePhotos(map, id) {
    for (const [n, src] of Object.entries(map)) {
      const img = new Image();
      img.onload = () => {
        const t = thumb(img);
        if (!t) return;
        ctx.sendToBackend({ chatId: id, type: "sms_avatars", face: true, map: { [n]: t } });
        if (chat === id) { avatars[n] = t; if (open) render(); }
      };
      img.src = src.startsWith("data:") ? src : `/api/v1/images/remote?url=${encodeURIComponent(src)}`;
    }
  }
  function closeApp() { open = false; root.hidden = true; root.replaceChildren(); }
  const contacts = () => [...new Set([...Object.keys(threads).sort((a, b) => stamp(b) - stamp(a)), ...names.filter((n) => !Object.keys(threads).some((t) => same(t, n)))])];
  const stamp = (n) => { const i = threads[n]?.items; return i?.length ? parseInt(i[i.length - 1].id.slice(0, 8), 36) || 0 : 0; };
  const show = (x) => (x.seen ? "Read" : x.text);
  const svg = (name, tag = "span", cls = "") => { const s = el(tag, cls); s.innerHTML = ICON[name]; return s.firstElementChild; };

  // 대화 화면 위쪽: 뒤로, 사진과 이름(누르면 설정), 닫기
  function top() {
    const h = el("div", "tx-top"), mid = button("tx-who", `${label(who)} details`, () => { menu = !menu; sure = ""; render(); });
    const line = el("span", "", label(who)); line.append(svg("next")); mid.append(avatar(who, true), line); mid.setAttribute("aria-expanded", String(menu));
    h.append(icon("back", menu ? "Back to conversation" : "Back to messages", () => { if (menu) { menu = false; sure = ""; render(true); return; } who = null; picked = null; sure = ""; error = ""; render(true); }), mid, icon("x", "Close messages", closeApp));
    return h;
  }
  function errorBar() {
    const e = el("div", "sms-err"); e.setAttribute("role", "alert");
    e.append(el("span", "", error));
    if (needPermission) e.append(button("sms-btn main", "", allow, "허용하기"));
    return e;
  }
  async function allow() {
    try { await ctx.permissions.request(["generation", "chat_mutation"], { reason: "문자 답장을 AI에게 받아 오고, 지금 이야기를 참고하기 위해 필요해요." }); } catch { /* 거절하면 안내를 그대로 둔다 */ }
    try { const g = await ctx.permissions.getGranted(); if (g.includes("generation") && g.includes("chat_mutation")) { error = ""; needPermission = false; loading = true; ask(); } } catch { /* 다음에 다시 */ }
    render();
  }
  async function allowPhotos() {
    try { await ctx.permissions.request(["regex_scripts"], { reason: "정규식에 넣어 둔 캐릭터 사진을 문자 프로필로 보여 주기 위해 읽기만 해요." }); } catch { /* 거절하면 글자 프로필을 쓴다 */ }
    try { if ((await ctx.permissions.getGranted()).includes("regex_scripts")) { needPhotos = false; ask(); } } catch { /* 다음에 다시 */ }
    render();
  }
  function listView() {
    const list = el("div", "sms-list");
    for (const n of contacts()) {
      const row = button("sms-row", "", () => { who = n; error = ""; picked = null; menu = false; if (!threads[n]) send({ type: "sms_add", name: n }); render(true); });
      const t = threads[n]?.items, last = t?.[t.length - 1], box = el("div");
      box.append(el("b", "", label(n)), el("small", "", last ? show(last) : "No messages yet"));
      row.append(avatar(n), box, svg("next")); list.append(row);
    }
    if (needPhotos && !error) {
      const tip = el("div", "sms-tip");
      tip.append(el("span", "", "프로필 사진을 모두 불러오려면 허용이 한 번 필요해요."), button("sms-btn main", "", allowPhotos, "허용하기"));
      list.prepend(tip);
    }
    if (!contacts().length) list.append(el("p", "sms-note", loading ? "Loading contacts…" : "No contacts yet. Add a name below."));
    const add = el("div", "sms-add"), input = el("input");
    input.type = "text"; input.placeholder = "New contact"; input.value = adding; input.setAttribute("aria-label", "Name of the new contact");
    input.addEventListener("input", () => { adding = input.value; });
    const go = () => { const n = keyOf(adding.trim()); if (!n) return; adding = ""; menu = false; send({ type: "sms_add", name: n }); who = n; render(true); };
    input.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.isComposing) go(); });
    add.append(input, button("sms-btn", "", go, "Add"));
    const h = el("div", "tx-h"); h.append(icon("x", "Close messages", closeApp));
    return [h, el("h2", "big", "Messages"), ...(error ? [errorBar()] : []), list, add];
  }
  function toggle(text, hint, on, fn) {
    const l = el("label"), s = el("span", "", text), i = el("input"); s.append(el("small", "", hint));
    i.type = "checkbox"; i.checked = on; i.setAttribute("role", "switch"); i.addEventListener("change", () => fn(i.checked)); l.append(s, i); return l;
  }
  function infoView(t) {
    const page = el("div", "tx-info"), a = el("div", "tx-card"), b = el("div", "tx-card"), c = el("div", "tx-card");
    a.append(toggle("Remember in the story", t.linked ? `${label(who)} knows about these texts in the main story.` : "These texts stay out of the main story.", t.linked, (v) => { t.linked = v; send({ type: "sms_link", name: who, on: v }); render(); }));
    b.append(toggle("Show Korean", "한국어 뜻을 말풍선 아래에 늘 보여 줘요. 꺼져 있어도 말풍선을 누르면 보여요.", prefs.ko, (v) => { prefs = { ...prefs, ko: v }; send({ type: "sms_prefs", ko: v }); render(); }),
      toggle("Phone in English", "답장 끝에 나오는 휴대폰 화면을 영어로 써요. 다음 답장부터 바뀌어요.", prefs.en, (v) => { prefs = { ...prefs, en: v }; send({ type: "sms_prefs", en: v }); render(); }));
    c.append(button("", "", () => { menu = false; send({ type: "sms_more", name: who }); if (threads[who]) threads[who].busy = true; render(true); }, `Let ${label(who)} text first`));
    if (sure === "clear") c.append(button("bad", "", () => { send({ type: "sms_clear", name: who }); menu = false; sure = ""; render(); }, "Delete everything? Tap again to confirm"));
    else if (t.items.length) c.append(button("bad", "", () => { sure = "clear"; render(); }, "Delete conversation"));
    page.append(a, b, c); return page;
  }
  function threadView() {
    const t = threads[who] || { items: [], linked: false, busy: false };
    if (menu) return [top(), ...(error ? [errorBar()] : []), infoView(t)];
    const parts = [top()];
    const log = el("div", "sms-log"); log.setAttribute("aria-live", "polite");
    if (!t.items.length && !t.busy) log.append(el("p", "sms-note", `Say hi to ${label(who)}`));
    t.items.forEach((x, i) => {
      if (x.seen) { log.append(el("span", "sms-seen", "Read")); return; }
      const next = t.items[i + 1], end = !next || next.seen || !!next.me !== !!x.me, on = picked === x.id;
      const b = button(`sms-b${x.me ? " me" : ""}${end ? " end" : ""}`, "", () => { picked = on ? null : x.id; render(); });
      b.append(document.createTextNode(x.text)); log.append(b);
      if (x.ko && (prefs.ko || on)) log.append(el("div", `tx-ko${x.me ? " r" : ""}`, x.ko));
      if (on) { const a = el("div", `sms-acts${x.me ? " r" : ""}`); a.append(button("bad", "", () => { picked = null; send({ type: "sms_del", name: who, id: x.id }); render(); }, "Delete")); log.append(a); }
    });
    const last = t.items[t.items.length - 1];
    if (last?.me) log.append(el("span", "sms-seen", "Delivered"));
    if (t.busy) { const d = el("div", "sms-dots"); d.setAttribute("aria-label", `${label(who)} is typing`); d.append(el("i"), el("i"), el("i")); log.append(d); }
    else if (last && !last.main) { const a = el("div", `sms-acts${last.me ? " r" : ""}`); a.append(button("", "", () => { error = ""; send({ type: "sms_again", name: who }); if (threads[who]) threads[who].busy = true; render(true); }, last.me ? "Get a reply" : "Try another reply")); log.append(a); }
    parts.push(log);
    if (error) parts.push(errorBar());
    const bar = el("div", "sms-in"), ta = el("textarea");
    ta.rows = 1; ta.placeholder = "Text Message"; ta.value = drafts.get(who) || ""; ta.setAttribute("aria-label", `Message to ${label(who)}`);
    const go = icon("up", "Send", () => submit(ta), "go"); go.disabled = t.busy || !ta.value.trim();
    const fit = () => { ta.style.height = "40px"; ta.style.height = Math.min(ta.scrollHeight + 2, 130) + "px"; };
    ta.addEventListener("input", () => { drafts.set(who, ta.value); go.disabled = !!threads[who]?.busy || !ta.value.trim(); fit(); });
    ta.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing && e.keyCode !== 229 && !matchMedia("(pointer:coarse)").matches) { e.preventDefault(); submit(ta); } });
    bar.append(ta, go); parts.push(bar);
    requestAnimationFrame(fit);
    return parts;
  }
  function submit(ta) {
    const text = ta.value.trim(), n = who;
    if (!text || threads[n]?.busy) return;
    drafts.delete(n); error = ""; picked = null;
    threads[n] = threads[n] || { items: [], linked: Object.values(threads).some((t) => t.linked) };
    threads[n].items = [...threads[n].items, { id: "tmp", me: true, text }]; threads[n].busy = true;
    send({ type: "sms_send", name: n, text });
    render(true);
    root.querySelector(".sms-in textarea")?.focus({ preventScroll: true });
  }
  function render(bottom) {
    if (!open) return;
    const oldLog = root.querySelector(".sms-log"), oldTa = root.querySelector(".sms-in textarea,.sms-add input");
    const stick = bottom || !oldLog || oldLog.scrollHeight - oldLog.scrollTop - oldLog.clientHeight < 60;
    const keep = oldLog?.scrollTop || 0, focus = oldTa && document.activeElement === oldTa ? [oldTa.tagName, oldTa.selectionStart, oldTa.selectionEnd] : null;
    const win = el("div", "sms-win"); win.append(...(who ? threadView() : listView()));
    root.replaceChildren(win);
    const log = root.querySelector(".sms-log"); if (log) log.scrollTop = stick ? log.scrollHeight : keep;
    const f = focus && root.querySelector(".sms-in textarea,.sms-add input");
    if (f && f.tagName === focus[0]) { f.focus({ preventScroll: true }); try { f.setSelectionRange(focus[1], focus[2]); } catch { /* 길이가 바뀐 경우 */ } }
  }
  // 휴대폰 키보드가 올라오면 그만큼 줄인다
  const vv = window.visualViewport;
  const fitView = () => { if (!vv) return; const scale = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--lumiverse-ui-scale")) || 1; const cut = window.innerHeight - vv.height > 120; root.style.height = cut ? `${vv.height / scale}px` : ""; root.style.bottom = cut ? "auto" : ""; root.style.top = cut ? `${vv.offsetTop / scale}px` : ""; const log = root.querySelector(".sms-log"); if (cut && log) log.scrollTop = log.scrollHeight; };
  vv?.addEventListener("resize", fitView);
  const onPhone = (e) => {
    const hit = e.composedPath().find((n) => n instanceof Element && n.getAttribute("data-ph") === "sms");
    if (!hit) return;
    e.preventDefault(); openApp((hit.getAttribute("data-n") || "").trim());
  };
  document.addEventListener("click", onPhone, true);
  root.addEventListener("keydown", (e) => { if (e.key === "Escape") closeApp(); e.stopPropagation(); });
  root.addEventListener("pointerdown", (e) => { if (e.target === root) closeApp(); });
  return {
    openApp,
    message(m) {
      if (m?.type === "sms" && m.chatId === chat) {
        threads = m.threads || {}; avatars = { ...avatars, ...(m.avatars || {}) }; en = m.en || en; call = m.call || call; prefs = m.prefs || prefs; if (who) who = keyOf(who);
        if (m.names) {
          names = m.names; loading = false;
          if (m.need) { error = "주요 인물을 불러오고 답장을 받으려면 허용이 한 번 필요해요."; needPermission = true; }
          const map = {};
          for (const n of contacts()) if (!avatars[n]) { const src = findPhoto(n); if (src) avatars[n] = map[n] = src; }
          if (Object.keys(map).length) send({ type: "sms_avatars", map });
        }
        render(); return true;
      }
      if (m?.type === "sms_photos") {
        if (m.chatId === chat && m.need) { needPhotos = true; render(); }
        if (m.map) takePhotos(m.map, m.chatId);
        return true;
      }
      if (m?.type === "sms_error" && m.chatId === chat) { error = m.message || "답장을 받지 못했어요."; needPermission = m.permission === true; loading = false; render(); return true; }
      return false;
    },
    chatChanged(id) { if (open && id !== chat) closeApp(); },
    dispose() { document.removeEventListener("click", onPhone, true); vv?.removeEventListener("resize", fitView); root.remove(); },
  };
}

// 유저노트 화면: 이 채팅의 노트와, 꺼내 쓰는 보관함
function setupNote(ctx, el) {
  const composer = ctx.composer;
  const MAX = 20000;
  let famSeen = null, famLink = false, famWho = "";
  let chat = null, open = false, loaded = false, tab = "chat", text = "", saved = "", list = [], error = "", status = "", ask = null, edit = null, timer = 0, tries = 0, req = 0, waiting = null, canUndo = false, canReturn = false, manage = false, filling = [], fams = null, famId = "", famNeed = false, famAll = false, famBusy = false, famSaid = "", famTimer = 0;
  const root = el("div", "sms note");
  root.hidden = true;
  root.setAttribute("role", "dialog"); root.setAttribute("aria-modal", "true"); root.setAttribute("aria-label", "유저노트");
  document.body.append(root);
  const send = (msg) => { waiting = `n${++req}`; error = ""; ctx.sendToBackend({ chatId: chat, req: waiting, ...msg }); };
  const button = (cls, text, fn, label) => { const b = el("button", cls, text); b.type = "button"; if (label) b.setAttribute("aria-label", label); b.addEventListener("click", fn); return b; };
  const icon = (name, label, fn) => { const b = button("sms-ib", undefined, fn, label); b.innerHTML = ICON[name]; return b; };
  const dirty = () => loaded && (text !== saved || !!(edit && (edit.title !== edit.was.title || edit.text !== edit.was.text)));

  function openNote(first) {
    const id = composer.getState().chatId;
    if (!id) return;
    chat = id; open = true; loaded = false; tab = first || "chat"; fams = null; famId = famSaid = ""; famNeed = famAll = famBusy = false; text = saved = ""; error = status = ""; ask = edit = null; tries = 0;
    root.hidden = false;
    fetchNote(); render(); if (tab === "fam") openFam();
  }
  function fetchNote() {
    clearTimeout(timer);
    if (!open || loaded) return;
    send({ type: "note_open" });
    if (++tries === 5) { error = "아직 못 불러왔어요. 저장한 노트는 그대로 있으니 새로고침해 보세요."; render(); }
    timer = setTimeout(fetchNote, 1500);
  }
  function shut() { clearTimeout(timer); clearTimeout(famTimer); open = false; root.hidden = true; root.replaceChildren(); }
  function close() { if (dirty()) { ask = { kind: "leave" }; render(); } else shut(); }

  function save() { status = "저장하는 중이에요…"; send({ type: "note_save", text }); text = text.slice(0, MAX); render(); }
  function use(n, how) {
    text = how === "add" ? `${text.trimEnd()}\n\n${n.text}` : n.text;
    tab = "chat"; edit = null; ask = null; save();
  }
  function pick(n) {
    if (!text.trim() || text === n.text) use(n); else { ask = { kind: "use", n }; tab = "chat"; edit = null; render(); }
  }

  function area(value, label, hint, onInput) {
    const t = el("textarea"); t.value = value; t.maxLength = MAX; t.placeholder = hint; t.setAttribute("aria-label", label);
    t.addEventListener("input", () => onInput(t.value));
    return t;
  }
  const count = (n) => `${n.toLocaleString("ko-KR")}자`;
  function askBox(message, ...buttons) {
    const box = el("div", "nt-ask"), row = el("div");
    row.append(...buttons); box.append(el("p", "", message), row); box.setAttribute("role", "alertdialog");
    return box;
  }
  const cancel = () => button("sms-btn", "취소", () => { ask = null; render(); });

  function chatView() {
    const body = el("div", "nt-body");
    if (!loaded) { body.append(el("p", "", error || "노트를 불러오는 중이에요…")); return body; }
    if (list.length) {
      const chips = el("div", "nt-chips");
      for (const n of list) chips.append(button("", n.title, () => pick(n), `‘${n.title}’ 꺼내 쓰기`));
      body.append(el("p", "", "보관함에서 꺼내 쓰기"), chips);
    } else {
      const chips = el("div", "nt-chips"); chips.append(button("", "애드온 가져오기", bring));
      body.append(el("p", "", "이 채팅에 적용될 나만의 노트를 적어 보세요."));
      if (!canReturn) body.append(chips); // 노트를 치운 뒤에는 다시 권하지 않는다
    }
    const line = el("div", "nt-line"), num = el("span", "", count(text.length)), out = el("output", "", status);
    const keep = button("sms-btn", "보관함에 저장", () => { ask = { kind: "keep", title: list.find((n) => n.text === saved)?.title || "" }; render(); root.querySelector(".nt-ask input")?.focus(); });
    const go = button("sms-btn main", "저장", save);
    const fresh = () => { num.textContent = count(text.length); go.disabled = text === saved; keep.disabled = !text.trim(); };
    const ta = area(text, "이 채팅의 유저노트", "예) 줄리안과는 소꿉친구 사이다.\n예) 답장은 500단어 정도로 쓴다.", (v) => { text = v; status = ""; out.textContent = ""; fresh(); });
    fresh();
    line.append(num, out); body.append(ta, line);
    if (error) { const e = el("p", "", error); e.style.color = "#d3283c"; e.setAttribute("role", "alert"); body.append(e); }
    if (ask?.kind === "use") {
      const n = ask.n;
      body.append(askBox(`이미 적은 내용이 있어요. ‘${n.title}’ 노트를 어떻게 넣을까요?`, button("sms-btn main", "바꾸기", () => use(n)), button("sms-btn", "밑에 이어 붙이기", () => use(n, "add")), cancel()));
    } else if (ask?.kind === "keep") {
      const input = el("input"); input.type = "text"; input.maxLength = 40; input.value = ask.title; input.placeholder = "예) 알렉스 설정"; input.setAttribute("aria-label", "보관할 노트 제목");
      const same = () => list.find((n) => n.title === ask.title.trim());
      const ok = button("sms-btn main", same() ? "덮어쓰기" : "보관하기", () => { if (!ask.title.trim()) { input.focus(); return; } status = "보관하는 중이에요…"; send({ type: "note_keep", id: same()?.id, title: ask.title, text }); });
      input.addEventListener("input", () => { ask.title = input.value; ok.textContent = same() ? "덮어쓰기" : "보관하기"; });
      input.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.isComposing) ok.click(); });
      const box = askBox("다른 채팅에서도 꺼내 쓸 수 있게 제목을 붙여 주세요.", ok, cancel());
      box.insertBefore(input, box.lastChild); body.append(box);
    } else if (ask?.kind !== "leave") { const acts = el("div", "nt-acts"); acts.append(keep, go); body.append(acts); }
    return body;
  }
  function editView() {
    const body = el("div", "nt-body"), input = el("input");
    input.type = "text"; input.maxLength = 40; input.value = edit.title; input.placeholder = "노트 제목"; input.setAttribute("aria-label", "노트 제목");
    input.addEventListener("input", () => { edit.title = input.value; fresh(); });
    const line = el("div", "nt-line"), num = el("span");
    const go = button("sms-btn main", "저장", () => { status = "저장하는 중이에요…"; send({ type: "note_keep", id: edit.id, title: edit.title, text: edit.text }); });
    const fresh = () => { num.textContent = count(edit.text.length); go.disabled = !edit.title.trim() || !edit.text.trim() || (edit.title === edit.was.title && edit.text === edit.was.text); };
    const ta = area(edit.text, "노트 내용 고치기", "노트 내용", (v) => { edit.text = v; fresh(); });
    fresh(); line.append(num); body.append(input, ta, line);
    if (error) { const e = el("p", "", error); e.style.color = "#d3283c"; e.setAttribute("role", "alert"); body.append(e); }
    if (ask?.kind === "drop") body.append(askBox("보관함에서 지울까요? 이미 채팅에 넣은 노트는 그대로 있어요.", button("sms-btn bad", "지우기", () => { send({ type: "note_drop", id: edit.id }); edit = ask = null; render(); }), cancel()));
    else if (ask?.kind !== "leave") {
      const acts = el("div", "nt-acts");
      if (edit.id) acts.append(button("sms-btn bad", "지우기", () => { ask = { kind: "drop" }; render(); }));
      acts.append(go); body.append(acts);
    }
    return body;
  }
  function boxView() {
    const body = el("div", "nt-body");
    if (!list.length) body.append(el("p", "", "자주 쓰는 노트를 보관해 두면 어느 채팅에서든 꺼내 쓸 수 있어요."));
    const addRows = () => {
      for (const n of list) {
        const row = button("sms-row", undefined, () => startEdit(n)), box = el("div");
        box.append(el("b", "", n.title), el("small", "", n.text.trim().split("\n")[0])); row.append(box); body.append(row);
      }
    };
    if (status || error) { const p = el("p", "", error || status); p.setAttribute("role", "status"); if (error) p.style.color = "#d3283c"; body.append(p); }
    const acts = el("div", "nt-acts"), tool = button("sms-btn", manage ? "애드온 관리 닫기" : "애드온 관리", () => { manage = !manage; status = error = ""; render(); });
    tool.setAttribute("aria-expanded", String(manage));
    acts.append(tool, button("sms-btn main", "+ 새 노트", () => startEdit({ id: "", title: "", text: "" })));
    if (ask?.kind === "fill") {
      const a = ask.look.length, b = ask.notes.length, n = a + b, box = askBox(n ? `${[a && `애드온 ${a}개`, b && `보관함 노트 ${b}개`].filter(Boolean).join("와 ")}를 파일에 있는 자세한 글로 바꿀까요? 지금 글은 따로 보관해서 되돌릴 수 있어요.` : ask.same ? "이미 파일과 똑같아요. 바꿀 것이 없어요." : "이 파일에 맞는 애드온을 찾지 못했어요.", ...(n ? [button("sms-btn main", "모두 바꾸기", () => { const items = ask.items; ask = null; status = "바꾸는 중이에요…"; send({ type: "note_fill", items }); render(); })] : []), n ? cancel() : button("sms-btn", "닫기", () => { ask = null; render(); }));
      const names = el("ul", "nt-names"); for (const x of new Set([...ask.look, ...ask.notes])) names.append(el("li", "", x)); if (n) box.insertBefore(names, box.lastChild);
      if (ask.miss.length) box.insertBefore(el("p", "", `못 찾아서 그대로 두는 것: ${ask.miss.join(", ")}`), box.lastChild);
      body.append(box); addRows(); return body;
    }
    if (ask?.kind === "undo") { body.append(askBox("파일로 채우기 전 글로 되돌릴까요? 그 뒤에 직접 고친 글은 그대로 둬요.", button("sms-btn main", "되돌리기", () => { ask = null; status = "되돌리는 중이에요…"; send({ type: "note_fill_undo" }); render(); }), cancel())); addRows(); return body; }
    if (ask?.kind === "tidy") {
      const n = ask.tidy.length, box = askBox(n ? `애드온에도 있는 노트 ${n}개를 보관함에서 치울까요? 애드온은 그대로 있어요.` : "치울 노트가 없어요. 애드온과 제목이 같은 노트만 찾아요.", ...(n ? [button("sms-btn main", "치우기", () => { ask = null; status = "치우는 중이에요…"; send({ type: "note_tidy" }); render(); }), cancel()] : [button("sms-btn", "닫기", () => { ask = null; render(); })]));
      const names = el("ul", "nt-names"); for (const x of ask.tidy) names.append(el("li", "", x)); if (n) box.insertBefore(names, box.lastChild);
      body.append(box); addRows(); return body;
    }
    body.append(acts);
    if (manage) {
      const more = el("div", "nt-acts nt-more");
      more.append(button("sms-btn", "파일로 애드온 채우기", fillFrom), button("sms-btn", "애드온 가져오기", bring));
      if (list.length) more.append(button("sms-btn", "애드온에 있는 노트 치우기", tidy));
      if (canUndo) more.append(button("sms-btn", "채우기 되돌리기", () => { ask = { kind: "undo" }; status = error = ""; render(); }));
      if (canReturn) more.append(button("sms-btn", "치운 노트 되살리기", () => { status = "되살리는 중이에요…"; send({ type: "note_tidy_undo" }); render(); }));
      body.append(more);
    }
    addRows();
    return body;
  }
  // 가문 탭: 전역 애드온의 가문 글을 보기 좋게 보여 준다. 읽기만 한다.
  async function openFam(asked) {
    let ok = false;
    try { ok = (await ctx.permissions.getGranted()).includes("personas"); } catch { /* 아래에서 안내한다 */ }
    if (!ok && asked) ok = await allowed("전역 애드온 라이브러리에 적어 둔 가문 글을 보여 주기 위해 필요해요.");
    famNeed = !ok; if (ok) error = "";
    if (ok) ctx.sendToBackend({ type: "note_family", chatId: chat });
    render();
  }
  async function linkFam() {
    try {
      await ctx.permissions.request(["chats"], { reason: "이 채팅에서 어떤 가문 애드온을 켜 두었는지 읽기 위해 필요해요. 읽기만 하고 채팅은 바꾸지 않아요." });
      if ((await ctx.permissions.getGranted()).includes("chats")) { error = ""; fams = null; openFam(); return; }
    } catch { /* 아래에서 안내한다 */ }
    error = "허용이 한 번 필요해요. 다시 눌러 주세요."; render();
  }
  // 이 방에서만 가문을 켜고 끈다
  function setFam(f, on) {
    if (famBusy) return;
    famBusy = true; famSaid = error = ""; ctx.sendToBackend({ type: "note_fam_set", chatId: chat, id: f.id, on }); render();
  }
  function famView() {
    const body = el("div", "nt-body");
    if (error) { const e = el("p", "", error); e.style.color = "#d3283c"; e.setAttribute("role", "alert"); body.append(e); }
    if (famNeed) { const acts = el("div", "nt-acts"); acts.append(button("sms-btn main", "가문 불러오기", () => openFam(true))); body.append(el("p", "", "애드온에 적어 둔 가문을 여기서 바로 볼 수 있어요."), acts); return body; }
    if (!fams) { if (!error) body.append(el("p", "", "가문을 불러오는 중이에요…")); return body; }
    if (!fams.length) { body.append(el("p", "", "애드온에서 가문 글을 찾지 못했어요. 애드온 이름에 ‘가문’을 넣으면 여기에 나와요.")); return body; }
    if (famLink) { const acts = el("div", "nt-acts"); acts.append(button("sms-btn main", "켜 둔 애드온이랑 연결하기", linkFam)); body.append(el("p", "", "한 번만 허용하면, 페르소나에서 켜 둔 가문이 바로 나와요."), acts); }
    // 켜 둔 가문만 바로 보여 준다. 나머지는 맨 아래 버튼을 눌러야 나온다.
    const on = fams.filter((f) => f.on), now = famAll ? null : fams.find((f) => f.id === famId) || on[0] || (famLink ? null : fams.find((f) => f.def));
    const go = (id, all) => { famId = id; famAll = !!all; famSaid = ""; render(); };
    if (famSaid) { const p = el("p", "", famSaid); p.setAttribute("role", "status"); body.append(p); }
    if (!now) {
      if (on.length) body.append(button("sms-btn", "켜 둔 가문으로 돌아가기", () => go(on[0].id)));
      else body.append(el("p", "", famLink ? "아직 연결 전이라 어떤 가문이 켜져 있는지 몰라요." : `${famWho ? `‘${famWho}’ 페르소나에` : "이 채팅에"} 켜 둔 가문이 없어요. 아래에서 가문을 고르고 ‘이 방에 켜기’를 눌러 주세요.`));
      for (const f of fams.filter((x) => !x.on)) { const row = button("sms-row", undefined, () => go(f.id)), d = el("div"); d.append(el("b", "", f.title), el("small", "", f.sub || "")); row.append(d); body.append(row); }
      return body;
    }
    if (!now.on && on.length) body.append(button("sms-btn", "켜 둔 가문으로 돌아가기", () => go(on[0].id)));
    if (now.on && on.length > 1) { const chips = el("div", "nt-chips"); for (const f of on) { const b = button("", f.title, () => go(f.id)); b.setAttribute("aria-pressed", String(f === now)); chips.append(b); } body.append(chips); }
    if (!now.on && !famLink) {
      const acts = el("div", "nt-acts"), b = button("sms-btn main", famBusy ? "켜는 중이에요…" : on.length ? "이 방은 이 가문으로 바꾸기" : "이 방에 켜기", () => setFam(now, true));
      b.disabled = famBusy; acts.append(b);
      if (!on.length) body.append(el("p", "", now.def ? "페르소나에는 켜져 있는데, 이 방에서만 꺼져 있어요." : "이 방에서는 꺼져 있는 가문이에요."));
      body.append(acts);
    }
    const page = el("div", "nt-fam"), title = el("h3", "", now.title);
    if (now.on) title.append(el("small", "", now.why === "name" ? "성이 같은 가문" : "지금 켜짐"));
    page.append(title); if (now.sub) page.append(el("p", "nt-sub", now.sub));
    if (now.on && now.why === "name") page.append(el("p", "nt-sub", "이 채팅의 AI가 읽은 글에서는 가문 내용을 찾지 못했어요. 페르소나에 이 애드온이 켜져 있는지 확인해 주세요."));
    let box = null, ul = null;
    const into = () => { if (!box) { box = el("section"); page.append(box); } return box; };
    for (const raw of now.text.split("\n")) {
      const l = raw.trim(), h = /^(?:■|#{1,4})\s*(.+)$/.exec(l), li = /^[-*•·]\s+(.+)$/.exec(l);
      if (!l) { ul = null; continue; }
      if (h) { box = null; ul = null; into().append(el("h4", "", h[1])); }
      else if (li) { if (!ul) { ul = el("ul"); into().append(ul); } ul.append(el("li", "", li[1])); }
      else { ul = null; into().append(el(/^[^·]{1,14} · .{2,60}[)）]$/.test(l) ? "h5" : "p", "", l)); }
    }
    body.append(page);
    if (fams.length > 1) body.append(button("sms-btn", "다른 가문 보기", () => go("", true)));
    if (now.on && !now.why && !famLink) { const b = button("sms-btn", famBusy ? "바꾸는 중이에요…" : "이 방에서 끄기", () => setFam(now, false)); b.disabled = famBusy; body.append(b); }
    return body;
  }
  async function allowed(reason) {
    try {
      let g = await ctx.permissions.getGranted();
      if (!g.includes("personas")) {
        await ctx.permissions.request(["personas"], { reason });
        g = await ctx.permissions.getGranted();
      }
      if (g.includes("personas")) return true;
    } catch { /* 아래에서 안내한다 */ }
    status = ""; error = "애드온을 쓰려면 허용이 한 번 필요해요. 다시 눌러 주세요."; render(); return false;
  }
  // 전역 애드온(가문 등)을 보관함으로 복사한다
  async function bring() {
    if (!(await allowed("전역 애드온 라이브러리에 적어 둔 글을 유저노트 보관함으로 복사하기 위해 필요해요."))) return;
    error = ""; status = "가져오는 중이에요…"; send({ type: "note_import" }); render();
  }
  async function tidy() {
    if (!(await allowed("어떤 노트가 애드온에도 있는지 확인하기 위해 필요해요."))) return;
    error = ""; status = "찾는 중이에요…"; send({ type: "note_tidy_look" }); render();
  }
  // 파일에 적힌 자세한 글로 전역 애드온을 채운다. 무엇이 바뀌는지 먼저 보여 주고 물어본다.
  function fillFrom() {
    const pick = el("input"); pick.type = "file"; pick.accept = ".json,application/json"; pick.style.display = "none"; document.body.append(pick);
    pick.addEventListener("change", async () => {
      const file = pick.files?.[0]; pick.remove();
      if (!file) return;
      let data;
      try { data = file.size < 2e6 ? JSON.parse(await file.text()) : null; } catch { /* 아래에서 안내한다 */ }
      if (data?.type !== "my_shortcuts_addons" || !Array.isArray(data.items)) { status = ""; error = "애드온 채우기 파일이 아니에요. 파일을 다시 확인해 주세요."; render(); return; }
      if (!(await allowed("고른 파일의 글로 전역 애드온을 채우기 위해 필요해요. 바꾸기 전에 한 번 더 물어봐요."))) return;
      error = ""; status = "애드온을 찾는 중이에요…"; filling = data.items; send({ type: "note_fill_look", items: filling }); render();
    });
    pick.click();
  }
  function startEdit(n) { edit = { id: n.id, title: n.title, text: n.text, was: { title: n.title, text: n.text } }; ask = null; error = ""; render(); }

  function render() {
    if (!open) return;
    const old = root.querySelector("textarea"), pos = old && document.activeElement === old ? [old.selectionStart, old.selectionEnd, old.scrollTop, old.getAttribute("aria-label")] : null;
    const win = el("div", "sms-win"), top = el("div", "sms-top");
    if (edit) top.append(icon("back", "보관함으로", () => { if (edit.title !== edit.was.title || edit.text !== edit.was.text) { ask = { kind: "leave", back: true }; render(); } else { edit = ask = null; error = ""; render(); } }));
    top.append(el("h2", "", edit ? (edit.id ? "노트 고치기" : "새 노트") : "유저노트"), icon("x", "유저노트 닫기", close));
    win.append(top);
    if (!edit) {
      const tabs = el("div", "nt-tabs"); tabs.setAttribute("role", "tablist");
      for (const [k, label] of [["chat", "이 채팅"], ["box", list.length ? `보관함 ${list.length}` : "보관함"], ["fam", "가문"]]) {
        const b = button("", label, () => { tab = k; ask = null; error = status = ""; render(); if (k === "fam") openFam(); }); b.setAttribute("role", "tab"); b.setAttribute("aria-selected", String(tab === k)); tabs.append(b);
      }
      win.append(tabs);
    }
    const body = edit ? editView() : tab === "box" ? boxView() : tab === "fam" ? famView() : chatView();
    if (ask?.kind === "leave") {
      const back = ask.back;
      body.append(askBox("저장하지 않은 내용이 있어요.", button("sms-btn main", "계속 쓰기", () => { ask = null; render(); }), button("sms-btn bad", "저장 안 하고 나가기", () => { ask = null; edit = null; error = ""; if (back) render(); else shut(); })));
    }
    win.append(body); root.replaceChildren(win);
    const now = root.querySelector("textarea");
    if (pos && now && now.getAttribute("aria-label") === pos[3]) { now.focus({ preventScroll: true }); now.setSelectionRange(pos[0], pos[1]); now.scrollTop = pos[2]; }
  }
  const vv = window.visualViewport;
  const fit = () => { if (!vv) return; const scale = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--lumiverse-ui-scale")) || 1, cut = window.innerHeight - vv.height > 120; root.style.height = cut ? `${vv.height / scale}px` : ""; root.style.bottom = cut ? "auto" : ""; root.style.top = cut ? `${vv.offsetTop / scale}px` : ""; };
  vv?.addEventListener("resize", fit); vv?.addEventListener("scroll", fit);
  root.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); e.stopPropagation(); });
  root.addEventListener("pointerdown", (e) => { if (e.target === root) close(); });
  return {
    openNote,
    message(m) {
      if (m?.type === "note_fam_poke") {
        if (open && tab === "fam" && fams && !famBusy && !famNeed && (!m.chatId || m.chatId === chat)) { clearTimeout(famTimer); famTimer = setTimeout(() => { if (open && tab === "fam" && !famBusy) ctx.sendToBackend({ type: "note_family", chatId: chat }); }, 400); }
        return true;
      }
      if (m?.type === "note_fam") {
        if (!open || m.chatId !== chat) return true;
        if (famBusy && !m.did) return true;
        const was = JSON.stringify([fams, famLink, famWho, error]), onWas = JSON.stringify((fams || []).filter((f) => f.on).map((f) => f.id));
        if (m.did) { famBusy = false; famAll = false; famSaid = m.did.on ? `이 방에 ${m.did.title} 가문을 켰어요. 다음 답장부터 들어가요.` : `이 방에서 ${m.did.title} 가문을 껐어요.`; }
        fams = Array.isArray(m.list) ? m.list : []; famSeen = m.seen || null; famLink = m.link === true; famWho = m.who || "";
        // 켜진 가문이 바뀌면 그 가문을 바로 보여 준다
        const onNow = fams.filter((f) => f.on);
        if (!fams.some((f) => f.id === famId) || (onNow.length && onWas !== JSON.stringify(onNow.map((f) => f.id)))) { famId = onNow[0]?.id || ""; if (onNow.length) famAll = false; }
        if (tab === "fam" && (m.did || was !== JSON.stringify([fams, famLink, famWho, error]))) render();
        return true;
      }
      if (m?.type !== "note" && m?.type !== "note_error") return false;
      if (!open || m.chatId !== chat) return true;
      if (m.type === "note_error") { famBusy = false; error = m.message || "저장하지 못했어요."; status = ""; render(); return true; }
      list = Array.isArray(m.list) ? m.list : [];
      const still = text === saved; saved = String(m.text || ""); if (loaded && still) text = saved; canUndo = !!m.canUndo; canReturn = !!m.canReturn;
      if (!loaded) { loaded = true; clearTimeout(timer); text = saved; error = ""; }
      else if (m.req === waiting) {
        if (status === "저장하는 중이에요…") status = "저장했어요";
        if (status === "보관하는 중이에요…") { status = "보관함에 넣었어요"; ask = null; }
        if (m.fill?.look) { ask = { kind: "fill", ...m.fill, items: filling }; status = ""; }
        else if (m.fill?.tidy) { ask = { kind: "tidy", tidy: m.fill.tidy }; status = ""; }
        else if (m.fill && "tidied" in m.fill) { status = `노트 ${m.fill.tidied}개를 치웠어요. 애드온은 그대로 있어요`; manage = false; }
        else if (m.fill && "returned" in m.fill) status = `노트 ${m.fill.returned}개를 되살렸어요`;
        else if (m.fill && "done" in m.fill) status = `${[m.fill.done && `애드온 ${m.fill.done}개`, m.fill.notes && `보관함 노트 ${m.fill.notes}개`].filter(Boolean).join("와 ")}를 자세한 글로 바꿨어요`;
        else if (m.fill && "undone" in m.fill) status = `${m.fill.undone}개를 되돌렸어요${m.fill.left ? `. 직접 고친 ${m.fill.left}개는 그대로 뒀어요` : ""}`;
        if (status === "가져오는 중이에요…") status = m.added ? `${m.added}개를 가져왔어요` : "이미 다 가져왔어요";
        if (edit) { const n = list.find((x) => x.title === edit.title.replace(/\s+/g, " ").trim()); if (n && n.text === edit.text) { edit = null; tab = "box"; } }
      }
      render(); return true;
    },
    chatChanged(id) { if (open && id !== chat) shut(); },
    dispose() { clearTimeout(timer); clearTimeout(famTimer); vv?.removeEventListener("resize", fit); vv?.removeEventListener("scroll", fit); root.remove(); },
  };
}

export function setup(ctx) {
  const composer = ctx.composer;
  ctx.dom.addStyle(CSS);
  let items = [];
  let view = "closed"; // closed | list | form | bulk
  let browse = false; // / 버튼으로 연 상태
  let token = null;
  let dismissed = -1;
  let active = 0;
  let menuId = null;
  let confirmId = null;
  let form = null;
  let error = "";
  let pending = null;
  let granted = true;
  let req = 0;

  const panel = document.createElement("div");
  panel.className = "msc-panel";
  panel.hidden = true;
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "내 단축어");
  ctx.ui.mount("chat_composer_above").appendChild(panel);

  const slash = document.createElement("button");
  slash.type = "button";
  slash.className = "msc-slash";
  slash.textContent = "/";
  slash.title = "내 단축어";
  slash.setAttribute("aria-label", "내 단축어 열기");
  ctx.ui.mount("chat_input_tools_left").appendChild(slash);

  const field = () => document.querySelector('[data-component="InputArea"] textarea:not(.msc-panel textarea)');
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  };
  const sms = setupSms(ctx, el);
  const note = setupNote(ctx, el);
  // 입력창 ⋯(부가 기능) 메뉴에도 넣는다
  const menus = [];
  for (const [mid, label, icon, run] of [["user-note", "유저노트", ICON.note, () => note.openNote()], ["family", "가문 보기", ICON.fam, () => note.openNote("fam")], ["texts", "문자", ICON.chat, () => sms.openApp()]]) {
    try { const h = ctx.ui.registerInputBarAction({ id: mid, label, iconSvg: icon }); h.onClick(run); menus.push(h); } catch { /* 없어도 / 버튼으로 열 수 있다 */ }
  }
  // 서버 쪽이 늦게 켜지면 첫 요청이 사라진다. 목록을 받을 때까지 다시 묻는다.
  let loaded = false, tries = 0, askTimer = 0;
  function fetchList() {
    clearTimeout(askTimer);
    if (loaded) return;
    try { ctx.sendToBackend({ type: "get" }); } catch { /* 연결되면 다시 묻는다 */ }
    tries++;
    if (tries === 9 && view === "list") render();
    askTimer = setTimeout(fetchList, tries < 10 ? 1500 : 10000);
  }
  const btn = (text, cls, onClick) => {
    const b = el("button", `msc-btn ${cls || ""}`.trim(), text);
    b.type = "button";
    b.addEventListener("click", onClick);
    return b;
  };
  const shown = () => filterItems(items, browse || !token ? "" : token.q);

  function close() {
    view = "closed"; browse = false; menuId = confirmId = null; form = null; error = ""; pending = null;
    render();
  }
  function send(msg) {
    pending = `r${++req}`;
    error = "";
    ctx.sendToBackend({ ...msg, req: pending });
  }

  function choose(item) {
    const text = composer.getState().text;
    const put = `/${item.name} `;
    let start, end;
    if (token && !browse) { start = token.start; end = token.end; }
    else { const f = field(); start = f ? f.selectionStart : text.length; end = f ? f.selectionEnd : text.length; }
    const lead = start > 0 && !/\s/.test(text[start - 1]) ? " " : "";
    composer.setText(text.slice(0, start) + lead + put + text.slice(end).replace(/^ /, ""));
    const caret = start + lead.length + put.length;
    token = null; dismissed = -1;
    close();
    composer.focus();
    const f = field();
    if (f) { try { f.setSelectionRange(caret, caret); } catch { /* 입력창이 바뀐 경우 */ } }
  }

  function renderList() {
    const rows = shown();
    if (active >= rows.length) active = 0;
    const list = el("div", "msc-list");
    list.setAttribute("role", "listbox");
    rows.forEach((item, i) => {
      const row = el("div", "msc-row");
      if (i === active) row.setAttribute("data-on", "");
      const pick = el("button", "msc-pick");
      pick.type = "button";
      const name = el("span", "msc-name", `/${item.name}`);
      if (item.pinned) name.insertAdjacentHTML("beforeend", PIN);
      pick.append(name, el("span", "msc-desc", item.desc || item.content.split("\n")[0]));
      pick.addEventListener("click", () => choose(item));
      const more = el("button", "msc-more", "⋯");
      more.type = "button";
      more.setAttribute("aria-label", `/${item.name} 수정 메뉴`);
      more.addEventListener("click", () => { menuId = menuId === item.id ? null : item.id; confirmId = null; render(); });
      row.append(pick, more);
      list.append(row);
      if (menuId !== item.id) return;
      const menu = el("div", "msc-menu");
      if (confirmId === item.id) {
        menu.append(btn("정말 지우기", "bad", () => { send({ type: "delete", id: item.id }); menuId = confirmId = null; render(); }), btn("취소", "", () => { confirmId = null; render(); }));
      } else {
        menu.append(
          btn("수정", "", () => { form = { ...item }; view = "form"; error = ""; render(); }),
          btn(item.pinned ? "고정 해제" : "위에 고정", "", () => { send({ type: "pin", id: item.id, pinned: !item.pinned }); menuId = null; render(); }),
          btn("삭제", "bad", () => { confirmId = item.id; render(); }),
        );
      }
      list.append(menu);
    });
    if (!rows.length) list.append(el("div", "msc-empty", !loaded ? (tries > 8 ? "단축어를 아직 못 불러왔어요. 저장한 단축어는 지워지지 않았어요. 새로고침해 보세요." : "단축어를 불러오는 중이에요…") : items.length ? "맞는 단축어가 없어요." : "아직 단축어가 없어요."));
    const foot = el("div", "msc-foot");
    foot.append(
      btn("유저노트", "", () => { close(); note.openNote(); }),
      btn("문자", "", () => { close(); sms.openApp(); }),
      btn("백업", "", () => { form = { text: "" }; view = "bulk"; error = ""; render(); }),
      el("span", "msc-sp"),
      btn("+ 추가", "main", () => { form = { name: browse || !token ? "" : token.q, desc: "", content: "" }; view = "form"; error = ""; render(); }),
    );
    if (error) foot.prepend(el("p", "msc-err", error));
    return [list, foot];
  }
  function input(label, key, opts = {}) {
    const wrap = el("label", "", label);
    const n = document.createElement(opts.area ? "textarea" : "input");
    if (!opts.area) n.type = "text";
    n.value = form[key] ?? "";
    n.placeholder = opts.placeholder || "";
    n.addEventListener("input", () => { form[key] = n.value; });
    if (opts.focus) n.setAttribute("data-first", "");
    wrap.append(n);
    return wrap;
  }
  function renderForm() {
    const box = el("div", "msc-form");
    box.append(
      input("단축어 이름", "name", { placeholder: "예: 질투", focus: !form.id }),
      input("설명 (목록에 보이는 글)", "desc", { placeholder: "예: 질투하는 장면이 보고 싶을 때" }),
      input("내용 (AI에게 시킬 말)", "content", { area: true, placeholder: "여기에 지시문을 붙여넣으세요. {user}와 {char}도 쓸 수 있어요.", focus: !!form.id }),
    );
    if (error) box.append(el("p", "msc-err", error));
    const foot = el("div", "msc-foot");
    const ok = btn(pending ? "저장 중…" : "저장", "main", () => {
      if (!String(form.name || "").trim() || !String(form.content || "").trim()) { error = "이름과 내용을 모두 적어 주세요."; render(); return; }
      send({ type: "save", item: form }); render();
    });
    ok.disabled = !!pending;
    foot.append(btn("취소", "", back), el("span", "msc-sp"), ok);
    return [box, foot];
  }
  function renderBulk() {
    const box = el("div", "msc-form");
    box.append(
      el("p", "msc-note", "한 번에 여러 개를 넣을 수 있어요. 첫 줄은 /이름 | 설명, 다음 줄부터 내용, 단축어 사이에는 === 한 줄을 넣으세요. 이름이 같으면 새 내용으로 바뀌어요."),
      input("단축어 목록", "text", { area: true, placeholder: "/질투 | 질투 장면\n인물 한 명이 질투를 숨기려다 티가 난다.\n===\n/데이트 | 둘이 외출\n두 사람이 외출하는 장면으로 넘어간다.", focus: true }),
    );
    if (error) box.append(el("p", "msc-err", error));
    const foot = el("div", "msc-foot");
    const ok = btn(pending ? "넣는 중…" : "넣기", "main", () => {
      const parsed = parseBulk(form.text || "");
      const bad = parsed.find((x) => !x.name || !x.content);
      if (!parsed.length || bad) { error = bad ? `내용이 비어 있어요: /${bad.name || "이름 없음"}` : "넣을 단축어를 적어 주세요."; render(); return; }
      send({ type: "bulk", items: parsed }); render();
    });
    ok.disabled = !!pending;
    foot.append(btn("취소", "", back), btn("지금 목록 불러오기", "", () => { form.text = toBulk(items); render(); }), el("span", "msc-sp"), ok);
    return [box, foot];
  }
  function back() { view = "list"; browse = true; form = null; error = ""; pending = null; menuId = null; render(); }

  function render() {
    panel.hidden = view === "closed";
    slash.toggleAttribute("data-on", view !== "closed");
    if (view === "closed") { panel.replaceChildren(); return; }
    const scroll = panel.querySelector(".msc-list")?.scrollTop ?? 0;
    const parts = view === "list" ? renderList() : view === "form" ? renderForm() : renderBulk();
    if (!granted) {
      const warn = el("div", "msc-warn");
      warn.append(el("span", "", "단축어가 AI에게 전달되려면 허용이 한 번 필요해요."), btn("허용하기", "main", ask));
      parts.unshift(warn);
    }
    panel.replaceChildren(...parts);
    const list = panel.querySelector(".msc-list");
    if (list) list.scrollTop = scroll;
  }
  function openForm() { panel.querySelector("[data-first]")?.focus(); }

  async function ask() {
    try { await ctx.permissions.request(["interceptor"], { reason: "/단축어를 저장해 둔 지시문으로 바꿔 AI에게 전달합니다." }); }
    catch { /* 거절하면 안내를 그대로 둔다 */ }
    await checkPermission();
  }
  async function checkPermission() {
    try { granted = (await ctx.permissions.getGranted()).includes("interceptor"); } catch { granted = true; }
    render();
  }

  function sync() {
    if (view === "form" || view === "bulk") return;
    const st = composer.getState();
    sms.chatChanged(st.chatId); note.chatChanged(st.chatId);
    if (!st.mounted) { if (view !== "closed") close(); return; }
    const f = field();
    const caret = f && document.activeElement === f && f.value === st.text ? f.selectionStart : st.text.length;
    const next = findQuery(st.text, caret);
    if (!next) { token = null; dismissed = -1; if (view === "list" && !browse) close(); return; }
    if (next.start === dismissed) { token = next; return; }
    if (!token || token.q !== next.q) active = 0;
    token = next; browse = false;
    view = "list"; menuId = null;
    render();
  }

  // 목록이 열려 있을 때 방향키, 엔터, ESC
  function onKey(e) {
    if (view === "closed") return;
    if (e.key === "Escape") {
      e.preventDefault(); e.stopImmediatePropagation();
      if (view !== "list") { back(); return; }
      dismissed = token ? token.start : -1; close(); return;
    }
    if (view !== "list" || e.target !== field()) return;
    const rows = shown();
    if (!rows.length || !["ArrowDown", "ArrowUp", "Enter", "Tab"].includes(e.key)) return;
    if (e.key === "Enter" && e.shiftKey) return;
    if (e.isComposing || e.keyCode === 229) { if (e.key === "Enter") e.stopImmediatePropagation(); return; }
    e.preventDefault(); e.stopImmediatePropagation();
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      active = (active + (e.key === "ArrowDown" ? 1 : rows.length - 1)) % rows.length;
      render();
      panel.querySelector("[data-on]")?.scrollIntoView({ block: "nearest" });
    } else choose(rows[active] || rows[0]);
  }
  function onOutside(e) {
    if (view !== "list" || panel.contains(e.target) || slash.contains(e.target) || e.target === field()) return;
    dismissed = token ? token.start : -1; close();
  }
  // 목록을 눌러도 휴대폰 키보드가 내려가지 않게 한다
  panel.addEventListener("mousedown", (e) => { if (view === "list" && !e.target.closest("input,textarea")) e.preventDefault(); });
  panel.addEventListener("click", () => { if (view === "form" || view === "bulk") { if (!panel.contains(document.activeElement)) openForm(); } });
  panel.addEventListener("keydown", (e) => { if (e.key !== "Escape") e.stopPropagation(); });
  slash.addEventListener("mousedown", (e) => e.preventDefault());
  slash.addEventListener("click", () => { if (view !== "closed") { dismissed = token ? token.start : -1; close(); return; } browse = true; active = 0; view = "list"; render(); });
  window.addEventListener("keydown", onKey, true);
  document.addEventListener("pointerdown", onOutside, true);

  const offs = [
    composer.onChange(sync),
    ctx.onBackendMessage((m) => {
      if (sms.message(m) || note.message(m)) return;
      if (m?.type === "list") { loaded = true; clearTimeout(askTimer); items = Array.isArray(m.items) ? m.items : []; if (view === "list") render(); }
      else if (m?.type === "done" && m.req === pending) { pending = null; if (view === "form" || view === "bulk") back(); }
      else if (m?.type === "error" && (m.req === pending || !m.req)) { pending = null; error = m.message || "저장하지 못했어요."; if (view !== "closed") render(); }
    }),
  ];
  fetchList();
  checkPermission();

  return () => {
    window.removeEventListener("keydown", onKey, true);
    document.removeEventListener("pointerdown", onOutside, true);
    for (const off of offs) off();
    clearTimeout(askTimer);
    for (const h of menus) { try { h.destroy(); } catch { /* 이미 정리됨 */ } }
    sms.dispose(); note.dispose(); panel.remove(); slash.remove();
  };
}
