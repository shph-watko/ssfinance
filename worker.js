const COOKIE = "ssfinance_session";
const html = `<!doctype html>
<html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>ระบบสาขาสังคม | SSFinance</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Sarabun:wght@300;400;500;600;700&display=swap" rel="stylesheet"><link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css">
<script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script><script src="https://cdn.jsdelivr.net/npm/chart.js"></script><script src="https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js"></script>
<style>
:root{--wine:#760d35;--wine2:#97194a;--rose:#f7e9ed;--paper:#fcf8f8;--ink:#282126;--muted:#82777c;--line:#eadfe3;--shadow:0 8px 24px #4b18300d}*{box-sizing:border-box}body{margin:0;background:var(--paper);color:var(--ink);font-family:'TH Sarabun PSK','Sarabun',sans-serif;font-size:17px}button,input{font:inherit}.hidden{display:none!important}
.login{min-height:100vh;display:grid;grid-template-columns:1fr 1fr;align-items:center;padding:6vw 9vw;gap:5vw;position:relative;overflow:hidden;background:radial-gradient(ellipse at 0 0,#790d37 0 10%,transparent 10.2%),radial-gradient(ellipse at 100% 100%,#790d37 0 9%,transparent 9.2%),linear-gradient(135deg,#fffafb,#f8eef1)}.login:before{content:"";position:absolute;inset:auto auto -210px -150px;width:520px;height:370px;border:1px solid #d6a9b8;border-radius:48% 52% 0 0;transform:rotate(28deg);box-shadow:0 -22px 0 -20px #d6a9b8,0 -48px 0 -46px #d6a9b8}.brand{text-align:center;z-index:1}.brandmark{width:150px;height:150px;border:4px double var(--wine);border-radius:50%;display:grid;place-items:center;margin:0 auto 18px;color:var(--wine);font-size:70px}.brand h1{font-size:42px;line-height:1.1;color:var(--wine);margin:0 0 8px}.brand p{font-size:21px;margin:0;color:#51464b}.features{display:flex;justify-content:center;gap:22px;margin-top:42px}.feature{width:125px;color:#44373d}.feature i{display:grid;place-items:center;width:58px;height:58px;border-radius:18px;background:#f6e1e7;color:var(--wine);font-size:26px;margin:0 auto 8px}.login-card{z-index:1;background:#ffffffdc;border:1px solid #fff;border-radius:28px;padding:42px 46px;box-shadow:0 22px 60px #54152b18;max-width:540px;width:100%;justify-self:center}.login-card h2{text-align:center;color:var(--wine);font-size:34px;margin:0}.login-card .sub{text-align:center;color:var(--muted);margin:4px 0 28px}.field{height:56px;border:1px solid #d9cfd3;border-radius:15px;background:white;display:flex;align-items:center;padding:0 16px;gap:13px;margin:14px 0;color:#5e5358}.field input{border:0;outline:0;flex:1;min-width:0;background:transparent;color:var(--ink)}.remember{display:flex;gap:10px;align-items:center;margin:18px 0}.primary{border:0;border-radius:28px;background:var(--wine);color:white;font-weight:700;padding:13px 22px;width:100%;cursor:pointer;box-shadow:0 5px 14px #760d3528}.primary:disabled{opacity:.6}.shell{min-height:100vh}.sidebar{position:fixed;inset:0 auto 0 0;width:252px;background:linear-gradient(180deg,#650b2c,#84133d 75%,#a43d60);color:white;padding:24px 15px;display:flex;flex-direction:column;z-index:5}.side-brand{text-align:center;padding:0 0 25px}.side-brand .brandmark{width:74px;height:74px;border-color:#fff;color:#fff;font-size:34px;margin-bottom:8px}.side-brand h2{font-size:25px;margin:0}.side-brand p{font-size:14px;margin:0;opacity:.8}.nav{display:grid;gap:6px}.nav button{border:0;background:transparent;color:#fff;text-align:left;padding:11px 14px;border-radius:14px;cursor:pointer;font-size:17px}.nav button.active,.nav button:hover{background:#ffffff29}.nav i{width:27px}.main{margin-left:252px;padding:24px 26px 34px}.topbar{display:flex;justify-content:space-between;align-items:center;gap:15px;margin-bottom:22px}.topbar h1{font-size:30px;margin:0}.muted{color:var(--muted)}.profile{display:flex;align-items:center;gap:12px}.avatar{width:42px;height:42px;border-radius:50%;background:var(--wine);color:white;display:grid;place-items:center}.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:16px}.card{background:#fff;border:1px solid var(--line);border-radius:20px;padding:18px 20px;box-shadow:var(--shadow);min-width:0}.stat{display:flex;align-items:center;gap:14px}.stat:first-child{background:var(--wine);color:white}.stat-icon{width:52px;height:52px;border-radius:50%;display:grid;place-items:center;background:#f6e5eb;color:var(--wine);font-size:23px;flex-shrink:0}.stat small{display:block;color:inherit;opacity:.8}.stat strong{font-size:28px}.grid-main{display:grid;grid-template-columns:1fr 1.55fr;gap:14px;margin-bottom:14px}.card h3{font-size:21px;margin:0 0 14px}.bank{display:flex;align-items:center;justify-content:space-between;padding:12px;border:1px solid var(--line);border-radius:14px;margin-top:10px}.bank b{font-size:20px}.bank small{display:block;color:var(--muted)}.grid-lower{display:grid;grid-template-columns:1fr 1.55fr;gap:14px;margin-bottom:14px}.status-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}.status{border-radius:14px;padding:14px;background:#f9edf1}.status:nth-child(2){background:#fbf1e8}.status:nth-child(3){background:#edf4fa}.status:nth-child(4){background:#f2effa}.status strong{font-size:26px;display:block;margin-top:8px}.bottom{display:grid;grid-template-columns:1.25fr .85fr;gap:14px}.table-wrap{overflow:auto}table{border-collapse:collapse;width:100%;min-width:520px}th,td{text-align:left;padding:10px 12px;border-bottom:1px solid var(--line)}th{background:#f7edf0;color:#5d3443}.empty{text-align:center;color:var(--muted);padding:26px}.hamb{display:none;border:0;background:var(--wine);color:white;border-radius:10px;padding:9px 12px}.toast{font-size:14px}
@media(max-width:1100px){.sidebar{width:220px}.main{margin-left:220px;padding:20px}.stats{grid-template-columns:repeat(2,1fr)}.grid-main,.grid-lower{grid-template-columns:1fr}.bottom{grid-template-columns:1fr}}
@media(max-width:720px){.login{grid-template-columns:1fr;padding:34px 18px;gap:24px}.brandmark{width:90px;height:90px;font-size:42px}.brand h1{font-size:30px}.brand p{font-size:17px}.features{margin-top:20px;gap:5px}.feature{width:31%;font-size:14px}.feature i{width:45px;height:45px;font-size:20px}.login-card{padding:28px 22px;border-radius:22px}.login-card h2{font-size:29px}.sidebar{transform:translateX(-100%);transition:.2s;width:270px}.sidebar.open{transform:translateX(0)}.main{margin-left:0;padding:16px 13px}.hamb{display:block}.topbar{align-items:flex-start}.topbar h1{font-size:24px}.profile .who{display:none}.stats{grid-template-columns:1fr 1fr;gap:9px}.card{padding:14px}.stat{gap:8px}.stat-icon{width:40px;height:40px}.stat strong{font-size:22px}.status-grid{grid-template-columns:1fr 1fr}.grid-main,.grid-lower,.bottom{gap:10px}.topbar .date{display:none}}
</style></head><body><div id="app"><section class="login"><div class="brand"><div class="brandmark"><i class="fa-solid fa-book-open"></i></div><h1>ระบบสาขาสังคม</h1><p>ระบบบริหารจัดการการเงิน สาขาสังคมศึกษา</p><div class="features"><div class="feature"><i class="fa-solid fa-coins"></i>จัดการการเงิน<br>ในสาขา</div><div class="feature"><i class="fa-regular fa-file-lines"></i>ติดตามรายการ<br>และรายงาน</div><div class="feature"><i class="fa-solid fa-shield-halved"></i>ปลอดภัย<br>ตรวจสอบได้</div></div></div><form method="post" action="/api/login" class="login-card" id="login"><h2><i class="fa-solid fa-user-lock"></i> เข้าสู่ระบบ</h2><p class="sub">กรุณากรอกชื่อผู้ใช้และรหัสผ่านเพื่อเข้าสู่ระบบ</p><label class="field"><i class="fa-regular fa-user"></i><input name="username" placeholder="ชื่อผู้ใช้" autocomplete="username" required></label><label class="field"><i class="fa-solid fa-lock"></i><input name="password" type="password" placeholder="รหัสผ่าน" autocomplete="current-password" required></label><label class="remember"><input type="checkbox" id="remember" name="remember" value="1"> จดจำการเข้าสู่ระบบ</label><button class="primary" type="submit"><i class="fa-solid fa-arrow-right-to-bracket"></i> เข้าสู่ระบบ</button></form></section></div>
<script>
const app=document.getElementById('app');const loginMarkup=document.querySelector('.login').outerHTML;let chart;
async function api(path,opts={}){const r=await fetch('/api'+path,{...opts,headers:{'Content-Type':'application/json',...(opts.headers||{})}});let d={};try{d=await r.json()}catch{}if(!r.ok)throw new Error(d.message||'เกิดข้อผิดพลาด ไม่สามารถทำรายการได้');return d}
function money(n){return new Intl.NumberFormat('th-TH',{style:'currency',currency:'THB'}).format((n||0)/100)}
function nextDueAt(day,clock){const now=new Date(),parts=String(clock||'23:59').split(':').map(Number),target=new Date(now.getFullYear(),now.getMonth(),now.getDate());let shift=(Number(day??3)-target.getDay()+7)%7;target.setDate(target.getDate()+shift);target.setHours(parts[0]||0,parts[1]||0,0,0);if(target<=now)target.setDate(target.getDate()+7);return target.getFullYear()+'-'+String(target.getMonth()+1).padStart(2,'0')+'-'+String(target.getDate()).padStart(2,'0')+'T'+String(target.getHours()).padStart(2,'0')+':'+String(target.getMinutes()).padStart(2,'0')}
function loginView(){app.innerHTML=loginMarkup;const f=document.getElementById('login');if(!f)return;const remember=f.elements.namedItem('remember');let rememberConfirmed=false;remember.addEventListener('change',async()=>{if(!remember.checked){rememberConfirmed=false;return}remember.disabled=true;try{if(window.Swal){const result=await Swal.fire({icon:'warning',title:'คำเตือนด้านความปลอดภัย',text:'หากท่านไม่ได้ใช้งานระบบเป็นเวลานาน หรือใช้อุปกรณ์สาธารณะ กรุณาออกจากระบบทุกครั้งเพื่อความปลอดภัย การจดจำการเข้าสู่ระบบจะคงสถานะไว้ 7 วัน',showCancelButton:true,confirmButtonText:'รับทราบและดำเนินการต่อ',cancelButtonText:'ยกเลิก',confirmButtonColor:'#760d35'});rememberConfirmed=!!result.isConfirmed}else{rememberConfirmed=window.confirm('การจดจำการเข้าสู่ระบบจะคงสถานะไว้ 7 วัน โปรดออกจากระบบเมื่อใช้อุปกรณ์สาธารณะ')}if(!rememberConfirmed)remember.checked=false}catch(_){remember.checked=false;rememberConfirmed=false}finally{remember.disabled=false}});f.onsubmit=async e=>{e.preventDefault();const b=f.querySelector('button');b.disabled=true;try{await api('/login',{method:'POST',body:JSON.stringify({username:f.elements.namedItem('username').value,password:f.elements.namedItem('password').value,remember:remember.checked&&rememberConfirmed})});await dashboard()}catch(err){if(window.Swal)Swal.fire({icon:'error',title:'ไม่สามารถเข้าสู่ระบบได้',text:err.message,confirmButtonColor:'#760d35'});else window.alert('ไม่สามารถเข้าสู่ระบบได้')}finally{b.disabled=false}}}
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(ch){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]})}
function notify(title,icon){if(window.Swal)Swal.fire({icon:icon||'success',title:title,confirmButtonColor:'#760d35'});else window.alert(title)}
function page(title,subtitle,body){const area=document.getElementById('pageContent');area.innerHTML='<div style="margin:0 0 18px"><h2 style="margin:0;color:var(--wine)">'+esc(title)+'</h2><div class="muted">'+esc(subtitle||'')+'</div></div>'+body}
function table(headers,rows,empty){return '<div class="table-wrap"><table><thead><tr>'+headers.map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+(rows||[]).join('')+'</tbody></table></div>'}
function wireNavigation(){
 const role=(window.ssUser&&window.ssUser.role)||'member';
 const access={dashboard:['super_admin','president','vice_president','treasurer','finance_officer','auditor','member'],finance:['super_admin','treasurer','finance_officer','auditor','president','vice_president'],contributions:['super_admin','treasurer','finance_officer','auditor','president','vice_president','member'],reimbursements:['super_admin','treasurer','finance_officer','auditor','president','vice_president','member'],projects:['super_admin','treasurer','finance_officer','auditor','president','vice_president','member'],documents:['super_admin','treasurer','finance_officer','auditor','president','vice_president','member'],reports:['super_admin','treasurer','finance_officer','auditor','president','vice_president'],members:['super_admin','treasurer','finance_officer','auditor','president','vice_president'],settings:['super_admin']};
 document.querySelectorAll('[data-view]').forEach(function(b){const allowed=(access[b.dataset.view]||[]).includes(role);b.hidden=!allowed;b.onclick=function(){if(allowed)loadView(b.dataset.view)}});
 const logout=document.getElementById('logout');
 if(logout)logout.onclick=async function(){try{await api('/logout',{method:'POST'});if(chart){chart.destroy();chart=null}loginView()}catch(_){notify('เกิดข้อผิดพลาด ไม่สามารถทำรายการได้','error')}};
 const hamb=document.getElementById('hamb');if(hamb)hamb.onclick=function(){document.getElementById('sidebar').classList.toggle('open')};
}
async function loadView(view){
 document.querySelectorAll('[data-view]').forEach(function(b){b.classList.toggle('active',b.dataset.view===view)});
 const area=document.getElementById('pageContent');if(!area)return;
 area.innerHTML='<div class="card empty"><i class="fa-solid fa-spinner fa-spin"></i> กำลังโหลดข้อมูล</div>';
 try{
  if(view==='dashboard'){area.innerHTML=window.ssDashboardContent||'';const s=await api('/summary');drawDashboardChart(s);return}
  if(view==='finance')return await renderFinance();
  if(view==='contributions')return await renderContributions();
  if(view==='reimbursements')return await renderReimbursements();
  if(view==='projects')return await renderProjects();
  if(view==='documents')return await renderDocuments();
  if(view==='reports')return await renderReports();
  if(view==='members')return await renderMembers();
  if(view==='settings')return await renderSettings();
 }catch(e){page('ไม่สามารถเปิดหน้านี้ได้','เกิดข้อผิดพลาดในการโหลดข้อมูล','<div class="card empty">เกิดข้อผิดพลาด ไม่สามารถทำรายการได้ <button class="primary" id="retry" style="max-width:160px;margin:12px auto">ลองอีกครั้ง</button></div>');const r=document.getElementById('retry');if(r)r.onclick=function(){loadView(view)}}
}
function drawDashboardChart(s){const canvas=document.getElementById('flowChart');if(!canvas||!window.Chart)return;if(chart){chart.destroy();chart=null}chart=new Chart(canvas,{type:'bar',data:{labels:['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.'],datasets:[{label:'รายรับ',data:s.monthlyIncome,backgroundColor:'#6fae88',borderRadius:5},{label:'รายจ่าย',data:s.monthlyExpense,backgroundColor:'#d95b7e',borderRadius:5}]},options:{responsive:true,plugins:{legend:{position:'top'}},scales:{y:{beginAtZero:true,suggestedMax:Math.max(1,...s.monthlyIncome,...s.monthlyExpense)}}}})}
async function renderFinance(){
 const data=await Promise.all([api('/accounts'),api('/transactions'),api('/projects')]);const accounts=data[0].items||[],tx=data[1].items||[],projects=data[2].items||[];const projectOptions='<option value="">ไม่ระบุโครงการ</option>'+projects.map(p=>'<option value="'+esc(p.id)+'">'+esc(p.name)+'</option>').join('');
 const opts=accounts.map(a=>'<option value="'+esc(a.id)+'">'+esc(a.bank_name+' — '+a.purpose)+'</option>').join('');
 const rows=tx.map(x=>'<tr><td>'+esc(x.transaction_date)+'</td><td>'+esc(x.description)+'</td><td>'+esc(x.category)+'</td><td>'+esc(x.type==='income'?'รายรับ':x.type==='expense'?'รายจ่าย':x.type)+'</td><td>'+money(x.amount)+'</td><td>'+esc(x.bank_name)+'</td><td>'+(x.proof_key?'<a href="/api/transactions/proof/'+encodeURIComponent(x.id)+'" target="_blank" rel="noopener">ดูหลักฐาน</a>':'—')+'</td></tr>');
 page('การเงิน','บันทึกรายรับ รายจ่าย และตรวจสอบรายการเคลื่อนไหว',
 '<div class="grid-main"><section class="card"><h3>บันทึกรายการการเงิน</h3><form id="txForm"><label>ประเภทรายการ</label><select class="field" name="type" required><option value="income">รายรับ</option><option value="expense">รายจ่าย</option></select><label>บัญชีธนาคาร</label><select class="field" name="account_id" required>'+opts+'</select><label>วันที่</label><input class="field" name="transaction_date" type="date" required value="'+new Date().toISOString().slice(0,10)+'"><label>หมวดหมู่</label><input class="field" name="category" required placeholder="เช่น ค่ากิจกรรม / ค่าวัสดุ"><label>รายละเอียด</label><input class="field" name="description" required placeholder="รายละเอียดรายการ"><label>โครงการ (ถ้ามี)</label><select class="field" name="project_id">'+projectOptions+'</select><label>จำนวนเงิน (บาท)</label><input class="field" name="amount" type="number" min="0.01" step="0.01" required><label>แนบหลักฐาน (ไม่บังคับ, JPG, PNG หรือ PDF ไม่เกิน 10 MB)</label><input class="field" name="proof" type="file" accept="image/jpeg,image/png,application/pdf"><button class="primary">บันทึกรายการ</button></form></section><section class="card"><h3>ยอดเงินแยกตามบัญชี</h3>'+accounts.map(a=>'<div class="bank"><div><b>'+esc(a.bank_name)+'</b><small>'+esc(a.purpose)+'</small></div><b>'+money(a.balance)+'</b></div>').join('')+(window.ssUser.role==='super_admin'?'<hr><h3>เพิ่มบัญชีธนาคาร</h3><form id="accountForm"><input class="field" name="bank_name" required placeholder="ชื่อธนาคาร"><input class="field" name="account_name" required placeholder="ชื่อบัญชี"><input class="field" name="purpose" required placeholder="วัตถุประสงค์บัญชี"><input class="field" name="opening_balance" type="number" min="0" step="0.01" placeholder="ยอดเงินเริ่มต้น (บาท)" value="0"><button class="primary">เพิ่มบัญชี</button></form>':'')+'</section></div><section class="card"><h3>รายการเคลื่อนไหวล่าสุด</h3>'+table(['วันที่','รายการ','หมวดหมู่','ประเภท','จำนวนเงิน','บัญชี','หลักฐาน'],rows)+'</section>');
 if(!['super_admin','treasurer','finance_officer'].includes(window.ssUser.role)){const form=document.getElementById('txForm');if(form)form.closest('.card').hidden=true} document.getElementById('txForm').onsubmit=async function(e){e.preventDefault();const f=e.currentTarget;try{const response=await fetch('/api/transactions',{method:'POST',body:new FormData(f)});if(!response.ok)throw new Error();notify('บันทึกรายการเรียบร้อยแล้ว');await renderFinance()}catch(_){notify('เกิดข้อผิดพลาด ไม่สามารถทำรายการได้','error')}};const af=document.getElementById('accountForm');if(af)af.onsubmit=async e=>{e.preventDefault();try{await api('/accounts',{method:'POST',body:JSON.stringify(Object.fromEntries(new FormData(af)))});notify('เพิ่มบัญชีธนาคารเรียบร้อยแล้ว');renderFinance()}catch(_){notify('เกิดข้อผิดพลาด ไม่สามารถทำรายการได้','error')}};
}
async function renderContributions(){
 const d=await api('/contributions');const periods=d.periods||[],payments=d.payments||[],settings=d.settings||{},isAdmin=['super_admin','treasurer','finance_officer'].includes(window.ssUser.role);
 const pRows=periods.map(p=>'<tr><td>'+esc(p.title)+'</td><td>'+esc(p.week_start)+'</td><td>'+esc(p.due_at)+'</td><td>'+money(p.amount)+'</td><td>'+money(p.my_paid||0)+'</td><td>'+money(p.my_due||0)+'</td><td>'+money(p.late_fee||0)+'</td><td>'+money(p.my_pending||0)+'</td></tr>');
 const payRows=payments.map(p=>'<tr><td>'+esc(p.member_name)+'</td><td>'+esc(p.period_title)+'</td><td>'+money(p.amount)+'</td><td>'+esc(p.status)+'</td><td>'+(p.proof_key?'<a href="/api/contributions/proof/'+encodeURIComponent(p.id)+'" target="_blank" rel="noopener">ดูหลักฐาน</a>':'—')+'</td><td>'+(p.status==='pending'&&isAdmin?'<button class="action" data-pay="'+esc(p.id)+'" data-decision="approved">อนุมัติ</button> <button class="action danger" data-pay="'+esc(p.id)+'" data-decision="rejected">ไม่อนุมัติ</button>':'—')+'</td></tr>');
 const createForm=isAdmin?'<section class="card"><h3>กำหนดรอบเงินสมทบ</h3><p class="muted">กำหนดวันและยอดเริ่มต้นตามค่าที่ตั้งไว้ ระบบจะคำนวณค่าปรับตามวันครบกำหนด</p><form id="periodForm"><input class="field" name="title" required placeholder="ชื่อรอบ เช่น สัปดาห์ที่ 1"><label>วันที่เริ่มรอบ</label><input class="field" type="date" name="week_start" required value="'+new Date().toISOString().slice(0,10)+'"><label>กำหนดชำระ</label><input class="field" type="datetime-local" name="due_at" required value="'+nextDueAt(settings.contribution_due_day,settings.contribution_due_time)+'"><label>ยอดเงินสมทบ (บาท)</label><input class="field" type="number" name="amount" min="0" step="0.01" required value="'+esc(settings.contribution_amount||'0')+'"><button class="primary">สร้างรอบเงินสมทบ</button></form></section>':'';
 const payForm=periods.length?'<section class="card"><h3>ส่งข้อมูลการชำระเงินสมทบ</h3><form id="payForm"><select class="field" name="period_id" required>'+periods.map(p=>'<option value="'+esc(p.id)+'">'+esc(p.title)+'</option>').join('')+'</select><input class="field" name="amount" type="number" min="0.01" step="0.01" placeholder="จำนวนเงิน (บาท)" required><label>แนบหลักฐานการชำระ (JPG, PNG หรือ PDF ไม่เกิน 10 MB)</label><input class="field" type="file" name="proof" accept="image/jpeg,image/png,application/pdf" required><button class="primary">ส่งรายการชำระเพื่อตรวจสอบ</button></form></section>':'';
 page('เงินสมทบสาขา','ตรวจสอบรอบชำระ ยอดที่ส่ง และสถานะการอนุมัติ',createForm+payForm+'<section class="card"><h3>รอบเงินสมทบของฉัน</h3>'+table(['รอบ','เริ่มรอบ','ครบกำหนด','ยอดที่กำหนด','ชำระแล้ว','ค้างชำระ','ค่าปรับ','รอตรวจสอบ'],pRows)+'</section>'+(isAdmin?'<section class="card"><h3>รายการชำระที่รอตรวจสอบ</h3>'+table(['สมาชิก','รอบ','จำนวน','สถานะ','หลักฐาน','การดำเนินการ'],payRows)+'</section>':''));
 const pf=document.getElementById('periodForm');if(pf)pf.onsubmit=async e=>{e.preventDefault();const v=Object.fromEntries(new FormData(pf));try{await api('/contributions',{method:'POST',body:JSON.stringify(v)});notify('สร้างรอบเงินสมทบเรียบร้อยแล้ว');renderContributions()}catch(_){notify('เกิดข้อผิดพลาด ไม่สามารถทำรายการได้','error')}};
 const sf=document.getElementById('payForm');if(sf)sf.onsubmit=async e=>{e.preventDefault();try{const response=await fetch('/api/contributions/pay',{method:'POST',body:new FormData(sf)});if(!response.ok)throw new Error();notify('ส่งรายการชำระเรียบร้อย รอการตรวจสอบ');renderContributions()}catch(_){notify('เกิดข้อผิดพลาด ไม่สามารถทำรายการได้','error')}};
 document.querySelectorAll('[data-pay]').forEach(b=>b.onclick=async()=>{try{await api('/contributions/review',{method:'POST',body:JSON.stringify({payment_id:b.dataset.pay,status:b.dataset.decision})});notify('บันทึกผลการตรวจสอบแล้ว');renderContributions()}catch(_){notify('เกิดข้อผิดพลาด ไม่สามารถทำรายการได้','error')}});
}
async function renderReimbursements(){
 const canPay=['super_admin','treasurer','finance_officer'].includes(window.ssUser.role);const requests=await api('/reimbursements');const accountData=canPay?await api('/accounts'):{items:[]};const rows=requests.items||[],accounts=accountData.items||[];
 const status={pending_treasurer:'รอเหรัญญิกตรวจสอบ',pending_vice:'รอรองประธานอนุมัติ',pending_president:'รอประธานสาขาอนุมัติ',approved_to_pay:'อนุมัติแล้ว รอจ่าย',paid:'จ่ายแล้ว',rejected:'ไม่อนุมัติ'};
 const html=rows.map(x=>{let actions='';if(x.status==='pending_treasurer'&&['super_admin','treasurer'].includes(window.ssUser.role)||x.status==='pending_vice'&&['super_admin','vice_president'].includes(window.ssUser.role)||x.status==='pending_president'&&['super_admin','president'].includes(window.ssUser.role)){actions='<button class="action" data-request="'+esc(x.id)+'" data-action="approve">อนุมัติ</button> <button class="action danger" data-request="'+esc(x.id)+'" data-action="reject">ไม่อนุมัติ</button>'}else if(x.status==='approved_to_pay'&&['super_admin','treasurer','finance_officer'].includes(window.ssUser.role)){actions='<select class="action" data-account-for="'+esc(x.id)+'">'+accounts.map(a=>'<option value="'+esc(a.id)+'">'+esc(a.bank_name)+'</option>').join('')+'</select> <input type="file" data-payment-proof-for="'+esc(x.id)+'" accept="image/jpeg,image/png,application/pdf" aria-label="หลักฐานการจ่าย"> <button class="action" data-request="'+esc(x.id)+'" data-action="pay">บันทึกการจ่าย</button>'}return '<tr><td>'+esc(x.requester_name)+'</td><td>'+esc(x.purpose)+'</td><td>'+money(x.amount)+'</td><td>'+esc(status[x.status]||x.status)+'</td><td>'+(x.proof_key?'<a href="/api/reimbursements/proof/'+encodeURIComponent(x.id)+'?kind=request" target="_blank" rel="noopener">เอกสารคำขอ</a>':'—')+(x.payment_proof_key?' · <a href="/api/reimbursements/proof/'+encodeURIComponent(x.id)+'?kind=payment" target="_blank" rel="noopener">หลักฐานจ่าย</a>':'')+'</td><td>'+actions+'</td></tr>'});
 page('เบิกจ่าย / ขออนุมัติ','กระบวนการตรวจสอบโดยเหรัญญิก รองประธาน และประธานสาขา',
 '<section class="card"><h3>สร้างคำขอเบิกจ่าย</h3><form id="requestForm"><input class="field" name="purpose" placeholder="วัตถุประสงค์การเบิก" required><input class="field" name="amount" type="number" min="0.01" step="0.01" placeholder="จำนวนเงิน (บาท)" required><input class="field" name="requested_date" type="date" value="'+new Date().toISOString().slice(0,10)+'" required><label>แนบเอกสารประกอบ (JPG, PNG หรือ PDF ไม่เกิน 10 MB)</label><input class="field" name="proof" type="file" accept="image/jpeg,image/png,application/pdf" required><button class="primary">ส่งคำขอเบิกจ่าย</button></form></section><section class="card"><h3>รายการคำขอเบิกจ่าย</h3>'+table(['ผู้ขอ','วัตถุประสงค์','จำนวนเงิน','สถานะ','เอกสาร','การดำเนินการ'],html)+'</section>');
 document.getElementById('requestForm').onsubmit=async e=>{e.preventDefault();try{const response=await fetch('/api/reimbursements',{method:'POST',body:new FormData(e.currentTarget)});if(!response.ok)throw new Error();notify('ส่งคำขอเบิกจ่ายแล้ว');renderReimbursements()}catch(_){notify('เกิดข้อผิดพลาด ไม่สามารถทำรายการได้','error')}};
 document.querySelectorAll('[data-request]').forEach(b=>b.onclick=async()=>{const id=b.dataset.request,action=b.dataset.action;try{if(action==='pay'){const fd=new FormData();fd.set('request_id',id);fd.set('action',action);const sel=document.querySelector('[data-account-for="'+id+'"]'),proof=document.querySelector('[data-payment-proof-for="'+id+'"]');if(sel)fd.set('account_id',sel.value);if(proof&&proof.files[0])fd.set('proof',proof.files[0]);const response=await fetch('/api/reimbursements/action',{method:'POST',body:fd});if(!response.ok)throw new Error()}else{await api('/reimbursements/action',{method:'POST',body:JSON.stringify({request_id:id,action:action})})}notify('บันทึกการดำเนินการแล้ว');renderReimbursements()}catch(_){notify('เกิดข้อผิดพลาด ไม่สามารถทำรายการได้','error')}});
}
async function renderProjects(){
 const d=await api('/projects');const rows=(d.items||[]).map(x=>'<tr><td>'+esc(x.name)+'</td><td>'+esc(x.owner_name||'-')+'</td><td>'+money(x.budget_amount)+'</td><td>'+money(x.spent_amount||0)+'</td><td>'+money((x.budget_amount||0)-(x.spent_amount||0))+'</td><td>'+esc(x.status)+'</td></tr>');
 page('โครงการและกิจกรรม','จัดการโครงการ งบประมาณ ผู้รับผิดชอบ และค่าใช้จ่าย',
 '<section class="card"><h3>สร้างโครงการ</h3><form id="projectForm"><input class="field" name="name" required placeholder="ชื่อโครงการ"><input class="field" name="description" placeholder="รายละเอียดโครงการ"><input class="field" name="budget_amount" type="number" min="0" step="0.01" placeholder="งบประมาณ (บาท)" required><input class="field" name="start_date" type="date"><input class="field" name="end_date" type="date"><button class="primary">บันทึกโครงการ</button></form></section><section class="card"><h3>รายการโครงการ</h3>'+table(['โครงการ','ผู้รับผิดชอบ','งบประมาณ','ใช้ไป','คงเหลือ','สถานะ'],rows)+'</section>');
 if(!['super_admin','president','vice_president','treasurer','finance_officer'].includes(window.ssUser.role)){const form=document.getElementById('projectForm');if(form)form.closest('.card').hidden=true} document.getElementById('projectForm').onsubmit=async e=>{e.preventDefault();try{await api('/projects',{method:'POST',body:JSON.stringify(Object.fromEntries(new FormData(e.currentTarget)))});notify('บันทึกโครงการแล้ว');renderProjects()}catch(_){notify('เกิดข้อผิดพลาด ไม่สามารถทำรายการได้','error')}};
}
async function renderDocuments(){
 const d=await api('/documents');const rows=(d.items||[]).map(x=>'<tr><td>'+esc(x.title)+'</td><td>'+esc(x.category)+'</td><td>'+esc(x.uploaded_by_name)+'</td><td>'+esc(x.created_at)+'</td><td><a href="/api/documents/'+encodeURIComponent(x.id)+'" target="_blank" rel="noopener">เปิดเอกสาร</a></td></tr>');
 page('เอกสารและไฟล์','จัดเก็บหลักฐานทางการเงินบน Cloudflare R2',
 '<section class="card"><h3>อัปโหลดเอกสาร</h3><form id="documentForm"><input class="field" name="title" placeholder="ชื่อเอกสาร" required><select class="field" name="category"><option>สลิปรายรับ</option><option>สลิปรายจ่าย</option><option>ใบเสร็จ</option><option>เอกสารโครงการ</option><option>รายงาน</option><option>อื่น ๆ</option></select><input class="field" type="file" name="file" required><button class="primary">อัปโหลดเอกสาร</button></form></section><section class="card"><h3>เอกสารที่จัดเก็บ</h3>'+table(['ชื่อเอกสาร','หมวดหมู่','ผู้อัปโหลด','วันที่','เปิดดู'],rows)+'</section>');
 document.getElementById('documentForm').onsubmit=async e=>{e.preventDefault();const fd=new FormData(e.currentTarget);try{const r=await fetch('/api/documents',{method:'POST',body:fd});if(!r.ok)throw new Error();notify('อัปโหลดเอกสารเรียบร้อยแล้ว');renderDocuments()}catch(_){notify('เกิดข้อผิดพลาด ไม่สามารถทำรายการได้','error')}};
}
async function renderReports(){
 const year=new Date().getFullYear();const d=await api('/reports?year='+year);const rows=(d.items||[]).map(x=>'<tr><td>'+esc(x.month)+'</td><td>'+money(x.opening_balance)+'</td><td>'+money(x.income)+'</td><td>'+money(x.expense)+'</td><td>'+money(x.contributions)+'</td><td>'+money(x.closing_balance)+'</td></tr>');
 page('รายงานทางการเงิน','สรุปรายรับ รายจ่าย และยอดคงเหลือรายเดือน',
 '<section class="card"><form id="reportFilter" style="display:flex;gap:10px;align-items:center"><label>ปี ค.ศ.</label><input class="field" style="max-width:140px" name="year" type="number" value="'+year+'"><button class="primary" style="max-width:140px">แสดงรายงาน</button></form><div style="margin-top:16px">'+table(['เดือน','ต้นเดือน','รายรับ','รายจ่าย','เงินสมทบ','ปลายเดือน'],rows)+'</div><button id="exportReport" class="action" style="margin-top:14px">ดาวน์โหลด CSV</button></section>');
 document.getElementById('reportFilter').onsubmit=async e=>{e.preventDefault();const y=e.currentTarget.year.value;try{const d=await api('/reports?year='+encodeURIComponent(y));const r=(d.items||[]).map(x=>'<tr><td>'+esc(x.month)+'</td><td>'+money(x.opening_balance)+'</td><td>'+money(x.income)+'</td><td>'+money(x.expense)+'</td><td>'+money(x.contributions)+'</td><td>'+money(x.closing_balance)+'</td></tr>');document.querySelector('#pageContent table tbody').innerHTML=r.join('')}catch(_){notify('เกิดข้อผิดพลาด ไม่สามารถทำรายการได้','error')}};
 document.getElementById('exportReport').onclick=async()=>{const y=document.querySelector('#reportFilter [name=year]').value;window.location.href='/api/reports.csv?year='+encodeURIComponent(y)};
}
async function renderMembers(){
 const d=await api('/members');const rows=(d.items||[]).map(x=>'<tr><td>'+esc(x.student_id||'-')+'</td><td>'+esc(x.display_name)+'</td><td>'+esc(x.username)+'</td><td>'+esc(x.active?'ใช้งาน':'ปิดใช้งาน')+'</td></tr>');
 page('สมาชิกและสิทธิ์','เพิ่มสมาชิกและตรวจสอบสถานะบัญชีผู้ใช้งาน',
 '<section class="card"><h3>เพิ่มสมาชิกทีละคน</h3><form id="memberForm"><input class="field" name="student_id" placeholder="รหัสนิสิต" required><input class="field" name="display_name" placeholder="ชื่อ-นามสกุล" required><input class="field" name="password" type="password" minlength="10" placeholder="รหัสผ่านเริ่มต้นอย่างน้อย 10 ตัวอักษร" required><button class="primary">เพิ่มสมาชิก</button></form></section><section class="card"><h3>นำเข้าสมาชิกจาก Excel / CSV</h3><p class="muted">ไฟล์ต้องมีคอลัมน์ student_id, display_name และ password โดยรหัสผ่านต้องมีอย่างน้อย 10 ตัวอักษร</p><p><a href="/api/members/template.csv">ดาวน์โหลดไฟล์ตัวอย่าง CSV</a></p><form id="memberImportForm"><input class="field" type="file" name="memberFile" accept=".csv,.xlsx,.xls" required><button class="primary">นำเข้าสมาชิก</button></form></section><section class="card"><h3>รายชื่อสมาชิก</h3>'+table(['รหัสนิสิต','ชื่อ-นามสกุล','ชื่อผู้ใช้','สถานะ'],rows)+'</section>');
 if(window.ssUser.role!=='super_admin'){const form=document.getElementById('memberForm');if(form)form.closest('.card').hidden=true;const imp=document.getElementById('memberImportForm');if(imp)imp.closest('.card').hidden=true} document.getElementById('memberForm').onsubmit=async e=>{e.preventDefault();try{await api('/members',{method:'POST',body:JSON.stringify(Object.fromEntries(new FormData(e.currentTarget)))});notify('เพิ่มสมาชิกเรียบร้อยแล้ว');renderMembers()}catch(_){notify('เกิดข้อผิดพลาด ไม่สามารถทำรายการได้','error')}};const importForm=document.getElementById('memberImportForm');if(importForm)importForm.onsubmit=async e=>{e.preventDefault();try{const file=importForm.elements.namedItem('memberFile').files[0];if(!window.XLSX||!file)throw new Error();const wb=XLSX.read(await file.arrayBuffer(),{type:'array'}),sheet=wb.Sheets[wb.SheetNames[0]],members=XLSX.utils.sheet_to_json(sheet,{defval:''});const result=await api('/members/import',{method:'POST',body:JSON.stringify({members})});notify('นำเข้าสำเร็จ '+result.inserted+' รายการ และข้าม '+result.skipped+' รายการ');renderMembers()}catch(_){notify('เกิดข้อผิดพลาด ไม่สามารถทำรายการได้','error')}};
}
async function renderSettings(){
 const d=await api('/settings'),v=d.settings||{},admin=window.ssUser.role==='super_admin';
 page('ตั้งค่าระบบ','กำหนดอัตราเงินสมทบ วันครบกำหนด และค่าปรับ',
 '<section class="card"><h3>การตั้งค่าเงินสมทบ</h3><form id="settingsForm"><label>อัตราเงินสมทบต่อสัปดาห์ (บาท)</label><input class="field" name="contribution_amount" type="number" min="0" step="0.01" value="'+esc(v.contribution_amount||'0')+'" '+(admin?'':'disabled')+'><label>วันครบกำหนด (0=อาทิตย์, 3=พุธ)</label><select class="field" name="contribution_due_day" '+(admin?'':'disabled')+'>'+['อาทิตย์','จันทร์','อังคาร','พุธ','พฤหัสบดี','ศุกร์','เสาร์'].map((n,i)=>'<option value="'+i+'" '+(String(v.contribution_due_day||3)===String(i)?'selected':'')+'>'+n+'</option>').join('')+'</select><label>เวลาครบกำหนด</label><input class="field" name="contribution_due_time" type="time" value="'+esc(v.contribution_due_time||'23:59')+'" '+(admin?'':'disabled')+'><label>ค่าปรับต่อวัน (บาท)</label><input class="field" name="late_fee_per_day" type="number" min="0" step="0.01" value="'+esc(v.late_fee_per_day||'5')+'" '+(admin?'':'disabled')+'>'+ (admin?'<button class="primary">บันทึกการตั้งค่า</button>':'<p class="muted">บัญชีนี้สามารถดูการตั้งค่าได้เท่านั้น</p>')+'</form></section>');
 const form=document.getElementById('settingsForm');if(admin)form.onsubmit=async e=>{e.preventDefault();try{await api('/settings',{method:'POST',body:JSON.stringify(Object.fromEntries(new FormData(form)))});notify('บันทึกการตั้งค่าแล้ว')}catch(_){notify('เกิดข้อผิดพลาด ไม่สามารถทำรายการได้','error')}};
}

async function dashboard(){const me=await api('/me');const s=await api('/summary');app.innerHTML=\`<div class="shell"><aside class="sidebar" id="sidebar"><div class="side-brand"><div class="brandmark"><i class="fa-solid fa-book-open"></i></div><h2>ระบบสาขาสังคม</h2><p>ระบบบริหารจัดการการเงิน</p></div><nav class="nav"><button class="active" data-view="dashboard"><i class="fa-solid fa-house"></i>หน้าหลัก (Dashboard)</button><button data-view="finance"><i class="fa-solid fa-wallet"></i>การเงิน</button><button data-view="contributions"><i class="fa-solid fa-hand-holding-dollar"></i>เงินสมทบสาขา</button><button data-view="reimbursements"><i class="fa-solid fa-file-invoice-dollar"></i>เบิกจ่าย / ขออนุมัติ</button><button data-view="projects"><i class="fa-solid fa-diagram-project"></i>โครงการและกิจกรรม</button><button data-view="documents"><i class="fa-regular fa-folder-open"></i>เอกสารและไฟล์</button><button data-view="reports"><i class="fa-solid fa-chart-column"></i>รายงาน</button><button data-view="members"><i class="fa-solid fa-users"></i>สมาชิกและสิทธิ์</button><button data-view="settings"><i class="fa-solid fa-gear"></i>ตั้งค่าระบบ</button><button id="logout"><i class="fa-solid fa-right-from-bracket"></i>ออกจากระบบ</button></nav></aside><main class="main"><header class="topbar"><div style="display:flex;gap:12px;align-items:center"><button class="hamb" id="hamb"><i class="fa-solid fa-bars"></i></button><div><h1><i class="fa-solid fa-house" style="color:var(--wine)"></i> หน้าแรก (Dashboard)</h1><div class="muted">ยินดีต้อนรับสู่ระบบบริหารจัดการการเงิน สาขาสังคมศึกษา</div></div></div><div class="profile"><span class="date muted">\${new Date().toLocaleDateString('th-TH',{month:'long',year:'numeric'})}</span><span class="avatar"><i class="fa-regular fa-user"></i></span><div class="who"><b>\${me.user.username}</b><div class="muted">\${me.user.role_label}</div></div></div></header><div id="pageContent"><section class="stats"><div class="card stat"><span class="stat-icon"><i class="fa-solid fa-wallet"></i></span><div><small>ยอดเงินคงเหลือรวม</small><strong>\${money(s.balance)}</strong></div></div><div class="card stat"><span class="stat-icon"><i class="fa-solid fa-arrow-trend-up"></i></span><div><small>รายรับ (เดือนนี้)</small><strong>\${money(s.income)}</strong></div></div><div class="card stat"><span class="stat-icon"><i class="fa-solid fa-arrow-trend-down"></i></span><div><small>รายจ่าย (เดือนนี้)</small><strong>\${money(s.expense)}</strong></div></div><div class="card stat"><span class="stat-icon"><i class="fa-solid fa-people-group"></i></span><div><small>เงินสมทบรวม (เดือนนี้)</small><strong>\${money(s.contributions)}</strong></div></div></section><section class="grid-main"><div class="card"><h3><i class="fa-solid fa-building-columns"></i> บัญชีธนาคาร</h3><div id="banks"></div></div><div class="card"><h3><i class="fa-solid fa-chart-column"></i> กราฟเปรียบเทียบรายรับ - รายจ่าย</h3><canvas id="flowChart" height="125"></canvas></div></section><section class="grid-lower"><div class="card"><h3><i class="fa-solid fa-chart-pie"></i> สัดส่วนการใช้จ่าย (เดือนนี้)</h3><div class="empty">ยังไม่มีข้อมูลค่าใช้จ่าย</div></div><div class="card"><h3><i class="fa-regular fa-square-check"></i> สถานะสำคัญในระบบ</h3><div class="status-grid"><div class="status">เงินสมทบค้างชำระ<strong>0 คน</strong></div><div class="status">คำขอเบิกจ่ายรอตรวจสอบ<strong>0 ราย</strong></div><div class="status">รออนุมัติ (รองประธาน)<strong>0 ราย</strong></div><div class="status">รออนุมัติ (ประธานสาขา)<strong>0 ราย</strong></div></div></div></section><section class="bottom"><div class="card"><h3><i class="fa-solid fa-list"></i> รายการเคลื่อนไหวล่าสุด</h3><div class="table-wrap"><table><thead><tr><th>วันที่</th><th>รายการ</th><th>ประเภท</th><th>จำนวนเงิน</th><th>บัญชี</th></tr></thead><tbody id="transactions"></tbody></table></div></div><div class="card"><h3><i class="fa-regular fa-bell"></i> การแจ้งเตือนล่าสุด</h3><div class="empty" id="recentNotifications">กำลังโหลดการแจ้งเตือน</div></div></section></div></main></div>\`;

if(me.user.role==='member'){document.getElementById('banks').innerHTML='<div class="empty">ข้อมูลบัญชีธนาคารสงวนสำหรับเจ้าหน้าที่ที่ได้รับสิทธิ์</div>';document.getElementById('transactions').innerHTML='<tr><td colspan="5" class="empty">ไม่มีสิทธิ์ดูรายการการเงินทั้งหมด</td></tr>'}else{const banks=await api('/accounts');document.getElementById('banks').innerHTML=banks.items.map(x=>\`<div class="bank"><div><b>\${x.bank_name}</b><small>\${x.purpose}</small></div><b>\${money(x.balance)}</b></div>\`).join('')||'<div class="empty">ยังไม่มีบัญชีธนาคาร</div>';const tx=await api('/transactions');document.getElementById('transactions').innerHTML=tx.items.map(x=>\`<tr><td>\${x.transaction_date}</td><td>\${x.description}</td><td>\${x.type==='income'?'รายรับ':'รายจ่าย'}</td><td>\${money(x.amount)}</td><td>\${x.bank_name}</td></tr>\`).join('')||'<tr><td colspan="5" class="empty">ยังไม่มีรายการ</td></tr>'}
const notificationData=await api('/notifications');const notificationBox=document.getElementById('recentNotifications');if(notificationBox){const list=notificationData.items||[];notificationBox.innerHTML=list.length?list.slice(0,5).map(n=>'<div style="text-align:left;padding:8px 0;border-bottom:1px solid var(--line)"><b>'+esc(n.title)+'</b><div class="muted">'+esc(n.body)+'</div><small class="muted">'+esc(n.created_at)+'</small></div>').join(''):'ยังไม่มีการแจ้งเตือนในขณะนี้'}window.ssUser=me.user;window.ssDashboardContent=document.getElementById('pageContent').innerHTML;drawDashboardChart(s);wireNavigation();
}
(async()=>{try{await api('/me');await dashboard()}catch{loginView()}})();
</script></body></html>`;
const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store'}});
const roleLabels={super_admin:'ผู้ดูแลระบบสูงสุด',president:'ประธานสาขา',vice_president:'รองประธานสาขา',treasurer:'เหรัญญิก',finance_officer:'เจ้าหน้าที่การเงิน',auditor:'ผู้ตรวจสอบบัญชี',member:'สมาชิก'};
async function digest(s){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
async function passwordHash(password,salt){const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveBits']);const bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt:new TextEncoder().encode(salt),iterations:100000,hash:'SHA-256'},key,256);return [...new Uint8Array(bits)].map(x=>x.toString(16).padStart(2,'0')).join('')}
async function userFor(request,env){const c=request.headers.get('Cookie')||'';const token=c.split(';').map(x=>x.trim()).find(x=>x.startsWith(COOKIE+'='))?.slice(COOKIE.length+1);if(!token)return null;const h=await digest(token);const row=await env.DB.prepare('SELECT u.id,u.username,u.display_name,u.role,s.expires_at FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND u.active=1').bind(h).first();if(!row||row.expires_at<Math.floor(Date.now()/1000)){if(row)await env.DB.prepare('DELETE FROM sessions WHERE token_hash=?').bind(h).run();return null}return row}
export default {async fetch(request,env){try{const url=new URL(request.url);if(request.method==='GET'&&(url.searchParams.has('username')||url.searchParams.has('password'))){url.search='';return Response.redirect(url.toString(),303)}if(url.pathname==='/setup'&&request.method==='GET')return new Response("<!doctype html><html lang='th'><meta charset='utf-8'><meta name='viewport' content='width=device-width'><title>ตั้งค่าผู้ดูแลระบบ</title><style>body{font-family:Arial,sans-serif;background:#fcf6f8;display:grid;place-items:center;min-height:100vh;margin:0}.box{background:white;padding:30px;border-radius:20px;max-width:420px;width:90%;box-shadow:0 10px 40px #5002}input,button{width:100%;padding:13px;margin:9px 0;border:1px solid #ddd;border-radius:10px;box-sizing:border-box}button{background:#760d35;color:white;border:0}</style><form class='box' id='f'><h2>ตั้งค่าผู้ดูแลระบบครั้งแรก</h2><p>กำหนดรหัสผ่านสำหรับบัญชีผู้ดูแลระบบสูงสุด</p><input id='token' placeholder='รหัสตั้งค่าเริ่มต้น' required><input id='password' type='password' minlength='10' placeholder='กำหนดรหัสผ่านอย่างน้อย 10 ตัวอักษร' required><button>บันทึกและเปิดใช้งาน</button><p id='message'></p></form><script>document.getElementById('f').onsubmit=async e=>{e.preventDefault();const r=await fetch('/api/bootstrap',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({token:document.getElementById('token').value,password:document.getElementById('password').value})});const d=await r.json();document.getElementById('message').textContent=d.message||'เกิดข้อผิดพลาด';if(r.ok)setTimeout(()=>location.href='/',1200)}</script></html>",{headers:{'content-type':'text/html; charset=utf-8'}});if(url.pathname.startsWith('/api/')){if(url.pathname==='/api/bootstrap'&&request.method==='POST'){const count=await env.DB.prepare('SELECT COUNT(*) n FROM users').first();if(count.n>0)return json({message:'ระบบได้รับการตั้งค่าแล้ว'},409);const v=await request.json();if(!env.BOOTSTRAP_TOKEN||v.token!==env.BOOTSTRAP_TOKEN||!v.password||String(v.password).length<10)return json({message:'ไม่สามารถดำเนินการตั้งค่าได้'},403);const salt=crypto.randomUUID().replaceAll('-','');const hash=await passwordHash(String(v.password),salt);await env.DB.prepare('INSERT INTO users(id,username,display_name,password_hash,role) VALUES(?,?,?,?,?)').bind('admin-001','ADMIN0064982','ผู้ดูแลระบบสูงสุด',salt+'$'+hash,'super_admin').run();return json({ok:true,message:'ตั้งค่าผู้ดูแลระบบเรียบร้อยแล้ว'})}if(request.method==='OPTIONS')return new Response(null,{status:204});if(url.pathname==='/api/login'&&request.method==='POST'){const contentType=request.headers.get('content-type')||'';const isJson=contentType.includes('application/json');const v=isJson?await request.json():Object.fromEntries(await request.formData());if(!v.username||!v.password)return isJson?json({message:'กรุณากรอกชื่อผู้ใช้และรหัสผ่าน'},400):new Response('กรุณากรอกชื่อผู้ใช้และรหัสผ่าน',{status:400,headers:{'content-type':'text/plain; charset=utf-8'}});const u=await env.DB.prepare('SELECT * FROM users WHERE username=? AND active=1').bind(String(v.username).trim()).first();if(!u)return json({message:'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง'},401);const [salt,expected]=u.password_hash.split('$');const actual=await passwordHash(v.password,salt);if(actual!==expected)return json({message:'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง'},401);const token=crypto.randomUUID()+crypto.randomUUID();const remember=(v.remember==='1'||v.remember===true);const days=remember?7:1;await env.DB.prepare('INSERT INTO sessions(token_hash,user_id,expires_at) VALUES(?,?,?)').bind(await digest(token),u.id,Math.floor(Date.now()/1000)+days*86400).run();await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id) VALUES(?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'login','session',null).run();const cookie=COOKIE+'='+token+'; HttpOnly; Secure; SameSite=Lax; Path=/' +(remember?'; Max-Age=604800':'');if(!isJson)return new Response(null,{status:303,headers:{'Location':'/','Set-Cookie':cookie,'Cache-Control':'no-store'}});return new Response(JSON.stringify({ok:true}),{headers:{'content-type':'application/json','set-cookie':cookie,'cache-control':'no-store'}})}
if(url.pathname==='/api/logout'&&request.method==='POST'){const u=await userFor(request,env);const c=request.headers.get('Cookie')||'';const t=c.split(';').map(x=>x.trim()).find(x=>x.startsWith(COOKIE+'='))?.slice(COOKIE.length+1);if(t)await env.DB.prepare('DELETE FROM sessions WHERE token_hash=?').bind(await digest(t)).run();return new Response('{}',{headers:{'content-type':'application/json','set-cookie':COOKIE+'=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0'}})}
const u=await userFor(request,env);if(!u)return json({message:'กรุณาเข้าสู่ระบบใหม่อีกครั้ง'},401);
if(url.pathname==='/api/me')return json({user:{username:u.username,display_name:u.display_name,role:u.role,role_label:roleLabels[u.role]||u.role}});
if(url.pathname==='/api/accounts'){if(u.role==='member')return json({message:'ไม่มีสิทธิ์ดูข้อมูลบัญชีการเงิน'},403);const rows=await env.DB.prepare('SELECT a.id,a.bank_name,a.account_name,a.purpose,a.opening_balance+COALESCE(SUM(CASE WHEN t.type IN (\'income\',\'contribution\',\'transfer_in\') THEN t.amount WHEN t.type IN (\'expense\',\'transfer_out\') THEN -t.amount ELSE 0 END),0) balance FROM bank_accounts a LEFT JOIN transactions t ON t.account_id=a.id WHERE a.active=1 GROUP BY a.id ORDER BY a.created_at').all();return json({items:rows.results||[]})}
if(url.pathname==='/api/accounts'&&request.method==='POST'){
 if(u.role!=='super_admin')return json({message:'ไม่มีสิทธิ์เพิ่มบัญชีธนาคาร'},403);
 const v=await request.json(),bank=String(v.bank_name||'').trim(),name=String(v.account_name||'').trim(),purpose=String(v.purpose||'').trim(),opening=Math.round(Number(v.opening_balance||0)*100);
 if(!bank||!name||!purpose||!Number.isSafeInteger(opening)||opening<0)return json({message:'กรุณาตรวจสอบข้อมูลบัญชีธนาคาร'},400);
 const id=crypto.randomUUID();await env.DB.prepare('INSERT INTO bank_accounts(id,bank_name,account_name,purpose,opening_balance) VALUES(?,?,?,?,?)').bind(id,bank,name,purpose,opening).run();
 await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id,details) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'create','bank_account',id,JSON.stringify({bank_name:bank,account_name:name,purpose,opening_balance:opening})).run();return json({ok:true,id});
}
if(url.pathname==='/api/transactions'){if(u.role==='member')return json({message:'ไม่มีสิทธิ์ดูรายการการเงินทั้งหมด'},403);const rows=await env.DB.prepare('SELECT t.*,a.bank_name FROM transactions t JOIN bank_accounts a ON a.id=t.account_id ORDER BY t.transaction_date DESC,t.created_at DESC LIMIT 200').all();return json({items:rows.results||[]})}
if(url.pathname==='/api/summary'){if(u.role==='member')return json({balance:0,income:0,expense:0,contributions:0,monthlyIncome:Array(12).fill(0),monthlyExpense:Array(12).fill(0)});const now=new Date(),month=now.toISOString().slice(0,7);const r=await env.DB.prepare("SELECT COALESCE(SUM(CASE WHEN type IN ('income','contribution','transfer_in') THEN amount WHEN type IN ('expense','transfer_out') THEN -amount ELSE 0 END),0) net,COALESCE(SUM(CASE WHEN type='income' AND substr(transaction_date,1,7)=? THEN amount ELSE 0 END),0) income,COALESCE(SUM(CASE WHEN type='expense' AND substr(transaction_date,1,7)=? THEN amount ELSE 0 END),0) expense,COALESCE(SUM(CASE WHEN type='contribution' AND substr(transaction_date,1,7)=? THEN amount ELSE 0 END),0) contributions FROM transactions").bind(month,month,month).first();const opening=await env.DB.prepare('SELECT COALESCE(SUM(opening_balance),0) v FROM bank_accounts WHERE active=1').first();const monthly=await env.DB.prepare("SELECT substr(transaction_date,6,2) m,SUM(CASE WHEN type='income' THEN amount ELSE 0 END) i,SUM(CASE WHEN type='expense' THEN amount ELSE 0 END) e FROM transactions WHERE substr(transaction_date,1,4)=? GROUP BY m").bind(String(now.getFullYear())).all();const mi=Array(12).fill(0),me=Array(12).fill(0);for(const x of monthly.results||[]){mi[Number(x.m)-1]=x.i/100;me[Number(x.m)-1]=x.e/100}return json({balance:(r.net||0)+(opening.v||0),income:r.income,expense:r.expense,contributions:r.contributions,monthlyIncome:mi,monthlyExpense:me})}

if(url.pathname==='/api/transactions'&&request.method==='POST'){
 if(!['super_admin','treasurer','finance_officer'].includes(u.role))return json({message:'ไม่มีสิทธิ์ดำเนินการ'},403);
 const isForm=(request.headers.get('content-type')||'').includes('multipart/form-data'),form=isForm?await request.formData():null,v=isForm?Object.fromEntries(form.entries()):await request.json(),amount=Math.round(Number(v.amount)*100),file=isForm?form.get('proof'):null;
 if(!['income','expense'].includes(v.type)||!v.account_id||!v.category||!v.description||!v.transaction_date||!Number.isSafeInteger(amount)||amount<=0)return json({message:'กรุณาตรวจสอบข้อมูลที่กรอก'},400);
 if(file&&typeof file.stream==='function'&&(file.size<=0||file.size>10*1024*1024||!['image/jpeg','image/png','application/pdf'].includes(file.type)))return json({message:'หลักฐานต้องเป็น JPG, PNG หรือ PDF ไม่เกิน 10 MB'},400);
 const account=await env.DB.prepare('SELECT id FROM bank_accounts WHERE id=? AND active=1').bind(v.account_id).first();if(!account)return json({message:'ไม่พบบัญชีธนาคาร'},400);
 const id=crypto.randomUUID();let proofKey=null;
 if(file&&typeof file.stream==='function'){const ext=file.type==='image/jpeg'?'jpg':file.type==='image/png'?'png':'pdf';proofKey='transactions/'+new Date().getFullYear()+'/'+id+'.'+ext;await env.FILES.put(proofKey,file.stream(),{httpMetadata:{contentType:file.type}})}
 await env.DB.prepare('INSERT INTO transactions(id,type,account_id,amount,category,description,transaction_date,created_by,proof_key,project_id) VALUES(?,?,?,?,?,?,?,?,?,?)').bind(id,v.type,v.account_id,amount,String(v.category).trim(),String(v.description).trim(),v.transaction_date,u.id,proofKey,v.project_id||null).run();
 await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id,details) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'create','transaction',id,JSON.stringify({type:v.type,amount,account_id:v.account_id,proof:!!proofKey})).run();
 return json({ok:true,id});
}
const transactionProof=url.pathname.match(/^\/api\/transactions\/proof\/([a-f0-9-]+)$/i);
if(transactionProof&&request.method==='GET'){
 if(!['super_admin','treasurer','finance_officer','auditor','president','vice_president'].includes(u.role))return json({message:'ไม่มีสิทธิ์ดูหลักฐานนี้'},403);
 const row=await env.DB.prepare('SELECT proof_key FROM transactions WHERE id=?').bind(transactionProof[1]).first();if(!row?.proof_key)return json({message:'ไม่พบไฟล์หลักฐาน'},404);
 const obj=await env.FILES.get(row.proof_key);if(!obj)return json({message:'ไม่พบไฟล์หลักฐาน'},404);
 return new Response(obj.body,{headers:{'content-type':obj.httpMetadata?.contentType||'application/octet-stream','cache-control':'private, no-store','x-content-type-options':'nosniff'}});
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
 let inserted=0,skipped=0;
 const failures=[];
 for(let i=0;i<members.length;i++){
  const row=members[i]||{};
  const student=String(row.student_id||row.Student_ID||row['รหัสนิสิต']||'').trim();
  const name=String(row.display_name||row.name||row['ชื่อ-นามสกุล']||'').trim();
  const pw=String(row.password||row.Password||row['รหัสผ่าน']||'');
  if(!student||!name||pw.length<10){skipped++;failures.push({row:i+2,reason:'ข้อมูลไม่ครบหรือรหัสผ่านสั้นเกินไป'});continue;}
  const id=crypto.randomUUID();
  const salt=crypto.randomUUID().replaceAll('-','');
  const hash=await passwordHash(pw,salt);
  const result=await env.DB.prepare("INSERT OR IGNORE INTO users(id,username,student_id,display_name,password_hash,role) VALUES(?,?,?,?,?,?)").bind(id,student,student,name,salt+'$'+hash,'member').run();
  if((result.meta?.changes||0)>0){inserted++;}else{skipped++;}
 }
 await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,details) VALUES(?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'import','users',JSON.stringify({inserted,skipped,total:members.length})).run();
 return json({ok:true,inserted,skipped,failures});
}
if(url.pathname==='/api/members'&&request.method==='POST'){
 if(u.role!=='super_admin')return json({message:'ไม่มีสิทธิ์เพิ่มสมาชิก'},403);
 const v=await request.json(),student=String(v.student_id||'').trim(),name=String(v.display_name||'').trim(),pw=String(v.password||'');
 if(!student||!name||pw.length<10)return json({message:'กรุณาตรวจสอบข้อมูลสมาชิกและรหัสผ่าน'},400);
 const id=crypto.randomUUID(),salt=crypto.randomUUID().replaceAll('-',''),hash=await passwordHash(pw,salt);
 await env.DB.prepare('INSERT INTO users(id,username,student_id,display_name,password_hash,role) VALUES(?,?,?,?,?,?)').bind(id,student,student,name,salt+'$'+hash,'member').run();
 await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id,details) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'create','user',id,JSON.stringify({student_id:student,display_name:name})).run();
 return json({ok:true,id});
}
if(url.pathname==='/api/contributions'&&request.method==='GET'){
 const periods=await env.DB.prepare("SELECT p.*,COALESCE(SUM(CASE WHEN cp.user_id=? AND cp.status='approved' THEN cp.amount ELSE 0 END),0) my_paid,COALESCE(SUM(CASE WHEN cp.user_id=? AND cp.status='pending' THEN cp.amount ELSE 0 END),0) my_pending,MAX(0,p.amount-COALESCE(SUM(CASE WHEN cp.user_id=? AND cp.status='approved' THEN cp.amount ELSE 0 END),0)) my_due,CASE WHEN julianday('now','+7 hours')>julianday(p.due_at) AND p.amount>COALESCE(SUM(CASE WHEN cp.user_id=? AND cp.status='approved' THEN cp.amount ELSE 0 END),0) THEN CAST(julianday(date('now','+7 hours'))-julianday(date(p.due_at)) AS INTEGER)*p.late_fee_per_day ELSE 0 END late_fee FROM contribution_periods p LEFT JOIN contribution_payments cp ON cp.period_id=p.id GROUP BY p.id ORDER BY p.week_start DESC").bind(u.id,u.id,u.id,u.id).all();
 const admin=['super_admin','treasurer','finance_officer'].includes(u.role);
 const payments=admin?await env.DB.prepare('SELECT cp.*,p.title period_title,us.display_name member_name FROM contribution_payments cp JOIN contribution_periods p ON p.id=cp.period_id JOIN users us ON us.id=cp.user_id ORDER BY cp.submitted_at DESC LIMIT 200').all():await env.DB.prepare('SELECT cp.*,p.title period_title,us.display_name member_name FROM contribution_payments cp JOIN contribution_periods p ON p.id=cp.period_id JOIN users us ON us.id=cp.user_id WHERE cp.user_id=? ORDER BY cp.submitted_at DESC').bind(u.id).all();
 const configRows=await env.DB.prepare("SELECT key,value FROM settings WHERE key IN ('contribution_amount','contribution_due_day','contribution_due_time','late_fee_per_day')").all();return json({periods:periods.results||[],payments:payments.results||[],settings:Object.fromEntries((configRows.results||[]).map(x=>[x.key,x.value]))});
}
if(url.pathname==='/api/contributions'&&request.method==='POST'){
 if(!['super_admin','treasurer','finance_officer'].includes(u.role))return json({message:'ไม่มีสิทธิ์กำหนดรอบเงินสมทบ'},403);
 const v=await request.json(),amount=Math.round(Number(v.amount)*100);
 if(!v.title||!v.week_start||!v.due_at||!Number.isSafeInteger(amount)||amount<0)return json({message:'กรุณาตรวจสอบข้อมูลรอบเงินสมทบ'},400);
 const fee=await env.DB.prepare("SELECT value FROM settings WHERE key='late_fee_per_day'").first();
 const late=Math.round(Number(fee?.value??5)*100),id=crypto.randomUUID();
 await env.DB.prepare('INSERT INTO contribution_periods(id,title,week_start,due_at,amount,late_fee_per_day,created_by) VALUES(?,?,?,?,?,?,?)').bind(id,String(v.title).trim(),v.week_start,v.due_at,amount,late,u.id).run();
 await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id) VALUES(?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'create','contribution_period',id).run();
 return json({ok:true,id});
}
if(url.pathname==='/api/contributions/pay'&&request.method==='POST'){
 const form=await request.formData(),periodId=String(form.get('period_id')||''),amount=Math.round(Number(form.get('amount'))*100),file=form.get('proof');
 if(!periodId||!Number.isSafeInteger(amount)||amount<=0||!file||typeof file.stream!=='function'||file.size<=0||file.size>10*1024*1024||!['image/jpeg','image/png','application/pdf'].includes(file.type))return json({message:'กรุณาตรวจสอบจำนวนเงินและแนบหลักฐาน JPG, PNG หรือ PDF ไม่เกิน 10 MB'},400);
 const period=await env.DB.prepare('SELECT id,amount FROM contribution_periods WHERE id=?').bind(periodId).first();if(!period)return json({message:'ไม่พบรอบเงินสมทบ'},404);
 const id=crypto.randomUUID(),ext=file.type==='image/jpeg'?'jpg':file.type==='image/png'?'png':'pdf',key='contributions/'+new Date().getFullYear()+'/'+id+'.'+ext;
 await env.FILES.put(key,file.stream(),{httpMetadata:{contentType:file.type}});
 await env.DB.prepare('INSERT INTO contribution_payments(id,period_id,user_id,amount,proof_key,status) VALUES(?,?,?,?,?,?)').bind(id,periodId,u.id,amount,key,'pending').run();
 await env.DB.prepare('INSERT INTO notifications(id,user_id,title,body) VALUES(?,?,?,?)').bind(crypto.randomUUID(),null,'มีรายการเงินสมทบส่งตรวจสอบ','มีสมาชิกส่งรายการชำระเงินสมทบ').run();
 await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id) VALUES(?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'submit','contribution_payment',id).run();
 return json({ok:true,id});
}
const contributionProof=url.pathname.match(/^\/api\/contributions\/proof\/([a-f0-9-]+)$/i);
if(contributionProof&&request.method==='GET'){
 const payment=await env.DB.prepare('SELECT id,user_id,proof_key FROM contribution_payments WHERE id=?').bind(contributionProof[1]).first();if(!payment)return json({message:'ไม่พบหลักฐาน'},404);
 if(payment.user_id!==u.id&&!['super_admin','treasurer','finance_officer','auditor'].includes(u.role))return json({message:'ไม่มีสิทธิ์ดูหลักฐานนี้'},403);
 if(!payment.proof_key)return json({message:'ไม่พบไฟล์หลักฐาน'},404);
 const object=await env.FILES.get(payment.proof_key);if(!object)return json({message:'ไม่พบไฟล์หลักฐาน'},404);
 return new Response(object.body,{headers:{'content-type':object.httpMetadata?.contentType||'application/octet-stream','cache-control':'private, no-store','x-content-type-options':'nosniff'}});
}
if(url.pathname==='/api/contributions/review'&&request.method==='POST'){
 if(!['super_admin','treasurer','finance_officer'].includes(u.role))return json({message:'ไม่มีสิทธิ์ตรวจสอบเงินสมทบ'},403);
 const v=await request.json();if(!['approved','rejected'].includes(v.status)||!v.payment_id)return json({message:'ข้อมูลการตรวจสอบไม่ถูกต้อง'},400);
 const p=await env.DB.prepare("SELECT id,user_id,period_id,amount,proof_key FROM contribution_payments WHERE id=? AND status='pending'").bind(v.payment_id).first();if(!p)return json({message:'ไม่พบรายการที่รอตรวจสอบ'},404);
 await env.DB.prepare('UPDATE contribution_payments SET status=?,reviewed_by=?,reviewed_at=CURRENT_TIMESTAMP,review_note=? WHERE id=?').bind(v.status,u.id,String(v.note||''),p.id).run();
 if(v.status==='approved'){
  const period=await env.DB.prepare('SELECT amount FROM contribution_periods WHERE id=?').bind(p.period_id).first();
  const account=await env.DB.prepare("SELECT id FROM bank_accounts WHERE active=1 ORDER BY CASE WHEN purpose='เงินกองกลาง' THEN 0 ELSE 1 END LIMIT 1").first();
  if(account)await env.DB.prepare('INSERT INTO transactions(id,type,account_id,amount,category,description,transaction_date,created_by,proof_key) VALUES(?,?,?,?,?,?,?,?,?)').bind(crypto.randomUUID(),'contribution',account.id,p.amount,'เงินสมทบสาขา','เงินสมทบสาขา '+p.id,new Date().toISOString().slice(0,10),u.id,p.proof_key).run();
  await env.DB.prepare('INSERT INTO notifications(id,user_id,title,body) VALUES(?,?,?,?)').bind(crypto.randomUUID(),p.user_id,'ผลการตรวจสอบเงินสมทบ','รายการเงินสมทบของท่านได้รับการอนุมัติแล้ว').run();
 }
 await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id,details) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),u.id,v.status,'contribution_payment',p.id,JSON.stringify({status:v.status})).run();
 return json({ok:true});
}
if(url.pathname==='/api/reimbursements'&&request.method==='GET'){
 const admin=['super_admin','president','vice_president','treasurer','finance_officer','auditor'].includes(u.role);
 const rows=admin?await env.DB.prepare('SELECT r.*,us.display_name requester_name FROM reimbursement_requests r JOIN users us ON us.id=r.requester_id ORDER BY r.created_at DESC LIMIT 300').all():await env.DB.prepare('SELECT r.*,us.display_name requester_name FROM reimbursement_requests r JOIN users us ON us.id=r.requester_id WHERE r.requester_id=? ORDER BY r.created_at DESC').bind(u.id).all();
 return json({items:rows.results||[]});
}
if(url.pathname==='/api/reimbursements'&&request.method==='POST'){
 const form=await request.formData(),purpose=String(form.get('purpose')||'').trim(),amount=Math.round(Number(form.get('amount'))*100),requestedDate=String(form.get('requested_date')||''),file=form.get('proof');
 if(!purpose||!requestedDate||!Number.isSafeInteger(amount)||amount<=0||!file||typeof file.stream!=='function'||file.size<=0||file.size>10*1024*1024||!['image/jpeg','image/png','application/pdf'].includes(file.type))return json({message:'กรุณาตรวจสอบข้อมูลและแนบเอกสาร JPG, PNG หรือ PDF ไม่เกิน 10 MB'},400);
 const id=crypto.randomUUID(),ext=file.type==='image/jpeg'?'jpg':file.type==='image/png'?'png':'pdf',key='reimbursements/'+new Date().getFullYear()+'/'+id+'/request.'+ext;
 await env.FILES.put(key,file.stream(),{httpMetadata:{contentType:file.type}});
 await env.DB.prepare('INSERT INTO reimbursement_requests(id,requester_id,purpose,amount,requested_date,status,proof_key) VALUES(?,?,?,?,?,?,?)').bind(id,u.id,purpose,amount,requestedDate,'pending_treasurer',key).run();
 await env.DB.prepare('INSERT INTO notifications(id,user_id,title,body) VALUES(?,?,?,?)').bind(crypto.randomUUID(),null,'มีคำขอเบิกจ่ายใหม่','มีคำขอเบิกจ่ายส่งให้เหรัญญิกตรวจสอบ').run();
 await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id) VALUES(?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'create','reimbursement',id).run();
 return json({ok:true,id});
}
if(url.pathname==='/api/reimbursements/action'&&request.method==='POST'){
 const isForm=(request.headers.get('content-type')||'').includes('multipart/form-data'),form=isForm?await request.formData():null,v=isForm?Object.fromEntries(form.entries()):await request.json(),r=await env.DB.prepare('SELECT * FROM reimbursement_requests WHERE id=?').bind(v.request_id).first();if(!r)return json({message:'ไม่พบคำขอเบิกจ่าย'},404);
 let next=r.status,stage=r.status;
 if(v.action==='reject'){
  const allowed=(r.status==='pending_treasurer'&&['super_admin','treasurer'].includes(u.role))||(r.status==='pending_vice'&&['super_admin','vice_president'].includes(u.role))||(r.status==='pending_president'&&['super_admin','president'].includes(u.role));
  if(!allowed)return json({message:'ไม่มีสิทธิ์ปฏิเสธคำขอนี้'},403);next='rejected';
 }else if(v.action==='approve'){
  if(r.status==='pending_treasurer'&&['super_admin','treasurer'].includes(u.role)){next='pending_vice';await env.DB.prepare('UPDATE reimbursement_requests SET treasurer_id=?,treasurer_at=CURRENT_TIMESTAMP,updated_at=CURRENT_TIMESTAMP WHERE id=?').bind(u.id,r.id).run()}
  else if(r.status==='pending_vice'&&['super_admin','vice_president'].includes(u.role)){next='pending_president';await env.DB.prepare('UPDATE reimbursement_requests SET vice_president_id=?,vice_president_at=CURRENT_TIMESTAMP,updated_at=CURRENT_TIMESTAMP WHERE id=?').bind(u.id,r.id).run()}
  else if(r.status==='pending_president'&&['super_admin','president'].includes(u.role)){next='approved_to_pay';await env.DB.prepare('UPDATE reimbursement_requests SET president_id=?,president_at=CURRENT_TIMESTAMP,updated_at=CURRENT_TIMESTAMP WHERE id=?').bind(u.id,r.id).run()}
  else return json({message:'ไม่มีสิทธิ์อนุมัติในขั้นตอนนี้'},403);
 }else if(v.action==='pay'){
  if(r.status!=='approved_to_pay'||!['super_admin','treasurer','finance_officer'].includes(u.role))return json({message:'คำขอนี้ยังไม่พร้อมจ่ายหรือไม่มีสิทธิ์ดำเนินการ'},403);
  const file=isForm?form.get('proof'):null;
  if(!v.account_id||!file||typeof file.stream!=='function'||file.size<=0||file.size>10*1024*1024||!['image/jpeg','image/png','application/pdf'].includes(file.type))return json({message:'กรุณาเลือกบัญชีและแนบหลักฐานการจ่าย JPG, PNG หรือ PDF ไม่เกิน 10 MB'},400);
  const a=await env.DB.prepare('SELECT id FROM bank_accounts WHERE id=? AND active=1').bind(v.account_id).first();if(!a)return json({message:'ไม่พบบัญชีธนาคาร'},404);
  const ext=file.type==='image/jpeg'?'jpg':file.type==='image/png'?'png':'pdf',key='reimbursements/'+new Date().getFullYear()+'/'+r.id+'/payment.'+ext;
  await env.FILES.put(key,file.stream(),{httpMetadata:{contentType:file.type}});
  const transactionId=crypto.randomUUID();
  await env.DB.prepare('INSERT INTO transactions(id,type,account_id,amount,category,description,transaction_date,created_by,proof_key) VALUES(?,?,?,?,?,?,?,?,?)').bind(transactionId,'expense',a.id,r.amount,'เบิกจ่าย',r.purpose,new Date().toISOString().slice(0,10),u.id,key).run();
  next='paid';await env.DB.prepare('UPDATE reimbursement_requests SET paid_by=?,paid_at=CURRENT_TIMESTAMP,payment_proof_key=?,updated_at=CURRENT_TIMESTAMP WHERE id=?').bind(u.id,key,r.id).run();
 }else return json({message:'ไม่รู้จักคำสั่ง'},400);
 await env.DB.prepare('UPDATE reimbursement_requests SET status=?,updated_at=CURRENT_TIMESTAMP WHERE id=?').bind(next,r.id).run();
 await env.DB.prepare('INSERT INTO reimbursement_approvals(id,request_id,actor_id,stage,decision,note) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),r.id,u.id,stage,v.action,String(v.note||'')).run();
 await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id,details) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),u.id,v.action,'reimbursement',r.id,JSON.stringify({from:stage,to:next})).run();
 return json({ok:true,status:next});
}
const reimbursementProof=url.pathname.match(/^\/api\/reimbursements\/proof\/([a-f0-9-]+)$/i);
if(reimbursementProof&&request.method==='GET'){
 const r=await env.DB.prepare('SELECT id,requester_id,proof_key,payment_proof_key FROM reimbursement_requests WHERE id=?').bind(reimbursementProof[1]).first();if(!r)return json({message:'ไม่พบเอกสาร'},404);
 if(r.requester_id!==u.id&&!['super_admin','treasurer','finance_officer','president','vice_president','auditor'].includes(u.role))return json({message:'ไม่มีสิทธิ์ดูเอกสารนี้'},403);
 const key=url.searchParams.get('kind')==='payment'?r.payment_proof_key:r.proof_key;if(!key)return json({message:'ไม่พบไฟล์เอกสาร'},404);
 const object=await env.FILES.get(key);if(!object)return json({message:'ไม่พบไฟล์เอกสาร'},404);
 return new Response(object.body,{headers:{'content-type':object.httpMetadata?.contentType||'application/octet-stream','cache-control':'private, no-store','x-content-type-options':'nosniff'}});
}
if(url.pathname==='/api/projects'&&request.method==='GET'){
 const rows=await env.DB.prepare('SELECT p.*,u.display_name owner_name,COALESCE(SUM(CASE WHEN t.type="expense" THEN t.amount ELSE 0 END),0) spent_amount FROM projects p LEFT JOIN users u ON u.id=p.owner_id LEFT JOIN transactions t ON t.project_id=p.id GROUP BY p.id ORDER BY p.created_at DESC').all();
 return json({items:rows.results||[]});
}
if(url.pathname==='/api/projects'&&request.method==='POST'){
 if(!['super_admin','president','vice_president','treasurer','finance_officer'].includes(u.role))return json({message:'ไม่มีสิทธิ์สร้างโครงการ'},403);
 const v=await request.json(),budget=Math.round(Number(v.budget_amount)*100);if(!v.name||!Number.isSafeInteger(budget)||budget<0)return json({message:'กรุณาตรวจสอบข้อมูลงบประมาณ'},400);
 const id=crypto.randomUUID();await env.DB.prepare('INSERT INTO projects(id,name,description,budget_amount,owner_id,start_date,end_date) VALUES(?,?,?,?,?,?,?)').bind(id,String(v.name).trim(),String(v.description||''),budget,u.id,v.start_date||null,v.end_date||null).run();
 await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id) VALUES(?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'create','project',id).run();return json({ok:true,id});
}
if(url.pathname==='/api/documents'&&request.method==='GET'){
 const rows=await env.DB.prepare('SELECT d.*,u.display_name uploaded_by_name FROM documents d JOIN users u ON u.id=d.uploaded_by ORDER BY d.created_at DESC LIMIT 300').all();return json({items:rows.results||[]});
}
if(url.pathname==='/api/documents'&&request.method==='POST'){
 const form=await request.formData(),file=form.get('file'),title=String(form.get('title')||'').trim(),category=String(form.get('category')||'อื่น ๆ');
 if(!file||typeof file.stream!=='function'||file.size<=0||file.size>10*1024*1024||!title)return json({message:'กรุณาเลือกไฟล์ไม่เกิน 10 MB และระบุชื่อเอกสาร'},400);
 const ext=(String(file.name||'').split('.').pop()||'bin').toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,8)||'bin',id=crypto.randomUUID(),key='documents/'+new Date().getFullYear()+'/'+id+'.'+ext;
 await env.FILES.put(key,file.stream(),{httpMetadata:{contentType:file.type||'application/octet-stream'}});
 await env.DB.prepare('INSERT INTO documents(id,title,category,object_key,content_type,size,uploaded_by) VALUES(?,?,?,?,?,?,?)').bind(id,title,category,key,file.type||'application/octet-stream',file.size,u.id).run();
 await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id) VALUES(?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'upload','document',id).run();return json({ok:true,id});
}
const docMatch=url.pathname.match(/^\/api\/documents\/([a-f0-9-]+)$/i);
if(docMatch&&request.method==='GET'){
 const doc=await env.DB.prepare('SELECT * FROM documents WHERE id=?').bind(docMatch[1]).first();if(!doc)return json({message:'ไม่พบเอกสาร'},404);
 const obj=await env.FILES.get(doc.object_key);if(!obj)return json({message:'ไม่พบไฟล์เอกสาร'},404);
 return new Response(obj.body,{headers:{'content-type':doc.content_type||'application/octet-stream','content-length':String(doc.size),'content-disposition':"inline; filename*=UTF-8''"+encodeURIComponent(doc.title),'cache-control':'private, no-store','x-content-type-options':'nosniff'}});
}
if(url.pathname==='/api/reports'&&request.method==='GET'){if(!['super_admin','treasurer','finance_officer','auditor','president','vice_president'].includes(u.role))return json({message:'ไม่มีสิทธิ์ดูรายงาน'},403);
 const year=Number(url.searchParams.get('year')||new Date().getFullYear());if(!Number.isInteger(year)||year<2000||year>2100)return json({message:'ปีรายงานไม่ถูกต้อง'},400);
 const start=String(year)+'-01-01',end=String(year+1)+'-01-01';
 const opening=await env.DB.prepare("SELECT COALESCE((SELECT SUM(opening_balance) FROM bank_accounts WHERE active=1),0)+COALESCE((SELECT SUM(CASE WHEN type IN ('income','contribution','transfer_in') THEN amount WHEN type IN ('expense','transfer_out') THEN -amount ELSE 0 END) FROM transactions WHERE transaction_date<?),0) value").bind(start).first();
 const grouped=await env.DB.prepare("SELECT substr(transaction_date,6,2) month,COALESCE(SUM(CASE WHEN type='income' THEN amount ELSE 0 END),0) income,COALESCE(SUM(CASE WHEN type='expense' THEN amount ELSE 0 END),0) expense,COALESCE(SUM(CASE WHEN type='contribution' THEN amount ELSE 0 END),0) contributions FROM transactions WHERE transaction_date>=? AND transaction_date<? GROUP BY substr(transaction_date,6,2)").bind(start,end).all();
 const byMonth=new Map((grouped.results||[]).map(x=>[Number(x.month),x]));let balance=opening.value||0;const items=[];
 for(let m=1;m<=12;m++){const x=byMonth.get(m)||{income:0,expense:0,contributions:0};const open=balance;balance+=x.income-x.expense+x.contributions;items.push({month:String(m).padStart(2,'0'),opening_balance:open,income:x.income,expense:x.expense,contributions:x.contributions,closing_balance:balance})}
 return json({year:year,items:items});
}
if(url.pathname==='/api/reports.csv'&&request.method==='GET'){if(!['super_admin','treasurer','finance_officer','auditor','president','vice_president'].includes(u.role))return json({message:'ไม่มีสิทธิ์ส่งออกรายงาน'},403);
 const year=Number(url.searchParams.get('year')||new Date().getFullYear());if(!Number.isInteger(year)||year<2000||year>2100)return json({message:'ปีรายงานไม่ถูกต้อง'},400);
 const start=String(year)+'-01-01',end=String(year+1)+'-01-01';
 const opening=await env.DB.prepare("SELECT COALESCE((SELECT SUM(opening_balance) FROM bank_accounts WHERE active=1),0)+COALESCE((SELECT SUM(CASE WHEN type IN ('income','contribution','transfer_in') THEN amount WHEN type IN ('expense','transfer_out') THEN -amount ELSE 0 END) FROM transactions WHERE transaction_date<?),0) value").bind(start).first();
 const grouped=await env.DB.prepare("SELECT substr(transaction_date,6,2) month,COALESCE(SUM(CASE WHEN type='income' THEN amount ELSE 0 END),0) income,COALESCE(SUM(CASE WHEN type='expense' THEN amount ELSE 0 END),0) expense,COALESCE(SUM(CASE WHEN type='contribution' THEN amount ELSE 0 END),0) contributions FROM transactions WHERE transaction_date>=? AND transaction_date<? GROUP BY substr(transaction_date,6,2)").bind(start,end).all();
 const byMonth=new Map((grouped.results||[]).map(x=>[Number(x.month),x]));let balance=opening.value||0;const lines=['เดือน,ยอดต้นเดือน,รายรับ,รายจ่าย,เงินสมทบ,ยอดปลายเดือน'];
 for(let m=1;m<=12;m++){const x=byMonth.get(m)||{income:0,expense:0,contributions:0};const op=balance;balance+=x.income-x.expense+x.contributions;lines.push([m,op/100,x.income/100,x.expense/100,x.contributions/100,balance/100].join(','))}
 return new Response('\\uFEFF'+lines.join('\\r\\n'),{headers:{'content-type':'text/csv; charset=utf-8','content-disposition':'attachment; filename="ssfinance-report-'+year+'.csv"','cache-control':'no-store'}});
}
if(url.pathname==='/api/settings'&&request.method==='GET'){if(u.role!=='super_admin')return json({message:'ไม่มีสิทธิ์ดูการตั้งค่าระบบ'},403);
 const rows=await env.DB.prepare('SELECT key,value FROM settings').all();return json({settings:Object.fromEntries((rows.results||[]).map(x=>[x.key,x.value]))});
}
if(url.pathname==='/api/settings'&&request.method==='POST'){
 if(u.role!=='super_admin')return json({message:'ไม่มีสิทธิ์แก้ไขการตั้งค่าระบบ'},403);
 const v=await request.json(),amount=Number(v.contribution_amount),fee=Number(v.late_fee_per_day),day=Number(v.contribution_due_day);
 if(!Number.isFinite(amount)||amount<0||!Number.isFinite(fee)||fee<0||!Number.isInteger(day)||day<0||day>6||!/^([01]\d|2[0-3]):[0-5]\d$/.test(String(v.contribution_due_time||'')))return json({message:'กรุณาตรวจสอบค่าการตั้งค่า'},400);
 const pairs=[['contribution_amount',String(amount)],['late_fee_per_day',String(fee)],['contribution_due_day',String(day)],['contribution_due_time',String(v.contribution_due_time)]];
 for(const pair of pairs)await env.DB.prepare('INSERT INTO settings(key,value) VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value').bind(pair[0],pair[1]).run();
 await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,details) VALUES(?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'update','settings',JSON.stringify(pairs)).run();return json({ok:true});
}
if(url.pathname==='/api/notifications'&&request.method==='GET'){
 const rows=await env.DB.prepare('SELECT * FROM notifications WHERE user_id IS NULL OR user_id=? ORDER BY created_at DESC LIMIT 100').bind(u.id).all();return json({items:rows.results||[]});
}
if(url.pathname==='/api/audit'&&request.method==='GET'){
 if(!['super_admin','auditor'].includes(u.role))return json({message:'ไม่มีสิทธิ์ดูประวัติระบบ'},403);
 const rows=await env.DB.prepare('SELECT a.*,u.username,u.display_name FROM audit_logs a LEFT JOIN users u ON u.id=a.user_id ORDER BY a.created_at DESC LIMIT 300').all();return json({items:rows.results||[]});
}

