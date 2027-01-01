import { connect } from 'cloudflare:sockets';
const COOKIE = "ssfinance_session";
let html = `<!doctype html>
<html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>ระบบสาขาสังคม | SSFinance</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Sarabun:wght@300;400;500;600;700&display=swap" rel="stylesheet"><link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css">
<script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script><script src="https://cdn.jsdelivr.net/npm/chart.js"></script><script src="https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js"></script>
<style>
:root{--wine:#760d35;--wine2:#97194a;--rose:#f7e9ed;--paper:#fcf8f8;--ink:#282126;--muted:#82777c;--line:#eadfe3;--shadow:0 8px 24px #4b18300d}*{box-sizing:border-box}body{margin:0;background:var(--paper);color:var(--ink);font-family:'TH Sarabun PSK','Sarabun',sans-serif;font-size:17px}button,input{font:inherit}.hidden{display:none!important}
.login{min-height:100vh;display:grid;grid-template-columns:1fr 1fr;align-items:center;padding:6vw 9vw;gap:5vw;position:relative;overflow:hidden;background:radial-gradient(ellipse at 0 0,#790d37 0 10%,transparent 10.2%),radial-gradient(ellipse at 100% 100%,#790d37 0 9%,transparent 9.2%),linear-gradient(135deg,#fffafb,#f8eef1)}.login:before{content:"";position:absolute;inset:auto auto -210px -150px;width:520px;height:370px;border:1px solid #d6a9b8;border-radius:48% 52% 0 0;transform:rotate(28deg);box-shadow:0 -22px 0 -20px #d6a9b8,0 -48px 0 -46px #d6a9b8}.brand{text-align:center;z-index:1}.brandmark{width:150px;height:110px;border:0!important;border-radius:0!important;background:transparent;display:flex;align-items:center;justify-content:center;position:relative;overflow:visible;margin:0 auto 18px;color:var(--wine);font-size:70px}.brandmark .logo-image{position:absolute;left:50%;top:50%;height:auto;max-width:none;max-height:none;transform:translate(-50%,-50%);padding:0;object-fit:contain;display:none;border:0;border-radius:0;background:transparent}.brandmark[data-logo-scope="login"]{width:min(calc(var(--login-logo-scale,100) * 1.5px),calc(100vw - 48px));height:calc(var(--login-logo-scale,100) * 1.5px)}.brandmark[data-logo-scope="login"] .logo-image{width:min(calc(var(--login-logo-scale,100) * 1.5px),calc(100vw - 48px))}.brandmark[data-logo-scope="sidebar"]{height:calc(var(--logo-scale,150) * .72px)}.brandmark[data-logo-scope="sidebar"] .logo-image{width:calc(var(--logo-scale,150) * .72px)}.logo-preview--login{width:100%;max-width:520px;min-height:calc(var(--login-logo-scale,100) * 1.5px + 24px);height:auto;border:1px solid #eadde2;border-radius:14px;display:flex;align-items:center;justify-content:center;overflow:hidden;background:#fff9fb;margin:12px 0}.logo-preview--login img{width:calc(var(--login-logo-scale,100) * 1.5px);height:auto;max-width:100%;padding:0;object-fit:contain;display:none;border:0;border-radius:0;background:transparent}.logo-preview--sidebar{width:240px;max-width:100%;min-height:120px;height:auto;border:1px solid #eadde2;border-radius:14px;display:flex;align-items:center;justify-content:center;overflow:hidden;background:#fff9fb;margin:12px 0}.logo-preview--sidebar img{width:calc(var(--logo-scale,150) * .72px);height:auto;max-width:100%;padding:0;object-fit:contain;display:none;border:0;border-radius:0;background:transparent}.logo-preview{width:320px;max-width:100%;min-height:110px;height:auto;border:0!important;border-radius:0!important;display:flex;align-items:center;justify-content:center;overflow:visible;background:transparent;color:var(--muted);margin:12px 0}.logo-preview img{width:100%;height:auto;max-width:none;max-height:none;padding:0;object-fit:contain;display:none;border:0;border-radius:0;background:transparent}.logo-preview .logo-placeholder{padding:12px;text-align:center}.side-brand .brandmark{width:150px;height:90px;border:0!important;border-radius:0!important;background:transparent;overflow:visible;margin-bottom:8px}.side-brand .brandmark[data-logo-scope="sidebar"]{height:calc(var(--logo-scale,150) * .72px)}.side-brand .brandmark .logo-image{width:calc(var(--logo-scale,150) * .72px)}.brand h1{font-size:42px;line-height:1.1;color:var(--wine);margin:0 0 8px}.brand p{font-size:21px;margin:0;color:#51464b}.features{display:flex;justify-content:center;gap:22px;margin-top:42px}.feature{width:125px;color:#44373d}.feature i{display:grid;place-items:center;width:58px;height:58px;border-radius:18px;background:#f6e1e7;color:var(--wine);font-size:26px;margin:0 auto 8px}.login-card{z-index:1;background:#ffffffdc;border:1px solid #fff;border-radius:28px;padding:42px 46px;box-shadow:0 22px 60px #54152b18;max-width:540px;width:100%;justify-self:center}.login-card h2{text-align:center;color:var(--wine);font-size:34px;margin:0}.login-card .sub{text-align:center;color:var(--muted);margin:4px 0 28px}.field{height:56px;border:1px solid #d9cfd3;border-radius:15px;background:white;display:flex;align-items:center;padding:0 16px;gap:13px;margin:14px 0;color:#5e5358}.field input{border:0;outline:0;flex:1;min-width:0;background:transparent;color:var(--ink)}.password-toggle{display:grid;place-items:center;flex:0 0 38px;width:38px;height:38px;border:0;border-radius:50%;background:transparent;color:var(--wine);font-size:19px;cursor:pointer;padding:0;line-height:1}.password-toggle:focus-visible{outline:2px solid var(--wine);outline-offset:2px}.password-toggle:hover{background:#f8eaf0}.remember{display:flex;gap:10px;align-items:center;margin:18px 0}.primary{border:0;border-radius:28px;background:var(--wine);color:white;font-weight:700;padding:13px 22px;width:100%;cursor:pointer;box-shadow:0 5px 14px #760d3528}.primary:disabled{opacity:.6}.discord-login-button{display:flex;align-items:center;justify-content:center;gap:9px;width:100%;min-height:44px;margin-top:10px;padding:10px 16px;border-radius:24px;background:#5865f2;color:#fff;text-decoration:none;font-weight:700}.discord-login-button:hover{background:#4752c4}.shell{min-height:100vh}.sidebar{position:fixed;inset:0 auto 0 0;width:252px;height:100vh;height:100dvh;box-sizing:border-box;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#ffffff70 #650b2c;background:linear-gradient(180deg,#650b2c,#84133d 75%,#a43d60);color:white;padding:24px 15px;display:flex;flex-direction:column;z-index:5}.side-brand{text-align:center;padding:0 0 25px}.side-brand .brandmark{width:150px;height:90px;border:0!important;border-radius:0!important;background:transparent;overflow:visible;color:#fff;font-size:34px;margin-bottom:8px}.side-brand h2{font-size:25px;margin:0}.side-brand p{font-size:14px;margin:0;opacity:.8}.nav{display:grid;gap:6px;flex:0 0 auto;min-height:0;padding-bottom:12px}.nav button{border:0;background:transparent;color:#fff;text-align:left;padding:11px 14px;border-radius:14px;cursor:pointer;font-size:17px}.nav button.active,.nav button:hover{background:#ffffff29}.nav i{width:27px}.nav-submenu-toggle{display:flex;align-items:center;width:100%;gap:0}.nav-submenu-toggle[hidden]{display:none!important}.nav-submenu-toggle span{flex:1}.nav-chevron{margin-left:auto;transition:transform .2s}.nav-submenu-toggle.expanded .nav-chevron{transform:rotate(180deg)}.nav-submenu{display:grid;gap:5px;padding-left:14px}.nav-submenu[hidden]{display:none}.main{margin-left:252px;padding:24px 26px 34px}.topbar{display:flex;justify-content:space-between;align-items:center;gap:15px;margin-bottom:22px}.topbar h1{font-size:30px;margin:0}.muted{color:var(--muted)}.profile{display:flex;align-items:center;gap:12px}.clock-info{display:flex;flex-direction:column;align-items:flex-end;line-height:1.35;white-space:nowrap}.clock-info .date{font-size:14px}.clock-info .time{font-size:15px;font-weight:700;color:var(--wine);font-variant-numeric:tabular-nums}.profile .who{min-width:0;max-width:230px}.profile .who b{display:block;overflow-wrap:anywhere}.member-home{padding:26px}.member-actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:20px}.member-actions button{max-width:240px}.avatar{width:42px;height:42px;border-radius:50%;background:var(--wine);color:white;display:grid;place-items:center}.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:16px}.card{background:#fff;border:1px solid var(--line);border-radius:20px;padding:18px 20px;box-shadow:var(--shadow);min-width:0}.stat{display:flex;align-items:center;gap:14px}.stat:first-child{background:var(--wine);color:white}.stat-icon{width:52px;height:52px;border-radius:50%;display:grid;place-items:center;background:#f6e5eb;color:var(--wine);font-size:23px;flex-shrink:0}.stat small{display:block;color:inherit;opacity:.8}.stat strong{font-size:28px}.grid-main{display:grid;grid-template-columns:1fr 1.55fr;gap:14px;margin-bottom:14px}.card h3{font-size:21px;margin:0 0 14px}.bank{display:flex;align-items:center;justify-content:space-between;padding:12px;border:1px solid var(--line);border-radius:14px;margin-top:10px}.bank.account-tone-0{border-left:5px solid #3768b1;background:#f3f7ff}.bank.account-tone-1{border-left:5px solid #16834b;background:#f1f8f3}.bank.account-tone-2{border-left:5px solid #b97717;background:#fff8ec}.bank.account-tone-3{border-left:5px solid #8055a7;background:#f8f3fc}.money-positive{color:#168344!important;font-weight:700}.money-negative{color:#d52b35!important;font-weight:700}.money-neutral{color:var(--ink)}.account-balance{font-variant-numeric:tabular-nums;font-weight:700}.stats .stat:nth-child(2) strong{color:#168344}.stats .stat:nth-child(3) strong{color:#d52b35}.stats .stat:nth-child(4) strong{color:#168344}#banks .bank:nth-child(1){border-left:5px solid #3768b1;background:#f3f7ff}#banks .bank:nth-child(2){border-left:5px solid #16834b;background:#f1f8f3}#banks .bank:nth-child(3){border-left:5px solid #b97717;background:#fff8ec}#banks .bank:nth-child(4){border-left:5px solid #8055a7;background:#f8f3fc}.bank b{font-size:20px}.bank small{display:block;color:var(--muted)}.grid-lower{display:grid;grid-template-columns:1fr 1.55fr;gap:14px;margin-bottom:14px}.status-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}.status{border-radius:14px;padding:14px;background:#f9edf1}.status:nth-child(2){background:#fbf1e8}.status:nth-child(3){background:#edf4fa}.status:nth-child(4){background:#f2effa}.status strong{font-size:26px;display:block;margin-top:8px}.bottom{display:grid;grid-template-columns:1.25fr .85fr;gap:14px}.table-wrap{overflow:auto}table{border-collapse:collapse;width:100%;min-width:520px}th,td{text-align:left;padding:10px 12px;border-bottom:1px solid var(--line)}th{background:#f7edf0;color:#5d3443}.empty{text-align:center;color:var(--muted);padding:26px}.hamb{display:none;border:0;background:var(--wine);color:white;border-radius:10px;padding:9px 12px}.toast{font-size:14px}
@media(max-width:1100px){.sidebar{width:220px}.main{margin-left:220px;padding:20px}.stats{grid-template-columns:repeat(2,1fr)}.grid-main,.grid-lower{grid-template-columns:1fr}.bottom{grid-template-columns:1fr}}
@media(max-width:720px){.login{grid-template-columns:1fr;padding:34px 18px;gap:24px}.brandmark{width:90px;height:90px;font-size:42px}.brand h1{font-size:30px}.brand p{font-size:17px}.features{margin-top:20px;gap:5px}.feature{width:31%;font-size:14px}.feature i{width:45px;height:45px;font-size:20px}.login-card{padding:28px 22px;border-radius:22px}.login-card h2{font-size:29px}.sidebar{transform:translateX(-100%);transition:transform .24s ease;width:min(82vw,300px);height:100vh;height:100dvh;overflow-y:auto;overflow-x:hidden;box-shadow:12px 0 34px #1e07131f}.sidebar.open{transform:translateX(0)}.sidebar-backdrop{position:fixed;inset:0;z-index:4;display:none;border:0;padding:0;background:#16081078;backdrop-filter:blur(2px);-webkit-backdrop-filter:blur(2px);cursor:pointer;touch-action:manipulation}.sidebar-backdrop.open{display:block}.main{margin-left:0;padding:16px 13px;position:relative;z-index:1}.hamb{display:block;touch-action:manipulation}.topbar{align-items:flex-start}.topbar h1{font-size:24px}.topbar>div:first-child{max-width:100%}.profile .avatar{width:34px;height:34px;flex:0 0 34px}.profile{width:100%;justify-content:space-between;gap:7px;flex-wrap:wrap}.profile .who{display:block;max-width:50%;font-size:12px}.profile .who b{font-size:13px}.profile .who .muted{font-size:11px}.clock-info{align-items:flex-start;white-space:normal}.clock-info .date{font-size:11px}.clock-info .time{font-size:13px}.stats{grid-template-columns:1fr 1fr;gap:9px}.card{padding:14px}.stat{gap:8px}.stat-icon{width:40px;height:40px}.stat strong{font-size:22px}.status-grid{grid-template-columns:1fr 1fr}.grid-main,.grid-lower,.bottom{gap:10px}.topbar .date{display:block}}

/* Mobile layout refinement: readable heading, separate profile row, full-width forms. */
@media(max-width:720px){
 .main{padding:14px 12px 24px}
 .topbar{display:grid;grid-template-columns:minmax(0,1fr);align-items:start;gap:12px;margin-bottom:16px}
 .topbar>div:first-child{display:flex;width:100%;max-width:none;min-width:0;align-items:flex-start;gap:10px}
 .topbar>div:first-child>div{min-width:0;flex:1}
 .topbar h1{font-size:clamp(20px,5.3vw,24px);line-height:1.22;overflow-wrap:anywhere}
 .topbar>div:first-child .muted{font-size:14px;line-height:1.4}
 .profile{display:grid;grid-template-columns:minmax(0,1fr) 36px minmax(0,1fr);align-items:center;width:100%;min-width:0;padding:9px 11px;gap:8px;flex-wrap:nowrap;background:#fff;border:1px solid var(--line);border-radius:14px}
 .clock-info{min-width:0;align-items:flex-start;white-space:normal}
 .clock-info .date{font-size:12px;line-height:1.35;overflow-wrap:anywhere}
 .clock-info .time{font-size:14px;line-height:1.35;white-space:nowrap}
 .profile .avatar{width:36px;height:36px;flex:0 0 36px}
 .profile .who{display:block;min-width:0;max-width:none;width:100%;text-align:right;font-size:12px}
 .profile .who b{font-size:13px;line-height:1.3;overflow-wrap:anywhere}
 .profile .who .muted{font-size:11px;line-height:1.3;overflow-wrap:anywhere}
 #pageContent>div:first-child{margin-bottom:14px!important}
 #pageContent>div:first-child h2{font-size:24px;line-height:1.2;overflow-wrap:anywhere}
 #pageContent>div:first-child .muted{font-size:15px;line-height:1.45}
 #pageContent .card{padding:15px}
 #pageContent .card h3{font-size:19px;line-height:1.3;margin-bottom:12px;overflow-wrap:anywhere}
 #pageContent .card p{font-size:15px;line-height:1.5}
 #pageContent form{width:100%;min-width:0}
 #pageContent form label{display:block;font-size:15px;line-height:1.4;margin:9px 0 3px}
 #pageContent form input.field,
 #pageContent form select.field,
 #pageContent form textarea.field{display:block;width:100%;max-width:100%;min-width:0;height:50px;box-sizing:border-box;margin:7px 0 13px;padding:10px 13px;font-size:16px;line-height:1.35}
 #pageContent form textarea.field{height:auto;min-height:100px}
 #pageContent form input[type=file].field{height:auto;min-height:48px;padding:10px}
 #pageContent form .primary{width:100%;max-width:none;min-height:48px;font-size:16px}
 #pageContent .table-wrap{width:100%;max-width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch}
 #pageContent table{min-width:560px;font-size:14px}
 #pageContent th,#pageContent td{padding:9px 10px;line-height:1.4}
 #pageContent .stats{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
 #pageContent .stat{min-width:0;padding:12px;gap:8px}
 #pageContent .stat strong{font-size:20px;overflow-wrap:anywhere}
 #pageContent .stat small{font-size:13px;line-height:1.35}
 #pageContent .stat-icon{width:38px;height:38px;flex:0 0 38px;font-size:18px}
 #pageContent .status-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
 #pageContent .status{min-width:0;padding:11px;font-size:13px;line-height:1.4;overflow-wrap:anywhere}
 #pageContent .status strong{font-size:21px}
 #pageContent .grid-main,#pageContent .grid-lower,#pageContent .bottom{grid-template-columns:minmax(0,1fr);gap:10px}
 #pageContent .member-actions{display:grid;grid-template-columns:1fr}
 #pageContent .member-actions button{max-width:none;width:100%}
}
@media(max-width:390px){
 .main{padding-left:10px;padding-right:10px}
 .topbar h1{font-size:20px}
 .topbar>div:first-child .muted{font-size:13px}
 .profile{grid-template-columns:minmax(0,1fr) 32px minmax(0,1fr);gap:6px;padding:8px}
 .profile .avatar{width:32px;height:32px;flex-basis:32px}
 .clock-info .date{font-size:11px}
 .clock-info .time{font-size:13px}
 .profile .who b{font-size:12px}
 #pageContent .stats{grid-template-columns:minmax(0,1fr)}
 #pageContent .status-grid{grid-template-columns:minmax(0,1fr)}
 #pageContent>div:first-child h2{font-size:22px}
}
</style></head><body><div id="app"><section class="login"><div class="brand"><div class="brandmark" data-logo-scope="login"><i class="fa-solid fa-book-open" data-logo-fallback></i><img class="logo-image" data-logo src="/api/branding/logo?v=${Date.now()}" alt="โลโก้สาขา" onload="this.style.display=\'block\';var f=this.parentElement.querySelector(\'[data-logo-fallback]\');if(f)f.style.display=\'none\'" onerror="this.style.display=\'none\';var f=this.parentElement.querySelector(\'[data-logo-fallback]\');if(f)f.style.display=\'block\'"></div><h1>ระบบสาขาสังคม</h1><p>ระบบบริหารจัดการการเงิน สาขาสังคมศึกษา</p><a href="/about" style="display:inline-block;margin-top:14px;color:#760d35;font-size:15px;text-decoration:underline">รู้จักระบบ SSFinance เพิ่มเติม</a></div><form method="post" action="/api/login" class="login-card" id="login"><h2><i class="fa-solid fa-user-lock"></i> เข้าสู่ระบบ</h2><p class="sub">กรุณากรอกชื่อผู้ใช้และรหัสผ่านเพื่อเข้าสู่ระบบ</p><p id="loginError" role="alert" aria-live="polite" style="display:none;color:#b42318;text-align:center;margin:0 0 12px;font-weight:600"></p><label class="field"><i class="fa-regular fa-user"></i><input name="username" placeholder="ชื่อผู้ใช้" autocomplete="username" required></label><label class="field password-field"><i class="fa-solid fa-lock"></i><input name="password" type="password" placeholder="รหัสผ่าน" autocomplete="current-password" required><button class="password-toggle" type="button" aria-label="แสดงรหัสผ่าน" title="แสดง/ซ่อนรหัสผ่าน"><i class="fa-solid fa-eye" aria-hidden="true"></i></button></label><label class="remember"><input type="checkbox" id="remember" name="remember" value="1"> จดจำการเข้าสู่ระบบ</label><button class="primary" type="submit"><i class="fa-solid fa-arrow-right-to-bracket"></i> เข้าสู่ระบบ</button><div style="display:flex;align-items:center;gap:12px;margin:20px 0 14px;color:var(--muted);font-size:13px"><span style="height:1px;background:var(--line);flex:1"></span><span>หรือ</span><span style="height:1px;background:var(--line);flex:1"></span></div><div id="googleLoginButton" style="display:flex;justify-content:center;min-height:44px;width:100%"></div><a href="/api/discord/oauth/start?mode=login" class="discord-login-button"><i class="fa-brands fa-discord"></i> ลงชื่อเข้าใช้ด้วย Discord</a><small id="googleLoginHint" class="muted" style="display:block;text-align:center;margin-top:8px;line-height:1.5"></small></form></section></div>
<script>
const app=document.getElementById('app');const loginMarkup=document.querySelector('.login').outerHTML;let chart,headerClockTimer;
function updateHeaderClock(){
 const now=new Date();
 const parts=new Intl.DateTimeFormat('th-TH-u-ca-buddhist',{day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Bangkok'}).formatToParts(now);
 const part=type=>parts.find(item=>item.type===type)?.value||'';
 const date=document.getElementById('currentThaiDate'),time=document.getElementById('currentThaiTime');
 if(date)date.textContent='วันที่ '+part('day')+' เดือน '+part('month')+' พ.ศ. '+part('year');
 if(time)time.textContent=new Intl.DateTimeFormat('th-TH',{hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23',timeZone:'Asia/Bangkok'}).format(now)+' น.';
}
function startHeaderClock(){if(headerClockTimer)clearInterval(headerClockTimer);updateHeaderClock();headerClockTimer=setInterval(updateHeaderClock,1000)}
async function api(path,opts={}){const r=await fetch('/api'+path,{credentials:'include',cache:'no-store',...opts,headers:{'Content-Type':'application/json',...(opts.headers||{})}});let d={};try{d=await r.json()}catch{}if(!r.ok)throw new Error('API '+path+' ('+r.status+'): '+(d.message||'เกิดข้อผิดพลาด ไม่สามารถทำรายการได้'));return d}
function money(n){return new Intl.NumberFormat('th-TH',{style:'currency',currency:'THB'}).format((n||0)/100)}
function initLogoImages(root=document){fetch('/api/branding/config').then(r=>r.ok?r.json():null).then(config=>{if(!config)return;document.querySelectorAll('.brandmark[data-logo-scope="sidebar"]').forEach(el=>el.style.setProperty('--logo-scale',String(config.logo_scale||150)));document.querySelectorAll('.brandmark[data-logo-scope="login"]').forEach(el=>el.style.setProperty('--login-logo-scale',String(config.login_logo_scale||100)))}).catch(()=>{});root.querySelectorAll('[data-logo]').forEach(img=>{const fallback=img.parentElement?.querySelector('[data-logo-fallback]');img.onload=()=>{img.style.display='block';if(fallback)fallback.style.display='none'};img.onerror=()=>{img.style.display='none';if(fallback)fallback.style.display=''};if(img.complete&&img.naturalWidth>0)img.onload()})}
initLogoImages(app);
function nextDueAt(day,clock){const now=new Date(),parts=String(clock||'23:59').split(':').map(Number),target=new Date(now.getFullYear(),now.getMonth(),now.getDate());let shift=(Number(day??3)-target.getDay()+7)%7;target.setDate(target.getDate()+shift);target.setHours(parts[0]||0,parts[1]||0,0,0);if(target<=now)target.setDate(target.getDate()+7);return target.getFullYear()+'-'+String(target.getMonth()+1).padStart(2,'0')+'-'+String(target.getDate()).padStart(2,'0')+'T'+String(target.getHours()).padStart(2,'0')+':'+String(target.getMinutes()).padStart(2,'0')}
function bindLoginForm(f){
 if(!f||f.dataset.loginBound==='1'||f.hasAttribute('data-inline-login'))return;
 f.dataset.loginBound='1';
 const remember=f.elements.namedItem('remember');
 let rememberConfirmed=false;
 remember.addEventListener('change',async()=>{
  if(!remember.checked){rememberConfirmed=false;return}
  remember.disabled=true;
  try{
   if(window.Swal){
    const result=await Swal.fire({icon:'warning',title:'คำเตือนด้านความปลอดภัย',text:'หากท่านไม่ได้ใช้งานระบบเป็นเวลานาน หรือใช้อุปกรณ์สาธารณะ กรุณาออกจากระบบทุกครั้งเพื่อความปลอดภัย การจดจำการเข้าสู่ระบบจะคงสถานะไว้ 7 วัน',showCancelButton:true,confirmButtonText:'รับทราบและดำเนินการต่อ',cancelButtonText:'ยกเลิก',confirmButtonColor:'#760d35'});
    rememberConfirmed=!!result.isConfirmed;
   }else rememberConfirmed=window.confirm('การจดจำการเข้าสู่ระบบจะคงสถานะไว้ 7 วัน โปรดออกจากระบบเมื่อใช้อุปกรณ์สาธารณะ');
   if(!rememberConfirmed)remember.checked=false;
  }catch(_){remember.checked=false;rememberConfirmed=false}
  finally{remember.disabled=false}
 });
 f.addEventListener('submit',async e=>{
  e.preventDefault();
  const b=f.querySelector('button[type="submit"],input[type="submit"]'),username=f.elements.namedItem('username').value.trim(),password=f.elements.namedItem('password').value;
  b.disabled=true;
  const errorBox=document.getElementById('loginError');
  if(errorBox){errorBox.textContent='';errorBox.style.display='none'}
  try{
   await api('/login',{method:'POST',credentials:'include',body:JSON.stringify({username,password,remember:remember.checked&&rememberConfirmed})});
   const session=await api('/me');
   if(!session.user)throw new Error('เข้าสู่ระบบแล้วแต่ไม่พบ Session ของบัญชี');
   await window.dashboard();
  }catch(err){
   const message='ไม่สามารถเข้าสู่ระบบได้: '+(err.message||'เกิดข้อผิดพลาด ไม่สามารถทำรายการได้');
   if(errorBox){errorBox.textContent=message;errorBox.style.display='block'}
   if(window.Swal)Swal.fire({icon:'error',title:'ไม่สามารถเข้าสู่ระบบได้',text:err.message||'เกิดข้อผิดพลาด',confirmButtonColor:'#760d35'});
   else window.alert(message);
   b.disabled=false;
  }
 });
}
function bindMultiFileQueue(input,options={}){
 if(!input)return null;
 if(input._multiFileQueueApi)return input._multiFileQueueApi;
 const files=[],maxFiles=Number(options.maxFiles||10),maxFileBytes=Number(options.maxFileBytes||10*1024*1024),maxTotalBytes=Number(options.maxTotalBytes||40*1024*1024),allowedTypes=Array.isArray(options.allowedTypes)?options.allowedTypes:null;
 const panel=document.createElement('div');
 panel.className='multi-file-queue';
 panel.style.cssText='margin:8px 0 12px;padding:10px 12px;border:1px solid #ead8e0;border-radius:12px;background:#fffafd;display:grid;gap:8px';
 panel.setAttribute('aria-live','polite');
 panel.setAttribute('aria-label','รายการไฟล์ที่เลือก');
 input.insertAdjacentElement('afterend',panel);input.required=false;
 const formatSize=bytes=>bytes>=1024*1024?(bytes/1024/1024).toFixed(2)+' MB':Math.max(1,Math.round(bytes/1024))+' KB';
 const render=()=>{
  panel.replaceChildren();
  const heading=document.createElement('div');
  heading.style.cssText='font-size:13px;font-weight:600;color:#760d35';
  heading.textContent='ไฟล์ที่เลือก ('+files.length+'/'+maxFiles+')';
  panel.appendChild(heading);
  if(!files.length){
   const empty=document.createElement('div');empty.className='muted';empty.style.fontSize='13px';empty.textContent='ยังไม่มีไฟล์ที่เลือก';panel.appendChild(empty);return;
  }
  files.forEach((file,index)=>{
   const row=document.createElement('div');row.style.cssText='display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 10px;border:1px solid #f0e5ea;border-radius:9px;background:#fff';
   const details=document.createElement('div');details.style.cssText='display:flex;align-items:center;gap:8px;min-width:0;flex:1';
   const icon=document.createElement('span');icon.textContent='📎';icon.setAttribute('aria-hidden','true');
   const meta=document.createElement('div');meta.style.cssText='min-width:0;display:grid;gap:2px';
   const name=document.createElement('div');name.textContent=file.name;name.title=file.name;name.style.cssText='font-size:13px;overflow-wrap:anywhere;color:#28232a';
   const size=document.createElement('div');size.textContent=formatSize(file.size);size.style.cssText='font-size:11px;color:#777';
   meta.append(name,size);details.append(icon,meta);
   const remove=document.createElement('button');remove.type='button';remove.textContent='ลบ';remove.setAttribute('aria-label','ลบไฟล์ '+file.name);remove.style.cssText='border:1px solid #e5c6d2;border-radius:8px;background:#fff5f7;color:#9b1748;padding:5px 10px;cursor:pointer;flex:0 0 auto';
   remove.addEventListener('click',()=>{files.splice(index,1);render()});
   row.append(details,remove);panel.appendChild(row);
  });
  const total=document.createElement('div');total.style.cssText='font-size:11px;color:#777;text-align:right';
  total.textContent='รวม '+formatSize(files.reduce((sum,file)=>sum+file.size,0));
  panel.appendChild(total);
 };
 input.addEventListener('change',()=>{
  const chosen=Array.from(input.files||[]);
  for(const file of chosen){
   if(files.length>=maxFiles){notify('เลือกไฟล์ได้สูงสุด '+maxFiles+' ไฟล์','error');break}
   if(file.size<=0||file.size>maxFileBytes){notify('ไฟล์ '+file.name+' ต้องมีขนาดไม่เกิน '+formatSize(maxFileBytes),'error');continue}
   if(allowedTypes&&!allowedTypes.includes(file.type)){notify('ไฟล์ '+file.name+' ต้องเป็น JPG, PNG หรือ PDF เท่านั้น','error');continue}
   if(files.some(existing=>existing.name===file.name&&existing.size===file.size&&existing.lastModified===file.lastModified)){notify('ไฟล์นี้อยู่ในรายการแล้ว: '+file.name,'error');continue}
   const total=files.reduce((sum,item)=>sum+item.size,0);
   if(total+file.size>maxTotalBytes){notify('ขนาดไฟล์รวมต้องไม่เกิน '+formatSize(maxTotalBytes),'error');continue}
   files.push(file);
  }
  input.value='';
  render();
 });
 const apiQueue={
  files:()=>files.slice(),
  appendTo(formData,fieldName=input.name){
   formData.delete(fieldName);
   for(const file of files)formData.append(fieldName,file,file.name);
  },
  clear(){files.splice(0,files.length);input.value='';render()},
  count:()=>files.length
 };
 input._multiFileQueueApi=apiQueue;
 render();
 return apiQueue;
}
function bindLoginPasswordToggle(form){
 if(!form)return;
 const input=form.elements?.namedItem('password');if(!input)return;
 const holder=input.closest('.field')||input.parentElement;
 let button=holder.querySelector('.password-toggle');
 if(!button){
  button=document.createElement('button');button.type='button';button.className='password-toggle';
  button.innerHTML='<i class="fa-solid fa-eye" aria-hidden="true"></i>';
  holder.appendChild(button);
 }
 if(button.dataset.toggleBound==='1')return;
 button.type='button';button.setAttribute('aria-label','แสดงรหัสผ่าน');button.setAttribute('title','แสดง/ซ่อนรหัสผ่าน');
 button.addEventListener('click',()=>{
  const visible=input.type==='password';
  input.type=visible?'text':'password';
  button.setAttribute('aria-label',visible?'ซ่อนรหัสผ่าน':'แสดงรหัสผ่าน');
  button.setAttribute('title',visible?'ซ่อนรหัสผ่าน':'แสดงรหัสผ่าน');
  button.innerHTML=visible?'<i class="fa-solid fa-eye-slash" aria-hidden="true"></i>':'<i class="fa-solid fa-eye" aria-hidden="true"></i>';
 });
 button.dataset.toggleBound='1';form.dataset.passwordEyeBound='1';
}
function loginView(){
 const existing=document.getElementById('login');
 if(existing){initLogoImages(app);bindLoginForm(existing);bindLoginPasswordToggle(existing);return}
 app.innerHTML=loginMarkup;initLogoImages(app);bindLoginForm(document.getElementById('login'));bindLoginPasswordToggle(document.getElementById('login'));bindLoginPasswordToggle(document.getElementById('login'));
}
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(ch){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]})}
function notify(title,icon){if(window.Swal)Swal.fire({icon:icon||'success',title:title,confirmButtonColor:'#760d35'});else window.alert(title)}
function setDashboardHtml(id,value){
 let target=document.getElementById(id);
 const content=document.getElementById('pageContent');
 if(!target&&id==='banks'&&content){
  let section=content.querySelector('.grid-main');
  if(!section){section=document.createElement('section');section.className='grid-main';content.appendChild(section)}
  const card=document.createElement('div');card.className='card';
  const heading=document.createElement('h3');heading.textContent='บัญชีธนาคาร';
  target=document.createElement('div');target.id='banks';card.append(heading,target);section.prepend(card);
 }
 if(!target&&id==='transactions'&&content){
  const card=document.createElement('section');card.className='card';
  const heading=document.createElement('h3');heading.textContent='รายการเคลื่อนไหวล่าสุด';
  const wrap=document.createElement('div');wrap.className='table-wrap';
  const table=document.createElement('table'),thead=document.createElement('thead'),headRow=document.createElement('tr');
  ['วันที่','รายการ','ประเภท','จำนวนเงิน','บัญชี'].forEach(label=>{const th=document.createElement('th');th.textContent=label;headRow.appendChild(th)});
  thead.appendChild(headRow);const tbody=document.createElement('tbody');tbody.id='transactions';
  table.append(thead,tbody);wrap.appendChild(table);card.append(heading,wrap);content.appendChild(card);target=tbody;
 }
 if(!target&&id==='pageContent'){
  const host=document.getElementById('app');
  if(host){target=document.createElement('div');target.id='pageContent';host.appendChild(target)}
 }
 if(!target){console.warn('[SSFinance] dashboard target is unavailable:',id);return false}
 target.innerHTML=value;return true;
}
function page(title,subtitle,body){const area=document.getElementById('pageContent');if(!area){console.error('[SSFinance] pageContent is unavailable while rendering',title);return false}area.innerHTML='<div style="margin:0 0 18px"><h2 style="margin:0;color:var(--wine)">'+esc(title)+'</h2><div class="muted">'+esc(subtitle||'')+'</div></div>'+body}
function table(headers,rows,empty){const safeHeaders=Array.isArray(headers)?headers:[];const safeRows=Array.isArray(rows)?rows:(typeof rows==='string'&&rows.trim()?[rows]:[]);const body=safeRows.length?safeRows.join(''):'<tr><td colspan="'+Math.max(1,safeHeaders.length)+'" class="muted" style="text-align:center;padding:18px">'+esc(empty||'ไม่มีข้อมูล')+'</td></tr>';return '<div class="table-wrap"><table><thead><tr>'+safeHeaders.map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+body+'</tbody></table></div>'}
function closeSidebar(){
 const sidebar=document.getElementById('sidebar'),backdrop=document.getElementById('sidebarBackdrop'),hamb=document.getElementById('hamb');
 const wasOpen=!!(sidebar&&sidebar.classList.contains('open'));
 if(sidebar)sidebar.classList.remove('open');
 if(backdrop)backdrop.classList.remove('open');
 if(hamb)hamb.setAttribute('aria-expanded','false');
 if(wasOpen&&window.history&&window.history.state&&window.history.state.ssMenuOpen)window.history.back();
}
function wireNavigation(){
 const role=(window.ssUser&&window.ssUser.role)||'member';
 const access={dashboard:['super_admin','president','vice_president','treasurer','member'],finance:['super_admin','treasurer','president'],contributions:['super_admin','treasurer','president','vice_president','member'],reimbursements:['super_admin','treasurer','president','vice_president','member'],projects:['super_admin','president','vice_president','treasurer','member'],documents:['super_admin','president','vice_president','treasurer'],reports:['super_admin','president','treasurer'],members:['super_admin','president','vice_president'],settings:['super_admin'],audit:['super_admin'],announcements:['super_admin'],'pwa-install':['super_admin','president','vice_president','treasurer','member'],'web-push-manager':['super_admin'],'developer-console':['super_admin'],'security-2fa':['super_admin','president','vice_president','treasurer','finance_officer','auditor','member'],'security-email':['super_admin','president','vice_president','treasurer','finance_officer','auditor','member'],'security-passkeys':['super_admin','president','vice_president','treasurer','finance_officer','auditor','member'],'discord-notifications':['super_admin'],'discord-account':['super_admin','president','vice_president','treasurer','finance_officer','auditor','member']}
 document.querySelectorAll('[data-view]').forEach(function(b){const allowed=b.dataset.view==='developer-console'?window.ssUser?.is_developer===true:b.dataset.view==='discord-notifications'?(role==='super_admin'||window.ssUser?.is_developer===true):(access[b.dataset.view]||[]).includes(role);b.hidden=!allowed;b.onclick=function(){if(allowed){closeSidebar();loadView(b.dataset.view)}}});
 
 const securityNavToggle=document.getElementById('securityNavToggle'),securitySubmenu=document.getElementById('securitySubmenu');if(securityNavToggle&&securitySubmenu){securityNavToggle.hidden=false;securityNavToggle.style.display='flex';securitySubmenu.hidden=true;securitySubmenu.style.display='none';securityNavToggle.onclick=()=>{const opening=securitySubmenu.hidden;securitySubmenu.hidden=!opening;securitySubmenu.style.display=opening?'grid':'none';securityNavToggle.setAttribute('aria-expanded',String(opening));securityNavToggle.classList.toggle('expanded',opening)}}
 const discordNavToggle=document.getElementById('discordNavToggle'),discordSubmenu=document.getElementById('discordSubmenu');if(discordNavToggle&&discordSubmenu){discordNavToggle.hidden=false;discordNavToggle.style.display='flex';discordSubmenu.hidden=true;discordSubmenu.style.display='none';discordNavToggle.onclick=()=>{const opening=discordSubmenu.hidden;discordSubmenu.hidden=!opening;discordSubmenu.style.display=opening?'grid':'none';discordNavToggle.setAttribute('aria-expanded',String(opening));discordNavToggle.classList.toggle('expanded',opening)}}
 const logout=document.getElementById('logout');
 if(logout)logout.onclick=async function(){
  const confirmed=window.Swal?await Swal.fire({icon:'question',title:'ยืนยันการออกจากระบบ',text:'คุณต้องการออกจากระบบใช่หรือไม่?',showCancelButton:true,confirmButtonText:'ออกจากระบบ',cancelButtonText:'ยกเลิก',confirmButtonColor:'#760d35',cancelButtonColor:'#6b7280',reverseButtons:true}).then(result=>!!result.isConfirmed):window.confirm('คุณต้องการออกจากระบบใช่หรือไม่?');
  if(!confirmed)return;
  logout.disabled=true;
  try{await api('/logout',{method:'POST'});stopFinancialYearWatcher();stopSecurityNotificationWatcher();if(chart){chart.destroy();chart=null}loginView()}
  catch(_){notify('เกิดข้อผิดพลาด ไม่สามารถทำรายการได้','error')}
  finally{if(logout.isConnected)logout.disabled=false}
 };
 const hamb=document.getElementById('hamb'),sidebar=document.getElementById('sidebar'),backdrop=document.getElementById('sidebarBackdrop');
 if(hamb&&sidebar)hamb.onclick=function(){const opening=!sidebar.classList.contains('open');if(opening){if(window.history)window.history.pushState({ssMenuOpen:true},'',window.location.href);sidebar.classList.add('open');if(backdrop)backdrop.classList.add('open')}else closeSidebar();hamb.setAttribute('aria-expanded',String(opening))};
 if(backdrop)backdrop.onclick=closeSidebar;
 document.addEventListener('pointerdown',function(e){if(!sidebar||!sidebar.classList.contains('open'))return;if(sidebar.contains(e.target)||(hamb&&hamb.contains(e.target)))return;closeSidebar()},true);
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&sidebar&&sidebar.classList.contains('open'))closeSidebar()});
 window.addEventListener('popstate',function(){if(sidebar&&sidebar.classList.contains('open')){sidebar.classList.remove('open');if(backdrop)backdrop.classList.remove('open');if(hamb)hamb.setAttribute('aria-expanded','false')}});

}
async function loadView(view){
 closeSidebar();
 const viewTitles={dashboard:'หน้าแรก (Dashboard)',finance:'การเงิน',contributions:'เงินสมทบสาขา',reimbursements:'เบิกจ่าย / ขออนุมัติ',projects:'โครงการและกิจกรรม',documents:'เอกสารและไฟล์',reports:'รายงาน',members:'สมาชิกและสิทธิ์',settings:'ตั้งค่าระบบ',audit:'ประวัติการดำเนินการ',announcements:'จัดการแจ้งเตือน','pwa-install':'ติดตั้งแอป SSFinance','web-push-manager':'จัดการ Web Push','developer-console':'สำหรับนักพัฒนา','security-2fa':'2FA (Two-Factor Authentication)','security-email':'ผูกบัญชีด้วย Email','security-passkeys':'จัดการ Passkey','discord-notifications':'ส่งการแจ้งเตือน Discord','discord-account':'เชื่อมต่อบัญชี Discord'};
 const viewIcons={dashboard:'fa-house',finance:'fa-wallet',contributions:'fa-hand-holding-dollar',reimbursements:'fa-file-invoice-dollar',projects:'fa-diagram-project',documents:'fa-folder-open',reports:'fa-chart-column',members:'fa-users',settings:'fa-gear',audit:'fa-clock-rotate-left',announcements:'fa-bell','pwa-install':'fa-mobile-screen-button','web-push-manager':'fa-bell-concierge','developer-console':'fa-code','security-2fa':'fa-shield-halved','security-email':'fa-envelope','security-passkeys':'fa-fingerprint','discord-notifications':'fa-paper-plane','discord-account':'fa-user-check'};
 const heading=document.querySelector('.topbar h1');if(heading)heading.innerHTML='<i class="fa-solid '+(viewIcons[view]||'fa-house')+'" style="color:var(--wine)"></i> '+(viewTitles[view]||'ระบบสาขาสังคม');
 document.querySelectorAll('[data-view]').forEach(function(b){b.classList.toggle('active',b.dataset.view===view)});const securityParent=document.getElementById('securityNavToggle'),securityChildren=document.getElementById('securitySubmenu');if(securityParent&&securityChildren){const isSecurity=['security-2fa','security-email','security-passkeys'].includes(view);securityParent.classList.toggle('active',isSecurity);securityChildren.hidden=!isSecurity;securityChildren.style.display=isSecurity?'grid':'none';securityParent.setAttribute('aria-expanded',String(isSecurity));securityParent.classList.toggle('expanded',isSecurity)}const discordParent=document.getElementById('discordNavToggle'),discordChildren=document.getElementById('discordSubmenu');if(discordParent&&discordChildren){const isDiscord=['discord-notifications','discord-account'].includes(view);discordParent.classList.toggle('active',isDiscord);discordChildren.hidden=!isDiscord;discordChildren.style.display=isDiscord?'grid':'none';discordParent.setAttribute('aria-expanded',String(isDiscord));discordParent.classList.toggle('expanded',isDiscord)}const area=document.getElementById('pageContent');if(!area)return;
 area.innerHTML='<div class="card empty"><i class="fa-solid fa-spinner fa-spin"></i> กำลังโหลดข้อมูล</div>';
 try{
  if(view==='dashboard'){area.innerHTML=window.ssDashboardContent||'';const s=await api('/summary');drawDashboardChart(s);if(window.ssUser&&window.ssUser.role==='member'){try{const [requestStatus,contributionStatus]=await Promise.all([api('/reimbursements'),api('/contributions')]);const reviewPanel=memberReviewStatusPanel(requestStatus.items||[],contributionStatus.payments||[]);if(reviewPanel)area.insertAdjacentHTML('afterbegin',reviewPanel)}catch(error){console.warn('Unable to load member review status',error)}const a=document.getElementById('memberGoContributions'),b=document.getElementById('memberGoReimbursements'),p=document.getElementById('memberGoProjects');if(a)a.onclick=()=>loadView('contributions');if(b)b.onclick=()=>loadView('reimbursements');if(p)p.onclick=()=>loadView('projects')}return}
  if(view==='finance')return await renderFinance();
  if(view==='contributions')return await renderContributions();
  if(view==='reimbursements')return await renderReimbursements();
  if(view==='projects')return await renderProjects();
  if(view==='documents')return await renderDocuments();
  if(view==='reports')return await renderReports();
  if(view==='members')return await renderMembers();
  if(view==='settings')return await renderSettings();
  if(view==='audit')return await renderAudit();
  if(view==='announcements')return await renderAnnouncements();
  if(view==='pwa-install')return await renderPwaInstall();
  if(view==='web-push-manager')return await renderWebPushManager();
  if(view==='developer-console')return await renderDeveloperConsole();
  if(view==='security-2fa')return await renderTwoFactorSettings();
  if(view==='security-email')return await renderEmailSettings();
  if(view==='security-passkeys')return await renderPasskeySettings();
  if(view==='discord-notifications')return await renderDiscordNotifications();
  if(view==='discord-account')return await renderDiscordAccount();
 }catch(e){console.error('[SSFinance] loadView failed',view,e);page('ไม่สามารถเปิดหน้านี้ได้','เกิดข้อผิดพลาดในการโหลดข้อมูล','<div class="card empty"><div>'+esc(e?.message||'เกิดข้อผิดพลาด ไม่สามารถทำรายการได้')+'</div><button class="primary" id="retry" style="max-width:160px;margin:12px auto">ลองอีกครั้ง</button></div>');const r=document.getElementById('retry');if(r)r.onclick=function(){loadView(view)}}
}
function drawDashboardChart(s){const canvas=document.getElementById('flowChart');if(!canvas||!window.Chart)return;if(chart){chart.destroy();chart=null}chart=new Chart(canvas,{type:'bar',data:{labels:['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.'],datasets:[{label:'รายรับ',data:s.monthlyIncome,backgroundColor:'#6fae88',borderRadius:5},{label:'รายจ่าย',data:s.monthlyExpense,backgroundColor:'#d95b7e',borderRadius:5}]},options:{responsive:true,plugins:{legend:{position:'top'}},scales:{y:{beginAtZero:true,suggestedMax:Math.max(1,...s.monthlyIncome,...s.monthlyExpense)}}}})}
function memberReviewStatusPanel(reimbursements=[],contributions=[]){
 const reviewerNames={pending_treasurer:'เหรัญญิก',pending_vice_president:'รองประธานสาขา',pending_president:'ประธานสาขา'};
 const tasks=[];
 for(const request of reimbursements||[]){
  const status=String(request.status||'');
  if(reviewerNames[status])tasks.push({title:'รอ'+reviewerNames[status]+'ตรวจสอบคำขอเบิก',detail:String(request.purpose||'คำขอเบิกจ่าย')+' · '+money(request.amount||0)});
  else if(status==='approved_to_pay')tasks.push({title:'อนุมัติครบแล้ว · รอผู้รับผิดชอบโอนเงิน',detail:String(request.purpose||'คำขอเบิกจ่าย')+' · '+money(request.amount||0)});
 }
 for(const payment of contributions||[]){
  if(payment.status==='pending')tasks.push({title:'รอเหรัญญิกตรวจสอบสลิปเงินสมทบ',detail:String(payment.period_title||'เงินสมทบรายสัปดาห์')+' · '+money(payment.amount||0)});
 }
 if(!tasks.length)return '';
 return '<section class="card" style="border:2px solid #e7b7ca;background:#fff8fb;margin-bottom:16px"><h2 style="margin:0 0 12px;color:#760d35;font-size:1.35rem"><i class="fa-solid fa-hourglass-half"></i> สถานะรายการที่กำลังรอตรวจสอบ</h2>'+
 tasks.map(task=>'<div style="padding:12px 14px;margin:8px 0;border-left:6px solid #b42355;border-radius:10px;background:#fff0f5"><div style="font-size:clamp(20px,3vw,28px);line-height:1.35;font-weight:850;color:#a20f49">'+esc(task.title)+'</div><div style="font-size:15px;color:#5f5660;margin-top:4px">'+esc(task.detail)+'</div></div>').join('')+'</section>';
}
async function renderFinance(){
 const data=await Promise.all([api('/accounts'),api('/transactions'),api('/projects')]);
 const accounts=data[0].items||[],tx=data[1].items||[],projects=data[2].items||[];
 const canWrite=['super_admin','treasurer'].includes(window.ssUser.role),canEditAccounts=window.ssUser.role==='super_admin',canManageBankDetails=['super_admin','treasurer'].includes(window.ssUser.role);
 const projectOptions='<option value="">ไม่ระบุโครงการ</option>'+projects.map(p=>'<option value="'+esc(p.id)+'">'+esc(p.name)+'</option>').join('');
 const opts=accounts.map(a=>'<option value="'+esc(a.id)+'">'+esc(a.bank_name+' — '+a.purpose)+'</option>').join('');
 const rows=tx.map(x=>{let links=[];if(x.proof_key)links.push('<a href="/api/transactions/proof/'+encodeURIComponent(x.id)+'" target="_blank" rel="noopener">ไฟล์ 1</a>');let extra=[];try{extra=JSON.parse(x.extra_proofs||'[]')}catch(_){}extra.forEach((file,index)=>links.push('<a href="/api/transactions/proof/'+encodeURIComponent(x.id)+'?attachment_id='+encodeURIComponent(file.id)+'" target="_blank" rel="noopener">ไฟล์ '+(index+2)+'</a>'));return '<tr><td>'+esc(x.transaction_date)+'</td><td>'+esc(x.description)+'</td><td>'+esc(x.category)+'</td><td>'+esc(x.type==='income'?'รายรับ':x.type==='expense'?'รายจ่าย':x.type)+'</td><td><span class="'+(x.type==='income'?'money-positive':x.type==='expense'?'money-negative':'money-neutral')+'">'+money(x.amount)+'</span></td><td>'+esc(x.bank_name)+'</td><td>'+ (links.join(' · ')||'—')+'</td><td>'+(canEditAccounts?'<button type="button" class="action danger" data-transaction-delete="'+esc(x.id)+'">ลบรายการ</button>':'—')+'</td></tr>'});
 const bankCards=accounts.map((a,index)=>'<div class="bank account-tone-'+(index%4)+'" style="border-left-color:'+esc(a.color||'#760d35')+'"><div><b>'+esc(a.bank_name)+'</b><small>'+esc(a.purpose)+'</small><small>ชื่อบัญชี: '+esc(a.account_name||'-')+'</small><small>เลขที่บัญชี: <strong>'+esc(a.account_number||'ยังไม่ได้ระบุ')+'</strong></small>'+(canManageBankDetails?'<button type="button" class="action" data-account-edit="'+esc(a.id)+'" style="margin-top:8px">แก้ไขข้อมูลบัญชี</button>':'')+(canEditAccounts?'<button type="button" class="action" data-account-balance="'+esc(a.id)+'" style="margin-top:8px">ปรับยอดคงเหลือ</button>':'')+'</div><b class="account-balance '+(Number(a.balance)<0?'money-negative':'money-positive')+'">'+money(a.balance)+'</b></div>').join('');
 page('การเงิน','ตรวจสอบยอดบัญชี บันทึกรายการ และจัดการข้อมูลบัญชีตามสิทธิ์',
 '<div class="grid-main"><section class="card" id="transactionEntryCard"><h3>บันทึกรายการการเงิน</h3><form id="txForm"><label>ประเภทรายการ</label><select class="field" name="type" required><option value="income">รายรับ</option><option value="expense">รายจ่าย</option></select><label>บัญชีธนาคาร</label><select class="field" name="account_id" required>'+opts+'</select><label>วันที่</label><input class="field" name="transaction_date" type="date" required value="'+new Date().toISOString().slice(0,10)+'"><label>หมวดหมู่</label><input class="field" name="category" required placeholder="เช่น ค่ากิจกรรม / ค่าวัสดุ"><label>รายละเอียด</label><input class="field" name="description" required placeholder="รายละเอียดรายการ"><label>โครงการ (ถ้ามี)</label><select class="field" name="project_id">'+projectOptions+'</select><label>จำนวนเงิน (บาท)</label><input class="field" name="amount" type="number" min="0.01" step="0.01" required><label>แนบหลักฐานทีละไฟล์ รายการจะแสดงด้านล่าง เพิ่มหรือลบได้ (ไม่บังคับ สูงสุด 10 ไฟล์ ไฟล์ละไม่เกิน 10 MB)</label><input class="field" name="proof" type="file" accept="image/jpeg,image/png,application/pdf"><button class="primary">บันทึกรายการ</button></form></section><section class="card"><h3>บัญชีธนาคารสาขา</h3>'+bankCards+(canEditAccounts?'<hr><h3>เพิ่มบัญชีธนาคาร</h3><form id="accountForm"><label>ธนาคาร</label><input class="field" name="bank_name" required placeholder="ชื่อธนาคาร"><label>ชื่อบัญชี</label><input class="field" name="account_name" required placeholder="ชื่อบัญชี"><label>เลขที่บัญชี</label><input class="field" name="account_number" inputmode="numeric" required pattern="[0-9-]{6,30}" placeholder="เลขที่บัญชี"><label>ชื่อแหล่งเงิน/วัตถุประสงค์</label><input class="field" name="purpose" required placeholder="เช่น เงินกองกลาง หรือ เงินกิจกรรม"><label>ผู้รับผิดชอบการโอนเงิน</label><select class="field" name="transfer_role"><option value="treasurer">เหรัญญิก</option><option value="vice_president">รองประธานสาขา</option></select><label>สีประจำบัญชี</label><input class="field" name="color" type="color" value="#3768b1"><label>ยอดเงินเริ่มต้น (บาท)</label><input class="field" name="opening_balance" type="number" min="0" step="0.01" value="0"><button class="primary">เพิ่มบัญชี</button></form>':'')+'</section></div><section class="card"><h3>รายการเคลื่อนไหวล่าสุด</h3>'+table(['วันที่','รายการ','หมวดหมู่','ประเภท','จำนวนเงิน','บัญชี','หลักฐาน','จัดการ'],rows)+'</section>');
 const txForm=document.getElementById('txForm');if(txForm){if(!canWrite)txForm.closest('.card').hidden=true;const queue=bindMultiFileQueue(txForm.querySelector('input[name="proof"]'),{allowedTypes:['image/jpeg','image/png','application/pdf']});txForm.onsubmit=async e=>{e.preventDefault();const fd=new FormData(txForm);if(queue)queue.appendTo(fd,'proof');try{const response=await fetch('/api/transactions',{method:'POST',body:fd});if(!response.ok){const d=await response.json().catch(()=>({}));throw new Error(d.message||'ไม่สามารถบันทึกรายการได้')}notify('บันทึกรายการเรียบร้อยแล้ว');await renderFinance()}catch(err){notify(err.message||'เกิดข้อผิดพลาด ไม่สามารถทำรายการได้','error')}}}
 const accountForm=document.getElementById('accountForm');if(accountForm)accountForm.onsubmit=async e=>{e.preventDefault();try{await api('/accounts',{method:'POST',body:JSON.stringify(Object.fromEntries(new FormData(accountForm)))});notify('เพิ่มบัญชีธนาคารเรียบร้อยแล้ว');renderFinance()}catch(err){notify(err.message||'ไม่สามารถเพิ่มบัญชีธนาคารได้','error')}};
 document.querySelectorAll('[data-account-edit]').forEach(button=>button.onclick=async()=>{const a=accounts.find(x=>x.id===button.dataset.accountEdit);if(!a)return;const result=await Swal.fire({title:'แก้ไขข้อมูลบัญชีธนาคาร',html:'<input id="swal-bank" class="swal2-input" placeholder="ธนาคาร" value="'+esc(a.bank_name)+'"><input id="swal-name" class="swal2-input" placeholder="ชื่อบัญชี" value="'+esc(a.account_name||'')+'"><input id="swal-number" class="swal2-input" placeholder="เลขที่บัญชี" value="'+esc(a.account_number||'')+'"><input id="swal-purpose" class="swal2-input" placeholder="ชื่อแหล่งเงิน/วัตถุประสงค์" value="'+esc(a.purpose)+'"><select id="swal-transfer-role" class="swal2-select"><option value="treasurer" '+((a.transfer_role||'treasurer')==='treasurer'?'selected':'')+'>เหรัญญิกเป็นผู้โอน</option><option value="vice_president" '+(a.transfer_role==='vice_president'?'selected':'')+'>รองประธานสาขาเป็นผู้โอน</option></select><label style="display:block;text-align:left;margin:10px 20px">สีประจำบัญชี</label><input id="swal-color" type="color" value="'+esc(a.color||'#3768b1')+'" style="width:90%;height:44px">',focusConfirm:false,showCancelButton:true,confirmButtonText:'บันทึก',cancelButtonText:'ยกเลิก',confirmButtonColor:'#760d35',preConfirm:()=>({id:a.id,bank_name:document.getElementById('swal-bank').value,account_name:document.getElementById('swal-name').value,account_number:document.getElementById('swal-number').value,purpose:document.getElementById('swal-purpose').value,transfer_role:document.getElementById('swal-transfer-role').value,color:document.getElementById('swal-color').value})});if(result.isConfirmed){try{await api('/accounts',{method:'PATCH',body:JSON.stringify(result.value)});notify('แก้ไขข้อมูลบัญชีเรียบร้อยแล้ว');renderFinance()}catch(err){notify(err.message||'ไม่สามารถแก้ไขบัญชีธนาคารได้','error')}}});
 document.querySelectorAll('[data-account-balance]').forEach(button=>button.onclick=async()=>{const a=accounts.find(x=>x.id===button.dataset.accountBalance);if(!a)return;const result=await Swal.fire({title:'ปรับยอดคงเหลือบัญชี',html:'<p>บัญชี '+esc(a.bank_name)+' · '+esc(a.purpose)+'</p><input id="swal-balance" type="number" step="0.01" class="swal2-input" value="'+(Number(a.balance||0)/100).toFixed(2)+'">',showCancelButton:true,confirmButtonText:'บันทึกยอดใหม่',cancelButtonText:'ยกเลิก',confirmButtonColor:'#760d35',preConfirm:()=>{const value=Number(document.getElementById('swal-balance').value);if(!Number.isFinite(value)){Swal.showValidationMessage('กรุณาระบุยอดเงินที่ถูกต้อง');return false}return{id:a.id,balance:value}}});if(result.isConfirmed){try{await api('/accounts',{method:'PATCH',body:JSON.stringify(result.value)});notify('ปรับยอดคงเหลือเรียบร้อยแล้ว');renderFinance()}catch(err){notify(err.message||'ไม่สามารถปรับยอดได้','error')}}});
 document.querySelectorAll('[data-transaction-delete]').forEach(button=>button.onclick=async()=>{const ok=await Swal.fire({icon:'warning',title:'ยืนยันการลบรายการเงินจริง',text:'รายการทางการเงินและหลักฐานแนบจะถูกลบถาวร และยอดบัญชีจะคำนวณใหม่',showCancelButton:true,confirmButtonText:'ลบรายการ',cancelButtonText:'ยกเลิก',confirmButtonColor:'#b42318'}).then(x=>x.isConfirmed);if(!ok)return;try{await api('/transactions',{method:'DELETE',body:JSON.stringify({id:button.dataset.transactionDelete})});notify('ลบรายการเรียบร้อยแล้ว');renderFinance()}catch(err){notify(err.message||'ไม่สามารถลบรายการได้','error')}});
}
async function renderDiscordPaymentCheckout(token='',reference=''){
 const paymentRef=String(reference||''),rawToken=String(token||'');
 page('กำลังตรวจสอบรายการชำระเงิน','กำลังตรวจสอบบัญชี Discord และยอดเงินสมทบของท่าน','<section class="card empty"><i class="fa-solid fa-spinner fa-spin"></i> กำลังตรวจสอบข้อมูล</section>');
 let data;
 try{data=await api('/discord/payment/intent?token='+encodeURIComponent(rawToken)+'&ref='+encodeURIComponent(paymentRef))}
 catch(error){
  page('ไม่สามารถเปิดรายการชำระเงินได้','กรุณากลับไปเริ่มรายการใหม่จาก Discord','<section class="card"><p class="money-negative">'+esc(error.message||'เกิดข้อผิดพลาด')+'</p><button class="action" id="discordPaymentBack">กลับไปยัง Discord</button></section>');
  const back=document.getElementById('discordPaymentBack');if(back)back.onclick=()=>location.assign('https://discord.com/channels/1588026575750955050/1588027076559118457');return;
 }
 const ref=String(data.payment_ref||paymentRef),returnUrl=String(data.discord_return_url||'https://discord.com/channels/1588026575750955050/1588027076559118457');
 const cancelButton='<button type="button" class="action danger" id="discordPaymentCancel" style="width:100%;margin-top:10px">ยกเลิกการทำรายการ</button>';
 const bindCancel=()=>{
  const button=document.getElementById('discordPaymentCancel');
  if(button)button.onclick=async()=>{
   button.disabled=true;
   try{
    await api('/discord/payment/cancel',{method:'POST',body:JSON.stringify({payment_ref:ref})});
    page('ยกเลิกการทำรายการแล้ว','ท่านสามารถกลับไปยัง Discord ได้','<section class="card"><p>ทำรายการไม่สำเร็จ ท่านยกเลิกการทำรายการ</p><button class="primary" id="discordPaymentReturn">กลับไปยัง Discord</button></section>');
    const back=document.getElementById('discordPaymentReturn');if(back)back.onclick=()=>location.assign(returnUrl);
    setTimeout(()=>location.assign(returnUrl),700);
   }catch(error){notify(error.message||'ไม่สามารถยกเลิกรายการได้','error');button.disabled=false}
  };
 };
 if(data.needs_link){
  page('เชื่อมต่อบัญชี Discord','เพื่อยืนยันว่าบัญชี SSFinance เป็นเจ้าของบัญชี Discord ที่เริ่มรายการนี้',
   '<section class="card" style="max-width:680px;margin:auto"><div style="text-align:center;padding:14px"><i class="fa-brands fa-discord" style="font-size:54px;color:#5865f2"></i><h2>ยังไม่ได้เชื่อมต่อบัญชี Discord</h2><p class="muted">กรุณาเชื่อมต่อบัญชี Discord ที่ใช้กดปุ่มชำระเงิน เพื่อดำเนินรายการต่อ</p><a class="primary" style="display:block;text-align:center;text-decoration:none" href="/api/discord/oauth/start?mode=link&payment_ref='+encodeURIComponent(ref)+'">เชื่อมต่อบัญชี Discord</a>'+cancelButton+'</div></section>');
  bindCancel();return;
 }
 if(data.mismatch){
  const replacement=data.can_replace
   ?'<a class="primary" style="display:block;text-align:center;text-decoration:none" href="/api/discord/oauth/start?mode=link&payment_ref='+encodeURIComponent(ref)+'&replace=1">เปลี่ยนบัญชีเชื่อมต่อ Discord</a>'
   :'<p class="money-negative">บัญชี Discord ต้นทางเชื่อมอยู่กับบัญชี SSFinance อื่นแล้ว กรุณาเข้าสู่ระบบด้วยบัญชี SSFinance ที่เชื่อมไว้เดิม</p>';
  page('ตรวจสอบบัญชี Discord','บัญชีที่เชื่อมต่อไม่ตรงกับบัญชีที่เริ่มรายการชำระเงิน',
   '<section class="card" style="max-width:680px;margin:auto"><div style="text-align:center;padding:16px"><i class="fa-solid fa-circle-xmark" style="font-size:56px;color:#b42318"></i><h2>บัญชีที่เชื่อมไว้ไม่ตรงกับบัญชีต้นทาง</h2><p class="muted">กรุณาเปลี่ยนบัญชีที่เชื่อมต่อ</p>'+replacement+cancelButton+'</div></section>');
  bindCancel();return;
 }
 const periods=Array.isArray(data.periods)?data.periods:[],account=data.transfer_account||null;
 if(!account){
  page('ยังไม่พร้อมรับชำระ','ผู้ดูแลระบบยังไม่ได้กำหนดบัญชีรับโอนเงินสมทบ','<section class="card"><p class="money-negative">กรุณาติดต่อผู้ดูแลระบบเพื่อกำหนดบัญชีรับโอน ก่อนเริ่มชำระเงิน</p>'+cancelButton+'</section>');
  bindCancel();return;
 }
 if(!periods.length){
  page('ไม่พบยอดเงินสมทบที่ต้องชำระ','ระบบตรวจสอบแล้วไม่พบยอดค้างที่สามารถส่งชำระได้','<section class="card"><p>ท่านอาจชำระครบแล้ว หรือมีรายการรอตรวจสอบอยู่</p>'+cancelButton+'</section>');
  bindCancel();return;
 }
 const options=periods.map(p=>'<option value="'+esc(p.period_id)+'" data-payable="'+Number(p.payable||0)+'">'+esc(p.title)+' — '+esc(p.week_start)+'</option>').join('');
 const logo='<img src="'+esc(data.logo_url||'/api/branding/logo')+'" alt="โลโก้สาขาสังคม" style="display:block;max-width:180px;max-height:100px;object-fit:contain;margin:0 auto 14px" onerror="this.style.display=&quot;none&quot;">';
 page('รายการชำระเงินสมทบ','ตรวจสอบยอดและแนบหลักฐานการโอนเงิน',
  '<section class="card" style="max-width:760px;margin:auto"><div style="text-align:center">'+logo+'<h2>รายการชำระเงินสมทบ</h2><p class="muted">'+esc(data.display_name||'สมาชิก')+'</p></div><form id="discordContributionPayForm">'+
  '<label>รอบเงินสมทบ</label><select class="field" id="discordContributionPeriod" name="period_id" required>'+options+'</select>'+
  '<label>จำนวนเงินที่ต้องชำระ</label><div id="discordContributionAmount" style="font-size:clamp(32px,7vw,44px);font-weight:900;color:#b42318;padding:12px 0">'+money(Number(periods[0].payable||0))+'</div>'+
  '<div style="padding:14px;border:1px solid var(--line);border-radius:12px;background:#fffafb;margin:12px 0"><h3 style="margin-top:0"><i class="fa-solid fa-building-columns"></i> บัญชีสำหรับโอนเงิน</h3><div><b>'+esc(account.bank_name||'-')+'</b></div><div>ชื่อบัญชี: <b>'+esc(account.account_name||'-')+'</b></div><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><span>เลขที่บัญชี: <b id="discordBankNumber">'+esc(account.account_number||'-')+'</b></span><button type="button" class="action" id="discordCopyBank"><i class="fa-regular fa-copy"></i> คัดลอก</button></div></div>'+
  '<label>แนบสลิปการโอน (JPG, PNG หรือ PDF ไม่เกิน 10 MB)</label><input class="field" type="file" name="proof" accept="image/jpeg,image/png,application/pdf" required>'+
  '<input type="hidden" name="discord_intent_hash" value="'+esc(ref)+'">'+
  '<button type="submit" class="primary" id="discordContributionPaySubmit" style="width:100%">ชำระเงิน</button>'+cancelButton+'</form></section>');
 const select=document.getElementById('discordContributionPeriod'),amount=document.getElementById('discordContributionAmount'),form=document.getElementById('discordContributionPayForm'),submit=document.getElementById('discordContributionPaySubmit');
 const updateAmount=()=>{const option=select.options[select.selectedIndex];amount.textContent=money(Number(option?.dataset.payable||0))};
 select.onchange=updateAmount;updateAmount();
 const copy=document.getElementById('discordCopyBank');
 if(copy)copy.onclick=async()=>{
  const value=String(account.account_number||'');if(!value)return;
  try{if(navigator.clipboard&&window.isSecureContext)await navigator.clipboard.writeText(value);else{const input=document.createElement('textarea');input.value=value;input.style.position='fixed';input.style.opacity='0';document.body.appendChild(input);input.select();if(!document.execCommand('copy'))throw new Error('copy failed');input.remove()}notify('คัดลอกเลขที่บัญชีแล้ว')}
  catch(_){notify('คัดลอกไม่สำเร็จ กรุณาคัดลอกเลขที่บัญชีด้วยตนเอง','error')}
 };
 bindCancel();
 form.onsubmit=async event=>{
  event.preventDefault();
  const file=form.elements.namedItem('proof')?.files?.[0];
  if(!file){notify('กรุณาแนบสลิปการโอนเงิน','error');return}
  if(file.size<=0||file.size>10*1024*1024||!['image/jpeg','image/png','application/pdf'].includes(file.type)){notify('ไฟล์ต้องเป็น JPG, PNG หรือ PDF และมีขนาดไม่เกิน 10 MB','error');return}
  submit.disabled=true;submit.textContent='กำลังส่งรายการ...';
  try{
   const response=await fetch('/api/contributions/pay',{method:'POST',credentials:'include',cache:'no-store',body:new FormData(form)});
   const result=await response.json().catch(()=>({}));
   if(!response.ok)throw new Error(result.message||'ไม่สามารถส่งรายการชำระเงินได้');
   let seconds=5;
   page('ส่งรายการชำระเงินสำเร็จ','กรุณารอการตรวจสอบจากผู้ดูแลระบบ',
    '<section class="card" style="max-width:620px;margin:auto;text-align:center;padding:28px"><i class="fa-solid fa-circle-check" style="font-size:64px;color:#16834a"></i><h2>ส่งรายการชำระเงินสำเร็จ</h2><p>กรุณารอการตรวจสอบ</p><p class="muted">ระบบจะกลับไปยัง Discord ใน <b id="discordPaymentCountdown">5</b> วินาที</p><button class="primary" id="discordPaymentReturn" style="width:100%">กลับไปยัง Discord</button></section>');
   const back=document.getElementById('discordPaymentReturn');if(back)back.onclick=()=>location.assign(returnUrl);
   const countdown=document.getElementById('discordPaymentCountdown');
   const timer=setInterval(()=>{seconds--;if(countdown)countdown.textContent=String(Math.max(0,seconds));if(seconds<=0){clearInterval(timer);location.assign(returnUrl)}},1000);
  }catch(error){notify(error.message||'ส่งรายการไม่สำเร็จ','error');submit.disabled=false;submit.textContent='ชำระเงิน'}
 };
}
async function renderContributions(){
 const isSuperAdmin=window.ssUser.role==='super_admin';
 const [d,bankData]=await Promise.all([api('/contributions'),isSuperAdmin?api('/accounts'):Promise.resolve({items:[]})]);
 const periods=d.periods||[],payments=d.payments||[],settings=d.settings||{},memberBalances=d.member_balances||[],bankAccounts=bankData.items||[],transferAccount=d.transfer_account||null;
 const isReviewer=['super_admin','treasurer'].includes(window.ssUser.role),canCreate=['super_admin','treasurer'].includes(window.ssUser.role);
 const statusLabel={pending:'รอตรวจสอบ',approved:'ชำระเรียบร้อย',rejected:'ไม่อนุมัติ'};
 const pRows=periods.map(p=>'<tr><td>'+esc(p.title)+'</td><td>'+esc(p.week_start)+'</td><td>'+esc(p.due_at)+'</td><td>'+money(p.amount)+'</td><td><span class="money-positive">'+money(p.my_paid||0)+'</span></td><td><span class="money-negative">'+money(p.my_due||0)+'</span></td><td><span class="money-negative">'+money(p.late_fee||0)+'</span></td><td><span style="color:#b97717;font-weight:700">'+money(p.my_pending||0)+'</span></td><td><strong style="color:#c62828;font-size:1.08rem">'+money(p.my_total_due||0)+'</strong></td><td>'+(p.settled_at?'<span class="money-positive">ยืนยันครบแล้ว</span>':p.pending_review?'<span style="color:#9a6700;font-weight:700">พักค่าปรับระหว่างตรวจสลิป</span>':Number(p.my_total_due||0)>0?'คิดค่าปรับต่อเนื่อง':'—')+'</td>'+(isSuperAdmin?'<td><button class="action danger" type="button" data-period-delete="'+esc(p.id)+'">ลบรอบนี้</button></td>':'')+'</tr>');
 const payRows=payments.map(p=>'<tr><td>'+esc(p.member_name||'ฉัน')+'</td><td>'+esc(p.period_title)+'</td><td><span class="money-positive">'+money(p.amount)+'</span></td><td>'+esc(statusLabel[p.status]||p.status)+'</td><td>'+esc(p.submitted_at||'-')+'</td><td>'+esc(p.reviewed_at||'-')+'</td><td>'+(p.proof_key?'<a href="/api/contributions/proof/'+encodeURIComponent(p.id)+'" target="_blank" rel="noopener">ดูหลักฐาน</a>':'—')+'</td><td>'+(p.status==='pending'&&isReviewer?'<button class="action" data-pay="'+esc(p.id)+'" data-decision="approved">ยืนยันชำระ</button> <button class="action danger" data-pay="'+esc(p.id)+'" data-decision="rejected">ไม่อนุมัติ</button>':'')+(isSuperAdmin?'<button class="action danger" data-contribution-delete="'+esc(p.id)+'">ลบรายการ</button>':'')+'</td></tr>');
 const historyByMonth=new Map();
 for(const payment of payments){
  const weekDate=String(payment.period_due_at||payment.submitted_at||'').slice(0,10),monthKey=weekDate.slice(0,7);
  if(monthKey.length!==7||Number.isNaN(Date.parse(monthKey+'-01T00:00:00Z')))continue;
  const weekNo=Math.min(5,Math.max(1,Math.ceil(Number(weekDate.slice(8,10))/7)));
  if(!historyByMonth.has(monthKey))historyByMonth.set(monthKey,new Map());
  const monthWeeks=historyByMonth.get(monthKey);if(!monthWeeks.has(weekNo))monthWeeks.set(weekNo,[]);
  monthWeeks.get(weekNo).push(payment);
 }
 const monthHistoryHtml=[...historyByMonth.entries()].sort((a,b)=>b[0].localeCompare(a[0])).map(([monthKey,weeks])=>{
  const monthDate=new Date(monthKey+'-01T12:00:00Z'),monthLabel=monthDate.toLocaleDateString('th-TH',{timeZone:'Asia/Bangkok',month:'long',year:'numeric'});
  const weekHtml=[...weeks.entries()].sort((a,b)=>a[0]-b[0]).map(([weekNo,weekPayments])=>{
   const rows=weekPayments.map(payment=>payRows[payments.indexOf(payment)]||'');
   return '<details style="margin:8px 0;padding:10px;border:1px solid #eee1e7;border-radius:10px"><summary style="cursor:pointer;font-weight:700;color:#760d35">สัปดาห์ที่ '+weekNo+' ('+weekPayments.length+' รายการ)</summary>'+table(['สมาชิก','รอบเงินสมทบ','จำนวนเงิน','สถานะ','วันที่ส่ง','วันที่ตรวจสอบ','หลักฐาน','การดำเนินการ'],rows)+'</details>';
  }).join('');
  const count=[...weeks.values()].reduce((sum,items)=>sum+items.length,0);
  return '<details open style="margin:12px 0;padding:12px;border:1px solid #ead8e0;border-radius:12px"><summary style="cursor:pointer;font-size:1.05rem;font-weight:800;color:#760d35">เดือน'+monthLabel+' ('+count+' รายการ)</summary>'+weekHtml+'</details>';
 }).join('')||'<div class="empty">ยังไม่มีประวัติการส่งเงินสมทบ</div>';
 const nextMonday=nextDueAt(1,'23:59').slice(0,10),nextWednesdayDate=(()=>{const date=new Date(nextMonday+'T00:00:00');date.setDate(date.getDate()+2);return date.getFullYear()+'-'+String(date.getMonth()+1).padStart(2,'0')+'-'+String(date.getDate()).padStart(2,'0')})(),nextWednesday=nextWednesdayDate+'T'+String(settings.contribution_due_time||'23:59');
 const createForm=canCreate?'<section class="card"><h3>กำหนดรอบเงินสมทบประจำสัปดาห์</h3><p class="muted">เริ่มรอบทุกวันจันทร์ กำหนดชำระภายในวันพุธ และเริ่มคิดค่าปรับวันละ 5 บาทในวันพฤหัสบดี</p><form id="periodForm"><label>ชื่อรอบ</label><input class="field" name="title" required placeholder="เช่น เงินสมทบสัปดาห์วันที่ '+nextMonday+'"><label>วันที่เริ่มรอบ (วันจันทร์)</label><input class="field" type="date" name="week_start" required value="'+nextMonday+'" readonly><label>กำหนดชำระ (วันพุธ)</label><input class="field" type="datetime-local" name="due_at" required value="'+nextWednesday+'" readonly><label>ยอดเงินสมทบ (บาท)</label><input class="field" type="number" name="amount" min="0.01" step="0.01" required value="'+esc(settings.contribution_amount||'0')+'"><button class="primary">สร้างรอบเงินสมทบ</button></form></section>':'';
 const bankAccountSettingsCard=isSuperAdmin?'<section class="card"><h3>กำหนดบัญชีรับโอนเงินสมทบ</h3><p class="muted">เลือกบัญชีจากรายการบัญชีธนาคารที่เพิ่มไว้ในเมนูการเงิน สมาชิกจะเห็นบัญชีนี้ในหน้าส่งหลักฐานการชำระเงินสมทบ</p><form id="contributionBankForm"><label>บัญชีรับโอนเงินสมทบ</label><select class="field" name="account_id" required><option value="">เลือกบัญชีธนาคาร</option>'+bankAccounts.map(a=>'<option value="'+esc(a.id)+'" '+(transferAccount&&transferAccount.id===a.id?'selected':'')+'>'+esc(a.bank_name+' · '+a.account_name+' · '+a.account_number+' · '+a.purpose)+'</option>').join('')+'</select><button class="primary" '+(bankAccounts.length?'':'disabled')+'>บันทึกบัญชีรับโอน</button></form>'+(transferAccount?'<div style="margin-top:12px;padding:14px;border-radius:12px;background:#fff5f8"><b>บัญชีที่กำหนดอยู่ในขณะนี้</b><div style="font-size:1.1rem;font-weight:800;color:#760d35">'+esc(transferAccount.bank_name)+'</div><div>ชื่อบัญชี: '+esc(transferAccount.account_name)+'</div><div>เลขที่บัญชี: <strong>'+esc(transferAccount.account_number)+'</strong> <button type="button" class="action" data-copy-account="'+esc(transferAccount.account_number)+'" title="คัดลอกเลขที่บัญชี"><i class="fa-regular fa-copy" aria-hidden="true"></i></button></div></div>':'<p class="muted" style="margin-top:10px">ยังไม่ได้กำหนดบัญชีรับโอน สมาชิกจะยังส่งหลักฐานไม่ได้จนกว่าจะเลือกบัญชี</p>')+'</section>':'';
 const transferInfo=transferAccount?'<section class="card" style="border:2px solid #ead4df"><h3><i class="fa-solid fa-building-columns"></i> บัญชีสำหรับโอนเงินสมทบ</h3><div style="font-size:1.2rem;font-weight:800;color:#760d35">'+esc(transferAccount.bank_name)+'</div><div style="font-size:1.08rem;margin-top:6px">ชื่อบัญชี: <strong>'+esc(transferAccount.account_name)+'</strong></div><div style="font-size:clamp(22px,5vw,30px);font-weight:900;letter-spacing:.4px;margin-top:8px;color:#20202a">เลขที่บัญชี: '+esc(transferAccount.account_number)+'</div><button type="button" class="action" id="copyContributionAccount" aria-label="คัดลอกเลขที่บัญชี" title="คัดลอกเลขที่บัญชี" style="display:inline-flex;align-items:center;gap:6px;margin:8px 0"><i class="fa-regular fa-copy" aria-hidden="true"></i> คัดลอกเลขที่บัญชี</button><div class="muted">วัตถุประสงค์: '+esc(transferAccount.purpose)+'</div></section>':'<section class="card"><h3>บัญชีสำหรับโอนเงินสมทบ</h3><p style="color:#b42318;font-weight:700">ผู้ดูแลระบบยังไม่ได้กำหนดบัญชีรับโอน กรุณาติดต่อผู้ดูแลก่อนส่งหลักฐาน</p></section>';
 const payablePeriods=periods.map(p=>({...p,payable:Math.max(0,Number(p.my_total_due||0)-Number(p.my_pending||0))})).filter(p=>p.payable>0);
 const firstPayable=payablePeriods[0];
 const payForm=firstPayable?'<section class="card"><h3>ส่งหลักฐานการชำระเงินสมทบ</h3><form id="payForm"><label>สัปดาห์ที่ชำระ</label><select class="field" name="period_id" id="contributionPeriodSelect" required>'+payablePeriods.map(p=>'<option value="'+esc(p.id)+'" data-payable-cents="'+p.payable+'" '+(p.id===firstPayable.id?'selected':'')+'>'+esc(p.title)+' — '+esc(p.week_start)+'</option>').join('')+'</select><label>ยอดเงินที่ต้องโอน</label><div id="fixedContributionAmount" style="font-size:clamp(30px,7vw,40px);font-weight:900;color:#b42318;line-height:1.2;padding:14px 0">'+money(firstPayable.payable)+'</div><input type="hidden" name="amount" id="fixedContributionAmountInput" value="'+(firstPayable.payable/100).toFixed(2)+'"><label>แนบสลิปการโอน (JPG, PNG หรือ PDF ไม่เกิน 10 MB)</label><input class="field" type="file" name="proof" accept="image/jpeg,image/png,application/pdf" required><button class="primary" '+(transferAccount?'':'disabled')+'>ส่งหลักฐานให้เหรัญญิกตรวจสอบ</button></form></section>':'<section class="card"><p class="muted">ไม่มีสัปดาห์ที่มียอดเงินรอโอนในขณะนี้ หากมีสลิปที่รอตรวจสอบ ระบบจะกันยอดดังกล่าวไว้เพื่อป้องกันการส่งซ้ำ</p></section>';
 const reminderCard=isReviewer?'<section class="card"><h3>ทวงเงินสมทบสมาชิก</h3><p class="muted">ระบบจะแจ้งเตือนอัตโนมัติทุกวันเวลา 09:00 น. และ 19:00 น. พร้อมยอดเงินต้นและค่าปรับสะสม</p><button type="button" class="action danger" id="remindAllMembers" '+(memberBalances.length?'':'disabled')+'>ทวงสมาชิกที่ยังค้างทั้งหมด ('+memberBalances.length+' คน)</button>'+table(['สมาชิก','เงินต้นค้าง','ค่าปรับสะสม','ยอดค้างรวม','รอตรวจสอบ','ดำเนินการ'],memberBalances.map(person=>'<tr><td>'+esc(person.name)+'</td><td><span class="money-negative">'+money(person.principal_due)+'</span></td><td><span class="money-negative">'+money(person.fee_due)+'</span></td><td><b class="money-negative">'+money(person.total_due)+'</b></td><td>'+money(person.pending||0)+'</td><td><button class="action" type="button" data-remind-member="'+esc(person.user_id)+'">ทวงรายบุคคล</button>'+(isSuperAdmin?' <button class="action danger" type="button" data-member-debt-delete="'+esc(person.user_id)+'">ลบยอดค้าง</button>':'')+'</td></tr>'))+'</section>':'';
 page('เงินสมทบสาขา','กำหนดชำระทุกวันพุธ เริ่มคิดค่าปรับวันพฤหัสบดี วันละ 5 บาทจนกว่าเหรัญญิกจะยืนยันครบ',createForm+bankAccountSettingsCard+(!isReviewer?transferInfo+payForm:'')+reminderCard+'<section class="card"><h3>ยอดเงินสมทบรายสัปดาห์</h3>'+table(['สัปดาห์','วันที่เริ่ม','ครบกำหนด','ยอดที่กำหนด','ชำระแล้ว','เงินต้นค้าง','ค่าปรับค้าง','รอตรวจสอบ','ยอดรวมที่ต้องจ่าย','สถานะค่าปรับ',...(isSuperAdmin?['จัดการ']:[])],pRows)+'</section><section class="card"><h3>'+(isReviewer?'ประวัติการส่งเงินสมทบของสมาชิก':'ประวัติการส่งเงินสมทบของฉัน')+'</h3><p class="muted">จัดกลุ่มตามเดือน และแบ่งเป็นสัปดาห์ที่ 1–5 ภายในแต่ละเดือน</p>'+monthHistoryHtml+'</section>');
 const pf=document.getElementById('periodForm');if(pf){
 let submitting=false;
 pf.onsubmit=async e=>{
  e.preventDefault();
  if(submitting)return;
  submitting=true;
  const button=pf.querySelector('button[type="submit"],button:not([type])'),buttonLabel=button?.textContent||'สร้างรอบเงินสมทบ';
  if(button){button.disabled=true;button.textContent='กำลังสร้างรอบเงินสมทบ...'}
  try{
   const result=await api('/contributions',{method:'POST',body:JSON.stringify(Object.fromEntries(new FormData(pf)))});
   notify(result.already_created?'รอบเงินสมทบนี้ถูกบันทึกไว้แล้ว ระบบไม่ได้สร้างซ้ำ':'สร้างรอบเงินสมทบเรียบร้อยแล้ว');
   await renderContributions();
  }catch(err){
   notify(err.message||'ไม่สามารถสร้างรอบเงินสมทบได้','error');
   if(String(err.message||'').includes('API /contributions (409)')){
    try{await renderContributions()}catch(_){}
   }
  }finally{
   submitting=false;
   if(button?.isConnected){button.disabled=false;button.textContent=buttonLabel}
  }
 };
}
 const bankForm=document.getElementById('contributionBankForm');if(bankForm)bankForm.onsubmit=async e=>{e.preventDefault();const button=bankForm.querySelector('button');button.disabled=true;try{await api('/contributions/bank-account',{method:'POST',body:JSON.stringify(Object.fromEntries(new FormData(bankForm)))});notify('บันทึกบัญชีรับโอนเงินสมทบแล้ว');renderContributions()}catch(error){notify(error.message||'ไม่สามารถกำหนดบัญชีรับโอนได้','error')}finally{button.disabled=false}};
 const fixedSelect=document.getElementById('contributionPeriodSelect'),fixedAmount=document.getElementById('fixedContributionAmount'),fixedInput=document.getElementById('fixedContributionAmountInput');if(fixedSelect&&fixedAmount&&fixedInput){const refreshAmount=()=>{const option=fixedSelect.options[fixedSelect.selectedIndex],cents=Number(option?.dataset.payableCents||0);fixedAmount.textContent=money(cents);fixedInput.value=(cents/100).toFixed(2)};fixedSelect.onchange=refreshAmount;refreshAmount()}
 const copyAccountButton=document.getElementById('copyContributionAccount');
 if(copyAccountButton)copyAccountButton.onclick=async()=>{const value=String(transferAccount?.account_number||'');if(!value)return;try{if(navigator.clipboard&&window.isSecureContext)await navigator.clipboard.writeText(value);else{const temp=document.createElement('textarea');temp.value=value;temp.style.position='fixed';temp.style.opacity='0';document.body.appendChild(temp);temp.select();if(!document.execCommand('copy'))throw new Error('copy failed');temp.remove()}notify('คัดลอกเลขที่บัญชีเรียบร้อยแล้ว')}catch(_){notify('ไม่สามารถคัดลอกได้ กรุณาจดเลขที่บัญชีด้วยตนเอง','error')}};
 document.querySelectorAll('[data-copy-account]').forEach(button=>button.onclick=async()=>{try{const value=button.dataset.copyAccount;if(navigator.clipboard&&window.isSecureContext)await navigator.clipboard.writeText(value);else{const temp=document.createElement('textarea');temp.value=value;temp.style.position='fixed';temp.style.opacity='0';document.body.appendChild(temp);temp.select();if(!document.execCommand('copy'))throw new Error('copy failed');temp.remove()}notify('คัดลอกเลขที่บัญชีเรียบร้อยแล้ว')}catch(_){notify('ไม่สามารถคัดลอกได้ กรุณาจดเลขที่บัญชีด้วยตนเอง','error')}});
 const sf=document.getElementById('payForm');if(sf)sf.onsubmit=async e=>{e.preventDefault();const button=sf.querySelector('button[type="submit"],button:not([type])');if(button)button.disabled=true;try{const response=await fetch('/api/contributions/pay',{method:'POST',body:new FormData(sf)});if(!response.ok){const d=await response.json().catch(()=>({}));throw new Error(d.message||'ไม่สามารถส่งหลักฐานได้')}notify('ส่งหลักฐานเรียบร้อยแล้ว รอเหรัญญิกตรวจสอบ');renderContributions()}catch(err){notify(err.message||'เกิดข้อผิดพลาด ไม่สามารถทำรายการได้','error');if(button)button.disabled=false}};
 document.querySelectorAll('[data-pay]').forEach(button=>button.onclick=async()=>{let note='';if(button.dataset.decision==='rejected'){const result=await Swal.fire({title:'เหตุผลที่ไม่อนุมัติ',input:'textarea',inputPlaceholder:'ระบุเหตุผลให้สมาชิกทราบ',showCancelButton:true,confirmButtonText:'บันทึกผล',cancelButtonText:'ยกเลิก',confirmButtonColor:'#760d35'});if(!result.isConfirmed)return;note=result.value||''}try{await api('/contributions/review',{method:'POST',body:JSON.stringify({payment_id:button.dataset.pay,status:button.dataset.decision,note})});notify('บันทึกผลการตรวจสอบแล้ว');renderContributions()}catch(err){notify(err.message||'ไม่สามารถตรวจสอบรายการได้','error')}});
 const remindAll=document.getElementById('remindAllMembers');if(remindAll)remindAll.onclick=async()=>{const confirm=await Swal.fire({icon:'warning',title:'ยืนยันการทวงเงินสมทบทั้งหมด',text:'ระบบจะแจ้งเตือนสมาชิกที่ยังมียอดค้างชำระทุกคน',showCancelButton:true,confirmButtonText:'ทวงทั้งหมด',cancelButtonText:'ยกเลิก',confirmButtonColor:'#760d35'}).then(x=>x.isConfirmed);if(!confirm)return;remindAll.disabled=true;try{const result=await api('/contributions/remind',{method:'POST',body:JSON.stringify({all:true})});notify('ส่งการทวงเงินแล้ว '+result.sent+' คน')}catch(error){notify(error.message||'ไม่สามารถทวงเงินได้','error')}finally{remindAll.disabled=false}};
 document.querySelectorAll('[data-remind-member]').forEach(button=>button.onclick=async()=>{const confirm=await Swal.fire({icon:'question',title:'ยืนยันการทวงเงินสมาชิก',text:'ส่งการแจ้งเตือนไปยังสมาชิกที่เลือก',showCancelButton:true,confirmButtonText:'ทวงเงิน',cancelButtonText:'ยกเลิก',confirmButtonColor:'#760d35'}).then(x=>x.isConfirmed);if(!confirm)return;button.disabled=true;try{const result=await api('/contributions/remind',{method:'POST',body:JSON.stringify({user_id:button.dataset.remindMember})});notify('ส่งการทวงเงินแล้ว '+result.sent+' คน')}catch(error){notify(error.message||'ไม่สามารถทวงเงินได้','error')}finally{button.disabled=false}});
 document.querySelectorAll('[data-member-debt-delete]').forEach(button=>button.onclick=async()=>{const member=memberBalances.find(x=>x.user_id===button.dataset.memberDebtDelete);if(!member)return;const ok=await Swal.fire({icon:'warning',title:'ยืนยันลบยอดค้างของสมาชิก',html:'ต้องการลบยอดค้างทั้งหมดของ <strong>'+esc(member.name)+'</strong> จำนวน '+money(member.total_due)+' หรือไม่<br><span style="color:#b42318">รอบที่เลือกจะไม่เรียกเก็บเงิน ไม่คิดค่าปรับ และลบประวัติชำระที่เกี่ยวข้องออกถาวร</span>',showCancelButton:true,confirmButtonText:'ลบยอดค้างถาวร',cancelButtonText:'ยกเลิก',confirmButtonColor:'#b42318'}).then(x=>x.isConfirmed);if(!ok)return;button.disabled=true;try{await api('/contributions/member-debt',{method:'DELETE',body:JSON.stringify({user_id:button.dataset.memberDebtDelete})});notify('ลบยอดค้างของสมาชิกเรียบร้อยแล้ว');renderContributions()}catch(error){notify(error.message||'ไม่สามารถลบยอดค้างได้','error');button.disabled=false}});
 document.querySelectorAll('[data-period-delete]').forEach(button=>button.onclick=async()=>{const period=periods.find(x=>x.id===button.dataset.periodDelete);if(!period)return;const ok=await Swal.fire({icon:'warning',title:'ยืนยันลบรอบเงินสมทบ',html:'ต้องการลบรอบ <strong>'+esc(period.title)+'</strong> วันที่ '+esc(period.week_start)+' หรือไม่<br><span style="color:#b42318">รอบนี้ หลักฐานชำระ รายการบัญชี ยอดค้าง และค่าปรับของสมาชิกทุกคนจะถูกลบถาวร</span>',showCancelButton:true,confirmButtonText:'ลบรอบนี้ถาวร',cancelButtonText:'ยกเลิก',confirmButtonColor:'#b42318'}).then(x=>x.isConfirmed);if(!ok)return;button.disabled=true;try{await api('/contributions/period',{method:'DELETE',body:JSON.stringify({id:period.id})});notify('ลบรอบเงินสมทบเรียบร้อยแล้ว');renderContributions()}catch(error){notify(error.message||'ไม่สามารถลบรอบเงินสมทบได้','error');button.disabled=false}});
 document.querySelectorAll('[data-contribution-delete]').forEach(button=>button.onclick=async()=>{const payment=payments.find(x=>x.id===button.dataset.contributionDelete);if(!payment)return;const ok=await Swal.fire({icon:'warning',title:'ยืนยันลบรายการชำระเงินสมทบ',html:'ต้องการลบรายการของ <strong>'+esc(payment.member_name||'สมาชิก')+'</strong> ในรอบ <strong>'+esc(payment.period_title)+'</strong> หรือไม่<br><span style="color:#b42318">รายการชำระทั้งหมดของสมาชิกในรอบนี้ หลักฐาน และยอดค้าง/ค่าปรับที่เหลือจะถูกยกเลิกถาวร</span>',showCancelButton:true,confirmButtonText:'ลบรายการถาวร',cancelButtonText:'ยกเลิก',confirmButtonColor:'#b42318'}).then(x=>x.isConfirmed);if(!ok)return;button.disabled=true;try{await api('/contributions/payment',{method:'DELETE',body:JSON.stringify({id:payment.id})});notify('ลบรายการชำระและยอดค้างที่เกี่ยวข้องแล้ว');renderContributions()}catch(error){notify(error.message||'ไม่สามารถลบรายการได้','error');button.disabled=false}});
}
async function renderReimbursements(){
 const role=window.ssUser.role,isMember=role==='member',isSuper=role==='super_admin';
 const [requestData,accountData]=await Promise.all([api('/reimbursements'),api('/accounts')]);
 const rows=requestData.items||[],accounts=accountData.items||[];
 const status={pending_treasurer:'รอเหรัญญิกอนุมัติ',pending_vice_president:'รอรองประธานอนุมัติ',pending_president:'รอประธานสาขาอนุมัติ',approved_to_pay:'อนุมัติครบแล้ว รอโอนเงิน',paying:'กำลังบันทึกการจ่าย',paid:'จ่ายเงินแล้ว',rejected:'ไม่อนุมัติ'};
 const roleNames={treasurer:'เหรัญญิก',vice_president:'รองประธานสาขา',president:'ประธานสาขา'};
 const proofLinks=(primary,extraJson,base,label)=>{
  const links=[];if(primary)links.push('<a href="'+base+'" target="_blank" rel="noopener">'+label+' 1</a>');
  let extras=[];try{extras=JSON.parse(extraJson||'[]')}catch(_){}
  extras.forEach((file,index)=>links.push('<a href="'+base+'&attachment_id='+encodeURIComponent(file.id)+'" target="_blank" rel="noopener">'+label+' '+(index+2)+'</a>'));
  return links.join(' · ')||'—';
 };
 const rowsHtml=rows.map(x=>{
  let actions='';
  const stageRole=String(x.status||'').startsWith('pending_')?String(x.status).slice(8):'';
  if(['treasurer','vice_president','president'].includes(stageRole)&&role===stageRole&&x.requester_id!==window.ssUser.id){
   actions='<button class="action" data-request="'+esc(x.id)+'" data-action="approve">อนุมัติ ('+roleNames[stageRole]+')</button> <button class="action danger" data-request="'+esc(x.id)+'" data-action="reject">ไม่อนุมัติ</button>';
  }else if(isSuper&&String(x.status||'').startsWith('pending_')){
   actions='<span class="muted">รอ'+roleNames[stageRole]+'</span>';
  }
  if(x.status==='approved_to_pay'&&(isSuper||role===x.transfer_role)){
   const legacyAccount=x.source_account_id?'<small class="muted">แหล่งเงิน: '+esc(x.source_bank_name||'')+' — '+esc(x.source_purpose||'')+'</small>':'<select class="field" data-legacy-account-for="'+esc(x.id)+'">'+accounts.map(a=>'<option value="'+esc(a.id)+'">'+esc(a.bank_name+' — '+a.purpose)+'</option>').join('')+'</select>';
   actions=(actions?actions+'<br>':'')+legacyAccount+'<input type="file" class="field" data-payment-proof-for="'+esc(x.id)+'" accept="image/jpeg,image/png,application/pdf" aria-label="เพิ่มหลักฐานการจ่ายทีละไฟล์"><button class="action" data-request="'+esc(x.id)+'" data-action="pay">บันทึกการโอนเงินจริง ('+(x.transfer_role==='vice_president'?'รองประธาน':'เหรัญญิก')+')</button>';
  }
  if(isSuper)actions+=(actions?'<br>':'')+'<button class="action danger" data-reimbursement-delete="'+esc(x.id)+'">ลบคำขอและหลักฐาน</button>';
  const approvers=[['treasurer',x.treasurer_name,x.treasurer_id],['vice_president',x.vice_president_name,x.vice_president_id],['president',x.president_name,x.president_id]].map(([role,name,id])=>role===x.requester_role?roleNames[role]+': ผู้ขอเบิก (ข้ามขั้นอนุมัติตนเอง)':roleNames[role]+': '+(name||'รออนุมัติ')).join(' · ');
  const source=esc(x.source_bank_name?x.source_bank_name+' — '+x.source_purpose:'ยังไม่ระบุแหล่งเงิน (คำขอเดิม)');
  return '<tr><td>'+esc(x.requester_name)+'</td><td>'+esc(x.recipient_name||'-')+'</td><td>'+esc(x.purpose)+'</td><td><span class="money-negative">'+money(x.amount)+'</span></td><td>'+esc(status[x.status]||x.status)+'</td><td>'+source+(x.transfer_role?' <small class="muted">(ผู้โอน: '+(x.transfer_role==='vice_president'?'รองประธาน':'เหรัญญิก')+')</small>':'')+'</td><td>'+approvers+'</td><td>'+proofLinks(x.proof_key,x.request_attachments,'/api/reimbursements/proof/'+encodeURIComponent(x.id)+'?kind=request','เอกสารคำขอ')+' · '+proofLinks(x.payment_proof_key,x.payment_attachments,'/api/reimbursements/proof/'+encodeURIComponent(x.id)+'?kind=payment','หลักฐานจ่าย')+'</td><td>'+actions+'</td></tr>';
 });
 const sourceOptions=accounts.map(a=>'<option value="'+esc(a.id)+'">'+esc(a.bank_name+' — '+a.purpose+' ('+(a.transfer_role==='vice_president'?'รองประธานเป็นผู้โอน':'เหรัญญิกเป็นผู้โอน')+')')+'</option>').join('');
 const createForm='<section class="card"><h3>ส่งคำขอเบิกจ่าย</h3><form id="requestForm"><label>วัตถุประสงค์</label><input class="field" name="purpose" placeholder="วัตถุประสงค์การเบิก" required><label>ชื่อผู้รับเงิน / โอนให้ใคร</label><input class="field" name="recipient_name" placeholder="ระบุชื่อผู้รับเงิน" required><label>จำนวนเงิน (บาท)</label><input class="field" name="amount" type="number" min="0.01" step="0.01" placeholder="จำนวนเงิน" required><label>ขอเบิกจากแหล่งเงิน / บัญชี</label><select class="field" name="source_account_id" required><option value="">เลือกแหล่งเงิน</option>'+sourceOptions+'</select><label>วันที่ขอเบิก</label><input class="field" name="requested_date" type="date" value="'+new Date().toISOString().slice(0,10)+'" required><label>แนบเอกสารประกอบทีละไฟล์ รายการจะแสดงด้านล่าง สามารถเพิ่มหรือลบได้ (JPG, PNG หรือ PDF สูงสุด 10 ไฟล์ ไฟล์ละไม่เกิน 10 MB)</label><input class="field" name="proof" type="file" accept="image/jpeg,image/png,application/pdf" required><button class="primary" '+(accounts.length?'':'disabled')+'>ส่งคำขอเบิกจ่าย</button></form></section>';
 const memberReviewPanel=isMember?memberReviewStatusPanel(rows,[]):'';
 page('เบิกจ่าย / ขออนุมัติ','ระบุแหล่งเงินตั้งแต่ต้นทาง แยกผู้รับผิดชอบการโอนออกจากลำดับอนุมัติ',memberReviewPanel+createForm+'<section class="card"><h3>'+(isMember?'คำขอเบิกจ่ายของฉัน':'รายการคำขอเบิกจ่าย')+'</h3>'+table(['ผู้ขอ','ผู้รับเงิน','วัตถุประสงค์','จำนวนเงิน','สถานะ','แหล่งเงิน/ผู้โอน','ผลการอนุมัติ','เอกสาร','การดำเนินการ'],rowsHtml)+'</section>');
 const form=document.getElementById('requestForm');if(form){const queue=bindMultiFileQueue(form.querySelector('input[name="proof"]'),{allowedTypes:['image/jpeg','image/png','application/pdf']});form.onsubmit=async e=>{e.preventDefault();if(!queue||!queue.count()){notify('กรุณาแนบเอกสารประกอบอย่างน้อย 1 ไฟล์','error');return}const submit=form.querySelector('button[type="submit"],button:not([type])');if(submit){submit.disabled=true;submit.textContent='กำลังส่งคำขอและอัปโหลดไฟล์…'}const fd=new FormData(form);queue.appendTo(fd,'proof');try{const response=await fetch('/api/reimbursements',{method:'POST',body:fd,credentials:'include'});if(!response.ok){const d=await response.json().catch(()=>({}));throw new Error(d.message||'ไม่สามารถส่งคำขอได้')}const result=await response.json();notify('ส่งคำขอเบิกจ่ายพร้อมเอกสาร '+Number(result.proof_count||queue.count())+' ไฟล์แล้ว');await renderReimbursements()}catch(err){notify(err.message||'เกิดข้อผิดพลาด ไม่สามารถทำรายการได้','error')}finally{if(submit){submit.disabled=false;submit.textContent='ส่งคำขอเบิกจ่าย'}}}}
 document.querySelectorAll('[data-payment-proof-for]').forEach(input=>bindMultiFileQueue(input,{allowedTypes:['image/jpeg','image/png','application/pdf']}));
 document.querySelectorAll('[data-request]').forEach(button=>button.onclick=async()=>{const id=button.dataset.request,action=button.dataset.action;try{
  if(action==='pay'){
   const fd=new FormData();fd.set('request_id',id);fd.set('action','pay');
   const legacy=document.querySelector('[data-legacy-account-for="'+id+'"]'),proof=document.querySelector('[data-payment-proof-for="'+id+'"]');
   if(legacy)fd.set('account_id',legacy.value);const queue=proof?proof._multiFileQueueApi:null;if(queue)queue.appendTo(fd,'proof');
   const response=await fetch('/api/reimbursements/action',{method:'POST',body:fd});if(!response.ok){const d=await response.json().catch(()=>({}));throw new Error(d.message||'ไม่สามารถบันทึกการจ่ายได้')}
  }else{let note='';if(action==='reject'){const result=await Swal.fire({title:'เหตุผลที่ตีกลับคำขอเบิก',input:'textarea',inputPlaceholder:'ระบุเหตุผลให้ผู้ขอเบิกทราบ',showCancelButton:true,confirmButtonText:'บันทึกการตีกลับ',cancelButtonText:'ยกเลิก',confirmButtonColor:'#b42318'});if(!result.isConfirmed)return;note=String(result.value||'').trim()}await api('/reimbursements/action',{method:'POST',body:JSON.stringify({request_id:id,action,note})})}
  notify('บันทึกผลการดำเนินการเรียบร้อยแล้ว');renderReimbursements()
 }catch(err){notify(err.message||'เกิดข้อผิดพลาด ไม่สามารถทำรายการได้','error')}});
 document.querySelectorAll('[data-reimbursement-delete]').forEach(button=>button.onclick=async()=>{
  const ok=await Swal.fire({icon:'warning',title:'ยืนยันการลบคำขอเบิกจ่าย',text:'ระบบจะลบคำขอ หลักฐาน ไฟล์การจ่าย และรายการจ่ายเงินจริงที่ผูกอยู่กับคำขอนี้',showCancelButton:true,confirmButtonText:'ลบคำขอและข้อมูลที่เกี่ยวข้อง',cancelButtonText:'ยกเลิก',confirmButtonColor:'#b42318'}).then(x=>x.isConfirmed);
  if(!ok)return;try{await api('/reimbursements',{method:'DELETE',body:JSON.stringify({id:button.dataset.reimbursementDelete})});notify('ลบคำขอและข้อมูลที่เกี่ยวข้องเรียบร้อยแล้ว');renderReimbursements()}catch(error){notify(error.message||'ไม่สามารถลบคำขอได้','error')}
 });
}
async function openArchiveImport(resource){
 const state=await api('/financial-years/state'),years=(state.years||[]).filter(x=>x.has_archive&&Number(x.year)!==Number(state.current_year));
 if(!years.length){notify('ยังไม่มีคลังข้อมูลปีเก่าให้เลือก','info');return}
 const yearOptions=Object.fromEntries(years.map(x=>[String(x.year),'พ.ศ. '+x.year]));
 const selected=window.Swal?await Swal.fire({title:'เลือกปีการเงินย้อนหลัง',input:'select',inputOptions:yearOptions,inputPlaceholder:'เลือกปีที่ต้องการ',showCancelButton:true,confirmButtonText:'ค้นหาข้อมูล',cancelButtonText:'ยกเลิก',confirmButtonColor:'#760d35'}).then(x=>x.value):{value:window.prompt('ระบุปี พ.ศ. ที่ต้องการ')};
 const year=Number(selected?.value);if(!year)return;
 const result=await api('/financial-years/archive-items?year='+encodeURIComponent(year)+'&resource='+encodeURIComponent(resource)),items=result.items||[];
 if(!items.length){notify('ไม่พบข้อมูลในปีที่เลือก หรือบัญชีนี้ไม่มีสิทธิ์เข้าถึงข้อมูลดังกล่าว','info');return}
 const options=Object.fromEntries(items.map((x,i)=>[String(x.id),resource==='projects'?String(x.name)+' — งบประมาณ '+money(x.budget_amount):String(x.title)+' — '+String(x.category)]));
 const chosen=window.Swal?await Swal.fire({title:'เลือกข้อมูลที่ต้องการนำเข้า',input:'select',inputOptions:options,inputPlaceholder:'เลือกรายการ',showCancelButton:true,confirmButtonText:'ตรวจสอบรายการ',cancelButtonText:'ยกเลิก',confirmButtonColor:'#760d35'}).then(x=>x.value):{value:window.prompt('ระบุรหัสรายการ')};
 if(!chosen?.value)return;
 const item=items.find(x=>x.id===chosen.value);if(!item)return;
 const summary=resource==='projects'?'<p><b>'+esc(item.name)+'</b></p><p>'+esc(item.description||'ไม่มีรายละเอียด')+'</p><p>งบประมาณ '+money(item.budget_amount)+'</p>':'<p><b>'+esc(item.title)+'</b></p><p>'+esc(item.category)+'</p><p>ไฟล์แนบต้นฉบับจะยังคงอยู่ในคลัง R2</p>';
 const confirmed=window.Swal?await Swal.fire({title:'ยืนยันการนำเข้าข้อมูล',html:summary+'<p>ข้อมูลจะถูกคัดลอกไปยังปีการเงินปัจจุบัน โดยไม่แก้ไขข้อมูลต้นฉบับใน Archive</p>',showCancelButton:true,confirmButtonText:'นำเข้าข้อมูล',cancelButtonText:'ยกเลิก',confirmButtonColor:'#760d35'}).then(x=>x.isConfirmed):window.confirm('นำเข้ารายการนี้หรือไม่');
 if(!confirmed)return;
 await api('/financial-years/import',{method:'POST',body:JSON.stringify({year,resource,record_id:item.id})});notify('นำเข้าข้อมูลจากปี พ.ศ. '+year+' เรียบร้อยแล้ว');
}
async function renderProjects(){
 const d=await api('/projects');const rows=(d.items||[]).map(x=>'<tr><td>'+esc(x.name)+'</td><td>'+esc(x.owner_name||'-')+'</td><td><span class="money-positive">'+money(x.budget_amount)+'</span></td><td><span class="money-negative">'+money(x.spent_amount||0)+'</span></td><td>'+money((x.budget_amount||0)-(x.spent_amount||0))+'</td><td>'+esc(x.status)+'</td></tr>');
 page('โครงการและกิจกรรม','จัดการโครงการ งบประมาณ ผู้รับผิดชอบ และค่าใช้จ่าย',
 '<section class="card"><h3>สร้างโครงการ</h3><form id="projectForm"><input class="field" name="name" required placeholder="ชื่อโครงการ"><input class="field" name="description" placeholder="รายละเอียดโครงการ"><input class="field" name="budget_amount" type="number" min="0" step="0.01" placeholder="งบประมาณ (บาท)" required><input class="field" name="start_date" type="date"><input class="field" name="end_date" type="date"><button class="primary">บันทึกโครงการ</button></form></section><section class="card"><h3>รายการโครงการ</h3>'+table(['โครงการ','ผู้รับผิดชอบ','งบประมาณ','ใช้ไป','คงเหลือ','สถานะ'],rows)+'</section>');
 if(['super_admin','president','vice_president','treasurer','member'].includes(window.ssUser.role)){document.querySelector('#pageContent .card').insertAdjacentHTML('beforeend','<button class="action" type="button" id="importOldProjects">ดึงโครงการจากปีการเงินย้อนหลัง</button>');document.getElementById('importOldProjects').onclick=()=>openArchiveImport('projects')}if(!['super_admin','president','vice_president','treasurer'].includes(window.ssUser.role)){const form=document.getElementById('projectForm');if(form)form.closest('.card').hidden=true} document.getElementById('projectForm').onsubmit=async e=>{e.preventDefault();try{await api('/projects',{method:'POST',body:JSON.stringify(Object.fromEntries(new FormData(e.currentTarget)))});notify('บันทึกโครงการแล้ว');renderProjects()}catch(_){notify('เกิดข้อผิดพลาด ไม่สามารถทำรายการได้','error')}};
}
async function renderDocuments(){
 const categories=['ทั้งหมด','เอกสารการเงิน','เอกสารโครงการและกิจกรรม','เอกสารการประชุม','สลิปรายรับ','สลิปรายจ่าย','ใบเสร็จ','รายงาน','อื่น ๆ'];
 let selected='ทั้งหมด',query='',items=[];
 const draw=()=>{
  const rows=items.map(x=>'<tr><td>'+esc(x.title)+'</td><td>'+esc(x.category)+'</td><td>'+esc(x.uploaded_by_name)+'</td><td>'+esc(x.created_at)+'</td><td><a href="/api/documents/'+encodeURIComponent(x.id)+'" target="_blank" rel="noopener">เปิดเอกสาร</a></td></tr>');
  const body=document.getElementById('documentRows');if(body)body.innerHTML=rows.length?rows.join(''):'<tr><td colspan="5" class="empty">ไม่พบเอกสารในหมวดหมู่นี้</td></tr>';
  const count=document.getElementById('documentCount');if(count)count.textContent='พบ '+items.length+' รายการ';
 };
 const load=async()=>{const params=new URLSearchParams();if(selected!=='ทั้งหมด')params.set('category',selected);if(query.trim())params.set('q',query.trim());const data=await api('/documents'+(params.toString()?'?'+params.toString():''));items=data.items||[];draw()};
 await load();
 page('เอกสารและไฟล์','จัดเก็บหลักฐาน เอกสารที่เกี่ยวข้อง',
 '<section class="card"><h3>ค้นหาและจัดหมวดหมู่เอกสาร</h3><label>หมวดหมู่เอกสาร</label><select class="field" id="documentCategory">'+categories.map(x=>'<option value="'+esc(x)+'">'+esc(x)+'</option>').join('')+'</select><label>ค้นหาชื่อเอกสารหรือหมวดหมู่</label><input class="field" id="documentSearch" placeholder="พิมพ์คำค้นหา"><div class="muted" id="documentCount"></div></section><section class="card"><h3>อัปโหลดเอกสารส่วนกลาง</h3><form id="documentForm"><label>ชื่อเอกสาร</label><input class="field" name="title" placeholder="ระบุชื่อเอกสาร" required><label>หมวดหมู่</label><select class="field" name="category">'+categories.filter(x=>x!=='ทั้งหมด').map(x=>'<option value="'+esc(x)+'">'+esc(x)+'</option>').join('')+'</select><label>เลือกไฟล์ทีละไฟล์ รายการจะแสดงด้านล่าง สามารถเพิ่มหรือลบได้ (สูงสุด 10 ไฟล์ ไฟล์ละไม่เกิน 10 MB)</label><input class="field" type="file" name="file" accept="image/jpeg,image/png,application/pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv" required><button class="primary">อัปโหลดเอกสาร</button></form></section><section class="card"><h3>เอกสารที่จัดเก็บ</h3>'+table(['ชื่อเอกสาร','หมวดหมู่','ผู้อัปโหลด','วันที่','เปิดดู'],[])+'</section>');
 const body=document.querySelector('#pageContent table tbody');if(body)body.id='documentRows';draw();if(['super_admin','president','vice_president','treasurer'].includes(window.ssUser.role)){document.querySelector('#pageContent .card').insertAdjacentHTML('beforeend','<button class="action" type="button" id="importOldDocuments">ดึงเอกสารจากปีการเงินย้อนหลัง</button>');document.getElementById('importOldDocuments').onclick=()=>openArchiveImport('documents')}
 const category=document.getElementById('documentCategory'),search=document.getElementById('documentSearch');
 if(category)category.onchange=async()=>{selected=category.value;try{await load()}catch(err){notify(err.message||'ไม่สามารถค้นหาเอกสารได้','error')}};
 if(search){let timer=null;search.oninput=()=>{clearTimeout(timer);timer=setTimeout(async()=>{query=search.value;try{await load()}catch(err){notify(err.message||'ไม่สามารถค้นหาเอกสารได้','error')}},250)}}
 const form=document.getElementById('documentForm');if(form){const queue=bindMultiFileQueue(form.querySelector('input[name="file"]'));form.onsubmit=async e=>{e.preventDefault();if(!queue.count()){notify('กรุณาเลือกไฟล์อย่างน้อย 1 ไฟล์','error');return}const fd=new FormData(form);queue.appendTo(fd,'file');try{const r=await fetch('/api/documents',{method:'POST',body:fd});if(!r.ok){const data=await r.json().catch(()=>({}));throw new Error(data.message||'ไม่สามารถอัปโหลดเอกสารได้')}notify('อัปโหลดเอกสาร '+queue.count()+' ไฟล์เรียบร้อยแล้ว');form.reset();queue.clear();await load()}catch(err){notify(err.message||'เกิดข้อผิดพลาด ไม่สามารถทำรายการได้','error')}}}
}
async function renderReports(){
 const monthOptions='<option value="0">ทั้งปี</option>'+['มกราคม','กุมภาพันธ์','มีนาคม','เมษายน','พฤษภาคม','มิถุนายน','กรกฎาคม','สิงหาคม','กันยายน','ตุลาคม','พฤศจิกายน','ธันวาคม'].map((m,i)=>'<option value="'+(i+1)+'">'+m+'</option>').join('');
 const yearState=await api('/financial-years/state'),year=Number(yearState.current_year)-543,canExport=['super_admin','treasurer','president'].includes(window.ssUser.role);
 const d=await api('/reports?year='+year),rows=(d.items||[]).map(x=>'<tr><td>'+esc(x.month)+'</td><td>'+money(x.opening_balance)+'</td><td><span class="money-positive">'+money(x.income)+'</span></td><td><span class="money-negative">'+money(x.expense)+'</span></td><td><span class="money-positive">'+money(x.contributions)+'</span></td><td>'+money(x.closing_balance)+'</td></tr>');
 page('รายงานทางการเงิน','สรุปรายรับ รายจ่าย และยอดคงเหลือ เลือกเดือนเพื่อพิมพ์รายงาน',
 '<section class="card"><form id="reportFilter" style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><label>ปี พ.ศ.</label><input class="field" style="max-width:140px" name="year_be" type="number" min="2543" max="2643" value="'+(year+543)+'"><label>เดือนที่ต้องการพิมพ์</label><select class="field" style="max-width:190px" name="month">'+monthOptions+'</select><button class="primary" style="max-width:140px">แสดงรายงาน</button></form><div style="margin-top:16px" id="reportTable">'+table(['เดือน','ต้นเดือน','รายรับ','รายจ่าย','เงินสมทบ','ปลายเดือน'],rows)+'</div><div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px"><button id="exportReport" class="action">ดาวน์โหลด CSV</button>'+(canExport?'<button id="exportReportPdf" class="primary" style="max-width:260px"><i class="fa-solid fa-file-pdf"></i> พิมพ์รายงาน</button>':'')+'</div></section>');
 const filter=document.getElementById('reportFilter');
 filter.onsubmit=async e=>{e.preventDefault();const y=String(Number(e.currentTarget.year_be.value)-543),m=String(e.currentTarget.month.value||0);try{const d=await api('/reports?year='+encodeURIComponent(y)+'&month='+encodeURIComponent(m));const r=(d.items||[]).map(x=>'<tr><td>'+esc(x.month)+'</td><td>'+money(x.opening_balance)+'</td><td>'+money(x.income)+'</td><td>'+money(x.expense)+'</td><td>'+money(x.contributions)+'</td><td>'+money(x.closing_balance)+'</td></tr>');document.querySelector('#reportTable tbody').innerHTML=r.length?r.join(''):'<tr><td colspan="6" class="empty">ไม่มีข้อมูล</td></tr>'}catch(err){notify(err.message||'ไม่สามารถโหลดรายงานได้','error')}};
 document.getElementById('exportReport').onclick=()=>{const y=Number(document.querySelector('#reportFilter [name=year_be]').value)-543,m=document.querySelector('#reportFilter [name=month]').value;window.location.href='/api/reports.csv?year='+encodeURIComponent(y)+'&month='+encodeURIComponent(m)};
 const pdfButton=document.getElementById('exportReportPdf');
 if(pdfButton)pdfButton.onclick=async()=>{
  const y=Number(document.querySelector('#reportFilter [name=year_be]').value)-543,m=Number(document.querySelector('#reportFilter [name=month]').value||0);
  if(!Number.isInteger(y)||y<2000||y>2100||!Number.isInteger(m)||m<0||m>12){notify('กรุณาระบุปีรายงานให้ถูกต้อง','error');return}
  const printFrame=document.createElement('iframe');printFrame.title='หน้าพิมพ์รายงาน SSFinance';printFrame.setAttribute('aria-hidden','true');printFrame.style.cssText='position:fixed;left:0;top:0;width:100vw;height:100vh;border:0;opacity:0;pointer-events:none;z-index:-1;background:#fff';document.body.appendChild(printFrame);
  const printWindow=printFrame.contentWindow;if(!printWindow){printFrame.remove();notify('ไม่สามารถเตรียมหน้าพิมพ์รายงานบนอุปกรณ์นี้ได้','error');return}
  let fontUrl=null,printCleanupTimer=null;const cleanupPrintFrame=()=>{if(printCleanupTimer)clearTimeout(printCleanupTimer);if(printFrame.isConnected)printFrame.remove();if(fontUrl){URL.revokeObjectURL(fontUrl);fontUrl=null}};
  pdfButton.disabled=true;const oldText=pdfButton.innerHTML;pdfButton.innerHTML='<i class="fa-solid fa-spinner fa-spin"></i> กำลังจัดทำรายงาน...';
  try{
   const data=await api('/reports/detail?year='+encodeURIComponent(y)+'&month='+encodeURIComponent(m));
   const fontResponse=await fetch('/api/branding/font',{cache:'no-store'});
   if(!fontResponse.ok)throw new Error('ยังไม่ได้ติดตั้งฟอนต์ TH Sarabun PSK กรุณาให้ผู้ดูแลสูงสุดอัปโหลดไฟล์ .ttf ในเมนูตั้งค่าระบบก่อน');
   const fontBlob=await fontResponse.blob();fontUrl=URL.createObjectURL(fontBlob);
   const summary=await api('/reports?year='+encodeURIComponent(y)+'&month='+encodeURIComponent(m));
   const h=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
   const fmt=value=>(Number(value||0)/100).toLocaleString('th-TH',{minimumFractionDigits:2,maximumFractionDigits:2});
   const date=value=>{if(!value)return '-';const raw=String(value).replace(' ','T');const parsed=new Date(raw.length===10?raw+'T00:00:00+07:00':raw+'+07:00');return Number.isNaN(parsed.getTime())?h(value):parsed.toLocaleDateString('th-TH',{day:'2-digit',month:'short',year:'numeric'})};
   const months=['มกราคม','กุมภาพันธ์','มีนาคม','เมษายน','พฤษภาคม','มิถุนายน','กรกฎาคม','สิงหาคม','กันยายน','ตุลาคม','พฤศจิกายน','ธันวาคม'];
   const monthly=(summary.items||[]).map(x=>'<tr><td>'+months[Number(x.month)-1]+'</td><td class="num">'+fmt(x.opening_balance)+'</td><td class="num">'+fmt(x.income)+'</td><td class="num">'+fmt(x.expense)+'</td><td class="num">'+fmt(x.contributions)+'</td><td class="num">'+fmt(x.closing_balance)+'</td></tr>').join('');
   const tx=(data.transactions||[]).map(x=>'<tr><td>'+date(x.transaction_date)+'</td><td>'+h(x.description)+'</td><td>'+h(x.category)+'</td><td>'+h(x.type==='income'?'รายรับ':x.type==='expense'?'รายจ่าย':x.type)+'</td><td>'+h(x.bank_name)+'</td><td>'+h(x.created_by_name||'-')+'</td><td class="num">'+fmt(x.amount)+'</td></tr>').join('');
   const cp=(data.contributions||[]).map(x=>'<tr><td>'+date(x.week_start)+'</td><td>'+h(x.period_title)+'</td><td>'+h(x.member_name)+(x.student_id?' ('+h(x.student_id)+')':'')+'</td><td>'+h(x.status==='approved'?'ยืนยันแล้ว':x.status==='pending'?'รอตรวจสอบ':'ไม่อนุมัติ')+'</td><td>'+h(x.reviewer_name||'-')+'</td><td class="num">'+fmt(x.amount)+'</td></tr>').join('');
   const rr=(data.reimbursements||[]).map(x=>'<tr><td>'+date(x.requested_date)+'</td><td>'+h(x.purpose)+'</td><td>'+h(x.requester_name)+'</td><td>'+h(x.treasurer_name||'รอตรวจสอบ')+'</td><td>'+h(x.president_name||'รออนุมัติ')+'</td><td>'+h(x.status==='paid'?'จ่ายแล้ว':x.status==='rejected'?'ไม่อนุมัติ':x.status==='approved_to_pay'?'ผ่านอนุมัติ รอจ่าย':x.status==='paying'?'กำลังจ่าย':'อยู่ระหว่างดำเนินการ')+'</td><td class="num">'+fmt(x.amount)+'</td></tr>').join('');
   const ac=(data.accounts||[]).map(x=>'<tr><td>'+h(x.bank_name)+'</td><td>'+h(x.account_name)+'</td><td>'+h(x.account_number||'-')+'</td><td>'+h(x.purpose)+'</td><td class="num">'+fmt(x.balance)+'</td></tr>').join('');
   const empty=cols=>'<tr><td colspan="'+cols+'" class="empty">ไม่มีข้อมูลในช่วงเวลาที่เลือก</td></tr>';
   const yearBe=y+543,tot=data.totals||{},ct=data.contribution_totals||{},rt=data.reimbursement_totals||{};
   const balance=(data.accounts||[]).reduce((sum,x)=>sum+Number(x.balance||0),0);
   const logoUrl='/api/branding/logo?v='+Date.now();
   const doc='<!doctype html><html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>รายงานการเงิน พ.ศ. '+yearBe+'</title><style>'+
   '@font-face{font-family:"TH Sarabun PSK";src:url("'+fontUrl+'") format("truetype");font-style:normal;font-weight:normal;font-display:block}'+
   '*{box-sizing:border-box}html,body{margin:0;padding:0;color:#171717;font-family:"TH Sarabun PSK",serif;font-size:16pt;line-height:1.22}'+
   '.letterhead{display:flex;align-items:center;gap:16px;border-bottom:3px double #333;padding:0 0 10px;margin-bottom:12px}.letterhead img{width:82px;height:82px;object-fit:contain}.org{flex:1;text-align:center}.org h1{font-size:24pt;margin:0;font-weight:700}.org p{font-size:16pt;margin:0}'+
   '.doc-title{text-align:center;margin:12px 0 16px}.doc-title h2{font-size:22pt;margin:0}.doc-title p{margin:0;font-size:17pt}.meta{display:flex;justify-content:space-between;font-size:14pt;margin:6px 0 12px}'+
   '.section{margin:15px 0}.section h3{font-size:18pt;margin:0 0 7px;border-bottom:1px solid #777;padding-bottom:3px}.metrics{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:10px 0}.metric{border:1px solid #999;padding:7px;text-align:center}.metric span{display:block;font-size:14pt}.metric strong{font-size:19pt}'+
   '.table{width:100%;border-collapse:collapse;font-size:13.5pt;margin:6px 0 12px}.table th,.table td{border:1px solid #777;padding:4px 6px;vertical-align:top}.table th{background:#eee;text-align:center;font-weight:700}.num{text-align:right;white-space:nowrap}.empty{text-align:center;color:#555}.note{font-size:13pt;margin:6px 0}'+
   '.signatures{display:grid;grid-template-columns:1fr 1fr;gap:50px;margin:45px 20px 15px;break-inside:avoid}.signature{text-align:center}.signature .line{border-bottom:1px dotted #333;height:38px;margin-bottom:5px}.signature p{margin:0}.footer-note{font-size:12pt;text-align:center;border-top:1px solid #999;padding-top:5px;margin-top:22px;color:#444}'+
   'thead{display:table-header-group}tr{break-inside:avoid}@page{size:A4 portrait;margin:15mm 14mm 17mm}@media print{body{-webkit-print-color-adjust:exact;print-color-adjust:exact}.section{break-inside:auto}.letterhead,.doc-title,.metrics,.signatures{break-inside:avoid}}'+
   '</style></head><body><header class="letterhead"><img src="'+logoUrl+'" alt="ตราสัญลักษณ์สาขา" onerror="this.style.visibility=String.fromCharCode(104,105,100,100,101,110)"><div class="org"><h1>สาขาสังคมศึกษา</h1><p>รายงานสรุปผลการดำเนินงานทางการเงิน</p></div></header>'+
   '<div class="doc-title"><h2>รายงานสรุปผลการดำเนินงานทางการเงิน</h2><p>'+(m?'ประจำเดือน '+months[m-1]+' พ.ศ. '+yearBe:'ประจำปี พ.ศ. '+yearBe)+'</p></div><div class="meta"><span>จัดทำจากระบบ SSFinance</span><span>วันที่จัดทำ '+new Date().toLocaleDateString('th-TH',{day:'numeric',month:'long',year:'numeric'})+'</span></div>'+
   '<section class="section"><h3>1. สรุปภาพรวมทางการเงิน</h3><div class="metrics"><div class="metric"><span>รายรับรวม</span><strong>'+fmt(tot.income)+' บาท</strong></div><div class="metric"><span>รายจ่ายรวม</span><strong>'+fmt(tot.expense)+' บาท</strong></div><div class="metric"><span>เงินสมทบในบัญชี</span><strong>'+fmt(tot.contributions)+' บาท</strong></div><div class="metric"><span>ยอดคงเหลือทุกบัญชี</span><strong>'+fmt(balance)+' บาท</strong></div></div><p>ธุรกรรม '+Number(tot.transaction_count||0).toLocaleString('th-TH')+' รายการ · เงินสมทบยืนยันแล้ว '+fmt(ct.approved)+' บาท · รอตรวจสอบ '+fmt(ct.pending)+' บาท · คำขอเบิก '+Number(rt.request_count||0).toLocaleString('th-TH')+' รายการ (จ่ายแล้ว '+fmt(rt.paid)+' บาท)</p></section>'+
   '<section class="section"><h3>2. สรุปรายรับ–รายจ่ายรายเดือน</h3><table class="table"><thead><tr><th>เดือน</th><th>ยอดต้นเดือน</th><th>รายรับ</th><th>รายจ่าย</th><th>เงินสมทบ</th><th>ยอดปลายเดือน</th></tr></thead><tbody>'+(monthly||empty(6))+'</tbody></table></section>'+
   '<section class="section"><h3>3. รายละเอียดรายการทางการเงิน</h3><table class="table"><thead><tr><th>วันที่</th><th>รายละเอียด</th><th>หมวดหมู่</th><th>ประเภท</th><th>บัญชี</th><th>ผู้บันทึก</th><th>จำนวนเงิน (บาท)</th></tr></thead><tbody>'+(tx||empty(7))+'</tbody></table><p class="note">แสดงรายการธุรกรรมที่บันทึกในปีรายงาน เรียงตามวันที่ทำรายการ</p></section>'+
   '<section class="section"><h3>4. รายละเอียดการส่งเงินสมทบสมาชิก</h3><table class="table"><thead><tr><th>สัปดาห์</th><th>รอบเงินสมทบ</th><th>สมาชิก</th><th>สถานะ</th><th>ผู้ตรวจสอบ</th><th>จำนวนเงิน (บาท)</th></tr></thead><tbody>'+(cp||empty(6))+'</tbody></table></section>'+
   '<section class="section"><h3>5. รายละเอียดคำขอเบิกจ่าย</h3><table class="table"><thead><tr><th>วันที่</th><th>วัตถุประสงค์</th><th>ผู้ขอเบิก</th><th>เหรัญญิก</th><th>ประธาน</th><th>สถานะ</th><th>จำนวนเงิน (บาท)</th></tr></thead><tbody>'+(rr||empty(7))+'</tbody></table></section>'+
   '<section class="section"><h3>6. สรุปยอดเงินคงเหลือแยกตามบัญชีธนาคาร</h3><table class="table"><thead><tr><th>ธนาคาร</th><th>ชื่อบัญชี</th><th>เลขที่บัญชี</th><th>วัตถุประสงค์</th><th>ยอดคงเหลือ (บาท)</th></tr></thead><tbody>'+(ac||empty(5))+'</tbody></table></section>'+
   '<section class="signatures"><div class="signature"><div class="line"></div><p>(........................................................)</p><p>ประธานสาขา</p><p>วันที่ ........../........../..........</p></div><div class="signature"><div class="line"></div><p>(........................................................)</p><p>เหรัญญิก</p><p>วันที่ ........../........../..........</p></div></section><div class="footer-note">เอกสารนี้จัดทำจากข้อมูลในระบบ SSFinance เพื่อใช้ประกอบการตรวจสอบและการประชุมภายในสาขา</div></body></html>';
   printWindow.document.open();printWindow.document.write(doc);printWindow.document.close();
   const logo=printWindow.document.querySelector('.letterhead img');
   await new Promise(resolve=>{if(!logo||logo.complete)return resolve();logo.onload=resolve;logo.onerror=resolve;setTimeout(resolve,2500)});
   await printWindow.document.fonts.load('16pt "TH Sarabun PSK"');
   if(!printWindow.document.fonts.check('16pt "TH Sarabun PSK"'))throw new Error('ไม่สามารถโหลดฟอนต์ TH Sarabun PSK ได้ กรุณาตรวจสอบไฟล์ฟอนต์');
   printWindow.addEventListener('afterprint',cleanupPrintFrame,{once:true});
   try{const media=printWindow.matchMedia('print');media.addEventListener('change',event=>{if(!event.matches)cleanupPrintFrame()},{once:true})}catch(_){}
   printCleanupTimer=setTimeout(cleanupPrintFrame,10*60*1000);
   setTimeout(()=>{try{printWindow.focus();printWindow.print()}catch(printError){cleanupPrintFrame();notify(printError.message||'อุปกรณ์ไม่สามารถเปิดหน้าพิมพ์ได้','error')}},350);
   notify('จัดทำรายงานสำเร็จ');
  }catch(err){cleanupPrintFrame();notify(err.message||'ไม่สามารถจัดทำ PDF ได้','error')}
  finally{pdfButton.disabled=false;pdfButton.innerHTML=oldText}
 };
}
function formatThaiTimestamp(value){
 if(!value)return '-';
 const raw=String(value);
 const normalized=/Z|[+-]\d\d:\d\d$/.test(raw)?raw:raw.replace(' ','T')+'Z';
 const date=new Date(normalized);
 return Number.isNaN(date.getTime())?raw:date.toLocaleString('th-TH',{timeZone:'Asia/Bangkok',year:'numeric',month:'long',day:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'})+' น.';
}
async function renderMembers(){
 const d=await api('/members'),isSuper=window.ssUser.role==='super_admin';
 const roleOptions=[['member','สมาชิกทั่วไป'],['president','ประธานสาขา'],['vice_president','รองประธานสาขา'],['treasurer','เหรัญญิก'],['super_admin','ผู้ดูแลระบบสูงสุด']];
 const optionHtml=roleOptions.map(([v,l])=>'<option value="'+v+'">'+l+'</option>').join('');
 const rows=(d.items||[]).map(x=>'<tr><td>'+esc(x.student_id||'-')+'</td><td>'+esc(x.display_name)+'</td><td>'+esc(x.username)+'</td><td>'+esc(x.is_developer?'นักพัฒนา':roleOptions.find(r=>r[0]===x.role)?.[1]||x.role)+'</td><td>'+esc(x.active?'ใช้งาน':'ปิดใช้งาน')+'</td><td>'+(isSuper?(x.is_developer?'<span class="muted">บัญชีนักพัฒนา · จัดการแยก</span>':'<button class="action" data-member-details="'+esc(x.id)+'">ข้อมูลบัญชี</button> '+(x.active?'<button class="action danger" data-member-delete="'+esc(x.id)+'">ลบสมาชิก</button>':'<span class="muted">ปิดใช้งานแล้ว</span>')+'<details style="margin-top:8px"><summary>แก้ไขสิทธิ์/ชื่อผู้ใช้</summary><select class="field role-select" data-role-select="'+esc(x.id)+'">'+roleOptions.map(([v,l])=>'<option value="'+v+'" '+(x.role===v?'selected':'')+'>'+l+'</option>').join('')+'</select><input class="field" data-login-id="'+esc(x.id)+'" value="'+esc(x.role==='member'?(x.student_id||x.username):x.username)+'" aria-label="รหัสเข้าใช้งาน"><button class="action" data-role-save="'+esc(x.id)+'">บันทึกสิทธิ์และชื่อผู้ใช้</button></details>'):'—')+'</td></tr>');
 page('สมาชิกและสิทธิ์','จัดการบัญชีผู้ใช้ ระดับสิทธิ์ รหัสผ่าน และสถานะบัญชี',
 '<section class="card" '+(isSuper?'':'hidden')+'><h3>เพิ่มผู้ใช้งาน</h3><form id="memberForm"><label>ระดับสิทธิ์</label><select class="field" name="role" id="newUserRole">'+optionHtml+'</select><div id="studentLoginGroup"><label>รหัสนิสิต (ใช้เข้าสู่ระบบ)</label><input class="field" name="student_id" id="newStudentId" placeholder="รหัสนิสิต"></div><div id="adminLoginGroup" hidden><label>รหัสผู้ดูแล (ใช้เข้าสู่ระบบ)</label><input class="field" name="username" id="newAdminUsername" placeholder="เช่น ADMIN0064982"></div><label>ชื่อ–นามสกุล</label><input class="field" name="display_name" placeholder="ชื่อ-นามสกุล" required><label>รหัสผ่านเริ่มต้น</label><input class="field" name="password" type="password" minlength="10" placeholder="อย่างน้อย 10 ตัวอักษร" required><button class="primary">เพิ่มผู้ใช้งาน</button></form></section><section class="card" '+(isSuper?'':'hidden')+'><h3>นำเข้าสมาชิกจาก Excel / CSV</h3><p class="muted">คอลัมน์ student_id, display_name และ password โดยผู้ใช้ที่นำเข้าจะได้รับสิทธิ์สมาชิกทั่วไป</p><p><a href="/api/members/template.csv">ดาวน์โหลดไฟล์ตัวอย่าง CSV</a></p><form id="memberImportForm"><input class="field" type="file" name="memberFile" accept=".csv,.xlsx,.xls" required><button class="primary">นำเข้าสมาชิก</button></form></section><section class="card"><h3>รายชื่อผู้ใช้งาน</h3>'+table(['รหัสนิสิต','ชื่อ–นามสกุล','ชื่อผู้ใช้','ระดับสิทธิ์','สถานะ','จัดการสิทธิ์และชื่อผู้ใช้'],rows)+'</section>');
 const form=document.getElementById('memberForm'),newRole=document.getElementById('newUserRole'),studentGroup=document.getElementById('studentLoginGroup'),adminGroup=document.getElementById('adminLoginGroup'),studentInput=document.getElementById('newStudentId'),adminInput=document.getElementById('newAdminUsername');
 const toggleLoginFields=()=>{const isMember=newRole.value==='member';studentGroup.hidden=!isMember;adminGroup.hidden=isMember;studentInput.required=isMember;adminInput.required=!isMember};
 if(newRole)newRole.onchange=toggleLoginFields;toggleLoginFields();
 if(form)form.onsubmit=async e=>{e.preventDefault();try{await api('/members',{method:'POST',body:JSON.stringify(Object.fromEntries(new FormData(form)))});notify('เพิ่มผู้ใช้งานเรียบร้อยแล้ว');renderMembers()}catch(err){notify(err.message||'เกิดข้อผิดพลาด ไม่สามารถทำรายการได้','error')}};
 const importForm=document.getElementById('memberImportForm');if(importForm)importForm.onsubmit=async e=>{e.preventDefault();try{const file=importForm.elements.namedItem('memberFile').files[0];if(!window.XLSX||!file)throw new Error('ไม่สามารถอ่านไฟล์ได้');const wb=XLSX.read(await file.arrayBuffer(),{type:'array',cellText:true,cellDates:false}),sheet=wb.Sheets[wb.SheetNames[0]],members=XLSX.utils.sheet_to_json(sheet,{defval:'',raw:false});const result=await api('/members/import',{method:'POST',body:JSON.stringify({members})});const detail='นำเข้าสำเร็จ '+result.inserted+' รายการ'+(result.reactivated?' เปิดใช้งานบัญชีเดิม '+result.reactivated+' รายการ':'')+' และข้าม '+result.skipped+' รายการ';const reasons=(result.failures||[]).slice(0,8).map(x=>'แถว '+x.row+': '+x.reason).join('\\n');notify(detail+(reasons?'\\n'+reasons:''),result.skipped?'error':'success');renderMembers()}catch(err){notify(err.message||'เกิดข้อผิดพลาด ไม่สามารถทำรายการได้','error')}};
 document.querySelectorAll('[data-member-details]').forEach(button=>button.onclick=async()=>{
  const x=(d.items||[]).find(item=>item.id===button.dataset.memberDetails);if(!x)return;
  const roleName=roleOptions.find(r=>r[0]===x.role)?.[1]||x.role;
  await Swal.fire({title:'ข้อมูลบัญชีผู้ใช้',html:'<div style="text-align:left;line-height:1.8"><div><b>ชื่อ–นามสกุล:</b> '+esc(x.display_name)+'</div><div><b>ชื่อผู้ใช้:</b> '+esc(x.username)+'</div><div><b>ระดับสิทธิ์:</b> '+esc(roleName)+'</div><div><b>รหัสผ่าน:</b> ••••••••••</div><div><b>สร้างบัญชีเมื่อ:</b> '+esc(formatThaiTimestamp(x.created_at))+'</div><div><b>สถานะ:</b> '+(x.active?'ใช้งาน':'ปิดใช้งาน')+'</div></div><button id="memberResetPassword" class="swal2-styled" style="background:#760d35;margin-top:18px">รีเซ็ตรหัสผ่าน</button>',showConfirmButton:true,confirmButtonText:'ปิด',confirmButtonColor:'#777',didOpen:()=>{
   const reset=document.getElementById('memberResetPassword');if(reset)reset.onclick=async()=>{
    const result=await Swal.fire({title:'รีเซ็ตรหัสผ่าน',html:'<label style="display:block;text-align:left;margin:8px 20px">รหัสผ่านใหม่</label><div style="position:relative"><input id="newMemberPassword" type="password" class="swal2-input" minlength="10" autocomplete="new-password" placeholder="อย่างน้อย 10 ตัวอักษร"><button type="button" id="toggleNewMemberPassword" aria-label="แสดงรหัสผ่าน" style="position:absolute;right:28px;top:13px;border:0;background:transparent;color:#760d35"><i class="fa-solid fa-eye"></i></button></div><label style="display:block;text-align:left;margin:8px 20px">ยืนยันรหัสผ่านใหม่</label><div style="position:relative"><input id="confirmMemberPassword" type="password" class="swal2-input" minlength="10" autocomplete="new-password" placeholder="กรอกรหัสผ่านอีกครั้ง"><button type="button" id="toggleConfirmMemberPassword" aria-label="แสดงรหัสผ่าน" style="position:absolute;right:28px;top:13px;border:0;background:transparent;color:#760d35"><i class="fa-solid fa-eye"></i></button></div>',showCancelButton:true,confirmButtonText:'บันทึกรหัสผ่าน',cancelButtonText:'ยกเลิก',confirmButtonColor:'#760d35',preConfirm:()=>{const password=document.getElementById('newMemberPassword').value,confirm=document.getElementById('confirmMemberPassword').value;if(password.length<10){Swal.showValidationMessage('รหัสผ่านต้องมีอย่างน้อย 10 ตัวอักษร');return false}if(password!==confirm){Swal.showValidationMessage('รหัสผ่านทั้งสองช่องไม่ตรงกัน');return false}return{user_id:x.id,password}} ,didOpen:()=>{
      for(const [toggleId,inputId] of [['toggleNewMemberPassword','newMemberPassword'],['toggleConfirmMemberPassword','confirmMemberPassword']]){
       const toggle=document.getElementById(toggleId),input=document.getElementById(inputId);if(toggle&&input)toggle.onclick=()=>{input.type=input.type==='password'?'text':'password';toggle.innerHTML=input.type==='password'?'<i class="fa-solid fa-eye"></i>':'<i class="fa-solid fa-eye-slash"></i>'};
      }
     }});
    if(result.isConfirmed)try{await api('/members/password',{method:'POST',body:JSON.stringify(result.value)});await Swal.fire({icon:'success',title:'เปลี่ยนรหัสผ่านเรียบร้อยแล้ว',text:'ระบบส่งแจ้งเตือนความปลอดภัยไปยังบัญชีผู้ใช้แล้ว',confirmButtonColor:'#760d35'});renderMembers()}catch(error){Swal.fire({icon:'error',title:'ไม่สามารถเปลี่ยนรหัสผ่านได้',text:error.message||'เกิดข้อผิดพลาด',confirmButtonColor:'#760d35'})}
   };
  }});
 });
 document.querySelectorAll('[data-member-delete]').forEach(button=>button.onclick=async()=>{
  const x=(d.items||[]).find(item=>item.id===button.dataset.memberDelete);if(!x)return;
  const ok=await Swal.fire({icon:'warning',title:'ยืนยันการลบบัญชีสมาชิก',html:'บัญชี <b>'+esc(x.display_name)+'</b> และข้อมูลทั้งหมดที่ผูกกับสมาชิกนี้ เช่น ประวัติเงินสมทบ หลักฐาน การแจ้งเตือน และประวัติส่วนตัว จะถูกลบออกจากระบบอย่างถาวร ไม่สามารถกู้คืนได้',showCancelButton:true,confirmButtonText:'ลบบัญชีสมาชิก',cancelButtonText:'ยกเลิก',confirmButtonColor:'#b42318'}).then(r=>r.isConfirmed);
  if(!ok)return;try{await api('/members',{method:'DELETE',body:JSON.stringify({id:x.id})});notify('ลบสมาชิกและข้อมูลที่เกี่ยวข้องถาวรเรียบร้อยแล้ว');renderMembers()}catch(error){notify(error.message||'ไม่สามารถลบบัญชีได้','error')}
 });
 document.querySelectorAll('[data-role-save]').forEach(button=>button.onclick=async()=>{const id=button.dataset.roleSave,select=document.querySelector('[data-role-select="'+id+'"]'),loginInput=document.querySelector('[data-login-id="'+id+'"]');if(!select||!loginInput)return;button.disabled=true;try{await api('/members/role',{method:'POST',body:JSON.stringify({user_id:id,role:select.value,login_id:loginInput.value})});notify('ปรับปรุงสิทธิ์และรหัสเข้าใช้งานเรียบร้อยแล้ว');renderMembers()}catch(err){notify(err.message||'เกิดข้อผิดพลาด ไม่สามารถทำรายการได้','error')}finally{button.disabled=false}});
}
function auditActionLabel(action){
 const labels={login:'เข้าสู่ระบบ',logout:'ออกจากระบบ',create:'เพิ่มข้อมูล',update:'แก้ไขข้อมูล',delete:'ลบข้อมูล',approve:'อนุมัติรายการ',reject:'ไม่อนุมัติรายการ',migration:'ปรับปรุงระบบ',publish:'เผยแพร่ข้อมูล',archive:'จัดเก็บข้อมูล',restore:'กู้คืนข้อมูล',upload:'เพิ่มไฟล์',download:'ดาวน์โหลดไฟล์',configure:'ตั้งค่าระบบ',developer_release:'จัดการการอัปเดตระบบ',maintenance:'ตั้งค่าปิดปรับปรุงระบบ',submit:'ส่งข้อมูล'};
 return labels[String(action||'').toLowerCase()]||'ดำเนินการ';
}
function auditEntityLabel(entity){
 const labels={session:'การเข้าใช้งาน',branding:'รูปแบบและตราสัญลักษณ์',settings:'การตั้งค่าระบบ',user:'บัญชีผู้ใช้',member:'สมาชิก',bank_account:'บัญชีธนาคาร',contribution_bank_account:'บัญชีรับเงินสมทบ',contribution_payment:'รายการชำระเงินสมทบ',contribution_period:'รอบเงินสมทบ',developer_release:'การอัปเดตระบบ',system_maintenance:'การปิดปรับปรุงระบบ',transaction:'รายการทางการเงิน',project:'โครงการ',document:'เอกสาร',financial_year:'ปีการเงิน',system:'ระบบ'};
 return labels[String(entity||'').toLowerCase()]||'ข้อมูลทั่วไป';
}
function auditDetailLabel(key){
 const labels={scope:'ส่วนที่ปรับปรุง',scale:'ขนาดที่กำหนด',font:'แบบอักษร',object_key:'ไฟล์ที่จัดเก็บ',size:'ขนาดไฟล์',content_type:'รูปแบบไฟล์',student_id:'รหัสสมาชิก',display_name:'ชื่อผู้ใช้',contribution_amount:'เงินสมทบ',late_fee_per_day:'ค่าปรับต่อวัน',contribution_due_day:'วันครบกำหนดชำระ',contribution_due_time:'เวลาครบกำหนด',logo_scale:'ขนาดตราสัญลักษณ์',role:'กลุ่มผู้ใช้งาน',roles:'กลุ่มผู้ใช้งาน',role_order:'ลำดับการแจ้งอัปเดต',priority_role:'กลุ่มที่ได้รับแจ้งก่อน',all_roles:'แจ้งทุกกลุ่ม',description:'รายละเอียดการอัปเดต',version:'เวอร์ชัน',from_version:'เวอร์ชันเดิม',to_version:'เวอร์ชันใหม่',download_verified:'ตรวจสอบไฟล์แล้ว',account_id:'บัญชีที่เลือก',bank_name:'ธนาคาร',account_name:'ชื่อบัญชี',account_number:'เลขที่บัญชี',purpose:'วัตถุประสงค์',enabled:'สถานะการปิดปรับปรุง',starts_at:'วันเวลาเริ่มต้น',ends_at:'วันเวลาสิ้นสุด',indefinite:'ระยะเวลา',image_key:'ภาพประกอบ'};
 return labels[key]||'ข้อมูลเพิ่มเติม';
}
function auditValueLabel(key,value){
 if(value===null||value===undefined||value==='')return 'ไม่ได้ระบุ';
 if(typeof value==='boolean')return value?'ใช่':'ไม่ใช่';
 if(typeof value==='object'){if(Array.isArray(value))return value.map(x=>auditValueLabel(key,x)).join(', ');const entries=Object.entries(value).filter(([k])=>!['password','token','secret','object_key'].includes(k));return entries.length?entries.map(([k,v])=>auditDetailLabel(k)+' '+auditValueLabel(k,v)).join(' · '):'มีการเปลี่ยนแปลงข้อมูล'}
 if(key==='scope'){const m={sidebar:'แถบเมนูด้านข้าง',login:'หน้าเข้าสู่ระบบ',dashboard:'หน้าหลัก'};return m[value]||String(value)}
 if(key==='content_type'){const m={'image/png':'รูปภาพ PNG','image/jpeg':'รูปภาพ JPEG','font/ttf':'ไฟล์แบบอักษร'};return m[value]||String(value)}
 if(key==='size'&&Number.isFinite(Number(value)))return Number(value).toLocaleString('th-TH')+' ไบต์';
 if(['scale','logo_scale'].includes(key)&&Number.isFinite(Number(value)))return Number(value)+'%';
 if(['contribution_amount','late_fee_per_day'].includes(key))return Number(value).toLocaleString('th-TH')+' บาท';
 if(key==='contribution_due_day')return 'วันที่ '+value;
 if(key==='contribution_due_time')return String(value)+' น.';
 if(key==='role'||key==='priority_role'){const m={super_admin:'ผู้ดูแลระบบสูงสุด',president:'ประธานสาขา',vice_president:'รองประธานสาขา',treasurer:'เหรัญญิก',finance_officer:'เจ้าหน้าที่การเงิน',auditor:'ผู้ตรวจสอบ',member:'สมาชิก',all:'ทุกกลุ่ม'};return m[value]||String(value)}
 if(key==='roles'||key==='role_order')return (Array.isArray(value)?value:[value]).map(x=>auditValueLabel('role',x)).join(' → ');
 if(key==='all_roles')return value?'ทุกกลุ่มผู้ใช้งาน':'เฉพาะกลุ่มที่เลือก';
 if(key==='download_verified')return value?'ยืนยันไฟล์เรียบร้อย':'ยังไม่ได้ยืนยันไฟล์';
 if(key==='enabled')return value?'เปิดใช้งาน':'ปิดใช้งาน';
 if(key==='indefinite')return value?'ไม่กำหนดวันสิ้นสุด':'กำหนดวันสิ้นสุด';
 if(key==='account_id')return 'บัญชีที่เลือกแล้ว';
 return String(value);
}
function formatAuditDetails(item){
 const raw=item.details;if(raw===null||raw===undefined||raw===''){if(item.action==='login'||item.entity==='session')return 'เข้าสู่ระบบสำเร็จ';return 'ไม่มีรายละเอียดเพิ่มเติม'}
 let data=raw;if(typeof raw==='string'){try{data=JSON.parse(raw)}catch(_){return raw}}
 if(item.entity==='developer_release'&&data&&typeof data==='object'){
  const parts=[];if(data.version)parts.push('เวอร์ชัน '+data.version);if(data.description)parts.push('รายละเอียด '+data.description);if(data.role)parts.push('กลุ่มผู้ใช้งาน '+auditValueLabel('role',data.role));if(data.priority_role)parts.push('กลุ่มที่ได้รับแจ้งก่อน '+auditValueLabel('priority_role',data.priority_role));if(data.role_order)parts.push('ลำดับการแจ้ง '+auditValueLabel('role_order',data.role_order));if(data.roles)parts.push('กลุ่มผู้ใช้งาน '+auditValueLabel('roles',data.roles));if(data.all_roles!==undefined)parts.push(auditValueLabel('all_roles',data.all_roles));if(data.download_verified!==undefined)parts.push(auditValueLabel('download_verified',data.download_verified));return parts.join(' · ')||'มีการดำเนินการเกี่ยวกับการอัปเดตระบบ';
 }
 if(item.entity==='contribution_bank_account'&&data&&typeof data==='object')return 'กำหนดบัญชีรับโอนเงินสมทบเรียบร้อยแล้ว';
 if(item.entity==='bank_account'&&data&&typeof data==='object'){const after=data.after;if(data.before||after)return 'ปรับปรุงข้อมูลบัญชีธนาคาร'+(after?.bank_name?' · ธนาคาร '+after.bank_name:'')+(after?.account_name?' · ชื่อบัญชี '+after.account_name:'')}
 if(Array.isArray(data)){const settingNames={contribution_amount:'เงินสมทบ',late_fee_per_day:'ค่าปรับต่อวัน',contribution_due_day:'วันครบกำหนดชำระ',contribution_due_time:'เวลาครบกำหนด',logo_scale:'ขนาดตราสัญลักษณ์'};const parts=data.filter(x=>Array.isArray(x)&&x.length>=2).map(([key,value])=>(settingNames[key]||auditDetailLabel(key))+' '+auditValueLabel(key,value));return parts.length?'ปรับปรุงการตั้งค่าระบบ ได้แก่ '+parts.join(' · '):'ปรับปรุงข้อมูลระบบ'}
 if(data&&typeof data==='object'){
  if(item.entity==='branding'){const scope=data.scope?auditValueLabel('scope',data.scope):'รูปแบบระบบ';if(data.font)return 'กำหนดแบบอักษรเป็น '+data.font+(data.size?' ขนาดไฟล์ '+auditValueLabel('size',data.size):'');if(data.object_key&&String(data.object_key).includes('logo'))return 'ปรับปรุงตราสัญลักษณ์'+(data.content_type?' ('+auditValueLabel('content_type',data.content_type)+')':'');if(data.scale!==undefined)return 'ปรับขนาดการแสดงผลใน'+scope+'เป็น '+auditValueLabel('scale',data.scale)}
  if(item.entity==='user'&&data.display_name)return 'เพิ่มบัญชีผู้ใช้ '+data.display_name+(data.student_id?' (รหัส '+data.student_id+')':'');
  const parts=Object.entries(data).filter(([k])=>!['password','token','secret','object_key'].includes(k)).map(([key,value])=>auditDetailLabel(key)+' : '+auditValueLabel(key,value));return parts.length?parts.join(' · '):'ปรับปรุงข้อมูลเรียบร้อยแล้ว';
 }
 return String(data);
}
async function renderAudit(){
 const d=await api('/audit'),rows=(d.items||[]).map(x=>'<tr><td>'+esc(x.created_at)+'</td><td>'+esc(x.display_name||x.username||'ระบบ')+'</td><td>'+esc(auditActionLabel(x.action))+'</td><td>'+esc(auditEntityLabel(x.entity))+'</td><td>'+esc(formatAuditDetails(x))+'</td><td><button class="action danger" data-audit-delete="'+esc(x.id)+'">ลบประวัติ</button></td></tr>');
 page('ประวัติการดำเนินการ','ตรวจสอบผู้ดำเนินการ รายการ และวันเวลาที่ทำรายการ', '<section class="card"><h3>ประวัติการทำรายการล่าสุด</h3>'+table(['วันและเวลา','ผู้ดำเนินการ','การกระทำ','ประเภทข้อมูล','รายละเอียด','จัดการ'],rows)+'</section>');
 document.querySelectorAll('[data-audit-delete]').forEach(button=>button.onclick=async()=>{const ok=await Swal.fire({icon:'warning',title:'ยืนยันการลบประวัติ',text:'ประวัติที่เลือกจะถูกลบถาวร',showCancelButton:true,confirmButtonText:'ลบประวัติ',cancelButtonText:'ยกเลิก',confirmButtonColor:'#b42318'}).then(x=>x.isConfirmed);if(!ok)return;try{await api('/audit',{method:'DELETE',body:JSON.stringify({id:button.dataset.auditDelete})});notify('ลบประวัติเรียบร้อยแล้ว');renderAudit()}catch(error){notify(error.message||'ไม่สามารถลบประวัติได้','error')}});
}

async function waitForYearSwitch(state){
 if(window.Swal)Swal.fire({title:'กำลังเปลี่ยนปีการเงิน',html:'<p id="yearSwitchMessage">กำลังตรวจสอบสถานะงาน</p><div style="height:12px;background:#eee;border-radius:20px;overflow:hidden"><div id="yearSwitchBar" style="height:100%;width:0;background:#760d35;transition:width .25s"></div></div><p id="yearSwitchPercent">0%</p>',allowOutsideClick:false,allowEscapeKey:false,showConfirmButton:false,didOpen:()=>Swal.showLoading()});
 for(let attempt=0;attempt<240;attempt++){
  const current=await api('/financial-years/state'),job=current.active_job;
  if(window.Swal&&Swal.getHtmlContainer()){const bar=Swal.getHtmlContainer().querySelector('#yearSwitchBar'),pct=Swal.getHtmlContainer().querySelector('#yearSwitchPercent'),msg=Swal.getHtmlContainer().querySelector('#yearSwitchMessage');if(bar)bar.style.width=(job?.progress||0)+'%';if(pct)pct.textContent=(job?.progress||0)+'%';if(msg)msg.textContent=job?.message||'กำลังดำเนินการเปลี่ยนปีการเงิน'}
  if(job?.status==='failed'&&current.lock_active){if(window.Swal)await Swal.fire({icon:'error',title:'ระบบหยุดการเปลี่ยนปีการเงิน',text:job.error||job.message||'กรุณาติดต่อผู้ดูแลระบบสูงสุด',allowOutsideClick:false,confirmButtonColor:'#760d35'});else window.alert(job.error||job.message);return false}
  if(!current.lock_active){if(job?.status==='failed'){if(window.Swal)await Swal.fire({icon:'warning',title:'การเปลี่ยนปีการเงินไม่สำเร็จ',text:'ระบบคืนข้อมูลปีเดิมแล้ว จึงสามารถใช้งานปีเดิมต่อได้',confirmButtonColor:'#760d35'});return true}
   if(window.Swal)await Swal.fire({icon:'success',title:'เปลี่ยนปีการเงินเรียบร้อยแล้ว',text:'ระบบกำลังเตรียมข้อมูลสำหรับปีการเงิน พ.ศ. '+current.current_year,confirmButtonColor:'#760d35',allowOutsideClick:false});
   return true;
  }
  await new Promise(resolve=>setTimeout(resolve,750));
 }
 if(window.Swal)await Swal.fire({icon:'warning',title:'การเปลี่ยนปีการเงินใช้เวลานานกว่าปกติ',text:'ระบบยังคงป้องกันการบันทึกข้อมูลเพื่อความปลอดภัย กรุณารอสักครู่หรือแจ้งผู้ดูแลระบบสูงสุด',allowOutsideClick:false,confirmButtonColor:'#760d35'});
 else window.alert('ระบบยังอยู่ระหว่างเปลี่ยนปีการเงิน กรุณาติดต่อผู้ดูแลระบบ');
 return false;
}
async function showYearUpdateGate(state){
 const target=Number(state.notice?.to_year||state.current_year),from=Number(state.notice?.from_year||0);
 const message='ผู้ดูแลระบบได้เปลี่ยนปีการเงินจาก พ.ศ. '+(from||'ไม่ระบุ')+' เป็น พ.ศ. '+target+' แล้ว';
 const html='<div style="text-align:left;line-height:1.65"><p>'+esc(message)+'</p><p>กรุณากด “อัปเดตระบบ” เพื่อยืนยันการรับทราบและเปิดใช้งานระบบบัญชีในปีการเงินใหม่</p><p style="font-weight:700;color:#9b1747">หน้าต่างแจ้งเตือนนี้ไม่สามารถปิดหรือข้ามได้</p></div>';
 if(window.Swal){
  const result=await Swal.fire({icon:'warning',title:'แจ้งเตือนระบบ',html,confirmButtonText:'อัปเดตระบบ',confirmButtonColor:'#760d35',allowOutsideClick:false,allowEscapeKey:false,allowEnterKey:false,showCancelButton:false,showCloseButton:false});
  if(!result.isConfirmed)return false;
  Swal.fire({title:'กำลังอัปเดตระบบบัญชี',html:'<p id="yearUpdateMessage">กำลังตรวจสอบปีการเงิน พ.ศ. '+target+'</p><div style="height:12px;background:#eee;border-radius:20px;overflow:hidden"><div id="yearUpdateBar" style="height:100%;width:20%;background:#760d35;transition:width .25s"></div></div><p id="yearUpdatePercent" style="font-weight:700">20%</p>',allowOutsideClick:false,allowEscapeKey:false,showConfirmButton:false,didOpen:()=>Swal.showLoading()});
  try{
   const bar=Swal.getHtmlContainer().querySelector('#yearUpdateBar'),pct=Swal.getHtmlContainer().querySelector('#yearUpdatePercent'),msg=Swal.getHtmlContainer().querySelector('#yearUpdateMessage');
   if(bar)bar.style.width='45%';if(pct)pct.textContent='45%';if(msg)msg.textContent='กำลังตรวจสอบคลังข้อมูลปีการเงิน พ.ศ. '+target;
   await api('/financial-years/update',{method:'POST',body:JSON.stringify({})});
   if(bar)bar.style.width='85%';if(pct)pct.textContent='85%';if(msg)msg.textContent='กำลังปรับปรุงสิทธิ์และเตรียมหน้าระบบ';
   await new Promise(resolve=>setTimeout(resolve,250));
   if(bar)bar.style.width='100%';if(pct)pct.textContent='100%';
   await new Promise(resolve=>setTimeout(resolve,250));
   await Swal.fire({icon:'success',title:'อัปเดตระบบเรียบร้อยแล้ว',text:'ขณะนี้ระบบพร้อมใช้งานในปีการเงิน พ.ศ. '+target,confirmButtonColor:'#760d35',allowOutsideClick:false,allowEscapeKey:false});
   return true;
  }catch(error){await Swal.fire({icon:'error',title:'ไม่สามารถอัปเดตระบบได้',text:error.message||'กรุณาติดต่อผู้ดูแลระบบ',confirmButtonColor:'#760d35',allowOutsideClick:false,allowEscapeKey:false});return false}
 }
 return await new Promise(resolve=>{
  const overlay=document.createElement('div');
  overlay.id='financialYearUpdateGate';
  overlay.setAttribute('role','alertdialog');
  overlay.setAttribute('aria-modal','true');
  overlay.setAttribute('aria-labelledby','financialYearUpdateTitle');
  Object.assign(overlay.style,{position:'fixed',inset:'0',zIndex:'999999',background:'rgba(20,8,13,.78)',display:'grid',placeItems:'center',padding:'20px'});
  const panel=document.createElement('section');
  Object.assign(panel.style,{width:'min(560px,100%)',background:'#fff',borderRadius:'20px',padding:'28px',boxShadow:'0 20px 70px rgba(0,0,0,.3)',color:'#282126',fontFamily:'inherit',lineHeight:'1.65'});
  const heading=document.createElement('h2');heading.id='financialYearUpdateTitle';heading.textContent='แจ้งเตือนระบบ';Object.assign(heading.style,{margin:'0 0 12px',color:'#760d35',fontSize:'26px'});
  const body=document.createElement('p');body.textContent=message;Object.assign(body.style,{fontSize:'19px',fontWeight:'700',margin:'0 0 12px'});
  const note=document.createElement('p');note.textContent='กรุณากด “อัปเดตระบบ” เพื่อยืนยันการรับทราบและเปิดใช้งานระบบบัญชีในปีการเงินใหม่ หน้าต่างนี้ไม่สามารถปิดหรือข้ามได้';note.style.margin='0 0 20px';
  const status=document.createElement('p');status.setAttribute('role','status');status.style.color='#9b1747';status.style.minHeight='24px';
  const button=document.createElement('button');button.type='button';button.textContent='อัปเดตระบบ';Object.assign(button.style,{width:'100%',border:'0',borderRadius:'28px',padding:'13px 20px',background:'#760d35',color:'#fff',fontWeight:'700',fontSize:'17px',cursor:'pointer'});
  panel.append(heading,body,note,button,status);overlay.append(panel);
  const blockDismiss=e=>{if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation()}else if(e.key==='Tab'){e.preventDefault();button.focus()}};
  document.addEventListener('keydown',blockDismiss,true);
  overlay.addEventListener('click',e=>{if(e.target===overlay){e.preventDefault();e.stopPropagation()}});
  button.addEventListener('click',async()=>{
   button.disabled=true;button.textContent='กำลังอัปเดตระบบ...';status.textContent='กำลังตรวจสอบคลังข้อมูลและยืนยันปีการเงิน';
   try{await api('/financial-years/update',{method:'POST',body:JSON.stringify({})});document.removeEventListener('keydown',blockDismiss,true);overlay.remove();resolve(true)}
   catch(error){status.textContent=error.message||'ไม่สามารถอัปเดตระบบได้ กรุณาลองอีกครั้ง';button.disabled=false;button.textContent='ลองอัปเดตอีกครั้ง';button.focus()}
  });
  document.body.append(overlay);button.focus();
 });
}
let financialYearWatchTimer=null,financialYearGateBusy=false;
function stopFinancialYearWatcher(){
 if(financialYearWatchTimer)clearInterval(financialYearWatchTimer);
 financialYearWatchTimer=null;financialYearGateBusy=false;
}
function startFinancialYearWatcher(){
 if(!window.ssUser||window.ssUser.role==='super_admin'){stopFinancialYearWatcher();return}
 if(financialYearWatchTimer)return;
 financialYearWatchTimer=setInterval(async()=>{
  if(financialYearGateBusy)return;
  financialYearGateBusy=true;
  try{
   const state=await api('/financial-years/state');
   if(state.lock_active){const ready=await waitForYearSwitch(state);if(ready)await window.dashboard();return}
   if(state.needs_update){const updated=await showYearUpdateGate(state);if(updated)await window.dashboard()}
  }catch(error){console.warn('[SSFinance] financial-year status check failed',error)}
  finally{financialYearGateBusy=false}
 },5000);
}
let securityNotificationTimer=null,securityNotificationBusy=false;
async function checkSecurityNotifications(){
 if(securityNotificationBusy||!window.ssUser)return;
 securityNotificationBusy=true;
 try{
  const result=await api('/notifications/security'),items=result.items||[];
  for(const item of items){
   if(window.Swal)await Swal.fire({icon:'warning',title:'แจ้งเตือนความปลอดภัย',text:item.body,confirmButtonText:'รับทราบ',confirmButtonColor:'#760d35',showCancelButton:false,allowOutsideClick:false,allowEscapeKey:false,allowEnterKey:true});
   else window.alert('แจ้งเตือนความปลอดภัย: '+item.body);
   await api('/notifications/security/read',{method:'POST',body:JSON.stringify({id:item.id})});
  }
 }catch(error){console.warn('[SSFinance] security notice check failed',error)}
 finally{securityNotificationBusy=false}
}
function startSecurityNotificationWatcher(){
 if(securityNotificationTimer)clearInterval(securityNotificationTimer);
 checkSecurityNotifications();
 securityNotificationTimer=setInterval(checkSecurityNotifications,10000);
}
function stopSecurityNotificationWatcher(){
 if(securityNotificationTimer)clearInterval(securityNotificationTimer);
 securityNotificationTimer=null;securityNotificationBusy=false;
}
async function showUserAnnouncements(){
 if(!window.Swal)return;
 const result=await api('/announcements'),items=(result.items||[]).filter(x=>!x.is_read);
 for(const item of items){
  const image=item.image_url?'<img src="'+esc(item.image_url)+'" alt="" style="max-width:100%;max-height:260px;object-fit:contain;border-radius:12px;margin:8px auto">':'';
  const attachment=item.attachment_url?'<p><a href="'+esc(item.attachment_url)+'" target="_blank" rel="noopener">เปิดไฟล์แนบ: '+esc(item.attachment_name||'เอกสารแนบ')+'</a></p>':'';
  const body='<div style="text-align:left;white-space:pre-wrap;line-height:1.55">'+esc(item.body)+'</div>'+image+attachment;
  const menuAccess={dashboard:['super_admin','president','vice_president','treasurer','member'],finance:['super_admin','treasurer','president'],contributions:['super_admin','treasurer','president','vice_president','member'],reimbursements:['super_admin','treasurer','president','vice_president','member'],projects:['super_admin','president','vice_president','treasurer','member'],documents:['super_admin','president','vice_president','treasurer'],reports:['super_admin','president','treasurer'],members:['super_admin','president','vice_president'],settings:['super_admin'],audit:['super_admin'],announcements:['super_admin']};const targetAllowed=item.button_type!=='internal'||(menuAccess[item.button_target]||[]).includes(window.ssUser?.role);const hasButton=!!item.button_label&&item.button_type!=='none'&&!!item.button_target&&targetAllowed;
  const response=await Swal.fire({title:esc(item.title),html:body,width:620,confirmButtonText:hasButton?esc(item.button_label):'รับทราบ',confirmButtonColor:'#760d35',showCancelButton:true,cancelButtonText:'ปิด',cancelButtonColor:'#777',imageUrl:null});
  await api('/announcements/'+encodeURIComponent(item.id)+'/read',{method:'POST',body:JSON.stringify({})}).catch(()=>{});
  if(response.isConfirmed&&hasButton){
   if(item.button_type==='external'){const target=String(item.button_target);if(target.toLowerCase().startsWith('https://'))window.location.assign(target)}
   else if(['dashboard','finance','contributions','reimbursements','projects','documents','reports','members','settings','audit','announcements'].includes(item.button_target))await loadView(item.button_target);
  }
 }
}
async function renderAnnouncements(){
 if(!window.ssUser||window.ssUser.role!=='super_admin'){page('ไม่มีสิทธิ์เข้าถึง','เมนูนี้สำหรับผู้ดูแลระบบสูงสุดเท่านั้น','<section class="card empty">ไม่มีสิทธิ์จัดการประกาศ</section>');return}
 const [d,memberData,templateData]=await Promise.all([api('/announcements'),api('/members'),api('/announcement-templates')]);
 const items=d.items||[],recipients=(memberData.items||[]).filter(x=>x.active),templates=templateData.items||[];
 const roleNames={president:'ประธานสาขา',vice_president:'รองประธานสาขา',treasurer:'เหรัญญิก',member:'สมาชิกทั่วไป'};
 const rows=items.map(x=>'<article class="card" style="margin:10px 0"><div style="display:flex;justify-content:space-between;gap:12px;align-items:start"><div><h3>'+esc(x.title)+'</h3><p>'+esc(x.body)+'</p><small class="muted">กลุ่มผู้รับ: '+esc(x.audience_label||'ผู้ใช้งานทุกคน')+'</small><br><small class="muted">เผยแพร่ '+esc(x.published_at||x.created_at)+'</small>'+(x.image_url?'<img src="'+esc(x.image_url)+'" style="max-width:220px;max-height:140px;object-fit:contain;border-radius:10px">':'')+(x.attachment_url?'<p><a href="'+esc(x.attachment_url)+'" target="_blank" rel="noopener">ไฟล์แนบ: '+esc(x.attachment_name||'เปิดไฟล์')+'</a></p>':'')+'</div><button class="action" data-announcement-delete="'+esc(x.id)+'">ยกเลิกประกาศ</button></div></article>').join('');
 const templateRows=templates.map(item=>'<tr><td><b>'+esc(item.name)+'</b><small class="muted" style="display:block">'+esc(item.title)+'</small></td><td>'+esc(item.button_type==='external'?item.button_target:item.button_type==='internal'?'เมนู: '+item.button_target:'ไม่มีปุ่ม')+'</td><td>'+esc(item.audience_type==='roles'?(item.audience_roles||[]).map(r=>roleNames[r]||r).join(', '):'ผู้ใช้งานทุกคน')+'</td><td><button class="action" type="button" data-announcement-template-edit="'+esc(item.id)+'">แก้ไข</button> <button class="action danger" type="button" data-announcement-template-delete="'+esc(item.id)+'">ลบ</button></td></tr>').join('');
 const importOptions=templates.map(item=>'<option value="'+esc(item.id)+'">'+esc(item.name)+' — '+esc(item.title)+'</option>').join('');
 page('จัดการแจ้งเตือน','สร้างประกาศพร้อมรูปภาพ ไฟล์แนบ และปุ่มเชื่อมโยงเมนูหรือเว็บไซต์ภายนอก',
 '<section class="card"><h3><i class="fa-solid fa-bookmark"></i> จัดการเทมเพลตแจ้งเตือน</h3><p class="muted">บันทึกหัวข้อ รายละเอียด กลุ่มเป้าหมาย และการเชื่อมโยง เพื่อนำกลับมาใช้ในครั้งต่อไป</p><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:end;margin-bottom:12px"><div style="flex:1;min-width:210px"><label>ชื่อเทมเพลต</label><input class="field" id="announcementTemplateName" maxlength="100" placeholder="เช่น แจ้งข่าวสารประจำสาขา"></div><button class="primary" id="saveAnnouncementTemplate" type="button">บันทึกเทมเพลต</button><button class="action" id="clearAnnouncementTemplateEdit" type="button">ยกเลิกการแก้ไข</button></div>'+table(['ชื่อเทมเพลต','การเชื่อมโยง','กลุ่มเป้าหมาย','จัดการ'],templateRows,'ยังไม่มีเทมเพลตแจ้งเตือน')+'</section>'+
 '<section class="card"><h3>สร้างประกาศใหม่</h3><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:12px"><select class="field" id="announcementTemplateImport" style="max-width:360px"><option value="">เลือกเทมเพลตเพื่อนำเข้า</option>'+importOptions+'</select><button class="action" type="button" id="importAnnouncementTemplate">นำเข้าเทมเพลต</button></div><form id="announcementForm"><label>หัวข้อแจ้งเตือน</label><input class="field" name="title" maxlength="180" required placeholder="ระบุหัวข้อประกาศ"><label>เนื้อหา</label><textarea class="field" name="body" rows="5" maxlength="12000" required placeholder="รายละเอียดประกาศ"></textarea><label>กลุ่มเป้าหมาย</label><select class="field" name="audience_type" id="announcementAudienceType"><option value="all">ส่งให้ผู้ใช้งานทุกคน</option><option value="roles">ส่งตามระดับสิทธิ์</option><option value="users">เลือกเป็นรายบุคคล</option></select><div id="announcementRolesWrap" class="hidden" style="padding:12px;border:1px solid var(--line);border-radius:12px;margin:8px 0"><strong>เลือกระดับสิทธิ์ผู้รับ</strong><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:8px;margin-top:8px">'+Object.entries(roleNames).map(([r,l])=>{const count=recipients.filter(x=>x.role===r).length;return '<label style="display:flex;gap:8px;align-items:center"><input type="checkbox" name="audience_role_choice" value="'+r+'" '+(count?'':'disabled')+'> '+l+' ('+count+' คน)</label>'}).join('')+'</div><small class="muted">เลือกได้มากกว่าหนึ่งระดับสิทธิ์</small></div><div id="announcementUsersWrap" class="hidden" style="padding:12px;border:1px solid var(--line);border-radius:12px;margin:8px 0"><label>ค้นหา/เลือกรายบุคคล (เลือกได้หลายคน)</label><input class="field" id="announcementUserSearch" type="search" placeholder="ค้นหาจากชื่อหรือรหัสผู้ใช้"><select class="field" id="announcementUserIds" multiple size="7" style="min-height:150px">'+recipients.map(x=>'<option value="'+esc(x.id)+'">'+esc(x.display_name)+' · '+esc(x.student_id||x.username)+' · '+esc(roleNames[x.role]||x.role)+'</option>').join('')+'</select><small class="muted">กด Ctrl ค้างไว้เพื่อเลือกหลายรายชื่อบนคอมพิวเตอร์</small></div><label>รูปภาพประกอบ (JPG, PNG, WebP ไม่เกิน 5 MB)</label><input class="field" name="image" type="file" accept="image/jpeg,image/png,image/webp"><label>ไฟล์แนบ (ไม่เกิน 10 MB)</label><input class="field" name="attachment" type="file"><label>การแสดงปุ่ม</label><select class="field" name="button_type" id="announcementButtonType"><option value="none">ไม่แสดงปุ่ม</option><option value="internal">เชื่อมโยงไปยังเมนูในระบบ</option><option value="external">เชื่อมโยงเว็บไซต์ภายนอก</option></select><div id="announcementInternalWrap" class="hidden"><label>เลือกเมนูปลายทาง</label><select class="field" name="internal_target"><option value="dashboard">หน้าหลัก</option><option value="finance">การเงิน</option><option value="contributions">เงินสมทบสาขา</option><option value="reimbursements">เบิกจ่าย / ขออนุมัติ</option><option value="projects">โครงการและกิจกรรม</option><option value="documents">เอกสารและไฟล์</option><option value="reports">รายงาน</option><option value="members">สมาชิกและสิทธิ์</option><option value="settings">ตั้งค่าระบบ</option></select></div><div id="announcementExternalWrap" class="hidden"><label>URL เว็บไซต์ภายนอก (HTTPS)</label><input class="field" name="external_target" type="url" placeholder="https://example.com"></div><label>ชื่อปุ่ม (ถ้าเลือกให้แสดงปุ่ม)</label><input class="field" name="button_label" maxlength="60" placeholder="เช่น ดูโครงการ"><div style="display:flex;gap:10px;flex-wrap:wrap"><button class="action" type="button" id="previewAnnouncement">พรีวิวประกาศ</button><label style="display:flex;align-items:center;gap:9px;margin:12px 0"><input type="checkbox" name="send_email" value="1"> <span><b>ส่งไปยัง Email</b><small class="muted" style="display:block">ส่งอีเมลถึงผู้ใช้ที่ผูกบัญชี Email ในกลุ่มเป้าหมายเดียวกัน</small></span></label><button class="primary" type="submit" style="max-width:220px">ส่งประกาศ</button></div></form></section><section class="card"><h3>ประกาศที่เผยแพร่อยู่</h3>'+(rows||'<div class="empty">ยังไม่มีประกาศ</div>')+'</section>');
 const form=document.getElementById('announcementForm'),type=document.getElementById('announcementButtonType'),internal=document.getElementById('announcementInternalWrap'),external=document.getElementById('announcementExternalWrap'),audience=document.getElementById('announcementAudienceType'),rolesWrap=document.getElementById('announcementRolesWrap'),usersWrap=document.getElementById('announcementUsersWrap'),userSearch=document.getElementById('announcementUserSearch'),userSelect=document.getElementById('announcementUserIds');
 const sync=()=>{internal.classList.toggle('hidden',type.value!=='internal');external.classList.toggle('hidden',type.value!=='external')};type.onchange=sync;sync();
 const syncAudience=()=>{rolesWrap.classList.toggle('hidden',audience.value!=='roles');usersWrap.classList.toggle('hidden',audience.value!=='users')};audience.onchange=syncAudience;syncAudience();
 userSearch.oninput=()=>{const q=userSearch.value.trim().toLocaleLowerCase();[...userSelect.options].forEach(o=>{o.hidden=!!q&&!o.textContent.toLocaleLowerCase().includes(q)})};
 function selectedAnnouncementRoles(){return [...form.querySelectorAll('input[name="audience_role_choice"]:checked')].map(x=>x.value)}
 function fillAnnouncementTemplate(item){
  form.elements.title.value=item.title||'';form.elements.body.value=item.body||'';type.value=item.button_type||'none';form.elements.button_label.value=item.button_label||'';
  if(type.value==='internal')form.elements.internal_target.value=item.button_target||'dashboard';if(type.value==='external')form.elements.external_target.value=item.button_target||'';
  audience.value=item.audience_type==='roles'?'roles':'all';form.querySelectorAll('input[name="audience_role_choice"]').forEach(x=>x.checked=(item.audience_roles||[]).includes(x.value));[...userSelect.options].forEach(x=>x.selected=false);
  sync();syncAudience();
 }
 document.getElementById('importAnnouncementTemplate').onclick=()=>{const id=document.getElementById('announcementTemplateImport').value,item=templates.find(x=>x.id===id);if(!item){notify('กรุณาเลือกเทมเพลต','info');return}fillAnnouncementTemplate(item);notify('นำเข้าเทมเพลตเรียบร้อยแล้ว')};
 const clearTemplateEdit=()=>{form.dataset.templateId='';document.getElementById('announcementTemplateName').value='';document.getElementById('saveAnnouncementTemplate').textContent='บันทึกเทมเพลต'};document.getElementById('clearAnnouncementTemplateEdit').onclick=clearTemplateEdit;
 document.querySelectorAll('[data-announcement-template-edit]').forEach(button=>button.onclick=()=>{const item=templates.find(x=>x.id===button.dataset.announcementTemplateEdit);if(!item)return;fillAnnouncementTemplate(item);form.dataset.templateId=item.id;document.getElementById('announcementTemplateName').value=item.name;document.getElementById('saveAnnouncementTemplate').textContent='บันทึกการแก้ไขเทมเพลต';document.getElementById('announcementTemplateName').scrollIntoView({behavior:'smooth',block:'center'})});
 document.getElementById('saveAnnouncementTemplate').onclick=async event=>{
  const save=event.currentTarget,name=document.getElementById('announcementTemplateName').value.trim();
  if(!name){notify('กรุณาระบุชื่อเทมเพลต','error');return}
  if(audience.value==='users'){notify('เทมเพลตบันทึกกลุ่มผู้ใช้เป็นรายบุคคลไม่ได้ กรุณาเลือกทุกคนหรือกลุ่มสิทธิ์','error');return}if(audience.value==='roles'&&!selectedAnnouncementRoles().length){notify('กรุณาเลือกระดับสิทธิ์อย่างน้อยหนึ่งรายการก่อนบันทึกเทมเพลต','error');return}
  const payload={id:form.dataset.templateId||undefined,name,title:form.elements.title.value.trim(),body:form.elements.body.value.trim(),button_label:form.elements.button_label.value.trim(),button_type:type.value,button_target:type.value==='internal'?form.elements.internal_target.value:type.value==='external'?form.elements.external_target.value:'',audience_type:audience.value,audience_roles:audience.value==='roles'?selectedAnnouncementRoles():[]};
  save.disabled=true;try{await api('/announcement-templates',{method:'POST',body:JSON.stringify(payload)});notify('บันทึกเทมเพลตเรียบร้อยแล้ว');await renderAnnouncements()}catch(error){notify(error.message||'บันทึกเทมเพลตไม่สำเร็จ','error')}finally{save.disabled=false}
 };
 document.querySelectorAll('[data-announcement-template-delete]').forEach(button=>button.onclick=async()=>{const ok=await Swal.fire({icon:'warning',title:'ลบเทมเพลตนี้หรือไม่',showCancelButton:true,confirmButtonText:'ลบเทมเพลต',cancelButtonText:'ยกเลิก',confirmButtonColor:'#b42318'}).then(x=>x.isConfirmed);if(!ok)return;try{await api('/announcement-templates/'+button.dataset.announcementTemplateDelete,{method:'DELETE'});await renderAnnouncements()}catch(error){notify(error.message||'ลบเทมเพลตไม่สำเร็จ','error')}});
 const preview=document.getElementById('previewAnnouncement');preview.onclick=async()=>{
  const title=form.elements.title.value.trim()||'ตัวอย่างหัวข้อแจ้งเตือน',body=form.elements.body.value.trim()||'ตัวอย่างเนื้อหาประกาศ',label=form.elements.button_label.value.trim()||'รับทราบ',image=form.elements.image.files[0],attachment=form.elements.attachment.files[0];
  const imageUrl=image?URL.createObjectURL(image):null,buttonType=type.value,target=buttonType==='internal'?form.elements.internal_target.value:form.elements.external_target.value;
  const attachmentText=attachment?'<p>ไฟล์แนบ: '+esc(attachment.name)+'</p>':'';
  await Swal.fire({title:esc(title),html:'<div style="text-align:left;white-space:pre-wrap">'+esc(body)+'</div>'+(imageUrl?'<img src="'+imageUrl+'" style="max-width:100%;max-height:240px;object-fit:contain;margin-top:10px">':'')+attachmentText,confirmButtonText:buttonType==='none'?'รับทราบ':esc(label),showCancelButton:true,cancelButtonText:'ปิด',confirmButtonColor:'#760d35'});
  if(imageUrl)URL.revokeObjectURL(imageUrl);
  if(buttonType!=='none'&&target)notify('ตัวอย่างปลายทาง: '+target,'info');
 };
 form.onsubmit=async e=>{e.preventDefault();const button=form.querySelector('button[type=submit]');button.disabled=true;try{
  const payload=new FormData(form);payload.delete('internal_target');payload.delete('external_target');payload.delete('audience_role_choice');payload.delete('audience_roles');payload.delete('audience_user_ids');payload.set('button_target',type.value==='internal'?form.elements.internal_target.value:type.value==='external'?form.elements.external_target.value:'');payload.set('audience_roles',JSON.stringify(selectedAnnouncementRoles()));payload.set('audience_user_ids',JSON.stringify([...userSelect.selectedOptions].map(x=>x.value)));
  const response=await fetch('/api/announcements',{method:'POST',body:payload,credentials:'include'}),data=await response.json().catch(()=>({}));if(!response.ok)throw new Error(data.message||'ส่งประกาศไม่สำเร็จ');
  notify('เผยแพร่ประกาศเรียบร้อยแล้ว');await renderAnnouncements();
 }catch(error){notify(error.message||'ส่งประกาศไม่สำเร็จ','error')}finally{button.disabled=false}};
 document.querySelectorAll('[data-announcement-delete]').forEach(button=>button.onclick=async()=>{const ok=window.Swal?await Swal.fire({icon:'warning',title:'ยกเลิกประกาศนี้?',showCancelButton:true,confirmButtonText:'ยกเลิกประกาศ',cancelButtonText:'กลับ',confirmButtonColor:'#b42318'}).then(x=>x.isConfirmed):window.confirm('ยกเลิกประกาศนี้หรือไม่');if(!ok)return;try{await api('/announcements',{method:'DELETE',body:JSON.stringify({id:button.dataset.announcementDelete})});await renderAnnouncements()}catch(error){notify(error.message,'error')}});
}

function archiveRoleLabel(value){
 const labels={super_admin:'ผู้ดูแลระบบสูงสุด',president:'ประธานสาขา',vice_president:'รองประธานสาขา',treasurer:'เหรัญญิก',member:'สมาชิกทั่วไป'};
 return labels[String(value||'')]||String(value||'-');
}
function archiveActionLabel(value){
 const labels={login:'เข้าสู่ระบบ',logout:'ออกจากระบบ',create:'สร้างข้อมูลใหม่',update:'แก้ไขข้อมูล',update_role:'เปลี่ยนระดับสิทธิ์บัญชีผู้ใช้',delete:'ลบข้อมูล',delete_access:'ปิดบัญชีผู้ใช้',approve:'อนุมัติรายการ',reject:'ไม่อนุมัติรายการ',migration:'ปรับปรุงระบบ',publish:'เผยแพร่ข้อมูล',archive:'สำรองข้อมูลย้อนหลัง',restore:'กู้คืนข้อมูลย้อนหลัง',upload:'อัปโหลดเอกสาร',download:'ดาวน์โหลดเอกสาร',auto_create:'ระบบสร้างรายการอัตโนมัติ',password_reset:'รีเซ็ตรหัสผ่านสมาชิก',pay:'บันทึกการโอนเงินจริง',import:'นำเข้าข้อมูล',review:'ตรวจสอบรายการ',submit:'ส่งหลักฐานการชำระเงิน',approved:'ยืนยันการชำระเงิน'};
 return labels[String(value||'').toLowerCase()]||String(value||'ดำเนินการ').replace(/_/g,' ');
}
function archiveAuditActionLabel(item){
 const action=String(item.action||'').toLowerCase(),entity=String(item.entity||'').toLowerCase();
 if(action==='update_role')return 'เปลี่ยนระดับสิทธิ์บัญชีผู้ใช้';
 if(action==='password_reset')return 'เปลี่ยนรหัสผ่านสมาชิก';
 if(action==='delete_access')return 'ปิดบัญชีผู้ใช้';
 if(entity==='financial_year'&&action==='publish')return 'เผยแพร่ปีการเงิน';
 if(entity==='financial_year'&&action==='update')return 'เปลี่ยนปีการเงิน';
 if(entity==='user'&&action==='create')return 'เพิ่มบัญชีผู้ใช้';
 if(entity==='reimbursement'&&action==='create')return 'ส่งคำขอเบิกจ่าย';
 if(entity==='reimbursement'&&action==='approve')return 'อนุมัติคำขอเบิกจ่าย';
 if(entity==='reimbursement'&&action==='reject')return 'ไม่อนุมัติคำขอเบิกจ่าย';
 if(entity==='reimbursement'&&action==='pay')return 'บันทึกการโอนเงินเบิกจ่าย';
 if(entity==='contribution_period'&&action==='create')return 'สร้างรอบเงินสมทบ';
 if(entity==='contribution_payment'&&action==='submit')return 'ส่งหลักฐานเงินสมทบ';
 if(entity==='contribution_payment'&&action==='approved')return 'ยืนยันการชำระเงินสมทบ';
 if(entity==='announcement'&&action==='publish')return 'เผยแพร่ประกาศ';
 return archiveActionLabel(action);
}
function archiveEntityLabel(value){
 const labels={session:'การเข้าใช้งาน',branding:'ตราสัญลักษณ์และรูปแบบระบบ',settings:'การตั้งค่าระบบ',user:'บัญชีผู้ใช้',member:'สมาชิก',bank_account:'บัญชีธนาคาร',transaction:'รายการรับ–จ่าย',project:'โครงการและกิจกรรม',document:'เอกสาร',financial_year:'ปีการเงิน',system:'ระบบ',reimbursement:'คำขอเบิกจ่าย',reimbursement_approval:'การอนุมัติคำขอเบิก',contribution_payment:'การชำระเงินสมทบ',contribution_period:'รอบเงินสมทบ'};
 return labels[String(value||'').toLowerCase()]||String(value||'ข้อมูลทั่วไป').replace(/_/g,' ');
}
function archiveStatusLabel(resource,value){
 const common={active:'กำลังใช้งาน',inactive:'ปิดใช้งาน',completed:'เสร็จสิ้น',complete:'เสร็จสิ้น',cancelled:'ยกเลิก',canceled:'ยกเลิก',draft:'ฉบับร่าง',pending:'รอตรวจสอบ',approved:'ยืนยันการชำระแล้ว',rejected:'ไม่อนุมัติ'};
 const reimbursement={pending_treasurer:'รอเหรัญญิกอนุมัติ',pending_vice_president:'รอรองประธานอนุมัติ',pending_president:'รอประธานสาขาอนุมัติ',approved_to_pay:'อนุมัติครบแล้ว รอโอนเงิน',paying:'กำลังบันทึกการโอนเงิน',paid:'โอนเงินเรียบร้อยแล้ว'};
 const project={planned:'วางแผนไว้',in_progress:'กำลังดำเนินการ',ongoing:'กำลังดำเนินการ',completed:'เสร็จสิ้น',cancelled:'ยกเลิก',pending:'รอดำเนินการ'};
 const key=String(value||'');
 const map=resource==='reimbursements'?{...common,...reimbursement}:resource==='projects'?{...common,...project}:common;
 return map[key]||key.replace(/_/g,' ');
}
function archiveTypeLabel(value){
 const labels={income:'รายรับ',expense:'รายจ่าย',contribution:'เงินสมทบ',transfer_in:'เงินโอนเข้า',transfer_out:'เงินโอนออก',approved:'อนุมัติแล้ว',approve:'อนุมัติ',rejected:'ไม่อนุมัติ',reject:'ไม่อนุมัติ',pay:'บันทึกการจ่ายเงิน',approved_to_pay:'อนุมัติครบแล้ว รอโอนเงิน'};
 return labels[String(value||'')]||String(value||'-').replace(/_/g,' ');
}
function archiveStageLabel(value){
 const labels={treasurer:'เหรัญญิก',vice_president:'รองประธานสาขา',president:'ประธานสาขา',pending_treasurer:'รอเหรัญญิกอนุมัติ',pending_vice_president:'รอรองประธานอนุมัติ',pending_president:'รอประธานสาขาอนุมัติ',approved_to_pay:'ขั้นตอนบันทึกการจ่ายเงินจริง'};
 return labels[String(value||'')]||String(value||'-').replace(/_/g,' ');
}
function archivePersonName(id,users){
 if(!id)return '-';
 const person=(users||[]).find(x=>x.id===id||x.username===id||x.student_id===id);
 if(!person)return 'ผู้ใช้งานที่ไม่มีข้อมูลในคลัง';
 const username=person.username||person.student_id||'';
 const role=person.role?archiveRoleLabel(person.role):'';
 const display=person.display_name&&person.display_name!==username?person.display_name:role||person.display_name||username;
 return display+(username&&display!==username?' ('+username+')':'');
}
function archiveAccountName(id,accounts){
 if(!id)return '-';
 const account=(accounts||[]).find(x=>x.id===id);
 return account?[account.bank_name,account.purpose].filter(Boolean).join(' — '):String(id);
}
function archiveAuditDetails(item,users,accounts){
 const raw=item.details;
 if(raw===null||raw===undefined||raw===''){
  if(item.entity==='session'&&item.action==='login')return 'เข้าสู่ระบบสำเร็จ';
  if(item.entity==='session'&&item.action==='logout')return 'ออกจากระบบเรียบร้อยแล้ว';
  if(item.entity==='contribution_payment'&&item.action==='submit')return 'สมาชิกส่งหลักฐานการชำระเงินสมทบแล้ว';
  if(item.entity==='contribution_period'&&item.action==='create')return 'สร้างรอบเงินสมทบใหม่แล้ว';
  if(item.entity==='reimbursement'&&item.action==='create')return 'ส่งคำขอเบิกจ่ายแล้ว';
  return 'ไม่มีรายละเอียดเพิ่มเติม';
 }
 let data=raw;
 if(typeof raw==='string'){try{data=JSON.parse(raw)}catch(_){return String(raw)}}
 if(!data||typeof data!=='object')return String(data);
 if(Array.isArray(data)){
  const parts=data.filter(x=>Array.isArray(x)&&x.length>1).map(([key,value])=>({contribution_amount:'เงินสมทบ',late_fee_per_day:'ค่าปรับต่อวัน',contribution_due_day:'วันครบกำหนดชำระ',contribution_due_time:'เวลาครบกำหนด'}[key]||auditDetailLabel(key))+' : '+auditValueLabel(key,value));
  return parts.join(' • ')||'ปรับปรุงการตั้งค่าระบบ';
 }
 if(item.entity==='user'){
  const before=data.before||{},after=data.after||{};
  if(before.role&&after.role&&before.role!==after.role)return 'เปลี่ยนสิทธิ์บัญชี '+(after.username||before.username||'ผู้ใช้')+' จาก '+archiveRoleLabel(before.role)+' เป็น '+archiveRoleLabel(after.role);
  if(before.username&&after.username&&before.username!==after.username)return 'เปลี่ยนชื่อผู้ใช้จาก '+before.username+' เป็น '+after.username;
  if(data.display_name)return 'เพิ่มบัญชีผู้ใช้ '+data.display_name+(data.student_id?' (รหัสสมาชิก '+data.student_id+')':'')+(data.role?' และกำหนดสิทธิ์เป็น '+archiveRoleLabel(data.role):'');
  if(data.target_username)return 'รีเซ็ตรหัสผ่านของบัญชี '+data.target_username+' แล้ว';
 }
 if(item.entity==='financial_year'){
  if(data.from_year!==undefined&&data.to_year!==undefined)return 'เปลี่ยนปีการเงินจาก พ.ศ. '+data.from_year+' เป็น พ.ศ. '+data.to_year+(data.restored_rows!==undefined?' และกู้คืนข้อมูล '+Number(data.restored_rows).toLocaleString('th-TH')+' รายการ':'');
  if(data.year!==undefined)return 'เพิ่มปีการเงิน พ.ศ. '+data.year;
 }
 if(item.entity==='reimbursement'){
  if(item.action==='pay'){
   const parts=['บันทึกการโอนเงินตามคำขอเบิกจ่ายแล้ว'];
   if(data.amount!==undefined)parts.push('จำนวนเงิน '+money(Number(data.amount)));
   if(data.source_purpose)parts.push('แหล่งเงิน '+data.source_purpose);
   if(data.transfer_role)parts.push('ผู้โอน '+archiveRoleLabel(data.transfer_role));
   return parts.join(' • ');
  }
  if(data.from!==undefined||data.to!==undefined)return 'ดำเนินการอนุมัติคำขอเบิกจ่าย'+(data.to!==undefined?' และเปลี่ยนสถานะเป็น '+archiveStatusLabel('reimbursements',data.to):'');
  const parts=[];
  if(data.purpose)parts.push('วัตถุประสงค์ '+data.purpose);
  if(data.amount!==undefined)parts.push('จำนวนเงิน '+money(Number(data.amount)));
  if(data.source_purpose)parts.push('แหล่งเงิน '+data.source_purpose);
  if(data.transfer_role)parts.push('ผู้โอน '+archiveRoleLabel(data.transfer_role));
  if(data.initial_status)parts.push('สถานะ '+archiveStatusLabel('reimbursements',data.initial_status));
  if(data.proof_count!==undefined)parts.push('แนบหลักฐาน '+Number(data.proof_count).toLocaleString('th-TH')+' ไฟล์');
  return parts.join(' • ')||'บันทึกข้อมูลคำขอเบิกจ่าย';
 }
 if(item.entity==='contribution_payment'){
  const parts=[];
  if(data.status)parts.push('ผลการตรวจสอบ '+archiveStatusLabel('contributions',data.status));
  if(data.amount!==undefined)parts.push('จำนวนเงิน '+money(Number(data.amount)));
  return parts.join(' • ')||'ปรับปรุงข้อมูลการชำระเงินสมทบ';
 }
 if(item.entity==='transaction'){
  const parts=[];
  if(data.type)parts.push(archiveTypeLabel(data.type));
  if(data.description)parts.push(data.description);
  if(data.category)parts.push('หมวดหมู่ '+data.category);
  if(data.amount!==undefined)parts.push('จำนวนเงิน '+money(Number(data.amount)));
  if(data.account_id)parts.push('บัญชี '+archiveAccountName(data.account_id,accounts));
  return parts.join(' • ')||'บันทึกรายการรับ–จ่ายเงิน';
 }
 if(item.entity==='announcement'&&data.title)return 'เผยแพร่ประกาศเรื่อง “'+data.title+'”'+(data.recipient_count!==undefined?' ให้ผู้รับ '+Number(data.recipient_count).toLocaleString('th-TH')+' คน':'');
 if(item.entity==='branding'){
  if(data.font)return 'เปลี่ยนแบบอักษรเป็น '+data.font;
  if(data.object_key&&String(data.object_key).includes('logo'))return 'ปรับปรุงตราสัญลักษณ์'+(data.content_type?' ('+data.content_type+')':'');
  if(data.scale!==undefined)return 'ปรับขนาดการแสดงผล '+(data.scope==='sidebar'?'แถบเมนูด้านข้าง':'หน้าเข้าสู่ระบบ')+' เป็น '+Number(data.scale).toLocaleString('th-TH')+'%';
 }
 const labels={title:'หัวข้อ',purpose:'วัตถุประสงค์',description:'รายละเอียด',amount:'จำนวนเงิน',type:'ประเภทรายการ',category:'หมวดหมู่',status:'สถานะ',from_year:'ปีการเงินเดิม',to_year:'ปีการเงินใหม่',source_purpose:'แหล่งเงิน',transfer_role:'ผู้รับผิดชอบการโอน',requester_role:'ตำแหน่งผู้ขอ',target_username:'บัญชีผู้ใช้',username:'ชื่อผู้ใช้',display_name:'ชื่อที่แสดง',proof_count:'จำนวนไฟล์หลักฐาน',recipient_count:'จำนวนผู้รับ',changed_at:'วันเวลาที่เปลี่ยนรหัสผ่าน',bank_name:'ธนาคาร',account_name:'ชื่อบัญชี',account_number:'เลขที่บัญชี',color:'สีประจำบัญชี'};
 const hidden=new Set(['id','user_id','request_id','transaction_id','source_account_id','entity_id','password','password_hash','token','secret','object_key','proof_key','image_key','attachment_key','archive_key','checksum','before_id','after_id','notice_version']);
 const parts=[];
 for(const [key,value] of Object.entries(data)){
  if(hidden.has(key)||(key.endsWith('_id')&&key!=='account_id')||value===null||value===undefined||typeof value==='object')continue;
  let display=String(value);
  if(key==='amount'||key==='contribution_amount')display=money(Number(value));
  else if(key==='type')display=archiveTypeLabel(value);
  else if(key==='status')display=archiveStatusLabel('reimbursements',value);
  else if(key==='transfer_role'||key==='requester_role'||key==='role')display=archiveRoleLabel(value);
  else if(key==='account_id')display=archiveAccountName(value,accounts);
  else if(key==='proof_count')display=Number(value).toLocaleString('th-TH')+' ไฟล์';
  else if(key==='recipient_count')display=Number(value).toLocaleString('th-TH')+' คน';
  else if(key==='from_year'||key==='to_year'||key==='year')display='พ.ศ. '+value;
  else if(key==='changed_at')display=formatThaiTimestamp(value);
  parts.push((labels[key]||auditDetailLabel(key))+' : '+display);
 }
 return parts.join(' • ')||'ปรับปรุงข้อมูลเรียบร้อยแล้ว';
}

async function renderTwoFactorSettings(){
 const state=await api('/security/2fa/status'),configured=!!state.configured,enabled=!!state.enabled;
 const statusMarkup=enabled?'<span style="color:#16834a;font-weight:700">เปิดใช้งานแล้ว</span>':configured?'<span style="color:#a46b00;font-weight:700">ผูกบัญชีแล้ว แต่ยังไม่ได้เปิดใช้งาน</span>':'<span class="muted">ยังไม่ได้ผูกบัญชี</span>';
 page('ตั้งค่าการยืนยันตัวตนสองขั้นตอน','เพิ่มความปลอดภัยให้บัญชีด้วยรหัสยืนยันจากแอป Authenticator',
 '<section class="card"><h3><i class="fa-solid fa-shield-halved"></i> การยืนยันตัวตนสองขั้นตอน (2FA)</h3>'+
 '<p>การยืนยันตัวตนสองขั้นตอนช่วยเพิ่มความปลอดภัยให้บัญชีของท่าน นอกจากชื่อผู้ใช้และรหัสผ่านแล้ว ระบบจะขอรหัสยืนยัน 6 หลักจากแอป Authenticator เมื่อเข้าสู่ระบบด้วยตนเอง</p>'+
 '<div class="notice" style="line-height:1.75"><b>แอปที่รองรับ</b><ol style="margin:8px 0 0;padding-left:22px"><li><b>Duo Mobile</b> — เปิดแอป เลือกเพิ่มบัญชี แล้วสแกน QR Code หรือกรอกรหัสตั้งค่าด้วยตนเอง</li><li><b>Google Authenticator</b> — เปิดแอป เลือกเพิ่มบัญชี แล้วสแกน QR Code หรือกรอกรหัสตั้งค่าด้วยตนเอง</li></ol><small>โปรดเก็บรหัสเปิดใช้งานไว้เป็นความลับ และอย่าเปิดเผยแก่ผู้อื่น</small></div>'+
 '<div class="status" style="margin-top:12px">สถานะการผูกบัญชี: '+statusMarkup+'</div>'+
 (!configured?'<div style="margin-top:16px"><button class="primary" type="button" id="startTwoFactorSetup"><i class="fa-solid fa-qrcode"></i> เริ่มผูกแอป Authenticator</button></div>':
 '<div class="status" style="margin-top:14px"><label style="display:flex;align-items:center;gap:12px;justify-content:space-between"><span><b>เปิดใช้งาน 2FA (Two-Factor Authentication)</b><small class="muted" style="display:block">เมื่อเปิดแล้ว การเข้าสู่ระบบด้วยชื่อผู้ใช้และรหัสผ่านจะต้องกรอกรหัส 6 หลักจากแอปที่ผูกไว้</small></span><input id="toggleTwoFactor" type="checkbox" '+(enabled?'checked':'')+' style="width:24px;height:24px;accent-color:#760d35"></label></div>'+
 '')+
 '</section>');
 const start=document.getElementById('startTwoFactorSetup');
 if(start)start.onclick=async()=>{
  start.disabled=true;
  try{
   const setup=await api('/security/2fa/setup',{method:'POST',body:JSON.stringify({})});
   if(!window.QRCode){try{await new Promise((resolve,reject)=>{const script=document.createElement('script');script.src='https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js';script.onload=resolve;script.onerror=()=>reject(new Error('QR Code CDN unavailable'));document.head.appendChild(script)})}catch(error){console.warn('SSFinance QR Code library unavailable; show manual setup key',error)}}
   const result=await Swal.fire({icon:'info',title:'ผูกแอป Authenticator',html:'<div style="text-align:left;line-height:1.65"><p>1. เปิด Duo Mobile หรือ Google Authenticator แล้วเลือกเพิ่มบัญชี</p><p>2. สแกน QR Code ด้านล่าง หรือกรอกรหัสตั้งค่าด้วยตนเอง</p><div id="twoFactorQr" style="display:flex;justify-content:center;padding:16px;background:#fff;border:1px solid #eadfe3;border-radius:14px;margin:12px auto;max-width:250px"></div><div style="font-size:13px;color:#6e6067">รหัสเปิดใช้งาน (เก็บเป็นความลับ)</div><div style="display:flex;gap:8px;align-items:center;margin:6px 0 16px"><code style="word-break:break-all;font-weight:700;color:#760d35;flex:1">'+esc(setup.secret)+'</code><button type="button" id="copyTwoFactorSecret" class="action">คัดลอก</button></div><p>3. กรอกรหัส 6 หลักที่แอปแสดง เพื่อยืนยันการผูกบัญชี</p></div>',input:'text',inputPlaceholder:'รหัสยืนยัน 6 หลัก',inputAttributes:{inputmode:'numeric',maxlength:6,autocomplete:'one-time-code'},showCancelButton:true,confirmButtonText:'ยืนยันการผูกบัญชี',cancelButtonText:'ยกเลิก',confirmButtonColor:'#760d35',inputValidator:value=>/^[0-9]{6}$/.test(String(value||''))?undefined:'กรุณากรอกรหัสให้ครบ 6 หลัก',didOpen:()=>{
    const box=document.getElementById('twoFactorQr');if(box&&window.QRCode)new QRCode(box,{text:setup.otpauth_url,width:210,height:210,colorDark:'#760d35',colorLight:'#ffffff',correctLevel:QRCode.CorrectLevel.M});else if(box)box.textContent='ไม่สามารถโหลด QR Code ได้ กรุณาใช้รหัสเปิดใช้งานด้านล่างเพื่อเพิ่มบัญชีด้วยตนเอง';
    const copy=document.getElementById('copyTwoFactorSecret');if(copy)copy.onclick=()=>navigator.clipboard?.writeText(setup.secret).then(()=>notify('คัดลอกรหัสแล้ว')).catch(()=>notify('ไม่สามารถคัดลอกรหัสได้','error'));
   }});
   if(!result.isConfirmed)return;
   await api('/security/2fa/verify',{method:'POST',body:JSON.stringify({code:result.value})});
   await Swal.fire({icon:'success',title:'ผูกบัญชีเรียบร้อยแล้ว',text:'การผูกบัญชียังไม่เปิดใช้งาน 2FA กรุณาเปิดสวิตช์เพื่อเริ่มใช้งาน',confirmButtonColor:'#760d35'});
   await renderTwoFactorSettings();
  }catch(error){notify(error.message||'ไม่สามารถผูกบัญชีได้','error')}
  finally{if(start.isConnected)start.disabled=false}
 };
 const toggle=document.getElementById('toggleTwoFactor');
 if(toggle)toggle.onchange=async()=>{
  const next=toggle.checked;toggle.disabled=true;
  try{
   const result=await Swal.fire({icon:next?'question':'warning',title:next?'เปิดใช้งาน 2FA':'ปิดการใช้งาน 2FA',text:'กรอกรหัส 6 หลักจากแอป Authenticator เพื่อยืนยันการเปลี่ยนแปลง',input:'text',inputAttributes:{inputmode:'numeric',maxlength:6,autocomplete:'one-time-code'},showCancelButton:true,confirmButtonText:'ยืนยัน',cancelButtonText:'ยกเลิก',confirmButtonColor:next?'#760d35':'#b42318',inputValidator:value=>/^[0-9]{6}$/.test(String(value||''))?undefined:'กรุณากรอกรหัสให้ครบ 6 หลัก'});
   if(!result.isConfirmed){toggle.checked=!next;return}
   await api('/security/2fa/toggle',{method:'POST',body:JSON.stringify({enabled:next,code:result.value})});
   notify(next?'เปิดใช้งาน 2FA แล้ว':'ปิดใช้งาน 2FA แล้ว');await renderTwoFactorSettings();
  }catch(error){toggle.checked=!next;notify(error.message||'ไม่สามารถเปลี่ยนสถานะ 2FA ได้','error')}
  finally{if(toggle.isConnected)toggle.disabled=false}
 };
}

async function renderPasskeySettings(){
 const data=await api('/security/passkeys'),items=data.items||[];
 const fmt=value=>{if(!value)return 'ยังไม่เคยใช้งาน';const date=new Date(String(value).replace(' ','T')+'Z');return Number.isNaN(date.getTime())?String(value):date.toLocaleString('th-TH',{timeZone:'Asia/Bangkok',dateStyle:'medium',timeStyle:'short'})};
 const cards=items.map(item=>'<div class="status" style="display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;margin-top:12px"><div style="display:flex;align-items:center;gap:12px;min-width:0;flex:1"><span style="width:44px;height:44px;flex:0 0 44px;border-radius:13px;background:#f7e9ed;color:#760d35;display:grid;place-items:center;font-size:20px"><i class="fa-solid fa-fingerprint"></i></span><div style="min-width:0"><b>'+esc(item.device_name||'Passkey')+'</b><small class="muted" style="display:block">เพิ่มเมื่อ '+esc(fmt(item.created_at))+'</small><small class="muted" style="display:block">ใช้งานครั้งล่าสุด: '+esc(fmt(item.last_used_at))+'</small></div></div><button type="button" class="action" data-passkey-delete="'+esc(item.id)+'" style="color:#b42318;border-color:#e6b8bd"><i class="fa-solid fa-trash"></i> ลบ</button></div>').join('');
 page('จัดการ Passkey','เพิ่มและลบ Passkey สำหรับเข้าสู่ระบบด้วยลายนิ้วมือ ใบหน้า หรือ PIN ของอุปกรณ์', 
 '<section class="card"><div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap"><h3 style="margin:0"><i class="fa-solid fa-fingerprint"></i> พาสคีย์ที่เพิ่มไว้</h3><button class="primary" type="button" id="addPasskeyButton" style="max-width:180px"><i class="fa-solid fa-plus"></i> Passkey</button></div><p class="muted" style="margin-top:10px">พาสคีย์ช่วยให้เข้าสู่ระบบได้โดยไม่ต้องกรอกชื่อผู้ใช้และรหัสผ่าน โดยยืนยันตัวตนด้วยระบบความปลอดภัยของอุปกรณ์ เช่น ลายนิ้วมือ ใบหน้า หรือรหัส PIN</p>'+(items.length?cards:'<div class="notice" style="margin-top:14px">ยังไม่มี Passkey ที่เพิ่มไว้ กดปุ่ม <b>+ Passkey</b> เพื่อเพิ่มพาสคีย์สำหรับบัญชีนี้</div>')+'</section>'+
 '<section class="card"><h3><i class="fa-solid fa-shield-halved"></i> ข้อมูลความปลอดภัย</h3><p class="muted">กุญแจส่วนตัวจะอยู่ในอุปกรณ์หรือบริการจัดเก็บ Passkey ของท่าน ระบบ SSFinance จัดเก็บเฉพาะกุญแจสาธารณะเพื่อใช้ตรวจสอบการเข้าสู่ระบบเท่านั้น</p><p class="muted">สามารถเพิ่ม Passkey ได้สูงสุด 10 รายการต่อบัญชี และลบ Passkey ที่ไม่ใช้งานได้ทุกเมื่อ</p></section>');
 const add=document.getElementById('addPasskeyButton');
 if(add)add.onclick=async()=>{
  if(!window.PublicKeyCredential||!navigator.credentials?.create){notify('เบราว์เซอร์หรืออุปกรณ์นี้ยังไม่รองรับการเพิ่ม Passkey กรุณาใช้เบราว์เซอร์รุ่นใหม่และ HTTPS','error');return}
  const nameResult=await Swal.fire({title:'เพิ่ม Passkey',text:'ตั้งชื่ออุปกรณ์หรือพาสคีย์นี้เพื่อให้จำได้ง่าย',input:'text',inputValue:'อุปกรณ์ของฉัน',inputPlaceholder:'เช่น โทรศัพท์มือถือ หรือ คอมพิวเตอร์',inputAttributes:{maxlength:50,autocapitalize:'sentences'},showCancelButton:true,confirmButtonText:'ดำเนินการต่อ',cancelButtonText:'ยกเลิก',confirmButtonColor:'#760d35',inputValidator:value=>String(value||'').trim()?undefined:'กรุณาระบุชื่อ Passkey'});
  if(!nameResult.isConfirmed)return;
  add.disabled=true;
  try{
   const options=await api('/security/passkeys/register/options',{method:'POST',body:JSON.stringify({})});
   const decode=value=>{const text=String(value||'').replace(/-/g,'+').replace(/_/g,'/'),raw=atob(text+'='.repeat((4-text.length%4)%4)),bytes=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);return bytes};
   const encode=value=>{const bytes=new Uint8Array(value);let raw='';for(let i=0;i<bytes.length;i++)raw+=String.fromCharCode(bytes[i]);return btoa(raw).replace(/\\+/g,'-').replace(/\\//g,'_').replace(/=+$/,'')};
   const publicKey={...options,challenge:decode(options.challenge),user:{...options.user,id:decode(options.user.id)},excludeCredentials:(options.excludeCredentials||[]).map(item=>({...item,id:decode(item.id)}))};
   const credential=await navigator.credentials.create({publicKey});
   if(!credential)throw new Error('ยกเลิกการเพิ่ม Passkey แล้ว');
   const response=credential.response,transports=typeof response.getTransports==='function'?response.getTransports():[];
   await api('/security/passkeys/register/verify',{method:'POST',body:JSON.stringify({challenge:options.challenge,id:credential.id,rawId:encode(credential.rawId),deviceName:String(nameResult.value||'Passkey').trim(),response:{clientDataJSON:encode(response.clientDataJSON),attestationObject:encode(response.attestationObject),transports}})});
   await Swal.fire({icon:'success',title:'เพิ่ม Passkey สำเร็จ',text:'สามารถใช้ Passkey นี้เข้าสู่ระบบ SSFinance ได้แล้ว',confirmButtonColor:'#760d35'});
   await renderPasskeySettings();
  }catch(error){
   const message=error?.name==='NotAllowedError'?'ยกเลิกหรือหมดเวลาการเพิ่ม Passkey แล้ว กรุณาลองอีกครั้ง':(error.message||'ไม่สามารถเพิ่ม Passkey ได้');
   notify(message,'error');
  }finally{if(add.isConnected)add.disabled=false}
 };
 document.querySelectorAll('[data-passkey-delete]').forEach(button=>button.onclick=async()=>{
  const confirmed=await Swal.fire({icon:'warning',title:'ลบ Passkey นี้?',text:'เมื่อลบแล้วจะไม่สามารถใช้ Passkey รายการนี้เข้าสู่ระบบได้อีก',showCancelButton:true,confirmButtonText:'ลบ Passkey',cancelButtonText:'ยกเลิก',confirmButtonColor:'#b42318'}).then(result=>result.isConfirmed);
  if(!confirmed)return;
  button.disabled=true;
  try{await api('/security/passkeys/'+encodeURIComponent(button.dataset.passkeyDelete),{method:'DELETE'});notify('ลบ Passkey เรียบร้อยแล้ว');await renderPasskeySettings()}
  catch(error){notify(error.message||'ไม่สามารถลบ Passkey ได้','error');if(button.isConnected)button.disabled=false}
 });
}

async function renderEmailSettings(){
 const [state,googleConfig]=await Promise.all([api('/email/status'),api('/email/google/config')]);
 const linked=!!state.linked;
 const linkedMarkup=linked?
 '<section class="card"><h3><i class="fa-solid fa-circle-check" style="color:#16834a"></i> ผูกบัญชี Email สำเร็จ</h3><p>อีเมลที่ผูกไว้: <b>'+esc(state.email_address)+'</b></p><p class="muted">วิธีผูก: '+(state.method==='google'?'บัญชี Google':'รหัส OTP ทางอีเมล')+'</p>'+
 (state.method==='google'?'<div style="display:flex;justify-content:center;gap:8px;margin:10px 0"><input class="field otp-box" value="" placeholder="•" disabled aria-label="OTP 1" style="width:42px;text-align:center;background:#eeeeee;color:#888"><input class="field otp-box" value="" placeholder="•" disabled aria-label="OTP 2" style="width:42px;text-align:center;background:#eeeeee;color:#888"><input class="field otp-box" value="" placeholder="•" disabled aria-label="OTP 3" style="width:42px;text-align:center;background:#eeeeee;color:#888"><input class="field otp-box" value="" placeholder="•" disabled aria-label="OTP 4" style="width:42px;text-align:center;background:#eeeeee;color:#888"><input class="field otp-box" value="" placeholder="•" disabled aria-label="OTP 5" style="width:42px;text-align:center;background:#eeeeee;color:#888"><input class="field otp-box" value="" placeholder="•" disabled aria-label="OTP 6" style="width:42px;text-align:center;background:#eeeeee;color:#888"></div><label style="display:flex;align-items:center;gap:12px;justify-content:space-between;padding:12px;border:1px solid var(--line);border-radius:12px"><b>รับการแจ้งเตือนผ่าน Email</b><input type="checkbox" id="emailNotificationPreference" '+(state.notifications_enabled?'checked':'')+' style="width:22px;height:22px;accent-color:#760d35"></label><button class="danger" id="unlinkGoogleEmail" type="button" style="margin-top:14px"><i class="fa-solid fa-link-slash"></i> ยกเลิกการผูกด้วย Google</button>':'<div class="notice" style="margin:12px 0">ท่านได้ผูกบัญชีด้วย Email เรียบร้อยแล้ว</div>')+'</section>'
 :
 '<section class="card"><h3><i class="fa-solid fa-envelope"></i> ผูกบัญชีด้วย Email</h3><p>ผูกบัญชีด้วย Email เพื่อรับการแจ้งเตือนข่าวสารจากระบบ</p><label for="emailAddressInput">ที่อยู่อีเมล</label><div style="display:flex;gap:8px;flex-wrap:wrap"><input class="field" id="emailAddressInput" type="email" autocomplete="email" placeholder="name@example.com" style="flex:1;min-width:190px"><button class="primary" id="requestEmailOtp" type="button" style="max-width:170px">รับรหัสยืนยัน</button></div><p id="emailOtpHint" class="muted" style="margin-top:8px">ระบบจะส่งรหัส OTP 6 หลักไปยังอีเมลที่ระบุ กรุณาตรวจสอบจดหมายขยะ (Spam/Junk) หากไม่พบในกล่องจดหมายเข้า</p><div id="emailOtpPanel" class="hidden" style="margin-top:14px"><label>กรอกรหัส OTP 6 หลัก</label><div id="emailOtpBoxes" style="display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:clamp(6px,2vw,12px);width:100%;max-width:520px;margin:10px 0;box-sizing:border-box"><input class="field otp-box" maxlength="1" inputmode="numeric" autocomplete="one-time-code" data-email-otp="0" style="display:block;width:100%;min-width:0;max-width:none;height:clamp(54px,10vw,72px);padding:8px 0;text-align:center;font-size:clamp(22px,4vw,30px);box-sizing:border-box"><input class="field otp-box" maxlength="1" inputmode="numeric" data-email-otp="1" style="display:block;width:100%;min-width:0;max-width:none;height:clamp(54px,10vw,72px);padding:8px 0;text-align:center;font-size:clamp(22px,4vw,30px);box-sizing:border-box"><input class="field otp-box" maxlength="1" inputmode="numeric" autocomplete="off" data-email-otp="2" style="display:block;width:100%;min-width:0;max-width:none;height:clamp(54px,10vw,72px);padding:8px 0;text-align:center;font-size:clamp(22px,4vw,30px);box-sizing:border-box"><input class="field otp-box" maxlength="1" inputmode="numeric" autocomplete="off" data-email-otp="3" style="display:block;width:100%;min-width:0;max-width:none;height:clamp(54px,10vw,72px);padding:8px 0;text-align:center;font-size:clamp(22px,4vw,30px);box-sizing:border-box"><input class="field otp-box" maxlength="1" inputmode="numeric" autocomplete="off" data-email-otp="4" style="display:block;width:100%;min-width:0;max-width:none;height:clamp(54px,10vw,72px);padding:8px 0;text-align:center;font-size:clamp(22px,4vw,30px);box-sizing:border-box"><input class="field otp-box" maxlength="1" inputmode="numeric" autocomplete="off" data-email-otp="5" style="display:block;width:100%;min-width:0;max-width:none;height:clamp(54px,10vw,72px);padding:8px 0;text-align:center;font-size:clamp(22px,4vw,30px);box-sizing:border-box"></div><div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:8px"><small class="muted" id="emailOtpCountdown" aria-live="polite">รหัสหมดอายุใน 05:00</small><button class="action" id="resendEmailOtp" type="button" disabled style="max-width:170px">ส่งรหัสอีกครั้ง</button></div></div><div style="border-top:1px solid var(--line);margin:20px 0;padding-top:16px"><p class="muted">หรือผูกด้วยบัญชี Google</p><div id="googleLinkButton"></div><small class="muted" id="googleLinkHint"></small></div></section>';
 page('ผูกบัญชีด้วย Email','ผูกบัญชีด้วย Email เพื่อรับการแจ้งเตือนข่าวสารจากระบบ',linkedMarkup);
 const preference=document.getElementById('emailNotificationPreference');
 if(preference)preference.onchange=async()=>{preference.disabled=true;try{await api('/email/preferences',{method:'POST',body:JSON.stringify({enabled:preference.checked})});notify('บันทึกการตั้งค่าเรียบร้อยแล้ว')}catch(error){preference.checked=!preference.checked;notify(error.message,'error')}finally{preference.disabled=false}};
 const unlinkButton=document.getElementById('unlinkGoogleEmail');
 if(unlinkButton)unlinkButton.onclick=async()=>{const confirmation=await Swal.fire({icon:'warning',title:'ยกเลิกการผูกบัญชี Google?',text:'ระบบจะยกเลิกการผูกบัญชี Google กับอีเมลนี้ และท่านจะสามารถผูกบัญชีใหม่ด้วยรหัส OTP ทางอีเมลได้อีกครั้ง',showCancelButton:true,confirmButtonText:'ยืนยันยกเลิกการผูก',cancelButtonText:'ไม่ใช่',confirmButtonColor:'#b42318'});if(!confirmation.isConfirmed)return;unlinkButton.disabled=true;try{await api('/email/google/unlink',{method:'POST',body:JSON.stringify({})});await Swal.fire({icon:'success',title:'ยกเลิกการผูกบัญชีแล้ว',text:'ท่านสามารถผูกบัญชีด้วยรหัส OTP ทางอีเมลได้ตามปกติ',confirmButtonColor:'#760d35'});await renderEmailSettings()}catch(error){notify(error.message||'ไม่สามารถยกเลิกการผูกบัญชีได้','error');unlinkButton.disabled=false}};
 if(linked)return;
 const requestButton=document.getElementById('requestEmailOtp'),resendButton=document.getElementById('resendEmailOtp'),emailInput=document.getElementById('emailAddressInput'),otpPanel=document.getElementById('emailOtpPanel'),hint=document.getElementById('emailOtpHint'),countdown=document.getElementById('emailOtpCountdown');
 let challengeId='',otpExpiresAt=0,countdownInterval=null;
 const boxes=[...document.querySelectorAll('[data-email-otp]')];
 function stopOtpCountdown(){if(countdownInterval){clearInterval(countdownInterval);countdownInterval=null}}
 function updateOtpCountdown(){
  const remaining=Math.max(0,Math.ceil((otpExpiresAt-Date.now())/1000));
  if(countdown)countdown.textContent=remaining>0?'รหัสหมดอายุใน '+String(Math.floor(remaining/60)).padStart(2,'0')+':'+String(remaining%60).padStart(2,'0'):'รหัส OTP หมดอายุแล้ว';
  if(remaining<=0){stopOtpCountdown();challengeId='';boxes.forEach(box=>{box.value='';box.disabled=true});if(resendButton){resendButton.disabled=false;resendButton.textContent='ส่งรหัสอีกครั้ง'}hint.textContent='รหัส OTP หมดอายุแล้ว กรุณากดส่งรหัสอีกครั้งเพื่อรับรหัสใหม่'}
 }
 function startOtpCountdown(seconds){
  stopOtpCountdown();otpExpiresAt=Date.now()+Math.max(0,Number(seconds)||300)*1000;
  if(resendButton){resendButton.disabled=true;resendButton.textContent='ส่งรหัสอีกครั้ง'}
  updateOtpCountdown();countdownInterval=setInterval(updateOtpCountdown,1000)
 }
 async function requestEmailOtp(isResend=false){
  const button=isResend?resendButton:requestButton;if(!button)return;
  button.disabled=true;
  try{
   const result=await api('/email/otp/request',{method:'POST',body:JSON.stringify({email:emailInput.value})});
   challengeId=result.challenge_id;otpPanel.classList.remove('hidden');boxes.forEach(box=>{box.value='';box.disabled=false});
   hint.textContent=result.message||'ส่งรหัสแล้ว กรุณาตรวจสอบอีเมลและจดหมายขยะ (Spam/Junk)';
   startOtpCountdown(result.expires_in||300);boxes[0]?.focus()
  }catch(error){notify(error.message||'ไม่สามารถส่งรหัส OTP ได้','error');button.disabled=false}
  finally{if(!isResend)requestButton.disabled=false}
 }
 requestButton.onclick=()=>requestEmailOtp(false);
 if(resendButton)resendButton.onclick=()=>requestEmailOtp(true);
 let verifying=false;
 async function verifyOtp(){if(verifying||!challengeId)return;const code=boxes.map(x=>x.value).join('');if(!/^[0-9]{6}$/.test(code))return;verifying=true;boxes.forEach(x=>x.disabled=true);hint.textContent='กำลังตรวจสอบรหัสยืนยัน...';try{await api('/email/otp/verify',{method:'POST',body:JSON.stringify({challenge_id:challengeId,code})});stopOtpCountdown();await Swal.fire({icon:'success',title:'ผูกบัญชี Email สำเร็จ',text:'ระบบจะส่งการแจ้งเตือนมายังอีเมลที่ผูกไว้',confirmButtonColor:'#760d35'});await renderEmailSettings()}catch(error){hint.textContent=error.message||'รหัสยืนยันไม่ถูกต้อง';boxes.forEach(x=>{x.value='';x.disabled=false});boxes[0]?.focus()}finally{verifying=false}}
 boxes.forEach((box,index)=>{box.addEventListener('input',()=>{box.value=box.value.replace(/[^0-9]/g,'').slice(-1);if(box.value&&index<5)boxes[index+1].focus();if(boxes.every(x=>x.value))verifyOtp()});box.addEventListener('keydown',event=>{if(event.key==='Backspace'&&!box.value&&index>0)boxes[index-1].focus()});box.addEventListener('paste',event=>{const text=(event.clipboardData||window.clipboardData).getData('text').replace(/[^0-9]/g,'').slice(0,6);if(!text)return;event.preventDefault();text.split('').forEach((char,i)=>{if(boxes[i])boxes[i].value=char});if(text.length===6)verifyOtp();else boxes[text.length]?.focus()})});
 if(googleConfig.client_id){
  const googleHint=document.getElementById('googleLinkHint');let attempts=0;
  const setupGoogle=()=>{if(window.google?.accounts?.id){window.google.accounts.id.initialize({client_id:googleConfig.client_id,ux_mode:'popup',use_fedcm_for_button:true,button_auto_select:false,callback:async response=>{try{await api('/email/google/link',{method:'POST',body:JSON.stringify({credential:response.credential})});notify('ผูกบัญชี Google เรียบร้อยแล้ว');await renderEmailSettings()}catch(error){notify(error.message||'ไม่สามารถผูกบัญชี Google ได้','error')}}});window.google.accounts.id.renderButton(document.getElementById('googleLinkButton'),{theme:'outline',size:'large',shape:'pill',text:'continue_with',width:260});return}if(attempts++>30){if(googleHint)googleHint.textContent='ไม่สามารถโหลดบริการ Google ได้ กรุณาลองใหม่อีกครั้ง';return}setTimeout(setupGoogle,200)};
  if(!document.querySelector('script[data-google-identity]')){const script=document.createElement('script');script.src='https://accounts.google.com/gsi/client';script.async=true;script.defer=true;script.dataset.googleIdentity='1';script.onload=setupGoogle;script.onerror=()=>{if(googleHint)googleHint.textContent='ไม่สามารถโหลดบริการ Google ได้'};document.head.appendChild(script)}else setupGoogle();
 }else{const googleHint=document.getElementById('googleLinkHint');if(googleHint)googleHint.textContent='ยังไม่ได้ตั้งค่า Google OAuth Client ID ในระบบ'}
}
async function renderPwaInstall(){
 const status=await api('/push/status'),permission=('Notification' in window)?Notification.permission:'unsupported',installed=!!(window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;
 const ios=/iphone|ipad|ipod/i.test(navigator.userAgent)&&!window.MSStream;
 const stateLabel=permission==='granted'?'อนุญาตแล้ว':permission==='denied'?'ปิดกั้นการแจ้งเตือน':permission==='default'?'ยังไม่ได้อนุญาต':'ไม่รองรับบนเบราว์เซอร์นี้';
 const help=ios?'<div class="notice" style="line-height:1.7"><b>วิธีติดตั้งบน iPhone / iPad</b><ol style="padding-left:22px;margin:8px 0"><li>เปิดเว็บไซต์นี้ด้วย Safari</li><li>แตะปุ่มแชร์ด้านล่าง</li><li>เลือก “เพิ่มไปยังหน้าจอโฮม”</li><li>แตะ “เพิ่ม”</li><li>เปิดแอปจากไอคอน SSFinance แล้วกลับมาเปิดรับการแจ้งเตือน</li></ol><small>Web Push บน iPhone/iPad ต้องเปิดเว็บไซต์ในรูปแบบแอปที่เพิ่มไว้บนหน้าจอโฮม และใช้ iOS/iPadOS 16.4 ขึ้นไป</small></div>':'<div class="notice">บน Chrome หรือ Edge สามารถเลือก “ติดตั้งแอป” หรือ “ติดตั้ง SSFinance” จากเมนูของเบราว์เซอร์ได้</div>';
 page('ติดตั้งแอป SSFinance','ติดตั้งไว้บนอุปกรณ์และเลือกเปิดรับการแจ้งเตือนจากระบบได้ด้วยตนเอง',
 '<section class="card"><h3><i class="fa-solid fa-mobile-screen-button"></i> ติดตั้ง SSFinance ลงบนอุปกรณ์</h3>'+help+'<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px"><button class="primary" id="installSSFinanceButton" style="max-width:220px"><i class="fa-solid fa-download"></i> ติดตั้งแอป SSFinance</button></div></section>'+
 '<section class="card"><h3><i class="fa-solid fa-bell"></i> การแจ้งเตือน Web Push</h3><div class="status" style="margin:10px 0">สถานะสิทธิ์การแจ้งเตือน: <b>'+esc(stateLabel)+'</b><br>อุปกรณ์ที่เชื่อมกับบัญชีนี้: <b>'+Number(status.subscription_count||0)+'</b></div><div style="display:flex;gap:10px;flex-wrap:wrap"><button class="primary" id="enableSSFinancePush" style="max-width:240px"><i class="fa-solid fa-bell"></i> เปิดรับการแจ้งเตือน</button><button class="action" id="disableSSFinancePush">ปิดการแจ้งเตือนบนอุปกรณ์นี้</button></div><small class="muted" style="display:block;margin-top:10px">การอนุญาตแจ้งเตือนจะเกิดขึ้นเมื่อคุณกดปุ่มเปิดรับเท่านั้น คุณสามารถปิดได้ทุกเมื่อจากหน้านี้หรือการตั้งค่าเบราว์เซอร์</small></section>');
 const installButton=document.getElementById('installSSFinanceButton');
 if(installButton)installButton.onclick=async()=>{installButton.disabled=true;try{await window.ssFinanceInstallApp()}catch(error){notify(error.message||'ไม่สามารถเปิดขั้นตอนติดตั้งได้','error')}finally{installButton.disabled=false}};
 const enable=document.getElementById('enableSSFinancePush');
 if(enable)enable.onclick=async()=>{enable.disabled=true;try{await window.enableSSFinanceWebPush();await Swal.fire({icon:'success',title:'เปิดรับการแจ้งเตือนแล้ว',text:'อุปกรณ์นี้จะได้รับการแจ้งเตือนจาก SSFinance',confirmButtonColor:'#760d35'});await renderPwaInstall()}catch(error){notify(error.message||'ไม่สามารถเปิดรับการแจ้งเตือนได้','error')}finally{if(enable.isConnected)enable.disabled=false}};
 const disable=document.getElementById('disableSSFinancePush');
 if(disable)disable.onclick=async()=>{disable.disabled=true;try{await window.disableSSFinanceWebPush();notify('ปิดการแจ้งเตือนบนอุปกรณ์นี้แล้ว');await renderPwaInstall()}catch(error){notify(error.message||'ไม่สามารถปิดการแจ้งเตือนได้','error')}finally{if(disable.isConnected)disable.disabled=false}};
}
async function renderWebPushManager(){
 if(!window.ssUser||window.ssUser.role!=='super_admin'){page('ไม่มีสิทธิ์เข้าถึง','เมนูนี้สำหรับผู้ดูแลระบบสูงสุดเท่านั้น','<section class="card empty">ไม่มีสิทธิ์จัดการ Web Push</section>');return}
 const [data,templateData]=await Promise.all([api('/web-push/management'),api('/web-push/templates')]);
 const items=data.items||[],templates=templateData.items||[];
 const roleLabels={super_admin:'ผู้ดูแลระบบสูงสุด',president:'ประธานสาขา',vice_president:'รองประธานสาขา',treasurer:'เหรัญญิก',finance_officer:'เจ้าหน้าที่การเงิน',auditor:'ผู้ตรวจสอบ',member:'สมาชิกทั่วไป'};
 const roles=Object.keys(roleLabels);
 const roleOptions=roles.map(role=>'<label style="display:flex;gap:8px;align-items:center;padding:5px 0"><input type="checkbox" name="web_push_role" value="'+role+'"> '+roleLabels[role]+'</label>').join('');
 const targetLabel=item=>String(item.target_url||'/').startsWith('/')?'เมนูในระบบ: '+String(item.target_url):String(item.target_url||'-');
 const rows=items.map(item=>'<tr><td><b>'+esc(item.title)+'</b><small class="muted" style="display:block;white-space:pre-wrap">'+esc(item.body)+'</small>'+(item.image_url?'<small class="muted">มีภาพประกอบ</small>':'')+'</td><td>'+esc(targetLabel(item))+'</td><td>'+Number(item.sent_count||0)+' สำเร็จ<br><small class="muted">'+Number(item.failed_count||0)+' ไม่สำเร็จ</small></td><td>'+esc(item.created_at||'-')+'</td><td><div style="display:flex;gap:6px;flex-wrap:wrap"><button class="action" type="button" data-webpush-resend="'+esc(item.id)+'">ส่งอีกครั้ง</button><button class="action danger" type="button" data-webpush-delete="'+esc(item.id)+'">ลบรายการ</button></div></td></tr>').join('');
 const templateRows=templates.map(item=>'<tr><td><b>'+esc(item.name)+'</b><small class="muted" style="display:block">'+esc(item.title)+'</small></td><td>'+esc(item.target_type==='external'?item.target_value:'เมนูในระบบ: '+item.target_value)+'</td><td>'+esc((item.audience_roles||[]).length?(item.audience_roles||[]).map(r=>roleLabels[r]||r).join(', '):'ทุกสิทธิ์')+'</td><td><button class="action" type="button" data-webpush-template-edit="'+esc(item.id)+'">แก้ไข</button> <button class="action danger" type="button" data-webpush-template-delete="'+esc(item.id)+'">ลบ</button></td></tr>').join('');
 const templateImportOptions=templates.map(item=>'<option value="'+esc(item.id)+'">'+esc(item.name)+' — '+esc(item.title)+'</option>').join('');
 page('จัดการ Web Push','สร้างประกาศและจัดการเทมเพลต Web Push สำหรับผู้ใช้งานที่เปิดรับการแจ้งเตือน',
 '<section class="card"><h3><i class="fa-solid fa-paper-plane"></i> ส่งการแจ้งเตือนใหม่</h3><p class="muted">อุปกรณ์ที่เปิดรับอยู่: <b>'+Number(data.subscription_count||0)+'</b></p><div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px"><select class="field" id="webPushTemplateImport" style="max-width:330px"><option value="">เลือกเทมเพลตเพื่อนำเข้า</option>'+templateImportOptions+'</select><button class="action" type="button" id="importWebPushTemplate">นำเข้าเทมเพลต</button></div><form id="webPushForm"><label>หัวข้อแจ้งเตือน</label><input class="field" name="title" maxlength="150" required placeholder="ระบุหัวข้อแจ้งเตือน"><label>รายละเอียด</label><textarea class="field" name="body" rows="4" maxlength="1800" required placeholder="รายละเอียดที่ต้องการแจ้งให้สมาชิกทราบ"></textarea><label>กลุ่มเป้าหมาย</label><select class="field" name="audience_type" id="webPushAudienceType"><option value="all">ทุกสิทธิ์</option><option value="roles">เลือกตามระดับสิทธิ์</option></select><div id="webPushRolesWrap" class="hidden" style="padding:10px 14px;border:1px solid var(--line);border-radius:12px;margin:8px 0">'+roleOptions+'</div><label>รูปภาพประกอบ (ไม่เกิน 5 MB)</label><input class="field" name="image" type="file" accept="image/png,image/jpeg,image/webp"><label>เมื่อคลิกการแจ้งเตือนให้ไปที่</label><select class="field" name="target_type" id="webPushTargetType"><option value="internal">เมนูในระบบ SSFinance</option><option value="external">เว็บไซต์ภายนอก</option></select><div id="webPushInternalWrap"><label>เลือกเมนูปลายทาง</label><select class="field" name="internal_target"><option value="dashboard">หน้าหลัก</option><option value="projects">โครงการและกิจกรรม</option><option value="contributions">เงินสมทบสาขา</option><option value="reimbursements">เบิกจ่าย / ขออนุมัติ</option></select></div><div id="webPushExternalWrap" class="hidden"><label>URL ภายนอก (HTTPS)</label><input class="field" name="external_target" type="url" placeholder="https://example.com"></div><label style="display:flex;align-items:center;gap:9px;margin:12px 0"><input type="checkbox" name="send_email" value="1"> <span><b>ส่งไปยัง Email</b><small class="muted" style="display:block">ส่งไปยังผู้ใช้ที่ผูกอีเมลและเปิดรับการแจ้งเตือนแล้ว</small></span></label><button class="primary" id="sendWebPushButton" type="submit"><i class="fa-solid fa-paper-plane"></i> ส่งการแจ้งเตือน</button></form></section>'+
 '<section class="card"><h3><i class="fa-solid fa-bookmark"></i> จัดการเทมเพลต Web Push</h3><p class="muted">บันทึกแบบข้อความที่ใช้งานบ่อย เพื่อนำกลับมาใส่ในแบบฟอร์มได้อย่างรวดเร็ว</p><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:end"><div style="flex:1;min-width:210px"><label>ชื่อเทมเพลต</label><input class="field" id="webPushTemplateName" maxlength="100" placeholder="เช่น แจ้งข่าวประชาสัมพันธ์"></div><button class="primary" type="button" id="saveWebPushTemplate">บันทึกเทมเพลต</button><button class="action" type="button" id="clearWebPushTemplateEdit">ยกเลิกการแก้ไข</button></div>'+table(['ชื่อเทมเพลต','ปลายทาง','กลุ่มเป้าหมาย','จัดการ'],templateRows,'ยังไม่มีเทมเพลต Web Push')+'</section>'+
 '<section class="card"><h3>ประวัติการส่ง Web Push</h3>'+table(['หัวข้อและรายละเอียด','ปลายทาง','ผลการส่ง','วันที่ส่ง','จัดการ'],rows,'ยังไม่มีประวัติการส่ง Web Push')+'</section>');
 const form=document.getElementById('webPushForm'),type=document.getElementById('webPushTargetType'),internal=document.getElementById('webPushInternalWrap'),external=document.getElementById('webPushExternalWrap'),button=document.getElementById('sendWebPushButton'),audience=document.getElementById('webPushAudienceType'),rolesWrap=document.getElementById('webPushRolesWrap');
 const sync=()=>{internal.classList.toggle('hidden',type.value!=='internal');external.classList.toggle('hidden',type.value!=='external')};type.onchange=sync;sync();
 const syncAudience=()=>rolesWrap.classList.toggle('hidden',audience.value!=='roles');audience.onchange=syncAudience;syncAudience();
 const selectedRoles=()=>[...form.querySelectorAll('input[name="web_push_role"]:checked')].map(x=>x.value);
 function fillWebPush(item){
  form.elements.title.value=item.title||'';form.elements.body.value=item.body||'';type.value=item.target_type||'internal';
  if(type.value==='external')form.elements.external_target.value=item.target_value||'';else form.elements.internal_target.value=item.target_value||'dashboard';
  const roles=Array.isArray(item.audience_roles)?item.audience_roles:[];audience.value=roles.length?'roles':'all';
  form.querySelectorAll('input[name="web_push_role"]').forEach(x=>x.checked=roles.includes(x.value));
  sync();syncAudience();
 }
 const importButton=document.getElementById('importWebPushTemplate');
 importButton.onclick=async()=>{const selector=document.getElementById('webPushTemplateImport'),item=templates.find(x=>x.id===selector.value);if(!item){notify('กรุณาเลือกเทมเพลตก่อน','info');return}fillWebPush(item);notify('นำเข้าเทมเพลตเรียบร้อยแล้ว')};
 const clearEdit=()=>{form.dataset.templateId='';document.getElementById('webPushTemplateName').value='';document.getElementById('saveWebPushTemplate').textContent='บันทึกเทมเพลต'};
 document.getElementById('clearWebPushTemplateEdit').onclick=clearEdit;
 document.querySelectorAll('[data-webpush-template-edit]').forEach(button=>button.onclick=()=>{
  const item=templates.find(x=>x.id===button.dataset.webpushTemplateEdit);if(!item)return;
  fillWebPush(item);form.dataset.templateId=item.id;document.getElementById('webPushTemplateName').value=item.name;document.getElementById('saveWebPushTemplate').textContent='บันทึกการแก้ไขเทมเพลต';
  document.getElementById('webPushTemplateName').scrollIntoView({behavior:'smooth',block:'center'});
 });
 document.getElementById('saveWebPushTemplate').onclick=async event=>{
  const save=event.currentTarget,name=document.getElementById('webPushTemplateName').value.trim();
  if(!name){notify('กรุณาระบุชื่อเทมเพลต','error');return}if(audience.value==='roles'&&!selectedRoles().length){notify('กรุณาเลือกระดับสิทธิ์อย่างน้อยหนึ่งรายการก่อนบันทึกเทมเพลต','error');return}
  const payload={id:form.dataset.templateId||undefined,name,title:form.elements.title.value.trim(),body:form.elements.body.value.trim(),target_type:type.value,target_value:type.value==='internal'?form.elements.internal_target.value:form.elements.external_target.value,audience_roles:audience.value==='roles'?selectedRoles():[]};
  save.disabled=true;
  try{const result=await api('/web-push/templates',{method:'POST',body:JSON.stringify(payload)});notify('บันทึกเทมเพลตเรียบร้อยแล้ว');await renderWebPushManager()}
  catch(error){notify(error.message||'ไม่สามารถบันทึกเทมเพลตได้','error')}
  finally{save.disabled=false}
 };
 document.querySelectorAll('[data-webpush-template-delete]').forEach(button=>button.onclick=async()=>{
  const ok=await Swal.fire({icon:'warning',title:'ลบเทมเพลตนี้หรือไม่',showCancelButton:true,confirmButtonText:'ลบเทมเพลต',cancelButtonText:'ยกเลิก',confirmButtonColor:'#b42318'}).then(x=>x.isConfirmed);
  if(!ok)return;try{await api('/web-push/templates/'+button.dataset.webpushTemplateDelete,{method:'DELETE'});await renderWebPushManager()}catch(error){notify(error.message||'ลบเทมเพลตไม่สำเร็จ','error')}
 });
 form.onsubmit=async event=>{event.preventDefault();button.disabled=true;try{
  const payload=new FormData(form);payload.delete('internal_target');payload.delete('external_target');payload.delete('web_push_role');payload.set('audience_type',audience.value);payload.set('target_value',type.value==='internal'?form.elements.internal_target.value:form.elements.external_target.value);payload.set('audience_roles',JSON.stringify(audience.value==='roles'?selectedRoles():[]));
  const response=await fetch('/api/web-push/send',{method:'POST',credentials:'include',body:payload}),result=await response.json().catch(()=>({}));
  if(!response.ok)throw new Error(result.message||'ส่ง Web Push ไม่สำเร็จ');
  await Swal.fire({icon:'success',title:'ส่งการแจ้งเตือนแล้ว',text:'ส่งสำเร็จ '+Number(result.sent||0)+' เครื่อง'+(result.failed?' · ไม่สำเร็จ '+Number(result.failed)+' เครื่อง':''),confirmButtonColor:'#760d35'});
  await renderWebPushManager();
 }catch(error){notify(error.message||'ส่ง Web Push ไม่สำเร็จ','error')}finally{if(button.isConnected)button.disabled=false}};
 document.querySelectorAll('[data-webpush-resend]').forEach(button=>button.onclick=async()=>{
  const ok=await Swal.fire({icon:'question',title:'ส่งการแจ้งเตือนนี้อีกครั้งหรือไม่',text:'ระบบจะส่งหัวข้อ รายละเอียด รูปภาพ ปลายทาง และกลุ่มเป้าหมายเดิมอีกครั้ง',showCancelButton:true,confirmButtonText:'ส่งอีกครั้ง',cancelButtonText:'ยกเลิก',confirmButtonColor:'#760d35'}).then(x=>x.isConfirmed);
  if(!ok)return;button.disabled=true;try{const result=await api('/web-push/resend',{method:'POST',body:JSON.stringify({id:button.dataset.webpushResend})});notify('ส่งซ้ำสำเร็จ '+Number(result.sent||0)+' เครื่อง'+(result.failed?' และไม่สำเร็จ '+Number(result.failed)+' เครื่อง':''));await renderWebPushManager()}catch(error){notify(error.message||'ส่งซ้ำไม่สำเร็จ','error');button.disabled=false}
 });
 document.querySelectorAll('[data-webpush-delete]').forEach(button=>button.onclick=async()=>{
  const ok=await Swal.fire({icon:'warning',title:'ลบประวัติการส่ง Web Push?',text:'รายการนี้จะถูกลบออกจากประวัติ และไฟล์ภาพที่แนบกับรายการนี้จะถูกลบด้วย',showCancelButton:true,confirmButtonText:'ลบรายการ',cancelButtonText:'ยกเลิก',confirmButtonColor:'#b42318'}).then(x=>x.isConfirmed);
  if(!ok)return;button.disabled=true;try{await api('/web-push/notifications/'+button.dataset.webpushDelete,{method:'DELETE'});notify('ลบประวัติเรียบร้อยแล้ว');await renderWebPushManager()}catch(error){notify(error.message||'ลบประวัติไม่สำเร็จ','error');button.disabled=false}
 });
}

async function renderSettings(){
 const d=await api('/settings'),v=d.settings||{},admin=window.ssUser.role==='super_admin';
 const sidebarSize=Number(v.logo_scale||150),loginSize=Number(v.login_logo_scale||100);
 page('ตั้งค่าระบบ','กำหนดโลโก้แยกตามตำแหน่ง และตั้งค่าเงินสมทบ',
 '<section class="card"><h3>โลโก้หน้าเข้าสู่ระบบ</h3><p class="muted">ปรับขนาดเฉพาะโลโก้ที่หน้า Login โดยไม่กระทบโลโก้แถบเมนู</p><div class="logo-preview--login" id="loginLogoPreviewBox" style="--login-logo-scale:'+loginSize+'"><img id="loginLogoPreview" src="/api/branding/logo?v='+Date.now()+'" alt="ตัวอย่างโลโก้หน้าเข้าสู่ระบบ"><div class="logo-placeholder" id="loginLogoPlaceholder">ตัวอย่างโลโก้หน้าเข้าสู่ระบบ</div></div><label for="loginLogoScale">ขนาดโลโก้หน้า Login <strong id="loginLogoScaleValue">'+loginSize+'%</strong></label><input class="field" id="loginLogoScale" type="range" min="60" max="220" step="5" value="'+loginSize+'" '+(admin?'':'disabled')+' style="padding:0;accent-color:var(--wine)">'+(admin?'<button class="primary" type="button" id="saveLoginLogoScale">บันทึกขนาดโลโก้หน้า Login</button>':'<p class="muted">บัญชีนี้สามารถดูได้เท่านั้น</p>')+'</section><section class="card"><h3>โลโก้แถบเมนู</h3><p class="muted">ปรับขนาดเฉพาะโลโก้ในแถบเมนูด้านข้าง โดยไม่กระทบหน้า Login</p><div class="logo-preview--sidebar" id="sidebarLogoPreviewBox" style="--logo-scale:'+sidebarSize+'"><img id="sidebarLogoPreview" src="/api/branding/logo?v='+Date.now()+'" alt="ตัวอย่างโลโก้แถบเมนู"><div class="logo-placeholder" id="sidebarLogoPlaceholder">ตัวอย่างโลโก้แถบเมนู</div></div><label for="sidebarLogoScale">ขนาดโลโก้แถบเมนู <strong id="sidebarLogoScaleValue">'+sidebarSize+'%</strong></label><input class="field" id="sidebarLogoScale" type="range" min="80" max="220" step="5" value="'+sidebarSize+'" '+(admin?'':'disabled')+' style="padding:0;accent-color:var(--wine)">'+(admin?'<button class="primary" type="button" id="saveSidebarLogoScale">บันทึกขนาดโลโก้แถบเมนู</button>':'<p class="muted">บัญชีนี้สามารถดูได้เท่านั้น</p>')+'</section><section class="card"><h3>ไฟล์โลโก้สาขา</h3><p class="muted">อัปโหลดไฟล์เดียวเพื่อใช้ร่วมกันทั้งหน้า Login และแถบเมนู รองรับ PNG, JPG และ WebP ไม่เกิน 5 MB</p>'+(admin?'<form id="logoForm"><label>เลือกไฟล์โลโก้</label><input class="field" type="file" name="logo" accept="image/png,image/jpeg,image/webp" required><button class="primary" type="submit">อัปโหลดและเปลี่ยนโลโก้</button></form>':'<p class="muted">บัญชีนี้สามารถดูโลโก้ได้เท่านั้น</p>')+'</section><section class="card"><h3>ฟอนต์เอกสาร PDF</h3><p class="muted">สถานะ: '+(v.font_object_key?'ติดตั้งฟอนต์แล้ว':'ยังไม่ได้ติดตั้งฟอนต์')+'</p>'+(admin?'<form id="fontForm"><label>เลือกไฟล์ TH Sarabun PSK (.ttf)</label><input class="field" type="file" name="font" accept=".ttf,font/ttf,application/x-font-ttf" required><button class="primary" type="submit">อัปโหลดฟอนต์สำหรับ PDF</button></form>':'<p class="muted">เฉพาะผู้ดูแลสูงสุดสามารถอัปโหลดหรือเปลี่ยนฟอนต์ได้</p>')+'</section><section class="card"><h3>การตั้งค่าเงินสมทบ</h3><form id="settingsForm"><label>อัตราเงินสมทบต่อสัปดาห์ (บาท)</label><input class="field" name="contribution_amount" type="number" min="0" step="0.01" value="'+esc(v.contribution_amount||'0')+'" '+(admin?'':'disabled')+'><label>วันครบกำหนดชำระ</label><input class="field" value="ทุกวันพุธ" disabled><input type="hidden" name="contribution_due_day" value="3"><label>เวลาครบกำหนด</label><input class="field" name="contribution_due_time" type="time" value="'+esc(v.contribution_due_time||'23:59')+'" '+(admin?'':'disabled')+'><label>ค่าปรับต่อวัน (บาท)</label><input class="field" name="late_fee_per_day" type="number" min="5" max="5" step="0.01" value="5" readonly>'+ (admin?'<button class="primary">บันทึกการตั้งค่า</button>':'<p class="muted">บัญชีนี้สามารถดูการตั้งค่าได้เท่านั้น</p>')+'</form></section>');

 if(admin){
  const legalEditorHtml='<section class="card" id="legalPagesEditor"><h3>หน้า Terms of Service, Privacy Policy และ Support</h3><p class="muted">แก้ไขเนื้อหา HTML ของหน้าเว็บไซต์สาธารณะสำหรับข้อมูลการให้บริการและนโยบายความเป็นส่วนตัว เมื่อบันทึกแล้วผู้เข้าชมสามารถเปิดอ่านได้ทันที แก้ไขได้เฉพาะผู้ดูแลระบบสูงสุด</p><p><a href="/termsofservice" target="_blank" rel="noopener">เปิดหน้า Terms of Service</a> · <a href="/privacypolicy" target="_blank" rel="noopener">เปิดหน้า Privacy Policy</a> · <a href="/support" target="_blank" rel="noopener">เปิดหน้า Support</a></p>'+
  '<details open><summary><strong>Terms of Service — ข้อกำหนดและเงื่อนไข</strong></summary><label for="legalTermsHtml">เนื้อหา HTML</label><textarea class="field" id="legalTermsHtml" rows="16" spellcheck="false" style="font-family:ui-monospace,Consolas,monospace">'+esc(v.legal_terms_html||'')+'</textarea><iframe id="legalTermsPreview" title="ตัวอย่าง Terms of Service" sandbox="" style="width:100%;height:280px;border:1px solid var(--line);border-radius:10px;background:#fff"></iframe></details>'+
  '<details><summary><strong>Privacy Policy — ประกาศความเป็นส่วนตัว</strong></summary><label for="legalPrivacyHtml">เนื้อหา HTML</label><textarea class="field" id="legalPrivacyHtml" rows="16" spellcheck="false" style="font-family:ui-monospace,Consolas,monospace">'+esc(v.legal_privacy_html||'')+'</textarea><iframe id="legalPrivacyPreview" title="ตัวอย่าง Privacy Policy" sandbox="" style="width:100%;height:280px;border:1px solid var(--line);border-radius:10px;background:#fff"></iframe></details>'+
  '<details><summary><strong>Support — ศูนย์ช่วยเหลือ</strong></summary><label for="legalSupportHtml">เนื้อหา HTML</label><textarea class="field" id="legalSupportHtml" rows="16" spellcheck="false" style="font-family:ui-monospace,Consolas,monospace">'+esc(v.legal_support_html||'')+'</textarea><iframe id="legalSupportPreview" title="ตัวอย่าง Support" sandbox="" style="width:100%;height:280px;border:1px solid var(--line);border-radius:10px;background:#fff"></iframe></details>'+
  '<p class="muted">รองรับ HTML ทั่วไป เช่น h1–h5, p, div, strong, em, u, ul, ol, li, blockquote, table, a และ style พื้นฐาน ระบบจะกรอง script, iframe, event handler และลิงก์ที่ไม่ปลอดภัยก่อนเผยแพร่</p><button class="primary" type="button" id="saveLegalPages">บันทึกเนื้อหาทั้ง 3 หน้า</button></section>';
  document.getElementById('pageContent').insertAdjacentHTML('beforeend',legalEditorHtml);
  const legalEditors=[['legalTermsHtml','legalTermsPreview'],['legalPrivacyHtml','legalPrivacyPreview'],['legalSupportHtml','legalSupportPreview']];
  const updateLegalPreview=(sourceId,previewId)=>{const source=document.getElementById(sourceId),frame=document.getElementById(previewId);frame.srcdoc='<!doctype html><html lang="th"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><style>body{font-family:system-ui,Tahoma,sans-serif;line-height:1.7;color:#29232a;padding:16px;overflow-wrap:anywhere}h1,h2,h3{color:#760d35}table{border-collapse:collapse;width:100%}td,th{border:1px solid #ddd;padding:7px;text-align:left}</style><body>'+source.value+'</body></html>'};
  legalEditors.forEach(([sourceId,previewId])=>{const source=document.getElementById(sourceId);source.addEventListener('input',()=>updateLegalPreview(sourceId,previewId));updateLegalPreview(sourceId,previewId)});
  document.getElementById('saveLegalPages').onclick=async()=>{
   const button=document.getElementById('saveLegalPages');button.disabled=true;button.textContent='กำลังบันทึก';
   try{const result=await api('/settings/legal-pages',{method:'POST',body:JSON.stringify({terms_html:document.getElementById('legalTermsHtml').value,privacy_html:document.getElementById('legalPrivacyHtml').value,support_html:document.getElementById('legalSupportHtml').value})});notify(result.message||'บันทึกหน้าเว็บไซต์เรียบร้อยแล้ว');await renderSettings()}
   catch(error){notify(error.message||'บันทึกเนื้อหาไม่สำเร็จ','error')}
   finally{const current=document.getElementById('saveLegalPages');if(current){current.disabled=false;current.textContent='บันทึกเนื้อหาทั้ง 3 หน้า'}}
  };
 }
 const yearState=await api('/financial-years/state');
 const yearOptions=(yearState.years||[]).map(y=>{const current=Number(y.year)===Number(yearState.current_year),missingHistoricalArchive=Number(y.year)<Number(yearState.current_year)&&!y.has_archive,disabled=current||missingHistoricalArchive,label=current?'ปีที่ใช้งานอยู่':y.has_archive?'มีคลังข้อมูลย้อนหลัง':missingHistoricalArchive?'ไม่มีคลังย้อนหลัง — เผยแพร่ไม่ได้':'ปีใหม่ — เริ่มต้นข้อมูลใหม่';return '<option value="'+y.year+'" '+(disabled?'disabled':'')+'>'+y.year+' พ.ศ. — '+esc(label)+'</option>'}).join('');
 const canPublishYear=(yearState.years||[]).some(y=>Number(y.year)!==Number(yearState.current_year)&&(Number(y.year)>Number(yearState.current_year)||!!y.has_archive));
 const yearRows=(yearState.years||[]).map(y=>{const current=Number(y.year)===Number(yearState.current_year),missingHistoricalArchive=Number(y.year)<Number(yearState.current_year)&&!y.has_archive,status=current?'<span style="color:#16834b;font-weight:700">ปีปัจจุบัน</span>':missingHistoricalArchive?'ไม่มี Archive — เผยแพร่ย้อนหลังไม่ได้':y.status==='archived'?'จัดเก็บแล้ว':'พร้อมใช้งาน';return '<tr><td>'+y.year+'</td><td>'+status+'</td><td>'+(y.has_archive?'มีข้อมูลย้อนหลัง':'ยังไม่มีคลัง')+'</td><td>'+(y.archived_at?esc(y.archived_at):'—')+'</td></tr>'});
 const yearCard='<section class="card" id="financialYearCard"><h3>การเงินประจำปี</h3><p>ปีการเงินที่กำลังใช้งาน: <strong>พ.ศ. '+Number(yearState.current_year)+'</strong></p><form id="addFinancialYearForm"><label>เพิ่มปีการเงิน (พ.ศ.)</label><input class="field" type="number" name="year" min="2400" max="2700" step="1" required placeholder="เช่น 2570"><button class="action" type="submit">เพิ่มปีการเงิน</button></form><hr><form id="yearSwitchForm"><label>เลือกปีการเงินที่ต้องการเผยแพร่</label><select class="field" name="target_year" required>'+(yearOptions||'<option value="">ยังไม่มีปีอื่นให้เลือก</option>')+'</select><button class="primary" type="submit" '+(canPublishYear?'':'disabled')+'>บันทึกและเผยแพร่</button></form><h3 style="margin-top:22px">ประวัติปีการเงิน</h3>'+table(['ปี พ.ศ.','สถานะ','คลังข้อมูล','วันที่สำรอง'],yearRows,'ยังไม่มีประวัติปีการเงิน')+'</section>';
 document.getElementById('pageContent').insertAdjacentHTML('beforeend',yearCard);
 document.getElementById('pageContent').insertAdjacentHTML('beforeend','<section class="card" id="yearArchiveBrowser"><h3>คลังข้อมูลย้อนหลัง</h3><label>ปีการเงิน</label><select class="field" id="archiveBrowseYear">'+(yearState.years||[]).filter(y=>y.has_archive).map(y=>'<option value="'+y.year+'">พ.ศ. '+y.year+'</option>').join('')+'</select><label>หมวดข้อมูล</label><select class="field" id="archiveBrowseResource"><option value="projects">โครงการและกิจกรรม</option><option value="documents">เอกสารและไฟล์</option><option value="transactions">รายการการเงิน</option><option value="contribution_periods">รอบเงินสมทบ</option><option value="contributions">การชำระเงินสมทบ</option><option value="reimbursements">คำขอเบิกจ่าย</option><option value="bank_accounts">บัญชีธนาคาร</option><option value="reimbursement_approvals">ประวัติการอนุมัติเบิกจ่าย</option><option value="audit">ประวัติการดำเนินการ</option><option value="users">ข้อมูลบัญชีผู้ใช้ ณ ปีนั้น</option></select><button class="action" type="button" id="browseYearArchive">แสดงข้อมูลย้อนหลัง</button><div id="archiveBrowseResults" style="margin-top:14px"></div></section>');
 const browseArchive=document.getElementById('browseYearArchive');browseArchive.onclick=async()=>{
  const year=Number(document.getElementById('archiveBrowseYear').value),resource=document.getElementById('archiveBrowseResource').value,area=document.getElementById('archiveBrowseResults');
  if(!year){notify('ยังไม่มีคลังข้อมูลย้อนหลัง','info');return}
  area.innerHTML='<div class="empty">กำลังอ่านคลังข้อมูลและตรวจสอบความถูกต้อง</div>';
  try{
   const data=await api('/financial-years/archive-items?year='+year+'&resource='+encodeURIComponent(resource)),items=data.items||[];
   const users=data.users||[],accounts=data.accounts||[];
   const configs={
    projects:{heads:['โครงการ','รายละเอียด','งบประมาณ','ผู้รับผิดชอบ','สถานะ'],cells:x=>[esc(x.name),esc(x.description||'-'),money(x.budget_amount),esc(archivePersonName(x.owner_id,users)),esc(archiveStatusLabel('projects',x.status))]},
    documents:{heads:['ชื่อเอกสาร','หมวดหมู่','ผู้อัปโหลด','วันที่จัดเก็บ','ไฟล์'],cells:x=>[esc(x.title),esc(x.category),esc(archivePersonName(x.uploaded_by,users)),esc(x.created_at||'-'),'<a target="_blank" rel="noopener" href="/api/financial-years/archive-file?year='+year+'&resource=documents&id='+encodeURIComponent(x.id)+'">เปิดเอกสาร</a>']},
    transactions:{heads:['วันที่','รายการ','ประเภท','จำนวนเงิน','บัญชีที่เกี่ยวข้อง','หลักฐาน'],cells:x=>[esc(x.transaction_date),esc(x.description),esc(archiveTypeLabel(x.type)),money(x.amount),esc(archiveAccountName(x.account_id,accounts)),(x.proof_key?'<a target="_blank" rel="noopener" href="/api/financial-years/archive-file?year='+year+'&resource=transactions&id='+encodeURIComponent(x.id)+'">ไฟล์ 1</a>':'')+(x.extra_proofs||[]).map((file,index)=>' · <a target="_blank" rel="noopener" href="/api/financial-years/archive-file?year='+year+'&resource=transactions&id='+encodeURIComponent(x.id)+'&attachment_id='+encodeURIComponent(file.id)+'">ไฟล์ '+(index+(x.proof_key?2:1))+'</a>').join('')||'—']},
    contribution_periods:{heads:['รอบเงินสมทบ','วันที่เริ่มรอบ','วันครบกำหนด','ยอดสมทบ'],cells:x=>[esc(x.title),esc(x.week_start),esc(x.due_at),money(x.amount)]},
    contributions:{heads:['สมาชิก','จำนวนเงิน','ผลการตรวจสอบ','วันที่ส่งหลักฐาน','หลักฐาน'],cells:x=>[esc(archivePersonName(x.user_id,users)),money(x.amount),esc(archiveStatusLabel('contributions',x.status)),esc(x.submitted_at||'-'),x.proof_key?'<a target="_blank" rel="noopener" href="/api/financial-years/archive-file?year='+year+'&resource=contributions&id='+encodeURIComponent(x.id)+'">เปิดหลักฐาน</a>':'—']},
    reimbursements:{heads:['ผู้ขอเบิก','วัตถุประสงค์','วันที่ขอ','จำนวนเงิน','สถานะคำขอ','หลักฐาน'],cells:x=>[esc(archivePersonName(x.requester_id,users)),esc(x.purpose),esc(x.requested_date),money(x.amount),esc(archiveStatusLabel('reimbursements',x.status)),(x.proof_key?'<a target="_blank" rel="noopener" href="/api/financial-years/archive-file?year='+year+'&resource=reimbursements&id='+encodeURIComponent(x.id)+'">เอกสารคำขอ 1</a>':'')+(x.extra_request_proofs||[]).map((file,index)=>' · <a target="_blank" rel="noopener" href="/api/financial-years/archive-file?year='+year+'&resource=reimbursements&id='+encodeURIComponent(x.id)+'&attachment_id='+encodeURIComponent(file.id)+'">เอกสารคำขอ '+(index+(x.proof_key?2:1))+'</a>').join('')+(x.payment_proof_key?' · <a target="_blank" rel="noopener" href="/api/financial-years/archive-file?year='+year+'&resource=reimbursements&id='+encodeURIComponent(x.id)+'&kind=payment">หลักฐานโอน 1</a>':'')+(x.extra_payment_proofs||[]).map((file,index)=>' · <a target="_blank" rel="noopener" href="/api/financial-years/archive-file?year='+year+'&resource=reimbursements&id='+encodeURIComponent(x.id)+'&kind=payment&attachment_id='+encodeURIComponent(file.id)+'">หลักฐานโอน '+(index+(x.payment_proof_key?2:1))+'</a>').join('')||'—']},
    bank_accounts:{heads:['ธนาคาร','ชื่อบัญชี','เลขที่บัญชี','ชื่อแหล่งเงิน','ผู้รับผิดชอบการโอน','ยอดเงินตั้งต้น'],cells:x=>[esc(x.bank_name),esc(x.account_name),esc(x.account_number),esc(x.purpose),esc(archiveRoleLabel(x.transfer_role)),money(x.opening_balance)]},
    reimbursement_approvals:{heads:['เลขที่คำขอ','ผู้ดำเนินการ','ขั้นตอนอนุมัติ','ผลการดำเนินการ','วันและเวลา'],cells:x=>[esc(x.request_id),esc(archivePersonName(x.actor_id,users)),esc(archiveStageLabel(x.stage)),esc(archiveTypeLabel(x.decision)),esc(x.created_at)]},
    audit:{heads:['ผู้ดำเนินการ','ทำอะไร','เกี่ยวกับข้อมูล','รายละเอียดที่เกิดขึ้น','วันและเวลา'],cells:x=>[esc(archivePersonName(x.user_id,users)),esc(archiveAuditActionLabel(x)),esc(archiveEntityLabel(x.entity)),esc(archiveAuditDetails(x,users,accounts)),esc(formatThaiTimestamp(x.created_at))]},
    users:{heads:['ชื่อผู้ใช้','ชื่อที่แสดง','รหัสสมาชิก','ตำแหน่ง/สิทธิ์','สถานะบัญชี'],cells:x=>[esc(x.username),esc(x.display_name),esc(x.student_id||'-'),esc(archiveRoleLabel(x.role)),x.active?'ใช้งานอยู่':'ปิดใช้งาน']}
   };;
   const cfg=configs[resource],rows=items.map(x=>'<tr>'+cfg.cells(x).map(v=>'<td>'+v+'</td>').join('')+'</tr>');
   area.innerHTML='<p>พบ '+items.length+' รายการในปี พ.ศ. '+year+'</p>'+table(cfg.heads,rows,'ไม่มีข้อมูลในหมวดนี้');
  }catch(error){area.innerHTML='<div class="empty">'+esc(error.message||'ไม่สามารถอ่านคลังข้อมูลได้')+'</div>'}
 };
 const addYearForm=document.getElementById('addFinancialYearForm');addYearForm.onsubmit=async e=>{e.preventDefault();const button=addYearForm.querySelector('button');button.disabled=true;try{const year=Number(addYearForm.elements.year.value);await api('/financial-years',{method:'POST',body:JSON.stringify({year})});notify('เพิ่มปีการเงิน พ.ศ. '+year+' เรียบร้อยแล้ว');await renderSettings()}catch(error){notify(error.message||'เพิ่มปีการเงินไม่สำเร็จ','error')}finally{button.disabled=false}};
 const switchForm=document.getElementById('yearSwitchForm');switchForm.onsubmit=async e=>{
  e.preventDefault();const target=Number(switchForm.elements.target_year.value),source=Number(yearState.current_year);
  const confirm=window.Swal?await Swal.fire({icon:'warning',title:'ยืนยันการเผยแพร่ปีการเงิน?',html:'<div style="text-align:left">ระบบจะสำรองข้อมูลปี <b>'+source+'</b> เข้า Archive จากนั้นเปลี่ยนข้อมูลกลางเป็นปี <b>'+target+'</b><p style="color:#9b1747;font-weight:700">บัญชีผู้ใช้อื่นทุกบัญชีจะได้รับประกาศบังคับอัปเดต และจะไม่สามารถบันทึกรายการระหว่างเปลี่ยนปีได้</p><p>การดำเนินการนี้ไม่ลบข้อมูลเก่าถาวร</p></div>',showCancelButton:true,confirmButtonText:'บันทึกและเผยแพร่',cancelButtonText:'ยกเลิก',confirmButtonColor:'#760d35'}).then(x=>x.isConfirmed):window.confirm('ยืนยันเผยแพร่ปี '+target+' และเปลี่ยนชุดข้อมูลทุกบัญชีหรือไม่');
  if(!confirm)return;const button=switchForm.querySelector('button[type=submit]');button.disabled=true;
  try{
   const start=await api('/financial-years/publish',{method:'POST',body:JSON.stringify({target_year:target})}),jobId=start.job_id;
   if(window.Swal)Swal.fire({title:'กำลังเผยแพร่ปีการเงิน พ.ศ. '+target,html:'<p id="yearJobMessage">กำลังเริ่มต้น</p><div style="height:12px;background:#eee;border-radius:20px;overflow:hidden"><div id="yearJobBar" style="height:100%;width:0;background:#760d35;transition:width .25s"></div></div><p id="yearJobPercent">0%</p>',allowOutsideClick:false,allowEscapeKey:false,showConfirmButton:false,didOpen:()=>Swal.showLoading()});
   let finished=false;
   for(let attempt=0;attempt<240;attempt++){
    await new Promise(resolve=>setTimeout(resolve,750));const result=await api('/financial-years/jobs/'+encodeURIComponent(jobId)),job=result.job;
    if(window.Swal&&Swal.getHtmlContainer()){const bar=Swal.getHtmlContainer().querySelector('#yearJobBar'),pct=Swal.getHtmlContainer().querySelector('#yearJobPercent'),msg=Swal.getHtmlContainer().querySelector('#yearJobMessage');if(bar)bar.style.width=job.progress+'%';if(pct)pct.textContent=job.progress+'%';if(msg)msg.textContent=job.message}
    if(job.status==='completed'){finished=true;break}
    if(job.status==='failed')throw new Error(job.error||job.message||'เผยแพร่ปีการเงินไม่สำเร็จ');
   }
   if(!finished)throw new Error('การเผยแพร่ใช้เวลานานเกินกำหนด กรุณาตรวจสอบสถานะงานก่อนลองใหม่');
   if(window.Swal)await Swal.fire({icon:'success',title:'เผยแพร่ปีการเงินเรียบร้อยแล้ว',text:'ระบบเปลี่ยนเป็นปี พ.ศ. '+target+' แล้ว และส่งประกาศให้บัญชีผู้ใช้อื่นแล้ว',confirmButtonColor:'#760d35'});
   await renderSettings();
  }catch(error){if(window.Swal)await Swal.fire({icon:'error',title:'ไม่สามารถเผยแพร่ปีการเงินได้',text:error.message,confirmButtonColor:'#760d35'});else notify(error.message,'error')}
  finally{button.disabled=false}
 };

 const bindPreview=(imgId,placeholderId)=>{const img=document.getElementById(imgId),placeholder=document.getElementById(placeholderId);if(!img)return;img.onload=()=>{img.style.display='block';if(placeholder)placeholder.style.display='none'};img.onerror=()=>{img.style.display='none';if(placeholder)placeholder.style.display='block'};if(img.complete&&img.naturalWidth>0)img.onload()};
 bindPreview('loginLogoPreview','loginLogoPlaceholder');bindPreview('sidebarLogoPreview','sidebarLogoPlaceholder');
 const loginInput=document.getElementById('loginLogoScale'),loginValue=document.getElementById('loginLogoScaleValue'),loginBox=document.getElementById('loginLogoPreviewBox');
 const sidebarInput=document.getElementById('sidebarLogoScale'),sidebarValue=document.getElementById('sidebarLogoScaleValue'),sidebarBox=document.getElementById('sidebarLogoPreviewBox');
 const applyLoginSize=value=>{const size=Math.max(60,Math.min(220,Number(value)||100));if(loginBox)loginBox.style.setProperty('--login-logo-scale',String(size));document.querySelectorAll('.brandmark[data-logo-scope="login"]').forEach(el=>el.style.setProperty('--login-logo-scale',String(size)));if(loginValue)loginValue.textContent=size+'%';return size};
 const applySidebarSize=value=>{const size=Math.max(80,Math.min(220,Number(value)||150));if(sidebarBox)sidebarBox.style.setProperty('--logo-scale',String(size));document.querySelectorAll('.brandmark[data-logo-scope="sidebar"]').forEach(el=>el.style.setProperty('--logo-scale',String(size)));if(sidebarValue)sidebarValue.textContent=size+'%';return size};
 if(loginInput){applyLoginSize(loginInput.value);loginInput.oninput=()=>applyLoginSize(loginInput.value)}
 if(sidebarInput){applySidebarSize(sidebarInput.value);sidebarInput.oninput=()=>applySidebarSize(sidebarInput.value)}
 const saveScale=async(scope,size,button)=>{button.disabled=true;try{await api('/settings/logo-scale',{method:'POST',body:JSON.stringify({scope,scale:size})});notify(scope==='login'?'บันทึกขนาดโลโก้หน้า Login แล้ว':'บันทึกขนาดโลโก้แถบเมนูแล้ว')}catch(err){notify(err.message||'บันทึกขนาดโลโก้ไม่สำเร็จ','error')}finally{button.disabled=false}};
 const saveLogin=document.getElementById('saveLoginLogoScale'),saveSidebar=document.getElementById('saveSidebarLogoScale');
 if(saveLogin)saveLogin.onclick=()=>saveScale('login',applyLoginSize(loginInput.value),saveLogin);
 if(saveSidebar)saveSidebar.onclick=()=>saveScale('sidebar',applySidebarSize(sidebarInput.value),saveSidebar);
 const logoForm=document.getElementById('logoForm');if(logoForm)logoForm.onsubmit=async e=>{e.preventDefault();const button=logoForm.querySelector('button');button.disabled=true;try{const response=await fetch('/api/settings/logo',{method:'POST',body:new FormData(logoForm)});let result={};try{result=await response.json()}catch{}if(!response.ok)throw new Error(result.message||'อัปโหลดโลโก้ไม่สำเร็จ');const logoVersion=Date.now();document.querySelectorAll('[data-logo]').forEach(img=>{img.src='/api/branding/logo?v='+logoVersion});['loginLogoPreview','sidebarLogoPreview'].forEach(id=>{const img=document.getElementById(id);if(img)img.src='/api/branding/logo?v='+logoVersion});notify('อัปโหลดโลโก้และเปลี่ยนโลโก้ทั้งสองตำแหน่งเรียบร้อยแล้ว')}catch(err){notify(err.message||'อัปโหลดโลโก้ไม่สำเร็จ','error')}finally{button.disabled=false}};
 const fontForm=document.getElementById('fontForm');if(fontForm)fontForm.onsubmit=async e=>{e.preventDefault();const button=fontForm.querySelector('button');button.disabled=true;try{const response=await fetch('/api/settings/font',{method:'POST',body:new FormData(fontForm)});const result=await response.json().catch(()=>({}));if(!response.ok)throw new Error(result.message||'อัปโหลดฟอนต์ไม่สำเร็จ');notify('ติดตั้งฟอนต์ TH Sarabun PSK สำหรับรายงาน PDF แล้ว');renderSettings()}catch(err){notify(err.message||'อัปโหลดฟอนต์ไม่สำเร็จ','error')}finally{button.disabled=false}};
 const form=document.getElementById('settingsForm');if(admin)form.onsubmit=async e=>{e.preventDefault();try{await api('/settings',{method:'POST',body:JSON.stringify(Object.fromEntries(new FormData(form)))});notify('บันทึกการตั้งค่าแล้ว')}catch(err){notify(err.message||'เกิดข้อผิดพลาด ไม่สามารถทำรายการได้','error')}};
}

window.dashboard=async function dashboard(){const me=await api('/me');const yearState=await api('/financial-years/state');if(yearState.lock_active){const ready=await waitForYearSwitch(yearState);if(!ready)return;return await window.dashboard()}if(yearState.needs_update){const updated=await showYearUpdateGate(yearState);if(!updated)return;return await window.dashboard()}const s=await api('/summary');app.innerHTML=\`<div class="shell"><aside class="sidebar" id="sidebar"><div class="side-brand"><div class="brandmark" data-logo-scope="sidebar"><i class="fa-solid fa-book-open" data-logo-fallback></i><img class="logo-image" data-logo src="/api/branding/logo?v=${Date.now()}" alt="โลโก้สาขา" onload="this.style.display=\'block\';var f=this.parentElement.querySelector(\'[data-logo-fallback]\');if(f)f.style.display=\'none\'" onerror="this.style.display=\'none\';var f=this.parentElement.querySelector(\'[data-logo-fallback]\');if(f)f.style.display=\'block\'"></div><h2>ระบบสาขาสังคม</h2><p>ระบบบริหารจัดการการเงิน</p></div><nav class="nav"><button class="active" data-view="dashboard"><i class="fa-solid fa-house"></i>หน้าหลัก (Dashboard)</button><button data-view="finance"><i class="fa-solid fa-wallet"></i>การเงิน</button><button data-view="contributions"><i class="fa-solid fa-hand-holding-dollar"></i>เงินสมทบสาขา</button><button data-view="reimbursements"><i class="fa-solid fa-file-invoice-dollar"></i>เบิกจ่าย / ขออนุมัติ</button><button data-view="projects"><i class="fa-solid fa-diagram-project"></i>โครงการและกิจกรรม</button><button data-view="documents"><i class="fa-regular fa-folder-open"></i>เอกสารและไฟล์</button><button data-view="reports"><i class="fa-solid fa-chart-column"></i>รายงาน</button><button data-view="members"><i class="fa-solid fa-users"></i>สมาชิกและสิทธิ์</button><button data-view="settings"><i class="fa-solid fa-gear"></i>ตั้งค่าระบบ</button><button data-view="audit"><i class="fa-solid fa-clock-rotate-left"></i>ประวัติการดำเนินการ</button><button data-view="announcements"><i class="fa-solid fa-bell"></i>จัดการแจ้งเตือน</button><button data-view="pwa-install"><i class="fa-solid fa-mobile-screen-button"></i>ติดตั้งแอป SSFinance</button><button data-view="web-push-manager"><i class="fa-solid fa-bell-concierge"></i>จัดการ Web Push</button><button data-view="developer-console"><i class="fa-solid fa-code"></i>สำหรับนักพัฒนา</button><button type="button" id="discordNavToggle" class="nav-submenu-toggle" aria-expanded="false" aria-controls="discordSubmenu"><i class="fa-brands fa-discord"></i><span>Discord</span><i class="fa-solid fa-chevron-down nav-chevron"></i></button><div id="discordSubmenu" class="nav-submenu" hidden><button data-view="discord-notifications"><i class="fa-solid fa-paper-plane"></i>ส่งการแจ้งเตือน Discord</button><button data-view="discord-account"><i class="fa-brands fa-discord"></i>เชื่อมต่อบัญชี Discord</button></div><button type="button" id="securityNavToggle" class="nav-submenu-toggle" aria-expanded="false" aria-controls="securitySubmenu"><i class="fa-solid fa-shield-halved"></i><span>ความปลอดภัย</span><i class="fa-solid fa-chevron-down nav-chevron"></i></button><div id="securitySubmenu" class="nav-submenu" hidden><button data-view="security-2fa"><i class="fa-solid fa-shield"></i>2FA (Two-Factor Authentication)</button><button data-view="security-email"><i class="fa-solid fa-envelope"></i>Email</button><button data-view="security-passkeys"><i class="fa-solid fa-fingerprint"></i>จัดการ Passkey</button></div><button id="logout"><i class="fa-solid fa-right-from-bracket"></i>ออกจากระบบ</button></nav></aside><button class="sidebar-backdrop" id="sidebarBackdrop" type="button" aria-label="ปิดเมนู" tabindex="-1"></button><main class="main"><header class="topbar"><div style="display:flex;gap:12px;align-items:center"><button class="hamb" id="hamb"><i class="fa-solid fa-bars"></i></button><div><h1><i class="fa-solid fa-house" style="color:var(--wine)"></i> หน้าแรก (Dashboard)</h1><div class="muted">ยินดีต้อนรับสู่ระบบบริหารจัดการการเงิน สาขาสังคมศึกษา · ปีการเงิน พ.ศ. \${yearState.current_year}</div></div></div><div class="profile"><div class="clock-info"><div class="date muted" id="currentThaiDate"></div><div class="time" id="currentThaiTime"></div></div><span class="avatar"><i class="fa-regular fa-user"></i></span><div class="who"><b>\${esc(me.user.display_name||me.user.username)}\${me.user.student_id?' ('+esc(me.user.student_id)+')':''}</b><div class="muted">\${esc(me.user.role_label||'')}\${!me.user.student_id?' · '+esc(me.user.username):''}</div></div></div></header><div id="pageContent"><section class="stats"><div class="card stat"><span class="stat-icon"><i class="fa-solid fa-wallet"></i></span><div><small>ยอดเงินคงเหลือรวม</small><strong style="color:\${Number(s.balance)<0?'#ff6b73':'#ffffff'}">\${money(s.balance)}</strong></div></div><div class="card stat"><span class="stat-icon"><i class="fa-solid fa-arrow-trend-up"></i></span><div><small>รายรับ (เดือนนี้)</small><strong>\${money(s.income)}</strong></div></div><div class="card stat"><span class="stat-icon"><i class="fa-solid fa-arrow-trend-down"></i></span><div><small>รายจ่าย (เดือนนี้)</small><strong>\${money(s.expense)}</strong></div></div><div class="card stat"><span class="stat-icon"><i class="fa-solid fa-people-group"></i></span><div><small>เงินสมทบรวม (เดือนนี้)</small><strong>\${money(s.contributions)}</strong></div></div></section><section class="grid-main"><div class="card"><h3><i class="fa-solid fa-building-columns"></i> บัญชีธนาคาร</h3><div id="banks"></div></div><div class="card"><h3><i class="fa-solid fa-chart-column"></i> กราฟเปรียบเทียบรายรับ - รายจ่าย</h3><canvas id="flowChart" height="125"></canvas></div></section><section class="grid-lower"><div class="card"><h3><i class="fa-solid fa-chart-pie"></i> สัดส่วนการใช้จ่าย (เดือนนี้)</h3><div class="empty">ยังไม่มีข้อมูลค่าใช้จ่าย</div></div><div class="card"><h3><i class="fa-regular fa-square-check"></i> สถานะสำคัญในระบบ</h3><div class="status-grid"><div class="status">เงินสมทบค้างชำระ<strong>0 คน</strong></div><div class="status">คำขอเบิกจ่ายรอตรวจสอบ<strong>0 ราย</strong></div><div class="status">รออนุมัติ (รองประธาน)<strong>0 ราย</strong></div><div class="status">รออนุมัติ (ประธานสาขา)<strong>0 ราย</strong></div></div></div></section><section class="bottom"><div class="card"><h3><i class="fa-solid fa-list"></i> รายการเคลื่อนไหวล่าสุด</h3><div class="table-wrap"><table><thead><tr><th>วันที่</th><th>รายการ</th><th>ประเภท</th><th>จำนวนเงิน</th><th>บัญชี</th></tr></thead><tbody id="transactions"></tbody></table></div></div><div class="card"><h3><i class="fa-regular fa-bell"></i> การแจ้งเตือนล่าสุด</h3><div class="empty" id="recentNotifications">กำลังโหลดการแจ้งเตือน</div></div></section></div></main></div>\`;
initLogoImages(app);startHeaderClock();window.ssUser=me.user;wireNavigation();

if(['member','vice_president'].includes(me.user.role)){
 const banks=await api('/accounts');
 setDashboardHtml('banks',(banks.items||[]).map(x=>'<div class="bank"><div><b>'+esc(x.bank_name)+'</b><small>'+esc(x.purpose)+'</small><small>ชื่อบัญชี: '+esc(x.account_name||'-')+'</small><small>เลขที่บัญชี: <strong>'+esc(x.account_number||'รอระบุเลขบัญชี')+'</strong></small></div><b>'+money(x.balance)+'</b></div>').join('')||'<div class="empty">ยังไม่มีข้อมูลบัญชีธนาคาร</div>');
 setDashboardHtml('transactions','<tr><td colspan="5" class="empty">รายการเคลื่อนไหวสงวนสำหรับเจ้าหน้าที่การเงิน</td></tr>');
}else{
 const banks=await api('/accounts');
 setDashboardHtml('banks',(banks.items||[]).map(x=>'<div class="bank"><div><b>'+esc(x.bank_name)+'</b><small>'+esc(x.purpose)+'</small></div><b>'+money(x.balance)+'</b></div>').join('')||'<div class="empty">ยังไม่มีบัญชีธนาคาร</div>');
 const tx=await api('/transactions');
 setDashboardHtml('transactions',(tx.items||[]).map(x=>'<tr><td>'+esc(x.transaction_date)+'</td><td>'+esc(x.description)+'</td><td>'+(x.type==='income'?'รายรับ':'รายจ่าย')+'</td><td><span class="'+(x.type==='income'?'money-positive':'money-negative')+'">'+money(x.amount)+'</span></td><td>'+esc(x.bank_name)+'</td></tr>').join('')||'<tr><td colspan="5" class="empty">ยังไม่มีรายการ</td></tr>');
}
const notificationData=await api('/notifications');
const notificationBox=document.getElementById('recentNotifications');
if(notificationBox){
 const list=notificationData.items||[];
 notificationBox.innerHTML=list.length?list.slice(0,5).map(n=>'<div style="text-align:left;padding:8px 0;border-bottom:1px solid var(--line)"><b>'+esc(n.title)+'</b><div class="muted">'+esc(n.body)+'</div><small class="muted">'+esc(n.created_at)+'</small></div>').join(''):'ยังไม่มีการแจ้งเตือนในขณะนี้';
}
if(me.user.role==='member'){
 const memberBankData=await api('/accounts');
 const memberBankCards=(memberBankData.items||[]).map(x=>'<div class="bank"><div><b>'+esc(x.bank_name)+'</b><small>'+esc(x.purpose)+'</small><small>ชื่อบัญชี: '+esc(x.account_name||'-')+'</small><small>เลขที่บัญชี: <strong>'+esc(x.account_number||'ยังไม่ได้ระบุเลขบัญชี')+'</strong></small></div><div style="text-align:right;min-width:104px"><small style="display:block;color:var(--muted)">ยอดเงินคงเหลือ</small><b>'+money(x.balance)+'</b></div></div>').join('')||'<div class="empty">ยังไม่มีข้อมูลบัญชีธนาคาร</div>';
 const memberPage=document.getElementById('pageContent');
 if(memberPage)memberPage.innerHTML='<section class="card member-home"><h2 style="color:var(--wine);margin:0 0 8px">ยินดีต้อนรับเข้าสู่ระบบสาขาสังคม</h2><p class="muted">ตรวจสอบเงินสมทบ ส่งหลักฐานการชำระ และติดตามคำขอของท่านได้จากเมนูด้านซ้าย</p><div class="member-actions"><button class="primary" type="button" id="memberGoContributions">ตรวจสอบเงินสมทบ</button><button class="action" type="button" id="memberGoReimbursements">คำขอเบิกจ่ายของฉัน</button><button class="action" type="button" id="memberGoProjects">ดูโครงการและกิจกรรม</button></div></section><section class="card"><h3><i class="fa-solid fa-building-columns"></i> บัญชีธนาคารสาขาและยอดเงินคงเหลือ</h3>'+memberBankCards+'</section>';
 const memberGoContributions=document.getElementById('memberGoContributions');
 if(memberGoContributions)memberGoContributions.onclick=()=>loadView('contributions');
 const memberGoReimbursements=document.getElementById('memberGoReimbursements');
 if(memberGoReimbursements)memberGoReimbursements.onclick=()=>loadView('reimbursements');
 const memberGoProjects=document.getElementById('memberGoProjects');
 if(memberGoProjects)memberGoProjects.onclick=()=>loadView('projects');
}window.ssUser=me.user;const dashboardContent=document.getElementById('pageContent');window.ssDashboardContent=dashboardContent?dashboardContent.innerHTML:'';drawDashboardChart(s);await showUserAnnouncements();startFinancialYearWatcher();startSecurityNotificationWatcher();const routeParams=new URLSearchParams(location.search),openMenu=routeParams.get('ss_open_menu')||routeParams.get('view');if(routeParams.has('discord_payment')||routeParams.has('discord_payment_ref')){await renderDiscordPaymentCheckout(routeParams.get('discord_payment')||'',routeParams.get('discord_payment_ref')||'');return}if(['finance','contributions','reimbursements','projects','documents','reports','members','settings','audit','announcements','pwa-install','web-push-manager','security-2fa','security-email','security-passkeys','discord-notifications','discord-account'].includes(openMenu)){const routeButton=document.querySelector('[data-view="'+openMenu+'"]');if(routeButton&&!routeButton.hidden)await loadView(openMenu)}
};
initLogoImages(app);bindLoginForm(document.getElementById('login'));
async function showDashboardLoadError(error){
 const message=String(error&&error.message||'เกิดข้อผิดพลาด ไม่สามารถโหลดข้อมูลหน้าแรกได้');
 app.innerHTML='<main class="login" style="min-height:100vh;grid-template-columns:1fr"><section class="login-card" style="max-width:760px"><h2><i class="fa-solid fa-triangle-exclamation"></i> เข้าสู่ระบบแล้ว แต่โหลดหน้าแรกไม่สำเร็จ</h2><p class="sub">ระบบยืนยันบัญชีผู้ใช้แล้ว แต่พบปัญหาขณะเรียกข้อมูลหน้า Dashboard</p><div role="alert" style="padding:14px;border:1px solid #e6b6c0;background:#fff5f6;border-radius:12px;color:#8b153c;overflow-wrap:anywhere">'+esc(message)+'</div><button id="retryDashboard" class="primary" type="button" style="margin-top:18px">ลองโหลดหน้าแรกอีกครั้ง</button><button id="logoutAfterDashboardError" class="action" type="button" style="margin-top:10px;width:100%">กลับไปหน้าเข้าสู่ระบบ</button></section></main>';
 const retry=document.getElementById('retryDashboard');
 if(retry)retry.onclick=async()=>{retry.disabled=true;try{await window.dashboard()}catch(err){await showDashboardLoadError(err)}};
 const logout=document.getElementById('logoutAfterDashboardError');
 if(logout)logout.onclick=()=>{fetch('/api/logout',{method:'POST',credentials:'include'}).finally(()=>location.replace('/'))};
}
bindLoginPasswordToggle(document.getElementById('login'));
(async()=>{
 let session;
 try{session=await api('/me')}
 catch(err){
  if(!document.getElementById('login'))loginView();
  if(new URLSearchParams(location.search).get('login')==='success'){
   const box=document.getElementById('loginError');
   if(box){box.textContent='ยืนยันการเข้าสู่ระบบแล้ว แต่ตรวจ Session จากเบราว์เซอร์ไม่สำเร็จ ('+err.message+') กรุณาอนุญาตคุกกี้ของเว็บไซต์';box.style.display='block'}
  }
  return;
 }
 try{await window.dashboard()}
 catch(err){await showDashboardLoadError(err)}
})();
</script><script>
window.__ssLoginSubmit = async function(event){
 if(event){event.preventDefault();event.stopImmediatePropagation();event.returnValue=false;}
 const form=document.getElementById('login');
 if(!form)return false;
 const button=form.querySelector('button[type="submit"]'),username=String(form.elements.namedItem('username')?.value||'').trim(),password=String(form.elements.namedItem('password')?.value||''),remember=!!form.elements.namedItem('remember')?.checked;
 const error=document.getElementById('loginError');
 if(error){error.style.display='none';error.textContent='';}
 if(!username||!password){if(error){error.textContent='กรุณากรอกชื่อผู้ใช้และรหัสผ่าน';error.style.display='block';}return false;}
 if(button){button.disabled=true;button.textContent='กำลังตรวจสอบข้อมูล...';}
 try{
  if(remember){
   const consent=window.Swal?await Swal.fire({icon:'warning',title:'คำเตือนด้านความปลอดภัย',text:'หากท่านไม่ได้ใช้งานระบบเป็นเวลานาน หรือใช้อุปกรณ์สาธารณะ กรุณาออกจากระบบทุกครั้งเพื่อความปลอดภัย การจดจำการเข้าสู่ระบบจะคงสถานะไว้ 7 วัน',showCancelButton:true,confirmButtonText:'รับทราบและดำเนินการต่อ',cancelButtonText:'ยกเลิก',confirmButtonColor:'#760d35'}):{isConfirmed:window.confirm('การจดจำการเข้าสู่ระบบจะคงสถานะไว้ 7 วัน โปรดออกจากระบบเมื่อใช้อุปกรณ์สาธารณะ')};
   if(!consent.isConfirmed){const rememberControl=form.elements.namedItem('remember');if(rememberControl)rememberControl.checked=false;return false;}
  }
  const response=await fetch('/api/login',{method:'POST',credentials:'include',cache:'no-store',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({username,password,remember})});
  let result={};try{result=await response.json()}catch(_){}
  if(!response.ok)throw new Error(result.message||'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง');
  if(result.requires_2fa){const otpResult=await Swal.fire({icon:'info',title:'ยืนยันตัวตนสองขั้นตอน',text:'กรอกรหัส 6 หลักจากแอป Duo Mobile หรือ Google Authenticator',input:'text',inputPlaceholder:'รหัสยืนยัน 6 หลัก',inputAttributes:{inputmode:'numeric',maxlength:6,autocomplete:'one-time-code',autocapitalize:'off'},showCancelButton:true,confirmButtonText:'ยืนยันตัวตน',cancelButtonText:'ยกเลิก',confirmButtonColor:'#760d35',inputValidator:value=>/^[0-9]{6}$/.test(String(value||''))?undefined:'กรุณากรอกรหัสให้ครบ 6 หลัก'});if(!otpResult.isConfirmed)return false;const verifyResponse=await fetch('/api/login/2fa',{method:'POST',credentials:'include',cache:'no-store',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({challenge_token:result.challenge_token,code:otpResult.value})});const verifyResult=await verifyResponse.json().catch(()=>({}));if(!verifyResponse.ok)throw new Error(verifyResult.message||'ไม่สามารถยืนยันตัวตนสองขั้นตอนได้');}
  const meResponse=await fetch('/api/me',{method:'GET',credentials:'include',cache:'no-store',headers:{'Accept':'application/json'}});
  if(!meResponse.ok)throw new Error('เซิร์ฟเวอร์รับรหัสผ่านแล้ว แต่เบราว์เซอร์ไม่ได้ส่ง Session กลับมา กรุณาอนุญาตคุกกี้ของเว็บไซต์นี้');
  const me=await meResponse.json();
  if(!me.user)throw new Error('ไม่พบข้อมูลบัญชีผู้ใช้หลังเข้าสู่ระบบ');
  const resumeParams=new URLSearchParams(location.search);resumeParams.delete('discord_2fa');resumeParams.set('login','success');resumeParams.set('_ss_login_refresh',String(Date.now()));window.location.replace('/?'+resumeParams.toString());return true;
 }catch(err){
  const message=String(err&&err.message||'เกิดข้อผิดพลาด ไม่สามารถเข้าสู่ระบบได้');
  if(error){error.textContent=message;error.style.display='block';}
  else window.alert(message);
  if(button){button.disabled=false;button.innerHTML='<i class="fa-solid fa-arrow-right-to-bracket"></i> เข้าสู่ระบบ';}
 }finally{
  if(button&&button.isConnected&&button.disabled){button.disabled=false;button.innerHTML='<i class="fa-solid fa-arrow-right-to-bracket"></i> เข้าสู่ระบบ';}
 }
 return false;
};
;
window.__ssGoogleLoginSubmit = async function(credential){
 const button=document.getElementById('googleLoginButton'),error=document.getElementById('loginError'),hint=document.getElementById('googleLoginHint');
 if(error){error.style.display='none';error.textContent='';}
 if(hint)hint.textContent='กำลังตรวจสอบบัญชี Google...';
 if(button)button.style.opacity='.65';
 try{
  const remember=!!document.querySelector('#login input[name="remember"]')?.checked;
  const response=await fetch('/api/login/google',{method:'POST',credentials:'include',cache:'no-store',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({credential,remember})});
  const result=await response.json().catch(()=>({}));
  if(!response.ok)throw new Error(result.message||'ไม่สามารถเข้าสู่ระบบด้วย Google ได้');
  if(result.requires_2fa){
   const otpResult=await Swal.fire({icon:'info',title:'ยืนยันตัวตนสองขั้นตอน',text:'กรอกรหัส 6 หลักจากแอป Duo Mobile หรือ Google Authenticator',input:'text',inputPlaceholder:'รหัสยืนยัน 6 หลัก',inputAttributes:{inputmode:'numeric',maxlength:6,autocomplete:'one-time-code',autocapitalize:'off'},showCancelButton:true,confirmButtonText:'ยืนยันตัวตน',cancelButtonText:'ยกเลิก',confirmButtonColor:'#760d35',inputValidator:value=>/^[0-9]{6}$/.test(String(value||''))?undefined:'กรุณากรอกรหัสให้ครบ 6 หลัก'});
   if(!otpResult.isConfirmed)return false;
   const verifyResponse=await fetch('/api/login/2fa',{method:'POST',credentials:'include',cache:'no-store',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({challenge_token:result.challenge_token,code:otpResult.value})});
   const verifyResult=await verifyResponse.json().catch(()=>({}));
   if(!verifyResponse.ok)throw new Error(verifyResult.message||'ไม่สามารถยืนยันตัวตนสองขั้นตอนได้');
  }
  const meResponse=await fetch('/api/me',{method:'GET',credentials:'include',cache:'no-store',headers:{'Accept':'application/json'}});
  if(!meResponse.ok)throw new Error('Google ยืนยันตัวตนแล้ว แต่เบราว์เซอร์ไม่ได้รับ Session กรุณาอนุญาตคุกกี้ของเว็บไซต์');
  const me=await meResponse.json().catch(()=>({}));
  if(!me.user)throw new Error('ไม่พบข้อมูลบัญชีผู้ใช้หลังเข้าสู่ระบบ');
  const resumeParams=new URLSearchParams(location.search);resumeParams.delete('discord_2fa');resumeParams.set('login','success');resumeParams.set('_ss_login_refresh',String(Date.now()));window.location.replace('/?'+resumeParams.toString());return true;
 }catch(err){
  const message=String(err&&err.message||'ไม่สามารถเข้าสู่ระบบด้วย Google ได้ กรุณาลองอีกครั้ง');
  if(error){error.textContent=message;error.style.display='block';}
  else window.alert(message);
  if(hint)hint.textContent='';
  return false;
 }finally{if(button)button.style.opacity='1';}
};
(function initializeLoginGoogle(){
 const button=document.getElementById('googleLoginButton'),hint=document.getElementById('googleLoginHint');
 if(!button)return;
 let attempts=0,initialized=false;
 const showButton=()=>{
  if(initialized)return;
  if(window.google?.accounts?.id){
   initialized=true;
   window.google.accounts.id.initialize({client_id:window.__ssGoogleClientId,ux_mode:'popup',use_fedcm_for_button:true,button_auto_select:false,callback:response=>{if(response?.credential)window.__ssGoogleLoginSubmit(response.credential);else if(hint)hint.textContent='ไม่ได้รับข้อมูลยืนยันจาก Google กรุณาลองอีกครั้ง'}});
   window.google.accounts.id.renderButton(button,{theme:'outline',size:'large',shape:'pill',text:'signin_with',width:280,logo_alignment:'left'});
   return;
  }
  if(attempts++>40){if(hint)hint.textContent='ไม่สามารถโหลดบริการ Google Sign-In ได้ กรุณารีเฟรชหน้าเว็บหรือลองอีกครั้ง';return;}
  setTimeout(showButton,150);
 };
 fetch('/api/login/google/config',{credentials:'same-origin',cache:'no-store'}).then(r=>r.ok?r.json():Promise.reject(new Error('ไม่สามารถโหลดการตั้งค่า Google Sign-In ได้'))).then(config=>{
  if(!config.client_id){if(hint)hint.textContent='ขณะนี้ยังไม่ได้ตั้งค่า Google Sign-In';return;}
  window.__ssGoogleClientId=config.client_id;
  if(window.google?.accounts?.id){showButton();return;}
  const existing=document.querySelector('script[data-google-identity]');
  if(existing){showButton();return;}
  const script=document.createElement('script');script.src='https://accounts.google.com/gsi/client';script.async=true;script.defer=true;script.dataset.googleIdentity='1';script.onload=showButton;script.onerror=()=>{if(hint)hint.textContent='ไม่สามารถโหลดบริการ Google Sign-In ได้'};document.head.appendChild(script);
 }).catch(error=>{if(hint)hint.textContent=error.message||'ไม่สามารถเตรียม Google Sign-In ได้'});
})();
</script></body></html>`;
const legacyHtml = html;

html = html.replace('async function renderSettings(){',"async function renderDeveloperConsole(){\n if(!window.ssUser||window.ssUser.is_developer!==true){page('ไม่มีสิทธิ์เข้าถึง','เมนูนี้สำหรับนักพัฒนาเท่านั้น','<section class=\"card empty\">ไม่มีสิทธิ์เข้าถึงเมนูนักพัฒนา</section>');return}\n const data=await api('/developer/maintenance'),releases=await api('/developer/releases'),m=data.maintenance||{},items=releases.items||[];\n const roleLabels={super_admin:'ผู้ดูแลระบบสูงสุด',president:'ประธานสาขา',vice_president:'รองประธานสาขา',treasurer:'เหรัญญิก',finance_officer:'เจ้าหน้าที่การเงิน',auditor:'ผู้ตรวจสอบ',member:'สมาชิกทั่วไป',all:'ทุกสิทธิ์'};\n const roleOptions=Object.keys(roleLabels).map(role=>'<option value=\"'+role+'\">'+roleLabels[role]+'</option>').join('');\n const localValue=value=>{if(!value)return '';const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Bangkok',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date(Number(value)));const get=type=>parts.find(x=>x.type===type)?.value||'';return get('year')+'-'+get('month')+'-'+get('day')+'T'+get('hour')+':'+get('minute')};\n const fmt=value=>value?new Intl.DateTimeFormat('th-TH',{timeZone:'Asia/Bangkok',dateStyle:'long',timeStyle:'short',hourCycle:'h23'}).format(new Date(Number(value)))+' น.':'ยังไม่ได้กำหนด';\n const releaseRows=items.map(x=>'<tr><td><b>'+esc(x.version)+'</b>'+(x.active?'<div class=\"money-positive\">เวอร์ชันที่เผยแพร่ล่าสุด</div>':'')+'</td><td>'+esc(x.description||'-')+'</td><td>'+esc(fmt(x.created_at_ms||Date.parse(x.created_at||'')))+'</td></tr>');\n const imagePreview=m.image_url?'<img src=\"'+esc(m.image_url)+'\" alt=\"ภาพปิดปรับปรุง\" style=\"max-width:100%;max-height:220px;object-fit:contain;border-radius:12px;border:1px solid var(--line);background:#fff;padding:8px\">':'<div class=\"empty\">ยังไม่ได้อัปโหลดภาพปิดปรับปรุง</div>';\n page('สำหรับนักพัฒนา','จัดการเวอร์ชันระบบและการปิดปรับปรุง โดยไม่กระทบเมนูและข้อมูลเดิม',\n '<section class=\"card\"><h3><i class=\"fa-solid fa-bell\"></i> ทดสอบการแจ้งเตือนทุกช่องทาง</h3><p class=\"muted\">ส่งข้อความทดสอบจริงไปยัง Discord, Web Push และอีเมลที่ยืนยันและเปิดรับการแจ้งเตือน พร้อมแสดงจำนวนส่งสำเร็จ/ล้มเหลว</p><button class=\"action\" type=\"button\" id=\"developerNotificationTest\">ทดสอบ Discord, Web Push และอีเมล</button></section>'+\n '<section class=\"card\"><h3><i class=\"fa-solid fa-rocket\"></i> ปล่อยการอัปเดต</h3><p class=\"muted\">เลือกกลุ่มเป้าหมายที่ได้รับการอัปเดตตามลำดับ หรือเลือก “ทุกสิทธิ์” เพื่อให้ทุกกลุ่มอัปเดตพร้อมกัน</p><form id=\"developerReleaseForm\"><label>เวอร์ชัน</label><input class=\"field\" name=\"version\" required maxlength=\"32\" placeholder=\"เช่น 1.1.0\"><label>คำอธิบายการอัปเดต</label><textarea class=\"field\" name=\"description\" rows=\"4\" maxlength=\"4000\" required placeholder=\"อธิบายสิ่งที่เพิ่ม แก้ไข หรือปรับปรุง\"></textarea><label>กลุ่มเป้าหมาย</label><select class=\"field\" name=\"priority_role\" required>'+roleOptions+'</select><button class=\"primary\" id=\"publishDeveloperRelease\">ปล่อยการอัปเดต</button></form></section>'+\n '<section class=\"card\"><h3><i class=\"fa-solid fa-clock-rotate-left\"></i> ประวัติการอัปเดต</h3>'+table(['เวอร์ชัน','คำอธิบาย','วันที่เผยแพร่'],releaseRows,'ยังไม่มีประวัติการเผยแพร่')+'</section>'+\n '<section class=\"card\"><h3><i class=\"fa-solid fa-person-digging\"></i> ปิดการปรับปรุงระบบ</h3><p class=\"muted\">ระบบจะเข้าสู่โหมดปิดปรับปรุงตามวันและเวลาที่กำหนดโดยอัตโนมัติ นักพัฒนายังคงเข้าสู่ระบบและใช้งานได้</p><form id=\"developerMaintenanceForm\"><label>เริ่มปิดปรับปรุงวันที่และเวลา</label><input class=\"field\" name=\"start_at\" type=\"datetime-local\" required value=\"'+esc(localValue(m.start_at))+'\"><label>สิ้นสุดการปิดปรับปรุงวันที่และเวลา</label><input class=\"field\" name=\"end_at\" type=\"datetime-local\" '+(m.no_end?'disabled':'required')+' value=\"'+esc(localValue(m.end_at))+'\"><label style=\"display:flex;align-items:center;gap:9px\"><input type=\"checkbox\" name=\"no_end\" '+(m.no_end?'checked':'')+'> ไม่มีกำหนด</label><label style=\"display:flex;align-items:center;gap:9px\"><input type=\"checkbox\" name=\"enabled\" '+(m.enabled?'checked':'')+'> เปิดใช้งานการปิดปรับปรุง</label><button class=\"primary\" id=\"saveDeveloperMaintenance\">บันทึกการปิดปรับปรุง</button></form><div style=\"margin-top:12px;padding:12px;border-radius:12px;background:#f8f4f6\"><b>สถานะ:</b> '+(data.active?'<span class=\"money-negative\">กำลังปิดปรับปรุง</span>':m.enabled?'<span style=\"color:#a46b00;font-weight:700\">เปิดใช้งานแล้ว รอถึงเวลาที่กำหนด</span>':'<span class=\"money-positive\">ปิดใช้งาน</span>')+'<div class=\"muted\" style=\"margin-top:5px\">'+(m.no_end?'ระยะเวลาการเปิดใช้งาน: ไม่มีกำหนดการ':'เริ่ม: '+esc(fmt(m.start_at))+' · สิ้นสุด: '+esc(fmt(m.end_at)))+'</div></div><button type=\"button\" class=\"action danger\" id=\"toggleDeveloperMaintenance\" style=\"margin-top:12px\">'+(m.enabled?'ปิดใช้งาน':'เปิดใช้งาน')+'</button></section>'+\n '<section class=\"card\"><h3><i class=\"fa-solid fa-image\"></i> ภาพประกอบหน้าปิดปรับปรุง</h3><p class=\"muted\">อัปโหลดภาพที่แนบมา (PNG, JPG หรือ WebP ขนาดไม่เกิน 5 MB)</p>'+imagePreview+'<form id=\"developerMaintenanceImageForm\" style=\"margin-top:12px\"><input class=\"field\" type=\"file\" name=\"image\" accept=\"image/png,image/jpeg,image/webp\" required><button class=\"action\">บันทึกภาพปิดปรับปรุง</button></form></section>');\n \n const deliverySummary=delivery=>{\n  const d=delivery||{},p=d.web_push||{},e=d.email||{},c=d.discord||{};\n  const pushText=p.scheduled?'กำลังส่งในเบื้องหลัง':(Number(p.total||0)===0?'ไม่มีอุปกรณ์ที่สมัครรับ':('ส่งสำเร็จ '+Number(p.sent||0)+'/'+Number(p.total||0)+' อุปกรณ์'+(Number(p.failed||0)?' · ล้มเหลว '+Number(p.failed):'')+(Number(p.expired||0)?' · หมดอายุ '+Number(p.expired):'')));\n  const emailText=e.scheduled?'กำลังส่งในเบื้องหลัง':(e.available===false?'ยังไม่ได้ตั้งค่า SMTP':('ส่งสำเร็จ '+Number(e.sent||0)+' ฉบับ · ข้าม '+Number(e.skipped||0)+' · ล้มเหลว '+Number(e.failed||0)));\n  return 'Discord: '+(c.sent?'ส่งสำเร็จ':(c.pending?'กำลังส่ง':('ส่งไม่สำเร็จ'+(c.error?' · '+c.error:''))))+'\\nWeb Push: '+pushText+'\\nอีเมล: '+emailText+\n   ((p.errors||[]).length?'\\nรายละเอียด Web Push: '+p.errors.join('; '):'')+\n   ((e.errors||[]).length?'\\nรายละเอียดอีเมล: '+e.errors.join('; '):'');\n };\n const deliveryHasFailures=delivery=>{const d=delivery||{},p=d.web_push||{},e=d.email||{},c=d.discord||{};return (!c.sent&&!c.pending)||(!p.scheduled&&(Number(p.failed||0)>0||Number(p.total||0)===0))||(!e.scheduled&&(Number(e.failed||0)>0||e.available===false))};\n const notificationTest=document.getElementById('developerNotificationTest');\n if(notificationTest)notificationTest.onclick=async()=>{\n  notificationTest.disabled=true;const previous=notificationTest.textContent;notificationTest.textContent='กำลังทดสอบทุกช่องทาง...';\n  try{const result=await api('/developer/notifications/test',{method:'POST',body:JSON.stringify({})});const summary=deliverySummary(result.notification_delivery);await Swal.fire({icon:deliveryHasFailures(result.notification_delivery)?'warning':'success',title:'ผลทดสอบการแจ้งเตือน',text:summary,confirmButtonColor:'#760d35'});}\n  catch(error){await Swal.fire({icon:'error',title:'ทดสอบการแจ้งเตือนไม่สำเร็จ',text:error.message||'เกิดข้อผิดพลาด',confirmButtonColor:'#760d35'})}\n  finally{notificationTest.disabled=false;notificationTest.textContent=previous}\n };\n const releaseForm=document.getElementById('developerReleaseForm');\n if(releaseForm)releaseForm.onsubmit=async event=>{event.preventDefault();const button=document.getElementById('publishDeveloperRelease');button.disabled=true;try{const values=Object.fromEntries(new FormData(releaseForm));const confirm=await Swal.fire({icon:'question',title:'ยืนยันการปล่อยการอัปเดต?',text:values.priority_role==='all'?'เวอร์ชัน '+values.version+' จะเปิดให้อัปเดตพร้อมกันทุกสิทธิ์':'เวอร์ชัน '+values.version+' จะเริ่มปล่อยให้กลุ่ม '+roleLabels[values.priority_role]+' ก่อน',showCancelButton:true,confirmButtonText:'ปล่อยการอัปเดต',cancelButtonText:'ยกเลิก',confirmButtonColor:'#760d35'});if(!confirm.isConfirmed)return;const published=await api('/developer/releases/publish',{method:'POST',body:JSON.stringify(values)});await Swal.fire({icon:deliveryHasFailures(published.notification_delivery)?'warning':'success',title:'ปล่อยการอัปเดตเรียบร้อยแล้ว',text:'ผลการแจ้งเตือนทุกช่องทาง\\n'+deliverySummary(published.notification_delivery),confirmButtonColor:'#760d35'});await renderDeveloperConsole()}catch(error){let publishedAlready=false;try{const latest=await api('/developer/releases'),entered=String(releaseForm.elements.namedItem('version')?.value||'').trim(),existing=(latest.items||[]).find(item=>String(item.version)===entered);if(existing&&Number(existing.active)===1){publishedAlready=true;await Swal.fire({icon:'warning',title:'บันทึกเวอร์ชันแล้ว',text:'พบเวอร์ชัน '+entered+' ในประวัติและเป็นเวอร์ชันที่เผยแพร่ล่าสุดแล้ว การส่งแจ้งเตือนกำลังดำเนินการแยกต่างหาก กรุณาตรวจสอบผลการแจ้งเตือนอีกครั้ง',confirmButtonColor:'#760d35'});await renderDeveloperConsole()}}catch(_){ }if(!publishedAlready)notify(error.message||'ไม่สามารถปล่อยการอัปเดตได้','error')}finally{if(button.isConnected)button.disabled=false}};\n const maintenanceForm=document.getElementById('developerMaintenanceForm'),noEnd=maintenanceForm?.elements.namedItem('no_end'),endInput=maintenanceForm?.elements.namedItem('end_at');\n if(noEnd&&endInput)noEnd.onchange=()=>{endInput.disabled=noEnd.checked;endInput.required=!noEnd.checked;if(noEnd.checked)endInput.value=''};\n const saveMaintenance=async enabled=>{const form=document.getElementById('developerMaintenanceForm'),noEndValue=!!form.elements.namedItem('no_end').checked,startRaw=String(form.elements.namedItem('start_at').value||''),endRaw=String(form.elements.namedItem('end_at').value||''),startAt=Date.parse(startRaw+':00+07:00'),endAt=noEndValue?null:Date.parse(endRaw+':00+07:00');if(!Number.isFinite(startAt)||(!noEndValue&&!Number.isFinite(endAt)))throw new Error('กรุณากำหนดวันและเวลาให้ครบถ้วน');return await api('/developer/maintenance',{method:'POST',body:JSON.stringify({enabled:enabled,no_end:noEndValue,start_at:startAt,end_at:endAt})})};\n const maintenanceSave=document.getElementById('saveDeveloperMaintenance');\n if(maintenanceSave)maintenanceSave.onclick=async event=>{event.preventDefault();maintenanceSave.disabled=true;try{const result=await saveMaintenance(!!maintenanceForm.elements.namedItem('enabled').checked);if(result.notification_delivery)await Swal.fire({icon:deliveryHasFailures(result.notification_delivery)?'warning':'success',title:'บันทึกการปิดปรับปรุงเรียบร้อยแล้ว',text:'ผลการแจ้งเตือนทุกช่องทาง\\n'+deliverySummary(result.notification_delivery),confirmButtonColor:'#760d35'});else notify('บันทึกการปิดปรับปรุงเรียบร้อยแล้ว');await renderDeveloperConsole()}catch(error){notify(error.message||'ไม่สามารถบันทึกได้','error')}finally{maintenanceSave.disabled=false}};\n const toggle=document.getElementById('toggleDeveloperMaintenance');\n if(toggle)toggle.onclick=async()=>{toggle.disabled=true;try{const result=await saveMaintenance(!m.enabled);if(result.notification_delivery)await Swal.fire({icon:deliveryHasFailures(result.notification_delivery)?'warning':'success',title:m.enabled?'ปิดใช้งานการปิดปรับปรุงแล้ว':'เปิดใช้งานการปิดปรับปรุงแล้ว',text:'ผลการแจ้งเตือนทุกช่องทาง\\n'+deliverySummary(result.notification_delivery),confirmButtonColor:'#760d35'});else notify(m.enabled?'ปิดใช้งานการปิดปรับปรุงแล้ว':'เปิดใช้งานการปิดปรับปรุงแล้ว');await renderDeveloperConsole()}catch(error){notify(error.message||'ไม่สามารถเปลี่ยนสถานะได้','error')}finally{toggle.disabled=false}};\n const imageForm=document.getElementById('developerMaintenanceImageForm');\n if(imageForm)imageForm.onsubmit=async event=>{event.preventDefault();const button=imageForm.querySelector('button');button.disabled=true;try{const response=await fetch('/api/developer/maintenance/image',{method:'POST',credentials:'include',body:new FormData(imageForm)});const result=await response.json().catch(()=>({}));if(!response.ok)throw new Error(result.message||'ไม่สามารถอัปโหลดภาพได้');notify('บันทึกภาพปิดปรับปรุงเรียบร้อยแล้ว');await renderDeveloperConsole()}catch(error){notify(error.message||'ไม่สามารถอัปโหลดภาพได้','error')}finally{button.disabled=false}};\n}\n"+'\nasync function renderSettings(){');
const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store'}});
const roleLabels={super_admin:'ผู้ดูแลระบบสูงสุด',president:'ประธานสาขา',vice_president:'รองประธานสาขา',treasurer:'เหรัญญิก',finance_officer:'เจ้าหน้าที่การเงิน',auditor:'ผู้ตรวจสอบ',member:'สมาชิกทั่วไป'};

const PWA_ICON_SVG="<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><rect width=\"512\" height=\"512\" rx=\"112\" fill=\"#760d35\"/><circle cx=\"256\" cy=\"256\" r=\"178\" fill=\"none\" stroke=\"#fff\" stroke-width=\"14\" opacity=\".24\"/><path d=\"M143 145h138c55 0 88 29 88 76 0 29-15 51-41 63 34 9 53 33 53 68 0 53-39 84-101 84H143V145zm80 65v51h53c20 0 31-9 31-26 0-16-11-25-31-25h-53zm0 113v53h64c22 0 34-9 34-27 0-17-12-26-34-26h-64z\" fill=\"#fff\"/><path d=\"M115 112h282\" stroke=\"#e7b6c8\" stroke-width=\"12\" stroke-linecap=\"round\" opacity=\".7\"/></svg>";
const PWA_NOTIFICATION_BADGE_BASE64="iVBORw0KGgoAAAANSUhEUgAAAGAAAABgAQMAAADYVuV7AAAABlBMVEUAAAD///+l2Z/dAAAAAXRSTlMAQObYZgAAANJJREFUeNrFk7ERgzAMRb9sCkpGYBRGYzRGyAiMQJGCwvin4MAfgnJcLndx9/jylywJ4LfHSJITABgsr98AhC1gkDBOGrZUEhb0zsEAvUKn0Coc7jSuUrvKTdiqXsx6VQaF0TWYPlgnR2mOYXOBVpVuNTcyIZIjUAFA5FpQMRhOefaRMIiSNWlSmN0xRrh5Wnc+9VV737sTXMXKSJp9LRMQyRKWgf7agF/sgblKUKgU6kOvAbuVlK6S7y3SrDApnJei1GaiLGr9VHjIeyh/MAP+dV48YkDbgaEhIwAAAABJRU5ErkJggg==";
const PWA_NOTIFICATION_BADGE_PNG=Uint8Array.from(atob(PWA_NOTIFICATION_BADGE_BASE64),char=>char.charCodeAt(0));
const PWA_SERVICE_WORKER="self.addEventListener('install',function(event){self.skipWaiting()});\nself.addEventListener('activate',function(event){event.waitUntil(self.clients.claim())});\nself.addEventListener('push',function(event){\n let data={};try{data=event.data?event.data.json():{}}catch(_){data={body:event.data?event.data.text():''}}\n const title=String(data.title||'SSFinance | ระบบสาขาสังคม');\n const options={body:String(data.body||'มีประกาศใหม่จากระบบ SSFinance'),icon:'/pwa-icon-192.png?v=307',badge:'/pwa-notification-badge.png?v=307',image:data.image||undefined,tag:String(data.tag||'ssfinance-notice'),renotify:false,data:{url:String(data.url||'/')},timestamp:Date.now()};\n event.waitUntil(self.registration.showNotification(title,options));\n});\nself.addEventListener('notificationclick',function(event){\n event.notification.close();\n const target=String(event.notification.data&&event.notification.data.url||'/');\n event.waitUntil((async function(){\n  let url;try{url=new URL(target,self.location.origin)}catch(_){url=new URL('/',self.location.origin)}\n  if(url.origin===self.location.origin){\n   const menu=url.searchParams.get('ss_open_menu')||url.searchParams.get('view');\n   if(['dashboard','projects','contributions','reimbursements'].includes(menu)){\n    url.pathname='/';url.searchParams.delete('view');url.searchParams.set('ss_open_menu',menu);\n   }\n  }\n  if(url.origin!==self.location.origin)return self.clients.openWindow(url.href);\n  const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});\n  const existing=windows.find(function(client){try{return new URL(client.url).origin===self.location.origin}catch(_){return false}});\n  if(existing){\n   try{\n    const navigated=await existing.navigate(url.href);\n    const focused=navigated||existing;\n    await focused.focus();\n    return;\n   }catch(error){console.warn('SSFinance notification navigation fallback',error)}\n  }\n  return self.clients.openWindow(url.href);\n })());\n});";
const DEVELOPER_USERNAME='Ponlabatssk5428';
const DEVELOPER_ROLES=['super_admin','president','vice_president','treasurer','finance_officer','auditor','member'];
async function maintenanceConfig(env){const row=await env.DB.prepare('SELECT enabled,start_at,end_at,no_end,image_key,image_type,updated_at,end_notified_at,start_notified_at FROM system_maintenance WHERE id=1').first();return row||{enabled:0,start_at:null,end_at:null,no_end:0,image_key:null,image_type:null,end_notified_at:null,start_notified_at:null}}
async function processMaintenanceEnd(env,ctx){
 const config=await maintenanceConfig(env),now=Date.now();
 if(Number(config?.enabled)!==1||Number(config?.no_end)===1||!Number(config?.end_at)||Number(config.end_at)>now||config.end_notified_at)return {processed:false};
 const updated=await env.DB.prepare("UPDATE system_maintenance SET enabled=0,end_notified_at=CURRENT_TIMESTAMP,updated_at=CURRENT_TIMESTAMP WHERE id=1 AND enabled=1 AND no_end=0 AND end_at IS NOT NULL AND end_at<=? AND end_notified_at IS NULL").bind(now).run();
 if(Number(updated.meta?.changes||0)!==1)return {processed:false};
 const title='ระบบกลับมาเปิดให้บริการตามปกติแล้ว',detail='การปิดปรับปรุงระบบ SSFinance สิ้นสุดลงแล้ว ขณะนี้สมาชิกสามารถกลับมาใช้งานระบบได้ตามปกติ';
 await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,details) VALUES(?,?,?,?,?)').bind(crypto.randomUUID(),null,'update','system_maintenance',JSON.stringify({enabled:0,reason:'scheduled_end',ended_at:now,discord_notification_pending:true})).run();
 const delivery=await notifyAllChannels(env,ctx,{mode:'text',discordCategory:'system',title,text:'*SSFinance | แจ้งข่าวสารสาขา*\n'+detail},{title,body:detail,url:'/',tag:'ssfinance-maintenance-restored'});
 return {processed:true,notification_delivery:delivery};
}
function maintenanceIsActive(config,now=Date.now()){return !!(config&&Number(config.enabled)===1&&Number(config.start_at||0)<=now&&(Number(config.no_end)===1||Number(config.end_at||0)>now))}
function maintenancePage(baseHtml,config){
 const dateText=value=>value?new Intl.DateTimeFormat('th-TH',{timeZone:'Asia/Bangkok',dateStyle:'long',timeStyle:'short',hourCycle:'h23'}).format(new Date(Number(value)))+' น.':'-';
 const startText=dateText(config?.start_at);
 const durationText=config?.no_end?'ระยะเวลาการเปิดใช้งาน: ไม่มีกำหนดการ':(config?.end_at?'กำหนดสิ้นสุด: '+dateText(config.end_at):'ยังไม่ได้กำหนดเวลาสิ้นสุด');
 const image=config?.image_key?'<img class="maintenance-image" src="/api/maintenance/image?v='+encodeURIComponent(String(config.updated_at||Date.now()))+'" alt="ภาพประกอบการปิดปรับปรุง">':'';
 const protect="<script>(function(){['contextmenu','copy','cut','dragstart','selectstart'].forEach(function(type){document.addEventListener(type,function(event){event.preventDefault()},true)})})();</script>";
 const monitor="<script>(function(){async function check(){try{var r=await fetch('/api/maintenance/state',{cache:'no-store'});if(r.ok){var d=await r.json();if(!d.active)window.location.replace('/')}}catch(_){}}check();setInterval(check,10000)})();</script>";
 return '<!doctype html><html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#760d35"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Sarabun:wght@300;400;500;600;700&display=swap" rel="stylesheet"><title>กำลังปิดปรับปรุงระบบ | SSFinance</title><style>'+
 '*{box-sizing:border-box}html,body{width:100%;min-height:100%;margin:0}body,body *{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}body{min-height:100vh;min-height:100svh;display:flex;align-items:center;justify-content:center;padding:24px;background:radial-gradient(ellipse at 12% 10%,#f8e7ed 0,transparent 42%),radial-gradient(ellipse at 90% 88%,#f4e1e8 0,transparent 38%),#fff9fb;color:#38242c;font-family:"Sarabun","TH Sarabun PSK",Tahoma,sans-serif;text-align:center}.maintenance-wrap{width:min(100%,820px);margin:auto;display:flex;align-items:center;justify-content:center}.maintenance-panel{width:100%;padding:clamp(26px,5vw,54px);border:1px solid #ead9c0;border-radius:28px;background:#fffdf5;box-shadow:0 18px 60px rgba(71,20,43,.10)}.maintenance-image{display:block;width:min(100%,560px);max-width:100%;height:auto;max-height:300px;object-fit:contain;margin:0 auto 22px}.maintenance-title{margin:0;color:#760d35;font-size:clamp(27px,5vw,42px);line-height:1.25;font-weight:700}.maintenance-start,.maintenance-duration,.maintenance-note{margin:12px 0 0;font-size:clamp(16px,2.7vw,22px);line-height:1.6;color:#69565d}.maintenance-start{white-space:nowrap;font-size:clamp(10px,3.2vw,16px);letter-spacing:-.3px}.maintenance-start strong{color:#44333a}.maintenance-duration{margin-top:4px;font-weight:600;color:#7b4b00}.maintenance-note{margin-top:18px;color:#89757d}.maintenance-image{-webkit-touch-callout:none;-webkit-user-drag:none;user-drag:none;pointer-events:none}@media(max-width:520px){body{padding:16px}.maintenance-panel{padding:24px 18px;border-radius:22px}.maintenance-image{width:min(90vw,400px);max-height:250px;margin-bottom:16px}.maintenance-start,.maintenance-duration,.maintenance-note{line-height:1.55}}@media(max-height:650px){body{padding:12px}.maintenance-panel{padding:18px}.maintenance-image{max-height:150px;margin-bottom:12px}.maintenance-note{margin-top:10px}}'+
 '</style></head><body><main class="maintenance-wrap"><section class="maintenance-panel">'+image+'<h1 class="maintenance-title">กำลังปิดปรับปรุงระบบ</h1><p class="maintenance-start">เริ่มปิดปรับปรุง: <strong>'+startText+'</strong></p><p class="maintenance-duration">'+durationText+'</p><p class="maintenance-note"><span>ขออภัยในความไม่สะดวก</span><br><span>กรุณากลับมาใช้งานอีกครั้งภายหลัง</span></p></section></main>'+protect+monitor+'</body></html>';
}
async function ensureLegacyRelease(env){
 const existing=await env.DB.prepare("SELECT version FROM developer_releases WHERE version='legacy'").first();if(existing)return;
 await env.FILES.put('app-releases/legacy/index.html',legacyHtml,{httpMetadata:{contentType:'text/html; charset=utf-8',cacheControl:'private, no-store'}});
 await env.DB.prepare("INSERT OR IGNORE INTO developer_releases(version,description,snapshot_key,created_by,active) VALUES('legacy','เวอร์ชันก่อนเพิ่มระบบนักพัฒนา','app-releases/legacy/index.html','system',0)").run();
 await env.DB.prepare("INSERT OR IGNORE INTO developer_user_versions(user_id,version) SELECT u.id,'legacy' FROM users u WHERE NOT EXISTS(SELECT 1 FROM developer_accounts d WHERE d.user_id=u.id)").run();
}
async function userReleaseHtml(env,user){
 await ensureLegacyRelease(env);let assignment=await env.DB.prepare('SELECT version FROM developer_user_versions WHERE user_id=?').bind(user.id).first();
 if(!assignment){const active=await env.DB.prepare('SELECT version FROM developer_releases WHERE active=1 ORDER BY created_at DESC LIMIT 1').first();const version=active?.version||'legacy';await env.DB.prepare('INSERT OR IGNORE INTO developer_user_versions(user_id,version) VALUES(?,?)').bind(user.id,version).run();assignment={version}}
 const release=await env.DB.prepare('SELECT snapshot_key FROM developer_releases WHERE version=?').bind(assignment.version).first();
 if(release?.snapshot_key){const object=await env.FILES.get(release.snapshot_key);if(object)return await object.text()}
 const fallback=await env.FILES.get('app-releases/legacy/index.html');return fallback?await fallback.text():legacyHtml;
}
function withLoginCompatibility(baseHtml){
 const passkeyMarkup='<button type="button" class="primary" id="passkeyLoginButton" style="max-width:100%;margin:2px 0 12px;background:#fff;color:var(--wine);border:1px solid var(--wine);box-shadow:none"><i class="fa-solid fa-fingerprint"></i> เข้าสู่ระบบด้วยพาสคีย์</button>';
 let normalized=String(baseHtml||'').replace('<div id="googleLoginButton"',passkeyMarkup+'<div id="googleLoginButton"');
 normalized=normalized.replace(/<form\b(?=[^>]*\bid=(["'])login\1)[^>]*>/i,openTag=>{
  const tag=openTag.replace(/\s+onsubmit=(["']).*?\1/i,'').replace(/\s+data-inline-login(?:=(["']).*?\1)?/i,'');
  const fallbackHandler="event.preventDefault();if(typeof window.__ssFinanceLoginCompatSubmit==='function'){return window.__ssFinanceLoginCompatSubmit(event);}var box=document.getElementById('loginError');if(box){box.textContent='ระบบเข้าสู่ระบบยังโหลดไม่ครบ กรุณารีเฟรชหน้าเว็บแล้วลองอีกครั้ง';box.style.display='block';}return false;";
  return tag.replace(/>$/,' data-inline-login="1" onsubmit="'+fallbackHandler+'">');
 });
 const script=String.raw`<script>
(function(){
 if(window.__ssFinanceLoginCompatBound)return;
 window.__ssFinanceLoginCompatBound=true;
 function showLoginError(message){
  const box=document.getElementById('loginError');
  if(box){box.textContent=String(message||'ไม่สามารถเข้าสู่ระบบได้');box.style.display='block';}
  else if(window.Swal)window.Swal.fire({icon:'error',title:'ไม่สามารถเข้าสู่ระบบได้',text:String(message||'กรุณาลองอีกครั้ง'),confirmButtonColor:'#760d35'});
  else window.alert(String(message||'ไม่สามารถเข้าสู่ระบบได้'));
 }
 window.__ssFinanceLoginCompatSubmit=function(event){
  if(event){event.preventDefault();event.stopPropagation();event.stopImmediatePropagation();}
  const form=document.getElementById('login');
  if(!form)return false;
  if(form.dataset.ssLoginBusy==='1')return false;
  form.dataset.ssLoginBusy='1';
  const submit=form.querySelector('button[type="submit"],input[type="submit"]');
  const remember=form.elements.namedItem('remember');
  const username=String(form.elements.namedItem('username')?.value||'').trim();
  const password=String(form.elements.namedItem('password')?.value||'');
  const originalLabel=submit?.innerHTML||'เข้าสู่ระบบ';
  let completed=false;
  if(submit){submit.disabled=true;submit.textContent='กำลังตรวจสอบข้อมูล...';}
  const errorBox=document.getElementById('loginError');
  if(errorBox){errorBox.textContent='';errorBox.style.display='none';}
  (async function(){
   try{
    if(!username||!password)throw new Error('กรุณากรอกชื่อผู้ใช้และรหัสผ่าน');
    const rememberLogin=!!remember?.checked;
    if(rememberLogin){
     const consent=window.Swal?await window.Swal.fire({icon:'warning',title:'คำเตือนด้านความปลอดภัย',text:'หากท่านไม่ได้ใช้งานระบบเป็นเวลานาน หรือใช้อุปกรณ์สาธารณะ กรุณาออกจากระบบทุกครั้งเพื่อความปลอดภัย การจดจำการเข้าสู่ระบบจะคงสถานะไว้ 7 วัน',showCancelButton:true,confirmButtonText:'รับทราบและดำเนินการต่อ',cancelButtonText:'ยกเลิก',confirmButtonColor:'#760d35'}):{isConfirmed:window.confirm('การจดจำการเข้าสู่ระบบจะคงสถานะไว้ 7 วัน โปรดออกจากระบบเมื่อใช้อุปกรณ์สาธารณะ')};
     if(!consent.isConfirmed){if(remember)remember.checked=false;return;}
    }
    const response=await fetch('/api/login',{method:'POST',credentials:'include',cache:'no-store',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({username:username,password:password,remember:rememberLogin})});
    const result=await response.json().catch(function(){return {}});
    if(!response.ok)throw new Error(result.message||'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง');
    if(result.requires_2fa){
     if(!window.Swal)throw new Error('บัญชีนี้เปิดใช้การยืนยันตัวตนสองขั้นตอน กรุณาเปิด JavaScript แล้วลองใหม่อีกครั้ง');
     const otp=await window.Swal.fire({icon:'info',title:'ยืนยันตัวตนสองขั้นตอน',text:'กรอกรหัส 6 หลักจากแอป Duo Mobile หรือ Google Authenticator',input:'text',inputPlaceholder:'รหัสยืนยัน 6 หลัก',inputAttributes:{inputmode:'numeric',maxlength:6,autocomplete:'one-time-code',autocapitalize:'off'},showCancelButton:true,confirmButtonText:'ยืนยันตัวตน',cancelButtonText:'ยกเลิก',confirmButtonColor:'#760d35',inputValidator:function(value){return /^[0-9]{6}$/.test(String(value||''))?undefined:'กรุณากรอกรหัสให้ครบ 6 หลัก'}});
     if(!otp.isConfirmed)return;
     const verifyResponse=await fetch('/api/login/2fa',{method:'POST',credentials:'include',cache:'no-store',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({challenge_token:result.challenge_token,code:otp.value})});
     const verifyResult=await verifyResponse.json().catch(function(){return {}});
     if(!verifyResponse.ok)throw new Error(verifyResult.message||'ไม่สามารถยืนยันตัวตนสองขั้นตอนได้');
    }
    const meResponse=await fetch('/api/me',{method:'GET',credentials:'include',cache:'no-store',headers:{'Accept':'application/json'}});
    const me=await meResponse.json().catch(function(){return {}});
    if(!meResponse.ok||!me.user)throw new Error('ตรวจสอบรหัสผ่านแล้ว แต่เบราว์เซอร์ไม่ได้รับ Session กรุณาอนุญาตคุกกี้ของเว็บไซต์นี้ แล้วลองเข้าสู่ระบบอีกครั้ง');
    const resumeParams=new URLSearchParams(location.search);
    resumeParams.delete('discord_2fa');
    resumeParams.set('login','success');
    resumeParams.set('_ss_login_refresh',String(Date.now()));
    window.location.replace('/?'+resumeParams.toString());
    completed=true;
   }catch(error){
    const message=String(error&&error.message||'เกิดข้อผิดพลาด ไม่สามารถเข้าสู่ระบบได้');
    showLoginError(message);
    if(typeof window.Swal!=='undefined'&&window.Swal&&errorBox)window.Swal.fire({icon:'error',title:'ไม่สามารถเข้าสู่ระบบได้',text:message,confirmButtonColor:'#760d35'});
   }finally{
    form.dataset.ssLoginBusy='0';
    if(submit&&submit.isConnected&&!completed){submit.disabled=false;submit.innerHTML=originalLabel;}
   }
  })();
  return false;
 };
 const loginForm=document.getElementById('login');
 if(loginForm){
  loginForm.removeAttribute('action');
  loginForm.removeAttribute('method');
  loginForm.setAttribute('data-inline-login','1');
  loginForm.addEventListener('submit',window.__ssFinanceLoginCompatSubmit,true);
 }
})();
</script>`;
 const passkeyLoginScript=String.raw`<script>(function(){
 const showError=(box,message)=>{if(box){box.textContent=message;box.style.display='block'}else if(window.Swal)Swal.fire({icon:'error',title:'เข้าสู่ระบบด้วย Passkey ไม่สำเร็จ',text:message,confirmButtonColor:'#760d35'})};
 document.addEventListener('click',async event=>{
  const button=event.target.closest('#passkeyLoginButton');if(!button)return;
  const errorBox=document.getElementById('loginError'),form=document.getElementById('login');
 const decode=value=>{const text=String(value||'').replace(/-/g,'+').replace(/_/g,'/'),raw=atob(text+'='.repeat((4-text.length%4)%4)),bytes=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);return bytes};
 const encode=value=>{const bytes=new Uint8Array(value);let raw='';for(let i=0;i<bytes.length;i++)raw+=String.fromCharCode(bytes[i]);return btoa(raw).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
 
  if(!window.PublicKeyCredential||!navigator.credentials?.get){showError('เบราว์เซอร์หรืออุปกรณ์นี้ยังไม่รองรับ Passkey กรุณาใช้เบราว์เซอร์รุ่นใหม่');return}
  button.disabled=true;const original=button.innerHTML;button.innerHTML='<i class="fa-solid fa-spinner fa-spin"></i> กำลังตรวจสอบ Passkey...';
  if(errorBox){errorBox.textContent='';errorBox.style.display='none'}
  try{
   const optionsResponse=await fetch('/api/passkeys/auth/options',{method:'POST',credentials:'same-origin',cache:'no-store',headers:{'Content-Type':'application/json','Accept':'application/json'},body:'{}'});
   const options=await optionsResponse.json().catch(()=>({}));
   if(!optionsResponse.ok)throw new Error(options.message||'ไม่สามารถเริ่มเข้าสู่ระบบด้วย Passkey ได้');
   const credential=await navigator.credentials.get({publicKey:{challenge:decode(options.challenge),rpId:options.rpId,timeout:options.timeout||60000,userVerification:options.userVerification||'required'}});
   if(!credential)throw new Error('ไม่พบ Passkey หรือการยืนยันถูกยกเลิก');
   const response=credential.response;
   const verify=await fetch('/api/passkeys/auth/verify',{method:'POST',credentials:'same-origin',cache:'no-store',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({challenge:options.challenge,id:credential.id,rawId:encode(credential.rawId),remember:!!form?.elements.namedItem('remember')?.checked,response:{clientDataJSON:encode(response.clientDataJSON),authenticatorData:encode(response.authenticatorData),signature:encode(response.signature),userHandle:response.userHandle?encode(response.userHandle):null}})});
   const result=await verify.json().catch(()=>({}));
   if(!verify.ok)throw new Error(result.message||'ไม่สามารถยืนยัน Passkey ได้');
   const passkeyReturn=new URLSearchParams(location.search);passkeyReturn.set('login','success');passkeyReturn.set('_ss_login_refresh',String(Date.now()));window.location.replace('/?'+passkeyReturn.toString());
  }catch(error){
   const message=error?.name==='NotAllowedError'?'ยกเลิกหรือหมดเวลาการเข้าสู่ระบบด้วย Passkey แล้ว กรุณาลองอีกครั้ง':(error.message||'ไม่สามารถเข้าสู่ระบบด้วย Passkey ได้');
   showError(errorBox,message);
  }finally{button.disabled=false;button.innerHTML=original}
 },true);
})();</script>`;
 const headTags='<script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"></script><link rel="manifest" href="/manifest.webmanifest"><meta name="theme-color" content="#760d35"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="default"><meta name="apple-mobile-web-app-title" content="SSFinance"><link rel="apple-touch-icon" sizes="192x192" href="/pwa-icon-192.png">';
 const withHead=normalized.includes('</head>')?normalized.replace('</head>',headTags+'</head>'):normalized;
 const close=withHead.toLowerCase().lastIndexOf('</body>');
 const passkeyManagerCompatScript="<script>(function(){\n if(typeof window.renderPasskeySettings==='function')return;\n window.renderPasskeySettings=async function(){\n  const data=await api('/security/passkeys'),items=data.items||[];\n  const fmt=function(value){if(!value)return 'ยังไม่เคยใช้งาน';const date=new Date(String(value).replace(' ','T')+'Z');return Number.isNaN(date.getTime())?String(value):date.toLocaleString('th-TH',{timeZone:'Asia/Bangkok',dateStyle:'medium',timeStyle:'short'})};\n  const rows=items.map(function(item){return '<div class=\"status\" style=\"display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-top:12px\"><div><b>'+esc(item.device_name||'Passkey')+'</b><small class=\"muted\" style=\"display:block\">เพิ่มเมื่อ '+esc(fmt(item.created_at))+'</small><small class=\"muted\" style=\"display:block\">ใช้งานครั้งล่าสุด: '+esc(fmt(item.last_used_at))+'</small></div><button type=\"button\" class=\"action\" data-ss-passkey-delete=\"'+esc(item.id)+'\" style=\"color:#b42318\">ลบ</button></div>'}).join('');\n  page('จัดการ Passkey','เพิ่มและลบ Passkey สำหรับเข้าสู่ระบบด้วยลายนิ้วมือ ใบหน้า หรือ PIN ของอุปกรณ์','<section class=\"card\"><div style=\"display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap\"><h3>พาสคีย์ที่เพิ่มไว้</h3><button type=\"button\" class=\"primary\" id=\"ssAddPasskeyButton\" style=\"max-width:180px\"><i class=\"fa-solid fa-plus\"></i> Passkey</button></div><p class=\"muted\">ใช้ Passkey เพื่อเข้าสู่ระบบโดยไม่ต้องกรอกชื่อผู้ใช้และรหัสผ่าน ข้อมูลกุญแจส่วนตัวจะอยู่ในอุปกรณ์ของท่าน</p>'+(items.length?rows:'<div class=\"notice\">ยังไม่มี Passkey ที่เพิ่มไว้ กด + Passkey เพื่อเริ่มต้น</div>')+'</section>');\n  const add=document.getElementById('ssAddPasskeyButton');\n  if(add)add.onclick=async function(){\n   if(!window.PublicKeyCredential||!navigator.credentials||!navigator.credentials.create){notify('เบราว์เซอร์นี้ยังไม่รองรับ Passkey','error');return}\n   const naming=await Swal.fire({title:'เพิ่ม Passkey',text:'ตั้งชื่ออุปกรณ์นี้',input:'text',inputValue:'อุปกรณ์ของฉัน',inputAttributes:{maxlength:50},showCancelButton:true,confirmButtonText:'ดำเนินการต่อ',cancelButtonText:'ยกเลิก',confirmButtonColor:'#760d35'});\n   if(!naming.isConfirmed||!String(naming.value||'').trim())return;\n   add.disabled=true;\n   try{\n    const options=await api('/security/passkeys/register/options',{method:'POST',body:JSON.stringify({})});\n    const decode=function(value){const text=String(value||'').replace(/-/g,'+').replace(/_/g,'/'),raw=atob(text+'='.repeat((4-text.length%4)%4)),out=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)out[i]=raw.charCodeAt(i);return out};\n    const encode=function(value){const bytes=new Uint8Array(value);let raw='';for(let i=0;i<bytes.length;i++)raw+=String.fromCharCode(bytes[i]);return btoa(raw).replace(/\\+/g,'-').replace(/\\//g,'_').replace(/=+$/,'')};\n    const publicKey={...options,challenge:decode(options.challenge),user:{...options.user,id:decode(options.user.id)},excludeCredentials:(options.excludeCredentials||[]).map(function(item){return {...item,id:decode(item.id)}})};\n    const credential=await navigator.credentials.create({publicKey:publicKey});if(!credential)throw new Error('ยกเลิกการเพิ่ม Passkey');\n    const response=credential.response,transports=typeof response.getTransports==='function'?response.getTransports():[];\n    await api('/security/passkeys/register/verify',{method:'POST',body:JSON.stringify({challenge:options.challenge,id:credential.id,rawId:encode(credential.rawId),deviceName:String(naming.value).trim(),response:{clientDataJSON:encode(response.clientDataJSON),attestationObject:encode(response.attestationObject),transports:transports}})});\n    notify('เพิ่ม Passkey เรียบร้อยแล้ว');await window.renderPasskeySettings();\n   }catch(error){notify(error&&error.name==='NotAllowedError'?'ยกเลิกหรือหมดเวลาการเพิ่ม Passkey แล้ว':(error.message||'ไม่สามารถเพิ่ม Passkey ได้'),'error')}\n   finally{if(add.isConnected)add.disabled=false}\n  };\n  document.querySelectorAll('[data-ss-passkey-delete]').forEach(function(button){button.onclick=async function(){\n   const ok=await Swal.fire({icon:'warning',title:'ลบ Passkey นี้?',text:'Passkey ที่ลบจะใช้เข้าสู่ระบบไม่ได้อีก',showCancelButton:true,confirmButtonText:'ลบ Passkey',cancelButtonText:'ยกเลิก',confirmButtonColor:'#b42318'}).then(function(result){return result.isConfirmed});\n   if(!ok)return;button.disabled=true;\n   try{await api('/security/passkeys/'+encodeURIComponent(button.dataset.ssPasskeyDelete),{method:'DELETE'});notify('ลบ Passkey เรียบร้อยแล้ว');await window.renderPasskeySettings()}\n   catch(error){notify(error.message||'ไม่สามารถลบ Passkey ได้','error');if(button.isConnected)button.disabled=false}\n  }});\n };\n function appendPasskeyButton(submenu){\n  if(!submenu||submenu.querySelector('[data-ss-passkey-menu], [data-view=\"security-passkeys\"]'))return;\n  const button=document.createElement('button');button.type='button';button.dataset.ssPasskeyMenu='1';\n  button.innerHTML='<i class=\"fa-solid fa-fingerprint\"></i>จัดการ Passkey';\n  const existing=submenu.querySelector('button');if(existing)button.className=existing.className;\n  submenu.appendChild(button);\n }\n function mountPasskeyMenu(){\n  let submenu=document.getElementById('securitySubmenu');\n  if(submenu){appendPasskeyButton(submenu);return}\n  const nav=document.querySelector('#sidebar nav')||document.querySelector('#sidebar');\n  if(!nav)return;\n  let toggle=document.getElementById('ssPasskeySecurityToggle');\n  if(!toggle){\n   toggle=document.getElementById('securityNavToggle');\n   if(!toggle){\n    toggle=document.createElement('button');toggle.type='button';toggle.id='ssPasskeySecurityToggle';toggle.className='nav-submenu-toggle';toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-controls','securitySubmenu');\n    toggle.innerHTML='<i class=\"fa-solid fa-shield-halved\"></i><span>ความปลอดภัย</span><i class=\"fa-solid fa-chevron-down nav-chevron\"></i>';\n    const logout=nav.querySelector('#logout');nav.insertBefore(toggle,logout||null);\n   }\n   submenu=document.createElement('div');submenu.id='securitySubmenu';submenu.className='nav-submenu';submenu.hidden=true;\n   toggle.insertAdjacentElement('afterend',submenu);\n   toggle.setAttribute('aria-controls','securitySubmenu');\n   toggle.addEventListener('click',function(){const opening=submenu.hidden;submenu.hidden=!opening;submenu.style.display=opening?'grid':'none';toggle.setAttribute('aria-expanded',String(opening));toggle.classList.toggle('expanded',opening)});\n  }\n  appendPasskeyButton(submenu);\n }\n document.addEventListener('click',function(event){\n  const menu=event.target.closest('[data-ss-passkey-menu]');\n  if(menu){event.preventDefault();event.stopPropagation();if(typeof window.closeSidebar==='function')window.closeSidebar();const heading=document.querySelector('.topbar h1');if(heading)heading.innerHTML='<i class=\"fa-solid fa-fingerprint\" style=\"color:var(--wine)\"></i> จัดการ Passkey';menu.classList.add('active');window.renderPasskeySettings().catch(function(error){notify(error.message||'ไม่สามารถเปิดหน้าจัดการ Passkey ได้','error')});return}\n });\n mountPasskeyMenu();\n if(typeof MutationObserver!=='undefined'&&document.documentElement){const observer=new MutationObserver(mountPasskeyMenu);observer.observe(document.documentElement,{childList:true,subtree:true})}\n})();</script>";
 return close>=0?withHead.slice(0,close)+script+passkeyLoginScript+passkeyManagerCompatScript+"<script>(function(){\n if(window.__ssFinancePwaBound)return;window.__ssFinancePwaBound=true;\n var deferredInstall=null;\n window.addEventListener('beforeinstallprompt',function(event){event.preventDefault();deferredInstall=event;window.__ssFinanceInstallPrompt=event});\n window.addEventListener('appinstalled',function(){deferredInstall=null;window.__ssFinanceInstallPrompt=null});\n function isIOS(){return /iphone|ipad|ipod/i.test(navigator.userAgent)&&!window.MSStream}\n function isInstalled(){return window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true}\n function iosHelpHtml(){return '<div style=\"text-align:left;line-height:1.7\"><p>บน iPhone / iPad กรุณาติดตั้งผ่าน Safari ตามขั้นตอนนี้</p><ol style=\"padding-left:22px\"><li>เปิดเว็บไซต์นี้ด้วย <b>Safari</b></li><li>แตะปุ่ม <b>แชร์</b> ที่แถบด้านล่าง</li><li>เลือก <b>เพิ่มไปยังหน้าจอโฮม (Add to Home Screen)</b></li><li>แตะ <b>เพิ่ม (Add)</b></li><li>เปิดแอป SSFinance จากไอคอนบนหน้าจอ แล้วไปที่เมนูติดตั้งเพื่อเปิด Web Push</li></ol></div>'}\n async function registerWorker(){if(!('serviceWorker' in navigator))throw new Error('เบราว์เซอร์นี้ยังไม่รองรับ Service Worker');return navigator.serviceWorker.register('/sw.js',{scope:'/'})}\n window.ssFinanceRegisterWorker=registerWorker;\n window.ssFinanceInstallApp=async function(){\n  if(isInstalled()){if(window.Swal)await Swal.fire({icon:'success',title:'ติดตั้งแอปแล้ว',text:'สามารถเปิด SSFinance จากหน้าจออุปกรณ์ได้เลย'});return true}\n  if(isIOS()){if(window.Swal)await Swal.fire({icon:'info',title:'วิธีติดตั้งบน iPhone / iPad',html:iosHelpHtml(),confirmButtonText:'เข้าใจแล้ว',confirmButtonColor:'#760d35'});return false}\n  if(deferredInstall){deferredInstall.prompt();var choice=await deferredInstall.userChoice;deferredInstall=null;window.__ssFinanceInstallPrompt=null;if(choice&&choice.outcome==='accepted'){return true}return false}\n  if(window.Swal)await Swal.fire({icon:'info',title:'ติดตั้ง SSFinance',text:'เปิดเมนูของเบราว์เซอร์ แล้วเลือก “ติดตั้งแอป” หรือ “เพิ่มในหน้าจอหลัก” เพื่อสร้างแอปบนอุปกรณ์นี้',confirmButtonText:'รับทราบ',confirmButtonColor:'#760d35'});\n  return false;\n };\n window.showPwaInstallSuggestion=async function(){\n  if(isInstalled())return;\n  if(typeof window.showSSFinanceIOSInstallBanner==='function')window.showSSFinanceIOSInstallBanner();\n  if(!window.Swal)return;\n  var ios=isIOS();\n  var result=await Swal.fire({icon:'info',title:'ติดตั้งแอป SSFinance',html:ios?iosHelpHtml():'ติดตั้ง SSFinance ลงบนอุปกรณ์ เพื่อเปิดใช้งานได้สะดวกเหมือนแอปทั่วไป และรับการแจ้งเตือนเมื่อเปิดใช้งาน Web Push',showCancelButton:true,confirmButtonText:ios?'วิธีติดตั้ง':'ติดตั้งแอป',cancelButtonText:'ภายหลัง',confirmButtonColor:'#760d35',cancelButtonColor:'#8b7d83'});\n  if(result.isConfirmed&&!ios)await window.ssFinanceInstallApp();\n };\n function decodeKey(value){var text=String(value||'').replace(/-/g,'+').replace(/_/g,'/'),pad='='.repeat((4-text.length%4)%4),raw=atob(text+pad),out=new Uint8Array(raw.length);for(var i=0;i<raw.length;i++)out[i]=raw.charCodeAt(i);return out}\n window.enableSSFinanceWebPush=async function(){\n  var isAppleMobile=/iphone|ipad|ipod/i.test(navigator.userAgent)&&!window.MSStream;\n  var installedMode=!!(window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;\n  if(isAppleMobile&&!installedMode)throw new Error('บน iPhone / iPad กรุณาเพิ่ม SSFinance ไปยังหน้าจอโฮมจาก Safari ก่อน แล้วเปิดแอปจากไอคอนเพื่อเปิดรับการแจ้งเตือน');\n  if(!('Notification' in window)||!('PushManager' in window))throw new Error('เบราว์เซอร์นี้ยังไม่รองรับ Web Push กรุณาติดตั้ง SSFinance ลงหน้าจอหลักก่อน');\n  var permission=Notification.permission;\n  if(permission!=='granted')permission=await Notification.requestPermission();\n  if(permission!=='granted')throw new Error('ยังไม่ได้อนุญาตการแจ้งเตือน กรุณาเปิดสิทธิ์การแจ้งเตือนในการตั้งค่าเบราว์เซอร์');\n  var registration=await registerWorker();\n  var keyResponse=await fetch('/api/push/public-key',{credentials:'include',cache:'no-store'}),keyData=await keyResponse.json().catch(function(){return {}});\n  if(!keyResponse.ok||!keyData.publicKey)throw new Error(keyData.message||'ไม่สามารถเตรียมกุญแจ Web Push ได้');\n  var subscription=await registration.pushManager.getSubscription();\n  if(!subscription)subscription=await registration.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:decodeKey(keyData.publicKey)});\n  var save=await fetch('/api/push/subscribe',{method:'POST',credentials:'include',headers:{'Content-Type':'application/json'},body:JSON.stringify(subscription.toJSON())}),result=await save.json().catch(function(){return {}});\n  if(!save.ok)throw new Error(result.message||'ไม่สามารถเปิดรับ Web Push ได้');\n  return result;\n };\n window.disableSSFinanceWebPush=async function(){\n  var registration=await navigator.serviceWorker.ready,subscription=await registration.pushManager.getSubscription();\n  if(subscription){await fetch('/api/push/unsubscribe',{method:'POST',credentials:'include',headers:{'Content-Type':'application/json'},body:JSON.stringify({endpoint:subscription.endpoint})});await subscription.unsubscribe()}\n  return true;\n };\n \n function showIOSInstallBanner(){\n  if(!isIOS()||isInstalled()||!document.body||document.getElementById('ssFinanceIOSInstallBanner'))return;\n  try{if(localStorage.getItem('ssfinance-ios-banner-dismissed')==='1')return}catch(_){}\n  var banner=document.createElement('div');\n  banner.id='ssFinanceIOSInstallBanner';\n  banner.setAttribute('role','region');\n  banner.setAttribute('aria-label','วิธีติดตั้งแอป SSFinance บน iOS');\n  banner.style.cssText='position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom, 0px));z-index:99999;display:flex;align-items:center;gap:10px;padding:12px 13px;border:1px solid #e5c8d3;border-radius:16px;background:#fff;box-shadow:0 8px 30px rgba(66,17,39,.22);font-family:Sarabun,Tahoma,sans-serif;color:#38242c';\n  banner.innerHTML='<span style=\"width:38px;height:38px;flex:0 0 38px;border-radius:11px;background:#f7e9ed;color:#760d35;display:grid;place-items:center\"><i class=\"fa-solid fa-mobile-screen-button\"></i></span><span style=\"flex:1;min-width:0;text-align:left\"><b style=\"display:block;color:#760d35;font-size:15px\">ติดตั้งแอป SSFinance</b><small style=\"display:block;font-size:12px;line-height:1.35;color:#6f6268\">แตะแชร์ แล้วเลือก “เพิ่มไปยังหน้าจอโฮม”</small></span><button type=\"button\" id=\"ssFinanceIOSInstallHelp\" style=\"border:0;border-radius:10px;padding:9px 11px;background:#760d35;color:#fff;font-weight:700;white-space:nowrap\">วิธีติดตั้ง</button><button type=\"button\" id=\"ssFinanceIOSInstallClose\" aria-label=\"ปิดแถบติดตั้ง\" style=\"border:0;background:transparent;color:#82777c;font-size:20px;padding:2px 5px\">×</button>';\n  document.body.appendChild(banner);\n  var help=document.getElementById('ssFinanceIOSInstallHelp'),close=document.getElementById('ssFinanceIOSInstallClose');\n  if(help)help.addEventListener('click',function(){if(window.Swal)Swal.fire({icon:'info',title:'วิธีติดตั้ง SSFinance บน iPhone / iPad',html:iosHelpHtml(),confirmButtonText:'เข้าใจแล้ว',confirmButtonColor:'#760d35'});else window.alert('เปิด Safari แตะ แชร์ แล้วเลือก เพิ่มไปยังหน้าจอโฮม')});\n  if(close)close.addEventListener('click',function(){banner.remove();try{localStorage.setItem('ssfinance-ios-banner-dismissed','1')}catch(_){}});\n }\n window.showSSFinanceIOSInstallBanner=showIOSInstallBanner;\n if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',showIOSInstallBanner,{once:true});else setTimeout(showIOSInstallBanner,300);\n\n if('serviceWorker' in navigator)registerWorker().catch(function(error){console.warn('SSFinance PWA service worker unavailable',error)});\n})();</script>"+withHead.slice(close):withHead+script+"<script>(function(){\n if(window.__ssFinancePwaBound)return;window.__ssFinancePwaBound=true;\n var deferredInstall=null;\n window.addEventListener('beforeinstallprompt',function(event){event.preventDefault();deferredInstall=event;window.__ssFinanceInstallPrompt=event});\n window.addEventListener('appinstalled',function(){deferredInstall=null;window.__ssFinanceInstallPrompt=null});\n function isIOS(){return /iphone|ipad|ipod/i.test(navigator.userAgent)&&!window.MSStream}\n function isInstalled(){return window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true}\n function iosHelpHtml(){return '<div style=\"text-align:left;line-height:1.7\"><p>บน iPhone / iPad กรุณาติดตั้งผ่าน Safari ตามขั้นตอนนี้</p><ol style=\"padding-left:22px\"><li>เปิดเว็บไซต์นี้ด้วย <b>Safari</b></li><li>แตะปุ่ม <b>แชร์</b> ที่แถบด้านล่าง</li><li>เลือก <b>เพิ่มไปยังหน้าจอโฮม (Add to Home Screen)</b></li><li>แตะ <b>เพิ่ม (Add)</b></li><li>เปิดแอป SSFinance จากไอคอนบนหน้าจอ แล้วไปที่เมนูติดตั้งเพื่อเปิด Web Push</li></ol></div>'}\n async function registerWorker(){if(!('serviceWorker' in navigator))throw new Error('เบราว์เซอร์นี้ยังไม่รองรับ Service Worker');return navigator.serviceWorker.register('/sw.js',{scope:'/'})}\n window.ssFinanceRegisterWorker=registerWorker;\n window.ssFinanceInstallApp=async function(){\n  if(isInstalled()){if(window.Swal)await Swal.fire({icon:'success',title:'ติดตั้งแอปแล้ว',text:'สามารถเปิด SSFinance จากหน้าจออุปกรณ์ได้เลย'});return true}\n  if(isIOS()){if(window.Swal)await Swal.fire({icon:'info',title:'วิธีติดตั้งบน iPhone / iPad',html:iosHelpHtml(),confirmButtonText:'เข้าใจแล้ว',confirmButtonColor:'#760d35'});return false}\n  if(deferredInstall){deferredInstall.prompt();var choice=await deferredInstall.userChoice;deferredInstall=null;window.__ssFinanceInstallPrompt=null;if(choice&&choice.outcome==='accepted'){return true}return false}\n  if(window.Swal)await Swal.fire({icon:'info',title:'ติดตั้ง SSFinance',text:'เปิดเมนูของเบราว์เซอร์ แล้วเลือก “ติดตั้งแอป” หรือ “เพิ่มในหน้าจอหลัก” เพื่อสร้างแอปบนอุปกรณ์นี้',confirmButtonText:'รับทราบ',confirmButtonColor:'#760d35'});\n  return false;\n };\n window.showPwaInstallSuggestion=async function(){\n  if(isInstalled())return;\n  if(typeof window.showSSFinanceIOSInstallBanner==='function')window.showSSFinanceIOSInstallBanner();\n  if(!window.Swal)return;\n  var ios=isIOS();\n  var result=await Swal.fire({icon:'info',title:'ติดตั้งแอป SSFinance',html:ios?iosHelpHtml():'ติดตั้ง SSFinance ลงบนอุปกรณ์ เพื่อเปิดใช้งานได้สะดวกเหมือนแอปทั่วไป และรับการแจ้งเตือนเมื่อเปิดใช้งาน Web Push',showCancelButton:true,confirmButtonText:ios?'วิธีติดตั้ง':'ติดตั้งแอป',cancelButtonText:'ภายหลัง',confirmButtonColor:'#760d35',cancelButtonColor:'#8b7d83'});\n  if(result.isConfirmed&&!ios)await window.ssFinanceInstallApp();\n };\n function decodeKey(value){var text=String(value||'').replace(/-/g,'+').replace(/_/g,'/'),pad='='.repeat((4-text.length%4)%4),raw=atob(text+pad),out=new Uint8Array(raw.length);for(var i=0;i<raw.length;i++)out[i]=raw.charCodeAt(i);return out}\n window.enableSSFinanceWebPush=async function(){\n  if(!('Notification' in window)||!('PushManager' in window))throw new Error('เบราว์เซอร์นี้ยังไม่รองรับ Web Push กรุณาติดตั้ง SSFinance ลงหน้าจอหลักก่อน');\n  var permission=Notification.permission;\n  if(permission!=='granted')permission=await Notification.requestPermission();\n  if(permission!=='granted')throw new Error('ยังไม่ได้อนุญาตการแจ้งเตือน กรุณาเปิดสิทธิ์การแจ้งเตือนในการตั้งค่าเบราว์เซอร์');\n  var registration=await registerWorker();\n  var keyResponse=await fetch('/api/push/public-key',{credentials:'include',cache:'no-store'}),keyData=await keyResponse.json().catch(function(){return {}});\n  if(!keyResponse.ok||!keyData.publicKey)throw new Error(keyData.message||'ไม่สามารถเตรียมกุญแจ Web Push ได้');\n  var subscription=await registration.pushManager.getSubscription();\n  if(!subscription)subscription=await registration.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:decodeKey(keyData.publicKey)});\n  var save=await fetch('/api/push/subscribe',{method:'POST',credentials:'include',headers:{'Content-Type':'application/json'},body:JSON.stringify(subscription.toJSON())}),result=await save.json().catch(function(){return {}});\n  if(!save.ok)throw new Error(result.message||'ไม่สามารถเปิดรับ Web Push ได้');\n  return result;\n };\n window.disableSSFinanceWebPush=async function(){\n  var registration=await navigator.serviceWorker.ready,subscription=await registration.pushManager.getSubscription();\n  if(subscription){await fetch('/api/push/unsubscribe',{method:'POST',credentials:'include',headers:{'Content-Type':'application/json'},body:JSON.stringify({endpoint:subscription.endpoint})});await subscription.unsubscribe()}\n  return true;\n };\n if('serviceWorker' in navigator)registerWorker().catch(function(error){console.warn('SSFinance PWA service worker unavailable',error)});\n})();</script>";
}
function withReleasePrompt(baseHtml){
 const script=`<script>(function(){
 var busy=false;
 (function(){
  var params=new URLSearchParams(location.search),version=params.get('ss_update_loading');
  if(!version||!document.body||document.getElementById('ssFinanceFullScreenUpdate'))return;
  var overlay=document.createElement('div');overlay.id='ssFinanceFullScreenUpdate';overlay.setAttribute('role','status');overlay.setAttribute('aria-live','polite');
  overlay.style.cssText='position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:24px;background:linear-gradient(145deg,#fff8fb,#f8e8ef);color:#760d35;font-family:Sarabun,Tahoma,sans-serif;text-align:center';
  overlay.innerHTML='<div style="width:min(100%,460px);padding:38px 28px;border:1px solid #ead8e0;border-radius:26px;background:#fff;box-shadow:0 16px 50px rgba(80,15,45,.12)"><div style="width:54px;height:54px;margin:0 auto 22px;border:5px solid #f1dce5;border-top-color:#760d35;border-radius:50%;animation:ssFinanceUpdateSpin .85s linear infinite"></div><div style="font-size:clamp(22px,5vw,30px);font-weight:700;margin-bottom:8px">กำลังโหลดเวอร์ชันใหม่</div><div style="font-size:16px;color:#77636c">ระบบกำลังเตรียมหน้าจอและข้อมูลของคุณ</div><div style="height:7px;background:#f3e8ed;border-radius:9px;overflow:hidden;margin:24px 0 12px"><div style="height:100%;width:38%;background:#760d35;border-radius:9px;animation:ssFinanceUpdateBar 1.6s ease-in-out infinite"></div></div><div style="font-size:13px;color:#97848c">กรุณาอย่าปิดหรือรีเฟรชหน้านี้</div></div>';
  var style=document.createElement('style');style.textContent='@keyframes ssFinanceUpdateSpin{to{transform:rotate(360deg)}}@keyframes ssFinanceUpdateBar{0%{transform:translateX(-120%)}100%{transform:translateX(300%)}}';document.head.appendChild(style);document.body.appendChild(overlay);
  var removed=false,timeoutId=0;
  function removeLoader(){if(removed)return;removed=true;if(timeoutId)clearTimeout(timeoutId);overlay.style.transition='opacity .25s ease';overlay.style.opacity='0';setTimeout(function(){if(overlay.isConnected)overlay.remove();if(style.isConnected)style.remove()},280);var clean=new URL(location.href);clean.searchParams.delete('ss_update_loading');history.replaceState(history.state,'',clean.pathname+clean.search+clean.hash)}
  var original=window.dashboard;
  if(typeof original==='function'){window.dashboard=async function(){try{return await original.apply(this,arguments)}finally{setTimeout(removeLoader,350)}}}
  else{var attempts=0,watch=setInterval(function(){attempts++;if(typeof window.dashboard==='function'){clearInterval(watch);var dashboard=window.dashboard;window.dashboard=async function(){try{return await dashboard.apply(this,arguments)}finally{setTimeout(removeLoader,350)}}}else if(attempts>=300){clearInterval(watch);removeLoader()}},100)}
  timeoutId=setTimeout(removeLoader,45000);
 })();
 function formatBytes(bytes){if(!Number.isFinite(bytes)||bytes<=0)return '0 B';var units=['B','KB','MB','GB'],i=0,n=bytes;while(n>=1024&&i<units.length-1){n/=1024;i++}return n.toFixed(i===0?0:1)+' '+units[i]}
 function paintProgress(percent,loaded,total,label){
  var root=window.Swal&&window.Swal.getHtmlContainer&&window.Swal.getHtmlContainer();if(!root)return;
  var fill=root.querySelector('#ssFinanceUpdateFill'),value=root.querySelector('#ssFinanceUpdatePercent'),status=root.querySelector('#ssFinanceUpdateStatus');
  if(fill)fill.style.width=percent+'%';
  if(value)value.textContent=percent+'%';
  if(status)status.textContent=label+(total>0?' ('+formatBytes(loaded)+' / '+formatBytes(total)+')':'');
 }
 function loadingMarkup(){return '<div style="text-align:left;max-width:440px;margin:0 auto"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;font-weight:700;color:#760d35"><span>ความคืบหน้าการอัปเดต</span><span id="ssFinanceUpdatePercent">0%</span></div><div style="height:13px;background:#f0e4e9;border-radius:20px;overflow:hidden"><div id="ssFinanceUpdateFill" style="height:100%;width:0%;background:linear-gradient(90deg,#760d35,#b33b68);border-radius:20px;transition:width .12s linear"></div></div><div id="ssFinanceUpdateStatus" style="font-size:13px;color:#75636a;margin-top:10px">กำลังเตรียมไฟล์อัปเดต</div><div style="font-size:12px;color:#98878d;margin-top:8px">กรุณาอย่าปิดหน้าต่างหรือรีเฟรชระหว่างอัปเดต</div></div>'}
 async function downloadAndActivate(state){
  var response=await fetch('/api/releases/apply',{method:'POST',credentials:'include',headers:{'Content-Type':'application/json'},body:JSON.stringify({version:state.version}),cache:'no-store'});
  if(!response.ok){var problem=await response.json().catch(function(){return {}});throw new Error(problem.message||'ไม่สามารถดาวน์โหลดไฟล์อัปเดตได้')}
  if(response.headers.get('x-ssfinance-version')!==state.version)throw new Error('เวอร์ชันไฟล์ที่ได้รับไม่ตรงกับเวอร์ชันที่ร้องขอ');
  var total=Number(response.headers.get('x-ssfinance-total-bytes')||response.headers.get('Content-Length')||0),loaded=0,content='',decoder=new TextDecoder();
  if(response.body&&response.body.getReader){
   var reader=response.body.getReader();
   while(true){
    var part=await reader.read();if(part.done)break;
    loaded+=part.value.byteLength;content+=decoder.decode(part.value,{stream:true});
    var percent=total>0?Math.min(99,Math.floor(loaded/total*100)):0;
    paintProgress(percent,loaded,total,'กำลังดาวน์โหลดไฟล์อัปเดต');
   }
   content+=decoder.decode();
  }else{
   var buffer=await response.arrayBuffer();loaded=buffer.byteLength;content=decoder.decode(buffer);
  }
  if(!content||!content.toLowerCase().includes('<html'))throw new Error('ไฟล์อัปเดตไม่สมบูรณ์หรือรูปแบบไม่ถูกต้อง');
  if(total>0&&loaded!==total)throw new Error('ดาวน์โหลดไฟล์อัปเดตไม่ครบ กรุณาลองใหม่อีกครั้ง');
  paintProgress(100,loaded,total,'ดาวน์โหลดครบแล้ว กำลังบันทึกและเปิดใช้งานเวอร์ชันใหม่');
  var committed=await fetch('/api/releases/commit',{method:'POST',credentials:'include',headers:{'Content-Type':'application/json'},body:JSON.stringify({version:state.version}),cache:'no-store'});
  var result=await committed.json().catch(function(){return {}});
  if(!committed.ok)throw new Error(result.message||'ไม่สามารถบันทึกสถานะการอัปเดตได้');
  await new Promise(function(resolve){setTimeout(resolve,450)});
  if(window.Swal&&window.Swal.close)window.Swal.close();
  var destination=new URL('/',location.origin);
  destination.searchParams.set('ss_update_loading',state.version);
  destination.searchParams.set('_ss_reload',String(Date.now()));
  window.location.replace(destination.toString());
 }
 async function checkRelease(){
  if(busy||document.visibilityState==='hidden')return;
  try{
   var response=await fetch('/api/releases/status',{credentials:'include',cache:'no-store'});
   if(!response.ok)return;
   var state=await response.json();
   if(!state.available||!state.can_update||!window.Swal)return;
   busy=true;
   var decision=await window.Swal.fire({icon:'info',title:'มีเวอร์ชันใหม่',text:'กรุณาอัปเดตระบบเพื่อเพิ่มประสิทธิภาพในการใช้งาน'+(state.description?' รายละเอียด: '+state.description:''),confirmButtonText:'อัปเดตระบบ',confirmButtonColor:'#760d35',allowOutsideClick:false,allowEscapeKey:false,showCancelButton:false});
   if(!decision.isConfirmed)return;
   window.Swal.fire({title:'กำลังอัปเดตระบบ',html:loadingMarkup(),allowOutsideClick:false,allowEscapeKey:false,showConfirmButton:false,didOpen:function(){window.Swal.showLoading();paintProgress(0,0,0,'กำลังเตรียมไฟล์อัปเดต')}});
   try{await downloadAndActivate(state)}
   catch(error){window.Swal.fire({icon:'error',title:'อัปเดตไม่สำเร็จ',text:error.message||'กรุณาลองอีกครั้ง',confirmButtonColor:'#760d35'})}
  }catch(_){}
  finally{busy=false}
 }
 async function checkMaintenance(){if(!window.ssUser||window.ssUser.is_developer)return;try{var rr=await fetch('/api/maintenance/state',{credentials:'include',cache:'no-store'});if(rr.ok){var mm=await rr.json();if(mm.active)window.location.replace('/')}}catch(_){}}
 setTimeout(checkRelease,1200);setInterval(checkRelease,20000);setTimeout(checkMaintenance,1800);setInterval(checkMaintenance,8000);
})();</script>`;
 const bodyClose=baseHtml.toLowerCase().lastIndexOf('</body>');
 return bodyClose>=0?baseHtml.slice(0,bodyClose)+script+baseHtml.slice(bodyClose):baseHtml+script;
}
async function firstPendingReleaseRole(env,version){
 const releaseMode=await env.DB.prepare('SELECT all_roles FROM developer_release_modes WHERE version=?').bind(version).first();
 if(Number(releaseMode?.all_roles)===1){
  const row=await env.DB.prepare("SELECT COUNT(*) AS pending FROM users u LEFT JOIN developer_user_versions v ON v.user_id=u.id WHERE u.active=1 AND NOT EXISTS(SELECT 1 FROM developer_accounts d WHERE d.user_id=u.id) AND (v.version IS NULL OR v.version<>?)").bind(version).first();
  return Number(row?.pending||0)>0?'__all__':null;
 }
 const targets=await env.DB.prepare('SELECT role FROM developer_release_targets WHERE version=? ORDER BY priority_order').bind(version).all();
 for(const target of targets.results||[]){
  const row=await env.DB.prepare("SELECT COUNT(*) AS pending FROM users u LEFT JOIN developer_user_versions v ON v.user_id=u.id WHERE u.active=1 AND u.role=? AND NOT EXISTS(SELECT 1 FROM developer_accounts d WHERE d.user_id=u.id) AND (v.version IS NULL OR v.version<>?)").bind(target.role,version).first();
  if(Number(row?.pending||0)>0)return target.role;
 }
 return null;
}
async function releaseStatus(env,user){
 if(user.is_developer)return {available:false,can_update:false,is_developer:true};
 const release=await env.DB.prepare('SELECT version,description FROM developer_releases WHERE active=1 ORDER BY created_at DESC LIMIT 1').first();
 if(!release||release.version==='legacy')return {available:false,can_update:false};
 const assigned=await env.DB.prepare('SELECT version FROM developer_user_versions WHERE user_id=?').bind(user.id).first();
 if(assigned?.version===release.version)return {available:false,can_update:false,current_version:release.version};
 const pendingRole=await firstPendingReleaseRole(env,release.version);
 return {available:!!pendingRole,can_update:pendingRole==='__all__'||pendingRole===user.role,waiting_for_role:pendingRole,version:release.version,description:release.description||''};
}

async function digest(s){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
async function passwordHash(password,salt){const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveBits']);const bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt:new TextEncoder().encode(salt),iterations:100000,hash:'SHA-256'},key,256);return [...new Uint8Array(bits)].map(x=>x.toString(16).padStart(2,'0')).join('')}


function passkeyToBase64url(value){
 const bytes=value instanceof Uint8Array?value:new Uint8Array(value);
 let binary='';for(let i=0;i<bytes.length;i++)binary+=String.fromCharCode(bytes[i]);
 return btoa(binary).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}
function passkeyFromBase64url(value){
 const source=String(value||'');if(source.length>65536)throw new Error('ข้อมูล Passkey มีขนาดใหญ่เกินไป');
 const text=source.replace(/-/g,'+').replace(/_/g,'/');
 const raw=atob(text+'='.repeat((4-text.length%4)%4));
 const bytes=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
 return bytes;
}
function passkeyEqualBytes(a,b){
 if(!a||!b||a.length!==b.length)return false;
 let diff=0;for(let i=0;i<a.length;i++)diff|=a[i]^b[i];return diff===0;
}
function passkeyReadCbor(bytes,offset=0){
 if(!(bytes instanceof Uint8Array)||offset>=bytes.length)throw new Error('ข้อมูล Passkey ไม่สมบูรณ์');
 const initial=bytes[offset++],major=initial>>5,additional=initial&31;
 if(major===7){
  if(additional===20)return {value:false,offset};
  if(additional===21)return {value:true,offset};
  if(additional===22||additional===23)return {value:null,offset};
  if(additional===26){if(offset+4>bytes.length)throw new Error('ข้อมูล CBOR ไม่ครบ');const value=new DataView(bytes.buffer,bytes.byteOffset+offset,4).getFloat32(0,false);return {value,offset:offset+4};}
  if(additional===27){if(offset+8>bytes.length)throw new Error('ข้อมูล CBOR ไม่ครบ');const value=new DataView(bytes.buffer,bytes.byteOffset+offset,8).getFloat64(0,false);return {value,offset:offset+8};}
  throw new Error('ชนิดข้อมูล CBOR ไม่รองรับ');
 }
 let length;
 if(additional<24)length=additional;
 else if(additional===24){if(offset+1>bytes.length)throw new Error('ข้อมูล CBOR ไม่ครบ');length=bytes[offset++];}
 else if(additional===25){if(offset+2>bytes.length)throw new Error('ข้อมูล CBOR ไม่ครบ');length=new DataView(bytes.buffer,bytes.byteOffset+offset,2).getUint16(0,false);offset+=2;}
 else if(additional===26){if(offset+4>bytes.length)throw new Error('ข้อมูล CBOR ไม่ครบ');length=new DataView(bytes.buffer,bytes.byteOffset+offset,4).getUint32(0,false);offset+=4;}
 else if(additional===27){if(offset+8>bytes.length)throw new Error('ข้อมูล CBOR ไม่ครบ');const n=new DataView(bytes.buffer,bytes.byteOffset+offset,8).getBigUint64(0,false);if(n>BigInt(Number.MAX_SAFE_INTEGER))throw new Error('ข้อมูล CBOR มีขนาดใหญ่เกินไป');length=Number(n);offset+=8;}
 else throw new Error('ข้อมูล CBOR แบบไม่ระบุขนาดไม่รองรับ');
 if(major===0)return {value:length,offset};
 if(major===1)return {value:-1-length,offset};
 if(major===2||major===3){
  if(offset+length>bytes.length)throw new Error('ข้อมูล CBOR ไม่ครบ');
  const part=bytes.slice(offset,offset+length);
  return {value:major===2?part:new TextDecoder().decode(part),offset:offset+length};
 }
 if(major===4){
  const values=[];for(let i=0;i<length;i++){const item=passkeyReadCbor(bytes,offset);values.push(item.value);offset=item.offset;}
  return {value:values,offset};
 }
 if(major===5){
  const values=new Map();for(let i=0;i<length;i++){const key=passkeyReadCbor(bytes,offset);const value=passkeyReadCbor(bytes,key.offset);values.set(key.value,value.value);offset=value.offset;}
  return {value:values,offset};
 }
 if(major===6){return passkeyReadCbor(bytes,offset);}
 throw new Error('ข้อมูล CBOR ไม่รองรับ');
}
function passkeyMapGet(map,key){return map instanceof Map?map.get(key):undefined;}
function passkeyClientData(encoded,type,challenge,origin){
 const data=JSON.parse(new TextDecoder().decode(passkeyFromBase64url(encoded)));
 if(data.type!==type||data.challenge!==challenge||data.origin!==origin||data.crossOrigin===true)throw new Error('การยืนยัน Passkey ไม่ตรงกับคำขอ กรุณาลองใหม่');
 return data;
}
async function passkeyRequestContext(request){
 const url=new URL(request.url),origin=request.headers.get('Origin')||'';
 if(url.protocol!=='https:'||!origin||origin!==url.origin)throw new Error('คำขอ Passkey ต้องมาจากเว็บไซต์ที่ปลอดภัยเดียวกัน');
 return {rpId:url.hostname.toLowerCase(),origin};
}
async function passkeyRpHashMatches(authenticatorData,rpId){
 if(!(authenticatorData instanceof Uint8Array)||authenticatorData.length<37)return false;
 const hash=new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(rpId)));
 return passkeyEqualBytes(authenticatorData.slice(0,32),hash);
}
function passkeyReadAuthenticatorFlags(authenticatorData){
 if(authenticatorData.length<37)throw new Error('ข้อมูล Authenticator ไม่ครบ');
 const flags=authenticatorData[32],counter=new DataView(authenticatorData.buffer,authenticatorData.byteOffset+33,4).getUint32(0,false);
 return {flags,counter,userPresent:(flags&1)!==0,userVerified:(flags&4)!==0,attestedData:(flags&64)!==0};
}
function passkeyEcdsaSignatureRaw(signature,size=32){
 const bytes=signature instanceof Uint8Array?signature:new Uint8Array(signature);
 if(bytes.length===size*2)return bytes;
 if(bytes[0]!==0x30)throw new Error('รูปแบบลายเซ็น Passkey ไม่ถูกต้อง');
 let offset=1,sequenceLength=bytes[offset++];
 if(sequenceLength&0x80){const count=sequenceLength&0x7f;if(count<1||count>2||offset+count>bytes.length)throw new Error('ลายเซ็น Passkey ไม่ถูกต้อง');sequenceLength=0;for(let i=0;i<count;i++)sequenceLength=(sequenceLength<<8)|bytes[offset++];}
 if(bytes[offset++]!==0x02)throw new Error('ลายเซ็น Passkey ไม่ถูกต้อง');
 const rLength=bytes[offset++],r=bytes.slice(offset,offset+rLength);offset+=rLength;
 if(bytes[offset++]!==0x02)throw new Error('ลายเซ็น Passkey ไม่ถูกต้อง');
 const sLength=bytes[offset++],sv=bytes.slice(offset,offset+sLength);
 const normalize=value=>{let v=value;while(v.length>size&&v[0]===0)v=v.slice(1);if(v.length>size)throw new Error('ลายเซ็น Passkey ไม่ถูกต้อง');const out=new Uint8Array(size);out.set(v,size-v.length);return out;};
 const out=new Uint8Array(size*2);out.set(normalize(r),0);out.set(normalize(sv),size);return out;
}
async function passkeyVerifySignature(coseEncoded,algorithm,signatureEncoded,signedData){
 const cose=passkeyReadCbor(passkeyFromBase64url(coseEncoded)).value;
 const kty=passkeyMapGet(cose,1),alg=passkeyMapGet(cose,3);
 if(alg!==algorithm)throw new Error('อัลกอริทึม Passkey ไม่ตรงกัน');
 const signature=passkeyFromBase64url(signatureEncoded);
 if(algorithm===-7&&kty===2&&passkeyMapGet(cose,-1)===1){
  const x=passkeyMapGet(cose,-2),y=passkeyMapGet(cose,-3);
  if(!(x instanceof Uint8Array)||!(y instanceof Uint8Array)||x.length!==32||y.length!==32)throw new Error('กุญแจ Passkey ไม่ถูกต้อง');
  const key=await crypto.subtle.importKey('jwk',{kty:'EC',crv:'P-256',x:passkeyToBase64url(x),y:passkeyToBase64url(y),ext:true},{name:'ECDSA',namedCurve:'P-256'},false,['verify']);
  return crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},key,passkeyEcdsaSignatureRaw(signature,32),signedData);
 }
 if(algorithm===-257&&kty===3){
  const n=passkeyMapGet(cose,-1),e=passkeyMapGet(cose,-2);
  if(!(n instanceof Uint8Array)||!(e instanceof Uint8Array))throw new Error('กุญแจ RSA Passkey ไม่ถูกต้อง');
  const key=await crypto.subtle.importKey('jwk',{kty:'RSA',n:passkeyToBase64url(n),e:passkeyToBase64url(e),alg:'RS256',ext:true},{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['verify']);
  return crypto.subtle.verify({name:'RSASSA-PKCS1-v1_5'},key,signature,signedData);
 }
 if(algorithm===-8&&kty===1&&passkeyMapGet(cose,-1)===6){
  const x=passkeyMapGet(cose,-2);if(!(x instanceof Uint8Array)||x.length!==32)throw new Error('กุญแจ Ed25519 Passkey ไม่ถูกต้อง');
  const key=await crypto.subtle.importKey('raw',x,{name:'Ed25519'},false,['verify']);
  return crypto.subtle.verify({name:'Ed25519'},key,signature,signedData);
 }
 throw new Error('ไม่รองรับอัลกอริทึมของ Passkey นี้');
}
async function passkeyParseAttestation(encoded,rpId){
 const attestation=passkeyReadCbor(passkeyFromBase64url(encoded)).value;
 if(!(attestation instanceof Map)||passkeyMapGet(attestation,'fmt')!=='none')throw new Error('อุปกรณ์ส่งข้อมูลลงทะเบียน Passkey ในรูปแบบที่ไม่รองรับ');
 const authenticatorData=passkeyMapGet(attestation,'authData');
 if(!(authenticatorData instanceof Uint8Array)||authenticatorData.length<55||authenticatorData.length>16384)throw new Error('ข้อมูล Passkey จากอุปกรณ์ไม่ครบ');
 if(!await passkeyRpHashMatches(authenticatorData,rpId))throw new Error('โดเมนของ Passkey ไม่ตรงกับเว็บไซต์นี้');
 const flags=passkeyReadAuthenticatorFlags(authenticatorData);
 if(!flags.userPresent||!flags.userVerified||!flags.attestedData)throw new Error('อุปกรณ์ไม่ได้ยืนยันตัวตนเพื่อสร้าง Passkey');
 let offset=37+16;
 const idLength=(authenticatorData[offset]<<8)|authenticatorData[offset+1];offset+=2;
 if(!idLength||idLength>1024||offset+idLength>=authenticatorData.length)throw new Error('Credential ID ของ Passkey ไม่ถูกต้อง');
 const credentialId=authenticatorData.slice(offset,offset+idLength);offset+=idLength;
 const keyStart=offset,keyResult=passkeyReadCbor(authenticatorData,keyStart);
 if(!(keyResult.value instanceof Map))throw new Error('ไม่พบกุญแจสาธารณะของ Passkey');
 const algorithm=passkeyMapGet(keyResult.value,3);
 if(![-7,-257,-8].includes(algorithm))throw new Error('อัลกอริทึม Passkey ไม่รองรับ');
 return {credentialId:passkeyToBase64url(credentialId),publicKey:passkeyToBase64url(authenticatorData.slice(keyStart,keyResult.offset)),algorithm,signCount:flags.counter};
}

function securityBase32Encode(bytes){const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';let bits=0,value=0,out='';for(const byte of bytes){value=(value<<8)|byte;bits+=8;while(bits>=5){out+=alphabet[(value>>>(bits-5))&31];bits-=5}}if(bits>0)out+=alphabet[(value<<(5-bits))&31];return out}
function securityBase32Decode(value){const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZ234567',text=String(value||'').toUpperCase().replace(/=+$/,'').replace(/[\s-]/g,'');let bits=0,buffer=0,out=[];for(const char of text){const n=alphabet.indexOf(char);if(n<0)throw new Error('รหัสลับ 2FA ไม่ถูกต้อง');buffer=(buffer<<5)|n;bits+=5;if(bits>=8){bits-=8;out.push((buffer>>bits)&255);buffer&=(1<<bits)-1}}return new Uint8Array(out)}
async function securityTotpCode(secret,counter){const key=await crypto.subtle.importKey('raw',securityBase32Decode(secret),{name:'HMAC',hash:'SHA-1'},false,['sign']);const msg=new Uint8Array(8),view=new DataView(msg.buffer),n=BigInt(counter);view.setUint32(0,Number((n>>32n)&0xffffffffn),false);view.setUint32(4,Number(n&0xffffffffn),false);const mac=new Uint8Array(await crypto.subtle.sign('HMAC',key,msg)),offset=mac[mac.length-1]&15;const value=((mac[offset]&127)<<24)|(mac[offset+1]<<16)|(mac[offset+2]<<8)|mac[offset+3];return String(value%1000000).padStart(6,'0')}
async function securityVerifyTotp(secret,code,now=Date.now()){const value=String(code||'').replace(/\s/g,'');if(!/^\d{6}$/.test(value))return false;const step=Math.floor(now/30000);for(let delta=-1;delta<=1;delta++){if(await securityTotpCode(secret,step+delta)===value)return true}return false}
async function securityOtpHash(env,userId,email,challengeId,code){const secret=String(env.GOOGLE_CHAT_ENCRYPTION_KEY||env.GOOGLE_CHAT_OAUTH_CLIENT_SECRET||'');if(secret.length<32)throw new Error('ระบบยังไม่ได้ตั้งค่ากุญแจความปลอดภัยสำหรับยืนยันอีเมล');const material=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('SSFinance email OTP hash v1:'+secret));const key=await crypto.subtle.importKey('raw',material,{name:'HMAC',hash:'SHA-256'},false,['sign']);const data=new TextEncoder().encode([userId,email,challengeId,String(code)].join(':'));const signature=new Uint8Array(await crypto.subtle.sign('HMAC',key,data));return Array.from(signature,x=>x.toString(16).padStart(2,'0')).join('')}

function gmailIsConfigured(env){
 return !!(String(env.GMAIL_SMTP_USER||'').trim()&&String(env.GMAIL_SMTP_APP_PASSWORD||'').replace(/\s/g,''));
}
function gmailBase64(value){
 const bytes=new TextEncoder().encode(String(value??''));let binary='';
 for(let i=0;i<bytes.length;i+=0x6000){const part=bytes.subarray(i,Math.min(i+0x6000,bytes.length));binary+=String.fromCharCode(...part)}
 return btoa(binary);
}
function gmailBase64Lines(value){
 return gmailBase64(value).replace(/.{1,76}/g,chunk=>chunk+'\r\n').replace(/\r\n$/,'');
}
function gmailHeader(value){
 return '=?UTF-8?B?'+gmailBase64(String(value||'').replace(/[\r\n]+/g,' ').slice(0,180))+'?=';
}
function gmailAddress(value){
 const address=String(value||'').trim().toLowerCase();
 if(address.length>254||! /^[^\s<>@]+@[^\s<>@]+\.[^\s<>@]+$/.test(address))throw new Error('GMAIL_SMTP_INVALID_ADDRESS');
 return address;
}
async function sendGmailHtmlEmail(env,to,subject,text,html){
 const user=gmailAddress(env.GMAIL_SMTP_USER);
 const password=String(env.GMAIL_SMTP_APP_PASSWORD||'').replace(/\s/g,'');
 if(!password)throw new Error('GMAIL_SMTP_NOT_CONFIGURED');
 const recipient=gmailAddress(to);
 if(!/^[A-Za-z0-9]{16}$/.test(password))throw new Error('GMAIL_SMTP_APP_PASSWORD_FORMAT');
 const socket=connect({hostname:'smtp.gmail.com',port:465},{secureTransport:'on'});
 let reader,writer;
 const socketDeadline=Date.now()+20000;
 const waitForSocket=promise=>{
  let timer;
  const remaining=Math.max(1,socketDeadline-Date.now());
  return Promise.race([
   Promise.resolve(promise),
   new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error('GMAIL_SMTP_TIMEOUT')),remaining)})
  ]).finally(()=>{if(timer)clearTimeout(timer)});
 };
 try{
  await waitForSocket(socket.opened);
  reader=socket.readable.getReader();
  writer=socket.writable.getWriter();
  const decoder=new TextDecoder(),encoder=new TextEncoder();
  let inputBuffer='';
  async function readLine(){
   while(true){
    const at=inputBuffer.indexOf('\r\n');
    if(at>=0){const line=inputBuffer.slice(0,at);inputBuffer=inputBuffer.slice(at+2);return line}
    const chunk=await waitForSocket(reader.read());
    if(chunk.done)throw new Error('GMAIL_SMTP_CONNECTION_CLOSED');
    inputBuffer+=decoder.decode(chunk.value,{stream:true});
    if(inputBuffer.length>32768)throw new Error('GMAIL_SMTP_RESPONSE_TOO_LARGE');
   }
  }
  async function readResponse(){
   let line=await readLine();
   if(!/^\d{3}[ -]/.test(line))throw new Error('GMAIL_SMTP_BAD_RESPONSE');
   const code=Number(line.slice(0,3)),lines=[line];
   while(line[3]==='-'){
    line=await readLine();
    if(Number(line.slice(0,3))!==code)throw new Error('GMAIL_SMTP_BAD_RESPONSE');
    lines.push(line);
   }
   return {code,lines};
  }
  async function command(value,allowed){
   await waitForSocket(writer.write(encoder.encode(value+'\r\n')));
   const response=await readResponse();
   if(!allowed.includes(response.code))throw new Error('GMAIL_SMTP_'+response.code);
   return response;
  }
  const greeting=await readResponse();
  if(greeting.code!==220)throw new Error('GMAIL_SMTP_'+greeting.code);
  await command('EHLO ssfinance.mywebapp.website',[250]);
  await command('AUTH LOGIN',[334]);
  await command(gmailBase64(user),[334]);
  try{await command(gmailBase64(password),[235])}
  catch(error){if(String(error.message).startsWith('GMAIL_SMTP_5'))throw new Error('GMAIL_SMTP_AUTH_FAILED');throw error}
  await command('MAIL FROM:<'+user+'>',[250]);
  await command('RCPT TO:<'+recipient+'>',[250,251]);
  await command('DATA',[354]);
  const boundary='=_SSFINANCE_'+crypto.randomUUID().replace(/-/g,'');
  const fromName=gmailHeader('SSFinance | ระบบสาขาสังคม');
  const message=[
   'From: '+fromName+' <'+user+'>',
   'To: <'+recipient+'>',
   'Subject: '+gmailHeader(subject),
   'Date: '+new Date().toUTCString(),
   'Message-ID: <'+crypto.randomUUID()+'@ssfinance.mywebapp.website>',
   'MIME-Version: 1.0',
   'X-Mailer: SSFinance Gmail SMTP',
   'Content-Type: multipart/alternative; boundary="'+boundary+'"',
   '',
   '--'+boundary,
   'Content-Type: text/plain; charset=UTF-8',
   'Content-Transfer-Encoding: base64',
   '',
   gmailBase64Lines(text),
   '--'+boundary,
   'Content-Type: text/html; charset=UTF-8',
   'Content-Transfer-Encoding: base64',
   '',
   gmailBase64Lines(html),
   '--'+boundary+'--'
  ].join('\r\n').replace(/(^|\r\n)\./g,'$1..');
  await waitForSocket(writer.write(encoder.encode(message+'\r\n.\r\n')));
  const sent=await readResponse();
  if(sent.code!==250)throw new Error('GMAIL_SMTP_'+sent.code);
  try{await command('QUIT',[221])}catch(_){}
  return {sent:true,provider:'gmail',content_type:'multipart/alternative'};
 }catch(error){
  const message=String(error?.message||error);
  if(message.startsWith('GMAIL_SMTP_'))throw error;
  console.error('SSFinance Gmail SMTP connection failed',{name:error?.name||'Error'});
  throw new Error('GMAIL_SMTP_CONNECTION_FAILED');
 }finally{
  try{await socket.close()}catch(_){}
  try{reader?.releaseLock()}catch(_){}
  try{writer?.releaseLock()}catch(_){}
 }
}

function emailHtmlEscape(value){return String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]))}
function emailHtmlBody(value){return String(value??'').split(/\\r?\\n/).map(line=>line.trim()).filter(Boolean).map(line=>'<p style="margin:0 0 12px;line-height:1.85;color:#51464b">'+emailHtmlEscape(line)+'</p>').join('')}
function notificationEmailHtml(title,body,{kind='notice',code=null}={}){
 const esc=emailHtmlEscape;
 const palettes={
  security:{label:'การแจ้งเตือนความปลอดภัย',accent:'#760d35',soft:'#f8eaf0',icon:'🔐',intro:'รหัสยืนยันสำหรับบัญชีของท่าน'},
  announcement:{label:'ข่าวประชาสัมพันธ์',accent:'#315b86',soft:'#edf4fb',icon:'📢',intro:'มีข่าวสารหรือประกาศใหม่จากสาขาสังคมศึกษา'},
  finance:{label:'แจ้งเตือนด้านการเงิน',accent:'#16734a',soft:'#eaf6ef',icon:'฿',intro:'มีรายการหรือข้อมูลทางการเงินที่ควรตรวจสอบ'},
  system:{label:'ประกาศจากระบบ',accent:'#6b4a91',soft:'#f2edf8',icon:'⚙',intro:'มีข้อมูลหรือการเปลี่ยนแปลงเกี่ยวกับระบบ SSFinance'},
  notice:{label:'การแจ้งเตือนจาก SSFinance',accent:'#760d35',soft:'#f7eef1',icon:'✉',intro:'มีข้อความแจ้งเตือนถึงท่าน'}
 };
 const style=palettes[kind]||palettes.notice;
 const paragraphs=emailHtmlBody(body);
 const codeBlock=code?'<div style="margin:26px 0;padding:22px 16px;border:1px dashed '+style.accent+'55;border-radius:14px;background:'+style.soft+';text-align:center"><div style="font-size:12px;font-weight:700;color:#6e5962;letter-spacing:.04em">รหัสยืนยัน 6 หลัก</div><div style="font-family:Arial,sans-serif;font-size:36px;font-weight:800;letter-spacing:10px;color:'+style.accent+';margin-top:9px">'+esc(code)+'</div><div style="font-size:12px;color:#75666c;margin-top:8px">โปรดกรอกรหัสนี้ในหน้าระบบ SSFinance</div></div>':'';
 const securityNote=kind==='security'?'<div style="margin-top:22px;padding:13px 15px;border-radius:10px;background:#fff5f5;border-left:4px solid #b42318;font-size:12px;line-height:1.7;color:#7b3434">หากท่านไม่ได้เป็นผู้ร้องขอ โปรดละเว้นอีเมลฉบับนี้ และอย่าเปิดเผยรหัสยืนยันแก่ผู้อื่น</div>':'';
 const banner=kind==='security'
  ?'<div style="padding:22px 26px;background:'+style.accent+';color:#fff"><div style="font-size:12px;letter-spacing:.08em;opacity:.9">SSFINANCE · SECURITY</div><div style="font-size:23px;font-weight:700;margin-top:7px">ยืนยันตัวตนอย่างปลอดภัย</div><div style="font-size:13px;line-height:1.7;margin-top:6px;color:#f8e9ef">มหาวิทยาลัยบูรพา · คณะศึกษาศาสตร์ · สาขาสังคมศึกษา</div></div>'
  :'<div style="padding:22px 26px;background:'+style.soft+';border-bottom:4px solid '+style.accent+'"><table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr><td width="64" valign="middle"><div style="width:52px;height:52px;line-height:52px;text-align:center;border-radius:14px;background:#fff;font-size:25px;color:'+style.accent+'">'+style.icon+'</div></td><td valign="middle"><div style="font-size:12px;font-weight:700;letter-spacing:.04em;color:'+style.accent+'">'+style.label+'</div><div style="font-size:19px;font-weight:700;line-height:1.5;color:#33252c;margin-top:3px">มหาวิทยาลัยบูรพา · สาขาสังคมศึกษา</div><div style="font-size:12px;color:#75666c;margin-top:2px">ระบบสังคมศึกษา SSFinance</div></td></tr></table></div>';
 return '<!doctype html><html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(title)+'</title></head><body style="margin:0;padding:24px 12px;background:#f4f1f3;font-family:Arial,Tahoma,sans-serif;color:#30252b"><div style="display:none;max-height:0;overflow:hidden;opacity:0">'+esc(style.intro)+' · '+esc(title)+'</div><div style="max-width:600px;margin:0 auto;background:#fff;border:1px solid #e9dfe3;border-radius:16px;overflow:hidden">'+banner+'<div style="padding:28px 26px 30px"><div style="font-size:12px;font-weight:700;color:'+style.accent+'">'+style.label+'</div><h1 style="font-size:23px;line-height:1.5;margin:8px 0 18px;color:#35252d">'+esc(title)+'</h1>'+paragraphs+codeBlock+securityNote+'</div><div style="padding:17px 24px;background:#faf8f9;border-top:1px solid #eee7ea;text-align:center"><img src="https://ssfinance.mywebapp.website/api/branding/logo" alt="ตราสัญลักษณ์สาขาสังคมศึกษา" width="42" height="42" style="display:block;width:42px;height:42px;object-fit:contain;margin:0 auto 8px"><div style="font-size:12px;line-height:1.8;color:#766970">มหาวิทยาลัยบูรพา · คณะศึกษาศาสตร์ · สาขาสังคมศึกษา<br><b style="color:#760d35">ระบบสังคมศึกษา SSFinance</b></div><div style="font-size:11px;color:#a09299;margin-top:8px">อีเมลฉบับนี้ส่งจากระบบโดยอัตโนมัติ</div></div></div></body></html>';
}
function notificationEmailKind(title,body){
 const text=String(title||'')+' '+String(body||'');
 if(/otp|รหัสยืนยัน|ยืนยันตัวตน|เข้าสู่ระบบ|ผูกบัญชี|เปลี่ยนรหัสผ่าน|ความปลอดภัย/i.test(text))return 'security';
 if(/เงิน|สมทบ|ค่าปรับ|ชำระ|บัญชี|งบประมาณ|เบิกจ่าย|ธุรกรรม|ยอดคงเหลือ|การเงิน/i.test(text))return 'finance';
 if(/ประกาศ|ข่าวสาร|ประชาสัมพันธ์|กิจกรรม|กำหนดการ/i.test(text))return 'announcement';
 if(/ระบบ|อัปเดต|ปรับปรุง|บำรุงรักษา|ปีการเงิน/i.test(text))return 'system';
 return 'notice';
}
function securityEmailHtml(title,body,code){return notificationEmailHtml(title,body,{kind:'security',code})}
async function sendSecurityEmail(env,to,subject,text,code=null){if(!gmailIsConfigured(env))throw new Error('GMAIL_SMTP_NOT_CONFIGURED');return await sendGmailHtmlEmail(env,to,subject,text,securityEmailHtml(subject,text,code))}
function emailProviderError(error){
 const code=String(error?.message||error?.code||'');
 if(code==='GMAIL_SMTP_NOT_CONFIGURED')return 'ระบบยังไม่ได้ตั้งค่า Gmail SMTP กรุณาให้ผู้ดูแลระบบเพิ่ม GMAIL_SMTP_USER และ GMAIL_SMTP_APP_PASSWORD ใน Worker Secrets';
 if(code==='GMAIL_SMTP_APP_PASSWORD_FORMAT')return 'รูปแบบ Google App Password ไม่ถูกต้อง ต้องใช้รหัสแอป 16 หลักจาก Google';
 if(code==='GMAIL_SMTP_AUTH_FAILED')return 'เข้าสู่ระบบ Gmail SMTP ไม่สำเร็จ กรุณาตรวจสอบ Gmail address และ App Password รวมถึงเปิดใช้การยืนยันตัวตนสองขั้นตอนในบัญชี Google';
 if(code==='GMAIL_SMTP_INVALID_ADDRESS')return 'ที่อยู่อีเมลผู้ส่งหรือผู้รับไม่ถูกต้อง';
 if(/^GMAIL_SMTP_5(0[0-9]|3[0-9]|5[0-9])$/.test(code))return 'Gmail ปฏิเสธการส่งอีเมล กรุณาตรวจสอบบัญชีผู้ส่งและที่อยู่อีเมลปลายทาง';
 if(code==='GMAIL_SMTP_CONNECTION_FAILED'||code==='GMAIL_SMTP_CONNECTION_CLOSED')return 'ไม่สามารถเชื่อมต่อ Gmail SMTP ได้ กรุณาลองใหม่ภายหลัง';
 return 'ไม่สามารถส่งอีเมลผ่าน Gmail ได้ในขณะนี้ กรุณาตรวจสอบการตั้งค่าแล้วลองใหม่อีกครั้ง';
}
async function sendEmailToUserIds(env,userIds,title,body){
 const ids=[...new Set((userIds||[]).map(String).filter(Boolean))];
 if(!gmailIsConfigured(env))return {sent:0,failed:0,skipped:ids.length,available:false,errors:['GMAIL_SMTP_NOT_CONFIGURED']};
 if(!ids.length)return {sent:0,failed:0,skipped:0,available:true,errors:[]};
 let sent=0,failed=0,skipped=0;const errors=[];
 for(let start=0;start<ids.length;start+=40){
  const batch=ids.slice(start,start+40);
  const rows=await env.DB.prepare("SELECT s.user_id,s.email_address FROM user_security_settings s JOIN users u ON u.id=s.user_id WHERE u.active=1 AND s.email_verified_at IS NOT NULL AND s.email_address IS NOT NULL AND trim(s.email_address)<>'' AND s.email_notifications_enabled=1 AND s.user_id IN ("+batch.map(()=>'?').join(',')+")").bind(...batch).all();
  const recipients=rows.results||[];skipped+=batch.length-recipients.length;
  for(const recipient of recipients){
   try{await sendGmailHtmlEmail(env,recipient.email_address,title,body,notificationEmailHtml(title,body,{kind:notificationEmailKind(title,body)}));sent++}
   catch(error){failed++;const code=String(error?.message||error?.code||'EMAIL_SEND_FAILED').slice(0,120);errors.push(emailProviderError(error));console.error('SSFinance email delivery failed',{user_id:recipient.user_id,code})}
  }
 }
 return {sent,failed,skipped,available:true,errors:[...new Set(errors)].slice(0,5)};
}
async function sendEmailToAllActiveUsers(env,title,body){const rows=await env.DB.prepare('SELECT id FROM users WHERE active=1').all();return sendEmailToUserIds(env,(rows.results||[]).map(x=>x.id),title,body)}
async function sendWebPushToUserIds(env,userIds,payload){
 const ids=[...new Set((Array.isArray(userIds)?userIds:[]).map(String).filter(Boolean))];
 if(!ids.length)return {sent:0,failed:0,total:0,expired:0,errors:[]};
 let sent=0,failed=0,expired=0;const errors=[];
 for(let start=0;start<ids.length;start+=80){
  const batch=ids.slice(start,start+80),rows=await env.DB.prepare('SELECT s.id,s.user_id,s.endpoint,s.p256dh,s.auth FROM web_push_subscriptions s JOIN users u ON u.id=s.user_id WHERE u.active=1 AND s.user_id IN ('+batch.map(()=>'?').join(',')+')').bind(...batch).all();
  const subscriptions=rows.results||[];
  const results=await Promise.all(subscriptions.map(async subscription=>{
   try{return await sendWebPushToSubscription(env,subscription,{...payload,tag:String(payload?.tag||'ssfinance-notice')+'-'+String(subscription.user_id).slice(0,12)})}
   catch(error){
    const reason=String(error?.message||error||'Web Push delivery failed').slice(0,200);
    console.error('SSFinance targeted Web Push failed',{user_id:subscription.user_id,message:reason});
    return {sent:false,error:reason};
   }
  }));
  sent+=results.filter(x=>x.sent).length;
  expired+=results.filter(x=>x.expired).length;
  failed+=results.filter(x=>!x.sent&&!x.expired).length;
  for(const item of results)if(item.error)errors.push(String(item.error).slice(0,160));
 }
 return {sent,failed,total:sent+failed+expired,expired,errors:[...new Set(errors)].slice(0,5)};
}
async function sendExternalNotificationsToUsers(env,ctx,userIds,title,body,url='/',tag='ssfinance-member-notice'){
 const ids=[...new Set((Array.isArray(userIds)?userIds:[userIds]).map(String).filter(Boolean))];
 if(!ids.length)return {scheduled:false,reason:'no_recipients'};
 const payload={
  title:String(title||'แจ้งเตือนจาก SSFinance').slice(0,100),
  body:String(body||'').replace(/\s+/g,' ').trim().slice(0,240),
  url:String(url||'/'),
  tag:String(tag||'ssfinance-member-notice').replace(/[^A-Za-z0-9_-]/g,'-').slice(0,64)
 };
 const task=Promise.allSettled([
  sendWebPushToUserIds(env,ids,payload),
  sendEmailToUserIds(env,ids,String(title||'แจ้งเตือนจาก SSFinance'),String(body||''))
 ]).then(results=>{
  const push=results[0].status==='fulfilled'?results[0].value:{sent:0,failed:ids.length,total:0,expired:0,errors:[String(results[0].reason?.message||results[0].reason||'Web Push failed')]};
  const email=results[1].status==='fulfilled'?results[1].value:{sent:0,failed:ids.length,skipped:0,available:true,errors:[String(results[1].reason?.message||results[1].reason||'Email failed')]};
  if(results.some(x=>x.status==='rejected'))console.error('SSFinance targeted notification failed',{user_count:ids.length,title:String(title||'').slice(0,120)});
  return {push,email};
 }).catch(error=>{
  console.error('SSFinance targeted notification task failed',{user_count:ids.length,title:String(title||'').slice(0,120),message:String(error?.message||error)});
  return {push:{sent:0,failed:ids.length,total:0,expired:0,errors:[]},email:{sent:0,failed:ids.length,skipped:0,available:true,errors:[]}};
 });
 if(typeof ctx?.waitUntil==='function'){
  try{ctx.waitUntil(task);return {scheduled:true}}
  catch(error){console.error('Unable to schedule targeted notification',{message:String(error?.message||error)})}
 }
 return await task;
}
async function createLoginSessionResponse(env,user,remember){const token=crypto.randomUUID()+crypto.randomUUID(),maxAge=remember?604800:86400,expires=Math.floor(Date.now()/1000)+maxAge;await env.DB.prepare('INSERT INTO sessions(token_hash,user_id,expires_at) VALUES(?,?,?)').bind(await digest(token),user.id,expires).run();await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id,details) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),user.id,'login','session',null,'{}').run();const headers=new Headers({'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});headers.append('Set-Cookie',COOKIE+'='+token+'; Path=/; Max-Age='+maxAge+'; HttpOnly; Secure; SameSite=Lax');return new Response(JSON.stringify({ok:true,redirect:'/?login=success'}),{status:200,headers})}
async function userFor(request,env){const c=request.headers.get('Cookie')||'';const token=c.split(';').map(x=>x.trim()).find(x=>x.startsWith(COOKIE+'='))?.slice(COOKIE.length+1);if(!token)return null;const h=await digest(token);const row=await env.DB.prepare('SELECT u.id,u.username,u.display_name,u.student_id,u.role,s.expires_at,EXISTS(SELECT 1 FROM developer_accounts d WHERE d.user_id=u.id) AS is_developer FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND u.active=1').bind(h).first();if(!row||row.expires_at<Math.floor(Date.now()/1000)){if(row)await env.DB.prepare('DELETE FROM sessions WHERE token_hash=?').bind(h).run();return null}row.is_developer=Number(row.is_developer)===1;return row}


function discordHexBytes(value){
 const clean=String(value||'').trim();
 if(!/^(?:[0-9a-f]{2})+$/i.test(clean))throw new Error('Discord Public Key ไม่ถูกต้อง');
 const out=new Uint8Array(clean.length/2);
 for(let i=0;i<out.length;i++)out[i]=parseInt(clean.slice(i*2,i*2+2),16);
 return out;
}
function discordBase64Url(bytes){
 let binary='';for(const byte of bytes)binary+=String.fromCharCode(byte);
 return btoa(binary).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}
async function verifyDiscordInteraction(rawBody,request,env){
 try{
  const signature=request.headers.get('X-Signature-Ed25519')||'',timestamp=request.headers.get('X-Signature-Timestamp')||'';
  if(!env.DISCORD_PUBLIC_KEY||!signature||!timestamp||!/^\d{10,}$/.test(timestamp))return false;
  const now=Math.floor(Date.now()/1000),sent=Number(timestamp);
  if(!Number.isFinite(sent)||Math.abs(now-sent)>300)return false;
  const key=await crypto.subtle.importKey('raw',discordHexBytes(env.DISCORD_PUBLIC_KEY),{name:'Ed25519'},false,['verify']);
  return await crypto.subtle.verify({name:'Ed25519'},key,discordHexBytes(signature),new TextEncoder().encode(timestamp+rawBody));
 }catch(error){console.error('Discord interaction signature verification failed',{message:error?.message});return false}
}
async function discordBotRequest(env,path,options={}){
 if(!env.DISCORD_BOT_TOKEN)throw new Error('ยังไม่ได้ตั้งค่า Discord Bot Token');
 const headers=new Headers(options.headers||{});headers.set('Authorization','Bot '+env.DISCORD_BOT_TOKEN);
 let body=options.body;
 if(body!==undefined&&body!==null&&!(body instanceof FormData)&&!(body instanceof Blob)&&typeof body!=='string'){
  headers.set('Content-Type','application/json');body=JSON.stringify(body);
 }
 const response=await fetch('https://discord.com/api/v10'+path,{method:options.method||'GET',headers,body});
 if(response.status===204)return {};
 const data=await response.json().catch(()=>({}));
 if(!response.ok){
  const error=new Error('Discord API '+response.status+': '+String(data.message||data.error||'คำขอไม่สำเร็จ').slice(0,300));
  error.discordStatus=response.status;
  if(Number.isFinite(Number(data.retry_after)))error.retryAfterMs=Math.max(0,Number(data.retry_after)*1000);
  throw error;
 }
 return data;
}
async function discordBotRequestWithRetry(env,path,options={},maxAttempts=3){
 let lastError=null;
 for(let attempt=1;attempt<=maxAttempts;attempt++){
  try{return await discordBotRequest(env,path,options)}
  catch(error){
   lastError=error;
   const status=Number(error?.discordStatus||0),retryable=status===429||status===500||status===502||status===503||status===504;
   if(!retryable||attempt===maxAttempts)throw error;
   const delay=Math.min(4000,Math.max(400,Number(error?.retryAfterMs||0),400*Math.pow(2,attempt-1)));
   await new Promise(resolve=>setTimeout(resolve,delay));
  }
 }
 throw lastError||new Error('Discord API request failed');
}
function discordHtmlToMarkdown(html){
 let value=String(html||'').slice(0,16000);
 value=value.replace(/<(script|style|iframe|object|svg|math)\b[^>]*>[\s\S]*?<\/\1\s*>/gi,'').replace(/<!--([\s\S]*?)-->/g,'');
 value=value.replace(/<a\b[^>]*href\s*=\s*(['"])(.*?)\1[^>]*>([\s\S]*?)<\/a\s*>/gi,function(_,q,href,label){
  const target=String(href||'').trim(),text=String(label||'').replace(/<[^>]*>/g,'').trim();
  return /^https?:\/\//i.test(target)?'['+text+']('+target+')':text;
 });
 value=value.replace(/<(h[1-6])\b[^>]*>/gi,'\n**').replace(/<\/h[1-6]\s*>/gi,'**\n');
 value=value.replace(/<(strong|b)\b[^>]*>/gi,'**').replace(/<\/(strong|b)\s*>/gi,'**');
 value=value.replace(/<(em|i)\b[^>]*>/gi,'*').replace(/<\/(em|i)\s*>/gi,'*');
 value=value.replace(/<u\b[^>]*>/gi,'__').replace(/<\/u\s*>/gi,'__');
 value=value.replace(/<(s|del|strike)\b[^>]*>/gi,'~~').replace(/<\/(s|del|strike)\s*>/gi,'~~');
 value=value.replace(/<li\b[^>]*>/gi,'\n• ').replace(/<\/li\s*>/gi,'');
 value=value.replace(/<br\s*\/?\s*>/gi,'\n').replace(/<\/(p|div|section|article|blockquote|ul|ol|table|tr)\s*>/gi,'\n');
 value=value.replace(/<t[dh]\b[^>]*>/gi,' | ').replace(/<[^>]*>/g,'');
 value=value.replace(/&nbsp;/gi,' ').replace(/&amp;/gi,'&').replace(/&lt;/gi,'<').replace(/&gt;/gi,'>').replace(/&quot;/gi,'"').replace(/&#39;|&apos;/gi,"'");
 value=value.replace(/&#(\d+);/g,function(_,n){const cp=Number(n);return cp>=0&&cp<=0x10ffff?String.fromCodePoint(cp):''});
 value=value.replace(/&#x([0-9a-f]+);/gi,function(_,n){const cp=parseInt(n,16);return cp>=0&&cp<=0x10ffff?String.fromCodePoint(cp):''});
 return value.replace(/[\t ]+\n/g,'\n').replace(/\n{3,}/g,'\n\n').trim().slice(0,4000);
}
function discordCanManage(user){return !!user&&(user.role==='super_admin'||user.is_developer===true)}
function discordInternalMenus(){
 return {
  dashboard:'หน้าหลัก',finance:'การเงิน',contributions:'เงินสมทบสาขา',reimbursements:'เบิกจ่าย / ขออนุมัติ',
  projects:'โครงการและกิจกรรม',documents:'เอกสารและไฟล์',reports:'รายงาน',members:'สมาชิกและสิทธิ์',
  settings:'ตั้งค่าระบบ',audit:'ประวัติการดำเนินการ',announcements:'จัดการแจ้งเตือน',
  'pwa-install':'ติดตั้งแอป SSFinance','web-push-manager':'จัดการ Web Push',
  'security-2fa':'ความปลอดภัย: 2FA','security-email':'ความปลอดภัย: อีเมล','security-passkeys':'ความปลอดภัย: Passkey',
  'discord-account':'เชื่อมต่อบัญชี Discord'
 };
}
async function discordGetGuildChannels(env){
 const guildId=String(env.DISCORD_GUILD_ID||'').trim();
 if(!guildId)throw new Error('ยังไม่ได้ตั้งค่า Discord Guild ID');
 const channels=await discordBotRequest(env,'/guilds/'+encodeURIComponent(guildId)+'/channels');
 return (Array.isArray(channels)?channels:[]).filter(c=>[0,5].includes(Number(c.type))).map(c=>({id:String(c.id),name:String(c.name||'ห้องไม่มีชื่อ'),type:Number(c.type)})).sort((a,b)=>a.name.localeCompare(b.name,'th'));
}
async function discordSendAutomaticNotification(env,message){
 if(!env.DISCORD_BOT_TOKEN)throw new Error('ยังไม่ได้ตั้งค่า Discord Bot Token');
 const title=String(message?.title||'แจ้งเตือนจาก SSFinance').slice(0,256);
 const rawBody=String(message?.text||message?.subtitle||title).replace(/^\*SSFinance\s*\|[^\n]*\*\s*/i,'').trim();
 const search=title+' '+rawBody;let key='DISCORD_SYSTEM_CHANNEL_ID';
 if(message?.discordCategory==='finance')key='DISCORD_FINANCE_CHANNEL_ID';
 else if(message?.discordCategory==='members')key='DISCORD_MEMBERS_CHANNEL_ID';
 else if(message?.discordCategory!=='system'){
  if(/เงินสมทบ|เบิกจ่าย|การเงิน|ธุรกรรม|บัญชีธนาคาร|ชำระเงิน/i.test(search))key='DISCORD_FINANCE_CHANNEL_ID';
  else if(/สมาชิก|ผู้ใช้|บัญชีผู้ใช้|สมาชิกใหม่|เปลี่ยนสิทธิ์/i.test(search))key='DISCORD_MEMBERS_CHANNEL_ID';
 }
 let channelId=String(env[key]||'').trim(),fallback=false;
 if(!channelId&&key!=='DISCORD_SYSTEM_CHANNEL_ID'){
  channelId=String(env.DISCORD_SYSTEM_CHANNEL_ID||'').trim();
  fallback=!!channelId;
 }
 if(!channelId)throw new Error('ไม่ได้กำหนด Channel ID สำหรับ '+key+' และไม่มีห้องระบบสำรอง');
 if(!/^\d{15,22}$/.test(channelId))throw new Error('Channel ID ไม่ถูกต้องสำหรับ '+key);
 const description=discordHtmlToMarkdown(message?.mode==='card'?(message?.subtitle||''):rawBody).slice(0,4000);
 let remaining=Math.max(0,5800-title.length-description.length-40);
 const fields=[];
 for(const field of (Array.isArray(message?.fields)?message.fields:[]).slice(0,25)){
  if(remaining<8)break;
  const name=discordHtmlToMarkdown(String(field?.label||'รายละเอียด')).trim().slice(0,Math.min(256,remaining-2))||'รายละเอียด';
  const value=discordHtmlToMarkdown(String(field?.value??'—')).trim().slice(0,Math.min(1024,remaining-name.length-2))||'—';
  if(!value)break;
  fields.push({name,value,inline:field?.inline!==false});
  remaining-=name.length+value.length;
 }
 let color=0x760d35;
 if(typeof message?.color==='number'&&Number.isInteger(message.color)&&message.color>=0&&message.color<=0xffffff)color=message.color;
 else if(typeof message?.color==='string'&&/^#[0-9a-f]{6}$/i.test(message.color))color=parseInt(message.color.slice(1),16);
 const embed={title,description,color,footer:{text:'SSFinance'},timestamp:new Date().toISOString()};
 if(fields.length)embed.fields=fields;
 const payload={embeds:[embed],allowed_mentions:{parse:[]}};
 const sent=await discordBotRequestWithRetry(env,'/channels/'+encodeURIComponent(channelId)+'/messages',{method:'POST',body:payload},3);
 return {sent:true,channel_id:channelId,channel_key:fallback?'DISCORD_SYSTEM_CHANNEL_ID':key,fallback,message_id:String(sent?.id||'')};
}
function discordPaymentButtonComponents(){
 return [{type:1,components:[{type:2,style:1,label:'ชำระเงิน',custom_id:'ssfinance:payment:start'}]}];
}
function discordPaymentReturnUrl(env){
 const guild=String(env.DISCORD_GUILD_ID||''),channel=String(env.DISCORD_FINANCE_CHANNEL_ID||'');
 return guild&&channel?'https://discord.com/channels/'+encodeURIComponent(guild)+'/'+encodeURIComponent(channel):'https://discord.com/app';
}
async function discordSendUserMessage(env,discordUserId,payload){
 const id=String(discordUserId||'');if(!id)throw new Error('ไม่พบ Discord User ID');
 const dm=await discordBotRequest(env,'/users/@me/channels',{method:'POST',body:{recipient_id:id}});
 return await discordBotRequest(env,'/channels/'+encodeURIComponent(String(dm.id))+'/messages',{method:'POST',body:payload});
}
async function discordClaimReminderDelivery(env,runKey,type,recipientKey,discordUserId=''){
 await env.DB.prepare('INSERT OR IGNORE INTO discord_reminder_deliveries(run_key,delivery_type,recipient_key,discord_user_id,status) VALUES(?,?,?,? ,\'pending\')').bind(String(runKey),String(type),String(recipientKey),String(discordUserId||'')).run();
 const row=await env.DB.prepare('SELECT status FROM discord_reminder_deliveries WHERE run_key=? AND delivery_type=? AND recipient_key=?').bind(String(runKey),String(type),String(recipientKey)).first();
 return row?.status!=='sent';
}
async function discordFinishReminderDelivery(env,runKey,type,recipientKey,status,error=''){
 await env.DB.prepare('UPDATE discord_reminder_deliveries SET status=?,sent_at=CASE WHEN ?=\'sent\' THEN datetime(\'now\',\'+7 hours\') ELSE sent_at END,last_error=? WHERE run_key=? AND delivery_type=? AND recipient_key=?')
  .bind(status,status,String(error||'').slice(0,500),String(runKey),String(type),String(recipientKey)).run();
}
async function discordDeliverPaymentIntentResult(env,tokenHash,message){
 const intent=await env.DB.prepare('SELECT discord_user_id,interaction_token_enc,interaction_application_id,interaction_expires_at FROM discord_payment_intents WHERE token_hash=?').bind(String(tokenHash)).first();
 if(!intent)return {delivered:false,method:'none',error:'ไม่พบคำขอชำระเงิน'};
 let method='none',lastError='';
 if(intent.interaction_token_enc&&Number(intent.interaction_expires_at||0)>Math.floor(Date.now()/1000)){
  try{
   const stored=await decryptSecurityData(env,intent.interaction_token_enc);
   const appId=String(stored.application_id||intent.interaction_application_id||''),interactionToken=String(stored.token||'');
   if(appId&&interactionToken){
    const response=await fetch('https://discord.com/api/v10/webhooks/'+encodeURIComponent(appId)+'/'+encodeURIComponent(interactionToken)+'/messages/@original',{
     method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({content:String(message||'').slice(0,1900),embeds:[],components:[],allowed_mentions:{parse:[]}})
    });
    if(response.ok)method='ephemeral';
    else lastError='Interaction webhook HTTP '+response.status;
   }
  }catch(error){lastError=String(error?.message||error).slice(0,300)}
 }
 if(method!=='ephemeral'){
  try{
   await discordSendUserMessage(env,intent.discord_user_id,{
    content:String(message||'').slice(0,1800)+'\nกลับไปยังห้องแจ้งเตือนการเงิน: '+discordPaymentReturnUrl(env),
    allowed_mentions:{parse:[]}
   });
   method='dm';
  }catch(error){lastError=String(error?.message||error).slice(0,400)}
 }
 if(method!=='none')await env.DB.prepare('UPDATE discord_payment_intents SET interaction_token_enc=NULL,updated_at=CURRENT_TIMESTAMP WHERE token_hash=?').bind(String(tokenHash)).run();
 return {delivered:method!=='none',method,error:lastError};
}
async function discordSendContributionReminders(env,people,runKey,slot,source='automatic'){
 const list=Array.isArray(people)?people:[];
 if(!env.DISCORD_BOT_TOKEN)return {channel_sent:false,channel_summary_sent:false,channel_member_sent:0,channel_member_failed:0,channel_member_unlinked:0,dm_sent:0,dm_failed:0,skipped:true};
 const channelId=String(env.DISCORD_FINANCE_CHANNEL_ID||'').trim();
 let channelSummarySent=false,channelMemberSent=0,channelMemberFailed=0,channelMemberUnlinked=0,dmSent=0,dmFailed=0,channelError='',summaryError='';
 const recipients=[];
 for(const person of list){
  const linked=await env.DB.prepare('SELECT d.discord_user_id FROM user_discord_accounts d JOIN users u ON u.id=d.user_id WHERE d.user_id=? AND u.active=1').bind(person.user_id).first();
  const candidate=String(linked?.discord_user_id||'');
  const discordId=/^\d{15,22}$/.test(candidate)?candidate:'';
  recipients.push({person,discordId});
  if(!discordId)channelMemberUnlinked++;
 }
 if(channelId){
  const summaryClaimed=await discordClaimReminderDelivery(env,runKey,'channel',channelId,'');
  if(summaryClaimed){
   try{
    const title=source==='manual'?'แจ้งเตือนทวงเงินสมทบรายบุคคล':'แจ้งเตือนเงินสมทบค้างชำระอัตโนมัติ';
    const principal=list.reduce((sum,x)=>sum+Number(x.principal_due||0),0);
    const fees=list.reduce((sum,x)=>sum+Number(x.fee_due||0),0);
    const total=list.reduce((sum,x)=>sum+Number(x.total_due||0),0);
    const summaryDescription='ระบบพบสมาชิกค้างชำระ '+list.length+' คน\nเงินสมทบคงค้าง '+formatBahtAmount(principal)+'\nค่าปรับสะสม '+formatBahtAmount(fees)+'\nยอดรวมที่ต้องชำระ '+formatBahtAmount(total)+'\nรอบการแจ้งเตือน '+String(slot||'-')+'\nรายละเอียดรายบุคคลจะแสดงเป็นข้อความแยกสมาชิกด้านล่าง';
    await discordBotRequestWithRetry(env,'/channels/'+encodeURIComponent(channelId)+'/messages',{
     method:'POST',
     body:{embeds:[{title,description:summaryDescription,color:0x760d35,footer:{text:'SSFinance • รายงานแจ้งเตือนเงินสมทบ'},timestamp:new Date().toISOString()}],components:discordPaymentButtonComponents(),allowed_mentions:{parse:[]}}
    },3);
    channelSummarySent=true;
    await discordFinishReminderDelivery(env,runKey,'channel',channelId,'sent');
   }catch(error){
    summaryError=String(error?.message||error);
    await discordFinishReminderDelivery(env,runKey,'channel',channelId,'failed',summaryError);
   }
  }else channelSummarySent=true;
  for(const item of recipients){
   const person=item.person,key=String(person.user_id);
   const claimed=await discordClaimReminderDelivery(env,runKey,'channel-member',key,item.discordId);
   if(!claimed){channelMemberSent++;continue}
   try{
    const periodLines=(person.periods||[]).map(period=>{
     return '• '+String(period.title||'รอบเงินสมทบ')+' | เงินสมทบ '+formatBahtAmount(period.principal_due)+' | ค่าปรับ '+formatBahtAmount(period.fee_due)+' | รวม '+formatBahtAmount(period.total_due)+' | ครบกำหนด '+formatContributionDueText(period.due_at);
    });
    const details='เรียน คุณ '+String(person.name||'สมาชิก')+'\n'+periodLines.join('\n')+'\nยอดค้างรวมทุกงวด: '+formatBahtAmount(person.total_due)+'\nกรุณาเข้าสู่ระบบ SSFinance เพื่อตรวจสอบรายละเอียดและดำเนินการชำระเงิน';
    const content=item.discordId
     ?'<@'+item.discordId+'> แจ้งเตือนเงินสมทบค้างชำระ'
     :'แจ้งเตือนสมาชิก: '+String(person.name||'สมาชิก')+' (ยังไม่ได้เชื่อมบัญชี Discord จึงไม่สามารถแท็กแจ้งเตือนได้)';
    const allowedMentions={parse:[]};
    if(item.discordId)allowedMentions.users=[item.discordId];
    await discordBotRequestWithRetry(env,'/channels/'+encodeURIComponent(channelId)+'/messages',{
     method:'POST',
     body:{
      content,
      embeds:[{title:'แจ้งเตือนเงินสมทบค้างชำระ • '+String(person.name||'สมาชิก'),description:details.slice(0,3900),color:0x760d35,footer:{text:'SSFinance • แจ้งเตือนแยกสมาชิก'},timestamp:new Date().toISOString()}],
      components:discordPaymentButtonComponents(),
      allowed_mentions:allowedMentions
     }
    },3);
    await discordFinishReminderDelivery(env,runKey,'channel-member',key,'sent');
    channelMemberSent++;
   }catch(error){
    const reason=String(error?.message||error);
    channelError=channelError||reason;
    channelMemberFailed++;
    await discordFinishReminderDelivery(env,runKey,'channel-member',key,'failed',reason);
   }
  }
 }else channelError='ไม่ได้กำหนด Finance Discord Channel ID';
 const linkedRecipients=recipients.filter(item=>item.discordId);
 for(let i=0;i<linkedRecipients.length;i+=4){
  const group=linkedRecipients.slice(i,i+4);
  const results=await Promise.all(group.map(async item=>{
   const key=String(item.person.user_id);
   const claimed=await discordClaimReminderDelivery(env,runKey,'dm',key,item.discordId);
   if(!claimed)return 'sent';
   try{
    const periodLines=(item.person.periods||[]).slice(0,10).map(period=>{
     return 'รอบ '+String(period.title||'เงินสมทบ')+'\nเงินสมทบ: '+formatBahtAmount(period.principal_due)+'\nค่าปรับ: '+formatBahtAmount(period.fee_due)+'\nยอดรวม: '+formatBahtAmount(period.total_due)+'\nกำหนดชำระ: '+formatContributionDueText(period.due_at);
    });
    const message='เรียน คุณ '+String(item.person.name||'สมาชิก')+'\nขณะนี้ท่านยังมียอดเงินสมทบค้างชำระ\n\n'+periodLines.join('\n\n')+'\n\nยอดค้างรวมทุกงวด: '+formatBahtAmount(item.person.total_due)+'\nกรุณาเข้าสู่ระบบ SSFinance เพื่อตรวจสอบรายละเอียดและดำเนินการชำระเงิน';
    await discordSendUserMessage(env,item.discordId,{
     embeds:[{title:'แจ้งเตือนเงินสมทบค้างชำระ',description:message.slice(0,3800),color:0x760d35,footer:{text:'SSFinance Bot • แจ้งเตือนส่วนตัว'}}],
     components:discordPaymentButtonComponents(),allowed_mentions:{parse:[]}
    });
    await discordFinishReminderDelivery(env,runKey,'dm',key,'sent');
    return 'sent';
   }catch(error){
    await discordFinishReminderDelivery(env,runKey,'dm',key,'failed',String(error?.message||error));
    return 'failed';
   }
  }));
  dmSent+=results.filter(x=>x==='sent').length;
  dmFailed+=results.filter(x=>x==='failed').length;
 }
 const channelSent=!!channelId&&channelMemberSent===list.length&&channelMemberFailed===0;
 return {
  channel_sent:channelSent,
  channel_summary_sent:channelSummarySent,
  channel_member_sent:channelMemberSent,
  channel_member_failed:channelMemberFailed,
  channel_member_unlinked:channelMemberUnlinked,
  channel_error:channelError||summaryError,
  dm_sent:dmSent,
  dm_failed:dmFailed,
  recipients_linked:linkedRecipients.length,
  recipients_unlinked:recipients.length-linkedRecipients.length
 };
}
async function discordPostMessageWithFiles(env,channelId,payload,files=[]){
 if(!files.length)return await discordBotRequest(env,'/channels/'+encodeURIComponent(channelId)+'/messages',{method:'POST',body:payload});
 const form=new FormData(),attachments=files.map((file,index)=>({id:index,filename:file.filename,description:'ภาพประกอบรายงาน SSFinance'}));
 form.append('payload_json',JSON.stringify({...payload,attachments}));
 files.forEach((file,index)=>form.append('files['+index+']',new Blob([file.bytes],{type:file.contentType}),file.filename));
 return await discordBotRequest(env,'/channels/'+encodeURIComponent(channelId)+'/messages',{method:'POST',body:form});
}
async function discordReadR2FinanceFiles(env,objectKeys){
 const keys=[...new Set((Array.isArray(objectKeys)?objectKeys:[objectKeys]).map(x=>String(x||'')).filter(Boolean))].slice(0,10);
 const files=[];let totalBytes=0;
 for(const key of keys){
  try{
   const object=await env.FILES.get(key);
   if(!object){console.warn('Finance proof is missing from R2',{key:key.slice(0,180)});continue}
   const contentType=String(object.httpMetadata?.contentType||'application/octet-stream').toLowerCase();
   if(!contentType.startsWith('image/')&&contentType!=='application/pdf')continue;
   const bytes=await new Response(object.body).arrayBuffer();
   if(bytes.byteLength>8*1024*1024||totalBytes+bytes.byteLength>20*1024*1024){
    console.warn('Finance proof exceeds Discord attachment limits',{key:key.slice(0,180),size:bytes.byteLength});
    continue;
   }
   totalBytes+=bytes.byteLength;
   const base=key.split('/').pop()||'หลักฐาน';
   const filename=String(base).replace(/[^\wก-๙.() -]/g,'_').slice(0,100)||'proof';
   files.push({filename,contentType,bytes});
  }catch(error){console.error('Unable to read finance proof from R2',{key:key.slice(0,180),message:String(error?.message||error)})}
 }
 return files;
}
async function discordSendFinanceEvent(env,event,proofKeys=[]){
 if(!env.DISCORD_BOT_TOKEN)throw new Error('ยังไม่ได้ตั้งค่า Discord Bot Token');
 const channelId=String(env.DISCORD_FINANCE_CHANNEL_ID||'').trim();
 if(!/^\d{15,22}$/.test(channelId))throw new Error('ไม่ได้กำหนด Finance Discord Channel ID ที่ถูกต้อง');
 const title=String(event?.title||'แจ้งเตือนการเงิน SSFinance').slice(0,256);
 const description=discordHtmlToMarkdown(String(event?.description||'')).slice(0,3500);
 const fields=[];
 for(const field of (Array.isArray(event?.fields)?event.fields:[]).slice(0,25)){
  const name=discordHtmlToMarkdown(String(field?.label||field?.name||'รายละเอียด')).trim().slice(0,256)||'รายละเอียด';
  const value=discordHtmlToMarkdown(String(field?.value??'—')).trim().slice(0,1024)||'—';
  fields.push({name,value,inline:field?.inline!==false});
 }
 const files=await discordReadR2FinanceFiles(env,proofKeys);
 const embed={title,description,color:typeof event?.color==='number'?event.color:0x760d35,footer:{text:'SSFinance • ห้องแจ้งเตือนการเงิน'},timestamp:new Date().toISOString()};
 if(fields.length)embed.fields=fields;
 if(files.length)embed.image={url:'attachment://'+files[0].filename};
 const payload={embeds:[embed],allowed_mentions:{parse:[]}};
 const sent=files.length
  ?await discordPostMessageWithFiles(env,channelId,payload,files)
  :await discordBotRequestWithRetry(env,'/channels/'+encodeURIComponent(channelId)+'/messages',{method:'POST',body:payload},3);
 return {sent:true,channel_id:channelId,message_id:String(sent?.id||''),attachment_count:files.length};
}
function discordExtractModalFields(components,output={}){
 for(const item of Array.isArray(components)?components:[]){
  const child=item?.component||item;
  if(child?.custom_id){
   if(child.value!==undefined)output[child.custom_id]=child.value;
   else if(Array.isArray(child.values))output[child.custom_id]=child.values;
  }
  if(Array.isArray(item?.components))discordExtractModalFields(item.components,output);
  if(Array.isArray(child?.components))discordExtractModalFields(child.components,output);
 }
 return output;
}
async function discordReadInteractionFiles(interaction,customId){
 const fields=discordExtractModalFields(interaction.data?.components||[]),ids=Array.isArray(fields[customId])?fields[customId]:[];
 const resolved=interaction.data?.resolved?.attachments||{},files=[];let totalBytes=0;
 for(const id of ids.slice(0,10)){
  const meta=resolved[id];if(!meta)continue;
  const contentType=String(meta.content_type||'').toLowerCase();
  if(!contentType.startsWith('image/'))throw new Error('แนบได้เฉพาะไฟล์รูปภาพ');
  if(Number(meta.size||0)>8*1024*1024)throw new Error('รูปภาพมีขนาดใหญ่เกิน 8 MB');
  const source=String(meta.url||meta.proxy_url||'');let parsed;
  try{parsed=new URL(source)}catch(_){throw new Error('URL รูปภาพไม่ถูกต้อง')}
  if(!['cdn.discordapp.com','media.discordapp.net'].includes(parsed.hostname))throw new Error('แหล่งที่มาของรูปภาพไม่ถูกต้อง');
  const response=await fetch(source);if(!response.ok)throw new Error('ไม่สามารถอ่านรูปภาพที่แนบมาได้');
  const bytes=await response.arrayBuffer();if(bytes.byteLength>8*1024*1024)throw new Error('รูปภาพมีขนาดใหญ่เกิน 8 MB');totalBytes+=bytes.byteLength;if(totalBytes>20*1024*1024)throw new Error('รูปภาพทั้งหมดมีขนาดรวมเกิน 20 MB');
  const filename=String(meta.filename||'image').replace(/[^\wก-๙.() -]/g,'_').slice(0,100)||'image';
  files.push({filename,contentType,bytes});
 }
 return files;
}
async function discordUpdateInteractionOriginal(interaction,content){
 try{
  const appId=String(interaction.application_id||''),token=String(interaction.token||'');if(!appId||!token)return;
  await fetch('https://discord.com/api/v10/webhooks/'+encodeURIComponent(appId)+'/'+encodeURIComponent(token)+'/messages/@original',{
   method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({content:String(content||'').slice(0,1900),allowed_mentions:{parse:[]}})
  });
 }catch(error){console.error('Discord interaction acknowledgement update failed',{message:error?.message})}
}
async function discordInsertReport(env,discordUser,details){
 const discordId=String(discordUser.id||''),linked=await env.DB.prepare('SELECT a.user_id FROM user_discord_accounts a JOIN users u ON u.id=a.user_id WHERE a.discord_user_id=? AND u.active=1').bind(discordId).first();
 for(let attempt=0;attempt<25;attempt++){
  const random=crypto.getRandomValues(new Uint32Array(1))[0],code='SS'+String(10000+(random%90000)),id=crypto.randomUUID();
  try{
   await env.DB.prepare("INSERT INTO discord_reports(id,report_code,reporter_discord_id,reporter_discord_username,linked_user_id,details,status,public_channel_id,issues_channel_id) VALUES(?,?,?,?,?,?,'open',?,?)")
    .bind(id,code,discordId,String(discordUser.global_name||discordUser.username||'Discord User').slice(0,100),linked?.user_id||null,details,String(env.DISCORD_REPORT_CHANNEL_ID||''),String(env.DISCORD_ISSUES_CHANNEL_ID||'')).run();
   return {id,code,linkedUserId:linked?.user_id||null};
  }catch(error){if(/unique|constraint/i.test(String(error?.message||error)))continue;throw error}
 }
 throw new Error('ไม่สามารถสร้างรหัสรายงานที่ไม่ซ้ำได้ กรุณาลองใหม่');
}
async function discordCreateReport(env,interaction){
 const fields=discordExtractModalFields(interaction.data?.components||[]),details=String(fields.issue_description||'').trim();
 if(details.length<5)throw new Error('กรุณาระบุรายละเอียดปัญหาอย่างน้อย 5 ตัวอักษร');
 if(details.length>4000)throw new Error('รายละเอียดปัญหายาวเกินกำหนด');
 if(!env.DISCORD_REPORT_CHANNEL_ID||!env.DISCORD_ISSUES_CHANNEL_ID)throw new Error('ยังไม่ได้ตั้งค่าห้องรายงานปัญหาและห้องสำหรับ Admin');
 if(env.DISCORD_GUILD_ID&&String(interaction.guild_id||'')!==String(env.DISCORD_GUILD_ID))throw new Error('รายงานนี้มาจากเซิร์ฟเวอร์ที่ไม่ได้ตั้งค่าไว้');
 const files=await discordReadInteractionFiles(interaction,'issue_images'),discordUser=interaction.member?.user||interaction.user||{};
 if(!discordUser.id)throw new Error('ไม่พบข้อมูลผู้รายงาน');
 const record=await discordInsertReport(env,discordUser,details),reporter=String(discordUser.global_name||discordUser.username||'สมาชิก Discord');
 const issuePayload={
  embeds:[{title:'รายงานปัญหาใหม่ • '+record.code,description:details,color:0x760d35,fields:[
   {name:'ผู้รายงาน',value:reporter.slice(0,200),inline:true},
   {name:'Discord User ID',value:String(discordUser.id),inline:true},
   {name:'บัญชี SSFinance',value:record.linkedUserId?'เชื่อมต่อบัญชีแล้ว':'ยังไม่ได้เชื่อมต่อบัญชี',inline:true},
   {name:'สถานะ',value:'รอตรวจสอบ',inline:true}
  ],footer:{text:'SSFinance • ระบบรายงานปัญหา'},timestamp:new Date().toISOString()}],
  components:[{type:1,components:[{type:2,style:1,label:'ตอบกลับรายงาน',custom_id:'ssfinance:reply:'+record.id}]}],allowed_mentions:{parse:[]}
 };
 try{
  const issueMessage=await discordPostMessageWithFiles(env,String(env.DISCORD_ISSUES_CHANNEL_ID),issuePayload,files);
  await env.DB.prepare('UPDATE discord_reports SET issue_message_id=?,initial_attachments_json=?,updated_at=CURRENT_TIMESTAMP WHERE id=?').bind(String(issueMessage.id||''),JSON.stringify(issueMessage.attachments||[]),record.id).run();
  const publicMessage=await discordBotRequest(env,'/channels/'+encodeURIComponent(String(env.DISCORD_REPORT_CHANNEL_ID))+'/messages',{method:'POST',body:{
   embeds:[{title:'รับรายงานปัญหาเรียบร้อยแล้ว',description:'รหัสรายงานของคุณคือ **'+record.code+'**',color:0x248046,footer:{text:'SSFinance • ระบบรายงานปัญหา'},timestamp:new Date().toISOString()}],allowed_mentions:{parse:[]}
  }});
  await env.DB.prepare('UPDATE discord_reports SET public_message_id=?,updated_at=CURRENT_TIMESTAMP WHERE id=?').bind(String(publicMessage.id||''),record.id).run();
  return record;
 }catch(error){await env.DB.prepare("UPDATE discord_reports SET status='delivery_failed',updated_at=CURRENT_TIMESTAMP WHERE id=?").bind(record.id).run();throw error}
}
async function discordSendReportReply(env,interaction,reportId){
 const adminRole=String(env.DISCORD_ADMIN_ROLE_ID||''),roles=interaction.member?.roles||[];
 if(!adminRole||!roles.includes(adminRole))throw new Error('เฉพาะ Role Admin เท่านั้นที่ตอบกลับรายงานได้');
 if(String(interaction.channel_id||'')!==String(env.DISCORD_ISSUES_CHANNEL_ID||''))throw new Error('ไม่สามารถตอบกลับรายงานจากห้องนี้ได้');
 if(env.DISCORD_GUILD_ID&&String(interaction.guild_id||'')!==String(env.DISCORD_GUILD_ID))throw new Error('คำขอนี้มาจากเซิร์ฟเวอร์ที่ไม่ได้ตั้งค่าไว้');
 const report=await env.DB.prepare('SELECT * FROM discord_reports WHERE id=?').bind(reportId).first();if(!report)throw new Error('ไม่พบรายงานที่ต้องการตอบกลับ');
 const fields=discordExtractModalFields(interaction.data?.components||[]),details=String(fields.reply_details||'').trim();
 if(details.length<2)throw new Error('กรุณากรอกรายละเอียดคำตอบ');
 if(details.length>4000)throw new Error('รายละเอียดคำตอบยาวเกินกำหนด');
 const files=await discordReadInteractionFiles(interaction,'reply_images'),actor=interaction.member?.user||interaction.user||{};
 const linkedActor=await env.DB.prepare('SELECT user_id FROM user_discord_accounts WHERE discord_user_id=?').bind(String(actor.id||'')).first();
 let dmChannel=null,dmMessage=null,delivery='failed',deliveryError='';
 try{
  dmChannel=await discordBotRequest(env,'/users/@me/channels',{method:'POST',body:{recipient_id:String(report.reporter_discord_id)}});
  dmMessage=await discordPostMessageWithFiles(env,String(dmChannel.id),{
   embeds:[{title:'เจ้าหน้าที่ตอบกลับรายงาน '+report.report_code,description:details,color:0x248046,footer:{text:'SSFinance • ระบบรายงานปัญหา'},timestamp:new Date().toISOString()}],allowed_mentions:{parse:[]}
  },files);
  delivery='sent';
 }catch(error){deliveryError=String(error?.message||error).slice(0,500)}
 await env.DB.prepare('INSERT INTO discord_report_replies(id,report_id,responder_user_id,responder_discord_id,responder_discord_username,details,attachments_json,delivery_status,delivery_error,dm_channel_id,dm_message_id) VALUES(?,?,?,?,?,?,?,?,?,?,?)')
  .bind(crypto.randomUUID(),reportId,linkedActor?.user_id||null,String(actor.id||''),String(actor.global_name||actor.username||'Admin').slice(0,100),details,JSON.stringify(dmMessage?.attachments||[]),delivery,deliveryError,String(dmChannel?.id||''),String(dmMessage?.id||'')).run();
 if(delivery==='sent')await env.DB.prepare("UPDATE discord_reports SET status='answered',updated_at=CURRENT_TIMESTAMP WHERE id=?").bind(reportId).run();
 const logPayload={embeds:[{title:'การตอบกลับ '+report.report_code,description:details.slice(0,3500),color:delivery==='sent'?0x248046:0xc0392b,
  fields:[{name:'ผู้ตอบกลับ',value:String(actor.global_name||actor.username||'Admin').slice(0,200),inline:true},{name:'ผลการส่ง DM',value:delivery==='sent'?'ส่งถึงสมาชิกแล้ว':'ส่งไม่สำเร็จ: '+deliveryError.slice(0,800)}],
  footer:{text:'SSFinance • ประวัติการตอบกลับ'},timestamp:new Date().toISOString()}],allowed_mentions:{parse:[]}};
 try{
  const logPayloadWithReference={...logPayload};
  if(report.issue_message_id)logPayloadWithReference.message_reference={message_id:String(report.issue_message_id),fail_if_not_exists:false};
  await discordBotRequest(env,'/channels/'+encodeURIComponent(String(env.DISCORD_ISSUES_CHANNEL_ID))+'/messages',{method:'POST',body:logPayloadWithReference});
 }catch(error){console.error('Discord report internal reply log failed',{report:report.report_code,message:error?.message})}
 if(delivery!=='sent')throw new Error('บันทึกคำตอบแล้ว แต่ส่ง DM ให้ผู้รายงานไม่สำเร็จ: '+deliveryError);
 return report.report_code;
}
async function discordInteractionResponse(request,env,ctx){
 const raw=await request.text();if(!await verifyDiscordInteraction(raw,request,env))return new Response('Invalid request signature',{status:401});
 let interaction;try{interaction=JSON.parse(raw)}catch(_){return new Response('Invalid JSON',{status:400})}
 const respond=data=>new Response(JSON.stringify(data),{headers:{'Content-Type':'application/json'}});
 if(interaction.type===1)return respond({type:1});
 if([3,5].includes(Number(interaction.type))&&interaction.id){
  try{
   await env.DB.prepare('INSERT INTO discord_interaction_receipts(interaction_id,expires_at) VALUES(?,?)').bind(String(interaction.id),Math.floor(Date.now()/1000)+900).run();
   await env.DB.prepare('DELETE FROM discord_interaction_receipts WHERE expires_at<=?').bind(Math.floor(Date.now()/1000)).run();
  }catch(error){
   if(/unique|constraint/i.test(String(error?.message||error)))return respond({type:4,data:{content:'คำขอนี้ถูกดำเนินการไปแล้ว',flags:64}});
   throw error;
  }
 }
 if(interaction.type===3){
  const customId=String(interaction.data?.custom_id||'');
  if(customId==='ssfinance:payment:start'){
   const actor=interaction.member?.user||interaction.user||{},discordUserId=String(actor.id||'');
   if(!discordUserId)return respond({type:4,data:{content:'ไม่สามารถระบุบัญชี Discord ของท่านได้ กรุณาลองใหม่',flags:64}});
   const isDirectMessage=!interaction.guild_id;
   const allowedChannel=isDirectMessage||String(interaction.channel_id||'')===String(env.DISCORD_FINANCE_CHANNEL_ID||'');
   const allowedGuild=isDirectMessage||!env.DISCORD_GUILD_ID||String(interaction.guild_id||'')===String(env.DISCORD_GUILD_ID);
   if(!allowedChannel||!allowedGuild)return respond({type:4,data:{content:'ปุ่มชำระเงินนี้ใช้ได้จากห้องแจ้งเตือนการเงินหรือข้อความส่วนตัวจาก SSFinance Bot เท่านั้น',flags:64}});
   try{
    const token=discordBase64Url(crypto.getRandomValues(new Uint8Array(32))),tokenHash=await digest(token),now=Math.floor(Date.now()/1000);
    const interactionExpires=now+15*60,expires=now+30*60;
    const encrypted=await encryptSecurityData(env,{token:String(interaction.token||''),application_id:String(interaction.application_id||env.DISCORD_CLIENT_ID||''),expires_at:interactionExpires});
    await env.DB.prepare("INSERT INTO discord_payment_intents(token_hash,discord_user_id,interaction_token_enc,interaction_application_id,interaction_expires_at,expires_at,status) VALUES(?,?,?,?,?,?,'open')")
     .bind(tokenHash,discordUserId,encrypted,String(interaction.application_id||env.DISCORD_CLIENT_ID||''),interactionExpires,expires).run();
    const paymentUrl='https://ssfinance.mywebapp.website/?discord_payment='+encodeURIComponent(token);
    return respond({type:4,data:{
     content:'ระบบเตรียมรายการชำระเงินให้แล้ว กดปุ่มด้านล่างเพื่อเข้าสู่ระบบ SSFinance และตรวจสอบบัญชี Discord ก่อนชำระเงิน (ลิงก์มีอายุ 30 นาที)',
     flags:64,
     components:[{type:1,components:[{type:2,style:5,label:'เปิดหน้าเข้าสู่ระบบและชำระเงิน',url:paymentUrl}]}]
    }});
   }catch(error){
    console.error('Discord contribution payment intent create failed',{message:error?.message});
    return respond({type:4,data:{content:'ไม่สามารถเริ่มรายการชำระเงินได้ กรุณาลองกดปุ่มอีกครั้ง',flags:64}});
   }
  }
  if(customId==='ssfinance:report:open'){
   const validChannel=String(interaction.channel_id||'')===String(env.DISCORD_REPORT_CHANNEL_ID||''),validGuild=!env.DISCORD_GUILD_ID||String(interaction.guild_id||'')===String(env.DISCORD_GUILD_ID);
   if(!validChannel||!validGuild)return respond({type:4,data:{content:'ปุ่มรายงานปัญหานี้ไม่สามารถใช้งานในห้องนี้ได้',flags:64}});
   return respond({type:9,data:{custom_id:'ssfinance:report:submit',title:'รายงานปัญหา',components:[
    {type:18,label:'ปัญหาที่พบเจอ',description:'อธิบายสิ่งที่พบเจอให้ชัดเจน',component:{type:4,custom_id:'issue_description',style:2,min_length:5,max_length:4000,required:true,placeholder:'ระบุรายละเอียดปัญหาที่พบเจอ'}},
    {type:18,label:'แนบรูปภาพ',description:'แนบภาพหน้าจอได้สูงสุด 10 รูป (ไม่บังคับ)',component:{type:19,custom_id:'issue_images',min_values:0,max_values:10,required:false,file_types:['image']}}
   ]}});
  }
  const replyMatch=customId.match(/^ssfinance:reply:([0-9a-f-]{36})$/i);
  if(replyMatch){
   const allowed=String(interaction.channel_id||'')===String(env.DISCORD_ISSUES_CHANNEL_ID||'')&&(!env.DISCORD_GUILD_ID||String(interaction.guild_id||'')===String(env.DISCORD_GUILD_ID))&&String(env.DISCORD_ADMIN_ROLE_ID||'')!==''&&(interaction.member?.roles||[]).includes(String(env.DISCORD_ADMIN_ROLE_ID));
   if(!allowed)return respond({type:4,data:{content:'ไม่มีสิทธิ์ตอบกลับรายงานนี้',flags:64}});
   const report=await env.DB.prepare('SELECT id FROM discord_reports WHERE id=?').bind(replyMatch[1]).first();
   if(!report)return respond({type:4,data:{content:'ไม่พบรายงานที่ต้องการตอบกลับ',flags:64}});
   return respond({type:9,data:{custom_id:'ssfinance:reply:submit:'+replyMatch[1],title:'ตอบกลับรายงาน',components:[
    {type:18,label:'รายละเอียด',description:'ข้อความที่จะส่งกลับไปยังผู้รายงาน',component:{type:4,custom_id:'reply_details',style:2,min_length:2,max_length:4000,required:true,placeholder:'ระบุคำตอบหรือแนวทางแก้ไขปัญหา'}},
    {type:18,label:'แนบรูปเพิ่มเติม',description:'แนบรูปภาพประกอบได้สูงสุด 10 รูป (ไม่บังคับ)',component:{type:19,custom_id:'reply_images',min_values:0,max_values:10,required:false,file_types:['image']}}
   ]}});
  }
  return respond({type:4,data:{content:'ไม่พบคำสั่งที่ต้องการ',flags:64}});
 }
 if(interaction.type===5){
  const modalId=String(interaction.data?.custom_id||''),deferred=respond({type:5,data:{flags:64}});
  if(modalId==='ssfinance:report:submit'){
   const task=(async()=>{try{const record=await discordCreateReport(env,interaction);await discordUpdateInteractionOriginal(interaction,'ส่งรายงานเรียบร้อยแล้ว รหัสรายงานของคุณคือ '+record.code+' เจ้าหน้าที่จะตอบกลับผ่าน Discord DM');}catch(error){console.error('Discord report submit failed',{message:error?.message});await discordUpdateInteractionOriginal(interaction,'ไม่สามารถส่งรายงานได้: '+String(error?.message||'เกิดข้อผิดพลาด').slice(0,1400));}})();
   if(typeof ctx?.waitUntil==='function'){
    try{ctx.waitUntil(task)}
    catch(scheduleError){console.error('Discord report background scheduling failed; running inline',{modalId,message:scheduleError?.message||String(scheduleError)});await task}
   }else await task;
   return deferred;
  }
  const replyMatch=modalId.match(/^ssfinance:reply:submit:([0-9a-f-]{36})$/i);
  if(replyMatch){
   const task=(async()=>{try{const code=await discordSendReportReply(env,interaction,replyMatch[1]);await discordUpdateInteractionOriginal(interaction,'ส่งคำตอบของรายงาน '+code+' ไปยังผู้รายงานแล้ว');}catch(error){console.error('Discord report reply failed',{report_id:replyMatch[1],message:error?.message});await discordUpdateInteractionOriginal(interaction,'ไม่สามารถส่ง DM ได้: '+String(error?.message||'เกิดข้อผิดพลาด').slice(0,1400));}})();
   if(typeof ctx?.waitUntil==='function'){
    try{ctx.waitUntil(task)}
    catch(scheduleError){console.error('Discord report background scheduling failed; running inline',{modalId,message:scheduleError?.message||String(scheduleError)});await task}
   }else await task;
   return deferred;
  }
 }
 return respond({type:4,data:{content:'ไม่รองรับ Interaction ประเภทนี้',flags:64}});
}
async function ensureDiscordReportPanel(env){
 const reportChannel=String(env.DISCORD_REPORT_CHANNEL_ID||''),issuesChannel=String(env.DISCORD_ISSUES_CHANNEL_ID||'');
 if(!env.DISCORD_BOT_TOKEN||!reportChannel||!issuesChannel||!env.DISCORD_ADMIN_ROLE_ID||!env.DISCORD_PUBLIC_KEY)return {skipped:true};
 const old=await env.DB.prepare("SELECT value FROM settings WHERE key='discord_report_panel_message_id'").first();
 const oldChannel=await env.DB.prepare("SELECT value FROM settings WHERE key='discord_report_panel_channel_id'").first();
 const payload={
  embeds:[{title:'พบปัญหาการใช้งาน SSFinance?',description:'กดปุ่ม **รายงาน** เพื่อรายงานปัญหาการใช้งานระบบ หรือปัญหาอื่น ๆ\nรายละเอียดและรูปภาพจะถูกส่งไปยังทีม Admin ในห้องส่วนตัว',color:0x760d35,footer:{text:'SSFinance • Help Desk'}}],
  components:[{type:1,components:[{type:2,style:1,label:'รายงาน',custom_id:'ssfinance:report:open'}]}],
  allowed_mentions:{parse:[]}
 };
 if(old?.value&&oldChannel?.value===reportChannel){
  try{
   const message=await discordBotRequest(env,'/channels/'+encodeURIComponent(reportChannel)+'/messages/'+encodeURIComponent(old.value),{method:'PATCH',body:payload});
   return {updated:true,message_id:String(message.id||old.value)};
  }catch(error){
   const messageText=String(error?.message||error);
   if(!/Discord API 404:\s*Unknown Message/i.test(messageText))throw error;
   const replacementMessage=await discordBotRequest(env,'/channels/'+encodeURIComponent(reportChannel)+'/messages',{method:'POST',body:payload});
   await env.DB.batch([
    env.DB.prepare("INSERT INTO settings(key,value) VALUES('discord_report_panel_message_id',?) ON CONFLICT(key) DO UPDATE SET value=excluded.value").bind(String(replacementMessage.id)),
    env.DB.prepare("INSERT INTO settings(key,value) VALUES('discord_report_panel_channel_id',?) ON CONFLICT(key) DO UPDATE SET value=excluded.value").bind(reportChannel)
   ]);
   return {created:true,replaced:true,previous_message_id:old.value,message_id:String(replacementMessage.id)};
  }
 }
 const message=await discordBotRequest(env,'/channels/'+encodeURIComponent(reportChannel)+'/messages',{method:'POST',body:payload});
 await env.DB.batch([
  env.DB.prepare("INSERT INTO settings(key,value) VALUES('discord_report_panel_message_id',?) ON CONFLICT(key) DO UPDATE SET value=excluded.value").bind(String(message.id)),
  env.DB.prepare("INSERT INTO settings(key,value) VALUES('discord_report_panel_channel_id',?) ON CONFLICT(key) DO UPDATE SET value=excluded.value").bind(reportChannel)
 ]);
 return {created:true,message_id:String(message.id)};
}
function discordOAuthFail(url,message,paymentIntentHash=''){
 const target=new URL('/',url.origin);
 target.searchParams.set('discord_error',String(message||'Discord OAuth ไม่สำเร็จ').slice(0,240));
 if(paymentIntentHash)target.searchParams.set('discord_payment_ref',String(paymentIntentHash));
 return Response.redirect(target.toString(),303);
}
async function handleDiscordOAuthCallback(request,url,env){
 if(url.searchParams.get('error'))return discordOAuthFail(url,'คุณยกเลิกหรือไม่อนุญาตการเชื่อมต่อ Discord');
 const issuer=url.searchParams.get('iss');if(issuer!=='https://discord.com')return discordOAuthFail(url,'ไม่สามารถยืนยันผู้ให้บริการ Discord ได้');
 const code=String(url.searchParams.get('code')||''),state=String(url.searchParams.get('state')||'');
 if(!code||!state||state.length>200)return discordOAuthFail(url,'ข้อมูลยืนยัน Discord ไม่ครบถ้วน');
 const stateHash=await digest(state),stateRow=await env.DB.prepare('SELECT state_hash,user_id,flow,remember,code_verifier,expires_at,replace_existing,payment_intent_hash FROM discord_oauth_states WHERE state_hash=?').bind(stateHash).first();
 await env.DB.prepare('DELETE FROM discord_oauth_states WHERE state_hash=?').bind(stateHash).run();
 if(!stateRow||Number(stateRow.expires_at)<Math.floor(Date.now()/1000))return discordOAuthFail(url,'ลิงก์ยืนยัน Discord หมดอายุ กรุณาเริ่มใหม่');
 if(!env.DISCORD_CLIENT_ID||!env.DISCORD_CLIENT_SECRET)return discordOAuthFail(url,'ยังไม่ได้ตั้งค่า Discord OAuth2 Client ID และ Client Secret');
 const redirectUri=url.origin+'/api/discord/oauth/callback';
 const form=new URLSearchParams({client_id:String(env.DISCORD_CLIENT_ID),client_secret:String(env.DISCORD_CLIENT_SECRET),grant_type:'authorization_code',code,redirect_uri:redirectUri,code_verifier:String(stateRow.code_verifier)});
 const tokenResponse=await fetch('https://discord.com/api/v10/oauth2/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:form});
 const tokenData=await tokenResponse.json().catch(()=>({}));
 if(!tokenResponse.ok||!tokenData.access_token)return discordOAuthFail(url,'Discord ไม่อนุญาตการยืนยันตัวตน กรุณาลองอีกครั้ง');
 const userResponse=await fetch('https://discord.com/api/v10/users/@me',{headers:{Authorization:'Bearer '+tokenData.access_token}});
 const discordUser=await userResponse.json().catch(()=>({}));
 if(!userResponse.ok||!discordUser.id)return discordOAuthFail(url,'ไม่สามารถอ่านข้อมูลบัญชี Discord ได้');
 const discordId=String(discordUser.id),username=String(discordUser.username||'Discord User').slice(0,100);
 if(stateRow.flow==='link'){
  const target=await env.DB.prepare('SELECT id,active FROM users WHERE id=?').bind(stateRow.user_id).first();
  const paymentIntentHash=String(stateRow.payment_intent_hash||'');
  const replaceExisting=Number(stateRow.replace_existing)===1;
  if(!target||Number(target.active)!==1)return discordOAuthFail(url,'ไม่พบบัญชี SSFinance ที่กำลังเชื่อมต่อ',paymentIntentHash);
  if(paymentIntentHash){
   const intent=await env.DB.prepare("SELECT discord_user_id,status,expires_at,user_id FROM discord_payment_intents WHERE token_hash=?").bind(paymentIntentHash).first();
   if(!intent||intent.status!=='open'||Number(intent.expires_at)<=Math.floor(Date.now()/1000))return discordOAuthFail(url,'คำขอชำระเงินหมดอายุแล้ว กรุณาเริ่มรายการใหม่จาก Discord',paymentIntentHash);
   if(intent.user_id!==target.id)return discordOAuthFail(url,'คำขอชำระเงินนี้ไม่ตรงกับบัญชี SSFinance ที่กำลังเชื่อมต่อ',paymentIntentHash);
   if(String(intent.discord_user_id)!==discordId)return discordOAuthFail(url,'บัญชี Discord ที่เลือกไม่ตรงกับบัญชีต้นทางของรายการนี้ กรุณาเลือกบัญชี Discord ที่กดปุ่มชำระเงิน',paymentIntentHash);
  }
  const rows=(await env.DB.prepare('SELECT user_id,discord_user_id FROM user_discord_accounts WHERE user_id=? OR discord_user_id=?').bind(target.id,discordId).all()).results||[];
  const sameUser=rows.find(x=>x.user_id===target.id),sameDiscord=rows.find(x=>x.discord_user_id===discordId);
  if(sameDiscord&&sameDiscord.user_id!==target.id)return discordOAuthFail(url,'บัญชี Discord นี้เชื่อมต่อกับบัญชี SSFinance อื่นแล้ว ไม่สามารถนำมาแทนบัญชีนี้ได้',paymentIntentHash);
  if(sameUser&&sameUser.discord_user_id!==discordId&&!replaceExisting)return discordOAuthFail(url,'บัญชี SSFinance นี้เชื่อมต่อกับ Discord อื่นอยู่แล้ว กรุณาเลือกเปลี่ยนบัญชีที่เชื่อมต่อ',paymentIntentHash);
  const previousDiscordId=sameUser?.discord_user_id||'';
  await env.DB.prepare('INSERT INTO user_discord_accounts(user_id,discord_user_id,username,global_name,avatar) VALUES(?,?,?,?,?) ON CONFLICT(user_id) DO UPDATE SET discord_user_id=excluded.discord_user_id,username=excluded.username,global_name=excluded.global_name,avatar=excluded.avatar,linked_at=CURRENT_TIMESTAMP')
   .bind(target.id,discordId,username,String(discordUser.global_name||''),String(discordUser.avatar||'')).run();
  await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id,details) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),target.id,previousDiscordId&&previousDiscordId!==discordId?'replace_link':'link','discord_account',target.id,JSON.stringify({discord_user_id:discordId,previous_discord_user_id:previousDiscordId||null,payment_flow:!!paymentIntentHash})).run();
  const targetUrl=new URL('/',url.origin);
  if(paymentIntentHash)targetUrl.searchParams.set('discord_payment_ref',paymentIntentHash);
  else targetUrl.searchParams.set('discord_link','success');
  return Response.redirect(targetUrl.toString(),303);
 }
 const paymentIntentHash=String(stateRow.payment_intent_hash||'');
 const user=await env.DB.prepare('SELECT u.* FROM user_discord_accounts d JOIN users u ON u.id=d.user_id WHERE d.discord_user_id=? AND u.active=1').bind(discordId).first();
 if(!user)return discordOAuthFail(url,'ยังไม่พบบัญชี SSFinance ที่เชื่อมต่อกับ Discord นี้ กรุณาเข้าสู่ระบบด้วยบัญชีเดิมแล้วเชื่อมต่อ Discord ก่อน',paymentIntentHash);
 if(paymentIntentHash){
  const intent=await env.DB.prepare("SELECT discord_user_id,status,expires_at,user_id FROM discord_payment_intents WHERE token_hash=?").bind(paymentIntentHash).first();
  if(!intent||intent.status!=='open'||Number(intent.expires_at)<=Math.floor(Date.now()/1000))return discordOAuthFail(url,'คำขอชำระเงินหมดอายุแล้ว กรุณาเริ่มรายการใหม่จาก Discord',paymentIntentHash);
  if(String(intent.discord_user_id)!==discordId)return discordOAuthFail(url,'บัญชี Discord ที่ใช้เข้าสู่ระบบไม่ตรงกับบัญชีต้นทางของรายการชำระเงิน',paymentIntentHash);
  if(intent.user_id&&intent.user_id!==user.id)return discordOAuthFail(url,'คำขอชำระเงินนี้ถูกเปิดด้วยบัญชี SSFinance อื่นแล้ว',paymentIntentHash);
  const claimed=await env.DB.prepare("UPDATE discord_payment_intents SET user_id=COALESCE(user_id,?),updated_at=CURRENT_TIMESTAMP WHERE token_hash=? AND status='open' AND (user_id IS NULL OR user_id=?)").bind(user.id,paymentIntentHash,user.id).run();
  if((claimed.meta?.changes||0)!==1)return discordOAuthFail(url,'คำขอชำระเงินนี้ถูกผูกกับบัญชีอื่นแล้ว',paymentIntentHash);
 }
 const factor=await env.DB.prepare('SELECT totp_enabled,totp_secret_enc FROM user_security_settings WHERE user_id=?').bind(user.id).first();
 if(Number(factor?.totp_enabled)===1&&factor?.totp_secret_enc){
  const challengeToken=crypto.randomUUID()+crypto.randomUUID(),expires=Math.floor(Date.now()/1000)+300;
  await env.DB.prepare('DELETE FROM login_2fa_challenges WHERE user_id=?').bind(user.id).run();
  await env.DB.prepare('INSERT INTO login_2fa_challenges(token_hash,user_id,remember,expires_at) VALUES(?,?,?,?)').bind(await digest(challengeToken),user.id,Number(stateRow.remember)===1?1:0,expires).run();
  const targetUrl=new URL('/',url.origin);targetUrl.searchParams.set('discord_2fa',challengeToken);if(paymentIntentHash)targetUrl.searchParams.set('discord_payment_ref',paymentIntentHash);return Response.redirect(targetUrl.toString(),303);
 }
 const session=await createLoginSessionResponse(env,user,Number(stateRow.remember)===1),headers=new Headers(session.headers);
 const targetUrl=new URL('/',url.origin);targetUrl.searchParams.set('login','success');if(paymentIntentHash)targetUrl.searchParams.set('discord_payment_ref',paymentIntentHash);
 headers.set('Location',targetUrl.toString());headers.set('Cache-Control','no-store');return new Response(null,{status:303,headers});
}

const YEAR_DATA_TABLES=['bank_accounts','projects','contribution_periods','contribution_period_exclusions','transactions','contribution_payments','reimbursement_requests','reimbursement_approvals','documents','notifications','audit_logs','file_attachments'];
const YEAR_DELETE_ORDER=['file_attachments','contribution_period_exclusions','contribution_payments','reimbursement_approvals','reimbursement_requests','transactions','documents','contribution_periods','projects','notifications','audit_logs','bank_accounts'];
const YEAR_INSERT_ORDER=['bank_accounts','projects','contribution_periods','contribution_period_exclusions','transactions','contribution_payments','reimbursement_requests','reimbursement_approvals','documents','notifications','audit_logs','file_attachments'];
const YEAR_SETTING_KEYS=['contribution_amount','contribution_due_day','contribution_due_time','late_fee_per_day','contribution_bank_account_id'];
async function yearSetting(env,key,fallback=''){const row=await env.DB.prepare('SELECT value FROM settings WHERE key=?').bind(key).first();return row?.value??fallback}
async function putYearSetting(env,key,value){await env.DB.prepare('INSERT INTO settings(key,value) VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value').bind(key,String(value)).run()}
async function updateYearJob(env,id,patch){const fields=Object.keys(patch),sql='UPDATE financial_year_jobs SET '+fields.map(k=>k+'=?').join(',')+',updated_at=CURRENT_TIMESTAMP WHERE id=?';await env.DB.prepare(sql).bind(...fields.map(k=>patch[k]),id).run()}
async function captureYearData(env,year){
 const tables={};
 for(const name of YEAR_DATA_TABLES){const result=await env.DB.prepare('SELECT * FROM '+name).all();tables[name]=result.results||[]}
 const settingRows=await env.DB.prepare('SELECT key,value FROM settings WHERE key IN ('+YEAR_SETTING_KEYS.map(()=>'?').join(',')+')').bind(...YEAR_SETTING_KEYS).all();
 const users=await env.DB.prepare('SELECT id,username,display_name,student_id,role,active,created_at FROM users ORDER BY username').all();
 return {format_version:1,year:Number(year),created_at:new Date().toISOString(),tables,year_settings:Object.fromEntries((settingRows.results||[]).map(x=>[x.key,x.value])),users_snapshot:users.results||[]};
}
async function encodeYearArchive(data){
 const raw=new TextEncoder().encode(JSON.stringify(data));
 const digest=await crypto.subtle.digest('SHA-256',raw);
 const checksum=[...new Uint8Array(digest)].map(x=>x.toString(16).padStart(2,'0')).join('');
 const stream=new Blob([raw]).stream().pipeThrough(new CompressionStream('gzip'));
 const compressed=await new Response(stream).arrayBuffer();
 return {rawBytes:raw.byteLength,bytes:compressed,checksum};
}
async function decodeYearArchive(env,key){
 const object=await env.FILES.get(key);if(!object)return null;
 const compressed=await object.arrayBuffer();
 const raw=await new Response(new Blob([compressed]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
 const bytes=new Uint8Array(raw),digest=await crypto.subtle.digest('SHA-256',bytes),checksum=[...new Uint8Array(digest)].map(x=>x.toString(16).padStart(2,'0')).join('');
 const data=JSON.parse(new TextDecoder().decode(bytes));
 return {data,checksum,size:compressed.byteLength};
}
async function writeYearArchive(env,year,data,actorId){
 const encoded=await encodeYearArchive(data),key='financial-years/'+String(year)+'/archive-v1-'+Date.now()+'-'+crypto.randomUUID()+'.json.gz';
 await env.FILES.put(key,encoded.bytes,{httpMetadata:{contentType:'application/gzip',cacheControl:'private, no-store',contentDisposition:'attachment; filename="ssfinance-year-'+year+'.json.gz"'}});
 const rowCounts=Object.fromEntries(YEAR_DATA_TABLES.map(t=>[t,(data.tables?.[t]||[]).length]));
 await env.DB.prepare('INSERT INTO financial_year_archives(year,archive_key,checksum,row_counts,archived_by,archived_at,format_version) VALUES(?,?,?,?,?,CURRENT_TIMESTAMP,1) ON CONFLICT(year) DO UPDATE SET archive_key=excluded.archive_key,checksum=excluded.checksum,row_counts=excluded.row_counts,archived_by=excluded.archived_by,archived_at=CURRENT_TIMESTAMP,format_version=1').bind(Number(year),key,encoded.checksum,JSON.stringify(rowCounts),actorId||null).run();
 return {key,checksum:encoded.checksum,rowCounts,rawBytes:encoded.rawBytes,compressedBytes:encoded.bytes.byteLength};
}
function freshYearDataFrom(source,targetYear){
 const tables={};for(const name of YEAR_DATA_TABLES)tables[name]=[];
 const accounts=(source.tables?.bank_accounts||[]).map(a=>{
  let balance=Number(a.opening_balance||0);
  for(const tx of source.tables?.transactions||[])if(tx.account_id===a.id){
   if(['income','contribution','transfer_in'].includes(tx.type))balance+=Number(tx.amount||0);
   else if(['expense','transfer_out'].includes(tx.type))balance-=Number(tx.amount||0);
  }
  return {...a,opening_balance:balance};
 });
 tables.bank_accounts=accounts;
 return {format_version:1,year:Number(targetYear),created_at:new Date().toISOString(),tables,year_settings:{contribution_amount:'0',contribution_due_day:'1',contribution_due_time:'23:59',late_fee_per_day:'5'},users_snapshot:source.users_snapshot||[]};
}
async function replaceLiveYearData(env,data,jobId){
 await env.DB.batch(YEAR_DELETE_ORDER.map(name=>env.DB.prepare('DELETE FROM '+name)));
 let inserted=0,total=YEAR_INSERT_ORDER.reduce((n,t)=>n+(data.tables?.[t]||[]).length,0),batch=[];
 const flush=async table=>{
  if(!batch.length)return;
  const count=batch.length;await env.DB.batch(batch);batch=[];inserted+=count;
  if(jobId)await updateYearJob(env,jobId,{progress:Math.min(88,40+Math.floor(inserted/Math.max(total,1)*48)),phase:'restoring',message:'กำลังกู้คืนข้อมูล '+table+' ('+inserted+'/'+total+')'});
 };
 for(const table of YEAR_INSERT_ORDER){
  for(const row of (data.tables?.[table]||[])){
   const columns=Object.keys(row);if(!columns.length)continue;
   if(columns.some(k=>!/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(k)))throw new Error('ข้อมูล Archive มีชื่อคอลัมน์ไม่ถูกต้อง');
   const sql='INSERT INTO '+table+' ('+columns.join(',')+') VALUES ('+columns.map(()=>'?').join(',')+')';
   batch.push(env.DB.prepare(sql).bind(...columns.map(k=>row[k]===undefined?null:row[k])));
   if(batch.length>=40)await flush(table);
  }
  await flush(table);
 }
 for(const key of YEAR_SETTING_KEYS)if(data.year_settings&&Object.prototype.hasOwnProperty.call(data.year_settings,key))await putYearSetting(env,key,data.year_settings[key]);
 return {inserted,total};
}
async function runYearSwitch(env,jobId,actorId,targetYear){
 let sourceYear=null,previousNotice=null,sourceSnapshot=null,archiveSaved=false;
 try{
  sourceYear=Number(await yearSetting(env,'current_financial_year','2569'));previousNotice=await yearSetting(env,'year_notice','');
  await updateYearJob(env,jobId,{status:'running',phase:'snapshot',progress:5,message:'กำลังสำรองข้อมูลปีการเงิน '+sourceYear});
  await new Promise(resolve=>setTimeout(resolve,500));
  sourceSnapshot=await captureYearData(env,sourceYear);
  const saved=await writeYearArchive(env,sourceYear,sourceSnapshot,actorId);archiveSaved=true;
  await updateYearJob(env,jobId,{progress:25,phase:'archive_saved',message:'สำรองข้อมูลปี '+sourceYear+' ครบถ้วนแล้ว'});
  let targetData=null;
  const archive=await env.DB.prepare('SELECT archive_key,checksum FROM financial_year_archives WHERE year=?').bind(targetYear).first();
  if(archive){await updateYearJob(env,jobId,{progress:32,phase:'reading_archive',message:'กำลังตรวจสอบคลังข้อมูลปี '+targetYear});const decoded=await decodeYearArchive(env,archive.archive_key);if(!decoded||decoded.checksum!==archive.checksum||Number(decoded.data.year)!==Number(targetYear))throw new Error('ตรวจสอบความถูกต้องของคลังข้อมูลปี '+targetYear+' ไม่ผ่าน');targetData=decoded.data}
  else targetData=freshYearDataFrom(sourceSnapshot,targetYear);
  await updateYearJob(env,jobId,{progress:40,phase:'restoring',message:'กำลังเตรียมข้อมูลปี '+targetYear});
  const restored=await replaceLiveYearData(env,targetData,jobId);
  await env.DB.prepare("UPDATE financial_years SET status='archived' WHERE year=?").bind(sourceYear).run();
  await env.DB.prepare("INSERT INTO financial_years(year,status,created_by,published_at) VALUES(?,'active',?,CURRENT_TIMESTAMP) ON CONFLICT(year) DO UPDATE SET status='active',published_at=CURRENT_TIMESTAMP").bind(targetYear,actorId).run();
  const notice={version:crypto.randomUUID(),from_year:sourceYear,to_year:targetYear,published_at:new Date().toISOString(),published_by:actorId};
  await env.DB.batch([
   env.DB.prepare("INSERT INTO settings(key,value) VALUES('current_financial_year',?) ON CONFLICT(key) DO UPDATE SET value=excluded.value").bind(String(targetYear)),
   env.DB.prepare("INSERT INTO settings(key,value) VALUES('year_notice',?) ON CONFLICT(key) DO UPDATE SET value=excluded.value").bind(JSON.stringify(notice)),
   env.DB.prepare("INSERT INTO settings(key,value) VALUES('year_switch_lock','') ON CONFLICT(key) DO UPDATE SET value=''"),
   env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id,details) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),actorId,'publish','financial_year',String(targetYear),JSON.stringify({from_year:sourceYear,to_year:targetYear,archive_checksum:saved.checksum,restored_rows:restored.inserted}))
  ]);
  await updateYearJob(env,jobId,{status:'completed',phase:'complete',progress:100,message:'เผยแพร่ปีการเงิน พ.ศ. '+targetYear+' เรียบร้อยแล้ว',error:null});
 }catch(error){
  console.error('Financial year switch failed',jobId,error);
  try{await putYearSetting(env,'year_switch_lock',jobId);if(sourceSnapshot&&archiveSaved)await replaceLiveYearData(env,sourceSnapshot,null);if(sourceYear!==null)await putYearSetting(env,'current_financial_year',String(sourceYear));if(previousNotice!==null)await putYearSetting(env,'year_notice',previousNotice);await putYearSetting(env,'year_switch_lock','');if(sourceYear!==null)await env.DB.prepare("UPDATE financial_years SET status='active' WHERE year=?").bind(sourceYear).run();await env.DB.prepare("UPDATE financial_years SET status=CASE WHEN EXISTS(SELECT 1 FROM financial_year_archives WHERE year=?) THEN 'archived' ELSE 'available' END WHERE year=?").bind(targetYear,targetYear).run()}
  catch(rollbackError){console.error('Financial year rollback failed; maintenance lock retained',rollbackError)}
  await updateYearJob(env,jobId,{status:'failed',phase:'failed',progress:0,message:'ไม่สามารถเปลี่ยนปีการเงินได้ ระบบได้พยายามคืนข้อมูลปีเดิม',error:String(error?.message||error)});
 }
}


function b64BytesToArray(value){
 const binary=atob(String(value||'')),out=new Uint8Array(binary.length);
 for(let i=0;i<binary.length;i++)out[i]=binary.charCodeAt(i);
 return out;
}
function bytesToB64(value){
 let binary='';for(const byte of value)binary+=String.fromCharCode(byte);
 return btoa(binary);
}
function b64Url(value){
 return bytesToB64(new TextEncoder().encode(value)).replace(/=/g,'').replace(/\+/g,'-').replace(/\//g,'_');
}
function formatBahtAmount(cents){
 return (Number(cents||0)/100).toLocaleString('th-TH',{minimumFractionDigits:2,maximumFractionDigits:2})+' บาท';
}
function formatContributionDueText(value){
 const raw=String(value||'').trim();
 if(!raw)return 'ไม่ระบุกำหนดชำระ';
 const date=raw.slice(0,10),time=raw.slice(11,16),parts=date.split('-');
 const dateText=parts.length===3&&parts.every(Boolean)?parts[2]+'/'+parts[1]+'/'+String(Number(parts[0])+543):date;
 return dateText+(time?' เวลา '+time+' น.':'');
}
function financeBangkokTimestamp(value=new Date()){
 return new Date(value).toLocaleString('th-TH',{timeZone:'Asia/Bangkok',dateStyle:'medium',timeStyle:'short'});
}
function isoBangkokDay(date=new Date()){
 return new Date(date.getTime()+7*60*60*1000).toISOString().slice(0,10);
}
function isoDayDiff(start,end){
 if(!start||!end)return 0;
 const a=Date.parse(String(start).slice(0,10)+'T00:00:00Z'),b=Date.parse(String(end).slice(0,10)+'T00:00:00Z');
 return Number.isFinite(a)&&Number.isFinite(b)?Math.max(0,Math.floor((b-a)/86400000)):0;
}
function isoAddDays(value,days){
 const date=new Date(String(value).slice(0,10)+'T00:00:00Z');date.setUTCDate(date.getUTCDate()+days);
 return date.toISOString().slice(0,10);
}
function dbUtcToBangkokDate(value){
 if(!value)return '';
 const raw=String(value);
 const date=new Date(/[zZ]|[+-][0-9]{2}:?[0-9]{2}$/.test(raw)?raw:raw.replace(' ','T')+'Z');
 if(Number.isNaN(date.getTime()))return raw.slice(0,10);
 const parts=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Bangkok',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(date);
 const get=type=>parts.find(part=>part.type===type)?.value||'';
 return get('year')+'-'+get('month')+'-'+get('day');
}
function contributionDebt(period,payments,asOf=isoBangkokDay()){
 const list=(payments||[]).filter(payment=>payment.period_id===period.id);
 const approvedRows=list.filter(payment=>payment.status==='approved');
 const pendingRows=list.filter(payment=>payment.status==='pending');
 const approved=approvedRows.reduce((sum,payment)=>sum+Number(payment.amount||0),0);
 const pendingTotal=pendingRows.reduce((sum,payment)=>sum+Number(payment.amount||0),0);
 const settledRows=approvedRows.filter(payment=>payment.settled_at).sort((a,b)=>String(a.settled_at).localeCompare(String(b.settled_at)));
 const settledAt=settledRows.length?settledRows[settledRows.length-1].settled_at:null;
 const cutoff=settledAt?String(settledAt).slice(0,10):asOf;
 const dueDate=String(period.due_at||'').slice(0,10);
 const calendarLateDays=isoDayDiff(dueDate,cutoff);
 const intervals=[];
 for(const payment of list){
  const submittedDate=dbUtcToBangkokDate(payment.submitted_at);
  if(!submittedDate)continue;
  const reviewedDate=payment.status==='pending'?cutoff:(payment.reviewed_at?String(payment.reviewed_at).slice(0,10):'');
  if(!reviewedDate)continue;
  const pauseFrom=isoAddDays(submittedDate,-1),start=pauseFrom>dueDate?pauseFrom:dueDate;
  const end=reviewedDate<cutoff?reviewedDate:cutoff;
  if(end>start)intervals.push({start,end});
 }
 intervals.sort((a,b)=>a.start.localeCompare(b.start)||a.end.localeCompare(b.end));
 let pausedDays=0,activeInterval=null;
 for(const interval of intervals){
  if(!activeInterval){activeInterval={...interval};continue}
  if(interval.start<=activeInterval.end){if(interval.end>activeInterval.end)activeInterval.end=interval.end}
  else{pausedDays+=isoDayDiff(activeInterval.start,activeInterval.end);activeInterval={...interval}}
 }
 if(activeInterval)pausedDays+=isoDayDiff(activeInterval.start,activeInterval.end);
 const lateDays=Math.max(0,calendarLateDays-pausedDays);
 const accruedFee=lateDays*Number(period.late_fee_per_day||0);
 const principal=Math.max(0,Number(period.amount||0));
 const principalPaid=Math.min(principal,approved);
 const principalDue=Math.max(0,principal-principalPaid);
 const feePaid=Math.max(0,approved-principal);
 const feeDue=Math.max(0,accruedFee-feePaid);
 const totalDue=principalDue+feeDue;
 return {approved,pending:pendingTotal,pendingReview:pendingRows.length>0,principalDue,accruedFee,feePaid,feeDue,totalDue,lateDays,settledAt,settled:!!settledAt};
}
async function ensureContributionSettledAt(env,period,userId,payments,asOf=isoBangkokDay()){
 const debt=contributionDebt(period,payments,asOf);
 if(!debt.settledAt&&debt.totalDue===0){
  const latest=(payments||[]).filter(x=>x.period_id===period.id&&x.user_id===userId&&x.status==='approved').sort((a,b)=>String(b.reviewed_at||b.submitted_at).localeCompare(String(a.reviewed_at||a.submitted_at)))[0];
  if(latest){
   await env.DB.prepare("UPDATE contribution_payments SET settled_at=COALESCE(settled_at,datetime('now','+7 hours')) WHERE id=?").bind(latest.id).run();
   return {...debt,settledAt:asOf,settled:true};
  }
 }
 return debt;
}
async function hardDeleteContributionPayments(env,payments){
 const rows=Array.isArray(payments)?payments:[];
 const ids=[...new Set(rows.map(x=>String(x.id||'')).filter(Boolean))];
 if(!ids.length)return {payments:0,transactions:0};
 const paymentMarks=ids.map(()=>'?').join(',');
 const descriptions=ids.map(id=>'เงินสมทบสาขา '+id);
 const txResult=await env.DB.prepare("SELECT id,proof_key FROM transactions WHERE type='contribution' AND description IN ("+descriptions.map(()=>'?').join(',')+")").bind(...descriptions).all();
 const transactions=txResult.results||[],txIds=transactions.map(x=>String(x.id));
 const entityIds=[...ids,...txIds],keys=new Set();
 for(const row of rows)if(row.proof_key)keys.add(row.proof_key);
 for(const row of transactions)if(row.proof_key)keys.add(row.proof_key);
 const files=await env.DB.prepare("SELECT object_key FROM file_attachments WHERE entity_id IN ("+entityIds.map(()=>'?').join(',')+")").bind(...entityIds).all();
 for(const row of files.results||[])if(row.object_key)keys.add(row.object_key);
 for(const key of keys)try{await env.FILES.delete(key)}catch(error){console.warn('Unable to delete contribution proof',error?.message||error)}
 const statements=[
  env.DB.prepare("DELETE FROM audit_logs WHERE entity='contribution_payment' AND entity_id IN ("+paymentMarks+")").bind(...ids),
  env.DB.prepare("DELETE FROM file_attachments WHERE entity_id IN ("+entityIds.map(()=>'?').join(',')+")").bind(...entityIds),
  env.DB.prepare("DELETE FROM contribution_payments WHERE id IN ("+paymentMarks+")").bind(...ids)
 ];
 if(txIds.length){
  const txMarks=txIds.map(()=>'?').join(',');
  statements.splice(1,0,env.DB.prepare("DELETE FROM audit_logs WHERE entity='transaction' AND entity_id IN ("+txMarks+")").bind(...txIds));
  statements.splice(2,0,env.DB.prepare("DELETE FROM transactions WHERE id IN ("+txMarks+")").bind(...txIds));
 }
 await env.DB.batch(statements);
 await env.DB.prepare("DELETE FROM notifications WHERE user_id IS NULL AND title='มีรายการเงินสมทบส่งตรวจสอบ' AND NOT EXISTS (SELECT 1 FROM contribution_payments WHERE status='pending')").run();
 return {payments:ids.length,transactions:txIds.length};
}
function legalPageDefaults(){return {"terms":"<h1>ข้อกำหนดและเงื่อนไขการใช้บริการ SSFinance</h1>\n<p><strong>วันมีผลใช้บังคับ:</strong> ใช้ตั้งแต่วันที่หน่วยงานประกาศเผยแพร่ฉบับนี้</p>\n<div class=\"notice\"><strong>โปรดตรวจสอบก่อนเผยแพร่:</strong> กรุณาระบุชื่อเต็มของหน่วยงานหรือผู้ให้บริการ ที่อยู่ และช่องทางติดต่อในหน้า Support และ Privacy Policy ให้ครบถ้วน และให้ผู้มีอำนาจของหน่วยงานตรวจทานเอกสารนี้ก่อนนำไปใช้จริง</div>\n<h2>1. บทนำและการยอมรับข้อกำหนด</h2>\n<p>ระบบ SSFinance (“ระบบ” หรือ “บริการ”) เป็นระบบสารสนเทศสำหรับสนับสนุนการบริหารจัดการข้อมูลทางการเงินและการดำเนินงานของสาขาสังคม เช่น การบันทึกรายรับและรายจ่าย การจัดการบัญชีหรือแหล่งเงิน การติดตามเงินสมทบ การยื่นและพิจารณาคำขอเบิกจ่าย การจัดการโครงการ เอกสาร หลักฐาน และการแจ้งเตือนผ่านบริการที่เชื่อมต่อ ผู้ที่เข้าสู่ระบบหรือใช้บริการถือว่าได้รับทราบข้อกำหนดนี้แล้ว หากไม่ยอมรับข้อกำหนด โปรดงดใช้บริการและติดต่อผู้ดูแลระบบ</p>\n<h2>2. คำจำกัดความ</h2>\n<ul><li><strong>หน่วยงาน:</strong> หน่วยงานหรือองค์กรที่เป็นเจ้าของหรือรับผิดชอบการดำเนินงานของระบบ ซึ่งต้องระบุชื่ออย่างเป็นทางการในหน้า Privacy Policy และ Support</li><li><strong>ผู้ใช้:</strong> บุคคลที่ได้รับบัญชีหรือได้รับอนุญาตให้เข้าถึงระบบ</li><li><strong>ผู้ดูแลระบบสูงสุด:</strong> ผู้ได้รับมอบหมายให้บริหารบัญชี สิทธิ์ และการตั้งค่าระบบในระดับสูงสุด</li><li><strong>ข้อมูล:</strong> ข้อมูลบัญชี ข้อมูลทางการเงิน ข้อมูลโครงการ เอกสาร หลักฐาน การแจ้งเตือน และข้อมูลอื่นที่เกี่ยวข้องกับบริการ</li><li><strong>บริการเชื่อมต่อ:</strong> บริการของบุคคลภายนอกที่จำเป็นต่อการให้บริการและผู้ให้บริการโครงสร้างพื้นฐาน</li></ul>\n<h2>3. ลักษณะและขอบเขตการให้บริการ</h2>\n<p>ระบบมีวัตถุประสงค์เพื่อสนับสนุนการบันทึก ติดตาม ตรวจสอบ และรายงานข้อมูลภายในหน่วยงาน ความสามารถที่ผู้ใช้เข้าถึงได้ขึ้นอยู่กับบทบาทและสิทธิ์ที่กำหนด ระบบอาจเพิ่ม ลด หรือปรับปรุงความสามารถเพื่อความปลอดภัย ความถูกต้อง หรือความเหมาะสมในการดำเนินงาน</p>\n<p>ระบบเป็นเครื่องมือจัดการข้อมูลและกระบวนการภายใน ไม่ใช่ธนาคาร สถาบันการเงิน หรือระบบชำระเงิน การบันทึกว่ามีการโอนหรือชำระเงินไม่ถือเป็นการยืนยันการตัดบัญชีหรือรับเงินจากธนาคาร ผู้ใช้และผู้มีอำนาจต้องตรวจสอบรายการกับหลักฐานและบัญชีธนาคารตามระเบียบของหน่วยงาน</p>\n<h2>4. บัญชีผู้ใช้และการรักษาความปลอดภัย</h2>\n<ol><li>ผู้ใช้ต้องใช้บัญชีที่หน่วยงานจัดสรรให้แก่ตนเอง และให้ข้อมูลที่ถูกต้องตามที่ระบบร้องขอ</li><li>ผู้ใช้ต้องเก็บรักษาชื่อผู้ใช้ รหัสผ่าน และอุปกรณ์ที่ใช้เข้าสู่ระบบเป็นความลับ ห้ามเปิดเผยหรือยินยอมให้บุคคลอื่นใช้บัญชีแทน</li><li>หากสงสัยว่าบัญชีถูกเข้าถึงโดยไม่ได้รับอนุญาต รหัสผ่านรั่วไหล หรืออุปกรณ์สูญหาย ต้องแจ้งผู้ดูแลระบบโดยเร็ว</li><li>ผู้ใช้ควรออกจากระบบเมื่อใช้งานบนอุปกรณ์สาธารณะหรืออุปกรณ์ที่ใช้ร่วมกับบุคคลอื่น</li><li>ผู้ดูแลระบบอาจระงับ เปลี่ยนแปลง หรือยกเลิกบัญชีและสิทธิ์เมื่อมีเหตุด้านความปลอดภัย การเปลี่ยนแปลงหน้าที่ หรือเหตุจำเป็นในการบริหารงาน</li></ol>\n<h2>5. บทบาทและสิทธิ์การใช้งาน</h2>\n<p>ผู้ใช้ต้องดำเนินการเฉพาะภายในขอบเขตสิทธิ์ที่ได้รับ เช่น การบันทึกรายการ การส่งหลักฐาน การตรวจสอบ การอนุมัติ หรือการดูรายงาน ห้ามใช้สิทธิ์เพื่อเข้าถึง แก้ไข ลบ ดาวน์โหลด หรือเปิดเผยข้อมูลที่ไม่เกี่ยวข้องกับหน้าที่ ผู้มีสิทธิ์อนุมัติต้องพิจารณารายการตามขั้นตอนและระเบียบของหน่วยงาน และต้องไม่อนุมัติรายการที่ตนไม่มีอำนาจหรือมีผลประโยชน์ขัดกัน</p>\n<h2>6. ความถูกต้องของข้อมูลและหลักฐาน</h2>\n<ul><li>ผู้ใช้ต้องตรวจสอบความถูกต้อง ครบถ้วน และเป็นปัจจุบันก่อนบันทึกหรือส่งข้อมูล</li><li>ห้ามบันทึกยอดเงิน วันที่ รายละเอียด ผู้รับเงิน หรือหลักฐานที่เป็นเท็จ ปลอมแปลง หรือทำให้เข้าใจผิด</li><li>เอกสารและภาพหลักฐานต้องเกี่ยวข้องกับรายการ อ่านได้ และไม่เปิดเผยข้อมูลส่วนบุคคลเกินความจำเป็น</li><li>หากพบข้อผิดพลาด ให้แจ้งผู้มีอำนาจหรือผู้ดูแลระบบเพื่อแก้ไขตามขั้นตอน ห้ามแก้ไขข้อมูลย้อนหลังโดยไม่มีการอนุมัติ</li><li>ผู้ที่บันทึกรายการหรืออัปโหลดไฟล์รับผิดชอบต่อความถูกต้องและสิทธิในการใช้เนื้อหาที่นำเข้าสู่ระบบ</li></ul>\n<h2>7. การแจ้งเตือนผ่านระบบ</h2><p>ระบบอาจส่งการแจ้งเตือนเกี่ยวกับการใช้งาน รายการทางการเงิน หรือการดำเนินงานตามสิทธิ์และการตั้งค่าที่หน่วยงานกำหนด ผู้ใช้ควรตรวจสอบเนื้อหาและผู้รับก่อนส่งข้อมูลที่มีความลับ</p>\n<h2>8. พฤติกรรมที่ห้ามกระทำ</h2>\n<ul><li>เข้าถึงระบบหรือข้อมูลโดยไม่มีสิทธิ์ หรือหลีกเลี่ยงมาตรการยืนยันตัวตนและการควบคุมสิทธิ์</li><li>รบกวน ทำลาย ทดสอบเจาะระบบ หรือทำให้ระบบหรือเครือข่ายทำงานผิดปกติโดยไม่ได้รับอนุญาต</li><li>อัปโหลดมัลแวร์ ไฟล์อันตราย เนื้อหาผิดกฎหมาย หรือเนื้อหาที่ละเมิดสิทธิของบุคคลอื่น</li><li>ใช้ระบบเพื่อฉ้อโกง ปลอมแปลงเอกสาร คุกคาม หรือกระทำการที่ขัดต่อกฎหมายและระเบียบ</li><li>คัดลอก เปิดเผย หรือใช้ข้อมูลของบุคคลอื่นนอกวัตถุประสงค์ที่ได้รับอนุญาต</li><li>แก้ไขหรือแจกจ่ายส่วนประกอบของระบบโดยไม่ได้รับอนุญาต เว้นแต่กฎหมายให้สิทธิไว้</li></ul>\n<h2>9. ทรัพย์สินทางปัญญาและสิทธิในข้อมูล</h2>\n<p>สิทธิในโปรแกรม ส่วนติดต่อผู้ใช้ เครื่องหมาย และองค์ประกอบของระบบเป็นของเจ้าของสิทธิหรือผู้อนุญาตตามกฎหมาย การอนุญาตให้ใช้ระบบไม่ถือเป็นการโอนกรรมสิทธิ์ สำหรับข้อมูล เอกสาร ภาพ และเนื้อหาที่ผู้ใช้นำเข้าสู่ระบบ ผู้ใช้หรือหน่วยงานยังคงมีสิทธิตามกฎหมาย แต่อนุญาตให้ระบบและผู้ให้บริการที่เกี่ยวข้องจัดเก็บ สำรอง ประมวลผล และแสดงข้อมูลเท่าที่จำเป็นเพื่อให้บริการ</p>\n<h2>10. ความพร้อมใช้งานและการบำรุงรักษา</h2>\n<p>หน่วยงานจะใช้ความพยายามตามสมควรในการดูแลบริการให้ทำงานต่อเนื่องและรักษาความถูกต้องของข้อมูล อย่างไรก็ตาม อาจเกิดเหตุขัดข้องจากการบำรุงรักษา ความผิดพลาดทางเทคนิค เครือข่าย ผู้ให้บริการภายนอก หรือเหตุสุดวิสัย ผู้ใช้และหน่วยงานควรเก็บรักษาเอกสารต้นฉบับและหลักฐานสำคัญตามระเบียบที่เกี่ยวข้อง และไม่ถือว่าการบันทึกในระบบเป็นการยกเลิกหน้าที่ในการเก็บเอกสารตามกฎหมาย</p>\n<h2>11. การระงับหรือยกเลิกการใช้งาน</h2>\n<p>หน่วยงานอาจระงับหรือยกเลิกบัญชี หรือจำกัดการเข้าถึงเมื่อผู้ใช้ฝ่าฝืนข้อกำหนด มีความเสี่ยงด้านความปลอดภัย ใช้งานผิดวัตถุประสงค์ พ้นจากหน้าที่ หรือมีเหตุจำเป็นตามกฎหมายและระเบียบ การดำเนินการดังกล่าวไม่ตัดสิทธิหรือหน้าที่ที่เกิดขึ้นก่อนวันระงับหรือยกเลิก</p>\n<h2>12. ข้อจำกัดความรับผิด</h2>\n<p>ผู้ใช้ต้องตรวจสอบข้อมูลและหลักฐานก่อนนำไปใช้ประกอบการตัดสินใจ หน่วยงานไม่รับรองว่าข้อมูลที่ผู้ใช้ป้อนหรือข้อมูลจากบริการภายนอกจะปราศจากข้อผิดพลาดตลอดเวลา ทั้งนี้ ไม่ตัดสิทธิของผู้ใช้หรือจำกัดความรับผิดในกรณีที่กฎหมายที่ใช้บังคับไม่อนุญาตให้ยกเว้นหรือจำกัดความรับผิด</p>\n<h2>13. การแก้ไขข้อกำหนด</h2>\n<p>หน่วยงานอาจปรับปรุงข้อกำหนดเพื่อให้สอดคล้องกับบริการ กฎหมาย หรือระเบียบที่เปลี่ยนแปลง โดยเผยแพร่ฉบับปรับปรุงบนหน้านี้ ผู้ใช้ควรตรวจสอบเป็นระยะ และการใช้บริการต่อไปให้เป็นไปตามข้อกำหนดฉบับล่าสุดเท่าที่กฎหมายอนุญาต</p>\n<h2>14. กฎหมายที่ใช้บังคับและการติดต่อ</h2>\n<p>ข้อกำหนดนี้ให้ตีความและบังคับใช้ตามกฎหมายไทย โดยไม่ตัดสิทธิตามกฎหมายที่ผู้ใช้ไม่อาจสละได้ หากมีข้อสงสัย โปรดติดต่อหน่วยงานผ่านหน้า <a href=\"/support\">Support</a></p>\n<p><strong>หน่วยงาน/ผู้ให้บริการ:</strong> [ระบุชื่อเต็มของหน่วยงานหรือนิติบุคคล]</p><p><strong>ที่อยู่:</strong> [ระบุที่อยู่ติดต่ออย่างเป็นทางการ]</p><p><strong>อีเมล:</strong> [ระบุอีเมลติดต่อที่มีผู้ดูแลตรวจสอบ]</p>","privacy":"<h1>ประกาศความเป็นส่วนตัว (Privacy Policy) ของระบบ SSFinance</h1>\n<p><strong>วันมีผลใช้บังคับ:</strong> ใช้ตั้งแต่วันที่หน่วยงานประกาศเผยแพร่ฉบับนี้</p>\n<div class=\"notice\"><strong>โปรดดำเนินการก่อนเผยแพร่:</strong> หน่วยงานต้องระบุชื่อผู้ควบคุมข้อมูลส่วนบุคคล ที่อยู่ อีเมลติดต่อ และข้อมูลเจ้าหน้าที่คุ้มครองข้อมูลส่วนบุคคล (ถ้ามี) ให้ครบถ้วน ตรวจสอบผู้ประมวลผลข้อมูลและระยะเวลาเก็บรักษาจริง และให้ผู้รับผิดชอบด้านกฎหมาย/PDPA ตรวจทานก่อนประกาศใช้</div>\n<h2>1. ผู้ควบคุมข้อมูลส่วนบุคคล</h2>\n<p><strong>ผู้ควบคุมข้อมูล:</strong> [ระบุชื่อเต็มของหน่วยงาน/นิติบุคคลที่กำหนดวัตถุประสงค์และวิธีการประมวลผลข้อมูล]</p><p><strong>ที่อยู่:</strong> [ระบุที่อยู่ไปรษณีย์ของหน่วยงาน]</p><p><strong>อีเมลสำหรับคำขอเกี่ยวกับข้อมูลส่วนบุคคล:</strong> [ระบุอีเมลที่มีผู้รับผิดชอบตรวจสอบ]</p><p><strong>เจ้าหน้าที่คุ้มครองข้อมูลส่วนบุคคล (ถ้ามี):</strong> [ระบุชื่อและช่องทางติดต่อ หรือระบุว่าไม่มีการแต่งตั้งเมื่อได้รับการยืนยันแล้ว]</p>\n<p>ประกาศนี้อธิบายประเภทข้อมูล วัตถุประสงค์ ฐานกฎหมาย การเปิดเผย ระยะเวลาเก็บรักษา มาตรการรักษาความมั่นคงปลอดภัย และสิทธิของเจ้าของข้อมูลตามกฎหมายคุ้มครองข้อมูลส่วนบุคคล รวมถึงพระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562</p>\n<h2>2. ประเภทข้อมูลส่วนบุคคลที่ประมวลผล</h2>\n<table><thead><tr><th>ประเภทข้อมูล</th><th>ตัวอย่างข้อมูล</th></tr></thead><tbody>\n<tr><td>ข้อมูลบัญชีผู้ใช้</td><td>ชื่อผู้ใช้ ชื่อที่แสดง รหัสสมาชิกหรือรหัสนักศึกษา บทบาท สิทธิ์ และสถานะบัญชี</td></tr>\n<tr><td>ข้อมูลยืนยันตัวตนและความปลอดภัย</td><td>ค่ารหัสผ่านที่ผ่านการแฮช ข้อมูลเซสชัน วันหมดอายุเซสชัน และบันทึกการเข้าสู่ระบบหรือออกจากระบบ</td></tr>\n<tr><td>ข้อมูลทางการเงิน</td><td>รายรับ รายจ่าย การโอน เงินสมทบ จำนวนเงิน วันที่ หมวดหมู่ บัญชีที่เกี่ยวข้อง และผู้บันทึกหรือผู้ดำเนินการ</td></tr>\n<tr><td>ข้อมูลบัญชีธนาคาร/แหล่งเงิน</td><td>ชื่อธนาคาร ชื่อบัญชี เลขที่บัญชี วัตถุประสงค์ ยอดเงินตั้งต้น และผู้รับผิดชอบที่เกี่ยวข้อง</td></tr>\n<tr><td>ข้อมูลการเบิกจ่ายและอนุมัติ</td><td>ผู้ยื่นคำขอ วัตถุประสงค์ จำนวนเงิน วันที่ สถานะ ผู้พิจารณา ความเห็น และประวัติการอนุมัติ</td></tr>\n<tr><td>เอกสารและไฟล์แนบ</td><td>เอกสารโครงการ ใบเสร็จ หลักฐานการโอน ภาพถ่าย เอกสารประกอบรายการ ชื่อไฟล์ ประเภท ขนาด และวันที่อัปโหลด</td></tr>\n<tr><td>ข้อมูลโครงการ</td><td>ชื่อโครงการ รายละเอียด งบประมาณ ผู้รับผิดชอบ กำหนดการ และสถานะ</td></tr>\n<tr><td>ข้อมูลการแจ้งเตือน</td><td>หัวข้อ เนื้อหา ผู้รับ และสถานะการอ่านการแจ้งเตือนภายในระบบ</td></tr>\n<tr><td>ข้อมูลบันทึกการดำเนินการ</td><td>ผู้กระทำ รายการที่ดำเนินการ ประเภทข้อมูลที่เกี่ยวข้อง รายละเอียด และวันเวลาที่บันทึก</td></tr>\n</tbody></table>\n<p>โปรดหลีกเลี่ยงการนำข้อมูลที่ไม่จำเป็น ข้อมูลสุขภาพ หรือข้อมูลอ่อนไหวของบุคคลอื่นใส่ในรายละเอียดหรือไฟล์แนบ หากไม่มีความจำเป็นและฐานกฎหมายที่เหมาะสม</p>\n<h2>3. แหล่งที่มาของข้อมูล</h2>\n<ul><li>จากเจ้าของข้อมูลโดยตรงเมื่อใช้บัญชี บันทึกรายการ ส่งคำขอ หรืออัปโหลดเอกสาร</li><li>จากผู้ดูแลระบบหรือผู้ได้รับมอบหมายซึ่งจัดทำหรือปรับปรุงข้อมูลบัญชี บทบาท และข้อมูลดำเนินงาน</li><li>จากผู้ใช้รายอื่นหรือผู้เกี่ยวข้องที่บันทึกข้อมูลรายการ การอนุมัติ หรือเอกสารที่มีข้อมูลของเจ้าของข้อมูล</li><li>จากผู้ให้บริการภายนอกที่เกี่ยวข้องกับระบบเท่าที่จำเป็นและได้รับอนุญาต</li><li>จากระบบและผู้ให้บริการโครงสร้างพื้นฐานเพื่อการยืนยันตัวตน การรักษาความปลอดภัย และการให้บริการ</li></ul>\n<h2>4. วัตถุประสงค์และฐานกฎหมาย</h2>\n<table><thead><tr><th>วัตถุประสงค์</th><th>ฐานกฎหมายที่อาจเกี่ยวข้อง</th></tr></thead><tbody>\n<tr><td>สร้างและจัดการบัญชี ยืนยันตัวตน กำหนดบทบาทและสิทธิ์</td><td>ความจำเป็นเพื่อให้บริการ การปฏิบัติหน้าที่ และประโยชน์โดยชอบด้วยกฎหมายตามข้อเท็จจริงของหน่วยงาน</td></tr>\n<tr><td>บันทึก ตรวจสอบ และติดตามธุรกรรม รายรับ รายจ่าย เงินสมทบ และการเบิกจ่าย</td><td>การปฏิบัติตามกฎหมายหรือหน้าที่ของหน่วยงาน การปฏิบัติตามข้อตกลง และประโยชน์โดยชอบด้วยกฎหมาย</td></tr>\n<tr><td>จัดทำเอกสาร รายงาน ประวัติการอนุมัติ และตรวจสอบย้อนหลัง</td><td>การปฏิบัติตามหน้าที่ตามกฎหมายและประโยชน์โดยชอบด้วยกฎหมาย</td></tr>\n<tr><td>ส่งการแจ้งเตือนภายในระบบ</td><td>ความจำเป็นในการให้บริการ ประโยชน์โดยชอบด้วยกฎหมาย หรือความยินยอมเมื่อกฎหมายกำหนด</td></tr>\n<tr><td>รักษาความปลอดภัย ป้องกันการทุจริต และตรวจสอบเหตุผิดปกติ</td><td>ประโยชน์โดยชอบด้วยกฎหมายและการปฏิบัติตามหน้าที่ตามกฎหมาย</td></tr>\n<tr><td>ตอบข้อซักถามและดำเนินการตามคำขอของเจ้าของข้อมูล</td><td>ความจำเป็นในการให้บริการ การปฏิบัติตามหน้าที่ตามกฎหมาย หรือประโยชน์โดยชอบด้วยกฎหมาย</td></tr>\n</tbody></table>\n<p>หน่วยงานจะพิจารณาฐานกฎหมายให้สอดคล้องกับข้อเท็จจริงแต่ละกรณี หากจำเป็นต้องอาศัยความยินยอม หน่วยงานจะแจ้งวัตถุประสงค์และขอความยินยอมตามที่กฎหมายกำหนด การถอนความยินยอมไม่กระทบการประมวลผลที่ได้ดำเนินการโดยชอบก่อนการถอน</p>\n<h2>5. ความจำเป็นในการให้ข้อมูล</h2>\n<p>ข้อมูลบางรายการจำเป็นต่อการสร้างบัญชี การยืนยันตัวตน การบันทึกธุรกรรม การอนุมัติ หรือการปฏิบัติตามหน้าที่ หากไม่ให้ข้อมูลที่จำเป็น อาจไม่สามารถสร้างบัญชี ดำเนินรายการ ตรวจสอบ หรือใช้บริการบางส่วนได้ หน่วยงานจะจำกัดการเก็บข้อมูลเท่าที่จำเป็นตามวัตถุประสงค์</p>\n<h2>6. การเปิดเผยและผู้รับข้อมูล</h2>\n<ul><li>ผู้ดูแลระบบและบุคลากรที่ได้รับมอบหมายตามบทบาทและหน้าที่</li><li>ผู้ให้บริการโครงสร้างพื้นฐาน เช่น Cloudflare สำหรับ Worker ฐานข้อมูล และพื้นที่จัดเก็บไฟล์ ตามบริการที่ใช้จริง</li><li>ผู้ให้บริการยืนยันตัวตนภายนอก เช่น Google เมื่อผู้ใช้เลือกเข้าสู่ระบบหรือผูกบัญชีอีเมล</li><li>หน่วยงานของรัฐ ศาล หรือหน่วยงานกำกับดูแลเมื่อมีอำนาจหรือหน้าที่ตามกฎหมาย</li><li>บุคคลอื่นที่เจ้าของข้อมูลร้องขอ ให้ความยินยอม หรือมีฐานกฎหมายรองรับ</li></ul>\n<p>หน่วยงานจะไม่จำหน่ายข้อมูลส่วนบุคคลให้บุคคลทั่วไป การส่งข้อมูลผ่านช่องทางแจ้งเตือนหรือผู้ให้บริการภายนอกต้องจำกัดตามวัตถุประสงค์และสิทธิ์ที่กำหนด ผู้ดูแลต้องตรวจสอบผู้รับก่อนส่งข้อมูลที่มีความลับ</p>\n<h2>7. การส่งข้อมูลไปต่างประเทศ</h2>\n<p>ผู้ให้บริการโครงสร้างพื้นฐานหรือบริการเชื่อมต่ออาจประมวลผลหรือจัดเก็บข้อมูลในศูนย์ข้อมูลนอกประเทศไทย ขึ้นอยู่กับบริการและการกำหนดค่าของผู้ให้บริการ หากมีการส่งหรือโอนข้อมูลไปต่างประเทศ หน่วยงานจะดำเนินการตามหลักเกณฑ์และมาตรการคุ้มครองข้อมูลส่วนบุคคลที่กฎหมายไทยกำหนด</p>\n<h2>8. ระยะเวลาเก็บรักษา</h2>\n<p>หน่วยงานจะเก็บข้อมูลเท่าที่จำเป็นตามวัตถุประสงค์ การดำเนินงาน การตรวจสอบบัญชี การจัดเก็บเอกสาร การปฏิบัติตามกฎหมาย การระงับข้อพิพาท หรือการใช้สิทธิเรียกร้อง เมื่อพ้นความจำเป็นจะลบ ทำลาย หรือทำให้ข้อมูลไม่สามารถระบุตัวบุคคลได้ตามขั้นตอนและข้อจำกัดของระบบ รวมถึงระยะเวลาเก็บรักษาของข้อมูลสำรองและผู้ให้บริการ</p>\n<h2>9. คุกกี้และข้อมูลทางเทคนิค</h2>\n<p>ระบบใช้คุกกี้ที่จำเป็นต่อการรักษาสถานะการเข้าสู่ระบบและความปลอดภัย เช่น คุกกี้เซสชันที่มีคุณสมบัติ HttpOnly, Secure และ SameSite เพื่อยืนยันตัวตนและควบคุมสิทธิ์ หากปฏิเสธคุกกี้อาจทำให้เข้าสู่ระบบหรือใช้บริการบางส่วนไม่ได้</p>\n<h2>10. มาตรการรักษาความมั่นคงปลอดภัย</h2>\n<p>หน่วยงานและผู้ให้บริการที่เกี่ยวข้องใช้มาตรการตามความเหมาะสม เช่น การรับส่งข้อมูลผ่าน HTTPS การกำหนดสิทธิ์ตามบทบาท การเก็บรหัสผ่านในรูปแบบแฮช การจำกัดอายุเซสชัน การบันทึกประวัติการดำเนินการ และการจำกัดการเข้าถึงไฟล์ อย่างไรก็ตาม ไม่มีระบบใดรับรองความปลอดภัยได้อย่างสมบูรณ์ ผู้ใช้ต้องรักษารหัสผ่านและแจ้งเหตุผิดปกติโดยเร็ว</p>\n<h2>11. สิทธิของเจ้าของข้อมูล</h2>\n<p>ภายใต้เงื่อนไขและข้อยกเว้นของกฎหมาย เจ้าของข้อมูลอาจมีสิทธิขอเข้าถึงและรับสำเนาข้อมูล ขอทราบแหล่งที่มา ขอแก้ไขข้อมูล ขอให้ลบหรือทำลาย ขอระงับการใช้ คัดค้านการประมวลผล ขอรับหรือโอนย้ายข้อมูล ถอนความยินยอม และร้องเรียนต่อหน่วยงานกำกับดูแลที่มีอำนาจ</p>\n<p>ผู้ใช้สามารถยื่นคำขอผ่านหน้า <a href=\"/support\">Support</a> โดยระบุรายละเอียดและข้อมูลที่จำเป็นเพื่อยืนยันตัวตน หน่วยงานจะตรวจสอบและดำเนินการภายในระยะเวลาที่กฎหมายกำหนด ทั้งนี้ อาจปฏิเสธหรือจำกัดคำขอได้เมื่อมีเหตุยกเว้นตามกฎหมาย และจะแจ้งเหตุผลตามสมควร</p>\n<h2>12. ข้อมูลของบุคคลอื่นและไฟล์แนบ</h2>\n<p>ผู้ใช้ที่นำข้อมูลของบุคคลอื่นเข้าสู่ระบบต้องมีอำนาจหรือฐานกฎหมายที่เหมาะสม และต้องแจ้งข้อมูลแก่บุคคลนั้นตามหน้าที่ ไม่ควรอัปโหลดข้อมูลหรือเอกสารเกินความจำเป็น เช่น สำเนาบัตรประชาชนหรือข้อมูลสุขภาพ หากไม่เกี่ยวข้องกับวัตถุประสงค์ของรายการ</p>\n<h2>13. การเปลี่ยนแปลงประกาศ</h2>\n<p>หน่วยงานอาจแก้ไขประกาศนี้เมื่อมีการเปลี่ยนแปลงบริการ กระบวนการประมวลผล กฎหมาย หรือผู้ให้บริการ โดยเผยแพร่ฉบับล่าสุดบนหน้านี้ หากเป็นการเปลี่ยนแปลงที่มีสาระสำคัญ จะดำเนินการแจ้งให้ทราบตามที่กฎหมายกำหนด</p>\n<h2>14. ช่องทางติดต่อ</h2>\n<ul><li><strong>หน่วยงานผู้ควบคุมข้อมูล:</strong> [ระบุชื่อเต็มของหน่วยงาน/นิติบุคคล]</li><li><strong>ที่อยู่:</strong> [ระบุที่อยู่ติดต่ออย่างเป็นทางการ]</li><li><strong>อีเมล:</strong> [ระบุอีเมลที่มีผู้รับผิดชอบตรวจสอบ]</li><li><strong>โทรศัพท์:</strong> [ระบุหมายเลข หรือระบุว่าไม่มีช่องทางโทรศัพท์]</li><li><strong>เจ้าหน้าที่คุ้มครองข้อมูลส่วนบุคคล (ถ้ามี):</strong> [ระบุชื่อและช่องทางติดต่อ]</li></ul>\n<p>ประกาศนี้ควรได้รับการตรวจสอบให้ตรงกับการดำเนินงานจริงของหน่วยงานก่อนประกาศใช้</p>","support":"<h1>ศูนย์ช่วยเหลือและการสนับสนุนระบบ SSFinance</h1>\n<p>หน้านี้จัดทำขึ้นเพื่อให้ผู้ใช้งานระบบ SSFinance สามารถตรวจสอบแนวทางแก้ไขปัญหา แจ้งเหตุขัดข้อง และติดต่อผู้รับผิดชอบระบบได้อย่างเป็นทางการ</p>\n<div class=\"notice\"><strong>โปรดกรอกก่อนเผยแพร่:</strong> ระบุอีเมลสนับสนุน หมายเลขโทรศัพท์ ที่อยู่ และวันเวลาทำการตามจริง ห้ามเผยแพร่ช่องทางติดต่อที่ไม่มีผู้รับผิดชอบตรวจสอบ</div>\n<h2>1. ช่องทางติดต่อเพื่อขอรับการสนับสนุน</h2>\n<table><tbody><tr><th>หน่วยงานผู้ดูแลระบบ</th><td>[ระบุชื่อหน่วยงานหรือผู้รับผิดชอบระบบ]</td></tr><tr><th>อีเมลสนับสนุน</th><td>[ระบุอีเมลที่มีผู้รับผิดชอบตรวจสอบ]</td></tr><tr><th>โทรศัพท์</th><td>[ระบุหมายเลขโทรศัพท์ หรือช่องทางที่ใช้จริง]</td></tr><tr><th>ที่อยู่</th><td>[ระบุที่อยู่ติดต่อ]</td></tr><tr><th>วันและเวลาทำการ</th><td>[ระบุวันและเวลาทำการตามจริง]</td></tr></tbody></table>\n<h2>2. วิธีแจ้งปัญหา</h2>\n<p>เพื่อให้ตรวจสอบได้รวดเร็ว โปรดแจ้งชื่อผู้ใช้หรือรหัสสมาชิก (ไม่ต้องส่งรหัสผ่าน) วันที่และเวลาที่เกิดปัญหา หน้าเมนูหรือขั้นตอนที่กำลังดำเนินการ รายละเอียดอาการและข้อความผิดพลาด ภาพหน้าจอที่ปิดบังข้อมูลส่วนบุคคลหรือเลขบัญชีที่ไม่จำเป็น และอุปกรณ์หรือเบราว์เซอร์ที่ใช้งานหากทราบ</p>\n<div class=\"notice\"><strong>ข้อควรระวัง:</strong> ห้ามส่งรหัสผ่าน รหัส OTP, Session Cookie, Service Account JSON, Private Key, API Key หรือข้อมูลลับของ Cloudflare/Google ให้บุคคลอื่น แม้ผู้ติดต่อจะอ้างว่าเป็นเจ้าหน้าที่ดูแลระบบ</div>\n<h2>3. แนวทางแก้ไขปัญหาเบื้องต้น</h2>\n<h3>3.1 ไม่สามารถเข้าสู่ระบบ</h3><ul><li>ตรวจสอบชื่อผู้ใช้และรหัสผ่าน รวมถึงภาษาแป้นพิมพ์และ Caps Lock</li><li>ตรวจสอบอินเทอร์เน็ตและลองเปิดเว็บไซต์ใหม่</li><li>หากบัญชีถูกระงับหรือข้อมูลไม่สมบูรณ์ ให้ติดต่อผู้ดูแลระบบ ห้ามใช้บัญชีของบุคคลอื่น</li></ul>\n<h3>3.2 บันทึกรายการหรือแนบหลักฐานไม่ได้</h3><ul><li>ตรวจสอบช่องข้อมูลที่จำเป็นและรูปแบบวันที่หรือจำนวนเงิน</li><li>ตรวจสอบชนิดและขนาดไฟล์ตามที่หน้าจอแจ้ง</li><li>ตรวจสอบว่าไฟล์เปิดอ่านได้และไม่เสียหาย</li><li>หากสงสัยว่าบันทึกรายการซ้ำ ให้ตรวจสอบประวัติก่อนส่งซ้ำ</li></ul>\n<h3>3.3 ไม่เห็นเมนูหรือดำเนินการไม่ได้</h3><p>เมนูและคำสั่งขึ้นอยู่กับบทบาทและสิทธิ์ของบัญชี หากจำเป็นต้องใช้งานเพิ่มเติม ให้ติดต่อผู้ดูแลระบบพร้อมแจ้งหน้าที่และเหตุผล ผู้ใช้ไม่สามารถเพิ่มสิทธิ์ให้ตนเองได้</p>\n<h3>3.4 ไม่ได้รับการแจ้งเตือน</h3><ul><li>ตรวจสอบการตั้งค่าการแจ้งเตือนของอุปกรณ์</li><li>ตรวจสอบสิทธิ์การแจ้งเตือนในเบราว์เซอร์</li><li>โหลดหน้า SSFinance ใหม่และตรวจสอบสถานะการแจ้งเตือนภายในระบบ</li><li>หากยังไม่พบการแจ้งเตือน ให้แจ้งวันเวลาและรายละเอียดแก่ผู้ดูแลระบบ</li></ul>\n</ul>\n<h2>4. การแจ้งเหตุด้านความปลอดภัยและข้อมูลส่วนบุคคล</h2><p>หากพบการเข้าสู่ระบบที่ไม่รู้จัก การเปิดเผยข้อมูล การสูญหายของอุปกรณ์ การส่งข้อความผิดห้อง หรือสงสัยว่าบัญชีถูกบุกรุก ให้ติดต่อผู้ดูแลระบบผ่านช่องทางเร่งด่วนที่หน่วยงานกำหนดทันที ระบุช่วงเวลาและรายละเอียดที่จำเป็น โดยหลีกเลี่ยงการส่งข้อมูลลับผ่านช่องทางที่ไม่ปลอดภัย</p>\n<h2>5. คำขอเกี่ยวกับข้อมูลส่วนบุคคล</h2><p>สำหรับคำขอเข้าถึง แก้ไข ลบ ระงับการใช้ หรือคัดค้านการประมวลผลข้อมูล โปรดระบุว่าเป็น “คำขอใช้สิทธิของเจ้าของข้อมูลส่วนบุคคล” ผ่านช่องทางที่ระบุในหน้า <a href=\"/privacypolicy\">Privacy Policy</a> ผู้ดูแลอาจขอข้อมูลเพิ่มเติมเพื่อยืนยันตัวตนก่อนดำเนินการ</p>\n<h2>6. ขอบเขตการสนับสนุน</h2><p>การสนับสนุนครอบคลุมการใช้งานระบบ การเข้าสู่ระบบ สิทธิ์ การบันทึกรายการ การอัปโหลดเอกสาร การรับแจ้งเตือน และการรายงานข้อผิดพลาด การพิจารณาหรืออนุมัติรายการทางการเงินยังคงเป็นอำนาจของผู้รับผิดชอบตามระเบียบของหน่วยงาน</p>\n<h2>7. ระยะเวลาการตอบกลับ</h2><p>ผู้ดูแลจะพิจารณาคำขอตามลำดับความเร่งด่วน ความครบถ้วนของข้อมูล และวันเวลาทำการ ระยะเวลาตอบกลับขึ้นอยู่กับลักษณะและความซับซ้อนของปัญหา หากหน่วยงานมีข้อตกลงระดับการให้บริการ (SLA) ให้ประกาศรายละเอียดเพิ่มเติมในหน้านี้</p>\n<h2>8. เอกสารและนโยบายที่เกี่ยวข้อง</h2><ul><li><a href=\"/termsofservice\">ข้อกำหนดและเงื่อนไขการใช้บริการ (Terms of Service)</a></li><li><a href=\"/privacypolicy\">ประกาศความเป็นส่วนตัว (Privacy Policy)</a></li></ul>\n<p>ขอขอบคุณที่ใช้ระบบ SSFinance กรุณาใช้บริการตามสิทธิ์และปฏิบัติตามระเบียบของหน่วยงาน เพื่อให้ข้อมูลและการดำเนินงานมีความถูกต้อง ปลอดภัย และตรวจสอบได้</p>"}}
function escapeLegalAttribute(value){return String(value||'').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function sanitizeLegalHtml(input){
 let html=String(input||'').slice(0,150000);
 html=html.replace(/<!--[\s\S]*?-->/g,'');
 html=html.replace(/<(script|style|iframe|object|embed|svg|math|form|input|button|textarea|select|option|link|meta|base|video|audio|source)\b[^>]*>[\s\S]*?<\/\1\s*>/gi,'');
 html=html.replace(/<(script|style|iframe|object|embed|svg|math|form|input|button|textarea|select|option|link|meta|base|video|audio|source)\b[^>]*\/?\s*>/gi,'');
 const allowed=new Set(['h1','h2','h3','h4','h5','p','br','div','strong','b','em','i','u','s','ul','ol','li','blockquote','hr','table','thead','tbody','tfoot','tr','th','td','a','span','pre','code','dl','dt','dd']);
 return html.replace(/<\/?([a-z][a-z0-9-]*)\b([^>]*)>/gi,(full,rawTag,rawAttrs)=>{
  const tag=String(rawTag).toLowerCase();if(!allowed.has(tag))return '';
  if(/^<\//.test(full))return ['br','hr'].includes(tag)?'':'</'+tag+'>';
  let attrs='';
  String(rawAttrs||'').replace(/([a-zA-Z_:][a-zA-Z0-9_:.-]*)\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/g,(all,name,rawValue)=>{
   const key=name.toLowerCase(),value=rawValue.replace(/^["']|["']$/g,'');
   if(key==='style'){
    const rules=[];value.split(';').forEach(rule=>{const split=rule.split(':');if(split.length<2)return;const property=split.shift().trim().toLowerCase(),styleValue=split.join(':').trim();const allowedProperties=new Set(['color','background-color','text-align','font-weight','font-style','text-decoration','font-size','line-height','margin','margin-top','margin-bottom','margin-left','margin-right','padding','padding-left','padding-right','border','border-collapse','width','max-width','min-width','vertical-align']);if(!allowedProperties.has(property)||styleValue.length>90||/(url\s*\(|expression|javascript|@import|[<>\\])/i.test(styleValue)||!/^[a-zA-Z0-9#(),.%\s-]+$/.test(styleValue))return;rules.push(property+':'+styleValue)});
    if(rules.length)attrs+=' style="'+escapeLegalAttribute(rules.join(';'))+'"';
   }else if(key==='href'&&tag==='a'){
    const safe=/^(https?:\/\/|mailto:|tel:|\/(?!\/))/i.test(value.trim())&&!/[\u0000-\u0020]/.test(value);
    if(safe)attrs+=' href="'+escapeLegalAttribute(value.trim())+'"';
   }else if(key==='class'&&tag==='div'&&value==='notice')attrs+=' class="notice"';
   else if(key==='target'&&tag==='a'&&value==='_blank')attrs+=' target="_blank"';
   else if(['colspan','rowspan'].includes(key)&&['td','th'].includes(tag)&&/^\d{1,2}$/.test(value))attrs+=' '+key+'="'+value+'"';
   else if(key==='scope'&&tag==='th'&&['row','col','rowgroup','colgroup'].includes(value))attrs+=' scope="'+value+'"';
   else if(key==='title'&&value.length<=300)attrs+=' title="'+escapeLegalAttribute(value)+'"';
   return '';
  });
  if(tag==='a'&&attrs.includes('target="_blank"'))attrs+=' rel="noopener noreferrer"';
  return '<'+tag+attrs+'>';
 });
}
function legalPageShell(kind,body,origin){
 const info={terms:{title:'ข้อกำหนดและเงื่อนไขการใช้บริการ',english:'Terms of Service',description:'ข้อกำหนดและเงื่อนไขการใช้ระบบ SSFinance'},privacy:{title:'ประกาศความเป็นส่วนตัว',english:'Privacy Policy',description:'รายละเอียดการประมวลผลและการคุ้มครองข้อมูลส่วนบุคคลของระบบ SSFinance'},support:{title:'ศูนย์ช่วยเหลือและการสนับสนุน',english:'Support',description:'ช่องทางติดต่อและแนวทางขอรับความช่วยเหลือสำหรับระบบ SSFinance'}}[kind];
 const links=[{path:'/termsofservice',title:'Terms of Service',active:kind==='terms'},{path:'/privacypolicy',title:'Privacy Policy',active:kind==='privacy'},{path:'/support',title:'Support',active:kind==='support'}];
 const nav=links.map(item=>'<a href="'+item.path+'"'+(item.active?' aria-current="page"':'')+'>'+item.title+'</a>').join('');
 return '<!doctype html><html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="'+escapeLegalAttribute(info.description)+'"><meta name="robots" content="index,follow"><title>'+info.title+' | SSFinance</title><style>*{box-sizing:border-box}body{margin:0;background:#faf7f8;color:#29232a;font-family:system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;line-height:1.75}.top{background:#760d35;color:#fff;padding:16px 22px}.top-inner{max-width:1050px;margin:auto;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap}.brand{color:#fff;text-decoration:none;font-weight:800;font-size:20px}.top nav{display:flex;gap:14px;flex-wrap:wrap}.top nav a{color:#fff;text-decoration:none;font-size:14px;opacity:.92}.top nav a[aria-current="page"]{font-weight:800;text-decoration:underline;text-underline-offset:5px}.wrap{max-width:960px;margin:34px auto;padding:0 18px}.hero{margin-bottom:20px}.eyebrow{font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#8a4763;font-weight:800}.hero h1{font-size:clamp(25px,4vw,36px);line-height:1.3;color:#760d35;margin:5px 0}.hero p{color:#776d73;margin:0}.content{background:#fff;border:1px solid #eee3e8;border-radius:18px;padding:clamp(20px,4vw,42px);box-shadow:0 10px 35px rgba(80,20,45,.06);overflow-wrap:anywhere}.content h1{font-size:27px;color:#760d35;margin:0 0 18px}.content h2{font-size:20px;color:#760d35;margin:30px 0 10px;border-bottom:1px solid #f0e4e9;padding-bottom:7px}.content h3{font-size:17px;color:#61233d;margin:22px 0 8px}.content p{margin:10px 0}.content ul,.content ol{padding-left:26px}.content li{margin:5px 0}.content a{color:#8b1749;text-decoration:underline}.content table{width:100%;border-collapse:collapse;margin:16px 0;font-size:14px}.content th,.content td{border:1px solid #eadde3;padding:9px 11px;text-align:left;vertical-align:top}.content th{background:#fbf2f6;color:#64233e}.content blockquote,.content .notice{background:#fff7e9;border-left:4px solid #d79b42;padding:12px 16px;border-radius:8px;margin:16px 0}.content hr{border:0;border-top:1px solid #eee;margin:24px 0}.footer{max-width:960px;margin:20px auto 42px;padding:0 18px;color:#766b72;font-size:13px}.footer-inner{border-top:1px solid #eadde3;padding-top:16px;display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}.footer a{color:#760d35;margin-right:12px}@media(max-width:600px){.top-inner{align-items:flex-start}.top nav{width:100%;gap:10px}.wrap{margin:20px auto}.content{border-radius:12px;padding:18px}.content table{display:block;overflow-x:auto;white-space:normal}}</style></head><body><header class="top"><div class="top-inner"><a class="brand" href="/">SSFinance</a><nav>'+nav+'</nav></div></header><main class="wrap"><div class="hero"><div class="eyebrow">SSFinance · '+info.english+'</div><h1>'+info.title+'</h1><p>'+info.description+'</p></div><article class="content">'+sanitizeLegalHtml(body)+'</article></main><footer class="footer"><div class="footer-inner"><span>SSFinance · ระบบบริหารจัดการการเงินสาขาสังคมศึกษา</span><span><a href="/termsofservice">Terms of Service</a><a href="/privacypolicy">Privacy Policy</a><a href="/support">Support</a></span></div></footer></body></html>';
}

function securityDataSecret(env){return String(env.GOOGLE_CHAT_ENCRYPTION_KEY||env.GOOGLE_CHAT_OAUTH_CLIENT_SECRET||'').trim()}
function securityDataBase64UrlEncode(bytes){let binary='';for(const byte of bytes)binary+=String.fromCharCode(byte);return btoa(binary).replace(/=/g,'').replace(/\+/g,'-').replace(/\//g,'_')}
function securityDataBase64UrlDecode(value){const normalized=String(value||'').replace(/-/g,'+').replace(/_/g,'/'),padded=normalized+'='.repeat((4-normalized.length%4)%4),binary=atob(padded),bytes=new Uint8Array(binary.length);for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);return bytes}
async function securityDataCryptoKey(env){const secret=securityDataSecret(env);if(secret.length<32)throw new Error('ระบบยังไม่ได้ตั้งค่ากุญแจเข้ารหัสข้อมูลความปลอดภัย');const material=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('SSFinance Google Chat OAuth token encryption v1:'+secret));return crypto.subtle.importKey('raw',material,{name:'AES-GCM'},false,['encrypt','decrypt'])}
async function encryptSecurityData(env,value){const key=await securityDataCryptoKey(env),iv=crypto.getRandomValues(new Uint8Array(12)),cipher=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,new TextEncoder().encode(JSON.stringify(value)));return 'v1.'+securityDataBase64UrlEncode(iv)+'.'+securityDataBase64UrlEncode(new Uint8Array(cipher))}
async function decryptSecurityData(env,value){const parts=String(value||'').split('.');if(parts.length!==3||parts[0]!=='v1')throw new Error('รูปแบบข้อมูลเข้ารหัสไม่ถูกต้อง');const key=await securityDataCryptoKey(env),iv=securityDataBase64UrlDecode(parts[1]),cipher=securityDataBase64UrlDecode(parts[2]),plain=await crypto.subtle.decrypt({name:'AES-GCM',iv},key,cipher);return JSON.parse(new TextDecoder().decode(plain))}

function webPushB64UrlEncode(bytes){return btoa(String.fromCharCode(...bytes)).replace(/=/g,'').replace(/\+/g,'-').replace(/\//g,'_')}
function webPushB64UrlDecode(value){const normalized=String(value||'').replace(/-/g,'+').replace(/_/g,'/'),padded=normalized+'='.repeat((4-normalized.length%4)%4),binary=atob(padded),out=new Uint8Array(binary.length);for(let i=0;i<binary.length;i++)out[i]=binary.charCodeAt(i);return out}
function webPushConcat(){const arrays=Array.from(arguments),length=arrays.reduce((sum,item)=>sum+item.length,0),out=new Uint8Array(length);let offset=0;for(const item of arrays){out.set(item,offset);offset+=item.length}return out}
async function webPushHmac(keyBytes,data){const key=await crypto.subtle.importKey('raw',keyBytes,{name:'HMAC',hash:'SHA-256'},false,['sign']);return new Uint8Array(await crypto.subtle.sign('HMAC',key,data))}
async function webPushHkdfExpand(prk,info,length){let previous=new Uint8Array(0),output=new Uint8Array(0),counter=1;while(output.length<length){previous=await webPushHmac(prk,webPushConcat(previous,info,new Uint8Array([counter++])));output=webPushConcat(output,previous)}return output.slice(0,length)}
async function getWebPushVapidKeys(env){
 const row=await env.DB.prepare("SELECT value FROM settings WHERE key='web_push_vapid_keys'").first();
 if(row?.value)return decryptSecurityData(env,row.value);
 const pair=await crypto.subtle.generateKey({name:'ECDSA',namedCurve:'P-256'},true,['sign','verify']);
 const privateJwk=await crypto.subtle.exportKey('jwk',pair.privateKey),publicRaw=new Uint8Array(await crypto.subtle.exportKey('raw',pair.publicKey));
 const generated={private_jwk:privateJwk,public_key:webPushB64UrlEncode(publicRaw)};
 const encrypted=await encryptSecurityData(env,generated);
 await env.DB.prepare("INSERT OR IGNORE INTO settings(key,value) VALUES('web_push_vapid_keys',?)").bind(encrypted).run();
 const stored=await env.DB.prepare("SELECT value FROM settings WHERE key='web_push_vapid_keys'").first();
 if(!stored?.value)throw new Error('ไม่สามารถจัดเก็บกุญแจ Web Push ได้');
 return decryptSecurityData(env,stored.value);
}
async function webPushEncryptPayload(subscription,payload){
 const uaPublic=webPushB64UrlDecode(subscription.p256dh),authSecret=webPushB64UrlDecode(subscription.auth);
 if(uaPublic.length!==65||authSecret.length<16)throw new Error('ข้อมูลกุญแจของอุปกรณ์ไม่ถูกต้อง');
 const serverPair=await crypto.subtle.generateKey({name:'ECDH',namedCurve:'P-256'},true,['deriveBits']);
 const serverPublic=new Uint8Array(await crypto.subtle.exportKey('raw',serverPair.publicKey));
 const clientPublic=await crypto.subtle.importKey('raw',uaPublic,{name:'ECDH',namedCurve:'P-256'},false,[]);
 const shared=new Uint8Array(await crypto.subtle.deriveBits({name:'ECDH',public:clientPublic},serverPair.privateKey,256));
 const authPrk=await webPushHmac(authSecret,shared);
 const keyInfo=webPushConcat(new TextEncoder().encode('WebPush: info\0'),uaPublic,serverPublic);
 const ikm=await webPushHkdfExpand(authPrk,keyInfo,32);
 const salt=crypto.getRandomValues(new Uint8Array(16));
 const prk=await webPushHmac(salt,ikm);
 const cek=await webPushHkdfExpand(prk,new TextEncoder().encode('Content-Encoding: aes128gcm\0'),16);
 const nonce=await webPushHkdfExpand(prk,new TextEncoder().encode('Content-Encoding: nonce\0'),12);
 const aesKey=await crypto.subtle.importKey('raw',cek,{name:'AES-GCM'},false,['encrypt']);
 const clear=webPushConcat(new TextEncoder().encode(JSON.stringify(payload)),new Uint8Array([2]));
 const ciphertext=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv:nonce,tagLength:128},aesKey,clear));
 const header=new Uint8Array([0,0,16,0,serverPublic.length]);
 return webPushConcat(salt,header,serverPublic,ciphertext);
}
async function webPushAuthorization(env,endpoint,keys){
 const now=Math.floor(Date.now()/1000),audience=new URL(endpoint).origin;
 const header=webPushB64UrlEncode(new TextEncoder().encode(JSON.stringify({typ:'JWT',alg:'ES256'})));
 const claims=webPushB64UrlEncode(new TextEncoder().encode(JSON.stringify({aud:audience,exp:now+43200,sub:'https://ssfinance.mywebapp.website/'})));
 const signingInput=header+'.'+claims;
 const privateKey=await crypto.subtle.importKey('jwk',keys.private_jwk,{name:'ECDSA',namedCurve:'P-256'},false,['sign']);
 const signature=new Uint8Array(await crypto.subtle.sign({name:'ECDSA',hash:'SHA-256'},privateKey,new TextEncoder().encode(signingInput)));
 return 'vapid t='+signingInput+'.'+webPushB64UrlEncode(signature)+', k='+keys.public_key;
}
function validWebPushEndpoint(value){
 let endpoint;try{endpoint=new URL(String(value||''))}catch(_){return false}
 if(endpoint.protocol!=='https:'||endpoint.username||endpoint.password||endpoint.port)return false;
 const host=endpoint.hostname.toLowerCase();
 return host==='fcm.googleapis.com'||host.endsWith('.fcm.googleapis.com')||host==='web.push.apple.com'||host.endsWith('.push.apple.com')||host==='push.services.mozilla.com'||host.endsWith('.push.services.mozilla.com')||host==='notify.windows.com'||host.endsWith('.notify.windows.com');
}
async function sendWebPushToSubscription(env,subscription,payload){
 if(!validWebPushEndpoint(subscription.endpoint))throw new Error('ปลายทาง Web Push ไม่ถูกต้องหรือไม่ใช่บริการแจ้งเตือนที่รองรับ');
 const keys=await getWebPushVapidKeys(env);
 const body=await webPushEncryptPayload(subscription,payload);
 const authorization=await webPushAuthorization(env,subscription.endpoint,keys);
 const response=await fetch(subscription.endpoint,{method:'POST',headers:{Authorization:authorization,TTL:'86400','Content-Type':'application/octet-stream','Content-Encoding':'aes128gcm',Urgency:'normal'},body,signal:AbortSignal.timeout(7000)});
 if(response.status===404||response.status===410){await env.DB.prepare('DELETE FROM web_push_subscriptions WHERE endpoint=?').bind(subscription.endpoint).run();return {sent:false,expired:true}}
 if(!response.ok)throw new Error('Push service HTTP '+response.status+' '+(await response.text()).slice(0,240));
 return {sent:true};
}
async function sendWebPushToAll(env,payload,targetRoles=null){
 const roles=Array.isArray(targetRoles)?[...new Set(targetRoles.map(String))]:[];
 const allowed=['super_admin','president','vice_president','treasurer','member'];
 const selected=roles.filter(role=>allowed.includes(role));
 const base='SELECT s.id,s.user_id,s.endpoint,s.p256dh,s.auth FROM web_push_subscriptions s JOIN users u ON u.id=s.user_id WHERE u.active=1';
 const rows=selected.length?await env.DB.prepare(base+' AND u.role IN ('+selected.map(()=>'?').join(',')+')').bind(...selected).all():await env.DB.prepare(base).all();
 const subscriptions=rows.results||[];
 if(!subscriptions.length)return {sent:0,failed:0,total:0,expired:0,errors:[]};
 let sent=0,failed=0;const errors=[];
 const results=await Promise.all(subscriptions.map(async sub=>{
  try{const result=await sendWebPushToSubscription(env,sub,payload);if(result.sent)sent++;return result}
  catch(error){failed++;const reason=String(error?.message||error||'Web Push delivery failed').slice(0,240);errors.push(reason);console.error('Web Push delivery failed',{subscriptionId:sub.id,message:reason});return {sent:false,error:true}}
 }));
 return {sent,failed,total:subscriptions.length,expired:results.filter(x=>x.expired).length,errors:[...new Set(errors)].slice(0,5)};
}
async function recordDiscordNotificationDelivery(env,message,result,error=null,actorId=null){
 try{
  const status=result?.sent?'send':(result?.skipped?'skip':'fail');
  const details={
   status:result?.sent?'sent':(result?.skipped?'skipped':'failed'),
   title:String(message?.title||'แจ้งเตือนจาก SSFinance').slice(0,180),
   category:String(message?.discordCategory||'system'),
   channel_id:String(result?.channel_id||''),
   channel_key:String(result?.channel_key||''),
   fallback:!!result?.fallback,
   message_id:String(result?.message_id||''),
   error:String(error?.message||result?.error||result?.reason||'').slice(0,500)
  };
  await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id,details) VALUES(?,?,?,?,?,?)')
   .bind(crypto.randomUUID(),actorId||null,status,'discord_auto_notification',String(result?.message_id||result?.channel_id||''),JSON.stringify(details)).run();
 }catch(logError){
  console.error('Discord notification delivery log failed',{message:logError?.message||String(logError)});
 }
}
function notifyWebPush(env,ctx,payload){
 let task;
 try{
  task=Promise.resolve(sendWebPushToAll(env,payload)).catch(error=>{console.error('Web Push notification failed',{message:error?.message});return {sent:0,failed:0,error:true}});
 }catch(error){
  console.error('Web Push notification setup failed',{message:error?.message||String(error)});
  return {sent:0,failed:1,error:true};
 }
 if(typeof ctx?.waitUntil==='function'){
  try{ctx.waitUntil(task)}
  catch(error){console.error('Web Push background task registration failed',{message:error?.message||String(error)})}
  return {scheduled:true};
 }
 return task;
}
async function recordNotificationDelivery(env,message,delivery){
 try{
  const push=delivery?.web_push||{},email=delivery?.email||{},discord=delivery?.discord||{};
  const failed=Number(push.failed||0)+Number(email.failed||0)+(discord.sent?0:1);
  const attempted=Number(push.total||0)+Number(email.sent||0)+Number(email.failed||0)+(discord.sent?1:0);
  const action=failed?'partial':(attempted?'send':'skip');
  const details={
   title:String(message?.title||'แจ้งเตือนจาก SSFinance').slice(0,180),
   web_push:{sent:Number(push.sent||0),failed:Number(push.failed||0),total:Number(push.total||0),expired:Number(push.expired||0),errors:Array.isArray(push.errors)?push.errors.slice(0,5):[]},
   email:{available:email.available!==false,sent:Number(email.sent||0),failed:Number(email.failed||0),skipped:Number(email.skipped||0),errors:Array.isArray(email.errors)?email.errors.slice(0,5):[]},
   discord:{sent:!!discord.sent,error:String(discord.error||'').slice(0,300)},
   created_at:new Date().toISOString()
  };
  await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id,details) VALUES(?,?,?,?,?,?)')
   .bind(crypto.randomUUID(),null,action,'automatic_notification',crypto.randomUUID(),JSON.stringify(details)).run();
 }catch(error){console.error('Automatic notification delivery audit failed',{message:String(error?.message||error).slice(0,200)})}
}
async function waitForNotificationResult(promise,timeoutMs){
 let timer;
 try{
  return await Promise.race([
   Promise.resolve(promise).then(value=>({done:true,value}),error=>({done:true,error})),
   new Promise(resolve=>{timer=setTimeout(()=>resolve({done:false}),timeoutMs)})
  ]);
 }finally{if(timer)clearTimeout(timer)}
}
async function notifyAllChannels(env,ctx,message,pushMessage,options={}){
 const title=String(message?.title||'แจ้งเตือนจาก SSFinance').slice(0,256);
 const push=pushMessage||{};
 const plain=String(message?.text||'').replace(/\*|_/g,' ').replace(/\n{2,}/g,'\n').trim().replace(/^SSFinance\s*\|[^\n]*\n?/i,'').slice(0,900);
 const pushPayload={
  title:String(push.title||title),
  body:String(push.body||plain||message?.subtitle||'มีประกาศใหม่จาก SSFinance'),
  url:String(push.url||'/'),
  tag:String(push.tag||('ssfinance-'+Date.now())).replace(/[^A-Za-z0-9_-]/g,'-').slice(0,64),
  ...(push.image?{image:push.image}:{})
 };
 const emailBody=String(message?.text||[title,...(message?.fields||[]).map(field=>field.label+': '+field.value)].join('\n'));
 const discordTask=Promise.resolve().then(()=>discordSendAutomaticNotification(env,message))
  .then(async result=>{
   await recordDiscordNotificationDelivery(env,message,result);
   if(!result?.sent)console.error('Discord automatic notification not delivered',{title,channel_key:result?.channel_key||'',reason:result?.error||result?.reason||'unknown'});
   return result||{sent:false,error:'Discord returned no delivery result'};
  })
  .catch(async error=>{
   const reason=String(error?.message||error||'Discord delivery failed').slice(0,500);
   console.error('Discord automatic notification failed',{title,message:reason});
   await recordDiscordNotificationDelivery(env,message,{sent:false,error:reason},error);
   return {sent:false,error:reason};
  });
 const pushTask=Promise.resolve().then(()=>sendWebPushToAll(env,pushPayload))
  .catch(error=>{
   const reason=String(error?.message||error||'Web Push setup failed').slice(0,240);
   console.error('Web Push notification setup failed',{title,message:reason});
   return {sent:0,failed:1,total:0,expired:0,errors:[reason]};
  });
 const emailTask=Promise.resolve().then(()=>sendEmailToAllActiveUsers(env,title,emailBody))
  .catch(error=>{
   const reason=String(error?.message||error||'Email setup failed').slice(0,240);
   console.error('Email notification setup failed',{title,message:reason});
   return {sent:0,failed:1,skipped:0,available:true,errors:[reason]};
  });
 const completion=Promise.all([discordTask,pushTask,emailTask]).then(async ([discord,web_push,email])=>{
  const delivery={web_push,email,discord};
  await recordNotificationDelivery(env,message,delivery);
  return delivery;
 }).catch(error=>{
  const reason=String(error?.message||error||'Notification delivery failed').slice(0,400);
  console.error('SSFinance notification completion failed',{title,message:reason});
  return {
   discord:{sent:false,error:reason},
   web_push:{sent:0,failed:1,total:0,expired:0,errors:[reason]},
   email:{sent:0,failed:1,skipped:0,available:true,errors:[reason]}
  };
 });
 if(options?.waitForAll===true){
  const result=await waitForNotificationResult(completion,30000);
  if(result.done)return result.value;
  const discordResult=await waitForNotificationResult(discordTask,1000);
  return {
   discord:discordResult.done?discordResult.value:{sent:false,pending:true,error:'Discord delivery is still processing'},
   web_push:{scheduled:true,pending:true,sent:0,failed:0,total:0,expired:0,errors:[]},
   email:{scheduled:true,pending:true,sent:0,failed:0,skipped:0,available:gmailIsConfigured(env),errors:[]}
  };
 }
 let backgroundRegistered=false;
 if(typeof ctx?.waitUntil==='function'){
  try{ctx.waitUntil(completion);backgroundRegistered=true}
  catch(error){console.error('SSFinance notification waitUntil registration failed',{title,message:String(error?.message||error)})}
 }
 if(!backgroundRegistered){
  const result=await waitForNotificationResult(completion,12000);
  if(result.done)return result.value;
 }
 const discordResult=await waitForNotificationResult(discordTask,9000);
 const completed=await waitForNotificationResult(completion,1800);
 if(completed.done)return completed.value;
 return {
  discord:discordResult.done?discordResult.value:{sent:false,pending:true,error:'Discord delivery is still processing'},
  web_push:{scheduled:true,sent:0,failed:0,total:0,expired:0,errors:[]},
  email:{scheduled:true,sent:0,failed:0,skipped:0,available:gmailIsConfigured(env),errors:[]}
 };
}
async function collectContributionDebts(env,asOf=isoBangkokDay(),targetUserId=null){
 const [usersResult,periodsResult,paymentsResult]=await Promise.all([
  env.DB.prepare("SELECT id,display_name,username,role,created_at FROM users WHERE active=1 AND role<>'super_admin' "+(targetUserId?'AND id=? ':'')+"ORDER BY display_name").bind(...(targetUserId?[targetUserId]:[])).all(),
  env.DB.prepare('SELECT * FROM contribution_periods ORDER BY week_start').all(),
  env.DB.prepare('SELECT id,period_id,user_id,amount,status,submitted_at,reviewed_at,settled_at FROM contribution_payments ORDER BY reviewed_at,submitted_at').all()
 ]);
 const users=usersResult.results||[],periods=periodsResult.results||[],payments=paymentsResult.results||[],people=[],exclusionRows=await env.DB.prepare('SELECT period_id,user_id FROM contribution_period_exclusions').all(),excluded=new Set((exclusionRows.results||[]).map(x=>String(x.user_id)+'|'+String(x.period_id)));
 for(const user of users){
  const memberSince=dbUtcToBangkokDate(user.created_at),entries=[];
  for(const period of periods){
   if(memberSince&&String(period.week_start)<memberSince)continue;
   if(excluded.has(String(user.id)+'|'+String(period.id)))continue;
   const list=payments.filter(payment=>payment.user_id===user.id&&payment.period_id===period.id);
   const debt=await ensureContributionSettledAt(env,period,user.id,list,asOf);
   if(debt.totalDue>0){
    entries.push({period_id:period.id,title:period.title,week_start:period.week_start,due_at:period.due_at,late_fee_per_day:period.late_fee_per_day,principal_due:debt.principalDue,fee_due:debt.feeDue,total_due:debt.totalDue,pending:debt.pending,pending_review:debt.pendingReview,paid:debt.approved,late_days:debt.lateDays,settled_at:debt.settledAt});
   }
  }
  if(entries.length){
   people.push({user_id:user.id,name:user.display_name||user.username||'สมาชิก',username:user.username,role:user.role,principal_due:entries.reduce((sum,x)=>sum+x.principal_due,0),fee_due:entries.reduce((sum,x)=>sum+x.fee_due,0),total_due:entries.reduce((sum,x)=>sum+x.total_due,0),pending:entries.reduce((sum,x)=>sum+x.pending,0),periods:entries});
  }
 }
 return {people,periods:periods.length};
}
async function sendContributionReminders(env,slot,ctx){
 const date=isoBangkokDay(),runKey=date+':'+slot;
 await env.DB.prepare("INSERT OR IGNORE INTO contribution_reminder_runs(run_key,reminder_date,slot,status) VALUES(?,?,?,'running')").bind(runKey,date,slot).run();
 const run=await env.DB.prepare('SELECT status,discord_sent_at FROM contribution_reminder_runs WHERE run_key=?').bind(runKey).first();
 if(run?.status==='completed')return {skipped:true,reason:'already_sent'};
 try{
  const result=await collectContributionDebts(env,date),people=result.people||[];
  for(const person of people){
   for(const period of person.periods){
    const inserted=await env.DB.prepare('INSERT OR IGNORE INTO contribution_reminder_log(id,user_id,period_id,reminder_date,slot) VALUES(?,?,?,?,?)').bind(crypto.randomUUID(),person.user_id,period.period_id,date,slot).run();
    if((inserted.meta?.changes||0)===1){
     const body='เรียน คุณ '+String(person.name||'สมาชิก')+'\nเงินสมทบค้างชำระรอบ '+period.title+'\nเงินสมทบ: '+formatBahtAmount(period.principal_due)+'\nค่าปรับสะสม: '+formatBahtAmount(period.fee_due)+'\nยอดรวมที่ต้องชำระ: '+formatBahtAmount(period.total_due)+'\nกำหนดชำระ: '+formatContributionDueText(period.due_at)+'\nกรุณาเข้าสู่ระบบ SSFinance เพื่อตรวจสอบรายละเอียดและดำเนินการชำระเงิน';
     await env.DB.prepare('INSERT INTO notifications(id,user_id,title,body) VALUES(?,?,?,?)').bind(crypto.randomUUID(),person.user_id,'แจ้งเตือนเงินสมทบค้างชำระ',body).run();
     await sendExternalNotificationsToUsers(env,ctx,[person.user_id],'แจ้งเตือนเงินสมทบค้างชำระ',body,'/?view=contributions','ssfinance-contribution-reminder-'+runKey+'-'+period.period_id);
    }
   }
  }
  let discord={channel_sent:false,dm_sent:0,dm_failed:0};
  if(people.length&&!run?.discord_sent_at){
   discord=await discordSendContributionReminders(env,people,runKey,slot,'automatic');
   if(!discord.channel_sent)throw new Error('ไม่สามารถส่งข้อความแจ้งเตือนรายบุคคลครบทุกคนลงห้อง Discord การเงินได้: '+String(discord.channel_error||'ตรวจสอบการเชื่อมต่อห้องและบัญชี Discord ของสมาชิก'));
   await env.DB.prepare("UPDATE contribution_reminder_runs SET discord_sent_at=datetime('now','+7 hours') WHERE run_key=?").bind(runKey).run();
  }
  const delivery={sent:people.length,channels:['in-app','web-push','verified-email','discord'],discord};
  await env.DB.prepare("UPDATE contribution_reminder_runs SET status='completed',sent_at=datetime('now','+7 hours'),last_error='' WHERE run_key=?").bind(runKey).run();
  return {people:people.length,delivery};
 }catch(error){
  await env.DB.prepare("UPDATE contribution_reminder_runs SET status='failed',last_error=? WHERE run_key=?").bind(String(error?.message||error).slice(0,500),runKey).run();
  throw error;
 }
}
async function sendManualContributionReminder(env,userId=null,actorId='',ctx){
 const result=await collectContributionDebts(env,isoBangkokDay(),userId),people=result.people||[];
 if(!people.length)return {sent:0,people:[],message:'ไม่พบสมาชิกที่มียอดค้างชำระ'};
 for(const person of people){
  const lines=person.periods.map(period=>'รอบ '+period.title+': เงินสมทบ '+formatBahtAmount(period.principal_due)+' ค่าปรับ '+formatBahtAmount(period.fee_due)+' รวม '+formatBahtAmount(period.total_due)+' กำหนดชำระ '+formatContributionDueText(period.due_at));
  const body='เรียน คุณ '+String(person.name||'สมาชิก')+'\nแจ้งเตือนให้ชำระเงินสมทบที่ค้างอยู่\n'+lines.join('\n')+'\nยอดค้างรวม '+formatBahtAmount(person.total_due)+'\nกรุณาเข้าสู่ระบบ SSFinance เพื่อตรวจสอบรายละเอียดและดำเนินการชำระเงิน';
  await env.DB.prepare('INSERT INTO notifications(id,user_id,title,body) VALUES(?,?,?,?)').bind(crypto.randomUUID(),person.user_id,'แจ้งเตือนเงินสมทบค้างชำระ',body).run();
  await sendExternalNotificationsToUsers(env,ctx,[person.user_id],'แจ้งเตือนเงินสมทบค้างชำระ',body,'/?view=contributions','ssfinance-manual-contribution-'+crypto.randomUUID());
  if(actorId)await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id,details) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),actorId,'remind','contribution_member',person.user_id,JSON.stringify({total_due:person.total_due,period_count:person.periods.length,channel:'manual'})).run();
 }
 return {sent:people.length,people,delivery:{sent:people.length,channel:'in-app, web-push, verified-email'}};
}
async function sendContributionPeriodSummary(env,ctx){
 const asOf=isoBangkokDay(),cutoff=asOf+'T00:00';
 const period=await env.DB.prepare("SELECT * FROM contribution_periods WHERE due_at<=? ORDER BY due_at DESC,week_start DESC LIMIT 1").bind(cutoff).first();
 if(!period)return {skipped:true,reason:'no_due_period'};
 const runKey='period-summary:'+String(period.id);
 await env.DB.prepare("INSERT OR IGNORE INTO contribution_reminder_runs(run_key,reminder_date,slot,status) VALUES(?,?,?,'running')").bind(runKey,asOf,'weekly-summary').run();
 const run=await env.DB.prepare('SELECT status FROM contribution_reminder_runs WHERE run_key=?').bind(runKey).first();
 if(run?.status==='completed')return {skipped:true,reason:'already_sent',period_id:period.id};
 try{
  const [usersResult,paymentsResult,exclusionsResult]=await Promise.all([
   env.DB.prepare("SELECT id,display_name,username,created_at FROM users WHERE active=1 AND role<>'super_admin' ORDER BY display_name").all(),
   env.DB.prepare('SELECT id,period_id,user_id,amount,status,submitted_at,reviewed_at,settled_at FROM contribution_payments WHERE period_id=? ORDER BY submitted_at').bind(period.id).all(),
   env.DB.prepare('SELECT user_id FROM contribution_period_exclusions WHERE period_id=?').bind(period.id).all()
  ]);
  const excluded=new Set((exclusionsResult.results||[]).map(x=>String(x.user_id)));
  const payments=paymentsResult.results||[],eligible=[];
  let paidMembers=0,pendingMembers=0,arrearsMembers=0,receivedPrincipal=0,pendingAmount=0,accruedFees=0,paidFees=0,unpaidFees=0;
  for(const member of usersResult.results||[]){
   const memberSince=dbUtcToBangkokDate(member.created_at);
   if((memberSince&&String(period.week_start)<memberSince)||excluded.has(String(member.id)))continue;
   const mine=payments.filter(payment=>payment.user_id===member.id);
   const debt=contributionDebt(period,mine,asOf);
   eligible.push(member);
   receivedPrincipal+=Math.min(Number(period.amount||0),Number(debt.approved||0));
   pendingAmount+=Number(debt.pending||0);
   accruedFees+=Number(debt.accruedFee||0);
   paidFees+=Number(debt.feePaid||0);
   unpaidFees+=Number(debt.feeDue||0);
   if(debt.totalDue===0&&Number(debt.approved||0)>=Number(period.amount||0))paidMembers++;
   else if(debt.pendingReview)pendingMembers++;
   else arrearsMembers++;
  }
  const totalMembers=eligible.length,requiredPrincipal=Number(period.amount||0)*totalMembers;
  const outstandingPrincipal=Math.max(0,requiredPrincipal-receivedPrincipal);
  const summary={
   period_id:period.id,period_title:period.title,due_at:period.due_at,total_members:totalMembers,
   paid_members:paidMembers,pending_members:pendingMembers,arrears_members:arrearsMembers,
   required_principal:requiredPrincipal,received_principal:receivedPrincipal,outstanding_principal:outstandingPrincipal,
   accrued_fees:accruedFees,paid_fees:paidFees,unpaid_fees:unpaidFees,pending_amount:pendingAmount
  };
  const title='สรุปยอดเงินสมทบประจำงวด';
  const body=[
   'รอบ: '+String(period.title||'เงินสมทบ'),
   'กำหนดชำระ: '+formatContributionDueText(period.due_at),
   'สมาชิกที่ต้องชำระ: '+totalMembers+' คน',
   'ชำระครบแล้ว: '+paidMembers+' คน',
   'รอตรวจสอบหลักฐาน: '+pendingMembers+' คน',
   'ค้างชำระ: '+arrearsMembers+' คน',
   'ยอดเงินสมทบที่ต้องจัดเก็บ: '+formatBahtAmount(requiredPrincipal),
   'ยอดเงินสมทบที่ได้รับ: '+formatBahtAmount(receivedPrincipal),
   'ยอดเงินสมทบที่ยังค้าง: '+formatBahtAmount(outstandingPrincipal),
   'ค่าปรับสะสม: '+formatBahtAmount(accruedFees),
   'ค่าปรับที่ยังค้าง: '+formatBahtAmount(unpaidFees),
   'ยอดที่อยู่ระหว่างตรวจสอบ: '+formatBahtAmount(pendingAmount)
  ].join('\n');
  const discord=await discordSendFinanceEvent(env,{
   title,
   description:'หมดเขตการชำระเงินสมทบประจำงวดแล้ว รายงานสรุปจากข้อมูลในระบบ SSFinance',
   fields:[
    {label:'รอบเงินสมทบ',value:String(period.title||'-'),inline:false},
    {label:'สมาชิกทั้งหมด',value:String(totalMembers)+' คน'},
    {label:'ชำระแล้ว',value:String(paidMembers)+' คน'},
    {label:'รอตรวจสอบ',value:String(pendingMembers)+' คน'},
    {label:'ค้างชำระ',value:String(arrearsMembers)+' คน'},
    {label:'ยอดที่ต้องจัดเก็บ',value:formatBahtAmount(requiredPrincipal)},
    {label:'ยอดที่ได้รับ',value:formatBahtAmount(receivedPrincipal)},
    {label:'ยอดเงินสมทบที่ยังค้าง',value:formatBahtAmount(outstandingPrincipal)},
    {label:'ค่าปรับสะสม',value:formatBahtAmount(accruedFees)},
    {label:'ค่าปรับที่ยังค้าง',value:formatBahtAmount(unpaidFees)},
    {label:'ยอดรอตรวจสอบ',value:formatBahtAmount(pendingAmount)},
    {label:'กำหนดชำระ',value:formatContributionDueText(period.due_at),inline:false}
   ]
  });
  await env.DB.prepare('INSERT INTO notifications(id,user_id,title,body) VALUES(?,?,?,?)').bind(crypto.randomUUID(),null,title,body).run();
  await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id,details) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),null,'send','contribution_period_summary',period.id,JSON.stringify(summary)).run();
  await sendExternalNotificationsToUsers(env,ctx,eligible.map(x=>x.id),title,body,'/?view=contributions','ssfinance-period-summary-'+period.id);
  await env.DB.prepare("UPDATE contribution_reminder_runs SET status='completed',sent_at=datetime('now','+7 hours'),discord_sent_at=datetime('now','+7 hours'),last_error='' WHERE run_key=?").bind(runKey).run();
  return {ok:true,summary,discord};
 }catch(error){
  await env.DB.prepare("UPDATE contribution_reminder_runs SET status='failed',last_error=? WHERE run_key=?").bind(String(error?.message||error).slice(0,500),runKey).run();
  throw error;
 }
}
html = html.replace('function drawDashboardChart(s){',"\nasync function renderDiscordNotifications(){\n if(!window.ssUser||(window.ssUser.role!=='super_admin'&&window.ssUser.is_developer!==true)){page('ไม่มีสิทธิ์เข้าถึง','หน้านี้สำหรับผู้ดูแลระบบสูงสุดและนักพัฒนาเท่านั้น','<section class=\"card empty\">ไม่มีสิทธิ์ส่งการแจ้งเตือน Discord</section>');return}\n const channelData=await api('/discord/channels'),channels=channelData.channels||[];\n const menuLabels={dashboard:'หน้าหลัก',finance:'การเงิน',contributions:'เงินสมทบสาขา',reimbursements:'เบิกจ่าย / ขออนุมัติ',projects:'โครงการและกิจกรรม',documents:'เอกสารและไฟล์',reports:'รายงาน',members:'สมาชิกและสิทธิ์',settings:'ตั้งค่าระบบ',audit:'ประวัติการดำเนินการ',announcements:'จัดการแจ้งเตือน','pwa-install':'ติดตั้งแอป SSFinance','web-push-manager':'จัดการ Web Push','security-2fa':'ความปลอดภัย: 2FA','security-email':'ความปลอดภัย: อีเมล','security-passkeys':'ความปลอดภัย: Passkey','discord-account':'เชื่อมต่อบัญชี Discord'};\n const channelOptions=channels.map(x=>'<option value=\"'+esc(x.id)+'\">#'+esc(x.name)+'</option>').join('');\n page('ส่งการแจ้งเตือน Discord','เลือกห้อง เขียนข้อความ ตรวจสอบพรีวิว แล้วกดส่ง','<section class=\"card\"><form id=\"discordSendForm\"><label>ห้อง Discord ที่ต้องการส่ง</label><select class=\"field\" id=\"discordNoticeChannel\" required><option value=\"\">เลือกห้อง</option>'+channelOptions+'</select><label>ข้อความแจ้งเตือน (HTML)</label><textarea class=\"field\" id=\"discordNoticeHtml\" rows=\"9\" style=\"height:auto;min-height:180px;white-space:pre-wrap\" placeholder=\"<h2>ประกาศจาก SSFinance</h2><p>รายละเอียดการแจ้งเตือน...</p>\" required></textarea><p class=\"muted\">รองรับหัวข้อ ตัวหนา ตัวเอียง รายการ ลิงก์ และการจัดย่อหน้า ระบบจะแปลง HTML เป็น Embed ที่ Discord รองรับ</p><section style=\"border:1px solid var(--line);border-radius:14px;padding:14px;margin:14px 0\"><h3 style=\"margin-top:0\">ปุ่มในข้อความ (ไม่บังคับ สูงสุด 5 ปุ่ม)</h3><label>ชื่อปุ่ม</label><input class=\"field\" id=\"discordButtonLabel\" maxlength=\"80\" placeholder=\"เช่น เปิดรายละเอียด\"><label>เมื่อกดปุ่ม</label><select class=\"field\" id=\"discordButtonType\"><option value=\"url\">เปิด URL</option><option value=\"internal\">เปิดเมนูภายในระบบ</option></select><div id=\"discordButtonUrlWrap\"><label>URL ปลายทาง (HTTPS)</label><input class=\"field\" id=\"discordButtonUrl\" type=\"url\" placeholder=\"https://example.com\"></div><div id=\"discordButtonMenuWrap\" style=\"display:none\"><label>เลือกเมนูภายใน SSFinance</label><select class=\"field\" id=\"discordButtonMenu\">'+Object.keys(menuLabels).map(key=>'<option value=\"'+key+'\">'+menuLabels[key]+'</option>').join('')+'</select></div><button class=\"action\" type=\"button\" id=\"discordButtonAdd\">เพิ่มปุ่ม</button><div id=\"discordButtonList\" style=\"display:grid;gap:7px;margin-top:10px\"></div></section><h3>พรีวิวการแจ้งเตือน</h3><div id=\"discordNoticePreview\" style=\"border-left:4px solid #760d35;border-radius:8px;background:#2b2d31;color:#f2f3f5;padding:16px;min-height:110px\"><div style=\"color:#b5bac1\">พรีวิวจะแสดงที่นี่</div></div><button class=\"primary\" type=\"submit\" id=\"discordNoticeSend\" style=\"margin-top:16px\">ส่งการแจ้งเตือน Discord</button></form></section>');\n const form=document.getElementById('discordSendForm'),htmlInput=document.getElementById('discordNoticeHtml'),preview=document.getElementById('discordNoticePreview'),typeInput=document.getElementById('discordButtonType'),urlWrap=document.getElementById('discordButtonUrlWrap'),menuWrap=document.getElementById('discordButtonMenuWrap'),buttonList=document.getElementById('discordButtonList');\n let buttons=[];\n function safePreview(source){\n  const parsed=new DOMParser().parseFromString(String(source||''),'text/html'),allowed=new Set(['P','DIV','BR','STRONG','B','EM','I','U','S','DEL','UL','OL','LI','H1','H2','H3','H4','BLOCKQUOTE','CODE','PRE','A']);\n  function clone(node){\n   if(node.nodeType===3)return document.createTextNode(node.nodeValue||'');\n   if(node.nodeType!==1)return document.createDocumentFragment();\n   const tag=node.tagName.toUpperCase();\n   if(['SCRIPT','STYLE','IFRAME','OBJECT','SVG','MATH','VIDEO','AUDIO'].includes(tag))return document.createDocumentFragment();\n   const output=allowed.has(tag)?document.createElement(tag.toLowerCase()):document.createDocumentFragment();\n   if(tag==='A'&&output.nodeType===1){const href=String(node.getAttribute('href')||'');if(/^https:\\/\\//i.test(href)){output.setAttribute('href',href);output.setAttribute('target','_blank');output.setAttribute('rel','noopener noreferrer')}}\n   node.childNodes.forEach(child=>output.appendChild(clone(child)));\n   return output;\n  }\n  preview.replaceChildren();\n  const body=document.createElement('div');body.style.whiteSpace='normal';body.style.overflowWrap='anywhere';\n  parsed.body.childNodes.forEach(node=>body.appendChild(clone(node)));\n  if(!body.textContent.trim()&&!body.querySelector('*')){body.textContent='พรีวิวจะแสดงที่นี่';body.style.color='#b5bac1'}\n  const heading=document.createElement('div');heading.textContent='ประกาศจาก SSFinance';heading.style.cssText='font-weight:700;font-size:14px;margin-bottom:9px;color:#fff';preview.appendChild(heading);\n  preview.appendChild(body);\n  if(buttons.length){const row=document.createElement('div');row.style.cssText='display:flex;gap:7px;flex-wrap:wrap;margin-top:12px';buttons.forEach(item=>{const pill=document.createElement('span');pill.textContent=item.label;pill.style.cssText='display:inline-block;background:#5865f2;color:white;border-radius:5px;padding:6px 10px;font-size:13px';row.appendChild(pill)});preview.appendChild(row)}\n }\n function drawButtons(){\n  buttonList.replaceChildren();\n  buttons.forEach((item,index)=>{\n   const row=document.createElement('div');row.style.cssText='display:flex;align-items:center;justify-content:space-between;gap:10px;border:1px solid var(--line);border-radius:9px;padding:8px 10px';\n   const label=document.createElement('span');label.textContent=item.label+' · '+(item.target_type==='url'?'เปิด URL':'เมนู '+(menuLabels[item.target_value]||item.target_value));\n   const remove=document.createElement('button');remove.type='button';remove.className='action danger';remove.textContent='ลบ';remove.onclick=()=>{buttons.splice(index,1);drawButtons();safePreview(htmlInput.value)};\n   row.append(label,remove);buttonList.appendChild(row);\n  });\n }\n htmlInput.addEventListener('input',()=>safePreview(htmlInput.value));\n typeInput.addEventListener('change',()=>{const internal=typeInput.value==='internal';urlWrap.style.display=internal?'none':'block';menuWrap.style.display=internal?'block':'none'});\n document.getElementById('discordButtonAdd').onclick=()=>{\n  const label=String(document.getElementById('discordButtonLabel').value||'').trim(),kind=typeInput.value;\n  if(!label){notify('กรุณากรอกชื่อปุ่ม','error');return}\n  if(buttons.length>=5){notify('เพิ่มปุ่มได้สูงสุด 5 ปุ่ม','warning');return}\n  let target='';\n  if(kind==='url'){target=String(document.getElementById('discordButtonUrl').value||'').trim();if(!/^https:\\/\\//i.test(target)){notify('กรุณาระบุ URL ที่ขึ้นต้นด้วย https://','error');return}}\n  else target=String(document.getElementById('discordButtonMenu').value||'');\n  buttons.push({label:label.slice(0,80),target_type:kind,target_value:target});\n  document.getElementById('discordButtonLabel').value='';drawButtons();safePreview(htmlInput.value);\n };\n form.onsubmit=async event=>{\n  event.preventDefault();\n  const button=document.getElementById('discordNoticeSend');button.disabled=true;\n  try{await api('/discord/send',{method:'POST',body:JSON.stringify({channel_id:document.getElementById('discordNoticeChannel').value,html:htmlInput.value,buttons})});notify('ส่งการแจ้งเตือน Discord เรียบร้อยแล้ว');htmlInput.value='';buttons=[];drawButtons();safePreview('')}\n  catch(error){notify(error.message||'ส่งการแจ้งเตือนไม่สำเร็จ','error')}\n  finally{if(button.isConnected)button.disabled=false}\n };\n safePreview('');\n}\nasync function renderDiscordAccount(){\n const data=await api('/discord/account'),account=data.account||null;\n page('เชื่อมต่อบัญชี Discord','เชื่อมบัญชี Discord เข้ากับบัญชี SSFinance เพื่อใช้ลงชื่อเข้าใช้ในครั้งต่อไป',\n '<section class=\"card\"><h3>สถานะการเชื่อมต่อ</h3>'+(account?'<div style=\"display:flex;align-items:center;gap:13px\"><div class=\"avatar\"><i class=\"fa-brands fa-discord\"></i></div><div><b>'+esc(account.global_name||account.username||'Discord User')+'</b><div class=\"muted\">ชื่อผู้ใช้: '+esc(account.username||'-')+'</div><small class=\"muted\">Discord User ID: '+esc(account.discord_user_id)+'</small></div></div><p class=\"money-positive\" style=\"margin-top:14px\">เชื่อมต่อบัญชี Discord แล้ว</p><button class=\"action danger\" type=\"button\" id=\"discordUnlinkButton\">ยกเลิกการเชื่อมต่อ</button>':'<p class=\"muted\">ยังไม่ได้เชื่อมต่อบัญชี Discord กับบัญชี SSFinance นี้</p><a class=\"discord-login-button\" style=\"text-decoration:none\" href=\"/api/discord/oauth/start?mode=link\"><i class=\"fa-brands fa-discord\"></i> เชื่อมต่อบัญชีด้วย Discord</a>')+'</section><section class=\"card\"><h3>การลงชื่อเข้าใช้ด้วย Discord</h3><p class=\"muted\">หลังเชื่อมต่อแล้ว สามารถกลับไปหน้า Login และเลือกลงชื่อเข้าใช้ด้วย Discord ได้ บัญชี Discord นี้จะเข้าถึงได้เฉพาะบัญชี SSFinance ที่ผูกไว้</p></section>');\n const unlink=document.getElementById('discordUnlinkButton');\n if(unlink)unlink.onclick=async()=>{\n  const result=await Swal.fire({icon:'warning',title:'ยกเลิกการเชื่อมต่อ Discord?',text:'คุณจะไม่สามารถใช้ Discord เพื่อเข้าสู่ระบบ SSFinance ได้จนกว่าจะเชื่อมต่อใหม่',showCancelButton:true,confirmButtonText:'ยกเลิกการเชื่อมต่อ',cancelButtonText:'กลับ',confirmButtonColor:'#b42318'});\n  if(!result.isConfirmed)return;unlink.disabled=true;\n  try{await api('/discord/account',{method:'DELETE'});notify('ยกเลิกการเชื่อมต่อแล้ว');await renderDiscordAccount()}\n  catch(error){notify(error.message||'ไม่สามารถยกเลิกการเชื่อมต่อได้','error');unlink.disabled=false}\n };\n}\n"+'function drawDashboardChart(s){');
const discordLoginMarkup="<script>(function(){\n const params=new URLSearchParams(location.search),token=params.get('discord_2fa'),error=params.get('discord_error'),linked=params.get('discord_link'),box=document.getElementById('loginError');\n const discordLogin=document.querySelector('.discord-login-button'),paymentToken=params.get('discord_payment');\n if(discordLogin&&paymentToken){const loginUrl=new URL(discordLogin.href,location.origin);loginUrl.searchParams.set('payment_token',paymentToken);discordLogin.href=loginUrl.pathname+loginUrl.search;}\n if(error){if(box){box.textContent=error;box.style.display='block'}else if(window.Swal)Swal.fire({icon:'error',title:'Discord',text:error,confirmButtonColor:'#760d35'});}\n if(linked==='success'&&window.Swal)Swal.fire({icon:'success',title:'เชื่อมต่อบัญชี Discord แล้ว',confirmButtonColor:'#760d35'});\n if(!token)return;\n const run=async()=>{\n  const result=await Swal.fire({icon:'info',title:'ยืนยันตัวตนสองขั้นตอน',text:'กรอกรหัส 6 หลักจากแอปยืนยันตัวตนของคุณ',input:'text',inputPlaceholder:'รหัสยืนยัน 6 หลัก',inputAttributes:{inputmode:'numeric',maxlength:6,autocomplete:'one-time-code',autocapitalize:'off'},showCancelButton:true,confirmButtonText:'ยืนยันตัวตน',cancelButtonText:'ยกเลิก',confirmButtonColor:'#760d35',inputValidator:value=>/^[0-9]{6}$/.test(String(value||''))?undefined:'กรุณากรอกรหัสให้ครบ 6 หลัก'});\n  if(!result.isConfirmed)return;\n  try{\n   const response=await fetch('/api/login/2fa',{method:'POST',credentials:'include',cache:'no-store',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({challenge_token:token,code:result.value})});\n   const data=await response.json().catch(()=>({}));if(!response.ok)throw new Error(data.message||'ยืนยันตัวตนไม่สำเร็จ');\n   params.delete('discord_2fa');params.set('login','success');location.replace('/?'+params.toString());\n  }catch(err){if(box){box.textContent=err.message;box.style.display='block'}else Swal.fire({icon:'error',title:'ยืนยันตัวตนไม่สำเร็จ',text:err.message,confirmButtonColor:'#760d35'})}\n };\n if(window.Swal)run();else if(box){box.textContent='ไม่สามารถโหลดหน้าต่างยืนยันตัวตนได้ กรุณารีเฟรชหน้า';box.style.display='block'}\n})();</script>"+'</body></html>';
const discordBodyClose=html.lastIndexOf('</body></html>');
if(discordBodyClose>=0)html=html.slice(0,discordBodyClose)+discordLoginMarkup+html.slice(discordBodyClose);
export default {async scheduled(controller,env,ctx){
 try{
  await processMaintenanceEnd(env,ctx);
  try{await ensureDiscordReportPanel(env)}catch(error){console.error('Discord report panel setup failed',{message:error?.message})}
  if(await yearSetting(env,'year_switch_lock',''))return;
  const local=new Date(Number(controller?.scheduledTime||Date.now())+7*60*60*1000);
  const hour=local.getUTCHours(),minute=local.getUTCMinutes(),weekday=local.getUTCDay();
  if(weekday===4&&hour===0&&minute===0){
   await sendContributionPeriodSummary(env,ctx);
   return;
  }
  if(minute!==0)return;
  if(hour===9){
   await sendContributionReminders(env,'09:00',ctx);
   if(weekday!==1)return;
  }else if(hour===19){
   await sendContributionReminders(env,'19:00',ctx);
   return;
  }else return;
  const rows=await env.DB.prepare("SELECT key,value FROM settings WHERE key IN ('contribution_amount','contribution_due_time','late_fee_per_day')").all();
  const settings=Object.fromEntries((rows.results||[]).map(x=>[x.key,x.value]));
  const amount=Math.round(Number(settings.contribution_amount||0)*100);
  if(!Number.isSafeInteger(amount)||amount<=0)return;
  const activeYear=Number(await yearSetting(env,'current_financial_year',String(local.getUTCFullYear()+543)));
  if(activeYear!==local.getUTCFullYear()+543)return;
  if(local.getUTCDay()!==1)return;
  const date=[local.getUTCFullYear(),String(local.getUTCMonth()+1).padStart(2,'0'),String(local.getUTCDate()).padStart(2,'0')].join('-');
  const exists=await env.DB.prepare('SELECT id FROM contribution_periods WHERE week_start=?').bind(date).first();
  if(exists)return;
  const id=crypto.randomUUID(),due=isoAddDays(date,2)+'T'+String(settings.contribution_due_time||'23:59'),fee=Math.round(Number(settings.late_fee_per_day??5)*100),title='เงินสมทบสัปดาห์วันที่ '+date;
  const created=await env.DB.prepare('INSERT OR IGNORE INTO contribution_periods(id,title,week_start,due_at,amount,late_fee_per_day,created_by) VALUES(?,?,?,?,?,?,?)').bind(id,title,date,due,amount,fee,'admin-001').run();
  if((created.meta?.changes||0)!==1)return;
  await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id,details) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),'admin-001','auto_create','contribution_period',id,JSON.stringify({week_start:date,amount,due_at:due})).run();
  await env.DB.prepare('INSERT INTO notifications(id,user_id,title,body) VALUES(?,?,?,?)').bind(crypto.randomUUID(),null,'สร้างรอบเงินสมทบประจำสัปดาห์แล้ว',title+' กำหนดชำระภายในวันพุธ '+due).run();
   await notifyAllChannels(env,ctx,{mode:'text',discordCategory:'finance',title:'เปิดรอบเงินสมทบประจำสัปดาห์',text:'*SSFinance | แจ้งข่าวสารสาขา*\nเปิดรอบเงินสมทบประจำสัปดาห์แล้ว\nกรุณาเข้าสู่ระบบ SSFinance เพื่อตรวจสอบกำหนดชำระและรายละเอียดของท่าน'},{title:'เปิดรอบเงินสมทบประจำสัปดาห์',body:'ระบบเปิดรอบเงินสมทบประจำสัปดาห์แล้ว กรุณาเข้าสู่ระบบ SSFinance เพื่อตรวจสอบกำหนดชำระและรายละเอียดของท่าน',url:'/?view=contributions',tag:'ssfinance-contribution-round'});
 }catch(error){console.error('SSFinance scheduled task failed',{cron:controller?.cron,message:error?.message})}
},async fetch(request,env,ctx){try{const url=new URL(request.url);if(request.method==='GET'&&(url.searchParams.has('username')||url.searchParams.has('password'))){url.search='';return Response.redirect(url.toString(),303)}
if(request.method==='GET'&&url.pathname==='/manifest.webmanifest'){
 const manifest={id:'/',name:'ระบบสาขาสังคม | SSFinance',short_name:'SSFinance',description:'ระบบบริหารจัดการการเงิน สาขาสังคมศึกษา',start_url:'/?source=pwa',scope:'/',display:'standalone',background_color:'#fcf8f8',theme_color:'#760d35',orientation:'any',icons:[{src:'/pwa-icon-192.png',sizes:'192x192',type:'image/png',purpose:'any'},{src:'/pwa-icon-512.png',sizes:'512x512',type:'image/png',purpose:'any maskable'},{src:'/pwa-icon.svg',sizes:'any',type:'image/svg+xml',purpose:'any maskable'}]};
 return new Response(JSON.stringify(manifest),{headers:{'content-type':'application/manifest+json; charset=utf-8','cache-control':'public, max-age=3600'}});
}
if(request.method==='GET'&&url.pathname==='/sw.js')return new Response(PWA_SERVICE_WORKER,{headers:{'content-type':'application/javascript; charset=utf-8','service-worker-allowed':'/','cache-control':'no-cache'}});
if(request.method==='GET'&&url.pathname==='/pwa-notification-badge.png')return new Response(PWA_NOTIFICATION_BADGE_PNG,{headers:{'content-type':'image/png','cache-control':'public, max-age=31536000, immutable','x-content-type-options':'nosniff'}});
if(request.method==='GET'&&url.pathname==='/pwa-icon.svg')return new Response(PWA_ICON_SVG,{headers:{'content-type':'image/svg+xml; charset=utf-8','cache-control':'public, max-age=86400'}});
if(request.method==='GET'&&(url.pathname==='/pwa-icon-192.png'||url.pathname==='/pwa-icon-512.png')){
 const icon=await env.FILES.get(url.pathname==='/pwa-icon-192.png'?'pwa/icon-192.png':'pwa/icon-512.png');
 if(icon)return new Response(icon.body,{headers:{'content-type':'image/png','cache-control':'public, max-age=86400','x-content-type-options':'nosniff'}});
 return new Response(PWA_ICON_SVG,{headers:{'content-type':'image/svg+xml; charset=utf-8','cache-control':'public, max-age=86400'}});
}

if(request.method==='GET'&&url.pathname==='/api/web-push/image'){
 const id=String(url.searchParams.get('id')||'');if(!/^[0-9a-f-]{36}$/i.test(id))return new Response(null,{status:404});
 const row=await env.DB.prepare('SELECT image_key FROM web_push_notifications WHERE id=?').bind(id).first();if(!row?.image_key)return new Response(null,{status:404});
 const object=await env.FILES.get(row.image_key);if(!object)return new Response(null,{status:404});
 return new Response(object.body,{headers:{'content-type':object.httpMetadata?.contentType||'image/jpeg','cache-control':'public, max-age=86400','x-content-type-options':'nosniff'}});
}
if(url.pathname==='/setup'&&request.method==='GET')return new Response("<!doctype html><html lang='th'><meta charset='utf-8'><meta name='viewport' content='width=device-width'><title>ตั้งค่าผู้ดูแลระบบ</title><style>body{font-family:Arial,sans-serif;background:#fcf6f8;display:grid;place-items:center;min-height:100vh;margin:0}.box{background:white;padding:30px;border-radius:20px;max-width:420px;width:90%;box-shadow:0 10px 40px #5002}input,button{width:100%;padding:13px;margin:9px 0;border:1px solid #ddd;border-radius:10px;box-sizing:border-box}button{background:#760d35;color:white;border:0}</style><form class='box' id='f'><h2>ตั้งค่าผู้ดูแลระบบครั้งแรก</h2><p>กำหนดรหัสผ่านสำหรับบัญชีผู้ดูแลระบบสูงสุด</p><input id='token' placeholder='รหัสตั้งค่าเริ่มต้น' required><input id='password' type='password' minlength='10' placeholder='กำหนดรหัสผ่านอย่างน้อย 10 ตัวอักษร' required><button>บันทึกและเปิดใช้งาน</button><p id='message'></p></form><script>document.getElementById('f').onsubmit=async e=>{e.preventDefault();const r=await fetch('/api/bootstrap',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({token:document.getElementById('token').value,password:document.getElementById('password').value})});const d=await r.json();document.getElementById('message').textContent=d.message||'เกิดข้อผิดพลาด';if(r.ok)setTimeout(()=>location.href='/',1200)}</script></html>",{headers:{'content-type':'text/html; charset=utf-8'}});if(request.method==='GET'&&url.pathname==='/robots.txt'){
 const body=[
  'User-agent: *',
  'Allow: /about',
  'Allow: /sitemap.xml',
  'Allow: /termsofservice',
  'Allow: /privacypolicy',
  'Allow: /support',
  'Disallow: /api/',
  'Disallow: /setup',
  'Disallow: /developer/',
  'Disallow: /cdn-cgi/',
  'Sitemap: '+url.origin+'/sitemap.xml'
 ].join('\n')+'\n';
 return new Response(body,{headers:{'content-type':'text/plain; charset=utf-8','cache-control':'public, max-age=3600','x-content-type-options':'nosniff'}});
}
if(request.method==='GET'&&url.pathname==='/sitemap.xml'){
 const today=new Date().toISOString().slice(0,10);
 const publicPaths=['/about','/termsofservice','/privacypolicy','/support'];
 const urls=publicPaths.map(path=>'<url><loc>'+url.origin+path+'</loc><lastmod>'+today+'</lastmod></url>').join('');
 const body='<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls+'</urlset>';
 return new Response(body,{headers:{'content-type':'application/xml; charset=utf-8','cache-control':'public, max-age=3600','x-content-type-options':'nosniff'}});
}
if(request.method==='GET'&&url.pathname==='/about'){
 const title='SSFinance | ระบบบริหารการเงินสาขาสังคมศึกษา มหาวิทยาลัยบูรพา';
 const description='SSFinance ระบบบริหารจัดการการเงินของสาขาสังคมศึกษา มหาวิทยาลัยบูรพา สำหรับติดตามเงินสมทบ รายรับ–รายจ่าย งบประมาณ โครงการ เอกสาร และประกาศของสาขา';
 const structuredData=[
  {'@context':'https://schema.org','@type':'WebSite','name':'SSFinance','url':url.origin+'/about','inLanguage':'th'},
  {'@context':'https://schema.org','@type':'SoftwareApplication','name':'SSFinance','applicationCategory':'FinanceApplication','operatingSystem':'Web browser','inLanguage':'th','description':description,'url':url.origin+'/about','image':url.origin+'/pwa-icon-512.png','publisher':{'@type':'Organization','name':'สาขาสังคมศึกษา มหาวิทยาลัยบูรพา'}}
 ];
 const jsonLd=JSON.stringify(structuredData);
 const page='<!doctype html><html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#760d35"><meta name="robots" content="index,follow,max-image-preview:large"><title>'+title+'</title><meta name="description" content="'+description+'"><link rel="canonical" href="'+url.origin+'/about"><link rel="icon" href="/pwa-icon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/pwa-icon-192.png"><meta property="og:type" content="website"><meta property="og:locale" content="th_TH"><meta property="og:site_name" content="SSFinance"><meta property="og:title" content="'+title+'"><meta property="og:description" content="'+description+'"><meta property="og:url" content="'+url.origin+'/about"><meta property="og:image" content="'+url.origin+'/pwa-icon-512.png"><meta property="og:image:width" content="512"><meta property="og:image:height" content="512"><meta name="twitter:card" content="summary"><meta name="twitter:title" content="'+title+'"><meta name="twitter:description" content="'+description+'"><script type="application/ld+json">'+jsonLd+'</script><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Sarabun:wght@300;400;500;600;700&display=swap" rel="stylesheet"><style>*{box-sizing:border-box}body{margin:0;background:#fcf8f8;color:#30252b;font-family:Sarabun,Tahoma,sans-serif;line-height:1.75}.wrap{width:min(100% - 32px,980px);margin:auto}.top{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:18px 0}.brand{display:flex;align-items:center;gap:12px;color:#760d35;font-weight:700;font-size:21px;text-decoration:none}.brand img{width:44px;height:44px;object-fit:contain}.nav{display:flex;gap:16px;flex-wrap:wrap}.nav a,.link{color:#760d35;text-decoration:none}.hero{padding:64px 28px 58px;margin:18px 0 26px;border-radius:28px;background:linear-gradient(135deg,#760d35,#a52b59);color:white;box-shadow:0 18px 45px #4b18301a}.eyebrow{font-size:15px;letter-spacing:.04em;opacity:.88}.hero h1{font-size:clamp(30px,5vw,48px);line-height:1.2;margin:10px 0 16px}.hero p{font-size:20px;max-width:760px;margin:0;opacity:.96}.actions{display:flex;gap:12px;flex-wrap:wrap;margin-top:25px}.btn{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:10px 22px;border-radius:999px;background:white;color:#760d35;text-decoration:none;font-weight:700}.btn.alt{background:#ffffff18;color:white;border:1px solid #ffffff80}.section{padding:20px 4px 12px}.section h2{color:#760d35;font-size:27px;margin:0 0 12px}.section p{font-size:18px;margin:8px 0 14px}.cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}.card{padding:20px;border:1px solid #eadfe3;border-radius:18px;background:white}.card h3{color:#760d35;margin:0 0 6px;font-size:20px}.card p{margin:0;font-size:16px;color:#62565c}.keywords{display:flex;flex-wrap:wrap;gap:9px;margin:14px 0 30px}.tag{padding:6px 12px;border-radius:999px;background:#f4e6eb;color:#6d2844;font-size:15px}.footer{border-top:1px solid #eadfe3;margin-top:30px;padding:22px 0 34px;color:#7e7177;font-size:14px}.footer a{color:#760d35;margin-right:14px}@media(max-width:650px){.top{align-items:flex-start;flex-direction:column}.hero{padding:38px 22px;border-radius:22px}.hero p{font-size:18px}.cards{grid-template-columns:1fr}.section p{font-size:17px}}</style></head><body><div class="wrap"><header class="top"><a class="brand" href="/about"><img src="/pwa-icon-192.png" alt="โลโก้ SSFinance">SSFinance</a><nav class="nav" aria-label="เมนูหลัก"><a href="/about">เกี่ยวกับระบบ</a><a href="/privacypolicy">นโยบายความเป็นส่วนตัว</a><a href="/support">ช่วยเหลือ</a><a href="/">เข้าสู่ระบบ</a></nav></header><main><section class="hero"><div class="eyebrow">ระบบสนับสนุนการบริหารจัดการของสาขา</div><h1>ระบบการเงินสาขาสังคมศึกษา<br>มหาวิทยาลัยบูรพา</h1><p>SSFinance เป็นระบบบริหารจัดการข้อมูลการเงินและงานสนับสนุนของสาขาสังคมศึกษา ช่วยให้สมาชิกและผู้รับผิดชอบติดตามข้อมูลที่เกี่ยวข้องได้ในระบบเดียว</p><div class="actions"><a class="btn" href="/">เข้าสู่ระบบ SSFinance</a><a class="btn alt" href="/support">ติดต่อและขอความช่วยเหลือ</a></div></section><section class="section"><h2>เกี่ยวกับ SSFinance</h2><p>SSFinance หรือระบบบริหารการเงินสาขาสังคมศึกษา มหาวิทยาลัยบูรพา จัดทำขึ้นเพื่อสนับสนุนการจัดการข้อมูลด้านการเงิน การติดตามเงินสมทบ การบันทึกรายรับและรายจ่าย การบริหารงบประมาณ ตลอดจนการจัดการข้อมูลโครงการและกิจกรรมของสาขา โดยกำหนดสิทธิ์การใช้งานตามบทบาทของผู้ใช้</p><p>ระบบออกแบบให้ใช้งานผ่านเว็บเบราว์เซอร์ได้ทั้งคอมพิวเตอร์ แท็บเล็ต และโทรศัพท์มือถือ และรองรับการติดตั้งเป็นเว็บแอป (PWA) บนอุปกรณ์ที่รองรับ</p></section><section class="section"><h2>ฟังก์ชันหลักของระบบ</h2><div class="cards"><article class="card"><h3>การเงินและเงินสมทบ</h3><p>ติดตามข้อมูลเงินสมทบ รายการรับชำระ สถานะการตรวจสอบ และข้อมูลที่เกี่ยวข้องกับการเงินของสาขา</p></article><article class="card"><h3>รายรับ รายจ่าย และงบประมาณ</h3><p>จัดการรายการทางการเงิน ตรวจสอบยอดและติดตามการใช้จ่ายตามสิทธิ์ที่ได้รับ</p></article><article class="card"><h3>โครงการและกิจกรรม</h3><p>จัดเก็บข้อมูลโครงการ กิจกรรม ผู้รับผิดชอบ และข้อมูลประกอบการบริหารจัดการ</p></article><article class="card"><h3>เอกสารและรายงาน</h3><p>จัดเก็บเอกสารที่เกี่ยวข้องและตรวจสอบข้อมูลย้อนหลังเพื่อสนับสนุนการดำเนินงาน</p></article><article class="card"><h3>ประกาศและการแจ้งเตือน</h3><p>ติดตามข่าวสารและการแจ้งเตือนจากระบบผ่านช่องทางที่ผู้ใช้เปิดใช้งาน</p></article><article class="card"><h3>การกำหนดสิทธิ์ผู้ใช้งาน</h3><p>แยกการเข้าถึงเมนูและการดำเนินการตามบทบาทของสมาชิกและผู้ดูแลระบบ</p></article></div></section><section class="section"><h2>คำค้นที่เกี่ยวข้อง</h2><p>ผู้ที่กำลังค้นหาข้อมูลเกี่ยวกับระบบบริหารการเงินของสาขาสามารถใช้คำค้นที่เกี่ยวข้องกับชื่อหน่วยงานและชื่อระบบได้ เช่น</p><div class="keywords"><span class="tag">มหาวิทยาลัยบูรพา</span><span class="tag">สาขาสังคมศึกษา</span><span class="tag">ระบบการเงินสาขาสังคม</span><span class="tag">SSFinance</span><span class="tag">ระบบบริหารการเงิน</span><span class="tag">การจัดการเงินสมทบ</span></div></section></main><footer class="footer"><div>SSFinance · ระบบบริหารจัดการการเงินสาขาสังคมศึกษา มหาวิทยาลัยบูรพา</div><p><a href="/termsofservice">เงื่อนไขการใช้งาน</a><a href="/privacypolicy">นโยบายความเป็นส่วนตัว</a><a href="/support">ช่วยเหลือ</a><a href="/">เข้าสู่ระบบ</a></p></footer></div></body></html>';
 return new Response(page,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300','x-content-type-options':'nosniff','referrer-policy':'strict-origin-when-cross-origin'}});
}
const publicLegalRoutes={'/termsofservice':{kind:'terms',key:'legal_terms_html'},'/privacypolicy':{kind:'privacy',key:'legal_privacy_html'},'/support':{kind:'support',key:'legal_support_html'}};
if(request.method==='GET'&&publicLegalRoutes[url.pathname]){
 const target=publicLegalRoutes[url.pathname],saved=await env.DB.prepare('SELECT value FROM settings WHERE key=?').bind(target.key).first(),defaults=legalPageDefaults();
 const html=legalPageShell(target.kind,saved?.value||defaults[target.kind],url.origin);
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'no-store, no-cache, must-revalidate','x-content-type-options':'nosniff','referrer-policy':'strict-origin-when-cross-origin','content-security-policy':"default-src 'none'; style-src 'unsafe-inline'; img-src https: data:; base-uri 'none'; form-action 'none'; frame-ancestors 'none'"}});
}
if(url.pathname.startsWith('/api/')){if(url.pathname==='/api/bootstrap'&&request.method==='POST'){const count=await env.DB.prepare('SELECT COUNT(*) n FROM users').first();if(count.n>0)return json({message:'ระบบได้รับการตั้งค่าแล้ว'},409);const v=await request.json();if(!env.BOOTSTRAP_TOKEN||v.token!==env.BOOTSTRAP_TOKEN||!v.password||String(v.password).length<10)return json({message:'ไม่สามารถดำเนินการตั้งค่าได้'},403);const salt=crypto.randomUUID().replaceAll('-','');const hash=await passwordHash(String(v.password),salt);await env.DB.prepare('INSERT INTO users(id,username,display_name,password_hash,role) VALUES(?,?,?,?,?)').bind('admin-001','ADMIN0064982','ผู้ดูแลระบบสูงสุด',salt+'$'+hash,'super_admin').run();return json({ok:true,message:'ตั้งค่าผู้ดูแลระบบเรียบร้อยแล้ว'})}if(request.method==='OPTIONS')return new Response(null,{status:204});if(url.pathname==='/api/branding/config'&&request.method==='GET'){
 const rows=await env.DB.prepare("SELECT key,value FROM settings WHERE key IN ('logo_scale','login_logo_scale')").all();
 const config=Object.fromEntries((rows.results||[]).map(row=>[row.key,Number(row.value)]));
 return json({logo_scale:Number(config.logo_scale||150),login_logo_scale:Number(config.login_logo_scale||100)});
}
if(url.pathname==='/api/branding/status'&&request.method==='GET'){
 const setting=await env.DB.prepare("SELECT value FROM settings WHERE key='logo_object_key'").first();
 if(!setting?.value)return json({ok:false,configured:false,object_exists:false});
 const object=await env.FILES.get(setting.value);
 return json({ok:!!object,configured:true,object_exists:!!object,content_type:object?.httpMetadata?.contentType||null,size:object?.size||0});
}
if(url.pathname==='/api/maintenance/image'&&request.method==='GET'){const m=await maintenanceConfig(env);if(!m.image_key)return new Response(null,{status:404,headers:{'cache-control':'no-store'}});const object=await env.FILES.get(m.image_key);if(!object)return new Response(null,{status:404,headers:{'cache-control':'no-store'}});return new Response(object.body,{headers:{'content-type':m.image_type||'image/png','cache-control':'no-store, max-age=0, must-revalidate','x-content-type-options':'nosniff'}})}
if(url.pathname==='/api/maintenance/state'&&request.method==='GET'){const m=await maintenanceConfig(env);return json({active:maintenanceIsActive(m),enabled:!!Number(m.enabled),start_at:m.start_at||null,end_at:m.end_at||null,no_end:!!Number(m.no_end)})}
if(url.pathname==='/api/branding/logo'&&request.method==='GET'){
 const setting=await env.DB.prepare("SELECT value FROM settings WHERE key='logo_object_key'").first();
 if(!setting?.value)return new Response(null,{status:404,headers:{'cache-control':'no-store'}});
 const object=await env.FILES.get(setting.value);
 if(!object)return new Response(null,{status:404,headers:{'cache-control':'no-store'}});
 return new Response(object.body,{headers:{'content-type':object.httpMetadata?.contentType||'image/png','content-length':String(object.size||0),'cache-control':'no-store, max-age=0, must-revalidate','x-content-type-options':'nosniff'}});
}
if(url.pathname==='/api/login/google/config'&&request.method==='GET')return json({client_id:String(env.GOOGLE_OAUTH_CLIENT_ID||'')});
if(url.pathname==='/api/login'&&request.method==='POST'){
 const contentType=request.headers.get('content-type')||'',isJson=contentType.includes('application/json');
 const v=isJson?await request.json():Object.fromEntries(await request.formData());
 const username=String(v.username||'').trim(),password=String(v.password||'');
 if(!username||!password)return json({message:'กรุณากรอกชื่อผู้ใช้และรหัสผ่าน'},400);
 const currentMaintenance=await maintenanceConfig(env);if(maintenanceIsActive(currentMaintenance)&&username!==DEVELOPER_USERNAME)return json({message:'ระบบกำลังปิดปรับปรุง กรุณากลับมาใช้งานตามเวลาที่กำหนด'},503);
 const user=await env.DB.prepare('SELECT * FROM users WHERE username=? AND active=1').bind(username).first();
 if(!user)return json({message:'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง'},401);
 const [salt,expected]=String(user.password_hash||'').split('$');
 if(!salt||!expected)return json({message:'ข้อมูลบัญชีไม่สมบูรณ์ กรุณาติดต่อผู้ดูแลระบบ'},500);
 const actual=await passwordHash(password,salt);
 if(actual!==expected)return json({message:'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง'},401);
 const remember=(v.remember==='1'||v.remember===true);
 const factor=await env.DB.prepare('SELECT totp_enabled,totp_secret_enc FROM user_security_settings WHERE user_id=?').bind(user.id).first();
 if(Number(factor?.totp_enabled)===1&&factor?.totp_secret_enc){const challengeToken=crypto.randomUUID()+crypto.randomUUID(),expires=Math.floor(Date.now()/1000)+300;await env.DB.prepare('DELETE FROM login_2fa_challenges WHERE user_id=?').bind(user.id).run();await env.DB.prepare('INSERT INTO login_2fa_challenges(token_hash,user_id,remember,expires_at) VALUES(?,?,?,?)').bind(await digest(challengeToken),user.id,remember?1:0,expires).run();return json({ok:true,requires_2fa:true,challenge_token:challengeToken,expires_in:300})}
 const sessionResponse=await createLoginSessionResponse(env,user,remember);
 if(!isJson&&sessionResponse.ok){const redirectHeaders=new Headers(sessionResponse.headers);redirectHeaders.set('Location','/?login=success');redirectHeaders.set('Cache-Control','no-store');return new Response(null,{status:303,headers:redirectHeaders});}
 return sessionResponse;
}
if(url.pathname==='/api/login/google'&&request.method==='POST'){
 const value=await request.json().catch(()=>({})),credential=String(value.credential||''),clientId=String(env.GOOGLE_OAUTH_CLIENT_ID||'');
 if(!clientId)return json({message:'ยังไม่ได้ตั้งค่า Google Sign-In Client ID ในระบบ'},503);
 if(!credential||credential.length>12000)return json({message:'ไม่พบข้อมูลยืนยันตัวตนจาก Google'},400);
 let claims={};
 try{
  const response=await fetch('https://oauth2.googleapis.com/tokeninfo?id_token='+encodeURIComponent(credential));
  claims=await response.json().catch(()=>({}));
  if(!response.ok||claims.aud!==clientId||!['accounts.google.com','https://accounts.google.com'].includes(String(claims.iss||''))||Number(claims.exp||0)<=Math.floor(Date.now()/1000)||String(claims.email_verified)!=='true'||!claims.sub||!claims.email)return json({message:'ไม่สามารถยืนยันบัญชี Google ได้ กรุณาเลือกบัญชีอีกครั้ง'},401);
 }catch(error){
  console.error('SSFinance Google login token verification failed',{name:error?.name||'Error'});
  return json({message:'ไม่สามารถติดต่อบริการยืนยันตัวตนของ Google ได้ กรุณาลองใหม่อีกครั้ง'},503);
 }
 const email=String(claims.email).trim().toLowerCase(),sub=String(claims.sub);
 const matches=await env.DB.prepare("SELECT u.*,s.email_google_sub,s.email_link_method FROM user_security_settings s JOIN users u ON u.id=s.user_id WHERE lower(s.email_address)=? AND s.email_verified_at IS NOT NULL AND u.active=1 LIMIT 2").bind(email).all();
 const users=matches.results||[];
 if(users.length!==1)return json({message:users.length>1?'อีเมล Google นี้เชื่อมโยงกับหลายบัญชี กรุณาติดต่อผู้ดูแลระบบ':'ไม่พบบัญชี SSFinance ที่ยืนยันอีเมล Google นี้ไว้ กรุณาเข้าสู่ระบบด้วยชื่อผู้ใช้และรหัสผ่านแล้วผูกอีเมลที่ผ่านการยืนยันก่อน'},403);
 const user=users[0];
 if(user.email_google_sub&&user.email_google_sub!==sub)return json({message:'บัญชี SSFinance นี้ผูกกับบัญชี Google อื่นอยู่แล้ว กรุณาติดต่อผู้ดูแลระบบ'},409);
 const conflictingSub=await env.DB.prepare('SELECT user_id FROM user_security_settings WHERE email_google_sub=? AND user_id<>? AND email_verified_at IS NOT NULL').bind(sub,user.id).first();
 if(conflictingSub)return json({message:'บัญชี Google นี้ผูกกับบัญชี SSFinance อื่นแล้ว'},409);
 if(!user.email_google_sub){
  await env.DB.prepare("UPDATE user_security_settings SET email_google_sub=?,email_link_method='google',updated_at=CURRENT_TIMESTAMP WHERE user_id=? AND email_verified_at IS NOT NULL").bind(sub,user.id).run();
  await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id,details) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),user.id,'link','email',user.id,JSON.stringify({method:'google',source:'google_login'})).run();
 }
 const remember=!!value.remember;
 const factor=await env.DB.prepare('SELECT totp_enabled,totp_secret_enc FROM user_security_settings WHERE user_id=?').bind(user.id).first();
 if(Number(factor?.totp_enabled)===1&&factor?.totp_secret_enc){
  const challengeToken=crypto.randomUUID()+crypto.randomUUID(),expires=Math.floor(Date.now()/1000)+300;
  await env.DB.prepare('DELETE FROM login_2fa_challenges WHERE user_id=?').bind(user.id).run();
  await env.DB.prepare('INSERT INTO login_2fa_challenges(token_hash,user_id,remember,expires_at) VALUES(?,?,?,?)').bind(await digest(challengeToken),user.id,remember?1:0,expires).run();
  return json({ok:true,requires_2fa:true,challenge_token:challengeToken,expires_in:300});
 }
 return await createLoginSessionResponse(env,user,remember);
}
if(url.pathname==='/api/login/2fa'&&request.method==='POST'){
 const value=await request.json().catch(()=>({})),challengeToken=String(value.challenge_token||''),code=String(value.code||'');
 if(!challengeToken||!/^[0-9]{6}$/.test(code))return json({message:'กรุณากรอกรหัสยืนยัน 6 หลัก'},400);
 const hash=await digest(challengeToken),challenge=await env.DB.prepare('SELECT * FROM login_2fa_challenges WHERE token_hash=?').bind(hash).first();
 if(!challenge||Number(challenge.expires_at)<Math.floor(Date.now()/1000)){if(challenge)await env.DB.prepare('DELETE FROM login_2fa_challenges WHERE token_hash=?').bind(hash).run();return json({message:'คำขอยืนยันหมดอายุแล้ว กรุณาเข้าสู่ระบบใหม่'},401)}
 if(Number(challenge.attempts)>=5){await env.DB.prepare('DELETE FROM login_2fa_challenges WHERE token_hash=?').bind(hash).run();return json({message:'กรอกรหัสไม่ถูกต้องเกินจำนวนครั้งที่กำหนด กรุณาเข้าสู่ระบบใหม่'},429)}
 const factor=await env.DB.prepare('SELECT totp_secret_enc,totp_enabled FROM user_security_settings WHERE user_id=?').bind(challenge.user_id).first();
 if(Number(factor?.totp_enabled)!==1||!factor?.totp_secret_enc){await env.DB.prepare('DELETE FROM login_2fa_challenges WHERE token_hash=?').bind(hash).run();return json({message:'บัญชีนี้ไม่ได้เปิดใช้ 2FA กรุณาเข้าสู่ระบบใหม่'},409)}
 let secret='';try{secret=(await decryptSecurityData(env,factor.totp_secret_enc)).secret||''}catch(_){return json({message:'ไม่สามารถตรวจสอบข้อมูล 2FA ได้ กรุณาติดต่อผู้ดูแลระบบ'},500)}
 if(!await securityVerifyTotp(secret,code)){await env.DB.prepare('UPDATE login_2fa_challenges SET attempts=attempts+1 WHERE token_hash=?').bind(hash).run();return json({message:'รหัสยืนยันไม่ถูกต้อง กรุณาตรวจสอบรหัสในแอปแล้วลองอีกครั้ง'},401)}
 await env.DB.prepare('DELETE FROM login_2fa_challenges WHERE token_hash=?').bind(hash).run();
 const user=await env.DB.prepare('SELECT * FROM users WHERE id=? AND active=1').bind(challenge.user_id).first();
 if(!user)return json({message:'บัญชีผู้ใช้นี้ไม่สามารถใช้งานได้'},401);
 return await createLoginSessionResponse(env,user,Number(challenge.remember)===1);
}

if(url.pathname==='/api/passkeys/auth/options'&&request.method==='POST'){
 try{
  const context=await passkeyRequestContext(request),available=await env.DB.prepare("SELECT COUNT(*) AS total FROM passkey_credentials WHERE rp_id=?").bind(context.rpId).first();
  if(!Number(available?.total||0))return json({message:'ยังไม่มี Passkey สำหรับเว็บไซต์นี้ กรุณาเพิ่ม Passkey หลังเข้าสู่ระบบก่อน'},404);
  const challenge=passkeyToBase64url(crypto.getRandomValues(new Uint8Array(32))),expires=Math.floor(Date.now()/1000)+180;
  await env.DB.prepare('DELETE FROM passkey_challenges WHERE expires_at<=?').bind(Math.floor(Date.now()/1000)).run();
  await env.DB.prepare('INSERT INTO passkey_challenges(challenge,user_id,purpose,rp_id,origin,expires_at) VALUES(?,NULL,?,?,?,?)').bind(challenge,'authentication',context.rpId,context.origin,expires).run();
  return json({challenge,rpId:context.rpId,timeout:60000,userVerification:'required'});
 }catch(error){return json({message:error.message||'ไม่สามารถเริ่มยืนยัน Passkey ได้'},400)}
}
if(url.pathname==='/api/passkeys/auth/verify'&&request.method==='POST'){
 let challengeRow=null;
 try{
  const value=await request.json().catch(()=>({})),context=await passkeyRequestContext(request),credentialId=String(value.id||''),rawId=String(value.rawId||'');
  if(!credentialId||credentialId!==rawId) return json({message:'ข้อมูล Passkey ไม่ถูกต้อง กรุณาลองอีกครั้ง'},400);
  challengeRow=await env.DB.prepare("SELECT * FROM passkey_challenges WHERE challenge=? AND purpose='authentication'").bind(String(value.challenge||'')).first();
  if(!challengeRow||Number(challengeRow.expires_at)<=Math.floor(Date.now()/1000))return json({message:'คำขอยืนยัน Passkey หมดอายุแล้ว กรุณาลองอีกครั้ง'},401);
  await env.DB.prepare('DELETE FROM passkey_challenges WHERE challenge=?').bind(challengeRow.challenge).run();
  if(challengeRow.rp_id!==context.rpId||challengeRow.origin!==context.origin)return json({message:'คำขอยืนยัน Passkey มาจากเว็บไซต์ที่ไม่ตรงกัน'},401);
  const row=await env.DB.prepare('SELECT p.*,u.id AS account_id,u.username,u.display_name,u.role,u.active FROM passkey_credentials p JOIN users u ON u.id=p.user_id WHERE p.credential_id=? AND p.rp_id=? AND u.active=1').bind(credentialId,context.rpId).first();
  if(!row)return json({message:'ไม่พบ Passkey นี้ หรือบัญชีถูกปิดใช้งานแล้ว'},401);
  const response=value.response||{};
  const clientBytes=passkeyFromBase64url(response.clientDataJSON),client=passkeyClientData(response.clientDataJSON,'webauthn.get',challengeRow.challenge,context.origin);
  const authenticatorData=passkeyFromBase64url(response.authenticatorData),signature=response.signature;
  if(!await passkeyRpHashMatches(authenticatorData,context.rpId))return json({message:'Passkey นี้ไม่ได้ลงทะเบียนกับเว็บไซต์นี้'},401);
  const flags=passkeyReadAuthenticatorFlags(authenticatorData);
  if(!flags.userPresent||!flags.userVerified)return json({message:'กรุณายืนยันตัวตนบนอุปกรณ์ด้วยลายนิ้วมือ ใบหน้า หรือ PIN แล้วลองอีกครั้ง'},401);
  if(response.userHandle){
   const userHandle=new TextDecoder().decode(passkeyFromBase64url(response.userHandle));
   if(userHandle!==row.user_id)return json({message:'ข้อมูลผู้ใช้ของ Passkey ไม่ตรงกัน'},401);
  }
  if(Number(row.sign_count)>0&&flags.counter<=Number(row.sign_count))return json({message:'ตรวจพบตัวนับความปลอดภัยของ Passkey ไม่ถูกต้อง กรุณาใช้วิธีเข้าสู่ระบบอื่นและตรวจสอบ Passkey นี้'},401);
  const clientDataHash=new Uint8Array(await crypto.subtle.digest('SHA-256',clientBytes));
  const signedData=new Uint8Array(authenticatorData.length+clientDataHash.length);signedData.set(authenticatorData,0);signedData.set(clientDataHash,authenticatorData.length);
  if(!await passkeyVerifySignature(row.public_key,Number(row.algorithm),signature,signedData))return json({message:'การยืนยัน Passkey ไม่สำเร็จ กรุณาลองอีกครั้ง'},401);
  await env.DB.prepare('UPDATE passkey_credentials SET sign_count=?,last_used_at=CURRENT_TIMESTAMP WHERE id=?').bind(Math.max(flags.counter,Number(row.sign_count)||0),row.id).run();
  const remember=!!value.remember,user={id:row.user_id,username:row.username,display_name:row.display_name,role:row.role,active:row.active};
  return await createLoginSessionResponse(env,user,remember);
 }catch(error){
  console.error('SSFinance Passkey login verification failed',{name:error?.name||'Error',message:String(error?.message||error).slice(0,180)});
  return json({message:'ไม่สามารถตรวจสอบ Passkey ได้ กรุณาลองอีกครั้งหรือเข้าสู่ระบบด้วยวิธีอื่น'},401);
 }
}
if(url.pathname==='/api/logout'&&request.method==='POST'){const u=await userFor(request,env);const c=request.headers.get('Cookie')||'';const t=c.split(';').map(x=>x.trim()).find(x=>x.startsWith(COOKIE+'='))?.slice(COOKIE.length+1);if(t)await env.DB.prepare('DELETE FROM sessions WHERE token_hash=?').bind(await digest(t)).run();return new Response('{}',{headers:{'content-type':'application/json','set-cookie':COOKIE+'=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0'}})}

if(url.pathname==='/api/discord/interactions'&&request.method==='POST')return await discordInteractionResponse(request,env,ctx);
if(url.pathname==='/api/discord/oauth/start'&&request.method==='GET'){
 const mode=String(url.searchParams.get('mode')||'login');
 if(!['login','link'].includes(mode))return json({message:'ประเภทการเชื่อมต่อไม่ถูกต้อง'},400);
 if(!env.DISCORD_CLIENT_ID||!env.DISCORD_CLIENT_SECRET)return discordOAuthFail(url,'ยังไม่ได้ตั้งค่า Discord OAuth2 ใน Cloudflare Worker');
 let linkedUser=null;if(mode==='link'){linkedUser=await userFor(request,env);if(!linkedUser)return json({message:'กรุณาเข้าสู่ระบบก่อนเชื่อมต่อบัญชี Discord'},401)}
 const paymentRefParam=String(url.searchParams.get('payment_ref')||'').trim();
 const paymentTokenParam=String(url.searchParams.get('payment_token')||'').trim();
 const paymentIntentHash=paymentRefParam||(mode==='login'&&paymentTokenParam?await digest(paymentTokenParam):'');
 const replaceExisting=url.searchParams.get('replace')==='1';
 if((paymentRefParam&&!/^[a-f0-9]{64}$/i.test(paymentRefParam))||(paymentTokenParam&&mode!=='login')||(replaceExisting&&(!paymentIntentHash||mode!=='link')))return json({message:'ข้อมูลคำขอเชื่อมต่อบัญชีไม่ถูกต้อง'},400);
 if(paymentIntentHash){
  const intent=await env.DB.prepare("SELECT token_hash,status,expires_at,user_id FROM discord_payment_intents WHERE token_hash=?").bind(paymentIntentHash).first();
  if(!intent||intent.status!=='open'||Number(intent.expires_at)<=Math.floor(Date.now()/1000))return json({message:'คำขอชำระเงินหมดอายุแล้ว กรุณากลับไปกดปุ่มชำระเงินใน Discord อีกครั้ง'},410);
  if(mode==='link'){
   if(intent.user_id&&intent.user_id!==linkedUser.id)return json({message:'คำขอชำระเงินนี้ถูกเปิดด้วยบัญชี SSFinance อื่นแล้ว'},403);
   const claimed=await env.DB.prepare("UPDATE discord_payment_intents SET user_id=COALESCE(user_id,?),updated_at=CURRENT_TIMESTAMP WHERE token_hash=? AND status='open' AND (user_id IS NULL OR user_id=?)").bind(linkedUser.id,paymentIntentHash,linkedUser.id).run();
   if((claimed.meta?.changes||0)!==1)return json({message:'คำขอชำระเงินนี้ถูกผูกกับบัญชีอื่นแล้ว'},403);
  }
 }
 const state=crypto.randomUUID()+crypto.randomUUID(),verifier=discordBase64Url(crypto.getRandomValues(new Uint8Array(32)));
 const challenge=discordBase64Url(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(verifier))));
 const expires=Math.floor(Date.now()/1000)+600;
 await env.DB.prepare('DELETE FROM discord_oauth_states WHERE expires_at<=?').bind(Math.floor(Date.now()/1000)).run();
 await env.DB.prepare('INSERT INTO discord_oauth_states(state_hash,user_id,flow,remember,code_verifier,expires_at,replace_existing,payment_intent_hash) VALUES(?,?,?,?,?,?,?,?)')
  .bind(await digest(state),linkedUser?.id||null,mode,url.searchParams.get('remember')==='1'?1:0,verifier,expires,replaceExisting?1:0,paymentIntentHash||null).run();
 const redirectUri=url.origin+'/api/discord/oauth/callback',authorize=new URL('https://discord.com/oauth2/authorize');
 authorize.searchParams.set('client_id',String(env.DISCORD_CLIENT_ID));authorize.searchParams.set('response_type','code');authorize.searchParams.set('redirect_uri',redirectUri);authorize.searchParams.set('scope','identify');authorize.searchParams.set('state',state);authorize.searchParams.set('code_challenge',challenge);authorize.searchParams.set('code_challenge_method','S256');
 return Response.redirect(authorize.toString(),302);
}
if(url.pathname==='/api/discord/oauth/callback'&&request.method==='GET')return await handleDiscordOAuthCallback(request,url,env);

const u=await userFor(request,env);if(!u)return json({message:'กรุณาเข้าสู่ระบบใหม่อีกครั้ง'},401);


if(url.pathname==='/api/discord/account'&&request.method==='GET'){
 const account=await env.DB.prepare('SELECT discord_user_id,username,global_name,avatar,linked_at FROM user_discord_accounts WHERE user_id=?').bind(u.id).first();
 return json({account:account||null});
}
if(url.pathname==='/api/discord/account'&&request.method==='DELETE'){
 const result=await env.DB.prepare('DELETE FROM user_discord_accounts WHERE user_id=?').bind(u.id).run();
 if((result.meta?.changes||0)===1)await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id,details) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'unlink','discord_account',u.id,'{}').run();
 return json({ok:true});
}
if(url.pathname==='/api/discord/notifications/test'&&request.method==='POST'){
 if(!discordCanManage(u))return json({message:'เฉพาะผู้ดูแลระบบสูงสุดและนักพัฒนาเท่านั้น'},403);
 const categories=[
  {discordCategory:'system',title:'ทดสอบการแจ้งเตือน • ห้องระบบ',text:'การเชื่อมต่อ Discord สำหรับประกาศระบบทำงานปกติ ข้อความนี้เป็นการทดสอบจาก SSFinance'},
  {discordCategory:'finance',title:'ทดสอบการแจ้งเตือน • ห้องการเงิน',text:'การเชื่อมต่อ Discord สำหรับประกาศการเงินทำงานปกติ ข้อความนี้เป็นการทดสอบจาก SSFinance'},
  {discordCategory:'members',title:'ทดสอบการแจ้งเตือน • ห้องสมาชิก',text:'การเชื่อมต่อ Discord สำหรับประกาศสมาชิกทำงานปกติ ข้อความนี้เป็นการทดสอบจาก SSFinance'}
 ];
 const results=[];
 for(const message of categories){
  try{
   const result=await discordSendAutomaticNotification(env,message);
   await recordDiscordNotificationDelivery(env,message,result,null,u.id);
   results.push({category:message.discordCategory,...result});
  }catch(error){
   await recordDiscordNotificationDelivery(env,message,{sent:false},error,u.id);
   results.push({category:message.discordCategory,sent:false,error:String(error?.message||error).slice(0,500)});
  }
 }
 return json({ok:results.every(x=>x.sent===true),results});
}
if(url.pathname==='/api/discord/channels'&&request.method==='GET'){
 if(!discordCanManage(u))return json({message:'เฉพาะผู้ดูแลระบบสูงสุดและนักพัฒนาเท่านั้น'},403);
 try{
  const channels=await discordGetGuildChannels(env);
  let report_panel;
  if(url.searchParams.get('ensure_report_panel')==='1'){
   try{report_panel=await ensureDiscordReportPanel(env)}
   catch(error){console.error('Discord report panel manual setup failed',{message:error?.message});return json({message:error?.message||'ไม่สามารถสร้างแผงรายงานปัญหาได้'},503)}
  }
  return json({channels,guild_id:String(env.DISCORD_GUILD_ID||''),...(report_panel?{report_panel}:{})});
 }catch(error){return json({message:error.message||'ไม่สามารถโหลดห้อง Discord ได้'},503)}
}
if(url.pathname==='/api/discord/payment/intent'&&request.method==='GET'){
 const rawToken=String(url.searchParams.get('token')||''),reference=String(url.searchParams.get('ref')||'');
 const tokenHash=reference|| (rawToken?await digest(rawToken):'');
 if(!/^[a-f0-9]{64}$/i.test(tokenHash))return json({message:'ลิงก์ชำระเงินไม่ถูกต้อง กรุณากลับไปกดปุ่มชำระเงินใน Discord อีกครั้ง'},400);
 const intent=await env.DB.prepare('SELECT token_hash,discord_user_id,status,expires_at,user_id FROM discord_payment_intents WHERE token_hash=?').bind(tokenHash).first();
 if(!intent)return json({message:'ไม่พบคำขอชำระเงิน กรุณาเริ่มรายการใหม่จาก Discord'},404);
 if(intent.user_id&&intent.user_id!==u.id)return json({message:'คำขอชำระเงินนี้ถูกเปิดด้วยบัญชี SSFinance อื่นแล้ว กรุณาเริ่มรายการใหม่จาก Discord'},403);
 if(intent.status!=='open')return json({message:intent.status==='submitted'?'รายการนี้ส่งตรวจสอบแล้ว':'รายการชำระเงินนี้ถูกยกเลิกหรือหมดอายุแล้ว'},409);
 if(Number(intent.expires_at)<=Math.floor(Date.now()/1000)){
  await env.DB.prepare("UPDATE discord_payment_intents SET status='expired',updated_at=CURRENT_TIMESTAMP WHERE token_hash=? AND status='open'").bind(tokenHash).run();
  return json({message:'ลิงก์ชำระเงินหมดอายุแล้ว กรุณากลับไปกดปุ่มชำระเงินใน Discord อีกครั้ง'},410);
 }
 await env.DB.prepare('UPDATE discord_payment_intents SET user_id=COALESCE(user_id,?),updated_at=CURRENT_TIMESTAMP WHERE token_hash=? AND status=\'open\' AND (user_id IS NULL OR user_id=?)').bind(u.id,tokenHash,u.id).run();
 const currentLink=await env.DB.prepare('SELECT discord_user_id FROM user_discord_accounts WHERE user_id=?').bind(u.id).first();
 const originLink=await env.DB.prepare('SELECT user_id FROM user_discord_accounts WHERE discord_user_id=?').bind(intent.discord_user_id).first();
 if(!currentLink){
  return json({ok:true,needs_link:!originLink,mismatch:!!originLink,can_replace:false,payment_ref:tokenHash,origin_linked_elsewhere:!!originLink});
 }
 if(String(currentLink.discord_user_id)!==String(intent.discord_user_id)){
  return json({ok:true,mismatch:true,can_replace:!originLink||originLink.user_id===u.id,payment_ref:tokenHash});
 }
 if(originLink&&originLink.user_id!==u.id)return json({ok:true,mismatch:true,can_replace:false,payment_ref:tokenHash,origin_linked_elsewhere:true});
 const debts=await collectContributionDebts(env,isoBangkokDay(),u.id),person=(debts.people||[])[0],periods=(person?.periods||[]).map(period=>({
  period_id:period.period_id,title:period.title,week_start:period.week_start,
  principal_due:period.principal_due,fee_due:period.fee_due,pending:period.pending,
  total_due:period.total_due,payable:Math.max(0,Number(period.total_due||0)-Number(period.pending||0))
 })).filter(period=>period.payable>0);
 const transferAccount=await env.DB.prepare("SELECT a.id,a.bank_name,a.account_name,a.account_number,a.purpose FROM bank_accounts a JOIN settings s ON s.value=a.id WHERE s.key='contribution_bank_account_id' AND a.active=1 LIMIT 1").first();
 return json({ok:true,linked:true,payment_ref:tokenHash,periods,transfer_account:transferAccount||null,display_name:u.display_name||u.username||'สมาชิก',logo_url:'/api/branding/logo',discord_return_url:discordPaymentReturnUrl(env)});
}
if(url.pathname==='/api/discord/payment/cancel'&&request.method==='POST'){
 const value=await request.json().catch(()=>({})),tokenHash=String(value.payment_ref||'');
 if(!/^[a-f0-9]{64}$/i.test(tokenHash))return json({message:'ข้อมูลคำขอยกเลิกไม่ถูกต้อง'},400);
 const intent=await env.DB.prepare('SELECT token_hash,status,user_id FROM discord_payment_intents WHERE token_hash=?').bind(tokenHash).first();
 if(!intent)return json({message:'ไม่พบคำขอชำระเงิน'},404);
 if(intent.user_id!==u.id)return json({message:'ไม่มีสิทธิ์ยกเลิกรายการนี้'},403);
 if(intent.status==='submitted')return json({message:'รายการนี้ส่งให้ผู้ดูแลตรวจสอบแล้ว ไม่สามารถยกเลิกจากหน้านี้ได้'},409);
 if(intent.status!=='open')return json({ok:true,already_cancelled:true});
 const changed=await env.DB.prepare("UPDATE discord_payment_intents SET status='cancelled',updated_at=CURRENT_TIMESTAMP WHERE token_hash=? AND user_id=? AND status='open'").bind(tokenHash,u.id).run();
 if((changed.meta?.changes||0)!==1)return json({message:'รายการนี้เปลี่ยนสถานะแล้ว กรุณาโหลดข้อมูลใหม่'},409);
 const delivery=await discordDeliverPaymentIntentResult(env,tokenHash,'ทำรายการไม่สำเร็จ ท่านยกเลิกการทำรายการ');
 return json({ok:true,discord_delivery:delivery.method});
}
if(url.pathname==='/api/discord/send'&&request.method==='POST'){
 if(!discordCanManage(u))return json({message:'เฉพาะผู้ดูแลระบบสูงสุดและนักพัฒนาเท่านั้น'},403);
 const value=await request.json().catch(()=>({})),channelId=String(value.channel_id||''),htmlContent=String(value.html||''),buttons=Array.isArray(value.buttons)?value.buttons.slice(0,5):[];
 if(!channelId||!htmlContent.trim())return json({message:'กรุณาเลือกห้องและกรอกข้อความแจ้งเตือน'},400);
 if(htmlContent.length>16000)return json({message:'เนื้อหา HTML ยาวเกินกำหนด'},400);
 let channels;try{channels=await discordGetGuildChannels(env)}catch(error){return json({message:error.message||'ไม่สามารถอ่านห้อง Discord ได้'},503)}
 if(!channels.some(channel=>channel.id===channelId))return json({message:'ไม่พบห้อง Discord ที่เลือกในเซิร์ฟเวอร์ที่ตั้งค่าไว้'},400);
 const description=discordHtmlToMarkdown(htmlContent);if(!description)return json({message:'ไม่พบข้อความที่สามารถส่งได้'},400);
 const components=[];
 for(const item of buttons){
  const label=String(item?.label||'').trim().slice(0,80),kind=String(item?.target_type||''),target=String(item?.target_value||'');
  if(!label)continue;
  let destination='';
  if(kind==='url'){if(!/^https:\/\//i.test(target)||target.length>512)return json({message:'URL ของปุ่มต้องเป็น https:// และไม่เกิน 512 ตัวอักษร'},400);destination=target}
  else if(kind==='internal'){const menu=discordInternalMenus();if(!Object.prototype.hasOwnProperty.call(menu,target))return json({message:'เลือกเมนูภายในระบบไม่ถูกต้อง'},400);const dest=new URL('/',url.origin);if(target!=='dashboard')dest.searchParams.set('ss_open_menu',target);destination=dest.toString()}
  else return json({message:'รูปแบบปุ่มไม่ถูกต้อง'},400);
  components.push({type:2,style:5,label,url:destination});
 }
 const payload={embeds:[{title:'ประกาศจาก SSFinance',description,color:0x760d35,footer:{text:'SSFinance'},timestamp:new Date().toISOString()}],allowed_mentions:{parse:[]}};
 if(components.length)payload.components=[{type:1,components}];
 try{
  const sent=await discordBotRequest(env,'/channels/'+encodeURIComponent(channelId)+'/messages',{method:'POST',body:payload});
  await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id,details) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'send','discord_notification',String(sent.id||''),JSON.stringify({channel_id:channelId,button_count:components.length})).run();
  return json({ok:true,message_id:String(sent.id||''),channel_id:channelId});
 }catch(error){return json({message:error.message||'ส่งการแจ้งเตือน Discord ไม่สำเร็จ'},502)}
}

if(url.pathname==='/api/security/passkeys'&&request.method==='GET'){
 const rows=await env.DB.prepare('SELECT id,device_name,transports,rp_id,created_at,last_used_at FROM passkey_credentials WHERE user_id=? ORDER BY created_at DESC').bind(u.id).all();
 return json({items:(rows.results||[]).map(row=>({...row,transports:JSON.parse(row.transports||'[]')}))});
}
if(url.pathname==='/api/security/passkeys/register/options'&&request.method==='POST'){
 try{
  const context=await passkeyRequestContext(request),count=await env.DB.prepare('SELECT COUNT(*) AS total FROM passkey_credentials WHERE user_id=?').bind(u.id).first();
  if(Number(count?.total||0)>=10)return json({message:'บัญชีนี้มี Passkey ครบ 10 รายการแล้ว กรุณาลบรายการที่ไม่ใช้ก่อนเพิ่มใหม่'},409);
  const existing=await env.DB.prepare('SELECT credential_id,transports FROM passkey_credentials WHERE user_id=? AND rp_id=?').bind(u.id,context.rpId).all();
  const challenge=passkeyToBase64url(crypto.getRandomValues(new Uint8Array(32))),expires=Math.floor(Date.now()/1000)+180;
  await env.DB.prepare('DELETE FROM passkey_challenges WHERE expires_at<=?').bind(Math.floor(Date.now()/1000)).run();
  await env.DB.prepare('INSERT INTO passkey_challenges(challenge,user_id,purpose,rp_id,origin,expires_at) VALUES(?,?,?,?,?,?)').bind(challenge,u.id,'registration',context.rpId,context.origin,expires).run();
  return json({challenge,rp:{id:context.rpId,name:'SSFinance | ระบบสาขาสังคม'},user:{id:passkeyToBase64url(new TextEncoder().encode(u.id)),name:u.username,displayName:u.display_name||u.username},timeout:60000,attestation:'none',authenticatorSelection:{residentKey:'required',requireResidentKey:true,userVerification:'required'},pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257},{type:'public-key',alg:-8}],excludeCredentials:(existing.results||[]).map(row=>({type:'public-key',id:row.credential_id,transports:JSON.parse(row.transports||'[]')}))});
 }catch(error){return json({message:error.message||'ไม่สามารถเตรียมการเพิ่ม Passkey ได้'},400)}
}
if(url.pathname==='/api/security/passkeys/register/verify'&&request.method==='POST'){
 try{
  const value=await request.json().catch(()=>({})),context=await passkeyRequestContext(request),challenge=String(value.challenge||'');
  const challengeRow=await env.DB.prepare("SELECT * FROM passkey_challenges WHERE challenge=? AND purpose='registration' AND user_id=?").bind(challenge,u.id).first();
  if(!challengeRow||Number(challengeRow.expires_at)<=Math.floor(Date.now()/1000))return json({message:'คำขอเพิ่ม Passkey หมดอายุแล้ว กรุณากด + Passkey อีกครั้ง'},401);
  await env.DB.prepare('DELETE FROM passkey_challenges WHERE challenge=?').bind(challenge).run();
  if(challengeRow.rp_id!==context.rpId||challengeRow.origin!==context.origin)return json({message:'คำขอเพิ่ม Passkey มาจากเว็บไซต์ที่ไม่ตรงกัน'},401);
  const response=value.response||{};
  const clientBytes=passkeyFromBase64url(response.clientDataJSON);
  passkeyClientData(response.clientDataJSON,'webauthn.create',challenge,context.origin);
  const parsed=await passkeyParseAttestation(response.attestationObject,context.rpId);
  const credentialRaw=passkeyFromBase64url(String(value.rawId||''));
  if(passkeyToBase64url(credentialRaw)!==parsed.credentialId||String(value.id||'')!==parsed.credentialId)return json({message:'Credential ID ของ Passkey ไม่ตรงกัน'},400);
  const name=String(value.deviceName||'Passkey').trim().replace(/[<>\r\n]/g,' ').slice(0,50)||'Passkey';
  const transports=Array.isArray(response.transports)?response.transports.filter(x=>['usb','nfc','ble','internal','hybrid','smart-card'].includes(String(x))).slice(0,6):[];
  const id=crypto.randomUUID();
  await env.DB.prepare('INSERT INTO passkey_credentials(id,user_id,credential_id,public_key,algorithm,sign_count,transports,device_name,rp_id) VALUES(?,?,?,?,?,?,?,?,?)').bind(id,u.id,parsed.credentialId,parsed.publicKey,parsed.algorithm,parsed.signCount,JSON.stringify(transports),name,context.rpId).run();
  await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id,details) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'create','passkey',id,JSON.stringify({device_name:name,rp_id:context.rpId})).run();
  return json({ok:true,id,device_name:name});
 }catch(error){
  console.error('SSFinance Passkey registration failed',{user_id:u.id,name:error?.name||'Error',message:String(error?.message||error).slice(0,180)});
  if(String(error?.message||'').includes('UNIQUE constraint failed'))return json({message:'Passkey นี้ถูกเพิ่มในระบบแล้ว'},409);
  return json({message:error.message||'ไม่สามารถบันทึก Passkey ได้ กรุณาลองอีกครั้ง'},400);
 }
}
const passkeyDeleteMatch=url.pathname.match(/^\/api\/security\/passkeys\/([^/]+)$/);
if(passkeyDeleteMatch&&request.method==='DELETE'){
 const result=await env.DB.prepare('DELETE FROM passkey_credentials WHERE id=? AND user_id=?').bind(decodeURIComponent(passkeyDeleteMatch[1]),u.id).run();
 if(Number(result.meta?.changes||0)!==1)return json({message:'ไม่พบ Passkey นี้ หรือรายการถูกลบไปแล้ว'},404);
 await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id,details) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'delete','passkey',decodeURIComponent(passkeyDeleteMatch[1]),'{}').run();
 return json({ok:true});
}

if(url.pathname==='/api/security/2fa/status'&&request.method==='GET'){
 await env.DB.prepare('INSERT OR IGNORE INTO user_security_settings(user_id) VALUES(?)').bind(u.id).run();
 const row=await env.DB.prepare('SELECT totp_enabled,totp_confirmed_at,totp_pending_at FROM user_security_settings WHERE user_id=?').bind(u.id).first();
 return json({configured:!!row?.totp_confirmed_at,enabled:Number(row?.totp_enabled)===1,pending:!!row?.totp_pending_at});
}
if(url.pathname==='/api/security/2fa/setup'&&request.method==='POST'){
 const row=await env.DB.prepare('SELECT totp_enabled FROM user_security_settings WHERE user_id=?').bind(u.id).first();
 if(Number(row?.totp_enabled)===1)return json({message:'บัญชีนี้เปิดใช้งาน 2FA อยู่แล้ว'},409);
 const secret=securityBase32Encode(crypto.getRandomValues(new Uint8Array(20))),encrypted=await encryptSecurityData(env,{secret});
 await env.DB.prepare("INSERT INTO user_security_settings(user_id,totp_pending_secret_enc,totp_pending_at,totp_enabled) VALUES(?,?,?,0) ON CONFLICT(user_id) DO UPDATE SET totp_pending_secret_enc=excluded.totp_pending_secret_enc,totp_pending_at=excluded.totp_pending_at").bind(u.id,encrypted,Date.now()).run();
 const uri='otpauth://totp/'+encodeURIComponent('SSFinance:'+u.username)+'?secret='+secret+'&issuer=SSFinance&algorithm=SHA1&digits=6&period=30';
 return json({secret,otpauth_url:uri,issuer:'SSFinance',account:u.username,period:30,digits:6});
}
if(url.pathname==='/api/security/2fa/verify'&&request.method==='POST'){
 const value=await request.json().catch(()=>({})),code=String(value.code||'');
 if(!/^[0-9]{6}$/.test(code))return json({message:'กรุณากรอกรหัส 6 หลักจากแอปยืนยันตัวตน'},400);
 const row=await env.DB.prepare('SELECT totp_pending_secret_enc,totp_pending_at FROM user_security_settings WHERE user_id=?').bind(u.id).first();
 if(!row?.totp_pending_secret_enc||Date.now()-Number(row.totp_pending_at||0)>15*60*1000)return json({message:'ขั้นตอนผูกบัญชีหมดอายุแล้ว กรุณาเริ่มผูกบัญชีใหม่'},410);
 let secret='';try{secret=(await decryptSecurityData(env,row.totp_pending_secret_enc)).secret||''}catch(_){return json({message:'ไม่สามารถอ่านข้อมูลการผูก 2FA ได้'},500)}
 if(!await securityVerifyTotp(secret,code))return json({message:'รหัสยืนยันไม่ถูกต้อง กรุณาตรวจสอบเวลาในโทรศัพท์และลองอีกครั้ง'},400);
 await env.DB.prepare("UPDATE user_security_settings SET totp_secret_enc=totp_pending_secret_enc,totp_pending_secret_enc=NULL,totp_pending_at=NULL,totp_confirmed_at=?,totp_enabled=0,updated_at=CURRENT_TIMESTAMP WHERE user_id=?").bind(Date.now(),u.id).run();
 await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id,details) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'configure','two_factor_authentication',u.id,JSON.stringify({configured:true,enabled:false})).run();
 return json({ok:true,configured:true,enabled:false,message:'ผูกแอปยืนยันตัวตนเรียบร้อยแล้ว กรุณาเปิดสวิตช์เพื่อเริ่มใช้งาน 2FA'});
}
if(url.pathname==='/api/security/2fa/toggle'&&request.method==='POST'){
 const value=await request.json().catch(()=>({})),enabled=!!value.enabled,code=String(value.code||'');
 const row=await env.DB.prepare('SELECT totp_secret_enc,totp_confirmed_at,totp_enabled FROM user_security_settings WHERE user_id=?').bind(u.id).first();
 if(enabled&&(!row?.totp_secret_enc||!row?.totp_confirmed_at))return json({message:'กรุณาผูกและยืนยันแอป Authenticator ให้สำเร็จก่อนเปิดใช้งาน'},409);
 if(enabled){let currentSecret='';try{currentSecret=(await decryptSecurityData(env,row.totp_secret_enc)).secret||''}catch(_){return json({message:'ไม่สามารถอ่านข้อมูล 2FA ได้'},500)}if(!await securityVerifyTotp(currentSecret,code))return json({message:'กรุณากรอกรหัส 2FA ปัจจุบันให้ถูกต้องก่อนเปิดใช้งาน'},401)}
 if(!enabled&&Number(row?.totp_enabled)===1){if(!/^[0-9]{6}$/.test(code))return json({message:'กรุณากรอกรหัส 2FA ปัจจุบันเพื่อปิดใช้งาน'},400);let secret='';try{secret=(await decryptSecurityData(env,row.totp_secret_enc)).secret||''}catch(_){return json({message:'ไม่สามารถอ่านข้อมูล 2FA ได้'},500)}if(!await securityVerifyTotp(secret,code))return json({message:'รหัส 2FA ไม่ถูกต้อง จึงไม่สามารถปิดใช้งานได้'},401)}
 await env.DB.prepare('UPDATE user_security_settings SET totp_enabled=?,updated_at=CURRENT_TIMESTAMP WHERE user_id=?').bind(enabled?1:0,u.id).run();
 await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id,details) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),u.id,enabled?'enable':'disable','two_factor_authentication',u.id,JSON.stringify({enabled})).run();
 return json({ok:true,enabled});
}
if(url.pathname==='/api/email/status'&&request.method==='GET'){
 await env.DB.prepare('INSERT OR IGNORE INTO user_security_settings(user_id) VALUES(?)').bind(u.id).run();
 const row=await env.DB.prepare('SELECT email_address,email_verified_at,email_link_method,email_notifications_enabled FROM user_security_settings WHERE user_id=?').bind(u.id).first();
 return json({linked:!!row?.email_verified_at&&!!row?.email_address,email_address:row?.email_address||null,verified:!!row?.email_verified_at,method:row?.email_link_method||null,notifications_enabled:Number(row?.email_notifications_enabled??1)===1,email_service_available:gmailIsConfigured(env),email_service_provider:'Gmail SMTP'});
}
if(url.pathname==='/api/email/google/config'&&request.method==='GET')return json({client_id:String(env.GOOGLE_OAUTH_CLIENT_ID||'')});
if(url.pathname==='/api/email/otp/request'&&request.method==='POST'){
 const value=await request.json().catch(()=>({})),email=String(value.email||'').trim().toLowerCase(),parts=email.split('@');
 if(email.length>254||parts.length!==2||!parts[0]||parts[1].length<3||!parts[1].includes('.')||/\s/.test(email))return json({message:'กรุณากรอกที่อยู่อีเมลให้ถูกต้อง'},400);
 if(!gmailIsConfigured(env))return json({message:'ระบบยังไม่ได้ตั้งค่า Gmail SMTP กรุณาให้ผู้ดูแลระบบเพิ่ม GMAIL_SMTP_USER และ GMAIL_SMTP_APP_PASSWORD ใน Worker Secrets'},503);
 const current=await env.DB.prepare('SELECT email_verified_at FROM user_security_settings WHERE user_id=?').bind(u.id).first();
 if(current?.email_verified_at)return json({message:'บัญชีนี้ผูกอีเมลแล้ว หากต้องการเปลี่ยนแปลงกรุณาติดต่อผู้ดูแลระบบ'},409);
 const used=await env.DB.prepare('SELECT user_id FROM user_security_settings WHERE email_address=? AND user_id<>? AND email_verified_at IS NOT NULL').bind(email,u.id).first();
 if(used)return json({message:'อีเมลนี้ผูกกับบัญชีอื่นแล้ว'},409);
 const latest=await env.DB.prepare('SELECT created_at FROM email_otp_challenges WHERE user_id=? ORDER BY created_at DESC LIMIT 1').bind(u.id).first();
 if(latest?.created_at&&Date.now()-Date.parse(latest.created_at)<60000)return json({message:'กรุณารออย่างน้อย 60 วินาทีก่อนขอรหัสใหม่'},429);
 const recent=await env.DB.prepare("SELECT COUNT(*) AS total FROM email_otp_challenges WHERE user_id=? AND created_at>=datetime('now','-15 minutes')").bind(u.id).first();
 if(Number(recent?.total||0)>=5)return json({message:'ขอรหัสยืนยันเกินจำนวนครั้งที่กำหนด กรุณาลองใหม่ภายหลัง'},429);
 const code=String(crypto.getRandomValues(new Uint32Array(1))[0]%1000000).padStart(6,'0'),id=crypto.randomUUID(),expires=Math.floor(Date.now()/1000)+300;
 const otpHash=await securityOtpHash(env,u.id,email,id,code);
 await env.DB.prepare('INSERT INTO email_otp_challenges(id,user_id,email_address,otp_hash,expires_at) VALUES(?,?,?,?,?)').bind(id,u.id,email,otpHash,expires).run();
 try{await sendSecurityEmail(env,email,'รหัสยืนยันการผูกบัญชี Email กับ SSFinance','ใช้รหัสยืนยันนี้เพื่อผูกบัญชีอีเมลของท่านกับระบบ SSFinance รหัสมีอายุ 5 นาที หากท่านไม่ได้เป็นผู้ร้องขอ กรุณาละเว้นอีเมลฉบับนี้',code)}
 catch(error){await env.DB.prepare('DELETE FROM email_otp_challenges WHERE id=?').bind(id).run();return json({message:emailProviderError(error)+' โปรดตรวจสอบจดหมายขยะ (Spam/Junk) ด้วย'},503)}
 return json({ok:true,challenge_id:id,expires_in:300,message:'ส่งรหัสยืนยันไปยังอีเมลแล้ว กรุณาตรวจสอบกล่องจดหมายเข้าและจดหมายขยะ (Spam/Junk)'});
}
if(url.pathname==='/api/email/otp/verify'&&request.method==='POST'){
 const value=await request.json().catch(()=>({})),id=String(value.challenge_id||''),code=String(value.code||'');
 if(!id||!/^[0-9]{6}$/.test(code))return json({message:'กรุณากรอกรหัส OTP ให้ครบ 6 หลัก'},400);
 const challenge=await env.DB.prepare('SELECT * FROM email_otp_challenges WHERE id=? AND user_id=? AND consumed_at IS NULL').bind(id,u.id).first();
 if(!challenge||Number(challenge.expires_at)<=Math.floor(Date.now()/1000))return json({message:'รหัส OTP หมดอายุแล้ว กรุณาขอรหัสใหม่'},410);
 if(Number(challenge.attempts)>=5){await env.DB.prepare('UPDATE email_otp_challenges SET consumed_at=CURRENT_TIMESTAMP WHERE id=?').bind(id).run();return json({message:'กรอกรหัสไม่ถูกต้องเกินจำนวนครั้งที่กำหนด กรุณาขอรหัสใหม่'},429)}
 const hash=await securityOtpHash(env,u.id,challenge.email_address,id,code);
 if(hash!==challenge.otp_hash){await env.DB.prepare('UPDATE email_otp_challenges SET attempts=attempts+1 WHERE id=?').bind(id).run();return json({message:'รหัส OTP ไม่ถูกต้อง กรุณาตรวจสอบและลองอีกครั้ง'},400)}
 const conflict=await env.DB.prepare('SELECT user_id FROM user_security_settings WHERE email_address=? AND user_id<>? AND email_verified_at IS NOT NULL').bind(challenge.email_address,u.id).first();
 if(conflict)return json({message:'อีเมลนี้ถูกผูกกับบัญชีอื่นแล้ว'},409);
 await env.DB.prepare("UPDATE user_security_settings SET email_address=?,email_verified_at=?,email_google_sub=NULL,email_link_method='otp',email_notifications_enabled=1,updated_at=CURRENT_TIMESTAMP WHERE user_id=?").bind(challenge.email_address,Date.now(),u.id).run();
 await env.DB.prepare('UPDATE email_otp_challenges SET consumed_at=CURRENT_TIMESTAMP WHERE id=?').bind(id).run();
 await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id,details) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'link','email',u.id,JSON.stringify({method:'otp'})).run();
 return json({ok:true,email_address:challenge.email_address,method:'otp'});
}
if(url.pathname==='/api/email/google/link'&&request.method==='POST'){
 const value=await request.json().catch(()=>({})),credential=String(value.credential||''),clientId=String(env.GOOGLE_OAUTH_CLIENT_ID||'');
 if(!clientId)return json({message:'ยังไม่ได้ตั้งค่า Google OAuth Client ID ในระบบ'},503);
 if(!credential||credential.length>10000)return json({message:'ไม่พบข้อมูลยืนยันตัวตนจาก Google'},400);
 const response=await fetch('https://oauth2.googleapis.com/tokeninfo?id_token='+encodeURIComponent(credential)),claims=await response.json().catch(()=>({}));
 if(!response.ok||claims.aud!==clientId||!['accounts.google.com','https://accounts.google.com'].includes(String(claims.iss||''))||Number(claims.exp||0)<=Math.floor(Date.now()/1000)||String(claims.email_verified)!=='true'||!claims.sub||!claims.email)return json({message:'ไม่สามารถยืนยันบัญชี Google ได้ กรุณาเลือกบัญชีอีกครั้ง'},401);
 const email=String(claims.email).trim().toLowerCase(),sub=String(claims.sub);
 const conflict=await env.DB.prepare('SELECT user_id FROM user_security_settings WHERE (email_address=? OR email_google_sub=?) AND user_id<>? AND email_verified_at IS NOT NULL').bind(email,sub,u.id).first();
 if(conflict)return json({message:'บัญชี Google หรืออีเมลนี้ผูกกับบัญชีผู้ใช้อื่นแล้ว'},409);
 const current=await env.DB.prepare('SELECT email_verified_at,email_google_sub FROM user_security_settings WHERE user_id=?').bind(u.id).first();
 if(current?.email_verified_at&&current.email_google_sub!==sub)return json({message:'บัญชีนี้ผูกอีเมลไว้แล้ว กรุณาติดต่อผู้ดูแลระบบหากต้องการเปลี่ยนวิธีผูก'},409);
 await env.DB.prepare("INSERT INTO user_security_settings(user_id,email_address,email_verified_at,email_google_sub,email_link_method,email_notifications_enabled) VALUES(?,?,?,?, 'google',1) ON CONFLICT(user_id) DO UPDATE SET email_address=excluded.email_address,email_verified_at=excluded.email_verified_at,email_google_sub=excluded.email_google_sub,email_link_method='google',email_notifications_enabled=1,updated_at=CURRENT_TIMESTAMP").bind(u.id,email,Date.now(),sub).run();
 await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id,details) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'link','email',u.id,JSON.stringify({method:'google'})).run();
 return json({ok:true,email_address:email,method:'google'});
}
if(url.pathname==='/api/email/google/unlink'&&request.method==='POST'){
 const current=await env.DB.prepare('SELECT email_verified_at,email_link_method FROM user_security_settings WHERE user_id=?').bind(u.id).first();
 if(!current?.email_verified_at||current.email_link_method!=='google')return json({message:'บัญชีนี้ไม่ได้ผูกด้วย Google หรือถูกยกเลิกการผูกไปแล้ว'},409);
 await env.DB.prepare("UPDATE user_security_settings SET email_address=NULL,email_verified_at=NULL,email_google_sub=NULL,email_link_method=NULL,email_notifications_enabled=0,updated_at=CURRENT_TIMESTAMP WHERE user_id=?").bind(u.id).run();
 await env.DB.prepare('DELETE FROM email_otp_challenges WHERE user_id=?').bind(u.id).run();
 await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id,details) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'unlink','email',u.id,JSON.stringify({method:'google'})).run();
 return json({ok:true,unlinked:true});
}
if(url.pathname==='/api/email/preferences'&&request.method==='POST'){
 const value=await request.json().catch(()=>({})),enabled=value.enabled?1:0;
 await env.DB.prepare('INSERT OR IGNORE INTO user_security_settings(user_id) VALUES(?)').bind(u.id).run();
 const row=await env.DB.prepare('SELECT email_verified_at FROM user_security_settings WHERE user_id=?').bind(u.id).first();
 if(enabled&&!row?.email_verified_at)return json({message:'กรุณาผูกบัญชี Email ก่อนเปิดรับการแจ้งเตือน'},409);
 await env.DB.prepare('UPDATE user_security_settings SET email_notifications_enabled=?,updated_at=CURRENT_TIMESTAMP WHERE user_id=?').bind(enabled,u.id).run();
 return json({ok:true,enabled:!!enabled});
}
const currentMaintenance=await maintenanceConfig(env);
if(maintenanceIsActive(currentMaintenance)&&!u.is_developer)return json({message:'ระบบกำลังปิดปรับปรุง กรุณากลับมาใช้งานตามเวลาที่กำหนด'},503);
if(url.pathname==='/api/push/public-key'&&request.method==='GET'){
  try{const keys=await getWebPushVapidKeys(env);return json({publicKey:keys.public_key})}catch(error){return json({message:'ไม่สามารถเตรียม Web Push ได้: '+String(error?.message||error)},503)}
 }
 if(url.pathname==='/api/push/status'&&request.method==='GET'){
  const row=await env.DB.prepare('SELECT COUNT(*) AS subscription_count FROM web_push_subscriptions WHERE user_id=?').bind(u.id).first();
  return json({subscription_count:Number(row?.subscription_count||0)});
 }
 if(url.pathname==='/api/push/subscribe'&&request.method==='POST'){
  const value=await request.json().catch(()=>({})),endpoint=String(value.endpoint||''),p256dh=String(value.keys?.p256dh||''),auth=String(value.keys?.auth||'');
  if(!validWebPushEndpoint(endpoint)||endpoint.length>4096||!p256dh||!auth)return json({message:'ข้อมูลการสมัครรับ Web Push ไม่ครบถ้วนหรือไม่ใช่บริการแจ้งเตือนที่รองรับ'},400);
  try{const publicBytes=webPushB64UrlDecode(p256dh),authBytes=webPushB64UrlDecode(auth);if(publicBytes.length!==65||authBytes.length<16)throw new Error('subscription key length');}
  catch(_){return json({message:'ข้อมูลกุญแจ Web Push ไม่ถูกต้อง'},400)}
  const id=crypto.randomUUID();
  await env.DB.prepare('INSERT INTO web_push_subscriptions(id,user_id,endpoint,p256dh,auth) VALUES(?,?,?,?,?) ON CONFLICT(endpoint) DO UPDATE SET user_id=excluded.user_id,p256dh=excluded.p256dh,auth=excluded.auth,last_seen=CURRENT_TIMESTAMP').bind(id,u.id,endpoint,p256dh,auth).run();
  return json({ok:true,message:'เปิดรับการแจ้งเตือนบนอุปกรณ์นี้แล้ว'});
 }
 if(url.pathname==='/api/push/unsubscribe'&&request.method==='POST'){
  const value=await request.json().catch(()=>({})),endpoint=String(value.endpoint||'');
  if(!endpoint)return json({message:'ไม่พบอุปกรณ์ที่ต้องการปิดการแจ้งเตือน'},400);
  await env.DB.prepare('DELETE FROM web_push_subscriptions WHERE endpoint=? AND user_id=?').bind(endpoint,u.id).run();
  return json({ok:true});
 }
 if(url.pathname==='/api/web-push/templates'&&request.method==='GET'){
  if(u.role!=='super_admin')return json({message:'ไม่มีสิทธิ์ดูเทมเพลต Web Push'},403);
  const rows=await env.DB.prepare('SELECT id,name,title,body,target_type,target_value,audience_roles,created_at,updated_at FROM web_push_templates ORDER BY name COLLATE NOCASE').all();
  return json({items:(rows.results||[]).map(item=>({...item,audience_roles:(()=>{try{return JSON.parse(item.audience_roles||'[]')}catch(_){return []}})()}))});
 }
 if(url.pathname==='/api/web-push/templates'&&request.method==='POST'){
  if(u.role!=='super_admin')return json({message:'ไม่มีสิทธิ์จัดการเทมเพลต Web Push'},403);
  const v=await request.json().catch(()=>({})),id=String(v.id||crypto.randomUUID()),name=String(v.name||'').trim(),title=String(v.title||'').trim(),body=String(v.body||'').trim(),targetType=String(v.target_type||'internal'),targetValue=String(v.target_value||'dashboard').trim();
  let roles=Array.isArray(v.audience_roles)?v.audience_roles.map(String):[];roles=[...new Set(roles)];
  const allowedRoles=['super_admin','president','vice_president','treasurer','finance_officer','auditor','member'];
  if(!name||name.length>100||!title||title.length>150||!body||body.length>1800)return json({message:'กรุณาระบุชื่อเทมเพลต หัวข้อ และรายละเอียดให้ถูกต้อง'},400);
  if(!['internal','external'].includes(targetType)||roles.some(role=>!allowedRoles.includes(role)))return json({message:'ประเภทปลายทางหรือกลุ่มเป้าหมายของเทมเพลตไม่ถูกต้อง'},400);
  if(targetType==='internal'&&!['dashboard','projects','contributions','reimbursements'].includes(targetValue))return json({message:'เมนูปลายทางในเทมเพลตไม่ถูกต้อง'},400);
  if(targetType==='external'){try{const target=new URL(targetValue);if(target.protocol!=='https:'||target.username||target.password)throw new Error('invalid')}catch(_){return json({message:'URL ภายนอกของเทมเพลตต้องเป็น HTTPS'},400)}}
  await env.DB.prepare('INSERT INTO web_push_templates(id,name,title,body,target_type,target_value,audience_roles,created_by,updated_at) VALUES(?,?,?,?,?,?,?,?,CURRENT_TIMESTAMP) ON CONFLICT(id) DO UPDATE SET name=excluded.name,title=excluded.title,body=excluded.body,target_type=excluded.target_type,target_value=excluded.target_value,audience_roles=excluded.audience_roles,updated_at=CURRENT_TIMESTAMP').bind(id,name,title,body,targetType,targetValue,JSON.stringify(roles),u.id).run();
  return json({ok:true,id});
 }
 const webPushTemplateDelete=url.pathname.match(/^\/api\/web-push\/templates\/([a-f0-9-]{36})$/i);
 if(webPushTemplateDelete&&request.method==='DELETE'){
  if(u.role!=='super_admin')return json({message:'ไม่มีสิทธิ์ลบเทมเพลต Web Push'},403);
  const result=await env.DB.prepare('DELETE FROM web_push_templates WHERE id=?').bind(webPushTemplateDelete[1]).run();
  return json({ok:true,deleted:Number(result.meta?.changes||0)});
 }
 if(url.pathname==='/api/web-push/resend'&&request.method==='POST'){
  if(u.role!=='super_admin')return json({message:'ไม่มีสิทธิ์ส่ง Web Push ซ้ำ'},403);
  const v=await request.json().catch(()=>({})),id=String(v.id||'');
  const item=await env.DB.prepare('SELECT * FROM web_push_notifications WHERE id=?').bind(id).first();
  if(!item)return json({message:'ไม่พบประวัติการส่งที่ต้องการส่งซ้ำ'},404);
  let roles=[];try{roles=JSON.parse(item.audience_roles||'[]')}catch(_){roles=[]}
  const destination=String(item.target_url||'/');let target=destination;
  if(destination.startsWith('/')){try{const parsed=new URL(destination,url.origin);if(parsed.origin!==url.origin)target='/';else{const menu=parsed.searchParams.get('ss_open_menu')||parsed.searchParams.get('view');if(['dashboard','projects','contributions','reimbursements'].includes(menu)){parsed.searchParams.delete('view');parsed.searchParams.set('ss_open_menu',menu)}target=parsed.pathname+parsed.search+parsed.hash}}catch(_){target='/'}}
  else{try{const parsed=new URL(destination);if(parsed.protocol!=='https:'||parsed.username||parsed.password)return json({message:'URL ปลายทางเดิมไม่ปลอดภัย จึงไม่สามารถส่งซ้ำได้'},400)}catch(_){return json({message:'URL ปลายทางเดิมไม่ถูกต้อง'},400)}}
  const payload={title:item.title,body:item.body,url:target,tag:'ssfinance-resend-'+id+'-'+Date.now(),...(item.image_key?{image:item.image_url||url.origin+'/api/web-push/image?id='+encodeURIComponent(id)}:{})};
  const delivery=await sendWebPushToAll(env,payload,roles.length?roles:null);
  await env.DB.prepare('UPDATE web_push_notifications SET sent_count=sent_count+?,failed_count=failed_count+? WHERE id=?').bind(delivery.sent||0,delivery.failed||0,id).run();
  await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id,details) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'resend','web_push_notification',id,JSON.stringify({sent:delivery.sent,failed:delivery.failed,audience_roles:roles})).run();
  return json({ok:true,sent:delivery.sent||0,failed:delivery.failed||0,total:delivery.total||0});
 }
 const webPushDelete=url.pathname.match(/^\/api\/web-push\/notifications\/([a-f0-9-]{36})$/i);
 if(webPushDelete&&request.method==='DELETE'){
  if(u.role!=='super_admin')return json({message:'ไม่มีสิทธิ์ลบประวัติ Web Push'},403);
  const id=webPushDelete[1],item=await env.DB.prepare('SELECT image_key FROM web_push_notifications WHERE id=?').bind(id).first();
  if(!item)return json({message:'ไม่พบประวัติการส่งที่ต้องการลบ'},404);
  await env.DB.prepare('DELETE FROM web_push_notifications WHERE id=?').bind(id).run();
  if(item.image_key)await env.FILES.delete(item.image_key);
  await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id) VALUES(?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'delete','web_push_notification',id).run();
  return json({ok:true});
 }
 
 if(url.pathname==='/api/web-push/management'&&request.method==='GET'){
  if(u.role!=='super_admin')return json({message:'เฉพาะผู้ดูแลระบบสูงสุดเท่านั้นที่จัดการ Web Push ได้'},403);
  const count=await env.DB.prepare('SELECT COUNT(*) AS total FROM web_push_subscriptions s JOIN users u ON u.id=s.user_id WHERE u.active=1').first();
  const rows=await env.DB.prepare('SELECT id,title,body,target_url,image_url,sent_count,failed_count,audience_roles,created_at FROM web_push_notifications ORDER BY created_at DESC LIMIT 30').all();
  return json({subscription_count:Number(count?.total||0),items:(rows.results||[]).map(item=>({...item,audience_roles:(()=>{try{return JSON.parse(item.audience_roles||'[]')}catch(_){return []}})()}))});
 }
 if(url.pathname==='/api/web-push/send'&&request.method==='POST'){
  if(u.role!=='super_admin')return json({message:'เฉพาะผู้ดูแลระบบสูงสุดเท่านั้นที่ส่ง Web Push ได้'},403);
  const form=await request.formData(),title=String(form.get('title')||'').trim(),body=String(form.get('body')||'').trim(),targetType=String(form.get('target_type')||'internal'),targetValue=String(form.get('target_value')||'').trim(),file=form.get('image');
  const audienceType=String(form.get('audience_type')||'all');let audienceRoles=[];try{audienceRoles=JSON.parse(String(form.get('audience_roles')||'[]'))}catch(_){return json({message:'ข้อมูลกลุ่มเป้าหมายไม่ถูกต้อง'},400)}
  const allowedAudienceRoles=['super_admin','president','vice_president','treasurer','finance_officer','auditor','member'];audienceRoles=[...new Set(Array.isArray(audienceRoles)?audienceRoles.map(String):[])];
  if(!['all','roles'].includes(audienceType)||audienceRoles.some(role=>!allowedAudienceRoles.includes(role))||(audienceType==='roles'&&!audienceRoles.length))return json({message:'กรุณาเลือกกลุ่มเป้าหมายและระดับสิทธิ์ให้ถูกต้อง'},400);
  if(audienceType==='all')audienceRoles=[];
  if(!title||title.length>150||!body||body.length>1800)return json({message:'กรุณากรอกหัวข้อไม่เกิน 150 ตัวอักษรและรายละเอียดไม่เกิน 1,800 ตัวอักษร'},400);
  const allowedViews=['dashboard','projects','contributions','reimbursements'];
  let targetUrl='';
  if(targetType==='internal'){
   if(!allowedViews.includes(targetValue))return json({message:'กรุณาเลือกเมนูปลายทางในระบบ'},400);
   targetUrl='/?ss_open_menu='+encodeURIComponent(targetValue);
  }else if(targetType==='external'){
   try{const target=new URL(targetValue);if(target.protocol!=='https:')throw new Error('https required');targetUrl=target.toString()}catch(_){return json({message:'URL ภายนอกต้องเป็น HTTPS ที่ถูกต้อง'},400)}
  }else return json({message:'รูปแบบปลายทางไม่ถูกต้อง'},400);
  const id=crypto.randomUUID();let imageKey=null;
  if(file&&typeof file.arrayBuffer==='function'&&file.size>0){
   if(file.size>5*1024*1024||!['image/png','image/jpeg','image/webp'].includes(file.type))return json({message:'ภาพต้องเป็น PNG, JPG หรือ WebP และมีขนาดไม่เกิน 5 MB'},400);
   const sig=new Uint8Array(await file.slice(0,12).arrayBuffer());
   const valid=file.type==='image/png'?sig[0]===137&&sig[1]===80&&sig[2]===78&&sig[3]===71:file.type==='image/jpeg'?sig[0]===255&&sig[1]===216&&sig[2]===255:String.fromCharCode(...sig.slice(0,4))==='RIFF'&&String.fromCharCode(...sig.slice(8,12))==='WEBP';
   if(!valid)return json({message:'ชนิดไฟล์ไม่ตรงกับข้อมูลภาพ'},400);
   const ext=file.type==='image/png'?'png':file.type==='image/jpeg'?'jpg':'webp';imageKey='web-push/images/'+id+'.'+ext;
   await env.FILES.put(imageKey,await file.arrayBuffer(),{httpMetadata:{contentType:file.type,cacheControl:'public, max-age=86400'}});
  }
  await env.DB.prepare('INSERT INTO web_push_notifications(id,title,body,image_url,target_url,image_key,created_by,sent_count,audience_roles,failed_count) VALUES(?,?,?,?,?,?,?,0,?,0)').bind(id,title,body,imageKey?url.origin+'/api/web-push/image?id='+encodeURIComponent(id):null,targetUrl,imageKey,u.id,JSON.stringify(audienceRoles)).run();
  const payload={title,body,url:targetUrl,tag:'ssfinance-manual-'+id,...(imageKey?{image:url.origin+'/api/web-push/image?id='+encodeURIComponent(id)}:{})};
  let delivery={sent:0,failed:0,total:0,expired:0,errors:[]};
  try{delivery=await sendWebPushToAll(env,payload,audienceRoles.length?audienceRoles:null)}
  catch(error){const reason=String(error?.message||error||'Web Push delivery failed').slice(0,300);delivery={sent:0,failed:1,total:0,expired:0,errors:[reason]};console.error('Saved Web Push announcement but delivery failed',{id,message:reason})}
  const emailRequested=String(form.get('send_email')||'')==='1';
  let emailDelivery={sent:0,failed:0,skipped:0,available:true,errors:[]};
  if(emailRequested){
   try{
    const targetRows=audienceRoles.length?await env.DB.prepare('SELECT id FROM users WHERE active=1 AND role IN ('+audienceRoles.map(()=>'?').join(',')+')').bind(...audienceRoles).all():await env.DB.prepare('SELECT id FROM users WHERE active=1').all();
    emailDelivery=await sendEmailToUserIds(env,(targetRows.results||[]).map(x=>x.id),title,body);
   }catch(error){const reason=String(error?.message||error||'Email delivery failed').slice(0,300);emailDelivery={sent:0,failed:1,skipped:0,available:true,errors:[reason]};console.error('Saved Web Push announcement but email delivery failed',{id,message:reason})}
  }
  try{await env.DB.prepare('UPDATE web_push_notifications SET sent_count=?,failed_count=? WHERE id=?').bind(delivery.sent||0,delivery.failed||0,id).run()}
  catch(error){console.error('Web Push announcement delivery counter update failed',{id,message:error?.message||String(error)})}
  try{await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id,details) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'send','web_push_notification',id,JSON.stringify({title,target_url:targetUrl,sent:delivery.sent,failed:delivery.failed,email_sent:emailDelivery.sent,email_failed:emailDelivery.failed})).run()}
  catch(error){console.error('Web Push announcement audit failed',{id,message:error?.message||String(error)})}
  return json({ok:true,id,sent:delivery.sent||0,failed:delivery.failed||0,total:delivery.total||0,email_sent:emailDelivery.sent||0,email_failed:emailDelivery.failed||0,email_error:emailDelivery.errors?.[0]||null,delivery_errors:delivery.errors||[],message:delivery.total?'บันทึกและส่งการแจ้งเตือนแล้ว':'บันทึกการแจ้งเตือนแล้ว แต่ยังไม่มีอุปกรณ์ที่สมัครรับ Web Push'});
 }
 if(url.pathname==='/api/releases/status'&&request.method==='GET')return json(await releaseStatus(env,u));
if(url.pathname==='/api/releases/apply'&&request.method==='POST'){
 const values=await request.json().catch(()=>({})),version=String(values.version||''),state=await releaseStatus(env,u);
 if(!state.available||!state.can_update||state.version!==version)return json({message:'สิทธิ์ของคุณยังไม่ถึงลำดับการอัปเดต หรือมีการเปลี่ยนเวอร์ชันแล้ว กรุณาตรวจสอบอีกครั้ง'},409);
 const release=await env.DB.prepare('SELECT snapshot_key FROM developer_releases WHERE version=? AND active=1').bind(version).first();
 if(!release?.snapshot_key)return json({message:'ไม่พบไฟล์ของเวอร์ชันที่ต้องการอัปเดต'},404);
 const object=await env.FILES.get(release.snapshot_key);
 if(!object)return json({message:'ไม่สามารถอ่านไฟล์อัปเดตจากระบบจัดเก็บได้'},503);
 const content=withReleasePrompt(await object.text()),bytes=new TextEncoder().encode(content);
 return new Response(bytes,{headers:{'content-type':'text/html; charset=utf-8','content-length':String(bytes.byteLength),'x-ssfinance-total-bytes':String(bytes.byteLength),'x-ssfinance-version':version,'cache-control':'no-store, no-cache, must-revalidate'}});
}
if(url.pathname==='/api/releases/commit'&&request.method==='POST'){
 const values=await request.json().catch(()=>({})),version=String(values.version||''),state=await releaseStatus(env,u);
 if(!state.available||!state.can_update||state.version!==version)return json({message:'ไม่สามารถยืนยันการอัปเดตได้ กรุณาตรวจสอบสิทธิ์และเวอร์ชันอีกครั้ง'},409);
 await env.DB.prepare('INSERT INTO developer_user_versions(user_id,version,updated_at) VALUES(?,?,CURRENT_TIMESTAMP) ON CONFLICT(user_id) DO UPDATE SET version=excluded.version,updated_at=CURRENT_TIMESTAMP').bind(u.id,version).run();
 await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id,details) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'update','developer_release',version,JSON.stringify({role:u.role,download_verified:true})).run();
 return json({ok:true,version});
}
if(url.pathname.startsWith('/api/developer/')){
 if(!u.is_developer)return json({message:'เมนูนี้สำหรับนักพัฒนาเท่านั้น'},403);
 if(url.pathname==='/api/developer/notifications/test'&&request.method==='POST'){
  const title='ทดสอบช่องทางแจ้งเตือน SSFinance';
  const body='ข้อความนี้เป็นการทดสอบระบบแจ้งเตือนอัตโนมัติจากผู้ดูแลระบบ หากได้รับข้อความนี้แสดงว่าช่องทางดังกล่าวส่งถึงอุปกรณ์หรือกล่องจดหมายที่ลงทะเบียนไว้แล้ว';
  const delivery=await notifyAllChannels(env,ctx,{mode:'text',discordCategory:'system',title,text:'*SSFinance | ทดสอบระบบ*\n'+body},{title,body,url:'/',tag:'ssfinance-notification-test-'+Date.now()},{waitForAll:true});
  return json({ok:true,test:true,notification_delivery:delivery});
 }

 if(url.pathname==='/api/developer/maintenance'&&request.method==='GET'){
  const m=await maintenanceConfig(env);
  return json({maintenance:{enabled:!!Number(m.enabled),start_at:m.start_at||null,end_at:m.end_at||null,no_end:!!Number(m.no_end),image_url:m.image_key?'/api/maintenance/image?v='+encodeURIComponent(String(m.updated_at||Date.now())):null,updated_at:m.updated_at||null},active:maintenanceIsActive(m)});
 }
 if(url.pathname==='/api/developer/maintenance'&&request.method==='POST'){
  const previous=await maintenanceConfig(env);
  const values=await request.json().catch(()=>({})),enabled=values.enabled?1:0,noEnd=values.no_end?1:0,startAt=Number(values.start_at),endAt=noEnd?null:Number(values.end_at);
  if(!Number.isFinite(startAt)||startAt<0||(!noEnd&&(!Number.isFinite(endAt)||endAt<=startAt)))return json({message:'กรุณาระบุเวลาเริ่มต้นและเวลาสิ้นสุดให้ถูกต้อง'},400);
  await env.DB.prepare("INSERT INTO system_maintenance(id,enabled,start_at,end_at,no_end,updated_by,updated_at,end_notified_at,start_notified_at) VALUES(1,?,?,?,?,?,CURRENT_TIMESTAMP,NULL,?) ON CONFLICT(id) DO UPDATE SET enabled=excluded.enabled,start_at=excluded.start_at,end_at=excluded.end_at,no_end=excluded.no_end,updated_by=excluded.updated_by,updated_at=CURRENT_TIMESTAMP,end_notified_at=NULL,start_notified_at=excluded.start_notified_at").bind(enabled,startAt,endAt,noEnd,u.id,enabled?new Date().toISOString():null).run();
  await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,details) VALUES(?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'update','system_maintenance',JSON.stringify({enabled,start_at:startAt,end_at:endAt,no_end:!!noEnd})).run();
  let notificationDelivery=null;
  const scheduleChanged=Number(previous.start_at||0)!==startAt||Number(previous.end_at||0)!==Number(endAt||0)||Number(previous.no_end||0)!==noEnd;
  if(enabled&&(!Number(previous.enabled)||scheduleChanged)){
   const detail='กำหนดการปิดปรับปรุงระบบ SSFinance\nเริ่มปิดปรับปรุง: '+thaiMaintenanceDate(startAt)+(noEnd?'\nสิ้นสุด: ไม่มีกำหนด':'\nสิ้นสุดการปิดปรับปรุง: '+thaiMaintenanceDate(endAt));
   const title='แจ้งกำหนดการปิดปรับปรุงระบบ';
   const delivery=await notifyAllChannels(env,ctx,{mode:'text',discordCategory:'system',title,text:'*SSFinance | แจ้งข่าวสารสาขา*\n'+detail+'\nระบบจะแจ้งให้ทราบอีกครั้งเมื่อสิ้นสุดการปรับปรุง'},{title,body:detail,url:'/',tag:'ssfinance-maintenance-scheduled'});
   notificationDelivery=delivery;
  }else if(!enabled&&Number(previous.enabled)===1){
   const wasStarted=Number(previous.start_at||0)<=Date.now();
   const title=wasStarted?'ระบบกลับมาเปิดให้บริการตามปกติแล้ว':'ยกเลิกกำหนดการปิดปรับปรุงระบบ';
   const detail=wasStarted?'การปิดปรับปรุงระบบ SSFinance สิ้นสุดลงแล้ว ขณะนี้สมาชิกสามารถกลับมาใช้งานระบบได้ตามปกติ':'ยกเลิกกำหนดการปิดปรับปรุงระบบ SSFinance แล้ว ระบบจะเปิดให้บริการตามปกติ';
   const delivery=await notifyAllChannels(env,ctx,{mode:'text',discordCategory:'system',title,text:'*SSFinance | แจ้งข่าวสารสาขา*\n'+detail},{title,body:detail,url:'/',tag:'ssfinance-maintenance-restored'});
   notificationDelivery=delivery;
  }
  return json({ok:true,active:maintenanceIsActive(await maintenanceConfig(env)),notification_delivery:notificationDelivery});
 }
 if(url.pathname==='/api/developer/maintenance/image'&&request.method==='POST'){
  const form=await request.formData(),file=form.get('image');
  if(!file||typeof file.arrayBuffer!=='function'||!file.size)return json({message:'กรุณาเลือกภาพปิดปรับปรุง'},400);
  if(file.size>5*1024*1024||!['image/png','image/jpeg','image/webp'].includes(file.type))return json({message:'ภาพต้องเป็น PNG, JPG หรือ WebP และมีขนาดไม่เกิน 5 MB'},400);
  const signature=new Uint8Array(await file.slice(0,12).arrayBuffer());
  const valid=file.type==='image/png'?signature[0]===137&&signature[1]===80&&signature[2]===78&&signature[3]===71:file.type==='image/jpeg'?signature[0]===255&&signature[1]===216&&signature[2]===255:String.fromCharCode(...signature.slice(0,4))==='RIFF'&&String.fromCharCode(...signature.slice(8,12))==='WEBP';
  if(!valid)return json({message:'รูปภาพไม่ตรงกับชนิดไฟล์ที่ระบุ'},400);
  const extension=file.type==='image/png'?'png':file.type==='image/jpeg'?'jpg':'webp',key='maintenance/images/'+crypto.randomUUID()+'.'+extension;
  await env.FILES.put(key,await file.arrayBuffer(),{httpMetadata:{contentType:file.type,cacheControl:'private, no-store'}});
  await env.DB.prepare("INSERT INTO system_maintenance(id,enabled,start_at,end_at,no_end,image_key,image_type,updated_by,updated_at) VALUES(1,0,0,NULL,0,?,?,?,CURRENT_TIMESTAMP) ON CONFLICT(id) DO UPDATE SET image_key=excluded.image_key,image_type=excluded.image_type,updated_by=excluded.updated_by,updated_at=CURRENT_TIMESTAMP").bind(key,file.type,u.id).run();
  await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,details) VALUES(?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'upload','maintenance_image',JSON.stringify({content_type:file.type,size:file.size})).run();
  return json({ok:true,image_url:'/api/maintenance/image?v='+Date.now()});
 }
 if(url.pathname==='/api/developer/releases'&&request.method==='GET'){
  const rows=await env.DB.prepare('SELECT version,description,created_at,CAST(strftime("%s",created_at) AS INTEGER)*1000 AS created_at_ms,active FROM developer_releases WHERE version<>"legacy" ORDER BY created_at DESC LIMIT 50').all();
  return json({items:rows.results||[]});
 }
 if(url.pathname==='/api/developer/releases/publish'&&request.method==='POST'){
  const values=await request.json().catch(()=>({})),version=String(values.version||'').trim(),description=String(values.description||'').trim(),priorityRole=String(values.priority_role||'');
  if(!/^[A-Za-z0-9][A-Za-z0-9._-]{0,31}$/.test(version))return json({message:'เวอร์ชันต้องใช้ตัวอักษรอังกฤษ ตัวเลข จุด ขีดกลาง หรือขีดล่าง ความยาวไม่เกิน 32 ตัว'},400);
  if(!description||description.length>4000)return json({message:'กรุณากรอกคำอธิบายไม่เกิน 4,000 ตัวอักษร'},400);
  if(priorityRole!=='all'&&!DEVELOPER_ROLES.includes(priorityRole))return json({message:'กรุณาเลือกกลุ่มเป้าหมาย'},400);
  if(await env.DB.prepare('SELECT version FROM developer_releases WHERE version=?').bind(version).first())return json({message:'มีเวอร์ชันนี้ในประวัติแล้ว กรุณาใช้เลขเวอร์ชันใหม่'},409);
  const snapshotKey='app-releases/'+version+'/index.html';
  await env.FILES.put(snapshotKey,html,{httpMetadata:{contentType:'text/html; charset=utf-8',cacheControl:'private, no-store'}});
  const allRoles=priorityRole==='all',orderedRoles=allRoles?[]:[priorityRole,...DEVELOPER_ROLES.filter(role=>role!==priorityRole)];
  const statements=[env.DB.prepare('UPDATE developer_releases SET active=0 WHERE active=1'),env.DB.prepare('INSERT INTO developer_releases(version,description,snapshot_key,created_by,active) VALUES(?,?,?,?,1)').bind(version,description,snapshotKey,u.id),env.DB.prepare('INSERT INTO developer_release_modes(version,all_roles) VALUES(?,?)').bind(version,allRoles?1:0),...orderedRoles.map((role,index)=>env.DB.prepare('INSERT INTO developer_release_targets(version,role,priority_order) VALUES(?,?,?)').bind(version,role,index+1)),env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id,details) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'publish','developer_release',version,JSON.stringify({description,priority_role:priorityRole,all_roles:allRoles,role_order:allRoles?['ทุกสิทธิ์พร้อมกัน']:orderedRoles}))];
  await env.DB.batch(statements);
  const notificationResult=await notifyAllChannels(env,ctx,{mode:'text',discordCategory:'system',title:'มีระบบเวอร์ชันใหม่',text:'*SSFinance | แจ้งข่าวสารสาขา*\nมีระบบเวอร์ชันใหม่ '+version+'\nรายละเอียด: '+description+'\nระบบจะทยอยเปิดให้อัปเดตตามกลุ่มเป้าหมายที่กำหนด เมื่อถึงสิทธิ์ของท่าน ระบบจะแสดงหน้าต่างแจ้งให้อัปเดต\nกรุณาติดตามประกาศในระบบ'},{title:'มีระบบเวอร์ชันใหม่ '+version,body:description+' เมื่อถึงกลุ่มเป้าหมายของท่าน ระบบจะแสดงหน้าต่างให้อัปเดต',url:'/',tag:'ssfinance-release-'+version});
  return json({ok:true,version,priority_role:priorityRole,role_order:orderedRoles,notification_delivery:notificationResult});
 }
 return json({message:'ไม่พบรายการนักพัฒนา'},404);
}
const lockValue=await yearSetting(env,'year_switch_lock',''),noticeRaw=await yearSetting(env,'year_notice','');let yearNotice=null;try{yearNotice=noticeRaw?JSON.parse(noticeRaw):null}catch{}
const yearPublicPaths=['/api/me','/api/financial-years/state','/api/financial-years/update','/api/announcements'],isJobPath=url.pathname.startsWith('/api/financial-years/jobs/');
if(lockValue&&!['/api/me','/api/financial-years/state'].includes(url.pathname)&&!isJobPath)return json({message:'ระบบกำลังดำเนินการเปลี่ยนปีการเงิน กรุณารอสักครู่แล้วลองใหม่',code:'YEAR_SWITCH_IN_PROGRESS'},423);
if(yearNotice&&u.role!=='super_admin'&&!yearPublicPaths.includes(url.pathname)&&!isJobPath){const ack=await env.DB.prepare('SELECT notice_version FROM user_year_updates WHERE user_id=?').bind(u.id).first();if(ack?.notice_version!==yearNotice.version)return json({message:'กรุณาอัปเดตระบบเพื่อเริ่มใช้งานปีการเงิน '+yearNotice.to_year,code:'YEAR_UPDATE_REQUIRED',year:yearNotice.to_year},423)}
if(url.pathname==='/api/financial-years/state'&&request.method==='GET'){
 const current=Number(await yearSetting(env,'current_financial_year','2569')),ack=yearNotice?await env.DB.prepare('SELECT notice_version FROM user_year_updates WHERE user_id=?').bind(u.id).first():null;
 const years=await env.DB.prepare('SELECT y.year,y.status,y.created_at,y.published_at,CASE WHEN a.year IS NULL THEN 0 ELSE 1 END has_archive,a.archived_at,a.row_counts FROM financial_years y LEFT JOIN financial_year_archives a ON a.year=y.year ORDER BY y.year DESC').all();
 const activeJob=await env.DB.prepare('SELECT id,target_year,status,phase,progress,message,created_at,updated_at,error FROM financial_year_jobs ORDER BY created_at DESC,rowid DESC LIMIT 1').first();
 return json({current_year:current,notice:yearNotice,needs_update:!!(yearNotice&&u.role!=='super_admin'&&ack?.notice_version!==yearNotice.version),lock_active:!!lockValue,years:years?.results||[],active_job:activeJob||null});
}
if(url.pathname==='/api/financial-years'&&request.method==='POST'){
 if(u.role!=='super_admin')return json({message:'ไม่มีสิทธิ์เพิ่มปีการเงิน'},403);
 const v=await request.json(),year=Number(v.year),current=Number(await yearSetting(env,'current_financial_year','2569'));
 if(!Number.isInteger(year)||year<2400||year>2700)return json({message:'กรุณาระบุปี พ.ศ. ระหว่าง 2400 ถึง 2700'},400);
 if(year===current)return json({message:'ปีนี้เป็นปีการเงินที่ใช้งานอยู่แล้ว'},409);
 const result=await env.DB.prepare("INSERT OR IGNORE INTO financial_years(year,status,created_by) VALUES(?,'available',?)").bind(year,u.id).run();
 if(!(result.meta?.changes||0))return json({message:'มีปีการเงินนี้ในระบบแล้ว'},409);
 await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id,details) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'create','financial_year',String(year),JSON.stringify({year})).run();return json({ok:true,year});
}
if(url.pathname==='/api/financial-years/publish'&&request.method==='POST'){
 if(u.role!=='super_admin')return json({message:'เฉพาะผู้ดูแลระบบสูงสุดเท่านั้นที่เผยแพร่ปีการเงินได้'},403);
 const v=await request.json(),target=Number(v.target_year),source=Number(await yearSetting(env,'current_financial_year','2569'));
 if(!Number.isInteger(target)||target<2400||target>2700)return json({message:'ปีการเงินที่เลือกไม่ถูกต้อง'},400);
 if(target===source)return json({message:'ปีที่เลือกเป็นปีการเงินปัจจุบันอยู่แล้ว'},409);
 if(!await env.DB.prepare('SELECT year FROM financial_years WHERE year=?').bind(target).first())return json({message:'กรุณาเพิ่มปีการเงินนี้ก่อนเผยแพร่'},404);
 const targetArchive=await env.DB.prepare('SELECT archive_key,checksum FROM financial_year_archives WHERE year=?').bind(target).first();
 if(target<source&&!targetArchive)return json({message:'ไม่สามารถเผยแพร่ปีการเงินย้อนหลัง พ.ศ. '+target+' ได้ เนื่องจากยังไม่มีคลังข้อมูลของปีนั้น ระบบจะไม่สร้างข้อมูลย้อนหลังจากยอดปัจจุบันเพื่อป้องกันข้อมูลคลาดเคลื่อน'},409);
 const jobId=crypto.randomUUID(),lock=await env.DB.prepare("UPDATE settings SET value=? WHERE key='year_switch_lock' AND value=''").bind(jobId).run();
 if(!(lock.meta?.changes||0))return json({message:'มีการเปลี่ยนปีการเงินกำลังดำเนินการอยู่'},409);
 try{await env.DB.prepare("INSERT INTO financial_year_jobs(id,source_year,target_year,job_type,status,phase,progress,message,actor_id) VALUES(?,?,?,'publish','queued','queued',0,'กำลังเตรียมการเผยแพร่',?)").bind(jobId,source,target,u.id).run()}catch(error){await putYearSetting(env,'year_switch_lock','');throw error}
 const yearSwitchTask=runYearSwitch(env,jobId,u.id,target);
 if(typeof ctx?.waitUntil==='function'){
  try{ctx.waitUntil(yearSwitchTask)}
  catch(scheduleError){console.error('Financial year background scheduling failed; running job inline',{jobId,message:scheduleError?.message||String(scheduleError)});await yearSwitchTask}
 }else await yearSwitchTask;
 return json({ok:true,job_id:jobId,source_year:source,target_year:target});
}
const yearJobMatch=url.pathname.match(/^\/api\/financial-years\/jobs\/([a-f0-9-]+)$/i);
if(yearJobMatch&&request.method==='GET'){if(u.role!=='super_admin')return json({message:'ไม่มีสิทธิ์ตรวจสอบงานปีการเงิน'},403);const job=await env.DB.prepare('SELECT id,source_year,target_year,job_type,status,phase,progress,message,created_at,updated_at,error FROM financial_year_jobs WHERE id=?').bind(yearJobMatch[1]).first();return job?json({job}):json({message:'ไม่พบงานที่ร้องขอ'},404)}
if(url.pathname==='/api/financial-years/update'&&request.method==='POST'){
 if(!yearNotice)return json({ok:true,already_updated:true,current_year:Number(await yearSetting(env,'current_financial_year','2569'))});
 const ack=await env.DB.prepare('SELECT notice_version FROM user_year_updates WHERE user_id=?').bind(u.id).first(),current=Number(await yearSetting(env,'current_financial_year','2569'));
 if(ack?.notice_version===yearNotice.version)return json({ok:true,already_updated:true,current_year:current});
 if(current!==Number(yearNotice.to_year))return json({message:'ปีการเงินมีการเปลี่ยนแปลงอีกครั้ง กรุณาโหลดประกาศล่าสุด'},409);
 const archive=await env.DB.prepare('SELECT archive_key FROM financial_year_archives WHERE year=?').bind(current).first();
 if(archive&&!await env.FILES.head(archive.archive_key))return json({message:'ไม่พบคลังข้อมูลปีการเงินที่เผยแพร่ กรุณาติดต่อผู้ดูแลระบบ'},503);
 await env.DB.prepare('INSERT INTO user_year_updates(user_id,notice_version,updated_at) VALUES(?,?,CURRENT_TIMESTAMP) ON CONFLICT(user_id) DO UPDATE SET notice_version=excluded.notice_version,updated_at=CURRENT_TIMESTAMP').bind(u.id,yearNotice.version).run();
 await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id,details) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'update','financial_year',String(current),JSON.stringify({notice_version:yearNotice.version,from_year:yearNotice.from_year,to_year:current})).run();return json({ok:true,current_year:current,progress:100});
}
if(url.pathname==='/api/financial-years/archive-items'&&request.method==='GET'){
 const year=Number(url.searchParams.get('year')),resource=String(url.searchParams.get('resource')||''),map={projects:'projects',documents:'documents',transactions:'transactions',contributions:'contribution_payments',contribution_periods:'contribution_periods',reimbursements:'reimbursement_requests',bank_accounts:'bank_accounts',reimbursement_approvals:'reimbursement_approvals',audit:'audit_logs',users:'users'},tableName=map[resource];
 if(!Number.isInteger(year)||!tableName)return json({message:'ปีหรือหมวดข้อมูลไม่ถูกต้อง'},400);
 if(resource==='transactions'&&!['super_admin','president','treasurer'].includes(u.role))return json({message:'ไม่มีสิทธิ์ดูข้อมูลการเงินย้อนหลัง'},403);if(['audit','reimbursement_approvals'].includes(resource)&&u.role!=='super_admin')return json({message:'เฉพาะผู้ดูแลระบบสูงสุดเท่านั้นที่ดูประวัติย้อนหลังหมวดนี้ได้'},403);if(resource==='users'&&u.role!=='super_admin')return json({message:'ไม่มีสิทธิ์ดูข้อมูลบัญชีผู้ใช้ย้อนหลัง'},403);
 const archive=await env.DB.prepare('SELECT archive_key,checksum FROM financial_year_archives WHERE year=?').bind(year).first();if(!archive)return json({items:[],message:'ยังไม่มีคลังข้อมูลของปีนี้'},404);
 const decoded=await decodeYearArchive(env,archive.archive_key);if(!decoded||decoded.checksum!==archive.checksum)return json({message:'ตรวจสอบความถูกต้องของคลังข้อมูลไม่ผ่าน'},500);
 let rows=resource==='users'?(decoded.data.users_snapshot||[]):(decoded.data.tables?.[tableName]||[]);
 const archivedFiles=decoded.data.tables?.file_attachments||[];
 if(resource==='transactions')rows=rows.map(row=>({...row,extra_proofs:archivedFiles.filter(file=>file.entity_type==='transaction'&&file.entity_id===row.id&&file.field==='proof').map(file=>({id:file.id,name:file.file_name}))}));
 if(resource==='reimbursements')rows=rows.map(row=>({...row,extra_request_proofs:archivedFiles.filter(file=>file.entity_type==='reimbursement'&&file.entity_id===row.id&&file.field==='request_proof').map(file=>({id:file.id,name:file.file_name})),extra_payment_proofs:archivedFiles.filter(file=>file.entity_type==='reimbursement'&&file.entity_id===row.id&&file.field==='payment_proof').map(file=>({id:file.id,name:file.file_name}))}));
 if(resource==='projects'&&u.role==='member')rows=rows.filter(x=>x.owner_id===u.id);
 if(resource==='documents'&&u.role==='member')rows=rows.filter(x=>x.uploaded_by===u.id);
 if(resource==='contributions'&&u.role==='member')rows=rows.filter(x=>x.user_id===u.id);
 if(resource==='reimbursements'&&u.role==='member')rows=rows.filter(x=>x.requester_id===u.id);
 if(['transactions','contribution_periods','bank_accounts'].includes(resource)&&u.role==='member')rows=[];
 return json({year,resource,items:rows,users:decoded.data.users_snapshot||[],accounts:decoded.data.tables?.bank_accounts||[]});
}
if(url.pathname==='/api/financial-years/archive-file'&&request.method==='GET'){
 const year=Number(url.searchParams.get('year')),resource=String(url.searchParams.get('resource')||''),id=String(url.searchParams.get('id')||'');
 if(!Number.isInteger(year)||!id||!['documents','transactions','contributions','reimbursements'].includes(resource))return json({message:'ข้อมูลไฟล์ย้อนหลังไม่ถูกต้อง'},400);
 if(resource==='transactions'&&!['super_admin','president','treasurer'].includes(u.role))return json({message:'ไม่มีสิทธิ์ดูหลักฐานการเงินย้อนหลัง'},403);
 const archive=await env.DB.prepare('SELECT archive_key,checksum FROM financial_year_archives WHERE year=?').bind(year).first();if(!archive)return json({message:'ไม่พบคลังข้อมูลปีที่เลือก'},404);
 const decoded=await decodeYearArchive(env,archive.archive_key);if(!decoded||decoded.checksum!==archive.checksum)return json({message:'ตรวจสอบคลังข้อมูลไม่ผ่าน'},500);
 const table=resource==='documents'?'documents':resource==='transactions'?'transactions':resource==='contributions'?'contribution_payments':'reimbursement_requests';
 const row=(decoded.data.tables?.[table]||[]).find(x=>x.id===id);if(!row)return json({message:'ไม่พบรายการในคลังข้อมูล'},404);
 if(resource==='documents'&&u.role==='member'&&row.uploaded_by!==u.id)return json({message:'ไม่มีสิทธิ์ดูไฟล์นี้'},403);
 if(resource==='contributions'&&u.role==='member'&&row.user_id!==u.id)return json({message:'ไม่มีสิทธิ์ดูไฟล์นี้'},403);
 if(resource==='reimbursements'&&u.role==='member'&&row.requester_id!==u.id)return json({message:'ไม่มีสิทธิ์ดูไฟล์นี้'},403);
 const attachmentId=url.searchParams.get('attachment_id'),kind=url.searchParams.get('kind')==='payment'?'payment_proof':'request_proof';
 let key=resource==='documents'?row.object_key:resource==='transactions'?row.proof_key:resource==='contributions'?row.proof_key:kind==='payment_proof'?row.payment_proof_key:row.proof_key,contentType=null,fileName='หลักฐาน';
 if(attachmentId){
  const expectedType=resource==='transactions'?'transaction':resource==='reimbursements'?'reimbursement':'',allowedFields=resource==='transactions'?['proof']:resource==='reimbursements'?['request_proof','payment_proof']:[];
  const attachment=(decoded.data.tables?.file_attachments||[]).find(file=>file.id===attachmentId&&file.entity_type===expectedType&&file.entity_id===row.id&&allowedFields.includes(file.field)&&(resource!=='reimbursements'||file.field===kind));
  if(!attachment)return json({message:'ไม่พบไฟล์แนบในคลังข้อมูล'},404);
  key=attachment.object_key;contentType=attachment.content_type;fileName=attachment.file_name||fileName;
 }
 if(!key)return json({message:'รายการนี้ไม่มีไฟล์หลักฐาน'},404);
 const object=await env.FILES.get(key);if(!object)return json({message:'ไม่พบไฟล์หลักฐานในคลังไฟล์'},404);
 return new Response(object.body,{headers:{'content-type':contentType||object.httpMetadata?.contentType||'application/octet-stream','cache-control':'private, no-store','x-content-type-options':'nosniff','content-disposition':"inline; filename*=UTF-8''"+encodeURIComponent(fileName)}});
}
if(url.pathname==='/api/financial-years/import'&&request.method==='POST'){
 const v=await request.json(),year=Number(v.year),resource=String(v.resource||''),recordId=String(v.record_id||'');
 if(!Number.isInteger(year)||!recordId||!['projects','documents'].includes(resource))return json({message:'ข้อมูลไม่ถูกต้อง หรือหมวดนี้ยังไม่รองรับการนำเข้า'},400);
 if(resource==='projects'&&!['super_admin','president','vice_president','treasurer','member'].includes(u.role))return json({message:'ไม่มีสิทธิ์นำเข้าโครงการ'},403);if(resource==='documents'&&!['super_admin','president','vice_president','treasurer'].includes(u.role))return json({message:'ไม่มีสิทธิ์นำเข้าเอกสาร'},403);
 const targetYear=Number(await yearSetting(env,'current_financial_year','2569')),existing=await env.DB.prepare('SELECT id FROM financial_year_imports WHERE target_year=? AND resource=? AND source_record_id=?').bind(targetYear,resource,recordId).first();
 if(existing)return json({message:'ข้อมูลนี้เคยนำเข้าในปีปัจจุบันแล้ว'},409);
 const archive=await env.DB.prepare('SELECT archive_key,checksum FROM financial_year_archives WHERE year=?').bind(year).first();if(!archive)return json({message:'ไม่พบคลังข้อมูลปีที่เลือก'},404);
 const decoded=await decodeYearArchive(env,archive.archive_key);if(!decoded||decoded.checksum!==archive.checksum)return json({message:'ตรวจสอบคลังข้อมูลไม่ผ่าน'},500);
 const source=(decoded.data.tables?.[resource]||[]).find(x=>x.id===recordId);if(!source)return json({message:'ไม่พบรายการในคลังข้อมูล'},404);if(resource==='projects'&&u.role==='member'&&source.owner_id!==u.id)return json({message:'สมาชิกสามารถนำเข้าได้เฉพาะโครงการของตนเอง'},403);
 const newId=crypto.randomUUID();
 if(resource==='projects')await env.DB.prepare('INSERT INTO projects(id,name,description,budget_amount,owner_id,start_date,end_date,status) VALUES(?,?,?,?,?,?,?,?)').bind(newId,source.name,source.description||'',Number(source.budget_amount||0),source.owner_id||u.id,source.start_date||null,source.end_date||null,'active').run();
 else{const original=await env.FILES.get(source.object_key);if(!original)return json({message:'ไม่พบไฟล์ต้นฉบับในคลัง R2'},404);const newKey='documents/imported/'+targetYear+'/'+newId+'.'+(String(source.object_key).split('.').pop()||'bin');await env.FILES.put(newKey,original.body,{httpMetadata:{contentType:source.content_type||'application/octet-stream'}});await env.DB.prepare('INSERT INTO documents(id,title,category,object_key,content_type,size,uploaded_by,related_type,related_id) VALUES(?,?,?,?,?,?,?,?,?)').bind(newId,source.title,source.category,newKey,source.content_type||'application/octet-stream',Number(source.size||0),u.id,null,null).run();}
 await env.DB.prepare('INSERT INTO financial_year_imports(id,source_year,target_year,resource,source_record_id,new_record_id,imported_by) VALUES(?,?,?,?,?,?,?)').bind(crypto.randomUUID(),year,targetYear,resource,recordId,newId,u.id).run();
 await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id,details) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'import','financial_year_'+resource,newId,JSON.stringify({source_year:year,target_year:targetYear,source_record_id:recordId})).run();return json({ok:true,id:newId});
}
if(url.pathname==='/api/announcement-templates'&&request.method==='GET'){
 if(u.role!=='super_admin')return json({message:'ไม่มีสิทธิ์ดูเทมเพลตการแจ้งเตือน'},403);
 const rows=await env.DB.prepare('SELECT id,name,title,body,button_label,button_type,button_target,audience_type,audience_roles,created_at,updated_at FROM system_announcement_templates ORDER BY name COLLATE NOCASE').all();
 return json({items:(rows.results||[]).map(item=>({...item,audience_roles:(()=>{try{return JSON.parse(item.audience_roles||'[]')}catch(_){return []}})()}))});
}
if(url.pathname==='/api/announcement-templates'&&request.method==='POST'){
 if(u.role!=='super_admin')return json({message:'ไม่มีสิทธิ์จัดการเทมเพลตการแจ้งเตือน'},403);
 const v=await request.json().catch(()=>({})),id=String(v.id||crypto.randomUUID()),name=String(v.name||'').trim(),title=String(v.title||'').trim(),body=String(v.body||'').trim(),buttonLabel=String(v.button_label||'').trim(),buttonType=String(v.button_type||'none'),buttonTarget=String(v.button_target||'').trim(),audienceType=String(v.audience_type||'all');
 let roles=Array.isArray(v.audience_roles)?[...new Set(v.audience_roles.map(String))]:[];
 const allowedRoles=['president','vice_president','treasurer','member'],allowedViews=['dashboard','finance','contributions','reimbursements','projects','documents','reports','members','settings','audit','announcements'];
 if(!name||name.length>100||!title||title.length>180||!body||body.length>12000)return json({message:'กรุณาระบุชื่อเทมเพลต หัวข้อ และรายละเอียดให้ถูกต้อง'},400);
 if(!['all','roles'].includes(audienceType)||roles.some(role=>!allowedRoles.includes(role))||(audienceType==='roles'&&!roles.length))return json({message:'เทมเพลตเก็บกลุ่มเป้าหมายได้เฉพาะทุกคนหรือระดับสิทธิ์ กรุณาตรวจสอบอีกครั้ง'},400);
 if(audienceType==='roles'&&!roles.length)return json({message:'กรุณาเลือกอย่างน้อยหนึ่งระดับสิทธิ์'},400);
 if(audienceType==='all')roles=[];
 if(!['none','internal','external'].includes(buttonType)||(buttonType!=='none'&&!buttonLabel)||(buttonType==='internal'&&!allowedViews.includes(buttonTarget)))return json({message:'การตั้งค่าปุ่มและเมนูปลายทางไม่ถูกต้อง'},400);
 if(buttonType==='external'){try{const target=new URL(buttonTarget);if(target.protocol!=='https:'||target.username||target.password)throw new Error('invalid')}catch(_){return json({message:'URL ภายนอกของเทมเพลตต้องเป็น HTTPS'},400)}}
 if(buttonType==='none'&&buttonTarget)return json({message:'ไม่ต้องระบุปลายทางเมื่อไม่ใช้ปุ่ม'},400);
 await env.DB.prepare('INSERT INTO system_announcement_templates(id,name,title,body,button_label,button_type,button_target,audience_type,audience_roles,created_by,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,CURRENT_TIMESTAMP) ON CONFLICT(id) DO UPDATE SET name=excluded.name,title=excluded.title,body=excluded.body,button_label=excluded.button_label,button_type=excluded.button_type,button_target=excluded.button_target,audience_type=excluded.audience_type,audience_roles=excluded.audience_roles,updated_at=CURRENT_TIMESTAMP').bind(id,name,title,body,buttonLabel||null,buttonType,buttonTarget||null,audienceType,JSON.stringify(roles),u.id).run();
 return json({ok:true,id});
}
const announcementTemplateDelete=url.pathname.match(/^\/api\/announcement-templates\/([a-f0-9-]{36})$/i);
if(announcementTemplateDelete&&request.method==='DELETE'){
 if(u.role!=='super_admin')return json({message:'ไม่มีสิทธิ์ลบเทมเพลตการแจ้งเตือน'},403);
 const result=await env.DB.prepare('DELETE FROM system_announcement_templates WHERE id=?').bind(announcementTemplateDelete[1]).run();
 return json({ok:true,deleted:Number(result.meta?.changes||0)});
}
if(url.pathname==='/api/announcements'&&request.method==='GET'){
 const isAdmin=u.role==='super_admin';
 const rows=await env.DB.prepare("SELECT a.*,CASE WHEN r.user_id IS NULL THEN 0 ELSE 1 END is_read,(SELECT GROUP_CONCAT(us.display_name,'、') FROM announcement_recipients ar JOIN users us ON us.id=ar.user_id WHERE ar.announcement_id=a.id) recipient_names FROM system_announcements a JOIN users u ON u.id=? LEFT JOIN announcement_reads r ON r.announcement_id=a.id AND r.user_id=? WHERE a.active=1 AND (?=1 OR a.audience_type='all' OR (a.audience_type='roles' AND instr(','||replace(replace(a.audience_roles,'[',''),']','')||',',','||char(34)||u.role||char(34)||',')>0) OR (a.audience_type='users' AND EXISTS(SELECT 1 FROM announcement_recipients ar WHERE ar.announcement_id=a.id AND ar.user_id=?))) ORDER BY a.published_at DESC,a.created_at DESC LIMIT 100").bind(u.id,u.id,isAdmin?1:0,u.id).all();
 return json({items:(rows.results||[]).map(a=>({...a,image_url:a.image_key?'/api/announcements/file/'+a.id+'?kind=image':null,attachment_url:a.attachment_key?'/api/announcements/file/'+a.id+'?kind=attachment':null,audience_label:a.audience_type==='all'?'ผู้ใช้งานทุกคน':a.audience_type==='roles'?(JSON.parse(a.audience_roles||'[]').map(r=>roleLabels[r]||r).join('、')||'ตามกลุ่มสิทธิ์'):(a.recipient_names||'ผู้ใช้ที่เลือก')}))});
}
if(url.pathname==='/api/announcements'&&request.method==='POST'){
 if(u.role!=='super_admin')return json({message:'เฉพาะผู้ดูแลระบบสูงสุดเท่านั้นที่จัดการประกาศได้'},403);
 const form=await request.formData(),title=String(form.get('title')||'').trim(),body=String(form.get('body')||'').trim(),buttonLabel=String(form.get('button_label')||'').trim(),buttonType=String(form.get('button_type')||'none'),buttonTarget=String(form.get('button_target')||'').trim(),image=form.get('image'),attachment=form.get('attachment'),sendEmail=String(form.get('send_email')||'')==='1';
 const audienceType=String(form.get('audience_type')||'all');
 let audienceRoles=[],audienceUserIds=[];
 try{audienceRoles=JSON.parse(String(form.get('audience_roles')||'[]'));audienceUserIds=JSON.parse(String(form.get('audience_user_ids')||'[]'))}catch(_){return json({message:'ข้อมูลกลุ่มเป้าหมายไม่ถูกต้อง'},400)}
 const allowedAudienceRoles=['president','vice_president','treasurer','member'];
 if(!['all','roles','users'].includes(audienceType)||!Array.isArray(audienceRoles)||!Array.isArray(audienceUserIds))return json({message:'กรุณาเลือกกลุ่มเป้าหมายให้ถูกต้อง'},400);
 audienceRoles=[...new Set(audienceRoles.map(String))];audienceUserIds=[...new Set(audienceUserIds.map(String))];
 if(audienceType==='roles'&&(!audienceRoles.length||audienceRoles.some(r=>!allowedAudienceRoles.includes(r))))return json({message:'กรุณาเลือกกลุ่มสิทธิ์ที่ต้องการส่งประกาศ'},400);
 if(audienceType==='users'&&(!audienceUserIds.length||audienceUserIds.length>200))return json({message:'กรุณาเลือกผู้รับประกาศ 1–200 คน'},400);
 if(audienceType!=='roles')audienceRoles=[];if(audienceType!=='users')audienceUserIds=[];
 if(audienceType==='users'){const valid=await env.DB.prepare("SELECT COUNT(*) AS total FROM users WHERE active=1 AND id IN ("+audienceUserIds.map(()=>'?').join(',')+")").bind(...audienceUserIds).first();if(Number(valid?.total)!==audienceUserIds.length)return json({message:'พบผู้ใช้ที่ไม่มีอยู่หรือปิดใช้งาน กรุณาโหลดรายชื่อใหม่'},400)}
 if(!title||!body||title.length>180||body.length>12000)return json({message:'กรุณาระบุหัวข้อและเนื้อหาประกาศให้ถูกต้อง'},400);
 if(!['none','external','internal'].includes(buttonType)||(buttonType!=='none'&&!buttonLabel)||(buttonType==='external'&&(()=>{try{const parsed=new URL(buttonTarget);return parsed.protocol!=='https:'||!parsed.hostname}catch{return true}})())||(buttonType==='internal'&&!['dashboard','finance','contributions','reimbursements','projects','documents','reports','members','settings','audit','announcements'].includes(buttonTarget)))return json({message:'กรุณาระบุชื่อปุ่มและปลายทางให้ถูกต้อง'},400);
 if(buttonType==='none'&&buttonTarget)return json({message:'ไม่ต้องระบุปลายทางเมื่อไม่ใช้ปุ่ม'},400);
 const id=crypto.randomUUID();let imageKey=null,imageType=null,attachmentKey=null,attachmentName=null,attachmentType=null;
 if(image&&typeof image.stream==='function'&&image.size>0){if(image.size>5*1024*1024||!['image/jpeg','image/png','image/webp'].includes(image.type))return json({message:'รูปภาพต้องเป็น JPG, PNG หรือ WebP ไม่เกิน 5 MB'},400);const sig=new Uint8Array(await image.slice(0,12).arrayBuffer()),valid=image.type==='image/png'?sig[0]===137&&sig[1]===80&&sig[2]===78&&sig[3]===71:image.type==='image/jpeg'?sig[0]===255&&sig[1]===216&&sig[2]===255:String.fromCharCode(...sig.slice(0,4))==='RIFF'&&String.fromCharCode(...sig.slice(8,12))==='WEBP';if(!valid)return json({message:'ข้อมูลไฟล์รูปภาพไม่ตรงกับชนิดไฟล์'},400);const ext=image.type==='image/jpeg'?'jpg':image.type==='image/png'?'png':'webp';imageKey='announcements/'+id+'/image.'+ext;imageType=image.type;await env.FILES.put(imageKey,image.stream(),{httpMetadata:{contentType:image.type}})}
 if(attachment&&typeof attachment.stream==='function'&&attachment.size>0){if(attachment.size>10*1024*1024)return json({message:'ไฟล์แนบต้องไม่เกิน 10 MB'},400);const ext=(String(attachment.name||'file').split('.').pop()||'file').toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,8);attachmentKey='announcements/'+id+'/attachment.'+(ext||'file');attachmentName=String(attachment.name||'ไฟล์แนบ').slice(0,180);attachmentType=attachment.type||'application/octet-stream';await env.FILES.put(attachmentKey,attachment.stream(),{httpMetadata:{contentType:attachmentType}})}
 await env.DB.prepare('INSERT INTO system_announcements(id,title,body,button_label,button_type,button_target,image_key,image_type,attachment_key,attachment_name,attachment_type,active,created_by,published_at,audience_type,audience_roles) VALUES(?,?,?,?,?,?,?,?,?,?,?,1,?,CURRENT_TIMESTAMP,?,?)').bind(id,title,body,buttonLabel||null,buttonType,buttonTarget||null,imageKey,imageType,attachmentKey,attachmentName,attachmentType,u.id,audienceType,JSON.stringify(audienceRoles)).run();
 for(const recipientId of audienceUserIds)await env.DB.prepare('INSERT INTO announcement_recipients(announcement_id,user_id) VALUES(?,?)').bind(id,recipientId).run();
 let emailDelivery={sent:0,failed:0,skipped:0,available:true,errors:[]};
  if(sendEmail){
   try{
    let targetIds=audienceUserIds;
    if(audienceType==='all'){const allUsers=await env.DB.prepare('SELECT id FROM users WHERE active=1').all();targetIds=(allUsers.results||[]).map(x=>x.id)}
    else if(audienceType==='roles'){const roleUsers=await env.DB.prepare('SELECT id FROM users WHERE active=1 AND role IN ('+audienceRoles.map(()=>'?').join(',')+')').bind(...audienceRoles).all();targetIds=(roleUsers.results||[]).map(x=>x.id)}
    emailDelivery=await sendEmailToUserIds(env,targetIds,title,body);
   }catch(error){const reason=String(error?.message||error||'Email delivery failed').slice(0,300);emailDelivery={sent:0,failed:1,skipped:0,available:true,errors:[reason]};console.error('Announcement saved but email delivery failed',{id,message:reason})}
  }
  try{await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id,details) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'publish','announcement',id,JSON.stringify({title,button_type:buttonType,audience_type:audienceType,audience_roles:audienceRoles,recipient_count:audienceUserIds.length,email_requested:sendEmail,email_sent:emailDelivery.sent,email_failed:emailDelivery.failed,email_error:emailDelivery.errors?.[0]||null})).run()}
  catch(error){console.error('Announcement publication audit failed',{id,message:error?.message||String(error)})}
  return json({ok:true,id,email_sent:emailDelivery.sent||0,email_failed:emailDelivery.failed||0,email_error:emailDelivery.errors?.[0]||null});
}
const announcementFileMatch=url.pathname.match(/^\/api\/announcements\/file\/([a-f0-9-]+)$/i);
if(announcementFileMatch&&request.method==='GET'){
 const row=await env.DB.prepare('SELECT * FROM system_announcements WHERE id=? AND (active=1 OR ?=1)').bind(announcementFileMatch[1],u.role==='super_admin'?1:0).first();if(!row)return json({message:'ไม่พบไฟล์ประกาศ'},404);
 const kind=url.searchParams.get('kind')==='image'?'image':'attachment',key=kind==='image'?row.image_key:row.attachment_key,type=kind==='image'?row.image_type:row.attachment_type;if(!key)return json({message:'ไม่พบไฟล์แนบ'},404);
 const object=await env.FILES.get(key);if(!object)return json({message:'ไม่พบไฟล์ในคลัง'},404);
 return new Response(object.body,{headers:{'content-type':type||'application/octet-stream','cache-control':'private, no-store','x-content-type-options':'nosniff','content-disposition':kind==='image'?"inline; filename*=UTF-8''announcement-image":"attachment; filename*=UTF-8''"+encodeURIComponent(row.attachment_name||'attachment')}});
}
const announcementReadMatch=url.pathname.match(/^\/api\/announcements\/([a-f0-9-]+)\/read$/i);
if(announcementReadMatch&&request.method==='POST'){await env.DB.prepare('INSERT OR IGNORE INTO announcement_reads(announcement_id,user_id) SELECT id,? FROM system_announcements WHERE id=? AND active=1').bind(u.id,announcementReadMatch[1]).run();return json({ok:true})}
if(url.pathname==='/api/announcements'&&request.method==='DELETE'){
 if(u.role!=='super_admin')return json({message:'ไม่มีสิทธิ์จัดการประกาศ'},403);const v=await request.json();await env.DB.prepare('UPDATE system_announcements SET active=0 WHERE id=?').bind(String(v.id||'')).run();await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id) VALUES(?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'archive','announcement',String(v.id||'')).run();return json({ok:true});
}
if(url.pathname==='/api/me')return json({user:{username:u.username,display_name:u.display_name,student_id:u.student_id||null,role:u.role,is_developer:!!u.is_developer,role_label:u.is_developer?'นักพัฒนา':roleLabels[u.role]||u.role}});
if(url.pathname==='/api/accounts'&&request.method==='GET'){
 const activeYear=Number(await yearSetting(env,'current_financial_year',String(new Date().getFullYear()+543)));
 const safeYear=Number.isInteger(activeYear)&&activeYear>=2400&&activeYear<=2700?activeYear:new Date().getFullYear()+543;
 const end=String(safeYear-543+1)+'-01-01';
 const rows=await env.DB.prepare("SELECT a.id,a.bank_name,a.account_name,a.account_number,a.purpose,a.transfer_role,a.color,a.opening_balance+COALESCE(SUM(CASE WHEN t.type IN ('income','contribution','transfer_in') THEN t.amount WHEN t.type IN ('expense','transfer_out') THEN -t.amount ELSE 0 END),0) balance FROM bank_accounts a LEFT JOIN transactions t ON t.account_id=a.id AND t.transaction_date<? WHERE a.active=1 GROUP BY a.id ORDER BY a.created_at").bind(end).all();
 return json({items:rows.results||[]});
}
if(url.pathname==='/api/accounts'&&request.method==='POST'){
 if(u.role!=='super_admin')return json({message:'ไม่มีสิทธิ์เพิ่มบัญชีธนาคาร'},403);
 const v=await request.json(),bank=String(v.bank_name||'').trim(),name=String(v.account_name||'').trim(),number=String(v.account_number||'').replace(/\s+/g,''),purpose=String(v.purpose||'').trim(),opening=Math.round(Number(v.opening_balance||0)*100);
 if(!bank||!name||!number||!/^[0-9-]{6,30}$/.test(number)||!purpose||!Number.isSafeInteger(opening)||opening<0)return json({message:'กรุณาตรวจสอบข้อมูลบัญชีธนาคาร'},400);
 const id=crypto.randomUUID();
 await env.DB.prepare('INSERT INTO bank_accounts(id,bank_name,account_name,account_number,purpose,opening_balance,transfer_role,color) VALUES(?,?,?,?,?,?,?,?)').bind(id,bank,name,number,purpose,opening,['treasurer','vice_president'].includes(v.transfer_role)?v.transfer_role:'treasurer',/^#[0-9a-fA-F]{6}$/.test(String(v.color||''))?String(v.color):'#3768b1').run();
 await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id,details) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'create','bank_account',id,JSON.stringify({bank_name:bank,account_name:name,account_number:number,purpose,opening_balance:opening})).run();
 return json({ok:true,id});
}
if(url.pathname==='/api/accounts'&&request.method==='PATCH'){
 if(!['super_admin','treasurer'].includes(u.role))return json({message:'ไม่มีสิทธิ์แก้ไขข้อมูลบัญชีธนาคาร'},403);
 const v=await request.json(),id=String(v.id||'');
 if(!id)return json({message:'ไม่พบรหัสบัญชี'},400);
 const old=await env.DB.prepare('SELECT id,bank_name,account_name,account_number,purpose,transfer_role,color,opening_balance FROM bank_accounts WHERE id=? AND active=1').bind(id).first();
 if(!old)return json({message:'ไม่พบบัญชีธนาคาร'},404);
 const bank=String(v.bank_name??old.bank_name).trim(),name=String(v.account_name??old.account_name).trim(),number=String(v.account_number??old.account_number).replace(/\s+/g,''),purpose=String(v.purpose??old.purpose).trim(),transferRole=String(v.transfer_role??old.transfer_role??'treasurer'),color=String(v.color??old.color??'#3768b1');
 if(!bank||!name||!number||!/^[0-9-]{6,30}$/.test(number)||!purpose||!['treasurer','vice_president'].includes(transferRole)||!/^#[0-9a-fA-F]{6}$/.test(color))return json({message:'กรุณาตรวจสอบข้อมูลบัญชีธนาคาร'},400);
 let opening=Number(old.opening_balance);
 if(v.balance!==undefined){
  if(u.role!=='super_admin')return json({message:'เฉพาะผู้ดูแลระบบสูงสุดเท่านั้นที่ปรับยอดคงเหลือได้'},403);
  const target=Math.round(Number(v.balance)*100);
  if(!Number.isSafeInteger(target))return json({message:'ยอดคงเหลือไม่ถูกต้อง'},400);
  const activeYear=Number(await yearSetting(env,'current_financial_year',String(new Date().getFullYear()+543)));
  const safeYear=Number.isInteger(activeYear)&&activeYear>=2400&&activeYear<=2700?activeYear:new Date().getFullYear()+543;
  const end=String(safeYear-543+1)+'-01-01';
  const net=await env.DB.prepare("SELECT COALESCE(SUM(CASE WHEN type IN ('income','contribution','transfer_in') THEN amount WHEN type IN ('expense','transfer_out') THEN -amount ELSE 0 END),0) net FROM transactions WHERE account_id=? AND transaction_date<?").bind(id,end).first();
  opening=target-Number(net?.net||0);
  if(!Number.isSafeInteger(opening))return json({message:'ยอดคงเหลือเกินขอบเขตที่รองรับ'},400);
 }
 await env.DB.prepare('UPDATE bank_accounts SET bank_name=?,account_name=?,account_number=?,purpose=?,transfer_role=?,color=?,opening_balance=? WHERE id=?').bind(bank,name,number,purpose,transferRole,color,opening,id).run();
 await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id,details) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'update','bank_account',id,JSON.stringify({before:old,after:{bank_name:bank,account_name:name,account_number:number,purpose,transfer_role:transferRole,color,opening_balance:opening,balance:v.balance??null}})).run();
 const currentBalance=await env.DB.prepare("SELECT ?+COALESCE(SUM(CASE WHEN type IN ('income','contribution','transfer_in') THEN amount WHEN type IN ('expense','transfer_out') THEN -amount ELSE 0 END),0) balance FROM transactions WHERE account_id=? AND transaction_date<?").bind(opening,id,String(Number(await yearSetting(env,'current_financial_year',String(new Date().getFullYear()+543)))-543+1)+'-01-01').first();
 return json({ok:true});
}
if(url.pathname==='/api/transactions'){if(!['super_admin','treasurer','president'].includes(u.role))return json({message:'ไม่มีสิทธิ์ดูรายการการเงินทั้งหมด'},403);const rows=await env.DB.prepare("SELECT t.*,a.bank_name,COALESCE((SELECT json_group_array(json_object('id',fa.id,'name',fa.file_name)) FROM file_attachments fa WHERE fa.entity_type='transaction' AND fa.entity_id=t.id AND fa.field='proof'),'[]') extra_proofs FROM transactions t JOIN bank_accounts a ON a.id=t.account_id ORDER BY t.transaction_date DESC,t.created_at DESC LIMIT 200").all();return json({items:rows.results||[]})}
if(url.pathname==='/api/summary'){if(['member','vice_president'].includes(u.role))return json({balance:0,income:0,expense:0,contributions:0,monthlyIncome:Array(12).fill(0),monthlyExpense:Array(12).fill(0)});const now=new Date(),activeYear=Number(await yearSetting(env,'current_financial_year',String(now.getFullYear()+543)))-543,month=String(activeYear)+'-'+String(now.getMonth()+1).padStart(2,'0');const r=await env.DB.prepare("SELECT COALESCE(SUM(CASE WHEN type IN ('income','contribution','transfer_in') THEN amount WHEN type IN ('expense','transfer_out') THEN -amount ELSE 0 END),0) net,COALESCE(SUM(CASE WHEN type='income' AND substr(transaction_date,1,7)=? THEN amount ELSE 0 END),0) income,COALESCE(SUM(CASE WHEN type='expense' AND substr(transaction_date,1,7)=? THEN amount ELSE 0 END),0) expense,COALESCE(SUM(CASE WHEN type='contribution' AND substr(transaction_date,1,7)=? THEN amount ELSE 0 END),0) contributions FROM transactions").bind(month,month,month).first();const opening=await env.DB.prepare('SELECT COALESCE(SUM(opening_balance),0) v FROM bank_accounts WHERE active=1').first();const monthly=await env.DB.prepare("SELECT substr(transaction_date,6,2) m,SUM(CASE WHEN type='income' THEN amount ELSE 0 END) i,SUM(CASE WHEN type='expense' THEN amount ELSE 0 END) e FROM transactions WHERE substr(transaction_date,1,4)=? GROUP BY m").bind(String(activeYear)).all();const mi=Array(12).fill(0),me=Array(12).fill(0);for(const x of monthly.results||[]){mi[Number(x.m)-1]=x.i/100;me[Number(x.m)-1]=x.e/100}return json({balance:(r.net||0)+(opening.v||0),income:r.income,expense:r.expense,contributions:r.contributions,monthlyIncome:mi,monthlyExpense:me})}

if(url.pathname==='/api/transactions'&&request.method==='DELETE'){
 if(u.role!=='super_admin')return json({message:'เฉพาะผู้ดูแลระบบสูงสุดเท่านั้นที่ลบรายการการเงินได้'},403);
 const v=await request.json(),id=String(v.id||''),row=await env.DB.prepare('SELECT id,type,account_id,amount,category,description,transaction_date,proof_key FROM transactions WHERE id=?').bind(id).first();
 if(!row)return json({message:'ไม่พบรายการทางการเงิน'},404);
 const txAttachments=await env.DB.prepare("SELECT id,object_key FROM file_attachments WHERE entity_type='transaction' AND entity_id=?").bind(id).all();
 for(const attachment of txAttachments.results||[])try{await env.FILES.delete(attachment.object_key)}catch(_){}
 await env.DB.prepare("DELETE FROM file_attachments WHERE entity_type='transaction' AND entity_id=?").bind(id).run();
 if(row.type==='contribution'&&String(row.description||'').startsWith('เงินสมทบสาขา ')){
  const paymentId=String(row.description).slice('เงินสมทบสาขา '.length),payment=await env.DB.prepare('SELECT id,proof_key FROM contribution_payments WHERE id=?').bind(paymentId).first();
  if(payment?.proof_key&&payment.proof_key!==row.proof_key)try{await env.FILES.delete(payment.proof_key)}catch(_){}
  if(payment)await env.DB.batch([
   env.DB.prepare("DELETE FROM audit_logs WHERE entity='contribution_payment' AND entity_id=?").bind(paymentId),
   env.DB.prepare('DELETE FROM contribution_payments WHERE id=?').bind(paymentId)
  ]);
 }
 const linked=await env.DB.prepare("SELECT entity_id,details FROM audit_logs WHERE entity='reimbursement' AND action='pay'").all();
 const relatedRequests=[];
 for(const item of linked.results||[]){try{const details=JSON.parse(item.details||'{}');if(details.transaction_id===id)relatedRequests.push(item.entity_id)}catch(_){}}
 for(const requestId of relatedRequests){
  const requestRow=await env.DB.prepare('SELECT proof_key,payment_proof_key FROM reimbursement_requests WHERE id=?').bind(requestId).first();
  const reimbursementAttachments=await env.DB.prepare("SELECT object_key FROM file_attachments WHERE entity_type='reimbursement' AND entity_id=?").bind(requestId).all();
  for(const key of [requestRow?.proof_key,requestRow?.payment_proof_key,...(reimbursementAttachments.results||[]).map(x=>x.object_key)].filter(Boolean))try{await env.FILES.delete(key)}catch(_){}
  await env.DB.batch([
   env.DB.prepare("DELETE FROM file_attachments WHERE entity_type='reimbursement' AND entity_id=?").bind(requestId),
   env.DB.prepare('DELETE FROM reimbursement_approvals WHERE request_id=?').bind(requestId),
   env.DB.prepare("DELETE FROM audit_logs WHERE entity='reimbursement' AND entity_id=?").bind(requestId),
   env.DB.prepare('DELETE FROM reimbursement_requests WHERE id=?').bind(requestId)
  ]);
 }
 if(row.proof_key)try{await env.FILES.delete(row.proof_key)}catch(_){}
 await env.DB.prepare('DELETE FROM transactions WHERE id=?').bind(id).run();
 await env.DB.prepare("DELETE FROM audit_logs WHERE entity='transaction' AND entity_id=?").bind(id).run();
 const account=await env.DB.prepare('SELECT bank_name,purpose FROM bank_accounts WHERE id=?').bind(row.account_id).first();
 return json({ok:true,linked_reimbursements_removed:relatedRequests.length});
}
if(url.pathname==='/api/transactions'&&request.method==='POST'){
 if(!['super_admin','treasurer'].includes(u.role))return json({message:'ไม่มีสิทธิ์ดำเนินการ'},403);
 const isForm=(request.headers.get('content-type')||'').includes('multipart/form-data'),form=isForm?await request.formData():null,v=isForm?Object.fromEntries([...form.entries()].filter(([key])=>key!=='proof')):await request.json(),amount=Math.round(Number(v.amount)*100);
 const files=isForm?form.getAll('proof').filter(file=>file&&typeof file.stream==='function'&&file.size>0):[];
 if(!['income','expense'].includes(v.type)||!v.account_id||!v.category||!v.description||!v.transaction_date||!Number.isSafeInteger(amount)||amount<=0)return json({message:'กรุณาตรวจสอบข้อมูลที่กรอก'},400);
 if(files.length>10||files.some(file=>file.size>10*1024*1024||!['image/jpeg','image/png','application/pdf'].includes(file.type))||files.reduce((sum,file)=>sum+file.size,0)>40*1024*1024)return json({message:'แนบหลักฐานได้สูงสุด 10 ไฟล์ ไฟล์ละไม่เกิน 10 MB รวมไม่เกิน 40 MB และต้องเป็น JPG, PNG หรือ PDF'},400);
 const account=await env.DB.prepare('SELECT id FROM bank_accounts WHERE id=? AND active=1').bind(v.account_id).first();if(!account)return json({message:'ไม่พบบัญชีธนาคาร'},400);
 const id=crypto.randomUUID(),uploaded=[],statements=[];let proofKey=null;
 try{
  for(let index=0;index<files.length;index++){
   const file=files[index],ext=file.type==='image/jpeg'?'jpg':file.type==='image/png'?'png':'pdf',key='transactions/'+new Date().getFullYear()+'/'+id+'/'+(index+1)+'.'+ext;
   await env.FILES.put(key,file.stream(),{httpMetadata:{contentType:file.type}});uploaded.push(key);
   if(index===0)proofKey=key;
   else statements.push(env.DB.prepare('INSERT INTO file_attachments(id,entity_type,entity_id,field,object_key,file_name,content_type,size) VALUES(?,?,?,?,?,?,?,?)').bind(crypto.randomUUID(),'transaction',id,'proof',key,String(file.name||'หลักฐาน').slice(0,180),file.type,file.size));
  }
  statements.unshift(env.DB.prepare('INSERT INTO transactions(id,type,account_id,amount,category,description,transaction_date,created_by,proof_key,project_id) VALUES(?,?,?,?,?,?,?,?,?,?)').bind(id,v.type,v.account_id,amount,String(v.category).trim(),String(v.description).trim(),v.transaction_date,u.id,proofKey,v.project_id||null));
  statements.push(env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id,details) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'create','transaction',id,JSON.stringify({type:v.type,amount,account_id:v.account_id,proof_count:files.length})));
  await env.DB.batch(statements);
  const accountInfo=await env.DB.prepare('SELECT bank_name,purpose,opening_balance FROM bank_accounts WHERE id=?').bind(v.account_id).first();
  const activeYear=Number(await yearSetting(env,'current_financial_year',String(new Date().getFullYear()+543))),cutoff=String(activeYear-543+1)+'-01-01';
  const balance=await env.DB.prepare("SELECT ?+COALESCE(SUM(CASE WHEN type IN ('income','contribution','transfer_in') THEN amount WHEN type IN ('expense','transfer_out') THEN -amount ELSE 0 END),0) balance FROM transactions WHERE account_id=? AND transaction_date<?").bind(accountInfo?.opening_balance||0,v.account_id,cutoff).first();
  if(files.length){
   try{
    await discordSendFinanceEvent(env,{
     title:'มีการบันทึกรายการการเงินพร้อมหลักฐาน',
     description:'มีรายการทางการเงินใหม่ถูกบันทึกใน SSFinance พร้อมไฟล์หลักฐาน',
     fields:[
      {label:'ผู้บันทึก',value:String(u.display_name||u.username||'-'),inline:false},
      {label:'ประเภทรายการ',value:v.type==='income'?'รายรับ':'รายจ่าย'},
      {label:'จำนวนเงิน',value:formatBahtAmount(amount)},
      {label:'หมวดหมู่',value:String(v.category)},
      {label:'รายละเอียด',value:String(v.description),inline:false},
      {label:'บัญชี',value:String(accountInfo?.bank_name||'-')+' · '+String(accountInfo?.purpose||'-'),inline:false},
      {label:'วันที่ทำรายการ',value:String(v.transaction_date)},
      {label:'เวลาบันทึก',value:financeBangkokTimestamp()},
      {label:'ยอดคงเหลือตามระบบ',value:formatBahtAmount(balance?.balance||0)}
     ]
    },uploaded);
   }catch(error){console.error('Transaction saved but finance Discord notice failed',{transaction_id:id,message:String(error?.message||error)})}
  }
  return json({ok:true,id,proof_count:files.length});
 }catch(error){for(const key of uploaded)try{await env.FILES.delete(key)}catch(_){}throw error}
}
const transactionProof=url.pathname.match(/^\/api\/transactions\/proof\/([a-f0-9-]+)$/i);
if(transactionProof&&request.method==='GET'){
 if(!['super_admin','treasurer','president'].includes(u.role))return json({message:'ไม่มีสิทธิ์ดูหลักฐานนี้'},403);
 const attachmentId=url.searchParams.get('attachment_id'),row=await env.DB.prepare('SELECT proof_key FROM transactions WHERE id=?').bind(transactionProof[1]).first();if(!row)return json({message:'ไม่พบรายการ'},404);
 let key=row.proof_key,contentType=null,fileName='หลักฐาน';
 if(attachmentId){const attachment=await env.DB.prepare("SELECT object_key,content_type,file_name FROM file_attachments WHERE id=? AND entity_type='transaction' AND entity_id=? AND field='proof'").bind(attachmentId,transactionProof[1]).first();if(!attachment)return json({message:'ไม่พบไฟล์หลักฐาน'},404);key=attachment.object_key;contentType=attachment.content_type;fileName=attachment.file_name}
 if(!key)return json({message:'ไม่พบไฟล์หลักฐาน'},404);
 const obj=await env.FILES.get(key);if(!obj)return json({message:'ไม่พบไฟล์หลักฐาน'},404);
 return new Response(obj.body,{headers:{'content-type':contentType||obj.httpMetadata?.contentType||'application/octet-stream','content-disposition':"inline; filename*=UTF-8''"+encodeURIComponent(fileName),'cache-control':'private, no-store','x-content-type-options':'nosniff'}});
}
if(url.pathname==='/api/members/template.csv'&&request.method==='GET'){
 if(u.role!=='super_admin')return json({message:'ไม่มีสิทธิ์ดาวน์โหลดไฟล์ตัวอย่าง'},403);
 return new Response('\uFEFFstudent_id,display_name,password\r\n',{headers:{'content-type':'text/csv; charset=utf-8','content-disposition':'attachment; filename="ssfinance-members-template.csv"','cache-control':'no-store'}});
}
if(url.pathname==='/api/members/import'&&request.method==='POST'){
  if(u.role!=='super_admin')return json({message:'ไม่มีสิทธิ์นำเข้าสมาชิก'},403);
  const v=await request.json();
  const members=Array.isArray(v.members)?v.members:[];
  if(!members.length||members.length>500)return json({message:'ไฟล์ต้องมีสมาชิก 1 ถึง 500 รายการ'},400);
  let inserted=0,reactivated=0,skipped=0;
  const failures=[];
  const cell=(row,keys)=>{for(const key of keys){if(row[key]!==undefined&&row[key]!==null&&String(row[key])!=='')return row[key];}return '';};
  const normalizeId=value=>{
   let out=String(value??'').trim();
   if(/^\\d+\\.0+$/.test(out))out=out.replace(/\\.0+$/,'');
   if(/^\\d+(?:\\.\\d+)?e[+\\-]?\\d+$/i.test(out)){const n=Number(out);if(Number.isSafeInteger(n))out=String(n);}
   return out;
  };
  for(let i=0;i<members.length;i++){
   const row=members[i]||{};
   const student=normalizeId(cell(row,['student_id','Student_ID','student id','รหัสนิสิต']));
   const name=String(cell(row,['display_name','name','ชื่อ-นามสกุล','ชื่อ–นามสกุล'])??'').trim();
   const pwValue=cell(row,['password','Password','รหัสผ่าน']);
   const pw=pwValue===null||pwValue===undefined?'':String(pwValue);
   if(!student||!name||pw===''){skipped++;failures.push({row:i+2,reason:'กรุณาระบุรหัสนิสิต ชื่อ-นามสกุล และรหัสผ่านให้ครบ'});continue;}
   try{
    const existing=await env.DB.prepare('SELECT id,role,active FROM users WHERE username=? OR student_id=? LIMIT 1').bind(student,student).first();
    const salt=crypto.randomUUID().replaceAll('-','');
    const hash=await passwordHash(pw,salt);
    if(existing){
     if(existing.role!=='member'){skipped++;failures.push({row:i+2,reason:'รหัสนี้ถูกใช้กับบัญชีผู้ดูแล ไม่สามารถนำเข้าทับได้'});continue;}
     if(Number(existing.active)===1){skipped++;failures.push({row:i+2,reason:'มีบัญชีรหัสนิสิตนี้อยู่แล้วและกำลังใช้งาน'});continue;}
     await env.DB.prepare('UPDATE users SET username=?,student_id=?,display_name=?,password_hash=?,active=1 WHERE id=? AND role=? AND active=0').bind(student,student,name,salt+'$'+hash,existing.id,'member').run();
     reactivated++;continue;
    }
    const id=crypto.randomUUID();
    const result=await env.DB.prepare('INSERT INTO users(id,username,student_id,display_name,password_hash,role,active) VALUES(?,?,?,?,?,?,1)').bind(id,student,student,name,salt+'$'+hash,'member').run();
    if((result.meta?.changes||0)>0)inserted++;else{skipped++;failures.push({row:i+2,reason:'ไม่สามารถบันทึกข้อมูลได้ อาจมีรหัสซ้ำ'});}
   }catch(err){skipped++;failures.push({row:i+2,reason:'เกิดข้อผิดพลาดในการบันทึกข้อมูล: '+String(err?.message||'กรุณาตรวจสอบข้อมูล')});}
  }
  await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,details) VALUES(?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'import','users',JSON.stringify({inserted,reactivated,skipped,total:members.length})).run();
  return json({ok:true,inserted,reactivated,skipped,failures});
}
if(url.pathname==='/api/members'&&request.method==='GET'){
 if(!['super_admin','president','vice_president','treasurer'].includes(u.role))return json({message:'ไม่มีสิทธิ์ดูข้อมูลสมาชิก'},403);
 const rows=await env.DB.prepare('SELECT u.id,u.username,u.student_id,u.display_name,u.role,u.active,u.created_at,0 AS is_developer FROM users u WHERE u.active=1 AND NOT EXISTS(SELECT 1 FROM developer_accounts d WHERE d.user_id=u.id) ORDER BY u.role,u.display_name').all();
 return json({items:rows.results||[]});
}if(url.pathname==='/api/members'&&request.method==='DELETE'){
 if(u.role!=='super_admin')return json({message:'เฉพาะผู้ดูแลระบบสูงสุดเท่านั้นที่ลบบัญชีได้'},403);
 const v=await request.json(),id=String(v.id||''),target=await env.DB.prepare('SELECT id,username,display_name,role,active FROM users WHERE id=?').bind(id).first();
 if(!target)return json({message:'ไม่พบบัญชีสมาชิก'},404);
 if(await env.DB.prepare('SELECT user_id FROM developer_accounts WHERE user_id=?').bind(id).first())return json({message:'ไม่สามารถลบบัญชีนักพัฒนาได้จากเมนูสมาชิก'},403);
 if(target.id===u.id)return json({message:'ไม่สามารถลบบัญชีที่กำลังใช้งานอยู่ได้'},400);
 if(target.role!=='member')return json({message:'การลบถาวรจากเมนูนี้รองรับเฉพาะบัญชีสมาชิกทั่วไป'},400);
 const [paymentFiles,reimbursementFiles,documentFiles,documentIds,attachmentFiles]=await Promise.all([
  env.DB.prepare('SELECT proof_key FROM contribution_payments WHERE user_id=? AND proof_key IS NOT NULL').bind(id).all(),
  env.DB.prepare('SELECT proof_key,payment_proof_key FROM reimbursement_requests WHERE requester_id=?').bind(id).all(),
  env.DB.prepare('SELECT object_key FROM documents WHERE uploaded_by=?').bind(id).all(),
  env.DB.prepare('SELECT id FROM documents WHERE uploaded_by=?').bind(id).all(),
  env.DB.prepare("SELECT object_key FROM file_attachments WHERE entity_id=? OR entity_id IN (SELECT id FROM contribution_payments WHERE user_id=?) OR entity_id IN (SELECT id FROM reimbursement_requests WHERE requester_id=?)").bind(id,id,id).all()
 ]);
 const objectKeys=[...(paymentFiles.results||[]).map(x=>x.proof_key),...(reimbursementFiles.results||[]).flatMap(x=>[x.proof_key,x.payment_proof_key]),...(documentFiles.results||[]).map(x=>x.object_key),...(attachmentFiles.results||[]).map(x=>x.object_key)].filter(Boolean);
 const paymentIds=await env.DB.prepare('SELECT id FROM contribution_payments WHERE user_id=?').bind(id).all();
 const reimbursementIds=await env.DB.prepare('SELECT id FROM reimbursement_requests WHERE requester_id=?').bind(id).all();
 const attachmentIds=[id,...(paymentIds.results||[]).map(x=>x.id),...(reimbursementIds.results||[]).map(x=>x.id),...(documentIds.results||[]).map(x=>x.id)];
 if(env.FILES&&objectKeys.length){for(let i=0;i<objectKeys.length;i+=100)await env.FILES.delete(objectKeys.slice(i,i+100));}
 const statements=[
  ...attachmentIds.map(entityId=>env.DB.prepare('DELETE FROM file_attachments WHERE entity_id=?').bind(entityId)),
  env.DB.prepare('DELETE FROM announcement_reads WHERE user_id=?').bind(id),
  env.DB.prepare('DELETE FROM announcement_recipients WHERE user_id=?').bind(id),
  env.DB.prepare('DELETE FROM contribution_payments WHERE user_id=?').bind(id),
  env.DB.prepare('DELETE FROM contribution_period_exclusions WHERE user_id=?').bind(id),
  env.DB.prepare('DELETE FROM contribution_reminder_log WHERE user_id=?').bind(id),
  env.DB.prepare('DELETE FROM reimbursement_approvals WHERE actor_id=? OR request_id IN (SELECT id FROM reimbursement_requests WHERE requester_id=?)').bind(id,id),
  env.DB.prepare('DELETE FROM reimbursement_requests WHERE requester_id=?').bind(id),
  env.DB.prepare('DELETE FROM transactions WHERE created_by=?').bind(id),
  env.DB.prepare('DELETE FROM documents WHERE uploaded_by=?').bind(id),
  env.DB.prepare('DELETE FROM web_push_subscriptions WHERE user_id=?').bind(id),
  env.DB.prepare('DELETE FROM notifications WHERE user_id=?').bind(id),
  env.DB.prepare('DELETE FROM user_notification_preferences WHERE user_id=?').bind(id),
  env.DB.prepare('DELETE FROM user_year_updates WHERE user_id=?').bind(id),
  env.DB.prepare('DELETE FROM developer_user_versions WHERE user_id=?').bind(id),
  env.DB.prepare('DELETE FROM sessions WHERE user_id=?').bind(id),
  env.DB.prepare('DELETE FROM audit_logs WHERE user_id=?').bind(id),
  env.DB.prepare('DELETE FROM users WHERE id=?').bind(id)
 ];
 await env.DB.batch(statements);
 await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id,details) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'delete','user',id,JSON.stringify({username:target.username,display_name:target.display_name,permanently_deleted:true,related_data_removed:true})).run();
 return json({ok:true,deleted:true,permanent:true});
}
if(url.pathname==='/api/members'&&request.method==='POST'){
 if(u.role!=='super_admin')return json({message:'ไม่มีสิทธิ์เพิ่มผู้ใช้งาน'},403);
 const v=await request.json(),name=String(v.display_name||'').trim(),pw=String(v.password||''),role=String(v.role||'member'),student=String(v.student_id||'').trim(),adminUsername=String(v.username||'').trim();
 const allowed=['super_admin','president','vice_president','treasurer','member'];
 const username=role==='member'?student:adminUsername,studentId=role==='member'?student:null;
 if(!name||pw.length<10||!allowed.includes(role)||!username||(role==='member'&&!student)||(role!=='member'&&student))return json({message:'กรุณาตรวจสอบชื่อผู้ใช้ รหัสนิสิต และระดับสิทธิ์'},400);
 const duplicate=await env.DB.prepare('SELECT id FROM users WHERE username=?').bind(username).first();if(duplicate)return json({message:'ชื่อผู้ใช้นี้มีอยู่ในระบบแล้ว'},409);
 const id=crypto.randomUUID(),salt=crypto.randomUUID().replaceAll('-',''),hash=await passwordHash(pw,salt);
 await env.DB.prepare('INSERT INTO users(id,username,student_id,display_name,password_hash,role) VALUES(?,?,?,?,?,?)').bind(id,username,studentId,name,salt+'$'+hash,role).run();
 await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id,details) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'create','user',id,JSON.stringify({username,student_id:studentId,display_name:name,role})).run();
 return json({ok:true,id});
}
if(url.pathname==='/api/members/password'&&request.method==='POST'){
 if(u.role!=='super_admin')return json({message:'เฉพาะผู้ดูแลระบบสูงสุดเท่านั้นที่เปลี่ยนรหัสผ่านสมาชิกได้'},403);
 const v=await request.json(),id=String(v.user_id||''),password=String(v.password||'');
 if(password.length<10||password.length>128)return json({message:'รหัสผ่านต้องมีความยาว 10–128 ตัวอักษร'},400);
 const target=await env.DB.prepare('SELECT id,username,display_name,active FROM users WHERE id=?').bind(id).first();
 if(await env.DB.prepare('SELECT user_id FROM developer_accounts WHERE user_id=?').bind(id).first())return json({message:'ไม่สามารถเปลี่ยนรหัสผ่านนักพัฒนาจากเมนูสมาชิกได้'},403);
 if(!target||!target.active)return json({message:'ไม่พบบัญชีผู้ใช้ที่กำลังใช้งาน'},404);
 const salt=crypto.randomUUID().replaceAll('-',''),hash=await passwordHash(password,salt);
 const passwordHashValue=salt+String.fromCharCode(36)+hash;
 const changedAt=new Intl.DateTimeFormat('th-TH',{dateStyle:'long',timeStyle:'short',hourCycle:'h23',timeZone:'Asia/Bangkok'}).format(new Date())+' น.';
 const notice='บัญชีของคุณมีการเปลี่ยนรหัสผ่าน เมื่อวันที่ '+changedAt+' โดยผู้ดูแลระบบ หากคิดว่านี่คือข้อผิดพลาด กรุณาติดต่อผู้ดูแลระบบ';
 await env.DB.batch([
  env.DB.prepare('UPDATE users SET password_hash=? WHERE id=?').bind(passwordHashValue,id),
  env.DB.prepare('INSERT INTO notifications(id,user_id,title,body) VALUES(?,?,?,?)').bind(crypto.randomUUID(),id,'แจ้งเตือนความปลอดภัย',notice),
  env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id,details) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'password_reset','user',id,JSON.stringify({target_username:target.username,changed_at:changedAt}))
 ]);
 return json({ok:true,notified:true,changed_at:changedAt});
}
if(url.pathname==='/api/members/role'&&request.method==='POST'){
 if(u.role!=='super_admin')return json({message:'ไม่มีสิทธิ์เปลี่ยนระดับสิทธิ์'},403);
 const v=await request.json(),id=String(v.user_id||''),role=String(v.role||''),loginId=String(v.login_id||'').trim(),target=await env.DB.prepare('SELECT id,username,student_id,role FROM users WHERE id=?').bind(id).first();
 const allowed=['super_admin','president','vice_president','treasurer','member'];
 if(!target||!allowed.includes(role)||!loginId)return json({message:'กรุณาตรวจสอบข้อมูลผู้ใช้งาน'},400);
 if(await env.DB.prepare('SELECT user_id FROM developer_accounts WHERE user_id=?').bind(id).first())return json({message:'ไม่สามารถเปลี่ยนสิทธิ์หรือชื่อบัญชีนักพัฒนาได้จากเมนูสมาชิก'},403);
 if(target.id===u.id&&role!=='super_admin')return json({message:'ไม่สามารถลดสิทธิ์บัญชีที่กำลังใช้งานได้'},400);
 if(target.role==='super_admin'&&role!=='super_admin'){const count=await env.DB.prepare("SELECT COUNT(*) n FROM users WHERE role='super_admin' AND active=1").first();if(Number(count?.n||0)<=1)return json({message:'ต้องมีผู้ดูแลระบบสูงสุดอย่างน้อยหนึ่งบัญชี'},400);}
 const username=loginId,studentId=role==='member'?loginId:null,duplicate=await env.DB.prepare('SELECT id FROM users WHERE username=? AND id<>?').bind(username,id).first();
 if(duplicate)return json({message:'ชื่อผู้ใช้นี้มีอยู่ในระบบแล้ว'},409);
 if(target.role===role&&target.username===username&&String(target.student_id||'')===String(studentId||''))return json({ok:true,unchanged:true});
 await env.DB.prepare('UPDATE users SET role=?,username=?,student_id=? WHERE id=?').bind(role,username,studentId,id).run();
 await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id,details) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'update_role','user',id,JSON.stringify({before:{username:target.username,student_id:target.student_id,role:target.role},after:{username,student_id:studentId,role}})).run();
 return json({ok:true});
}
if(url.pathname==='/api/contributions/bank-account'&&request.method==='POST'){
 if(u.role!=='super_admin')return json({message:'เฉพาะผู้ดูแลระบบสูงสุดเท่านั้นที่กำหนดบัญชีรับโอนได้'},403);
 const v=await request.json().catch(()=>({})),accountId=String(v.account_id||'').trim();
 if(!accountId)return json({message:'กรุณาเลือกบัญชีรับโอนเงินสมทบ'},400);
 const account=await env.DB.prepare('SELECT id FROM bank_accounts WHERE id=? AND active=1').bind(accountId).first();
 if(!account)return json({message:'ไม่พบบัญชีธนาคารที่เปิดใช้งาน'},404);
 await env.DB.prepare("INSERT INTO settings(key,value) VALUES('contribution_bank_account_id',?) ON CONFLICT(key) DO UPDATE SET value=excluded.value").bind(accountId).run();
 await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id,details) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'configure','contribution_bank_account',accountId,JSON.stringify({account_id:accountId})).run();
 return json({ok:true});
}
if(url.pathname==='/api/contributions'&&request.method==='GET'){
 const admin=['super_admin','treasurer'].includes(u.role),today=isoBangkokDay();
 const [periodRows,paymentRows,configRows,memberCreatedRow,transferAccount]=await Promise.all([
  env.DB.prepare('SELECT * FROM contribution_periods ORDER BY week_start DESC').all(),
  admin?env.DB.prepare('SELECT cp.*,p.title period_title,p.week_start period_week_start,p.due_at period_due_at,us.display_name member_name,us.username FROM contribution_payments cp JOIN contribution_periods p ON p.id=cp.period_id JOIN users us ON us.id=cp.user_id ORDER BY cp.submitted_at DESC LIMIT 300').all():env.DB.prepare('SELECT cp.*,p.title period_title,p.week_start period_week_start,p.due_at period_due_at,us.display_name member_name,us.username FROM contribution_payments cp JOIN contribution_periods p ON p.id=cp.period_id JOIN users us ON us.id=cp.user_id WHERE cp.user_id=? ORDER BY cp.submitted_at DESC').bind(u.id).all(),
  env.DB.prepare("SELECT key,value FROM settings WHERE key IN ('contribution_amount','contribution_due_day','contribution_due_time','late_fee_per_day','contribution_bank_account_id')").all(),
  env.DB.prepare('SELECT created_at FROM users WHERE id=?').bind(u.id).first(),
  env.DB.prepare("SELECT a.id,a.bank_name,a.account_name,a.account_number,a.purpose FROM bank_accounts a JOIN settings s ON s.value=a.id WHERE s.key='contribution_bank_account_id' AND a.active=1 LIMIT 1").first()
 ]);
 const memberSince=dbUtcToBangkokDate(memberCreatedRow?.created_at),excludedRows=await env.DB.prepare('SELECT period_id FROM contribution_period_exclusions WHERE user_id=?').bind(u.id).all(),excludedPeriods=new Set((excludedRows.results||[]).map(x=>x.period_id));
 const visiblePeriodRows=(periodRows.results||[]).filter(period=>(admin||!memberSince||String(period.week_start)>=memberSince)&&!excludedPeriods.has(period.id));
 const visiblePayments=(paymentRows.results||[]).filter(payment=>(admin||!memberSince||String(payment.period_week_start)>=memberSince)&&!excludedPeriods.has(payment.period_id));
 const periods=[];
 for(const period of visiblePeriodRows){
  const mine=visiblePayments.filter(payment=>payment.period_id===period.id&&payment.user_id===u.id);
  const debt=await ensureContributionSettledAt(env,period,u.id,mine,today);
  periods.push({...period,my_paid:debt.approved,my_pending:debt.pending,pending_review:debt.pendingReview,my_due:debt.principalDue,late_fee:debt.feeDue,my_fee_paid:debt.feePaid,my_total_due:debt.totalDue,late_days:debt.lateDays,settled_at:debt.settledAt});
 }
 let memberBalances=[];
 if(admin){
  const summary=await collectContributionDebts(env,today);
  memberBalances=summary.people.map(person=>({...person,username:person.username||''}));
 }
 return json({periods,payments:visiblePayments,member_balances:memberBalances,transfer_account:transferAccount||null,settings:Object.fromEntries((configRows.results||[]).map(x=>[x.key,x.value]))});
}
if(url.pathname==='/api/contributions'&&request.method==='POST'){
 if(!['super_admin','treasurer'].includes(u.role))return json({message:'ไม่มีสิทธิ์กำหนดรอบเงินสมทบ'},403);
 const v=await request.json(),title=String(v.title||'').trim(),amount=Math.round(Number(v.amount)*100),weekStart=String(v.week_start||''),dueAt=String(v.due_at||''),expectedDue=isoAddDays(weekStart,2);
 if(!title||!/^\d{4}-\d{2}-\d{2}$/.test(weekStart)||!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(dueAt)||!Number.isSafeInteger(amount)||amount<=0)return json({message:'กรุณาตรวจสอบข้อมูลรอบเงินสมทบและยอดเงิน'},400);
 if(new Date(weekStart+'T00:00:00Z').getUTCDay()!==1||dueAt.slice(0,10)!==expectedDue)return json({message:'รอบเงินสมทบต้องเริ่มวันจันทร์และครบกำหนดวันพุธของสัปดาห์เดียวกัน'},400);
 const sameRequest=(period)=>!!period&&period.title===title&&period.due_at===dueAt&&Number(period.amount)===amount&&period.created_by===u.id;
 const duplicate=await env.DB.prepare('SELECT id,title,due_at,amount,created_by FROM contribution_periods WHERE week_start=?').bind(weekStart).first();
 if(duplicate)return sameRequest(duplicate)?json({ok:true,id:duplicate.id,already_created:true}):json({message:'มีรอบเงินสมทบสำหรับสัปดาห์นี้แล้ว'},409);
 const fee=await env.DB.prepare("SELECT value FROM settings WHERE key='late_fee_per_day'").first(),late=Math.round(Number(fee?.value??5)*100),id=crypto.randomUUID();
 try{
  await env.DB.prepare('INSERT INTO contribution_periods(id,title,week_start,due_at,amount,late_fee_per_day,created_by) VALUES(?,?,?,?,?,?,?)').bind(id,title,weekStart,dueAt,amount,late,u.id).run();
 }catch(insertError){
  const raced=await env.DB.prepare('SELECT id,title,due_at,amount,created_by FROM contribution_periods WHERE week_start=?').bind(weekStart).first();
  if(sameRequest(raced))return json({ok:true,id:raced.id,already_created:true});
  throw insertError;
 }
 await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id,details) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'create','contribution_period',id,JSON.stringify({week_start:weekStart,due_at:dueAt,amount,late_fee_per_day:late})).run();

 try{
  await notifyAllChannels(env,ctx,{mode:'text',discordCategory:'finance',title:'เปิดรอบเงินสมทบใหม่',text:'*SSFinance | แจ้งข่าวสารสาขา*\nเปิดรอบเงินสมทบ '+title+' แล้ว\nกำหนดชำระ: '+dueAt+'\nกรุณาเข้าสู่ระบบ SSFinance เพื่อตรวจสอบรายละเอียดของท่าน'},{title:'เปิดรอบเงินสมทบใหม่',body:'เปิดรอบ '+title+' แล้ว กำหนดชำระ '+dueAt+' กรุณาเข้าสู่ระบบเพื่อตรวจสอบรายละเอียด',url:'/?view=contributions',tag:'ssfinance-contribution-'+title});
 }catch(notificationError){
  console.error('Contribution period saved but notification scheduling failed',{periodId:id,message:notificationError?.message||String(notificationError)});
 }
 return json({ok:true,id,already_created:false});
}
if(url.pathname==='/api/contributions/member-debt'&&request.method==='DELETE'){
 if(u.role!=='super_admin')return json({message:'เฉพาะผู้ดูแลระบบสูงสุดเท่านั้นที่ลบยอดค้างสมาชิกได้'},403);
 const v=await request.json().catch(()=>({})),userId=String(v.user_id||'');
 if(!userId)return json({message:'ไม่พบสมาชิกที่ต้องการลบยอดค้าง'},400);
 const member=await env.DB.prepare("SELECT id,display_name,username,created_at FROM users WHERE id=? AND active=1 AND role<>'super_admin'").bind(userId).first();
 if(!member)return json({message:'ไม่พบบัญชีสมาชิกที่ใช้งานอยู่'},404);
 const [periodRows,paymentRows,excludedRows]=await Promise.all([env.DB.prepare('SELECT * FROM contribution_periods ORDER BY week_start').all(),env.DB.prepare('SELECT * FROM contribution_payments WHERE user_id=? ORDER BY submitted_at').bind(userId).all(),env.DB.prepare('SELECT period_id FROM contribution_period_exclusions WHERE user_id=?').bind(userId).all()]);
 const excluded=new Set((excludedRows.results||[]).map(x=>x.period_id)),payments=paymentRows.results||[],memberSince=dbUtcToBangkokDate(member.created_at),affected=[];
 for(const period of periodRows.results||[]){if(excluded.has(period.id)||(memberSince&&String(period.week_start)<memberSince))continue;const list=payments.filter(x=>x.period_id===period.id),debt=contributionDebt(period,list,isoBangkokDay());if(debt.totalDue>0)affected.push(period)}
 if(!affected.length)return json({message:'สมาชิกไม่มีรายการยอดค้างที่ต้องลบ'},409);
 const affectedIds=affected.map(x=>x.id),affectedPayments=payments.filter(x=>affectedIds.includes(x.period_id)),marks=affectedIds.map(()=>'?').join(',');
 const statements=affectedIds.map(periodId=>env.DB.prepare('INSERT OR IGNORE INTO contribution_period_exclusions(period_id,user_id) VALUES(?,?)').bind(periodId,userId));
 statements.push(env.DB.prepare('DELETE FROM contribution_reminder_log WHERE user_id=? AND period_id IN ('+marks+')').bind(userId,...affectedIds));
 await env.DB.batch(statements);
 const removed=await hardDeleteContributionPayments(env,affectedPayments);
 await env.DB.prepare("DELETE FROM notifications WHERE user_id=? AND title IN ('แจ้งเตือนเงินสมทบค้างชำระ','ผลการตรวจสอบเงินสมทบ','หลักฐานเงินสมทบต้องแก้ไข')").bind(userId).run();
 return json({ok:true,periods_removed:affected.length,payments_removed:removed.payments,member:member.display_name||member.username});
}
if(url.pathname==='/api/contributions/period'&&request.method==='DELETE'){
 if(u.role!=='super_admin')return json({message:'เฉพาะผู้ดูแลระบบสูงสุดเท่านั้นที่ลบรอบเงินสมทบได้'},403);
 const v=await request.json().catch(()=>({})),id=String(v.id||''),period=await env.DB.prepare('SELECT id,title,week_start FROM contribution_periods WHERE id=?').bind(id).first();
 if(!period)return json({message:'ไม่พบรอบเงินสมทบ'},404);
 const result=await env.DB.prepare('SELECT * FROM contribution_payments WHERE period_id=?').bind(id).all(),payments=result.results||[],affectedUsers=[...new Set(payments.map(x=>x.user_id).filter(Boolean))];
 const removed=await hardDeleteContributionPayments(env,payments);
 await env.DB.batch([env.DB.prepare('DELETE FROM contribution_reminder_log WHERE period_id=?').bind(id),env.DB.prepare("DELETE FROM audit_logs WHERE entity='contribution_period' AND entity_id=?").bind(id),env.DB.prepare('DELETE FROM contribution_periods WHERE id=?').bind(id)]);
 await env.DB.prepare("DELETE FROM notifications WHERE title='แจ้งเตือนเงินสมทบค้างชำระ' AND body LIKE ?").bind('%(รอบ '+period.title+').%').run();
 if(affectedUsers.length)await env.DB.prepare("DELETE FROM notifications WHERE title IN ('ผลการตรวจสอบเงินสมทบ','หลักฐานเงินสมทบต้องแก้ไข') AND user_id IN ("+affectedUsers.map(()=>'?').join(',')+")").bind(...affectedUsers).run();
 await env.DB.prepare("DELETE FROM notifications WHERE user_id IS NULL AND title='มีรายการเงินสมทบส่งตรวจสอบ' AND NOT EXISTS (SELECT 1 FROM contribution_payments WHERE status='pending')").run();
 return json({ok:true,period_id:id,payments_removed:removed.payments,transactions_removed:removed.transactions});
}
if(url.pathname==='/api/contributions/payment'&&request.method==='DELETE'){
 if(u.role!=='super_admin')return json({message:'เฉพาะผู้ดูแลระบบสูงสุดเท่านั้นที่ลบรายการเงินสมทบได้'},403);
 const v=await request.json().catch(()=>({})),id=String(v.id||''),payment=await env.DB.prepare('SELECT id,period_id,user_id FROM contribution_payments WHERE id=?').bind(id).first();
 if(!payment)return json({message:'ไม่พบรายการเงินสมทบ'},404);
 const related=await env.DB.prepare('SELECT * FROM contribution_payments WHERE period_id=? AND user_id=?').bind(payment.period_id,payment.user_id).all(),paymentRows=related.results||[];
 await env.DB.batch([env.DB.prepare('INSERT OR IGNORE INTO contribution_period_exclusions(period_id,user_id) VALUES(?,?)').bind(payment.period_id,payment.user_id),env.DB.prepare('DELETE FROM contribution_reminder_log WHERE period_id=? AND user_id=?').bind(payment.period_id,payment.user_id)]);
 const removed=await hardDeleteContributionPayments(env,paymentRows);
 await env.DB.prepare("DELETE FROM notifications WHERE user_id=? AND title IN ('แจ้งเตือนเงินสมทบค้างชำระ','ผลการตรวจสอบเงินสมทบ','หลักฐานเงินสมทบต้องแก้ไข')").bind(payment.user_id).run();
 return json({ok:true,payments_removed:removed.payments,transactions_removed:removed.transactions});
}

if(url.pathname==='/api/contributions/pay'&&request.method==='POST'){
 const form=await request.formData(),periodId=String(form.get('period_id')||''),file=form.get('proof'),discordIntentHash=String(form.get('discord_intent_hash')||'').trim();
 if(!periodId||!file||typeof file.stream!=='function'||file.size<=0||file.size>10*1024*1024||!['image/jpeg','image/png','application/pdf'].includes(file.type))return json({message:'กรุณาเลือกรอบเงินสมทบและแนบหลักฐาน JPG, PNG หรือ PDF ไม่เกิน 10 MB'},400);
 let discordIntent=null;
 if(discordIntentHash){
  if(!/^[a-f0-9]{64}$/i.test(discordIntentHash))return json({message:'รหัสคำขอชำระเงินไม่ถูกต้อง'},400);
  discordIntent=await env.DB.prepare("SELECT token_hash,discord_user_id,status,expires_at,user_id FROM discord_payment_intents WHERE token_hash=?").bind(discordIntentHash).first();
  if(!discordIntent||discordIntent.status!=='open'||Number(discordIntent.expires_at)<=Math.floor(Date.now()/1000)||discordIntent.user_id!==u.id)return json({message:'คำขอชำระเงินหมดอายุหรือไม่ตรงกับบัญชี SSFinance กรุณาเริ่มรายการใหม่จาก Discord'},409);
  const linked=await env.DB.prepare('SELECT discord_user_id FROM user_discord_accounts WHERE user_id=?').bind(u.id).first();
  if(!linked||String(linked.discord_user_id)!==String(discordIntent.discord_user_id))return json({message:'บัญชี Discord ที่เชื่อมไว้ไม่ตรงกับบัญชีต้นทาง กรุณาตรวจสอบการเชื่อมต่ออีกครั้ง'},403);
 }
 const period=await env.DB.prepare('SELECT * FROM contribution_periods WHERE id=?').bind(periodId).first();if(!period)return json({message:'ไม่พบรอบเงินสมทบ'},404);
 const excluded=await env.DB.prepare('SELECT 1 FROM contribution_period_exclusions WHERE period_id=? AND user_id=?').bind(periodId,u.id).first();if(excluded)return json({message:'รอบเงินสมทบนี้ถูกลบออกจากยอดที่ต้องชำระแล้ว'},409);
 const configured=await env.DB.prepare("SELECT a.id FROM bank_accounts a JOIN settings s ON s.value=a.id WHERE s.key='contribution_bank_account_id' AND a.active=1").first();if(!configured)return json({message:'ผู้ดูแลระบบยังไม่ได้กำหนดบัญชีรับโอนเงินสมทบ'},409);
 if(u.role==='member'){const member=await env.DB.prepare('SELECT created_at FROM users WHERE id=?').bind(u.id).first(),memberSince=dbUtcToBangkokDate(member?.created_at);if(memberSince&&String(period.week_start)<memberSince)return json({message:'สมาชิกต้องเริ่มชำระเงินสมทบตั้งแต่สัปดาห์ที่สมัครเข้าระบบเป็นต้นไป'},403)}
 const existing=await env.DB.prepare('SELECT id,period_id,user_id,amount,status,submitted_at,reviewed_at,settled_at FROM contribution_payments WHERE period_id=? AND user_id=? ORDER BY submitted_at').bind(periodId,u.id).all();
 const debt=await ensureContributionSettledAt(env,period,u.id,existing.results||[],isoBangkokDay()),amount=Math.max(0,debt.totalDue-debt.pending);
 if(!Number.isSafeInteger(amount)||amount<=0)return json({message:'ไม่มียอดเงินที่ต้องชำระเพิ่มเติมในรอบนี้'},409);
 const id=crypto.randomUUID(),ext=file.type==='image/jpeg'?'jpg':file.type==='image/png'?'png':'pdf',key='contributions/'+new Date().getFullYear()+'/'+id+'.'+ext;
 await env.FILES.put(key,file.stream(),{httpMetadata:{contentType:file.type}});
 try{
  if(discordIntentHash){
   const results=await env.DB.batch([
    env.DB.prepare("INSERT INTO contribution_payments(id,period_id,user_id,amount,proof_key,status,discord_intent_hash) SELECT ?,?,?,?,?,'pending',? WHERE EXISTS(SELECT 1 FROM discord_payment_intents WHERE token_hash=? AND status='open' AND expires_at>?)")
     .bind(id,periodId,u.id,amount,key,discordIntentHash,discordIntentHash,Math.floor(Date.now()/1000)),
    env.DB.prepare("UPDATE discord_payment_intents SET status='submitted',user_id=?,period_id=?,payment_id=?,submitted_at=datetime('now','+7 hours'),updated_at=CURRENT_TIMESTAMP WHERE token_hash=? AND status='open' AND expires_at>? AND user_id=?")
     .bind(u.id,periodId,id,discordIntentHash,Math.floor(Date.now()/1000),u.id)
   ]);
   if((results[0]?.meta?.changes||0)!==1||(results[1]?.meta?.changes||0)!==1)throw new Error('คำขอชำระเงินนี้ถูกใช้ไปแล้วหรือหมดอายุ กรุณาเริ่มรายการใหม่จาก Discord');
  }else{
   await env.DB.prepare('INSERT INTO contribution_payments(id,period_id,user_id,amount,proof_key,status) VALUES(?,?,?,?,?,?)').bind(id,periodId,u.id,amount,key,'pending').run();
  }
 }catch(error){try{await env.FILES.delete(key)}catch(_){}if(/unique|constraint|ใช้ไปแล้ว|หมดอายุ/.test(String(error?.message||'')))return json({message:'คำขอชำระเงินนี้ถูกใช้ไปแล้วหรือหมดอายุ กรุณาเริ่มรายการใหม่จาก Discord'},409);throw error}
 await env.DB.prepare('INSERT INTO notifications(id,user_id,title,body) VALUES(?,?,?,?)').bind(crypto.randomUUID(),null,'มีรายการเงินสมทบส่งตรวจสอบ','มีสมาชิกส่งรายการชำระเงินสมทบ').run();
 await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id,details) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'submit','contribution_payment',id,JSON.stringify({period_id:periodId,amount,fee_due_at_submission:debt.feeDue,source:discordIntentHash?'discord':'web'})).run();
 const submissionMemberName=String(u.display_name||u.username||'สมาชิก'),submissionAt=financeBangkokTimestamp();
 const submissionBody='ระบบได้รับหลักฐานการชำระเงินสมทบของท่านแล้ว\\nรอบ: '+period.title+'\\nยอดที่ส่งตรวจสอบ: '+formatBahtAmount(amount)+'\\nสถานะ: รอเหรัญญิกตรวจสอบ\\nวันเวลา: '+submissionAt;
 await env.DB.prepare('INSERT INTO notifications(id,user_id,title,body) VALUES(?,?,?,?)').bind(crypto.randomUUID(),u.id,'ได้รับหลักฐานเงินสมทบแล้ว',submissionBody).run();
 try{
  await discordSendFinanceEvent(env,{
   title:'มีสมาชิกส่งหลักฐานการชำระเงินสมทบ',
   description:'รายการใหม่ถูกบันทึกใน SSFinance และรอเหรัญญิกตรวจสอบหลักฐาน',
   fields:[
    {label:'ชื่อสมาชิก',value:submissionMemberName,inline:false},
    {label:'จำนวนเงินที่ส่งตรวจสอบ',value:formatBahtAmount(amount)},
    {label:'รายการที่ชำระ',value:'เงินสมทบสาขา'},
    {label:'งวดที่ชำระ',value:String(period.title||'-')},
    {label:'วันที่/เวลาทำรายการ',value:submissionAt,inline:false},
    {label:'กำหนดชำระ',value:formatContributionDueText(period.due_at)},
    {label:'สถานะ',value:'รอเหรัญญิกตรวจสอบ'}
   ]
  },[key]);
 }catch(error){console.error('Contribution proof saved but finance Discord notice failed',{payment_id:id,message:String(error?.message||error)})}
 await sendExternalNotificationsToUsers(env,ctx,[u.id],'ได้รับหลักฐานเงินสมทบแล้ว',submissionBody,'/?view=contributions','ssfinance-contribution-submitted-'+id);
 let discordDelivery=null;
 if(discordIntentHash){
  const delivered=await discordDeliverPaymentIntentResult(env,discordIntentHash,'ท่านส่งรายการชำระเงินสำเร็จ รอการตรวจสอบ');
  discordDelivery=delivered.method;
 }
 return json({ok:true,id,amount,discord_delivery:discordDelivery});
}
const contributionProof=url.pathname.match(/^\/api\/contributions\/proof\/([a-f0-9-]+)$/i);
if(contributionProof&&request.method==='GET'){
 const payment=await env.DB.prepare('SELECT id,user_id,proof_key FROM contribution_payments WHERE id=?').bind(contributionProof[1]).first();if(!payment)return json({message:'ไม่พบหลักฐาน'},404);
 if(payment.user_id!==u.id&&!['super_admin','treasurer'].includes(u.role))return json({message:'ไม่มีสิทธิ์ดูหลักฐานนี้'},403);
 if(!payment.proof_key)return json({message:'ไม่พบไฟล์หลักฐาน'},404);
 const object=await env.FILES.get(payment.proof_key);if(!object)return json({message:'ไม่พบไฟล์หลักฐาน'},404);
 return new Response(object.body,{headers:{'content-type':object.httpMetadata?.contentType||'application/octet-stream','cache-control':'private, no-store','x-content-type-options':'nosniff'}});
}
if(url.pathname==='/api/contributions/remind'&&request.method==='POST'){
 if(!['super_admin','treasurer'].includes(u.role))return json({message:'เฉพาะผู้ดูแลระบบสูงสุดหรือเหรัญญิกเท่านั้นที่ทวงเงินสมทบได้'},403);
 const v=await request.json(),userId=String(v.user_id||'').trim()||null;
 if(!v.all&&!userId)return json({message:'กรุณาเลือกรายบุคคลหรือทวงสมาชิกที่ค้างชำระทั้งหมด'},400);
 if(v.all&&userId)return json({message:'กรุณาเลือกวิธีทวงเงินเพียงแบบเดียว'},400);
 if(userId){const target=await env.DB.prepare('SELECT id FROM users WHERE id=? AND active=1 AND role<>\'super_admin\'').bind(userId).first();if(!target)return json({message:'ไม่พบบัญชีสมาชิกที่ใช้งานอยู่'},404)}
 const result=await sendManualContributionReminder(env,userId,u.id,ctx);
 const runKey='manual:'+crypto.randomUUID();
 const discord= result.people?.length ? await discordSendContributionReminders(env,result.people,runKey,'manual','manual') : {channel_sent:false,dm_sent:0,dm_failed:0};
 await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id,details) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'remind','contribution_member',userId||'all',JSON.stringify({sent:result.sent,scope:userId?'individual':'all',discord})).run();
 return json({ok:true,sent:result.sent,delivery:{...result.delivery,discord}});
}
if(url.pathname==='/api/contributions/review'&&request.method==='POST'){
 if(!['super_admin','treasurer'].includes(u.role))return json({message:'ไม่มีสิทธิ์ตรวจสอบเงินสมทบ'},403);
 const v=await request.json();if(!['approved','rejected'].includes(v.status)||!v.payment_id)return json({message:'ข้อมูลการตรวจสอบไม่ถูกต้อง'},400);
 const p=await env.DB.prepare("SELECT id,user_id,period_id,amount,proof_key FROM contribution_payments WHERE id=? AND status='pending'").bind(v.payment_id).first();if(!p)return json({message:'ไม่พบรายการที่รอตรวจสอบ'},404);
 const reviewed=await env.DB.prepare('UPDATE contribution_payments SET status=?,reviewed_by=?,reviewed_at=datetime(\'now\',\'+7 hours\'),review_note=? WHERE id=? AND status=\'pending\'').bind(v.status,u.id,String(v.note||'').trim(),p.id).run();
 if((reviewed.meta?.changes||0)!==1)return json({message:'รายการนี้ได้รับการตรวจสอบไปแล้ว กรุณาโหลดข้อมูลใหม่'},409);
 const period=await env.DB.prepare('SELECT * FROM contribution_periods WHERE id=?').bind(p.period_id).first();
 const member=await env.DB.prepare('SELECT display_name,username FROM users WHERE id=?').bind(p.user_id).first();
 let debt=null,creditAccount=null,creditBalance=null;
 const fullName=String(member?.display_name||member?.username||'สมาชิก').trim(),reviewedAt=financeBangkokTimestamp();
 let memberBody='';
 if(v.status==='approved'){
  const fullyPaid=Number(debt?.totalDue||0)===0;
  memberBody=fullyPaid
   ?'คุณ '+fullName+' ชำระเงินสมทบครบถ้วนแล้ว\\nรอบ: '+String(period?.title||'-')+'\\nยอดที่ตรวจสอบ: '+formatBahtAmount(p.amount)+'\\nผู้ตรวจสอบ: '+String(u.display_name||u.username)+'\\nวันเวลา: '+reviewedAt
   :'ระบบตรวจสอบหลักฐานแล้ว\\nสมาชิก: '+fullName+'\\nรอบ: '+String(period?.title||'-')+'\\nยอดที่ตรวจสอบ: '+formatBahtAmount(p.amount)+'\\nยอดคงค้าง: '+formatBahtAmount(debt?.totalDue||0)+'\\nค่าปรับที่ยังค้าง: '+formatBahtAmount(debt?.feeDue||0)+'\\nผู้ตรวจสอบ: '+String(u.display_name||u.username)+'\\nวันเวลา: '+reviewedAt;
  try{
   await discordSendFinanceEvent(env,{
    title:fullyPaid?'สมาชิกชำระเงินสมทบครบแล้ว':'อนุมัติหลักฐานการชำระเงินสมทบแล้ว',
    description:memberBody,
    fields:[
     {label:'ชื่อสมาชิก',value:fullName,inline:false},
     {label:'ยอดที่ตรวจสอบ',value:formatBahtAmount(p.amount)},
     {label:'งวดที่ชำระ',value:String(period?.title||'-')},
     {label:'สถานะยอดคงเหลือ',value:fullyPaid?'ชำระครบแล้ว':'ยังมียอดค้าง '+formatBahtAmount(debt?.totalDue||0)},
     {label:'ผู้ตรวจสอบ',value:String(u.display_name||u.username||'เหรัญญิก')},
     {label:'วันที่/เวลา',value:reviewedAt,inline:false}
    ]
   });
  }catch(error){console.error('Contribution approval Discord notice failed',{payment_id:p.id,message:String(error?.message||error)})}
 }else{
  memberBody='รายการชำระเงินสมทบของคุณ '+fullName+' ต้องแก้ไข\\nรอบ: '+String(period?.title||'-')+'\\nยอดที่ส่งตรวจสอบ: '+formatBahtAmount(p.amount)+'\\nผู้ตรวจสอบ: '+String(u.display_name||u.username)+'\\nวันเวลา: '+reviewedAt+'\\nเหตุผล: '+String(v.note||'กรุณาตรวจสอบหลักฐานอีกครั้ง');
  try{
   await discordSendFinanceEvent(env,{
    title:'พบปัญหาหลักฐานการชำระเงินสมทบ',
    description:memberBody,
    fields:[
     {label:'ชื่อสมาชิก',value:fullName,inline:false},
     {label:'งวดที่ชำระ',value:String(period?.title||'-')},
     {label:'ยอดที่ส่งตรวจสอบ',value:formatBahtAmount(p.amount)},
     {label:'ผู้ตรวจสอบ',value:String(u.display_name||u.username||'เหรัญญิก')},
     {label:'เหตุผลที่ต้องแก้ไข',value:String(v.note||'กรุณาตรวจสอบหลักฐานอีกครั้ง'),inline:false},
     {label:'วันที่/เวลา',value:reviewedAt,inline:false}
    ]
   });
  }catch(error){console.error('Contribution rejection Discord notice failed',{payment_id:p.id,message:String(error?.message||error)})}
 }
 try{
  const linked=await env.DB.prepare('SELECT discord_user_id FROM user_discord_accounts WHERE user_id=?').bind(p.user_id).first();
  if(linked?.discord_user_id)await discordSendUserMessage(env,linked.discord_user_id,{content:memberBody+(v.status==='rejected'?'\\nกรุณาเข้าสู่ระบบ SSFinance และแนบหลักฐานใหม่':''),allowed_mentions:{parse:[]}});
 }catch(error){console.error('Discord contribution member status DM failed',{payment_id:p.id,message:String(error?.message||error)})}
 await sendExternalNotificationsToUsers(env,ctx,[p.user_id],v.status==='approved'?'ผลการตรวจสอบเงินสมทบ':'หลักฐานเงินสมทบต้องแก้ไข',memberBody,'/?view=contributions','ssfinance-contribution-review-'+p.id+'-'+v.status);
 return json({ok:true,settled:!!debt?.settled,remaining_due:debt?.totalDue??null});
}
if(url.pathname==='/api/reimbursements'&&request.method==='GET'){
 const admin=['super_admin','president','vice_president','treasurer'].includes(u.role);
 const base="SELECT r.*,req.display_name requester_name,req.role requester_role,tre.display_name treasurer_name,vice.display_name vice_president_name,pres.display_name president_name,a.bank_name source_bank_name,a.purpose source_purpose,a.transfer_role,(SELECT COALESCE(json_group_array(json_object('id',fa.id,'name',fa.file_name)),'[]') FROM file_attachments fa WHERE fa.entity_type='reimbursement' AND fa.entity_id=r.id AND fa.field='request_proof') request_attachments,(SELECT COALESCE(json_group_array(json_object('id',fa.id,'name',fa.file_name)),'[]') FROM file_attachments fa WHERE fa.entity_type='reimbursement' AND fa.entity_id=r.id AND fa.field='payment_proof') payment_attachments FROM reimbursement_requests r JOIN users req ON req.id=r.requester_id LEFT JOIN users tre ON tre.id=r.treasurer_id LEFT JOIN users vice ON vice.id=r.vice_president_id LEFT JOIN users pres ON pres.id=r.president_id LEFT JOIN bank_accounts a ON a.id=r.source_account_id";
 const sql=admin?base+" ORDER BY r.created_at DESC LIMIT 300":base+" WHERE r.requester_id=? ORDER BY r.created_at DESC";
 const rows=admin?await env.DB.prepare(sql).all():await env.DB.prepare(sql).bind(u.id).all();
 return json({items:rows.results||[]});
}
if(url.pathname==='/api/reimbursements'&&request.method==='POST'){
 const form=await request.formData(),purpose=String(form.get('purpose')||'').trim(),recipientName=String(form.get('recipient_name')||'').trim(),amount=Math.round(Number(form.get('amount'))*100),requestedDate=String(form.get('requested_date')||''),sourceAccountId=String(form.get('source_account_id')||''),files=form.getAll('proof').filter(file=>file&&typeof file.stream==='function'&&file.size>0);
 if(!purpose||!recipientName||recipientName.length>180||!requestedDate||!sourceAccountId||!Number.isSafeInteger(amount)||amount<=0||!files.length||files.length>10||files.some(file=>file.size>10*1024*1024||!['image/jpeg','image/png','application/pdf'].includes(file.type))||files.reduce((sum,file)=>sum+file.size,0)>40*1024*1024)return json({message:'กรุณาระบุข้อมูลให้ครบ และแนบเอกสาร 1–10 ไฟล์ ไฟล์ละไม่เกิน 10 MB รวมไม่เกิน 40 MB (JPG, PNG หรือ PDF)'},400);
 const source=await env.DB.prepare('SELECT id,bank_name,purpose,transfer_role FROM bank_accounts WHERE id=? AND active=1').bind(sourceAccountId).first();
 if(!source)return json({message:'ไม่พบแหล่งเงินหรือบัญชีที่เลือก'},404);
 const requiredRoles=['treasurer','vice_president','president'].filter(role=>role!==u.role),firstStage=requiredRoles[0]||'treasurer',initialStatus='pending_'+firstStage,id=crypto.randomUUID(),uploaded=[],statements=[];
 try{
  for(let index=0;index<files.length;index++){
   const file=files[index],ext=file.type==='image/jpeg'?'jpg':file.type==='image/png'?'png':'pdf',key='reimbursements/'+new Date().getFullYear()+'/'+id+'/request-'+(index+1)+'.'+ext;
   await env.FILES.put(key,file.stream(),{httpMetadata:{contentType:file.type}});uploaded.push(key);
   if(index===0)statements.push(env.DB.prepare('INSERT INTO reimbursement_requests(id,requester_id,purpose,amount,requested_date,status,proof_key,source_account_id,recipient_name) VALUES(?,?,?,?,?,?,?,?,?)').bind(id,u.id,purpose,amount,requestedDate,initialStatus,key,sourceAccountId,recipientName));
   else statements.push(env.DB.prepare('INSERT INTO file_attachments(id,entity_type,entity_id,field,object_key,file_name,content_type,size) VALUES(?,?,?,?,?,?,?,?)').bind(crypto.randomUUID(),'reimbursement',id,'request_proof',key,String(file.name||'เอกสารประกอบ').slice(0,180),file.type,file.size));
  }
  statements.push(env.DB.prepare('INSERT INTO notifications(id,user_id,title,body) VALUES(?,?,?,?)').bind(crypto.randomUUID(),null,'มีคำขอเบิกจ่ายใหม่','มีคำขอเบิกจาก '+source.purpose+' ส่งให้กรรมการตรวจสอบตามลำดับ'));
  statements.push(env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id,details) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'create','reimbursement',id,JSON.stringify({purpose,amount,source_account_id:sourceAccountId,source_purpose:source.purpose,transfer_role:source.transfer_role,initial_status:initialStatus,proof_count:files.length})));
  await env.DB.batch(statements);
  const approvalAssignees=await env.DB.prepare('SELECT id,display_name,username FROM users WHERE role=? AND active=1 ORDER BY created_at').bind(firstStage).all();
  const assigneeLabel={treasurer:'เหรัญญิก',vice_president:'รองประธานสาขา',president:'ประธานสาขา'}[firstStage]||firstStage;
  const requesterName=String(u.display_name||u.username||'สมาชิก'),submittedAt=financeBangkokTimestamp();
  const requestBody='มีคำขอเบิกจ่ายใหม่จาก '+requesterName+'\\nวัตถุประสงค์: '+purpose+'\\nจำนวนเงิน: '+formatBahtAmount(amount)+'\\nผู้รับเงิน: '+recipientName+'\\nบัญชีที่ขอเบิก: '+source.bank_name+' ('+source.purpose+')\\nวันยื่นคำขอ: '+requestedDate+'\\nสถานะ: รอ'+assigneeLabel+'ตรวจสอบ\\nผู้รับผิดชอบขั้นตอนแรก: '+((approvalAssignees.results||[])[0]?.display_name||assigneeLabel)+'\\nวันที่/เวลาแจ้ง: '+submittedAt;
  for(const approver of approvalAssignees.results||[]){
   await env.DB.prepare('INSERT INTO notifications(id,user_id,title,body) VALUES(?,?,?,?)').bind(crypto.randomUUID(),approver.id,'มีคำขอเบิกจ่ายรอการตรวจสอบ',requestBody).run();
  }
  try{
   await discordSendFinanceEvent(env,{
    title:'มีการยื่นคำขอเบิกจ่ายเงิน',
    description:'คำขอใหม่ถูกบันทึกและกำลังรอการตรวจสอบตามลำดับการอนุมัติ',
    fields:[
     {label:'ผู้ยื่นคำขอ',value:requesterName,inline:false},
     {label:'จำนวนเงินที่ขอเบิก',value:formatBahtAmount(amount)},
     {label:'วัตถุประสงค์',value:purpose,inline:false},
     {label:'ผู้รับเงิน',value:recipientName},
     {label:'บัญชีที่ต้องการเบิก',value:source.bank_name+' · '+source.purpose,inline:false},
     {label:'สถานะ',value:'รอ'+assigneeLabel+'ตรวจสอบ'},
     {label:'ผู้รับผิดชอบขั้นตอนแรก',value:(approvalAssignees.results||[]).map(x=>x.display_name||x.username).join(', ')||assigneeLabel},
     {label:'วัน/เวลาที่ยื่น',value:submittedAt,inline:false}
    ]
   },uploaded);
  }catch(error){console.error('Reimbursement request saved but finance Discord notice failed',{request_id:id,message:String(error?.message||error)})}
  await sendExternalNotificationsToUsers(env,ctx,(approvalAssignees.results||[]).map(x=>x.id),'มีคำขอเบิกจ่ายรอการตรวจสอบ',requestBody,'/?view=reimbursements','ssfinance-reimbursement-request-'+id);
  return json({ok:true,id,status:initialStatus,proof_count:files.length});
 }catch(error){for(const key of uploaded)try{await env.FILES.delete(key)}catch(_){}throw error}
}
if(url.pathname==='/api/reimbursements/action'&&request.method==='POST'){
 const isForm=(request.headers.get('content-type')||'').includes('multipart/form-data'),form=isForm?await request.formData():null,v=isForm?Object.fromEntries(form.entries()):await request.json(),r=await env.DB.prepare('SELECT * FROM reimbursement_requests WHERE id=?').bind(v.request_id).first();
 if(!r)return json({message:'ไม่พบคำขอเบิกจ่าย'},404);
 const requester=await env.DB.prepare('SELECT id,role,display_name,username FROM users WHERE id=?').bind(r.requester_id).first();
 if(!requester)return json({message:'ไม่พบข้อมูลผู้ขอเบิก'},404);
 const requiredRoles=['treasurer','vice_president','president'].filter(role=>role!==requester.role);
 const fieldMap={treasurer:{id:'treasurer_id',at:'treasurer_at'},vice_president:{id:'vice_president_id',at:'vice_president_at'},president:{id:'president_id',at:'president_at'}};
 const stageRole=String(r.status||'').startsWith('pending_')?String(r.status).slice(8):'';
 let next=r.status,stage=r.status;
 if(v.action==='reject'){
  const allowed=u.role==='super_admin'||(requiredRoles.includes(stageRole)&&u.role===stageRole&&u.id!==r.requester_id);
  if(!allowed)return json({message:'ผู้ขอเบิกไม่สามารถปฏิเสธหรืออนุมัติคำขอของตนเองได้ และต้องดำเนินการตามลำดับผู้อนุมัติ'},403);
  const rejected=await env.DB.prepare("UPDATE reimbursement_requests SET status='rejected',updated_at=CURRENT_TIMESTAMP WHERE id=? AND status=?").bind(r.id,r.status).run();
  if((rejected.meta?.changes||0)!==1)return json({message:'สถานะคำขอเปลี่ยนแปลงแล้ว กรุณาโหลดข้อมูลใหม่'},409);
  next='rejected';
 }else if(v.action==='approve'){
  if(!fieldMap[stageRole]||!requiredRoles.includes(stageRole))return json({message:'คำขอนี้ไม่มีขั้นอนุมัติที่ตรงกับสถานะปัจจุบัน'},409);
  if(u.role!==stageRole)return json({message:'คำขอนี้รอการอนุมัติจาก'+({treasurer:'เหรัญญิก',vice_president:'รองประธานสาขา',president:'ประธานสาขา'}[stageRole])},403);
  if(u.id===r.requester_id)return json({message:'ไม่สามารถอนุมัติคำขอเบิกของตนเองได้'},403);
  const currentIndex=requiredRoles.indexOf(stageRole);
  for(const priorRole of requiredRoles.slice(0,currentIndex)){
   if(!r[fieldMap[priorRole].id])return json({message:'ต้องได้รับการอนุมัติจาก'+({treasurer:'เหรัญญิก',vice_president:'รองประธานสาขา',president:'ประธานสาขา'}[priorRole])+'ก่อน'},409);
  }
  const nextRole=requiredRoles[currentIndex+1]||null;
  next=nextRole?'pending_'+nextRole:'approved_to_pay';
  const fields=fieldMap[stageRole];
  const updated=await env.DB.prepare('UPDATE reimbursement_requests SET status=?, '+fields.id+'=?, '+fields.at+'=CURRENT_TIMESTAMP,updated_at=CURRENT_TIMESTAMP WHERE id=? AND status=? AND '+fields.id+' IS NULL').bind(next,u.id,r.id,r.status).run();
  if((updated.meta?.changes||0)!==1)return json({message:'คำขอนี้ถูกดำเนินการไปแล้ว กรุณาโหลดข้อมูลใหม่'},409);
 }else if(v.action==='pay'){
  const sourceId=r.source_account_id||String(v.account_id||''),account=await env.DB.prepare('SELECT id,bank_name,purpose,transfer_role FROM bank_accounts WHERE id=? AND active=1').bind(sourceId).first();
  if(r.status!=='approved_to_pay'||!account)return json({message:'คำขอต้องผ่านการอนุมัติครบทุกขั้น และต้องมีแหล่งเงินที่ใช้งานได้'},403);
  if(u.role!=='super_admin'&&u.role!==account.transfer_role)return json({message:'การโอนจากแหล่งเงินนี้ดำเนินการได้โดย'+(account.transfer_role==='vice_president'?'รองประธานสาขา':'เหรัญญิก')+'เท่านั้น'},403);
  for(const role of requiredRoles){const approverId=r[fieldMap[role].id];if(!approverId||approverId===r.requester_id)return json({message:'คำขอยังไม่ได้รับการอนุมัติครบถ้วน'},409)}
  const approverIds=requiredRoles.map(role=>r[fieldMap[role].id]);if(new Set(approverIds).size!==approverIds.length)return json({message:'ผู้อนุมัติแต่ละขั้นต้องเป็นคนละบัญชีผู้ใช้'},409);
  const files=isForm?form.getAll('proof').filter(file=>file&&typeof file.stream==='function'&&file.size>0):[];
  if(!files.length||files.length>10||files.some(file=>file.size>10*1024*1024||!['image/jpeg','image/png','application/pdf'].includes(file.type))||files.reduce((sum,file)=>sum+file.size,0)>40*1024*1024)return json({message:'กรุณาแนบหลักฐานการจ่าย 1–10 ไฟล์ ไฟล์ละไม่เกิน 10 MB รวมไม่เกิน 40 MB (JPG, PNG หรือ PDF)'},400);
  const claim=await env.DB.prepare("UPDATE reimbursement_requests SET status='paying',source_account_id=?,updated_at=CURRENT_TIMESTAMP WHERE id=? AND status='approved_to_pay'").bind(account.id,r.id).run();
  if((claim.meta?.changes||0)!==1)return json({message:'รายการนี้กำลังดำเนินการจ่ายหรือจ่ายไปแล้ว'},409);
  const transactionId=crypto.randomUUID(),uploaded=[],attachmentStatements=[];let key=null;
  try{
   for(let index=0;index<files.length;index++){
    const file=files[index],ext=file.type==='image/jpeg'?'jpg':file.type==='image/png'?'png':'pdf',fileKey='reimbursements/'+new Date().getFullYear()+'/'+r.id+'/payment-'+(index+1)+'.'+ext;
    await env.FILES.put(fileKey,file.stream(),{httpMetadata:{contentType:file.type}});uploaded.push(fileKey);
    if(index===0)key=fileKey;
    else{
     const fileId=crypto.randomUUID(),fileName=String(file.name||'หลักฐานการจ่าย').slice(0,180);
     attachmentStatements.push(env.DB.prepare('INSERT INTO file_attachments(id,entity_type,entity_id,field,object_key,file_name,content_type,size) VALUES(?,?,?,?,?,?,?,?)').bind(fileId,'reimbursement',r.id,'payment_proof',fileKey,fileName,file.type,file.size));
     attachmentStatements.push(env.DB.prepare('INSERT INTO file_attachments(id,entity_type,entity_id,field,object_key,file_name,content_type,size) VALUES(?,?,?,?,?,?,?,?)').bind(crypto.randomUUID(),'transaction',transactionId,'proof',fileKey,fileName,file.type,file.size));
    }
   }
   const batch=await env.DB.batch([
    env.DB.prepare('INSERT INTO transactions(id,type,account_id,amount,category,description,transaction_date,created_by,proof_key) VALUES(?,?,?,?,?,?,?,?,?)').bind(transactionId,'expense',account.id,r.amount,'เบิกจ่าย',r.purpose,new Date().toISOString().slice(0,10),u.id,key),
    env.DB.prepare("UPDATE reimbursement_requests SET status='paid',paid_by=?,paid_at=CURRENT_TIMESTAMP,payment_proof_key=?,updated_at=CURRENT_TIMESTAMP WHERE id=? AND status='paying'").bind(u.id,key,r.id),
    ...attachmentStatements,
    env.DB.prepare('INSERT INTO reimbursement_approvals(id,request_id,actor_id,stage,decision,note) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),r.id,u.id,'approved_to_pay','pay','บันทึกการจ่ายเงินจริง'),
    env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id,details) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'pay','reimbursement',r.id,JSON.stringify({transaction_id:transactionId,account_id:account.id,source_purpose:account.purpose,transfer_role:account.transfer_role,amount:r.amount,proof_count:files.length,requester_role:requester.role,approvers:Object.fromEntries(requiredRoles.map(role=>[role,r[fieldMap[role].id]]))})),
    env.DB.prepare('INSERT INTO notifications(id,user_id,title,body) VALUES(?,?,?,?)').bind(crypto.randomUUID(),r.requester_id,'ผลการดำเนินการเบิกจ่าย','คำขอเบิกของท่านได้รับการโอนเงินจาก '+account.purpose+' เรียบร้อยแล้ว')
   ]);
   if((batch[1]?.meta?.changes||0)!==1)throw new Error('Payout status update was not applied');
   const approverSummary=requiredRoles.map(role=>{const label={treasurer:'เหรัญญิก',vice_president:'รองประธานสาขา',president:'ประธานสาขา'}[role];return label+': '+String(r[fieldMap[role].id]||'ไม่ระบุ')}).join(' · ');
   const paidAt=financeBangkokTimestamp(),payerName=String(u.display_name||u.username||'ผู้โอน');
   const paidAccount=await env.DB.prepare('SELECT bank_name,account_name,account_number,purpose FROM bank_accounts WHERE id=?').bind(account.id).first();
   const payoutBody='คำขอเบิกจ่ายดำเนินการจ่ายเงินเรียบร้อยแล้ว\\nผู้ขอเบิก: '+String(requester.display_name||requester.username)+'\\nวัตถุประสงค์: '+r.purpose+'\\nจำนวนเงิน: '+formatBahtAmount(r.amount)+'\\nผู้โอน: '+payerName+'\\nบัญชีที่ใช้จ่าย: '+String(paidAccount?.bank_name||account.bank_name)+' · '+String(paidAccount?.account_name||'-')+' · '+String(paidAccount?.account_number||'-')+'\\nวัน/เวลา: '+paidAt;
   try{
    await discordSendFinanceEvent(env,{
     title:'ดำเนินการจ่ายเงินเบิกเรียบร้อยแล้ว',
     description:payoutBody,
     fields:[
      {label:'ผู้ยื่นคำขอ',value:String(requester.display_name||requester.username),inline:false},
      {label:'วัตถุประสงค์',value:String(r.purpose),inline:false},
      {label:'ผู้รับเงิน',value:String(r.recipient_name||'-')},
      {label:'จำนวนเงินที่จ่าย',value:formatBahtAmount(r.amount)},
      {label:'ผู้โอนเงิน',value:payerName},
      {label:'บัญชีที่ใช้จ่าย',value:String(paidAccount?.bank_name||account.bank_name)+' · '+String(paidAccount?.account_name||'-'),inline:false},
      {label:'เลขบัญชี',value:String(paidAccount?.account_number||'-')},
      {label:'วัน/เวลาโอน',value:paidAt,inline:false},
      {label:'ผู้อนุมัติ',value:approverSummary||'-',inline:false}
     ]
    },uploaded);
   }catch(error){console.error('Reimbursement paid but finance Discord notice failed',{request_id:r.id,message:String(error?.message||error)})}
   await sendExternalNotificationsToUsers(env,ctx,[r.requester_id],'ดำเนินการจ่ายเงินเบิกเรียบร้อยแล้ว',payoutBody,'/?view=reimbursements','ssfinance-reimbursement-paid-'+r.id);
   try{
    const linked=await env.DB.prepare('SELECT discord_user_id FROM user_discord_accounts WHERE user_id=?').bind(r.requester_id).first();
    if(linked?.discord_user_id)await discordSendUserMessage(env,linked.discord_user_id,{content:payoutBody,allowed_mentions:{parse:[]}});
   }catch(error){console.error('Reimbursement payout Discord DM failed',{request_id:r.id,message:String(error?.message||error)})}
   return json({ok:true,status:'paid',proof_count:files.length});
  }catch(error){
   for(const fileKey of uploaded)try{await env.FILES.delete(fileKey)}catch(_){}
   await env.DB.prepare("UPDATE reimbursement_requests SET status='approved_to_pay',updated_at=CURRENT_TIMESTAMP WHERE id=? AND status='paying'").bind(r.id).run();
   throw error;
  }
 }else return json({message:'ไม่รู้จักคำสั่ง'},400);
 await env.DB.prepare('INSERT INTO reimbursement_approvals(id,request_id,actor_id,stage,decision,note) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),r.id,u.id,stage,v.action,String(v.note||'')).run();
 await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id,details) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),u.id,v.action,'reimbursement',r.id,JSON.stringify({from:stage,to:next,requester_id:r.requester_id,requester_role:requester.role,treasurer_id:r.treasurer_id,vice_president_id:r.vice_president_id,president_id:r.president_id})).run();
 await env.DB.prepare('INSERT INTO notifications(id,user_id,title,body) VALUES(?,?,?,?)').bind(crypto.randomUUID(),r.requester_id,'มีการเปลี่ยนสถานะคำขอเบิกจ่าย','คำขอเบิกจ่ายของท่านเปลี่ยนสถานะเป็น '+next+(v.note?' เหตุผล: '+String(v.note):'')).run();
 const transferAccount=r.source_account_id?await env.DB.prepare('SELECT bank_name,purpose,transfer_role FROM bank_accounts WHERE id=?').bind(r.source_account_id).first():null;
 const transferAssignee=transferAccount?await env.DB.prepare('SELECT id,display_name,username FROM users WHERE role=? AND active=1 ORDER BY created_at LIMIT 1').bind(transferAccount.transfer_role).first():null;
 const nextStageRole=String(next||'').startsWith('pending_')?String(next).slice(8):'';
 const nextApprovers=nextStageRole?await env.DB.prepare('SELECT id,display_name,username FROM users WHERE role=? AND active=1 ORDER BY created_at').bind(nextStageRole).all():{results:[]};
 const nextAssigneeNames=(nextApprovers.results||[]).map(x=>x.display_name||x.username).join(', ');
 const approverName=String(u.display_name||u.username||'ผู้ดำเนินการ');
 const actedAt=financeBangkokTimestamp();
 const roleLabel={treasurer:'เหรัญญิก',vice_president:'รองประธานสาขา',president:'ประธานสาขา'};
 const nextText=nextStageRole?'รอ'+(roleLabel[nextStageRole]||nextStageRole)+'ตรวจสอบ'+(nextAssigneeNames?' ('+nextAssigneeNames+')':''):(next==='approved_to_pay'?'อนุมัติครบแล้ว รอจ่ายเงิน'+(transferAssignee?' โดย '+String(transferAssignee.display_name||transferAssignee.username):''):'ปฏิเสธคำขอ');
 const actionText=v.action==='approve'?'อนุมัติคำขอ':'ไม่อนุมัติคำขอ';
 const statusBody=actionText+'เบิกจ่าย\\nผู้ยื่นคำขอ: '+String(requester.display_name||requester.username)+'\\nวัตถุประสงค์: '+String(r.purpose)+'\\nจำนวนเงิน: '+formatBahtAmount(r.amount)+'\\nผู้ดำเนินการ: '+approverName+' ('+(roleLabel[stageRole]||stageRole)+')\\nผล: '+nextText+(v.action==='reject'?'\\nเหตุผล: '+String(v.note||'ไม่ระบุ'):'')+'\\nวันที่/เวลา: '+actedAt;
 try{
  await discordSendFinanceEvent(env,{
   title:v.action==='reject'?'คำขอเบิกจ่ายไม่ผ่านการอนุมัติ':'มีการเปลี่ยนสถานะการอนุมัติคำขอเบิกจ่าย',
   description:statusBody,
   fields:[
    {label:'ผู้ยื่นคำขอ',value:String(requester.display_name||requester.username),inline:false},
    {label:'วัตถุประสงค์',value:String(r.purpose),inline:false},
    {label:'ผู้รับเงิน',value:String(r.recipient_name||'-')},
    {label:'จำนวนเงิน',value:formatBahtAmount(r.amount)},
    {label:'ผู้พิจารณา',value:approverName+' · '+(roleLabel[stageRole]||stageRole)},
    {label:'ผลการพิจารณา',value:nextText,inline:false},
    ...(v.action==='reject'?[{label:'เหตุผลที่ไม่อนุมัติ',value:String(v.note||'ไม่ระบุ'),inline:false}]:[]),
    {label:'วัน/เวลา',value:actedAt,inline:false}
   ]
  });
 }catch(error){console.error('Reimbursement status saved but finance Discord notice failed',{request_id:r.id,message:String(error?.message||error)})}
 await sendExternalNotificationsToUsers(env,ctx,[r.requester_id],v.action==='reject'?'คำขอเบิกจ่ายไม่ผ่านการอนุมัติ':'สถานะคำขอเบิกจ่ายเปลี่ยนแปลง',statusBody,'/?view=reimbursements','ssfinance-reimbursement-status-'+r.id+'-'+String(next));
 if(nextStageRole&&nextApprovers.results?.length){
  const approverIds=nextApprovers.results.map(x=>x.id);
  const assigneeBody='มีคำขอเบิกจ่ายรอการตรวจสอบในขั้นของคุณ\\nผู้ยื่น: '+String(requester.display_name||requester.username)+'\\nวัตถุประสงค์: '+String(r.purpose)+'\\nจำนวนเงิน: '+formatBahtAmount(r.amount)+'\\nโปรดเข้าสู่ระบบ SSFinance เพื่อตรวจสอบคำขอ';
  for(const approver of nextApprovers.results)await env.DB.prepare('INSERT INTO notifications(id,user_id,title,body) VALUES(?,?,?,?)').bind(crypto.randomUUID(),approver.id,'มีคำขอเบิกจ่ายรอการตรวจสอบ',assigneeBody).run();
  await sendExternalNotificationsToUsers(env,ctx,approverIds,'มีคำขอเบิกจ่ายรอการตรวจสอบ',assigneeBody,'/?view=reimbursements','ssfinance-reimbursement-assignee-'+r.id+'-'+nextStageRole);
 }
 try{
  const linked=await env.DB.prepare('SELECT discord_user_id FROM user_discord_accounts WHERE user_id=?').bind(r.requester_id).first();
  if(linked?.discord_user_id)await discordSendUserMessage(env,linked.discord_user_id,{content:statusBody,allowed_mentions:{parse:[]}});
 }catch(error){console.error('Reimbursement status Discord DM failed',{request_id:r.id,message:String(error?.message||error)})}
 return json({ok:true,status:next});
}
if(url.pathname==='/api/reimbursements'&&request.method==='DELETE'){
 if(u.role!=='super_admin')return json({message:'เฉพาะผู้ดูแลระบบสูงสุดเท่านั้นที่ลบคำขอเบิกจ่ายได้'},403);
 const v=await request.json(),id=String(v.id||''),r=await env.DB.prepare('SELECT * FROM reimbursement_requests WHERE id=?').bind(id).first();
 if(!r)return json({message:'ไม่พบคำขอเบิกจ่าย'},404);
 const requesterInfo=await env.DB.prepare('SELECT display_name,username FROM users WHERE id=?').bind(r.requester_id).first();
 const sourceInfo=r.source_account_id?await env.DB.prepare('SELECT bank_name,purpose FROM bank_accounts WHERE id=?').bind(r.source_account_id).first():null;
 const audit=await env.DB.prepare("SELECT details FROM audit_logs WHERE entity='reimbursement' AND entity_id=? AND action='pay'").bind(id).all();
 let transactionIds=[];for(const row of audit.results||[])try{const details=JSON.parse(row.details||'{}');if(details.transaction_id)transactionIds.push(details.transaction_id)}catch(_){}
 const reimbursementAttachments=await env.DB.prepare("SELECT object_key FROM file_attachments WHERE entity_type='reimbursement' AND entity_id=?").bind(id).all();
 const files=[r.proof_key,r.payment_proof_key,...(reimbursementAttachments.results||[]).map(x=>x.object_key)];
 for(const key of files.filter(Boolean))try{await env.FILES.delete(key)}catch(_){}
 for(const transactionId of transactionIds){
  const tx=await env.DB.prepare('SELECT proof_key FROM transactions WHERE id=?').bind(transactionId).first();
  const txFiles=await env.DB.prepare("SELECT object_key FROM file_attachments WHERE entity_type='transaction' AND entity_id=?").bind(transactionId).all();
  for(const key of [tx?.proof_key,...(txFiles.results||[]).map(x=>x.object_key)].filter(Boolean))if(!files.includes(key))try{await env.FILES.delete(key)}catch(_){}
  await env.DB.batch([
   env.DB.prepare("DELETE FROM file_attachments WHERE entity_type='transaction' AND entity_id=?").bind(transactionId),
   env.DB.prepare('DELETE FROM transactions WHERE id=?').bind(transactionId)
  ]);
 }
 await env.DB.batch([
  env.DB.prepare("DELETE FROM file_attachments WHERE entity_type='reimbursement' AND entity_id=?").bind(id),
  env.DB.prepare('DELETE FROM reimbursement_approvals WHERE request_id=?').bind(id),
  env.DB.prepare("DELETE FROM audit_logs WHERE entity='reimbursement' AND entity_id=?").bind(id),
  env.DB.prepare('DELETE FROM reimbursement_requests WHERE id=?').bind(id)
 ]);
 return json({ok:true});
}
const reimbursementProof=url.pathname.match(/^\/api\/reimbursements\/proof\/([a-f0-9-]+)$/i);
if(reimbursementProof&&request.method==='GET'){
 const r=await env.DB.prepare('SELECT id,requester_id,proof_key,payment_proof_key FROM reimbursement_requests WHERE id=?').bind(reimbursementProof[1]).first();if(!r)return json({message:'ไม่พบเอกสาร'},404);
 if(r.requester_id!==u.id&&!['super_admin','treasurer','president'].includes(u.role))return json({message:'ไม่มีสิทธิ์ดูเอกสารนี้'},403);
 const kind=url.searchParams.get('kind')==='payment'?'payment_proof':'request_proof',attachmentId=url.searchParams.get('attachment_id');
 let key=kind==='payment'?r.payment_proof_key:r.proof_key,contentType=null,fileName='เอกสารประกอบ';
 if(attachmentId){const attachment=await env.DB.prepare('SELECT object_key,content_type,file_name FROM file_attachments WHERE id=? AND entity_type=? AND entity_id=? AND field=?').bind(attachmentId,'reimbursement',r.id,kind).first();if(!attachment)return json({message:'ไม่พบไฟล์เอกสาร'},404);key=attachment.object_key;contentType=attachment.content_type;fileName=attachment.file_name}
 if(!key)return json({message:'ไม่พบไฟล์เอกสาร'},404);
 const object=await env.FILES.get(key);if(!object)return json({message:'ไม่พบไฟล์เอกสาร'},404);
 return new Response(object.body,{headers:{'content-type':contentType||object.httpMetadata?.contentType||'application/octet-stream','content-disposition':"inline; filename*=UTF-8''"+encodeURIComponent(fileName),'cache-control':'private, no-store','x-content-type-options':'nosniff'}});
}
if(url.pathname==='/api/projects'&&request.method==='GET'){
 const rows=await env.DB.prepare('SELECT p.*,u.display_name owner_name,COALESCE(SUM(CASE WHEN t.type="expense" THEN t.amount ELSE 0 END),0) spent_amount FROM projects p LEFT JOIN users u ON u.id=p.owner_id LEFT JOIN transactions t ON t.project_id=p.id GROUP BY p.id ORDER BY p.created_at DESC').all();
 return json({items:rows.results||[]});
}
if(url.pathname==='/api/projects'&&request.method==='POST'){
 if(!['super_admin','president','vice_president','treasurer'].includes(u.role))return json({message:'ไม่มีสิทธิ์สร้างโครงการ'},403);
 const v=await request.json(),budget=Math.round(Number(v.budget_amount)*100);if(!v.name||!Number.isSafeInteger(budget)||budget<0)return json({message:'กรุณาตรวจสอบข้อมูลงบประมาณ'},400);
 const id=crypto.randomUUID();await env.DB.prepare('INSERT INTO projects(id,name,description,budget_amount,owner_id,start_date,end_date) VALUES(?,?,?,?,?,?,?)').bind(id,String(v.name).trim(),String(v.description||''),budget,u.id,v.start_date||null,v.end_date||null).run();
 await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id) VALUES(?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'create','project',id).run();
 try{await notifyAllChannels(env,ctx,{mode:'text',discordCategory:'system',title:'มีโครงการและกิจกรรมใหม่',text:'*SSFinance | แจ้งข่าวสารสาขา*\nเพิ่มโครงการ/กิจกรรมใหม่: '+String(v.name).trim()+'\nรายละเอียด: '+(String(v.description||'').trim()||'ติดตามรายละเอียดเพิ่มเติมในระบบ SSFinance')+'\nกรุณาเข้าสู่ระบบเพื่อดูข้อมูลโครงการและกิจกรรม'},{title:'มีโครงการและกิจกรรมใหม่: '+String(v.name).trim(),body:String(v.description||'').trim()||'มีโครงการหรือกิจกรรมใหม่ในระบบ SSFinance กรุณาเข้าสู่ระบบเพื่อดูรายละเอียด',url:'/?view=projects',tag:'ssfinance-project-'+crypto.randomUUID()})}catch(error){console.error('Project saved but notification scheduling failed',{id,message:error?.message||String(error)})}
 return json({ok:true,id});
}
if(url.pathname==='/api/documents'&&request.method==='GET'){
 if(!['super_admin','president','vice_president','treasurer'].includes(u.role))return json({message:'ไม่มีสิทธิ์เข้าถึงเอกสารส่วนกลาง'},403);
 const category=url.searchParams.get('category')||'',q=url.searchParams.get('q')||'',rows=await env.DB.prepare("SELECT d.*,u.display_name uploaded_by_name FROM documents d JOIN users u ON u.id=d.uploaded_by WHERE (?='' OR d.category=?) AND (?='' OR d.title LIKE ? OR d.category LIKE ?) ORDER BY d.created_at DESC LIMIT 500").bind(category,category,q,'%'+q+'%','%'+q+'%').all();return json({items:rows.results||[]});
}
if(url.pathname==='/api/documents'&&request.method==='POST'){
 if(!['super_admin','president','vice_president','treasurer'].includes(u.role))return json({message:'ไม่มีสิทธิ์อัปโหลดเอกสารส่วนกลาง'},403);
 const form=await request.formData(),files=form.getAll('file').filter(file=>file&&typeof file.stream==='function'&&file.size>0),title=String(form.get('title')||'').trim(),category=String(form.get('category')||'อื่น ๆ');
 const allowedCategories=['เอกสารการเงิน','เอกสารโครงการและกิจกรรม','เอกสารการประชุม','สลิปรายรับ','สลิปรายจ่าย','ใบเสร็จ','รายงาน','อื่น ๆ'];
 if(!title||!allowedCategories.includes(category)||!files.length||files.length>10||files.some(file=>file.size>10*1024*1024)||files.reduce((sum,file)=>sum+file.size,0)>40*1024*1024)return json({message:'กรุณาระบุชื่อเอกสาร หมวดหมู่ และเลือกไฟล์ 1–10 ไฟล์ (ไฟล์ละไม่เกิน 10 MB รวมไม่เกิน 40 MB)'},400);
 const uploaded=[],statements=[];
 try{
  for(const file of files){
   const id=crypto.randomUUID(),originalName=String(file.name||'เอกสาร').slice(0,180),displayTitle=files.length===1?title:title+' — '+originalName,ext=(originalName.split('.').pop()||'bin').toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,8)||'bin',key='documents/'+new Date().getFullYear()+'/'+id+'.'+ext,contentType=file.type||'application/octet-stream';
   await env.FILES.put(key,file.stream(),{httpMetadata:{contentType}});
   uploaded.push(key);
   statements.push(env.DB.prepare('INSERT INTO documents(id,title,category,object_key,content_type,size,uploaded_by) VALUES(?,?,?,?,?,?,?)').bind(id,displayTitle,category,key,contentType,file.size,u.id));
   statements.push(env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id,details) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'upload','document',id,JSON.stringify({title:displayTitle,file_name:originalName,size:file.size})));
  }
  await env.DB.batch(statements);
  return json({ok:true,uploaded:files.length});
 }catch(error){
  for(const key of uploaded)try{await env.FILES.delete(key)}catch(_){}
  throw error;
 }
}
const docMatch=url.pathname.match(/^\/api\/documents\/([a-f0-9-]+)$/i);
if(docMatch&&request.method==='GET'){
 if(!['super_admin','president','vice_president','treasurer'].includes(u.role))return json({message:'ไม่มีสิทธิ์เข้าถึงเอกสารส่วนกลาง'},403);
 const doc=await env.DB.prepare('SELECT * FROM documents WHERE id=?').bind(docMatch[1]).first();if(!doc)return json({message:'ไม่พบเอกสาร'},404);
 const obj=await env.FILES.get(doc.object_key);if(!obj)return json({message:'ไม่พบไฟล์เอกสาร'},404);
 return new Response(obj.body,{headers:{'content-type':doc.content_type||'application/octet-stream','content-length':String(doc.size),'content-disposition':"inline; filename*=UTF-8''"+encodeURIComponent(doc.title),'cache-control':'private, no-store','x-content-type-options':'nosniff'}});
}
if(url.pathname==='/api/reports/detail'&&request.method==='GET'){
 if(!['super_admin','treasurer','president'].includes(u.role))return json({message:'ไม่มีสิทธิ์ส่งออกรายงาน'},403);
 const year=Number(url.searchParams.get('year')||new Date().getFullYear());
 if(!Number.isInteger(year)||year<2000||year>2100)return json({message:'ปีรายงานไม่ถูกต้อง'},400);
 const month=Number(url.searchParams.get('month')||0);if(!Number.isInteger(month)||month<0||month>12)return json({message:'เดือนรายงานไม่ถูกต้อง'},400);const start=month?String(year)+'-'+String(month).padStart(2,'0')+'-01':String(year)+'-01-01',end=month?new Date(Date.UTC(year,month,1)).toISOString().slice(0,10):String(year+1)+'-01-01';
 const [transactions,contributions,reimbursements,accounts]=await Promise.all([
  env.DB.prepare("SELECT t.id,t.transaction_date,t.type,t.category,t.description,t.amount,t.created_at,a.bank_name,a.account_name,u.display_name created_by_name FROM transactions t JOIN bank_accounts a ON a.id=t.account_id LEFT JOIN users u ON u.id=t.created_by WHERE t.transaction_date>=? AND t.transaction_date<? ORDER BY t.transaction_date,t.created_at,t.id LIMIT 5000").bind(start,end).all(),
  env.DB.prepare("SELECT cp.id,cp.amount,cp.status,cp.submitted_at,cp.reviewed_at,cp.review_note,p.title period_title,p.week_start,p.due_at,m.display_name member_name,m.student_id,rv.display_name reviewer_name FROM contribution_payments cp JOIN contribution_periods p ON p.id=cp.period_id JOIN users m ON m.id=cp.user_id LEFT JOIN users rv ON rv.id=cp.reviewed_by WHERE cp.submitted_at>=? AND cp.submitted_at<? ORDER BY cp.submitted_at,cp.id LIMIT 5000").bind(start,end).all(),
  env.DB.prepare("SELECT r.id,r.purpose,r.amount,r.requested_date,r.status,r.created_at,r.paid_at,req.display_name requester_name,tre.display_name treasurer_name,pres.display_name president_name,payer.display_name paid_by_name FROM reimbursement_requests r JOIN users req ON req.id=r.requester_id LEFT JOIN users tre ON tre.id=r.treasurer_id LEFT JOIN users pres ON pres.id=r.president_id LEFT JOIN users payer ON payer.id=r.paid_by WHERE r.requested_date>=? AND r.requested_date<? ORDER BY r.requested_date,r.created_at,r.id LIMIT 3000").bind(start,end).all(),
  env.DB.prepare("SELECT a.id,a.bank_name,a.account_name,a.account_number,a.purpose,a.opening_balance+COALESCE(SUM(CASE WHEN t.type IN ('income','contribution','transfer_in') THEN t.amount WHEN t.type IN ('expense','transfer_out') THEN -t.amount ELSE 0 END),0) balance FROM bank_accounts a LEFT JOIN transactions t ON t.account_id=a.id WHERE a.active=1 GROUP BY a.id ORDER BY a.created_at").all()
 ]);
 const totals=await env.DB.prepare("SELECT COALESCE(SUM(CASE WHEN type='income' THEN amount ELSE 0 END),0) income,COALESCE(SUM(CASE WHEN type='expense' THEN amount ELSE 0 END),0) expense,COALESCE(SUM(CASE WHEN type='contribution' THEN amount ELSE 0 END),0) contributions,COUNT(*) transaction_count FROM transactions WHERE transaction_date>=? AND transaction_date<?").bind(start,end).first();
 const contributionTotals=await env.DB.prepare("SELECT COALESCE(SUM(CASE WHEN status='approved' THEN amount ELSE 0 END),0) approved,COALESCE(SUM(CASE WHEN status='pending' THEN amount ELSE 0 END),0) pending,COALESCE(SUM(CASE WHEN status='rejected' THEN amount ELSE 0 END),0) rejected,COUNT(*) payment_count FROM contribution_payments WHERE submitted_at>=? AND submitted_at<?").bind(start,end).first();
 const reimbursementTotals=await env.DB.prepare("SELECT COALESCE(SUM(CASE WHEN status='paid' THEN amount ELSE 0 END),0) paid,COALESCE(SUM(CASE WHEN status NOT IN ('paid','rejected') THEN amount ELSE 0 END),0) pending,COUNT(*) request_count FROM reimbursement_requests WHERE requested_date>=? AND requested_date<?").bind(start,end).first();
 return json({year,totals:totals||{},contribution_totals:contributionTotals||{},reimbursement_totals:reimbursementTotals||{},transactions:transactions.results||[],contributions:contributions.results||[],reimbursements:reimbursements.results||[],accounts:accounts.results||[]});
}
if(url.pathname==='/api/reports'&&request.method==='GET'){if(!['super_admin','treasurer','president'].includes(u.role))return json({message:'ไม่มีสิทธิ์ดูรายงาน'},403);
 const year=Number(url.searchParams.get('year')||new Date().getFullYear());if(!Number.isInteger(year)||year<2000||year>2100)return json({message:'ปีรายงานไม่ถูกต้อง'},400);
 const month=Number(url.searchParams.get('month')||0);if(!Number.isInteger(month)||month<0||month>12)return json({message:'เดือนรายงานไม่ถูกต้อง'},400);const start=month?String(year)+'-'+String(month).padStart(2,'0')+'-01':String(year)+'-01-01',end=month?new Date(Date.UTC(year,month,1)).toISOString().slice(0,10):String(year+1)+'-01-01';
 const opening=await env.DB.prepare("SELECT COALESCE((SELECT SUM(opening_balance) FROM bank_accounts WHERE active=1),0)+COALESCE((SELECT SUM(CASE WHEN type IN ('income','contribution','transfer_in') THEN amount WHEN type IN ('expense','transfer_out') THEN -amount ELSE 0 END) FROM transactions WHERE transaction_date<?),0) value").bind(start).first();
 const grouped=await env.DB.prepare("SELECT substr(transaction_date,6,2) month,COALESCE(SUM(CASE WHEN type='income' THEN amount ELSE 0 END),0) income,COALESCE(SUM(CASE WHEN type='expense' THEN amount ELSE 0 END),0) expense,COALESCE(SUM(CASE WHEN type='contribution' THEN amount ELSE 0 END),0) contributions FROM transactions WHERE transaction_date>=? AND transaction_date<? GROUP BY substr(transaction_date,6,2)").bind(start,end).all();
 const byMonth=new Map((grouped.results||[]).map(x=>[Number(x.month),x]));let balance=opening.value||0;const items=[];
 for(const m of (month?[month]:Array.from({length:12},(_,i)=>i+1))){const x=byMonth.get(m)||{income:0,expense:0,contributions:0};const open=balance;balance+=x.income-x.expense+x.contributions;items.push({month:String(m).padStart(2,'0'),opening_balance:open,income:x.income,expense:x.expense,contributions:x.contributions,closing_balance:balance})}
 return json({year:year,items:items});
}
if(url.pathname==='/api/reports.csv'&&request.method==='GET'){if(!['super_admin','treasurer','president'].includes(u.role))return json({message:'ไม่มีสิทธิ์ส่งออกรายงาน'},403);
 const year=Number(url.searchParams.get('year')||new Date().getFullYear());if(!Number.isInteger(year)||year<2000||year>2100)return json({message:'ปีรายงานไม่ถูกต้อง'},400);
 const month=Number(url.searchParams.get('month')||0);if(!Number.isInteger(month)||month<0||month>12)return json({message:'เดือนรายงานไม่ถูกต้อง'},400);const start=month?String(year)+'-'+String(month).padStart(2,'0')+'-01':String(year)+'-01-01',end=month?new Date(Date.UTC(year,month,1)).toISOString().slice(0,10):String(year+1)+'-01-01';
 const opening=await env.DB.prepare("SELECT COALESCE((SELECT SUM(opening_balance) FROM bank_accounts WHERE active=1),0)+COALESCE((SELECT SUM(CASE WHEN type IN ('income','contribution','transfer_in') THEN amount WHEN type IN ('expense','transfer_out') THEN -amount ELSE 0 END) FROM transactions WHERE transaction_date<?),0) value").bind(start).first();
 const grouped=await env.DB.prepare("SELECT substr(transaction_date,6,2) month,COALESCE(SUM(CASE WHEN type='income' THEN amount ELSE 0 END),0) income,COALESCE(SUM(CASE WHEN type='expense' THEN amount ELSE 0 END),0) expense,COALESCE(SUM(CASE WHEN type='contribution' THEN amount ELSE 0 END),0) contributions FROM transactions WHERE transaction_date>=? AND transaction_date<? GROUP BY substr(transaction_date,6,2)").bind(start,end).all();
 const byMonth=new Map((grouped.results||[]).map(x=>[Number(x.month),x]));let balance=opening.value||0;const lines=['เดือน,ยอดต้นเดือน,รายรับ,รายจ่าย,เงินสมทบ,ยอดปลายเดือน'];
 for(const m of (month?[month]:Array.from({length:12},(_,i)=>i+1))){const x=byMonth.get(m)||{income:0,expense:0,contributions:0};const op=balance;balance+=x.income-x.expense+x.contributions;lines.push([m,op/100,x.income/100,x.expense/100,x.contributions/100,balance/100].join(','))}
 return new Response('\\uFEFF'+lines.join('\\r\\n'),{headers:{'content-type':'text/csv; charset=utf-8','content-disposition':'attachment; filename="ssfinance-report-'+year+'.csv"','cache-control':'no-store'}});
}
if(url.pathname==='/api/settings'&&request.method==='GET'){if(u.role!=='super_admin')return json({message:'ไม่มีสิทธิ์ดูการตั้งค่าระบบ'},403);
 const rows=await env.DB.prepare("SELECT key,value FROM settings WHERE key NOT IN ('web_push_vapid_keys')").all(),settings=Object.fromEntries((rows.results||[]).map(x=>[x.key,x.value])),defaults=legalPageDefaults();
 if(!settings.legal_terms_html)settings.legal_terms_html=defaults.terms;
 if(!settings.legal_privacy_html)settings.legal_privacy_html=defaults.privacy;
 if(!settings.legal_support_html)settings.legal_support_html=defaults.support;
 return json({settings});
}
if(url.pathname==='/api/settings/legal-pages'&&request.method==='POST'){
 if(u.role!=='super_admin')return json({message:'เฉพาะผู้ดูแลระบบสูงสุดเท่านั้นที่แก้ไขหน้า Terms of Service, Privacy Policy และ Support ได้'},403);
 let value;try{value=await request.json()}catch(_){return json({message:'ข้อมูลหน้าเว็บไซต์ไม่ถูกต้อง'},400)}
 const fields=[['terms_html','legal_terms_html','Terms of Service'],['privacy_html','legal_privacy_html','Privacy Policy'],['support_html','legal_support_html','Support']],prepared=[],saved=[];
 for(const [input,key,label] of fields){
  if(typeof value[input]!=='string'||value[input].length>150000)return json({message:'เนื้อหา '+label+' ต้องเป็น HTML และมีความยาวไม่เกิน 150,000 ตัวอักษร'},400);
  const html=sanitizeLegalHtml(value[input]);
  if(!html.replace(/<[^>]*>/g,'').trim())return json({message:'กรุณาระบุเนื้อหา '+label+' ก่อนบันทึก'},400);
  prepared.push({key,html});
 }
 for(const item of prepared){
  await env.DB.prepare('INSERT INTO settings(key,value) VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value').bind(item.key,item.html).run();
  saved.push({key:item.key,length:item.html.length});
 }
 await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,details) VALUES(?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'update','legal_pages',JSON.stringify(saved)).run();
 return json({ok:true,saved,message:'บันทึกหน้า Terms of Service, Privacy Policy และ Support เรียบร้อยแล้ว'});
}
if(url.pathname==='/api/settings/logo'&&request.method==='POST'){
 if(u.role!=='super_admin')return json({message:'ไม่มีสิทธิ์เปลี่ยนโลโก้'},403);
 const form=await request.formData(),file=form.get('logo');
 if(!file||typeof file.stream!=='function'||file.size<12||file.size>5*1024*1024||!['image/png','image/jpeg','image/webp'].includes(file.type))return json({message:'กรุณาเลือกไฟล์ PNG, JPG หรือ WebP ขนาดไม่เกิน 5 MB'},400);
 const bytes=new Uint8Array(await file.slice(0,12).arrayBuffer());
 const isPng=bytes[0]===137&&bytes[1]===80&&bytes[2]===78&&bytes[3]===71&&bytes[4]===13&&bytes[5]===10&&bytes[6]===26&&bytes[7]===10;
 const isJpeg=bytes[0]===255&&bytes[1]===216&&bytes[2]===255;
 const isWebp=String.fromCharCode(...bytes.slice(0,4))==='RIFF'&&String.fromCharCode(...bytes.slice(8,12))==='WEBP';
 if((file.type==='image/png'&&!isPng)||(file.type==='image/jpeg'&&!isJpeg)||(file.type==='image/webp'&&!isWebp))return json({message:'ชนิดไฟล์ไม่ตรงกับข้อมูลภาพ กรุณาเลือกไฟล์ใหม่'},400);
 const key='branding/logo';
 const imageBytes=await file.arrayBuffer();
 await env.FILES.put(key,imageBytes,{httpMetadata:{contentType:file.type,cacheControl:'no-cache'}});
 await env.DB.prepare("INSERT INTO settings(key,value) VALUES('logo_object_key',?) ON CONFLICT(key) DO UPDATE SET value=excluded.value").bind(key).run();
 await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,details) VALUES(?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'update','branding',JSON.stringify({object_key:key,content_type:file.type,size:file.size})).run();
 return json({ok:true});
}
if(url.pathname==='/api/branding/font'&&request.method==='GET'){
 const setting=await env.DB.prepare("SELECT value FROM settings WHERE key='font_object_key'").first();
 if(!setting?.value)return new Response('ยังไม่ได้อัปโหลดฟอนต์ TH Sarabun PSK',{status:404,headers:{'cache-control':'no-store','content-type':'text/plain; charset=utf-8'}});
 const object=await env.FILES.get(setting.value);
 if(!object)return new Response('ไม่พบไฟล์ฟอนต์',{status:404,headers:{'cache-control':'no-store','content-type':'text/plain; charset=utf-8'}});
 return new Response(object.body,{headers:{'content-type':'font/ttf','cache-control':'private, no-store','x-content-type-options':'nosniff','content-disposition':'inline; filename="THSarabunPSK.ttf"'}});
}
if(url.pathname==='/api/settings/font'&&request.method==='POST'){
 if(u.role!=='super_admin')return json({message:'ไม่มีสิทธิ์อัปโหลดฟอนต์'},403);
 const form=await request.formData(),file=form.get('font');
 if(!file||typeof file.stream!=='function'||file.size<10000||file.size>10*1024*1024||!String(file.name||'').toLowerCase().endsWith('.ttf'))return json({message:'กรุณาเลือกไฟล์ฟอนต์ TH Sarabun PSK นามสกุล .ttf ขนาด 10 KB ถึง 10 MB'},400);
 const bytes=new Uint8Array(await file.slice(0,4).arrayBuffer()),signature=(bytes[0]===0&&bytes[1]===1&&bytes[2]===0&&bytes[3]===0)||String.fromCharCode(...bytes)==='true';
 if(!signature)return json({message:'ไฟล์ที่เลือกไม่ใช่ฟอนต์ TrueType (.ttf) ที่ถูกต้อง'},400);
 const key='branding/th-sarabun-psk.ttf';
 await env.FILES.put(key,await file.arrayBuffer(),{httpMetadata:{contentType:'font/ttf',cacheControl:'no-cache'}});
 await env.DB.prepare("INSERT INTO settings(key,value) VALUES('font_object_key',?) ON CONFLICT(key) DO UPDATE SET value=excluded.value").bind(key).run();
 await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,details) VALUES(?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'update','branding',JSON.stringify({font:'TH Sarabun PSK',object_key:key,size:file.size})).run();
 return json({ok:true,font:'TH Sarabun PSK'});
}
if(url.pathname==='/api/settings/logo-scale'&&request.method==='POST'){
 if(u.role!=='super_admin')return json({message:'ไม่มีสิทธิ์แก้ไขขนาดโลโก้'},403);
 const v=await request.json(),scope=String(v.scope||''),size=Number(v.scale);
 const valid=scope==='login'?Number.isInteger(size)&&size>=60&&size<=220:scope==='sidebar'?Number.isInteger(size)&&size>=80&&size<=220:false;
 if(!valid)return json({message:'ขนาดโลโก้ไม่ถูกต้อง'},400);
 const key=scope==='login'?'login_logo_scale':'logo_scale';
 await env.DB.prepare('INSERT INTO settings(key,value) VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value').bind(key,String(size)).run();
 await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,details) VALUES(?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'update','branding',JSON.stringify({scope,scale:size})).run();
 return json({ok:true,scope,scale:size});
}
if(url.pathname==='/api/settings'&&request.method==='POST'){
 if(u.role!=='super_admin')return json({message:'ไม่มีสิทธิ์แก้ไขการตั้งค่าระบบ'},403);
 const v=await request.json(),amount=Number(v.contribution_amount),fee=Number(v.late_fee_per_day),day=Number(v.contribution_due_day),logoScale=v.logo_scale===undefined?null:Number(v.logo_scale);
 if(!Number.isFinite(amount)||amount<0||!Number.isFinite(fee)||fee!==5||day!==3||!/^([01]\d|2[0-3]):[0-5]\d$/.test(String(v.contribution_due_time||''))||(logoScale!==null&&(!Number.isInteger(logoScale)||logoScale<80||logoScale>220)))return json({message:'กรุณาตรวจสอบค่าการตั้งค่า'},400);
 const pairs=[['contribution_amount',String(amount)],['late_fee_per_day','5'],['contribution_due_day',String(day)],['contribution_due_time',String(v.contribution_due_time)]];if(logoScale!==null)pairs.push(['logo_scale',String(logoScale)]);
 for(const pair of pairs)await env.DB.prepare('INSERT INTO settings(key,value) VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value').bind(pair[0],pair[1]).run();
 await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,details) VALUES(?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'update','settings',JSON.stringify(pairs)).run();return json({ok:true});
}
if(url.pathname==='/api/notifications/security'&&request.method==='GET'){
 const rows=await env.DB.prepare("SELECT id,title,body,created_at FROM notifications WHERE user_id=? AND title='แจ้งเตือนความปลอดภัย' AND read_at IS NULL ORDER BY created_at ASC LIMIT 20").bind(u.id).all();
 return json({items:rows.results||[]});
}
if(url.pathname==='/api/notifications/security/read'&&request.method==='POST'){
 const v=await request.json(),id=String(v.id||'');
 const result=await env.DB.prepare("UPDATE notifications SET read_at=CURRENT_TIMESTAMP WHERE id=? AND user_id=? AND title='แจ้งเตือนความปลอดภัย' AND read_at IS NULL").bind(id,u.id).run();
 if((result.meta?.changes||0)!==1)return json({message:'ไม่พบการแจ้งเตือนที่ยังไม่ได้รับทราบ'},404);
 return json({ok:true});
}
if(url.pathname==='/api/notifications'&&request.method==='GET'){
 const rows=await env.DB.prepare('SELECT * FROM notifications WHERE user_id IS NULL OR user_id=? ORDER BY created_at DESC LIMIT 100').bind(u.id).all();return json({items:rows.results||[]});
}
if(url.pathname==='/api/audit'&&request.method==='DELETE'){
 if(u.role!=='super_admin')return json({message:'เฉพาะผู้ดูแลระบบสูงสุดเท่านั้นที่ลบประวัติได้'},403);
 const v=await request.json(),id=String(v.id||'');if(!id)return json({message:'กรุณาระบุประวัติที่ต้องการลบ'},400);
 const result=await env.DB.prepare('DELETE FROM audit_logs WHERE id=?').bind(id).run();
 if((result.meta?.changes||0)!==1)return json({message:'ไม่พบประวัติที่ต้องการลบ'},404);
 return json({ok:true});
}
if(url.pathname==='/api/audit'&&request.method==='GET'){
 if(u.role!=='super_admin')return json({message:'ไม่มีสิทธิ์ดูประวัติระบบ'},403);
 const rows=await env.DB.prepare("SELECT a.*,u.username,u.display_name FROM audit_logs a LEFT JOIN users u ON u.id=a.user_id WHERE NOT EXISTS (SELECT 1 FROM developer_accounts da WHERE da.user_id=a.user_id) AND COALESCE(a.entity,'') NOT IN ('developer_release','system_maintenance','maintenance_image') ORDER BY a.created_at DESC LIMIT 300").all();return json({items:rows.results||[]});
}

return json({message:'ไม่พบรายการที่ร้องขอ'},404)}
const accept=request.headers.get('Accept')||'';
if(accept.includes('text/html')||url.pathname==='/'){
 const sessionUser=await userFor(request,env),m=await maintenanceConfig(env);
 if(maintenanceIsActive(m)&&!sessionUser?.is_developer)return new Response(maintenancePage(html,m),{headers:{'content-type':'text/html; charset=utf-8','cache-control':'no-store, no-cache, must-revalidate','x-content-type-options':'nosniff','x-robots-tag':'noindex, nofollow'}});
 // Persistent automatic rollout: all accounts and sessions receive the current Worker HTML until the developer explicitly disables automatic rollout.
 let automaticWorkerRollout=false;
 try{const rollout=await env.DB.prepare("SELECT enabled FROM worker_rollout_override WHERE id='all_accounts_once'").first();automaticWorkerRollout=Number(rollout?.enabled)===1}catch(_){}
 if(automaticWorkerRollout||(sessionUser?.is_developer&&sessionUser.username==='Ponlabatssk5428'))return new Response(withReleasePrompt(withLoginCompatibility(html)),{headers:{'content-type':'text/html; charset=utf-8','cache-control':'no-store, no-cache, must-revalidate','x-content-type-options':'nosniff','x-robots-tag':'noindex, nofollow'}});
 if(sessionUser){const assignedHtml=await userReleaseHtml(env,sessionUser);return new Response(withReleasePrompt(withLoginCompatibility(assignedHtml)),{headers:{'content-type':'text/html; charset=utf-8','cache-control':'no-store, no-cache, must-revalidate','x-content-type-options':'nosniff','x-robots-tag':'noindex, nofollow'}})}
 return new Response(withReleasePrompt(withLoginCompatibility(html)),{headers:{'content-type':'text/html; charset=utf-8','cache-control':'no-store, no-cache, must-revalidate','x-content-type-options':'nosniff','x-robots-tag':'noindex, nofollow'}});
}
return new Response('Not found',{status:404})}catch(e){const errorId=crypto.randomUUID();console.error('SSFinance runtime error',{error_id:errorId,path:new URL(request.url).pathname,name:e?.name,message:e?.message,stack:e?.stack});return json({message:'เกิดข้อผิดพลาด ไม่สามารถทำรายการได้',error_id:errorId,code:'INTERNAL_ERROR'},500)}}};