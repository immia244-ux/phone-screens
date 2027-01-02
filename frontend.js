// 폰 화면: 앱 고르는 창, 채팅 속 휴대폰 화면
const CSS = `[data-spindle-tag-display-key^="ph-"],.phx{--ac:var(--lumiverse-primary,#d92f62);--base:#fff;--gb:color-mix(in srgb,var(--ac) 8%,#fff);--gh:color-mix(in srgb,var(--ac) 24%,#fff);--gl:color-mix(in srgb,var(--ac) 30%,#fff);--go:color-mix(in srgb,var(--ac) 21%,#fff);--gp:color-mix(in srgb,var(--ac) 40%,#fff);--gt:#1d1519;--gm:#5c5257;--mix:17%;--tint:27%;--h0:#ff8a4c;--h1:#35c98a;--h2:#9a7bff;--h3:#ff6fa8;--h4:#45b5ee;--h5:#f3c12f;--g0:#a83a12;--g1:#17703a;--g2:#6a3fc4;--g3:#b0206a;--g4:#1b6385;--g5:#7a5a00}
html[data-theme-mode="dark"] [data-spindle-tag-display-key^="ph-"],html[data-theme-mode="dark"] .phx{--base:#17141a;--gb:color-mix(in srgb,var(--ac) 14%,#121014);--gh:color-mix(in srgb,var(--ac) 38%,#241f28);--gl:color-mix(in srgb,var(--ac) 36%,#3a343f);--go:color-mix(in srgb,var(--ac) 24%,#1a171c);--gp:color-mix(in srgb,var(--ac) 48%,#17141a);--gt:#fdf8fa;--gm:#d2c7cd;--mix:26%;--tint:40%;--g0:#ffab85;--g1:#7fdca2;--g2:#c5b0ff;--g3:#ff9dc8;--g4:#8bd2f3;--g5:#ecca5c}

.phx{--ink:#1d1d1f;--mut:#66666c;--card:#fff;--page:#f2f2f7;--fill:#f2f2f7;--line:#dcdce1;--blue:#0a70eb;position:fixed;inset:0;z-index:10001;display:grid;place-items:center;padding:20px;background:rgba(15,8,14,.5);font:16px/1.45 var(--lumiverse-font-family,system-ui,sans-serif);color:var(--ink);word-break:keep-all;overflow-wrap:anywhere;text-align:left}
html[data-theme-mode="dark"] .phx{--ink:#f5f5f7;--mut:#a1a1a8;--card:#1c1c1e;--page:#000;--fill:#2c2c2e;--line:#3a3a3d}
.phx[hidden]{display:none}
.phx *{box-sizing:border-box}
.phx button,.phx input,.phx textarea{font:inherit;color:inherit}
.phx button{border:0;background:none;padding:0;cursor:pointer}
.phx button:focus-visible,.phx input:focus-visible,.phx textarea:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
.phx svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.ph-w{position:relative;display:flex;flex-direction:column;width:min(440px,100%);height:min(800px,100%);overflow:hidden;border-radius:30px;background:var(--page)}
.ph-t{flex:none;display:grid;grid-template-columns:44px minmax(0,1fr) 44px;align-items:center;min-height:60px;padding:8px}
.ph-t h2{margin:0;text-align:center;font-size:18px;line-height:1.3;font-weight:700}
.ph-t button{display:grid;place-items:center;width:44px;height:44px;border-radius:50%}
.ph-m{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:4px 18px calc(24px + env(safe-area-inset-bottom,0px))}
.ph-m h3{margin:6px 2px 12px;font-size:16px;font-weight:700}
.ph-p{display:flex;gap:14px;margin:0 -18px 22px;padding:6px 20px 4px;overflow-x:auto;scrollbar-width:none}
.ph-p button{flex:none;width:68px;text-align:center;font-size:14px;line-height:1.3}
.ph-f{display:grid;place-items:center;width:62px;height:62px;margin:0 auto 6px;border-radius:50%;overflow:hidden;background:var(--card);font-size:22px;font-weight:700}
.ph-f img{width:100%;height:100%;object-fit:cover}
.ph-p [aria-pressed=true]{font-weight:700}
.ph-p [aria-pressed=true] .ph-f{box-shadow:0 0 0 3px var(--page),0 0 0 5.5px var(--blue)}
.ph-g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px 8px;padding:22px 10px 20px;border-radius:24px;background:var(--card)}
.ph-g button{text-align:center;font-size:14.5px;font-weight:500}
.ph-i{position:relative;display:grid;place-items:center;width:70px;height:70px;margin:0 auto 7px;border-radius:19px;background:var(--i);color:var(--j,#fff)}
.phx .ph-i svg{width:34px;height:34px}
html[data-theme-mode="dark"] .ph-i{box-shadow:inset 0 0 0 1px rgba(255,255,255,.16)}
.ph-i b{position:absolute;right:-5px;top:-5px;width:18px;height:18px;border:3px solid var(--card);border-radius:50%;background:#ff3b30}
.ph-s{position:absolute;inset:0;display:flex;align-items:flex-end;background:rgba(15,8,14,.42)}
.ph-s>div{width:100%;max-height:92%;overflow-y:auto;padding:22px 20px calc(20px + env(safe-area-inset-bottom,0px));border-radius:28px 28px 0 0;background:var(--card)}
.ph-s header{display:flex;align-items:center;gap:14px;margin-bottom:18px}
.ph-s header .ph-i{flex:none;width:54px;height:54px;margin:0;border-radius:15px}
.phx .ph-s header svg{width:27px;height:27px}
.ph-s header b{display:block;font-size:20px;line-height:1.3}
.ph-s header small,.ph-c small{display:block;font-size:14px;line-height:1.45;color:var(--mut)}
.ph-c{display:block;width:100%;margin-bottom:10px;padding:14px 18px 15px!important;border-radius:18px;background:var(--fill)!important;text-align:left}
.ph-c.on{background:var(--blue)!important;color:#fff!important}.ph-c.on small{color:#fff!important}
.ph-c b{display:block;font-size:17px}
.ph-r{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
.ph-r button,.ph-b{min-height:44px;padding:8px 18px!important;border-radius:99px;background:var(--fill)!important;font-weight:600}.ph-m .ph-b{background:var(--card)!important}
.ph-r .go,.phx .ph-b.go{background:var(--blue)!important;color:#fff!important}
.ph-s textarea{display:block;width:100%;height:min(46vh,380px);padding:14px 16px;border:1px solid var(--line);border-radius:16px;background:transparent;font-size:16px;line-height:1.6;resize:none}
.ph-n{display:flex;gap:8px;margin-top:4px}
.ph-n input{flex:1;min-width:0;min-height:46px;padding:8px 16px;border:1px solid var(--line);border-radius:99px;background:transparent;font-size:16px}
.ph-e{margin:0 0 16px;padding:12px 16px;border-radius:16px;background:#fde8eb;color:#8c1428;font-size:14.5px}
.ph-e button{margin-top:8px;min-height:40px;padding:6px 16px!important;border-radius:99px;background:#8c1428!important;color:#fff!important;font-weight:600}
.ph-l{padding:70px 20px;text-align:center;font-size:16px}
.ph-l i{display:inline-block;width:11px;height:11px;margin:0 4px 16px;border-radius:50%;background:var(--ink);animation:phl 1.2s infinite}
.ph-l i:nth-child(2){animation-delay:.18s}.ph-l i:nth-child(3){animation-delay:.36s}
@keyframes phl{0%,60%,100%{opacity:.25}30%{opacity:1}}
.ph-t{min-height:1.5em;margin-top:4px;font-size:14px;color:var(--mut);font-variant-numeric:tabular-nums}
@media (prefers-reduced-motion:reduce){.ph-l i{animation:none}}
.ph-v{margin:0 -8px}
.ph-z{display:flex;justify-content:center;margin-top:18px}
.ph-k{margin:20px 4px 0;font-size:14px;color:var(--mut);text-align:center}
.ph-btn{width:36px;height:40px;border:0;border-radius:12px;background:transparent;color:var(--lumiverse-text-dim,var(--lumiverse-text-muted,#999));cursor:pointer;padding:0;display:grid;place-items:center}
.ph-btn:hover{color:var(--lumiverse-text,#eee);background:var(--lumiverse-fill,rgba(128,128,128,.14))}
.ph-btn svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
@media (min-width:601px){.phx{padding:calc(26px + var(--app-interactive-safe-top,0px)) 26px 26px}.phx>*{--app-interactive-safe-top:0px}}
@media (max-width:600px){.phx{padding:0}.ph-w{width:100%;height:100%;border-radius:0}.ph-t{padding-top:calc(8px + var(--app-interactive-safe-top,env(safe-area-inset-top,0px)))}}
@media (max-width:350px){.ph-g{gap:18px 2px}}
/* 채팅 글씨 크기를 따라간다. 입력칸은 진짜 크기를 16px로 두고 보이는 크기만 줄인다(아이폰 확대 방지). */
.ph-m{zoom:var(--php,1)}
.phx .ph-v{zoom:1}
.ph-t h2{font-size:calc(18px*var(--php,1))}
.ph-s>div{font-size:calc(16px*var(--php,1))}
.ph-s header b{font-size:calc(20px*var(--php,1))}
.ph-s header small,.ph-c small{font-size:calc(14px*var(--php,1))}
.ph-c b{font-size:calc(17px*var(--php,1))}
.ph-s .ph-e{font-size:calc(14.5px*var(--php,1))}
.ph-fit{position:relative;display:block;height:min(46vh,380px)}
.ph-n .ph-fit{flex:1;min-width:0;height:46px}
.phx .ph-fit>textarea,.phx .ph-fit>input{position:absolute;left:0;top:0;width:calc(100%/var(--php,1));height:calc(100%/var(--php,1));min-height:0;max-width:none;font-size:16px!important;transform:scale(var(--php,1));transform-origin:0 0}
`;
// ===== 폰 화면 그리기: 채팅 속 화면과 폰 훔쳐보기가 같이 쓴다 =====
const VIEW_CSS = `
.vw{color:var(--gt);font-size:16px;line-height:1.45;word-break:keep-all;overflow-wrap:anywhere;text-align:left}
.vw *{box-sizing:border-box;margin:0}
.vw .k{display:block;margin-top:2px;font-size:14px;line-height:1.5;font-weight:400;color:var(--gm)}
.vw svg{flex:none;width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.vw .hd{margin:22px 2px 10px;font-size:19px;line-height:1.35;font-weight:700}
.vw .hd:first-child{margin-top:0}
.tr{display:none;margin-top:3px;font-size:14px;line-height:1.45;opacity:.72;white-space:pre-line}
.ko .tr,.on>.tr{display:block}
.fx{--ink:#0d0d0f;--sub:#6b6b73;--bg:#fff;--soft:#f1f1f4;--line:#e6e6ea;--hot:var(--lumiverse-primary,#4b6bff);--onhot:#fff;display:flow-root;color:var(--ink);background:var(--bg);font-size:16px;line-height:1.42}
@supports (color:oklch(from red l c h)){.fx{--onhot:oklch(from var(--lumiverse-primary,#4b6bff) clamp(0,(.7 - l)*1000,1) 0 0)}}
.dark .fx,.fx.night{--ink:#f6f6f8;--sub:#a0a0a9;--bg:#000;--soft:#232327;--line:#2a2a2f}
.fx button{font:inherit;color:inherit;border:0;background:none;padding:0;cursor:pointer;text-align:inherit}
.fx button:focus-visible{outline:2px solid var(--hot);outline-offset:2px}
.f-st{display:flex;align-items:center;justify-content:space-between;height:46px;padding:4px 24px 0 28px;font-size:15px;font-weight:600}
.f-st>span{flex:1;display:flex;align-items:center;gap:5px}
.f-st>span:last-child{justify-content:flex-end}
.f-st i{flex:none;width:84px;height:24px;border-radius:99px;background:#000}
.dark .f-st i,.night .f-st i{background:#17171a}
.vw .f-st svg{width:18px;height:18px}
.f-bt{position:relative;width:25px;height:12px;margin-right:3px;border:1.5px solid currentColor;border-radius:4px}
.f-bt::before{content:"";position:absolute;left:1.5px;top:1.5px;bottom:1.5px;width:calc((100% - 3px)*var(--p));border-radius:1.5px;background:currentColor}
.f-bt::after{content:"";position:absolute;right:-4px;top:3px;width:2px;height:4px;border-radius:0 2px 2px 0;background:currentColor}
.f-tr{display:block;margin:4px auto 0;min-height:32px;padding:3px 13px!important;border-radius:99px;background:var(--soft)!important;color:var(--sub)!important;font-size:13px!important}
/* 단톡방 */
.f-top{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:10px;padding:6px 16px 11px 10px;border-bottom:1px solid var(--line)}
.f-top>div:nth-child(2){display:flex;align-items:center;gap:10px;min-width:0}
.f-top b{display:block;font-size:16.5px;line-height:1.3;font-weight:700;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.f-top small{font-size:12.5px;color:var(--sub)}
.f-top>span{display:flex;gap:17px}
.vw .f-top>span svg{width:23px;height:23px}
.f-pile{position:relative;flex:none;width:42px;height:42px}
.f-pile .av{position:absolute;width:29px;height:29px;border:2px solid var(--bg);box-sizing:content-box;font-size:12px}
.f-pile .av:nth-child(1){right:-2px;top:-2px}.f-pile .av:nth-child(2){left:-2px;bottom:-2px}
.av{flex:none;display:grid;place-items:center;width:32px;height:32px;border-radius:50%;overflow:hidden;background:var(--h,#8a8a95);color:#111;font-size:13px;font-weight:700}
.av img{width:100%;height:100%;object-fit:cover;display:block}
.f-log{display:flex;flex-direction:column;padding:14px 12px 18px}
.f-day{align-self:center;margin:0 0 8px;font-size:12.5px;color:var(--sub)}
.f-m{display:grid;grid-template-columns:32px minmax(0,1fr);gap:0 8px;margin-top:2px;padding-right:44px;align-items:end}
.f-m.st{margin-top:13px}
.f-m .who{grid-column:2;margin:0 0 3px 13px;font-size:12.5px;font-weight:600;color:var(--c)}
.f-m .av{grid-column:1}
.f-m .bx{grid-column:2;position:relative;justify-self:start;max-width:100%}
.f-m .bb{display:block;padding:8px 13px 9px!important;border-radius:20px;background:var(--soft)!important}
.f-m:not(.st) .bb{border-top-left-radius:7px}.f-m:not(.en) .bb{border-bottom-left-radius:7px}
.f-m.me{display:flex;justify-content:flex-end;padding:0 0 0 56px}
.f-m.me .bb{border-radius:20px;background:var(--hot)!important;color:var(--onhot)}
.f-m.me:not(.st) .bb{border-top-right-radius:7px}.f-m.me:not(.en) .bb{border-bottom-right-radius:7px}
.f-m .re{position:absolute;right:-9px;bottom:-13px;padding:2px 7px;border:2px solid var(--bg);border-radius:99px;background:var(--soft);font-size:13px;line-height:1.3;white-space:nowrap}
.f-m.me .re{right:auto;left:-9px}
.f-m.rx{margin-bottom:15px}
.f-nt{align-self:center;max-width:88%;margin:14px 0 4px;text-align:center;font-size:13px;color:var(--sub)}
.f-ty{display:flex;align-items:center;gap:5px;padding:13px 15px;border-radius:20px;background:var(--soft);width:max-content}
.f-ty i{width:7px;height:7px;border-radius:50%;background:var(--sub);animation:fty 1.2s infinite}
.f-ty i:nth-child(2){animation-delay:.2s}.f-ty i:nth-child(3){animation-delay:.4s}
@keyframes fty{0%,60%,100%{opacity:.3}30%{opacity:1}}
@media (prefers-reduced-motion:reduce){.f-ty i{animation:none}}
.f-sn{display:flex!important;align-items:center;gap:12px;min-width:200px;padding:13px 18px 13px 15px!important;border:1.5px solid var(--line)!important;border-radius:20px}
.f-sn>i{flex:none;width:22px;height:22px;border-radius:7px;background:var(--h,var(--hot))}
.f-sn b{display:block;font-size:15.5px;font-weight:700}
.f-sn small{font-size:13px;color:var(--sub)}
.f-op{position:relative;display:block;width:232px;max-width:100%;border-radius:20px;overflow:hidden}
.f-op .sc{aspect-ratio:4/5}
.f-op p{position:absolute;left:0;right:0;bottom:0;padding:44px 14px 14px;background:linear-gradient(transparent,rgba(0,0,0,.78));color:#fff;font-size:14.5px;line-height:1.4}
.f-op .tr{opacity:.9}
.sc{position:relative;display:block;width:100%;overflow:hidden;background:var(--pic)}
.sc img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 18%}
.f-in{display:flex;align-items:center;gap:11px;padding:9px 14px 12px;border-top:1px solid var(--line)}
.f-in>span:nth-child(2){flex:1;display:flex;align-items:center;justify-content:space-between;min-height:40px;padding:0 13px 0 16px;border-radius:99px;background:var(--soft);color:var(--sub)}
.f-in>span:first-child{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:var(--soft)}
.vw .f-in svg{width:22px;height:22px}
.f-hm{width:128px;height:5px;margin:4px auto 9px;border-radius:9px;background:var(--ink)}
/* AI 앱 */
.a-top{display:grid;grid-template-columns:40px minmax(0,1fr) 40px;align-items:center;padding:4px 14px 10px}
.a-top>div{text-align:center}
.a-top b{display:inline-flex;align-items:center;gap:4px;font-size:17px;font-weight:650}
.vw .a-top b svg{width:14px;height:14px;opacity:.55}
.a-top small{display:block;font-size:12.5px;color:var(--sub)}
.a-top .av{justify-self:end;background:var(--mk);color:var(--mt)}
.a-log{display:flex;flex-direction:column;gap:20px;padding:14px 18px 22px}
.a-tt{align-self:center;text-align:center;font-size:13px;color:var(--sub)}
.a-q{align-self:flex-end;max-width:84%;padding:10px 16px 11px!important;border-radius:22px;background:var(--uq)!important;color:var(--ut)!important}
.a-a{display:block;width:100%}
.a-a p{margin:0}
.a-a p+p{margin-top:9px}
.a-a .li{display:grid;grid-template-columns:22px minmax(0,1fr);gap:4px}
.a-a .li b{font-weight:600}
.a-bar{display:flex;gap:18px;margin-top:12px;color:var(--sub)}
.vw .a-bar svg{width:17px;height:17px;stroke-width:1.8}
.a-in{margin:0 12px 6px;padding:13px 14px 11px 17px;border:1px solid var(--line);border-radius:26px;background:var(--box)}
.a-in p{color:var(--sub)}
.a-in div{display:flex;align-items:center;justify-content:space-between;margin-top:12px}
.vw .a-in svg{width:22px;height:22px}
.a-in span{display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:var(--mk);color:var(--mt)}
.vw .a-in span svg{width:18px;height:18px;stroke-width:2.4}
.a-no{padding:0 18px 8px;text-align:center;font-size:12px;color:var(--sub)}
.fx.gpt{--uq:#f0f0f2;--ut:#0d0d0f;--mk:#0d0d0f;--mt:#fff;--box:#fff}
.dark .fx.gpt{--soft:#323236;--bg:#1c1c1e;--uq:#323236;--ut:#fff;--mk:#fff;--mt:#0d0d0f;--box:#2b2b2f}
.fx.cla{--soft:#efe9e0;--bg:#fbf9f6;--line:#e6e0d8;--uq:#efe9e0;--ut:#1c1815;--mk:#b85c38;--mt:#fff;--box:#fff}
.dark .fx.cla{--soft:#393531;--bg:#252321;--line:#3b3733;--uq:#393531;--ut:#fff;--box:#312e2b}
.fx.gem{--uq:#dfe9ff;--ut:#0f1b33;--mk:#2f66e8;--mt:#fff;--box:#f3f6fc}
.dark .fx.gem{--bg:#121317;--uq:#28395e;--ut:#fff;--box:#1e2027}
.fx.etc{--uq:var(--soft);--ut:var(--ink);--mk:var(--ink);--mt:var(--bg);--box:var(--bg)}
/* 사진첩 */
.g-hd{display:flex;align-items:baseline;justify-content:space-between;padding:10px 18px 2px}
.g-hd b{font-size:30px;line-height:1.2;font-weight:750;letter-spacing:-.01em}
.g-hd span{font-size:14px;color:var(--sub)}
.g-h{padding:22px 18px 10px;font-size:20px;font-weight:700}
.g-al{display:flex;gap:12px;padding:0 18px 4px;overflow-x:auto;scrollbar-width:none}
.g-al>div{flex:none;width:148px}
.g-al .sc{aspect-ratio:1;border-radius:14px}
.g-al b{display:block;margin-top:8px;font-size:15px;line-height:1.3;font-weight:600}
.g-al small{display:block;font-size:13px;color:var(--sub)}
.g-al p{margin-top:3px;font-size:13.5px;line-height:1.45;color:var(--sub)}
.sc.lk{display:grid;place-items:center;background:var(--soft);color:var(--sub)}
.vw .sc.lk svg{width:34px;height:34px}
.g-re{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px 3px}
.g-re .sc{aspect-ratio:1}
.g-re p{padding:7px 12px 0;font-size:14px;line-height:1.45}
.g-re>div:nth-child(odd) p{padding-left:18px}
.g-fa{margin:0 18px 20px}
.g-fa .sc{aspect-ratio:5/4;border-radius:18px}
.g-fa p{margin-top:10px;font-size:14px;line-height:1.5;color:var(--sub)}
.g-fa div.cp{margin-top:9px;font-size:17px;line-height:1.45;font-weight:500}
.vw .g-hs{display:inline-flex;vertical-align:-4px;margin-right:6px}
.vw .g-hs svg{fill:#ff3b57;stroke:#ff3b57}
/* 비공개 창 */
.fx.night{--bg:#141416;--soft:#2a2a2f;--line:#35353b}
.p-ad{display:flex;align-items:center;justify-content:center;gap:8px;margin:6px 14px 8px;min-height:44px;border-radius:14px;background:var(--soft);font-size:15px}
.vw .p-ad svg{width:16px;height:16px;color:var(--sub)}
.p-hd{padding:6px 18px 12px;text-align:center;font-size:13.5px;color:var(--sub)}
.p-ls{display:flex;flex-direction:column;gap:12px;padding:0 14px 20px}
.p-tb{border-radius:16px;overflow:hidden;background:#fff;color:#0d0d0f}
.p-tb header{display:flex;align-items:center;gap:8px;min-height:36px;padding:4px 14px;background:#e7e7ec;font-size:13.5px;font-weight:600}
.p-tb header i{flex:none;display:grid;place-items:center;width:20px;height:20px;border-radius:6px;background:var(--t);color:#fff;font-style:normal;font-size:12px;font-weight:700}
.p-tb header span{flex:1}
.vw .p-tb header svg{width:14px;height:14px;color:#5e5e66}
.p-tb>div{padding:13px 16px 14px}
.p-tb b{display:block;font-size:17px;line-height:1.38;font-weight:650}
.p-tb .k{color:#5e5e66}
.p-tb>p{padding:10px 16px 12px;border-top:1px solid #e7e7ec;font-size:14px;line-height:1.5;color:#3a3a40}
.v-no{padding:15px 17px 17px;border-radius:5px 18px 18px 18px;background:color-mix(in srgb,var(--s) 34%,var(--base))}
.v-no:nth-child(4n+1){--s:#ffc531}.v-no:nth-child(4n+2){--s:#ff7fae}.v-no:nth-child(4n+3){--s:#4cc79a}.v-no:nth-child(4n){--s:#6aa8ff}
.v-no+.v-no{margin-top:12px}
.v-no>b{display:block;font-size:18px;line-height:1.35;font-weight:700}
.v-no p{margin-top:9px}
.v-no .k{color:var(--gt)}
.v-mi p{position:relative;width:fit-content;max-width:94%;padding:12px 16px 14px;border-radius:24px;background:var(--go);font-size:15px;line-height:1.5}
.v-mi p:nth-child(even){margin-left:auto;background:var(--gp)}
.v-mi p+p{margin-top:24px}
.v-mi p::before,.v-mi p::after{content:"";position:absolute;border-radius:50%;background:var(--go)}
.v-mi p::before{left:26px;bottom:-11px;width:15px;height:15px}
.v-mi p::after{left:16px;bottom:-19px;width:8px;height:8px}
.v-mi p:nth-child(even)::before,.v-mi p:nth-child(even)::after{left:auto;background:var(--gp)}
.v-mi p:nth-child(even)::before{right:26px}.v-mi p:nth-child(even)::after{right:16px}
.v-mi p:last-child{margin-bottom:12px}
.v-mi .k{color:var(--gt);font-size:13.5px}
.v-dr p+p{margin-top:17px}
.v-dr p{font-size:17px;line-height:1.75;white-space:pre-line}
.k-dream{--gt:#fff;--gm:#efe3ff;--gl:#8a63b5;--gb:radial-gradient(circle at 3% 46%,#fff 0 1.2px,transparent 1.9px),radial-gradient(circle at 94% 5%,#fff 0 1.6px,transparent 2.3px),radial-gradient(circle at 91% 21%,#ffe9b8 0 1.3px,transparent 2px),radial-gradient(circle at 86% 13%,#fff 0 1px,transparent 1.7px),radial-gradient(circle at 95% 52%,#fff 0 1.1px,transparent 1.8px),linear-gradient(170deg,#262158 0%,#5c3a8f 55%,#9c4574 100%);--gh:transparent;--go:rgba(255,255,255,.16)}
`;
const EMOJI = /^(\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic}|\p{Emoji_Modifier})*)\s*/u;
const KIND = { ai: ["AI chats", "ai"], photos: ["Photos", "photos"], private: ["Private tabs", "mask"], notes: ["Notes", "notes"], pay: ["Card history", "pay"], mind: ["Inner thoughts", "mind"], dream: ["Daydream", "dream"] };
const HAN = /[가-힣ㄱ-ㅎㅏ-ㅣ]/;
const REF = /\s*@\s*([가-힣A-Za-z]{1,12})\s*[:：]\s*([가-힣A-Za-z0-9]{1,12})\s*/;
const takeRef = (o, k) => { const m = REF.exec(o[k] || ""); if (m) { o.pic ||= `${m[1]}:${m[2]}`; o[k] = o[k].replace(REF, " ").trim(); } return o; };
const bits = (line) => line.split(/\s*\|\|\s*/).map((v) => v.trim().replace(/^["“”]([^"“”]*)["“”]$/, "$1").trim());
// ===== 결제 내역 =====
const MON = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"], TAX = 0.07;
const money = (v) => { const m = /^[-+]?\s*(?:US)?\$?\s*(\d[\d,]*(?:\.\d+)?)\s*(?:USD|달러)?$/i.exec(String(v || "").trim()); return m ? parseFloat(m[1].replace(/,/g, "")) : null; };
const usd = (n) => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
function payDate(day, time) {
  const m = /([A-Za-z]{3})[a-z]*\.?\s+(\d{1,2})/.exec(day), k = /(\d{1,2})\s*월\s*(\d{1,2})/.exec(day), mon = m ? MON.indexOf(m[1].toLowerCase()) + 1 : k ? +k[1] : 0, d = m ? +m[2] : k ? +k[2] : 0;
  const h = /(\d{1,2})\s*[:시]\s*(\d{0,2})/.exec(time), pm = /pm|오후/i.test(time), am = /am|오전/i.test(time), hour = h ? (pm || am ? (+h[1] % 12) + (pm ? 12 : 0) : +h[1] % 24) : 12;
  return { mon, d, hour, min: hour * 60 + (h ? +h[2] || 0 : 0) };
}
export function parsePay(lines) {
  const out = []; let now = null;
  for (const line of lines) {
    if (!line) continue;
    if (/^@/.test(line)) {
      const [left, ko = ""] = bits(line.replace(/^@\s*/, "")), f = left.split(/\s*[|｜]\s*/); if (f.length < 3) { now = null; continue; }
      const tags = f.length > 3 ? f[2] : "", name = f.slice(f.length > 3 ? 3 : 2).join(" ").trim(), p = /\b(sent|got|received|asked|refused|declined)\b\s*\$?\s*(\d[\d,]*(?:\.\d+)?)/i.exec(tags); if (!name) { now = null; continue; }
      now = { day: f[0].trim(), t: f[1].trim(), ...payDate(f[0], f[1]), name, ko, hide: /hidden|숨/i.test(tags), off: /cancel|취소/i.test(tags), fold: /fold/i.test(tags), icon: tags.split(",")[0].trim().toLowerCase(), items: [], talk: [], tip: 0, note: null };
      if (p) { now.pay = { sent: "out", got: "in", received: "in", asked: "ask", refused: "no", declined: "no" }[p[1].toLowerCase()]; now.amt = parseFloat(p[2].replace(/,/g, "")); now.who = name; }
      out.push(now); continue;
    }
    if (!now) continue;
    const tip = /^TIP\s*[:：|]?\s*(.+)$/i.exec(line), note = /^NOTE\s*[:：|]?\s+(.+)$/i.exec(line), say = /^([^:：|]{1,40})[:：]\s*(.+)$/.exec(line);
    if (now.pay) { if (say) now.talk.push({ who: say[1].replace(/^[-•]\s*/, "").trim(), ...twoLang(say[2]) }); continue; }
    if (tip) { now.tip = money(tip[1]) || 0; continue; }
    if (note) { now.note = twoLang(note[1]); continue; }
    const m = /^(?:[-•*]\s*)?([^|｜]{1,24}?)\s*[|｜](?![|｜])\s*(.+)$/.exec(line); if (!m || !/^[-•*]|\|\|/.test(line)) continue;
    const n = money(m[1]); now.items.push({ n: n ?? 0, flag: n === null ? m[1].trim().toUpperCase().slice(0, 12) : "", ...twoLang(m[2]) });
  }
  const good = out.filter((x) => (x.pay ? x.amt > 0 : x.items.length)), wrap = good.some((x) => x.mon === 12) && good.some((x) => x.mon === 1);
  for (const x of good) { const sub = x.items.reduce((a, i) => a + i.n, 0), tax = Math.round(sub * TAX * 100) / 100; Object.assign(x, x.pay ? { total: x.amt } : { sub, tax, total: sub + tax + x.tip }, { key: ((wrap && x.mon < 7 ? x.mon + 12 : x.mon) * 40 + x.d) * 1440 + x.min }); }
  return good.every((x) => x.mon && x.d) ? good.sort((a, b) => b.key - a.key) : good;
}
export function parseView(kind, raw) {
  const lines = String(raw || "").replace(/<\/?[a-z][^>\n]{0,200}>/gi, "").split(/\r?\n/).map((x) => x.trim().replace(/\*\*/g, "")).filter((x) => !/^`{3}|^[-=_*]{2,}$/.test(x));
  const out = [], head = (x) => /^#{1,5}\s*(.+)$/.exec(x)?.[1], bare = (x) => x.replace(/^(?:[-•▪*]|\d+[.)])\s+/, "");
  if (kind === "dream") {
    let gap = true;
    for (const x of lines) { if (!x) { gap = true; continue; } const t = head(x) || bare(x); if (gap || !out.length) out.push(t); else out[out.length - 1] += `\n${t}`; gap = false; }
    return out;
  }
  if (kind === "pay") return parsePay(lines);
  let now = null, zone = "";
  for (const full of lines) {
    if (!full) continue;
    const h = head(full), x = bare(full);
    if (kind === "mind") {
      const t = h || x, only = /^[(（]([\s\S]*)[)）]$/.exec(t), last = out[out.length - 1];
      if (only && HAN.test(only[1]) && last && !last.ko) { last.ko = only[1].trim(); continue; }
      const v = twoLang(t.replace(/^>\s*/, "")); if (v.text) out.push(v);
    } else if (kind === "ai") {
      if (h) {
        const [left, ko = ""] = h.split(/\s*\|\|\s*/), f = left.split(/\s*[|｜]\s*/).map((v) => v.trim());
        now = { app: f[0], user: f.length > 2 ? f[1] : "", title: f.length > 2 ? f.slice(2).join(" ") : f[1] || "", ko, rows: [] }; out.push(now); continue;
      }
      const m = /^(Q|A|질문|대답|답)\s*[:：]\s*([\s\S]+)$/i.exec(x);
      if (!now) { if (!m) continue; now = { app: "AI", user: "", title: "", ko: "", rows: [] }; out.push(now); }
      const v = twoLang(m ? m[2] : full), last = now.rows[now.rows.length - 1];
      if (m) now.rows.push({ me: /^(?:Q|질문)$/i.test(m[1]), ...v });
      else if (last) { if (v.text) last.text += `\n${v.text}`; if (v.ko) last.ko += `${last.ko ? "\n" : ""}${v.ko}`; }
    } else if (kind === "notes") {
      if (h) { const v = twoLang(h); now = { ...v, rows: [] }; out.push(now); continue; }
      if (!now) { now = { text: "", ko: "", rows: [] }; out.push(now); }
      now.rows.push(twoLang(x));
    } else if (kind === "private") {
      const last = out[out.length - 1], note = /^(?:[↳└➥]\s*|[(（])/.test(x);
      if (note && last && !last.note) { last.note = x.replace(/^[↳└➥]\s*/, "").replace(/^[(（]|[)）]$/g, ""); continue; }
      const m = /^(?:tab\s*\d+\s*[|｜:.]?\s*)?\[([^\]]{1,40})\]\s*([\s\S]+)$/i.exec(h || x);
      if (!m && !/\|\|/.test(x)) continue;
      const [text, ko = "", ...rest] = bits(m ? m[2] : x), one = ko ? { text, ko } : twoLang(text);
      if (one.text) out.push({ site: m ? m[1].trim() : "Search", ...one, note: rest.join(" ").replace(/^[(（]([\s\S]*)[)）]$/, "$1") });
    } else if (kind === "photos") {
      if (h) { zone = /recent|최근/i.test(h) ? "recent" : /favou?r|즐겨|아끼|최애/i.test(h) ? "favorite" : "albums"; continue; }
      const t = x.replace(/^\[([^\]]*)\]$/, "$1");
      if (zone === "recent") { const e = EMOJI.exec(t); out.push({ zone, icon: e?.[1] || "", text: t.slice(e?.[0].length || 0).replace(/\s*\|\|\s*/g, " / ") }); }
      else if (zone === "favorite") {
        const c = /^(?:caption|캡션)\s*[:：]\s*([\s\S]+)$/i.exec(t), fav = out.find((y) => y.zone === "favorite");
        if (c || (fav && !fav.cap && /\|\|/.test(t))) { const v = twoLang(c ? c[1] : t), f = fav || { zone, text: "" }; f.cap = v.text; f.ko = v.ko; if (!fav) out.push(f); }
        else if (fav) fav.text += ` ${t}`; else { const e = EMOJI.exec(t); out.push({ zone, icon: e?.[1] || "", text: t.slice(e?.[0].length || 0) }); }
      } else {
        const f = t.split(/\s*[|｜]+\s*/), e = EMOJI.exec(f[0]), locked = /lock|잠/i.test(f[1] || "") || e?.[1].startsWith("🔒");
        out.push({ zone: "albums", icon: locked ? "" : e?.[1] || "", name: f[0].slice(e?.[0].length || 0).replace(/^\[|\]$/g, ""), count: locked ? "Locked" : f[1] || "", text: f.slice(2).join(" "), locked });
      }
    }
  }
  if (kind === "photos") for (const x of out) { takeRef(x, "text"); takeRef(x, "name"); takeRef(x, "cap"); takeRef(x, "ko"); }
  return kind === "ai" || kind === "notes" ? out.filter((x) => x.rows.length) : out;
}
// 그림이 없는 사진은 초점이 나간 진짜 사진처럼 빛 번짐으로 채운다
const LIGHT = [
  [/party|파티|bar\b|바에서|맥주|beer|술|club|클럽|night|밤|불빛|거실/i, "#1a1210", ["#ffb45c", "#ff7a3c", "#ffd98a", "#d9482b", "#ffcf6b"]],
  [/pool|수영|sea|바다|ocean|물/i, "#0b4a66", ["#5fd6ea", "#1c8fb8", "#c9f6ff", "#2aa6c9", "#e8fbff"]],
  [/field|잔디|운동장|game|경기|stadium|훈련|gasser/i, "#16391f", ["#5cae4a", "#e9f5d0", "#2f7a35", "#b9dc7c", "#ffffff"]],
  [/screenshot|캡처|메시지|문자|기사|영수증|document|page/i, "#e9e9ee", ["#ffffff", "#d5d5de", "#f6f6fa", "#c4c4d0", "#ffffff"]],
  [/coffee|커피|food|음식|와인|wine|breakfast|식탁/i, "#3a2417", ["#c98a52", "#f1cfa0", "#7d4a2b", "#e6a765", "#5a3320"]],
];
const REST = [["#2b2233", ["#e08aa8", "#7f5fb8", "#f2c1b0", "#4b3a78", "#ffd9c2"]], ["#1d2a3a", ["#8fb4d9", "#e9c9a0", "#46688c", "#f5e3c6", "#2e4a68"]], ["#33241f", ["#e9a37d", "#8c4a3a", "#f7d3b2", "#b76a4f", "#5c3329"]]];
function scene(text, i) {
  const h = parseInt(hash(`${text}${i}`), 36), hit = LIGHT.find((x) => x[0].test(text)), [base, cs] = hit ? [hit[1], hit[2]] : REST[h % REST.length];
  const n = (k, m) => (Math.floor(h / (k * 7 + 3)) % m);
  return [...cs.map((c, k) => `radial-gradient(circle at ${8 + n(k + 1, 84)}% ${8 + n(k + 5, 84)}%,${c} 0,color-mix(in srgb,${c} 45%,transparent) ${8 + n(k + 9, 9)}%,transparent ${20 + n(k + 13, 22)}%)`), base].join(",");
}
const TINT = ["#ff9a62", "#4fd39a", "#a78bff", "#ff83b4", "#5cc3f5", "#f5ca3f"];
function drawView(kind, raw, el, opt = {}) {
  const list = parseView(kind, raw), box = el("div", "vw"), pic = opt.pic || (() => "");
  if (!list.length) return null;
  const put = (n, text, ko) => { n.append(document.createTextNode(text)); if (ko) n.append(el("span", "k", ko)); return n; };
  const ic = (name) => { const s = el("span"); s.innerHTML = ICON[name]; return s.firstElementChild; };
  if (kind === "ai") for (const c of list) box.append(aiScreen(c, el, ic, opt));
  if (kind === "photos") box.append(photoScreen(list, el, ic, opt));
  if (kind === "private") box.append(privateScreen(list, el, ic, opt));
  if (kind === "pay") box.append(payScreen(list, el, ic, opt));
  if (kind === "notes") for (const n of list) { const c = el("article", "v-no"); if (n.text) c.append(put(el("b"), n.text, n.ko)); for (const r of n.rows) c.append(put(el("p"), r.text, r.ko)); box.append(c); }
  if (kind === "mind") { box.classList.add("v-mi"); for (const m of list) box.append(put(el("p"), m.text, m.ko)); }
  if (kind === "dream") { box.classList.add("v-dr"); for (const d of list) box.append(el("p", "", d)); }
  return box;
}
function picture(cls, ref, text, i, el, opt) {
  const f = el("span", `sc ${cls || ""}`.trim()), src = ref && opt.pic ? opt.pic(ref) : "";
  f.style.setProperty("--pic", scene(text, i));
  if (src) { const img = el("img"); img.alt = text; img.loading = "lazy"; img.addEventListener("error", () => { if (/^https/.test(src) && !img.dataset.r) { img.dataset.r = "1"; img.src = `/api/v1/images/remote?url=${encodeURIComponent(src)}`; } else img.remove(); }); img.src = src; f.append(img); }
  return f;
}
function face(who, el, opt) { const a = el("span", "av"), src = opt.face ? opt.face(who) : ""; a.setAttribute("aria-hidden", "true"); if (src) { const i = el("img"); i.alt = ""; i.src = src; a.append(i); } else a.textContent = (who || "?")[0].toUpperCase(); return a; }
function statusBar(el, opt) {
  if (opt.plain) return null;
  const s = el("div", "f-st"), l = el("span", "", h24(opt.time)), r = el("span"), b = el("span", "f-bt"), n = Math.max(5, Math.min(100, parseInt(opt.battery, 10) || 64)) / 100;
  s.setAttribute("aria-hidden", "true"); r.innerHTML = ICON.bars + ICON.wifi; b.style.setProperty("--p", n); r.append(b); s.append(l, el("i"), r); return s;
}
function koButton(el, opt) { const b = el("button", "f-tr", opt.ko ? "한국어 숨기기" : "한국어 보기"); b.type = "button"; b.addEventListener("click", () => opt.onKo?.()); return b; }
const flip = (b) => { b.type = "button"; b.addEventListener("click", () => b.classList.toggle("on")); return b; };
function aiScreen(c, el, ic, opt) {
  const app = /gpt/i.test(c.app) ? "gpt" : /claude|클로드/i.test(c.app) ? "cla" : /gemini|제미/i.test(c.app) ? "gem" : "etc", s = el("section", `fx ${app}`), top = el("div", "a-top"), mid = el("div"), log = el("div", "a-log");
  const m = /^(.*?)\s*[(（]([^)）]*)[)）]\s*$/.exec(c.app), name = m ? m[1] : c.app, plan = m ? m[2] : "", b = el("b", "", name); b.append(ic("down"));
  mid.append(b, el("small", "", [plan, c.user].filter(Boolean).join(", "))); const av = el("span", "av", (c.user || opt.owner || "?")[0].toUpperCase()); av.setAttribute("aria-hidden", "true"); top.append(ic("menu"), mid, av);
  const st = statusBar(el, opt); if (st) s.append(st); s.append(top);
  if (c.title) { const t = el("div", "a-tt", c.title); if (c.ko) t.append(el("div", "tr", c.ko)); log.append(t); }
  if (list2(c)) log.append(koButton(el, opt));
  for (const r of c.rows) {
    if (r.me) { const q = flip(el("button", "a-q", r.text)); if (r.ko) q.append(el("span", "tr", r.ko)); log.append(q); continue; }
    const wrap = el("div"), a = flip(el("button", "a-a"));
    for (const x of r.text.split("\n")) { const li = /^(\d+)[.)]\s*(.+)$/.exec(x), p = el("p", li ? "li" : "", li ? undefined : x); if (li) p.append(el("b", "", `${li[1]}.`), el("span", "", li[2])); a.append(p); }
    if (r.ko) a.append(el("span", "tr", r.ko));
    const bar = el("div", "a-bar"); bar.setAttribute("aria-hidden", "true"); bar.append(ic("copy"), ic("good"), ic("bad"), ic("redo")); wrap.append(a, bar); log.append(wrap);
  }
  s.append(log);
  if (!opt.plain) { const box = el("div", "a-in"), row = el("div"), go = el("span"); box.setAttribute("aria-hidden", "true"); go.append(ic("up")); row.append(ic("plus"), go); box.append(el("p", "", "Ask anything"), row); s.append(box, el("div", "a-no", "AI can make mistakes."), el("div", "f-hm")); }
  return s;
}
const list2 = (c) => c.rows.some((r) => r.ko);
function photoScreen(list, el, ic, opt) {
  const s = el("section", "fx"), of = (z) => list.filter((x) => x.zone === z), st = statusBar(el, opt), hd = el("div", "g-hd"), sum = of("albums").reduce((n, x) => n + (parseInt(String(x.count).replace(/\D/g, ""), 10) || 0), 0);
  if (st) s.append(st); hd.append(el("b", "", "Photos")); if (sum) hd.append(el("span", "", `${sum.toLocaleString("en-US")} items`)); s.append(hd);
  const sec = (t) => s.append(el("div", "g-h", t));
  if (of("recent").length) { sec("Recents"); const g = el("div", "g-re"); of("recent").forEach((r, i) => { const c = el("div"); c.append(picture("", r.pic, r.text, i, el, opt), el("p", "", r.text)); g.append(c); }); s.append(g); }
  if (of("albums").length) { sec("Albums"); const g = el("div", "g-al"); of("albums").forEach((a, i) => { const c = el("div"); let v; if (a.locked) { v = el("span", "sc lk"); v.append(ic("lock")); } else v = picture("", a.pic, `${a.name} ${a.text}`, i + 7, el, opt); c.append(v, el("b", "", a.name)); if (a.count) c.append(el("small", "", a.count)); if (a.text) c.append(el("p", "", a.text)); g.append(c); }); s.append(g); }
  for (const f of of("favorite")) { const h = el("div", "g-h", "Favorite"), hs = el("span", "g-hs"); hs.append(ic("heart")); h.prepend(hs); s.append(h); const c = el("div", "g-fa"); c.append(picture("", f.pic, f.text, 3, el, opt)); if (f.cap) { const d = el("div", "cp", f.cap); if (f.ko) d.append(el("span", "k", f.ko)); c.append(d); } if (f.text) c.append(el("p", "", f.text)); s.append(c); }
  if (st) s.append(el("div", "f-hm")); return s;
}
const FAV = ["#e2492f", "#2f6fe0", "#1f9d63", "#b0338f", "#d17a00", "#5a49d6"];
function privateScreen(list, el, ic, opt) {
  const s = el("section", "fx night"), st = statusBar(el, opt), ad = el("div", "p-ad"), ls = el("div", "p-ls");
  if (st) s.append(st); ad.append(ic("mask"), el("span", "", "Private")); s.append(ad, el("div", "p-hd", `${list.length} private tabs`));
  for (const t of list) {
    const c = el("article", "p-tb"), h = el("header"), i = el("i", "", t.site.replace(/^r\//, "")[0].toUpperCase()), d = el("div"), b = el("b", "", t.text); i.setAttribute("aria-hidden", "true");
    c.style.setProperty("--t", FAV[parseInt(hash(t.site.toLowerCase()).slice(-3), 36) % FAV.length]); h.append(i, el("span", "", t.site), ic(/video|tube|영상/i.test(t.site) ? "play" : "x")); d.append(b); if (t.ko) d.append(el("span", "k", t.ko)); c.append(h, d); if (t.note) c.append(el("p", "", t.note)); ls.append(c);
  }
  s.append(ls); if (st) s.append(el("div", "f-hm")); return s;
}
const payIcon = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${PAY_ICON[Object.keys(PAY_ICON).find((x) => k.startsWith(x))] || PAY_ICON.bag}"/></svg>`, peeked = new Set();
function payScreen(list, el, ic, opt) {
  const s = el("section", "fx y"), st = statusBar(el, opt), hd = el("header", "y-h"), row1 = el("div"), who = HAN.test(opt.ownerKo || "") ? opt.ownerKo : (opt.owner || "").split(" ")[0], spent = (x) => (x.off || (x.pay && x.pay !== "out") ? 0 : x.total), sum = (l) => l.reduce((a, x) => a + spent(x), 0), all = sum(list), night = sum(list.filter((x) => x.hour < 5));
  const from = list.reduce((a, x) => (a && a.key <= x.key ? a : x), null), day = (x) => (x.mon && x.d ? `${x.mon}월 ${x.d}일` : x.day), kb = el("button", "y-ko", "한국어"), av = face(opt.owner, el, opt), say = el("p", "y-say", `${day(from)}부터 쓴 돈`);
  kb.type = "button"; kb.setAttribute("aria-pressed", String(!!opt.ko)); kb.addEventListener("click", () => opt.onKo?.()); row1.append(av, el("b", "", who ? `${who}의 카드` : "카드 내역"), kb);
  if (night > 0) say.append(", 그중 새벽에 ", el("b", "", usd(night))); if (st) hd.append(st); hd.append(row1, el("p", "y-sum", usd(all)), say); s.append(hd);
  const body = el("div", "y-b"), row = (x) => {
    const b = el("button", "y-r"), i = el("i"), d = el("span"), e = el("em", x.pay === "in" ? "in" : "", `${x.pay === "in" ? "+" : ""}${usd(x.total)}`), sm = el("small"), tag = { ask: "못 받음", no: "거절함" }[x.pay] || (x.off ? "취소함" : "");
    b.type = "button"; if (x.pay) i.append(face(x.name, el, opt)); else i.innerHTML = payIcon(x.icon); sm.append(h24(x.t)); if (x.ko) sm.append(el("span", "ko1", `, ${x.ko}`)); d.append(el("b", "", x.name), sm); if (tag) { e.className = "no"; e.append(el("small", "", tag)); }
    b.append(i, d, e); b.addEventListener("click", () => openSlip(x, el, opt, b)); return b;
  };
  let last = ""; for (const x of list.filter((v) => !v.hide)) { if (day(x) !== last) { last = day(x); body.append(el("h3", "", last)); } body.append(row(x)); }
  const secret = list.filter((x) => x.hide), key = `${opt.id}|${hash(JSON.stringify(secret.map((x) => x.name)))}`; if (secret.length) {
    const box = el("div"), open = () => { peeked.add(key); box.replaceChildren(...secret.map(row)); }; body.append(el("h3", "", "숨긴 내역"), box);
    if (peeked.has(key)) open(); else { const b = el("button", "y-r"), i = el("i"), d = el("span"); b.type = "button"; i.innerHTML = payIcon("lock"); d.append(el("b", "", "본인만 볼 수 있어요"), el("small", "", `${secret.length}건, 눌러서 몰래 보기`)); b.append(i, d); b.addEventListener("click", () => { open(); box.querySelector("button")?.focus({ preventScroll: true }); }); box.append(b); }
  }
  s.append(body); if (st) s.append(el("div", "f-hm")); return s;
}
// 영수증은 화면 맨 위에 따로 띄운다. 채팅 속에서도 폰 창에서도 똑같이 보인다
let slip = null;
export const closeSlip = () => { if (!slip) return; const { host, key, from } = slip; slip = null; window.removeEventListener("keydown", key, true); host.remove(); if (from?.isConnected) from.focus({ preventScroll: true }); };
function slipPaper(x, el, ko) {
  const a = el("article", `pp${x.fold ? " fold" : ""}`), dl = (...rows) => { const d = el("dl"); for (const [k, v] of rows) { const r = el("div"); r.append(el("dt", "", k), el("dd", "", v)); d.append(r); } return d; }, ul = el("ul"), tot = el("p", "tot"), n2 = (n) => n.toFixed(2);
  a.append(el("h2", "", x.name)); if (ko && x.ko) a.append(el("p", "mid", x.ko)); a.append(dl([x.day, h24(x.t)]));
  for (const i of x.items) { const l = el("li", i.flag ? (/VOID|DENI|EDIT|REMOV|CANCEL|RETURN/.test(i.flag) ? "tag cut" : "tag") : ""), d = el("span"); d.append(el("b", "", i.text)); if (ko && i.ko) d.append(el("small", "", i.ko)); l.append(d, el("em", "", i.flag || n2(i.n))); ul.append(l); }
  tot.append(el("span", "", "TOTAL"), el("span", "", usd(x.total))); a.append(ul, dl(["Subtotal", n2(x.sub)], ["Tax 7%", n2(x.tax)], ...(x.tip ? [["Tip", n2(x.tip)]] : [])), tot, dl(["Card", x.off ? "CANCELLED" : "APPROVED"]));
  if (x.note?.text) { const p = el("p", "note", x.note.text); if (ko && x.note.ko) p.append(el("small", "", x.note.ko)); a.append(p); }
  let s = parseInt(hash(x.name + x.t), 36) >>> 0, at = 0, r = ""; while (at < 196) { s = (Math.imul(s, 1103515245) + 12345) >>> 0; const w = 1 + ((s >>> 16) % 3); r += `<rect x="${at}" width="${w}" height="38"/>`; at += w + 1 + ((s >>> 20) % 3); }
  a.insertAdjacentHTML("beforeend", `<svg viewBox="0 0 200 38" preserveAspectRatio="none" aria-hidden="true">${r}</svg>`); if (x.off) a.append(el("strong", "", "VOID")); return a;
}
function slipTalk(x, el, opt) {
  const a = el("article", "tk"), top = el("div", "top"), ul = el("ul"), me = (opt.owner || "").trim().split(/\s+/)[0].toLowerCase(), how = { out: "보냈어요", in: "받았어요", ask: "달라고 했지만 못 받았어요", no: "달라는 걸 거절했어요" }[x.pay];
  top.append(face(x.name, el, opt), el("h2", "", x.name), el("p", x.pay, usd(x.total)), el("small", "", how));
  x.talk.forEach((t, i) => { const l = el("li", t.who.trim().split(/\s+/)[0].toLowerCase() === me ? "me" : "", t.text); if (opt.ko && t.ko) l.append(el("small", "", t.ko)); l.style.animationDelay = `${0.2 + i * 0.35}s`; ul.append(l); }); a.append(top, ul); return a;
}
function openSlip(x, el, opt, from) {
  closeSlip(); const host = el("div"), sh = host.attachShadow({ mode: "open" }), w = el("div", `w${document.documentElement.getAttribute("data-theme-mode") === "dark" ? " dark" : ""}`), roll = el("div", "roll"), foot = el("div", `slot${x.pay ? " flat" : ""}`), b = el("button", "", "닫기");
  host.setAttribute("data-ph-slip", ""); host.style.cssText = "position:fixed;inset:0;z-index:10050"; w.setAttribute("role", "dialog"); w.setAttribute("aria-modal", "true"); w.setAttribute("aria-label", x.pay ? `${x.name}, 주고받은 돈` : `${x.name} 영수증`);
  b.type = "button"; b.addEventListener("click", closeSlip); roll.append(x.pay ? slipTalk(x, el, opt) : slipPaper(x, el, opt.ko)); foot.append(b); w.append(roll, foot); w.addEventListener("click", (e) => { if (e.target === roll || e.target === w) closeSlip(); });
  sh.append(el("style", "", SLIP_CSS), w); const key = (e) => { if (e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); closeSlip(); } else if (e.key === "Tab") { e.preventDefault(); b.focus(); } }; window.addEventListener("keydown", key, true);
  slip = { host, key, from }; document.body.append(host); b.focus({ preventScroll: true });
}
function groupScreen(room, el, opt) {
  const ic = (name) => { const s = el("span"); s.innerHTML = ICON[name]; return s.firstElementChild; };
  const s = el("section", "fx"), st = statusBar(el, opt), top = el("div", "f-top"), mid = el("div"), pile = el("span", "f-pile"), t = el("div"), log = el("div", "f-log"), first = (n) => n.trim().split(/\s+/)[0].toLowerCase();
  const people = [...new Set(room.items.filter((x) => x.who).map((x) => x.who))], owner = first(room.owner || ""), others = people.filter((n) => first(n) !== owner), color = (n) => people.indexOf(n) % 6;
  const av = (n) => { const a = face(n, el, opt); a.style.setProperty("--h", TINT[Math.max(0, color(n))]); return a; };
  if (st) s.append(st); pile.append(...(others.length ? others : people).slice(0, 2).map(av)); t.append(el("b", "", room.name || "Group chat"), el("small", "", [people.length ? `${people.length} people` : "", room.owner ? `${room.owner}’s phone` : ""].filter(Boolean).join(", ")));
  const act = el("span"); act.setAttribute("aria-hidden", "true"); act.append(ic("call"), ic("cam")); mid.append(pile, t); top.append(ic("back"), mid, act); s.append(top);
  log.append(el("div", "f-day", opt.time ? `Today ${h24(opt.time)}` : "Today")); if (room.items.some((x) => x.ko || x.photoKo)) { const k = koButton(el, opt); k.style.marginBottom = "6px"; log.append(k); }
  room.items.forEach((x, i) => {
    const typing = x.note && /^(.+?)\s+is typing/i.exec(x.text), who = typing ? people.find((n) => first(n) === first(typing[1])) || typing[1] : x.who, side = (y) => (y && !y.note ? y.who : "");
    if (x.note && !typing) { const n = el("div", "f-nt", x.text); if (x.ko) n.append(el("div", "tr", x.ko)); log.append(n); return; }
    const me = !!owner && first(who) === owner, starts = typing || side(room.items[i - 1]) !== who, ends = typing || side(room.items[i + 1]) !== who, row = el("div", `f-m${me ? " me" : ""}${starts ? " st" : ""}${ends ? " en" : ""}${x.re ? " rx" : ""}`), bx = el("div", "bx");
    row.style.setProperty("--c", `var(--g${Math.max(0, color(who))})`); bx.style.setProperty("--h", TINT[Math.max(0, color(who))]);
    if (typing) { const d = el("div", "f-ty"); d.setAttribute("aria-label", x.text); d.append(el("i"), el("i"), el("i")); bx.append(d); }
    if (x.photo) {
      const id = `${opt.id || ""}:${i}`, open = () => { const o = el("button", "f-op"); o.type = "button"; const p = el("p", "", x.photo); if (x.photoKo) p.append(el("span", "tr", x.photoKo)); o.append(picture("", x.pic, x.photo, i, el, opt), p); o.addEventListener("click", () => { opt.seen?.delete(id); o.replaceWith(shut()); }); return o; };
      const shut = () => { const o = el("button", "f-sn"), w = el("span"); o.type = "button"; w.append(el("b", "", "New photo"), el("small", "", "Tap to view")); o.append(el("i"), w); o.addEventListener("click", () => { opt.seen?.add(id); o.replaceWith(open()); }); return o; };
      bx.append(opt.seen?.has(id) ? open() : shut());
    }
    if (x.text && !typing) { const b = flip(el("button", "bb", x.text)); if (x.ko) b.append(el("span", "tr", x.ko)); if (x.photo) b.style.marginTop = "3px"; bx.append(b); }
    if (x.re) bx.append(el("span", "re", x.re));
    if (!me) { if (starts) row.append(el("div", "who", who)); if (ends) row.append(av(who)); }
    row.append(bx); log.append(row);
  });
  s.append(log);
  if (!opt.plain) { const bar = el("div", "f-in"), a = el("span"), f = el("span", "", "Message"); bar.setAttribute("aria-hidden", "true"); a.append(ic("camera")); f.append(ic("mic")); bar.append(a, f, ic("plus")); s.append(bar, el("div", "f-hm")); }
  return s;
}

// 답장 속 <group-chat> 표시를 단톡방 화면으로 그린다. 저장된 글은 그대로 두고 보이는 모양만 바꾼다.
export function twoLang(line) {
  const strip = (v) => v.trim().replace(/^["“”]([^"“”]*)["“”]$/, "$1").trim();
  const at = line.indexOf("||");
  if (at >= 0) return { text: strip(line.slice(0, at)), ko: strip(line.slice(at + 2).replace(/^\|+/, "")) };
  const m = /^([\s\S]*?\S)\s*[(（]([^()（）]*[가-힣ㄱ-ㅎㅏ-ㅣ][^()（）]*)[)）]$/.exec(line.trim());
  return m ? { text: strip(m[1]), ko: strip(m[2]) } : { text: strip(line), ko: "" };
}
export function parseGroup(raw) {
  const out = [], bare = (v) => v.replace(/^[(（\[*_]+|[)）\]*_]+$/g, "").trim();
  for (let line of String(raw || "").replace(/<\/?[a-z][^>\n]{0,200}>/gi, "").split(/\r?\n/)) {
    line = line.trim().replace(/^(?:&lt;|[<>\-•])\s*/, "").replace(/^\*\*([^*\n]{1,24}?)(:?)\*\*/, "$1$2");
    if (!line || /^`{3}|^[-=_*\s]+$/.test(line)) continue;
    const last = out[out.length - 1], only = /^[(（]([^()（）]*[가-힣ㄱ-ㅎㅏ-ㅣ][^()（）]*)[)）]$/.exec(line);
    if (only && last && !last.ko && !/입력 중|캡처|저장|읽음/.test(only[1])) { last.ko = only[1].trim(); continue; }
    const m = /^([^\s:：()（）\[\]"“\d][^:：()（）\[\]"“]{0,23}?)\s*[:：]\s*([\s\S]+)$/.exec(line);
    if (!m) { const v = twoLang(line); out.push({ note: true, text: bare(v.text), ko: bare(v.ko) }); continue; }
    const seg = m[2].split("||"), tail = seg.length > 2 ? seg.pop().trim() : "", v = twoLang(seg.join("||")), re = /^[\p{Extended_Pictographic}\p{Emoji_Modifier}\uFE0F\u200D\s]{1,16}$/u.test(tail) ? tail.replace(/\s+/g, "") : "";
    const one = takeRef(takeRef(v, "text"), "ko"), pic = /^\[\s*(?:📷|📸)?\s*(?:photo|snap|video|pic(?:ture)?|사진)\s*[:：\-–]?\s*([^\]]*)\]\s*([\s\S]*)$/i.exec(one.text), pko = /^\[\s*(?:사진|영상|스냅)\s*[:：\-–]?\s*([^\]]*)\]\s*([\s\S]*)$/.exec(one.ko);
    out.push({ who: m[1].trim(), ...(re ? { re } : {}), ...(pic ? { photo: pic[1].trim() || "Photo", photoKo: pko ? pko[1].trim() : one.ko, ...(one.pic ? { pic: one.pic } : {}), text: pic[2].trim(), ko: pko ? pko[2].trim() : "" } : { text: one.text, ko: one.ko }) });
  }
  return out.filter((x) => x.text || x.photo).slice(0, 80);
}
const hash = (t) => { let h = 0x811c9dc5; for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 0x01000193) >>> 0; return h.toString(36); };
const GROUP_CSS = `:host{zoom:var(--phk,1);display:block!important;aspect-ratio:auto!important;margin:20px 0!important}
*{box-sizing:border-box;margin:0}
.p{max-width:430px;margin:0 auto;overflow:hidden;border:1px solid var(--gl);border-radius:28px;background:var(--gb);color:var(--gt);font:16px/1.4 -apple-system,BlinkMacSystemFont,"SF Pro Text",Pretendard,system-ui,sans-serif;word-break:keep-all;overflow-wrap:anywhere;text-align:left;text-indent:0;letter-spacing:0;white-space:normal}
.p.dev{max-width:402px;border:6px solid #0a0a0b;border-radius:48px;background:none;outline:1px solid #7c7c86;outline-offset:-1px}
.p.dev+.p.dev{margin-top:20px}
.h{display:flex;align-items:center;gap:12px;padding:14px 18px 13px;background:var(--gh)}
.h b{display:block;font-size:18px;font-weight:700;line-height:1.35;color:var(--gt)}
.h span{font-size:13px;color:var(--gt)}
.ic{flex:none;display:grid;place-items:center;width:42px;height:42px;border-radius:50%;overflow:hidden;background:var(--gb);color:var(--gt)}
.ic img{width:100%;height:100%;object-fit:cover}
.k-dream .ic{background:var(--go)}
.ic svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.t{min-width:0}
.in{padding:16px 14px 18px}
.k-dream .in{padding:12px 22px 28px}`;
const PAY_ICON = { food: "M5 11h14l-1.500 8.500h-11zM8 11l1-6M12 11V4M16 11l-1-6", drink: "M7 4h10l-1 16H8zM7.500 10h9", clothes: "M8 4L3 7.500l2 3.500 2-1v10h10V10l2 1 2-3.500L16 4c-1 2-7 2-8 0z", flower: "M12 13v8M12 17c-3 0-4-2-4-3M12 9a2.500 2.500 0 1 0 0-.01M12 6.500V4M9.500 9H7M14.500 9H17M10.200 10.800l-1.700 1.700M13.800 10.800l1.700 1.700M10.200 7.200L8.500 5.500M13.800 7.200l1.700-1.700",
  car: "M4 16v-3l2-5h12l2 5v3zM4 13h16M7 16v2M17 16v2", home: "M4 11l8-7 8 7v9H4zM10 20v-6h4v6", paper: "M4 20l1-4L16 5l3 3L8 19z", music: "M9 18V6l10-2v12M9 18a2.500 2.500 0 1 1-5 0 2.500 2.500 0 0 1 5 0zM19 16a2.500 2.500 0 1 1-5 0 2.500 2.500 0 0 1 5 0z", film: "M4 7h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4zM14 7v10", pet: "M12 12c-3 0-5 3-5 5 0 3 3 2 5 2s5 1 5-2c0-2-2-5-5-5zM6 11v.01M9.500 7v.01M14.500 7v.01M18 11v.01", health: "M12 6v12M6 12h12M4 4h16v16H4z", phone: "M8 3h8v18H8zM11 18h2", lock: "M6 11h12v9H6zM9 11V8a3 3 0 0 1 6 0v3", bag: "M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2" };
// 색은 지금 테마의 강조색을 쓴다. 밝은 색이면 흰 글씨가 읽히게 조금 눌러 준다
const THEME = `--band:var(--lumiverse-primary,#4b6bff);--tone:var(--lumiverse-primary,#4b6bff)`;
const PAY_CSS = `
.y{${THEME}}
@supports (color:oklch(from red min(l,.5) c h)){.y{--band:oklch(from var(--lumiverse-primary,#4b6bff) min(l,.5) c h / 1);--tone:var(--band)}.dark .y{--band:oklch(from var(--lumiverse-primary,#4b6bff) min(l,.44) c h / 1);--tone:oklch(from var(--lumiverse-primary,#4b6bff) max(l,.74) c h / 1)}}
.y .y-h{padding:0 0 20px;background:var(--band);color:#fff}
.y .y-h .f-st i{background:rgba(0,0,0,.82)}
.y .y-h>div:not(.f-st){display:flex;align-items:center;gap:10px;padding:10px 12px 0 20px}
.y .y-h .av{width:34px;height:34px}
.y .y-h div>b{flex:1;min-width:0;font-size:16px;font-weight:600}
.y .y-ko{display:flex;align-items:center;gap:8px;min-height:44px;padding:0 8px!important;font-size:14px!important}
.y .y-ko::after{content:"";width:36px;height:22px;border-radius:11px;background:radial-gradient(circle at 11px 11px,#fff 8px,transparent 8.500px) rgba(255,255,255,.3)}
.y .y-ko[aria-pressed=true]::after{background:radial-gradient(circle at 25px 11px,var(--band) 8px,transparent 8.500px) #fff}
.y .y-h button:focus-visible{outline-color:#fff}
.y .y-sum{padding:4px 20px 0;font-size:40px;font-weight:700;line-height:1.15;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.y .y-say{padding:4px 20px 0;font-size:14px;color:rgba(255,255,255,.9)}
.y .y-b{padding:6px 10px 14px}
.y h3{padding:14px 10px 3px;font-size:13px;font-weight:600;color:var(--sub)}
.y .y-r{display:flex;align-items:center;gap:12px;width:100%;min-height:62px;padding:8px 10px!important;border-radius:16px}
.y .y-r:active{background:var(--soft)}
@media(hover:hover){.y .y-r:hover{background:var(--soft)}}
.y .y-r>i{flex:none;display:grid;place-items:center;width:42px;height:42px;overflow:hidden;border-radius:50%;background:var(--soft);color:var(--tone);font-style:normal}
.y .y-r>i svg{width:21px;height:21px;stroke-width:1.700}
.y .y-r>i .av{width:42px;height:42px}
.y .y-r>span{flex:1;min-width:0}
.y .y-r b,.y .y-r>span small{display:block;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.y .y-r b{font-size:15px;font-weight:600}
.y .y-r small{font-size:13px;color:var(--sub)}
.y .ko1{display:none}.ko .y .ko1{display:inline}
.y .y-r em{flex:none;font-style:normal;font-size:15px;font-weight:600;text-align:right;font-variant-numeric:tabular-nums}
.y .y-r em.in{color:var(--tone)}
.y .y-r em.no{color:var(--sub)}
.y .y-r em small{display:block;font-weight:500;color:#c62033}
.dark .y .y-r em small{color:#ff8590}`;
const SLIP_CSS = `*{box-sizing:border-box;min-width:0;margin:0;padding:0}
.w{${THEME};--card:#fff;--ink:#14171f;--sub:#646a78;--soft:#f0f2f7;position:absolute;inset:0;display:grid;grid-template-rows:minmax(0,1fr) auto;background:rgba(10,11,16,.8);color:var(--ink);font:15px/1.5 -apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo",Pretendard,"Segoe UI","Malgun Gothic",sans-serif;word-break:keep-all;overflow-wrap:anywhere;text-align:left}
.w.dark{--card:#1a1b20;--ink:#f3f4f7;--sub:#a2a6b1;--soft:#2a2c34}
@supports (color:oklch(from red min(l,.5) c h)){.w{--band:oklch(from var(--lumiverse-primary,#4b6bff) min(l,.5) c h / 1);--tone:var(--band)}.w.dark{--band:oklch(from var(--lumiverse-primary,#4b6bff) min(l,.44) c h / 1);--tone:oklch(from var(--lumiverse-primary,#4b6bff) max(l,.74) c h / 1)}}
.roll{display:flex;flex-direction:column;overflow-y:auto;overscroll-behavior:contain;padding-top:calc(28px + var(--app-interactive-safe-top,env(safe-area-inset-top,0px)));scrollbar-width:none}
.roll::-webkit-scrollbar{display:none}
.slot{padding:14px 20px calc(16px + env(safe-area-inset-bottom,0px));background:#23252b;box-shadow:inset 0 5px 0 #0c0d10,inset 0 6px 0 #3a3d46}
.slot.flat{background:none;box-shadow:none}
.slot button{display:block;width:min(340px,100%);height:48px;margin:0 auto;border:0;border-radius:24px;background:#3b3e48;color:#fff;font:inherit;font-weight:600;cursor:pointer}
.slot button:focus-visible{outline:2px solid #fff;outline-offset:2px}
.pp{position:relative;flex:none;width:min(320px,calc(100% - 44px));margin:auto auto 0;padding:34px 22px 30px;color:#26272b;font:13.500px/1.5 ui-monospace,"SF Mono",SFMono-Regular,Menlo,Consolas,"Apple SD Gothic Neo","Malgun Gothic",monospace;background:linear-gradient(90deg,rgba(40,44,60,.10),transparent 7%,transparent 92%,rgba(40,44,60,.13)),linear-gradient(#f7f7f5,#eeeeec);clip-path:polygon(${Array.from({ length: 41 }, (_, i) => `${i * 2.5}% ${i % 2 ? "0" : "6px"}`).join(",")},100% 100%,0 100%);animation:print 1.500s steps(20) both}
@keyframes print{from{transform:translateY(102%)}to{transform:none}}
.pp h2{font-size:18px;font-weight:700;line-height:1.25;text-align:center}
.pp .mid{font-size:13px;text-align:center;color:#5d5f66}
.pp dl{margin-top:12px;font-size:13px}
.pp dl div{display:flex;justify-content:space-between;gap:12px}
.pp dd{text-align:right}
.pp ul{margin-top:12px;padding:12px 0;border:dashed #8b8d94;border-width:1.500px 0;list-style:none}
.pp li{display:flex;justify-content:space-between;gap:14px}
.pp li+li{margin-top:9px}
.pp li b{display:block;font-weight:600}
.pp small{display:block;font-size:13px;color:#5d5f66}
.pp li em{flex:none;font-style:normal}
.pp .tag em{align-self:start;padding:0 5px;background:#26272b;color:#f5f5f3;font-size:13px}
.pp .cut b{text-decoration:line-through;text-decoration-thickness:1.500px}
.pp .tot{display:flex;justify-content:space-between;margin-top:12px;font-size:22px;font-weight:700;line-height:1.3}
.pp .note{margin-top:16px;padding-top:14px;border-top:1.500px dashed #8b8d94;text-align:center}
.pp svg{display:block;width:100%;height:46px;margin-top:18px;fill:#26272b}
.pp strong{position:absolute;left:50%;top:44%;padding:2px 16px;border:4px solid currentColor;border-radius:6px;color:#c62033;font-size:44px;line-height:1.3;white-space:nowrap;letter-spacing:.08em;opacity:.78;transform:translate(-50%,-50%) rotate(-14deg);mix-blend-mode:multiply;animation:stamp .22s 1.550s ease-in both}
@keyframes stamp{from{opacity:0;transform:translate(-50%,-50%) rotate(-14deg) scale(1.9)}}
.fold::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(transparent 32.800%,rgba(30,34,50,.15) 33.300%,transparent 36%,transparent 66%,rgba(30,34,50,.15) 66.500%,transparent 69%)}
.tk{flex:none;width:min(380px,calc(100% - 32px));margin:auto;padding:28px 20px;border-radius:28px;background:var(--card)}
.tk .top{display:grid;justify-items:center}
.tk .av{display:grid;place-items:center;width:72px;height:72px;overflow:hidden;border-radius:50%;background:var(--soft);color:var(--tone);font-size:26px;font-weight:700}
.tk .av img{display:block;width:100%;height:100%;object-fit:cover}
.tk h2{margin-top:12px;font-size:16px;font-weight:600;text-align:center}
.tk p{font-size:36px;font-weight:700;line-height:1.25;letter-spacing:-.02em}
.tk p.in{color:var(--tone)}
.tk p.ask,.tk p.no{color:var(--sub);text-decoration:line-through;text-decoration-thickness:2px}
.tk small{font-size:13px;color:var(--sub)}
.tk ul{display:grid;gap:6px;margin-top:22px;list-style:none}
.tk li{justify-self:start;max-width:84%;padding:9px 14px;border-radius:18px 18px 18px 5px;background:var(--soft);animation:pop .22s ease-out both}
.tk li small{display:block}
.tk li.me{justify-self:end;border-radius:18px 18px 5px 18px;background:var(--band);color:#fff}
.tk li.me small{color:rgba(255,255,255,.88)}
@keyframes pop{from{opacity:0;transform:translateY(8px)}}
@media(min-width:700px){.w{place-content:stretch}.slot{width:420px;margin:0 auto;border-radius:16px 16px 0 0}}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}`;
// 화면 하나를 만든다. 채팅 속과 몰래 보기 창이 같이 쓴다.
function buildRoom(room, el, opt, dark) {
    const out = [el("style", "", GROUP_CSS + VIEW_CSS + PAY_CSS)], dev = (node) => { const p = el("div", `p dev${dark ? " dark" : ""}${opt.ko ? " ko" : ""}`), w = node.classList.contains("vw") ? node : el("div", "vw"); if (w !== node) w.append(node); p.append(w); return p; };
    if (!room.kind) out.push(dev(groupScreen(room, el, opt)));
    else if (/^(?:ai|photos|private|pay)$/.test(room.kind)) { const v = drawView(room.kind, room.raw, el, opt); for (const n of [...(v?.children || [])]) out.push(dev(n)); }
    else {
      const [label, icon] = KIND[room.kind], p = el("div", `p k-${room.kind}`), h = el("div", "h"), t = el("span", "t"), pc = el("span", "ic"), src = opt.face(room.owner), body = el("div", "in"), v = drawView(room.kind, room.raw, el, opt);
      if (src) { const i = el("img"); i.alt = ""; i.src = src; pc.append(i); } else pc.innerHTML = ICON[icon];
      pc.setAttribute("aria-hidden", "true"); t.append(el("b", "", room.name || label), el("span", "", [room.name ? label : "", room.owner].filter(Boolean).join(", "))); h.append(pc, t); if (v) body.append(v); p.append(h, body); out.push(p);
    }
    for (const p of out.slice(1)) { p.setAttribute("role", "group"); p.setAttribute("aria-label", room.name || `${KIND[room.kind]?.[0] || "Group chat"} ${room.owner}`.trim()); }
  return out;
}
export function makeRoom(tag, attrs, content) {
  const kind = tag === "peek-view" ? String(attrs.kind || "").toLowerCase() : "", at = (k) => (attrs[k] || "").trim(), known = Object.hasOwn(KIND, kind);
  return { kind, raw: content, owner: at("owner"), name: at("name") || at("title"), time: at("time").slice(0, 12), battery: at("battery"), items: tag === "peek-view" ? (known ? parseView(kind, content) : []) : parseGroup(content) };
}
export function roomsOf(text) {
  const out = [];
  for (const m of String(text || "").matchAll(/<(group-chat|peek-view)\b([^>]*)>([\s\S]*?)<\/\1>/gi)) { const attrs = {}; for (const x of m[2].matchAll(/([a-z]+)\s*=\s*"([^"]*)"/gi)) attrs[x[1].toLowerCase()] = x[2]; const r = makeRoom(m[1].toLowerCase(), attrs, m[3]); if (r.items.length) out.push(r); }
  return out;
}
// 정규식에 있는 캐릭터 그림을 필요한 것만 받아 온다
function setupArt(ctx) {
  const store = new Map(), asked = new Set(), subs = new Set();
  return {
    get(chatId, ref) { return store.get(`${chatId}|${ref}`) || ""; },
    want(chatId, refs) {
      const keys = [...new Set(refs)].filter((r) => r && !asked.has(`${chatId}|${r}`)); if (!chatId || !keys.length) return;
      for (const k of keys) asked.add(`${chatId}|${k}`);
      let characterId = ""; try { const c = ctx.getActiveChat(); if (c.chatId === chatId) characterId = c.characterId || ""; } catch { /* 없어도 된다 */ }
      ctx.sendToBackend({ type: "ph_art", chatId, characterId, keys });
    },
    on(fn) { subs.add(fn); return () => subs.delete(fn); },
    message(m) { if (m?.type !== "ph_art") return false; for (const [k, v] of Object.entries(m.map || {})) store.set(`${m.chatId}|${k}`, v); if (Object.keys(m.map || {}).length) for (const f of subs) f(m.chatId); return true; },
  };
}
function setupChat(ctx, el, art, onKo) {
  if (!((ctx.host?.capabilities?.["message-tag-display-slot-v1"] ?? 0) >= 1) || !ctx.messages?.registerTagInterceptor) return { ok: false, message: () => false, setKo() {}, dispose() {} };
  const rooms = new Map(), faces = {}, asked = new Set(), seen = new Set(); let ko = false;
  const learn = (p) => {
    if (p.isUser) return null;
    const key = `ph-${hash(p.fullMatch)}`;
    if (!rooms.has(key)) {
      rooms.set(key, makeRoom(p.tagName, p.attrs, p.content));
      if (rooms.size > 300) rooms.delete(rooms.keys().next().value);
    }
    return rooms.get(key).items.length ? { key, aspectRatio: 10 } : null;
  };
  const first = (n) => n.trim().split(/\s+/)[0].toLowerCase(), koOf = (chatId, who) => { const en = faces[chatId]?.en || {}; return Object.keys(en).find((k) => first(en[k]) === first(who)) || Object.keys(en).find((k) => en[k].toLowerCase().startsWith(first(who)) && first(who).length > 2) || who; };
  function paint(slot) {
    const key = slot.getAttribute("data-spindle-tag-display-key"), room = rooms.get(key), chatId = slot.getAttribute("data-spindle-tag-chat");
    if (!room) return;
    const root = slot.shadowRoot || slot.attachShadow({ mode: "open" }), dark = document.documentElement.getAttribute("data-theme-mode") === "dark";
    const opt = { id: key, seen, ko, owner: room.owner, ownerKo: koOf(chatId, room.owner), time: room.time, battery: room.battery, pic: (r) => art.get(chatId, r), face: (w) => art.get(chatId, `${koOf(chatId, w)}:프로필`), onKo: () => { ko = !ko; ctx.sendToBackend({ type: "ph_ko", chatId, on: ko }); repaint(); onKo?.(ko); } };
    const out = buildRoom(room, el, opt, dark);
    root.replaceChildren(...out);
    if (chatId && !asked.has(chatId)) { asked.add(chatId); ctx.sendToBackend({ type: "ph_faces", chatId }); }
    art.want(chatId, [...room.items.map((x) => x.pic), ...(faces[chatId] ? [...new Set([room.owner, ...room.items.map((x) => x.who)])].filter(Boolean).map((w) => `${koOf(chatId, w)}:프로필`) : [])]);
  }
  const slots = () => { const q = '[data-spindle-tag-display-key^="ph-"]', out = [...document.querySelectorAll(q)]; for (const i of document.querySelectorAll("[data-lumiverse-html-island]")) if (i.shadowRoot) out.push(...i.shadowRoot.querySelectorAll(q)); return out; };
  const repaint = (chatId) => { for (const s of slots()) if (!chatId || s.getAttribute("data-spindle-tag-chat") === chatId) paint(s); };
  let frame = 0;
  const look = () => { if (!frame) frame = requestAnimationFrame(() => { frame = 0; if (rooms.size) for (const s of slots()) if (!s.shadowRoot?.firstChild) paint(s); }); };
  const mo = new MutationObserver(look), mode = new MutationObserver(() => repaint()), offArt = art.on(repaint);
  const offs = ["group-chat", "peek-view"].map((tagName) => ctx.messages.registerTagInterceptor({ tagName, displaySlot: learn }, (p) => { learn(p); look(); }));
  mo.observe(document.body, { childList: true, subtree: true });
  mode.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme-mode"] });
  return {
    ok: true,
    setKo(v) { ko = v; repaint(); },
    message(m) {
      if (m?.type !== "ph_faces") return false;
      faces[m.chatId] = { en: m.en || {} }; ko = m.prefs?.ko === true;
      repaint(m.chatId); return true;
    },
    dispose() { for (const off of offs) off(); offArt(); mo.disconnect(); mode.disconnect(); cancelAnimationFrame(frame); rooms.clear(); },
  };
}

const ICON = {
  g_group: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.500 4h9A2.500 2.500 0 0 1 16 6.500v4a2.500 2.500 0 0 1-2.500 2.500H9l-3.500 3v-3h-1A2.500 2.500 0 0 1 2 10.500v-4A2.500 2.500 0 0 1 4.500 4z"/><path d="M18.500 9.200A2.500 2.500 0 0 1 22 11.500v4a2.500 2.500 0 0 1-2.500 2.500h-.500v2.700L15.500 18H12a2.500 2.500 0 0 1-2.300-1.600"/></svg>',
  g_gpt: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.500 4h13A2.500 2.500 0 0 1 21 6.500v8a2.500 2.500 0 0 1-2.500 2.500H12l-5 4v-4H5.500A2.500 2.500 0 0 1 3 14.500v-8A2.500 2.500 0 0 1 5.500 4z"/><path d="M9.700 8.800a2.400 2.400 0 1 1 3.500 2.200c-.8.400-1.200.8-1.200 1.500M12 14.400h.01"/></svg>',
  g_cla: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 10h12v5.500a4.500 4.500 0 0 1-4.500 4.500h-3A4.500 4.500 0 0 1 5 15.500zM17 11.500h1.500a2.500 2.500 0 0 1 0 5H17"/><path d="M8.500 7c-1-1.200 1-2.200 0-3.500M13 7c-1-1.200 1-2.200 0-3.500"/></svg>',
  g_gem: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 17.500c0-1.700-3-3.200-3-7a6 6 0 0 1 12 0c0 3.800-3 5.300-3 7zM9.500 20.500h5M12 17.500v-5M10 10.500l2 2 2-2"/></svg>',
  g_photos: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3.500h10.500A2.500 2.500 0 0 1 21 6v10.500"/><rect x="3" y="7" width="14.500" height="14" rx="2.500"/><path d="M3.500 18l4-4 3 2.700 2.500-2.200 4 3.500"/><circle cx="7.500" cy="11" r="1.200"/></svg>',
  g_private: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 10.500V8a4 4 0 0 1 8 0v2.500"/><rect x="4.500" y="10.500" width="15" height="10" rx="3"/><circle cx="12" cy="14.800" r="1.300"/><path d="M12 16.100v1.500"/></svg>',
  g_notes: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.500 4H7a2.500 2.500 0 0 0-2.500 2.500v11A2.500 2.500 0 0 0 7 20h9a2.500 2.500 0 0 0 2.500-2.500V13M8.500 9H11M8.500 13h2.500"/><path d="M13.500 12.800l.500-2.600 5.600-5.600a1.500 1.500 0 0 1 2.100 2.100l-5.600 5.600z"/></svg>',
  g_pay: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.500h12v17l-2-1.500-2 1.500-2-1.500-2 1.500-2-1.500-2 1.500zM9.500 8.500h5M9.500 12h5"/></svg>',
  pay: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.500h12v17l-2-1.500-2 1.500-2-1.500-2 1.500-2-1.500-2 1.500zM9.500 8.500h5M9.500 12h5"/></svg>',
  g_mind: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20S3.500 15 3.500 9.300A4.500 4.500 0 0 1 12 7.200a4.500 4.500 0 0 1 8.500 2.100C20.500 15 12 20 12 20z"/><path d="M7 11.800h2.500l1.300-2.300 2 4.200 1.200-1.900h3"/></svg>',
  g_dream: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.500 14.500A8 8 0 1 1 10 4.500a6.300 6.300 0 0 0 9.500 10z"/><path d="M17 3.500l.7 1.800 1.800.7-1.800.7L17 8.500l-.7-1.800-1.800-.7 1.800-.7z"/></svg>',

  phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10v18H7zM11 18h2"/></svg>',
  dream2: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h4l8 10h4M4 17h4l2.500-3M13.500 10L16 7h4M18 4.500L20.500 7 18 9.500M18 14.500l2.500 2.500-2.500 2.500"/></svg>',
  hearts: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19.800C7 16.200 4 13.200 4 9.500A4.100 4.100 0 0 1 12 7.600a4.100 4.100 0 0 1 8 1.900c0 3.700-3 6.700-8 10.300z"/></svg>',
  ai: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v3M7 10h10a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2zM12 6v4M9.500 14.500v.01M14.500 14.500v.01" /></svg>',
  notes: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18H6zM9 8h6M9 12h6M9 16h3"/></svg>',
  search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.500"/><path d="M16 16l5 5"/></svg>',
  photos: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v14H4zM4 16l5-5 4 4 3-2 4 4"/><circle cx="15.500" cy="9" r="1.200"/></svg>',
  bars: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 18v-3M9.500 18v-6M15 18V9M20.500 18V5" stroke-width="3.400"/></svg>',
  wifi: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9.500a13 13 0 0 1 18 0M6.500 13.200a8 8 0 0 1 11 0M12 17.500v.01" stroke-width="2.800"/></svg>',
  down: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" stroke-width="2.600"/></svg>',
  menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h16M4 16h10"/></svg>',
  plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  mic: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0zM5.500 11a6.500 6.500 0 0 0 13 0M12 17.500V21"/></svg>',
  camera: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.500"/></svg>',
  call: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l1.500 5L8 10.500a12 12 0 0 0 5.500 5.500L15 13.500l5 1.500v4a1.500 1.500 0 0 1-1.600 1.500A16 16 0 0 1 3.500 5.600 1.500 1.500 0 0 1 5 4z"/></svg>',
  cam: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h12v10H3zM15 11l6-3v8l-6-3"/></svg>',
  copy: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 9h11v11H9zM5 15H4V4h11v1"/></svg>',
  good: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11v9H4v-9zM7 11l4-8a2.200 2.200 0 0 1 2.200 2.600L12.500 9H19a1.800 1.800 0 0 1 1.700 2.200l-1.600 7A2 2 0 0 1 17 20H7"/></svg>',
  bad: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 13V4h3v9zM17 13l-4 8a2.200 2.200 0 0 1-2.200-2.600l.7-3.400H5a1.800 1.800 0 0 1-1.700-2.200l1.600-7A2 2 0 0 1 7 4h10"/></svg>',
  redo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.500 12a7.500 7.500 0 1 1-2.200-5.300L20 9.500M20 4v5.500h-5.500"/></svg>',
  heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20S4 15 4 9.500A4.300 4.300 0 0 1 12 7a4.300 4.300 0 0 1 8 2.500C20 15 12 20 12 20z"/></svg>',
  mask: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11h18M6 11l1.500-6h9L18 11M10 16h4"/><circle cx="7" cy="16" r="3"/><circle cx="17" cy="16" r="3"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18v14H3zM10 9l5 3-5 3z"/></svg>',
  lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3"/></svg>',
  mind: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 17a5 5 0 0 1-1-9.900A6 6 0 0 1 18.500 9 4 4 0 0 1 17 17zM7 21h.01"/></svg>',
  dream: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.500A8 8 0 0 1 9.500 4 8 8 0 1 0 20 14.500zM16 4h4l-4 4h4"/></svg>',
  back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
  x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  more: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3.4"/></svg>',
  chat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H10l-5 4v-4H4z"/></svg>',
  up: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',
};

const APPS = [
  ["group", "스냅챗", "애들끼리만 있는 단톡방. 락커룸 토크", "g_group", "#ee7299"],
  ["gpt", "ChatGPT", "ChatGPT한테 몰래 물어본 것", "g_gpt", "#45ab9f"],
  ["cla", "Claude", "Claude한테 몰래 물어본 것", "g_cla", "#ef8f73"],
  ["gem", "Gemini", "Gemini한테 몰래 물어본 것", "g_gem", "#5fa3d9"],
  ["photos", "사진첩", "휴대폰에 저장한 사진들", "g_photos", "#ec5a48"],
  ["private", "시크릿모드", "비공개 창으로 찾아본 것", "g_private", "#53649c"],
  ["notes", "메모", "혼자만 보려고 적은 메모", "g_notes", "#4fa877"],
  ["pay", "결제 내역", "카드 내역과 영수증", "g_pay", "#3f6fd8"],
  ["mind", "속마음", "지금 머릿속에 굴러가는 생각", "g_mind", "#ffd6e2", "#c2305f"],
  ["dream", "망상", "진지해서 더 웃긴 상상", "g_dream", "#8f78d8"],
];
// 이야기 책장과 나눠 맡는다. 책장이 있으면 속마음과 망상은 책장의 POV에서, 소셜과 보내지 못한 말은 폰에서 연다
const AIS = ["gpt", "cla", "gem"], MINDS = ["mind", "dream"];
const shelfHas = (id) => !!(window.__rpShelf?.merge && window.__rpShelf.items?.has(id));
const MIX_CSS = `.pn-a.five{grid-template-columns:repeat(5,minmax(0,1fr));margin-left:10px;margin-right:10px;padding-left:4px;padding-right:4px}.pn-a.five button{font-size:11px}.phx .ph-g.four{grid-template-columns:repeat(4,minmax(0,1fr));gap:18px 2px}.phx .ph-g.four button{font-size:11.5px}.phx .ph-g.four .ph-i{width:54px;height:54px;border-radius:16px}.phx .ph-g.four .ph-i svg{width:28px;height:28px}.ph-ai{display:flex;gap:4px;margin:0 0 12px;padding:4px;border-radius:16px;background:var(--fill)}.phx .ph-ai button{flex:1;min-height:36px;border-radius:12px;font-size:calc(13.5px*var(--php,1));font-weight:500;text-align:center}.phx .ph-ai button[aria-pressed=true]{background:var(--card)!important;font-weight:600;box-shadow:0 1px 5px rgba(0,0,0,.14)}`;
export const token = (name, who) => `📱[${name}${who ? ` · ${who}` : ""}] `;
const shrink = (n) => { const w = document.createElement("span"); w.className = "ph-fit"; w.append(n); return w; };
// 채팅 글씨 크기를 재서 폰 화면 전체를 거기에 맞춘다 (기준 16px)
function setupSize() {
  const doc = document.documentElement; let timer = 0;
  const measure = () => {
    timer = 0;
    try {
      const p = document.querySelector('[class*="_prose_"] p') || document.querySelector('[data-component="MessageContent"]'), fs = p ? parseFloat(getComputedStyle(p).fontSize) : 0;
      if (!(fs >= 9 && fs <= 32)) return;
      const k = String(Math.round(Math.min(1.4, Math.max(0.7, fs / 16)) * 1000) / 1000); if (doc.style.getPropertyValue("--phk") !== k) doc.style.setProperty("--phk", k); const big = String(Math.round(k * 1000) / 1000); if (doc.style.getPropertyValue("--php") !== big) doc.style.setProperty("--php", big);
    } catch { /* 못 재면 원래 크기 */ }
  };
  const soon = () => { if (!timer) timer = setTimeout(measure, 250); }, a = new MutationObserver(soon), b = new MutationObserver(soon);
  a.observe(document.body, { childList: true, subtree: true }); b.observe(doc, { attributes: true, attributeFilter: ["class", "data-theme-mode", "style"] }); measure();
  return { measure, dispose() { clearTimeout(timer); a.disconnect(); b.disconnect(); doc.style.removeProperty("--phk"); doc.style.removeProperty("--php"); } };
}
const PN_CSS = ".phx{z-index:10000}\n.pn{--pi:#5a0f26;--pc:#c4214f;--pb:#fff;--pt:#241a1e;--pm:#7a666d;--pl:#f1e6e9;--pf:#f7eff1;--pg:rgba(255,252,253,.94);--pa:#d92f62;position:relative;display:flex;flex-direction:column;width:min(400px,100%);height:min(830px,100%);overflow:hidden;border-radius:46px;box-shadow:0 0 0 8px #0d0a10,0 0 0 9.5px #4b4356,0 22px 60px rgba(0,0,0,.4);background:var(--pb);color:var(--pt);font-size:13.5px;line-height:1.45}\nhtml[data-theme-mode=\"dark\"] .pn{--pb:#141215;--pt:#f6f1f3;--pm:#aa9ea4;--pl:#2c272b;--pf:#242024;--pc:#ff8fae}\n@media (max-width:600px){.phx:has(.pn){padding:0}.pn{width:100%;height:100%;border-radius:0;box-shadow:none}}\n.pn-w{position:absolute;inset:0;background-size:cover;background-repeat:no-repeat}.pn-w::after{content:\"\";position:absolute;inset:0;background:#000;opacity:var(--pd,0)}\n.pn>*:not(.pn-w){position:relative}\n.pn-s{flex:none;display:flex;align-items:center;justify-content:space-between;min-height:44px;padding:calc(8px + var(--app-interactive-safe-top,env(safe-area-inset-top,0px))) 14px 0 26px;font-size:13.5px;font-weight:550}\n.pn.on .pn-s,.pn-k{color:var(--pi)}\n.pn-s div{display:flex;align-items:center;gap:6px}.phx .pn-s button{display:grid;place-items:center;width:40px;height:40px;border-radius:50%}.pn-s svg{width:20px;height:20px}\n.pn-k{text-align:center;padding:10px 20px 0}.pn-k p{margin:0;font-size:14px;font-weight:500}.pn-k h1{margin:0;font-size:64px;line-height:1.06;font-weight:500;letter-spacing:-.045em}.pn-k small{display:inline-flex;align-items:center;gap:4px;max-width:100%;font-size:13px;font-weight:500;text-align:left}.pn-k small svg{flex:none;width:16px;height:16px}\n.pn.lit .pn-k,.pn.lit .pn-s{text-shadow:0 1px 14px rgba(0,0,0,.38)}.pn:not(.lit) .pn-k{text-shadow:0 0 14px rgba(255,255,255,.55)}\n.phx .pn-tap{flex:1;min-height:60px;width:100%}\n.pn-n{display:grid;gap:8px;padding:0 12px 14px}\n.phx .pn-n button{display:flex;gap:11px;width:100%;padding:12px 14px;border-radius:22px;background:rgba(255,252,253,.94);color:#241a1e;text-align:left;font-size:13px;line-height:1.4}\n.pn-n button>span:last-child{flex:1;min-width:0}.pn-n b{display:flex;justify-content:space-between;gap:8px;font-weight:600}.pn-n b i{font-style:normal;font-weight:400;font-size:12px;color:#7a666d}\n.pn-n em{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;font-style:normal}\n.pn-i{flex:none;display:grid;place-items:center;width:38px;height:38px;border-radius:11px;background:var(--i);color:var(--j,#fff)}.phx .pn-i svg{width:23px;height:23px}\n.pn-f{display:flex;align-items:center;justify-content:center;gap:9px;padding:0 20px 6px;color:var(--pi);font-size:12.5px;font-weight:500}.pn-fs{display:flex;padding-left:8px}\n.pn-fs .ph-f,.pn-r .ph-f{flex:none;width:30px;height:30px;margin:0 0 0 -8px;font-size:12.5px;font-weight:600;background:#8a5d74;color:#fff;box-shadow:0 0 0 2px #fff}\n.phx .pn-b{flex:none;display:block;width:150px;height:30px;margin:0 auto calc(2px + env(safe-area-inset-bottom,0px))}.pn-b::before{content:\"\";display:block;width:122px;height:5px;margin:auto;border-radius:3px;background:var(--pt)}.pn.on .pn-b::before{background:var(--pi)}\n.pn-g{display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:10px 18px 0}\n.phx .pn-g button{display:flex;flex-direction:column;min-width:0;height:120px;padding:12px 14px;border-radius:22px;background:rgba(255,252,253,.94);color:#241a1e;text-align:left;line-height:1.35}\n.pn-g small{font-size:12.5px;font-weight:600;color:#c4214f}.pn-g .pn-fs{padding:6px 0 0 8px}.pn-g .ph-f{width:28px;height:28px;font-size:14px}\n.pn-g p{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;margin:auto 0 0;font-size:13px;font-weight:500}.pn-g .big{-webkit-line-clamp:3;margin:6px 0 0;line-height:1.38;font-size:14px;font-weight:600}.pn-g .no{margin:7px 0 0;font-weight:500;color:#7a666d}\n.pn-o{margin:12px 18px 0;padding:11px 15px;max-height:92px;overflow-y:auto;border-radius:20px;background:rgba(255,252,253,.9);color:#4d3b42;font-size:12.5px;white-space:pre-wrap}\n.pn-a{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px 2px;margin:auto 14px 12px;padding:15px 6px 11px;border-radius:26px;background:rgba(255,248,250,.76)}\n.phx .pn-a button{position:relative;display:grid;justify-items:center;gap:6px;color:#3a1220;font-size:12px;font-weight:500;line-height:1.2}\n.pn-a .pn-i{width:50px;height:50px;border-radius:15px}.phx .pn-a svg{width:25px;height:25px;stroke-width:1.7}\n.pn-a em{position:absolute;top:-6px;right:calc(50% - 36px);min-width:22px;height:22px;padding:0 5px;border-radius:11px;background:#d3183f;color:#fff;font:700 12.5px/22px system-ui,sans-serif;text-align:center}\n.pn-h{flex:none;display:grid;grid-template-columns:64px minmax(0,1fr) 64px;align-items:center;min-height:46px;padding:0 6px;border-bottom:1px solid var(--pl);text-align:center}\n.pn-h b{overflow:hidden;font-size:14px;font-weight:600;text-overflow:ellipsis;white-space:nowrap}.phx .pn-h button{display:grid;place-items:center;min-width:44px;height:44px;padding:0 8px;color:var(--pc);font-size:12.5px;font-weight:550}.phx .pn-h button:first-child{justify-self:start}.phx .pn-h button:last-child{justify-self:end}.phx .pn-h button[aria-pressed=true]{text-decoration:underline;text-underline-offset:4px}\n.pn-m{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin}\n.pn-m .ph-e{margin:12px 18px 0}.pn-m .ko{display:block;margin-top:3px;font-size:12.5px;line-height:1.45;font-weight:400;color:var(--pm)}\n.phx .pn-l{display:block;width:100%;padding:13px 20px;border-bottom:1px solid var(--pl);text-align:left}.pn-l small,.pn-p small,.pn-c small{font-size:12px;color:var(--pm)}.pn-l b{display:block;margin:2px 0 5px;font-size:14px;line-height:1.38;font-weight:550}\n.pn-v{display:flex;gap:14px;font-size:12px;font-weight:500;color:var(--pm)}.pn-v span{display:flex;align-items:center;gap:4px}.phx .pn-v svg{width:15px;height:15px;stroke-width:2.2}\n.pn-p{padding:14px 20px 15px;border-bottom:7px solid var(--pf)}.pn-p h3{margin:3px 0 8px;font-size:15px;line-height:1.35;font-weight:600}.pn-p p{margin:0 0 11px}.pn-p .pn-v{gap:8px;font-size:12.5px}.pn-p .pn-v span{height:34px;padding:0 13px 0 10px;border-radius:17px;background:var(--pf);color:var(--pt)}.phx .pn-p .pn-v svg{width:18px;height:18px}.pn-p .pn-v span:first-child{background:#ffe4d9;color:#b93505}\n.pn-c{margin:0 20px;padding:11px 0 10px;border-bottom:1px solid var(--pl);font-size:13px;line-height:1.45}.pn-c.re{margin-left:36px;padding-left:12px;border-left:2px solid var(--pl)}.pn-c.me{background:var(--pf);margin:0;padding:11px 20px}.pn-c small b{color:var(--pt);font-weight:550}.pn-c p{margin:1px 0 4px}.pn-c .pn-v{font-size:12px}\n.phx .pn-x{display:block;width:calc(100% - 40px);min-height:44px;margin:16px 20px 20px;padding:9px 14px;border-radius:22px;background:var(--pf);color:var(--pc);font-size:13px;font-weight:550}.phx .pn-x.go{background:var(--pa);color:#fff}.phx .pn-x:disabled{opacity:.6}\n.pn-q{flex:none;display:flex;gap:8px;padding:9px 14px 6px;border-top:1px solid var(--pl)}.phx .pn-q input{flex:1;min-width:0;height:38px;padding:0 15px;border:0;border-radius:19px;background:var(--pf);font-size:16px!important}.phx .pn-q button{flex:none;min-width:58px;height:42px;padding:0 14px;border-radius:21px;background:var(--pa);color:#fff;font-size:13px;font-weight:550}.phx .pn-q button:disabled{opacity:.5}\n.pn-z{display:flex;align-items:center;justify-content:center;gap:9px;padding:34px 20px;color:var(--pm);font-size:13px}.pn-z i{width:18px;height:18px;border:2.5px solid var(--pl);border-top-color:var(--pa);border-radius:50%;animation:pn-t .9s linear infinite}@keyframes pn-t{to{transform:rotate(1turn)}}\n.pn-e{padding:60px 30px;text-align:center;color:var(--pm)}\n.pn-y{margin:18px 20px 4px;font-size:13.5px;font-weight:600}.pn-r{display:flex;gap:12px;align-items:center;margin:0 20px;padding:11px 0;border-bottom:1px solid var(--pl)}.pn-r .ph-f{width:44px;height:44px;margin:0;font-size:14px;box-shadow:none}.pn-r b{display:block;font-size:13.5px;font-weight:600}.phx button.pn-r{width:calc(100% - 40px);padding:11px 0;border-bottom:1px solid var(--pl);text-align:left}.pn-r>span:not(.ph-f){flex:1;min-width:0}.pn-r em{flex:none;font-style:normal;font-size:12.5px;font-weight:550;color:var(--pc)}.pn-r span span{display:block;font-size:12.5px;color:var(--pm)}\n.pn-j{margin:18px 20px 0;padding:16px;border-radius:20px;background:var(--pf)}.pn-j small{color:var(--pc);font-weight:600}.pn-j p{margin:4px 0 0;font-size:14.5px;line-height:1.45;font-weight:550}.pn-u{margin:0 20px;padding:12px 0;border-bottom:1px solid var(--pl)}.pn-u small{display:block;color:var(--pm);font-size:12px}\n.pn-d{margin-top:auto;max-height:66%;overflow-y:auto;overscroll-behavior:contain;padding:10px 20px calc(18px + env(safe-area-inset-bottom,0px));border-radius:34px 34px 0 0;background:var(--pb)}.pn-d u{display:block;width:38px;height:5px;margin:0 auto 12px;border-radius:3px;background:var(--pl)}.pn-d h3{margin:0 0 8px;font-size:14.5px;font-weight:600}\n.pn-t{display:flex;gap:10px;margin:0 -20px 4px;padding:6px 20px 8px;overflow-x:auto;scrollbar-width:none}.phx .pn-t button{position:relative;flex:none;width:68px;height:114px;overflow:hidden;border-radius:17px;background:var(--pf) center/cover;color:var(--pc);font-size:12px;font-weight:550;line-height:1.25}.phx .pn-t [aria-pressed=true]{box-shadow:0 0 0 2px var(--pb),0 0 0 4.5px var(--pa)}.phx .pn-t .ad{display:grid;place-content:center;justify-items:center;gap:5px;border:1.5px dashed var(--pa);background:none}.pn-t .sk{display:flex;flex-direction:column}.pn-t .sk i{flex:1;background-size:cover;background-position:center}.pn-t .sk span{position:absolute;left:0;right:0;bottom:8px;color:#fff;text-shadow:0 1px 6px rgba(0,0,0,.6)}\n.pn-o2{display:flex;align-items:center;justify-content:space-between;gap:14px;min-height:50px;border-bottom:1px solid var(--pl);font-weight:500}.pn-o2>div{display:flex;align-items:center;gap:4px}\n.phx .pn-o2 .c{display:grid;place-items:center;width:38px;height:44px}.pn-o2 .c::before{content:\"\";width:26px;height:26px;border-radius:50%;background:var(--c);box-shadow:inset 0 0 0 1px rgba(128,110,118,.45)}.pn-o2 .c[aria-pressed=true]::before{box-shadow:0 0 0 2px var(--pb),0 0 0 4px var(--pa),inset 0 0 0 1px rgba(128,110,118,.45)}\n.phx .pn-o2 .s{min-height:36px;padding:0 13px;border-radius:18px;font-size:12.5px;font-weight:500;color:var(--pm)}.phx .pn-o2 .s[aria-pressed=true]{background:var(--pa);color:#fff}\n.pn-o2 input{width:150px;height:30px;margin:0;accent-color:#d92f62}\n.pn-2{display:flex;gap:9px;margin-top:15px}.phx .pn-2 button{flex:1;min-height:46px;padding:6px 10px;border-radius:23px;background:var(--pf);font-size:13.5px;font-weight:550}.phx .pn-2 .go{background:var(--pa);color:#fff}\n.phx .pn-del{display:block;margin:4px 0 0 auto;min-height:34px;color:#c3203c;font-size:12.5px;font-weight:500}\n.phx .ph-p{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:14px 4px;margin:0 0 20px;padding:4px 0;overflow:visible}.phx .ph-p button{width:auto;font-size:12.5px}.phx .ph-p .ph-f{width:58px;height:58px}\n.phx .ph-g{gap:20px 8px;padding:20px 10px 18px;border-radius:26px}.phx .ph-g button{font-size:12.5px;font-weight:500}.phx .ph-i{width:60px;height:60px;border-radius:18px;box-shadow:none}.phx .ph-i svg{width:32px;height:32px;stroke-width:1.8}\n.pn-use{margin:4px 20px 26px;font-size:12.5px;color:var(--pm,var(--mut))}.ph-s .pn-use,.ph-m .pn-use{margin:16px 2px 4px}.pn-use p{margin:0 0 8px;text-align:center}.pn-use label{display:flex;align-items:center;justify-content:space-between;gap:12px}.pn-use label span{flex:none}.phx .pn-use select{min-width:0;max-width:62%;height:40px;padding:0 12px;border:1px solid var(--pl,var(--line));border-radius:20px;background:var(--pf,var(--fill));color:var(--pt,var(--ink));font:inherit;font-size:12.5px;font-weight:500}\n[data-pn-off]{display:none!important}\n";
const CARD_CSS = ".ph{display:none!important}\n.pnc,.pnc *{box-sizing:border-box}\n.pnc{position:relative;display:block;width:min(100%,430px);margin:18px 0 8px;padding:0;overflow:hidden;border:0;border-radius:26px;background:#f7d7dd center/cover no-repeat;color:#5a0f26;text-align:left;font-size:14px;line-height:1.4;cursor:pointer;zoom:var(--phk,1);word-break:keep-all;overflow-wrap:anywhere;-webkit-tap-highlight-color:transparent}\n.pnc:focus-visible{outline:2px solid currentColor;outline-offset:2px}\n.pnc::before{content:\"\";position:absolute;inset:0;background:#000;opacity:var(--pd,0)}.pnc>*{position:relative}\n.pnc .t{padding:14px 18px 24px}.pnc .t b{display:block;font-size:30px;line-height:1.1;font-weight:700;letter-spacing:-.03em}.pnc .t b i{margin-left:4px;font-style:normal;font-size:14px;font-weight:650;letter-spacing:0}.pnc .t span{font-size:13.5px;font-weight:600}\n.pnc.lit .t{text-shadow:0 1px 10px rgba(0,0,0,.4)}\n.pnc .n{display:flex;gap:10px;margin:0 10px 10px;padding:10px 12px;border-radius:18px;background:rgba(255,252,253,.94);color:#241a1e;font-size:13.5px}\n.pnc .n>span{flex:1;min-width:0}.pnc .n b{display:block;font-weight:700}.pnc .n em{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;font-style:normal}\n.pnc .ic{flex:none!important;display:grid;place-items:center;width:34px;height:34px;border-radius:10px;background:var(--i);color:#fff}.pnc svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}\n.pnc.mini{display:flex;align-items:center;gap:11px;padding:9px 14px 9px 9px;border-radius:21px;background:#fdf0f2!important;color:#5a0f26!important}.pnc.mini::before{display:none}.pnc.mini .p{flex:none;width:38px;height:44px;border-radius:11px;background:#f7d7dd center/cover}\n.pnc.mini .q{flex:1;min-width:0}.pnc.mini .q b{display:block;font-size:14.5px;font-weight:700}.pnc.mini .q span{display:block;overflow:hidden;font-size:13px;color:#8a5b69;text-overflow:ellipsis;white-space:nowrap}.pnc.mini .c{min-width:23px;height:23px;padding:0 6px;border-radius:12px;background:#d92f62;color:#fff;font-size:13px;line-height:23px;font-weight:700;text-align:center}.pnc.mini svg{flex:none;width:18px;height:18px}\n:host([data-pn-dark]) .pnc.mini{background:#2a1f24!important;color:#ffdbe4!important}:host([data-pn-dark]) .pnc.mini .q span{color:#c9a7b1}\n";
const TH = {"cake": "data:image/webp;base64,UklGRjQFAABXRUJQVlA4ICgFAABwIwCdASpgAKAAPrlWoU0nJKO3KJUMKuAXCUAZZJ4xSjDfedCwqavVOY8W6/P9PYZCrPIFXcocRuvwKpD7+EmK14hc3Yu6VbFcQGPNKviPrWOR32R7ABl3y8o0uUogjqUnNpdn70Vo+jvRbh/NtZemUbqPUqL3JXoaRH6qR2iMIUNQh7NH5FekVPZNcMIR7k2E8gR6uObO9TImrtZwlEczP1tIhoD2LVCnvW9/iFeJQdAIJ9Ev+okc2+wfKj5XyRTAM4bL3O6DTXzShGOucCZqi8XyBdJtzKKxRHqau+oQ8+Y9rJTFYS5o73uNI5kD3BoCcl48Bi8yxSK7DiDBL8XL1Q0WRP390OF2gbIb+7oeX8NJB5/qRujfSaWHbA59RJiy4uEAAP76E4XdldMrohkjWzGygfPBfkcVsMIoeVCCKe+2Uj6jP0oPxQeFtAcQdtsxpfiAeHIMMW3nTS8GwjlxDcgZjpJAEAokOVBnO0+O+7+HJvqVMNCpXgc9+uGmLgJSveOyHDSN4wxjoPPsp751jXm/3YjcDfo6QouEiOZjOFHyAo3ATvloVGHhxbF1mfhza2mk2nJSkByUP7sKs0zEe/6F7PhASG9ktqHtuHWxLvFQ1TvwWNQblsclPBUBrhx2knN01jZOLjcIP/Y791s9hJeeef1xkEeM1U+KjENj3rVrHhvxj6iiXtAccZQRZcUS6VIqczvl+iRmCZt40HM7UlDqUhNgTNXc4fikDFcA6xZEJYMRiWLsSPkQUPlHEhqCB4ikDlgMJPW5Vkn/DzC3r0NdnvPPWSlekgOzqwqInTrhfwFIBzWnpp/ckTYmffbPrESheJYkkKkiY+287PxCDw2tjjvGp7v/SbOhUMc001TVZPPinPw548K9cIdMU0qm0cD2+FPEN495iu0E7Y4usTlbIoVllpWoIwPJp9ziQlceXz472Z5hma77s61578h0UM0OwunnIvRF5Oi6ZcrKJ57rFefPPHm17Sc8g+MGC/BxdVtEDGZuq5nNQ4H4XGJ5DasSZOsRLa1EyHvyzW0W5m6sidCV6NxAUmSULqwAq5iKNnVg/Y8L3N+qLuXou53odYxhUuRq0SPgrLTgbCk1ss5bUAJ0bKxifeELlMOlENrtFPpSikveQpB5GGQ0V62NNz7OBQauBPJLc/cavy08wczHfBZf3rivc/FnE4vHZWTA+VhsRWqCr829vyJHYb9DIjgafTbLewAsBKRBllIlf207VvtorP7safW3jOS+1WgONZ5TSEHj+yjspDZF2w5nV0C6Tpf/NNRhsD7TtTe046RK0GRuVoSxE3gGXlzMfIsbYIAo9Rlk/YXO2fwCFZJDvoCEQ2kwoTWOGllnJSbJhRw+RlxXZInEs/0F4uUnG3BpaljWUGFwtIuE2DCxzcKnqVPuGg95HAY6w8P5YCGjOcnaLCrB7XYsi8pRK6CS0jrHAQRN+oaVx2syyOdfUkzwFdE/r2X3twE1ha58cmF5wGQPUoQGrZGPJLKbT+2L7wipZfAGwPg9JMvvkP+uVe76T2YMz6NKOAg49iYGEpus6TEXICMDjcbKMYXR79CFKp8EB97s3eTKXaYCsuxkFcXz3rartok7tfipKv+I5ArM3ScqhGUQ/PJDzsyoQGLO4Hn+X8lRAEPGa8I89St0FxzSjDmEfstXfd+9hAzbpoh3JVm5Ap+v9LxtDEfjQ/d/2fs0o+5Eo6KCradtlshxhfA2qcDGyZI6CEPi8tkrksEg3TXP34wgAAA=", "cherry": "data:image/webp;base64,UklGRsoFAABXRUJQVlA4IL4FAAAQJgCdASpgAKAAPrlWoU0nJKMiKjG74OAXCWIAyyR3VAk0P9bhHzAY7xvMuMQS10F7bR7z0OlWq02VlzXEXSMxV9qTtolHKz8bRCU3lfBYDZHcPWwtD0KRUBttTRLeNPKb9jx8uDqPEBuRTlrHQ0NGxmW5krH1vYzu7KcilxTnc6JYW7rh0Q2iP+H0oXACxL3VOg/EN3gvVQ9KI/JUZV9Jdh/8OX2szuINeLz6w+5knfGmnSV/Ms0KchZyNcbBfu1cR81jlNm61oW9bGvpthYtqRWxT3Vsyhwwphhx3KMTgFvCxV/mUfzMbR+P1IKPXnaTSsmjio36f+twdadx3HsBkZ3/6dXA+pWPDBFtVzPe0t2CbL/dAUKOlnXhi2t6abi/XBsY5ulp7A1WMrs8+Ic8hFFvt8Dd+vNgAP74+0mwputEVgwu94QKVqTxrgpoQMc4LsdULuwzGuLvri8OZR6275hfVDPu7t8LU1OQEgWSGt8zVDEQGRp9Lq42mP6HZsvfQAoLe/tXwd4oxhkAdu9sapurZrrzXFTx5tGkLoAF2mRlWcNaQULfL7n9X/dZNaSPvIcfznF8HpBFPTFbg0wCT1c4q+pY9THy6OsBjMuIBRJnTVG+9xoXNAkPoeOBPbvj48M64ESj8Nnrjpw6wLvJTN1CWaQlaZPwEatYXCmAAKl/eZ0hOroyPYYOSBLdn2o9ODpCQieRHu/9RT0xmgkWAEOaH9PX/0u74J0d2eBmA4csCUX74MXGG8NRfROgKozDLe2C/M5lBQuN2KuB2o0/XZ3TTeB2IRJAPU2T0ZefJnb5rJL6/7RvbvMylEOQo0WxpryTt95kil5qwPW9lthNoWdE8hT/4+qNk7676bz7eykEYflt0zDyj2+kuCLKcj19wB67NO53mn5pg6nRFzq4fc0ic+c9d/Tdki9Rp19KBsIQ+jFXEA8W2MBBGQltblwnuTvTNdvgoT4JMFpy6PSXZV3WoNTdgWAZc00FCSVeL+0NFuj8Tpv3A6hfVtHnYH5eZl8tAVnubk3iIVouLIqN+lpf3C8SQTsR81GuT2LINHovUZghFTOEzX+li8DMpd/U0J0qs1yHg7fmjaZR3VAalPZ1B+izsRX8djhdsqb+7ktSge9jOsQ/L1bWkeN4uBlapMbgPDd3qdGoFjWyBDs3MQOapdjkh6HEp3wVek65PeBP9n2EptTEbeiX8N47HZiUsbD/wpmvMJxTZl0yJsQPyvPwISxUqzDDhmDsLVqMhLWj8M3OeuH4Zw52qMmOJZdWYDIg+9Ym9Cj581yCKgMW7kmGxI7JhrhPg9L9fS5YfK1HwkDYVNwayehMzvSl0GUrD78Cqvh1pZ9EcK7r7V+U+iQLMh/z794RivYGnj47dcolCi+qqoKXKuS3GdfnMvK+oKz5pbQdEg5KyaLTIkXtdJF4ArSqi1/jGFV6LxbBnWD1ij3i7whc+df7tgAcUtkSwoXIHzGiitJkmyj/6pGkBeSaHODGhzPaKvuuy/vECtTwksHk4FvbeLHcOMPh08Ql9H5Js1tItliD5N92ecKx1P0/q3qiMTO7QKlXLpt+v6nKtvKjEXqbMRHDeGedr/DSXqBgrvwNg/rrLqnaIjdt4PAiGbWWWpPm5Yoy1PElHaIbcCUPBopIvGSv3kuUSfQPVyK49evK6t6/fufjzfyk9RHO8QQq59SwTELsMaTvFkiv1Z+vBQPx7l51o+KqOTmHSuTlaP0d9o5JZo4BFOhH14zdopoIkDVwnom6RSWfc3P9girW+fZ4FNJwnXzvankjD3J6nWKxx4z7bp13uj7XI/wYdOUZWNjrKO0hd0KcgbHxeeC4/IT6A0kvOWivFYmy52hoR1zb9G+dVMR6EpfM/1Ey38yWHBNGt/HD7xOV9PsGR7419vRilVLTr/qR3MLjSQ/4OfyOhq35ZZ/aj2o6ay/Axjkic4XAC1UAAAA=", "heart": "data:image/webp;base64,UklGRsYFAABXRUJQVlA4ILoFAADwJgCdASpgAKAAPqlImkomJKKhtnYdUMAVCWMAxYT8V1Eu1hNMpg1rapySHGiu7XhE2yPUcOSPChwFN0a0ZdhXCQCbCAOorXOUHK7Izoja8kxV9cbF56fUAtljedqqNEgUhMMHuXKIMLa/QgLYpJWlmsm6Ha8vRQYPHohEu3l82o7VkdofnMETrxr2a1YyOIO/aQ2SiAOwedUatQ4SHUxXMEBxcf/h4vT+zotgC8KcUKt2/ExDD/yrlUNo83+DlCSpGzuoJJA8tcjXOeLI8P37B8sdNTOO6KZTb012ph5W9lnTm0Rf6LT9c7mwtIBAZtp+qGM0zHds84BAizNPaiQ9GqIdeNaOmK2uCOD34XoDlil/8wEa69PKANhFyDG5sMxqd8C0YmU/WdRDG0rqVLY9pYEq0VdJ/XEsuvVTSN7/wAD+7mIVi1+LnaaFSZTHSZ6z1eohanINUe0+UtV27x0L0+62tiVAfjQizT5R/4EwXgDRdmnt5SBErev1vDH3JeQbUYrMR9lLIsj25wq+CR88hsBRIEo8m+LlW7BIOKA5vBelii+i8doQHEeRDPdwdSEZ1WleQBII012yKdAquXneUxbWFJ50jNxkVm6mYJUB8Vsyr0OuI+2BqJu3Oerr9DvAUP+a0Zp4+K84zrHHdsoa9D9R3s0Qab5NtHPLdusQbci0aiUYbfvBXAg1JystNm8Bf63NgebjQe+sUFPb+kkOcCJZSD0qp2Hw3M9Dqa/XUvbWchqwQG8ggqEeJ4QR0lkyqy/7568BglG0S5ytD9sIbqYNu2jznlTUw1yNgWP1AeHzYvYjLqO2GonZXiWwZjOq2g8/0FH8xa7viOzTmXYpa9USXErme/ghMR7OLqZijLLWJx93hRxoTlEVVrbD+c/JzYQ8OHtPNTuUY7uV8+xRsBtRt+cqt/nRt9ROnrDKoWsLgCQ165ogLhQd0lhvu024Tv93NEqZ285Ua0ZcAmO9Rb7342PHfcbV0uX+W/nn8zXe4pYfSpk2Uh25n8A8UBGJjLM6V+SIhO6Iw4y+Cb+pdF5YE5fqg73pMsQ06+lw8UVGLHnzUEMJqDfAwFCGpQ/HoxAuqpVqkA+Yarw72ym2DOHlxf7V44KtcKGmFY2xPmviV94TMysNWY+ZG7d0l9D0HWdwZXVhqRa0GmQ6ch4ls47Fjy0EBUc6VWw+jHC/13+yCq9KG7pRcZaiikOUktgYVDgRjMXK/Xl53LUV+2FxWOhIUe6+n/ggmUiSteHaDpgTxU8/t0LZ6vPHgO0KNy1GJbuZR1dFmOoUvwBMoQP8vw57A2eV/3CxVD9dgX4wLKImMVNOP8zdq/1mpOmlNEFUivC7x6+1jGGRJoOApOds9E9F88YgEFu3o7sbnxKEgS2+PGmiDJvRFsGMM8tikQJKh2IK8kredZMKci4gT4OSBCqkyoH7LvXws9vgU7FcErlS+ecvAN36rMxqgEwyxNtX7ZASxTXvWSoyuXb6vMCUO7MZBakDUkuiVx3Uh+BM6WQjh7OR+EseW2988PFV/p0pbotciZTeBaHGgVlvxpgk6uJ0WQ2VHWylRDJ2G7ohiKFVX7RJStsBaAI83CckKVp1r5mvyi9Y0j8gwxyYPyPfa/+oLjvIej/bZtLal8zsqeRnIKcaXGcogoDpUpvkAbC/MbfeBhpKztaCnGEj/y+76qMqwP0neYP7c5xouGHaZE9nMhv+EArIY7MOcBALdJpJ+ICIQvsYwai5+hIxZRDXR0lzMAoE1DlGVhzD59ENylo0Tofr5w9JBvCxGMbkunpu934cbEbJDDBVw0cv6rkpoaC4Wib21IW49P86qNGXfErgVtkhHMNbl60gJs56O4gqPeh9B97cm2Q4cR/IjzIIEsmUS+t+USEiKvv+xG4ANFeVi/8FWwTdKbgdBYyq6HMWhM0ARY5dnZoYqZ23hxtQ83odirloPYAAAA==", "macaron": "data:image/webp;base64,UklGRjoGAABXRUJQVlA4IC4GAACQLgCdASpgAKAAPrlSok2nJCMiJXM9aOAXCUAZPw+CNZRfO9B9e3fM9PeFVPXngz8i0UDhC9tQ7jUhnRQP8ybp8n53HP23KEJuHLDvIPmh96Dph3E9S6fcDsxvht8j3lIoZiqtd43evn9P8wBHw8xkjwVPTpQl1XsNCfHqwBhUXdjWyQRjZuLv9b04QWSMjeiFR1LBJzYSrF6Pzo/+w7R6II2q94//VOmbLZoDIED6YovWuT6pfKCY+gUyz5szId23PNOo45dngxplKLlLouzipJAnNX0X7QWW2PxFhJ7vlpTVceWHr0Sm8vvG58fo0uCZxmuslQLpaBggmRKKPBWmal6GEFSdz+MYDhEepc/SfRbk9uPAO8pabaQPWJP6CQbRG38zpHkXrFymRTeVrFGZD1XcfTfom1lOrBT8uFqlFsLnnQG+PiMMlRbz9I/joA9QD6J/fVDQBspL4P3VWYTOihSQvtFG5cH6V8Gxd6NGOBxBzx43GPD+PQMT4cAA/uwdYqofw3YWriHF4InSigQqwDg6FjDlhYafqFSDm7LyAOcfetifkLZXX6SVMDKMtROj62EARgttQ606g+YY2yjSr0xMP+nhX2x5kEQrnzfaWHQwZq+7PeMNf5JnCjibUK3E/qSY6dabhCAWj8ku35tN8NxGye5TrTR02mauUfJYSxnlPxB4DCJ/VukKbvTYwyq4ltKFsodjINyOd9mrRPdcMw30vA2vdkAKSPF1lXwLJBLleoIYp7Za2f9FV6Md9Y3Avo8lFajQ5zj8Bq3O68TjRq7SXm8IA1K8HJYeGOHsyG9Y0xWTr5rUGRFXtuud8xIMn65kXCLmAszgrzHhBraBOiUFOybVcRWxVvfbaWnFs8AwBtxvk3oE/O20YPWdTbeCuC5Dfo+348YEBrCwkM6tbCEdgxmi5zNMqVqN82dzdsCezE7RKcGpy3M3sbtgzeS80ES3PTxRCurQ92v0ZWOFPTSuYaOB+Ct4e7GqAwn0lAXI5s349wXbg4O1VBDMbULZrL9ru88raORt9MD6nPWKYQlY3pt+lVeYiUJrCfwbMrsO4u/3e5RE9VQH5cJbmZL4F5U3ieqtyPl7tlVe/zc224E09X2lxIMGT4dU2CvgonvgD6nKwXaZCirUmhmLoAiMv/qTT/1w0V3bVyiRgAflMJsVADmxKm3spnfOV4yGb/n3szVrVjYxTtGlc7KU6eoNbm7lFEW29RupakTIBs2K1DQCbDRnQ5UnXNsX4FwAiD9Q9NTXfFRE6hFqUpcPfVX884d/JWrEwqXFljehNOKroH+twR7GpUY6cmca1pobfAfQFLWFG/2S1/gJB3osVpe7OAxnSyCvId39rE5QfmvdC3eeDDSST1YDd6lPX4nbWynZimxehWloVPyNAAR1bgIy87MenAPvVd5KRLUxTZkzSsDKegjj4Z/J88gVDak/tKZdW4bxTAWDKXpIJ6kGNJ+hYHQSKfoyMI0R4vKGQtzRpPNIMw/nj7/xngA3F1BdOWBNQlIC+tA2Tn76vwV/frVlBOr62VQuWcO7PMaTHkkTu2wvKRtvDn6wdD4uFo65mCRWx5XY98XyQC5MGEm1s1nVHFBoyfoyH0tUCVPfVnSIsaHpLFZ7FdXgMD+0YpMlkpI0woWkHdCn7a3jwVPPIL4p+I9sTkxtm9Ff2s1rQFNb4ecktG3RxbndaJhEE0C/xDfazT8zLEjy7HPSHQVshI7MNUd3kf+V9XGQOLrUHC2cPWJehqbSTkIrcoaTpKTMsqYF9YbE/qBsfjBhujdzr0WdaCnX6KoMAtTrOqA6UtL52y2sr3wGgXbPa+Hv/tQfwJu9s4wC2h8D8UwA5ZuDn+9knnWCLXtAG6sQEqpLUh7djqwWmtgV7jGYvSTyhZjMk+sUt8mM/Erv7MVjuo2ITx+fw7kQYxGdykhUoC50psIxmaXRntsiawTh2dhsJhmIaAWARfa2N/DLY8gyTs6IZwDHiULQYMB4T55BqVrgYXzempxm1bmsbBSvaMP1KqOjmeR6ESQsg5QcoWRlZ27BA0WyEHfsImFKyuLqMb6ukDbhYM6wzQrPorCK9VRZct90mrLBzKnsFFgR0/EBfwgA", "cloud": "data:image/webp;base64,UklGRkACAABXRUJQVlA4IDQCAADwFACdASpgAKAAPrVKnkonJCKhsRx6AOAWiWUAzQTgpiGDBnjsl5cm+7ZCRgpaZUgKRotGlU2i8NfHG6wYrUosMTYDTJkmCBcePGIsI3P3g07KLVjoAAefix7F39e3suh4HJE1VBFt79dEr7Pidie7tZ8uit7/ydFcZpWQs/FfiO6jbvXjhdA1OFZjEDgDIITGlRON/w/onPZr0BUelikLnuFCopfx9gjzk+l8CmfOsAD+21H+3mxGpVdxdwRq7g56nr/k0qaCHH2ZOE/1pSeL0iBOQoCbxopsAWUeZw+ZIkXn5fLWukdSoGt409BR1UyryZWgRszXpc35Ryu8rp7xVIGfZrJHV585Ry6QYuRwxQPahEnqMhx+ycHDBtLulwZNcbWn14WDXVilQ3tWuYuykhv8HChwk11bfGyR1zz2oHNXrxwkbNGTBXnsU2MywWYfcOoWcoMn18n4edN8okd4NaXcesSDcoY8vzIKfIfN84P4HHNahLyuUotQypoH7LAFZTq3ZRl37y6vlM+0Wwb21ej3y65dffUI6jq3KK1dfK1IGgi4Kxr5vZEy08XAvbdQbKJkc80AEMIzp0Uh1u7GyCMdVcWzJNAt9KrpEoRjMqwE2+XPpnayaaO6OuWbatcgpNaGgRUgmiA3l5Ow9dB8/bx68rsLypv30kkmopMM2BC1ry1Ih00QjXwmD5LlvJWB/pyMFtLay+MQSdPadGLtBGGRVnuT+filE0+LhAinyYeuAAA=", "sea": "data:image/webp;base64,UklGRhYFAABXRUJQVlA4IAoFAABQJQCdASpgAKAAPrlKn0qnJCKrsBPNmXAXCWMAxJRRVgt6eU4QqX/cqtp30g2IC6K57czrjn0fp/2GD7eGFNkCTnbuEq1wlC4N0SdeDh/5nTJ5o9G4D5avuxJ0R2Aycy2SS/TOAYseerLQtZIPJdkMtkJHGu3JvAVeA2M3mJrRLKWOCNJ/V3rZiUxwveFdmg9i7M/Ea5wB8pRNln1otGZuwQQ359+Ky8ZaFTa5e18w1LW9vea6Eusw0pgMVT/YA7DGSK5zOBDDvIKDM6L8OBsunmfe0tMOFB88b35nVxIIZ7NF2nYyEazIl+/FV/UmWgR2uq+3A4xX4MuumoQ6UKiqGIsMr+pnt90jrckyo9jK85NHwD5akO4KTIi4poSCQFelf+9DhbscvVgR7acSTfb7FGhAAP7zcLu0p+1zCr7ePyOmHOHWYUI7uDDNdfzAZEDbgQgs57PdGIZuJO/ws9JvRrEFXrzLH4u4+0p5nuqTOjl0Jf8Q7U1AQJotcYq54j/TxgsTMO0SCGt2jqHZuIvVIPgzRuosy8gC1+NTH0LyBXAw3lwRN/nj68aglthuHTWyqQy+ppZVEYKOFUGt/WJXRjnOc+LOWA5vLdnI00gFBpABphu4GzGudUrRLqWvv58gfYDFn912nwo2JyGxjHjAQi/LN+SyQDoTkDypj9I6PX7rtuKqggClB/HSABj1OVWCm9nwqTxOJeoFk70FRtbRQn7iphEC/Yc9BGD6YcS1+kJJMkcMchPsnQ0PaB4zT4JBE+HzelmS1mKklTslm07PMjkkI4Jhr9L3iQ26ICN/qF0t0cipMfT6V+XvD3yAKr3MeImKY+rGvsQHNEfmFHB2TVs3aykoflptJENA9eiKVp6wUqohGAaK1VCLbauKWWl+WBt0seMj30ArTMJ7cok4IygnwjqSfS9SQ6hkKApVYqx71NKp4mMA0qBwy/LJyPbgGtT/W8D5GPpeqz4ds4ULeOwGp0V3XizcN1OGlVjb1g7Pt+CK+OUVLVci3ACzgPlkS4IC7t7oHkFZK2eAqPD+DCoAAB5siR1GVSs6SYMrQP9eoCqeBJrokv9jGjX5Nt8ib5MzM4q3sGj9Osrfo2QEQ17CAgP2+vSL+ETcYZRHJbiaIZj7eXnOadMuN39GPkMEfLzVWOKB9XyKnoFWDKXWH3iMh/Eu/lftEjlc+3Aj1oowVd7iixrQhfoOzXo0ucY+l9speNeDnH2nZRUzre7i6xK+lcUnhGgaGwg6AgJa+BLf6L12morWmbpFRdoQXfQ4NSV8xXBdMMDGV8Q/zfAs9qegXpajo/nZFncJxFy83CmHpKMnR/87LJ8Q0C2UnB8BE/KhyQGdno2OIOlpyjmZvSVPnbFbvtguvJj2ALeQ7dTeeTVhdlS0cvmG2T7ZweFyy0xax+g58HfM3nry1nsLaLM16/awIyUp1DOMoHyerzaVo3dKqkWkuZwFrbaGsQ0VjEC0M9QSRTCOy4UF0kDZ29JNPHA+T3qP85hhDBMA7RliSUgsSPMYJR3IiDmu33ioufw0NyZkkB3AGRNlxGXmQ31GK3a7CXiRk+VrqeQnm7+ew6YRTIfWrv2OKMrRVFPTQf2QWgTyTjXdLaliDaKuLA7RAQ5CYh7tBuFVvkF4tLo4mDUglHf+y3BdrJWZANAH/zToNEAv3DSEzqQ+lfcziFFbnkfLe6/FH+ntI9CKH0Q7AGQnQ1OAAAA=", "pool": "data:image/webp;base64,UklGRlgGAABXRUJQVlA4IEwGAAAwLACdASpgAKAAPrlQoUwnJKMiKRWtMOAXCUytyzGiisMDB9E753pH2/3PG+dvvvW9O4xdLiu8iclWk8bNXu9CtxhSP0tgdIvTU7Ezn3VllMJ2GvuV4pqd/ai6Xj6NCSdOwYPrkmkTtMH9EOgDSBB0VnuGZgjFzB5flOXeWSfauzyvqe/RdHuDh8Db7pa/zWfL8RzOSRDr7nqxeelTg7nEH3rQ6g6A2PBpDc+/56Jxrw9Q3abyCbebP8PgHZeAWC2cSpuLEy+s2gyy0O9lj51I8HVPpo9dAsgIR+158O3PASmmE9SKpmel/F43DXJL989XUPmUF7imytvLaOUhHhcmPyqaKqEzSFQwwvzWZM3tgfbH0ryxr4I4HRP7SstlwBinDZigfycjy7J3gYmWB3JOG0IS61aysCcr+fHhHv61SYSMEC/A5i5roCyVUTEmTTSdL137n0X3aGDikzJrUZiL+zmvXWJkdr4cfAD+h7O/SGR0fhLsEuiw5+cuZuGvq2rzqy2fPv/lmvArfXRyLU3ls7rNqhsZAWnc/PbLyMYIKuCFDr1q9jhsjmQcUpKW1QmW43DdZJ4O9Pg/u0gLgB7DaVw3UWbXOv2GHgxR0478HNsPujH+1A6E7srOgq3o/P8OsG4Tjwk1Qy2K7/PWXwbXR55w9JLhbthFEFrwvDQYHMo4oL52ZrCB/1UFDA86xLv1zET21GL9HCnEsMg4fVClECVyuS9+Uezg831xSHRZeyeir9dV9YsYhuFZppoWpMb5LuSMkTdXa115qzZWDG+JVOCB/32BVA3v9m6kHIUCreKjYOwOj7bCrVdm3E2ttBE9ZGqwHCDD6GkCL6aDj7YHKYtE+C13a8glNe/jxdb1jKA/naVrXiVRoH793T9w7wIDSvZnoNeWf6KmTelV6Wuv26kBYTCEjCUlu+jl/WMWowXhGlj8WLVc3r9R6BezHaHyvPRBGdgEE6z457qYtvDWqlewvDA0y+L7J95EvaPiZ2RQzZlFB+fN8wvgEPAaK5r+Z9b/S2/7hPT7hRweuRThoJhoChrsc97gAFuCECi4KZ6DNbD49yYcTt2824LtzbBfvgxxgwc+7rODF55KQRJoR+JBOPena2r2vkege1IGFGGhKHY8BymqfYpcYOZxuGa6aAA8o5bGnmpY7I9FwQBuRpwEpL4JyNAnwu9JneriQvuKWZK2H93Co9q3aABmiD+/L8YmVHY0hK9v8FmGvoSTNrOCt/NsPgyrcLR2OnOmyJPFfslNvlSg1SILrOSLL47Owu233y+chabqxPuEcUGHkLXUz/fOPOP+0TwDM/I2KziUCXcc03vBtjzKy0btJDtHJpLEAStr3Ss/i785hUWglxRsH/4q3nL0gLTxKAaxUtk620iVVJjBw7t5I5q1BHpz5oXFrVRc9Z2Bq+8UEWKGJtVXLHXMt22wRawCS7sK7/OMhcJBa1YJlQjEZcUM42mNoifFHR57bILStAEMI2TMxYpTHwL9M7xSvLVHaKgQGTmQkGEkG4nuiIvqg1cmfvPSdNEmK7IKj0Iqybigt+NDspwbk3VpIn3IlT6CjOVClkWgGXdu8FDTSz546yvrKVRGaubKYGwZyr+52OB4F2tM1b2CZZ2s7EyT3gowf3ouxS0xKl6FnsmuviF8YXEeQGTpNfIlyYi/zPkj1KjVG4Wbvj5hRANSt99HFEjvUQRQ+IBGSIx42U9soazumSSsR0PfrpU2Kr82/2NUDo15EnLqLFC9QUPpH8FiKGopYGRBk1WXJsxwZOZ81gCeCKhYkP3VQAgIeVHvE/1+qyhjYxyli3damMDSO9xPWxAoOkTIIfOFmNsT92gn5p5kZRnvvz9eH9qTxvqqY+zM+nYLe6y9cL+jsLGDd5tliFfuDnhRGseLbN2FsSfzujRi93NS5JeyfNwolRCaHZo+EZdnragzV+djFQT0rwnPI9HdxDGkNDPFHyfU1xS0pI0N0aMzc5Dcjhe0BNSt/Sb6ZiN1u8rZTkvPNQLsLW3C8VG0Md5cR3T0ocLJFHD7xBdVLR1vyKuHd1ClZmgpudJLuVGk1TRZVIewmcYfANYTBM41GW62+YyqbA1vVaXaUh8sOCgUtVe+d/ufF0v6T3kwAkFd4WbN5G5ZeEHoxiuiuAAA", "satin": "data:image/webp;base64,UklGRnYEAABXRUJQVlA4IGoEAAAwKgCdASpgAKAAPrlSoksnJSMhq9OsoOAXCWMAzmz7EAEdK/vl9o+2gP+mi/wfxYW3q3M5ZOK73YUffi3wJyVFr+qt9Ib/5OJsD6kyZKZieVMqxa5cEB7FxQykuSOP+1UUly+afMZaUFS23OV3ULBcAZgMH166E8re8jdkjf4Rc/K5f1mDagxKhW7o4ROPTufTpsz0ch1hez5xWNh3hE7VG9t2ZOTYX6pISMZZr91tgzwJu2BMW4YyI+9i1Bim8TV8MxmJ1Eu/kGuDKdAyKLJ0nk1xmVnwDPHuyoWQQ8gCfXmXRWp79T6BxIVyGz4DRWl320lsqI4f28m8qGJF+GYZOOhlz0FAN3ayo8RrZClkI0PO8mMRTSQBi/9cPDgI6gwkEqA7jrF39O14XQ/2eSU/2pN+voyddjzGP8FNEV2pMMaSJ2RbbVxbazfWyMqwgNkoJIj3zOFjDGmoAP7LScFAVl4vXU5DQPHTYAV/F2EOMv1A5cMytv4F1uKaYs5nfJRFJOJEW0FTklTQ0uVd6VWszrNLr3iHgUiK/AHKtO2UuE4MgwtoInqi067s7GaflRNPHJ9g13SNVZRw82vC7KdacVI3tuWday2jsYjRO7MYvUo6NJF5955YGUTO6HwvYaVKGHHY2q270VguZBzoC/RDmULFR33mI0qVcWjUYwvdGxTH+uBqBPYah3tCd+Qacb4BJ4Z58zuY3I/OKFmowPSvYYbsHEF1zuacU1Z3coe6pXeMeryumCs8kmzwI5T3Z+qm8MpQfLBohfpE5AEPbV0lpJ2rxhEZJE8pVaLFe5lOHd6lNyDWgMYM86p/LR39f6zZ75GEOT7wI3JgU7YKfnpBJ9ybyp6AAoDMLO20H0UNhjqzwjUodq9jJUTBeVUn/zM4SuP8NJH5CvBCzTDXmvCLlRwbCxrwFIeiOn4kARCpu5EZg3diHD5QKg0Djtg88KgovpwNwkNfLoTSzOquiE8d/wm3wMIptVXGlJKoIyroj4P2SnN2Az0gtkV+XuPb/SLUOZdFz97QRzx5RA34Ww+JQGlCokaS4NGgCRbpZCaPQope8kRGVxnttZ1y7jNSp5iNwYo/D8i18suOohPhmHYndlwGFvX1UCUuwNZj/oFkU6N0xCBcSQeiAWtf4kdwrVJfECBOvP7+Z2wCeH/FmU0E0py5vZNCySShiiJpBqIew54GNqjsFP/7o6AdbQ8YGAUS4nDIrb5m8zpDRzYrMLlMdRveBxaT5B9B5LB173Z3Zl8f8OO4fV8kie4Iu0g3jXdN6A5CNNbHGQpWEP2N26+Bv5CMU67taYrgr0QCnDmr6zGpXjDWdHCWX7pSNI5wOBn5D08FbRcUGk30JqoHfp7uDbtoWIZc1zn7YXdCMUZYF1uAG5N1bM1W+yst7fws5dyRN6492+PNqivtTC4vzeY3nm978WWpQPLNlDlblKLbNhvhHUUhPJsmtUk5xvtPH4NXZH4+b9Ys4UkBwB8cp1M5hQ9ob2fDdr6IAA==", "disco": "data:image/webp;base64,UklGRjYEAABXRUJQVlA4ICoEAABwFwCdASpgAKAAPrlYok4nJSKiJfi68OAXCWcA0s3f/HFX0PG23bQet9G4bhHQ4b1yzZR8IrnT3n0RCJGLuaAymkTQZhud9nTSwpl7gK/eMaMWTHlFmOOKrvL0tgMmRDjt3KHuMZ0hhBthf5gSxF//CjiVlxhodISoNXJvOOzygG62imxNQFEj0a2UI1Bda6AAlwsf+WYfC48Hn6eSUy//7Gdk5jakp9mdXVWpFqRYEfzgfWMihEFyKK4spNy/zxjSy7YAAP7w5o5MhmCLifAZYQBU/6P+a3ysGnUPUgX9JgKp2e0lCVfCH7Gy6FUJv7wPLFsZXzYQpANh2DK1rCKsys1snKzrlcHlolu40DcV7oG3lfeBdpOE/td2tq6+/j3i16T0Sgm1G8xcTWf0xbC6uOBTQj8tJf7DmRDDFSBm+0qVqtr7gSqVMjegZGsA+XI1RmyoCa0mXTRjir4Pm84BS3LYfnYladXjN+5Hx1p056OYmf/fOmCLZbE+GtWS1yLkuIcDPXlhQiNRs3FedmAqn2Y2DGZJ7XwNKO63oOIyuRaDlCo6od0tA3v517jgjvF4rlPEqvzpMfYT/Wz69w3c+JW28cVeNhCsKJTjVgnAT4VQwEXEGbRPg5eTlR0/Me8QIfVTl6E+bz61LFCO9fNyXSJp/WMnMso/2OtNtN3N20F4S3Mwt1O2IWeKrD3Wxtp2snAL+dWtyB6NvhCeswXoe9Ta1hvLTOw+DwZiJaM/JMxpMQspspDAMjRNe6nWJ8XpJo+Mb/+v1JayduXuOUI+AU5YV42X9oKIg+NIlDMO9beXyYhJVZmg2TKpsWO5LI6XFzlKxOBNnCRYui9mVWTh7nMIVZRMz8kicFtPranCz2agJ963fXUB5bmFpo4Q3vW83J6JOLL883jn2pJWqhtHUSOqGlLFvdJNKhc4+j4FvsHJlfveV91+ZGEW3mDNDcKoLj5BhNMTAflvA6WRn9FnVRJ1za+/06T/Lk6HOgDK2UWd7N+2QxkUO5kvxJ0UxpvfHYHyF04XhnZc93SxkOpiMN8D7q2/ZDQkdJmPBqBQ2h8xV0/jXfK+HCo7W2+x0zZrWodAJGaLyzH0TzT/GcPmLPn1L0cqDaBuUcHpMDFBTzc/mWwHrqmQpm1Kw0PSaD1eImAOeu4AWZ9rkmmPzgGl3cJtNEXl/0yrK2SW2n38gUL7wY5BEbk3YFbRYyJLoAA3f9KQCyEl7olN2bPRg7ms3dKvFjRP7lpPqQhZniqBavtM71jKLA+Mig2VDqP+Wo1OU75H3qNydpDaDXTusvhTFBzzu1KLQYYU1I58TWQX/N+Z3HF/Z2rnHIU29OJdkwDSAc4JgL8maMOllc4514DTAIrsVzdI79TJZ/ygaNO23CfsMLQqcZoWmBv0mjxV0wMDV8SfMn6v4QAA", "sky_m": "data:image/webp;base64,UklGRlYCAABXRUJQVlA4IEoCAABQFwCdASpgAKAAPrVOnUonJKYhsZspyOAWiWUAynEGUPfPVfYTymAwUA6srUM6pXM0doE654FnRklvi9P/Mk3Ywx0G1/X3Sfo9IUsv0M/LFiF33osRcixP+AklXubNUatdDqGm9NbuRhX1RgmL9YrzO/SIBuG/bgWFKP7aZoPPEPqJmh5Ji7xrPMrhQ28Vfo0yEj0Xxr9PoSPL7Ya3pR9oiXEXPmjbez/dCHxmA0BSTkCbeMnsq6QcjAS5bkAVdSU4PgAA/uAlfkdP2tID9VYdmyVQNrKx9hWHXuSpCZrXDjEJjb00hkBoEiiPwn0b1rgeJrgNZttvDgn2w4kjfyu8KVcUnRKneF0l8gin9jgHpqVLgjhqofN0ms8o9hZiF8mgnttSmaIdLCRXvDd2wkiMldp2I9xXoX02pHOFVQQddZHMZbA+oCiIgeC1VTje8E8lJ1jTwbJZEOhtLQhxXedBE2eypztDosj6VqZe9xuNvuGlPNS7F2Wl4w08xuGwIYRGi8ka1KJr3syBc6Ru2FYW0QRmBuTBFmHe3ojMw+11o76SliSNP01VhIrK2BXRQC7YDUbfcX+s6ovnlaACs4w9rtGuM6TQR+2Lnjh0U6KUYfq8WlseY9KxPOGEOHk0mS/GeDPu5mfnITrQ2X+ZDeyfOCTFNZOnsigsc1+zyJ09Nb0tRgQ5rTVpkaHwvjUWKZYHZHzaYveMUnAHZQ7woI1apikZ88Iyem7znQKSkOGiMiDNPDGCFwOhkXVbUdAWSLTxk4SwWuGDQ/AA", "sky_d": "data:image/webp;base64,UklGRsICAABXRUJQVlA4ILYCAABwFwCdASpgAKAAPrlSoUoppSMhr3p6UTAXCWMAzjZeX166FqpomfVK5Zub9wTKtqHTOf2EJ4YAYlAB2VQ5tGrcWWFhhET2n+lEEd41W3pRxn2dDLBLtl2+/EvgnV3XN1NIh4H+qBKMTpy2Ryk6yOrKiyZIEd3xbSlcQuI+BODz4wQ21WOPuEi4UApwJB9GLxxgdVmt3rjcn7ldp3bZHsE4DvqM/505xadlGGL+r1iNN5AV6E9RVrs0rdrPu5Y/L48BrsIAAP7E7/+CC9qPq7HD/gPd/zlOrqKbulk34fZVith2KiNt14/JclDduhylJHkrCredg8jQkNu7nO/waFn92fzSle29GZJgW5YoqT33k/Z+u60+DOxak9qbhYQeONIGGwMQPOHyAe6AHGlVm2jfKUBogfDzMkQVsqDFjAa06wKvxQwVpuD7SK5Ow0Kjz+vdgFuPo152oNqln/4YCGm2CCTkuHm3jSxX+jLufB2N+pwbmGqLFUJLP7W1jTjMKQCCPRvagrlOrA8EHv4oZrn4Q1E55RnYIPDXgGc7cYzn3ohc2S4FpSC704tQm4kkRW+fUB6ZJose1jMKzMNnE46HyAYnKIymhmKV/OD9wm68E0Hx3CTYSU5Ixddj9YqiXXd1OpXwsdzNjv8oBmlOilTXAlQS1EjLqBNjUz4gpFphszHKV2rfmdsofEmBQvzfW8ZJU3w/AkevtIFWSSh4DsUZaW27uZ3kJVkf35VKO8HYZpFsS4n+ebYTsyg4ra9e7Y0gmfJ3uOhTbdNaqkdvrYuyKxgxhpQRfwtTjw+n7fUUZOaXuskDo6YzcyizKJRqlc/OKhSBA9R+R+o/XqxcFwtBa5qCSMaklSXwiD0NjQAYMTI6erp11xRvbUqJPk3MbJsGwBPhl6wNSD3AA/gwvFRqAAAAAAAA", "sky_s": "data:image/webp;base64,UklGRkACAABXRUJQVlA4IDQCAAAwEwCdASpgAKAAPrlUoUquJSqhrfgKmcAXCWMG+OiFz9t1tmjTwvojmY3jEUCCaBEpDYxk35VL2cSnqIkFkOUGBt1Jv0K5TI+4wgmBJO3X6YhlEKsPWudGhziqO2FqzcEh5erS+S9xwZNIvXZzUw+pW4PgZHAGJfn6rC2ZgWIEC0pblEpyqSZC/OU3EYucFhO7UW4dUQ0jPU60sg2g6+FDgqAA/tYx/qVmzjJyY57i6wYZcXdLmDTPvrCirr7rlm/Po7eoPUtFzrMGXk2knjCfXNRI7aFmOJ5kHaczEJck6irVy4dpaFxjcn6O1itZMKpVeHnYZWUj3PhsAbx4Bpt3Pzz3KPNHZ9lyKLJ2k+BkZPGwXvhMYllSzt8ltUdHRUXDUzn/cR0hocX83cKJr3XsD9UW3BnxzDZsD+2N2XI1vv7Yx5Cd/tl08ou3odcxCCR/+lGo5apJGExg2lxQws5RpOJGStdsw7d3mtsbYYJdyczNvd8Fn7BgYVyRGzenn7IQfiJCn1F7xIHdOctyzS9qDGFooSV8Vn7S+JMKXT3LXfI97TWZSi0xA05f4NBMmchYY1Xr2AC6oZE6MsIgFHIxLqsOaK+rX1KgtWxBBMqW/8FWfkH45VWQoFDH/XjVI0YYs+ILdDq8b4OUOyIxegktUEWMND4P1Dz3bJKEBFVzILuiATNOtBXQKVWgM2hVwAl04B1Z34FXNII03DrQUnl8SVaEsLYpFgVuIVACwAAABQAAAAA=", "sky_n": "data:image/webp;base64,UklGRuQCAABXRUJQVlA4INgCAAAwGwCdASpgAKAAPrVOnEonJKKks7fJCOAWiWkA02J2UIqc63mWM1RoVbqUMmnf0vl1KmUxbph7nSHp9MuX0RACIjADtllMZkfov3g4Fgjq/nFms0P12xILvyc14o/057oi68NcVnGqvExU1BVwGEXXGS5Wqz6OwONrWZJ5bHsmqsXQ+1ghFUVv0r4MPOBTd0RIWEGK5ZS3RBNqXCRwQUjU6OVkH3fwth+lgad38oHv+zt3+nXmZ0fMCFJVUtomoZNgURmivQxuHIemoDVnK/hM0oiAii6Oys7kTZ/oVtl1KVAAAP7wOEPdJ+p/otu/Uue5mI+U5ybzV/IILbm7biPLJGFSPNJ8SVlpzwun1eA27O1el0+at/vfTHPDiBAgIrTYukZV7REvNSu8OVNtOYi0+z/6vA8ReOasl/9azRaBCErwXWKl+FvyWsCjTVendjzucJOFdI2Cd7c2XBP7USto9FMVgLl2RScRQ0YFp3jG/lVDfZO7ivjl3aUIXIL7DlPFTX1gSZC3MJqcn/Uq98p/q6GI1zsXCIsQtp0Hc47hbrGX6+Ohmc4oB4rEkyhyNy9VwMX6NyRVeKrLrE83IXBJ3t34JWufYIjN4gVRuzjC8no/dNssowqhyHdDqwFOoG5XVgeCcm6f98lYk2yBbbyPyKFyTxeNYFrBjatlS+38LkQOKQg4kRZg50kXYCbbTdLIIfLNTg7PxdfJ5x+SAy9u/BoCVQ1cfxr6+ByBKDC5RWuBv0S5NSc86NYUHp7+U5QbjBCvJymhquuXiROPas9PyOAopNmCrB7xsO8SJaHcdgSI6PyeU8/BmazRyKfMsrSuR3oMEq3MzzDz/qQ1KxdhCqk3+olDMOrgGPnYdc+SxfFN+i/FcZ66nNGlLJyeuGQt7t9AWk3mUuqDBc75d5qXdRWxIklcnaI0L4qJ7hXmtOoVkNT+JJqglbDmRtHPZZ7KeBA20eAAAA=="};
// ===== 내 폰: 채팅 안의 작은 카드와 배경 =====
const P = { heart: '<path d="M12 19.800C7 16.200 4 13.200 4 9.500A4.100 4.100 0 0 1 12 7.600a4.100 4.100 0 0 1 8 1.900c0 3.700-3 6.700-8 10.300z"/>', red: '<path d="M5 5h14v10H11l-4 4v-4H5zM9 9h6M9 12h4"/>', sms: '<path d="M12 4c5 0 8.500 3 8.500 7s-3.500 7-8.500 7c-1 0-2-.1-3-.4L4.500 20l1-3.600C4.200 15 3.500 13.200 3.500 11c0-4 3.500-7 8.500-7z"/>', ppl: '<circle cx="9" cy="8" r="3.300"/><path d="M3 20c.5-4 3-6 6-6s5.500 2 6 6M16 5a3 3 0 0 1 0 6M18 14.500c2 .8 3 2.700 3 5.500"/>', cal: '<rect x="4" y="5.500" width="16" height="14.500" rx="2.500"/><path d="M4 10h16M8.500 3.500v4M15.500 3.500v4"/>', pic: '<rect x="4" y="5" width="16" height="14" rx="2.500"/><circle cx="9" cy="10" r="1.500"/><path d="M4.500 17l5-4 3 2.500 3-3 4 3.500"/>', note: '<path d="M6 4h9l4 4v12H6zM9 10h6M9 13.500h6M9 17h4"/>', eye: '<path d="M3 12s3.500-6 9-6 9 6 9 6-3.500 6-9 6-9-6-9-6z"/><circle cx="12" cy="12" r="2.600"/>', wall: '<rect x="6" y="3" width="12" height="18" rx="3"/><path d="M6 16l3.500-4 3 3 2-2 3.500 3.500"/><circle cx="14" cy="8" r="1.400"/>', up: '<path d="M12 19V6M6.500 11.500L12 6l5.500 5.500"/>', cm: '<path d="M5 5h14v10h-8l-4 4v-4H5z"/>', pin: '<path d="M12 21s6.500-6 6.500-11a6.500 6.500 0 0 0-13 0c0 5 6.500 11 6.500 11z"/><circle cx="12" cy="10" r="2.300"/>', bk: '<path d="M15 5l-7 7 7 7"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', plus: '<path d="M12 5v14M5 12h14"/>', go: '<path d="M9 5l7 7-7 7"/>' };
const svg = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${P[k]}</svg>`;
const DARKINK = { cake: 1, cherry: 1, macaron: 1 }, SKY = ["sky_m", "sky_d", "sky_s", "sky_n"];
export const hourOf = (t) => { const m = /(\d{1,2})\s*[:시]/.exec(String(t || "")); if (!m) return 22; const h = +m[1] % 24; return /PM|오후/i.test(t) ? (h % 12) + 12 : /AM|오전/i.test(t) ? h % 12 : h; };
export const skyOf = (t) => { const h = hourOf(t); return h >= 6 && h < 11 ? "sky_m" : h >= 11 && h < 17 ? "sky_d" : h >= 17 && h < 20 ? "sky_s" : "sky_n"; };
// 시각은 24시간으로 보여 준다. 저장된 글은 그대로 둔다
export const h24 = (t) => { const two = (h, pm, m) => `${String((+h % 12) + (pm ? 12 : 0)).padStart(2, "0")}:${m || "00"}`; return String(t || "").replace(/\b(0?[1-9]|1[0-2])(?::([0-5]\d))?\s*([AP])\.?M\b\.?/gi, (_, h, m, x) => two(h, /p/i.test(x), m)).replace(/(오전|오후)\s*(0?[1-9]|1[0-2])(?::([0-5]\d)|시(?:\s*([0-5]?\d)분)?)/g, (_, x, h, m, k) => two(h, x === "오후", m || k?.padStart(2, "0"))); };
export const bare = (t) => /\d{1,2}[:시]\s*\d{0,2}/.exec(h24(t))?.[0].replace(/\s/g, "") || String(t || "");
function setupWall(send) {
  let wall = { id: "cake", ink: "", dim: 0, pos: 50, mini: false, mine: [] }; const got = new Map(), asked = new Set(), subs = new Set(), tell = () => { for (const f of subs) f(); };
  const real = (id, time) => (id === "sky" ? skyOf(time) : id);
  const thumb = (id) => TH[id] || wall.mine.find((x) => x.id === id)?.th || TH.cake;
  function image(id, time) { const k = real(id, time); if (got.has(k)) return got.get(k); if (!asked.has(k)) { asked.add(k); send({ type: "ph_pic", id: k }); } return thumb(k); }
  function inkOf(w, time) { return w.ink || (DARKINK[real(w.id, time)] ? "#5a0f26" : wall.mine.find((x) => x.id === w.id)?.ink || "#ffffff"); }
  const lit = (c) => { const n = parseInt(c.slice(1), 16); return (n >> 16) * 0.3 + ((n >> 8) & 255) * 0.59 + (n & 255) * 0.11 > 150; };
  return {
    get: () => wall, on: (f) => { subs.add(f); return () => subs.delete(f); }, thumb, inkOf, lit, load: () => send({ type: "ph_wall" }),
    paint(node, w, time) { const s = `url("${image(w.id, time)}")`; if (node.__pn !== s) { node.__pn = s; node.style.backgroundImage = s; } node.style.backgroundPosition = `${w.pos}% ${w.pos}%`; node.style.setProperty("--pd", String(w.dim / 100)); },
    message(m) {
      if (m?.type === "ph_wall") { if (m.wall) { wall = { ...wall, ...m.wall }; tell(); } return true; }
      if (m?.type === "ph_pic") { if (m.src) { fetch(m.src).then((r) => r.blob()).then((b) => { got.set(m.id, URL.createObjectURL(b)); tell(); }).catch(() => { got.set(m.id, m.src); tell(); }); } else asked.delete(m.id); return true; }
      return false;
    },
    dispose() { for (const u of got.values()) if (u.startsWith("blob:")) URL.revokeObjectURL(u); },
  };
}
// 답장 끝에 붙던 큰 폰은 숨기고, 맨 마지막 것만 작은 카드로 보여 준다. 저장된 글은 그대로다.
function setupCard(ctx, wall, open) {
  const sheet = new CSSStyleSheet(); sheet.replaceSync(CARD_CSS); const watched = new Set(); let chat = null, last = -1, frame = 0;
  const txt = (r, q) => r.querySelector(q)?.textContent.trim() || "";
  const read = (ph) => ({ date: txt(ph, ".top span"), time: txt(ph, ".ck"), place: txt(ph, ".pl"), turn: /^T-?\d+$/.exec(txt(ph, ".top span:last-child"))?.[0] || "", post: txt(ph, ".nt:not(.sms) i") ? { sub: txt(ph, ".nt:not(.sms) b"), title: txt(ph, ".nt:not(.sms) i") } : null, text: txt(ph, ".nt.sms b") && txt(ph, ".nt.sms i") ? { n: txt(ph, ".nt.sms b"), text: txt(ph, ".nt.sms i") } : null });
  const el = (t, c, s) => { const n = document.createElement(t); if (c) n.className = c; if (s) n.textContent = s; return n; };
  function build(d) {
    const w = wall.get(), b = el("div", "pnc"); b.setAttribute("role", "button"); b.tabIndex = 0; b.setAttribute("aria-label", "폰 열기"); b.__d = d;
    if (w.mini) { b.classList.add("mini"); const q = el("div", "q"), n = (d.text ? 1 : 0) + (d.post ? 1 : 0); q.append(el("b", "", h24(d.time)), el("span", "", d.date)); b.append(el("div", "p"), q); if (n) b.append(el("div", "c", String(n))); b.insertAdjacentHTML("beforeend", svg("go")); }
    else {
      const t = el("div", "t"), c = el("b", "", bare(d.time)), s = d.text || d.post; t.append(c, el("span", "", d.date)); b.append(t);
      if (s) { const n = el("div", "n"), i = el("span", "ic"), x = el("span"); n.dataset.go = d.text ? "sms" : "post"; i.style.setProperty("--i", d.text ? "#4fa877" : "#ec5a48"); i.innerHTML = svg(d.text ? "sms" : "red"); x.append(el("b", "", d.text ? s.n : s.sub), el("em", "", d.text ? s.text : s.title)); n.append(i, x); b.append(n); }
    }
    b.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); open(d, e.target.closest?.("[data-go]")?.dataset.go || ""); });
    b.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(d, ""); } });
    return b;
  }
  function dress(b) { const w = wall.get(), t = b.__d.time, ink = wall.inkOf(w, t), m = b.querySelector(".p"); wall.paint(m || b, w, t); if (!m) { b.style.color = ink; b.classList.toggle("lit", wall.lit(ink)); } }
  function run() {
    const id = ctx.composer.getState().chatId; if (id !== chat) { chat = id; last = -1; }
    const all = [], dark = document.documentElement.getAttribute("data-theme-mode") === "dark";
    for (const h of document.querySelectorAll("[data-lumiverse-html-island]")) { const sr = h.shadowRoot; if (!sr) continue; if (!watched.has(sr)) { watched.add(sr); so.observe(sr, { childList: true, subtree: true, characterData: true }); } const ph = sr.querySelector("details.ph"), row = h.closest("[data-message-index]"); if (ph && row) all.push({ h, sr, ph, i: Number(row.dataset.messageIndex), row }); }
    if (watched.size > 300) for (const s of watched) if (!s.host.isConnected) watched.delete(s);
    if (!all.length) return;
    const top = Math.max(...all.map((x) => x.i)); let bottom = top >= last;
    if (!bottom) { let s = all[0].row.parentElement; while (s && !/auto|scroll/.test(getComputedStyle(s).overflowY)) s = s.parentElement; bottom = !!s && s.scrollHeight - s.scrollTop - s.clientHeight < 300; }
    if (bottom) last = top;
    for (const x of all) {
      if (!x.sr.adoptedStyleSheets.includes(sheet)) x.sr.adoptedStyleSheets = [...x.sr.adoptedStyleSheets, sheet];
      const old = x.sr.querySelector(".pnc"), show = x.i === last; let moved = false; x.h.toggleAttribute("data-pn-dark", dark);
      if (show) { const d = read(x.ph), k = JSON.stringify([d, wall.get().mini]); if (!old || old.__k !== k) { const n = build(d); n.__k = k; if (old) old.replaceWith(n); else x.sr.append(n); dress(n); moved = true; } else dress(old); }
      else if (old) { old.remove(); moved = true; }
      const alone = [...x.sr.children].every((n) => n === x.ph || n.tagName === "STYLE" || n.classList.contains("pnc")); if (x.h.hasAttribute("data-pn-off") !== (!show && alone)) { x.h.toggleAttribute("data-pn-off", !show && alone); moved = true; }
      if (moved) x.sr.dispatchEvent(new Event("load"));
    }
  }
  const safe = () => { try { run(); } catch (e) { console.warn("[폰 화면] 카드를 그리지 못함", e); } }, so = new MutationObserver(safe), bo = new MutationObserver(safe);
  bo.observe(document.body, { childList: true, subtree: true }); const to = new MutationObserver(safe); to.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme-mode"] }); const off = wall.on(safe); safe();
  return { run: safe, dispose() { so.disconnect(); bo.disconnect(); to.disconnect(); off(); cancelAnimationFrame(frame); for (const s of watched) { s.adoptedStyleSheets = s.adoptedStyleSheets.filter((x) => x !== sheet); s.querySelector(".pnc")?.remove(); s.host.removeAttribute("data-pn-off"); s.host.removeAttribute("data-pn-dark"); } } };
}
export function setup(ctx) {
  const composer = ctx.composer, size = setupSize(), offs = [ctx.dom.addStyle(CSS + PN_CSS + MIX_CSS), size.dispose];
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text !== undefined) n.textContent = text; return n; };
  const root = el("div", "phx"); root.hidden = true; root.setAttribute("role", "dialog"); root.setAttribute("aria-modal", "true"); root.setAttribute("aria-label", "폰 화면"); document.body.append(root);
  let chat = null, open = false, people = [], en = {}, phones = {}, fresh = {}, busy = [], edits = {}, ko = false, loading = false, need = false, error = "", who = "", sheet = "", view = "", editing = null, asking = false, extra = {}, defaults = {};
  const seen = new Set(), art = setupArt(ctx), inChat = setupChat(ctx, el, art, (v) => { ko = v; render(); });
  const dark = () => document.documentElement.getAttribute("data-theme-mode") === "dark";
  const cid = () => { try { const c = ctx.getActiveChat(); return c.chatId === chat ? c.characterId || "" : ""; } catch { return ""; } };
  const send = (m) => ctx.sendToBackend({ chatId: chat, characterId: cid(), ...m });
  const ic = (n) => { const s = el("span"); s.innerHTML = ICON[n]; return s.firstElementChild; };
  const button = (cls, text, fn, label) => { const b = el("button", cls, text); b.type = "button"; if (label) b.setAttribute("aria-label", label); b.addEventListener("click", fn); return b; };
  const all = () => [...people, ...(extra[chat] || []).filter((n) => !people.includes(n))], label = (n) => n || "아무나", app = (id) => APPS.find((a) => a[0] === id);
  const first = (n) => String(n || "").trim().split(/\s+/)[0].toLowerCase(), koOf = (w) => Object.keys(en).find((k) => first(en[k]) === first(w)) || Object.keys(en).find((k) => first(w).length > 2 && en[k].toLowerCase().startsWith(first(w))) || w;
  const faceOf = (n) => art.get(chat, `${koOf(n)}:프로필`) || "";
  function face(n) { const f = el("span", "ph-f"), src = n && faceOf(n); if (src) { const i = el("img"); i.alt = ""; i.src = src; f.append(i); } else if (n) f.textContent = n[0].toUpperCase(); else f.append(ic("dream2")); return f; }
  function icon(a, badge) { const i = el("span", "ph-i"); i.style.setProperty("--i", a[4]); if (a[5]) i.style.setProperty("--j", a[5]); i.append(ic(a[3])); if (badge) i.append(el("b")); return i; }
  // ===== 내 폰 =====
  let page = "", pick = "", now = null, feed = [], opened = {}, plans = [], sub = "", rbusy = [], post = "", draft = null, say = "", homeAt = -1, tip = "", koTap = new Set();
  const wall = setupWall((m) => ctx.sendToBackend(m)), inks = ["#ffffff", "#5a0f26", "#ffc9d8", "#17151b"], lockSeen = new Set();
  const news = (k) => { try { return JSON.parse(localStorage.getItem("pn-seen") || "{}")[`${chat}|${k}`] || ""; } catch { return news[`${chat}|${k}`] || ""; } };
  const saw2 = (k, v) => { news[`${chat}|${k}`] = v; try { const o = JSON.parse(localStorage.getItem("pn-seen") || "{}"); o[`${chat}|${k}`] = v; const e = Object.entries(o).slice(-80); localStorage.setItem("pn-seen", JSON.stringify(Object.fromEntries(e))); } catch { /* 이 창에서만 기억한다 */ } };
  const newText = () => !!now?.text && news("t") !== now.text.text, newPost = () => !!now?.post && news("p") !== now.post.title;
  const pic = (k) => { const s = el("span"); s.innerHTML = svg(k); return s.firstElementChild; };
  const tile = (k, c, j) => { const s = el("span", "pn-i"); s.style.setProperty("--i", c); if (j) s.style.setProperty("--j", j); s.append(pic(k)); return s; };
  const go = (p) => { page = p; error = ""; tip = ""; sheet = view = ""; editing = null; pick = ""; koTap.clear(); render(true); };
  const TILES = [["red", "Reddit", "#ec5a48", () => { if (now?.post) saw2("p", now.post.title); go("reddit"); }], ["sms", "Messages", "#4fa877", () => openSms("")], ["ppl", "People", "#5fa3d9", () => go("people")], ["cal", "Calendar", "#ffffff", () => go("cal"), "#d92f62"]];
  // 책장에 있는 책을 폰 위에 연다. 닫으면 폰으로 돌아온다
  const openBook = (id, arg) => { if (shelfHas(id)) window.__rpShelf.open(id, { ...arg, from: "phone" }); };
  const SOCIAL = ["heart", "Social", "#f26b3a", () => openBook("social_feed")];
  const openWall = () => { const w = wall.get(); draft = { id: w.id, ink: w.ink, dim: w.dim, pos: w.pos, mini: w.mini }; go("wall"); };
  const theirs = (n) => { go("apps"); if (all().includes(n)) who = n; render(true); };
  // 문자는 '내 단축어 + 문자' 확장이 연다
  function openSms(name) {
    if (now?.text) saw2("t", now.text.text);
    const t = el("button"); t.type = "button"; t.hidden = true; t.setAttribute("data-ph", "sms"); t.setAttribute("data-n", name || ""); document.body.append(t); t.click(); t.remove();
    if (!document.querySelector(".sms:not([hidden])")) { tip = "문자를 열려면 ‘내 단축어 + 문자 + 유저노트’ 확장이 켜져 있어야 해요."; } else tip = ""; render();
  }
  function openPost(title) { if (now?.post?.title === title) saw2("p", title); go("post"); post = title; if (!opened[title]) { rbusy = [...rbusy, title]; send({ type: "ph_rpost", title, sub: subOf(title) }); } render(true); }
  const subOf = (t) => feed.find((p) => p.title === t)?.sub || sub || "";
  function openCard(d, to) { show("home"); if (chat === null) return; now = { with: [], plan: "", memo: "", ...(now || {}), ...d }; if (to === "sms") openSms(d.text.n); else if (to === "post") openPost(d.post.title); else if ((newText() || newPost()) && !lockSeen.has(`${chat}|${d.date}${d.time}`)) go("lock"); else render(true); }
  const bar = (dark) => { const s = el("div", "pn-s"), r = el("div"), x = button("", undefined, shut, "닫기"); x.append(pic("x")); if (page === "home" || page === "lock") { const w = button("", undefined, openWall, "배경 바꾸기"); w.append(pic("wall")); r.append(w); } r.append(x); const c = el("span", "", page === "lock" ? "" : bare(now?.time || "")); if (page !== "lock" && now?.date) { const g = el("small", "", now.date); g.style.cssText = "margin-left:7px;font-size:12px;font-weight:500;opacity:.72"; c.append(g); } s.append(c, r); return s; };
  const homeBar = (fn, label) => button("pn-b", undefined, fn, label);
  const head = (title, back, right) => { const h = el("div", "pn-h"), b = button("", undefined, back, "뒤로"); b.append(pic("bk")); h.append(b, el("b", "", title), right || el("span")); return h; };
  const koBtn = () => { const b = button("", "한국어", () => { ko = !ko; send({ type: "ph_ko", on: ko }); inChat.setKo(ko); render(); }); b.setAttribute("aria-pressed", String(ko)); return b; };
  const two = (node, t, id) => { if (t.ko && (ko || koTap.has(id))) node.append(el("span", "ko", t.ko)); return node; };
  const wait = (t) => { const z = el("div", "pn-z", ""); z.setAttribute("role", "status"); z.append(el("i"), document.createTextNode(t)); return z; };
  const bigNum = (n) => (n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1).replace(/\.0$/, "")}k` : String(n)), votes = (up, n) => { const v = el("div", "pn-v"), a = el("span"), b = el("span"); a.append(pic("up"), document.createTextNode(bigNum(up))); v.append(a); if (n !== undefined) { b.append(pic("cm"), document.createTextNode(bigNum(n))); v.append(b); } return v; };
  // 방금 쓴 토큰과, 폰 화면에 쓸 AI 고르기
  let spent = null, conn = "", links = [];
  function useRow() {
    const d = el("div", "pn-use"), l = el("label"), s = el("select"); if (spent) d.append(el("p", "", `방금 쓴 토큰 ${spent.i.toLocaleString("ko-KR")} → ${spent.o.toLocaleString("ko-KR")}`));
    s.setAttribute("aria-label", "폰 화면에 쓸 AI"); s.append(new Option("본편과 같은 AI", "")); for (const x of links) s.append(new Option(x.name, x.id)); s.value = conn; if (s.selectedIndex < 0) s.value = "";
    s.addEventListener("change", () => { conn = s.value; send({ type: "ph_conn", id: conn }); }); l.append(el("span", "", "폰 화면에 쓸 AI"), s); d.append(l); return d;
  }
  const faces = () => { const f = el("span", "pn-fs"); for (const p of (now?.with || []).slice(0, 3)) f.append(face(koOf(p.n))); return f; };
  const notes2 = () => { const n = note(); if (tip) { const e = el("div", "ph-e", tip); e.setAttribute("role", "alert"); n.push(e); } return n; };
  const wallEl = (w) => { const n = el("div", "pn-w"); wall.paint(n, w, now?.time); return n; };
  function lockPage() {
    lockSeen.add(`${chat}|${now?.date}${now?.time}`);
    const k = el("div", "pn-k"), s = el("small"), n = el("div", "pn-n"); s.append(pic("pin"), document.createTextNode(now?.place || "")); k.append(el("p", "", now?.date || ""), el("h1", "", bare(now?.time || "")), s);
    const add = (i, c, t, r, m, fn) => { const b = button("", undefined, fn), x = el("span"), h = el("b", "", t); h.append(el("i", "", r)); x.append(h, el("em", "", m)); b.append(tile(i, c), x); n.append(b); };
    if (now?.text) add("sms", "#4fa877", now.text.n, "now", now.text.text, () => { go("home"); openSms(now.text.n); }); if (now?.post) add("red", "#ec5a48", now.post.sub, "now", now.post.title, () => openPost(now.post.title));
    const f = el("div", "pn-f"), w = now?.with || []; if (w.length) f.append(faces(), el("span", "", w.length > 1 ? `${w.slice(0, -1).map((p) => p.n.split(" ")[0]).join(", ")} and ${w[w.length - 1].n.split(" ")[0]} are here` : `${w[0].n.split(" ")[0]} is here`));
    return [bar(), k, button("pn-tap", undefined, () => go("home"), "홈 화면 열기"), n, f, homeBar(() => go("home"), "홈 화면 열기")];
  }
  function homePage() {
    const g = el("div", "pn-g"), a = button("", undefined, () => go("people")), b = button("", undefined, () => go("cal")), w = now?.with || [];
    a.append(el("small", "", "With you")); if (w.length) a.append(faces()); else a.append(el("p", "no", "Just you")); a.append(el("p", "", now?.place || "")); b.append(el("small", "", "Up next"), el("p", now?.plan ? "big" : "no", h24(now?.plan) || "No plans")); g.append(a, b);
    const tiles = shelfHas("social_feed") ? [TILES[0], TILES[1], SOCIAL, ...TILES.slice(2)] : TILES, d = el("div", `pn-a${tiles.length > 4 ? " five" : ""}`); tiles.forEach(([i, t, c, fn, j]) => { const x = button("", undefined, fn); x.append(tile(i, c, j), document.createTextNode(t)); if (i === "sms" && newText() || i === "red" && newPost()) x.append(el("em", "", "1")); d.append(x); });
    const m = now?.memo ? [el("div", "pn-o", now.memo)] : [], e = notes2(); for (const x of e) x.style.margin = "12px 18px 0"; return [bar(), g, ...m, ...e, d, homeBar(shut, "폰 닫기")];
  }
  function redditPage() {
    const m = el("div", "pn-m"), busyNow = rbusy.includes("feed"); m.append(...notes2()); if (!feed.length && !busyNow) m.append(el("div", "pn-e", "아직 올라온 글이 없어요."));
    if (busyNow) m.append(wait("새 글을 받는 중이에요…"));
    feed.forEach((p, i) => { const b = button("pn-l", undefined, () => openPost(p.title)), o = opened[p.title], up = o?.up || p.up, n = o?.n || p.n; b.append(el("small", "", p.by ? `u/${p.by}, ${p.ago}` : i === 0 && p.title === now?.post?.title ? "Top post right now" : [p.date, h24(p.time)].filter(Boolean).join(", ")), two(el("b", "", p.title), p, p.title)); if (up) b.append(votes(up, n)); m.append(b); });
    const x = button("pn-x", busyNow ? "받는 중…" : "새 글 받기", () => { error = ""; rbusy = [...rbusy, "feed"]; send({ type: "ph_rfeed", sub: subOf("") }); render(); }); x.disabled = busyNow; m.append(x, useRow());
    return [bar(), head(sub || "Reddit", () => go("home"), koBtn()), m, homeBar(() => go("home"), "홈")];
  }
  function postPage() {
    const o = opened[post], m = el("div", "pn-m"), t = el("div", "pn-p"), f = feed.find((p) => p.title === post), busyNow = rbusy.includes(post); if (o || f?.by) t.append(el("small", "", `u/${o?.by || f.by}, ${o?.ago || f.ago}`)); t.append(two(el("h3", "", post), f || {}, "t"));
    if (o?.body?.text) t.append(two(el("p", "", o.body.text), o.body, "b")); if (o) t.append(votes(o.up, o.n)); m.append(...notes2(), t);
    if (o) o.c.forEach((c, i) => { const d = el("div", `pn-c${c.re ? " re" : ""}${c.me ? " me" : ""}`), s = el("small"); s.append(el("b", "", c.me ? "나" : c.u), document.createTextNode(` ${c.ago}`)); d.append(s, two(el("p", "", c.text), c, i)); if (!c.me) d.append(votes(c.up)); d.addEventListener("click", () => { if (!c.ko || ko) return; if (koTap.has(i)) koTap.delete(i); else koTap.add(i); render(); }); m.append(d); });
    if (busyNow) m.append(wait(o ? "답글을 기다리는 중이에요…" : "댓글을 불러오는 중이에요…"));
    else if (!o) m.append(button("pn-x go", "댓글 불러오기", () => openPost(post)));
    else m.append(button("pn-x", "이야기에 넣기", () => { const s = composer.getState().text.trimEnd(), line = `*${subOf(post)}에 "${post}"라는 글이 올라와 있다.*`; shut(); composer.setText(s ? `${s}\n${line}` : line); }));
    if (!busyNow) m.append(useRow());
    const q = el("div", "pn-q"), i = el("input"), b = button("", "보내기", () => { const v = i.value.trim(); if (!v || rbusy.includes(post)) return; say = ""; error = ""; opened[post] = { ...o, n: o.n + 1, c: [{ u: "you", ago: "now", up: 1, text: v, me: true }, ...o.c] }; rbusy = [...rbusy, post]; send({ type: "ph_rsay", title: post, sub: subOf(post), text: v }); render(); });
    i.type = "text"; i.maxLength = 500; i.placeholder = "Add a comment"; i.setAttribute("aria-label", "댓글 쓰기"); i.value = say; i.addEventListener("input", () => { say = i.value; b.disabled = !i.value.trim() || rbusy.includes(post); }); i.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.isComposing) b.click(); }); b.disabled = !say.trim() || busyNow; q.append(i, b);
    return [bar(), head(subOf(post), () => go("reddit"), koBtn()), m, ...(o ? [q] : []), homeBar(() => go("home"), "홈")];
  }
  function peoplePage() {
    const m = el("div", "pn-m"), w = now?.with || [], here = new Set(w.map((p) => koOf(p.n))), rest = all().filter((n) => !here.has(n)); m.append(...notes2(), el("div", "pn-y", "With you")); if (!w.length) m.append(el("div", "pn-r", "It’s just you right now"));
    for (const p of w) { const r = button("pn-r", undefined, () => theirs(koOf(p.n)), `${p.n}의 폰 보기`), s = el("span"), g = el("em", "", "폰 보기"); s.append(el("b", "", p.n)); if (p.look) s.append(el("span", "", p.look)); if (p.doing) s.append(el("span", "", p.doing)); r.append(face(koOf(p.n)), s, g); m.append(r); }
    if (rest.length) { m.append(el("div", "pn-y", "Everyone else")); for (const n of rest) { const r = button("pn-r", undefined, () => theirs(n), `${n}의 폰 보기`), s = el("span"); s.append(el("b", "", en[n] || n)); if (en[n]) s.append(el("span", "", n)); r.append(face(n), s, el("em", "", "폰 보기")); m.append(r); } }
    else if (loading) m.append(el("p", "ph-k", "인물을 불러오는 중이에요…"));
    m.append(button("pn-x", "이름 직접 적기", () => theirs(""))); return [bar(), head("People", () => go("home")), m, homeBar(() => go("home"), "홈")];
  }
  function calPage() {
    const m = el("div", "pn-m"), j = el("div", "pn-j"), old = plans.filter((p) => p.plan !== now?.plan); j.append(el("small", "", now?.date || "Today"), el("p", "", h24(now?.plan) || "Nothing scheduled")); m.append(j);
    if (old.length) { m.append(el("div", "pn-y", "Earlier")); for (const p of old) { const u = el("div", "pn-u", h24(p.plan)); u.prepend(el("small", "", p.date)); m.append(u); } } return [bar(), head("Calendar", () => go("home")), m, homeBar(() => go("home"), "홈")];
  }
  function wallPage() {
    const w = wall.get(), d = el("div", "pn-d"), t = el("div", "pn-t"), k = el("div", "pn-k"), set = (v) => { Object.assign(draft, v); render(); }, on = (b, v) => { b.setAttribute("aria-pressed", String(v)); return b; };
    k.append(el("p", "", now?.date || "Thursday, September 3"), el("h1", "", bare(now?.time || "10:26"))); d.append(el("u"), el("h3", "", "배경 고르기"), ...notes2());
    const ad = button("ad", undefined, addPic); ad.append(pic("plus"), document.createTextNode("내 사진")); t.append(ad); const thumb = (id, label) => { const b = on(button("", undefined, () => set({ id }), label), draft.id === id); b.style.backgroundImage = `url("${wall.thumb(id)}")`; return b; };
    w.mine.forEach((x, i) => t.append(thumb(x.id, `내 사진 ${i + 1}`))); const sk = on(button("sk", undefined, () => set({ id: "sky" }), "이야기 시간 따라 바뀌는 하늘"), draft.id === "sky"); for (const s of SKY) { const i = el("i"); i.style.backgroundImage = `url("${TH[s]}")`; sk.append(i); } sk.append(el("span", "", "시간 따라")); t.append(sk);
    for (const [id, n] of [["cake", "체리 케이크"], ["cherry", "체리와 데이지"], ["heart", "유리 하트"], ["macaron", "마카롱"], ["cloud", "분홍 구름"], ["sea", "노을 바다"], ["pool", "수영장"], ["satin", "핑크 새틴"], ["disco", "디스코볼"]]) t.append(thumb(id, n)); d.append(t);
    if (w.mine.some((x) => x.id === draft.id)) d.append(button("pn-del", tip === "del" ? "한 번 더 누르면 빠져요" : "이 사진 빼기", () => { if (tip !== "del") { tip = "del"; render(); return; } tip = ""; send({ type: "ph_wdel", id: draft.id }); set({ id: "cake" }); }));
    const row = (n, ...x) => { const r = el("div", "pn-o2"), g = el("div"); g.append(...x); r.append(el("span", "", n), g); d.append(r); }, cur = draft.ink || wall.inkOf(draft, now?.time);
    row("글자 색", ...inks.map((c, i) => { const b = on(button("c", undefined, () => set({ ink: c }), ["흰색", "와인색", "분홍색", "검은색"][i]), cur === c); b.style.setProperty("--c", c); return b; }));
    const range = (key, max, label) => { const i = el("input"); i.type = "range"; i.min = 0; i.max = max; i.value = draft[key]; i.setAttribute("aria-label", label); i.addEventListener("input", () => { draft[key] = +i.value; const n = root.querySelector(".pn-w"); if (n) wall.paint(n, draft, now?.time); }); return i; };
    row("배경 어둡게", range("dim", 70, "배경 어둡게")); row("사진 위치", range("pos", 100, "사진 위치")); row("채팅에서", on(button("s", "작은 카드", () => set({ mini: false })), !draft.mini), on(button("s", "한 줄", () => set({ mini: true })), draft.mini));
    const r = el("div", "pn-2"); r.append(button("", "취소", () => go("home")), button("go", "이걸로 하기", () => { ctx.sendToBackend({ type: "ph_wset", ...draft }); wall.message({ type: "ph_wall", wall: { ...draft } }); go("home"); })); d.append(r); return [bar(), k, d];
  }
  async function addPic() {
    try {
      const [f] = await ctx.uploads.pickFile({ accept: ["image/*"], multiple: false, maxSizeBytes: 40 * 1024 * 1024 }); if (!f || !open || page !== "wall") return;
      const url = URL.createObjectURL(new Blob([f.bytes], { type: f.mimeType })), i = new Image(); await new Promise((ok, no) => { i.onload = ok; i.onerror = () => no(new Error("이 사진은 열 수 없어요. 다른 사진을 골라 주세요.")); i.src = url; });
      const draw = (side, q, crop) => { const c = document.createElement("canvas"), W = i.naturalWidth, H = i.naturalHeight, g = c.getContext("2d"); if (crop) { c.width = 96; c.height = 160; const k = Math.max(96 / W, 160 / H); g.fillStyle = "#fff"; g.fillRect(0, 0, 96, 160); g.drawImage(i, (96 - W * k) / 2, (160 - H * k) / 2, W * k, H * k); } else { const k = Math.min(1, side / Math.max(W, H)); c.width = Math.max(1, Math.round(W * k)); c.height = Math.max(1, Math.round(H * k)); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(i, 0, 0, c.width, c.height); } return [c.toDataURL("image/jpeg", q), g, c]; };
      let src = ""; for (const [s, q] of [[1800, 0.84], [1400, 0.8], [1100, 0.72]]) { src = draw(s, q)[0]; if (src.length < 1400000) break; }
      const [th, g] = draw(0, 0.72, true); URL.revokeObjectURL(url); const px = g.getImageData(0, 14, 96, 46).data; let sum = 0; for (let k = 0; k < px.length; k += 4) sum += px[k] * 0.3 + px[k + 1] * 0.59 + px[k + 2] * 0.11;
      error = ""; ctx.sendToBackend({ type: "ph_wadd", chatId: chat, src, th, ink: sum / (px.length / 4) > 165 ? "#17151b" : "#ffffff" });
    } catch (e) { const m = String(e?.message || e); if (/cancel|abort/i.test(m)) return; error = /size|large|exceed/i.test(m) ? "사진이 너무 커요. 40MB보다 작은 사진을 골라 주세요." : m.slice(0, 120); render(); }
  }
  const PAGES = { lock: lockPage, home: homePage, reddit: redditPage, post: postPage, people: peoplePage, cal: calPage, wall: wallPage };
  function drawPage() {
    const old = root.querySelector(".pn-m,.pn-d"), y = old?.scrollTop || 0, x = root.querySelector(".pn-t")?.scrollLeft || 0, same = root.firstElementChild?.dataset?.page === page, inp = root.querySelector(".pn-q input"), foc = inp && document.activeElement === inp;
    const w = el("div", "pn"); w.dataset.page = page; if (/^(?:lock|home|wall)$/.test(page)) { const v = page === "wall" ? draft : wall.get(), ink = page === "wall" ? draft.ink || wall.inkOf(draft, now?.time) : wall.inkOf(v, now?.time); w.classList.add("on"); w.classList.toggle("lit", wall.lit(ink)); w.style.setProperty("--pi", ink); w.append(wallEl(v)); }
    w.append(...PAGES[page]()); root.replaceChildren(w); if (same) { const m = root.querySelector(".pn-m,.pn-d"), t = root.querySelector(".pn-t"); if (m) m.scrollTop = y; if (t) t.scrollLeft = x; if (foc) root.querySelector(".pn-q input")?.focus({ preventScroll: true }); }
  }
  function phoneMsg(m) {
    if (m?.type === "ph_wadded") { if (page === "wall") { draft.id = m.id; draft.ink = ""; draft.pos = 50; render(); } return true; }
    if (m?.type === "ph_home") {
      if (m.chatId !== chat) return true; const t = now?.turn; if (m.now) now = { ...m.now, turn: t || m.now.turn }; else if (page === "home" && !now) { page = "apps"; } homeAt = m.at;
      feed = m.feed || []; opened = m.open || {}; plans = m.plans || []; sub = m.sub || sub; rbusy = m.busy || []; if (m.spent) spent = m.spent; if (Array.isArray(m.links) && m.links.length) links = m.links; conn = m.conn || ""; if (now?.with?.length) art.want(chat, now.with.map((p) => `${koOf(p.n)}:프로필`)); if (page && page !== "wall" && document.activeElement?.tagName !== "SELECT") render(); return true;
    }
    return wall.message(m);
  }
  function enter(id) { if (chat !== id) { people = []; en = {}; phones = {}; fresh = {}; busy = []; who = ""; now = null; feed = []; opened = {}; plans = []; sub = ""; rbusy = []; say = ""; } chat = id; }
  function show(to) {
    const id = composer.getState().chatId; if (!id) return; size.measure();
    enter(id); open = true; loading = true; error = ""; sheet = view = ""; editing = null; page = typeof to === "string" ? to : "home"; pick = tip = ""; root.hidden = false; send({ type: "ph_home" }); send({ type: "ph_open" }); render();
  }
  function shut() { open = false; watch(); root.hidden = true; root.replaceChildren(); }
  function put(a) {
    const t = composer.getState().text.replace(/\s+$/, ""); composer.setText(`${t ? `${t} ` : ""}${token(a[1], who)}`); shut(); composer.focus();
  }
  function peek(id, again) { error = ""; sheet = ""; view = id; if (again || !phones[who]?.[id]) { busy = [...busy, `${who}|${id}`]; send({ type: "ph_make", app: id, who }); } render(true); }
  async function allow() {
    asking = true; try { await ctx.permissions.request(["interceptor", "generation", "chat_mutation", "regex_scripts"], { reason: "폰 화면을 AI에게 받아 오고, 지금 이야기와 캐릭터 그림을 참고하기 위해 필요해요." }); } catch { /* 거절하면 안내를 그대로 둔다 */ }
    asking = false; try { const g = await ctx.permissions.getGranted(); if (["interceptor", "generation", "chat_mutation"].every((p) => g.includes(p))) { need = false; error = ""; loading = true; send({ type: "ph_open" }); } } catch { /* 다음에 다시 */ }
    render();
  }
  function note() { if (!error && !need) return []; const e = el("div", "ph-e", error || "처음 한 번만 허용해 주세요. 지금 이야기와 인물을 읽어야 화면을 만들 수 있어요."); e.setAttribute("role", "alert"); if (need) { const b = button("", "허용하기", allow); b.style.display = "block"; e.append(b); } return [e]; }
  function top(title, back) { const t = el("div", "ph-t"), l = back ? button("", undefined, back, "뒤로") : el("span"), x = button("", undefined, shut, "닫기"); if (back) l.append(ic("back")); x.append(ic("x")); t.append(l, el("h2", "", title), x); return t; }
  function home() {
    const m = el("div", "ph-m"), row = el("div", "ph-p"), grid = el("div", "ph-g");
    for (const n of ["", ...all()]) { const b = button("", undefined, () => { who = n; error = ""; if (pick) sheet = pick; render(); }); b.append(face(n), document.createTextNode(label(n))); b.setAttribute("aria-pressed", String(who === n)); row.append(b); }
    const add = button("", undefined, () => { sheet = "add"; render(); }), f = el("span", "ph-f"); f.append(ic("plus")); add.append(f, document.createTextNode("직접 적기")); row.append(add);
    const tile2 = (a, badge, fn) => { const b = button("", undefined, fn); b.append(icon(a, badge), document.createTextNode(a[1])); grid.append(b); }, on = (id) => !!fresh[`${who}|${id}`];
    for (const a of APPS) {
      if (MINDS.includes(a[0]) && shelfHas("pov_eyes")) continue; if (AIS.includes(a[0]) && a[0] !== "gpt") continue;
      if (a[0] === "gpt") tile2(["ai", "AI 채팅", "", "ai", "#45ab9f"], AIS.some(on), () => { sheet = aiNow(); error = ""; render(); }); else tile2(a, on(a[0]), () => { sheet = a[0]; error = ""; render(); });
      if (a[0] === "group" && shelfHas("social_feed")) tile2(["social", "소셜", "", "hearts", "#f26b3a"], false, () => openBook("social_feed", who ? { person: who } : {}));
    }
    if (grid.children.length === 7 || grid.children.length === 8) grid.classList.add("four");
    m.append(...note(), el("h3", "", pick ? `누구 ${app(pick)[1]}을 볼까요?`.replace(/(시크릿모드|메모)을/, "$1를") : "누구 폰을 볼까요?"), row, ...(pick ? [] : [el("h3", "", who ? `${who}의 폰` : "앱을 골라 주세요"), grid]));
    if (loading && !people.length && !need) m.append(el("p", "ph-k", "인물을 불러오는 중이에요…"));
    return [top(pick ? app(pick)[1] : "다른 사람 폰", now ? () => go(pick ? "home" : "people") : undefined), m];
  }
  // ChatGPT, Claude, Gemini는 아이콘 하나로 묶고 안에서 고른다. 새 화면이 온 것, 마지막에 고른 것 순서로 연다
  let aiLast = ""; try { aiLast = localStorage.getItem("pn-ai") || ""; } catch { /* 이번에만 */ }
  const aiNow = () => AIS.find((id) => fresh[`${who}|${id}`]) || (AIS.includes(aiLast) ? aiLast : AIS.find((id) => phones[who]?.[id]) || AIS[0]);
  const aiPick = (id) => { aiLast = id; try { localStorage.setItem("pn-ai", id); } catch { /* 이번에만 */ } };
  function aiBar(cur, fn) { const d = el("div", "ph-ai"); d.setAttribute("role", "group"); d.setAttribute("aria-label", "어느 AI"); for (const id of AIS) { const b = button("", app(id)[1], () => { aiPick(id); fn(id); }); b.setAttribute("aria-pressed", String(id === cur)); d.append(b); } return d; }
  function sheetView() {
    const s = el("div", "ph-s"), b = el("div"), h = el("header"), t = el("div"); s.addEventListener("click", (e) => { if (e.target === s) { sheet = ""; editing = null; render(); } });
    if (sheet === "add") {
      const n = el("div", "ph-n"), i = el("input"), go = () => { const v = i.value.replace(/[\[\]·<>"]/g, "").trim().slice(0, 40); if (!v) return; if (!all().includes(v)) (extra[chat] ||= []).push(v); who = v; sheet = ""; render(); };
      i.type = "text"; i.placeholder = "이름"; i.setAttribute("aria-label", "인물 이름"); i.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.isComposing) go(); }); t.append(el("b", "", "누구 폰이에요?"), el("small", "", "목록에 없는 사람도 이름을 적으면 볼 수 있어요.")); h.append(t); n.append(shrink(i), button("ph-b go", "고르기", go)); b.append(h, n); s.append(b); return s;
    }
    const a = app(sheet); t.append(el("b", "", a[1]), el("small", "", editing === null ? `${who || (a[0] === "group" ? "방에 있는 사람 중 아무나" : "아무나")}. ${a[2]}` : "AI에게 이렇게 부탁해요. 수위나 말투를 마음대로 바꿔도 돼요.")); h.append(icon(a), t); b.append(h);
    if (editing !== null) {
      const ta = el("textarea"); ta.value = editing; ta.setAttribute("aria-label", "부탁할 내용"); ta.addEventListener("input", () => { editing = ta.value; });
      const r = el("div", "ph-r"); r.append(button("go", "저장", () => { send({ type: "ph_edit", app: sheet, text: editing }); editing = null; render(); }), button("", "취소", () => { editing = null; render(); })); if (edits[sheet]) r.append(button("", "원래대로", () => { send({ type: "ph_edit", app: sheet, text: "" }); editing = null; render(); }));
      b.append(shrink(ta), r); s.append(b); return s;
    }
    const inS = button("ph-c on", undefined, () => put(a)), sneak = button("ph-c", undefined, () => peek(a[0])), has = !!phones[who]?.[a[0]];
    inS.append(el("b", "", "이야기에 넣기"), el("small", "", "입력창에 표시가 들어가요. 보내면 다음 답장에 화면이 떠요."));
    sneak.append(el("b", "", has ? "몰래 본 것 다시 보기" : "나만 몰래 보기"), el("small", "", "이야기에는 안 들어가요. 등장인물도 몰라요."));
    const r = el("div", "ph-r"); r.append(button("", edits[a[0]] ? "부탁할 내용 고치기 (고침)" : "부탁할 내용 고치기", () => { editing = edits[sheet] || defaults[sheet] || ""; render(); }));
    const unsent = a[0] === "notes" && shelfHas("unsent_words") ? [button("ph-c", undefined, () => { sheet = ""; render(); openBook("unsent_words", who ? { person: who } : {}); })] : [];
    for (const u of unsent) u.append(el("b", "", "보내지 못한 말"), el("small", "", "쓰다 지운 문자, 못 보낸 편지, 걸려다 만 전화. 본 것은 계속 남아요."));
    b.append(...(AIS.includes(a[0]) ? [aiBar(a[0], (id) => { sheet = id; render(); })] : []), ...note(), ...(inChat.ok ? [inS] : []), sneak, ...unsent, r, useRow()); s.append(b); return s;
  }
  function saw() { // 화면에 실제로 떴을 때만 본 것으로 친다
    const k = `${who}|${view}`; if (!view || busy.includes(k) || !phones[who]?.[view] || !fresh[k]) return;
    delete fresh[k]; send({ type: "ph_seen", app: view, who });
  }
  // 기다리는 동안 몇 초째인지 보여 주고, 다 됐는지 다시 물어본다. 화면이 꺼졌다 켜져도 멈춰 있지 않다
  const since = new Map(); let tick = 0;
  const waited = () => { const s = Math.floor((Date.now() - (since.get(`${chat}|${who}|${view}`) || Date.now())) / 1000); return s < 3 ? "" : s < 60 ? `${s}초째` : `${Math.floor(s / 60)}분 ${s % 60}초째`; };
  const subs = new Set(), live = () => open || subs.size > 0, check = () => { if (live() && chat && busy.length) send({ type: "ph_check" }); }, woke = () => { if (document.visibilityState === "visible") check(); };
  function watch() {
    for (const k of busy) if (!since.has(`${chat}|${k}`)) since.set(`${chat}|${k}`, Date.now()); for (const k of [...since.keys()]) if (k.startsWith(`${chat}|`) && !busy.includes(k.slice(String(chat).length + 1))) since.delete(k);
    if (!live() || !busy.length) { clearInterval(tick); tick = 0; return; }
    if (!tick) { let n = 0; tick = setInterval(() => {
      const t = root.querySelector(".ph-t"); if (t) t.textContent = waited(); if (++n % 10 === 0) check();
      const old = busy.filter((k) => Date.now() - (since.get(`${chat}|${k}`) || Date.now()) > 200000); if (old.length) { busy = busy.filter((k) => !old.includes(k)); error = "너무 오래 걸려서 그만 기다렸어요. 한 번 더 눌러 주세요."; render(); }
    }, 1000); }
  }
  document.addEventListener("visibilitychange", woke); window.addEventListener("focus", woke); window.addEventListener("online", woke);
  offs.push(() => { clearInterval(tick); document.removeEventListener("visibilitychange", woke); window.removeEventListener("focus", woke); window.removeEventListener("online", woke); });
  function peekView() {
    const a = app(view), m = el("div", "ph-m"), raw = phones[who]?.[view], wait = busy.includes(`${who}|${view}`);
    if (wait) { const w = el("div", "ph-l"); w.setAttribute("role", "status"); w.append(el("i"), el("i"), el("i"), el("div", "", "몰래 여는 중이에요…"), el("div", "ph-t", waited())); m.append(w); }
    else {
      if (AIS.includes(view)) m.append(aiBar(view, (id) => peek(id))); m.append(...note()); const host = roomOf(who, view, raw);
      const z = el("div", "ph-z"); z.append(button("ph-b go", raw ? "새로 보기" : "다시 해보기", () => peek(view, true))); m.append(host, z, useRow());
    }
    return [top(`${label(who)}, ${a[1]}`, () => { view = ""; error = ""; render(true); }), m];
  }
  function roomOf(who, view, raw) {
      const rooms = roomsOf(raw), host = el("div", "ph-v"), sh = host.attachShadow({ mode: "open" });
      const opt = (r, i) => ({ id: `${who}|${view}|${i}`, seen, ko, owner: r.owner, ownerKo: koOf(r.owner), time: r.time, battery: r.battery, pic: (x) => art.get(chat, x), face: faceOf, onKo: () => { ko = !ko; send({ type: "ph_ko", on: ko }); inChat.setKo(ko); render(); } });
      rooms.forEach((r, i) => { const d = el("div"); if (i) d.style.marginTop = "18px"; d.append(...buildRoom(r, el, opt(r, i), dark())); sh.append(d); }); art.want(chat, rooms.flatMap((r) => [...r.items.map((x) => x.pic), ...[r.owner, ...r.items.map((x) => x.who)].filter(Boolean).map((w) => `${koOf(w)}:프로필`)]));
      return host;
  }
  function render(fresh) {
    watch(); for (const f of subs) { try { f(); } catch (e) { console.warn("[폰 화면] 책장에 알리지 못함", e); } } if (!open) return;
    if (PAGES[page]) return drawPage();
    saw();
    const old = root.querySelector(".ph-m"), y = old?.scrollTop || 0, px = root.querySelector(".ph-p")?.scrollLeft || 0, ty = root.querySelector("textarea");
    const caret = ty && document.activeElement === ty ? [ty.selectionStart, ty.scrollTop] : null, w = el("div", "ph-w");
    w.append(...(view ? peekView() : home())); if (sheet && !view) w.append(sheetView()); root.replaceChildren(w);
    const m = root.querySelector(".ph-m"), p = root.querySelector(".ph-p"), t = root.querySelector("textarea"); if (m && !fresh) m.scrollTop = y; if (p) p.scrollLeft = px;
    if (caret && t) { t.focus({ preventScroll: true }); t.setSelectionRange(caret[0], caret[0]); t.scrollTop = caret[1]; }
  }
  // 책장의 POV가 속마음과 망상을 보여 줄 때 쓰는 창구. 저장과 AI 호출은 전부 폰이 한다
  const desk = {
    v: 1, names: Object.fromEntries(MINDS.map((id) => [id, app(id)[1]])),
    on(fn) { subs.add(fn); return () => { subs.delete(fn); watch(); }; },
    load() { const id = composer.getState().chatId; if (!id) return; size.measure(); enter(id); loading = true; error = ""; send({ type: "ph_home" }); send({ type: "ph_open" }); },
    get: () => ({ chat, people: all(), loading, need, error, spent, links, conn, canPut: inChat.ok }),
    has: (w, id) => !!phones[w]?.[id], busy: (w, id) => busy.includes(`${w}|${id}`), fresh: (w, id) => !!fresh[`${w}|${id}`], waited: (w, id) => { const s = Math.floor((Date.now() - (since.get(`${chat}|${w}|${id}`) || Date.now())) / 1000); return s < 3 ? "" : s < 60 ? `${s}초째` : `${Math.floor(s / 60)}분 ${s % 60}초째`; },
    make(w, id) { if (busy.includes(`${w}|${id}`)) return; error = ""; busy = [...busy, `${w}|${id}`]; send({ type: "ph_make", app: id, who: w }); render(); },
    room: (w, id) => roomOf(w, id, phones[w]?.[id]), seen(w, id) { const k = `${w}|${id}`; if (fresh[k] && phones[w]?.[id]) { delete fresh[k]; send({ type: "ph_seen", app: id, who: w }); } },
    put(w, id) { const t = composer.getState().text.replace(/\s+$/, ""); composer.setText(`${t ? `${t} ` : ""}${token(app(id)[1], w)}`); composer.focus(); },
    ask: (id) => ({ text: edits[id] || defaults[id] || "", mine: !!edits[id] }), setAsk: (id, text) => send({ type: "ph_edit", app: id, text }), link(id) { conn = id; send({ type: "ph_conn", id }); }, allow,
  };
  window.__phShelf = desk; offs.push(() => { if (window.__phShelf === desk) delete window.__phShelf; subs.clear(); });
  const btn = el("button", "ph-btn"); btn.type = "button"; btn.title = "폰 화면"; btn.setAttribute("aria-label", "폰 화면 열기"); btn.append(ic("phone")); btn.addEventListener("mousedown", (e) => e.preventDefault()); btn.addEventListener("click", show);
  ctx.ui.mount("chat_input_tools_left").appendChild(btn);
  try { const h = ctx.ui.registerInputBarAction({ id: "phone", label: "폰 화면", iconSvg: ICON.phone.replace("<svg ", '<svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ') }); h.onClick(show); offs.push(() => h.destroy()); } catch { /* 버튼으로 열 수 있다 */ }
  const onKey = (e) => { if (!open || slip || document.querySelector(".sms:not([hidden]),.rp:not([hidden])")) return; if (e.key === "Escape" && PAGES[page]) { e.preventDefault(); e.stopImmediatePropagation(); if (page === "home" || page === "lock") shut(); else go(page === "post" ? "reddit" : "home"); return; } if (e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); if (sheet) { sheet = ""; editing = null; render(); } else if (view) { view = ""; render(true); } else shut(); } };
  window.addEventListener("keydown", onKey, true); offs.push(() => window.removeEventListener("keydown", onKey, true));
  root.addEventListener("keydown", (e) => e.stopPropagation());
  root.addEventListener("pointerdown", (e) => { if (e.target === root) shut(); });
  const vv = window.visualViewport, fit = () => { if (!vv) return; const scale = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--lumiverse-ui-scale")) || 1, c = window.innerHeight - vv.height > 120; root.style.height = c ? `${vv.height / scale}px` : ""; root.style.bottom = c ? "auto" : ""; root.style.top = c ? `${vv.offsetTop / scale}px` : ""; };
  vv?.addEventListener("resize", fit);
  offs.push(art.on((id) => { if (open && id === chat && editing === null && sheet !== "add") render(); }), composer.onChange((st) => { if (open && st.chatId !== chat) shut(); }), ctx.onBackendMessage((m) => {
    if (phoneMsg(m) || art.message(m) || inChat.message(m)) return;
    if (m?.chatId !== chat) return;
    if (m.type === "ph_state") {
      if (m.spent) spent = m.spent; phones = m.phones || {}; fresh = m.fresh || {}; busy = m.busy || []; edits = m.edits || {}; defaults = m.defaults || defaults; ko = m.prefs?.ko === true;
      if (m.people) { people = m.people; en = m.en || {}; loading = false; need = m.need === true; art.want(chat, all().map((n) => `${koOf(n)}:프로필`)); }
      if (editing === null && sheet !== "add") render();
    } else if (m.type === "ph_error") { error = m.message || "화면을 만들지 못했어요."; if (m.permission) need = true; loading = false; render(); }
  }));
  const card = setupCard(ctx, wall, openCard); offs.push(card.dispose, wall.dispose, wall.on(() => { if (open && PAGES[page]) render(); })); wall.load();
  return () => { for (const off of offs) { try { off?.(); } catch { /* 이미 정리됨 */ } } inChat.dispose(); closeSlip(); vv?.removeEventListener("resize", fit); btn.remove(); root.remove(); };
}