return json({message:'ไม่พบรายการที่ร้องขอ'},404)}const accept=request.headers.get('Accept')||'';if(accept.includes('text/html')||url.pathname==='/')return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'no-cache'}});return new Response('Not found',{status:404})}catch(e){console.error('SSFinance runtime error',{path:new URL(request.url).pathname,name:e?.name,message:e?.message,stack:e?.stack});return json({message:'เกิดข้อผิดพลาด ไม่สามารถทำรายการได้'},500)}}};
+hash,'member').run();
  if((result.meta?.changes||0)>0){inserted++;await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id,details) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'import','user',id,JSON.stringify({student_id:student,display_name:name})).run()}else skipped++;
 }
 return json({ok:true,inserted,skipped,failures});
}
if(url.pathname==='/api/members'&&request.method==='GET'){
 if(!['super_admin','president','vice_president','treasurer','finance_officer','auditor'].includes(u.role))return json({message:'ไม่มีสิทธิ์ดูข้อมูลสมาชิก'},403);
 const rows=await env.DB.prepare('SELECT id,username,student_id,display_name,role,active,created_at FROM users ORDER BY role,display_name').all();return json({items:rows.results||[]});
}
if(url.pathname==='/api/members'&&request.method==='POST'){
 if(u.role!=='super_admin')return json({message:'ไม่มีสิทธิ์เพิ่มสมาชิก'},403);
 const v=await request.json(),student=String(v.student_id||'').trim(),name=String(v.display_name||'').trim(),pw=String(v.password||'');
 if(!student||!name||pw.length<10)return json({message:'กรุณาตรวจสอบข้อมูลสมาชิกและรหัสผ่าน'},400);
 const id=crypto.randomUUID(),salt=crypto.randomUUID().replaceAll('-',''),hash=await passwordHash(pw,salt);
 await env.DB.prepare('INSERT INTO users(id,username,student_id,display_name,password_hash,role) VALUES(?,?,?,?,?,?)').bind(id,student,student,name,salt+'$'+hash,'member').run();
 await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id,details) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'create','user',id,JSON.stringify({student_id:student,display_name:name})).run();
 return json({ok:true,id});
}
if(url.pathname==='/api/contributions'&&request.method==='GET'){
 const periods=await env.DB.prepare('SELECT p.*,COALESCE(SUM(CASE WHEN cp.user_id=? AND cp.status="approved" THEN cp.amount ELSE 0 END),0) my_paid,COALESCE(SUM(CASE WHEN cp.user_id=? AND cp.status="pending" THEN cp.amount ELSE 0 END),0) my_pending FROM contribution_periods p LEFT JOIN contribution_payments cp ON cp.period_id=p.id GROUP BY p.id ORDER BY p.week_start DESC').bind(u.id,u.id).all();
 const admin=['super_admin','treasurer','finance_officer'].includes(u.role);
 const payments=admin?await env.DB.prepare('SELECT cp.*,p.title period_title,us.display_name member_name FROM contribution_payments cp JOIN contribution_periods p ON p.id=cp.period_id JOIN users us ON us.id=cp.user_id ORDER BY cp.submitted_at DESC LIMIT 200').all():await env.DB.prepare('SELECT cp.*,p.title period_title,us.display_name member_name FROM contribution_payments cp JOIN contribution_periods p ON p.id=cp.period_id JOIN users us ON us.id=cp.user_id WHERE cp.user_id=? ORDER BY cp.submitted_at DESC').bind(u.id).all();
 return json({periods:periods.results||[],payments:payments.results||[]});
}
if(url.pathname==='/api/contributions'&&request.method==='POST'){
 if(!['super_admin','treasurer','finance_officer'].includes(u.role))return json({message:'ไม่มีสิทธิ์กำหนดรอบเงินสมทบ'},403);
 const v=await request.json(),amount=Math.round(Number(v.amount)*100);
 if(!v.title||!v.week_start||!v.due_at||!Number.isSafeInteger(amount)||amount<0)return json({message:'กรุณาตรวจสอบข้อมูลรอบเงินสมทบ'},400);
 const fee=await env.DB.prepare("SELECT value FROM settings WHERE key='late_fee_per_day'").first();
 const late=Math.round(Number(fee?.value??5)*100),id=crypto.randomUUID();
 await env.DB.prepare('INSERT INTO contribution_periods(id,title,week_start,due_at,amount,late_fee_per_day,created_by) VALUES(?,?,?,?,?,?,?)').bind(id,String(v.title).trim(),v.week_start,v.due_at,amount,late,u.id).run();
 await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id) VALUES(?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'create','contribution_period',id).run();
 return json({ok:true,id});
}
if(url.pathname==='/api/contributions/pay'&&request.method==='POST'){
 const form=await request.formData(),periodId=String(form.get('period_id')||''),amount=Math.round(Number(form.get('amount'))*100),file=form.get('proof');
 if(!periodId||!Number.isSafeInteger(amount)||amount<=0||!file||typeof file.stream!=='function'||file.size<=0||file.size>10*1024*1024||!['image/jpeg','image/png','application/pdf'].includes(file.type))return json({message:'กรุณาตรวจสอบจำนวนเงินและแนบหลักฐาน JPG, PNG หรือ PDF ไม่เกิน 10 MB'},400);
 const period=await env.DB.prepare('SELECT id,amount FROM contribution_periods WHERE id=?').bind(periodId).first();if(!period)return json({message:'ไม่พบรอบเงินสมทบ'},404);
 const id=crypto.randomUUID(),ext=file.type==='image/jpeg'?'jpg':file.type==='image/png'?'png':'pdf',key='contributions/'+new Date().getFullYear()+'/'+id+'.'+ext;
 await env.FILES.put(key,file.stream(),{httpMetadata:{contentType:file.type}});
 await env.DB.prepare('INSERT INTO contribution_payments(id,period_id,user_id,amount,proof_key,status) VALUES(?,?,?,?,?,?)').bind(id,periodId,u.id,amount,key,'pending').run();
 await env.DB.prepare('INSERT INTO notifications(id,user_id,title,body) VALUES(?,?,?,?)').bind(crypto.randomUUID(),null,'มีรายการเงินสมทบส่งตรวจสอบ','มีสมาชิกส่งรายการชำระเงินสมทบ').run();
 await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id) VALUES(?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'submit','contribution_payment',id).run();
 return json({ok:true,id});
}
const contributionProof=url.pathname.match(/^\/api\/contributions\/proof\/([a-f0-9-]+)$/i);
if(contributionProof&&request.method==='GET'){
 const payment=await env.DB.prepare('SELECT id,user_id,proof_key FROM contribution_payments WHERE id=?').bind(contributionProof[1]).first();if(!payment)return json({message:'ไม่พบหลักฐาน'},404);
 if(payment.user_id!==u.id&&!['super_admin','treasurer','finance_officer','auditor'].includes(u.role))return json({message:'ไม่มีสิทธิ์ดูหลักฐานนี้'},403);
 if(!payment.proof_key)return json({message:'ไม่พบไฟล์หลักฐาน'},404);
 const object=await env.FILES.get(payment.proof_key);if(!object)return json({message:'ไม่พบไฟล์หลักฐาน'},404);
 return new Response(object.body,{headers:{'content-type':object.httpMetadata?.contentType||'application/octet-stream','cache-control':'private, no-store','x-content-type-options':'nosniff'}});
}
if(url.pathname==='/api/contributions/review'&&request.method==='POST'){
 if(!['super_admin','treasurer','finance_officer'].includes(u.role))return json({message:'ไม่มีสิทธิ์ตรวจสอบเงินสมทบ'},403);
 const v=await request.json();if(!['approved','rejected'].includes(v.status)||!v.payment_id)return json({message:'ข้อมูลการตรวจสอบไม่ถูกต้อง'},400);
 const p=await env.DB.prepare("SELECT id,user_id,period_id,amount FROM contribution_payments WHERE id=? AND status='pending'").bind(v.payment_id).first();if(!p)return json({message:'ไม่พบรายการที่รอตรวจสอบ'},404);
 await env.DB.prepare('UPDATE contribution_payments SET status=?,reviewed_by=?,reviewed_at=CURRENT_TIMESTAMP,review_note=? WHERE id=?').bind(v.status,u.id,String(v.note||''),p.id).run();
 if(v.status==='approved'){
  const period=await env.DB.prepare('SELECT amount FROM contribution_periods WHERE id=?').bind(p.period_id).first();
  const account=await env.DB.prepare("SELECT id FROM bank_accounts WHERE active=1 ORDER BY CASE WHEN purpose='เงินกองกลาง' THEN 0 ELSE 1 END LIMIT 1").first();
  if(account)await env.DB.prepare('INSERT INTO transactions(id,type,account_id,amount,category,description,transaction_date,created_by) VALUES(?,?,?,?,?,?,?,?)').bind(crypto.randomUUID(),'contribution',account.id,p.amount,'เงินสมทบสาขา','เงินสมทบสาขา '+p.id,new Date().toISOString().slice(0,10),u.id).run();
  await env.DB.prepare('INSERT INTO notifications(id,user_id,title,body) VALUES(?,?,?,?)').bind(crypto.randomUUID(),p.user_id,'ผลการตรวจสอบเงินสมทบ','รายการเงินสมทบของท่านได้รับการอนุมัติแล้ว').run();
 }
 await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id,details) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),u.id,v.status,'contribution_payment',p.id,JSON.stringify({status:v.status})).run();
 return json({ok:true});
}
if(url.pathname==='/api/reimbursements'&&request.method==='GET'){
 const admin=['super_admin','president','vice_president','treasurer','finance_officer','auditor'].includes(u.role);
 const rows=admin?await env.DB.prepare('SELECT r.*,us.display_name requester_name FROM reimbursement_requests r JOIN users us ON us.id=r.requester_id ORDER BY r.created_at DESC LIMIT 300').all():await env.DB.prepare('SELECT r.*,us.display_name requester_name FROM reimbursement_requests r JOIN users us ON us.id=r.requester_id WHERE r.requester_id=? ORDER BY r.created_at DESC').bind(u.id).all();
 return json({items:rows.results||[]});
}
if(url.pathname==='/api/reimbursements'&&request.method==='POST'){
 const form=await request.formData(),purpose=String(form.get('purpose')||'').trim(),amount=Math.round(Number(form.get('amount'))*100),requestedDate=String(form.get('requested_date')||''),file=form.get('proof');
 if(!purpose||!requestedDate||!Number.isSafeInteger(amount)||amount<=0||!file||typeof file.stream!=='function'||file.size<=0||file.size>10*1024*1024||!['image/jpeg','image/png','application/pdf'].includes(file.type))return json({message:'กรุณาตรวจสอบข้อมูลและแนบเอกสาร JPG, PNG หรือ PDF ไม่เกิน 10 MB'},400);
 const id=crypto.randomUUID(),ext=file.type==='image/jpeg'?'jpg':file.type==='image/png'?'png':'pdf',key='reimbursements/'+new Date().getFullYear()+'/'+id+'/request.'+ext;
 await env.FILES.put(key,file.stream(),{httpMetadata:{contentType:file.type}});
 await env.DB.prepare('INSERT INTO reimbursement_requests(id,requester_id,purpose,amount,requested_date,status,proof_key) VALUES(?,?,?,?,?,?,?)').bind(id,u.id,purpose,amount,requestedDate,'pending_treasurer',key).run();
 await env.DB.prepare('INSERT INTO notifications(id,user_id,title,body) VALUES(?,?,?,?)').bind(crypto.randomUUID(),null,'มีคำขอเบิกจ่ายใหม่','มีคำขอเบิกจ่ายส่งให้เหรัญญิกตรวจสอบ').run();
 await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id) VALUES(?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'create','reimbursement',id).run();
 return json({ok:true,id});
}
if(url.pathname==='/api/reimbursements/action'&&request.method==='POST'){
 const isForm=(request.headers.get('content-type')||'').includes('multipart/form-data'),form=isForm?await request.formData():null,v=isForm?Object.fromEntries(form.entries()):await request.json(),r=await env.DB.prepare('SELECT * FROM reimbursement_requests WHERE id=?').bind(v.request_id).first();if(!r)return json({message:'ไม่พบคำขอเบิกจ่าย'},404);
 let next=r.status,stage=r.status;
 if(v.action==='reject'){
  const allowed=(r.status==='pending_treasurer'&&['super_admin','treasurer'].includes(u.role))||(r.status==='pending_vice'&&['super_admin','vice_president'].includes(u.role))||(r.status==='pending_president'&&['super_admin','president'].includes(u.role));
  if(!allowed)return json({message:'ไม่มีสิทธิ์ปฏิเสธคำขอนี้'},403);next='rejected';
 }else if(v.action==='approve'){
  if(r.status==='pending_treasurer'&&['super_admin','treasurer'].includes(u.role)){next='pending_vice';await env.DB.prepare('UPDATE reimbursement_requests SET treasurer_id=?,treasurer_at=CURRENT_TIMESTAMP,updated_at=CURRENT_TIMESTAMP WHERE id=?').bind(u.id,r.id).run()}
  else if(r.status==='pending_vice'&&['super_admin','vice_president'].includes(u.role)){next='pending_president';await env.DB.prepare('UPDATE reimbursement_requests SET vice_president_id=?,vice_president_at=CURRENT_TIMESTAMP,updated_at=CURRENT_TIMESTAMP WHERE id=?').bind(u.id,r.id).run()}
  else if(r.status==='pending_president'&&['super_admin','president'].includes(u.role)){next='approved_to_pay';await env.DB.prepare('UPDATE reimbursement_requests SET president_id=?,president_at=CURRENT_TIMESTAMP,updated_at=CURRENT_TIMESTAMP WHERE id=?').bind(u.id,r.id).run()}
  else return json({message:'ไม่มีสิทธิ์อนุมัติในขั้นตอนนี้'},403);
 }else if(v.action==='pay'){
  if(r.status!=='approved_to_pay'||!['super_admin','treasurer','finance_officer'].includes(u.role))return json({message:'คำขอนี้ยังไม่พร้อมจ่ายหรือไม่มีสิทธิ์ดำเนินการ'},403);
  const file=isForm?form.get('proof'):null;
  if(!v.account_id||!file||typeof file.stream!=='function'||file.size<=0||file.size>10*1024*1024||!['image/jpeg','image/png','application/pdf'].includes(file.type))return json({message:'กรุณาเลือกบัญชีและแนบหลักฐานการจ่าย JPG, PNG หรือ PDF ไม่เกิน 10 MB'},400);
  const a=await env.DB.prepare('SELECT id FROM bank_accounts WHERE id=? AND active=1').bind(v.account_id).first();if(!a)return json({message:'ไม่พบบัญชีธนาคาร'},404);
  const ext=file.type==='image/jpeg'?'jpg':file.type==='image/png'?'png':'pdf',key='reimbursements/'+new Date().getFullYear()+'/'+r.id+'/payment.'+ext;
  await env.FILES.put(key,file.stream(),{httpMetadata:{contentType:file.type}});
  const transactionId=crypto.randomUUID();
  await env.DB.prepare('INSERT INTO transactions(id,type,account_id,amount,category,description,transaction_date,created_by,proof_key) VALUES(?,?,?,?,?,?,?,?,?)').bind(transactionId,'expense',a.id,r.amount,'เบิกจ่าย',r.purpose,new Date().toISOString().slice(0,10),u.id,key).run();
  next='paid';await env.DB.prepare('UPDATE reimbursement_requests SET paid_by=?,paid_at=CURRENT_TIMESTAMP,payment_proof_key=?,updated_at=CURRENT_TIMESTAMP WHERE id=?').bind(u.id,key,r.id).run();
 }else return json({message:'ไม่รู้จักคำสั่ง'},400);
 await env.DB.prepare('UPDATE reimbursement_requests SET status=?,updated_at=CURRENT_TIMESTAMP WHERE id=?').bind(next,r.id).run();
 await env.DB.prepare('INSERT INTO reimbursement_approvals(id,request_id,actor_id,stage,decision,note) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),r.id,u.id,stage,v.action,String(v.note||'')).run();
 await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id,details) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),u.id,v.action,'reimbursement',r.id,JSON.stringify({from:stage,to:next})).run();
 return json({ok:true,status:next});
}
const reimbursementProof=url.pathname.match(/^\/api\/reimbursements\/proof\/([a-f0-9-]+)$/i);
if(reimbursementProof&&request.method==='GET'){
 const r=await env.DB.prepare('SELECT id,requester_id,proof_key,payment_proof_key FROM reimbursement_requests WHERE id=?').bind(reimbursementProof[1]).first();if(!r)return json({message:'ไม่พบเอกสาร'},404);
 if(r.requester_id!==u.id&&!['super_admin','treasurer','finance_officer','president','vice_president','auditor'].includes(u.role))return json({message:'ไม่มีสิทธิ์ดูเอกสารนี้'},403);
 const key=url.searchParams.get('kind')==='payment'?r.payment_proof_key:r.proof_key;if(!key)return json({message:'ไม่พบไฟล์เอกสาร'},404);
 const object=await env.FILES.get(key);if(!object)return json({message:'ไม่พบไฟล์เอกสาร'},404);
 return new Response(object.body,{headers:{'content-type':object.httpMetadata?.contentType||'application/octet-stream','cache-control':'private, no-store','x-content-type-options':'nosniff'}});
}
if(url.pathname==='/api/projects'&&request.method==='GET'){
 const rows=await env.DB.prepare('SELECT p.*,u.display_name owner_name,COALESCE(SUM(CASE WHEN t.type="expense" THEN t.amount ELSE 0 END),0) spent_amount FROM projects p LEFT JOIN users u ON u.id=p.owner_id LEFT JOIN transactions t ON t.project_id=p.id GROUP BY p.id ORDER BY p.created_at DESC').all();
 return json({items:rows.results||[]});
}
if(url.pathname==='/api/projects'&&request.method==='POST'){
 if(!['super_admin','president','vice_president','treasurer','finance_officer'].includes(u.role))return json({message:'ไม่มีสิทธิ์สร้างโครงการ'},403);
 const v=await request.json(),budget=Math.round(Number(v.budget_amount)*100);if(!v.name||!Number.isSafeInteger(budget)||budget<0)return json({message:'กรุณาตรวจสอบข้อมูลงบประมาณ'},400);
 const id=crypto.randomUUID();await env.DB.prepare('INSERT INTO projects(id,name,description,budget_amount,owner_id,start_date,end_date) VALUES(?,?,?,?,?,?,?)').bind(id,String(v.name).trim(),String(v.description||''),budget,u.id,v.start_date||null,v.end_date||null).run();
 await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id) VALUES(?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'create','project',id).run();return json({ok:true,id});
}
if(url.pathname==='/api/documents'&&request.method==='GET'){
 const rows=await env.DB.prepare('SELECT d.*,u.display_name uploaded_by_name FROM documents d JOIN users u ON u.id=d.uploaded_by ORDER BY d.created_at DESC LIMIT 300').all();return json({items:rows.results||[]});
}
if(url.pathname==='/api/documents'&&request.method==='POST'){
 const form=await request.formData(),file=form.get('file'),title=String(form.get('title')||'').trim(),category=String(form.get('category')||'อื่น ๆ');
 if(!file||typeof file.stream!=='function'||file.size<=0||file.size>10*1024*1024||!title)return json({message:'กรุณาเลือกไฟล์ไม่เกิน 10 MB และระบุชื่อเอกสาร'},400);
 const ext=(String(file.name||'').split('.').pop()||'bin').toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,8)||'bin',id=crypto.randomUUID(),key='documents/'+new Date().getFullYear()+'/'+id+'.'+ext;
 await env.FILES.put(key,file.stream(),{httpMetadata:{contentType:file.type||'application/octet-stream'}});
 await env.DB.prepare('INSERT INTO documents(id,title,category,object_key,content_type,size,uploaded_by) VALUES(?,?,?,?,?,?,?)').bind(id,title,category,key,file.type||'application/octet-stream',file.size,u.id).run();
 await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,entity_id) VALUES(?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'upload','document',id).run();return json({ok:true,id});
}
const docMatch=url.pathname.match(/^\/api\/documents\/([a-f0-9-]+)$/i);
if(docMatch&&request.method==='GET'){
 const doc=await env.DB.prepare('SELECT * FROM documents WHERE id=?').bind(docMatch[1]).first();if(!doc)return json({message:'ไม่พบเอกสาร'},404);
 const obj=await env.FILES.get(doc.object_key);if(!obj)return json({message:'ไม่พบไฟล์เอกสาร'},404);
 return new Response(obj.body,{headers:{'content-type':doc.content_type||'application/octet-stream','content-length':String(doc.size),'content-disposition':"inline; filename*=UTF-8''"+encodeURIComponent(doc.title),'cache-control':'private, no-store','x-content-type-options':'nosniff'}});
}
if(url.pathname==='/api/reports'&&request.method==='GET'){
 const year=Number(url.searchParams.get('year')||new Date().getFullYear());if(!Number.isInteger(year)||year<2000||year>2100)return json({message:'ปีรายงานไม่ถูกต้อง'},400);
 const start=String(year)+'-01-01',end=String(year+1)+'-01-01';
 const opening=await env.DB.prepare("SELECT COALESCE((SELECT SUM(opening_balance) FROM bank_accounts WHERE active=1),0)+COALESCE((SELECT SUM(CASE WHEN type IN ('income','contribution','transfer_in') THEN amount WHEN type IN ('expense','transfer_out') THEN -amount ELSE 0 END) FROM transactions WHERE transaction_date<?),0) value").bind(start).first();
 const grouped=await env.DB.prepare("SELECT substr(transaction_date,6,2) month,COALESCE(SUM(CASE WHEN type='income' THEN amount ELSE 0 END),0) income,COALESCE(SUM(CASE WHEN type='expense' THEN amount ELSE 0 END),0) expense,COALESCE(SUM(CASE WHEN type='contribution' THEN amount ELSE 0 END),0) contributions FROM transactions WHERE transaction_date>=? AND transaction_date<? GROUP BY substr(transaction_date,6,2)").bind(start,end).all();
 const byMonth=new Map((grouped.results||[]).map(x=>[Number(x.month),x]));let balance=opening.value||0;const items=[];
 for(let m=1;m<=12;m++){const x=byMonth.get(m)||{income:0,expense:0,contributions:0};const open=balance;balance+=x.income-x.expense+x.contributions;items.push({month:String(m).padStart(2,'0'),opening_balance:open,income:x.income,expense:x.expense,contributions:x.contributions,closing_balance:balance})}
 return json({year:year,items:items});
}
if(url.pathname==='/api/reports.csv'&&request.method==='GET'){
 const year=Number(url.searchParams.get('year')||new Date().getFullYear());if(!Number.isInteger(year)||year<2000||year>2100)return json({message:'ปีรายงานไม่ถูกต้อง'},400);
 const start=String(year)+'-01-01',end=String(year+1)+'-01-01';
 const opening=await env.DB.prepare("SELECT COALESCE((SELECT SUM(opening_balance) FROM bank_accounts WHERE active=1),0)+COALESCE((SELECT SUM(CASE WHEN type IN ('income','contribution','transfer_in') THEN amount WHEN type IN ('expense','transfer_out') THEN -amount ELSE 0 END) FROM transactions WHERE transaction_date<?),0) value").bind(start).first();
 const grouped=await env.DB.prepare("SELECT substr(transaction_date,6,2) month,COALESCE(SUM(CASE WHEN type='income' THEN amount ELSE 0 END),0) income,COALESCE(SUM(CASE WHEN type='expense' THEN amount ELSE 0 END),0) expense,COALESCE(SUM(CASE WHEN type='contribution' THEN amount ELSE 0 END),0) contributions FROM transactions WHERE transaction_date>=? AND transaction_date<? GROUP BY substr(transaction_date,6,2)").bind(start,end).all();
 const byMonth=new Map((grouped.results||[]).map(x=>[Number(x.month),x]));let balance=opening.value||0;const lines=['เดือน,ยอดต้นเดือน,รายรับ,รายจ่าย,เงินสมทบ,ยอดปลายเดือน'];
 for(let m=1;m<=12;m++){const x=byMonth.get(m)||{income:0,expense:0,contributions:0};const op=balance;balance+=x.income-x.expense+x.contributions;lines.push([m,op/100,x.income/100,x.expense/100,x.contributions/100,balance/100].join(','))}
 return new Response('\\uFEFF'+lines.join('\\r\\n'),{headers:{'content-type':'text/csv; charset=utf-8','content-disposition':'attachment; filename="ssfinance-report-'+year+'.csv"','cache-control':'no-store'}});
}
if(url.pathname==='/api/settings'&&request.method==='GET'){
 const rows=await env.DB.prepare('SELECT key,value FROM settings').all();return json({settings:Object.fromEntries((rows.results||[]).map(x=>[x.key,x.value]))});
}
if(url.pathname==='/api/settings'&&request.method==='POST'){
 if(u.role!=='super_admin')return json({message:'ไม่มีสิทธิ์แก้ไขการตั้งค่าระบบ'},403);
 const v=await request.json(),amount=Number(v.contribution_amount),fee=Number(v.late_fee_per_day),day=Number(v.contribution_due_day);
 if(!Number.isFinite(amount)||amount<0||!Number.isFinite(fee)||fee<0||!Number.isInteger(day)||day<0||day>6||!/^([01]\d|2[0-3]):[0-5]\d$/.test(String(v.contribution_due_time||'')))return json({message:'กรุณาตรวจสอบค่าการตั้งค่า'},400);
 const pairs=[['contribution_amount',String(amount)],['late_fee_per_day',String(fee)],['contribution_due_day',String(day)],['contribution_due_time',String(v.contribution_due_time)]];
 for(const pair of pairs)await env.DB.prepare('INSERT INTO settings(key,value) VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value').bind(pair[0],pair[1]).run();
 await env.DB.prepare('INSERT INTO audit_logs(id,user_id,action,entity,details) VALUES(?,?,?,?,?)').bind(crypto.randomUUID(),u.id,'update','settings',JSON.stringify(pairs)).run();return json({ok:true});
}
if(url.pathname==='/api/notifications'&&request.method==='GET'){
 const rows=await env.DB.prepare('SELECT * FROM notifications WHERE user_id IS NULL OR user_id=? ORDER BY created_at DESC LIMIT 100').bind(u.id).all();return json({items:rows.results||[]});
}
if(url.pathname==='/api/audit'&&request.method==='GET'){
 if(!['super_admin','auditor'].includes(u.role))return json({message:'ไม่มีสิทธิ์ดูประวัติระบบ'},403);
 const rows=await env.DB.prepare('SELECT a.*,u.username,u.display_name FROM audit_logs a LEFT JOIN users u ON u.id=a.user_id ORDER BY a.created_at DESC LIMIT 300').all();return json({items:rows.results||[]});
}

return json({message:'ไม่พบรายการที่ร้องขอ'},404)}const accept=request.headers.get('Accept')||'';if(accept.includes('text/html')||url.pathname==='/')return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'no-cache'}});return new Response('Not found',{status:404})}catch(e){console.error('SSFinance runtime error',{path:new URL(request.url).pathname,name:e?.name,message:e?.message,stack:e?.stack});return json({message:'เกิดข้อผิดพลาด ไม่สามารถทำรายการได้'},500)}}};
