const BASE_KEY = "codeAcademy_";
const THEME_KEY = "codeAcademy_theme";
const PLAYGROUND_KEY = "codeAcademy_playground_";

const DEV_NAME = "admin";
const DEV_PASS = "123456";

let state = {
  currentUser: null,
  passwordHash: null,
  isDev: false,
  avatar: null, 
  currentCourse: null,
  currentLevel: null,
  currentView: "home",
  progress: { html:{unlocked:1,passed:[]}, css:{unlocked:1,passed:[]}, js:{unlocked:1,passed:[]} },
  lastActive: null
};
let testSession = null;
const app = document.getElementById("app");

function hashPassword(password){
  const salt="codeAcademy_2024_salt_v1";
  const input=salt+password+salt;
  let h1=0xdeadbeef,h2=0x41c6ce57;
  for(let i=0;i<input.length;i++){
    const ch=input.charCodeAt(i);
    h1=Math.imul(h1^ch,2654435761);
    h2=Math.imul(h2^ch,1597334677);
  }
  h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);
  h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);
  return (h2>>>0).toString(16).padStart(8,'0')+(h1>>>0).toString(16).padStart(8,'0');
}

function initTheme(){
  const s=localStorage.getItem(THEME_KEY);
  const d=window.matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.setAttribute("data-theme",s||(d?"dark":"light"));
}

function toggleTheme(){
  const c=document.documentElement.getAttribute("data-theme");
  const n=c==="dark"?"light":"dark";
  document.documentElement.setAttribute("data-theme",n);
  localStorage.setItem(THEME_KEY,n);
  const b=document.getElementById("themeBtn");
  if(b)b.textContent=n==="dark"?"☀️":"🌙";
}

function themeIcon(){
  return document.documentElement.getAttribute("data-theme")==="dark"?"☀️":"🌙";
}

function getLSKey(){return BASE_KEY+"state_"+state.currentUser;}

function getSavedUsers(){
  const u=[];
  for(let i=0;i<localStorage.length;i++){
    const k=localStorage.key(i);
    if(k&&k.startsWith(BASE_KEY+"state_"))u.push(k.replace(BASE_KEY+"state_",""));
  }
  return [...new Set(u)];
}

function defaultProgress(){
  return {html:{unlocked:1,passed:[]},css:{unlocked:1,passed:[]},js:{unlocked:1,passed:[]}};
}

function loadUserData(name){
  try{
    const raw=localStorage.getItem(BASE_KEY+"state_"+name);
    if(raw){
      const p=JSON.parse(raw);
      return {
        passwordHash:p.passwordHash||null,
        progress:p.progress||defaultProgress(),
        lastActive:p.lastActive||null,
        isDev:p.isDev||false,
        avatar:p.avatar||null
      };
    }
  }catch(e){}
  return null;
}

function loadState(){
  if(!state.currentUser)return;
  try{
    const r=localStorage.getItem(getLSKey());
    if(r){
      const p=JSON.parse(r);
      if(p&&p.progress)state.progress=p.progress;
      if(p&&p.lastActive)state.lastActive=p.lastActive;
      if(p&&p.isDev)state.isDev=p.isDev;
      if(p&&p.avatar)state.avatar=p.avatar;
    }else{
      state.progress=defaultProgress();
    }
  }catch(e){console.warn(e);}
}

function saveState(){
  if(!state.currentUser)return;
  try{
    localStorage.setItem(getLSKey(),JSON.stringify({
      passwordHash:state.passwordHash,
      progress:state.progress,
      lastActive:state.lastActive,
      isDev:state.isDev,
      avatar:state.avatar
    }));
  }catch(e){console.warn(e);}
}

function toast(m){
  const el=document.getElementById("toast");
  el.textContent=m;
  el.classList.add("show");
  clearTimeout(toast._t);
  toast._t=setTimeout(()=>el.classList.remove("show"),3000);
}

function shuffle(a){
  const x=a.slice();
  for(let i=x.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [x[i],x[j]]=[x[j],x[i]];
  }
  return x;
}

