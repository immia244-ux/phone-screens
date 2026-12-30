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
@media (prefers-reduced-motion:reduce){.ph-l i{animation:none}}
.ph-v{margin:0 -8px}
.ph-z{display:flex;justify-content:center;margin-top:18px}
.ph-k{margin:20px 4px 0;font-size:14px;color:var(--mut);text-align:center}
.ph-btn{width:36px;height:40px;border:0;border-radius:12px;background:transparent;color:var(--lumiverse-text-dim,var(--lumiverse-text-muted,#999));cursor:pointer;padding:0;display:grid;place-items:center}
.ph-btn:hover{color:var(--lumiverse-text,#eee);background:var(--lumiverse-fill,rgba(128,128,128,.14))}
.ph-btn svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
@media (max-width:600px){.phx{padding:0}.ph-w{width:100%;height:100%;border-radius:0}.ph-t{padding-top:calc(8px + env(safe-area-inset-top,0px))}}
@media (max-width:350px){.ph-g{gap:18px 2px}}
/* 채팅 글씨 크기를 따라간다. 입력칸은 진짜 크기를 16px로 두고 보이는 크기만 줄인다(아이폰 확대 방지). */
.ph-m{zoom:var(--phk,1)}
.phx .ph-v{zoom:1}
.ph-t h2{font-size:calc(18px*var(--phk,1))}
.ph-s>div{font-size:calc(16px*var(--phk,1))}
.ph-s header b{font-size:calc(20px*var(--phk,1))}
.ph-s header small,.ph-c small{font-size:calc(14px*var(--phk,1))}
.ph-c b{font-size:calc(17px*var(--phk,1))}
.ph-s .ph-e{font-size:calc(14.5px*var(--phk,1))}
.ph-fit{position:relative;display:block;height:min(46vh,380px)}
.ph-n .ph-fit{flex:1;min-width:0;height:46px}
.phx .ph-fit>textarea,.phx .ph-fit>input{position:absolute;left:0;top:0;width:calc(100%/var(--phk,1));height:calc(100%/var(--phk,1));min-height:0;max-width:none;font-size:16px!important;transform:scale(var(--phk,1));transform-origin:0 0}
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
.v-mi p{position:relative;width:fit-content;max-width:94%;padding:14px 18px 16px;border-radius:26px;background:var(--go);font-size:17px}
.v-mi p:nth-child(even){margin-left:auto;background:var(--gp)}
.v-mi p+p{margin-top:24px}
.v-mi p::before,.v-mi p::after{content:"";position:absolute;border-radius:50%;background:var(--go)}
.v-mi p::before{left:26px;bottom:-11px;width:15px;height:15px}
.v-mi p::after{left:16px;bottom:-19px;width:8px;height:8px}
.v-mi p:nth-child(even)::before,.v-mi p:nth-child(even)::after{left:auto;background:var(--gp)}
.v-mi p:nth-child(even)::before{right:26px}.v-mi p:nth-child(even)::after{right:16px}
.v-mi p:last-child{margin-bottom:12px}
.v-mi .k{color:var(--gt)}
.v-dr p+p{margin-top:17px}
.v-dr p{font-size:17px;line-height:1.75;white-space:pre-line}
.k-dream{--gt:#fff;--gm:#efe3ff;--gl:#8a63b5;--gb:radial-gradient(circle at 3% 46%,#fff 0 1.2px,transparent 1.9px),radial-gradient(circle at 94% 5%,#fff 0 1.6px,transparent 2.3px),radial-gradient(circle at 91% 21%,#ffe9b8 0 1.3px,transparent 2px),radial-gradient(circle at 86% 13%,#fff 0 1px,transparent 1.7px),radial-gradient(circle at 95% 52%,#fff 0 1.1px,transparent 1.8px),linear-gradient(170deg,#262158 0%,#5c3a8f 55%,#9c4574 100%);--gh:transparent;--go:rgba(255,255,255,.16)}
`;
const EMOJI = /^(\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic}|\p{Emoji_Modifier})*)\s*/u;
const KIND = { ai: ["AI chats", "ai"], photos: ["Photos", "photos"], private: ["Private tabs", "mask"], notes: ["Notes", "notes"], mind: ["Inner thoughts", "mind"], dream: ["Daydream", "dream"] };
const HAN = /[가-힣ㄱ-ㅎㅏ-ㅣ]/;
const REF = /\s*@\s*([가-힣A-Za-z]{1,12})\s*[:：]\s*([가-힣A-Za-z0-9]{1,12})\s*/;
const takeRef = (o, k) => { const m = REF.exec(o[k] || ""); if (m) { o.pic ||= `${m[1]}:${m[2]}`; o[k] = o[k].replace(REF, " ").trim(); } return o; };
const bits = (line) => line.split(/\s*\|\|\s*/).map((v) => v.trim().replace(/^["“”]([^"“”]*)["“”]$/, "$1").trim());
export function parseView(kind, raw) {
  const lines = String(raw || "").replace(/<\/?[a-z][^>\n]{0,200}>/gi, "").split(/\r?\n/).map((x) => x.trim().replace(/\*\*/g, "")).filter((x) => !/^`{3}|^[-=_*]{2,}$/.test(x));
  const out = [], head = (x) => /^#{1,5}\s*(.+)$/.exec(x)?.[1], bare = (x) => x.replace(/^(?:[-•▪*]|\d+[.)])\s+/, "");
  if (kind === "dream") {
    let gap = true;
    for (const x of lines) { if (!x) { gap = true; continue; } const t = head(x) || bare(x); if (gap || !out.length) out.push(t); else out[out.length - 1] += `\n${t}`; gap = false; }
    return out;
  }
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
  const s = el("div", "f-st"), l = el("span", "", opt.time || ""), r = el("span"), b = el("span", "f-bt"), n = Math.max(5, Math.min(100, parseInt(opt.battery, 10) || 64)) / 100;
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
function groupScreen(room, el, opt) {
  const ic = (name) => { const s = el("span"); s.innerHTML = ICON[name]; return s.firstElementChild; };
  const s = el("section", "fx"), st = statusBar(el, opt), top = el("div", "f-top"), mid = el("div"), pile = el("span", "f-pile"), t = el("div"), log = el("div", "f-log"), first = (n) => n.trim().split(/\s+/)[0].toLowerCase();
  const people = [...new Set(room.items.filter((x) => x.who).map((x) => x.who))], owner = first(room.owner || ""), others = people.filter((n) => first(n) !== owner), color = (n) => people.indexOf(n) % 6;
  const av = (n) => { const a = face(n, el, opt); a.style.setProperty("--h", TINT[Math.max(0, color(n))]); return a; };
  if (st) s.append(st); pile.append(...(others.length ? others : people).slice(0, 2).map(av)); t.append(el("b", "", room.name || "Group chat"), el("small", "", [people.length ? `${people.length} people` : "", room.owner ? `${room.owner}’s phone` : ""].filter(Boolean).join(", ")));
  const act = el("span"); act.setAttribute("aria-hidden", "true"); act.append(ic("call"), ic("cam")); mid.append(pile, t); top.append(ic("back"), mid, act); s.append(top);
  log.append(el("div", "f-day", opt.time ? `Today ${opt.time}` : "Today")); if (room.items.some((x) => x.ko || x.photoKo)) { const k = koButton(el, opt); k.style.marginBottom = "6px"; log.append(k); }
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
// 화면 하나를 만든다. 채팅 속과 몰래 보기 창이 같이 쓴다.
function buildRoom(room, el, opt, dark) {
    const out = [el("style", "", GROUP_CSS + VIEW_CSS)], dev = (node) => { const p = el("div", `p dev${dark ? " dark" : ""}${opt.ko ? " ko" : ""}`), w = node.classList.contains("vw") ? node : el("div", "vw"); if (w !== node) w.append(node); p.append(w); return p; };
    if (!room.kind) out.push(dev(groupScreen(room, el, opt)));
    else if (/^(?:ai|photos|private)$/.test(room.kind)) { const v = drawView(room.kind, room.raw, el, opt); for (const n of [...(v?.children || [])]) out.push(dev(n)); }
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
    const opt = { id: key, seen, ko, owner: room.owner, time: room.time, battery: room.battery, pic: (r) => art.get(chatId, r), face: (w) => art.get(chatId, `${koOf(chatId, w)}:프로필`), onKo: () => { ko = !ko; ctx.sendToBackend({ type: "ph_ko", chatId, on: ko }); repaint(); onKo?.(ko); } };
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
  phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10v18H7zM11 18h2"/></svg>',
  dream2: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h4l8 10h4M4 17h4l2.500-3M13.500 10L16 7h4M18 4.500L20.500 7 18 9.500M18 14.500l2.500 2.500-2.500 2.500"/></svg>',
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
  ["group", "스냅챗", "애들끼리만 있는 단톡방. 락커룸 토크", "chat", "#ffd23f", "#1b1418"],
  ["gpt", "ChatGPT", "ChatGPT한테 몰래 물어본 것", "ai", "#17171a"],
  ["cla", "Claude", "Claude한테 몰래 물어본 것", "ai", "#b85c38"],
  ["gem", "Gemini", "Gemini한테 몰래 물어본 것", "ai", "#2f66e8"],
  ["photos", "사진첩", "휴대폰에 저장한 사진들", "photos", "#d0387f"],
  ["private", "시크릿모드", "비공개 창으로 찾아본 것", "mask", "#3b3a44"],
  ["notes", "메모", "혼자만 보려고 적은 메모", "notes", "#a86a00"],
  ["mind", "속마음", "지금 머릿속에 굴러가는 생각", "mind", "#17786a"],
  ["dream", "망상", "진지해서 더 웃긴 상상", "dream", "#5a3f9e"],
];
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
      const k = String(Math.round(Math.min(1.4, Math.max(0.7, fs / 16)) * 1000) / 1000); if (doc.style.getPropertyValue("--phk") !== k) doc.style.setProperty("--phk", k);
    } catch { /* 못 재면 원래 크기 */ }
  };
  const soon = () => { if (!timer) timer = setTimeout(measure, 250); }, a = new MutationObserver(soon), b = new MutationObserver(soon);
  a.observe(document.body, { childList: true, subtree: true }); b.observe(doc, { attributes: true, attributeFilter: ["class", "data-theme-mode", "style"] }); measure();
  return { measure, dispose() { clearTimeout(timer); a.disconnect(); b.disconnect(); doc.style.removeProperty("--phk"); } };
}
export function setup(ctx) {
  const composer = ctx.composer, size = setupSize(), offs = [ctx.dom.addStyle(CSS), size.dispose];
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
  function show() {
    const id = composer.getState().chatId; if (!id) return; size.measure();
    if (chat !== id) { people = []; en = {}; phones = {}; fresh = {}; who = ""; }
    chat = id; open = true; loading = true; error = ""; sheet = view = ""; editing = null; root.hidden = false; send({ type: "ph_open" }); render();
  }
  function shut() { open = false; root.hidden = true; root.replaceChildren(); }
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
    for (const n of ["", ...all()]) { const b = button("", undefined, () => { who = n; error = ""; render(); }); b.append(face(n), document.createTextNode(label(n))); b.setAttribute("aria-pressed", String(who === n)); row.append(b); }
    const add = button("", undefined, () => { sheet = "add"; render(); }), f = el("span", "ph-f"); f.append(ic("plus")); add.append(f, document.createTextNode("직접 적기")); row.append(add);
    for (const a of APPS) { const b = button("", undefined, () => { sheet = a[0]; error = ""; render(); }); b.append(icon(a, !!fresh[`${who}|${a[0]}`]), document.createTextNode(a[1])); grid.append(b); }
    m.append(...note(), el("h3", "", "누구 폰을 볼까요?"), row, el("h3", "", who ? `${who}의 폰` : "앱을 골라 주세요"), grid);
    if (loading && !people.length && !need) m.append(el("p", "ph-k", "인물을 불러오는 중이에요…"));
    return [top("폰 화면"), m];
  }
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
    b.append(...note(), ...(inChat.ok ? [inS] : []), sneak, r); s.append(b); return s;
  }
  function saw() { // 화면에 실제로 떴을 때만 본 것으로 친다
    const k = `${who}|${view}`; if (!view || busy.includes(k) || !phones[who]?.[view] || !fresh[k]) return;
    delete fresh[k]; send({ type: "ph_seen", app: view, who });
  }
  function peekView() {
    const a = app(view), m = el("div", "ph-m"), raw = phones[who]?.[view], wait = busy.includes(`${who}|${view}`);
    if (wait) { const w = el("div", "ph-l"); w.setAttribute("role", "status"); w.append(el("i"), el("i"), el("i"), el("div", "", "몰래 여는 중이에요…")); m.append(w); }
    else {
      m.append(...note()); const rooms = roomsOf(raw), host = el("div", "ph-v"), sh = host.attachShadow({ mode: "open" });
      const opt = (r, i) => ({ id: `${who}|${view}|${i}`, seen, ko, owner: r.owner, time: r.time, battery: r.battery, pic: (x) => art.get(chat, x), face: faceOf, onKo: () => { ko = !ko; send({ type: "ph_ko", on: ko }); inChat.setKo(ko); render(); } });
      rooms.forEach((r, i) => { const d = el("div"); if (i) d.style.marginTop = "18px"; d.append(...buildRoom(r, el, opt(r, i), dark())); sh.append(d); }); art.want(chat, rooms.flatMap((r) => [...r.items.map((x) => x.pic), ...[r.owner, ...r.items.map((x) => x.who)].filter(Boolean).map((w) => `${koOf(w)}:프로필`)]));
      const z = el("div", "ph-z"); z.append(button("ph-b go", raw ? "새로 보기" : "다시 해보기", () => peek(view, true))); m.append(host, z);
    }
    return [top(`${label(who)}, ${a[1]}`, () => { view = ""; error = ""; render(true); }), m];
  }
  function render(fresh) {
    if (!open) return;
    saw();
    const old = root.querySelector(".ph-m"), y = old?.scrollTop || 0, px = root.querySelector(".ph-p")?.scrollLeft || 0, ty = root.querySelector("textarea");
    const caret = ty && document.activeElement === ty ? [ty.selectionStart, ty.scrollTop] : null, w = el("div", "ph-w");
    w.append(...(view ? peekView() : home())); if (sheet && !view) w.append(sheetView()); root.replaceChildren(w);
    const m = root.querySelector(".ph-m"), p = root.querySelector(".ph-p"), t = root.querySelector("textarea"); if (m && !fresh) m.scrollTop = y; if (p) p.scrollLeft = px;
    if (caret && t) { t.focus({ preventScroll: true }); t.setSelectionRange(caret[0], caret[0]); t.scrollTop = caret[1]; }
  }
  const btn = el("button", "ph-btn"); btn.type = "button"; btn.title = "폰 화면"; btn.setAttribute("aria-label", "폰 화면 열기"); btn.append(ic("phone")); btn.addEventListener("mousedown", (e) => e.preventDefault()); btn.addEventListener("click", show);
  ctx.ui.mount("chat_input_tools_left").appendChild(btn);
  try { const h = ctx.ui.registerInputBarAction({ id: "phone", label: "폰 화면", iconSvg: ICON.phone.replace("<svg ", '<svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ') }); h.onClick(show); offs.push(() => h.destroy()); } catch { /* 버튼으로 열 수 있다 */ }
  const onKey = (e) => { if (!open) return; if (e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); if (sheet) { sheet = ""; editing = null; render(); } else if (view) { view = ""; render(true); } else shut(); } };
  window.addEventListener("keydown", onKey, true); offs.push(() => window.removeEventListener("keydown", onKey, true));
  root.addEventListener("keydown", (e) => e.stopPropagation());
  root.addEventListener("pointerdown", (e) => { if (e.target === root) shut(); });
  const vv = window.visualViewport, fit = () => { if (!vv) return; const scale = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--lumiverse-ui-scale")) || 1, c = window.innerHeight - vv.height > 120; root.style.height = c ? `${vv.height / scale}px` : ""; root.style.bottom = c ? "auto" : ""; root.style.top = c ? `${vv.offsetTop / scale}px` : ""; };
  vv?.addEventListener("resize", fit);
  offs.push(art.on((id) => { if (open && id === chat && editing === null && sheet !== "add") render(); }), composer.onChange((st) => { if (open && st.chatId !== chat) shut(); }), ctx.onBackendMessage((m) => {
    if (art.message(m) || inChat.message(m)) return;
    if (m?.chatId !== chat) return;
    if (m.type === "ph_state") {
      phones = m.phones || {}; fresh = m.fresh || {}; busy = m.busy || []; edits = m.edits || {}; defaults = m.defaults || defaults; ko = m.prefs?.ko === true;
      if (m.people) { people = m.people; en = m.en || {}; loading = false; need = m.need === true; art.want(chat, all().map((n) => `${koOf(n)}:프로필`)); }
      if (editing === null && sheet !== "add") render();
    } else if (m.type === "ph_error") { error = m.message || "화면을 만들지 못했어요."; if (m.permission) need = true; loading = false; render(); }
  }));
  return () => { for (const off of offs) { try { off?.(); } catch { /* 이미 정리됨 */ } } inChat.dispose(); vv?.removeEventListener("resize", fit); btn.remove(); root.remove(); };
}
