/**
 * CredOps — "Evergreen" product UI, release 1 (screens S-01 to S-34)
 * Single-file React design prototype. Dependencies: react, react-dom only.
 * All names, numbers and documents are fictional sample data.
 *
 * File map
 *   1. Design tokens and styles
 *   2. Icons and UI primitives
 *   3. Sample data and app shell
 *   4. Access and administration   S-01 … S-12
 *   5. Loan origination            S-13 … S-17
 *   6. AI agents                   S-18 … S-25
 *   7. Credit, geo and customer    S-26 … S-34
 *   8. Screen registry and root
 */
import React, { useState, useEffect, useRef, useMemo, createContext, useContext } from "react";

/* ───────────────────────── 1. DESIGN TOKENS AND STYLES ───────────────────────── */

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=IBM+Plex+Mono:wght@400;500;600&display=swap');

.co{
  --amber:#8a5200; --amber-bg:#fdf3da; --amber-line:#f1d48f; --amber-solid:#d98e04;
  --red:#ac2318; --red-bg:#fdedeb; --red-line:#f4c3bd; --red-solid:#d6453a;
  --r-sm:8px; --r:12px; --r-lg:18px; --r-xl:24px;
  --sh1:0 1px 2px color-mix(in srgb, var(--g900) 5%, transparent), 0 1px 3px color-mix(in srgb, var(--g900) 4%, transparent);
  --sh2:0 10px 28px -12px color-mix(in srgb, var(--g900) 22%, transparent);
  --sh3:0 28px 70px -20px color-mix(in srgb, var(--g950) 38%, transparent);
  --font:'Plus Jakarta Sans',ui-sans-serif,system-ui,'Segoe UI',sans-serif;
  --mono:'IBM Plex Mono',ui-monospace,Consolas,monospace;
  font-family:var(--font); color:var(--ink); background:var(--canvas);
  font-size:14px; line-height:1.5; min-height:100vh; -webkit-font-smoothing:antialiased;
}
.co *,.co *::before,.co *::after{box-sizing:border-box}
body{margin:0}
.co h1,.co h2,.co h3,.co h4,.co p{margin:0}
.co h1{font-size:26px;font-weight:800;letter-spacing:-.025em;line-height:1.2}
.co h2{font-size:16px;font-weight:700;letter-spacing:-.01em}
.co h3{font-size:14px;font-weight:700}
.co button,.co input,.co select,.co textarea{font:inherit;color:inherit}
.co button{cursor:pointer;background:none;border:0;padding:0;text-align:inherit}
.co button:disabled{cursor:not-allowed;opacity:.5}
.co :focus-visible{outline:2px solid var(--g500);outline-offset:2px;border-radius:6px}
.co a{color:var(--g700);font-weight:600;text-decoration:none;cursor:pointer}
.co .mono{font-family:var(--mono);font-size:.93em;letter-spacing:-.01em}
.co .num{font-variant-numeric:tabular-nums}
.co .muted{color:var(--ink3)} .co .sub{color:var(--ink2)}
.co .xs{font-size:12px} .co .sm{font-size:13px} .co .lg{font-size:16px}
.co .b{font-weight:700} .co .sb{font-weight:600}
.co .eyebrow{font-size:11px;font-weight:700;letter-spacing:.09em;text-transform:uppercase;color:var(--ink3)}
.co .row{display:flex;align-items:center;gap:10px}
.co .row.top{align-items:flex-start}
.co .row.wrap{flex-wrap:wrap}
.co .between{justify-content:space-between}
.co .col{display:flex;flex-direction:column;gap:10px}
.co .grow{flex:1;min-width:0}
.co .gap4{gap:4px}.co .gap6{gap:6px}.co .gap16{gap:16px}.co .gap24{gap:24px}
.co .mt4{margin-top:4px}.co .mt8{margin-top:8px}.co .mt12{margin-top:12px}.co .mt16{margin-top:16px}.co .mt24{margin-top:24px}
.co .grid{display:grid;gap:16px}
.co .g2{grid-template-columns:repeat(2,minmax(0,1fr))}
.co .g3{grid-template-columns:repeat(3,minmax(0,1fr))}
.co .g4{grid-template-columns:repeat(4,minmax(0,1fr))}
.co .split{display:grid;gap:20px;grid-template-columns:minmax(0,1fr) 340px;align-items:start}
.co .split.left{grid-template-columns:280px minmax(0,1fr)}
.co .split.even{grid-template-columns:minmax(0,1.05fr) minmax(0,1fr)}
.co .sticky{position:sticky;top:84px}

/* surfaces */
.co .card{background:var(--surface);border:1px solid var(--line);border-radius:var(--r-lg);box-shadow:var(--sh1)}
.co .pad{padding:20px}.co .pad-sm{padding:14px 16px}
.co .card-h{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px}
.co .tint{background:var(--g50);border-color:var(--g200)}
.co .forest{background:radial-gradient(120% 140% at 100% 0%,var(--g700) 0%,var(--g900) 55%,var(--g950) 100%);color:#fff;border:0}
.co .forest .muted,.co .forest .eyebrow,.co .forest .sub{color:var(--g200)}
.co .lift{transition:box-shadow .18s ease,border-color .18s ease,transform .18s ease}
.co .lift:hover{border-color:var(--g300);box-shadow:var(--sh2);transform:translateY(-1px)}
.co .divider{height:1px;background:var(--line);border:0;margin:16px 0}

/* buttons */
.co .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:38px;padding:0 15px;border-radius:10px;font-weight:700;font-size:13px;border:1px solid transparent;white-space:nowrap;transition:background .15s,border-color .15s,box-shadow .15s}
.co .btn-primary{background:var(--g600);color:#fff;box-shadow:0 1px 0 rgba(255,255,255,.16) inset,0 6px 14px -8px color-mix(in srgb, var(--g600) 80%, transparent)}
.co .btn-primary:hover:not(:disabled){background:var(--g700)}
.co .btn-secondary{background:#fff;border-color:var(--line2);color:var(--ink)}
.co .btn-secondary:hover:not(:disabled){border-color:var(--g400);background:var(--g50)}
.co .btn-ghost{color:var(--g700)} .co .btn-ghost:hover:not(:disabled){background:var(--g100)}
.co .btn-danger{background:#fff;border-color:var(--red-line);color:var(--red)} .co .btn-danger:hover:not(:disabled){background:var(--red-bg)}
.co .btn-lime{background:var(--lime);color:var(--g950)}
.co .btn-sm{min-height:30px;padding:0 10px;font-size:12px;border-radius:8px}
.co .btn-lg{min-height:46px;padding:0 20px;font-size:14px}
.co .btn-block{width:100%}
.co .iconbtn{width:36px;height:36px;border-radius:10px;display:inline-grid;place-items:center;border:1px solid var(--line);background:#fff;position:relative;flex:none}
.co .iconbtn:hover{background:var(--g50);border-color:var(--g300)}

/* status chips: icon + text, never colour alone */
.co .chip{display:inline-flex;align-items:center;gap:5px;height:24px;padding:0 9px;border-radius:99px;font-size:12px;font-weight:700;white-space:nowrap;border:1px solid transparent}
.co .chip.ok{background:var(--g100);color:var(--g800);border-color:var(--g200)}
.co .chip.warn{background:var(--amber-bg);color:var(--amber);border-color:var(--amber-line)}
.co .chip.bad{background:var(--red-bg);color:var(--red);border-color:var(--red-line)}
.co .chip.neutral{background:var(--n50);color:var(--ink2);border-color:var(--line)}
.co .chip.live{background:#fff;color:var(--g700);border-color:var(--g300)}
.co .chip.dark{background:var(--g900);color:#fff}
.co .tag{display:inline-flex;align-items:center;gap:5px;padding:3px 8px;border-radius:7px;background:var(--g50);border:1px solid var(--g200);font-size:12px;font-weight:600;color:var(--g800)}
.co .filter{display:inline-flex;align-items:center;gap:7px;height:34px;padding:0 13px;border-radius:99px;border:1px solid var(--line2);background:#fff;font-weight:600;font-size:13px;color:var(--ink2)}
.co .filter[aria-pressed="true"]{background:var(--g900);border-color:var(--g900);color:#fff}
.co .filter .count{font-size:11px;padding:0 6px;border-radius:99px;background:color-mix(in srgb, var(--g600) 12%, transparent)}
.co .filter[aria-pressed="true"] .count{background:rgba(255,255,255,.18)}

/* forms */
.co .field{display:flex;flex-direction:column;gap:6px;min-width:0}
.co .field>label,.co .flabel{font-size:12px;font-weight:700;color:var(--ink2)}
.co .input{width:100%;min-height:40px;padding:8px 12px;border-radius:10px;border:1px solid var(--line2);background:#fff;transition:border-color .15s,box-shadow .15s}
.co .input:focus{outline:none;border-color:var(--g500);box-shadow:0 0 0 3px color-mix(in srgb, var(--g500) 20%, transparent)}
.co .input[readonly],.co .input:disabled{background:var(--n50);color:var(--ink2)}
.co .input.err{border-color:var(--red-solid)}
.co textarea.input{resize:vertical;line-height:1.55}
.co .hint{font-size:12px;color:var(--ink3)} .co .errtext{font-size:12px;color:var(--red);font-weight:600}
.co .affix{display:flex;align-items:center;border:1px solid var(--line2);border-radius:10px;background:#fff;overflow:hidden}
.co .affix:focus-within{border-color:var(--g500);box-shadow:0 0 0 3px color-mix(in srgb, var(--g500) 20%, transparent)}
.co .affix>span{padding:0 11px;color:var(--ink3);font-weight:600;font-size:13px;white-space:nowrap}
.co .affix>input{border:0;outline:0;min-height:38px;width:100%;padding:0 8px;background:transparent}
.co .toggle{width:40px;height:23px;border-radius:99px;background:var(--n300);position:relative;flex:none;transition:background .18s}
.co .toggle::after{content:'';position:absolute;top:3px;left:3px;width:17px;height:17px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.25);transition:transform .18s}
.co .toggle[aria-checked="true"]{background:var(--g600)}
.co .toggle[aria-checked="true"]::after{transform:translateX(17px)}
.co .seg{display:inline-flex;padding:3px;gap:2px;border-radius:11px;background:var(--n100);max-width:100%;flex-wrap:wrap}
.co .seg>button{padding:6px 13px;border-radius:8px;font-size:12.5px;font-weight:700;color:var(--ink2);display:inline-flex;align-items:center;gap:6px;justify-content:center}
.co .seg>button[aria-pressed="true"]{background:#fff;color:var(--g800);box-shadow:0 1px 4px color-mix(in srgb, var(--g900) 14%, transparent)}
.co .seg.block{display:flex}.co .seg.block>button{flex:1}
.co input[type=range]{width:100%;accent-color:var(--g600);height:24px;cursor:pointer}
.co input[type=checkbox],.co input[type=radio]{accent-color:var(--g600);width:16px;height:16px;flex:none}
.co .choice{display:block;width:100%;padding:14px 16px;border:1.5px solid var(--line);border-radius:var(--r);background:#fff;transition:border-color .15s,background .15s}
.co .choice:hover{border-color:var(--g300)}
.co .choice[aria-pressed="true"]{border-color:var(--g600);background:var(--g50);box-shadow:0 0 0 3px color-mix(in srgb, var(--g600) 10%, transparent)}
.co .drop{display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;padding:30px 20px;border:1.5px dashed var(--g400);border-radius:var(--r-lg);background:repeating-linear-gradient(135deg,var(--g50) 0 12px,var(--g50) 12px 24px);cursor:pointer}
.co .drop:hover,.co .drop.over{border-color:var(--g600);background:var(--g100)}

/* tabs */
.co .tabs{display:flex;gap:4px;border-bottom:1px solid var(--line);margin-bottom:20px;overflow-x:auto}
.co .tabs>button{padding:10px 14px;font-weight:700;color:var(--ink3);border-bottom:2.5px solid transparent;margin-bottom:-1px;white-space:nowrap}
.co .tabs>button[aria-selected="true"]{color:var(--g800);border-color:var(--g600)}

/* shell */
.co .shell{display:grid;grid-template-columns:240px minmax(0,1fr);min-height:100vh}
.co .rail{background:linear-gradient(180deg,var(--g900),var(--g950));color:#fff;position:sticky;top:0;height:100vh;display:flex;flex-direction:column;padding:16px 12px;overflow-y:auto}
.co .brand{display:flex;align-items:center;gap:10px;padding:2px 8px 14px}
.co .rail-h{font-size:10.5px;font-weight:700;letter-spacing:.11em;text-transform:uppercase;color:var(--g300);padding:16px 10px 6px}
.co .nav{display:flex;align-items:center;gap:11px;width:100%;padding:9px 10px;border-radius:10px;color:var(--g200);font-weight:600;font-size:13px;position:relative}
.co .nav:hover{background:rgba(255,255,255,.07);color:#fff}
.co .nav[aria-current="page"]{background:rgba(255,255,255,.12);color:#fff}
.co .nav[aria-current="page"]::before{content:'';position:absolute;left:-12px;top:9px;bottom:9px;width:3px;border-radius:0 3px 3px 0;background:var(--lime)}
.co .nav .badge{margin-left:auto;background:var(--lime);color:var(--g950);font-size:11px;font-weight:800;border-radius:99px;padding:0 7px}
.co .topbar{position:sticky;top:0;z-index:20;height:64px;display:flex;align-items:center;gap:14px;padding:0 28px;background:color-mix(in srgb, var(--canvas) 86%, transparent);backdrop-filter:blur(12px);border-bottom:1px solid var(--line)}
.co .search{display:flex;align-items:center;gap:10px;height:38px;width:min(420px,100%);padding:0 12px;border:1px solid var(--line2);border-radius:10px;background:#fff;color:var(--ink3);font-size:13px}
.co .search input{border:0;outline:0;flex:1;min-width:0;background:transparent;color:var(--ink)}
.co kbd{font-family:var(--mono);font-size:11px;border:1px solid var(--line2);border-bottom-width:2px;border-radius:5px;padding:0 5px;color:var(--ink3);background:#fff}
.co .page{padding:26px 28px 96px;max-width:1360px;width:100%;margin:0 auto;animation:rise .28s ease both}
.co .pagehead{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-bottom:22px}
.co .crumbs{display:flex;gap:6px;align-items:center;font-size:12px;color:var(--ink3);margin-bottom:6px}
.co .crumbs button{color:var(--g700);font-weight:700}
@keyframes rise{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}

/* customer shell */
.co .cus-top{position:sticky;top:0;z-index:20;background:rgba(255,255,255,.92);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
.co .cus-in{max-width:1080px;margin:0 auto;padding:0 24px;display:flex;align-items:center;gap:18px;min-height:66px;flex-wrap:wrap}
.co .cus-page{max-width:1080px;margin:0 auto;padding:28px 24px 100px;animation:rise .28s ease both}

/* overlays */
.co .scrim{position:fixed;inset:0;z-index:60;background:color-mix(in srgb, var(--g950) 46%, transparent);backdrop-filter:blur(3px);display:flex;align-items:center;justify-content:center;padding:20px}
.co .scrim.right{justify-content:flex-end;padding:0}
.co .scrim.left{justify-content:flex-start;padding:0}
.co .scrim.high{align-items:flex-start;padding-top:12vh}
.co .modal{width:100%;max-width:520px;max-height:90vh;display:flex;flex-direction:column;background:#fff;border-radius:var(--r-xl);box-shadow:var(--sh3);animation:rise .2s ease both}
.co .modal.wide{max-width:680px}
.co .drawer{width:min(440px,100%);height:100%;display:flex;flex-direction:column;background:#fff;box-shadow:var(--sh3);animation:slide .24s ease both}
.co .drawer.from-left{animation:slideLeft .24s ease both}
.co .ov-h{display:flex;justify-content:space-between;gap:12px;align-items:flex-start;padding:20px 22px 12px}
.co .ov-b{padding:6px 22px 20px;overflow-y:auto;flex:1}
.co .ov-f{display:flex;justify-content:flex-end;gap:10px;flex-wrap:wrap;padding:14px 22px;border-top:1px solid var(--line)}
@keyframes slide{from{transform:translateX(40px);opacity:0}to{transform:none;opacity:1}}
@keyframes slideLeft{from{transform:translateX(-40px);opacity:0}to{transform:none;opacity:1}}
.co .toasts{position:fixed;z-index:90;right:20px;bottom:84px;display:flex;flex-direction:column;gap:8px}
.co .toast{display:flex;gap:10px;align-items:center;padding:12px 16px;border-radius:12px;background:var(--g950);color:#fff;font-weight:600;font-size:13px;box-shadow:var(--sh3);animation:rise .2s ease both;max-width:360px}

/* shared patterns */
.co .avatar{display:inline-grid;place-items:center;border-radius:50%;font-weight:800;flex:none;background:var(--g100);color:var(--g800)}
.co .meter{height:6px;border-radius:99px;background:var(--n200);position:relative;overflow:visible}
.co .meter>i{position:absolute;left:0;top:0;bottom:0;border-radius:99px;background:var(--g500)}
.co .meter>i.warn{background:var(--amber-solid)} .co .meter>i.bad{background:var(--red-solid)}
.co .meter>b{position:absolute;top:-4px;bottom:-4px;width:2px;background:var(--ink)}
.co .stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));background:#fff;border:1px solid var(--line);border-radius:var(--r-lg);overflow:hidden;box-shadow:var(--sh1)}
.co .stat{padding:16px 20px;box-shadow:-1px 0 0 var(--line),0 -1px 0 var(--line)}
.co .stat .v{font-size:28px;font-weight:800;letter-spacing:-.03em;line-height:1.15}
.co .rowcard{display:grid;align-items:center;gap:18px;width:100%;padding:14px 18px;background:#fff;border:1px solid var(--line);border-radius:var(--r);box-shadow:var(--sh1);transition:border-color .15s,box-shadow .15s}
.co button.rowcard:hover{border-color:var(--g400);box-shadow:var(--sh2)}
.co .stack{display:flex;flex-direction:column;gap:10px}
.co .kv{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:18px}
.co .kv dt{font-size:11px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:var(--ink3);margin-bottom:3px}
.co .kv dd{margin:0;font-weight:600;overflow-wrap:anywhere}
.co .banner{display:flex;gap:12px;align-items:flex-start;padding:13px 16px;border-radius:var(--r);border:1px solid var(--g200);background:var(--g50);font-size:13px}
.co .banner.warn{background:var(--amber-bg);border-color:var(--amber-line);color:#5e3800}
.co .banner.bad{background:var(--red-bg);border-color:var(--red-line);color:#7d180f}
.co .timeline{list-style:none;margin:0;padding:0}
.co .timeline>li{position:relative;padding:0 0 20px 40px}
.co .timeline>li::before{content:'';position:absolute;left:13px;top:28px;bottom:2px;width:2px;background:var(--line)}
.co .timeline>li:last-child{padding-bottom:0}.co .timeline>li:last-child::before{display:none}
.co .timeline .node{position:absolute;left:0;top:0;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:var(--g100);color:var(--g800);border:1px solid var(--g200)}
.co .timeline .node.warn{background:var(--amber-bg);color:var(--amber);border-color:var(--amber-line)}
.co .timeline .node.bad{background:var(--red-bg);color:var(--red);border-color:var(--red-line)}
.co .timeline .node.todo{background:#fff;color:var(--ink3);border-color:var(--line2)}
.co .timeline .node.now{background:var(--g600);color:#fff;border-color:var(--g600);box-shadow:0 0 0 5px color-mix(in srgb, var(--g600) 16%, transparent)}
.co .journey{display:flex;gap:6px;list-style:none;margin:0;padding:0}
.co .journey>li{flex:1;min-width:0;font-size:12px;font-weight:700;color:var(--ink3)}
.co .journey>li::before{content:'';display:block;height:5px;border-radius:99px;background:var(--n200);margin-bottom:8px}
.co .journey>li.done{color:var(--g800)}.co .journey>li.done::before{background:var(--g600)}
.co .journey>li.now{color:var(--ink)}.co .journey>li.now::before{background:linear-gradient(90deg,var(--g600) 55%,var(--g200) 55%)}
.co .steps{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:4px}
.co .steps button{display:flex;gap:12px;align-items:center;width:100%;padding:10px 12px;border-radius:12px}
.co .steps button[aria-current="step"]{background:#fff;box-shadow:var(--sh1);border:0}
.co .stepdot{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font-size:12px;font-weight:800;border:1.5px solid var(--line2);background:#fff;color:var(--ink3);flex:none}
.co .stepdot.done{background:var(--g100);border-color:var(--g300);color:var(--g800)}
.co .stepdot.now{background:var(--g600);border-color:var(--g600);color:#fff}
.co pre.code{margin:0;padding:16px;border-radius:var(--r);background:var(--g950);color:var(--g200);font-family:var(--mono);font-size:12px;line-height:1.7;overflow:auto;max-height:520px}

/* screen-specific */
.co .signin{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);min-height:100vh;background:#fff}
.co .signin-art{padding:48px 56px 96px;display:flex;flex-direction:column;justify-content:space-between;gap:32px}
.co .signin-form{display:flex;align-items:center;justify-content:center;padding:40px 24px 96px}
.co .glass{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);border-radius:16px;backdrop-filter:blur(14px)}
.co .flowline{height:2px;flex:1;min-width:24px;background:repeating-linear-gradient(90deg,var(--g400) 0 7px,transparent 7px 13px);background-size:13px 2px;animation:flow 1s linear infinite}
@keyframes flow{to{background-position:13px 0}}
.co .board{display:grid;grid-template-columns:repeat(6,minmax(208px,1fr));gap:12px;overflow-x:auto;padding-bottom:10px}
.co .lane{background:var(--n100);border-radius:var(--r-lg);padding:10px;min-height:420px}
.co .paper{position:relative;background:#fffefb;border:1px solid #dcdfd6;border-radius:6px;box-shadow:0 14px 34px -18px color-mix(in srgb, var(--g900) 35%, transparent);padding:26px 26px 30px;color:#23302a}
.co .zone{display:grid;grid-template-columns:130px minmax(0,1fr);gap:10px;width:100%;padding:7px 6px;border-bottom:1px solid #ebeae1;border-radius:4px;font-size:12.5px;border-left:0;border-right:0;border-top:0}
.co .zone .zv{font-family:var(--mono);overflow-wrap:anywhere}
.co .zone[aria-pressed="true"]{background:color-mix(in srgb, var(--lime) 40%, transparent);outline:2px solid var(--g600)}
.co .xfield{padding:10px 12px;border-radius:12px;border:1px solid var(--line);background:#fff}
.co .xfield.sel{border-color:var(--g600);box-shadow:0 0 0 3px color-mix(in srgb, var(--g600) 14%, transparent)}
.co .xfield.low{background:#fffaf0;border-color:var(--amber-line)}
.co .diff{display:grid;grid-template-columns:minmax(0,1fr) 92px minmax(0,1fr);gap:12px;align-items:center;padding:12px 0;border-top:1px solid var(--line)}
.co .diffval{padding:9px 12px;border-radius:10px;background:var(--canvas);font-family:var(--mono);font-size:12.5px;overflow-wrap:anywhere}
.co .diffval mark{background:#ffd3cd;color:#7d180f;border-radius:3px;padding:0 2px;font-weight:600;text-decoration:underline wavy var(--red-solid);text-underline-offset:3px}
.co .portrait{display:block;width:100%;border-radius:14px;aspect-ratio:4/5}
.co .map{display:block;width:100%;height:auto;border-radius:var(--r);background:var(--n100)}
.co .thumb{display:block;width:100%;aspect-ratio:4/3;border-radius:10px;object-fit:cover}
.co .bubble{max-width:78%;padding:11px 15px;border-radius:18px;white-space:pre-line}
.co .bubble.bot{background:#fff;border:1px solid var(--line);border-bottom-left-radius:5px;align-self:flex-start}
.co .bubble.me{background:var(--g600);color:#fff;border-bottom-right-radius:5px;align-self:flex-end}

/* design review navigator (prototype tool, not part of the product) */
.co .proto{position:fixed;z-index:50;left:50%;bottom:16px;transform:translateX(-50%);display:flex;align-items:center;gap:6px;padding:6px;border-radius:99px;background:color-mix(in srgb, var(--g950) 94%, transparent);color:#fff;box-shadow:var(--sh3);max-width:calc(100% - 24px)}
.co .proto button{display:inline-flex;align-items:center;gap:8px;height:34px;padding:0 12px;border-radius:99px;font-weight:700;font-size:12.5px}
.co .proto button:hover:not(:disabled){background:rgba(255,255,255,.13)}
.co .proto .title{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:300px}

@media (max-width:1180px){
  .co .split,.co .split.even,.co .split.left{grid-template-columns:minmax(0,1fr)}
  .co .sticky{position:static}
  .co .g4{grid-template-columns:repeat(2,minmax(0,1fr))}
  .co .g3{grid-template-columns:repeat(2,minmax(0,1fr))}
  .co .rowcard{grid-template-columns:repeat(auto-fit,minmax(170px,1fr)) !important}
}
@media (max-width:900px){
  .co .shell{grid-template-columns:64px minmax(0,1fr)}
  .co .rail{padding:14px 8px}
  .co .rail .lbl,.co .rail-h,.co .nav .badge{display:none}
  .co .nav{justify-content:center}.co .nav[aria-current="page"]::before{left:-8px}
  .co .g2,.co .g3,.co .g4{grid-template-columns:minmax(0,1fr)}
  .co .signin{grid-template-columns:minmax(0,1fr)}.co .signin-art{display:none}
  .co .page,.co .topbar{padding-left:16px;padding-right:16px}
  .co .diff{grid-template-columns:minmax(0,1fr)}
  .co .hide-sm{display:none}
}
.co .menu{position:absolute;right:0;top:calc(100% + 6px);z-index:31;min-width:240px;padding:6px;background:#fff;border:1px solid var(--line);border-radius:var(--r);box-shadow:var(--sh3)}
.co .menu button{display:flex;align-items:center;gap:10px;width:100%;padding:9px 10px;border-radius:8px;font-weight:600;font-size:13px}
.co .menu button:hover:not(:disabled){background:var(--g50)}
.co .policy{list-style:none;margin:0;padding:0;display:grid;gap:4px;font-size:12px;color:var(--ink3)}
.co .policy li{display:flex;align-items:center;gap:6px}
.co .policy li.ok{color:var(--g700);font-weight:600}
.co .sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.co .scrim .modal.wide{max-width:720px}
@media (prefers-reduced-motion:reduce){
  .co *,.co *::before,.co *::after{animation:none !important;transition:none !important}
}
`;

/* ───────────────────────── 2. ICONS AND UI PRIMITIVES ───────────────────────── */

// One stroke-icon family (24px grid, 1.8 stroke). No emoji anywhere in the product.
const ICONS = {
  home: "M3 10.5 12 3l9 7.5M5 9.5V21h5v-6h4v6h5V9.5",
  folder: "M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
  plus: "M12 5v14M5 12h14",
  pin: "M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  scan: "M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M8 9h8M8 12h8M8 15h5",
  compare: "M8 4 4 8l4 4M4 8h13M16 12l4 4-4 4M20 16H7",
  face: "M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M9 10h.01M15 10h.01M9 15c1.7 1.3 4.3 1.3 6 0",
  users: "M16 20v-1.5a3.5 3.5 0 0 0-3.5-3.5h-6A3.5 3.5 0 0 0 3 18.500V20M9.500 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM21 20v-1.500a3.500 3.500 0 0 0-2.600-3.400M15.500 4.200a3.500 3.500 0 0 1 0 6.700",
  shield: "M12 3 4.500 6v5.500c0 4.600 3.200 8 7.500 9.500 4.300-1.500 7.500-4.900 7.500-9.500V6zM8.800 12l2.200 2.200 4.200-4.400",
  tag: "M3.500 12.200V4.500a1 1 0 0 1 1-1h7.700l8.300 8.300-8.700 8.700zM8 8h.01",
  plug: "M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4",
  file: "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4",
  sliders: "M4 6h10M18 6h2M4 12h2M10 12h10M4 18h12M20 18h0M16 4v4M8 10v4M18 16v4",
  mail: "M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM3.500 6.500 12 13l8.500-6.500",
  history: "M3.500 12a8.500 8.500 0 1 0 2.700-6.200L3.500 8.300M3.500 3.500v4.800h4.800M12 7.500V12l3 2",
  building: "M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M16 9h2a2 2 0 0 1 2 2v10M2.500 21h19M8 7h4M8 11h4M8 15h4",
  check: "M5 12.500 10 17.500 19 7",
  checkCircle: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8 12.300l2.700 2.700L16.200 9.500",
  alert: "M12 3.500 2.500 20h19zM12 10v4M12 17h.01",
  x: "M6 6l12 12M18 6 6 18",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3.500 2",
  lock: "M6 11h12a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1zM8 11V8a4 4 0 0 1 8 0v3",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4",
  bell: "M6 9a6 6 0 0 1 12 0c0 6 2.500 7 2.500 7h-17S6 15 6 9zM10 20a2.200 2.200 0 0 0 4 0",
  arrow: "M5 12h14M13 6l6 6-6 6",
  chevL: "M15 5l-7 7 7 7",
  chevR: "M9 5l7 7-7 7",
  upload: "M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3",
  download: "M12 4v12M7 11l5 5 5-5M4 20h16",
  edit: "M4 20h4L19.500 8.500a2.100 2.100 0 0 0-3-3L5 17zM14 8l2.500 2.500",
  refresh: "M20 11a8 8 0 0 0-14-4.500L4 9M4 4v5h5M4 13a8 8 0 0 0 14 4.500l2-2.500M20 20v-5h-5",
  send: "M21 3 10.500 13.500M21 3l-6.500 18-4-7.500L3 9.500z",
  chat: "M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H10l-5 4v-4H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM8 11h.01M12 11h.01M16 11h.01",
  spark: "M12 3l2 5.500L19.500 10 14 12l-2 5.500L10 12 4.500 10 10 8.500zM19 16l.8 2.200L22 19l-2.200.8L19 22l-.8-2.200L16 19l2.200-.8z",
  eye: "M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  list: "M8 6h13M8 12h13M8 18h13M3.500 6h.01M3.500 12h.01M3.500 18h.01",
  columns: "M4 4h4v16H4zM10 4h4v11h-4zM16 4h4v7h-4z",
  copy: "M9 9h10a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V10a1 1 0 0 1 1-1zM16 9V4a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3",
  logout: "M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 8l-4 4 4 4M6 12h10",
  inbox: "M4 13 6.500 5h11L20 13v6H4zM4 13h5l1.500 2.500h3L15 13h5",
  grid: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  phone: "M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z",
  link: "M10 14a4 4 0 0 0 5.700 0l3-3A4 4 0 0 0 13 5.300l-1.500 1.500M14 10a4 4 0 0 0-5.700 0l-3 3A4 4 0 0 0 11 18.700l1.500-1.500",
  image: "M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM4 17l5-5 4 4 3-3 4 4M15.500 9h.01",
};

function Icon({ name, size = 18, stroke = 1.8, style }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke}
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" style={{ flex: "none", ...style }}>
      <path d={ICONS[name] || ICONS.file} />
    </svg>
  );
}

function Logo({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="var(--lime)" />
      <path d="M22.500 11.200A8 8 0 1 0 22.500 20.800" fill="none" stroke="var(--g950)" strokeWidth="3.600" strokeLinecap="round" />
      <path d="M13.500 16.300l3 3 7-7.300" fill="none" stroke="var(--g600)" strokeWidth="2.800" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const money = (n) => "S$" + Math.round(n).toLocaleString("en-SG");
const initials = (n) => n.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
const maskId = (id) => id.slice(0, 1) + "••••" + id.slice(-4);

function Btn({ children, kind = "secondary", size, icon, block, ...rest }) {
  return (
    <button type="button" className={`btn btn-${kind}${size ? " btn-" + size : ""}${block ? " btn-block" : ""}`} {...rest}>
      {icon && <Icon name={icon} size={size === "sm" ? 14 : 16} />}{children}
    </button>
  );
}

const CHIP_ICON = { ok: "check", warn: "alert", bad: "x", neutral: "clock", live: "refresh", dark: "lock" };
function Chip({ tone = "neutral", children, icon }) {
  return <span className={`chip ${tone}`}><Icon name={icon || CHIP_ICON[tone]} size={12} stroke={2.600} />{children}</span>;
}

function Avatar({ name, size = 36, style }) {
  return <span className="avatar" aria-hidden="true" style={{ width: size, height: size, fontSize: size * 0.34, ...style }}>{initials(name)}</span>;
}

function Toggle({ on, onChange, label, disabled }) {
  return <button type="button" role="switch" aria-checked={on} aria-label={label} className="toggle" disabled={disabled} onClick={() => onChange(!on)} />;
}

function ToggleRow({ label, desc, on, onChange, disabled }) {
  return (
    <div className="row between gap16">
      <div><div className="sb">{label}</div>{desc && <div className="xs muted">{desc}</div>}</div>
      <Toggle on={on} onChange={onChange} label={label} disabled={disabled} />
    </div>
  );
}

function Seg({ value, onChange, options, block, label }) {
  return (
    <div className={`seg${block ? " block" : ""}`} role="group" aria-label={label}>
      {options.map((o) => {
        const v = o.value ?? o;
        return (
          <button type="button" key={v} aria-pressed={value === v} onClick={() => onChange(v)}>
            {o.icon && <Icon name={o.icon} size={14} />}{o.label ?? v}
          </button>
        );
      })}
    </div>
  );
}

function Tabs({ value, onChange, options }) {
  return (
    <div className="tabs" role="tablist">
      {options.map((o) => <button type="button" role="tab" key={o} aria-selected={value === o} onClick={() => onChange(o)}>{o}</button>)}
    </div>
  );
}

function Filters({ value, onChange, options, label }) {
  return (
    <div className="row wrap gap6" role="group" aria-label={label}>
      {options.map((o) => (
        <button type="button" key={o.value} className="filter" aria-pressed={value === o.value} onClick={() => onChange(o.value)}>
          {o.label ?? o.value}{o.count !== undefined && <span className="count">{o.count}</span>}
        </button>
      ))}
    </div>
  );
}

let fieldSeq = 0;
function Field({ label, hint, error, children, style }) {
  const [id] = useState(() => "f" + ++fieldSeq);
  return (
    <div className="field" style={style}>
      <label htmlFor={id}>{label}</label>
      {React.cloneElement(children, { id, "aria-invalid": error ? true : undefined })}
      {error ? <span className="errtext" role="alert">{error}</span> : hint && <span className="hint">{hint}</span>}
    </div>
  );
}
function Input({ value, onChange, className = "", ...rest }) {
  const controlled = onChange ? { value, onChange: (e) => onChange(e.target.value) } : { defaultValue: value };
  return <input className={`input ${className}`} {...controlled} {...rest} />;
}
function Select({ value, onChange, options, ...rest }) {
  const controlled = onChange ? { value, onChange: (e) => onChange(e.target.value) } : { defaultValue: value };
  return <select className="input" {...controlled} {...rest}>{options.map((o) => <option key={o}>{o}</option>)}</select>;
}
function Area({ value, onChange, className = "", ...rest }) {
  return <textarea className={`input ${className}`} value={value} onChange={(e) => onChange(e.target.value)} {...rest} />;
}

/** Modal or right-hand/left-hand drawer. Moves focus in, traps Tab, closes on Escape, restores focus. */
function Overlay({ title, sub, onClose, children, footer, variant = "modal", wide }) {
  const ref = useRef(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    const opener = document.activeElement;
    const list = () => [...ref.current.querySelectorAll('button,input,select,textarea,[tabindex="0"]')].filter((el) => !el.disabled);
    (ref.current.querySelector("input,select,textarea") || list()[0])?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") closeRef.current();
      if (e.key !== "Tab") return;
      const f = list();
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); opener?.focus?.(); };
  }, []);
  const isDrawer = variant === "drawer" || variant === "drawer-left";
  return (
    <div className={`scrim${variant === "drawer" ? " right" : variant === "drawer-left" ? " left" : ""}`} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={ref} role="dialog" aria-modal="true" aria-label={title} className={isDrawer ? `drawer${variant === "drawer-left" ? " from-left" : ""}` : `modal${wide ? " wide" : ""}`}>
        <div className="ov-h">
          <div><h2>{title}</h2>{sub && <p className="sm muted mt4">{sub}</p>}</div>
          <button type="button" className="iconbtn" aria-label="Close" onClick={onClose}><Icon name="x" size={16} /></button>
        </div>
        <div className="ov-b">{children}</div>
        {footer && <div className="ov-f">{footer}</div>}
      </div>
    </div>
  );
}

function PageHead({ crumbs, title, sub, actions, children }) {
  return (
    <header className="pagehead">
      <div className="grow" style={{ minWidth: 260 }}>
        {crumbs && (
          <nav className="crumbs" aria-label="Breadcrumb">
            {crumbs.map(([label, to], i) => (
              <React.Fragment key={label}>
                {i > 0 && <Icon name="chevR" size={12} />}
                {to ? <Go to={to}>{label}</Go> : <span>{label}</span>}
              </React.Fragment>
            ))}
          </nav>
        )}
        <h1>{title}</h1>
        {sub && <p className="sub mt4">{sub}</p>}
        {children}
      </div>
      {actions && <div className="row wrap">{actions}</div>}
    </header>
  );
}

function Stats({ items }) {
  return (
    <div className="stats">
      {items.map((s) => (
        <div className="stat" key={s.label}>
          <div className="eyebrow">{s.label}</div>
          <div className="row between mt8" style={{ alignItems: "flex-end" }}>
            <div className="v num" style={{ color: s.color }}>{s.value}</div>
            {s.spark && <Spark points={s.spark} />}
          </div>
          {s.note && <div className="xs muted mt4">{s.note}</div>}
        </div>
      ))}
    </div>
  );
}

function Spark({ points, w = 72, h = 26 }) {
  const min = Math.min(...points), max = Math.max(...points);
  const d = points.map((p, i) => `${i ? "L" : "M"}${(i / (points.length - 1)) * w},${h - 3 - ((p - min) / (max - min || 1)) * (h - 6)}`).join(" ");
  return <svg width={w} height={h} aria-hidden="true"><path d={d} fill="none" stroke="var(--g500)" strokeWidth="2" strokeLinecap="round" /></svg>;
}

function Meter({ value, tone, mark, label }) {
  return (
    <div className="meter" role="meter" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(value)} aria-label={label}>
      <i className={tone} style={{ width: `${Math.min(100, value)}%` }} />
      {mark !== undefined && <b style={{ left: `${mark}%` }} />}
    </div>
  );
}

function Ring({ value, size = 56, width = 6, tone = "var(--g600)", children, label }) {
  const r = (size - width) / 2, c = 2 * Math.PI * r;
  return (
    <div style={{ position: "relative", width: size, height: size, flex: "none" }} role="img" aria-label={label}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }} aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--n200)" strokeWidth={width} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={tone} strokeWidth={width} strokeLinecap="round"
          strokeDasharray={`${(Math.min(100, value) / 100) * c} ${c}`} />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", fontWeight: 800, fontSize: size * 0.24 }}>{children}</div>
    </div>
  );
}

function Empty({ icon = "inbox", title, children }) {
  return (
    <div className="card pad" style={{ textAlign: "center", padding: 40 }}>
      <span className="avatar" style={{ width: 52, height: 52 }}><Icon name={icon} size={22} /></span>
      <h3 className="mt12">{title}</h3>
      <p className="sm muted mt4">{children}</p>
    </div>
  );
}

/* ───────────────────────── 3. SHARED DATA, THEME AND APP SHELL ───────────────────────── */

/* ───────────────────────── THEME: ONE POINT OF COLOUR CONTROL ─────────────────────────
 * Change `brand` (and optionally `accent`) below, or pick a preset / custom colour from the
 * palette button in the review bar. Every shade, tint, border, shadow and chart colour in the
 * product is derived from these two values. Status colours (red, amber) stay fixed on purpose.
 * The brand shade is darkened automatically if white text on it would fall below 4.5:1 contrast.
 */
const DEFAULT_THEME = { name: "Evergreen", brand: "#12754b", accent: "#c8f169" };
const THEME_PRESETS = [
  DEFAULT_THEME,
  { name: "Ocean", brand: "#0f6b8f", accent: "#9be7ff" },
  { name: "Indigo", brand: "#4457c4", accent: "#ffd666" },
  { name: "Terracotta", brand: "#b4502d", accent: "#ffd9a8" },
  { name: "Plum", brand: "#8a3fa0", accent: "#f0c2ff" },
  { name: "Slate", brand: "#35566b", accent: "#ffe08a" },
];

const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
function hexToHsl(hex) {
  const n = parseInt(hex.slice(1), 16);
  const r = ((n >> 16) & 255) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
  let h = 0, s = 0;
  const l = (mx + mn) / 2;
  if (mx !== mn) {
    const d = mx - mn;
    s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
    h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h *= 60;
  }
  return [h, s * 100, l * 100];
}
function hslToHex(h, s, l) {
  h = ((h % 360) + 360) % 360; s = clamp(s, 0, 100) / 100; l = clamp(l, 0, 100) / 100;
  const k = (n) => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
  const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return "#" + [f(0), f(8), f(4)].map((x) => Math.round(x * 255).toString(16).padStart(2, "0")).join("");
}
const lumOf = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; })
    .reduce((t, v, i) => t + v * [0.2126, 0.7152, 0.0722][i], 0);
};
const contrastOnWhite = (hex) => 1.05 / (lumOf(hex) + 0.05);

function buildThemeCss({ brand, accent }) {
  let [h, s, l] = hexToHsl(brand);
  while (contrastOnWhite(hslToHex(h, s, l)) < 4.5 && l > 8) l -= 1;
  const up = (p) => l + (100 - l) * p, S = (p) => s * p;
  const v = {
    950: hslToHex(h, S(0.9), l * 0.27), 900: hslToHex(h, S(0.9), l * 0.44), 800: hslToHex(h, S(0.95), l * 0.62),
    700: hslToHex(h, S(0.97), l * 0.8), 600: hslToHex(h, s, l), 500: hslToHex(h, s, up(0.1)),
    400: hslToHex(h, S(0.85), up(0.36)), 300: hslToHex(h, S(0.75), up(0.62)), 200: hslToHex(h, S(0.7), up(0.8)),
    100: hslToHex(h, S(0.65), up(0.9)), 50: hslToHex(h, S(0.6), up(0.95)),
  };
  const lines = Object.entries(v).map(([k, x]) => `--g${k}:${x}`);
  const hue = Math.round(h);
  lines.push(
    `--lime:${accent}`, `--ink:hsl(${hue} 28% 8%)`, `--ink2:hsl(${hue} 12% 28%)`, `--ink3:hsl(${hue} 9% 38%)`,
    `--line:hsl(${hue} 18% 90%)`, `--line2:hsl(${hue} 14% 82%)`, `--canvas:hsl(${hue} 28% 97%)`, `--surface:#fff`,
    `--n50:hsl(${hue} 16% 95%)`, `--n100:hsl(${hue} 16% 93%)`, `--n200:hsl(${hue} 14% 89%)`,
    `--n300:hsl(${hue} 12% 83%)`, `--n400:hsl(${hue} 8% 69%)`,
  );
  return `.co{${lines.join(";")}}`;
}
const accentFor = (brand) => { const [h] = hexToHsl(brand); return hslToHex(h + 55, 85, 70); };

Object.assign(ICONS, {
  rocket: "M5 15c-1 1-1.5 4-1.5 4s3-.5 4-1.5M9 12l3 3M14 4c4-1.5 6-1 6-1s.5 2-1 6l-5 5-4-4zM9.5 8.5H6l-2 3 3.5.5M15.5 14.5V18l-3 2-.5-3.5",
  chart: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  undo: "M9 14 4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3",
  key: "M14 10a4 4 0 1 0-3.900 4H11l1 1h2v2h2v2h3v-3l-5.700-5.700",
  user: "M20 21v-1a5 5 0 0 0-5-5H9a5 5 0 0 0-5 5v1M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
  dots: "M5 12h.01M12 12h.01M19 12h.01",
  camera: "M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
  calendar: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",
  up: "M12 19V5M5 12l7-7 7 7",
  down: "M6 9l6 6 6-6",
  trash: "M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3",
  palette: "M12 3a9 9 0 1 0 0 18c1.500 0 2-1 1.500-2-.5-1.200.2-2.500 1.700-2.500H17a4 4 0 0 0 4-4c0-5-4-9.500-9-9.500zM7.500 11h.01M10 7.500h.01M14.500 7.500h.01M17 11h.01",
  swap: "M7 4 3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7",
  ban: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM5.600 5.600l12.800 12.800",
  filecheck: "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 14l2 2 4-4",
});

/** Small popover menu. Closes on Escape or outside click. */
function Menu({ label, items }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return undefined;
    const k = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, [open]);
  return (
    <span style={{ position: "relative", display: "inline-block" }}>
      <button type="button" className="btn btn-secondary" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(!open)}>{label}<Icon name="down" size={14} /></button>
      {open && (
        <>
          <div style={{ position: "fixed", inset: 0, zIndex: 30 }} onClick={() => setOpen(false)} aria-hidden="true" />
          <div role="menu" className="menu">
            {items.map((it) => (
              <button type="button" role="menuitem" key={it.label} disabled={it.disabled} onClick={() => { setOpen(false); it.onClick(); }}>
                <Icon name={it.icon} size={15} />{it.label}
              </button>
            ))}
          </div>
        </>
      )}
    </span>
  );
}

/** Prototype clock: the BRD's working day is 25 Nov 2026. */
const stamp = () => "25 Nov, " + new Date().toTimeString().slice(0, 5);

const DOC_TONE = { "Customer yet to upload": "neutral", "Partly received": "warn", Received: "ok", Processing: "live", Extracted: "ok", "Could not read": "bad", "Re-upload requested": "warn", Replaced: "neutral" };
const docTone = (s) => DOC_TONE[s] || "neutral";
const DOC_STATUS_ICON = { "Customer yet to upload": "clock", "Partly received": "alert", Received: "check", Processing: "refresh", Extracted: "check", "Could not read": "x", "Re-upload requested": "undo" };

/* ───────────────────────── SHARED SAMPLE DATA (the prototype's "database") ───────────────────────── */

const STAGES = ["Draft", "Documents pending", "Under review", "Sent for approval", "Approved", "Disbursed"];
const OTHER_STAGES = ["Offer sent", "Rejected", "Withdrawn", "Cancelled", "Expired"];
const STAGE_TONE = { Draft: "neutral", "Documents pending": "live", "Under review": "warn", "Sent for approval": "live", Approved: "ok", "Offer sent": "live", Disbursed: "ok", Rejected: "bad", Withdrawn: "neutral", Cancelled: "neutral", Expired: "neutral" };

const item = (name, file, by, status, o = {}) => ({ name, file, by, status, req: true, who: "both", files: [1, 1], ...o });

const SEED_APPS = [
  {
    lan: "LA-2026-00427", name: "Tan Li Ting", product: "Personal loan", amount: 24000, term: "3 years", source: "CredOps", docs: [3, 5], stage: "Documents pending",
    checks: ["wait", "wait", "wait"], note: "2 documents still missing", updated: "Just now", branch: "Tampines", agent: "Aisha Tan", email: "tan.liting@mail.example", mobile: "+65 9345 7781",
    address: "Blk 318 Clementi Avenue 5, #11-204, Singapore 120318", nric: "",
    portal: { status: "Active", verified: "25 Nov, 11:02", consent: "v1.2 · 25 Nov, 11:03", last: "25 Nov, 11:03" },
    req: { sentAt: "25 Nov, 10:40", to: "tan.liting@mail.example", verified: "25 Nov, 11:02", expires: "27 Nov, 10:40", reminder: "26 Nov, 10:40", note: "If your bank statement PDF is password protected, you can enter the password when you upload." },
    items: [
      item("Loan application form", "application_tlt.pdf", "Customer", "Extracted", { received: "25 Nov, 11:06" }),
      item("NRIC (national ID), front and back", "nric_front_back.jpg", "Customer", "Extracted", { received: "25 Nov, 11:07", files: [2, 2] }),
      item("Bank statement (3 months)", "dbs_statement_oct.pdf", "Customer", "Could not read", { received: "25 Nov, 11:09", sub: "Password-protected, no password given", req: false }),
      item("Latest 3 payslips", "payslip_oct.pdf", "Customer", "Partly received", { received: "1 of 3 files", sub: "Customer yet to upload 2 files", files: [1, 3] }),
      item("CPF contribution history (12 months)", "", "—", "Customer yet to upload", { files: [0, 1] }),
    ],
    suggest: [
      { f: "NRIC", v: "S9234567F", src: "NRIC", c: 99, k: "nric" }, { f: "Date of birth", v: "03 Aug 1992", src: "NRIC", c: 98, k: "dob" },
      { f: "Employer", v: "Changi Precision Pte Ltd", src: "Application form", c: 94, k: "employer" }, { f: "Gross monthly income", v: "S$5,400", src: "Application form", c: 71, k: "income" },
      { f: "Address", v: "Blk 318 Clementi Ave 5, #11-204, S(120318)", src: "NRIC", c: 97, k: "address", same: true },
    ],
    log: [["check", "Customer uploaded 4 files", "25 Nov, 11:09"], ["check", "Customer verified email and accepted PDPA notice", "25 Nov, 11:03"], ["check", "Documents requested by Aisha Tan · 5 documents", "25 Nov, 10:40"], ["check", "Application created · LA-2026-00427", "25 Nov, 10:38"]],
  },
  {
    lan: "LA-2026-00418", name: "Siti Aminah binti Rahman", product: "Home loan", amount: 380000, term: "25 years", source: "CredOps", docs: [5, 6], stage: "Under review", checks: ["warn", "bad", "bad"],
    note: "Returned by credit", updated: "12 min ago", branch: "Tampines", agent: "Aisha Tan", email: "siti.aminah@mail.example", mobile: "+65 9123 4567",
    address: "Blk 12 Tampines Street 11, #05-123, Singapore 521012", nric: "S8812345D",
    returned: { by: "Rajesh Kumar", at: "25 Nov, 10:52", note: "Please resolve both before sending back. Happy to approve once address is confirmed.", items: [{ t: "Get an updated address proof (address differs from NRIC)", to: "S-49" }, { t: "Confirm identity: face match failed at 64% with no override", to: "S-25" }] },
    portal: { status: "Active", verified: "10 Nov, 15:41", consent: "v1.2 · 10 Nov, 15:42", last: "19 Nov, 21:02" },
    visit: { agent: "Farid Hassan", due: "today" },
    req: { sentAt: "10 Nov, 14:30", to: "siti.aminah@mail.example", verified: "10 Nov, 15:41", expires: "12 Nov, 14:30", reminder: null, note: "" },
    items: [
      item("Loan application form", "application_form.pdf", "Aisha Tan", "Extracted", { flag: "2 fields to review", received: "10 Nov" }),
      item("NRIC (national ID)", "nric_front_back.jpg", "Customer", "Extracted", { received: "10 Nov" }),
      item("Passport", "passport.pdf", "Customer", "Extracted", { received: "10 Nov" }),
      item("Utility bill", "sp_group_oct2026.pdf", "Customer", "Re-upload requested", { received: "19 Nov", sub: "25 Nov · address mismatch", due: "27 Nov, 11:05", reason: "Address doesn't match other documents", message: "The address on your utility bill (Blk 12 Tampines Street 11) is different from your NRIC (Blk 21 Tampines Street 11). Please upload a recent utility bill or bank statement, dated within the last 3 months, showing your current address." }),
      item("Property title deed", "title_deed.pdf", "Aisha Tan", "Processing", { who: "agent", received: "20 Nov" }),
      item("Bank statement (3 months)", "", "—", "Customer yet to upload", { req: false, due: "27 Nov, 11:05", sub: "Requested 25 Nov · due 27 Nov, 11:05" }),
    ],
    log: [["undo", "Returned by Rajesh Kumar · 2 items to fix", "25 Nov, 10:52"], ["face", "Photo Comparison failed on passport", "20 Nov, 12:05"], ["compare", "Document Validation ran 3 jobs: 1 difference", "20 Nov, 12:04"], ["scan", "Document Processor finished 4 documents", "20 Nov, 12:02"]],
    supportDocs: [
      { name: "Updated utility bill (Tampines)", file: "sp_group_nov2026.pdf", by: "Aisha Tan", uploaded: "26 Nov, 09:15", status: "Extracted", idpStatus: "done", note: "Uploaded to resolve address mismatch flagged by credit team" },
      { name: "Employer letter (income confirmation)", file: "employer_letter_marina.pdf", by: "Aisha Tan", uploaded: "26 Nov, 09:18", status: "Processing", idpStatus: "processing", note: "Sent for extraction. Result expected within a few minutes." },
    ],
  },
  { lan: "LA-2026-00423", name: "Kavitha Raj", product: "Home loan", amount: 450000, term: "20 years", source: "CredOps", docs: [3, 5], stage: "Documents pending", checks: ["wait", "wait", "wait"], note: "Link expired · 2 documents missing", updated: "Yesterday", branch: "Woodlands", agent: "Aisha Tan", email: "kavitha.raj@mail.example", mobile: "+65 8123 0098", address: "Blk 90 Woodlands Drive 16, #10-10, Singapore 730090", nric: "S8105500B",
    portal: { status: "Active", verified: "22 Nov, 09:14", consent: "v1.2 · 22 Nov, 09:15", last: "22 Nov, 09:20" },
    req: { sentAt: "23 Nov, 09:15", to: "kavitha.raj@mail.example", verified: "23 Nov, 09:30", expires: "25 Nov, 09:15", reminder: null, expired: true, note: "" },
    items: [item("Loan application form", "form.pdf", "Customer", "Extracted"), item("NRIC (national ID)", "nric.jpg", "Customer", "Extracted"), item("Utility bill", "bill.pdf", "Customer", "Extracted"), item("Latest 3 payslips", "", "—", "Customer yet to upload", { files: [0, 3] }), item("Title deed", "", "—", "Customer yet to upload")] },
  { lan: "LA-2026-00421", name: "Lim Wei Jie", product: "Personal loan", amount: 25000, term: "5 years", source: "External LOS", docs: [3, 4], stage: "Documents pending", checks: ["wait", "wait", "wait"], note: "Customer uploaded utility bill", updated: "40 min ago", branch: "Tampines", agent: "Aisha Tan", email: "weijie.lim@mail.example", mobile: "+65 9000 1234", address: "Blk 17 Bishan Street 22, #08-90, Singapore 570017", nric: "S9112233A" },
  { lan: "LA-2026-00402", name: "Nurul Izzah Kamal", product: "Vehicle loan", amount: 68000, term: "7 years", proposedRate: 3.25, source: "CredOps", docs: [4, 4], stage: "Sent for approval", checks: ["ok", "ok", "warn"], note: "1 override", updated: "1 h ago", branch: "Tampines", agent: "Aisha Tan", email: "nurul.k@mail.example", mobile: "+65 9111 2222", address: "Blk 301 Tampines Street 32, #04-10, Singapore 520301", nric: "S9001234B" },
  { lan: "LA-2026-00395", name: "Tan Boon Huat", product: "Personal loan", amount: 30000, term: "4 years", source: "External LOS", docs: [4, 4], stage: "Sent for approval", checks: ["ok", "ok", "ok"], note: "All passed", updated: "3 h ago", branch: "Woodlands", agent: "Daniel Ng", email: "boonhuat.t@mail.example", mobile: "+65 9333 4444", address: "Blk 700 Woodlands Ave 6, #02-15, Singapore 730700", nric: "S7512345C" },
  { lan: "LA-2026-00389", name: "Priya Devi", product: "Home loan", amount: 520000, term: "25 years", source: "CredOps", docs: [6, 6], stage: "Sent for approval", checks: ["ok", "warn", "ok"], note: "1 gap accepted", updated: "1 day ago", branch: "Tampines", agent: "Aisha Tan", email: "priya.devi@mail.example", mobile: "+65 9444 5555", address: "Blk 55 Pasir Ris Drive 1, #12-30, Singapore 510055", nric: "S8200100D" },
  { lan: "LA-2026-00410", name: "Mohd Azlan", product: "Vehicle loan", amount: 92000, term: "7 years", source: "CredOps", docs: [4, 4], stage: "Under review", checks: ["ok", "ok", "bad"], note: "Face match failed", updated: "2 h ago", branch: "Jurong East", agent: "Aisha Tan", email: "azlan.m@mail.example", mobile: "+65 9555 6666", address: "Blk 88 Jurong East Street 13, #04-512, Singapore 600088", nric: "S8700099E" },
  { lan: "LA-2026-00426", name: "Marcus Teo", product: "Personal loan", amount: 15000, term: "2 years", source: "CredOps", docs: [0, 3], stage: "Documents pending", checks: ["wait", "wait", "wait"], note: "Documents not requested yet", updated: "5 min ago", branch: "Tampines", agent: "Aisha Tan", email: "marcus.teo@mail.example", mobile: "+65 9666 7777", address: "Blk 12 Bedok South Road, #05-02, Singapore 460012", nric: "" },
  { lan: "LA-2026-00425", name: "Hafiz Rahman", product: "Personal loan", amount: 18000, term: "3 years", source: "CredOps", docs: [0, 3], stage: "Draft", checks: ["wait", "wait", "wait"], note: "Draft", updated: "Just now", branch: "Tampines", agent: "Aisha Tan", email: "hafiz.r@mail.example", mobile: "+65 8899 2210", address: "Blk 205 Bedok North Avenue 1, #03-45, Singapore 460205", nric: "S9021553J" },
  { lan: "LA-2026-00366", name: "Arjun Pillai", product: "Personal loan", amount: 45000, term: "3 years", source: "CredOps", docs: [4, 4], stage: "Approved", checks: ["ok", "ok", "ok"], note: "Approved 20 Nov · record the offer", updated: "Today", branch: "Tampines", agent: "Aisha Tan", email: "arjun.p@mail.example", mobile: "+65 9777 8888", address: "Blk 10 Toa Payoh Lorong 7, #07-11, Singapore 310010", nric: "S8300456F",
    decision: { type: "Approve", amount: 45000, months: 36, by: "Rajesh Kumar", at: "20 Nov, 10:02" } },
  { lan: "LA-2026-00341", name: "Chong Mei Yee", product: "Home loan", amount: 610000, term: "25 years", source: "CredOps", docs: [6, 6], stage: "Disbursed", checks: ["ok", "ok", "ok"], note: "Disbursed 16 Nov", updated: "16 Nov", branch: "Tampines", agent: "Aisha Tan", email: "meiyee.c@mail.example", mobile: "+65 9888 9999", address: "9 Lorong Chuan, Singapore 556745", nric: "S7901234G" },
  { lan: "LA-2026-00358", name: "Ong Kok Leong", product: "Personal loan", amount: 52000, term: "5 years", source: "CredOps", docs: [4, 4], stage: "Rejected", checks: ["ok", "warn", "ok"], note: "Rejected 12 Nov", updated: "12 Nov", branch: "Woodlands", agent: "Daniel Ng", email: "kokleong.o@mail.example", mobile: "+65 9222 3333", address: "Blk 21 Woodlands Street 81, #03-03, Singapore 730021", nric: "S7000111H" },
];

const SEED_USERS = [
  { n: "Aisha Tan", e: "aisha.tan", r: "Loan agent", b: "Tampines", last: "Active now", s: "Active" },
  { n: "Rajesh Kumar", e: "rajesh.k", r: "Credit approver", b: "Tampines", last: "2 h ago", s: "Active" },
  { n: "Farid Hassan", e: "farid.h", r: "Collection agent", b: "Jurong East", last: "Yesterday", s: "Active" },
  { n: "Mei Ling Wong", e: "meiling.w", r: "Ops supervisor", b: "HQ", last: "10 min ago", s: "Active" },
  { n: "Daniel Ng", e: "daniel.n", r: "Loan agent", b: "Woodlands", last: "Invite expires 28 Nov, 10:15", s: "Invited" },
  { n: "Grace Sim", e: "grace.s", r: "Credit approver", b: "HQ", last: "3 Oct", s: "Disabled" },
  { n: "Kelvin Lau", e: "kelvin.l", r: "Loan agent", b: "Jurong East", last: "Yesterday", s: "Active" },
  { n: "Nora Abdullah", e: "nora.a", r: "Tenant admin", b: "HQ", last: "Active now", s: "Active" },
];

const SEED_BRANCHES = [
  { name: "HQ", address: "1 Raffles Place, #20-01, Singapore 048616", users: 14, open: 0, active: true },
  { name: "Tampines", address: "Blk 201 Tampines Central 1, #01-05, Singapore 520201", users: 21, open: 118, active: true },
  { name: "Jurong East", address: "2 Jurong East Street 21, #03-10, Singapore 609601", users: 17, open: 96, active: true },
  { name: "Woodlands", address: "30 Woodlands Avenue 2, #02-14, Singapore 738343", users: 12, open: 61, active: true },
];

const d = (name, req, files, who = "Customer or agent", note = "") => ({ name, req, files, who, note });
const SEED_PRODUCTS = [
  { name: "Home loan", code: "HL", status: "Active", min: 100000, max: 2000000, minM: 60, maxM: 420, rate: "4.10% reducing", collateral: "Residential property", agents: [1, 1, 1, 1], tdsr: 55,
    docs: [d("Loan application form", "Required", "1"), d("NRIC (national ID), front and back", "Required", "1–2"), d("Utility bill", "Required", "1"), d("Property title deed", "Required", "1", "Agent only")] },
  { name: "Personal loan", code: "PL", status: "Active", min: 5000, max: 150000, minM: 12, maxM: 84, rate: "6.50% reducing", collateral: "None (unsecured)", agents: [1, 1, 0, 1], tdsr: 55,
    docs: [d("Loan application form", "Required", "1"), d("NRIC (national ID), front and back", "Required", "1–2"), d("Latest 3 payslips", "Required", "3"), d("CPF contribution history (12 months)", "Required", "1"), d("Bank statement (3 months)", "Optional", "1–3"), d("IRAS Notice of Assessment", "Optional", "1", "Customer or agent", "Self-employed only")] },
  { name: "Vehicle loan", code: "VL", status: "Active", min: 20000, max: 300000, minM: 12, maxM: 108, rate: "2.90% flat", collateral: "Vehicle", agents: [1, 1, 0, 1], tdsr: 55,
    docs: [d("Loan application form", "Required", "1"), d("NRIC (national ID), front and back", "Required", "1–2"), d("Vehicle quotation", "Required", "1")] },
  { name: "SME working capital", code: "SME", status: "Draft", min: 50000, max: 1000000, minM: 12, maxM: 60, rate: "7.20% reducing", collateral: "None (unsecured)", agents: [1, 1, 0, 0], tdsr: 55,
    docs: [d("Loan application form", "Required", "1"), d("NRIC (national ID), front and back", "Required", "1–2"), d("ACRA business profile", "Required", "1"), d("Bank statement (3 months)", "Required", "1–3")] },
];
const ALL_DOC_TYPES = ["Loan application form", "NRIC (national ID), front and back", "Passport", "Utility bill", "Property title deed", "Latest 3 payslips", "CPF contribution history (12 months)", "Bank statement (3 months)", "IRAS Notice of Assessment", "Vehicle quotation", "ACRA business profile"];

const SEED_VISITS = [
  { lan: "LA-2026-00377", customer: "Ahmad Faizal bin Yusof", address: "Blk 456 Jurong West Street 41, #08-210, Singapore 640456", type: "Re-visit", by: "Mei Ling Wong", due: "23 Nov", status: "Overdue", collector: "Farid Hassan" },
  { lan: "LA-2026-00418", customer: "Siti Aminah binti Rahman", address: "Blk 12 Tampines Street 11, #05-123, Singapore 521012", type: "Pre-approval inspection", by: "Aisha Tan", due: "Today", status: "Due today", collector: "Farid Hassan" },
  { lan: "LA-2026-00410", customer: "Mohd Azlan", address: "Blk 88 Jurong East Street 13, #04-512, Singapore 600088", type: "Collection visit", by: "Mei Ling Wong", due: "Today", status: "Due today", collector: "Farid Hassan" },
  { lan: "LA-2026-00351", customer: "Chong Mei Yee", address: "9 Lorong Chuan, Singapore 556745", type: "Collection visit", by: "Mei Ling Wong", due: "17 Nov", status: "Uploaded", collector: "Farid Hassan" },
];

const SEED_PORTAL = {
  linkHours: 48, reminder: true, codeMinutes: 10, notifyAgent: true, inactiveDays: 30, inviteHours: 72,
  emails: { docRequest: true, reminder: true, reupload: true, received: true, review: false, decision: false, withdrawn: true },
  pdpaVersion: "v1.2", pdpaDate: "18 Nov 2026",
  pdpaText: "Merlion Finance collects, uses and discloses your personal data, including your NRIC and photographs, to assess your loan application, verify your identity (including comparing your photographs) and meet regulatory requirements.",
  pdpaHistory: [["v1.2", "18 Nov 2026", "Added photo comparison wording"], ["v1.1", "2 Sep 2026", "Retention period clarified"], ["v1.0", "1 Jun 2026", "First notice"]],
};

const SEED_NOTIFS = {
  agent: [
    { id: "a1", type: "Credit", icon: "undo", tone: "bad", title: "LA-2026-00418 returned by Rajesh Kumar", text: "2 items to fix: updated address proof, confirm face match", when: "10:52", day: "Today", to: "S-17", lan: "LA-2026-00418", unread: true },
    { id: "a2", type: "Customer activity", icon: "upload", tone: "ok", title: "Tan Li Ting uploaded 4 files for LA-2026-00427", text: "2 documents still missing · bank statement could not be read", when: "11:09", day: "Today", to: "S-48", lan: "LA-2026-00427", unread: true },
    { id: "a3", type: "Customer activity", icon: "clock", tone: "warn", title: "Document request link expired for LA-2026-00423", text: "Kavitha Raj · 2 documents still missing · Resend link", when: "09:15", day: "Today", to: "S-17", lan: "LA-2026-00423", unread: true },
    { id: "a4", type: "AI agents", icon: "face", tone: "bad", title: "Photo Comparison failed for LA-2026-00418", text: "Application photo vs passport scored 64%", when: "08:40", day: "Today", to: "S-25", lan: "LA-2026-00418", unread: true },
    { id: "a5", type: "Credit", icon: "check", tone: "ok", title: "LA-2026-00366 approved", text: "S$45,000 over 36 months · record the offer", when: "20 Nov", day: "Earlier", to: "S-53", lan: "LA-2026-00366", unread: false },
    { id: "a6", type: "Reassignments", icon: "swap", tone: "neutral", title: "LA-2026-00419 reassigned to you by Daniel Ng", text: "Customer moved to Tampines", when: "19 Nov", day: "Earlier", to: "S-14", unread: false },
  ],
  approver: [
    { id: "p1", type: "Credit", icon: "inbox", tone: "warn", title: "LA-2026-00402 sent for approval by Aisha Tan", text: "1 override to review", when: "11:20", day: "Today", to: "S-27", lan: "LA-2026-00402", unread: true },
    { id: "p2", type: "Credit", icon: "inbox", tone: "ok", title: "LA-2026-00395 sent for approval by Daniel Ng", text: "All agent checks passed", when: "09:05", day: "Today", to: "S-27", lan: "LA-2026-00395", unread: true },
    { id: "p3", type: "AI agents", icon: "compare", tone: "warn", title: "1 accepted gap on LA-2026-00389", text: "Employer name differs between documents", when: "24 Nov", day: "Earlier", to: "S-27", lan: "LA-2026-00389", unread: false },
  ],
  collector: [
    { id: "c1", type: "Visits", icon: "calendar", tone: "warn", title: "Visit assigned: LA-2026-00418", text: "Pre-approval inspection · due today · by Aisha Tan", when: "09:30", day: "Today", to: "S-57", unread: true },
    { id: "c2", type: "Visits", icon: "mail", tone: "bad", title: "Re-upload requested for LA-2026-00377", text: "Your supervisor emailed you to retake the photos", when: "18 Nov", day: "Earlier", to: "S-29", unread: true },
  ],
  supervisor: [
    { id: "s1", type: "AI agents", icon: "pin", tone: "bad", title: "Geo Verification fail: LA-2026-00377", text: "Photos taken about 2.4 km from the property", when: "18 Nov", day: "Earlier", to: "S-31", lan: "LA-2026-00377", unread: true },
    { id: "s2", type: "AI agents", icon: "pin", tone: "warn", title: "Photos with no location: LA-2026-00340", text: "1 untagged photo in the latest upload", when: "15 Nov", day: "Earlier", to: "S-30", unread: false },
  ],
  admin: [
    { id: "d1", type: "People", icon: "users", tone: "warn", title: "Daniel Ng has not activated their account", text: "Invite link expires 28 Nov, 10:15 · resend it", when: "09:00", day: "Today", to: "S-04", unread: true },
    { id: "d2", type: "System", icon: "plug", tone: "warn", title: "LOS callback retrying", text: "Photo comparison results for LA-2026-00395", when: "11:30", day: "Today", to: "S-07", unread: true },
    { id: "d3", type: "System", icon: "shield", tone: "neutral", title: "PDPA notice v1.2 published", text: "Existing customers will be asked to accept again", when: "18 Nov", day: "Earlier", to: "S-43", unread: false },
  ],
  platform: [
    { id: "f1", type: "System", icon: "building", tone: "warn", title: "Harbor Capital is still onboarding", text: "3 setup steps left", when: "10:00", day: "Today", to: "S-02", unread: true },
  ],
};

const ROLES = {
  platform: { label: "Platform admin", user: "Priya Menon", org: "CredOps platform", home: "S-02" },
  admin: { label: "Tenant admin", user: "Nora Abdullah", home: "S-40" },
  agent: { label: "Loan agent", user: "Aisha Tan", home: "S-13" },
  approver: { label: "Credit approver", user: "Rajesh Kumar", home: "S-26" },
  collector: { label: "Collection agent", user: "Farid Hassan", home: "S-57" },
  supervisor: { label: "Ops supervisor", user: "Mei Ling Wong", home: "S-30" },
  customer: { label: "Customer", user: "Siti Aminah", home: "S-32" },
};

// Every screen a role touches, in the order they meet it. Drives the review navigator.
const ROLE_FLOWS = {
  platform: ["S-01", "S-02", "S-03", "S-54", "S-63"],
  admin: ["S-01", "S-40", "S-04", "S-35", "S-36", "S-37", "S-41", "S-05", "S-42", "S-06", "S-62", "S-07", "S-43", "S-08", "S-09", "S-10", "S-11", "S-44", "S-12", "S-54", "S-39"],
  agent: ["S-01", "S-13", "S-14", "S-15", "S-45", "S-16", "S-46", "S-47", "S-58", "S-48", "S-17", "S-49", "S-50", "S-51", "S-52", "S-18", "S-19", "S-20", "S-21", "S-22", "S-23", "S-24", "S-25", "S-28", "S-53", "S-54", "S-39"],
  approver: ["S-01", "S-26", "S-27", "S-55", "S-56", "S-14", "S-15", "S-17", "S-18", "S-19", "S-20", "S-21", "S-22", "S-24", "S-25", "S-54", "S-39"],
  collector: ["S-01", "S-57", "S-28", "S-29", "S-54", "S-39"],
  supervisor: ["S-01", "S-30", "S-31", "S-50", "S-44", "S-12", "S-54", "S-39"],
  customer: ["S-58", "S-59", "S-60", "S-32", "S-33", "S-34", "S-61", "S-38", "S-01"],
};

const ROLE_ORDER = ["platform", "admin", "agent", "approver", "collector", "supervisor", "customer"];

const AGENT_LINKS = [["Document Processor", "S-18", "scan", ["S-19"]], ["Document Validation", "S-20", "compare", ["S-21", "S-22", "S-23"]], ["Photo Comparison", "S-24", "face", ["S-25"]]];
const NAV = {
  platform: [["Platform", [["Tenants", "S-02", "building"], ["New tenant", "S-03", "plus"], ["Role management", "S-63", "shield"]]]],
  admin: [
    ["Setup", [["Workspace setup", "S-40", "rocket"]]],
    ["Administration", [["Users and roles", "S-04", "users", ["S-35", "S-36", "S-41"]], ["Roles and permissions", "S-05", "shield"], ["Branches", "S-42", "building"]]],
    ["Lending setup", [["Loan products", "S-06", "tag", ["S-62"]], ["LOS integration", "S-07", "plug"], ["Customer portal", "S-43", "phone"]]],
    ["Agent configuration", [["Document types", "S-08", "file", ["S-09"]], ["Agent settings", "S-10", "sliders"], ["Email templates", "S-11", "mail"]]],
    ["Insights and compliance", [["Reports", "S-44", "chart"], ["Audit log", "S-12", "history"]]],
  ],
  agent: [
    ["Loan origination", [["Home", "S-13", "home"], ["Loan applications", "S-14", "folder", ["S-17", "S-48", "S-53"]], ["New application", "S-45", "plus", ["S-46", "S-16"]], ["Upload property images", "S-28", "pin"], ["Comparison jobs", "S-22", "compare", ["S-23"]]]],
  ],
  approver: [
    ["Decisions", [["Approval queue", "S-26", "inbox", ["S-27"]], ["All applications", "S-14", "folder", ["S-17", "S-48"]], ["Comparison jobs", "S-22", "compare"]]],
  ],
  collector: [["Field work", [["My assigned visits", "S-57", "calendar"], ["Upload property images", "S-28", "pin"], ["My uploads", "S-29", "history"]]]],
  supervisor: [
    ["Field assurance", [["Geo Verification", "S-30", "pin", ["S-31"]]]],
    ["Insights and compliance", [["Reports", "S-44", "chart"], ["Audit log", "S-12", "history"]]],
  ],
};

const Ctx = createContext(null);
const useApp = () => useContext(Ctx);

function Go({ to, children }) {
  const { go } = useApp();
  return <button type="button" onClick={() => go(to)}>{children}</button>;
}

const SEAL = { ok: ["var(--g600)", "passed"], warn: ["#d98e04", "needs attention or overridden"], bad: ["#d6453a", "failed"], wait: ["var(--n300)", "pending"] };
const CHECK_NAMES = ["Extraction", "Validation", "Face match"];
function Seal({ checks, size = 44 }) {
  const r = size / 2 - 4, c = 2 * Math.PI * r, seg = c / 3;
  const bad = checks.filter((x) => x === "bad").length, warn = checks.filter((x) => x === "warn").length;
  const icon = checks.includes("wait") ? "clock" : bad ? "x" : warn ? "alert" : "check";
  const text = checks.map((s, i) => `${CHECK_NAMES[i]} ${SEAL[s][1]}`).join(", ");
  return (
    <span style={{ position: "relative", width: size, height: size, display: "inline-grid", placeItems: "center", flex: "none" }} role="img" aria-label={text} title={text}>
      <svg width={size} height={size} style={{ position: "absolute", transform: "rotate(-90deg)" }} aria-hidden="true">
        {checks.map((s, i) => (
          <circle key={i} cx={size / 2} cy={size / 2} r={r} fill="none" stroke={SEAL[s][0]} strokeWidth="4.500" strokeDasharray={`${seg - 4} ${c - seg + 4}`} strokeDashoffset={-i * seg} />
        ))}
      </svg>
      <span style={{ color: icon === "x" ? "#ac2318" : icon === "alert" ? "#8a5200" : icon === "clock" ? "var(--ink3)" : "var(--g600)" }}>
        <Icon name={icon} size={size * 0.36} stroke={2.800} />
      </span>
    </span>
  );
}

function Bell() {
  const { role, go, notifs } = useApp();
  const n = (notifs[role] || []).filter((x) => x.unread).length;
  return (
    <button type="button" className="iconbtn" aria-label={`Notifications, ${n} unread`} onClick={() => go("S-54")}>
      <Icon name="bell" />
      {n > 0 && <span style={{ position: "absolute", top: -5, right: -5, minWidth: 17, height: 17, borderRadius: 9, background: "#d6453a", color: "#fff", fontSize: 10, fontWeight: 800, display: "grid", placeItems: "center" }}>{n}</span>}
    </button>
  );
}

/** Ctrl/Cmd + K: jump to any LAN or to any destination the current role can open. */
function CommandPalette({ onClose }) {
  const { role, go, apps } = useApp();
  const [q, setQ] = useState("");
  const dest = (NAV[role] || []).flatMap(([, items]) => items.map(([label, to, icon]) => ({ key: to, label, hint: "Go to", icon, run: () => go(to) })));
  const cases = ["agent", "approver"].includes(role)
    ? apps.map((a) => ({ key: a.lan, label: `${a.lan} · ${a.name}`, hint: a.stage, icon: "folder", run: () => go(role === "approver" && a.stage === "Sent for approval" ? "S-27" : "S-17", a.lan) }))
    : [];
  const items = [...cases, ...dest].filter((i) => i.label.toLowerCase().includes(q.toLowerCase())).slice(0, 8);
  return (
    <div className="scrim high" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal wide" role="dialog" aria-modal="true" aria-label="Quick search" onKeyDown={(e) => e.key === "Escape" && onClose()}>
        <form style={{ padding: 14, borderBottom: "1px solid var(--line)" }} onSubmit={(e) => { e.preventDefault(); if (items[0]) { items[0].run(); onClose(); } }}>
          <input autoFocus className="input" aria-label="Search applications and pages" placeholder="Search by LAN, customer or page name" value={q} onChange={(e) => setQ(e.target.value)} />
        </form>
        <div style={{ padding: 8, overflowY: "auto" }}>
          {items.map((i) => (
            <button type="button" key={i.key} className="row" style={{ width: "100%", padding: "10px 12px", borderRadius: 10 }} onClick={() => { i.run(); onClose(); }}>
              <Icon name={i.icon} size={16} /><span className="grow sb">{i.label}</span><span className="xs muted">{i.hint}</span>
            </button>
          ))}
          {!items.length && <p className="pad muted">No match for “{q}”. Try a LAN such as 00418.</p>}
        </div>
      </div>
    </div>
  );
}

function StaffShell({ screen, children }) {
  const { role, go, notifs, theme } = useApp();
  const [palette, setPalette] = useState(false);
  const r = ROLES[role];
  const unread = (notifs[role] || []).filter((x) => x.unread).length;
  const accountItems = role === "platform" ? [] : [["My profile", "S-39", "user"]];
  const account = accountItems.length ? [["Account", accountItems]] : [];
  useEffect(() => {
    const k = (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setPalette(true); } };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
  return (
    <div className="shell">
      <aside className="rail">
        <div className="brand">
          <Logo />
          <div className="lbl"><div style={{ fontWeight: 800, fontSize: 16, letterSpacing: "-.02em" }}>CredOps</div><div style={{ fontSize: 11, color: "var(--g300)" }}>{r.org || "Merlion Finance"}</div></div>
        </div>
        <nav aria-label="Main">
          {[...(NAV[role] || []), ...account].map(([group, items]) => (
            <div key={group}>
              <div className="rail-h">{group}</div>
              {items.map(([label, to, icon, also]) => (
                <button type="button" key={to} className="nav" aria-label={label} title={label}
                  aria-current={screen === to || also?.includes(screen) ? "page" : undefined} onClick={() => go(to)}>
                  <Icon name={icon} /><span className="lbl">{label}</span>
                  {to === "S-26" && <span className="badge">3</span>}
                  {to === "S-54" && unread > 0 && <span className="badge">{unread}</span>}
                </button>
              ))}
            </div>
          ))}
        </nav>
        <div style={{ marginTop: "auto", paddingTop: 16 }}>
          <div className="row" style={{ padding: 8, borderTop: "1px solid rgba(255,255,255,.12)", paddingTop: 14 }}>
            <button type="button" className="row grow" style={{ minWidth: 0 }} onClick={() => role !== "platform" && go("S-39")} aria-label={role === "platform" ? r.user : "My profile"}>
              <Avatar name={r.user} size={34} style={{ background: "var(--lime)", color: "var(--g950)" }} />
              <div className="grow lbl"><div className="sm b">{r.user}</div><div style={{ fontSize: 11, color: "var(--g300)" }}>{r.label}</div></div>
            </button>
            <button type="button" className="lbl" aria-label="Sign out" onClick={() => go("S-01")}><Icon name="logout" size={17} /></button>
          </div>
        </div>
      </aside>
      <div style={{ minWidth: 0 }}>
        <div className="topbar">
          <button type="button" className="search" onClick={() => setPalette(true)}>
            <Icon name="search" size={16} /><span className="grow">Search {["agent", "approver"].includes(role) ? "LAN, customer or page" : "pages"}</span><kbd>Ctrl K</kbd>
          </button>
          <span className="grow" />
          <span className="tag hide-sm"><Icon name="lock" size={12} />Data in Singapore · ap-southeast-1</span>
        </div>
        <main className="page" key={screen}>{children}</main>
      </div>
      {palette && <CommandPalette onClose={() => setPalette(false)} />}
    </div>
  );
}

function CustomerShell({ screen, children }) {
  const { go } = useApp();
  return (
    <div>
      <div className="cus-top">
        <div className="cus-in">
          <div className="row"><Logo size={30} /><div><div className="b">Merlion Finance</div><div className="xs muted">Customer portal · powered by CredOps</div></div></div>
          <nav className="seg" aria-label="Main" style={{ marginLeft: "auto" }}>
            {[["My loan", "S-32", "home"], ["Documents", "S-33", "upload"], ["Assistant", "S-34", "chat"]].map(([l, to, ic]) => (
              <button type="button" key={to} aria-pressed={screen === to} onClick={() => go(to)}><Icon name={ic} size={14} />{l}</button>
            ))}
          </nav>
          <Bell />
          <button type="button" className="iconbtn" aria-label="Sign out" onClick={() => go("S-01")}><Icon name="logout" size={16} /></button>
        </div>
      </div>
      <main className="cus-page" key={screen}>{children}</main>
    </div>
  );
}

/** Banner shown when a role opens an agent screen it may view but not change (FR-CR-04). */
function ReadOnlyNote() {
  const { role } = useApp();
  if (role !== "approver") return null;
  return (
    <div className="banner" style={{ marginBottom: 16 }}>
      <Icon name="eye" /><div><b>Read-only view.</b> Credit approvers can open every result here. Edits, overrides and re-runs stay with the loan agent.</div>
    </div>
  );
}

function download(filename, text, type) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = document.createElement("a");
  a.href = url; a.download = filename; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/* ───────────────────────── 4. ACCESS AND ADMINISTRATION (S-01 … S-12) ───────────────────────── */

function SignIn() {
  const { go } = useApp();
  const [who, setWho] = useState("staff");
  const [forgot, setForgot] = useState(false);
  const [sent, setSent] = useState(false);
  const [id, setId] = useState("aisha.tan@merlionfinance.example");
  const [pw, setPw] = useState("demo-password");
  const [show, setShow] = useState(false);
  const [err, setErr] = useState("");
  const [asRole, setAsRole] = useState("agent");
  const staff = who === "staff";
  const pick = (v) => { setWho(v); setErr(""); setForgot(false); setSent(false); setId(v === "staff" ? "aisha.tan@merlionfinance.example" : "LA-2026-00418"); };
  const submit = (e) => {
    e.preventDefault();
    if (forgot) { setSent(true); return; }
    if (!id || !pw) { setErr(`Enter your ${staff ? "work email" : "loan application number"} and password.`); return; }
    if (staff) go(ROLES[asRole].home, undefined, asRole); else go("S-32", id.trim().toUpperCase(), "customer");
  };
  return (
    <div className="signin">
      <section className="signin-art forest" aria-label="About CredOps">
        <div className="row"><Logo size={38} /><span style={{ fontWeight: 800, fontSize: 20 }}>CredOps</span></div>
        <div>
          <p className="eyebrow">AI for lending operations</p>
          <p style={{ fontSize: 42, fontWeight: 800, letterSpacing: "-.035em", lineHeight: 1.12, marginTop: 12, maxWidth: 520 }}>
            Every file checked.<br />Every exception <span style={{ color: "var(--lime)" }}>decided by a person.</span>
          </p>
          <div className="glass" style={{ padding: 18, marginTop: 32, maxWidth: 520 }}>
            <div className="row between"><span className="mono sm">LA-2026-00395</span><span className="chip" style={{ background: "var(--lime)", color: "var(--g950)" }}><Icon name="check" size={12} />Evidence complete</span></div>
            <div className="row mt16 gap6">
              {[["scan", "Extract"], ["compare", "Validate"], ["pin", "Locate"], ["face", "Match"]].map(([ic, l], i) => (
                <React.Fragment key={l}>
                  {i > 0 && <span className="flowline" />}
                  <span style={{ textAlign: "center" }}>
                    <span style={{ width: 46, height: 46, borderRadius: 14, display: "grid", placeItems: "center", background: "color-mix(in srgb, var(--lime) 16%, transparent)", color: "var(--lime)", margin: "0 auto" }}><Icon name={ic} size={20} /></span>
                    <span className="xs sb" style={{ display: "block", marginTop: 6 }}>{l}</span>
                  </span>
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
        <div className="row wrap xs muted gap16"><span>Hosted in Singapore</span><span>Designed to support PDPA and MAS TRM</span><span>No automated credit decisions</span></div>
      </section>

      <section className="signin-form">
        <form style={{ width: "100%", maxWidth: 380 }} onSubmit={submit} noValidate>
          <h1>{forgot ? "Reset your password" : "Welcome back"}</h1>
          <p className="sub mt4">{forgot ? "We email a reset link to the address on your account." : "Choose how you sign in."}</p>
          <div className="mt24"><Seg block label="Account type" value={who} onChange={pick} options={[{ value: "staff", label: "Lender staff", icon: "building" }, { value: "customer", label: "Loan applicant", icon: "users" }]} /></div>
          <div className="col gap16 mt24">
            <Field label={staff ? "Work email" : "Loan application number (LAN)"} hint={staff ? undefined : "It is in the email that gave you portal access."}>
              <Input value={id} onChange={setId} autoComplete="username" type={staff ? "email" : "text"} className={staff ? "" : "mono"} />
            </Field>
            {!forgot && (
              <div>
                <Field label="Password"><Input value={pw} onChange={setPw} type={show ? "text" : "password"} autoComplete="current-password" /></Field>
                <div className="row between mt8">
                  <label className="row gap6 xs sb"><input type="checkbox" checked={show} onChange={(e) => setShow(e.target.checked)} />Show password</label>
                  <button type="button" className="xs b" style={{ color: "var(--g700)" }} onClick={() => go("S-38")}>Forgot password?</button>
                </div>
              </div>
            )}
            {staff && !forgot && <Field label="Sign in as (prototype)" hint="Picks the role to explore. In production your account decides."><select className="input" value={asRole} onChange={(e) => { setAsRole(e.target.value); setId({ platform: "priya.menon@credops.example", admin: "nora.a@merlionfinance.example", agent: "aisha.tan@merlionfinance.example", approver: "rajesh.k@merlionfinance.example", collector: "farid.h@merlionfinance.example", supervisor: "meiling.w@merlionfinance.example" }[e.target.value]); }}>{["platform", "admin", "agent", "approver", "collector", "supervisor"].map((r) => <option key={r} value={r}>{ROLES[r].label}</option>)}</select></Field>}
            {err && <div className="banner bad" role="alert"><Icon name="alert" size={16} />{err}</div>}
            {sent && <div className="banner" role="status"><Icon name="mail" size={16} />If that account exists, a reset link is on its way.</div>}
            <button type="submit" className="btn btn-primary btn-lg btn-block">{forgot ? "Email reset link" : "Sign in"}<Icon name="arrow" size={16} /></button>
            {forgot && <Btn kind="ghost" onClick={() => { setForgot(false); setSent(false); }}>Back to sign in</Btn>}
            {staff && !forgot && <><div className="row xs muted"><hr className="divider grow" />or<hr className="divider grow" /></div><Btn size="lg" icon="shield" block onClick={() => go("S-13")}>Continue with single sign-on</Btn></>}
          </div>
          <p className="xs muted mt24">{staff ? "Your role decides what you see. Your tenant admin controls SSO and MFA." : "You can only see your own application."}</p>
        </form>
      </section>
    </div>
  );
}

const AGENTS = [["scan", "Intelligent Document Processor", "Turns documents into structured data"], ["compare", "Document Validation", "Finds mismatches between documents"], ["pin", "Geo Verification", "Confirms field visits happened"], ["face", "Photo Comparison", "Matches faces across ID documents"]];


function NewTenant() {
  const { go, toast, meta } = useApp();
  const d = meta?.draft || {};
  const [v, setV] = useState({ legal: d.legal || "", ws: d.ws || "", type: d.type || "NBFC", plan: d.plan || "Enterprise", admin: d.admin || "", email: d.email || "" });
  const [on, setOn] = useState([true, true, true, true]);
  const [tried, setTried] = useState(false);
  const isDraftEdit = !!meta?.draft;
  const set = (k) => (x) => setV((s) => ({ ...s, [k]: x, ...(k === "legal" && s.ws === slug(s.legal) ? { ws: slug(x) } : {}) }));
  function slug(s) { return s.toLowerCase().replace(/\b(pte|ltd)\b/g, "").replace(/[^a-z0-9]/g, ""); }
  const errs = { legal: !v.legal && "Enter the lender's legal name.", ws: !v.ws && "Choose a workspace ID.", admin: !v.admin && "Enter the admin's name.", email: !/\S+@\S+\.\S+/.test(v.email) && "Enter a valid work email." };
  const create = () => { setTried(true); if (Object.values(errs).some(Boolean)) return; toast(`Tenant created. Invite sent to ${v.email}`); go("S-02"); };
  const saveDraft = () => { if (!v.legal) { toast("Enter at least the lender name to save a draft"); return; } toast(`Draft saved for ${v.legal}`); go("S-02"); };
  const e = (k) => (tried && errs[k]) || undefined;
  return (
    <>
      <PageHead crumbs={[["Tenants", "S-02"], [isDraftEdit ? "Continue setup" : "New tenant"]]} title={isDraftEdit ? `Continue: ${v.legal || "Draft tenant"}` : "Onboard a lender"} sub="Set up the workspace, choose its agents and invite the first admin." />
      <div className="split">
        <div className="col gap16">
          <section className="card pad">
            <div className="card-h"><h2>Lender</h2><span className="tag">Singapore</span></div>
            <div className="grid g2">
              <Field label="Legal name" error={e("legal")}><Input value={v.legal} onChange={set("legal")} placeholder="Merlion Finance Pte Ltd" /></Field>
              <Field label="Workspace ID" error={e("ws")} hint="Used in the sign-in URL."><Input value={v.ws} onChange={set("ws")} className="mono" /></Field>
              <Field label="Lender type"><Select value={v.type} onChange={set("type")} options={["NBFC", "Bank", "Finance company", "Other licensed lender"]} /></Field>
              <Field label="Data region" hint="All data and models stay in this region."><Input value="AWS ap-southeast-1 (Singapore)" readOnly /></Field>
            </div>
            <div className="flabel mt16">Plan</div>
            <div className="grid g3 mt8">
              {[["Starter", "For a single team"], ["Growth", "For multi-branch lenders"], ["Enterprise", "For banks and large NBFCs"]].map(([p, d]) => (
                <button type="button" key={p} className="choice" aria-pressed={v.plan === p} onClick={() => set("plan")(p)}><div className="b">{p}</div><div className="xs muted">{d}</div></button>
              ))}
            </div>
          </section>
          <section className="card pad">
            <div className="card-h"><h2>Agents</h2><span className="xs muted">New agents appear here as they are released</span></div>
            <div className="grid g2">
              {AGENTS.map(([ic, name, d], i) => (
                <button type="button" key={name} className="choice" aria-pressed={on[i]} onClick={() => setOn(on.map((x, j) => (j === i ? !x : x)))}>
                  <span className="row top"><span className="avatar" style={{ width: 38, height: 38, borderRadius: 12 }}><Icon name={ic} /></span>
                    <span className="grow"><span className="b" style={{ display: "block" }}>{name}</span><span className="xs muted">{d}</span></span>
                    <span className={`chip ${on[i] ? "ok" : "neutral"}`}>{on[i] ? "On" : "Off"}</span></span>
                </button>
              ))}
            </div>
          </section>
          <section className="card pad">
            <div className="card-h"><h2>First tenant admin</h2></div>
            <div className="grid g2">
              <Field label="Full name" error={e("admin")}><Input value={v.admin} onChange={set("admin")} /></Field>
              <Field label="Work email" error={e("email")} hint="We send an invite to set a password."><Input value={v.email} onChange={set("email")} type="email" /></Field>
            </div>
          </section>
        </div>
        <aside className="card forest pad sticky">
          <p className="eyebrow">Workspace preview</p>
          <div className="row mt16"><Avatar name={v.legal || "New Lender"} size={48} style={{ borderRadius: 14, background: "var(--lime)" }} /><div className="grow"><div className="b lg">{v.legal || "Lender name"}</div><div className="xs muted">{v.type} · {v.plan}</div></div></div>
          <div className="col mt16">
            {AGENTS.map(([ic, n], i) => <div key={n} className="row sm" style={{ opacity: on[i] ? 1 : 0.4 }}><Icon name={ic} size={15} /><span className="grow">{n}</span><Icon name={on[i] ? "check" : "x"} size={14} /></div>)}
          </div>
          <div className="mt24 col gap8"><Btn kind="lime" size="lg" block onClick={create}>Create tenant and send invite</Btn><Btn kind="ghost" block onClick={saveDraft}><span style={{ color: "#fff" }}>Save as draft</span></Btn><Btn kind="ghost" block onClick={() => go("S-02")}><span style={{ opacity: 0.6, color: "#fff" }}>Cancel</span></Btn></div>
        </aside>
      </div>
    </>
  );
}


const ROLE_COLS = ["Tenant admin", "Loan agent", "Credit approver", "Collection agent", "Ops supervisor"];
// [capability, group, access per role: 2 full, 1 view, 0 none] — mirrors BRD section 4
const PERMS = [
  ["Manage users, products, LOS, document types, agent settings", "Administration", [2, 0, 0, 0, 0]],
  ["Create applications, upload documents", "Origination", [0, 2, 0, 0, 0]],
  ["Document Processor: view and edit extracted data", "AI agents", [0, 2, 1, 0, 0]],
  ["Document Validation: create jobs, view results", "AI agents", [0, 2, 1, 0, 0]],
  ["Geo Verification: upload property photos", "Field assurance", [0, 2, 0, 2, 0]],
  ["Geo Verification: view results, send re-upload request", "Field assurance", [0, 0, 0, 0, 2]],
  ["Photo Comparison: view, override a fail", "AI agents", [0, 2, 1, 0, 0]],
  ["Approve or reject applications", "Credit", [0, 0, 2, 0, 0]],
  ["View audit log", "Compliance", [2, 0, 0, 0, 2]],
];
const LEVELS = ["No access", "View", "Full"];

function Roles() {
  const { toast } = useApp();
  const [mode, setMode] = useState("role");
  const [roles, setRoles] = useState(ROLE_COLS);
  const [perms, setPerms] = useState(PERMS);
  const [sel, setSel] = useState(1);
  const [cap, setCap] = useState(5);
  const [adding, setAdding] = useState(null);
  const [dirty, setDirty] = useState(false);
  const setLevel = (p, r, lv) => { setPerms(perms.map((x, i) => (i === p ? [x[0], x[1], x[2].map((y, j) => (j === r ? lv : y))] : x))); setDirty(true); };
  const groups = [...new Set(perms.map((p) => p[1]))];
  const levelSeg = (p, r) => <Seg label={`${perms[p][0]} for ${roles[r]}`} value={perms[p][2][r]} onChange={(v) => setLevel(p, r, v)} options={LEVELS.map((l, i) => ({ value: i, label: l }))} />;
  return (
    <>
      <PageHead title="Roles and access" sub="Look at access one role at a time."
        actions={<><Btn icon="plus" onClick={() => setAdding("")}>Custom role</Btn><Btn kind="primary" disabled={!dirty} onClick={() => { setDirty(false); toast("Permissions saved and logged"); }}>Save changes</Btn></>} />
      <div className="split left mt16">
        <div className="stack">
          {mode === "role" ? roles.map((r, i) => {
            const n = perms.filter((p) => p[2][i] > 0).length;
            return (
              <button type="button" key={r} className="choice" aria-pressed={sel === i} onClick={() => setSel(i)}>
                <div className="b">{r}</div><div className="xs muted">{n} of {perms.length} capabilities</div>
                <div className="mt8"><Meter value={(n / perms.length) * 100} label={`${r} coverage`} /></div>
              </button>
            );
          }) : perms.map((p, i) => <button type="button" key={p[0]} className="choice sm sb" aria-pressed={cap === i} onClick={() => setCap(i)}>{p[0]}</button>)}
        </div>
        {mode === "role" ? (
          <section className="card pad">
            <div className="card-h"><div><h2>{roles[sel]}</h2><p className="xs muted">{sel < 5 ? "Default role · editable" : "Custom role"}</p></div></div>
            {groups.map((g) => (
              <div key={g} style={{ marginBottom: 18 }}>
                <p className="eyebrow">{g}</p>
                {perms.map((p, i) => p[1] === g && (
                  <div key={p[0]} className="row wrap between" style={{ padding: "11px 0", borderBottom: "1px solid var(--line)" }}>
                    <span className="sb grow" style={{ minWidth: 220 }}>{p[0]}</span>{levelSeg(i, sel)}
                  </div>
                ))}
              </div>
            ))}
          </section>
        ) : (
          <section className="card pad">
            <p className="eyebrow">{perms[cap][1]}</p><h2 className="mt4">{perms[cap][0]}</h2>
            <p className="sm sub mt8">{perms[cap][2].filter((x) => x > 0).length} of {roles.length} roles have access.</p>
            <div className="grid g2 mt16">
              {roles.map((r, i) => (
                <div key={r} className={`card pad-sm${perms[cap][2][i] ? " tint" : ""}`}>
                  <div className="row mt4" style={{ marginBottom: 10 }}><Avatar name={r} size={30} /><span className="b">{r}</span></div>{levelSeg(cap, i)}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
      {adding !== null && (
        <Overlay title="New custom role" sub="It starts with no access. Add only what the role needs." onClose={() => setAdding(null)}
          footer={<><Btn onClick={() => setAdding(null)}>Cancel</Btn><Btn kind="primary" disabled={!adding.trim() || roles.includes(adding.trim())} onClick={() => { setRoles([...roles, adding.trim()]); setPerms(perms.map((p) => [p[0], p[1], [...p[2], 0]])); setSel(roles.length); setMode("role"); setDirty(true); setAdding(null); }}>Create role</Btn></>}>
          <Field label="Role name"><Input value={adding} onChange={setAdding} placeholder="e.g. Branch manager" /></Field>
        </Overlay>
      )}
    </>
  );
}

// Log scale so that S$5k and S$2M stay readable on one shared axis.


function LosIntegration() {
  const { toast } = useApp();
  const [internal, setInternal] = useState(true);
  const [external, setExternal] = useState(true);
  const [test, setTest] = useState("idle");
  const [secret, setSecret] = useState("");
  const [maps, setMaps] = useState([["app_no", "Loan application number (LAN)"], ["cust_name", "Applicant name"], ["nric", "ID number"], ["prod_code", "Product"], ["loan_amt", "Loan amount"], ["docs[].type", "Document type"]]);
  const [newMap, setNewMap] = useState("");
  const runTest = () => { setTest("busy"); setTimeout(() => setTest("done"), 1100); };
  const node = (icon, title, sub, on) => (
    <div className="card pad-sm" style={{ textAlign: "center", minWidth: 170, opacity: on ? 1 : 0.4 }}>
      <span className="avatar" style={{ width: 42, height: 42, borderRadius: 13 }}><Icon name={icon} /></span>
      <div className="b mt8">{title}</div><div className="xs muted">{sub}</div>
    </div>
  );
  return (
    <>
      <PageHead title="LOS integration" sub="Choose where applications come from. You can run both side by side." actions={<Btn kind="primary" disabled={!internal && !external} onClick={() => toast("Integration settings saved")}>Save settings</Btn>} />
      <div className="grid g2">
        {[[internal, setInternal, "CredOps LOS", "Create applications, run the pipeline and record approvals in CredOps.", "grid"], [external, setExternal, "Your existing LOS", "Applications and documents arrive by API. Results go back by callback.", "plug"]].map(([on, set, t, d, ic]) => (
          <button type="button" key={t} className="choice" aria-pressed={on} onClick={() => set(!on)}>
            <span className="row top"><Icon name={ic} size={22} /><span className="grow"><span className="b lg" style={{ display: "block" }}>{t}</span><span className="sm sub">{d}</span></span><Chip tone={on ? "ok" : "neutral"}>{on ? "In use" : "Off"}</Chip></span>
          </button>
        ))}
      </div>
      {!internal && !external && <div className="banner bad mt12" role="alert"><Icon name="alert" />Turn on at least one source before saving.</div>}
      <section className="card pad mt16" aria-label="How data flows">
        <div className="row wrap gap16" style={{ justifyContent: "center" }}>
          {node("building", "Core LOS (head office)", "Sends applications", external)}
          <div className="grow" style={{ textAlign: "center", minWidth: 90 }}><div className="xs sb muted">Application + documents</div><div className="row gap4 mt4"><span className="flowline" /><Icon name="arrow" size={14} /></div><div className="row gap4 mt12" style={{ transform: "scaleX(-1)" }}><span className="flowline" /><Icon name="arrow" size={14} /></div><div className="xs sb muted mt4">Agent results by callback</div></div>
          {node("shield", "CredOps", "4 agents, keyed by LAN", true)}
        </div>
      </section>
      {external && (
        <div className="split even mt16">
          <section className="card pad">
            <div className="card-h"><h2>Connection</h2><Chip tone={test === "busy" ? "live" : "ok"}>{test === "busy" ? "Testing" : "Connected"}</Chip></div>
            <div className="col gap16">
              <Field label="LOS name"><Input value="Core LOS (head office)" /></Field>
              <Field label="Integration method"><Select value="REST API and webhook" options={["REST API and webhook", "REST API with polling", "SFTP batch"]} /></Field>
              <Field label="CredOps endpoint for your LOS to call">
                <Input value="https://api.credops.example/v1/merlionfinance/applications" readOnly className="mono" />
              </Field>
              <Btn size="sm" icon="copy" onClick={() => { navigator.clipboard?.writeText("https://api.credops.example/v1/merlionfinance/applications")?.catch(() => {}); toast("Endpoint copied"); }}>Copy endpoint</Btn>
              <Field label="Authentication" hint="OAuth 2.0 client credentials"><Input value="Client ID: merlion-los-prod" readOnly /></Field>
              <div className="row wrap"><Btn size="sm" icon="refresh" onClick={() => { setSecret("shown once · " + Math.random().toString(36).slice(2, 14)); }}>Generate new secret</Btn>{secret && <span className="tag mono">{secret}</span>}</div>
              <Field label="Results callback URL (your LOS)"><Input value="https://los.merlionfinance.example/credops/results" className="mono" /></Field>
              <Field label="Send results"><Select value="As each agent finishes" options={["As each agent finishes", "When all agents finish", "When sent for approval"]} /></Field>
              <div className="row wrap"><Btn icon="link" onClick={runTest} disabled={test === "busy"}>{test === "busy" ? "Testing…" : "Test connection"}</Btn>{test === "done" && <span role="status"><Chip tone="ok">200 OK in 212 ms</Chip></span>}</div>
            </div>
          </section>
          <div className="col gap16">
            <section className="card pad">
              <div className="card-h"><h2>Field mapping</h2><span className="xs muted">Yours → CredOps</span></div>
              <div className="stack" style={{ gap: 6 }}>
                {maps.map(([a, b]) => <div className="row" key={a}><code className="tag mono" style={{ width: 122 }}>{a}</code><span style={{ color: "var(--g500)" }}><Icon name="arrow" size={15} /></span><span className="sb sm grow">{b}</span></div>)}
              </div>
              <form className="row mt12" onSubmit={(e) => { e.preventDefault(); if (newMap.trim()) { setMaps([...maps, [newMap.trim(), "Choose a CredOps field"]]); setNewMap(""); } }}>
                <input className="input mono" aria-label="New LOS field name" placeholder="your_field_name" value={newMap} onChange={(e) => setNewMap(e.target.value)} /><button className="btn btn-secondary" type="submit">Add mapping</button>
              </form>
            </section>
            <section className="card pad">
              <div className="card-h"><h2>Recent sync activity</h2></div>
              <ul className="timeline">
                {[["ok", "check", "Validation results sent", "12:06 · out · LA-2026-00395", "200 OK"], ["ok", "download", "Application and 3 documents received", "11:47 · in · LA-2026-00421", "Accepted"], ["warn", "refresh", "Photo comparison results sent", "11:30 · out · LA-2026-00395", "Retrying with backoff"]].map(([t, ic, a, b, c]) => (
                  <li key={a}><span className={`node ${t === "ok" ? "" : t}`}><Icon name={ic} size={13} /></span><div className="sb">{a}</div><div className="row wrap between"><span className="xs muted">{b}</span><Chip tone={t}>{c}</Chip></div></li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      )}
    </>
  );
}

function DocThumb({ face }) {
  return (
    <svg width="52" height="66" viewBox="0 0 52 66" aria-hidden="true">
      <rect x=".75" y=".75" width="50.500" height="64.500" rx="6" fill="#fff" stroke="var(--g200)" strokeWidth="1.500" />
      <rect x="8" y="9" width="22" height="5" rx="2.500" fill="var(--g600)" />
      {face && <rect x="33" y="8" width="12" height="15" rx="3" fill="var(--g200)" />}
      {[28, 36, 44, 52].map((y, i) => <rect key={y} x="8" y={y} width={[36, 28, 34, 20][i]} height="3.500" rx="1.700" fill="var(--n200)" />)}
    </svg>
  );
}

const DOC_TYPES = [
  ["Loan application form", "Application", 18, true, "All loans", "Active", true], ["NRIC (national ID)", "KYC proof", 9, true, "All loans", "Active", true],
  ["Passport", "KYC proof", 8, true, "Optional", "Active", true], ["Utility bill", "Address proof", 6, true, "All loans", "Active"],
  ["Property title deed", "Collateral", 11, false, "Secured loans", "Active"], ["Vehicle registration", "Collateral", 10, false, "Vehicle loans", "Draft"],
];

function DocTypes() {
  const { go } = useApp();
  const [cat, setCat] = useState("All");
  const cats = ["Application", "KYC proof", "Address proof", "Collateral"];
  return (
    <>
      <PageHead title="Document types" sub="What you collect, and what the Intelligent Document Processor reads from each one." actions={<Btn kind="primary" icon="plus" onClick={() => go("S-09")}>New document type</Btn>} />
      <Filters label="Category" value={cat} onChange={setCat} options={["All", ...cats].map((v) => ({ value: v, count: DOC_TYPES.filter((d) => v === "All" || d[1] === v).length }))} />
      {cats.filter((c) => cat === "All" || cat === c).map((c) => (
        <section key={c} className="mt24">
          <p className="eyebrow">{c}</p>
          <div className="grid g3 mt8">
            {DOC_TYPES.filter((d) => d[1] === c).map(([name, , n, cu, req, st, face]) => (
              <button type="button" key={name} className="card pad lift" onClick={() => go("S-09")}>
                <span className="row top gap16"><DocThumb face={face} />
                  <span className="grow"><span className="b" style={{ display: "block" }}>{name}</span><span className="sm sub">{n} fields · {req}</span>
                    <span className="row wrap gap6 mt8"><Chip tone={st === "Active" ? "ok" : "neutral"}>{st}</Chip><span className="tag"><Icon name={cu ? "users" : "lock"} size={11} />{cu ? "Customer upload" : "Staff only"}</span></span></span></span>
              </button>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}

const TYPE_NAMES = ["Text", "Number", "Date", "ID number", "Address", "List", "Face image"];
function EditDocType() {
  const { toast } = useApp();
  const [fields, setFields] = useState([
    { l: "Full name", k: "full_name", t: "Text", req: true, hint: "As printed on card", ex: "SITI AMINAH BINTI RAHMAN" },
    { l: "ID number", k: "id_number", t: "ID number", req: true, hint: "Format S1234567A", ex: "S8812345D" },
    { l: "Date of birth", k: "date_of_birth", t: "Date", req: true, hint: "", ex: "1988-04-12" },
    { l: "Address", k: "address", t: "Address", req: true, hint: "Multi-line, back of card", ex: "Blk 21 Tampines Street 11, #05-123" },
    { l: "Gender", k: "gender", t: "List", req: false, hint: "", ex: "F" },
    { l: "Photo", k: "photo", t: "Face image", req: true, hint: "Used by Photo Comparison", ex: "[face crop]" },
  ]);
  const [i, setI] = useState(0);
  const [s, setS] = useState({ name: "NRIC (national ID)", cat: "KYC proof", files: "PDF, JPG, PNG", size: 10, cu: true, req: true, conf: 85 });
  const [test, setTest] = useState(null);
  const f = fields[i];
  const upd = (patch) => setFields(fields.map((x, j) => (j === i ? { ...x, ...patch } : x)));
  const runTest = () => { setTest("busy"); setTimeout(() => setTest((t) => (t === "busy" ? "done" : t)), 1200); };
  return (
    <>
      <PageHead crumbs={[["Document types", "S-08"], [s.name]]} title={s.name} sub="Fields become JSON keys, and can be compared in Document Validation."
        actions={<><Btn icon="spark" onClick={runTest}>Test with sample file</Btn><Btn kind="primary" onClick={() => toast("Document type saved")}>Save</Btn></>} />
      <div className="split left">
        <section className="card pad-sm" aria-label="Fields to extract">
          <div className="card-h"><h2>Fields</h2><Btn size="sm" kind="ghost" icon="plus" onClick={() => { setFields([...fields, { l: "New field", k: "new_field_" + (fields.length + 1), t: "Text", req: false, hint: "", ex: "…" }]); setI(fields.length); }}>Add</Btn></div>
          <div className="stack" style={{ gap: 6 }}>
            {fields.map((x, j) => (
              <button type="button" key={j} className="choice" style={{ padding: "9px 12px" }} aria-pressed={i === j} onClick={() => setI(j)}>
                <span className="row between"><span className="sb">{x.l}{x.req && <span style={{ color: "var(--red)" }} aria-label="required"> *</span>}</span><span className="xs muted">{x.t}</span></span>
              </button>
            ))}
          </div>
        </section>
        <div className="split">
          <div className="col gap16">
            <section className="card pad">
              <div className="card-h"><h2>Field definition</h2><Btn size="sm" kind="danger" disabled={fields.length < 2} onClick={() => { setFields(fields.filter((_, j) => j !== i)); setI(0); }}>Remove</Btn></div>
              <div className="grid g2">
                <Field label="Label"><Input value={f.l} onChange={(l) => upd({ l })} /></Field>
                <Field label="JSON key"><Input value={f.k} onChange={(k) => upd({ k: k.replace(/\s/g, "_").toLowerCase() })} className="mono" /></Field>
              </div>
              <div className="flabel mt16">Data type</div>
              <div className="row wrap gap6 mt8"><Filters label="Data type" value={f.t} onChange={(t) => upd({ t })} options={TYPE_NAMES.map((value) => ({ value }))} /></div>
              <div className="mt16"><Field label="Hint for the AI (optional)" hint="Describe where it is or what format to expect."><Input value={f.hint} onChange={(hint) => upd({ hint })} /></Field></div>
              <div className="mt16"><ToggleRow label="Required field" desc="Flag the document for review if this is missing." on={f.req} onChange={(req) => upd({ req })} /></div>
            </section>
          </div>
          <section className="card pad col gap16">
            <h2>Document settings</h2>
            <Field label="Name"><Input value={s.name} onChange={(name) => setS({ ...s, name })} /></Field>
            <Field label="Category"><Select value={s.cat} onChange={(c) => setS({ ...s, cat: c })} options={["Application", "KYC proof", "Address proof", "Collateral", "Other"]} /></Field>
            <Field label="Accepted files"><Input value={s.files} onChange={(files) => setS({ ...s, files })} /></Field>
            <Field label="Maximum size (MB)"><Input type="number" value={s.size} onChange={(size) => setS({ ...s, size })} /></Field>
            <ToggleRow label="Customer can upload" on={s.cu} onChange={(cu) => setS({ ...s, cu })} />
            <ToggleRow label="Required for every loan" on={s.req} onChange={(req) => setS({ ...s, req })} />
            <div><label className="flabel" htmlFor="conf">Flag fields below {s.conf}% confidence</label><input id="conf" type="range" min="50" max="99" value={s.conf} onChange={(e) => setS({ ...s, conf: +e.target.value })} /></div>
          </section>
        </div>
      </div>
      {test && (
        <Overlay variant="drawer" title="Sample test" sub="nric_sample.jpg · nothing is saved to any application" onClose={() => setTest(null)}>
          {test === "busy" ? <p role="status" className="row"><Icon name="refresh" />Reading the sample…</p> : (
            <div className="stack">{fields.map((x, j) => { const c = [99, 98, 97, 83, 96, 94][j] || 90; return (
              <div className={`xfield${c < s.conf ? " low" : ""}`} key={j}><div className="row between"><span className="xs b muted">{x.l}</span><Chip tone={c < s.conf ? "warn" : "ok"}>{c}%</Chip></div><div className="mono sm mt4">{x.ex}</div></div>); })}</div>
          )}
        </Overlay>
      )}
    </>
  );
}

function AgentSettings() {
  const { toast, go } = useApp();
  const base = { pc: true, th: 70, reason: true, kyc: { NRIC: true, Passport: true, "Driving licence": false }, geo: true, radius: 500, addr: "Property address", noGeo: true, idp: true, conf: 85, auto: true, dv: true, rule: "Fuzzy", sim: 90, run: true };
  const [saved, setSaved] = useState(base);
  const [v, setV] = useState(base);
  const set = (patch) => setV({ ...v, ...patch });
  const dirty = JSON.stringify(v) !== JSON.stringify(saved);
  const head = (icon, title, key) => (
    <div className="card-h"><div className="row"><span className="avatar" style={{ width: 38, height: 38, borderRadius: 12 }}><Icon name={icon} /></span><h2>{title}</h2></div><Toggle on={v[key]} onChange={(x) => set({ [key]: x })} label={`Enable ${title}`} /></div>
  );
  const slider = (id, label, key, min, max, step, unit = "%") => (
    <div>
      <div className="row between"><label className="flabel" htmlFor={id}>{label}</label><span className="num" style={{ fontSize: 22, fontWeight: 800, color: "var(--g700)" }}>{v[key]}{unit}</span></div>
      <input id={id} type="range" min={min} max={max} step={step} value={v[key]} onChange={(e) => set({ [key]: +e.target.value })} />
      <div className="row between xs muted"><span>{min}{unit}</span><span>{max}{unit}</span></div>
    </div>
  );
  // Recent face-match scores, to preview the effect of a threshold before saving.
  const scores = [41, 52, 58, 61, 64, 66, 68, 72, 74, 76, 79, 81, 83, 84, 86, 87, 88, 88, 90, 91, 91, 93, 94, 96];
  return (
    <>
      <PageHead title="Agent settings" sub="Each control previews its effect. Changes apply to new runs only and are written to the audit log." />
      <div className="grid g2" style={{ alignItems: "start" }}>
        <section className="card pad col gap16">
          {head("face", "Photo Comparison", "pc")}
          {slider("th", "Pass threshold", "th", 50, 95, 1)}
          <ToggleRow label="Require a reason to override a fail" desc="Only loan agents can override." on={v.reason} onChange={(reason) => set({ reason })} />
          <div><span className="flabel">Compare the application photo against</span><div className="row wrap gap16 mt8">{Object.keys(v.kyc).map((k) => <label key={k} className="row gap6 sm sb"><input type="checkbox" checked={v.kyc[k]} onChange={(e) => set({ kyc: { ...v.kyc, [k]: e.target.checked } })} />{k}</label>)}</div></div>
          <p className="xs muted">Fixed rule: the overall result fails if any pair fails.</p>
        </section>
        <section className="card pad col gap16">
          {head("pin", "Geo Verification", "geo")}
          <div className="row wrap gap16">
            <svg width="150" height="150" viewBox="0 0 150 150" role="img" aria-label={`Match radius ${v.radius} metres`}>
              <rect width="150" height="150" rx="16" fill="var(--g50)" /><path d="M0 52h150M0 108h150M48 0v150M104 0v150" stroke="#fff" strokeWidth="6" />
              <circle cx="75" cy="75" r={16 + (v.radius / 2000) * 54} fill="color-mix(in srgb, var(--g500) 18%, transparent)" stroke="var(--g600)" strokeWidth="1.500" strokeDasharray="4 3" /><circle cx="75" cy="75" r="6" fill="var(--g900)" />
            </svg>
            <div className="grow" style={{ minWidth: 200 }}>{slider("radius", "Match radius", "radius", 100, 2000, 50, " m")}</div>
          </div>
          <div><span className="flabel">Address to compare against</span><div className="mt8"><Seg label="Address" value={v.addr} onChange={(addr) => set({ addr })} options={["Property address", "Residential address"]} /></div></div>
          <ToggleRow label="Warn when a photo has no location" on={v.noGeo} onChange={(noGeo) => set({ noGeo })} />
          <p className="xs muted">Fixed rule: a fail needs no action. Asking for a re-upload is optional.</p>
          <div><Btn size="sm" icon="mail" kind="ghost" onClick={() => go("S-11")}>Edit the re-upload email template</Btn></div>
        </section>
        <section className="card pad col gap16">
          {head("scan", "Intelligent Document Processor", "idp")}
          {slider("dconf", "Default confidence flag", "conf", 50, 99, 1)}
          <p className="xs muted">Fields below this are highlighted for review. Each document type can override it.</p>
          <ToggleRow label="Extract automatically on every upload" on={v.auto} onChange={(auto) => set({ auto })} />
        </section>
        <section className="card pad col gap16">
          {head("compare", "Document Validation", "dv")}
          <div><span className="flabel">Default text match</span><div className="mt8"><Seg label="Default text match" value={v.rule} onChange={(rule) => set({ rule })} options={[{ value: "Fuzzy", label: "Fuzzy: ignores case, spacing, abbreviations" }, { value: "Exact", label: "Exact" }]} /></div></div>
          {slider("sim", "Fuzzy similarity needed to match", "sim", 70, 100, 1)}
          <div className="card tint pad-sm xs"><div className="mono">SITI AMINAH BINTI RAHMAN ↔ SITI AMINAH BT RAHMAN</div><div className="mt8"><Chip tone={94 >= v.sim && v.rule === "Fuzzy" ? "ok" : "bad"}>94% similar · {94 >= v.sim && v.rule === "Fuzzy" ? "counts as match" : "counts as difference"}</Chip></div></div>
          <ToggleRow label="Auto-run saved jobs when both documents are ready" on={v.run} onChange={(run) => set({ run })} />
        </section>
      </div>
      {dirty && (
        <div className="card pad-sm row wrap between" role="status" style={{ position: "sticky", bottom: 72, marginTop: 16, boxShadow: "var(--sh3)", borderColor: "var(--g400)" }}>
          <span className="sb">You have unsaved changes</span>
          <div className="row"><Btn onClick={() => setV(saved)}>Discard</Btn><Btn kind="primary" onClick={() => { setSaved(v); toast("Settings saved and logged"); }}>Save changes</Btn></div>
        </div>
      )}
    </>
  );
}


function EmailTemplates() {
  const { toast } = useApp();
  const [all, setAll] = useState(TEMPLATES);
  const [key, setKey] = useState("Geo Verification: re-upload request");
  const bodyRef = useRef(null);
  const [subject, body] = all[key];
  const upd = (s, b) => setAll({ ...all, [key]: [s, b] });
  const insert = (p) => {
    const el = bodyRef.current, at = el.selectionStart ?? body.length;
    upd(subject, body.slice(0, at) + `{{${p}}}` + body.slice(el.selectionEnd ?? at));
    el.focus();
  };
  return (
    <>
      <PageHead title="Email templates" sub="Edit on the left and see exactly what the recipient gets, filled with sample data." actions={<Btn kind="primary" onClick={() => toast("Template saved")}>Save template</Btn>} />
      <div className="row wrap gap6"><Filters label="Template" value={key} onChange={setKey} options={Object.keys(all).map((value) => ({ value }))} /></div>
      <div className="split even mt16">
        <section className="card pad col gap16">
          <div className="row between"><h2>Editor</h2>{key.startsWith("Geo") && <Chip tone="dark">Required template</Chip>}</div>
          <Field label="Subject"><Input value={subject} onChange={(s) => upd(s, body)} /></Field>
          <div className="field"><label htmlFor="tbody">Message</label><textarea id="tbody" ref={bodyRef} className="input mono" rows={14} value={body} onChange={(e) => upd(subject, e.target.value)} /></div>
          <div><span className="flabel">Insert a placeholder at the cursor</span><div className="row wrap gap6 mt8">{Object.keys(SAMPLE).map((p) => <button type="button" key={p} className="tag mono" onClick={() => insert(p)}>{`{{${p}}}`}</button>)}</div></div>
        </section>
        <section className="sticky"><p className="eyebrow">Recipient preview</p>
          <div className="card mt8" style={{ overflow: "hidden" }}>
            <div className="forest" style={{ padding: "18px 22px" }}><div className="row"><Logo size={26} /><b>Merlion Finance</b></div></div>
            <div className="pad"><div className="xs muted">Subject</div><h2>{fill(subject)}</h2><hr className="divider" /><p style={{ whiteSpace: "pre-wrap" }}>{fill(body)}</p></div>
          </div>
        </section>
      </div>
    </>
  );
}

const AUDIT = [
  ["20 Nov 2026", "12:41", "Aisha Tan", "Override", "Photo Comparison override", "LA-2026-00402", "Fail", "Pass", "“Older passport photo, verified in branch”"],
  ["20 Nov 2026", "12:15", "Aisha Tan", "Edit", "Extracted field edited: monthly_income", "LA-2026-00418", "8,5OO", "8,500", ""],
  ["20 Nov 2026", "11:58", "Mei Ling Wong", "Email", "Re-upload email sent", "LA-2026-00377", "Not requested", "Requested", "To Farid Hassan"],
  ["20 Nov 2026", "10:02", "Rajesh Kumar", "Decision", "Loan approved", "LA-2026-00366", "Sent for approval", "Approved", "S$45,000 · 36 months"],
  ["19 Nov 2026", "17:30", "Nora Abdullah", "Setting", "Face match threshold changed", "—", "75%", "70%", "Applies to new runs only"],
];
const AUDIT_ICON = { Override: ["shield", "warn"], Edit: ["edit", ""], Email: ["mail", ""], Decision: ["check", ""], Setting: ["sliders", "todo"] };

function AuditLog() {
  const { toast } = useApp();
  const [type, setType] = useState("All");
  const [q, setQ] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const iso = (d) => { const [dd, mon, yy] = d.split(" "); return `${yy}-${String("JanFebMarAprMayJunJulAugSepOctNovDec".indexOf(mon) / 3 + 1).padStart(2, "0")}-${dd.padStart(2, "0")}`; };
  const rows = AUDIT.filter((r) => (type === "All" || r[3] === type) && r.join(" ").toLowerCase().includes(q.toLowerCase()) && (!from || iso(r[0]) >= from) && (!to || iso(r[0]) <= to));
  const exportCsv = () => {
    const csv = [["Date", "Time", "User", "Type", "Action", "LAN", "Before", "After", "Detail"], ...rows].map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
    download("credops-audit.csv", csv, "text/csv"); toast(`Exported ${rows.length} records`);
  };
  return (
    <>
      <PageHead title="Audit log" sub="An append-only record of every edit, override, accepted gap, decision, setting change and email." actions={<>
        <label className="row gap6 sm sb">From<input type="date" className="input" style={{ width: 150 }} value={from} max={to || undefined} onChange={(e) => setFrom(e.target.value)} /></label>
        <label className="row gap6 sm sb">To<input type="date" className="input" style={{ width: 150 }} value={to} min={from || undefined} onChange={(e) => setTo(e.target.value)} /></label>
        {(from || to) && <Btn kind="ghost" onClick={() => { setFrom(""); setTo(""); }}>Clear dates</Btn>}
        <Btn icon="download" onClick={exportCsv}>Export CSV</Btn>
      </>} />
      <div className="row wrap between gap16">
        <Filters label="Event type" value={type} onChange={setType} options={["All", ...Object.keys(AUDIT_ICON)].map((value) => ({ value }))} />
        <input className="input" style={{ width: 260 }} aria-label="Search audit log" placeholder="Search user or LAN" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      {!rows.length && <div className="mt16"><Empty title="No records match">Try another event type or search term.</Empty></div>}
      {[...new Set(rows.map((r) => r[0]))].map((day) => {
        const dayRows = rows.filter((r) => r[0] === day);
        const users = [...new Set(dayRows.map((r) => r[2]))];
        return (
          <section key={day} className="card pad mt24" aria-label={day}>
            <div className="row wrap between" style={{ paddingBottom: 14, borderBottom: "1px solid var(--line)" }}>
              <h2>{day}</h2>
              <span className="xs muted">{dayRows.length} {dayRows.length === 1 ? "change" : "changes"} by {users.length} {users.length === 1 ? "person" : "people"}</span>
            </div>
            {users.map((user) => {
              const mine = dayRows.filter((r) => r[2] === user);
              return (
                <div key={user} style={{ padding: "16px 0", borderBottom: "1px solid var(--line)" }}>
                  <div className="row gap12">
                    <Avatar name={user} size={34} />
                    <div className="grow"><div className="b">{user}</div><div className="xs muted">{mine.length} {mine.length === 1 ? "change" : "changes"} · last at {mine[0][1]}</div></div>
                  </div>
                  <div className="stack mt12" style={{ gap: 8, marginLeft: 46 }}>
                    {mine.map(([, time, , t, action, lan, a, b, detail]) => (
                      <div key={time} className="card tint pad-sm">
                        <div className="row wrap between gap8">
                          <div className="row gap8"><Chip tone={AUDIT_ICON[t][1] === "warn" ? "warn" : "neutral"}>{t}</Chip><span className="sb">{action}</span></div>
                          <span className="xs muted num">{time}{lan !== "—" && <> · <span className="mono">{lan}</span></>}</span>
                        </div>
                        <div className="row wrap gap8 mt8 sm">
                          <span className="muted"><s>{a}</s></span><Icon name="arrow" size={13} /><b>{b}</b>
                          {detail && <span className="sub">· {detail}</span>}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </section>
        );
      })}
    </>
  );
}

/* ───────────────────────── 5. LOAN ORIGINATION (S-13 … S-17) ───────────────────────── */






const STEPS = ["Applicant", "Loan details", "Collateral", "Documents", "Review"];
const PRODUCT_RULES = { "Personal loan": { rate: 6.5, minRate: 5.0, maxRate: 10.0, years: [1, 7], min: 5000, max: 150000, docs: ["Application form", "NRIC", "Payslips"] }, "Home loan": { rate: 4.1, minRate: 3.0, maxRate: 7.0, years: [5, 35], min: 100000, max: 2000000, docs: ["Application form", "NRIC", "Utility bill", "Title deed"] }, "Vehicle loan": { rate: 2.9, flat: true, minRate: 2.0, maxRate: 5.0, years: [1, 9], min: 20000, max: 300000, docs: ["Application form", "NRIC", "Vehicle quotation"] } };
function instalment(p, ratePct, years, flat) {
  const n = years * 12;
  if (!p || !n) return 0;
  if (flat) return (p + p * (ratePct / 100) * years) / n;
  const r = ratePct / 1200;
  return (p * r) / (1 - Math.pow(1 + r, -n));
}

function NewApplication() {
  const { go, toast, apps, addApp, openDialog } = useApp();
  const [step, setStep] = useState(0);
  const [v, setV] = useState({ name: "Hafiz Rahman", idType: "NRIC", idNo: "S9021553J", dob: "1990-02-15", gender: "Male", nat: "Singaporean", mobile: "+65 8899 2210", email: "hafiz.r@mail.example", marital: "Married", addr: "Blk 205 Bedok North Avenue 1, #03-45, Singapore 460205", empType: "Salaried", employer: "Bayfront Digital Pte Ltd", years: "4", income: 7200, other: 0, debts: 1150, product: "Personal loan", purpose: "Home renovation", amount: 18000, tenure: 3, proposedRate: 6.26, branch: "Tampines", collateral: "None (unsecured)", propAddr: "", portal: true });
  const [files, setFiles] = useState({});
  const [savedAt, setSavedAt] = useState("just now");
  const set = (k) => (x) => { setV((s) => ({ ...s, [k]: x })); setSavedAt("just now"); };
  const rule = PRODUCT_RULES[v.product];
  const emi = instalment(+v.amount, +v.proposedRate || rule.rate, +v.tenure, rule.flat);
  const gross = +v.income + +v.other;
  const tdsr = gross ? ((+v.debts + emi) / gross) * 100 : 0;
  const over = tdsr > 55;
  const amountErr = v.amount < rule.min || v.amount > rule.max ? `Between ${money(rule.min)} and ${money(rule.max)}.` : undefined;
  const tenureErr = v.tenure < rule.years[0] || v.tenure > rule.years[1] ? `Between ${rule.years[0]} and ${rule.years[1]} years.` : undefined;
  const rateErr = +v.proposedRate < rule.minRate || +v.proposedRate > rule.maxRate ? `Rate must be between ${rule.minRate.toFixed(2)}% and ${rule.maxRate.toFixed(2)}%.` : undefined;
  const F = (label, k, extra = {}) => <Field label={label}><Input value={v[k]} onChange={set(k)} {...extra} /></Field>;
  const S = (label, k, options) => <Field label={label}><Select value={v[k]} onChange={set(k)} options={options} /></Field>;
  const submit = () => {
    if (amountErr || tenureErr || rateErr) { setStep(1); toast("Check the loan amount, tenure and interest rate"); return; }
    const lan = nextLan(apps);
    addApp({ lan, name: v.name, product: v.product, amount: +v.amount, term: `${v.tenure} years`, proposedRate: +v.proposedRate, source: "CredOps", docs: [0, rule.docs.length], stage: "Documents pending", checks: ["wait", "wait", "wait"], note: "Documents not requested yet", updated: "Just now", branch: v.branch, agent: "Aisha Tan", email: v.email, mobile: v.mobile, address: v.addr, nric: v.idNo });
    toast(`${lan} created`); go("S-46", lan); if (v.portal) openDialog("S-47", { lan });
  };
  return (
    <>
      <PageHead crumbs={[["Applications", "S-14"], ["New"]]} title="New loan application"
        actions={<><span className="chip ok" role="status"><Icon name="check" size={12} />Draft saved {savedAt}</span><Btn onClick={() => { toast("Draft saved"); go("S-14"); }}>Save and exit</Btn></>}>
        <p className="sm sub mt4">LAN <b className="mono">LA-2026-00425</b> was assigned when you started.</p>
      </PageHead>
      <div style={{ display: "flex", gap: 20, flexWrap: "wrap", alignItems: "flex-start" }}>
        <ol className="steps sticky" style={{ width: 190 }} aria-label="Progress">
          {STEPS.map((s, i) => (
            <li key={s}><button type="button" aria-current={i === step ? "step" : undefined} onClick={() => setStep(i)}><span className={`stepdot ${i === step ? "now" : i < step ? "done" : ""}`}>{i < step ? <Icon name="check" size={13} stroke={3} /> : i + 1}</span><span className={i === step ? "b" : "sb muted"}>{s}</span></button></li>
          ))}
        </ol>
        <div className="split grow" style={{ minWidth: 320, gridTemplateColumns: undefined }}>
          <form className="card pad" onSubmit={(e) => { e.preventDefault(); step < 4 ? setStep(step + 1) : submit(); }}>
            <p className="eyebrow">Step {step + 1} of 5</p><h2 className="mt4" style={{ fontSize: 20, marginBottom: 18 }}>{["Who is applying?", "What do they need?", "What secures the loan?", "Collect documents", "Check and submit"][step]}</h2>
            {step === 0 && <>
              <h3>Personal and contact</h3>
              <div className="grid g2 mt12">{F("Full name (as on ID)", "name")}{S("ID type", "idType", ["NRIC", "FIN", "Passport"])}{F("ID number", "idNo")}{F("Date of birth", "dob", { type: "date" })}{S("Gender", "gender", ["Male", "Female"])}{S("Nationality", "nat", ["Singaporean", "Permanent resident", "Other"])}{F("Mobile", "mobile", { type: "tel" })}{F("Email", "email", { type: "email" })}{S("Marital status", "marital", ["Single", "Married", "Divorced", "Widowed"])}</div>
              <div className="mt16">{F("Residential address", "addr")}</div>
              <h3 className="mt24">Employment, income and commitments</h3>
              <div className="grid g2 mt12">{S("Employment type", "empType", ["Salaried", "Self-employed", "Commission-based"])}{F("Employer", "employer")}{F("Years with employer", "years")}{F("Gross monthly income (S$)", "income", { type: "number", min: 0 })}{F("Other monthly income (S$)", "other", { type: "number", min: 0 })}{F("Existing monthly commitments (S$)", "debts", { type: "number", min: 0 })}</div>
            </>}
            {step === 1 && <>
              <span className="flabel">Product</span>
              <div className="grid g3 mt8">{Object.entries(PRODUCT_RULES).map(([p, r]) => <button type="button" key={p} className="choice" aria-pressed={v.product === p} onClick={() => set("product")(p)}><div className="b">{p}</div><div className="xs muted">{r.rate.toFixed(2)}%{r.flat ? " flat" : ""} · up to {short(r.max)}</div></button>)}</div>
              <div className="grid g2 mt16">
                <Field label="Amount (S$)" error={amountErr}><Input type="number" value={v.amount} onChange={set("amount")} /></Field>
                <Field label="Tenure (years)" error={tenureErr}><Input type="number" value={v.tenure} onChange={set("tenure")} /></Field>
                {F("Purpose", "purpose")}<Field label={`Interest rate (% p.a.)`} hint={`Allowed range: ${rule.minRate.toFixed(2)}%–${rule.maxRate.toFixed(2)}%`} error={rateErr}><Input type="number" value={v.proposedRate} step="0.01" min={rule.minRate} max={rule.maxRate} onChange={(x) => { set("proposedRate")(x); }} /></Field>{S("Branch", "branch", ["Tampines", "Woodlands", "Jurong East", "HQ"])}
              </div>
            </>}
            {step === 2 && <>
              {S("Collateral type", "collateral", ["None (unsecured)", "Residential property", "Vehicle"])}
              {v.collateral === "Residential property" && <div className="mt16"><Field label="Property address" hint="Include block, street, unit and 6-digit postal code. Geo Verification uses it."><Input value={v.propAddr} onChange={set("propAddr")} /></Field></div>}
              {v.collateral === "Vehicle" && <div className="grid g2 mt16"><Field label="Make and model"><Input value="" /></Field><Field label="Year"><Input value="" type="number" /></Field></div>}
              {v.collateral.startsWith("None") && <div className="banner mt16"><Icon name="checkCircle" />No collateral details needed.</div>}
            </>}
            {step === 3 && <div className="stack">
              {rule.docs.map((d) => (
                <div key={d} className="card pad-sm row wrap"><DocThumb face={d === "NRIC"} /><div className="grow"><div className="b">{d}</div><div className="xs muted">{files[d] || "PDF, JPG or PNG up to 10 MB"}</div></div>
                  {files[d] ? <Chip tone="ok">Added</Chip> : <Chip>Required</Chip>}
                  <label className="btn btn-secondary btn-sm"><Icon name="upload" size={14} />{files[d] ? "Replace" : "Choose file"}<input type="file" accept=".pdf,.jpg,.jpeg,.png" aria-label={`Upload ${d}`} style={{ position: "absolute", opacity: 0, width: 1 }} onChange={(e) => e.target.files[0] && setFiles({ ...files, [d]: e.target.files[0].name })} /></label>
                </div>
              ))}
              <p className="xs muted">You can submit now and ask the customer to upload the rest.</p>
            </div>}
            {step === 4 && <>
              <dl className="kv">{[["Applicant", v.name], ["ID", `${v.idType} ${maskId(v.idNo)}`], ["Product", v.product], ["Amount", money(v.amount)], ["Tenure", v.tenure + " years"], ["Proposed rate", `${(+v.proposedRate).toFixed(2)}% p.a. (allowed ${rule.minRate.toFixed(2)}%–${rule.maxRate.toFixed(2)}%)`], ["Purpose", v.purpose], ["Collateral", v.collateral], ["Documents", `${Object.keys(files).length} of ${rule.docs.length} added`]].map(([k, x]) => <div key={k}><dt>{k}</dt><dd>{x}</dd></div>)}</dl>
              <hr className="divider" />
              <ToggleRow label="Send a document request to the customer" desc={`Emails a secure link to ${v.email}. CredOps never emails a password.`} on={v.portal} onChange={set("portal")} />
            </>}
            <div className="row between mt24"><Btn disabled={step === 0} icon="chevL" onClick={() => setStep(step - 1)}>Back</Btn><button type="submit" className="btn btn-primary">{step < 4 ? `Continue to ${STEPS[step + 1].toLowerCase()}` : "Submit application"}<Icon name="arrow" size={15} /></button></div>
          </form>
        </div>
      </div>
    </>
  );
}



/* ───────────────────────── 6. AI AGENTS (S-18 … S-25) ───────────────────────── */

/** Detail views carry full sample data for selected LANs; say so instead of showing another customer's file. */
function useOpenSample(to, samples) {
  const { go, toast } = useApp();
  return (lan) => (samples.includes(lan) ? go(to, lan) : toast(`This prototype has detail data for ${samples.join(", ")}`));
}

function IdpList() {
  const { go, lan, meta } = useApp();
  const open = useOpenSample("S-19", ["LA-2026-00418"]);
  const rows = [["LA-2026-00418", "Siti Aminah binti Rahman", "Home loan", 4, 5, 2, 93, "Needs review", "12:02 today"], ["LA-2026-00389", "Priya Devi", "Home loan", 6, 6, 1, 91, "Needs review", "Yesterday"], ["LA-2026-00421", "Lim Wei Jie", "Personal loan", 3, 4, 0, 97, "Waiting for documents", "11:47 today"], ["LA-2026-00402", "Nurul Izzah Kamal", "Vehicle loan", 4, 4, 0, 98, "Confirmed", "19 Nov"], ["LA-2026-00395", "Tan Boon Huat", "Personal loan", 4, 4, 0, 97, "Confirmed", "19 Nov"]];
  const [f, setF] = useState("All");
  const [q, setQ] = useState("");
  const shown = rows.filter((r) => (f === "All" || r[7] === f) && (r[0] + r[1]).toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <PageHead title="Intelligent Document Processor" sub="Open an application to check what was read from each of its documents." actions={meta?.returnTab === "AI Processing" ? <Btn size="sm" kind="ghost" icon="chevL" onClick={() => go("S-17", lan, undefined, { tab: "AI Processing" })}>Back to AI Processing</Btn> : undefined} />
      <ReadOnlyNote />
      <Stats items={[{ label: "Applications processed", value: "412", note: "30 days", spark: [300, 322, 341, 360, 371, 399, 412] }, { label: "Documents extracted", value: "1,986", note: "30 days" }, { label: "Need review", value: "5", note: "Have low-confidence fields", color: "var(--amber)" }, { label: "Average confidence", value: "96.1%", spark: [94, 95, 95.500, 95.200, 96, 96.200, 96.100] }]} />
      <div className="row wrap between mt24">
        <Filters label="Status" value={f} onChange={setF} options={["All", "Needs review", "Waiting for documents", "Confirmed"].map((value) => ({ value }))} />
        <input className="input" style={{ width: 250 }} aria-label="Search LAN or customer" placeholder="Search LAN or customer" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      <div className="stack mt16">
        {shown.map(([lan, name, prod, done, total, review, conf, status, when]) => (
          <button type="button" key={lan} className="rowcard" style={{ gridTemplateColumns: "56px minmax(0,1.5fr) minmax(0,1fr) minmax(0,1fr) minmax(0,.9fr) 18px" }} onClick={() => open(lan)}>
            <Ring value={conf} size={52} width={5} tone={conf < 95 ? "#d98e04" : "var(--g600)"} label={`Average confidence ${conf} percent`}>{conf}</Ring>
            <span><span className="b" style={{ display: "block" }}>{name}</span><span className="xs muted"><span className="mono">{lan}</span> · {prod}</span></span>
            <span><span className="row gap4" role="img" aria-label={`${done} of ${total} documents extracted`}>{Array.from({ length: total }, (_, i) => <span key={i} style={{ width: 16, height: 22, borderRadius: 4, background: i < done ? "var(--g500)" : "transparent", border: i < done ? 0 : "1.5px dashed var(--line2)" }} />)}</span><span className="xs muted" style={{ display: "block", marginTop: 4 }}>{done} of {total} extracted</span></span>
            <span><Chip tone={status === "Confirmed" ? "ok" : status === "Needs review" ? "warn" : "live"}>{status}</Chip>{review > 0 && <span className="xs muted" style={{ display: "block", marginTop: 4 }}>{review} field{review > 1 ? "s" : ""} to review</span>}</span>
            <span className="xs muted">Processed<br /><b className="sub">{when}</b></span>
            <Icon name="chevR" size={16} />
          </button>
        ))}
        {!shown.length && <Empty icon="scan" title="Nothing here">No applications match this filter.</Empty>}
      </div>
    </>
  );
}

// field: [key, label, printed value on document, extracted value, confidence]
const EXTRACT = {
  "Application form": { head: ["MERLION FINANCE PTE LTD", "Home loan application form"], face: true, fields: [["applicant_name", "Applicant name", "SITI AMINAH BINTI RAHMAN", "Siti Aminah binti Rahman", 99], ["nric_no", "NRIC no.", "S8812345D", "S8812345D", 98], ["date_of_birth", "Date of birth", "12/04/1988", "1988-04-12", 97], ["residential_address", "Residential address", "Blk 12 Tampines St 11, #05-123, S(521012)", "Blk 12 Tampines St 11, #05-123, S(521012)", 81], ["property_address", "Property address", "Blk 12 Tampines Street 11, #05-123, Singapore 521012", "Blk 12 Tampines Street 11, #05-123, Singapore 521012", 96], ["employer", "Employer", "Marina Logistics Pte Ltd", "Marina Logistics Pte Ltd", 95], ["monthly_income", "Monthly income (S$)", "8,5OO", "8,5OO", 62], ["loan_amount", "Loan amount (S$)", "380,000", "380000", 99], ["tenure_years", "Tenure (years)", "25", "25", 99]] },
  NRIC: { head: ["REPUBLIC OF SINGAPORE", "Identity card · specimen"], face: true, fields: [["full_name", "Name", "SITI AMINAH BINTI RAHMAN", "SITI AMINAH BINTI RAHMAN", 99], ["id_number", "Identity card no.", "S8812345D", "S8812345D", 99], ["date_of_birth", "Date of birth", "12-04-1988", "1988-04-12", 98], ["address", "Address", "Blk 21 Tampines Street 11, #05-123, Singapore 521021", "Blk 21 Tampines Street 11, #05-123, Singapore 521021", 93]] },
  Passport: { head: ["PASSPORT", "Specimen"], face: true, fields: [["full_name", "Name", "SITI AMINAH BINTI RAHMAN", "SITI AMINAH BINTI RAHMAN", 98], ["date_of_birth", "Date of birth", "12 APR 1988", "1988-04-12", 97], ["nationality", "Nationality", "SINGAPORE", "SINGAPORE", 96]] },
  "Utility bill": { head: ["SP GROUP", "Utilities statement · specimen"], fields: [["account_name", "Account holder", "SITI AMINAH BT RAHMAN", "SITI AMINAH BT RAHMAN", 94], ["service_address", "Service address", "Blk 12 Tampines Street 11, #05-123, Singapore 521012", "Blk 12 Tampines Street 11, #05-123, Singapore 521012", 97], ["bill_month", "Bill month", "October 2026", "2026-10", 96]] },
};

function Extraction({ embedded = false }) {
  const { go, role, toast, lan, meta } = useApp();
  const ro = role !== "agent";
  const [doc, setDoc] = useState("Application form");
  const [sel, setSel] = useState("monthly_income");
  const [view, setView] = useState("Fields");
  const [edits, setEdits] = useState({});
  const [confirmed, setConfirmed] = useState(false);
  const d = EXTRACT[doc];
  const keyOf = (k) => doc + "." + k;
  const val = (f) => edits[keyOf(f[0])]?.value ?? f[3];
  const json = JSON.stringify({ lan: "LA-2026-00418", document_type: doc, model_version: "idp-sample-1", fields: Object.fromEntries(d.fields.map((f) => [f[0], { value: val(f), confidence: f[4] / 100, ...(edits[keyOf(f[0])] ? { original_value: f[3], edited_by: "Aisha Tan", edited_at: edits[keyOf(f[0])].at } : {}) }])) }, null, 2);
  const pending = Object.entries(EXTRACT).reduce((n, [name, x]) => n + x.fields.filter((f) => f[4] < 85 && !edits[name + "." + f[0]]).length, 0);
  const edit = (f, value) => {
    setConfirmed(false);
    setEdits((s) => { const n = { ...s }; if (value === f[3]) delete n[keyOf(f[0])]; else n[keyOf(f[0])] = { value, at: new Date().toISOString().slice(0, 16).replace("T", " ") + " UTC" }; return n; });
  };
  return (
    <>
      {!embedded && <PageHead crumbs={meta?.returnTab === "AI Processing" ? [["Loan applications", "S-14"], [lan, "S-17"], ["AI Processing", null], ["Document Processor"]] : [["Document Processor", "S-18"], ["LA-2026-00418"]]} title="Verify extracted data" sub="Review and correct the extracted fields before confirming."
        actions={<>{meta?.returnTab === "AI Processing" && <Btn size="sm" kind="ghost" icon="chevL" onClick={() => go("S-17", lan, undefined, { tab: "AI Processing" })}>AI Processing</Btn>}<Btn icon="download" onClick={() => download(`LA-2026-00418-${doc.replace(/ /g, "-")}.json`, json, "application/json")}>Download JSON</Btn>{!ro && <Btn kind="primary" icon="check" disabled={confirmed} onClick={() => { setConfirmed(true); toast("Extraction confirmed"); }}>{confirmed ? "Confirmed" : "Confirm extraction"}</Btn>}</>}>
        <div className="row wrap mt8"><span className="b sm">Siti Aminah binti Rahman</span><Btn size="sm" kind="ghost" onClick={() => go("S-17", "LA-2026-00418")}>Open application</Btn><Chip tone={Object.keys(edits).length ? "warn" : "ok"}>{Object.keys(edits).length ? `${Object.keys(edits).length} field(s) edited` : "No edits"}</Chip></div>
      </PageHead>}
      {!embedded && <ReadOnlyNote />}
      {embedded && <div className="row between" style={{ marginBottom: 16 }}><Chip tone={Object.keys(edits).length ? "warn" : "ok"}>{Object.keys(edits).length ? `${Object.keys(edits).length} field(s) edited` : "No edits"}</Chip>{!ro && <Btn kind="primary" size="sm" icon="check" disabled={confirmed} onClick={() => { setConfirmed(true); toast("Extraction confirmed"); }}>{confirmed ? "Confirmed" : "Confirm extraction"}</Btn>}</div>}
      <div className="row wrap gap6" style={{ marginBottom: 16 }}>
        <Filters label="Document" value={doc} onChange={(x) => { setDoc(x); setSel(EXTRACT[x].fields[0][0]); }} options={Object.keys(EXTRACT).map((value) => ({ value, count: EXTRACT[value].fields.length }))} />
        <button type="button" className="filter" disabled><Icon name="refresh" size={13} />Title deed · processing</button>
      </div>
      <div className="split even">
        <section className="sticky" aria-label="Source document">
          <div style={{ background: "var(--n100)", borderRadius: 18, padding: 22 }}>
            <div className="paper">
              <div className="row between top" style={{ marginBottom: 16 }}>
                <div><div className="b" style={{ letterSpacing: ".04em" }}>{d.head[0]}</div><div className="xs muted">{d.head[1]}</div></div>
                {d.face && <div style={{ width: 62 }}><Portrait tone={0} /></div>}
              </div>
              {d.fields.map((f) => <div key={f[0]} className="zone"><span className="muted">{f[1]}</span><span className="zv">{f[2]}</span></div>)}
            </div>
          </div>
          <p className="xs muted mt8">Illustrative document rendering with fictional data.</p>
        </section>
        <section>
          <Seg label="Output view" value={view} onChange={setView} options={[{ value: "Fields", icon: "list" }, { value: "JSON", icon: "file" }]} />
          {view === "JSON" ? <pre className="code mt12" tabIndex={0}>{json}</pre> : (
            <div className="stack mt12">
              {d.fields.map((f) => {
                const e = edits[keyOf(f[0])];
                return (
                  <div key={f[0]} className="xfield">
                    <label className="xs b muted" htmlFor={"x" + f[0]}>{f[1]}</label>
                    <input id={"x" + f[0]} className="input mono mt4" value={val(f)} readOnly={ro} onChange={(ev) => edit(f, ev.target.value)} />
                    {e && <div className="row wrap between xs mt4"><span className="muted">Agent read <s className="mono">{f[3]}</s> · edited by Aisha Tan · {e.at}</span><button type="button" className="b" style={{ color: "var(--g700)" }} onClick={() => edit(f, f[3])}>Revert</button></div>}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </>
  );
}

function DvTabs({ value }) {
  const { go } = useApp();
  return <Tabs value={value} onChange={(v) => go(v === "Results by application" ? "S-20" : "S-22")} options={["Results by application", "Comparison jobs"]} />;
}

function DvResults() {
  const { go, role, lan, meta } = useApp();
  const open = useOpenSample("S-21", ["LA-2026-00418"]);
  const rows = [["LA-2026-00418", "Siti Aminah binti Rahman", 3, 9, 1, "Address", "bad", "Gaps found", "12:04 today"], ["LA-2026-00389", "Priya Devi", 4, 12, 1, "Employer name", "warn", "Gap accepted", "Yesterday"], ["LA-2026-00421", "Lim Wei Jie", "1 of 3", 2, 0, "", "live", "Waiting for documents", "11:47 today"], ["LA-2026-00402", "Nurul Izzah Kamal", 3, 11, 0, "", "ok", "All matched", "19 Nov"], ["LA-2026-00395", "Tan Boon Huat", 3, 9, 0, "", "ok", "All matched", "19 Nov"]];
  return (
    <>
      <PageHead title="Document Validation" sub="Field-level comparison results for applications that have both documents ready." actions={<>{meta?.returnTab === "AI Processing" && <Btn size="sm" kind="ghost" icon="chevL" onClick={() => go("S-17", lan, undefined, { tab: "AI Processing" })}>Back to AI Processing</Btn>}{role === "agent" && <Btn kind="primary" icon="plus" onClick={() => go("S-23")}>New comparison job</Btn>}</>} />
      <ReadOnlyNote />
      <Stats items={[{ label: "Applications checked", value: "412", note: "30 days" }, { label: "With differences", value: "33", color: "var(--red)", note: "8% of checked" }, { label: "Fields compared", value: "3,408", note: "30 days" }, { label: "Waiting for documents", value: "7" }]} />
      <div className="grid g2 mt16">
        {rows.map(([lan, name, jobs, n, diff, what, tone, label, when]) => (
          <button type="button" key={lan} className="card pad lift" onClick={() => open(lan)}>
            <span className="row between top"><span><span className="b" style={{ display: "block" }}>{name}</span><span className="mono xs muted">{lan}</span></span><Chip tone={tone}>{label}</Chip></span>
            <span className="row gap4 mt16" role="img" aria-label={`${n - diff} of ${n} fields matched`}>{Array.from({ length: n }, (_, i) => <span key={i} style={{ flex: 1, maxWidth: 40, height: 22, borderRadius: 5, background: i >= n - diff ? (tone === "warn" ? "var(--amber-solid)" : "var(--red-solid)") : "var(--g400)", display: "grid", placeItems: "center", color: "#fff" }}>{i >= n - diff && <Icon name="alert" size={12} />}</span>)}</span>
            <span className="row between mt12 xs"><span className="sub sb">{diff ? `${diff} difference: ${what}` : "No differences"}</span><span className="muted">{jobs} jobs · {n} fields · {when}</span></span>
          </button>
        ))}
      </div>
    </>
  );
}

/** Highlights tokens in `a` that do not appear in `b`. */
function Marked({ a, marks }) {
  if (!marks?.length) return a;
  // Whole tokens only, so "12" is not highlighted inside the unit number "123".
  const re = new RegExp(`\\b(${marks.join("|")})\\b`, "g");
  return a.split(re).map((p, i) => (marks.includes(p) ? <mark key={i}>{p}</mark> : p));
}

const JOB_RESULTS = [
  ["Address proof check", "NRIC (national ID)", [["Name", "Siti Aminah binti Rahman", "SITI AMINAH BINTI RAHMAN", 100], ["ID number", "S8812345D", "S8812345D", 100], ["Date of birth", "1988-04-12", "12-04-1988", 100], ["Address", "Blk 12 Tampines St 11, #05-123, S(521012)", "Blk 21 Tampines Street 11, #05-123, Singapore 521021", 78, ["12", "521012"], ["21", "521021"], "Block number (12 vs 21) and postal code (521012 vs 521021) differ. Street and unit match. “St” and “Street” were treated as the same."]]],
  ["Identity details check", "Passport", [["Name", "Siti Aminah binti Rahman", "SITI AMINAH BINTI RAHMAN", 100], ["Date of birth", "1988-04-12", "12 APR 1988", 100], ["Nationality", "Singaporean", "SINGAPORE", 96]]],
  ["Utility bill address", "Utility bill", [["Name", "Siti Aminah binti Rahman", "SITI AMINAH BT RAHMAN", 94], ["Address", "Blk 12 Tampines St 11, #05-123, S(521012)", "Blk 12 Tampines Street 11, #05-123, Singapore 521012", 95]]],
];

function DvDetail({ embedded = false }) {
  const { go, role, toast, lan, meta } = useApp();
  const ro = role !== "agent";
  const [choice, setChoice] = useState(null);
  const [only, setOnly] = useState("All fields");
  const [leftDrawer, setLeftDrawer] = useState(false);
  const [rightDrawer, setRightDrawer] = useState(false);
  const [selJob, setSelJob] = useState(0);
  const [job, otherDoc, fields] = JOB_RESULTS[selJob];
  const shown = fields.filter((f) => only === "All fields" || f[6]);
  const hasGap = fields.some((f) => f[6]);

  const nricData = EXTRACT["NRIC"];
  const appData = EXTRACT["Application form"];

  return (
    <>
      {!embedded && <PageHead crumbs={meta?.returnTab === "AI Processing" ? [["Loan applications", "S-14"], [lan, "S-17"], ["AI Processing", null], ["Document Validation"]] : [["Document Validation", "S-20"], ["LA-2026-00418"]]} title="Document Validation"
        sub="Siti Aminah binti Rahman · LAN: LA-2026-00418 · last run 20 Nov 2026, 12:04"
        actions={<>{meta?.returnTab === "AI Processing" && <Btn size="sm" kind="ghost" icon="chevL" onClick={() => go("S-17", lan, undefined, { tab: "AI Processing" })}>AI Processing</Btn>}<Btn size="sm" kind="ghost" onClick={() => go("S-17", "LA-2026-00418")}>Open application</Btn>{!ro && <Btn kind="primary" icon="mail" onClick={() => toast("Corrected NRIC requested from customer")}>Request corrected document</Btn>}</>} />}
      {!embedded && <ReadOnlyNote />}

      <section className={`banner ${choice === "accept" ? "warn" : "bad"}`} style={{ padding: 18, marginBottom: 20 }}>
        <Icon name="spark" size={22} />
        <div className="grow"><div className="b lg">8 of 9 fields match. 1 address needs your call.</div><div>The NRIC shows block 21 and postal code 521021. The application and utility bill both show block 12 and 521012.</div></div>
      </section>

      {/* Job selector */}
      <div className="row wrap gap6" style={{ marginBottom: 16 }}>
        {JOB_RESULTS.map(([j, other], i) => {
          const jHasGap = JOB_RESULTS[i][2].some((f) => f[6]);
          return (
            <button type="button" key={j} className="filter" aria-pressed={selJob === i} onClick={() => { setSelJob(i); setChoice(null); }}>
              <Icon name="compare" size={13} />{j}<Chip tone={jHasGap ? "bad" : "ok"} style={{ marginLeft: 4 }}>{jHasGap ? "Gap" : "Match"}</Chip>
            </button>
          );
        })}
      </div>

      {/* Two document panels */}
      <div className="grid g2" style={{ marginBottom: 20, gap: 12 }}>
        <div className="card pad">
          <div className="row between top">
            <div>
              <p className="eyebrow">Document A</p>
              <h3 className="mt4">Loan Application Form</h3>
              <p className="xs muted mt4">Source document · {appData.fields.length} fields extracted</p>
            </div>
            <DocThumb face />
          </div>
          <div className="mt16">
            <Btn icon="eye" onClick={() => setRightDrawer(true)}>View Loan Application Form</Btn>
          </div>
        </div>
        <div className="card pad">
          <div className="row between top">
            <div>
              <p className="eyebrow">Document B</p>
              <h3 className="mt4">{otherDoc}</h3>
              <p className="xs muted mt4">Comparison document · {(EXTRACT[otherDoc] || nricData).fields.length} fields extracted</p>
            </div>
            <DocThumb face />
          </div>
          <div className="mt16">
            <Btn icon="eye" onClick={() => setLeftDrawer(true)}>View {otherDoc}</Btn>
          </div>
        </div>
      </div>

      {/* Comparison results */}
      <div className="row between wrap" style={{ marginBottom: 12 }}>
        <div>
          <span className="sm muted">Job: <b>{job}</b> · Loan application form ↔ {otherDoc}</span>
        </div>
        <div className="row gap10">
          <Chip tone={!hasGap ? "ok" : choice === "accept" ? "warn" : "bad"}>{!hasGap ? `${fields.length} of ${fields.length} matched` : choice === "accept" ? "Accepted as match" : choice === "gap" ? "Kept as gap" : "1 difference"}</Chip>
          <Seg label="Show" value={only} onChange={setOnly} options={["All fields", "Differences only"]} />
        </div>
      </div>

      <section className="card pad">
        <div className="row between eyebrow" style={{ marginBottom: 12 }}>
          <span>Loan Application Form</span><span>{otherDoc}</span>
        </div>
        {shown.map(([label, a, b, sim, ma, mb, why]) => (
          <div key={label}>
            <div className="diff">
              <div><div className="eyebrow">{label} · application</div><div className="diffval mt4"><Marked a={a} marks={ma} /></div></div>
              <div style={{ textAlign: "center" }}><div className="num b" style={{ fontSize: 17, color: why ? "var(--red)" : "var(--g700)" }}>{sim}%</div><Meter value={sim} tone={why ? "bad" : ""} mark={90} label={`${label} similarity`} /><div className="xs sb mt4">{why ? "Different" : "Match"}</div></div>
              <div><div className="eyebrow">{otherDoc}</div><div className="diffval mt4"><Marked a={b} marks={mb} /></div></div>
            </div>
            {why && (
              <div className="card tint pad-sm row wrap between" style={{ marginBottom: 8 }}>
                <div className="grow sm" style={{ minWidth: 240 }}><b>Agent summary:</b> {why}</div>
                {!ro && <Seg label="Decision" value={choice} onChange={(c) => { setChoice(c); toast(c === "accept" ? "Accepted as match and logged" : "Kept as gap and logged"); }} options={[{ value: "accept", label: "Accept as match", icon: "check" }, { value: "gap", label: "Keep as gap", icon: "alert" }]} />}
              </div>
            )}
          </div>
        ))}
        {!shown.length && <p className="sm muted">No differences to show for this filter.</p>}
      </section>

      {/* Right drawer: Loan Application Form */}
      {rightDrawer && (
        <Overlay variant="drawer" title="Loan Application Form" sub="Extracted fields · LA-2026-00418" onClose={() => setRightDrawer(false)}>
          <div className="paper" style={{ margin: "0 0 16px" }}>
            <div className="row between top" style={{ marginBottom: 12 }}>
              <div><div className="b" style={{ letterSpacing: ".04em" }}>{appData.head[0]}</div><div className="xs muted">{appData.head[1]}</div></div>
              {appData.face && <div style={{ width: 54 }}><Portrait tone={0} /></div>}
            </div>
            {appData.fields.map((f) => <div key={f[0]} className="zone"><span className="muted">{f[1]}</span><span className="zv">{f[2]}</span></div>)}
          </div>
          <p className="xs muted">Illustrative document rendering with fictional data.</p>
        </Overlay>
      )}

      {/* Left drawer: NRIC / comparison document */}
      {leftDrawer && (
        <Overlay variant="drawer-left" title={otherDoc} sub="Extracted fields · LA-2026-00418" onClose={() => setLeftDrawer(false)}>
          <div className="paper" style={{ margin: "0 0 16px" }}>
            <div className="row between top" style={{ marginBottom: 12 }}>
              <div><div className="b" style={{ letterSpacing: ".04em" }}>{(EXTRACT[otherDoc] || nricData).head[0]}</div><div className="xs muted">{(EXTRACT[otherDoc] || nricData).head[1]}</div></div>
              {(EXTRACT[otherDoc] || nricData).face && <div style={{ width: 54 }}><Portrait tone={1} /></div>}
            </div>
            {(EXTRACT[otherDoc] || nricData).fields.map((f) => <div key={f[0]} className="zone"><span className="muted">{f[1]}</span><span className="zv">{f[2]}</span></div>)}
          </div>
          <p className="xs muted">Illustrative document rendering with fictional data.</p>
        </Overlay>
      )}
    </>
  );
}

function DvAssignPanel({ a, canAct }) {
  const ALL_JOBS = [
    { name: "Address proof check", docB: "NRIC (national ID)", fields: 4 },
    { name: "Identity details check", docB: "Passport", fields: 3 },
    { name: "Utility bill address", docB: "Utility bill", fields: 2 },
    { name: "Collateral owner check", docB: "Property title deed", fields: 3 },
  ];
  const isRich = a.lan === "LA-2026-00418";
  const docsReady = a.checks[1] !== "wait";
  const [assigned, setAssigned] = useState(isRich ? ["Address proof check", "Identity details check"] : []);
  const [drawer, setDrawer] = useState(false);
  const [selJob, setSelJob] = useState(0);
  const unassigned = ALL_JOBS.filter((j) => !assigned.includes(j.name));
  const assignJob = (name) => setAssigned((prev) => prev.includes(name) ? prev : [...prev, name]);
  const statusFor = (name) => {
    if (!docsReady) return { tone: "neutral", label: "Waiting for documents" };
    if (isRich && name === "Address proof check") return { tone: "bad", label: "1 mismatch" };
    return { tone: "ok", label: "Match" };
  };
  const jobCount = assigned.length;
  const subText = jobCount === 0
    ? "No comparison jobs assigned."
    : jobCount + " job" + (jobCount > 1 ? "s" : "") + " assigned" + (docsReady ? " · validation complete." : " · starts automatically when documents are ready.");
  return (
    <>
      <div className="row between" style={{ marginBottom: 16 }}>
        <div>
          <h2>Document Validation</h2>
          <p className="xs muted mt4">{subText}</p>
        </div>
        {canAct && <Btn icon="plus" onClick={() => setDrawer(true)}>{jobCount === 0 ? "Assign comparison job" : "Assign another"}</Btn>}
      </div>
      {jobCount === 0 ? (
        <div className="card pad" style={{ textAlign: "center", padding: "40px 24px", borderStyle: "dashed" }}>
          <Icon name="compare" size={36} style={{ color: "var(--ink3)" }} />
          <p className="b mt12">No comparison jobs assigned</p>
          <p className="xs muted mt8" style={{ maxWidth: 360, margin: "8px auto 0" }}>Assign a comparison job to automatically validate field data between this application&#39;s documents.</p>
          {canAct && <div className="row" style={{ justifyContent: "center", marginTop: 20 }}><Btn kind="primary" icon="plus" onClick={() => setDrawer(true)}>Assign comparison job</Btn></div>}
        </div>
      ) : (
        <>
          <div className="col gap8" style={{ marginBottom: 20 }}>
            {assigned.map((name, i) => {
              const job = ALL_JOBS.find((j) => j.name === name);
              const { tone, label } = statusFor(name);
              return (
                <button key={name} type="button" className={"card pad lift" + (selJob === i && docsReady ? " tint" : "")}
                  onClick={() => docsReady && setSelJob(i)}>
                  <div className="row between">
                    <div className="row gap8"><Icon name="compare" size={15} /><span className="b sm">{name}</span></div>
                    <Chip tone={tone}>{label}</Chip>
                  </div>
                  <div className="row mt8 gap6">
                    <div className="card tint pad-sm sm sb" style={{ flex: 1 }}>Loan application form</div>
                    <Icon name="compare" size={16} style={{ color: "var(--g600)", flexShrink: 0 }} />
                    <div className="card tint pad-sm sm sb" style={{ flex: 1 }}>{job && job.docB}</div>
                  </div>
                  {docsReady
                    ? <span className="xs muted mt8" style={{ display: "block" }}>{job && job.fields} field pairs · click to view results</span>
                    : <div className="banner mt8"><Icon name="clock" size={13} /><span className="xs muted">Validation starts automatically once both documents are uploaded and extracted.</span></div>}
                </button>
              );
            })}
          </div>
          {docsReady && (
            <>
              <div className="card pad-sm" style={{ marginBottom: 16, background: "var(--g50)", border: "1px solid var(--g200)" }}>
                <span className="xs muted">Showing results for: <b>{assigned[selJob]}</b></span>
              </div>
              <DvDetail embedded />
            </>
          )}
        </>
      )}
      {drawer && (
        <Overlay variant="drawer" title="Assign comparison job" sub={a.lan + " · " + a.name + ". Validation starts automatically when both documents are ready."} onClose={() => setDrawer(false)}>
          {unassigned.length === 0
            ? <p className="sm muted pad">All available comparison jobs are already assigned to this application.</p>
            : <div className="col gap12">
                <div className="banner"><Icon name="spark" /><div className="sm">Validation runs automatically once both documents are extracted. No manual run is needed.</div></div>
                {unassigned.map((job) => (
                  <div key={job.name} className="card pad row between" style={{ alignItems: "flex-start" }}>
                    <div>
                      <div className="b sm">{job.name}</div>
                      <div className="xs muted mt4">Loan application form ↔ {job.docB} · {job.fields} field pairs</div>
                    </div>
                    <Btn size="sm" kind="primary" onClick={() => assignJob(job.name)}>Assign</Btn>
                  </div>
                ))}
              </div>}
        </Overlay>
      )}
    </>
  );
}

function DvJobs() {
  const { go, role } = useApp();
  const jobs = [["Address proof check", "NRIC (national ID)", 4, 412, 33], ["Identity details check", "Passport", 3, 96, 2], ["Utility bill address", "Utility bill", 2, 380, 42], ["Collateral owner check", "Property title deed", 3, 58, 3]];
  return (
    <>
      <PageHead title="Comparison jobs" sub="A comparison job is a saved rule. It runs on every application that has both documents." actions={role === "agent" && <Btn kind="primary" icon="plus" onClick={() => go("S-23")}>New comparison job</Btn>} />
      <ReadOnlyNote />
      <div className="grid g2">
        {jobs.map(([name, b, fields, checked, diff]) => {
          const rate = Math.round((diff / checked) * 100);
          return (
            <article className="card pad lift" key={name}>
              <div className="card-h"><h2>{name}</h2><Chip tone="ok">Active</Chip></div>
              <div className="row"><div className="card tint pad-sm grow sm sb">Loan application form</div><span style={{ color: "var(--g600)", textAlign: "center" }}><Icon name="compare" size={22} /></span><div className="card tint pad-sm grow sm sb">{b}</div></div>
              <div className="row between mt16">
                <div className="row gap16"><Ring value={rate * 5} size={62} tone={rate >= 8 ? "#d98e04" : "var(--g600)"} label={`Difference rate ${rate} percent`}>{rate}%</Ring><div><div className="b num">{diff} with differences</div><div className="xs muted">of {checked} applications checked in 30 days · {fields} field pairs</div></div></div>
                {role === "agent" && <Btn size="sm" icon="edit" onClick={() => go("S-23", undefined, undefined, { jobName: name, jobB: b })}>Edit</Btn>}
              </div>
            </article>
          );
        })}
      </div>
      <p className="xs muted mt12">Ring scale: a full ring is a 20% difference rate.</p>
    </>
  );
}

function NewJob() {
  const { go, role, toast, meta } = useApp();
  const editing = !!meta?.jobName;
  const [step, setStep] = useState(editing ? 2 : 0);
  const [name, setName] = useState(meta?.jobName || "Address proof check");
  const [docB, setDocB] = useState(meta?.jobB || "NRIC (national ID)");
  const [runOn, setRunOn] = useState("auto");
  const [lanPick, setLanPick] = useState("LA-2026-00418");
  const A = ["Applicant name", "NRIC no.", "Date of birth", "Residential address", "Property address", "Gender", "Employer"];
  const B = ["Full name", "ID number", "Date of birth", "Address", "Gender"];
  const [pairs, setPairs] = useState([{ on: true, a: A[0], b: B[0], rule: "Fuzzy", ai: true }, { on: true, a: A[1], b: B[1], rule: "Exact", ai: true }, { on: true, a: A[2], b: B[2], rule: "Exact", ai: true }, { on: true, a: A[3], b: B[3], rule: "Fuzzy", ai: true }, { on: false, a: A[5], b: B[4], rule: "Exact", ai: true }]);
  const upd = (i, p) => setPairs(pairs.map((x, j) => (j === i ? { ...x, ...p, ai: "a" in p || "b" in p ? false : x.ai } : x)));
  const count = pairs.filter((p) => p.on).length;
  if (role !== "agent") return <Empty icon="lock" title="Loan agents create comparison jobs">Your role can view results only.</Empty>;
  return (
    <>
      <PageHead crumbs={[["Comparison jobs", "S-22"], [editing ? "Edit" : "New"]]} title={editing ? `Edit: ${name}` : "Build a comparison job"} />
      <ol className="journey" style={{ marginBottom: 22 }}>{["Name", "Documents", "Match fields", "Run"].map((s, i) => <li key={s} className={i < step ? "done" : i === step ? "now" : ""}><button type="button" onClick={() => setStep(i)} className="b">{i + 1}. {s}</button></li>)}</ol>
      <div className="split">
        <section className="card pad">
          {step === 0 && <Field label="Job name" hint="Say what it protects, such as “Address proof check”."><Input value={name} onChange={setName} /></Field>}
          {step === 1 && <><div className="grid g2"><Field label="Document A"><Input value="Loan application form" readOnly /></Field><Field label="Document B" hint="From your configured document types."><Select value={docB} onChange={setDocB} options={["NRIC (national ID)", "Passport", "Utility bill", "Property title deed"]} /></Field></div></>}
          {step === 2 && <>
            <div className="banner" style={{ marginBottom: 16 }}><Icon name="spark" /><div>The agent paired fields with the same meaning. Check each one and choose how strictly to match.</div></div>
            <div className="row between eyebrow" style={{ padding: "0 4px" }}><span>Loan application form</span><span>{docB}</span></div>
            <div className="stack mt8">
              {pairs.map((p, i) => (
                <div key={i} className={`card pad-sm${p.on ? " tint" : ""}`} style={{ opacity: p.on ? 1 : 0.7 }}>
                  <div className="row">
                    <input type="checkbox" checked={p.on} onChange={() => upd(i, { on: !p.on })} aria-label={`Include pair ${p.a} and ${p.b}`} />
                    <select className="input grow" aria-label="Field in document A" value={p.a} onChange={(e) => upd(i, { a: e.target.value })}>{A.map((x) => <option key={x}>{x}</option>)}</select>
                    <svg width="46" height="12" aria-hidden="true"><circle cx="4" cy="6" r="3.500" fill="var(--g600)" /><path d="M4 6h38" stroke="var(--g600)" strokeWidth="2" strokeDasharray={p.rule === "Exact" ? "0" : "5 3"} /><circle cx="42" cy="6" r="3.500" fill="var(--g600)" /></svg>
                    <select className="input grow" aria-label="Field in document B" value={p.b} onChange={(e) => upd(i, { b: e.target.value })}>{B.map((x) => <option key={x}>{x}</option>)}</select>
                  </div>
                  <div className="row wrap mt8"><Seg label="Match rule" value={p.rule} onChange={(rule) => upd(i, { rule })} options={["Exact", "Fuzzy"]} /></div>
                </div>
              ))}
            </div>
            <div className="mt12"><Btn icon="plus" kind="ghost" onClick={() => setPairs([...pairs, { on: true, a: A[6], b: B[0], rule: "Fuzzy", ai: false }])}>Add field pair</Btn></div>
          </>}
          {step === 3 && <div className="col">
            <button type="button" className="choice" aria-pressed={runOn === "auto"} onClick={() => setRunOn("auto")}><div className="b">Run automatically</div><div className="sm sub">On every application that has both documents.</div></button>
            <button type="button" className="choice" aria-pressed={runOn === "once"} onClick={() => setRunOn("once")}><div className="b">Run once</div><div className="sm sub">On one application you choose.</div></button>
            {runOn === "once" && <Field label="Loan application number"><Select value={lanPick} onChange={setLanPick} options={SEED_APPS.map((a) => a.lan)} /></Field>}
          </div>}
          <div className="row between mt24"><div className="row gap6"><Btn icon="chevL" disabled={!step} onClick={() => setStep(step - 1)}>Back</Btn><Btn kind="ghost" onClick={() => go("S-22")}>Cancel</Btn></div>
            {step < 3 ? <Btn kind="primary" onClick={() => setStep(step + 1)}>Continue<Icon name="arrow" size={15} /></Btn> : <Btn kind="primary" disabled={!count || !name} onClick={() => { toast(`“${name}” saved and running`); go("S-22"); }}>{editing ? "Save changes" : "Save and run"}</Btn>}</div>
        </section>
        <aside className="card forest pad sticky">
          <p className="eyebrow">Rule in plain words</p>
          <p className="lg sb mt12" style={{ lineHeight: 1.65 }}>Compare <span style={{ color: "var(--lime)" }}>{count} field{count === 1 ? "" : "s"}</span> between the <span style={{ color: "var(--lime)" }}>loan application form</span> and the <span style={{ color: "var(--lime)" }}>{docB}</span>, {runOn === "auto" ? "on every application with both." : `once on ${lanPick}.`}</p>
          <hr className="divider" style={{ background: "rgba(255,255,255,.18)" }} />
          <p className="sm sub"><b>Exact</b>: every character must be the same.<br /><b>Fuzzy</b>: ignores case, spacing and abbreviations; needs 90% similarity.</p>
        </aside>
      </div>
    </>
  );
}

/** Abstract portrait placeholder: no real faces are used in sample data. */
function Portrait({ tone = 0, label }) {
  const [bg, fg] = [["var(--g100)", "var(--g400)"], ["var(--n100)", "var(--n400)"], ["var(--g200)", "var(--g500)"]][tone % 3];
  return (
    <svg viewBox="0 0 80 100" className="portrait" role="img" aria-label={label || "Photo placeholder"}>
      <rect width="80" height="100" fill={bg} /><circle cx="40" cy="40" r="18" fill={fg} /><path d="M8 100c2-24 16-35 32-35s30 11 32 35z" fill={fg} />
    </svg>
  );
}

const FACES = {
  "LA-2026-00418": { name: "Siti Aminah binti Rahman", pairs: [["NRIC (national ID)", 91], ["Passport", 64]], why: "The passport photo scored below the threshold. The image is low resolution, and the passport was issued in 2017, so the photo may be old. Check the original passport before overriding." },
  "LA-2026-00410": { name: "Mohd Azlan", pairs: [["NRIC (national ID)", 58]], why: "The NRIC photo scored below the threshold. Glare covers part of the face. Ask for a new scan, or verify against the original card." },
  "LA-2026-00402": { name: "Nurul Izzah Kamal", pairs: [["NRIC (national ID)", 88], ["Passport", 66]], why: "The passport photo is older than the application photo.", override: "Older passport photo, verified in branch" },
};

function PcList() {
  const { go, lan, meta } = useApp();
  const open = useOpenSample("S-25", Object.keys(FACES));
  const rows = [["LA-2026-00418", "Siti Aminah binti Rahman", [["NRIC", 91], ["Passport", 64]], "Fail", "Waiting", "12:05 today"], ["LA-2026-00410", "Mohd Azlan", [["NRIC", 58]], "Fail", "Waiting", "10:40 today"], ["LA-2026-00402", "Nurul Izzah Kamal", [["NRIC", 88], ["Passport", 66]], "Overridden to pass", "Aisha Tan", "19 Nov"], ["LA-2026-00395", "Tan Boon Huat", [["NRIC", 94]], "Pass", "Auto", "19 Nov"], ["LA-2026-00389", "Priya Devi", [["NRIC", 90], ["Passport", 86]], "Pass", "Auto", "18 Nov"]];
  const [f, setF] = useState("All");
  const [q, setQ] = useState("");
  const shown = rows.filter((r) => (f === "All" || r[3] === f) && (r[0] + r[1]).toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <PageHead title="Photo Comparison" sub="The application photo matched against each KYC photo. Pass threshold: 70%." actions={meta?.returnTab === "AI Processing" ? <Btn size="sm" kind="ghost" icon="chevL" onClick={() => go("S-17", lan, undefined, { tab: "AI Processing" })}>Back to AI Processing</Btn> : undefined} />
      <ReadOnlyNote />
      <Stats items={[{ label: "Applications checked", value: "405", note: "30 days" }, { label: "Passed", value: "381", color: "var(--g700)" }, { label: "Fails waiting", value: "2", color: "var(--red)" }, { label: "Overridden to pass", value: "9", color: "var(--amber)" }]} />
      <div className="row wrap between mt24"><Filters label="Result" value={f} onChange={setF} options={["All", "Fail", "Overridden to pass", "Pass"].map((value) => ({ value }))} /><input className="input" style={{ width: 250 }} aria-label="Search LAN or customer" placeholder="Search LAN or customer" value={q} onChange={(e) => setQ(e.target.value)} /></div>
      <div className="grid g3 mt16">
        {shown.map(([lan, name, pairs, res, by, when], k) => (
          <button type="button" key={lan} className="card pad lift" onClick={() => open(lan)}>
            <span className="row between"><Chip tone={res === "Pass" ? "ok" : res === "Fail" ? "bad" : "warn"}>{res}</Chip><span className="xs muted">{when}</span></span>
            <span className="row mt16" aria-hidden="true"><span style={{ width: 58 }}><Portrait tone={k} /></span><Icon name="compare" />{pairs.map((p, i) => <span key={i} style={{ width: 58 }}><Portrait tone={k + i + 1} /></span>)}</span>
            <span className="b mt12" style={{ display: "block" }}>{name}</span><span className="mono xs muted">{lan}</span>
            <span className="col mt12" style={{ gap: 8 }}>{pairs.map(([d, s]) => <span key={d} style={{ display: "block" }}><span className="row between xs sb"><span>{d}</span><span style={{ color: s < 70 ? "var(--red)" : "var(--g700)" }}>{s}% {s < 70 ? "below" : "passes"}</span></span><span style={{ display: "block", marginTop: 4 }}><Meter value={s} tone={s < 70 ? "bad" : ""} mark={70} label={`${d} score`} /></span></span>)}</span>
            <span className="xs muted mt12" style={{ display: "block" }}>Reviewed by: {by}</span>
          </button>
        ))}
      </div>
    </>
  );
}

function PcDetail({ embedded = false }) {
  const { go, lan, role, toast, meta } = useApp();
  const id = FACES[lan] ? lan : "LA-2026-00418";
  const d = FACES[id];
  const ro = role !== "agent";
  const [status, setStatus] = useState(d.override ? "override" : "fail");
  const [modal, setModal] = useState(false);
  const [method, setMethod] = useState("Checked original ID in branch");
  const [reason, setReason] = useState("");
  const [tried, setTried] = useState(false);
  const [log, setLog] = useState([]);
  const bad = d.pairs.find((p) => p[1] < 70);
  const apply = () => {
    setTried(true);
    if (!reason.trim()) return;
    setStatus("override"); setModal(false); setLog([[`Overridden to pass by Aisha Tan · ${method}`, `“${reason.trim()}”`], ...log]); toast("Override recorded. The approver will see it");
  };
  return (
    <>
      {!embedded && <PageHead crumbs={meta?.returnTab === "AI Processing" ? [["Loan applications", "S-14"], [lan, "S-17"], ["AI Processing", null], ["Photo Comparison"]] : [["Photo Comparison", "S-24"], [id]]} title={d.name} sub="The application form photo is the reference. Each ID photo is scored against it."
        actions={<>{meta?.returnTab === "AI Processing" && <Btn size="sm" kind="ghost" icon="chevL" onClick={() => go("S-17", lan, undefined, { tab: "AI Processing" })}>AI Processing</Btn>}<Btn size="sm" kind="ghost" onClick={() => go("S-17", id)}>Open application</Btn>{!ro && status === "fail" && <><Btn kind="danger" onClick={() => { setStatus("confirmed"); setLog([["Fail confirmed by Aisha Tan", "Application stays flagged"], ...log]); toast("Fail confirmed"); }}>Confirm fail</Btn><Btn kind="primary" icon="shield" onClick={() => setModal(true)}>Override to pass</Btn></>}</>} />}
      {!embedded && <ReadOnlyNote />}
      {embedded && !ro && status === "fail" && <div className="row gap8 mb16"><Btn kind="danger" onClick={() => { setStatus("confirmed"); setLog([["Fail confirmed by Aisha Tan", "Application stays flagged"], ...log]); toast("Fail confirmed"); }}>Confirm fail</Btn><Btn kind="primary" icon="shield" onClick={() => setModal(true)}>Override to pass</Btn></div>}
      <div className={`banner ${status === "override" ? "warn" : "bad"}`} style={{ marginBottom: 16 }} role="status">
        <Icon name={status === "override" ? "shield" : "alert"} size={20} />
        <div><b>{status === "override" ? "Overall: overridden to pass." : status === "confirmed" ? "Overall: fail, confirmed." : "Overall: fail. One failing pair fails the application."}</b><br />{d.override && !log.length ? `Aisha Tan: “${d.override}”` : d.why}</div>
      </div>
      <div style={{ display: "flex", gap: 20, flexWrap: "wrap", alignItems: "stretch" }}>
        <figure className="card forest pad" style={{ margin: 0, width: 250 }}><p className="eyebrow">Reference</p><div className="mt12"><Portrait tone={0} label="Application form photo placeholder" /></div><figcaption className="b mt12">Loan application form<div className="xs muted">Page 1</div></figcaption></figure>
        {d.pairs.map(([doc, s], i) => (
          <figure key={doc} className="card pad" style={{ margin: 0, width: 250, borderColor: s < 70 ? "var(--red-line)" : "var(--g200)" }}>
            <div className="row between"><p className="eyebrow">Compared</p><Chip tone={s < 70 ? "bad" : "ok"}>{s < 70 ? "Fail" : "Pass"}</Chip></div>
            <div className="mt12"><Portrait tone={i + 1} label={`${doc} photo placeholder`} /></div>
            <figcaption className="row mt12"><Ring size={72} width={8} value={s} tone={s < 70 ? "#d6453a" : "var(--g600)"} label={`Match score ${s} percent`}>{s}%</Ring><div><div className="b">{doc}</div><div className="xs muted">{s >= 70 ? `${s - 70} pts above` : `${70 - s} pts below`} threshold</div></div></figcaption>
          </figure>
        ))}
        <section className="card pad grow" style={{ minWidth: 260 }}>
          <div className="card-h"><h2>History</h2></div>
          <ul className="timeline">
            {log.map(([t, s]) => <li key={t}><span className="node warn"><Icon name="shield" size={13} /></span><div className="sb sm">{t}</div><div className="xs muted">{s} · just now</div></li>)}
            {d.override && <li><span className="node warn"><Icon name="shield" size={13} /></span><div className="sb sm">Overridden to pass by Aisha Tan</div><div className="xs muted">20 Nov, 12:41</div></li>}
            <li><span className="node"><Icon name="face" size={13} /></span><div className="sb sm">Agent run: fail</div><div className="xs muted">{d.pairs.map((p) => `${p[0]} ${p[1]}%`).join(" · ")}</div></li>
          </ul>
        </section>
      </div>
      {modal && (
        <Overlay title="Override face match to pass" sub={`${id} · ${bad[0]} scored ${bad[1]}% against a 70% threshold`} onClose={() => setModal(false)}
          footer={<><Btn onClick={() => setModal(false)}>Cancel</Btn><Btn kind="primary" onClick={apply}>Record override</Btn></>}>
          <div className="col gap16">
            <div className="banner warn"><Icon name="shield" />Your name, method and reason go to the credit approver and the audit log.</div>
            <Field label="How did you verify?"><Select value={method} onChange={setMethod} options={["Checked original ID in branch", "Video call with customer", "Met customer in person", "Other"]} /></Field>
            <Field label="Reason (required)" error={tried && !reason.trim() ? "Add a reason before you override." : undefined}><Area rows={4} value={reason} onChange={setReason} className={tried && !reason.trim() ? "err" : ""} /></Field>
          </div>
        </Overlay>
      )}
    </>
  );
}

/* ───────────────────────── 7. CREDIT, GEO AND CUSTOMER (S-26 … S-34) ───────────────────────── */

const REVIEWS = {
  "LA-2026-00402": { name: "Nurul Izzah Kamal", product: "Vehicle loan", amount: 68000, years: 7, rate: 2.9, flat: true, income: 6200, employer: "Orchid Engineering Pte Ltd · 6 years", asset: ["Vehicle", "Toyota Corolla Altis 2026"], by: "Aisha Tan", wait: 1, checks: ["ok", "ok", "warn"], flag: "1 override",
    summary: "Documents are consistent: all 11 compared fields match. The face match failed at 66% on the passport and Aisha Tan overrode it after checking in branch. Weigh that override before you decide.",
    evidence: [["scan", "Document Processor", "4 documents extracted · 1 field edited by loan agent", "ok", "Done", "S-18"], ["compare", "Document Validation", "3 jobs · 11 fields · all matched", "ok", "Pass", "S-20"], ["face", "Photo Comparison", "Failed at 66%, overridden by Aisha Tan: “Older passport photo, verified in branch”", "warn", "Override", "S-25"]], docs: ["Loan application form", "NRIC", "Passport", "Vehicle quotation"] },
  "LA-2026-00395": { name: "Tan Boon Huat", product: "Personal loan", amount: 30000, years: 4, rate: 6.5, income: 5400, employer: "Sample employer", asset: ["Collateral", "None (unsecured)"], by: "Daniel Ng", wait: 3, checks: ["ok", "ok", "ok"], flag: "All passed",
    summary: "All agent checks passed. No overrides, accepted gaps or edits need your attention.",
    evidence: [["scan", "Document Processor", "4 documents extracted", "ok", "Done", "S-18"], ["compare", "Document Validation", "3 jobs · 9 fields · all matched", "ok", "Pass", "S-20"], ["face", "Photo Comparison", "NRIC 94%", "ok", "Pass", "S-24"]], docs: ["Loan application form", "NRIC", "Payslips", "Utility bill"] },
  "LA-2026-00389": { name: "Priya Devi", product: "Home loan", amount: 520000, years: 25, rate: 4.1, income: 11800, employer: "Sample employer", asset: ["Collateral", "Residential property"], by: "Aisha Tan", wait: 24, checks: ["ok", "warn", "ok"], flag: "1 gap accepted",
    summary: "One employer name difference was accepted as a gap by the loan agent. Face matches passed on both IDs.",
    evidence: [["scan", "Document Processor", "6 documents extracted", "ok", "Done", "S-18"], ["compare", "Document Validation", "4 jobs · 12 fields · 1 gap accepted: employer name", "warn", "Gap", "S-20"], ["face", "Photo Comparison", "NRIC 90% · Passport 86%", "ok", "Pass", "S-24"]], docs: ["Loan application form", "NRIC", "Passport", "Utility bill", "Title deed"] },
};



/** Illustrative building photo used in place of real field images. */
function SiteThumb({ tone = 0, label = "Property photo placeholder" }) {
  const [sky, wall] = [["#d6ecdf", "#8fb7a1"], ["#e4ead9", "#b3b394"], ["#dae8ea", "#8faab0"], ["#e9e6da", "#b6ab92"]][tone % 4];
  return (
    <svg className="thumb" viewBox="0 0 120 90" role="img" aria-label={label} preserveAspectRatio="xMidYMid slice">
      <rect width="120" height="90" fill={sky} /><rect x="26" y="20" width="68" height="60" rx="3" fill={wall} />
      {[28, 42, 56].map((y) => [34, 50, 66, 82].map((x) => <rect key={x + "-" + y} x={x - 2} y={y} width="8" height="8" rx="1" fill="var(--g50)" />))}
      <rect y="78" width="120" height="12" fill="#6d8f7c" /><circle cx="14" cy="70" r="11" fill="#46876a" /><circle cx="106" cy="72" r="9" fill="#5a9a7c" />
    </svg>
  );
}

function UploadPhotos() {
  const { role, go, toast } = useApp();
  const { lan: ctxLan, apps: allApps, visits, setVisits } = useApp();
  const startLan = visits.some((x) => x.lan === ctxLan) ? ctxLan : "LA-2026-00377";
  const [lan, setLan] = useState(startLan);
  const lookup = (l) => { const k = l.trim().toUpperCase(); const a = allApps.find((x) => x.lan === k); const vv = visits.find((x) => x.lan === k); return a || vv ? { name: a?.name || vv.customer, product: a?.product || "Home loan", address: a?.address || vv.address } : null; };
  const [found, setFound] = useState(() => lookup(startLan) !== null);
  const [visit, setVisit] = useState("Collection visit");
  // Primary: exactly 1, GPS required. Secondary: up to 20, GPS optional.
  const [primary, setPrimary] = useState({ name: "IMG_2041.jpg", geo: "1.3496, 103.7190" });
  const [secondary, setSecondary] = useState([["IMG_2042.jpg", "1.3497, 103.7188"], ["IMG_2043.jpg", "1.3495, 103.7193"], ["IMG_2044.jpg", null]]);
  const [over, setOver] = useState(false);
  const [overSec, setOverSec] = useState(false);
  const [err, setErr] = useState({ primary: "", secondary: "" });
  const addSecondary = (files) => {
    const all = [...files], ok = all.filter((f) => /\.(jpe?g|heic)$/i.test(f.name));
    const room = 20 - secondary.length;
    setErr({ ...err, secondary: ok.length < all.length ? "Only JPG and HEIC files can be added." : ok.length > room ? `Up to 20 secondary images. ${secondary.length} already added.` : "" });
    setSecondary([...secondary, ...ok.slice(0, room).map((f) => [f.name, "1.3496, 103.7191"])]);
  };
  const setPrimaryFile = (files) => {
    const f = [...files].find((x) => /\.(jpe?g|heic)$/i.test(x.name));
    if (!f) { setErr({ ...err, primary: "Only JPG and HEIC files are accepted." }); return; }
    // Prototype: simulate GPS check — files whose name contains "nogps" have no metadata
    const hasGps = !/nogps/i.test(f.name);
    if (!hasGps) { setErr({ ...err, primary: "This image has no GPS location data. The primary image must contain valid location metadata." }); return; }
    setPrimary({ name: f.name, geo: "1.3496, 103.7191" });
    setErr({ ...err, primary: "" });
  };
  const missingGps = secondary.filter((p) => !p[1]).length;
  const totalCount = (primary ? 1 : 0) + secondary.length;
  const canSubmit = found && !!primary && !!primary.geo;
  return (
    <>
      <PageHead title="Upload site photos" sub="Add the geotagged photos you captured in your field app." />
      <div className="split">
        <div className="col gap16">
          <section className="card pad">
            <div className="row"><span className="stepdot done">1</span><h2>Which application?</h2></div>
            <form className="row mt12" onSubmit={(e) => { e.preventDefault(); setFound(lookup(lan) !== null); }}>
              <input className="input mono" aria-label="Loan application number" value={lan} onChange={(e) => { setLan(e.target.value); setFound(null); }} /><button type="submit" className="btn btn-secondary"><Icon name="search" size={15} />Find</button>
            </form>
            {found === false && <p className="errtext mt8" role="alert">No match. In this prototype try LA-2026-00377 or LA-2026-00418.</p>}
            {found && lookup(lan) && <div className="card tint pad-sm mt12 row"><span className="avatar" style={{ width: 40, height: 40 }}><Icon name="pin" /></span><div><div className="b">{lookup(lan).name} · {lookup(lan).product}</div><div className="sm sub">{lookup(lan).address}</div></div></div>}
            <div className="row mt24"><span className="stepdot done">2</span><h2>Type of visit</h2></div>
            <div className="mt12"><Seg block label="Visit type" value={visit} onChange={setVisit} options={["Collection visit", "Pre-approval inspection"]} /></div>
          </section>

          {/* Primary image — exactly 1, GPS required */}
          <section className="card pad">
            <div className="card-h">
              <div className="row"><span className="stepdot now">3</span><h2>Primary image</h2></div>
              <div className="row gap6"><span className="tag">Required · 1 image</span><Chip tone="warn" style={{ fontSize: 11 }}>GPS metadata required</Chip></div>
            </div>
            <p className="sm sub mt8 mb12">The primary image is used for Geo Verification against the registered collateral address. It must contain valid GPS location data.</p>
            {primary ? (
              <div className="card pad-sm row wrap gap12">
                <SiteThumb tone={0} />
                <div className="grow">
                  <div className="b sm">{primary.name}</div>
                  <div className="xs mono muted mt4">{primary.geo}</div>
                  <Chip tone="ok" style={{ marginTop: 6, fontSize: 11 }}>GPS verified</Chip>
                </div>
                <label className="btn btn-secondary btn-sm" style={{ cursor: "pointer", alignSelf: "center" }}>Replace
                  <input type="file" accept=".jpg,.jpeg,.heic" style={{ position: "absolute", opacity: 0, width: 1 }} onChange={(e) => { setPrimaryFile(e.target.files); e.target.value = ""; }} />
                </label>
              </div>
            ) : (
              <label className={`drop${over ? " over" : ""}`} onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)} onDrop={(e) => { e.preventDefault(); setOver(false); setPrimaryFile(e.dataTransfer.files); }}>
                <Icon name="pin" size={26} /><b>Drop primary photo here or browse</b><span className="xs muted">JPG or HEIC · must have GPS location data</span>
                <input type="file" accept=".jpg,.jpeg,.heic" aria-label="Choose primary photo" style={{ position: "absolute", opacity: 0, width: 1 }} onChange={(e) => { setPrimaryFile(e.target.files); e.target.value = ""; }} />
              </label>
            )}
            {err.primary && <p className="errtext mt8" role="alert">{err.primary}</p>}
          </section>

          {/* Secondary images — up to 20, GPS optional */}
          <section className="card pad">
            <div className="card-h">
              <div className="row"><span className="stepdot">4</span><h2>Secondary images</h2></div>
              <span className="tag num">{secondary.length} of 20</span>
            </div>
            <p className="sm sub mt8 mb12">Additional property evidence photos. GPS metadata is optional for secondary images.</p>
            <label className={`drop${overSec ? " over" : ""}`} onDragOver={(e) => { e.preventDefault(); setOverSec(true); }} onDragLeave={() => setOverSec(false)} onDrop={(e) => { e.preventDefault(); setOverSec(false); addSecondary(e.dataTransfer.files); }}>
              <Icon name="upload" size={26} /><b>Drop secondary photos here or browse</b><span className="xs muted">JPG or HEIC · up to 20 images · GPS optional</span>
              <input type="file" multiple accept=".jpg,.jpeg,.heic" aria-label="Choose secondary photos" style={{ position: "absolute", opacity: 0, width: 1 }} onChange={(e) => { addSecondary(e.target.files); e.target.value = ""; }} />
            </label>
            {err.secondary && <p className="errtext mt8" role="alert">{err.secondary}</p>}
            <div className="grid g4 mt16">
              {secondary.map(([n, geo], i) => (
                <figure key={n + i} className="card" style={{ margin: 0, padding: 8, borderColor: geo ? "var(--line)" : "var(--line2)" }}>
                  <SiteThumb tone={i + 1} />
                  <figcaption className="mt8"><div className="row between gap4"><span className="xs sb" style={{ overflowWrap: "anywhere" }}>{n}</span><button type="button" aria-label={`Remove ${n}`} onClick={() => setSecondary(secondary.filter((_, j) => j !== i))}><Icon name="x" size={14} /></button></div>
                    <div className="mt4">{geo ? <span className="xs mono muted">{geo}</span> : <Chip tone="neutral" style={{ fontSize: 10 }}>No GPS</Chip>}</div></figcaption>
                </figure>
              ))}
            </div>
            {missingGps > 0 && <div className="banner mt12"><Icon name="alert" />{missingGps} secondary photo{missingGps > 1 ? "s have" : " has"} no GPS data. These are stored as supporting evidence only and cannot be used for geo verification.</div>}
          </section>

          <div className="row between" style={{ padding: "0 0 24px" }}>
            <span className="sm sub">{totalCount} of 21 total photos ({primary ? "1 primary" : "no primary"} + {secondary.length} secondary)</span>
            <Btn kind="primary" size="lg" icon="upload" disabled={!canSubmit} onClick={() => { toast(`${totalCount} photos submitted for ${lan}`); setVisits(visits.map((x) => (x.lan === lan.trim().toUpperCase() ? { ...x, status: "Uploaded" } : x))); setSecondary([]); setPrimary(null); if (role === "collector") go("S-29"); }}>Submit {totalCount} photo{totalCount === 1 ? "" : "s"}</Btn>
          </div>
        </div>
        <aside className="card tint pad sticky">
          <h2>Primary vs secondary images</h2>
          <div className="col mt12 gap12">
            <div className="card pad-sm">
              <div className="row between"><span className="b sm">Primary image</span><Chip tone="warn">GPS required</Chip></div>
              <ul className="sm sub mt8" style={{ paddingLeft: 16 }}><li>Exactly 1 required</li><li>Must have GPS coordinates</li><li>Used for Geo Verification</li><li>Checked against collateral address</li></ul>
            </div>
            <div className="card pad-sm">
              <div className="row between"><span className="b sm">Secondary images</span><Chip tone="neutral">GPS optional</Chip></div>
              <ul className="sm sub mt8" style={{ paddingLeft: 16 }}><li>Up to 20 images</li><li>GPS metadata not required</li><li>Supporting property evidence</li><li>Reviewed by ops supervisor</li></ul>
            </div>
          </div>
          <h2 className="mt16">What happens next</h2>
          <ul className="timeline mt12">{[["pin", "Primary photo is geo-checked", "Location validated against collateral address."], ["image", "Secondary photos stored", "As supporting property evidence."], ["users", "Ops supervisor reviews", "If new photos are needed, you get an email."]].map(([ic, t, s]) => <li key={t}><span className="node"><Icon name={ic} size={13} /></span><div className="sb">{t}</div><div className="xs sub">{s}</div></li>)}</ul>
        </aside>
      </div>
    </>
  );
}

function MyUploads() {
  const { go } = useApp();
  const days = [["Today", [["LA-2026-00377", "Ahmad Faizal bin Yusof", "Collection visit", 4, "11:20", false]]], ["18 Nov 2026", [["LA-2026-00377", "Ahmad Faizal bin Yusof", "Collection visit", 3, "15:02", true]]], ["17 Nov 2026", [["LA-2026-00351", "Chong Mei Yee", "Collection visit", 5, "10:45", false]]], ["15 Nov 2026", [["LA-2026-00340", "Ravi Shankar", "Pre-approval inspection", 6, "09:30", false]]]];
  return (
    <>
      <PageHead title="My uploads" sub="Your upload history. Verification results go to your operations supervisor." actions={<><Btn icon="calendar" onClick={() => go("S-57")}>My assigned visits</Btn><Btn kind="primary" icon="upload" onClick={() => go("S-28")}>Upload photos</Btn></>} />
      <div style={{ maxWidth: 860 }}>
        {days.map(([day, items]) => (
          <section key={day} style={{ marginBottom: 22 }}>
            <p className="eyebrow">{day}</p>
            {items.map(([lan, name, type, n, time, re]) => (
              <article key={lan + time} className="card pad mt8" style={{ borderColor: re ? "var(--amber-line)" : "var(--line)" }}>
                <div className="row wrap top">
                  <div className="row gap4" aria-hidden="true" style={{ width: 132 }}>{[0, 1, 2].map((i) => <div key={i} style={{ width: 40 }}><SiteThumb tone={i + n} /></div>)}</div>
                  <div className="grow" style={{ minWidth: 200 }}><div className="b">{name}</div><div className="xs muted"><span className="mono">{lan}</span> · {type} · {n} photos · {time}</div></div>
                  <Chip tone={re ? "warn" : "ok"}>{re ? "Re-upload requested" : "Submitted"}</Chip>
                </div>
                {re && <div className="banner warn mt12"><Icon name="mail" /><div className="grow">Your supervisor emailed you to retake these photos.</div><Btn size="sm" onClick={() => go("S-28")}>Upload new photos</Btn></div>}
              </article>
            ))}
          </section>
        ))}
      </div>
    </>
  );
}

const GEO_ROWS = [
  ["LA-2026-00377", "Ahmad Faizal bin Yusof", "Farid Hassan · Collection", 2, 2400, "2.4 km", "Fail", true, "18 Nov, 15:02"],
  ["LA-2026-00344", "Wong Kar Fai", "Farid Hassan · Collection", 1, 780, "780 m", "Fail", false, "18 Nov, 11:40"],
  ["LA-2026-00340", "Ravi Shankar", "Aisha Tan · Inspection", 1, 120, "120 m · 1 untagged", "Partial", false, "15 Nov, 09:30"],
  ["LA-2026-00351", "Chong Mei Yee", "Farid Hassan · Collection", 3, 85, "85 m", "Match", false, "17 Nov, 10:45"],
];
// Distance ruler: log scale from 50 m to 5 km, with the 500 m radius marked.
const distPos = (m) => Math.max(0, Math.min(100, (Math.log10(m / 50) / Math.log10(100)) * 100));

function GeoList() {
  const { toast, openDialog, go, lan, meta } = useApp();
  const open = useOpenSample("S-31", ["LA-2026-00377"]);
  const [tab, setTab] = useState("Warnings");
  const [who, setWho] = useState("All uploaders");
  const rows = GEO_ROWS.filter((r) => (tab === "All uploads" || (tab === "Warnings" ? r[6] !== "Match" : r[7])) && (who === "All uploaders" || r[2].startsWith(who)));
  const exportCsv = () => { download("geo-verification.csv", [["LAN", "Customer", "Uploader", "Visits", "Latest distance", "Result", "Re-upload requested", "Last upload"], ...rows.map((r) => r.filter((_, i) => i !== 4))].map((r) => r.map((c) => `"${c}"`).join(",")).join("\n"), "text/csv"); toast("Export downloaded"); };
  return (
    <>
      <PageHead title="Geo Verification" sub="Were field photos taken at the property? Match radius is 500 m." actions={<>{meta?.returnTab === "AI Processing" && <Btn size="sm" kind="ghost" icon="chevL" onClick={() => go("S-17", lan, undefined, { tab: "AI Processing" })}>Back to AI Processing</Btn>}<Btn icon="calendar" onClick={() => openDialog("S-50", { lan: "LA-2026-00377" })}>Assign visit</Btn><Btn icon="download" onClick={exportCsv}>Export</Btn></>} />
      <section className="card pad">
        <div className="row between wrap"><div><p className="eyebrow">Last 7 days</p><div className="lg b">186 uploads checked</div></div><span className="sm sub">A fail raises a warning. No action is required.</span></div>
        <div className="row mt12" style={{ gap: 3, height: 16, borderRadius: 99, overflow: "hidden" }} aria-hidden="true"><span style={{ flex: 171, height: "100%", background: "var(--g500)" }} /><span style={{ flex: 11, height: "100%", background: "var(--red-solid)" }} /><span style={{ flex: 4, height: "100%", background: "var(--amber-solid)" }} /></div>
        <div className="row wrap gap24 mt12"><Chip tone="ok">171 matched</Chip><Chip tone="bad">11 outside 500 m</Chip><Chip tone="warn">4 with no location</Chip></div>
      </section>
      <div className="row wrap between mt24"><Filters label="View" value={tab} onChange={setTab} options={[{ value: "Warnings", count: 15 }, { value: "All uploads" }, { value: "Re-upload requested", count: 3 }]} /><select className="input" style={{ width: 200 }} aria-label="Uploader" value={who} onChange={(e) => setWho(e.target.value)}>{["All uploaders", "Farid Hassan", "Aisha Tan"].map((o) => <option key={o}>{o}</option>)}</select></div>
      <p className="xs muted mt8">Sample rows are shown. Tab counts reflect the full queue.</p>
      <div className="stack mt8">
        {rows.map(([lan, name, by, visits, m, dist, res, re, when]) => (
          <button type="button" key={lan} className="rowcard" style={{ gridTemplateColumns: "minmax(0,1.2fr) minmax(0,1.6fr) minmax(0,.9fr) 18px", padding: 18 }} onClick={() => open(lan)}>
            <span><span className="b" style={{ display: "block" }}>{name}</span><span className="mono xs muted">{lan}</span><span className="xs muted" style={{ display: "block" }}>{by} · {visits} visit{visits > 1 ? "s" : ""}</span></span>
            <span><span className="row between xs"><span className="muted">Latest distance</span><b style={{ color: res === "Fail" ? "var(--red)" : "var(--ink)" }}>{dist}</b></span>
              <span style={{ display: "block", position: "relative", height: 22, marginTop: 6 }} aria-hidden="true">
                <span style={{ position: "absolute", left: 0, width: `${distPos(500)}%`, top: 7, height: 8, borderRadius: "8px 0 0 8px", background: "var(--g200)" }} />
                <span style={{ position: "absolute", left: `${distPos(500)}%`, right: 0, top: 7, height: 8, borderRadius: "0 8px 8px 0", background: "#f6e0dd" }} />
                <span style={{ position: "absolute", left: `calc(${distPos(m)}% - 8px)`, top: 3, width: 16, height: 16, borderRadius: "50%", background: res === "Fail" ? "var(--red-solid)" : res === "Partial" ? "var(--amber-solid)" : "var(--g700)", border: "3px solid #fff", boxShadow: "0 1px 4px rgba(0,0,0,.3)" }} />
              </span>
              <span className="row between xs muted"><span>50 m</span><span>500 m radius</span><span>5 km</span></span></span>
            <span><Chip tone={res === "Match" ? "ok" : res === "Fail" ? "bad" : "warn"}>{res}</Chip>{re && <span style={{ display: "block", marginTop: 6 }}><Chip tone="warn" icon="mail">Re-upload requested</Chip></span>}<span className="xs muted" style={{ display: "block", marginTop: 6 }}>{when}</span></span>
            <Icon name="chevR" size={16} />
          </button>
        ))}
        {!rows.length && <Empty icon="pin" title="No uploads here">Change the view or uploader filter.</Empty>}
      </div>
    </>
  );
}

const VISITS = {
  v2: { label: "18 Nov · 3 photos", result: "Fail", date: "18 Nov 2026, 15:02", photos: [["18 Nov, 14:40", "1.3690, 103.7300", "2.4 km", 468, 96], ["18 Nov, 14:41", "1.3695, 103.7307", "2.5 km", 500, 80], ["18 Nov, 14:43", "1.3686, 103.7296", "2.3 km", 448, 118]] },
  v1: { label: "2 Nov · 4 photos", result: "Match", date: "2 Nov 2026", photos: [["2 Nov, 10:12", "1.3503, 103.7197", "110 m", 176, 238], ["2 Nov, 10:13", "1.3504, 103.7198", "120 m", 192, 230], ["2 Nov, 10:14", "1.3490, 103.7199", "120 m", 188, 264], ["2 Nov, 10:15", "1.3501, 103.7182", "100 m", 138, 232]] },
};

function GeoMap({ visit, active, onPick }) {
  const pts = VISITS[visit].photos, fail = VISITS[visit].result === "Fail", color = fail ? "#d6453a" : "var(--g600)";
  return (
    <svg className="map" viewBox="0 0 600 400" role="img" aria-label={`Illustrative map. Property address with 500 metre radius and ${pts.length} photo locations, ${fail ? "all outside" : "all inside"} the radius.`}>
      <rect width="600" height="400" fill="var(--n100)" />
      {[[40, 40, 90, 62], [352, 120, 74, 56], [230, 296, 110, 64], [480, 260, 82, 90]].map(([x, y, w, h]) => <rect key={x} x={x} y={y} width={w} height={h} rx="8" fill="var(--g100)" />)}
      <path d="M-10 120 C180 100 380 150 610 96M-10 288C160 268 420 306 610 250M96-10C112 130 76 270 130 410M330-10C318 140 360 300 338 410M520-10 488 410" stroke="#fff" strokeWidth="12" fill="none" />
      <path d="M-10 200h620M222-10v420M426-10v420" stroke="#fff" strokeWidth="5" fill="none" />
      <circle cx="165" cy="250" r="72" fill="color-mix(in srgb, var(--g500) 16%, transparent)" stroke="var(--g600)" strokeWidth="2" strokeDasharray="7 5" />
      <text x="165" y="342" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--g900)">500 m radius</text>
      {fail && <><path d="M165 250 468 100" stroke={color} strokeWidth="2" strokeDasharray="7 6" /><rect x="285" y="159" width="66" height="26" rx="13" fill="#fff" stroke={color} /><text x="318" y="177" textAnchor="middle" fontSize="13" fontWeight="800" fill="#ac2318">2.4 km</text></>}
      <g transform="translate(165 250)"><path d="M0 0C-8-12-15-19-15-28a15 15 0 0 1 30 0C15-19 8-12 0 0z" fill="var(--g900)" /><circle cy="-28" r="5.500" fill="var(--lime)" /></g>
      {pts.map(([, , , x, y], i) => (
        <g key={i} onMouseEnter={() => onPick(i)} onClick={() => onPick(i)} style={{ cursor: "pointer" }}>
          <circle cx={x} cy={y} r={active === i ? 15 : 10} fill={color} stroke="#fff" strokeWidth="3" /><text x={x} y={y + 4} textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">{i + 1}</text>
        </g>
      ))}
    </svg>
  );
}

function GeoDetail() {
  const { toast, openDialog, go, lan, meta } = useApp();
  const [visit, setVisit] = useState("v2");
  const [active, setActive] = useState(0);
  const [mail, setMail] = useState(null);
  const [sent, setSent] = useState(false);
  const [reviewed, setReviewed] = useState(false);
  const v = VISITS[visit], fail = v.result === "Fail";
  const [subjectT, bodyT] = TEMPLATES["Geo Verification: re-upload request"];
  return (
    <>
      <PageHead crumbs={meta?.returnTab === "AI Processing" ? [["Loan applications", "S-14"], [lan, "S-17"], ["AI Processing", null], ["Geo Verification"]] : [["Geo Verification", "S-30"], ["LA-2026-00377"]]} title="Ahmad Faizal bin Yusof" sub={`Collection visit by Farid Hassan · ${v.date}`}
        actions={<>{meta?.returnTab === "AI Processing" && <Btn size="sm" kind="ghost" icon="chevL" onClick={() => go("S-17", lan, undefined, { tab: "AI Processing" })}>AI Processing</Btn>}<Btn icon="calendar" onClick={() => openDialog("S-50", { lan: "LA-2026-00377" })}>Assign visit</Btn><Btn icon={reviewed ? "check" : "eye"} disabled={reviewed} onClick={() => { setReviewed(true); toast("Marked as reviewed"); }}>{reviewed ? "Reviewed" : "Mark reviewed"}</Btn>{fail && <Btn kind="primary" icon="mail" disabled={sent} onClick={() => setMail({ to: "Farid Hassan <farid.h@merlionfinance.example>", subject: fill(subjectT), body: fill(bodyT) })}>{sent ? "Re-upload requested" : "Ask agent to re-upload"}</Btn>}</>} />
      <div className="row wrap between"><Seg label="Visit" value={visit} onChange={(x) => { setVisit(x); setActive(0); }} options={Object.entries(VISITS).map(([value, x]) => ({ value, label: `${x.label} · ${x.result}`, icon: x.result === "Fail" ? "x" : "check" }))} /><span className="tag mono">LA-2026-00377</span></div>
      <div className={`banner mt12 ${fail ? "bad" : ""}`}><Icon name={fail ? "alert" : "checkCircle"} /><div>{fail ? <><b>All 3 photos were taken about 2.4 km from the property</b>, outside the 500 m radius. No action is required. You can ask the agent to re-upload.</> : <><b>All 4 photos are within the 500 m radius.</b> The visit matches the property address.</>}</div></div>
      <div className="split mt16" style={{ gridTemplateColumns: undefined }}>
        <section className="card pad-sm">
          <GeoMap visit={visit} active={active} onPick={setActive} />
          <div className="row wrap between mt12"><div><div className="b sm">Blk 456 Jurong West Street 41, #08-210, Singapore 640456</div><div className="xs muted">Geocoded to <span className="mono">1.3496, 103.7190</span> · illustrative map</div></div></div>
        </section>
        <div className="stack">
          {v.photos.map(([at, loc, dist], i) => (
            <button type="button" key={visit + i} className="choice" aria-pressed={active === i} onClick={() => setActive(i)} onMouseEnter={() => setActive(i)}>
              <span className="row"><span style={{ width: 70 }}><SiteThumb tone={i} /></span><span className="grow"><span className="b" style={{ display: "block" }}>Photo {i + 1}</span><span className="xs muted" style={{ display: "block" }}>{at}</span><span className="mono xs muted">{loc}</span></span><span style={{ textAlign: "right" }}><span className="b" style={{ display: "block", fontSize: 17, color: fail ? "var(--red)" : "var(--g700)" }}>{dist}</span><span className="xs muted">{fail ? "Outside" : "Inside"}</span></span></span>
            </button>
          ))}
        </div>
      </div>
      {mail && (
        <Overlay wide title="Ask agent to re-upload" sub="Filled from your re-upload request template. Edit before sending." onClose={() => setMail(null)}
          footer={<><Btn onClick={() => setMail(null)}>Cancel</Btn><Btn kind="primary" icon="send" disabled={!mail.to || !mail.subject || !mail.body} onClick={() => { setSent(true); setMail(null); toast("Re-upload email sent to Farid Hassan"); }}>Send email</Btn></>}>
          <div className="col gap16"><Field label="To"><Input value={mail.to} onChange={(to) => setMail({ ...mail, to })} /></Field><Field label="Subject"><Input value={mail.subject} onChange={(subject) => setMail({ ...mail, subject })} /></Field><Field label="Message"><Area rows={12} value={mail.body} onChange={(body) => setMail({ ...mail, body })} /></Field></div>
        </Overlay>
      )}
    </>
  );
}



// Canned, scope-limited replies (FR-CUS-03, FR-CUS-04): no scores, no other customers, no staff notes.

function Assistant() {
  const { go } = useApp();
  const cust = useCustomerApp();
  const [msgs, setMsgs] = useState([{ me: false, text: `Hi ${firstName(cust.name)}, I’m the Merlion Finance assistant. I can tell you where your ${cust.product.toLowerCase()} application ${cust.lan} stands. What would you like to know?` }]);
  const [draft, setDraft] = useState("");
  const [typing, setTyping] = useState(false);
  const box = useRef(null);
  const timer = useRef(null);
  useEffect(() => { box.current.scrollTop = box.current.scrollHeight; }, [msgs, typing]);
  useEffect(() => () => clearTimeout(timer.current), []);
  const ask = (q) => {
    if (!q.trim() || typing) return;
    setMsgs((m) => [...m, { me: true, text: q.trim() }]); setDraft(""); setTyping(true);
    timer.current = setTimeout(() => { setMsgs((m) => [...m, { me: false, text: assistantReply(q, cust) }]); setTyping(false); }, 700);
  };
  return (
    <div className="split">
      <section className="card" style={{ display: "flex", flexDirection: "column", height: "calc(100vh - 210px)", minHeight: 460, overflow: "hidden" }}>
        <div className="pad-sm row" style={{ borderBottom: "1px solid var(--line)" }}><span className="avatar" style={{ width: 40, height: 40, background: "var(--g900)", color: "var(--lime)" }}><Icon name="spark" /></span><div><h1 style={{ fontSize: 16 }}>Application assistant</h1><div className="xs muted">AI · answers about your application only</div></div></div>
        <div ref={box} className="col grow pad" style={{ overflowY: "auto", background: "var(--canvas)" }} aria-live="polite">
          {msgs.map((m, i) => <div key={i} className={`bubble ${m.me ? "me" : "bot"}`}>{m.text}</div>)}
          {typing && <div className="bubble bot muted">Typing…</div>}
        </div>
        <div className="pad-sm" style={{ borderTop: "1px solid var(--line)" }}>
          <div className="row wrap gap6">{["What is my application status?", "Are any documents missing?", "When will I get a decision?"].map((q) => <button type="button" key={q} className="filter" onClick={() => ask(q)}>{q}</button>)}</div>
          <form className="row mt8" onSubmit={(e) => { e.preventDefault(); ask(draft); }}><input className="input" aria-label="Your question" placeholder="Type your question" value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => e.key === "Enter" && e.nativeEvent.isComposing && e.preventDefault()} /><button type="submit" className="btn btn-primary" disabled={!draft.trim() || typing}><Icon name="send" size={15} />Send</button></form>
        </div>
      </section>
      <aside className="col gap16">
        <section className="card pad"><p className="eyebrow">Right now</p><div className="mt8"><Chip tone="warn">{cust.stage}</Chip></div><p className="sm sub mt12">{cust.items.filter((x) => x.who !== "agent" && (x.status === "Re-upload requested" || (x.req && x.status === "Customer yet to upload"))).length} action(s) needed from you.</p><div className="mt12"><Btn block icon="upload" onClick={() => go("S-33")}>Go to documents</Btn></div></section>
        <section className="card tint pad sm"><div className="row"><Icon name="lock" /><b>Your privacy</b></div><p className="sub mt8">The assistant only answers about this application. It never shows internal checks or other customers’ data.</p></section>
      </aside>
    </div>
  );
}


/* ───────────────────────── v1.1 ADMIN, ACCOUNT AND ACCESS SCREENS ───────────────────────── */

function EmailFrame({ from, to, subject, children, brand = "Merlion Finance", sub = "Merlion Finance Pte Ltd" }) {
  return (
    <div className="card" style={{ maxWidth: 680, overflow: "hidden" }}>
      <dl className="pad-sm" style={{ margin: 0, background: "var(--n50)", borderBottom: "1px solid var(--line)", fontSize: 13 }}>
        {[["From", from], ["To", to], ["Subject", subject]].map(([k, v]) => (
          <div className="row" key={k} style={{ gap: 14, padding: "2px 0" }}><dt className="muted" style={{ width: 54 }}>{k}</dt><dd style={{ margin: 0, fontWeight: k === "Subject" ? 700 : 500 }}>{v}</dd></div>
        ))}
      </dl>
      <div className="pad" style={{ padding: 28 }}>
        <div className="row"><Logo size={34} /><div><div className="b">{brand}</div><div className="xs muted">{sub}</div></div></div>
        <div className="mt16" style={{ lineHeight: 1.65 }}>{children}</div>
      </div>
    </div>
  );
}

function Tenants() {
  const { go, toast } = useApp();
  const [list, setList] = useState([
    { name: "Merlion Finance Pte Ltd", id: "merlionfinance", plan: "Enterprise", agents: [1, 1, 1, 1], users: 64, status: "Active", docs: 21480, country: "Singapore" },
    { name: "Lumen Credit Pte Ltd", id: "lumencredit", plan: "Growth", agents: [1, 1, 0, 1], users: 23, status: "Active", docs: 9120, country: "Singapore" },
    { name: "Harbor Capital Lending Pte Ltd", id: "harborcap", plan: "Growth", agents: [1, 0, 1, 0], users: 11, status: "Onboarding", docs: 640, country: "Singapore" },
    { name: "Sena Capital Pte Ltd", id: "senamf", plan: "Starter", agents: [1, 0, 0, 0], users: 6, status: "Suspended", docs: 0, country: "Singapore" },
    { name: "Apex Lending Pte Ltd", id: "apexlending", plan: "Growth", agents: [1, 1, 0, 0], users: 0, status: "Draft", docs: 0, country: "Singapore", draft: { legal: "Apex Lending Pte Ltd", ws: "apexlending", type: "NBFC", plan: "Growth", admin: "", email: "" } },
  ]);
  const [f, setF] = useState("All");
  const [confirm, setConfirm] = useState(null);
  const [manage, setManage] = useState(null);
  const shown = list.filter((t) => f === "All" || t.status === f);
  const flip = (t) => {
    const next = t.status === "Suspended" ? "Active" : "Suspended";
    setList(list.map((x) => (x.id === t.id ? { ...x, status: next } : x)));
    setConfirm(null); toast(`${t.name} is now ${next.toLowerCase()}`);
  };
  return (
    <>
      <PageHead title="Tenant portfolio" sub="Every lender running on CredOps. Usage covers the last 30 days." actions={<Btn kind="primary" icon="plus" onClick={() => go("S-03")}>New tenant</Btn>} />
      <Stats items={[
        { label: "Active tenants", value: "12", note: "3 more in onboarding", spark: [6, 7, 7, 9, 10, 11, 12] },
        { label: "Documents processed", value: "48,210", note: "30 days", spark: [30, 34, 33, 39, 41, 45, 48] },
      ]} />
      <div className="mt24"><Filters label="Status" value={f} onChange={setF} options={["All", "Active", "Onboarding", "Draft", "Suspended"].map((v) => ({ value: v, count: v === "All" ? list.length : list.filter((t) => t.status === v).length }))} /></div>
      <div className="grid g2 mt16">
        {shown.map((t) => (
          <article key={t.id} className="card pad lift" style={{ opacity: t.status === "Suspended" ? 0.8 : 1 }}>
            <div className="row top">
              <Avatar name={t.name} size={46} style={{ borderRadius: 14 }} />
              <div className="grow"><h2>{t.name}</h2><div className="xs muted mono">{t.id}.credops.example · {t.country}</div></div>
              <Chip tone={t.status === "Active" ? "ok" : t.status === "Onboarding" ? "warn" : t.status === "Draft" ? "neutral" : "neutral"}>{t.status}</Chip>
            </div>
            <div className="row gap6 mt16" role="list" aria-label="Agents enabled">
              {AGENTS.map(([ic, name], i) => (
                <span role="listitem" key={name} title={`${name}: ${t.agents[i] ? "enabled" : "off"}`} aria-label={`${name} ${t.agents[i] ? "enabled" : "off"}`}
                  style={{ width: 40, height: 40, borderRadius: 12, display: "grid", placeItems: "center", background: t.agents[i] ? "var(--g100)" : "transparent", color: t.agents[i] ? "var(--g700)" : "var(--n400)", border: t.agents[i] ? "1px solid var(--g200)" : "1px dashed var(--line2)" }}>
                  <Icon name={ic} />
                </span>
              ))}
              <span className="xs muted" style={{ marginLeft: 6 }}>{t.agents.filter(Boolean).length} of 4 agents</span>
            </div>
            <div className="row gap24 mt16" style={{ paddingTop: 14, borderTop: "1px solid var(--line)" }}>
              <div><div className="eyebrow">Plan</div><div className="b">{t.plan}</div></div>
              <div><div className="eyebrow">Users</div><div className="b num">{t.users}</div></div>
              <div><div className="eyebrow">Documents</div><div className="b num">{t.docs.toLocaleString()}</div></div>
              <span className="grow" />
              {t.status !== "Draft" && <Btn size="sm" kind={t.status === "Suspended" ? "secondary" : "danger"} onClick={() => setConfirm(t)}>{t.status === "Suspended" ? "Reactivate" : "Suspend"}</Btn>}
              {t.status === "Draft" ? <Btn size="sm" kind="primary" icon="edit" onClick={() => go("S-03", null, null, { draft: t.draft })}>Continue setup</Btn> : <Btn size="sm" onClick={() => setManage(t)}>Manage</Btn>}
            </div>
          </article>
        ))}
      </div>
      {confirm && (
        <Overlay title={`${confirm.status === "Suspended" ? "Reactivate" : "Suspend"} ${confirm.name}?`} onClose={() => setConfirm(null)}
          footer={<><Btn onClick={() => setConfirm(null)}>Cancel</Btn><Btn kind={confirm.status === "Suspended" ? "primary" : "danger"} onClick={() => flip(confirm)}>{confirm.status === "Suspended" ? "Reactivate tenant" : "Suspend tenant"}</Btn></>}>
          <p className="sub">{confirm.status === "Suspended" ? "Staff and customers of this lender can sign in again." : `All ${confirm.users} staff and their customers lose access until you reactivate. Data is kept.`}</p>
        </Overlay>
      )}
      {manage && (
        <Overlay variant="drawer" title={manage.name} sub="Enable or disable agents and change the plan." onClose={() => setManage(null)}
          footer={<><Btn onClick={() => setManage(null)}>Cancel</Btn><Btn kind="primary" onClick={() => { setList(list.map((x) => (x.id === manage.id ? manage : x))); setManage(null); toast("Tenant updated and logged"); }}>Save</Btn></>}>
          <div className="col gap16">
            <Field label="Plan"><Select value={manage.plan} onChange={(plan) => setManage({ ...manage, plan })} options={["Starter", "Growth", "Enterprise"]} /></Field>
            <div className="col"><span className="flabel">Agents this tenant can use</span>
              {AGENTS.map(([, n], i) => <ToggleRow key={n} label={n} on={!!manage.agents[i]} onChange={(on) => setManage({ ...manage, agents: manage.agents.map((a, j) => (j === i ? +on : a)) })} />)}
              <p className="xs muted">New agents appear in this list as they are released.</p>
            </div>
          </div>
        </Overlay>
      )}
    </>
  );
}

const PLATFORM_ROLE_TEMPLATES = [
  { name: "Tenant Admin", scope: "platform", desc: "Manages workspace configuration, users, loan products and integration settings.", capabilities: ["Manage users", "Configure loan products", "Set up LOS integration", "View audit log", "Manage roles"], status: "Active" },
  { name: "Loan Agent", scope: "tenant", desc: "Creates applications, uploads documents and monitors assigned cases.", capabilities: ["Create applications", "Upload documents", "Run Document Processor", "Run Document Validation", "View Photo Comparison"], status: "Active" },
  { name: "Credit Approver", scope: "tenant", desc: "Reviews submitted applications and records credit decisions.", capabilities: ["View applications", "Record credit decisions", "View AI processing results"], status: "Active" },
  { name: "Collection Agent", scope: "tenant", desc: "Performs property field visits and uploads geo-tagged photos.", capabilities: ["View assigned visits", "Upload field photos", "Update visit status"], status: "Active" },
  { name: "Ops Supervisor", scope: "tenant", desc: "Reviews geo verification results and manages collections operations.", capabilities: ["View all applications", "Review geo results", "Assign field visits", "View audit log"], status: "Active" },
];

function PlatformRoles() {
  const { toast } = useApp();
  const [sel, setSel] = useState(0);
  const [dirty, setDirty] = useState(false);
  const [templates, setTemplates] = useState(PLATFORM_ROLE_TEMPLATES);
  const t = templates[sel];
  const toggleCap = (cap) => {
    setTemplates(templates.map((r, i) => i === sel
      ? { ...r, capabilities: r.capabilities.includes(cap) ? r.capabilities.filter((c) => c !== cap) : [...r.capabilities, cap] }
      : r));
    setDirty(true);
  };
  const allCaps = ["Create applications", "Upload documents", "Run Document Processor", "Run Document Validation", "View Photo Comparison", "Manage users", "Configure loan products", "Set up LOS integration", "View audit log", "Manage roles", "Record credit decisions", "View AI processing results", "Assign field visits", "View assigned visits", "Upload field photos", "Update visit status", "View all applications", "Review geo results", "View all applications"];
  const uniqueCaps = [...new Set(allCaps)];
  return (
    <>
      <PageHead title="Role management" sub="Define the role templates available to all tenant workspaces. Changes apply to new tenants; existing tenants keep their current settings."
        actions={<Btn kind="primary" disabled={!dirty} onClick={() => { setDirty(false); toast("Role templates saved and logged"); }}>Save changes</Btn>} />
      <div className="banner" style={{ marginBottom: 20 }}><Icon name="shield" /><div><b>Platform-level control.</b> These are the default role templates provisioned for every new tenant. Tenant Admins can further restrict permissions within these bounds but cannot grant capabilities you have not enabled here.</div></div>
      <div className="split left">
        <div className="stack">
          {templates.map((r, i) => (
            <button type="button" key={r.name} className="choice" aria-pressed={sel === i} onClick={() => setSel(i)}>
              <div className="row between"><span className="b">{r.name}</span><Chip tone={r.scope === "platform" ? "warn" : "ok"}>{r.scope === "platform" ? "Platform" : "Tenant"}</Chip></div>
              <div className="xs muted mt4">{r.capabilities.length} capabilities enabled</div>
              <div className="mt8"><Meter value={(r.capabilities.length / uniqueCaps.length) * 100} label={`${r.name} coverage`} /></div>
            </button>
          ))}
        </div>
        <section className="card pad">
          <div className="card-h">
            <div><h2>{t.name}</h2><p className="xs muted">{t.desc}</p></div>
            <Chip tone={t.scope === "platform" ? "warn" : "ok"}>{t.scope === "platform" ? "Platform scope" : "Tenant scope"}</Chip>
          </div>
          <p className="eyebrow mt16">Enabled capabilities</p>
          <p className="sm sub mt4 mb12">Toggle capabilities on or off. Tenant Admins can further restrict but not expand these for their users.</p>
          <div className="col" style={{ gap: 0 }}>
            {uniqueCaps.map((cap) => (
              <div key={cap} className="row between" style={{ padding: "11px 0", borderBottom: "1px solid var(--line)" }}>
                <span className="sb grow" style={{ minWidth: 220 }}>{cap}</span>
                <ToggleRow label="" on={t.capabilities.includes(cap)} onChange={() => toggleCap(cap)} />
              </div>
            ))}
          </div>
          <div className="banner mt16"><Icon name="clock" /><div>Changes are logged to the audit trail with your name, timestamp, and old/new values.</div></div>
        </section>
      </div>
    </>
  );
}

const ROLE_LIST = ["Tenant admin", "Loan agent", "Credit approver", "Collection agent", "Ops supervisor"];

function Team() {
  const { users, openDialog, toast, setUsers } = useApp();
  const [role, setRole] = useState("Everyone");
  const [q, setQ] = useState("");
  const shown = users.filter((u) => (role === "Everyone" || u.r === role) && (u.n + u.b).toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <PageHead title="Team" sub={`64 people can sign in to Merlion Finance. This view shows a sample of ${users.length}.`}
        actions={<Btn kind="primary" icon="plus" onClick={() => openDialog("S-35")}>Invite user</Btn>} />
      <div className="row wrap between gap16">
        <Filters label="Role" value={role} onChange={setRole} options={["Everyone", ...ROLE_LIST].map((v) => ({ value: v, count: v === "Everyone" ? users.length : users.filter((u) => u.r === v).length }))} />
        <div style={{ width: 240 }}><input className="input" aria-label="Search people" placeholder="Search name or branch" value={q} onChange={(e) => setQ(e.target.value)} /></div>
      </div>
      <div className="grid g3 mt16">
        {shown.map((u) => (
          <article className="card pad lift" key={u.e} style={{ opacity: u.s === "Disabled" ? 0.65 : 1 }}>
            <div className="row top"><Avatar name={u.n} size={46} /><div className="grow"><h2>{u.n}</h2><div className="xs muted" style={{ overflowWrap: "anywhere" }}>{u.e}@merlionfinance.example</div></div></div>
            <div className="row wrap gap6 mt12"><span className="tag">{u.r}</span><span className="tag"><Icon name="pin" size={12} />{u.b}</span></div>
            <div className="row between mt16" style={{ paddingTop: 12, borderTop: "1px solid var(--line)" }}>
              <div><Chip tone={u.s === "Active" ? "ok" : u.s === "Invited" ? "warn" : "neutral"} icon={u.s === "Disabled" ? "ban" : undefined}>{u.s}</Chip><div className="xs muted mt4">{u.last}</div></div>
              <div className="row gap6">
                {u.s === "Invited" && <Btn size="sm" kind="ghost" onClick={() => { setUsers(users.map((x) => (x.e === u.e ? { ...x, last: "Invite re-sent · expires 1 Dec, 10:15" } : x))); toast(`Invite re-sent to ${u.n}`); }}>Resend</Btn>}
                <Btn size="sm" icon="edit" onClick={() => openDialog("S-41", { e: u.e })}>Edit</Btn>
              </div>
            </div>
          </article>
        ))}
      </div>
      {!shown.length && <Empty icon="users" title="No one matches">Clear the search or pick another role.</Empty>}
    </>
  );
}

/* ── S-35 Invite user (dialog) ── */
function InviteUserDialog({ onClose }) {
  const { users, setUsers, branches, toast, go, portalSettings } = useApp();
  const [v, setV] = useState({ n: "", e: "", r: "Loan agent", b: "Woodlands" });
  const [tried, setTried] = useState(false);
  const email = v.e.includes("@") ? v.e : `${v.e}@merlionfinance.example`;
  const errs = { n: !v.n.trim() && "Enter the person's full name.", e: !/^[^@\s]+(@[^@\s]+\.[^@\s]+)?$/.test(v.e) || !v.e ? "Enter a valid work email." : users.some((u) => u.e === v.e.split("@")[0]) && "This person already has an account." };
  const send = () => {
    setTried(true);
    if (errs.n || errs.e) return;
    setUsers([...users, { n: v.n.trim(), e: v.e.split("@")[0], r: v.r, b: v.b, s: "Invited", last: `Invite expires in ${portalSettings.inviteHours} hours` }]);
    toast(`Invite sent to ${email}`); onClose();
  };
  return (
    <Overlay title="Invite user" sub="They get a single-use activation link by email." onClose={onClose}
      footer={<><Btn kind="ghost" onClick={() => { onClose(); go("S-36"); }}>Preview email</Btn><span className="grow" /><Btn onClick={onClose}>Cancel</Btn><Btn kind="primary" icon="send" onClick={send}>Send invite</Btn></>}>
      <div className="grid g2">
        <Field label="Full name" error={tried ? errs.n : undefined}><Input value={v.n} onChange={(n) => setV({ ...v, n })} /></Field>
        <Field label="Work email" error={tried ? errs.e : undefined} hint="@merlionfinance.example is added if you leave it out."><Input value={v.e} onChange={(e) => setV({ ...v, e })} /></Field>
        <Field label="Role"><Select value={v.r} onChange={(r) => setV({ ...v, r })} options={ROLE_LIST} /></Field>
        <Field label="Branch"><Select value={v.b} onChange={(b) => setV({ ...v, b })} options={branches.filter((b) => b.active).map((b) => b.name)} /></Field>
      </div>
      <div className="banner mt16"><Icon name="mail" /><div>{v.n.split(" ")[0] || "They"} get{v.n ? "s" : ""} an email with a link to set a password. The link expires in <b>{portalSettings.inviteHours} hours</b>. Until then the user shows as <b>Invited</b> and you can resend it.</div></div>
    </Overlay>
  );
}

/* ── S-41 Edit user (dialog) ── */
function EditUserDialog({ onClose, e }) {
  const { users, setUsers, branches, toast, portalSettings } = useApp();
  const u0 = users.find((u) => u.e === e) || users.find((u) => u.s === "Invited") || users[0];
  const [v, setV] = useState({ ...u0, email: u0.e + "@merlionfinance.example" });
  const [confirmDisable, setConfirmDisable] = useState(false);
  const save = () => {
    setUsers(users.map((u) => (u.e === u0.e ? { ...u, n: v.n, r: v.r, b: v.b } : u)));
    toast(v.email !== u0.e + "@merlionfinance.example" ? `New invite sent to ${v.email}` : "Changes saved and logged"); onClose();
  };
  const setStatus = (s, msg) => { setUsers(users.map((u) => (u.e === u0.e ? { ...u, s, last: s === "Disabled" ? "Signed out everywhere" : u.last } : u))); toast(msg); onClose(); };
  return (
    <Overlay wide title={`Edit user · ${u0.n}`} onClose={onClose}
      footer={<><Btn onClick={() => { toast(`Password reset link sent to ${v.email}`); }} icon="key">Send password reset link</Btn><span className="grow" /><Btn onClick={onClose}>Cancel</Btn><Btn kind="primary" onClick={save}>Save</Btn></>}>
      <div className="grid g2">
        <Field label="Full name"><Input value={v.n} onChange={(n) => setV({ ...v, n })} /></Field>
        <Field label="Work email" hint="Changing it sends a new invite to the new address."><Input value={v.email} onChange={(email) => setV({ ...v, email })} /></Field>
        <Field label="Role"><Select value={v.r} onChange={(r) => setV({ ...v, r })} options={ROLE_LIST} /></Field>
        <Field label="Branch"><Select value={v.b} onChange={(b) => setV({ ...v, b })} options={branches.map((b) => b.name)} /></Field>
      </div>
      <div className="card tint pad-sm row wrap between mt16">
        <div><span className="b">Status: </span><Chip tone={u0.s === "Active" ? "ok" : u0.s === "Invited" ? "warn" : "neutral"}>{u0.s}</Chip><div className="xs muted mt4">{u0.s === "Invited" ? `Invite sent 25 Nov, 10:15 · expires after ${portalSettings.inviteHours} hours` : u0.last}</div></div>
        {u0.s === "Invited" && <Btn size="sm" onClick={() => { toast(`Invite re-sent to ${u0.n}`); }}>Resend invite</Btn>}
      </div>
      <div className="card pad-sm row wrap between mt12" style={{ borderColor: "var(--red-line)" }}>
        <div className="grow" style={{ minWidth: 220 }}><div className="b">{u0.s === "Disabled" ? "Enable user" : "Disable user"}</div><div className="xs muted">{u0.s === "Disabled" ? "They can sign in again after a password reset." : "Signs them out everywhere. Their open applications stay assigned until you reassign them."}</div></div>
        {u0.s === "Disabled" ? <Btn size="sm" onClick={() => setStatus("Active", "User enabled")}>Enable</Btn> : confirmDisable ? <Btn size="sm" kind="danger" onClick={() => setStatus("Disabled", `${u0.n} disabled and signed out`)}>Confirm disable</Btn> : <Btn size="sm" kind="danger" onClick={() => setConfirmDisable(true)}>Disable</Btn>}
      </div>
    </Overlay>
  );
}

/* ── S-36 Staff invite email ── */
function StaffInviteEmail() {
  const { go, portalSettings } = useApp();
  return (
    <>
      <PageHead crumbs={[["Users and roles", "S-04"], ["Staff invite email"]]} title="Staff invite email" sub="Sent when a tenant admin invites a user. Template: “Staff invite”." actions={<Btn onClick={() => go("S-11")}>Edit template</Btn>} />
      <div style={{ background: "var(--n100)", padding: 28, borderRadius: 18 }}>
        <EmailFrame from="Merlion Finance via CredOps <no-reply@credops.example>" to="daniel.n@merlionfinance.example" subject="You’re invited to Merlion Finance on CredOps" brand="CredOps" sub="Merlion Finance Pte Ltd">
          <p>Hi Daniel,</p>
          <p>Nora Abdullah has invited you to join <b>Merlion Finance Pte Ltd</b> on CredOps as a <b>Loan agent</b> (Woodlands branch).</p>
          <p>Click the button below to set your password and activate your account.</p>
          <button type="button" className="btn btn-primary mt8" onClick={() => go("S-37")}>Activate my account</button>
          <p className="xs muted mt16">This link works once and expires in {portalSettings.inviteHours} hours (28 Nov 2026, 10:15 AM SGT). If it has expired, ask your admin to resend the invite.</p>
          <p className="xs muted">If you weren’t expecting this email, you can ignore it.</p>
        </EmailFrame>
      </div>
    </>
  );
}

const pwOk = (p, last = []) => [["At least 12 characters", p.length >= 12], ["Upper and lower case letters", /[a-z]/.test(p) && /[A-Z]/.test(p)], ["At least one number", /\d/.test(p)], ["Not one of your last 5 passwords", p.length > 0 && !last.includes(p)]];

function AuthFrame({ left, children }) {
  return (
    <div className="signin">
      <section className="signin-art forest" aria-label="About CredOps">
        <div className="row"><Logo size={38} /><span style={{ fontWeight: 800, fontSize: 20 }}>CredOps</span></div>
        <div>{left}</div>
        <div className="row wrap xs muted gap16"><span>Hosted in Singapore</span><span>Designed to support PDPA and MAS TRM</span></div>
      </section>
      <section className="signin-form"><div style={{ width: "100%", maxWidth: 400 }}>{children}</div></section>
    </div>
  );
}
const Policy = ({ rules }) => (
  <ul className="policy" aria-label="Password rules">
    {rules.map(([t, ok]) => <li key={t} className={ok ? "ok" : ""}><Icon name={ok ? "check" : "clock"} size={13} stroke={2.6} />{t}</li>)}
  </ul>
);

/* ── S-37 Activate account ── */
function ActivateAccount() {
  const { go, setRole } = useApp();
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [terms, setTerms] = useState(false);
  const [state, setState] = useState("valid");
  const rules = pwOk(pw, ["Password123456"]);
  const ready = rules.every((r) => r[1]) && pw === pw2 && terms;
  return (
    <AuthFrame left={<><p className="eyebrow">Welcome to the team</p><p style={{ fontSize: 38, fontWeight: 800, letterSpacing: "-.03em", lineHeight: 1.15, marginTop: 12 }}>Welcome to the team, Daniel.</p><p className="sub mt12">You’ve been invited as a Loan agent at the Woodlands branch. Set a password to start.</p></>}>
      {state === "expired" ? (
        <div role="alert">
          <span className="avatar" style={{ width: 52, height: 52, background: "var(--amber-bg)", color: "var(--amber)" }}><Icon name="clock" size={24} /></span>
          <h1 className="mt16">This activation link has expired</h1>
          <p className="sub mt8">Invite links work once and expire after 72 hours. Ask your tenant admin to resend your invite.</p>
          <div className="mt24"><Btn onClick={() => setState("valid")}>Back to the valid link</Btn></div>
        </div>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); if (ready) { setRole("agent"); go("S-13", undefined, "agent"); } }}>
          <h1>Activate your account</h1>
          <p className="sub mt4">Signing in as <b>daniel.n@merlionfinance.example</b></p>
          <div className="col gap16 mt24">
            <Field label="Create password"><Input type="password" value={pw} onChange={setPw} autoComplete="new-password" /></Field>
            <Policy rules={rules} />
            <Field label="Confirm password" error={pw2 && pw !== pw2 ? "Passwords do not match." : undefined}><Input type="password" value={pw2} onChange={setPw2} autoComplete="new-password" /></Field>
            <label className="row top gap6 sm"><input type="checkbox" checked={terms} onChange={(e) => setTerms(e.target.checked)} style={{ marginTop: 3 }} />I agree to the CredOps terms of use and Merlion Finance’s acceptable use policy.</label>
            <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={!ready}>Activate account</button>
            <p className="xs muted">Link expires 28 Nov 2026, 10:15 AM. <button type="button" className="b" style={{ color: "var(--g700)" }} onClick={() => setState("expired")}>See the expired-link message</button></p>
          </div>
        </form>
      )}
    </AuthFrame>
  );
}

/* ── S-38 Reset password (staff and customers) ── */
function ResetPassword() {
  const { go, toast } = useApp();
  const [who, setWho] = useState("staff");
  const [step, setStep] = useState(1);
  const [acct, setAcct] = useState("aisha.tan@merlionfinance.example");
  const [code, setCode] = useState("");
  const [tries, setTries] = useState(0);
  const [err, setErr] = useState("");
  const [left, setLeft] = useState(60);
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const locked = tries >= 5;
  useEffect(() => {
    if (step !== 2 || left <= 0) return undefined;
    const t = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(t);
  }, [step, left]);
  const rules = who === "staff" ? pwOk(pw, ["OldPassword1234"]) : [["At least 10 characters", pw.length >= 10], ["A letter and a number", /[A-Za-z]/.test(pw) && /\d/.test(pw)]];
  const masked = who === "staff" ? "a***.tan@merlionfinance.example" : "s***@mail.example";
  const verify = () => {
    if (locked) return;
    if (code !== "481027") { const n = tries + 1; setTries(n); setErr(n >= 5 ? "Too many wrong codes. The reset is locked for 15 minutes." : `That code is not right. ${5 - n} tries left.`); return; }
    setErr("");
  };
  const done = code === "481027" && rules.every((r) => r[1]) && pw === pw2;
  return (
    <AuthFrame left={<><p style={{ fontSize: 38, fontWeight: 800, letterSpacing: "-.03em", lineHeight: 1.15 }}>Reset your password</p><p className="sub mt12">Works for lender staff (work email) and loan applicants (loan application number). We email a 6-digit code to the address on file.</p></>}>
      <h1>Reset password</h1>
      <ol className="journey mt16" style={{ marginBottom: 20 }}><li className={step > 1 ? "done" : "now"}>1. Your account</li><li className={step === 2 ? "now" : ""}>2. Code and new password</li></ol>
      {step === 1 ? (
        <form className="col gap16" onSubmit={(e) => { e.preventDefault(); setStep(2); setLeft(60); }}>
          <Seg block label="Account type" value={who} onChange={(w) => { setWho(w); setAcct(w === "staff" ? "aisha.tan@merlionfinance.example" : "LA-2026-00418"); }} options={[{ value: "staff", label: "Lender staff" }, { value: "customer", label: "Loan applicant" }]} />
          <Field label={who === "staff" ? "Work email" : "Loan application number (LAN)"}><Input value={acct} onChange={setAcct} className={who === "staff" ? "" : "mono"} /></Field>
          <button type="submit" className="btn btn-primary btn-lg btn-block">Email me a code</button>
          <Btn kind="ghost" onClick={() => go("S-01")}>Back to sign in</Btn>
        </form>
      ) : (
        <form className="col gap16" onSubmit={(e) => { e.preventDefault(); if (done) { toast("Password changed. Other sessions were signed out"); go("S-01"); } else verify(); }}>
          <div className="banner"><Icon name="mail" />We sent a 6-digit code to <b>{masked}</b>. It is valid for 10 minutes.</div>
          <div className="field"><label htmlFor="otp">Code <span className="xs muted">(prototype: use 481027)</span></label>
            <input id="otp" className="input mono" style={{ letterSpacing: ".6em", fontSize: 22, textAlign: "center" }} inputMode="numeric" maxLength={6} autoComplete="one-time-code" value={code} disabled={locked} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} onBlur={() => code.length === 6 && verify()} />
            {err ? <span className="errtext" role="alert">{err}</span> : <span className="hint">{left > 0 ? <>Didn’t get it? Resend code in 0:{String(left).padStart(2, "0")}</> : <button type="button" className="b" style={{ color: "var(--g700)" }} onClick={() => { setLeft(60); toast("New code sent"); }}>Resend code</button>}</span>}
          </div>
          <Field label="New password"><Input type="password" value={pw} onChange={setPw} autoComplete="new-password" /></Field>
          <Policy rules={rules} />
          <Field label="Confirm new password" error={pw2 && pw !== pw2 ? "Passwords do not match." : undefined}><Input type="password" value={pw2} onChange={setPw2} autoComplete="new-password" /></Field>
          <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={locked}>Set new password</button>
          <p className="xs muted">After 5 wrong codes the reset is locked for 15 minutes. All other sessions are signed out when the password changes.</p>
          <Btn kind="ghost" onClick={() => go("S-01")}>Back to sign in</Btn>
        </form>
      )}
    </AuthFrame>
  );
}

/* ── S-39 My profile ── */
function Profile() {
  const { role, toast } = useApp();
  const r = ROLES[role];
  const [v, setV] = useState({ name: r.user, mobile: "+65 6123 4567" });
  const [pw, setPw] = useState({ cur: "", n: "", c: "" });
  const [devices, setDevices] = useState([["Chrome on Windows", "Tampines branch · this device", "Now", true], ["Safari on iPad", "Singapore", "Yesterday, 18:02", false], ["Edge on Windows", "Singapore", "20 Nov, 09:10", false]]);
  const [prefs, setPrefs] = useState({ upload: true, returned: true, expires: true, summary: false });
  const rules = pwOk(pw.n, ["OldPassword1234"]);
  const prefRows = { agent: [["upload", "A customer finishes uploading requested documents"], ["returned", "An application is returned by credit"], ["expires", "A document request link expires"], ["summary", "Daily summary of AI agent issues"]], approver: [["upload", "An application is sent for approval"], ["returned", "An agent override needs review"], ["summary", "Daily summary of waiting applications"]], collector: [["upload", "A property visit is assigned to me"], ["returned", "A re-upload is requested"]], supervisor: [["upload", "A Geo Verification fails"], ["returned", "Photos have no location data"], ["summary", "Daily summary of warnings"]], admin: [["upload", "A staff invite expires"], ["returned", "An integration callback fails"], ["summary", "Weekly usage summary"]], platform: [["upload", "A tenant finishes onboarding"], ["summary", "Weekly usage summary"]] }[role] || [];
  return (
    <>
      <PageHead title="My profile" sub="Your details, password, signed-in devices and email preferences." actions={<Btn kind="primary" onClick={() => toast("Profile saved")}>Save changes</Btn>} />
      <div className="grid g2" style={{ alignItems: "start" }}>
        <div className="col gap16">
          <section className="card pad">
            <div className="row"><Avatar name={v.name} size={56} /><div><h2>{v.name}</h2><p className="sm muted">{r.label}{role !== "platform" ? " · Tampines" : ""}</p></div></div>
            <div className="grid g2 mt16">
              <Field label="Full name"><Input value={v.name} onChange={(name) => setV({ ...v, name })} /></Field>
              <Field label="Mobile (shown to customers)"><Input value={v.mobile} onChange={(mobile) => setV({ ...v, mobile })} /></Field>
              <Field label="Work email" hint="Changed by your tenant admin."><Input value={`${r.user.toLowerCase().replace(" ", ".")}@merlionfinance.example`} readOnly /></Field>
              <Field label="Role and branch"><Input value={`${r.label}${role !== "platform" ? " · Tampines" : ""}`} readOnly /></Field>
            </div>
          </section>
          {prefRows.length > 0 && (
            <section className="card pad"><h2>Email me when</h2><div className="col mt12">{prefRows.map(([k, l]) => <ToggleRow key={k} label={l} on={!!prefs[k]} onChange={(on) => setPrefs({ ...prefs, [k]: on })} />)}</div></section>
          )}
        </div>
        <div className="col gap16">
          <section className="card pad">
            <div className="card-h"><h2>Password</h2><span className="xs muted">Last changed 12 Oct 2026</span></div>
            <div className="col gap16">
              <Field label="Current password"><Input type="password" value={pw.cur} onChange={(cur) => setPw({ ...pw, cur })} autoComplete="current-password" /></Field>
              <Field label="New password"><Input type="password" value={pw.n} onChange={(n) => setPw({ ...pw, n })} autoComplete="new-password" /></Field>
              <Policy rules={rules} />
              <Field label="Confirm" error={pw.c && pw.c !== pw.n ? "Passwords do not match." : undefined}><Input type="password" value={pw.c} onChange={(c) => setPw({ ...pw, c })} autoComplete="new-password" /></Field>
              <div><Btn disabled={!pw.cur || !rules.every((x) => x[1]) || pw.c !== pw.n} onClick={() => { setPw({ cur: "", n: "", c: "" }); toast("Password changed"); }}>Change password</Btn></div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}

/* ── S-40 Workspace setup ── */
function WorkspaceSetup() {
  const { go, theme, setTheme, toast, users } = useApp();
  const [brandOpen, setBrandOpen] = useState(false);
  const [draft, setDraft] = useState(theme.brand);
  const steps = [
    ["Branding", "Logo and colours on the customer portal and emails", true, () => setBrandOpen(true), "Edit"],
    ["Branches", "4 branches added", true, () => go("S-42"), "Edit"],
    ["Loan products", "3 active, 1 draft", true, () => go("S-06"), "Edit"],
    ["Document types", "6 types with fields to extract", true, () => go("S-08"), "Edit"],
    ["Customer portal and notifications", "Link expiry, reminders, customer emails, PDPA notice", false, () => go("S-43"), "Continue"],
    ["Agent settings", "Face match threshold, geo radius, confidence flag", false, () => go("S-10"), "Start"],
    ["Invite your team", `${new Set(users.map((u) => u.r)).size} of 5 roles has users`, false, () => go("S-04"), "Start"],
  ];
  const done = steps.filter((s) => s[2]).length;
  const next = steps.findIndex((s) => !s[2]);
  return (
    <>
      <PageHead title="Set up your workspace" sub="Finish these steps so your team can start creating loan applications. You can change everything later." />
      <div className="split">
        <section className="card pad">
          <div className="row wrap gap16">
            <Ring value={(done / steps.length) * 100} size={84} width={9} label={`${done} of ${steps.length} steps done`}>{done}/{steps.length}</Ring>
            <div><div className="b lg">{done} of {steps.length} done</div><div className="sm muted">About 20 minutes left</div></div>
          </div>
          <ol className="stack mt16" style={{ listStyle: "none", padding: 0 }}>
            {steps.map(([t, s, ok, run, cta], i) => (
              <li key={t} className="rowcard" style={{ gridTemplateColumns: "34px 1fr auto", borderColor: i === next ? "var(--g500)" : undefined }}>
                <span className={`stepdot ${ok ? "done" : i === next ? "now" : ""}`}>{ok ? <Icon name="check" size={13} stroke={3} /> : i + 1}</span>
                <span><span className="b" style={{ display: "block" }}>{t}</span><span className="xs muted">{s}</span></span>
                <Btn size="sm" kind={i === next ? "primary" : "secondary"} onClick={run}>{cta}</Btn>
              </li>
            ))}
          </ol>
        </section>
        <aside className="col gap16">
          <section className="card pad"><h2>Workspace</h2>
            <dl className="col mt12" style={{ margin: "12px 0 0" }}>{[["Tenant", "Merlion Finance Pte Ltd"], ["Sign-in URL", "merlionfinance.credops.example"], ["Plan", "Enterprise"], ["Data region", "AWS Singapore"]].map(([k, x]) => <div key={k} className="row between gap16"><dt className="sm muted">{k}</dt><dd className="sm sb" style={{ margin: 0, textAlign: "right" }}>{x}</dd></div>)}</dl>
          </section>
          <div className="banner"><Icon name="chat" />Need help? Your CredOps onboarding manager can set this up with you.</div>
        </aside>
      </div>
      {brandOpen && (
        <Overlay title="Branding" sub="Sets the colour of this workspace, the customer portal and emails." onClose={() => setBrandOpen(false)}
          footer={<><Btn onClick={() => setBrandOpen(false)}>Cancel</Btn><Btn kind="primary" onClick={() => { setTheme({ name: "Custom", brand: draft, accent: accentFor(draft) }); setBrandOpen(false); toast("Brand colour applied everywhere"); }}>Apply</Btn></>}>
          <div className="col gap16">
            <div className="field"><label htmlFor="brandc">Brand colour</label><div className="row"><input id="brandc" type="color" value={draft} onChange={(e) => setDraft(e.target.value)} style={{ width: 56, height: 40, border: 0, background: "none" }} /><span className="mono">{draft}</span></div><span className="hint">All shades are generated from this one colour. Text on it always keeps at least 4.5:1 contrast.</span></div>
            <div className="field"><span className="flabel">Logo</span><label className="drop" style={{ padding: 18 }}><Icon name="upload" /><b>Upload a logo</b><span className="xs muted">PNG or SVG, up to 1 MB</span><input type="file" accept=".png,.svg" aria-label="Upload logo" style={{ position: "absolute", opacity: 0, width: 1 }} onChange={(e) => e.target.files[0] && toast("Logo added to the preview")} /></label></div>
          </div>
        </Overlay>
      )}
    </>
  );
}

/* ── S-42 Branches ── */
function Branches() {
  const { branches, setBranches, toast } = useApp();
  const [edit, setEdit] = useState(null);
  const save = () => {
    if (!edit.name.trim() || !edit.address.trim()) { setEdit({ ...edit, tried: true }); return; }
    const { tried, key, ...b } = edit;
    setBranches(key ? branches.map((x) => (x.name === key ? b : x)) : [...branches, { ...b, users: 0, open: 0 }]);
    setEdit(null); toast("Branch saved");
  };
  return (
    <>
      <PageHead crumbs={[["Users and roles", "S-04"], ["Branches"]]} title="Branches" sub="Used to group users and applications, and in reports." actions={<Btn kind="primary" icon="plus" onClick={() => setEdit({ name: "", address: "", active: true })}>Add branch</Btn>} />
      <div className="grid g2">
        {branches.map((b) => (
          <article className="card pad lift" key={b.name} style={{ opacity: b.active ? 1 : 0.7 }}>
            <div className="row top between"><div className="row top"><span className="avatar" style={{ width: 42, height: 42, borderRadius: 13 }}><Icon name="building" /></span><div><h2>{b.name}</h2><p className="sm sub">{b.address}</p></div></div><Chip tone={b.active ? "ok" : "neutral"}>{b.active ? "Active" : "Inactive"}</Chip></div>
            <div className="row gap24 mt16" style={{ paddingTop: 14, borderTop: "1px solid var(--line)" }}>
              <div><div className="eyebrow">Users</div><div className="b num">{b.users}</div></div>
              <div><div className="eyebrow">Open applications</div><div className="b num">{b.open || "—"}</div></div>
              <span className="grow" />
              <Btn size="sm" icon="edit" onClick={() => setEdit({ ...b, key: b.name })}>Edit</Btn>
            </div>
          </article>
        ))}
      </div>
      <p className="xs muted mt12">A branch with users or open applications can be deactivated but not deleted.</p>
      {edit && (
        <Overlay variant="drawer" title={edit.key ? `Edit ${edit.key}` : "Add branch"} onClose={() => setEdit(null)}
          footer={<>{edit.key && (edit.users || edit.open) ? <span className="xs muted grow">Can’t be deleted: it has {edit.users} users and {edit.open} open applications.</span> : edit.key && <Btn kind="danger" onClick={() => { setBranches(branches.filter((x) => x.name !== edit.key)); setEdit(null); toast("Branch deleted"); }}>Delete</Btn>}<Btn onClick={() => setEdit(null)}>Cancel</Btn><Btn kind="primary" onClick={save}>Save</Btn></>}>
          <div className="col gap16">
            <Field label="Branch name" error={edit.tried && !edit.name.trim() ? "Enter a name." : undefined}><Input value={edit.name} onChange={(name) => setEdit({ ...edit, name })} /></Field>
            <Field label="Address" error={edit.tried && !edit.address.trim() ? "Enter an address." : undefined}><Area rows={3} value={edit.address} onChange={(address) => setEdit({ ...edit, address })} /></Field>
            <ToggleRow label="Active" desc="Inactive branches can’t be picked for new applications or users." on={edit.active} onChange={(active) => setEdit({ ...edit, active })} />
          </div>
        </Overlay>
      )}
    </>
  );
}

/* ── S-43 Customer portal and notifications ── */
function PortalSettings() {
  const { portalSettings: p0, setPortalSettings, toast } = useApp();
  const [p, setP] = useState(p0);
  const [edit, setEdit] = useState(null);
  const dirty = JSON.stringify(p) !== JSON.stringify(p0);
  const mails = [["docRequest", "Documents requested (with secure link)", true], ["reminder", "Reminder before link expires"], ["reupload", "Re-upload requested (with reason)"], ["received", "Documents received"], ["review", "Application sent for credit review"], ["decision", "Credit decision made", false, "Off: Merlion Finance informs customers from its own system"], ["withdrawn", "Application withdrawn or cancelled"]];
  const num = (label, key, unit, hint) => <Field label={label} hint={hint}><div className="affix"><input type="number" min="1" aria-label={label} value={p[key]} onChange={(e) => setP({ ...p, [key]: +e.target.value })} /><span>{unit}</span></div></Field>;
  return (
    <>
      <PageHead title="Customer portal and notifications" sub="How customers get access, when they are reminded, and which emails they receive." actions={<><Btn disabled={!dirty} onClick={() => setP(p0)}>Discard</Btn><Btn kind="primary" disabled={!dirty} onClick={() => { setPortalSettings(p); toast("Portal settings saved and logged"); }}>Save changes</Btn></>} />
      <div className="grid g2" style={{ alignItems: "start" }}>
        <div className="col gap16">
          <section className="card pad col gap16"><h2>Document request links</h2>
            {num("Link expires after", "linkHours", "hours", "The customer uses the link to verify their email and set a password. After that they sign in with their LAN and password.")}
            <ToggleRow label="Reminder" desc="Email a reminder 24 hours before the link expires if documents are still missing." on={p.reminder} onChange={(reminder) => setP({ ...p, reminder })} />
            {num("Sign-in code valid for", "codeMinutes", "minutes", "6 digits, sent by email. Customers can resend after 60 seconds.")}
            <ToggleRow label="Tell the loan agent when a link expires with documents missing" on={p.notifyAgent} onChange={(notifyAgent) => setP({ ...p, notifyAgent })} />
          </section>
          <section className="card pad col gap16"><h2>Inactive applications</h2>
            {num("Expire applications with no customer upload after", "inactiveDays", "days", "Expired applications move to the Expired stage and portal access is turned off. A loan agent can reopen them.")}
          </section>
          <section className="card pad col gap16"><h2>Staff invites</h2>{num("Invite link expires after", "inviteHours", "hours")}</section>
        </div>
        <div className="col gap16">
          <section className="card pad"><h2>Emails to customers</h2><p className="xs muted">Turn off any email your own systems already send. Edit wording in <Go to="S-11">Email templates</Go>.</p>
            <div className="col mt12">{mails.map(([k, l, always, hint]) => <div key={k}>{always ? <div className="row between"><span className="sb">{l}</span><Chip tone="neutral">Always on</Chip></div> : <ToggleRow label={l} desc={k === "decision" && !p.emails[k] ? hint : undefined} on={p.emails[k]} onChange={(on) => setP({ ...p, emails: { ...p.emails, [k]: on } })} />}</div>)}</div>
          </section>
          <section className="card pad">
            <div className="card-h"><h2>PDPA consent notice</h2><Chip tone="dark" icon="shield">{p.pdpaVersion} · {p.pdpaDate}</Chip></div>
            <p className="xs muted">Customers must accept this before uploading. Each acceptance is stored with the version and time.</p>
            <blockquote className="card tint pad-sm sm sub" style={{ margin: "12px 0" }}>{p.pdpaText}</blockquote>
            <div className="row between"><Btn size="sm" icon="edit" onClick={() => setEdit({ text: p.pdpaText, note: "" })}>Edit notice</Btn><span className="xs muted">Publishing a new version asks existing customers to accept again.</span></div>
            <p className="eyebrow mt16">Version history</p>
            <ul className="timeline mt8">{p.pdpaHistory.map(([v, dt, n]) => <li key={v}><span className="node"><Icon name="file" size={13} /></span><div className="sb">{v} · {dt}</div><div className="xs muted">{n}</div></li>)}</ul>
          </section>
        </div>
      </div>
      {edit && (
        <Overlay wide title="Edit PDPA notice" sub="Publishing creates a new version." onClose={() => setEdit(null)}
          footer={<><Btn onClick={() => setEdit(null)}>Cancel</Btn><Btn kind="primary" disabled={edit.text === p.pdpaText || !edit.note.trim()} onClick={() => { const n = "v1." + (+p.pdpaVersion.split(".")[1] + 1); setP({ ...p, pdpaVersion: n, pdpaDate: "25 Nov 2026", pdpaText: edit.text, pdpaHistory: [[n, "25 Nov 2026", edit.note], ...p.pdpaHistory] }); setEdit(null); toast(`${n} published. Customers will be asked to accept again`); }}>Publish new version</Btn></>}>
          <div className="col gap16"><Field label="Notice text"><Area rows={6} value={edit.text} onChange={(text) => setEdit({ ...edit, text })} /></Field><Field label="What changed (shown in version history)"><Input value={edit.note} onChange={(note) => setEdit({ ...edit, note })} /></Field></div>
        </Overlay>
      )}
    </>
  );
}

/* ── S-44 Reports (tenant admin and ops supervisor) ── */
function Reports() {
  const { toast, branches, role } = useApp();
  const [range, setRange] = useState("Last 30 days");
  const [branch, setBranch] = useState("All branches");
  const k = (range === "Last 7 days" ? 0.25 : range === "Last 90 days" ? 2.8 : 1) * (branch === "All branches" ? 1 : 0.32);
  const n = (x) => Math.round(x * k).toLocaleString();
  const bars = (rows, max, tone) => rows.map(([l, v, c]) => (
    <div key={l}><div className="row between sm"><span className="sub">{l}</span><b className="num">{typeof v === "number" ? (Number.isInteger(v) ? n(v) : v) : v}</b></div><div className="meter mt4"><i className={c || tone} style={{ width: `${Math.min(100, (typeof v === "number" ? v : parseFloat(v)) / max * 100)}%` }} /></div></div>
  ));
  const agents = [["Aisha Tan", "Tampines", 42, 35, 3, "3.8 days", 4], ["Daniel Ng", "Woodlands", 31, 24, 5, "4.9 days", 2], ["Kelvin Lau", "Jurong East", 28, 25, 1, "4.0 days", 6]].filter((a) => branch === "All branches" || a[1] === branch);
  const exportCsv = () => { download("credops-report.csv", [["Loan agent", "Branch", "Created", "Sent for approval", "Returned by credit", "Avg created to decision", "Face match overrides"], ...agents].map((r) => r.map((c) => `"${c}"`).join(",")).join("\n"), "text/csv"); toast("Report exported"); };
  return (
    <>
      <PageHead title="Reports" sub="Turnaround, document chasing and AI agent outcomes for Merlion Finance." actions={<>
        <select className="input" style={{ width: 160 }} aria-label="Date range" value={range} onChange={(e) => setRange(e.target.value)}>{["Last 7 days", "Last 30 days", "Last 90 days"].map((o) => <option key={o}>{o}</option>)}</select>
        <select className="input" style={{ width: 170 }} aria-label="Branch" value={branch} onChange={(e) => setBranch(e.target.value)}>{["All branches", ...branches.map((b) => b.name)].map((o) => <option key={o}>{o}</option>)}</select>
        <Btn icon="download" onClick={exportCsv}>Export CSV</Btn></>} />
      <Stats items={[
        { label: "Created to decision", value: "4.2 days", note: "▼ 1.1 days vs previous 30", spark: [6, 5.8, 5.4, 5, 4.7, 4.4, 4.2] },
        { label: "Documents complete within 48 h", value: "78%", note: `of ${n(312)} document requests`, spark: [66, 68, 71, 72, 75, 77, 78] },
        { label: "Face match overrides", value: "6%", note: `${n(19)} of ${n(301)} runs` },
        { label: "Extracted fields edited", value: "3.1%", note: "Lower is better", spark: [5, 4.6, 4.2, 3.9, 3.5, 3.3, 3.1] },
      ]} />
      <div className="grid g2 mt16">
        <section className="card pad"><h2>Average days in each stage</h2><div className="col gap16 mt16">{bars([["Documents pending", 1.6], ["Under review", 1.2], ["Sent for approval", 1.0], ["Approved to disbursed", 2.3]], 3, "")}</div><p className="xs muted mt12">Measured from stage changes in each application’s activity log.</p></section>
        <section className="card pad"><h2>Document requests</h2>
          <div className="row mt16" style={{ gap: 3, height: 18, borderRadius: 99, overflow: "hidden" }} aria-hidden="true">{[[244, "var(--g500)"], [41, "var(--g300)"], [27, "#d98e04"], [56, "#d6453a"]].map(([v, c], i) => <span key={i} style={{ flex: v, background: c }} />)}</div>
          <div className="col mt12" style={{ gap: 6 }}>{[["Completed in time", 244, "var(--g500)"], ["Completed after reminder", 41, "var(--g300)"], ["Link expired", 27, "#d98e04"], ["Re-upload requested", 56, "#d6453a"]].map(([l, v, c]) => <div className="row sm" key={l}><span aria-hidden="true" style={{ width: 10, height: 10, borderRadius: 3, background: c }} /><span className="grow">{l}</span><b className="num">{n(v)}</b></div>)}</div>
          <p className="xs muted mt12">Top re-upload reasons: blurry image ({n(21)}), address doesn’t match ({n(14)}), document older than 3 months ({n(11)}).</p></section>
      </div>
      <section className="mt24"><p className="eyebrow">By loan agent</p>
        <div className="grid g3 mt8">{agents.map(([name, br, created, sent, ret, avg, ov]) => (
          <article className="card pad" key={name}><div className="row"><Avatar name={name} /><div><div className="b">{name}</div><div className="xs muted">{br}</div></div></div>
            <div className="col mt16" style={{ gap: 10 }}>{[["Applications created", created, 45], ["Sent for approval", sent, 45], ["Returned by credit", ret, 45]].map(([l, v, m]) => <div key={l}><div className="row between xs"><span className="muted">{l}</span><b className="num">{Math.round(v * k)}</b></div><div className="meter mt4"><i className={l.startsWith("Returned") ? "warn" : ""} style={{ width: `${(v / m) * 100}%` }} /></div></div>)}</div>
            <div className="row between mt16 xs" style={{ paddingTop: 12, borderTop: "1px solid var(--line)" }}><span><span className="muted">Avg to decision </span><b>{avg}</b></span><span><span className="muted">Overrides </span><b>{ov}</b></span></div></article>
        ))}</div>
        {!agents.length && <Empty icon="chart" title="No loan agents in this branch">Choose another branch.</Empty>}
      </section>
      {role === "supervisor" && <p className="xs muted mt12">Ops supervisors see the same reports as tenant admins.</p>}
    </>
  );
}

/* ── Products (loan types) and S-62 Edit loan product ── */
const short = (n) => (n >= 1e6 ? `S$${n / 1e6}M` : `S$${n / 1000}k`);
const logPos = (n) => ((Math.log10(n) - Math.log10(5000)) / (Math.log10(2000000) - Math.log10(5000))) * 100;

function Products() {
  const { products, go } = useApp();
  const bar = (label, from, to, text) => (
    <div><div className="row between xs"><span className="muted sb">{label}</span><span className="b num">{text}</span></div>
      <div className="meter mt4" aria-hidden="true"><i style={{ left: `${from}%`, width: `${Math.max(3, to - from)}%` }} /></div></div>
  );
  return (
    <>
      <PageHead title="Loan products" sub="Loan types with limits, the documents to request and the agents that run. Bars share one scale so products compare at a glance."
        actions={<Btn kind="primary" icon="plus" onClick={() => go("S-62", "new")}>New product</Btn>} />
      <div className="grid g2">
        {products.map((p) => (
          <article className="card pad lift" key={p.name}>
            <div className="row top between">
              <div><h2>{p.name} <span className="mono xs muted">{p.code}</span></h2><div className="mt4"><Chip tone={p.status === "Active" ? "ok" : "neutral"}>{p.status}</Chip></div></div>
              <div style={{ textAlign: "right" }}><div className="xs muted">from, per year</div><div style={{ fontSize: 24, fontWeight: 800, color: "var(--g700)" }}>{p.rate.split(" ")[0]}{p.rate.includes("flat") ? " flat" : ""}</div></div>
            </div>
            <div className="col gap16 mt16">
              {bar("Amount", logPos(p.min), logPos(p.max), `${short(p.min)} – ${short(p.max)}`)}
              {bar("Tenure", (p.minM / 420) * 100, (p.maxM / 420) * 100, `${p.minM} – ${p.maxM} months`)}
            </div>
            <div className="eyebrow mt16">Documents requested by default</div>
            <div className="row wrap gap6 mt8">{p.docs.map((x) => <span className="tag" key={x.name} title={x.req}>{x.name.replace(", front and back", "")}{x.req === "Optional" && <span className="muted"> · optional</span>}</span>)}</div>
            <div className="row between mt16" style={{ paddingTop: 14, borderTop: "1px solid var(--line)" }}>
              <div className="row gap6">
                {AGENTS.map(([ic, n], i) => p.agents[i] ? <span key={n} className="avatar" title={n} role="img" aria-label={n} style={{ width: 30, height: 30 }}><Icon name={ic} size={15} /></span> : null)}
                <span className="xs muted">TDSR warning {p.tdsr}%</span>
              </div>
              <Btn size="sm" icon="edit" onClick={() => go("S-62", p.name)}>Edit</Btn>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

function EditProduct() {
  const { products, setProducts, lan, go, toast } = useApp();
  const existing = products.find((p) => p.name === lan);
  const [v, setV] = useState(() => existing ? JSON.parse(JSON.stringify(existing)) : { name: "", code: "", status: "Draft", min: 10000, max: 100000, minM: 12, maxM: 60, minRate: 5.0, maxRate: 10.0, collateral: "None (unsecured)", agents: [1, 1, 0, 1], tdsr: 55, docs: [d("Loan application form", "Required", "1"), d("NRIC (national ID), front and back", "Required", "1–2")] });
  const [tried, setTried] = useState(false);
  const [add, setAdd] = useState("");
  const errs = { name: !v.name.trim() && "Enter a loan type name.", code: !v.code.trim() && "Enter a short code.", range: v.min >= v.max && "Maximum must be above minimum.", ten: v.minM > v.maxM && "Longest tenure must be at least the shortest.", rateRange: (v.minRate >= v.maxRate) && "Maximum rate must be above minimum rate." };
  const setDoc = (i, p) => setV({ ...v, docs: v.docs.map((x, j) => (j === i ? { ...x, ...p } : x)) });
  const move = (i, dir) => { const a = [...v.docs]; const j = i + dir; if (j < 0 || j >= a.length) return; [a[i], a[j]] = [a[j], a[i]]; setV({ ...v, docs: a }); };
  const save = () => {
    setTried(true);
    if (Object.values(errs).some(Boolean)) return;
    setProducts(existing ? products.map((p) => (p.name === existing.name ? v : p)) : [...products, v]);
    toast("Loan product saved. Changes apply to new requests only"); go("S-06");
  };
  const e = (k) => (tried ? errs[k] : undefined);
  const missing = ALL_DOC_TYPES.filter((x) => !v.docs.some((y) => y.name === x));
  return (
    <>
      <PageHead crumbs={[["Loan products", "S-06"], [existing ? existing.name : "New"]]} title={`${existing ? "Edit" : "New"} loan product${v.name ? " · " + v.name : ""}`} sub="The documents listed here are requested by default when a loan agent creates an application of this type."
        actions={<><Btn onClick={() => go("S-06")}>Cancel</Btn><Btn kind="primary" onClick={save}>Save product</Btn></>} />
      <div className="split">
        <div className="col gap16">
          <section className="card pad"><h2>Product details</h2>
            <div className="grid g3 mt12">
              <Field label="Loan type name" error={e("name")}><Input value={v.name} onChange={(name) => setV({ ...v, name })} /></Field>
              <Field label="Code" error={e("code")}><Input value={v.code} onChange={(code) => setV({ ...v, code: code.toUpperCase() })} className="mono" /></Field>
              <Field label="Status"><Select value={v.status} onChange={(status) => setV({ ...v, status })} options={["Active", "Draft", "Retired"]} /></Field>
              <Field label="Min amount (S$)" error={e("range")}><Input type="number" value={v.min} onChange={(x) => setV({ ...v, min: +x })} /></Field>
              <Field label="Max amount (S$)"><Input type="number" value={v.max} onChange={(x) => setV({ ...v, max: +x })} /></Field>
              <Field label="Min interest rate (% p.a.)" error={e("rateRange")} hint="Loan agents cannot propose a rate below this."><Input type="number" value={v.minRate} step="0.01" onChange={(x) => setV({ ...v, minRate: +x })} /></Field>
              <Field label="Max interest rate (% p.a.)" hint="Loan agents and credit approvers cannot exceed this."><Input type="number" value={v.maxRate} step="0.01" onChange={(x) => setV({ ...v, maxRate: +x })} /></Field>
              <Field label="Min tenure (months)" error={e("ten")}><Input type="number" value={v.minM} onChange={(x) => setV({ ...v, minM: +x })} /></Field>
              <Field label="Max tenure (months)"><Input type="number" value={v.maxM} onChange={(x) => setV({ ...v, maxM: +x })} /></Field>
              <Field label="Collateral"><Select value={v.collateral} onChange={(collateral) => setV({ ...v, collateral })} options={["None (unsecured)", "Residential property", "Vehicle"]} /></Field>
            </div>
            <div className="mt16"><Field label="TDSR warning (%)" hint="Per product. Default 55%."><Input type="number" value={v.tdsr} onChange={(x) => setV({ ...v, tdsr: +x })} style={{ maxWidth: 140 }} /></Field></div>
          </section>
          <section className="card pad">
            <div className="card-h"><div><h2>Documents to request</h2><p className="xs muted">Set the order the customer sees with the arrows.</p></div>
              <div className="row"><select className="input" style={{ width: 230 }} aria-label="Document type to add" value={add} onChange={(e) => setAdd(e.target.value)}><option value="">Add a document type…</option>{missing.map((m) => <option key={m}>{m}</option>)}</select><Btn disabled={!add} icon="plus" onClick={() => { setV({ ...v, docs: [...v.docs, d(add, "Optional", "1")] }); setAdd(""); }}>Add</Btn></div></div>
            <ol className="stack" style={{ listStyle: "none", padding: 0 }}>
              {v.docs.map((x, i) => (
                <li key={x.name} className="card pad-sm">
                  <div className="row wrap">
                    <span className="stepdot">{i + 1}</span>
                    <div className="grow" style={{ minWidth: 180 }}><div className="b sm">{x.name}</div>{x.note && <div className="xs muted">{x.note}</div>}</div>
                    <Seg label={`${x.name} requirement`} value={x.req} onChange={(req) => setDoc(i, { req })} options={["Required", "Optional"]} />
                    <select className="input" style={{ width: 90 }} aria-label={`${x.name} files expected`} value={x.files} onChange={(ev) => setDoc(i, { files: ev.target.value })}>{["1", "1–2", "1–3", "2", "3"].map((o) => <option key={o}>{o}</option>)}</select>
                    <select className="input" style={{ width: 160 }} aria-label={`${x.name} who uploads`} value={x.who} onChange={(ev) => setDoc(i, { who: ev.target.value })}>{["Customer or agent", "Customer only", "Agent only"].map((o) => <option key={o}>{o}</option>)}</select>
                    <button type="button" className="iconbtn" aria-label={`Move ${x.name} up`} disabled={i === 0} onClick={() => move(i, -1)}><Icon name="up" size={15} /></button>
                    <button type="button" className="iconbtn" aria-label={`Move ${x.name} down`} disabled={i === v.docs.length - 1} onClick={() => move(i, 1)}><Icon name="down" size={15} /></button>
                    <button type="button" className="iconbtn" aria-label={`Remove ${x.name}`} onClick={() => setV({ ...v, docs: v.docs.filter((_, j) => j !== i) })}><Icon name="trash" size={15} /></button>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>
        <aside className="col gap16 sticky">
          <section className="card pad"><h2>AI agents on this product</h2><div className="col mt12">{AGENTS.map(([, n], i) => <ToggleRow key={n} label={n} on={!!v.agents[i]} onChange={(on) => setV({ ...v, agents: v.agents.map((a, j) => (j === i ? +on : a)) })} />)}</div></section>
          <section className="card tint pad"><h2>Customer sees</h2>
            <ol className="sm sub mt8" style={{ paddingLeft: 18, margin: "8px 0 0" }}>{v.docs.filter((x) => x.who !== "Agent only").map((x) => <li key={x.name}>{x.name} {x.req === "Optional" && <span className="muted">(optional)</span>}</li>)}</ol>
            <p className="xs muted mt12">Agents can add or untick documents on each request. Changes here apply to new requests only.</p></section>
        </aside>
      </div>
    </>
  );
}

const TEMPLATES = {
  "Staff invite": ["You’re invited to {{tenant_name}} on CredOps", "Hi {{agent_name}},\n\nSet your password using the secure link in this email. It works once and expires in 72 hours.\n\n{{tenant_name}}"],
  "Password reset code": ["Your CredOps reset code", "Your 6-digit code is {{code}}. It is valid for 10 minutes. If you did not ask for it, ignore this email.\n\n{{tenant_name}}"],
  "Document request": ["Documents needed for your loan application {{loan_number}}", "Dear {{customer_name}},\n\nThank you for applying. To continue, please upload the documents listed in this email using your secure link. The link expires on {{link_expiry}}.\n\n{{agent_note}}\n\n{{tenant_name}} will never ask for your password or code by phone or email."],
  Reminder: ["Reminder: your upload link expires soon", "Dear {{customer_name}},\n\nYour secure link for {{loan_number}} expires on {{link_expiry}}. Some required documents are still missing.\n\n{{tenant_name}}"],
  "Sign-in code": ["Your sign-in code", "Your 6-digit code is {{code}}. It is valid for 10 minutes.\n\n{{tenant_name}}"],
  "Re-upload request": ["Please upload a new {{document_name}} for {{loan_number}}", "Dear {{customer_name}},\n\n{{agent_note}}\n\nPlease sign in with your secure link and upload a new copy. Your earlier file stays on record.\n\n{{tenant_name}}"],
  "Documents received": ["We received your documents for {{loan_number}}", "Dear {{customer_name}},\n\nThank you. Your loan officer {{agent_name}} will review them.\n\n{{tenant_name}}"],
  "Sent for review": ["Your application {{loan_number}} is under credit review", "Dear {{customer_name}},\n\nYour application has been sent for credit review. We will contact you if we need anything else.\n\n{{tenant_name}}"],
  "Credit decision": ["An update on your application {{loan_number}}", "Dear {{customer_name}},\n\nA decision has been made on your application. {{agent_name}} will be in touch.\n\n{{tenant_name}}"],
  "Withdrawn or cancelled": ["Your application {{loan_number}} has been closed", "Dear {{customer_name}},\n\nYour application is now closed. If this is a mistake, contact {{agent_name}} within 30 days.\n\n{{tenant_name}}"],
  "Visit assigned": ["Visit assigned: {{loan_number}}", "Hi {{agent_name}},\n\nA property visit for {{loan_number}} ({{customer_name}}) is assigned to you. Property: {{application_address}}. Due: {{due_date}}.\n\n{{supervisor_name}}"],
  "Geo Verification: re-upload request": ["Action needed: re-upload property images for {{loan_number}}", "Hi {{agent_name}},\n\nThe property images you uploaded for loan {{loan_number}} ({{customer_name}}) on {{upload_date}} were captured {{distance}} from the address on the loan application:\n\n{{application_address}}\n\nPlease revisit the property, capture new images with location turned on in the field app, and upload them again in CredOps.\n\nThank you,\n{{supervisor_name}}\n{{tenant_name}}"],
};
const SAMPLE = { agent_name: "Farid", loan_number: "LA-2026-00377", customer_name: "Ahmad Faizal bin Yusof", upload_date: "18 Nov 2026", distance: "about 2.4 km", application_address: "Blk 456 Jurong West Street 41, #08-210, Singapore 640456", supervisor_name: "Mei Ling Wong", tenant_name: "Merlion Finance Pte Ltd", code: "481027", link_expiry: "27 Nov 2026, 10:40", agent_note: "Note from your loan officer.", document_name: "utility bill", due_date: "25 Nov 2026" };
const fill = (s) => s.replace(/\{\{(\w+)\}\}/g, (m, k) => SAMPLE[k] ?? m);


/* ───────────────────────── v1.1 LOAN AGENT FLOW ───────────────────────── */

const nextLan = (apps) => "LA-2026-" + String(Math.max(...apps.map((a) => +a.lan.slice(-5))) + 1).padStart(5, "0");
const expiryLabel = (hours) => {
  const t = new Date(2026, 10, 25, 10, 40 + hours * 60);
  return t.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) + ", " + t.toTimeString().slice(0, 5);
};
const docsGot = (a) => (a.items ? a.items.filter((x) => ["Received", "Extracted", "Processing"].includes(x.status)).length : a.docs[0]);
const docsTotal = (a) => (a.items ? a.items.length : a.docs[1]);

function DonutChart({ segments, total, size = 148 }) {
  const cx = size / 2, cy = size / 2;
  const r = size * 0.4;
  const sw = size * 0.155;
  const c = 2 * Math.PI * r;
  let cum = 0;
  const paths = segments.map((seg) => {
    const pct = seg.value / (total || 1);
    const dash = Math.max(0, pct * c - 1.5);
    const offset = -(cum * c);
    cum += pct;
    return { ...seg, dash, offset };
  });
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ flexShrink: 0 }} aria-hidden="true">
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="var(--n200)" strokeWidth={sw} />
      {paths.map((p, i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill="none"
          stroke={p.color} strokeWidth={sw}
          strokeDasharray={`${p.dash} ${c}`}
          strokeDashoffset={p.offset}
          transform={`rotate(-90 ${cx} ${cy})`}
          strokeLinecap="butt"
        />
      ))}
      <text x={cx} y={cy + 1} textAnchor="middle" dominantBaseline="central"
        style={{ fontSize: size * 0.165, fontWeight: 800, fill: "var(--ink)", fontFamily: "inherit" }}>
        {total}
      </text>
    </svg>
  );
}

function LoanHome() {
  const { go, apps, role } = useApp();
  const [dateRange, setDateRange] = useState("This month");

  const myName = ROLES[role]?.user;
  const firstName = myName ? myName.split(" ")[0] : "there";
  const myApps = apps.filter((a) => a.agent === myName);

  const ACTIVE_STAGES = ["Draft", "Documents pending", "Under review", "Sent for approval", "Offer sent"];
  const totalApps = myApps.length;
  const activeApps = myApps.filter((a) => ACTIVE_STAGES.includes(a.stage)).length;
  const approvedCount = myApps.filter((a) => a.stage === "Approved").length;
  const closedCount = myApps.filter((a) => ["Rejected", "Withdrawn", "Cancelled", "Expired"].includes(a.stage)).length;

  const lifecycleStages = [
    { label: "Draft", stage: "Draft", color: "var(--g200)" },
    { label: "Docs pending", stage: "Documents pending", color: "var(--g300)" },
    { label: "Under review", stage: "Under review", color: "var(--g500)" },
    { label: "Sent for approval", stage: "Sent for approval", color: "var(--g700)" },
    { label: "Offer stage", stage: "Offer sent", color: "var(--g900)" },
  ].map((s) => ({ ...s, count: myApps.filter((a) => a.stage === s.stage).length }));
  const totalLifecycle = lifecycleStages.reduce((s, x) => s + x.count, 0);

  const aiAgents = [
    { icon: "scan", name: "Document Processor", total: 96, desc: "Files extracted across my applications",
      items: [{ label: "Completed", value: 82, color: "var(--g600)" }, { label: "Processing", value: 10, color: "var(--amber-solid)" }, { label: "Failed", value: 4, color: "var(--red-solid)" }] },
    { icon: "filecheck", name: "Document Validation", total: 32, desc: "Validation checks run on my documents",
      items: [{ label: "Passed", value: 26, color: "var(--g600)" }, { label: "Pending", value: 4, color: "var(--amber-solid)" }, { label: "Failed", value: 2, color: "var(--red-solid)" }] },
    { icon: "face", name: "Photo Comparison", total: 28, desc: "Face match checks for my applications",
      items: [{ label: "Passed", value: 24, color: "var(--g600)" }, { label: "Pending", value: 3, color: "var(--amber-solid)" }, { label: "Failed", value: 1, color: "var(--red-solid)" }] },
    { icon: "pin", name: "Geo Verification", total: 16, desc: "Property location verifications for my cases",
      items: [{ label: "Passed", value: 12, color: "var(--g600)" }, { label: "Pending", value: 3, color: "var(--amber-solid)" }, { label: "Failed", value: 1, color: "var(--red-solid)" }] },
  ];

  const productDefs = [
    { label: "Home loan", color: "var(--g700)" },
    { label: "Personal loan", color: "var(--g400)" },
    { label: "Vehicle loan", color: "var(--g200)" },
  ].map((p) => ({ ...p, value: myApps.filter((a) => a.product === p.label).length }));
  const totalProducts = productDefs.reduce((s, p) => s + p.value, 0) || 1;

  return (
    <>
      <PageHead
        title={`Good morning, ${firstName}`}
        sub="Monitor your loan portfolio and automated processing."
        actions={
          <div className="row" style={{ gap: 10, flexWrap: "wrap" }}>
            <Seg label="Date range" value={dateRange} onChange={setDateRange}
              options={["This week", "This month", "This quarter", "Custom"].map((v) => ({ value: v, label: v }))} />
            <Btn kind="primary" icon="plus" onClick={() => go("S-45")}>New application</Btn>
          </div>
        }
      />

      {/* Row 1 — Personal Portfolio KPI Cards */}
      <div className="grid g4" style={{ marginBottom: 16 }}>
        {[
          { icon: "folder", label: "Total applications", value: totalApps, sub: "My assigned applications" },
          { icon: "list", label: "Active applications", value: activeApps, sub: "Currently in progress" },
          { icon: "checkCircle", label: "Approved", value: approvedCount, sub: "Credit decision recorded", accent: "var(--g700)", chipTone: "ok" },
          { icon: "ban", label: "Closed / Rejected", value: String(closedCount).padStart(2, "0"), sub: "No longer active", accent: "var(--red)", chipTone: "bad" },
        ].map(({ icon, label, value, sub, accent, chipTone }) => (
          <div key={label} className="card" style={{ padding: "16px 20px" }}>
            <div className="row between" style={{ alignItems: "flex-start", marginBottom: 10 }}>
              <p className="eyebrow" style={{ lineHeight: 1.3 }}>{label}</p>
              <span className={`chip ${chipTone || "neutral"}`} style={{ width: 26, height: 26, padding: 0, justifyContent: "center", flexShrink: 0 }}>
                <Icon name={icon} size={12} />
              </span>
            </div>
            <div className="num" style={{ fontSize: 34, fontWeight: 800, letterSpacing: "-.04em", lineHeight: 1, color: accent || "var(--ink)" }}>{value}</div>
            <p className="xs sub mt4">{sub}</p>
          </div>
        ))}
      </div>

      {/* Row 2 — Application Lifecycle + Loan Product Distribution (side by side) */}
      <div style={{ display: "grid", gridTemplateColumns: "1.35fr 1fr", gap: 16, marginBottom: 16 }}>
        <section className="card pad">
          <div className="row between" style={{ marginBottom: 16 }}>
            <div>
              <h2>Application Lifecycle</h2>
              <p className="xs sub mt4">{totalLifecycle} of my applications in the pipeline</p>
            </div>
            <Btn kind="ghost" size="sm" onClick={() => go("S-14")}>View all<Icon name="arrow" size={13} /></Btn>
          </div>
          <div style={{ display: "flex", gap: 3, height: 12, borderRadius: 99, overflow: "hidden", marginBottom: 14 }} role="img" aria-label="My application lifecycle distribution">
            {lifecycleStages.map(({ label, count, color }) => (
              <button key={label}
                style={{ flex: Math.max(count, 0.3), height: "100%", background: color, border: 0, cursor: "pointer", padding: 0 }}
                onClick={() => go("S-14")}
                title={`${label}: ${count} application${count === 1 ? "" : "s"}`}
              />
            ))}
          </div>
          <div style={{ display: "flex", gap: 3 }}>
            {lifecycleStages.map(({ label, count, color }) => (
              <div key={label} style={{ flex: Math.max(count, 0.3), minWidth: 0, paddingRight: 2 }}>
                <div style={{ width: 8, height: 8, borderRadius: 2, background: color, marginBottom: 4 }} />
                <div className="xs" style={{ fontWeight: 600, color: "var(--ink2)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{label}</div>
                <div className="xs num" style={{ color: "var(--ink3)", fontWeight: 700 }}>{count}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="card pad">
          <h2 style={{ marginBottom: 4 }}>Loan Product Distribution</h2>
          <p className="xs sub" style={{ marginBottom: 16 }}>My applications by product</p>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <DonutChart segments={productDefs} total={totalProducts} size={130} />
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
              {productDefs.map(({ label, value, color }) => (
                <div key={label} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                    <span style={{ width: 10, height: 10, borderRadius: 3, background: color, flexShrink: 0 }} />
                    <span className="sm">{label}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <span style={{ fontWeight: 700 }}>{value}</span>
                    <span className="xs sub">{Math.round(value / totalProducts * 100)}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Row 3 — AI Processing Overview */}
      <section>
        <div style={{ marginBottom: 12 }}>
          <h2>AI Processing Overview</h2>
          <p className="xs sub mt4">Automated verification across my assigned applications</p>
        </div>
        <div className="grid g2">
          {aiAgents.map(({ icon, name, total, desc, items }) => (
            <div key={name} className="card" style={{ padding: "16px 20px" }}>
              <div style={{ display: "flex", gap: 12, marginBottom: 14, alignItems: "flex-start" }}>
                <span style={{ width: 38, height: 38, borderRadius: 10, background: "var(--g50)", border: "1px solid var(--g200)", display: "grid", placeItems: "center", color: "var(--g700)", flexShrink: 0 }}>
                  <Icon name={icon} size={18} />
                </span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: 13, lineHeight: 1.3 }}>{name}</div>
                  <div className="xs sub mt4">{desc}</div>
                </div>
                <div className="num" style={{ fontSize: 24, fontWeight: 800, letterSpacing: "-.03em", lineHeight: 1, flexShrink: 0 }}>{total}</div>
              </div>
              <div style={{ display: "flex", height: 7, borderRadius: 99, overflow: "hidden", marginBottom: 10, gap: 2 }}>
                {items.map(({ label, value, color }) => (
                  <div key={label} style={{ flex: value, background: color }} aria-hidden="true" />
                ))}
              </div>
              <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                {items.map(({ label, value, color }) => (
                  <div key={label} style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    <span style={{ width: 8, height: 8, borderRadius: 2, background: color, flexShrink: 0 }} aria-hidden="true" />
                    <span className="xs" style={{ color: "var(--ink3)" }}>{label}</span>
                    <span className="xs num" style={{ fontWeight: 700 }}>{value}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
Object.assign(ICONS, { bolt: "M13 2 4 14h7l-1 8 9-12h-7z" });

function SealLegend() {
  return (
    <div className="row wrap xs muted gap16" aria-label="Assurance seal legend">
      <span className="sb">Assurance seal, clockwise: extraction, validation, face match</span>
      {[["var(--g600)", "Passed"], ["#d98e04", "Review or override"], ["#d6453a", "Failed"], ["var(--n300)", "Pending"]].map(([c, l]) => <span key={l} className="row gap4"><span aria-hidden="true" style={{ width: 14, height: 5, borderRadius: 3, background: c }} />{l}</span>)}
    </div>
  );
}
function ViewSwitch({ value }) {
  const { go } = useApp();
  return <Seg label="Layout" value={value} onChange={(v) => go(v)} options={[{ value: "S-14", label: "List", icon: "list" }, { value: "S-15", label: "Pipeline", icon: "columns" }]} />;
}

function Applications() {
  const { go, role, apps } = useApp();
  const [q, setQ] = useState("");
  const [stage, setStage] = useState("All");
  const [product, setProduct] = useState("All products");
  const [source, setSource] = useState("All sources");
  const rows = apps.filter((a) => (stage === "All" || a.stage === stage) && (product === "All products" || a.product === product) && (source === "All sources" || a.source === source) && (a.lan + a.name).toLowerCase().includes(q.toLowerCase()));
  const stageOpts = ["All", ...STAGES, ...OTHER_STAGES].map((value) => ({ value, count: value === "All" ? apps.length : apps.filter((a) => a.stage === value).length })).filter((o) => o.value === "All" || o.count > 0);
  return (
    <>
      <PageHead title="Loan applications" sub="Created in CredOps or received from your LOS. All keyed by loan application number."
        actions={<><ViewSwitch value="S-14" />{role === "agent" && <Btn kind="primary" icon="plus" onClick={() => go("S-45")}>New loan application</Btn>}</>} />
      <div className="row wrap gap6" style={{ marginBottom: 12 }}><Filters label="Stage" value={stage} onChange={setStage} options={stageOpts} /></div>
      <div className="row wrap">
        <input className="input" style={{ maxWidth: 300 }} aria-label="Search LAN or customer name" placeholder="Search LAN or customer name" value={q} onChange={(e) => setQ(e.target.value)} />
        <select className="input" style={{ width: 180 }} aria-label="Product" value={product} onChange={(e) => setProduct(e.target.value)}>{["All products", "Home loan", "Personal loan", "Vehicle loan"].map((o) => <option key={o}>{o}</option>)}</select>
        <select className="input" style={{ width: 180 }} aria-label="Source" value={source} onChange={(e) => setSource(e.target.value)}>{["All sources", "CredOps", "External LOS"].map((o) => <option key={o}>{o}</option>)}</select>
        <span className="sm muted" role="status">{rows.length} shown</span>
      </div>
      <div className="mt16" style={{ marginBottom: 12 }}><SealLegend /></div>
      <div className="stack">
        {rows.map((a) => (
          <button type="button" key={a.lan} className="rowcard" style={{ gridTemplateColumns: "44px minmax(0,1.5fr) minmax(0,1fr) minmax(0,1fr) minmax(0,.9fr) 18px" }} onClick={() => go("S-17", a.lan)}>
            <Seal checks={a.checks} />
            <span><span className="b" style={{ display: "block" }}>{a.name}</span><span className="xs muted"><span className="mono">{a.lan}</span> · {a.source}</span></span>
            <span><span className="b num" style={{ display: "block" }}>{money(a.amount)}</span><span className="xs muted">{a.product}</span></span>
            <span><Chip tone={STAGE_TONE[a.stage]}>{a.stage}</Chip><span className="xs muted" style={{ display: "block", marginTop: 4 }}>{a.note}</span></span>
            <span><span className="row between xs sb"><span>Documents</span><span className="num">{docsGot(a)}/{docsTotal(a)}</span></span><span style={{ display: "block", marginTop: 5 }}><Meter value={(docsGot(a) / Math.max(1, docsTotal(a))) * 100} label="Documents received" /></span><span className="xs muted" style={{ display: "block", marginTop: 5 }}>Updated {a.updated}</span></span>
            <Icon name="chevR" size={16} />
          </button>
        ))}
        {!rows.length && <Empty icon="search" title="No applications match">Clear a filter or search by the last digits of the LAN.</Empty>}
      </div>
    </>
  );
}

function Pipeline() {
  const { go, role, apps } = useApp();
  const extra = OTHER_STAGES.reduce((n, s) => n + apps.filter((a) => a.stage === s).length, 0);
  return (
    <>
      <PageHead title="Pipeline" sub={`Value and workload at each stage. ${extra} offer-sent, rejected, withdrawn, cancelled or expired applications stay in the list view.`}
        actions={<><ViewSwitch value="S-15" />{role === "agent" && <Btn kind="primary" icon="plus" onClick={() => go("S-45")}>New loan application</Btn>}</>} />
      <div style={{ marginBottom: 14 }}><SealLegend /></div>
      <div className="board" tabIndex={0} aria-label="Pipeline board">
        {STAGES.map((s, i) => {
          const cards = apps.filter((a) => a.stage === s);
          return (
            <section key={s} className="lane" aria-label={s}>
              <div style={{ height: 4, borderRadius: 9, background: ["var(--g200)", "var(--g300)", "var(--g400)", "var(--g500)", "var(--g600)", "var(--g900)"][i] }} />
              <div style={{ padding: "10px 4px" }}><div className="row between"><h3>{s}</h3><span className="tag num">{cards.length}</span></div><div className="xs muted num">{money(cards.reduce((t, a) => t + a.amount, 0))}</div></div>
              <div className="stack">
                {cards.map((a) => (
                  <button type="button" key={a.lan} className="card pad-sm lift" onClick={() => go("S-17", a.lan)}>
                    <span className="row between top"><span className="mono xs muted">{a.lan}</span><Seal checks={a.checks} size={30} /></span>
                    <span className="b" style={{ display: "block" }}>{a.name}</span>
                    <span className="sm sub" style={{ display: "block" }}>{a.product.replace(" loan", "")} · <b className="num">{money(a.amount)}</b></span>
                    <span className="xs muted" style={{ display: "block", marginTop: 8 }}>{a.req && s === "Documents pending" ? `${docsGot(a)} of ${docsTotal(a)} docs${a.req.expired ? " · link expired" : ""}` : a.note}{a.source === "External LOS" && " · External LOS"}</span>
                  </button>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}

/* ── S-45 Quick create ── */
const PAST_CUSTOMERS = [{ email: "tan.liting@mail.example", lan: "LA-2026-00311", name: "Tan Li Ting", product: "Personal loan", status: "Disbursed Mar 2026", open: false }];
function QuickCreate() {
  const { go, apps, addApp, products, toast } = useApp();
  const [v, setV] = useState({ name: "Tan Li Ting", nric: "", email: "tan.liting@mail.example", mobile: "+65 9345 7781", address: "Blk 318 Clementi Avenue 5, #11-204, Singapore 120318", type: "Personal loan", amount: 24000, tenure: 36, branch: "Tampines" });
  const [tried, setTried] = useState(false);
  const [ack, setAck] = useState(false);
  const p = products.find((x) => x.name === v.type) || products[0];
  const postal = (v.address.match(/\b(\d{6})\b/) || [])[1];
  const errs = {
    name: !v.name.trim() && "Enter the customer’s full name.",
    email: !/^\S+@\S+\.\S+$/.test(v.email) && "Enter a valid email.",
    mobile: !/^(\+65)?\s?[3689]\d{3}\s?\d{4}$/.test(v.mobile.trim()) && "Enter a Singapore mobile number: +65 then 8 digits.",
    address: !postal && "Include a 6-digit Singapore postal code.",
    amount: (v.amount < p.min || v.amount > p.max) && `Between ${money(p.min)} and ${money(p.max)} for a ${p.name.toLowerCase()}.`,
    nric: v.nric && !/^[STFGM]\d{7}[A-Z]$/i.test(v.nric) && "Format like S1234567A.",
  };
  const dups = [...PAST_CUSTOMERS.map((x) => ({ ...x })), ...apps.map((a) => ({ email: a.email, mobile: a.mobile, nric: a.nric, lan: a.lan, name: a.name, product: a.product, status: a.stage, open: !["Disbursed", "Rejected", "Withdrawn", "Cancelled", "Expired"].includes(a.stage) }))]
    .filter((x) => (x.email && x.email === v.email) || (v.mobile && x.mobile && x.mobile.replace(/\s/g, "") === v.mobile.replace(/\s/g, "")) || (v.nric && x.nric && x.nric.toUpperCase() === v.nric.toUpperCase()));
  const openDup = dups.filter((x) => x.open);
  const e = (k) => (tried ? errs[k] : undefined);
  const create = () => {
    setTried(true);
    if (Object.values(errs).some(Boolean)) return;
    if (openDup.length && !ack) return;
    const lan = nextLan(apps);
    addApp({ lan, name: v.name.trim(), product: v.type, amount: +v.amount, term: `${v.tenure || p.minM} months`, source: "CredOps", docs: [0, p.docs.length], stage: "Documents pending", checks: ["wait", "wait", "wait"], note: "Documents not requested yet", updated: "Just now", branch: v.branch, agent: "Aisha Tan", email: v.email, mobile: v.mobile, address: v.address, nric: v.nric.toUpperCase() });
    toast(`${lan} created`); go("S-46", lan);
  };
  return (
    <>
      <PageHead crumbs={[["Loan applications", "S-14"], ["New"]]} title="New loan application" sub="Enter what you have now. A loan application number is issued when you save. The rest can come from the customer’s documents."
        actions={<Btn onClick={() => go("S-16")}>Use full application form</Btn>} />
      <div className="split">
        <section className="card pad">
          <h2>Customer</h2>
          <div className="grid g2 mt12">
            <Field label="Full name (as on ID) *" error={e("name")}><Input value={v.name} onChange={(name) => setV({ ...v, name })} /></Field>
            <Field label="NRIC (optional)" error={e("nric")} hint="Helps spot duplicate applications."><Input value={v.nric} onChange={(nric) => setV({ ...v, nric })} placeholder="e.g. S1234567A" className="mono" /></Field>
            <Field label="Email *" error={e("email")} hint="The document request link is sent here."><Input type="email" value={v.email} onChange={(email) => setV({ ...v, email })} /></Field>
            <Field label="Mobile *" error={e("mobile")}><Input value={v.mobile} onChange={(mobile) => setV({ ...v, mobile })} /></Field>
          </div>
          <div className="mt16"><Field label="Address *" error={e("address")} hint={postal ? `Singapore postal code checked: ${postal} ✓` : undefined}><Area rows={2} value={v.address} onChange={(address) => setV({ ...v, address })} /></Field></div>
          <h2 className="mt24">Loan</h2>
          <div className="grid g3 mt12">
            <Field label="Loan type *" hint="From your loan products."><Select value={v.type} onChange={(type) => setV({ ...v, type })} options={products.filter((x) => x.status === "Active").map((x) => x.name)} /></Field>
            <Field label="Requested amount (S$) *" error={e("amount")} hint={`Product range ${money(p.min)} to ${money(p.max)}`}><Input type="number" value={v.amount} onChange={(amount) => setV({ ...v, amount: +amount })} /></Field>
            <Field label="Tenure (months, optional)"><Input type="number" value={v.tenure} onChange={(tenure) => setV({ ...v, tenure: +tenure })} /></Field>
            <Field label="Branch"><Select value={v.branch} onChange={(branch) => setV({ ...v, branch })} options={["Tampines", "Woodlands", "Jurong East", "HQ"]} /></Field>
            <Field label="Loan agent"><Input value="Aisha Tan" readOnly /></Field>
          </div>
          {dups.length > 0 && (
            <div className={`banner mt16 ${openDup.length ? "warn" : ""}`} role="status"><Icon name="alert" /><div className="grow">
              <b>Existing customer?</b> The same {dups[0].email === v.email ? "email" : "contact"} is on {dups.map((x, i) => <span key={x.lan}>{i > 0 && ", "}<button type="button" className="b" style={{ color: "var(--g700)" }} onClick={() => apps.some((a) => a.lan === x.lan) && go("S-17", x.lan)}>{x.lan}</button> ({x.name}, {x.product}, {x.status})</span>)}.
              {openDup.length ? <label className="row top gap6 mt8"><input type="checkbox" checked={ack} onChange={(e2) => setAck(e2.target.checked)} style={{ marginTop: 3 }} />There is an open application. I have checked and this is a different application.</label> : " There is no open application, so you can continue."}
            </div></div>
          )}
          <div className="row between mt24"><Btn onClick={() => go("S-14")}>Cancel</Btn><Btn kind="primary" disabled={openDup.length > 0 && !ack} onClick={create}>Create application</Btn></div>
        </section>
        <aside className="card tint pad sticky">
          <h2>What happens next</h2>
          <ol className="timeline mt16">{[["tag", "Loan number issued", `For example ${nextLan(apps)}. Stage: Documents pending.`], ["mail", "Request supporting documents", "The customer gets a secure link by email, valid 48 hours."], ["upload", "Customer uploads", "They verify their email with a code, set a password, accept the PDPA notice and upload each document."], ["scan", "AI agents run", "Data is extracted and you accept it into the application."]].map(([ic, t, s]) => <li key={t}><span className="node"><Icon name={ic} size={13} /></span><div className="sb">{t}</div><div className="xs sub">{s}</div></li>)}</ol>
          <div className="banner mt16">Need income, employment and collateral now? Use the <button type="button" className="b" style={{ color: "var(--g700)" }} onClick={() => go("S-16")}>full application form</button>.</div>
        </aside>
      </div>
    </>
  );
}

/* ── S-46 Application created ── */
function AppCreated() {
  const { go, lan, apps, products, openDialog } = useApp();
  const a = apps.find((x) => x.lan === lan && x.stage === "Documents pending" && !x.req) || [...apps].reverse().find((x) => x.stage === "Documents pending" && !x.req) || apps.find((x) => x.lan === "LA-2026-00426");
  const p = products.find((x) => x.name === a.product) || products[1];
  return (
    <>
      <PageHead crumbs={[["Loan applications", "S-14"], ["New"]]} title="Application created" />
      <section className="card pad" style={{ maxWidth: 760, margin: "0 auto", textAlign: "center", padding: 32 }}>
        <span className="avatar" style={{ width: 60, height: 60 }}><Icon name="check" size={28} stroke={2.6} /></span>
        <p className="eyebrow mt12">Loan application number</p>
        <div className="mono" style={{ fontSize: 40, fontWeight: 600, letterSpacing: "-.02em" }}>{a.lan}</div>
        <p className="sub">{a.name} · {a.product} · {money(a.amount)} · {a.term} · {a.branch}</p>
        <div className="row wrap mt16" style={{ justifyContent: "center" }}><Btn kind="primary" icon="mail" onClick={() => openDialog("S-47", { lan: a.lan })}>Request supporting documents</Btn><Btn onClick={() => go("S-17", a.lan)}>Open application</Btn></div>
        <div className="card mt24" style={{ textAlign: "left", padding: 18 }}>
          <div className="row between"><h2>Documents to request for a {a.product.toLowerCase()}</h2><span className="xs muted">From the loan product · <Go to="S-62">Change</Go></span></div>
          <ul className="stack mt12" style={{ listStyle: "none", padding: 0, gap: 4 }}>{p.docs.map((x) => <li key={x.name} className="row between" style={{ padding: "8px 0", borderBottom: "1px solid var(--line)" }}><span>{x.name}</span><Chip tone={x.req === "Required" ? "ok" : "neutral"}>{x.req}</Chip></li>)}</ul>
        </div>
        <p className="xs muted mt16">Stage: <Chip tone="live">Documents pending</Chip> · Nothing is sent until you click Request supporting documents. You can also upload documents yourself from the application page.</p>
      </section>
    </>
  );
}

/* ── S-47 Request supporting documents (dialog) ── */
function RequestDocsDialog({ onClose, lan }) {
  const { apps, products, patchApp, portalSettings, toast, go } = useApp();
  const a = apps.find((x) => x.lan === lan) || apps.find((x) => x.lan === "LA-2026-00426");
  const p = products.find((x) => x.name === a.product) || products[1];
  const [sel, setSel] = useState(() => Object.fromEntries(p.docs.map((x) => [x.name, true])));
  const [extra, setExtra] = useState([]);
  const [to, setTo] = useState(a.email);
  const [note, setNote] = useState(a.req?.note || "");
  const [pick, setPick] = useState("");
  const rows = [...p.docs, ...extra.map((n) => d(n, "Optional", "1"))].filter((x) => x.who !== "Agent only");
  const count = rows.filter((x) => sel[x.name]).length;
  const send = () => {
    const chosen = rows.filter((x) => sel[x.name]);
    const have = new Set((a.items || []).map((x) => x.name));
    const items = [...(a.items || []), ...chosen.filter((x) => !have.has(x.name)).map((x) => item(x.name, "", "—", "Customer yet to upload", { req: x.req === "Required", files: [0, parseInt(x.files.slice(-1), 10) || 1] }))];
    patchApp(a.lan, { items, docs: [docsGot({ items }), items.length], stage: ["Draft", "Documents pending"].includes(a.stage) ? "Documents pending" : a.stage, note: `${items.filter((x) => x.status === "Customer yet to upload").length} documents still missing`,
      req: { sentAt: stamp(), to, verified: a.req?.verified || null, expires: expiryLabel(portalSettings.linkHours), reminder: portalSettings.reminder ? "24 hours before expiry" : null, note },
      portal: a.portal || { status: "Invited", verified: "—", consent: "Not yet accepted", last: "—" } }, `Documents requested by Aisha Tan · ${chosen.length} documents`);
    toast(`Email sent to ${to}. Link valid ${portalSettings.linkHours} hours`); onClose();
  };
  return (
    <Overlay wide title="Request supporting documents" sub={`${a.lan} · ${a.name} · ${a.product}. Listed by default from the ${a.product.toLowerCase()} product (set by your admin on S-62). Untick or add any document for this customer.`} onClose={onClose}
      footer={<><Btn kind="ghost" onClick={() => { onClose(); go("S-58", a.lan); }}>Preview email</Btn><span className="grow" /><Btn onClick={onClose}>Cancel</Btn><Btn kind="primary" icon="send" disabled={!count || !to} onClick={send}>Send request</Btn></>}>
      <div className="stack" style={{ gap: 6 }}>
        {rows.map((x) => (
          <label key={x.name} className="card pad-sm row"><input type="checkbox" checked={!!sel[x.name]} onChange={(e) => setSel({ ...sel, [x.name]: e.target.checked })} /><span className="sb grow">{x.name}{parseInt(x.files.slice(-1), 10) > 1 && <span className="xs muted"> · up to {x.files.slice(-1)} files</span>}</span><Chip tone={x.req === "Required" ? "ok" : "neutral"}>{x.req}</Chip></label>
        ))}
      </div>
      <div className="row mt12"><select className="input" aria-label="Add another document type" value={pick} onChange={(e) => setPick(e.target.value)} style={{ maxWidth: 320 }}><option value="">+ Add another document type</option>{ALL_DOC_TYPES.filter((n) => !rows.some((x) => x.name === n)).map((n) => <option key={n}>{n}</option>)}</select><Btn disabled={!pick} onClick={() => { setExtra([...extra, pick]); setSel({ ...sel, [pick]: true }); setPick(""); }}>Add</Btn></div>
      <div className="grid g2 mt16"><Field label="Send to"><Input type="email" value={to} onChange={setTo} /></Field><Field label="Link expires" hint={`Set by your admin. A reminder goes ${portalSettings.reminder ? "24 hours before" : "never (reminders are off)"}.`}><Input value={`${expiryLabel(portalSettings.linkHours)} (${portalSettings.linkHours} hours)`} readOnly /></Field></div>
      <div className="mt16"><Field label="Note to customer (optional)"><Area rows={3} value={note} onChange={setNote} /></Field></div>
    </Overlay>
  );
}

/* ── S-49 Request re-upload (dialog) ── */
const REASONS = [["Address doesn't match other documents", "The address on your {doc} is different from your other documents. Please upload a recent {doc} dated within the last 3 months showing your current address."], ["Image is blurry", "Your {doc} is hard to read. Please upload a sharper copy with all four corners visible."], ["Document is older than 3 months", "Your {doc} is older than 3 months. Please upload a more recent one."], ["Wrong document", "This is not the {doc} we asked for. Please upload the right one."], ["Pages missing", "Some pages of your {doc} are missing. Please upload every page."], ["Password protected", "We could not open your {doc} because it is password protected. Please upload it again and enter the password when asked."], ["Other", ""]];
function ReuploadDialog({ onClose, lan, doc }) {
  const { apps, patchApp, toast } = useApp();
  const a = apps.find((x) => x.lan === lan) || apps[0];
  const docName = doc || (a.items || []).find((x) => x.name === "Utility bill")?.name || (a.items || []).find((x) => ["Extracted", "Received", "Could not read"].includes(x.status))?.name || "document";
  const [reason, setReason] = useState(REASONS[0][0]);
  const make = (r) => (REASONS.find((x) => x[0] === r)?.[1] || "").replace(/\{doc\}/g, docName.toLowerCase());
  const [msg, setMsg] = useState(make(REASONS[0][0]));
  return (
    <Overlay wide title="Request re-upload" sub={`${a.lan} · ${a.name} · ${docName}. The current file stays on record and is marked replaced when the new one arrives.`} onClose={onClose}
      footer={<><Btn onClick={onClose}>Cancel</Btn><Btn kind="primary" icon="send" disabled={!msg.trim()} onClick={() => {
        patchApp(a.lan, { items: (a.items || []).map((x) => (x.name === docName ? { ...x, status: "Re-upload requested", reason, message: msg, sub: `25 Nov · ${reason.toLowerCase()}`, due: expiryLabel(48).replace(/^\d+ \w+ \d+, /, "27 Nov, ") } : x)) }, `Re-upload requested for ${docName}: ${reason}`);
        toast(`Re-upload request emailed to ${a.name.split(" ")[0]}`); onClose();
      }}>Send request</Btn></>}>
      <div className="col gap16">
        <Field label="Reason"><Select value={reason} onChange={(r) => { setReason(r); setMsg(make(r)); }} options={REASONS.map((x) => x[0])} /></Field>
        <Field label="Message to customer"><Area rows={5} value={msg} onChange={setMsg} /></Field>
        <div className="banner"><Icon name="mail" />{a.name.split(" ")[0]} gets an email with a sign-in link (valid 48 hours) and sees “Re-upload requested” with this message in the portal.</div>
      </div>
    </Overlay>
  );
}

/* ── S-50 Assign property visit (dialog; loan agent and ops supervisor) ── */
function AssignVisitDialog({ onClose, lan }) {
  const { apps, users, visits, setVisits, patchApp, toast, role } = useApp();
  const [target, setTarget] = useState(lan || "LA-2026-00418");
  const a = apps.find((x) => x.lan === target) || apps[0];
  const collectors = users.filter((u) => u.r === "Collection agent" && u.s === "Active");
  const [type, setType] = useState("Pre-approval inspection");
  const [due, setDue] = useState("2026-11-25");
  const [who, setWho] = useState(collectors[0]?.n);
  const [note, setNote] = useState("Customer available after 6 pm on weekdays.");
  const open = (n) => visits.filter((x) => x.collector === n && x.status !== "Uploaded").length;
  const status = due < "2026-11-25" ? "Overdue" : due === "2026-11-25" ? "Due today" : "Scheduled";
  const label = due === "2026-11-25" ? "Today" : new Date(due).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  return (
    <Overlay title="Assign property visit" sub={`${a.lan} · ${a.name}. The collection agent sees this on My assigned visits and uploads geotagged photos for Geo Verification.`} onClose={onClose}
      footer={<><Btn onClick={onClose}>Cancel</Btn><Btn kind="primary" disabled={!who} onClick={() => {
        setVisits([{ lan: a.lan, customer: a.name, address: a.address, type, by: role === "supervisor" ? "Mei Ling Wong" : "Aisha Tan", due: label, status, collector: who, note }, ...visits.filter((x) => !(x.lan === a.lan && x.status !== "Uploaded"))]);
        patchApp(a.lan, { visit: { agent: who, due: label.toLowerCase() } }, `Visit assigned to ${who}`);
        toast(`Visit assigned. ${who} was emailed`); onClose();
      }}>Assign visit</Btn></>}>
      <div className="col gap16">
        {!lan && <Field label="Application"><Select value={target} onChange={setTarget} options={apps.map((x) => x.lan)} /></Field>}
        <Field label="Property address" hint="Comes from the application."><Input value={a.address} readOnly /></Field>
        <div className="grid g2"><Field label="Visit type"><Select value={type} onChange={setType} options={["Pre-approval inspection", "Collection visit", "Re-visit"]} /></Field><Field label="Due by"><Input type="date" value={due} onChange={setDue} /></Field></div>
        <Field label="Assign to">{collectors.length ? <select className="input" value={who} onChange={(e) => setWho(e.target.value)}>{collectors.map((c) => <option key={c.n} value={c.n}>{c.n} · {c.b} · {open(c.n)} open visits</option>)}</select> : <Input value="No active collection agents" readOnly />}</Field>
        <Field label="Note"><Area rows={3} value={note} onChange={setNote} /></Field>
      </div>
    </Overlay>
  );
}

/* ── S-51 Reassign loan agent (dialog) ── */
function ReassignDialog({ onClose, lan }) {
  const { apps, users, patchApp, toast } = useApp();
  const a = apps.find((x) => x.lan === lan) || apps[0];
  const agents = users.filter((u) => u.r === "Loan agent" && u.s === "Active" && u.n !== a.agent);
  const [to, setTo] = useState(agents[0]?.n);
  const [reason, setReason] = useState("");
  const [portal, setPortal] = useState(true);
  const [tried, setTried] = useState(false);
  return (
    <Overlay title="Reassign loan agent" sub={`${a.lan} · currently ${a.agent} (${a.branch}).`} onClose={onClose}
      footer={<><Btn onClick={onClose}>Cancel</Btn><Btn kind="primary" onClick={() => { setTried(true); if (!reason.trim() || !to) return; patchApp(a.lan, { agent: to }, `Reassigned from ${a.agent} to ${to}: ${reason}`); toast(`Reassigned to ${to}. Both agents were notified`); onClose(); }}>Reassign</Btn></>}>
      <div className="col gap16">
        <Field label="New loan agent"><select className="input" value={to} onChange={(e) => setTo(e.target.value)}>{agents.map((u) => <option key={u.n} value={u.n}>{u.n} · {u.b}</option>)}</select></Field>
        <Field label="Reason (required)" error={tried && !reason.trim() ? "Add a reason." : undefined}><Area rows={3} value={reason} onChange={setReason} /></Field>
        <label className="row gap6 sm"><input type="checkbox" checked={portal} onChange={(e) => setPortal(e.target.checked)} />Update the loan officer shown to the customer in the portal</label>
      </div>
    </Overlay>
  );
}

/* ── S-52 Withdraw or cancel (dialog) ── */
function WithdrawDialog({ onClose, lan }) {
  const { apps, patchApp, toast, portalSettings } = useApp();
  const a = apps.find((x) => x.lan === lan) || apps[0];
  const [kind, setKind] = useState("Withdrawn");
  const reasons = kind === "Withdrawn" ? ["Customer found another lender", "Customer no longer needs the loan", "Customer not responding", "Other"] : ["Not eligible", "Duplicate application", "Created by mistake", "Other"];
  const [reason, setReason] = useState(reasons[0]);
  const [note, setNote] = useState("");
  const [email, setEmail] = useState(portalSettings.emails.withdrawn);
  return (
    <Overlay wide title="Withdraw or cancel application" sub={`${a.lan} · ${a.name}.`} onClose={onClose}
      footer={<><Btn onClick={onClose}>Keep open</Btn><Btn kind="danger" onClick={() => { patchApp(a.lan, { stage: kind, note: `${kind} · ${reason}`, closed: { kind, reason, note, at: stamp() } }, `${kind}: ${reason}`); toast(`${a.lan} ${kind.toLowerCase()}${email ? ". Customer emailed" : ""}`); onClose(); }}>{kind === "Withdrawn" ? "Withdraw application" : "Cancel application"}</Btn></>}>
      <div className="grid g2">
        {[["Withdrawn", "Withdrawn by customer", "The customer no longer wants the loan."], ["Cancelled", "Cancelled by lender", "Not eligible, duplicate, or created by mistake."]].map(([k, t, s]) => (
          <button type="button" key={k} className="choice" aria-pressed={kind === k} onClick={() => { setKind(k); setReason(k === "Withdrawn" ? "Customer found another lender" : "Not eligible"); }}><div className="b">{t}</div><div className="xs muted">{s}</div></button>
        ))}
      </div>
      <div className="col gap16 mt16">
        <Field label="Reason"><Select value={reason} onChange={setReason} options={reasons} /></Field>
        <Field label="Note"><Area rows={2} value={note} onChange={setNote} /></Field>
        <label className="row gap6 sm"><input type="checkbox" checked={email} onChange={(e) => setEmail(e.target.checked)} />Email the customer that the application is closed</label>
        <div className="banner warn"><Icon name="alert" />Portal access and the document link stop working. AI agent runs stop. Documents are kept for the retention period your admin set. A loan agent can reopen it within 30 days.</div>
      </div>
    </Overlay>
  );
}

/* ── S-17 / S-48 Application detail ── */
function ApplicationDetail({ forceLan }) {
  const { go, lan: ctxLan, role, toast, apps, patchApp, openDialog, meta } = useApp();
  const lan = forceLan || ctxLan;
  const a = apps.find((x) => x.lan === lan) || apps[0];
  const [tab, setTab] = useState(meta?.tab || "Overview");
  const [activeStep, setActiveStep] = useState(0);
  const [modal, setModal] = useState(null);
  const [note, setNote] = useState("");
  const [approver, setApprover] = useState("Rajesh Kumar");
  const [reveal, setReveal] = useState(false);
  const rich = a.lan === "LA-2026-00418";
  const ext = a.source === "External LOS";
  const canAct = role === "agent";
  const closed = ["Withdrawn", "Cancelled", "Expired"].includes(a.stage);
  const items = a.items || ["Loan application form", "NRIC (national ID)", "Payslips", "Utility bill", "Property title deed", "Passport"].slice(0, a.docs[1]).map((n, i) => item(n, i < a.docs[0] ? "uploaded.pdf" : "", i < a.docs[0] ? (ext ? "External LOS" : "Customer") : "—", i < a.docs[0] ? "Extracted" : "Customer yet to upload"));
  const at = { Draft: 0, "Documents pending": 1, "Under review": 2, "Sent for approval": 3, Approved: 4, "Offer sent": 4, Disbursed: 6, Rejected: 3, Withdrawn: 1, Cancelled: 1, Expired: 1 }[a.stage];
  const missing = items.filter((x) => x.req && x.status === "Customer yet to upload").length;
  const nric =a.nric || "";
  const accept = (s) => patchApp(a.lan, { suggest: a.suggest.filter((x) => x.k !== s.k), ...(s.k === "nric" ? { nric: s.v } : {}), ...(s.k === "employer" ? { employer: s.v } : {}) }, `Accepted ${s.f} from ${s.src}`);
  const viewData = (it) => (rich ? go("S-19", a.lan) : toast("Extraction detail is available for LA-2026-00418 in this prototype"));
  return (
    <>
      <PageHead crumbs={[["Loan applications", "S-14"], [a.lan]]} title={a.name}
        actions={canAct && (closed
          ? <Btn kind="primary" icon="undo" onClick={() => { patchApp(a.lan, { stage: "Documents pending", closed: null, note: "Reopened" }, "Reopened"); toast("Application reopened"); }}>Reopen application</Btn>
          : ["Draft", "Documents pending", "Under review"].includes(a.stage) ? <>
            <Menu label="More" items={[{ label: "Assign property visit", icon: "pin", onClick: () => openDialog("S-50", { lan: a.lan }) }, { label: "Reassign loan agent", icon: "swap", onClick: () => openDialog("S-51", { lan: a.lan }) }, { label: "Withdraw or cancel", icon: "ban", onClick: () => openDialog("S-52", { lan: a.lan }) }]} />
            <Btn icon="mail" onClick={() => openDialog("S-47", { lan: a.lan })}>Request documents</Btn>
            <Btn kind="primary" icon="send" disabled={a.stage !== "Under review"} title={a.stage !== "Under review" ? "Available once documents are in and the application is under review" : undefined} onClick={() => setModal("send")}>Send for approval</Btn></>
            : ["Approved", "Offer sent"].includes(a.stage) ? <Btn kind="primary" icon="filecheck" onClick={() => go("S-53", a.lan)}>Record offer and disbursement</Btn> : null)}>
        <div className="row wrap mt8"><span className="tag mono">{a.lan}</span><span className="sm sub">{a.product} · <b>{money(a.amount)}</b> · {a.term} · {a.branch} · Loan agent {a.agent}</span><Chip tone={STAGE_TONE[a.stage]}>{a.stage}</Chip><span className="tag"><Icon name={ext ? "plug" : "grid"} size={12} />{ext ? "External LOS" : "CredOps LOS"}</span></div>
      </PageHead>
      {ext && <div className="banner" style={{ marginBottom: 16 }}><Icon name="lock" /><div><b>Application data is read-only.</b> It comes from your LOS. Agent checks work as usual.</div></div>}
      {closed && <div className="banner warn" style={{ marginBottom: 16 }}><Icon name="ban" /><div><b>{a.stage}{a.closed ? ` · ${a.closed.reason}` : ""}.</b> Portal access and the document link are off and agent runs have stopped. It can be reopened within 30 days.</div></div>}
      {a.returned && a.stage === "Under review" && (
        <section className="banner bad" style={{ marginBottom: 16 }} aria-label="Returned by credit">
          <Icon name="undo" size={20} />
          <div className="grow"><div className="b">Returned by {a.returned.by} (credit approver) on {a.returned.at}</div><p className="sm">“{a.returned.note}”</p>
            <ol style={{ margin: "8px 0 0", paddingLeft: 20 }}>{a.returned.items.map((it) => (
              <li key={it.t} className="sm" style={{ padding: "3px 0" }}>{it.t} {it.to === "S-49" && (items.find((x) => x.name === "Utility bill")?.status === "Re-upload requested" ? <Chip tone="warn">Re-upload requested</Chip> : canAct && <button type="button" className="b" style={{ color: "var(--g700)" }} onClick={() => openDialog("S-49", { lan: a.lan, doc: "Utility bill" })}>Request re-upload</button>)} {it.to !== "S-49" && <button type="button" className="b" style={{ color: "var(--g700)" }} onClick={() => go(it.to, a.lan)}>Review</button>}</li>
            ))}</ol></div>
        </section>
      )}
      <section className="card pad-sm" style={{ marginBottom: 18 }}>
        <ol className="journey" aria-label="Application stage">{["Created", "Documents", "Review", "Credit decision", "Offer", "Disbursement"].map((s, i) => <li key={s} className={i < at ? "done" : i === at ? "now" : ""} aria-current={i === at ? "step" : undefined}>{s}</li>)}</ol>
      </section>
      <Tabs value={tab} onChange={setTab} options={["Overview", "AI Processing"]} />
      {tab === "Overview" && (
        <div className="split">
          <div className="col gap16">
            <section className="card pad">
              <div className="card-h"><h2>{a.req ? "Requested documents" : "Documents"}</h2>
                {canAct && <div className="row">{a.req && <Btn size="sm" icon="refresh" onClick={() => { patchApp(a.lan, { req: { ...a.req, expired: false, expires: expiryLabel(48), sentAt: stamp() } }, "Link resent"); toast("New link emailed. Valid 48 hours"); }}>Resend link</Btn>}<Btn size="sm" icon="plus" onClick={() => openDialog("S-47", { lan: a.lan })}>Add</Btn></div>}</div>
              {a.req && (
                <div className="sm sub" style={{ marginBottom: 12 }}>
                  <div className="row wrap gap16"><span>Sent {a.req.sentAt} to <b>{a.req.to}</b></span><span className="row gap4">{a.req.verified ? <><Icon name="check" size={13} />Email verified {a.req.verified}</> : <><Icon name="clock" size={13} />Email not verified yet</>}</span><span className={a.req.expired ? "b" : ""} style={{ color: a.req.expired ? "var(--red)" : undefined }}>{a.req.expired ? `Link expired ${a.req.expires}` : `Link expires ${a.req.expires}`}</span></div>
                  {a.req.reminder && !a.req.expired && <div className="xs muted mt4">Reminder {a.req.reminder} if still missing</div>}
                </div>
              )}
              <div className="row between xs sb"><span>{docsGot({ items })} of {items.length} received · {missing} required still missing</span></div>
              <div className="mt4" style={{ marginBottom: 12 }}><Meter value={(docsGot({ items }) / Math.max(1, items.length)) * 100} label="Documents received" /></div>
              <div className="stack" style={{ gap: 8 }}>
                {items.map((it, i) => (
                  <div key={it.name + i} className="card pad-sm row wrap top">
                    <DocThumb face={/NRIC|Passport|application/i.test(it.name)} />
                    <div className="grow" style={{ minWidth: 200 }}>
                      <div className="b sm">{it.name} {!it.req && <span className="xs muted">· optional</span>}</div>
                      {it.file && <div className="xs muted mono" style={{ overflowWrap: "anywhere" }}>{it.file}</div>}
                      <div className="xs muted">{it.status === "Customer yet to upload" ? (it.sub || (it.due ? `Due ${it.due}` : "Waiting for the customer")) : `${it.by === "—" ? "" : "By " + it.by}${it.received ? " · " + it.received : ""}`}{it.sub && it.status !== "Customer yet to upload" ? ` · ${it.sub}` : ""}</div>
                    </div>
                    <div className="row wrap gap6" style={{ justifyContent: "flex-end" }}>
                      <Chip tone={it.flag ? "warn" : docTone(it.status)} icon={DOC_STATUS_ICON[it.status]}>{it.flag || it.status}</Chip>
                      {["Extracted", "Received", "Processing"].includes(it.status) && !(it.status === "Processing") && <button type="button" className="xs b" style={{ color: "var(--g700)" }} onClick={() => viewData(it)}>View data</button>}
                      {canAct && ["Extracted", "Received"].includes(it.status) && <button type="button" className="xs b" style={{ color: "var(--g700)" }} onClick={() => openDialog("S-49", { lan: a.lan, doc: it.name })}>Re-upload</button>}
                      {canAct && it.status === "Could not read" && <button type="button" className="xs b" style={{ color: "var(--g700)" }} onClick={() => openDialog("S-49", { lan: a.lan, doc: it.name })}>Request re-upload</button>}
                      {canAct && it.status === "Customer yet to upload" && a.req && <button type="button" className="xs b" style={{ color: "var(--g700)" }} onClick={() => { patchApp(a.lan, {}, `Reminder sent for ${it.name}`); toast(`Reminder emailed for ${it.name}`); }}>Remind</button>}
                      {canAct && it.status === "Customer yet to upload" && !a.req && <label className="xs b" style={{ color: "var(--g700)", cursor: "pointer" }}>Upload<input type="file" aria-label={`Upload ${it.name}`} style={{ position: "absolute", opacity: 0, width: 1 }} onChange={(e) => { if (e.target.files[0]) { patchApp(a.lan, { items: items.map((x) => (x.name === it.name ? { ...x, status: "Processing", file: e.target.files[0].name, by: "Aisha Tan", received: stamp() } : x)) }, `Uploaded ${it.name}`); toast("Uploaded. Extraction started"); } }} /></label>}
                    </div>
                  </div>
                ))}
              </div>
            </section>
            {(a.supportDocs?.length > 0 || canAct) && (
              <section className="card pad">
                <div className="card-h">
                  <div><h2>Supporting documents</h2><p className="xs muted">Agent-uploaded documents sent for IDP processing. Distinct from customer KYC documents.</p></div>
                  {canAct && <label className="btn btn-secondary btn-sm row gap6" style={{ cursor: "pointer" }}><Icon name="upload" size={14} />Upload<input type="file" style={{ position: "absolute", opacity: 0, width: 1 }} onChange={(e) => { if (e.target.files[0]) { const newDoc = { name: e.target.files[0].name.replace(/\.[^.]+$/, "").replace(/_/g, " "), file: e.target.files[0].name, by: "Aisha Tan", uploaded: stamp(), status: "Processing", idpStatus: "processing", note: "Uploaded by agent. Extraction in progress." }; patchApp(a.lan, { supportDocs: [...(a.supportDocs || []), newDoc] }, `Supporting document uploaded: ${newDoc.name}`); toast("Uploaded. IDP extraction started"); } }} /></label>}
                </div>
                {(!a.supportDocs || a.supportDocs.length === 0) && <p className="sm muted mt8">No supporting documents uploaded yet. Upload additional documents to send them through the IDP workflow.</p>}
                {a.supportDocs?.map((sd, i) => (
                  <div key={i} className="card pad-sm row wrap top mt8">
                    <DocThumb face={false} />
                    <div className="grow" style={{ minWidth: 200 }}>
                      <div className="row gap8"><span className="b sm">{sd.name}</span><Chip tone="neutral" style={{ fontSize: 10 }}>Agent uploaded</Chip></div>
                      <div className="xs muted mono" style={{ overflowWrap: "anywhere" }}>{sd.file}</div>
                      <div className="xs muted">By {sd.by} · {sd.uploaded}</div>
                      {sd.note && <div className="xs muted">{sd.note}</div>}
                    </div>
                    <div className="row wrap gap6" style={{ justifyContent: "flex-end" }}>
                      <Chip tone={sd.idpStatus === "done" ? "ok" : sd.idpStatus === "processing" ? "warn" : "neutral"}>{sd.status}</Chip>
                      {sd.idpStatus === "done" && <button type="button" className="xs b" style={{ color: "var(--g700)" }} onClick={() => setActiveStep(0) || setTab("AI Processing")}>View extracted data</button>}
                    </div>
                  </div>
                ))}
              </section>
            )}
            {a.suggest?.length > 0 && (
              <section className="card pad">
                <div className="card-h"><div><h2>Suggested from documents</h2><p className="xs muted">The Intelligent Document Processor found these details. Accept them to fill the application instead of typing.</p></div>
                  {canAct && <Btn size="sm" onClick={() => { patchApp(a.lan, { suggest: a.suggest.filter((s) => s.same || s.c < 85), nric: a.suggest.find((s) => s.k === "nric")?.v || a.nric }, "Accepted suggested data"); toast("Suggested data accepted"); }}>Accept all</Btn>}</div>
                <div className="stack" style={{ gap: 6 }}>
                  {a.suggest.map((s) => (
                    <div key={s.k} className="row wrap card pad-sm">
                      <div style={{ width: 150 }}><div className="eyebrow">{s.f}</div></div><div className="grow mono sb sm" style={{ minWidth: 180 }}>{s.v}{s.same && <div className="xs muted" style={{ fontFamily: "var(--font)" }}>Same as entered</div>}</div>
                      <span className="xs muted">{s.src}</span><Chip tone={s.c < 85 ? "warn" : "ok"}>{s.c}%</Chip>
                      {s.same ? <span className="xs muted">Matches</span> : s.c < 85 ? <Btn size="sm" onClick={() => go("S-19", "LA-2026-00418")}>Review</Btn> : canAct ? <Btn size="sm" kind="ghost" onClick={() => accept(s)}>Accept</Btn> : null}
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
          <div className="col gap16">
            <section className="card pad">
              <div className="card-h"><div className="row"><Avatar name={a.name} size={46} /><div><h2>{a.name}</h2><p className="xs muted">Applicant</p></div></div></div>
              <dl className="kv mt12">
                <div><dt>NRIC</dt><dd className="mono sb">{nric ? <>{reveal ? nric : maskId(nric)} <button type="button" className="xs b" style={{ color: "var(--g700)", fontFamily: "var(--font)" }} onClick={() => setReveal(!reveal)}>{reveal ? "Hide" : "Reveal"}</button></> : <span className="muted" style={{ fontFamily: "var(--font)" }}>Not entered</span>}</dd></div>
                {[["Mobile", a.mobile], ["Email", a.email], ["Address", a.address], ["Employer", a.employer || "From documents"], ["Branch", a.branch]].map(([k, x]) => <div key={k}><dt>{k}</dt><dd style={{ overflowWrap: "anywhere" }}>{x}</dd></div>)}
              </dl>
            </section>
            <section className="card pad">
              <div className="card-h"><h2>Loan and collateral</h2></div>
              <dl className="kv mt12">
                {[["Product", a.product], ["Amount", money(a.amount)], ["Tenure", a.term], ["Source", a.source], ["Loan agent", a.agent], ...(a.decision ? [["Decision", `${a.decision.type} · ${money(a.decision.amount)} · ${a.decision.months} months`]] : []), ...(a.proposedRate ? [["Proposed rate", `${a.proposedRate}% p.a.`]] : [])].map(([k, x]) => <div key={k}><dt>{k}</dt><dd>{x}</dd></div>)}
              </dl>
            </section>
            {a.portal && (
              <section className="card tint pad">
                <div className="row between"><h2>Customer portal access</h2><Chip tone={a.portal.status === "Active" ? "ok" : "neutral"}>{a.portal.status}</Chip></div>
                <dl className="col mt12" style={{ margin: "12px 0 0", gap: 6 }}>{[["Email verified", a.portal.verified], ["PDPA consent", a.portal.consent], ["Last sign-in", a.portal.last]].map(([k, x]) => <div key={k} className="row between gap16"><dt className="sm muted">{k}</dt><dd className="sm sb" style={{ margin: 0 }}>{x}</dd></div>)}</dl>
                <p className="xs muted mt8">The customer signs in with the LAN and the password they set. CredOps never emails a password.</p>
                {canAct && <div className="row wrap mt12"><Btn size="sm" icon="key" onClick={() => setModal("reset")}>Send password reset link</Btn><Btn size="sm" kind={a.portal.status === "Active" ? "danger" : "secondary"} onClick={() => { patchApp(a.lan, { portal: { ...a.portal, status: a.portal.status === "Active" ? "Off" : "Active" } }, `Portal access turned ${a.portal.status === "Active" ? "off" : "on"}`); toast(`Portal access turned ${a.portal.status === "Active" ? "off" : "on"}`); }}>{a.portal.status === "Active" ? "Turn off access" : "Turn on access"}</Btn></div>}
              </section>
            )}
            <section className="card pad"><h2>Activity</h2><ul className="timeline mt12">{(a.log || [["folder", "Application received", a.updated], ["clock", a.note, a.updated]]).map(([ic, t, w], i) => <li key={t + i}><span className="node"><Icon name={ic} size={13} /></span><div className="sb sm">{t}</div><div className="xs muted">{w}</div></li>)}</ul></section>
          </div>
        </div>
      )}
      {tab === "AI Processing" && (() => {
        const stepDefs = [
          {
            id: "doc-proc", icon: "scan", title: "Document Processor",
            status: a.checks[0] === "wait" ? "pending" : a.checks[0] === "bad" ? "review" : "done",
          },
          {
            id: "doc-valid", icon: "compare", title: "Document Validation",
            status: a.checks[1] === "wait" ? "pending" : a.checks[1] === "bad" ? "failed" : a.checks[1] === "warn" ? "review" : "done",
          },
          {
            id: "photo-comp", icon: "face", title: "Photo Comparison",
            status: a.checks[2] === "wait" ? "pending" : a.checks[2] === "bad" ? "failed" : a.checks[2] === "warn" ? "review" : "done",
          },
          {
            id: "geo-ver", icon: "pin", title: "Geo Verification",
            status: a.visit ? "done" : "pending",
          },
          {
            id: "result", icon: "filecheck", title: "Result and Status",
            status: a.stage === "Approved" || a.stage === "Disbursed" ? "done" : a.stage === "Rejected" ? "failed" : a.returned ? "review" : "pending",
          },
        ];
        const statusMeta = {
          done: { tone: "ok", label: "Completed" },
          failed: { tone: "bad", label: "Failed" },
          review: { tone: "warn", label: "Needs review" },
          pending: { tone: "neutral", label: "Pending" },
        };
        const stepIcons = {
          done: { name: "check", color: "var(--g600)", bg: "var(--g100)", border: "var(--g300)" },
          failed: { name: "x", color: "var(--red)", bg: "var(--red-bg)", border: "var(--red-line)" },
          review: { name: "alert", color: "var(--amber)", bg: "var(--amber-bg)", border: "var(--amber-line)" },
          pending: { name: "clock", color: "var(--ink3)", bg: "#fff", border: "var(--line2)" },
        };
        return (
          <>
            {/* Stage selector tabs */}
            <div className="tabs" role="tablist" aria-label="Processing stage" style={{ marginBottom: 24 }}>
              {stepDefs.map((s, i) => {
                const si = stepIcons[s.status];
                return (
                  <button key={s.id} type="button" role="tab" aria-selected={activeStep === i}
                    onClick={() => setActiveStep(i)}
                    style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ width: 20, height: 20, borderRadius: "50%", display: "grid", placeItems: "center", background: si.bg, border: `1.5px solid ${si.border}`, color: si.color, flex: "none" }}>
                      <Icon name={si.name} size={11} stroke={2.5} />
                    </span>
                    {s.title}
                  </button>
                );
              })}
            </div>

            {/* Stage content */}
            {activeStep === 0 && (a.checks[0] === "wait"
              ? <div className="card pad"><div className="row gap12 mb16"><span className="avatar" style={{ width: 40, height: 40, borderRadius: 12 }}><Icon name="scan" /></span><div><h2>Document Processor</h2><p className="xs muted">Extracted data for {a.name}</p></div><Chip tone="neutral">Pending</Chip></div><div className="banner"><Icon name="scan" /><div>Waiting for documents to be uploaded before extraction can run.</div></div></div>
              : <Extraction embedded />
            )}
            {activeStep === 1 && <DvAssignPanel a={a} canAct={canAct} />}
            {activeStep === 2 && (a.checks[2] === "wait"
              ? <div className="card pad"><div className="row gap12 mb16"><span className="avatar" style={{ width: 40, height: 40, borderRadius: 12 }}><Icon name="face" /></span><div><h2>Photo Comparison</h2><p className="xs muted">Face match for {a.name}</p></div><Chip tone="neutral">Pending</Chip></div><div className="banner"><Icon name="face" /><div>Waiting for KYC photos to be uploaded before photo comparison can run.</div></div></div>
              : <PcDetail embedded />
            )}
            {activeStep === 3 && (
              <div className="col gap16">
                <div className={`banner${a.visit ? "" : " warn"}`}><Icon name="pin" size={20} /><div>{a.visit ? <><b>Visit assigned</b> to {a.visit.agent} · due {a.visit.due}. Pre-approval property inspection.</> : <><b>No field visit assigned yet.</b> Assign a visit to initiate geo verification.</>}</div></div>
                {a.visit && (
                  <section className="card pad">
                    <div className="card-h"><h2>Visit details</h2><Chip tone="ok">Assigned</Chip></div>
                    <dl className="kv mt12">
                      {[["Assigned to", a.visit.agent], ["Due date", a.visit.due]].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
                    </dl>
                    <p className="sm muted mt12">Results are reviewed by the ops supervisor and are not visible to loan agents.</p>
                  </section>
                )}
                {!a.visit && (
                  <div className="card pad" style={{ borderStyle: "dashed" }}>
                    <p className="sm sub">A property visit confirms the collateral address. The collector uploads geo-tagged photos during the visit, and the ops supervisor reviews them.</p>
                  </div>
                )}
                {canAct && <div><Btn icon="pin" onClick={() => openDialog("S-50", { lan: a.lan })}>{a.visit ? "Change visit" : "Assign visit"}</Btn></div>}
              </div>
            )}
            {activeStep === 4 && (
              <div className="col gap16">
                <section className="card pad">
                  <div className="card-h"><h2>Result and Status</h2><Chip tone={STAGE_TONE[a.stage]}>{a.stage}</Chip></div>
                  <dl className="kv mt12">
                    {[["Application", a.lan], ["Stage", a.stage], ...(a.decision ? [["Decision", `${a.decision.type} · ${money(a.decision.amount)} · ${a.decision.months} months`], ["Decided by", a.decision.by], ["Decided on", a.decision.at]] : []), ["Agent", a.agent], ["Updated", a.updated]].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
                  </dl>
                  {a.returned && (
                    <div className="banner bad mt12"><Icon name="undo" /><div><b>Returned by {a.returned.by} on {a.returned.at}.</b><br />{a.returned.note}</div></div>
                  )}
                  {a.stage === "Sent for approval" && <p className="sm muted mt12">Application is with the credit approver. Awaiting their decision.</p>}
                  {a.stage === "Approved" && <p className="sm muted mt12">Application approved. Record the offer and disbursement to proceed.</p>}
                  {a.stage === "Disbursed" && <p className="sm muted mt12">Loan has been disbursed to the customer.</p>}
                  {a.stage === "Rejected" && <p className="sm muted mt12">Application was rejected by the credit approver.</p>}
                  <div className="row wrap gap8 mt16">
                    {canAct && ["Under review", "Documents pending"].includes(a.stage) && <Btn kind="primary" icon="send" onClick={() => setModal("send")}>Send for approval</Btn>}
                    {canAct && ["Approved", "Offer sent"].includes(a.stage) && <Btn kind="primary" icon="filecheck" onClick={() => go("S-53", a.lan)}>Record offer and disbursement</Btn>}
                  </div>
                </section>
              </div>
            )}
          </>
        );
      })()}
      {modal === "send" && (
        <Overlay title="Send for approval" sub={`${a.lan} · ${a.name}`} onClose={() => setModal(null)}
          footer={<><Btn onClick={() => setModal(null)}>Keep working</Btn><Btn kind="primary" icon="send" onClick={() => { setModal(null); patchApp(a.lan, { stage: "Sent for approval", returned: null, note: "Waiting for credit decision" }, `Sent to ${approver}: ${note || "no note"}`); toast(`Sent to ${approver}`); }}>{open ? "Send with open issues" : "Send for approval"}</Btn></>}>
          <div className="col gap16">
            {open > 0 && <div className="banner warn"><Icon name="alert" /><div><b>{open} agent issue{open > 1 ? "s are" : " is"} still open.</b> You can send anyway. The approver will see {open > 1 ? "them" : "it"}.</div></div>}
            <Field label="Credit approver"><Select value={approver} onChange={setApprover} options={["Rajesh Kumar", "Grace Lee"]} /></Field>
            <Field label="Note to approver"><Area rows={4} value={note} onChange={setNote} placeholder="Context the approver should know" /></Field>
          </div>
        </Overlay>
      )}
      {modal === "reset" && (
        <Overlay title="Send a password reset link?" onClose={() => setModal(null)} footer={<><Btn onClick={() => setModal(null)}>Cancel</Btn><Btn kind="primary" onClick={() => { setModal(null); toast("Reset link emailed to the customer"); }}>Send link</Btn></>}>
          <p className="sub">The customer gets an email with a 6-digit code flow. Their current password keeps working until they change it.</p>
        </Overlay>
      )}
    </>
  );
}
function ApplicationDetail48() { return <ApplicationDetail forceLan="LA-2026-00427" />; }

/* ── S-53 Offer and disbursement ── */
function OfferDisbursement() {
  const { lan, apps, patchApp, go, toast } = useApp();
  const a = apps.find((x) => x.lan === lan && ["Approved", "Offer sent", "Disbursed"].includes(x.stage)) || apps.find((x) => x.lan === "LA-2026-00366");
  const o0 = a.offer || { file: `offer_${a.lan.replace("LA-2026-", "LA-2026-")}.pdf`, ref: "OL-88213", sent: "2026-11-20", valid: "2026-12-04", response: "Accepted", accepted: "2026-11-22" };
  const [o, setO] = useState(o0);
  const [dz, setDz] = useState(a.disb || { amount: a.decision?.amount || a.amount, date: "2026-11-25", ref: "FAST-20261125-0931", to: "DBS ••••4417 (customer)" });
  const done = a.stage === "Disbursed";
  const ok = o.response === "Accepted";
  const at = done ? 6 : 4;
  return (
    <>
      <PageHead crumbs={[["Loan applications", "S-14"], [a.lan]]} title={`${a.lan} · Offer and disbursement`} sub={`${a.name} · ${a.product} · ${a.decision ? `Approved ${money(a.decision.amount)} over ${a.decision.months} months by ${a.decision.by} on ${a.decision.at}` : money(a.amount)}`} actions={<Chip tone={done ? "ok" : "live"}>{done ? "Disbursed" : a.stage}</Chip>} />
      <section className="card pad-sm" style={{ marginBottom: 16 }}><ol className="journey">{["Created", "Documents", "Review", "Credit decision", "Offer", "Disbursement"].map((s, i) => <li key={s} className={i < at ? "done" : i === at ? "now" : ""}>{s}</li>)}</ol></section>
      <div className="banner" style={{ marginBottom: 16 }}><Icon name="filecheck" />Offer letters and payments are handled in your core banking system. Record the outcome here so the pipeline, customer status and reports stay complete.</div>
      <div className="grid g2" style={{ alignItems: "start" }}>
        <section className="card pad col gap16"><h2>Offer</h2>
          <div className="field"><span className="flabel">Offer letter</span><div className="card pad-sm row"><DocThumb /><span className="grow mono sm">{o.file}</span><label className="btn btn-secondary btn-sm">Replace<input type="file" aria-label="Replace offer letter" style={{ position: "absolute", opacity: 0, width: 1 }} onChange={(e) => e.target.files[0] && setO({ ...o, file: e.target.files[0].name })} /></label></div></div>
          <div className="grid g2">
            <Field label="Offer reference (core banking)"><Input value={o.ref} onChange={(ref) => setO({ ...o, ref })} className="mono" /></Field>
            <Field label="Offer sent on"><Input type="date" value={o.sent} onChange={(sent) => setO({ ...o, sent })} /></Field>
            <Field label="Offer valid until" error={o.valid < o.sent ? "Must be after the sent date." : undefined}><Input type="date" value={o.valid} onChange={(valid) => setO({ ...o, valid })} /></Field>
            <Field label="Customer response"><Select value={o.response} onChange={(response) => setO({ ...o, response })} options={["Awaiting response", "Accepted", "Declined"]} /></Field>
            {o.response !== "Awaiting response" && <Field label={o.response === "Accepted" ? "Accepted on" : "Declined on"}><Input type="date" value={o.accepted} onChange={(accepted) => setO({ ...o, accepted })} /></Field>}
          </div>
          <div><Btn disabled={done || o.valid < o.sent} onClick={() => { patchApp(a.lan, { offer: o, stage: "Offer sent", note: `Offer ${o.response.toLowerCase()}` }, `Offer recorded: ${o.response}`); toast("Offer saved"); }}>Save offer</Btn></div>
        </section>
        <section className="card pad col gap16"><h2>Disbursement</h2>
          <div className="grid g2">
            <Field label="Disbursed amount (S$)"><Input type="number" value={dz.amount} onChange={(amount) => setDz({ ...dz, amount: +amount })} readOnly={done} /></Field>
            <Field label="Disbursement date"><Input type="date" value={dz.date} onChange={(date) => setDz({ ...dz, date })} readOnly={done} /></Field>
            <Field label="Payment reference (core banking)"><Input value={dz.ref} onChange={(ref) => setDz({ ...dz, ref })} className="mono" readOnly={done} /></Field>
            <Field label="Paid to"><Input value={dz.to} onChange={(to) => setDz({ ...dz, to })} readOnly={done} /></Field>
          </div>
          <div className="row between wrap"><span className="xs muted">Marking as disbursed closes the application.{!ok && " Needs an accepted offer first."}</span>
            <Btn kind="primary" disabled={done || !ok} onClick={() => { patchApp(a.lan, { stage: "Disbursed", offer: o, disb: dz, note: `Disbursed ${dz.date}` }, `Disbursed ${money(dz.amount)}`); toast("Marked as disbursed. Application closed"); }}>{done ? "Disbursed" : "Mark as disbursed"}</Btn></div>
        </section>
      </div>
    </>
  );
}

/* ── S-54 Notifications ── */
function Notifications() {
  const { role, notifs, markRead, markAllRead, go } = useApp();
  const list = notifs[role] || [];
  const types = [...new Set(list.map((n) => n.type))];
  const [tab, setTab] = useState("All");
  const unread = list.filter((n) => n.unread).length;
  const shown = list.filter((n) => tab === "All" || (tab === "Unread" ? n.unread : n.type === tab));
  return (
    <>
      <PageHead title="Notifications" sub="Updates that need you. The bell shows how many are unread." actions={<Btn disabled={!unread} icon="check" onClick={markAllRead}>Mark all as read</Btn>} />
      <Tabs value={tab} onChange={setTab} options={["All", `Unread`, ...types]} />
      {["Today", "Earlier"].map((day) => {
        const rows = shown.filter((n) => n.day === day);
        if (!rows.length) return null;
        return (
          <section key={day} style={{ marginBottom: 20 }}><p className="eyebrow" style={{ marginBottom: 8 }}>{day}</p>
            <div className="stack" style={{ gap: 6 }}>{rows.map((n) => (
              <button type="button" key={n.id} className="rowcard" style={{ gridTemplateColumns: "40px 1fr auto 18px", background: n.unread ? "var(--g50)" : "#fff" }} onClick={() => { markRead(n.id); go(n.to, n.lan); }}>
                <span className={`chip ${n.tone}`} style={{ width: 36, height: 36, padding: 0, justifyContent: "center", borderRadius: 12 }}><Icon name={n.icon} size={16} /></span>
                <span><span className="b" style={{ display: "block" }}>{n.title}{n.unread && <span className="sr-only"> (unread)</span>}</span><span className="xs muted">{n.text}</span></span>
                <span className="xs muted num">{n.when}{n.unread && <span aria-hidden="true" style={{ display: "inline-block", width: 8, height: 8, borderRadius: "50%", background: "var(--g600)", marginLeft: 8 }} />}</span>
                <Icon name="chevR" size={15} />
              </button>
            ))}</div></section>
        );
      })}
      {!shown.length && <Empty icon="bell" title="You’re all caught up">Nothing here right now.</Empty>}
    </>
  );
}

/* ── S-58 Customer document request email (agent preview) ── */
function CustomerRequestEmail() {
  const { go, lan, apps, products } = useApp();
  const a = apps.find((x) => x.lan === lan && x.name) || apps.find((x) => x.lan === "LA-2026-00427");
  const p = products.find((x) => x.name === a.product) || products[1];
  const rows = (a.items && a.req ? a.items.filter((x) => x.who !== "agent").map((x) => x.name) : p.docs.filter((x) => x.who !== "Agent only").map((x) => x.name));
  return (
    <>
      <PageHead crumbs={[["Loan applications", "S-14"], ["Customer document request email"]]} title="Customer document request email" sub="Sent when you request supporting documents. Template: “Document request”. Branded with the lender’s logo." />
      <div style={{ background: "var(--n100)", padding: 28, borderRadius: 18 }}>
        <EmailFrame from="Merlion Finance <loans@merlionfinance.example>" to={a.email} subject={`Documents needed for your loan application ${a.lan}`} sub="Personal loans">
          <p>Dear {a.name},</p>
          <p>Thank you for applying for a <b>{a.product} of {money(a.amount)}</b>. Your loan application number is <b className="mono">{a.lan}</b>.</p>
          <p>To continue, please upload these documents:</p>
          <ul>{rows.map((r) => <li key={r}>{r}</li>)}</ul>
          {a.req?.note && <div className="card tint pad-sm sm">Note from Aisha Tan: “{a.req.note}”</div>}
          <button type="button" className="btn btn-primary mt16" onClick={() => go("S-59", a.lan, "customer")}>Upload my documents</button>
          <p className="xs muted mt16">This secure link expires on <b>{a.req?.expires || expiryLabel(48)}</b>. We will email a one-time code to confirm it’s you, then you’ll set a password for future sign-ins.</p>
          <p className="xs muted">Merlion Finance will never ask for your password or code by phone or email. Questions? Call Aisha Tan at +65 6123 4567.</p>
        </EmailFrame>
      </div>
    </>
  );
}


/* ───────────────────────── v1.1 CREDIT, FIELD AND CUSTOMER FLOWS ───────────────────────── */

function reviewFor(a) {
  if (REVIEWS[a.lan]) return REVIEWS[a.lan];
  const prod = SEED_PRODUCTS.find((p) => p.name === a.product) || SEED_PRODUCTS[1];
  const rate = parseFloat(prod.rate);
  const minRate = PRODUCT_RULES[a.product]?.minRate ?? rate - 2;
  const maxRate = PRODUCT_RULES[a.product]?.maxRate ?? rate + 2;
  const bad = a.checks.filter((c) => c === "bad").length;
  return { name: a.name, product: a.product, amount: a.amount, years: parseInt(a.term, 10) || 3, rate: a.proposedRate ?? rate, proposedRate: a.proposedRate ?? rate, minRate, maxRate, flat: /flat/.test(prod.rate || ""), income: Math.round(a.amount / 40) + 4000, employer: "From the application documents", asset: ["Collateral", a.product === "Home loan" ? "Residential property" : "None"], by: a.agent, wait: 2, checks: a.checks, flag: a.note,
    summary: bad ? "Some agent checks failed and are still open. Review them before you decide, or send the application back with items to fix." : "Agent checks finished. Review the evidence, then record your decision.",
    evidence: [["scan", "Document Processor", `${docsGot(a)} documents extracted`, "ok", "Done", "S-18"], ["compare", "Document Validation", "Jobs run on this application", a.checks[1], a.checks[1] === "bad" ? "Fail" : "Pass", "S-20"], ["face", "Photo Comparison", "KYC photos compared", a.checks[2], a.checks[2] === "bad" ? "Fail" : "Pass", "S-24"]], docs: ["Loan application form", "NRIC"] };
}

function ApprovalQueue() {
  const { go, apps } = useApp();
  const [sort, setSort] = useState("Longest waiting");
  const queue = apps.filter((a) => a.stage === "Sent for approval").map((a) => [a.lan, reviewFor(a)]).sort((x, y) => (sort === "Longest waiting" ? y[1].wait - x[1].wait : y[1].amount - x[1].amount));
  const withIssues = queue.filter(([, r]) => r.checks.some((c) => c !== "ok")).length;
  return (
    <>
      <PageHead title="Approval queue" sub={`Applications sent to you for a credit decision. This sample shows ${queue.length} of 9.`} actions={<Seg label="Sort by" value={sort} onChange={setSort} options={["Longest waiting", "Largest amount"]} />} />
      <Stats items={[{ label: "Waiting for decision", value: String(queue.length + 6) }, { label: "With agent issues", value: String(withIssues + 0), color: "var(--amber)", note: "Overrides or accepted gaps" }, { label: "Decided this week", value: "34", spark: [3, 8, 12, 19, 24, 29, 34] }]} />
      <div className="stack mt24">
        {queue.map(([lan, r], i) => (
          <article key={lan} className="rowcard" style={{ gridTemplateColumns: "34px minmax(0,1.4fr) minmax(0,.9fr) minmax(0,1fr) auto", padding: 18 }}>
            <span className="stepdot">{i + 1}</span>
            <div><div className="b lg">{r.name}</div><div className="xs muted"><span className="mono">{lan}</span> · {r.product} · from {r.by}</div></div>
            <div><div className="b num" style={{ fontSize: 18 }}>{money(r.amount)}</div><div className="xs muted">{r.years * 12} months</div></div>
            <div><div className="row between xs"><span className="muted">Waiting</span><b>{r.wait >= 24 ? "1 day" : r.wait + " h"}</b></div><div className="mt4"><Meter value={(r.wait / 24) * 100} tone={r.wait >= 24 ? "warn" : ""} label="Waiting time against one day" /></div></div>
            <Btn kind={i === 0 ? "primary" : "secondary"} onClick={() => go("S-27", lan)}>Review<Icon name="arrow" size={15} /></Btn>
          </article>
        ))}
        {!queue.length && <Empty icon="inbox" title="Queue is clear">Nothing is waiting for your decision.</Empty>}
      </div>
    </>
  );
}

function CreditReview() {
  const { go, lan, apps, openDialog } = useApp();
  const a = apps.find((x) => x.lan === lan && (x.stage === "Sent for approval" || x.decision)) || apps.find((x) => x.stage === "Sent for approval") || apps.find((x) => x.lan === "LA-2026-00402");
  const r = reviewFor(a);
  const emi = instalment(r.amount, r.rate, r.years, r.flat);
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState([]);
  const [preview, setPreview] = useState(null);
  const done = a.decision && (a.stage === "Approved" || a.stage === "Rejected" || a.stage === "Offer sent" || a.stage === "Disbursed");
  const back = a.stage === "Under review" && a.returned;
  return (
    <>
      <PageHead crumbs={[["Approval queue", "S-26"], [a.lan]]} title={r.name} sub={`${r.product} · ${money(r.amount)} over ${r.years} years · sent by ${r.by}`} actions={<Btn size="sm" kind="ghost" onClick={() => go("S-17", a.lan)}>Open full application</Btn>} />
      <div className="split">
        <div className="col gap16">
          <section className="card forest pad" style={{ padding: 24 }}>
            <div className="row"><Icon name="spark" /><p className="eyebrow">AI agent summary</p></div>
            <p className="lg mt12" style={{ lineHeight: 1.65, maxWidth: 680 }}>{r.summary}</p>
            <p className="xs muted mt12">Informs your decision. CredOps never approves or rejects on its own.</p>
          </section>
          <section className="card pad">
            <div className="card-h"><div className="row"><Seal checks={r.checks} /><h2>Evidence</h2></div></div>
            <ul className="timeline">
              {r.evidence.map(([ic, name, text, tone, label, to]) => (
                <li key={name}><span className={`node ${tone === "ok" ? "" : tone}`}><Icon name={ic} size={13} /></span>
                  <div className="row wrap top"><div className="grow" style={{ minWidth: 220 }}><div className="b">{name}</div><div className="sm sub">{text}</div></div><Chip tone={tone === "wait" ? "neutral" : tone}>{label}</Chip><Btn size="sm" icon="eye" onClick={() => go(to, a.lan)}>View</Btn></div></li>
              ))}
            </ul>
          </section>
          <section className="card pad">
            <div className="card-h"><h2>Key application data</h2></div>
            <div className="row wrap gap24">
              <Ring size={104} width={10} value={(emi / r.income) * 100} label="This instalment as a share of income">{Math.round((emi / r.income) * 100)}%</Ring>
              <dl className="kv grow" style={{ minWidth: 260, margin: 0 }}>{[["Monthly income", money(r.income)], ["Est. instalment", money(emi) + " / month"], ["Requested", `${money(r.amount)} · ${r.years * 12} months`], ["Rate", `${r.rate.toFixed(2)}%${r.flat ? " flat" : ""}`], ["Employer", r.employer], r.asset].map(([k, x]) => <div key={k}><dt>{k}</dt><dd>{x}</dd></div>)}</dl>
            </div>
            <p className="xs muted mt12">The ring shows this instalment as a share of income. It is not TDSR, which also counts other debts.</p>
          </section>
        </div>
        <div className="col gap16 sticky">
          <section className="card pad" style={{ borderColor: "var(--g400)", boxShadow: "var(--sh2)" }}>
            <h2>Your decision</h2>
            {done ? (
              <div className="mt12" role="status"><Chip tone={a.decision.type === "Reject" ? "bad" : "ok"}>{a.decision.type}</Chip><p className="sm mt8">{a.decision.type === "Reject" ? a.decision.reason : `${money(a.decision.amount)} · ${a.decision.months} months`}</p>{a.decision.conditions?.length > 0 && <ol className="sm sub" style={{ paddingLeft: 18 }}>{a.decision.conditions.map((c) => <li key={c}>{c}</li>)}</ol>}<p className="xs muted mt8">Recorded by {a.decision.by} on {a.decision.at}. The loan agent now records the offer.</p></div>
            ) : back ? (
              <div className="mt12" role="status"><Chip tone="warn">Sent back to {a.agent}</Chip><p className="sm sub mt8">It returns to you when they send it for approval again.</p></div>
            ) : (
              <div className="col mt12">
                <Btn kind="primary" size="lg" icon="check" block onClick={() => openDialog("S-56", { lan: a.lan, mode: "Approve" })}>Approve</Btn>
                <Btn block icon="list" onClick={() => openDialog("S-56", { lan: a.lan, mode: "Approve with conditions" })}>Approve with conditions</Btn>
                <Btn block icon="undo" onClick={() => openDialog("S-55", { lan: a.lan })}>Send back to loan agent</Btn>
                <Btn kind="danger" block icon="x" onClick={() => openDialog("S-56", { lan: a.lan, mode: "Reject" })}>Reject</Btn>
              </div>
            )}
          </section>
          <section className="card pad"><h2>Documents</h2>
            <div className="col mt12" style={{ gap: 4 }}>{r.docs.map((x) => <button type="button" key={x} className="row" style={{ padding: "7px 0" }} onClick={() => setPreview(x)}><Icon name="file" size={16} /><span className="grow sb sm">{x}</span><Icon name="eye" size={15} /></button>)}</div></section>
          <section className="card pad"><h2>File notes</h2>
            {notes.map((n, i) => <div key={i} className="card tint pad-sm mt8 sm">{n}<div className="xs muted">Rajesh Kumar · just now</div></div>)}
            <div className="mt8"><Area rows={3} aria-label="Add a note for the file" placeholder="Add a note for the file" value={note} onChange={setNote} /></div>
            <div className="mt8"><Btn size="sm" disabled={!note.trim()} onClick={() => { setNotes([...notes, note.trim()]); setNote(""); }}>Add note</Btn></div></section>
        </div>
      </div>
      {preview && <Overlay title={preview} sub={`${a.lan} · read-only preview`} onClose={() => setPreview(null)}><div style={{ background: "var(--n100)", padding: 24, borderRadius: 14, display: "grid", placeItems: "center" }}><div style={{ transform: "scale(2.4)", margin: "52px 0" }}><DocThumb face={/NRIC|Passport|application/.test(preview)} /></div></div></Overlay>}
    </>
  );
}

/* ── S-55 Send back to loan agent (dialog) ── */
function SendBackDialog({ onClose, lan }) {
  const { apps, patchApp, toast, notify } = useApp();
  const a = apps.find((x) => x.lan === lan) || apps.find((x) => x.lan === "LA-2026-00418");
  const sug = [
    a.checks[1] !== "ok" && a.checks[1] !== "wait" && ["Get an updated address proof (address differs from NRIC)", "S-49"],
    a.checks[2] !== "ok" && a.checks[2] !== "wait" && ["Confirm identity: face match failed with no override", "S-25"],
    a.checks[0] === "warn" && ["Check income: extracted value was edited", "S-19"],
  ].filter(Boolean);
  const base = sug.length ? sug : [["Review the file and resolve open questions", "S-17"]];
  const [items, setItems] = useState(base.map(([t, to]) => ({ t, to, on: true })));
  const [add, setAdd] = useState("");
  const [note, setNote] = useState("Please resolve these before sending back. Happy to approve once they are confirmed.");
  const chosen = items.filter((x) => x.on);
  return (
    <Overlay wide title="Send back to loan agent" sub={`${a.lan} · ${a.name} to ${a.agent}. The application returns to Under review and shows at the top of their list.`} onClose={onClose}
      footer={<><Btn onClick={onClose}>Cancel</Btn><Btn kind="primary" disabled={!chosen.length} icon="undo" onClick={() => {
        patchApp(a.lan, { stage: "Under review", note: "Returned by credit", returned: { by: "Rajesh Kumar", at: stamp(), note, items: chosen.map(({ t, to }) => ({ t, to })) } }, `Returned by Rajesh Kumar · ${chosen.length} items to fix`);
        notify("agent", { id: "n" + Date.now(), type: "Credit", icon: "undo", tone: "bad", title: `${a.lan} returned by Rajesh Kumar`, text: `${chosen.length} items to fix`, when: stamp().slice(-5), day: "Today", to: "S-17", lan: a.lan, unread: true });
        toast(`Sent back to ${a.agent}`); onClose();
      }}>Send back</Btn></>}>
      <p className="flabel">What needs fixing</p>
      <div className="stack mt8" style={{ gap: 6 }}>{items.map((x, i) => <label key={x.t} className="card pad-sm row"><input type="checkbox" checked={x.on} onChange={(e) => setItems(items.map((y, j) => (j === i ? { ...y, on: e.target.checked } : y)))} /><span className="sm grow">{x.t}</span></label>)}</div>
      <form className="row mt8" onSubmit={(e) => { e.preventDefault(); if (add.trim()) { setItems([...items, { t: add.trim(), to: "S-17", on: true }]); setAdd(""); } }}><input className="input" aria-label="Add an item" placeholder="Add an item" value={add} onChange={(e) => setAdd(e.target.value)} /><button className="btn btn-secondary" type="submit">Add</button></form>
      <div className="mt16"><Field label="Note"><Area rows={3} value={note} onChange={setNote} /></Field></div>
    </Overlay>
  );
}

/* ── S-56 Record credit decision (dialog) ── */
function DecisionDialog({ onClose, lan, mode = "Approve" }) {
  const { apps, patchApp, toast, portalSettings, notify } = useApp();
  const a = apps.find((x) => x.lan === lan) || apps.find((x) => x.lan === "LA-2026-00402");
  const r = reviewFor(a);
  const [m, setM] = useState(mode);
  const [amount, setAmount] = useState(r.amount);
  const [months, setMonths] = useState(r.years * 12);
  const [finalRate, setFinalRate] = useState(r.proposedRate ?? r.rate);
  const [rateModified, setRateModified] = useState(false);
  const [rateReason, setRateReason] = useState("");
  const [conds, setConds] = useState(m === "Approve with conditions" ? ["Original passport sighted in branch before disbursement"] : []);
  const [cond, setCond] = useState("");
  const [code, setCode] = useState("Insufficient repayment capacity");
  const [note, setNote] = useState("");
  const [tried, setTried] = useState(false);
  const isApprove = m !== "Reject";
  const rateOutOfRange = isApprove && (+finalRate < r.minRate || +finalRate > r.maxRate);
  const confirm = () => {
    setTried(true);
    if (isApprove && (!amount || !months)) return;
    if (rateOutOfRange) return;
    if (rateModified && !rateReason.trim()) return;
    if (m === "Approve with conditions" && !conds.length) return;
    if (!isApprove && !note.trim()) return;
    const dec = { type: m, amount: +amount, months: +months, rate: `${(+finalRate).toFixed(2)}%${r.flat ? " flat" : ""}`, proposedRate: r.proposedRate, finalRate: +finalRate, rateReason: rateModified ? rateReason : "", conditions: conds, reason: `${code}${note ? ": " + note : ""}`, note, by: "Rajesh Kumar", at: stamp() };
    patchApp(a.lan, { decision: dec, stage: isApprove ? "Approved" : "Rejected", note: isApprove ? "Approved · record the offer" : `Rejected · ${code}` }, `Decision: ${m}`);
    notify("agent", { id: "d" + Date.now(), type: "Credit", icon: isApprove ? "check" : "x", tone: isApprove ? "ok" : "bad", title: `${a.lan} ${isApprove ? "approved" : "rejected"}`, text: isApprove ? `${money(+amount)} over ${months} months · record the offer` : code, when: stamp().slice(-5), day: "Today", to: isApprove ? "S-53" : "S-17", lan: a.lan, unread: true });
    toast(`Decision recorded: ${m.toLowerCase()}`); onClose();
  };
  return (
    <Overlay wide title="Record credit decision" sub={`${a.lan} · ${r.name} · ${r.product} · requested ${money(r.amount)} over ${r.years * 12} months.`} onClose={onClose}
      footer={<><Btn onClick={onClose}>Cancel</Btn><Btn kind={isApprove ? "primary" : "danger"} onClick={confirm}>Confirm decision</Btn></>}>
      <div className="grid g3">
        {[["Approve", "As requested"], ["Approve with conditions", "Change terms or add conditions"], ["Reject", "Choose a reason"]].map(([k, s]) => <button type="button" key={k} className="choice" aria-pressed={m === k} onClick={() => setM(k)}><div className="b sm">{k}</div><div className="xs muted">{s}</div></button>)}
      </div>
      <div className="col gap16 mt16">
        {isApprove && <>
          <div className="grid g3">
            <Field label="Approved amount (S$)" error={tried && !amount ? "Required." : undefined}><Input type="number" value={amount} onChange={(x) => setAmount(+x)} /></Field>
            <Field label="Tenure (months)"><Input type="number" value={months} onChange={(x) => setMonths(+x)} /></Field>
            <Field label={`Interest rate (% p.a.)`} hint={`Allowed: ${r.minRate.toFixed(2)}%–${r.maxRate.toFixed(2)}% · Proposed: ${(r.proposedRate ?? r.rate).toFixed(2)}%`} error={tried && rateOutOfRange ? `Rate must be between ${r.minRate.toFixed(2)}% and ${r.maxRate.toFixed(2)}%.` : undefined}>
              <Input type="number" value={finalRate} step="0.01" min={r.minRate} max={r.maxRate} onChange={(x) => { setFinalRate(+x); setRateModified(+x !== (r.proposedRate ?? r.rate)); }} />
            </Field>
          </div>
          {rateModified && <Field label="Reason for rate change" error={tried && !rateReason.trim() ? "Provide a reason for modifying the proposed rate." : undefined}><input className="input" value={rateReason} onChange={(e) => setRateReason(e.target.value)} placeholder="e.g. Risk-adjusted rate based on credit profile" /></Field>}
          {r.proposedRate && <div className="banner" style={{ padding: "8px 12px" }}><Icon name="scan" size={14} /><span className="sm">Loan agent proposed <b>{(r.proposedRate).toFixed(2)}%</b>. You can accept or modify it within the allowed range.</span></div>}
        </>}
        {m === "Approve with conditions" && (
          <div><span className="flabel">Conditions</span>
            <ol className="stack mt8" style={{ listStyle: "none", padding: 0, gap: 6 }}>{conds.map((c, i) => <li key={c} className="card pad-sm row"><span className="stepdot">{i + 1}</span><span className="sm grow">{c}</span><button type="button" className="iconbtn" aria-label={`Remove condition ${i + 1}`} onClick={() => setConds(conds.filter((_, j) => j !== i))}><Icon name="x" size={14} /></button></li>)}</ol>
            {tried && !conds.length && <p className="errtext mt4" role="alert">Add at least one condition.</p>}
            <form className="row mt8" onSubmit={(e) => { e.preventDefault(); if (cond.trim()) { setConds([...conds, cond.trim()]); setCond(""); } }}><input className="input" aria-label="Add a condition" placeholder="Add a condition" value={cond} onChange={(e) => setCond(e.target.value)} /><button className="btn btn-secondary" type="submit">Add</button></form>
          </div>
        )}
        {m === "Reject" && <Field label="Reason code"><Select value={code} onChange={setCode} options={["Insufficient repayment capacity", "Identity could not be verified", "Documents inconsistent", "Outside lending policy", "Other"]} /></Field>}
        <Field label={m === "Reject" ? "Note for the file (required)" : "Note for the file"} error={tried && m === "Reject" && !note.trim() ? "Add a note." : undefined}><Area rows={3} value={note} onChange={setNote} /></Field>
        <div className="card tint pad-sm row between"><span className="sm">Email the decision to the customer <span className="muted">· {portalSettings.emails.decision ? "on" : "off"} for Merlion Finance, set by your admin (S-43)</span></span><Toggle on={portalSettings.emails.decision} onChange={() => {}} label="Email the decision to the customer" disabled /></div>
      </div>
    </Overlay>
  );
}

/* ── S-57 My assigned visits (collection agent) ── */
function AssignedVisits() {
  const { visits, go } = useApp();
  const [f, setF] = useState("All");
  const order = { Overdue: 0, "Due today": 1, Scheduled: 2, Uploaded: 3 };
  const mine = visits.filter((v) => v.collector === "Farid Hassan").sort((a, b) => order[a.status] - order[b.status]);
  const shown = mine.filter((v) => f === "All" || v.status === f);
  const tone = { Overdue: "bad", "Due today": "warn", Scheduled: "live", Uploaded: "ok" };
  return (
    <>
      <PageHead title="My assigned visits" sub="Property visits assigned to you. Capture photos in the field app, then upload them here." actions={<Btn kind="primary" icon="pin" onClick={() => go("S-28")}>Upload photos</Btn>} />
      <Stats items={[{ label: "Due today", value: String(mine.filter((v) => v.status === "Due today").length) }, { label: "Overdue", value: String(mine.filter((v) => v.status === "Overdue").length), color: "var(--red)" }, { label: "Completed this week", value: String(9 + mine.filter((v) => v.status === "Uploaded").length - 1) }]} />
      <div className="mt24"><Filters label="Status" value={f} onChange={setF} options={["All", "Overdue", "Due today", "Scheduled", "Uploaded"].map((value) => ({ value, count: value === "All" ? mine.length : mine.filter((v) => v.status === value).length }))} /></div>
      <div className="stack mt16">
        {shown.map((v) => (
          <article key={v.lan + v.due + v.type + v.status} className="rowcard" style={{ gridTemplateColumns: "44px minmax(0,1.6fr) minmax(0,1fr) auto auto", padding: 16 }}>
            <span className="avatar" style={{ width: 42, height: 42, borderRadius: 13, background: v.status === "Overdue" ? "var(--red-bg)" : undefined, color: v.status === "Overdue" ? "var(--red)" : undefined }}><Icon name="calendar" /></span>
            <span><span className="b" style={{ display: "block" }}>{v.customer}</span><span className="mono xs muted">{v.lan}</span><span className="sm sub" style={{ display: "block" }}>{v.address}</span></span>
            <span><span className="sb" style={{ display: "block" }}>{v.type}</span><span className="xs muted">Assigned by {v.by}</span>{v.note && <span className="xs muted" style={{ display: "block" }}>“{v.note}”</span>}</span>
            <span style={{ textAlign: "right" }}><Chip tone={tone[v.status]}>{v.status}</Chip><span className="xs muted" style={{ display: "block", marginTop: 4 }}>Due {v.due}</span></span>
            {v.status !== "Uploaded" ? <Btn kind="primary" size="sm" icon="upload" onClick={() => go("S-28", v.lan)}>Upload</Btn> : <span />}
          </article>
        ))}
        {!shown.length && <Empty icon="calendar" title="Nothing here">No visits with this status.</Empty>}
      </div>
      <p className="xs muted mt12">You see your visits and upload history only. Geo Verification results go to the ops supervisor.</p>
    </>
  );
}

/* ── Customer journey ── */
function useCustomerApp() {
  const { lan, apps } = useApp();
  return apps.find((x) => x.lan === lan && x.portal && x.items) || apps.find((x) => x.lan === "LA-2026-00418");
}
const firstName = (n) => n.split(" ")[0];

function CustomerHome() {
  const { go } = useApp();
  const a = useCustomerApp();
  const needs = a.items.filter((x) => x.who !== "agent" && (x.status === "Re-upload requested" || (x.req && x.status === "Customer yet to upload")));
  const first = needs[0];
  const at = { "Documents pending": 1, "Under review": 2, "Sent for approval": 3, Approved: 4, "Offer sent": 4, Disbursed: 4, Rejected: 3 }[a.stage] ?? 1;
  const steps = [["check", "Application submitted", "10 Nov 2026"], ["check", "Documents received", `${docsGot(a)} of ${a.items.filter((x) => x.who !== "agent").length} documents uploaded`], ["eye", "Under review", "Your loan officer is checking your documents. We may ask for an updated address proof."], ["shield", "Credit decision", "A person at Merlion Finance makes this decision."], ["file", "Offer and disbursement", "If approved, your offer appears here."]];
  return (
    <>
      <section className="card forest" style={{ padding: 30, borderRadius: 24 }}>
        <p className="eyebrow">{a.product} · {a.lan}</p>
        <h1 className="mt8" style={{ fontSize: 30 }}>Hello, {firstName(a.name)}. {a.stage === "Documents pending" ? "We’re waiting on a few documents." : "Your application is under review."}</h1>
        <p className="sub mt8" style={{ maxWidth: 560 }}>{needs.length ? "There is one thing you can do to keep it moving." : "Nothing is needed from you right now."}</p>
        <div className="mt24" style={{ background: "#fff", borderRadius: 14, padding: "16px 18px", color: "var(--ink)" }}>
          <ol className="journey" aria-label="Application progress">{["Submitted", "Documents", "Review", "Decision", "Offer"].map((s, i) => <li key={s} className={i < Math.min(at + 1, 4) ? "done" : i === Math.min(at + 1, 4) ? "now" : ""} aria-current={i === Math.min(at + 1, 4) ? "step" : undefined}>{s}</li>)}</ol>
        </div>
      </section>
      <div className="split mt16">
        <div className="col gap16">
          {first && (
            <section className="card pad row wrap" style={{ borderColor: "var(--amber-line)", background: "var(--amber-bg)" }}>
              <span className="avatar" style={{ width: 48, height: 48, background: "#fff", color: "var(--amber)" }}><Icon name="upload" size={22} /></span>
              <div className="grow" style={{ minWidth: 220 }}><p className="eyebrow" style={{ color: "var(--amber)" }}>Action needed{first.due ? ` by ${first.due}` : ""}</p><div className="b lg">{first.status === "Re-upload requested" ? "Upload a recent address proof" : `Upload your ${first.name.toLowerCase()}`}</div><div className="sm" style={{ color: "#5e3800" }}>{first.status === "Re-upload requested" ? "Please upload a recent utility bill or bank statement showing your current address." : "It’s required for your application."}</div></div>
              <Btn kind="primary" size="lg" onClick={() => go("S-33")}>Upload now<Icon name="arrow" size={16} /></Btn>
            </section>
          )}
          <section className="card pad"><h2 style={{ marginBottom: 18 }}>Your journey</h2>
            <ul className="timeline">{steps.map(([ic, t, s], i) => { const c = i < at ? "" : i === at ? "now" : "todo"; return <li key={t}><span className={`node ${c}`}><Icon name={ic} size={13} /></span><div className={c === "todo" ? "sb muted" : "b"}>{t}</div><div className="sm muted">{s}</div></li>; })}</ul></section>
        </div>
        <div className="col gap16">
          <section className="card pad"><p className="eyebrow">Your loan officer</p><div className="row mt12"><Avatar name={a.agent} size={52} /><div><div className="b lg">{a.agent}</div><div className="sm muted">{a.branch} branch</div></div></div><a className="btn btn-secondary btn-block mt16" href="tel:+6561234567"><Icon name="phone" size={15} />+65 6123 4567</a></section>
          <section className="card tint pad"><div className="row"><Icon name="chat" /><h2>Have a question?</h2></div><p className="sm sub mt8">The assistant can tell you your status and next steps at any time.</p><div className="mt12"><Btn kind="primary" block onClick={() => go("S-34")}>Ask the assistant</Btn></div></section>
        </div>
      </div>
    </>
  );
}

function CustomerUpload() {
  const { patchApp, toast, notify } = useApp();
  const a = useCustomerApp();
  const list = a.items.filter((x) => x.who !== "agent");
  const [open, setOpen] = useState(() => (list.find((x) => x.status === "Re-upload requested") || list.find((x) => x.status === "Customer yet to upload") || list[0]).name);
  const [files, setFiles] = useState({});
  const [pw, setPw] = useState({});
  const [protectedPdf, setProtectedPdf] = useState({});
  const [err, setErr] = useState("");
  const [done, setDone] = useState(false);
  const cur = list.find((x) => x.name === open);
  const picked = files[open] || [];
  const max = cur.files?.[1] || 1;
  const add = async (fl) => {
    const arr = [...fl], bad = arr.find((f) => !/\.(pdf|jpe?g|png|heic)$/i.test(f.name) || f.size > 10 * 1024 * 1024);
    if (bad) { setErr(`${bad.name}: choose a PDF, JPG, PNG or HEIC file up to 10 MB.`); return; }
    if (picked.length + arr.length > Math.max(max, 3)) { setErr(`This document takes up to ${Math.max(max, 3)} files.`); return; }
    setErr("");
    for (const f of arr) {
      if (/\.pdf$/i.test(f.name)) { const txt = await f.slice(0, 20000).text().catch(() => ""); if (/\/Encrypt/.test(txt) || /protected|password/i.test(f.name)) setProtectedPdf((s) => ({ ...s, [open]: f.name })); }
    }
    setFiles((s) => ({ ...s, [open]: [...(s[open] || []), ...arr] }));
  };
  const needPw = protectedPdf[open] && picked.some((f) => f.name === protectedPdf[open]) && !pw[open];
  const progress = list.filter((x) => ["Received", "Extracted", "Processing"].includes(x.status)).length;
  const upload = () => {
    patchApp(a.lan, { items: a.items.map((x) => (x.name === open ? { ...x, status: "Received", file: picked.map((f) => f.name).join(", "), by: "Customer", received: stamp(), files: [picked.length, x.files?.[1] || 1], reason: undefined, message: undefined } : x)) }, `Customer uploaded ${picked.length} file(s) for ${open}`);
    setFiles({ ...files, [open]: [] }); setPw({ ...pw, [open]: "" }); toast(`${open} received. Thank you`);
  };
  return (
    <>
      <PageHead title="Upload documents" sub={`Documents ${a.branch === "Tampines" ? "Merlion Finance" : "Merlion Finance"} asked for. Add each file under its document.`}
        actions={<Btn kind="primary" disabled={done} icon="check" onClick={() => { setDone(true); notify("agent", { id: "u" + Date.now(), type: "Customer activity", icon: "upload", tone: "ok", title: `${a.name} finished uploading for ${a.lan}`, text: `${progress} of ${list.length} documents received`, when: stamp().slice(-5), day: "Today", to: "S-17", lan: a.lan, unread: true }); toast("Your loan officer has been told"); }}>{done ? "Loan officer notified" : "I’ve finished uploading"}</Btn>} />
      <div className="split">
        <div className="col gap16">
          {list.map((it) => {
            const isOpen = it.name === open, flagged = it.status === "Re-upload requested";
            return (
              <section key={it.name} className="card" style={{ borderColor: flagged ? "var(--amber-line)" : isOpen ? "var(--g400)" : undefined, background: flagged ? "var(--amber-bg)" : undefined }}>
                <button type="button" className="row pad-sm" style={{ width: "100%" }} aria-expanded={isOpen} onClick={() => { setOpen(it.name); setErr(""); }}>
                  <DocThumb face={/NRIC|Passport|application/i.test(it.name)} /><span className="grow"><span className="b" style={{ display: "block" }}>{it.name}{!it.req && <span className="chip neutral" style={{ marginLeft: 8 }}>Optional</span>}</span>{it.due && it.status !== "Received" && <span className="xs muted">Due {it.due}</span>}</span>
                  <Chip tone={docTone(it.status)} icon={DOC_STATUS_ICON[it.status]}>{it.status === "Extracted" ? "Received" : it.status === "Re-upload requested" ? "Update requested" : it.status}</Chip>
                </button>
                {isOpen ? (isOpen && (
                  <div style={{ padding: "0 16px 16px" }}>
                    {it.message && <div className="banner warn" style={{ marginBottom: 12 }}><Icon name="undo" /><div><b>From {a.agent}:</b> “{it.message}”</div></div>}
                    {it.status === "Extracted" || it.status === "Received" ? <p className="sm muted" style={{ marginBottom: 8 }}>We have this document. Add another file only if you want to replace it.</p> : null}
                    <label className="drop" style={{ padding: 26 }} onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); add(e.dataTransfer.files); }}>
                      <Icon name="upload" size={26} /><b>Drag a file here or browse</b><span className="xs muted">PDF, JPG, PNG, HEIC up to 10 MB · make sure all four corners are visible</span>
                      <input type="file" multiple accept=".pdf,.jpg,.jpeg,.png,.heic" aria-label={`Choose files for ${it.name}`} style={{ position: "absolute", opacity: 0, width: 1 }} onChange={(e) => { add(e.target.files); e.target.value = ""; }} />
                    </label>
                    <div className="row mt8"><label className="btn btn-secondary btn-sm"><Icon name="camera" size={14} />Take a photo<input type="file" accept="image/*" capture="environment" aria-label={`Take a photo of ${it.name}`} style={{ position: "absolute", opacity: 0, width: 1 }} onChange={(e) => { add(e.target.files); e.target.value = ""; }} /></label><span className="xs muted">One document can have several files, for example 3 payslips.</span></div>
                    {err && <p className="errtext mt8" role="alert">{err}</p>}
                    {picked.map((f, i) => <div key={f.name + i} className="card pad-sm row mt8"><Icon name="file" size={16} /><span className="sm grow mono" style={{ overflowWrap: "anywhere" }}>{f.name} · {Math.max(1, Math.round(f.size / 1024))} KB</span><button type="button" className="xs b" style={{ color: "var(--g700)" }} onClick={() => { setFiles({ ...files, [open]: picked.filter((_, j) => j !== i) }); if (f.name === protectedPdf[open]) setProtectedPdf({ ...protectedPdf, [open]: null }); }}>Remove</button></div>)}
                    {protectedPdf[open] && picked.some((f) => f.name === protectedPdf[open]) && (
                      <div className="mt12"><Field label="This PDF is password protected. Enter the password so we can read it." hint="Used once to open the file, then deleted."><Input type="password" value={pw[open] || ""} onChange={(v) => setPw({ ...pw, [open]: v })} autoComplete="off" /></Field></div>
                    )}
                    <div className="row mt12" style={{ justifyContent: "flex-end" }}><Btn kind="primary" disabled={!picked.length || needPw} onClick={upload}>Upload</Btn></div>
                  </div>
                )) : null}
              </section>
            );
          })}
        </div>
        <aside className="col gap16 sticky">
          <section className="card pad"><h2>Progress</h2><div className="mt12"><Meter value={(progress / list.length) * 100} label="Documents received" /></div><p className="sm sub mt8">{progress} of {list.length} documents received{list.some((x) => x.status === "Re-upload requested") ? ` · ${list.filter((x) => x.status === "Re-upload requested").length} update requested` : ""}</p></section>
          <section className="card tint pad"><h2>Tips</h2><ul className="sm sub" style={{ paddingLeft: 18, margin: "8px 0 0" }}><li>One document can have several files, for example 3 payslips.</li><li>Photos taken on your phone are fine if the text is sharp.</li><li>Your files are encrypted and only seen by Merlion Finance.</li></ul></section>
          <section className="card pad"><h2>Need help?</h2><div className="row mt12"><Avatar name={a.agent} /><div><div className="b">{a.agent}</div><div className="xs muted">+65 6123 4567</div></div></div></section>
        </aside>
      </div>
    </>
  );
}

function assistantReply(q, a) {
  const t = q.toLowerCase();
  const missing = a.items.filter((x) => x.who !== "agent" && (x.status === "Re-upload requested" || (x.req && x.status === "Customer yet to upload")));
  if (/score|match|internal|note|other customer|someone|fraud/.test(t)) return "I can’t share internal checks, staff notes or anyone else’s information. I can tell you your status, any missing documents and your next steps.";
  if (/status|where|progress/.test(t)) return `Your ${a.product.toLowerCase()} application is ${a.stage === "Documents pending" ? "waiting for documents" : "under review"}. Your loan officer, ${a.agent}, is looking after it.`;
  if (/missing|document|upload/.test(t)) return missing.length ? `Still needed: ${missing.map((x) => x.name.toLowerCase()).join(", ")}. You can add ${missing.length > 1 ? "them" : "it"} under Documents.` : "Nothing is missing right now. Thank you.";
  if (/decision|when|how long|approve/.test(t)) return "I can’t give a date. A credit decision comes after the review, and a person makes it. Uploading anything still missing helps keep things moving.";
  if (/officer|contact|call/.test(t)) return `Your loan officer is ${a.agent} at the ${a.branch} branch, +65 6123 4567.`;
  return `I can help with this application: its status, missing documents and next steps. For anything else, please contact ${a.agent} on +65 6123 4567.`;
}

/* ── S-59 Customer: verify email ── */
function CustomerVerify() {
  const { go, lan, apps } = useApp();
  const a = apps.find((x) => x.lan === lan && x.req) || apps.find((x) => x.lan === "LA-2026-00427");
  const [code, setCode] = useState("");
  const [err, setErr] = useState("");
  const [left, setLeft] = useState(51);
  useEffect(() => { if (left <= 0) return undefined; const t = setTimeout(() => setLeft(left - 1), 1000); return () => clearTimeout(t); }, [left]);
  const masked = a.email.replace(/^(.).*?(@.*)$/, "$1***$2").replace(/(\w)\*\*\*(\.?\w*)@/, "$1***$2@");
  return (
    <AuthFrame left={<><div className="row"><Logo size={34} /><div><div className="b">Merlion Finance</div><div className="xs muted">Customer portal · powered by CredOps</div></div></div><p style={{ fontSize: 36, fontWeight: 800, letterSpacing: "-.03em", lineHeight: 1.15, marginTop: 28 }}>Upload documents for {a.lan}</p><p className="sub mt12">{a.product} · {money(a.amount)}. It takes about 5 minutes. Have your NRIC, payslips, CPF history and bank statement ready.</p></>}>
      <ol className="journey" style={{ marginBottom: 18 }}><li className="now">1. Verify</li><li>2. Password</li><li>3. Upload</li></ol>
      <h1>Check your email</h1>
      <p className="sub mt4">We sent a 6-digit code to <b>{masked}</b>.</p>
      <form className="col gap16 mt16" onSubmit={(e) => { e.preventDefault(); if (code === "390516") go("S-60", a.lan, "customer"); else setErr("That code is not right. Check your email and try again."); }}>
        <div className="field"><label htmlFor="vc">Code <span className="xs muted">(prototype: use 390516)</span></label><input id="vc" className="input mono" style={{ letterSpacing: ".6em", fontSize: 22, textAlign: "center" }} inputMode="numeric" maxLength={6} autoComplete="one-time-code" value={code} onChange={(e) => { setCode(e.target.value.replace(/\D/g, "")); setErr(""); }} aria-invalid={err ? true : undefined} />
          {err ? <span className="errtext" role="alert">{err}</span> : <span className="hint">Code valid for 10 minutes. {left > 0 ? <>Resend code in 0:{String(left).padStart(2, "0")}</> : <button type="button" className="b" style={{ color: "var(--g700)" }} onClick={() => setLeft(60)}>Resend code</button>}</span>}</div>
        <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={code.length !== 6}>Verify</button>
        <p className="xs muted">Not your email? Contact your loan officer, {a.agent}, on +65 6123 4567.</p>
        <button type="button" className="xs b" style={{ color: "var(--g700)", textAlign: "left" }} onClick={() => go("S-61", a.lan, "customer")}>See the expired-link page</button>
      </form>
    </AuthFrame>
  );
}

/* ── S-60 Customer: set password and PDPA consent ── */
function CustomerSetPassword() {
  const { go, lan, apps, portalSettings } = useApp();
  const a = apps.find((x) => x.lan === lan && x.req) || apps.find((x) => x.lan === "LA-2026-00427");
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [c1, setC1] = useState(false);
  const [c2, setC2] = useState(false);
  const rules = [["At least 10 characters", pw.length >= 10], ["A letter and a number", /[A-Za-z]/.test(pw) && /\d/.test(pw)]];
  const ready = rules.every((r) => r[1]) && pw === pw2 && c1 && c2;
  return (
    <AuthFrame left={<><div className="row"><Logo size={34} /><div><div className="b">Merlion Finance</div><div className="xs muted">Customer portal · powered by CredOps</div></div></div><p style={{ fontSize: 36, fontWeight: 800, letterSpacing: "-.03em", lineHeight: 1.15, marginTop: 28 }}>Next time, sign in with your loan number</p><p className="sub mt12">Your username is your loan application number <b className="mono">{a.lan}</b>. Use the password you set here to check your status or upload more documents.</p></>}>
      <ol className="journey" style={{ marginBottom: 18 }}><li className="done">1. Verify</li><li className="now">2. Password</li><li>3. Upload</li></ol>
      <h1>Set a password</h1>
      <form className="col gap16 mt16" onSubmit={(e) => { e.preventDefault(); if (ready) go("S-33", a.lan, "customer"); }}>
        <Field label="Password"><Input type="password" value={pw} onChange={setPw} autoComplete="new-password" /></Field>
        <Policy rules={rules} />
        <Field label="Confirm password" error={pw2 && pw !== pw2 ? "Passwords do not match." : undefined}><Input type="password" value={pw2} onChange={setPw2} autoComplete="new-password" /></Field>
        <fieldset className="card tint pad-sm" style={{ margin: 0 }}><legend className="b sm" style={{ padding: "0 6px" }}>Your personal data</legend>
          <p className="xs sub">{portalSettings.pdpaText} Read the full notice ({portalSettings.pdpaVersion}).</p>
          <label className="row top gap6 sm mt8"><input type="checkbox" checked={c1} onChange={(e) => setC1(e.target.checked)} style={{ marginTop: 3 }} />I consent to Merlion Finance using my personal data for this loan application.</label>
          <label className="row top gap6 sm mt8"><input type="checkbox" checked={c2} onChange={(e) => setC2(e.target.checked)} style={{ marginTop: 3 }} />I consent to my photographs being compared with my ID documents to confirm my identity.</label></fieldset>
        <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={!ready}>Continue to upload</button>
        <p className="xs muted">Consent {portalSettings.pdpaVersion} and the time you accept are stored with your application.</p>
      </form>
    </AuthFrame>
  );
}

/* ── S-61 Customer: link expired ── */
function LinkExpired() {
  const { go, toast, notify } = useApp();
  const [sent, setSent] = useState(false);
  return (
    <AuthFrame left={<div className="row"><Logo size={34} /><div><div className="b">Merlion Finance</div><div className="xs muted">Customer portal · powered by CredOps</div></div></div>}>
      <span className="avatar" style={{ width: 56, height: 56, background: "var(--amber-bg)", color: "var(--amber)" }}><Icon name="clock" size={26} /></span>
      <h1 className="mt16">This link has expired</h1>
      <p className="sub mt8">Links to upload documents are valid for 48 hours. This one expired on 27 Nov 2026 at 10:40 AM.</p>
      <div className="col gap16 mt24">
        {sent ? <div className="banner" role="status"><Icon name="mail" />We’ve sent a new link to the email your loan officer has on file. Your loan officer has been told.</div>
          : <Btn kind="primary" size="lg" block onClick={() => { setSent(true); notify("agent", { id: "x" + Date.now(), type: "Customer activity", icon: "mail", tone: "warn", title: "A customer asked for a new document link", text: "LA-2026-00423 · Kavitha Raj", when: stamp().slice(-5), day: "Today", to: "S-17", lan: "LA-2026-00423", unread: true }); toast("New link requested"); }}>Email me a new link</Btn>}
        <p className="sm">Already set a password? <button type="button" className="b" style={{ color: "var(--g700)" }} onClick={() => go("S-01")}>Sign in with your loan number</button></p>
      </div>
    </AuthFrame>
  );
}


/* ───────────────────────── 8. SCREEN REGISTRY AND ROOT ───────────────────────── */

// id: [title, component, roles allowed (first is the default), area, options]
// options: bare (no app shell) · dialog + parent (opens over its parent screen) · lan (default sample application)
const SCREENS = {
  "S-01": ["Sign in", SignIn, [], "Access", { bare: true }],
  "S-02": ["Tenant portfolio", Tenants, ["platform"], "Platform admin"],
  "S-03": ["New tenant", NewTenant, ["platform"], "Platform admin"],
  "S-04": ["Team", Team, ["admin"], "Tenant admin"],
  "S-05": ["Roles and access", Roles, ["admin"], "Tenant admin"],
  "S-06": ["Loan products", Products, ["admin"], "Tenant admin"],
  "S-07": ["LOS integration", LosIntegration, ["admin"], "Tenant admin"],
  "S-08": ["Document types", DocTypes, ["admin"], "Tenant admin"],
  "S-09": ["Edit document type", EditDocType, ["admin"], "Tenant admin"],
  "S-10": ["Agent settings", AgentSettings, ["admin"], "Tenant admin"],
  "S-11": ["Email templates", EmailTemplates, ["admin"], "Tenant admin"],
  "S-12": ["Audit log", AuditLog, ["admin", "supervisor"], "Tenant admin"],
  "S-13": ["Loan agent home", LoanHome, ["agent"], "Loan agent"],
  "S-14": ["Loan applications", Applications, ["agent", "approver"], "Loan agent"],
  "S-15": ["Application pipeline", Pipeline, ["agent", "approver"], "Loan agent"],
  "S-16": ["New loan application (full form)", NewApplication, ["agent"], "Loan agent"],
  "S-17": ["Application detail", ApplicationDetail, ["agent", "approver"], "Loan agent", { lan: "LA-2026-00418" }],
  "S-18": ["Document Processor results", IdpList, ["agent", "approver"], "AI agents"],
  "S-19": ["Extracted data", Extraction, ["agent", "approver"], "AI agents", { lan: "LA-2026-00418" }],
  "S-20": ["Validation results", DvResults, ["agent", "approver"], "AI agents"],
  "S-21": ["Validation for one LAN", DvDetail, ["agent", "approver"], "AI agents", { lan: "LA-2026-00418" }],
  "S-22": ["Comparison jobs", DvJobs, ["agent", "approver"], "AI agents"],
  "S-23": ["New comparison job", NewJob, ["agent"], "AI agents"],
  "S-24": ["Photo Comparison results", PcList, ["agent", "approver"], "AI agents"],
  "S-25": ["Photo comparison for one LAN", PcDetail, ["agent", "approver"], "AI agents", { lan: "LA-2026-00418" }],
  "S-26": ["Approval queue", ApprovalQueue, ["approver"], "Credit approver"],
  "S-27": ["Credit review", CreditReview, ["approver"], "Credit approver", { lan: "LA-2026-00402" }],
  "S-28": ["Upload property images", UploadPhotos, ["collector", "agent"], "Field and Geo"],
  "S-29": ["My uploads", MyUploads, ["collector"], "Field and Geo"],
  "S-30": ["Geo Verification results", GeoList, ["supervisor", "agent", "approver"], "Field and Geo"],
  "S-31": ["Geo result for one LAN", GeoDetail, ["supervisor", "agent", "approver"], "Field and Geo"],
  "S-32": ["Customer home", CustomerHome, ["customer"], "Customer portal", { lan: "LA-2026-00418" }],
  "S-33": ["Customer document upload", CustomerUpload, ["customer"], "Customer portal", { lan: "LA-2026-00418" }],
  "S-34": ["Application assistant", Assistant, ["customer"], "Customer portal", { lan: "LA-2026-00418" }],
  "S-35": ["Invite user (dialog)", null, ["admin"], "Tenant admin", { dialog: true, parent: "S-04" }],
  "S-36": ["Staff invite email", StaffInviteEmail, ["admin"], "Tenant admin"],
  "S-37": ["Activate account", ActivateAccount, [], "Access", { bare: true }],
  "S-38": ["Reset password", ResetPassword, [], "Access", { bare: true }],
  "S-39": ["My profile", Profile, ["admin", "agent", "approver", "collector", "supervisor"], "Account"],
  "S-40": ["Workspace setup", WorkspaceSetup, ["admin"], "Tenant admin"],
  "S-41": ["Edit user (dialog)", null, ["admin"], "Tenant admin", { dialog: true, parent: "S-04" }],
  "S-42": ["Branches", Branches, ["admin"], "Tenant admin"],
  "S-43": ["Customer portal and notifications", PortalSettings, ["admin"], "Tenant admin"],
  "S-44": ["Reports", Reports, ["admin", "supervisor"], "Insights"],
  "S-45": ["New loan application (quick create)", QuickCreate, ["agent"], "Loan agent"],
  "S-46": ["Application created", AppCreated, ["agent"], "Loan agent"],
  "S-47": ["Request supporting documents (dialog)", null, ["agent"], "Loan agent", { dialog: true, parent: "S-46", lan: "LA-2026-00426" }],
  "S-48": ["Application detail, documents pending", ApplicationDetail48, ["agent", "approver"], "Loan agent", { lan: "LA-2026-00427" }],
  "S-49": ["Request re-upload (dialog)", null, ["agent"], "Loan agent", { dialog: true, parent: "S-17", lan: "LA-2026-00418" }],
  "S-50": ["Assign property visit (dialog)", null, ["agent", "supervisor"], "Loan agent", { dialog: true, parent: { agent: "S-17", supervisor: "S-30" }, lan: "LA-2026-00418" }],
  "S-51": ["Reassign loan agent (dialog)", null, ["agent"], "Loan agent", { dialog: true, parent: "S-17", lan: "LA-2026-00418" }],
  "S-52": ["Withdraw or cancel (dialog)", null, ["agent"], "Loan agent", { dialog: true, parent: "S-48", lan: "LA-2026-00427" }],
  "S-53": ["Offer and disbursement", OfferDisbursement, ["agent"], "Loan agent", { lan: "LA-2026-00366" }],
  "S-54": ["Notifications", Notifications, ["agent", "admin", "approver", "collector", "supervisor", "platform"], "Account"],
  "S-55": ["Send back to loan agent (dialog)", null, ["approver"], "Credit approver", { dialog: true, parent: "S-27", lan: "LA-2026-00418" }],
  "S-56": ["Record credit decision (dialog)", null, ["approver"], "Credit approver", { dialog: true, parent: "S-27", lan: "LA-2026-00402" }],
  "S-57": ["My assigned visits", AssignedVisits, ["collector"], "Field and Geo"],
  "S-58": ["Customer document request email", CustomerRequestEmail, ["agent", "customer"], "Customer portal", { lan: "LA-2026-00427" }],
  "S-59": ["Customer: verify email", CustomerVerify, ["customer"], "Customer portal", { bare: true, lan: "LA-2026-00427" }],
  "S-60": ["Customer: set password and consent", CustomerSetPassword, ["customer"], "Customer portal", { bare: true, lan: "LA-2026-00427" }],
  "S-61": ["Customer: link expired", LinkExpired, ["customer"], "Customer portal", { bare: true }],
  "S-62": ["Edit loan product", EditProduct, ["admin"], "Tenant admin"],
  "S-63": ["Role management", PlatformRoles, ["platform"], "Platform"],
};
const IDS = Object.keys(SCREENS);
const DIALOGS = { "S-35": InviteUserDialog, "S-41": EditUserDialog, "S-47": RequestDocsDialog, "S-49": ReuploadDialog, "S-50": AssignVisitDialog, "S-51": ReassignDialog, "S-52": WithdrawDialog, "S-55": SendBackDialog, "S-56": DecisionDialog };
const fromHash = () => { const m = typeof window !== "undefined" && window.location.hash.match(/S-\d\d/); return m && SCREENS[m[0]] ? m[0] : "S-01"; };
const pickRole = (cur, allowed) => (allowed.length === 0 || allowed.includes(cur) ? cur : allowed[0]);

/** Resolve a navigation request into the next app state. */
function navigate(s, id, lan, asRole, meta) {
  const [, , allowed, , o = {}] = SCREENS[id];
  const role = asRole || pickRole(s.role, allowed);
  const nextLan = lan || o.lan || s.lan;
  if (o.dialog) {
    const parent = typeof o.parent === "string" ? o.parent : o.parent[role] || Object.values(o.parent)[0];
    return { ...s, role, screen: parent, lan: nextLan, dialog: { id, props: { lan: nextLan } }, meta: meta || null };
  }
  return { ...s, role, screen: id, lan: nextLan, dialog: null, meta: meta || null };
}

function ThemePanel({ onClose }) {
  const { theme, setTheme } = useApp();
  const ramp = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
  return (
    <Overlay title="Colour theme" sub="One brand colour drives every shade in the product. Edit DEFAULT_THEME in the source to change the default." onClose={onClose}
      footer={<><Btn onClick={() => setTheme(DEFAULT_THEME)}>Reset to Evergreen</Btn><Btn kind="primary" onClick={onClose}>Done</Btn></>}>
      <div className="grid g3" role="group" aria-label="Theme presets">
        {THEME_PRESETS.map((p) => (
          <button type="button" key={p.name} className="choice" style={{ padding: 12 }} aria-pressed={theme.brand === p.brand} onClick={() => setTheme(p)}>
            <span className="row"><span aria-hidden="true" style={{ width: 28, height: 28, borderRadius: 9, background: p.brand, boxShadow: `inset -10px -10px 0 ${p.accent}` }} /><span className="sb sm">{p.name}</span></span>
          </button>
        ))}
      </div>
      <div className="field mt16"><label htmlFor="custom-brand">Custom brand colour</label>
        <div className="row"><input id="custom-brand" type="color" value={theme.brand} onChange={(e) => setTheme({ name: "Custom", brand: e.target.value, accent: accentFor(e.target.value) })} style={{ width: 56, height: 40, border: 0, background: "none" }} /><span className="mono sm">{theme.brand}</span><span className="xs muted">Accent {theme.accent}</span></div>
        <span className="hint">Text on the brand colour always keeps at least 4.5:1 contrast. Red and amber stay fixed for status.</span></div>
      <p className="eyebrow mt16">Generated shades</p>
      <div className="row mt8" style={{ gap: 0, borderRadius: 10, overflow: "hidden" }} aria-hidden="true">{ramp.map((k) => <span key={k} style={{ flex: 1, height: 34, background: `var(--g${k})` }} />)}</div>
      <div className="row mt4 xs muted" style={{ gap: 0 }} aria-hidden="true">{ramp.map((k) => <span key={k} style={{ flex: 1, textAlign: "center" }}>{k}</span>)}</div>
    </Overlay>
  );
}

/** Design-review aid only: walk each role's flow, or jump anywhere. Remove <ReviewNavigator /> for production. */
function ReviewNavigator() {
  const { screen, role, dialog, go } = useApp();
  const [open, setOpen] = useState(false);
  const [theming, setTheming] = useState(false);
  const [view, setView] = useState("flow");
  const [pick, setPick] = useState(role);
  const flow = ROLE_FLOWS[role] || [];
  const here = dialog?.id || screen;
  const i = flow.indexOf(here);
  const areas = [...new Set(IDS.map((id) => SCREENS[id][3]))];
  const step = (n) => go(flow[i < 0 ? 0 : i + n], undefined, role);
  const flowOf = ROLE_FLOWS[pick] || [];
  return (
    <>
      <div className="proto" role="navigation" aria-label="Prototype screen navigator">
        <button type="button" aria-label="Previous screen in this role's flow" disabled={i <= 0 && i !== -1} onClick={() => step(-1)}><Icon name="chevL" size={15} /></button>
        <button type="button" onClick={() => { setPick(role); setOpen(true); }} aria-haspopup="dialog"><Icon name="grid" size={15} /><span className="mono" style={{ color: "var(--lime)" }}>{here}</span><span className="title">{SCREENS[here][0]}</span><span className="xs" style={{ opacity: 0.7 }}>· {ROLES[role].label}{i >= 0 ? ` ${i + 1}/${flow.length}` : ""}</span></button>
        <button type="button" aria-label="Next screen in this role's flow" disabled={i === flow.length - 1} onClick={() => step(1)}><Icon name="chevR" size={15} /></button>
        <button type="button" aria-label="Colour theme" onClick={() => setTheming(true)}><Icon name="palette" size={15} /></button>
      </div>
      {theming && <ThemePanel onClose={() => setTheming(false)} />}
      {open && (
        <Overlay variant="drawer" title="Screens" sub="Design review navigator. Not part of the product." onClose={() => setOpen(false)}>
          <Seg block label="Navigator view" value={view} onChange={setView} options={[{ value: "flow", label: "Flow by role" }, { value: "all", label: "All 62 screens" }]} />
          {view === "flow" ? (
            <>
              <div className="row wrap gap6 mt16" role="group" aria-label="Role">
                {ROLE_ORDER.map((r) => <button type="button" key={r} className="filter" aria-pressed={pick === r} onClick={() => setPick(r)}>{ROLES[r].label}</button>)}
              </div>
              <p className="xs muted mt12">{flowOf.length} screens a {ROLES[pick].label.toLowerCase()} meets, in order. Dialogs open over their parent screen.</p>
              <ol className="stack mt12" style={{ listStyle: "none", padding: 0, gap: 4 }}>
                {flowOf.map((id, n) => (
                  <li key={id}><button type="button" className="row" style={{ width: "100%", padding: "8px 10px", borderRadius: 10, background: id === here && pick === role ? "var(--g100)" : undefined }} onClick={() => { go(id, undefined, pick); setOpen(false); }}>
                    <span className="xs muted num" style={{ width: 20 }}>{n + 1}</span><span className="tag mono">{id}</span><span className="sb sm grow" style={{ textAlign: "left" }}>{SCREENS[id][0]}</span>{SCREENS[id][4]?.dialog && <span className="xs muted">dialog</span>}
                  </button></li>
                ))}
              </ol>
            </>
          ) : areas.map((a) => (
            <div key={a} style={{ margin: "16px 0" }}>
              <p className="eyebrow" style={{ marginBottom: 6 }}>{a}</p>
              {IDS.filter((id) => SCREENS[id][3] === a).map((id) => (
                <button type="button" key={id} className="row" style={{ width: "100%", padding: "8px 10px", borderRadius: 10, background: id === here ? "var(--g100)" : undefined }} onClick={() => { go(id); setOpen(false); }}>
                  <span className="tag mono">{id}</span><span className="sb sm" style={{ textAlign: "left" }}>{SCREENS[id][0]}</span>
                </button>
              ))}
            </div>
          ))}
        </Overlay>
      )}
    </>
  );
}

function loadTheme() {
  try { const t = JSON.parse(localStorage.getItem("credops-theme")); if (t?.brand) return t; } catch (e) { /* use default */ }
  return DEFAULT_THEME;
}

export default function CredOps() {
  const [state, setState] = useState(() => { const screen = fromHash(); const o = SCREENS[screen][4] || {}; return { screen, role: SCREENS[screen][2][0] || "agent", lan: o.lan || "LA-2026-00418", dialog: null, meta: null }; });
  const [toasts, setToasts] = useState([]);
  const [theme, setThemeState] = useState(loadTheme);
  const [apps, setApps] = useState(SEED_APPS);
  const [users, setUsers] = useState(SEED_USERS);
  const [branches, setBranches] = useState(SEED_BRANCHES);
  const [products, setProducts] = useState(SEED_PRODUCTS);
  const [visits, setVisits] = useState(SEED_VISITS);
  const [portalSettings, setPortalSettings] = useState(SEED_PORTAL);
  const [notifs, setNotifs] = useState(SEED_NOTIFS);
  const seq = useRef(0);

  const setTheme = (t) => { setThemeState(t); try { localStorage.setItem("credops-theme", JSON.stringify(t)); } catch (e) { /* storage unavailable */ } };
  const go = (id, lan, asRole, meta) => {
    if (!SCREENS[id]) return;
    setState((s) => navigate(s, id, lan, asRole, meta));
    window.history.pushState(null, "", "#/" + id);
    window.scrollTo(0, 0);
  };
  useEffect(() => {
    const onNav = () => setState((s) => navigate(s, fromHash()));
    window.addEventListener("popstate", onNav);
    window.addEventListener("hashchange", onNav);
    return () => { window.removeEventListener("popstate", onNav); window.removeEventListener("hashchange", onNav); };
  }, []);
  const toast = (text) => {
    const id = ++seq.current;
    setToasts((t) => [...t.slice(-2), { id, text }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3800);
  };
  const patchApp = (lan, patch, log) => setApps((list) => list.map((a) => (a.lan !== lan ? a : { ...a, ...(typeof patch === "function" ? patch(a) : patch), updated: "Just now", log: log ? [["clock", log, stamp()], ...(a.log || [])] : a.log })));
  const addApp = (a) => setApps((l) => [a, ...l]);
  const notify = (role, n) => setNotifs((s) => ({ ...s, [role]: [n, ...(s[role] || [])] }));
  const markRead = (id) => setNotifs((s) => Object.fromEntries(Object.entries(s).map(([r, l]) => [r, l.map((n) => (n.id === id ? { ...n, unread: false } : n))])));
  const markAllRead = () => setNotifs((s) => ({ ...s, [state.role]: (s[state.role] || []).map((n) => ({ ...n, unread: false })) }));
  const openDialog = (id, props = {}) => setState((s) => ({ ...s, dialog: { id, props: { lan: s.lan, ...props } } }));
  const closeDialog = () => setState((s) => ({ ...s, dialog: null }));
  const setRole = (role) => setState((s) => ({ ...s, role }));

  const { screen, role, lan, dialog, meta } = state;
  const entry = SCREENS[screen];
  const Screen = entry[1];
  const body = <Screen key={screen + lan + role} />;
  const Dlg = dialog && DIALOGS[dialog.id];
  const ctx = { screen, role, lan, dialog, meta, go, toast, screens: SCREENS, apps, patchApp, addApp, users, setUsers, branches, setBranches, products, setProducts, visits, setVisits, portalSettings, setPortalSettings, notifs, notify, markRead, markAllRead, openDialog, closeDialog, theme, setTheme, setRole };

  return (
    <Ctx.Provider value={ctx}>
      <div className="co">
        <style>{STYLES}</style>
        <style>{buildThemeCss(theme)}</style>
        {entry[4]?.bare ? body : role === "customer" ? <CustomerShell screen={screen}>{body}</CustomerShell> : <StaffShell screen={screen}>{body}</StaffShell>}
        {Dlg && <Dlg key={dialog.id + (dialog.props.lan || "") + (dialog.props.doc || "")} {...dialog.props} onClose={closeDialog} />}
        <ReviewNavigator />
        <div className="toasts" role="status" aria-live="polite">{toasts.map((t) => <div className="toast" key={t.id}><Icon name="checkCircle" />{t.text}</div>)}</div>
      </div>
    </Ctx.Provider>
  );
}