function escapeAttr(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
function escapeHTML(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}

function openModal(h){document.getElementById("modalCard").innerHTML=h;document.getElementById("modalOverlay").classList.remove("hidden");}
function closeModal(){document.getElementById("modalOverlay").classList.add("hidden");}
document.getElementById("modalOverlay").addEventListener("click",e=>{if(e.target.id==="modalOverlay")closeModal();});

function handleAvatarUpload(input) {
  const file = input.files[0];
  if (!file) return;
  if (file.size > 5 * 1024 * 1024) { toast("❌ الصورة كبيرة جداً (الحد الأقصى 5 ميجا)"); return; }
  const reader = new FileReader();
  reader.onload = function(e) {
    const img = new Image();
    img.onload = function() {
      const canvas = document.createElement("canvas");
      const MAX_SIZE = 200;
      let width = img.width; let height = img.height;
      if (width > height) { if (width > MAX_SIZE) { height *= MAX_SIZE / width; width = MAX_SIZE; } }
      else { if (height > MAX_SIZE) { width *= MAX_SIZE / height; height = MAX_SIZE; } }
      canvas.width = width; canvas.height = height;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, width, height);
      state.avatar = canvas.toDataURL("image/jpeg", 0.8);
      saveState();
      toast("✅ تم تحديث الصورة بنجاح");
      closeModal();
      renderHome();
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

function renderLogin(){
  state.currentView="login";
  const users=getSavedUsers();
  app.innerHTML=`
    <button class="icon-btn login-theme-btn" id="themeBtn" title="تبديل الوضع">${themeIcon()}</button>
    <div class="login-wrap fade-in">
      <div class="login-card">
        <div class="login-logo">⌘</div>
        <h1 class="login-title">أكاديمية الكود</h1>
        <p class="login-sub">سجّل دخولك أو أنشئ حساباً جديداً</p>
        ${users.length?`<div class="login-section"><div class="login-label">مستخدمون سابقون:</div><div class="user-list">${users.map(u=>{
          const data = loadUserData(u);
          const av = data && data.avatar ? `<img src="${data.avatar}" style="width:100%;height:100%;object-fit:cover;border-radius:50%;">` : u.charAt(0).toUpperCase();
          return `<button class="user-chip" data-user="${u}"><span class="user-avatar" style="overflow:hidden;">${av}</span><span>${u}</span></button>`;
        }).join("")}</div></div>`:""}
        <div class="login-section">
          <div class="login-label">الاسم:</div>
          <input type="text" id="loginName" class="login-input" placeholder="اكتب اسمك" maxlength="30" autocomplete="off">
          <div class="login-label" style="margin-top:12px;">كلمة المرور:</div>
          <div class="password-wrap"><input type="password" id="loginPassword" class="login-input" placeholder="كلمة المرور" autocomplete="off"><button type="button" class="pw-toggle" data-target="loginPassword">👁️</button></div>
          <div id="confirmSection">
            <div class="login-label" style="margin-top:12px;">تأكيد كلمة المرور:</div>
            <div class="password-wrap"><input type="password" id="loginConfirm" class="login-input" placeholder="أعد كتابة كلمة المرور" autocomplete="off"><button type="button" class="pw-toggle" data-target="loginConfirm">👁️</button></div>
          </div>
          <button class="btn-primary" id="loginBtn" style="margin-top:16px;">دخول / إنشاء حساب ←</button>
        </div>
      </div>
    </div>`;
  document.getElementById("themeBtn").addEventListener("click",toggleTheme);
  document.querySelectorAll(".user-chip").forEach(c=>c.addEventListener("click",()=>{document.getElementById("loginName").value=c.dataset.user;document.getElementById("loginPassword").focus();updateConfirmVisibility();}));
  document.querySelectorAll(".pw-toggle").forEach(btn=>btn.addEventListener("click",()=>{const t=document.getElementById(btn.dataset.target);if(t){t.type=t.type==="password"?"text":"password";btn.textContent=t.type==="password"?"👁️":"🙈";}}));
  document.getElementById("loginName").addEventListener("input",updateConfirmVisibility);
  document.getElementById("loginBtn").addEventListener("click",handleLoginClick);
  ["loginName","loginPassword","loginConfirm"].forEach(id=>{document.getElementById(id)?.addEventListener("keydown",e=>{if(e.key==="Enter")handleLoginClick();});});
  updateConfirmVisibility();
}

function updateConfirmVisibility(){
  const name=document.getElementById("loginName").value.trim();
  const section=document.getElementById("confirmSection");
  if(!section)return;
  const isExisting=name&&getSavedUsers().includes(name);
  section.style.display=isExisting?"none":"block";
}

function handleLoginClick(){
  const name=document.getElementById("loginName").value.trim();
  const password=document.getElementById("loginPassword").value;
  const confirm=document.getElementById("loginConfirm").value;

  if(name===DEV_NAME && password===DEV_PASS){
    state.currentUser=name;state.passwordHash=hashPassword(password);state.isDev=true;state.avatar=null;
    state.progress=defaultProgress();
    Object.keys(COURSES).forEach(cid=>{state.progress[cid].unlocked=COURSES[cid].levels.length;});
    saveState();
    toast("أهلاً بك في وضع المطور 🛠️");
    renderHome(); return;
  }

  if(name.length<2){toast("❌ اكتب اسم من حرفين على الأقل");return;}
  if(password.length<4){toast("❌ كلمة المرور 4 أحرف على الأقل");return;}
  
  const isExisting=getSavedUsers().includes(name);
  if(isExisting){
    const data=loadUserData(name);
    if(!data){toast("❌ خطأ في تحميل البيانات");return;}
    if(!data.passwordHash){
      state.currentUser=name;state.passwordHash=hashPassword(password);state.progress=data.progress;state.lastActive=data.lastActive;state.isDev=false;state.avatar=data.avatar;saveState();
      toast("✅ تم تأمين حسابك القديم! أهلاً "+name); renderHome(); return;
    }
    if(data.passwordHash!==hashPassword(password)){toast("❌ كلمة المرور غير صحيحة");return;}
    state.currentUser=name;state.passwordHash=data.passwordHash;state.progress=data.progress;state.lastActive=data.lastActive;state.isDev=data.isDev||false;state.avatar=data.avatar||null;
    toast("أهلاً "+name+" 👋"); renderHome();
  }else{
    if(password!==confirm){toast("❌ كلمتا المرور غير متطابقتين");return;}
    state.currentUser=name;state.passwordHash=hashPassword(password);state.progress=defaultProgress();state.lastActive=null;state.isDev=false;state.avatar=null;
    saveState(); toast("🎉 تم إنشاء الحساب! أهلاً "+name); renderHome();
  }
}

function logout(){
  if(!confirm("تسجيل الخروج؟ تقدمك محفوظ بكلمة المرور."))return;
  testSession=null;
  state.currentUser=null;state.passwordHash=null;state.isDev=false;state.avatar=null;
  state.currentCourse=null;state.currentLevel=null;state.lastActive=null;state.progress=defaultProgress();
  closeModal(); renderLogin();
}

function openSettings(){
  const avatarHTML = state.avatar 
    ? `<img src="${state.avatar}" style="width:80px;height:80px;border-radius:50%;object-fit:cover;border:3px solid var(--primary);box-shadow:var(--shadow);">` 
    : `<div style="width:80px;height:80px;border-radius:50%;background:linear-gradient(135deg, var(--primary), #7fa1bb);color:#fff;display:grid;place-items:center;font-size:2rem;font-weight:800;box-shadow:var(--shadow);">${state.currentUser.charAt(0).toUpperCase()}</div>`;

  openModal(`
    <div class="modal-header"><h3>الإعدادات</h3><button class="modal-close" id="closeModalBtn">✕</button></div>
    
    <div class="settings-section" style="text-align:center;">
      <div style="margin-bottom:16px;">${avatarHTML}</div>
      <input type="file" id="avatarInput" accept="image/*" style="display:none;">
      <button class="btn-secondary" onclick="document.getElementById('avatarInput').click()" style="background:var(--primary-soft);color:var(--primary-dark);border:none;">📷 تغيير الصورة الشخصية</button>
      ${state.avatar ? `<button class="btn-danger" id="removeAvatarBtn" style="margin-top:8px;padding:10px;">🗑️ حذف الصورة</button>` : ''}
    </div>

    <div class="settings-section">
      <span class="settings-label">الاسم الحالي</span>
      <div class="settings-value">${state.currentUser} ${state.isDev ? "🛠️ (مطور)" : ""}</div>
      <button class="btn-secondary" id="changeNameBtn">تغيير الاسم</button>
      <button class="btn-secondary" id="changePwBtn">تغيير كلمة المرور</button>
    </div>
    
    <div class="settings-section">
      <button class="btn-danger" id="resetBtn">تصفير التقدم</button>
    </div>
    <div class="settings-section">
      <button class="btn-secondary" id="logoutBtn">تسجيل الخروج</button>
    </div>
  `);

  document.getElementById("closeModalBtn").onclick=closeModal;
  document.getElementById("changeNameBtn").onclick=openChangeName;
  document.getElementById("changePwBtn").onclick=openChangePassword;
  document.getElementById("logoutBtn").onclick=logout;
  document.getElementById("avatarInput").onchange = (e) => handleAvatarUpload(e.target);
  
  if(state.avatar) {
    document.getElementById("removeAvatarBtn").onclick = () => {
      if(!confirm("حذف الصورة الشخصية؟")) return;
      state.avatar = null; saveState(); toast("تم حذف الصورة"); closeModal(); renderHome();
    };
  }

  document.getElementById("resetBtn").onclick=()=>{
    if(!confirm("متأكد؟ سيُحذف تقدمك نهائياً."))return;
    state.progress=defaultProgress();
    if(state.isDev){Object.keys(COURSES).forEach(cid=>{state.progress[cid].unlocked=COURSES[cid].levels.length;});}
    state.lastActive=null;
    saveState(); closeModal(); renderHome(); toast("✅ تم تصفير التقدم");
  };
}

function openChangeName(){
  openModal(`<div class="modal-header"><h3>تغيير الاسم</h3><button class="modal-close" id="closeModalBtn">✕</button></div>
    <input type="text" id="newNameInput" class="login-input" value="${state.currentUser}" maxlength="30">
    <button class="btn-primary" id="confirmNameBtn" style="margin-top:12px;">حفظ</button>`);
  const i=document.getElementById("newNameInput");i.focus();i.select();
  document.getElementById("closeModalBtn").onclick=closeModal;
  document.getElementById("confirmNameBtn").onclick=()=>changeName(i.value);
  i.addEventListener("keydown",e=>{if(e.key==="Enter")document.getElementById("confirmNameBtn").click();});
}

function changeName(newName){
  newName=newName.trim();
  if(newName.length<2){toast("❌ اسم قصير");return;}
  if(newName===state.currentUser){toast("نفس الاسم");return;}
  if(getSavedUsers().includes(newName)){toast("❌ الاسم مستخدم بالفعل");return;}
  const oldKey=getLSKey();
  const oldData=localStorage.getItem(oldKey);
  state.currentUser=newName; saveState();
  if(oldData)localStorage.removeItem(oldKey);
  toast("✅ تم تغيير الاسم"); closeModal(); renderHome();
}

function openChangePassword(){
  openModal(`<div class="modal-header"><h3>تغيير كلمة المرور</h3><button class="modal-close" id="closeModalBtn">✕</button></div>
    <div class="login-label">كلمة المرور الحالية:</div>
    <div class="password-wrap"><input type="password" id="oldPw" class="login-input" placeholder="الحالية"><button type="button" class="pw-toggle" data-target="oldPw">👁️</button></div>
    <div class="login-label" style="margin-top:12px;">الجديدة:</div>
    <div class="password-wrap"><input type="password" id="newPw" class="login-input" placeholder="الجديدة"><button type="button" class="pw-toggle" data-target="newPw">👁️</button></div>
    <div class="login-label" style="margin-top:12px;">تأكيد الجديدة:</div>
    <div class="password-wrap"><input type="password" id="confPw" class="login-input" placeholder="أعد كتابتها"><button type="button" class="pw-toggle" data-target="confPw">👁️</button></div>
    <button class="btn-primary" id="savePwBtn" style="margin-top:16px;">حفظ</button>`);
  document.getElementById("closeModalBtn").onclick=closeModal;
  document.querySelectorAll(".pw-toggle").forEach(btn=>btn.addEventListener("click",()=>{const t=document.getElementById(btn.dataset.target);if(t){t.type=t.type==="password"?"text":"password";btn.textContent=t.type==="password"?"👁️":"🙈";}}));
  document.getElementById("savePwBtn").onclick=()=>{
    const o=document.getElementById("oldPw").value,n=document.getElementById("newPw").value,c=document.getElementById("confPw").value;
    if(hashPassword(o)!==state.passwordHash){toast("❌ الحالية غير صحيحة");return;}
    if(n.length<4){toast("❌ الجديدة 4 أحرف على الأقل");return;}
    if(n!==c){toast("❌ الجديدتان غير متطابقتين");return;}
    state.passwordHash=hashPassword(n);saveState();closeModal();toast("✅ تم تغيير كلمة المرور");
  };
}

function renderHome(){
  state.currentView="home";
  const cs=Object.values(COURSES);
  const tp=Object.values(state.progress).reduce((s,p)=>s+p.passed.length,0);
  const tl=cs.reduce((s,c)=>s+c.levels.length,0);
  const pct=Math.round((tp/tl)*100);
  const cont=state.lastActive&&state.lastActive.courseId&&COURSES[state.lastActive.courseId]?`<button class="continue-btn" id="continueBtn"><div class="continue-icon">▶</div><div class="continue-text"><div class="continue-title">متابعة من حيث توقفت</div><div class="continue-sub">${COURSES[state.lastActive.courseId].name} • المستوى ${state.lastActive.level}</div></div></button>`:"";
  
  const devBadge = state.isDev ? `<span style="font-size:0.8rem;background:#e1bee7;color:#8e24aa;padding:2px 8px;border-radius:8px;margin-right:8px;">🛠️ مطور</span>` : "";
  const avatarHTML = state.avatar ? `<img src="${state.avatar}" style="width:36px;height:36px;border-radius:50%;object-fit:cover;vertical-align:middle;margin-right:8px;border:2px solid var(--primary);">` : '';

  app.innerHTML=`
    ${topbarHTML(false)}
    <div style="display:flex; align-items:center; gap:10px; margin-top:26px; margin-bottom:4px;">
      ${avatarHTML}
      <h2 class="section-title" style="margin:0;">أهلاً ${state.currentUser} ${devBadge}</h2>
    </div>
    <p class="section-sub">اختر مسارك</p>
    
    <div class="overall-stats"><div class="stats-row"><span class="stats-label">التقدم الكلي</span><span class="stats-value">${tp} / ${tl} • ${pct}%</span></div><div class="course-progress"><i style="width:${pct}%"></i></div></div>
    ${cont}<div class="course-grid">${cs.map(courseCardHTML).join("")}</div>`;
    
  document.querySelectorAll(".course-card").forEach(c=>c.addEventListener("click",()=>{
    state.currentCourse=c.dataset.course;
    renderCourse();
  }));
  document.getElementById("continueBtn")?.addEventListener("click",()=>{state.currentCourse=state.lastActive.courseId;state.currentLevel=state.lastActive.level;renderLesson();});
  bindTopbar();
}

function courseCardHTML(c){
  const m=state.progress[c.id]||{unlocked:1,passed:[]};
  const t=c.levels.length;
  const p=m.passed.length;
  const pct=Math.round((p/t)*100);
  return `<div class="course-card" data-course="${c.id}"><div class="course-badge ${c.badge}">${c.icon}</div><div class="course-body"><div class="course-name">${c.name}</div><div class="course-desc">${c.desc}</div><div class="course-progress"><i style="width:${pct}%"></i></div><div class="course-meta">${p}/${t} مكتمل • ${pct}%</div></div></div>`;
}

function renderCourse(){
  state.currentView="course";
  const c=COURSES[state.currentCourse];
  const m=state.progress[c.id];
  app.innerHTML=`${topbarHTML(true)}<h2 class="section-title">${c.name}</h2><p class="section-sub">${c.desc}</p><div class="levels-list">${c.levels.map((l,i)=>levelItemHTML(l,i,m)).join("")}</div>`;
  document.querySelector(".back-btn")?.addEventListener("click",renderHome);
  document.querySelectorAll(".level-item.clickable").forEach(it=>it.addEventListener("click",()=>{state.currentLevel=parseInt(it.dataset.level,10);renderLesson();}));
  bindTopbar();
}

function levelItemHTML(l,i,m){
  const n=i+1;
  const p=m.passed.includes(n);
  const u=state.isDev ? true : (n<=m.unlocked); 
  const cls=p?"done":(u?"clickable":"locked");
  const st=p?"✅":(u?"▶️":"🔒");
  const qc=l.questions.length;
  return `<div class="level-item ${cls}" data-level="${n}"><div class="level-num">${n}</div><div class="level-info"><div class="level-title">${l.title}</div><div class="level-sub">${p?"مكتمل":(u?"متاح":"مغلق")} • ${qc} سؤال</div></div><div class="level-status">${st}</div></div>`;
}

function getPGKey(){return PLAYGROUND_KEY+state.currentCourse+"_"+state.currentLevel;}
function loadPG(){return localStorage.getItem(getPGKey())||"";}
function savePG(c){try{localStorage.setItem(getPGKey(),c);}catch(e){}}

function getPGStarter(cid){
  if(cid==="html")return `<!-- اكتب HTML هنا -->\n<h1>مرحباً</h1>\n<p>فقرة تجريبية</p>`;
  if(cid==="css")return `/* اكتب CSS هنا */\nh1 {\n  color: #5b7c99;\n}`;
  if(cid==="js")return `// اكتب JS هنا\nconsole.log("مرحباً!");`;
  return "";
}

function renderPlayground(){
  const cid=state.currentCourse;
  let code=loadPG();
  if(!code)code=getPGStarter(cid);
  let hint="اكتب كود HTML وجرّب";
  if(cid==="css")hint="اكتب CSS — يُطبق على HTML جاهز";
  if(cid==="js")hint="اكتب JS — النتيجة في الكونسول";
  return `<div class="playground"><div class="pg-header"><span class="pg-icon">💻</span><span>جرّب بنفسك — ${hint}</span></div><div class="pg-body"><textarea class="pg-editor" id="pgEditor" spellcheck="false">${escapeAttr(code)}</textarea><div class="pg-actions"><button class="pg-btn pg-run" id="pgRun">▶ جرّب الكود</button><button class="pg-btn pg-clear" id="pgClear" title="مسح">🗑️</button></div><div class="pg-preview-label">👁️ النتيجة:</div><iframe class="pg-iframe" id="pgIframe" sandbox="allow-scripts"></iframe></div></div>`;
}

function bindPlayground(){
  const textarea = document.getElementById("pgEditor");
  if(!textarea) return;

  const mode = state.currentCourse === "html" ? "htmlmixed" : (state.currentCourse === "css" ? "css" : "javascript");
  
  const editor = CodeMirror.fromTextArea(textarea, {
    mode: mode,
    theme: "dracula",
    lineNumbers: true,
    direction: "ltr",
    lineWrapping: true,
    indentUnit: 2,
    tabSize: 2
  });

  editor.on("change", (cm) => {
    savePG(cm.getValue());
  });

  const runBtn = document.getElementById("pgRun");
  const clearBtn = document.getElementById("pgClear");
  
  clearBtn?.addEventListener("click",()=>{
    if(!confirm("مسح؟"))return;
    editor.setValue("");
    savePG("");
    document.getElementById("pgIframe").srcdoc="";
    toast("تم المسح");
  });
  
  runBtn?.addEventListener("click",()=>{
     const iframe = document.getElementById("pgIframe");
     if(iframe) updatePreview(iframe, editor.getValue(), state.currentCourse);
  });
  
  setTimeout(()=>{
     const iframe = document.getElementById("pgIframe");
     if(iframe) updatePreview(iframe, editor.getValue(), state.currentCourse);
  },300);
}

function updatePreview(i,code,lang){
  const bs=`<style>
    body { font-family: 'Segoe UI', Tahoma, Arial, sans-serif; padding: 15px; margin: 0; color: #2b2d33; background: #ffffff; direction: rtl; box-sizing: border-box; line-height: 1.6; }
    h1 { margin-top: 0; color: #333; }
    pre { background: #f5f5f5; padding: 10px; border-radius: 5px; direction: ltr; text-align: left; overflow-x: auto; font-family: monospace; }
  </style>`;
  let s="";
  if(lang==="html"){
    s=`<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8">${bs}</head><body>${code}</body></html>`;
  }else if(lang==="css"){
    s=`<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8">${bs}<style>${code}</style></head><body><h1>عنوان تجريبي</h1><p>فقرة نصية للتجربة.</p><button>زر</button><div class="box">صندوق</div></body></html>`;
  }else if(lang==="js"){
    const esc=code.replace(/<\/script>/gi,"<\\/script>");
    s=`<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8">${bs}</head><body><div style="background:#1e1e1e;color:#0f0;padding:12px;border-radius:8px;font-family:monospace;font-size:13px;direction:ltr;text-align:left;min-height:80px;" id="out"></div><script>(function(){const o=document.getElementById('out');console.log=(...a)=>{const d=document.createElement('div');d.style.padding='4px 0';d.style.borderBottom='1px solid #333';d.textContent=a.map(x=>typeof x==='object'?JSON.stringify(x):String(x)).join(' ');o.appendChild(d);};try{${esc}}catch(e){const d=document.createElement('div');d.style.color='#f88';d.textContent='❌ '+e.message;o.appendChild(d);}})();<\/script></body></html>`;
  }
  i.srcdoc=s;
}

function checkCodeAnswer(code,keywords){
  const norm=s=>s.toLowerCase().replace(/\s+/g,"");
  const nc=norm(code);
  return keywords.every(k=>nc.includes(norm(k)));
}

function renderLesson(){
  state.currentView="lesson";
  state.lastActive={courseId:state.currentCourse,level:state.currentLevel};
  saveState();
  const c=COURSES[state.currentCourse];
  const l=c.levels[state.currentLevel-1];
  const m=state.progress[state.currentCourse];
  const isFirst=state.currentLevel===1;
  const np=state.currentLevel<c.levels.length&&(m.passed.includes(state.currentLevel)||state.isDev);
  
  app.innerHTML=`${topbarHTML(true)}
    <div class="lesson-hero"><span class="lesson-tag">${c.name} • المستوى ${state.currentLevel} من ${c.levels.length}</span><h1 class="lesson-title-big">${l.title}</h1><div class="lesson-meta">اقرأ الشرح، جرّب الكود، ثم ابدأ الاختبار</div></div>
    <div class="explanation" id="explanation">${l.explanation}</div>
    ${renderPlayground()}
    <div class="start-test-wrap"><button class="btn-primary" id="startTestBtn">ابدأ الاختبار الآن ←</button></div>
    <div class="level-nav"><button class="nav-back" id="prevLevelBtn" ${isFirst?"disabled":""}>← المستوى السابق</button><button class="nav-next-level" id="nextLevelBtn2" ${!np?"disabled":""}>المستوى التالي →</button></div>`;
  
  document.querySelector(".back-btn")?.addEventListener("click",renderCourse);
  bindPlayground();
  document.getElementById("startTestBtn").addEventListener("click",()=>{document.getElementById("explanation").classList.add("hidden");setTimeout(()=>startTest(false),200);});
  document.getElementById("prevLevelBtn")?.addEventListener("click",()=>{if(state.currentLevel>1){state.currentLevel--;renderLesson();}});
  document.getElementById("nextLevelBtn2")?.addEventListener("click",()=>{if(state.currentLevel<c.levels.length&&(m.passed.includes(state.currentLevel)||state.isDev)){state.currentLevel++;renderLesson();}});
  bindTopbar();
}

function startTest(isRetry){
  const c=COURSES[state.currentCourse];
  const l=c.levels[state.currentLevel-1];
  const src=isRetry?l.altQuestions:l.questions;
  const picked=shuffle(src).slice(0,Math.min(10,src.length));
  testSession={questions:picked,answers:new Array(picked.length).fill(null),codeChecked:{},current:0,isRetry};
  renderTest();
}

function renderTest(){
  state.currentView="test";
  if(!testSession)return;
  const c=COURSES[state.currentCourse];
  const q=testSession.questions[testSession.current];
  const total=testSession.questions.length;
  const pct=((testSession.current+1)/total)*100;
  const isCode=q.type==="code";
  const isLast=testSession.current===total-1;
  let body="";
  
  if(isCode){
    const curCode=testSession.answers[testSession.current]||q.starter||"";
    const ac=testSession.codeChecked[testSession.current]!==undefined;
    const ic=testSession.codeChecked[testSession.current];
    body=`<div class="question-card fade-in"><div class="question-text"><span class="q-badge q-badge-code">💻 سؤال كود</span>${q.q}</div>${q.hint?`<div class="code-hint">${q.hint}</div>`:""}<textarea class="code-input" id="codeInput" spellcheck="false" placeholder="اكتب الكود هنا...">${escapeAttr(curCode)}</textarea><button class="btn-primary" id="checkCodeBtn" style="margin-top:12px;">✓ تحقق من الكود</button><div class="code-preview-wrap ${ac?"":"hidden"}" id="codePreviewWrap"><div class="code-preview-label">👁️ النتيجة:</div><iframe class="code-preview" id="codePreview" sandbox="allow-scripts"></iframe><div class="code-result ${ic?"correct":(ac?"wrong":"")}" id="codeResult">${ac?(ic?"✅ الكود صح! ممكن تكمل":"❌ الكود مش مطابق. جرّب تاني أو كمل"):""}</div></div><div class="test-nav"><button class="nav-prev" id="prevBtn" ${testSession.current===0?"disabled":""}>السابق</button><button class="nav-next" id="nextBtn" ${!ac?"disabled":""}>${isLast?"إنهاء الاختبار":"التالي"}</button></div></div>`;
  }else{
    body=`<div class="question-card fade-in"><div class="question-text">${q.q}</div><div class="options">${q.o.map((o,i)=>optionHTML(o,i,testSession.answers[testSession.current])).join("")}</div><div class="test-nav"><button class="nav-prev" id="prevBtn" ${testSession.current===0?"disabled":""}>السابق</button><button class="nav-next" id="nextBtn" ${testSession.answers[testSession.current]===null?"disabled":""}>${isLast?"إنهاء الاختبار":"التالي"}</button></div><div class="keyboard-hint">💡 1-4 للاختيار، Enter للتالي</div></div>`;
  }
  
  app.innerHTML=`${topbarHTML(true)}<div class="test-header"><div class="test-top-row"><div class="test-title">${c.name} • المستوى ${state.currentLevel}</div><div class="test-counter">${testSession.current+1} / ${total}</div></div><div class="test-progress"><i style="width:${pct}%"></i></div></div>${body}`;
  
  if(isCode)bindCodeQuestion(q);
  else document.querySelectorAll(".option").forEach(o=>o.addEventListener("click",()=>{testSession.answers[testSession.current]=parseInt(o.dataset.idx,10);renderTest();}));
  
  document.getElementById("prevBtn")?.addEventListener("click",()=>{if(testSession.current>0){testSession.current--;renderTest();}});
  document.getElementById("nextBtn")?.addEventListener("click",()=>{if(testSession.current<testSession.questions.length-1){testSession.current++;renderTest();}else finishTest();});
  document.querySelector(".back-btn")?.addEventListener("click",()=>{if(confirm("الخروج؟")){testSession=null;renderLesson();}});
  bindTopbar();
}

function bindCodeQuestion(q){
  const textarea = document.getElementById("codeInput");
  if(!textarea) return;

  const mode = q.lang === "html" ? "htmlmixed" : (q.lang === "css" ? "css" : "javascript");
  
  const editor = CodeMirror.fromTextArea(textarea, {
    mode: mode,
    theme: "dracula",
    lineNumbers: true,
    direction: "ltr",
    lineWrapping: true,
    indentUnit: 2,
    tabSize: 2
  });

  const checkBtn = document.getElementById("checkCodeBtn");
  const previewWrap = document.getElementById("codePreviewWrap");
  const preview = document.getElementById("codePreview");
  const result = document.getElementById("codeResult");
  const nextBtn = document.getElementById("nextBtn");

  const alreadyChecked = testSession.codeChecked[testSession.current] !== undefined;
  if (alreadyChecked) {
    updatePreview(preview, testSession.answers[testSession.current] || "", q.lang);
  }

  checkBtn.addEventListener("click", () => {
    const code = editor.getValue();
    if (!code.trim()) { toast("اكتب كود الأول"); return; }
    const isCorrect = checkCodeAnswer(code, q.keywords);
    testSession.answers[testSession.current] = code;
    testSession.codeChecked[testSession.current] = isCorrect;
    updatePreview(preview, code, q.lang);
    previewWrap.classList.remove("hidden");
    result.className = "code-result " + (isCorrect ? "correct" : "wrong");
    result.textContent = isCorrect ? "✅ الكود صح! ممكن تكمل" : "❌ الكود مش مطابق. جرّب تاني أو كمل";
    nextBtn.disabled = false;
    previewWrap.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
}

function optionHTML(t,idx,sel){
  const L=["أ","ب","ج","د"];
  return `<button class="option ${sel===idx?"selected":""}" data-idx="${idx}"><span class="option-letter">${L[idx]||(idx+1)}</span><span class="option-text">${t}</span></button>`;
}

function finishTest(){
  let correct=0;
  testSession.questions.forEach((q,i)=>{
    if(q.type==="code"){if(testSession.codeChecked[i]===true)correct++;}
    else{if(testSession.answers[i]===q.a)correct++;}
  });
  const total=testSession.questions.length;
  const pct=Math.round((correct/total)*100);
  const passed=pct>=60;
  const m=state.progress[state.currentCourse];
  if(passed){
    if(!m.passed.includes(state.currentLevel))m.passed.push(state.currentLevel);
    if(state.currentLevel+1>m.unlocked&&state.currentLevel+1<=COURSES[state.currentCourse].levels.length){
      m.unlocked=state.currentLevel+1;
    }
    saveState();
  }
  renderResult(correct,total,pct,passed);
}

function renderResult(correct,total,pct,passed){
  state.currentView="result";
  const isRetry=testSession.isRetry;
  const rev=testSession.questions.map((q,i)=>{
    if(q.type==="code"){
      const ir=testSession.codeChecked[i]===true;
      const uc=testSession.answers[i]||"لم تُجب";
      return `<div class="review-item ${ir?"right":"wrong"}"><div class="review-q">💻 ${q.q}</div><div class="review-ans">كودك: <code>${escapeHTML(uc)}</code> ${ir?"✅":"❌"}</div></div>`;
    }
    const ir=testSession.answers[i]===q.a;
    const ch=testSession.answers[i]!==null?q.o[testSession.answers[i]]:"لم تُجب";
    return `<div class="review-item ${ir?"right":"wrong"}"><div class="review-q">${q.q}</div><div class="review-ans">إجابتك: ${ch} ${ir?"✅":`❌ — الصحيح: ${q.o[q.a]}`}</div></div>`;
  }).join("");
  const isFirst=state.currentLevel===1;
  
  app.innerHTML=`${topbarHTML(true)}<div class="result-card ${passed?"result-pass":"result-fail"} fade-in"><div class="result-emoji">${passed?"🎉":"😔"}</div><div class="result-status">${passed?"مبروك، نجحت!":"للأسف، لم تجتز"}</div><div class="result-score">${pct}%</div><div class="result-msg">أجبت صحيحاً على ${correct} من ${total}. ${passed?"تم فتح المستوى التالي ✓":"تحتاج 60% على الأقل"}</div>${!passed?`<button class="btn-primary" id="retryBtn">${isRetry?"إعادة المحاولة":"اختبار بأسئلة بديلة"}</button>`:""}${passed?`<button class="btn-primary" id="nextLevelBtn">${isLastLevel()?"العودة للمسار":"المستوى التالي ←"}</button>`:""}<div class="level-nav"><button class="nav-back" id="prevLevelFromResult" ${isFirst?"disabled":""}>← السابق</button><button class="nav-home" id="backToCourseBtn">📋 القائمة</button></div><div class="review-list"><h3 style="margin-bottom:12px;font-size:1rem;">مراجعة:</h3>${rev}</div></div>`;
  
  document.querySelector(".back-btn")?.addEventListener("click",renderCourse);
  document.getElementById("backToCourseBtn").addEventListener("click",()=>{testSession=null;renderCourse();});
  document.getElementById("retryBtn")?.addEventListener("click",()=>{testSession=null;startTest(true);});
  document.getElementById("nextLevelBtn")?.addEventListener("click",()=>{testSession=null;if(isLastLevel())renderCourse();else{state.currentLevel++;renderLesson();}});
  document.getElementById("prevLevelFromResult")?.addEventListener("click",()=>{if(state.currentLevel>1){testSession=null;state.currentLevel--;renderLesson();}});
  bindTopbar();
}

function isLastLevel(){return state.currentLevel>=COURSES[state.currentCourse].levels.length;}

function topbarHTML(showBack){
  return `<div class="topbar"><div class="topbar-row"><div class="brand">${showBack?`<button class="icon-btn back-btn" title="رجوع">→</button>`:`<div class="brand-dot">⌘</div>`}<span>أكاديمية الكود</span></div><div class="topbar-actions"><button class="icon-btn" id="themeBtn" title="الوضع">${themeIcon()}</button><button class="icon-btn" id="settingsBtn" title="الإعدادات">⚙️</button></div></div></div>`;
}

function bindTopbar(){
  document.getElementById("themeBtn")?.addEventListener("click",toggleTheme);
  document.getElementById("settingsBtn")?.addEventListener("click",openSettings);
}

document.addEventListener("keydown",e=>{
  if(state.currentView!=="test"||!testSession)return;
  const q=testSession.questions[testSession.current];
  if(!q||q.type==="code")return;
  if(e.key>="1"&&e.key<="4"){const idx=parseInt(e.key,10)-1;if(idx<q.o.length){testSession.answers[testSession.current]=idx;renderTest();}}
  else if(e.key==="Enter"){if(testSession.answers[testSession.current]!==null)document.getElementById("nextBtn")?.click();}
  else if(e.key==="Backspace"){e.preventDefault();if(testSession.current>0){testSession.current--;renderTest();}}
});

(function init(){
  if(typeof COURSES==="undefined"){
    app.innerHTML=`<div style="padding:40px;text-align:center;color:#c96565"><h2>خطأ</h2><p>data.js مفقود</p></div>`;
    return;
  }
  initTheme();
  renderLogin();
})();
