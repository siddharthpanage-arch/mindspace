// MINDSPACE — dark, top navigation, phone alerts, tasks with streaks
const KEY="mindspace_data";
const pad=n=>String(n).padStart(2,"0");
const ymd=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const today=()=>ymd(new Date());
const uid=()=>Date.now()+Math.floor(Math.random()*10000);
const $=id=>document.getElementById(id);
const R=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)];
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
const dateText=d=>d?new Date(d+"T00:00:00").toLocaleDateString(undefined,{weekday:"short",day:"numeric",month:"short",year:"numeric"}):"";

/* emoji prediction from the words you type */
const EMO=[["badminton|shuttle","🏸"],["swim|pool","🏊"],["water|drink|hydrat","💧"],["tea|coffee","☕"],["run|jog","🏃"],["gym|workout|exercise|lift","💪"],["yoga|stretch|meditat|mindful","🧘"],["walk|steps","🚶"],["cycl|bike","🚴"],["football|soccer","⚽"],["cricket","🏏"],["tennis","🎾"],["basketball","🏀"],["read|book","📖"],["study|revise|exam|homework|class|unit","📚"],["cod|program|dsa|python|java|arduino|web","💻"],["sleep|bed","🌙"],["wake|morning","🌅"],["cook|meal|breakfast|lunch|dinner","🍳"],["fruit|salad|diet|eat","🥗"],["vitamin|medicine|pill","💊"],["shower|bath|brush","🚿"],["clean|laundry|room","🧹"],["pray|temple","🙏"],["music|guitar|piano|sing","🎵"],["draw|paint|art|design","🎨"],["write|journal|blog","✍️"],["call|phone|mom|dad","📞"],["shop|grocer|buy","🛒"],["money|save|budget|invest|finance","💰"],["hackathon|project|build|startup","🚀"],["english|language|spanish|hindi|french","🗣️"],["video|edit","🎬"],["photo","📷"],["travel|trip","✈️"],["plant|garden","🌱"],["sugar|junk|quit|smok","🚭"],["sunlight|outside","☀️"],["email|mail","✉️"]];
const guess=t=>{t=(t||"").toLowerCase();const m=EMO.find(([k])=>new RegExp(k).test(t));return m?m[1]:null};

const starter=()=>({
  tasks:[],events:[],skills:[],projects:[],legacy:"",
  subjects:["FDALA","CTP","DELD","ESS","Artificial Intelligence","EMOS","IKS"].map((name,i)=>({id:i+1,name,note:""})),
  moods:{},day:{},sessions:{}
});
let data;try{data={...starter(),...JSON.parse(localStorage.getItem(KEY))}}catch{data=starter()}
let editing=null,page="dashboard",lastC=["",0],cal={y:new Date().getFullYear(),m:new Date().getMonth()};
function save(){localStorage.setItem(KEY,JSON.stringify(data));$("save-status").textContent="● Saved"}
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();

/* ---------- daily tasks: today's tick is kept in a list of days ---------- */
const isDaily=t=>t.repeat==="Every day";
function normalize(){data.tasks.forEach(t=>{if(isDaily(t)){t.days=t.days||[];t.due=today();t.done=t.days.includes(today())}})}
normalize();
function streakOf(t){let n=0,d=new Date();if(!(t.days||[]).includes(ymd(d)))d.setDate(d.getDate()-1);while((t.days||[]).includes(ymd(d))){n++;d.setDate(d.getDate()-1)}return n}
function streakPanel(){
  const list=data.tasks.filter(isDaily);
  const dots=t=>Array.from({length:10},(_,i)=>{const d=new Date();d.setDate(d.getDate()-(9-i));return `<i class="sd ${(t.days||[]).includes(ymd(d))?"on":""}"></i>`}).join("");
  return `<div class="panel"><h2>🔥 Streaks</h2><p class="sub">Tasks set to "Every day" build a streak. The last 10 days are shown.</p>
  ${list.map(t=>`<div class="li"><span class="em">${t.emoji||"✨"}</span><div class="tx"><b>${esc(t.title)}</b><small>${streakOf(t)} day streak</small><div class="sdots">${dots(t)}</div></div></div>`).join("")||"<p class='sub'>Add a task and set Repeat to Every day.</p>"}</div>`;
}

/* ---------- alerts (phone + laptop) ---------- */
if("serviceWorker" in navigator&&location.protocol.startsWith("http"))navigator.serviceWorker.register("sw.js").catch(()=>{});
function toast(m){const t=document.createElement("div");t.className="toast";t.textContent=m;$("toasts").appendChild(t);setTimeout(()=>t.remove(),8000)}
function beep(){try{const a=new AudioContext(),o=a.createOscillator(),g=a.createGain();o.connect(g);g.connect(a.destination);o.frequency.value=880;g.gain.setValueAtTime(.15,a.currentTime);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+.6);o.start();o.stop(a.currentTime+.6)}catch{}}
function ping(title,body){
  toast(`${title}: ${body}`);beep();
  if(!("Notification" in window)||Notification.permission!=="granted")return;
  const o={body,tag:title+body,vibrate:[200,100,200]};
  const plain=()=>{try{new Notification(title,o)}catch{}};
  if(!navigator.serviceWorker)return plain();
  navigator.serviceWorker.getRegistration().then(r=>r?r.showNotification(title,o):plain()).catch(plain);
}
function askNotify(){
  if(!("Notification" in window))return toast("This browser does not support notifications.");
  Notification.requestPermission().then(p=>{toast(p==="granted"?"Alerts are on.":"Alerts blocked. Allow notifications in site settings.");updateBtn();if(p==="granted")ping("MindSpace","Alerts are working.")});
}
function updateBtn(){if("Notification" in window&&Notification.permission==="granted")$("notify-btn").textContent="🔔 Alerts on"}
const isLate=t=>!t.done&&t.due&&t.time&&Date.now()>=new Date(t.due+"T"+t.time).getTime();
function checkDue(){
  normalize();
  const now=Date.now();let seen={};try{seen=JSON.parse(localStorage.getItem("ms_seen"))||{}}catch{}
  data.tasks.forEach(t=>{if(isLate(t)&&now-(seen[t.id]||0)>=600000){seen[t.id]=now;ping("Task overdue",`${t.title} was due at ${t.time}. Finish it now.`)}});
  localStorage.setItem("ms_seen",JSON.stringify(seen));
}

/* ---------- navigation ---------- */
function showPage(p){
  page=p;normalize();
  document.querySelectorAll("nav button").forEach(b=>b.classList.toggle("active",b.dataset.page===p));
  $("content").innerHTML=({dashboard,tasks,calendar,academics,projects,skills,legacy,settings})[p]();
  if(p==="dashboard"){
    drawTimer();const k=data.moods[today()];if(k)paintStage(k,false);
    const t=[...$("content").children].find(e=>(e.querySelector("h2")||{}).textContent==="Tasks");
    if(t)t.insertAdjacentHTML("afterend",streakPanel());
  }else if(p==="tasks")$("content").insertAdjacentHTML("beforeend",streakPanel());
}
const refresh=()=>showPage(page);

/* ---------- one list style for tasks and skills ---------- */
const rank={High:0,Normal:1,Low:2};
function row(c,x){
  let meta="";
  if(c==="tasks")meta=isDaily(x)?`Every day${x.time?" · "+esc(x.time):""}`:`${x.due?dateText(x.due):"No date"}${x.time?" · "+esc(x.time):""}`;
  if(c==="skills"&&x.by){const d=Math.ceil((new Date(x.by+"T00:00:00")-new Date(today()+"T00:00:00"))/864e5);meta=`Learn by ${dateText(x.by)} · ${x.done?"Learned":d<0?Math.abs(d)+" days late":d+" days left"}`}
  return `<div class="li ${x.done?"done":""} ${c==="tasks"&&isLate(x)?"late":""}"><input type="checkbox" ${x.done?"checked":""} onchange="tick('${c}',${x.id},this.checked)">
  <span class="em">${x.emoji||"✨"}</span><div class="tx"><b>${esc(x.title||x.name)}</b>${c==="tasks"?`<span class="tag ${x.priority}">${esc(x.priority||"Normal")}</span>`:""}${meta?`<small>${meta}</small>`:""}${x.note?`<p class="note">${esc(x.note)}</p>`:""}</div>
  <button class="dots" onclick="menu(event,'${c}',${x.id})" aria-label="More">⋯</button></div>`;
}
const sortedTasks=()=>data.tasks.slice().sort((a,b)=>(!!a.done-!!b.done)||(rank[a.priority]??1)-(rank[b.priority]??1)||(a.due||"9").localeCompare(b.due||"9")||(a.time||"").localeCompare(b.time||""));
const listPanel=(c,title,sub,items,add)=>`<div class="panel"><div class="bar"><h2>${title}</h2><button class="gold" onclick="openForm('${c}')">＋ ${add}</button></div><p class="sub">${sub}</p>${items.map(x=>row(c,x)).join("")||"<p class='sub'>Nothing here yet.</p>"}</div>`;

function tick(c,id,on){
  data[c]=data[c].map(x=>{
    if(x.id!==id)return x;
    if(c==="tasks"&&isDaily(x)){const s=new Set(x.days||[]);on?s.add(today()):s.delete(today());return{...x,days:[...s]}}
    return{...x,done:on};
  });
  normalize();save();refresh();
}
function menu(e,c,id){
  e.stopPropagation();const m=$("menu"),r=e.currentTarget.getBoundingClientRect();
  m.innerHTML=`<button onclick="openForm('${c}',${id})">✎ Edit</button><button onclick="deleteItem('${c}',${id})">🗑 Delete</button>`;
  m.style.cssText=`display:grid;top:${r.bottom+scrollY+4}px;left:${Math.max(8,Math.min(r.left,innerWidth-160))}px`;
}
document.addEventListener("click",()=>$("menu").style.display="none");
function deleteItem(c,id){if(!confirm("Delete this item?"))return;data[c]=data[c].filter(x=>x.id!==id);save();refresh()}

/* ---------- notes with Save / Unsaved ---------- */
function noteBox(key,val,ph){return `<textarea id="nb-${key}" placeholder="${ph}" oninput="unsaved('${key}')">${esc(val)}</textarea><div class="saveline"><button class="gold" onclick="saveNote('${key}')">Save</button><span class="badge" id="bd-${key}">Saved</span></div>`}
function unsaved(k){const b=$("bd-"+k);b.textContent="Unsaved changes";b.className="badge un"}
function saveNote(k){
  const v=$("nb-"+k).value;
  if(k==="legacy")data.legacy=v;else{const id=+k.split("-")[1];data.subjects=data.subjects.map(s=>s.id===id?{...s,note:v}:s)}
  save();const b=$("bd-"+k);b.textContent="Saved ✓";b.className="badge";
}

/* ---------- moods ---------- */
const ARR='<svg viewBox="0 0 24 24"><path d="M3 12h15M12 5l7 7-7 7"/></svg>';
const MOODS={
  focused:{e:"🎯",n:"Focused",c:"#7cc4ff",dur:".7s",ease:"cubic-bezier(.6,0,1,.6)",ring:"lock",msg:"Do the hardest part first, while your mind is sharp.",t:1500},
  calm:{e:"🌿",n:"Calm",c:"#7fd1b9",dur:"2.8s",ease:"ease-in-out",ring:"breathe",msg:"Learn something new or plan ahead, slowly and deeply.",t:1500},
  happy:{e:"😊",n:"Happy",c:"#f2b95c",dur:"1s",ease:"cubic-bezier(.3,1.4,.6,1)",ring:"bounce",msg:"Ride this energy and start the task you have been putting off.",t:1500},
  tired:{e:"😴",n:"Tired",c:"#a99bd6",dur:"3s",ease:"linear",ring:"sink",msg:"Do the easiest part, or study just 5 minutes, then rest.",t:300},
  stressed:{e:"😮‍💨",n:"Stressed",c:"#ff7a90",dur:"1.1s",ease:"steps(7)",ring:"shake",msg:"Breathe slowly three times, then finish one small 5-minute task.",t:300}
};
const arrows=Array.from({length:12},(_,i)=>`<i style="--a:${i*30}deg">${ARR}</i>`).join("");
function paintStage(k,play){
  const m=MOODS[k],s=$("stage");if(!s)return;
  s.style.cssText=`--c:${m.c};--dur:${m.dur};--ease:${m.ease};--ring:${m.ring}`;
  s.querySelector(".ring b").textContent=m.e;
  const t=$("mood-msg");t.textContent=`${m.e} ${m.msg}`;t.classList.remove("show");
  document.querySelectorAll(".moods button").forEach(b=>b.classList.toggle("on",b.dataset.m===k));
  s.classList.remove("go");if(play){void s.offsetWidth;s.classList.add("go");void t.offsetWidth;t.classList.add("show")}
}
/* full-screen effect per mood */
const CONF=["#3ee0c5","#7fd1b9","#ff7a90","#7cc4ff","#f2b95c","#c9a7ff"];
const side=()=>Math.random()<.5;
const FXS={
  focused:()=>({h:ARR,k:"across",c:"lr",d:R(.9,1.7),s:R(18,32),w:R(0,2.2),col:pick(["#7cc4ff","#b3e1ff"])}),   // arrows fly left to right
  calm:()=>({h:"🍃",k:"leaf",d:R(6,9),s:R(22,34),w:R(0,3)}),
  happy:i=>i%4?{h:"",k:"conf",d:R(2.6,4.2),s:R(8,13),w:R(0,1.8),bg:pick(CONF)}:{h:pick(["🎈","✨","🎉","😊"]),k:"rise",c:"up",d:R(4,6),s:R(26,38),w:R(0,2.5)},
  tired:()=>{const l=side();return{h:pick(["💤","😴","🌙","⭐"]),k:l?"across":"acrossL",c:l?"lr":"rl",d:R(6,9),s:R(22,34),w:R(0,3)}},
  stressed:()=>{const l=side();return{h:pick(["💨","☁️","🫧"]),k:l?"across":"acrossL",c:l?"lr":"rl",d:R(3.5,5.5),s:R(24,40),w:R(0,3)}}
};
const FXN={focused:46,calm:36,happy:64,tired:16,stressed:20};
let fxT;
function burst(k){
  const box=$("fx");clearTimeout(fxT);
  box.innerHTML=Array.from({length:FXN[k]},(_,i)=>{const p=FXS[k](i);
    return `<span class="${p.c||""}" style="--x:${R(0,96)}%;--y:${R(3,94)}%;--wy:${R(-90,90)}px;--s:${p.s}px;--d:${p.d}s;--w:${p.w}s;--k:${p.k};--sw:${R(-70,70)}px;${p.bg?`background:${p.bg};width:${p.s}px;height:${p.s*1.5}px;border-radius:2px;`:""}${p.col?`color:${p.col}`:""}">${p.h}</span>`}).join("");
  fxT=setTimeout(()=>box.innerHTML="",13000);
}
function setMood(k){data.moods[today()]=k;save();paintStage(k,true);burst(k);if(!T.run)setTimer("Focus",MOODS[k].t)}

/* ---------- focus timer ---------- */
const T={mode:"Focus",len:1500,left:1500,end:0,run:false};
function setTimer(m,s){T.mode=m;T.len=T.left=s;T.run=false;drawTimer()}
function toggleTimer(){if(T.run){T.run=false;T.left=Math.max(0,Math.ceil((T.end-Date.now())/1000))}else{T.run=true;T.end=Date.now()+T.left*1000}drawTimer()}
function drawTimer(){
  const t=$("t-time");if(!t)return;
  const l=T.run?Math.max(0,Math.ceil((T.end-Date.now())/1000)):T.left;
  t.textContent=`${pad(Math.floor(l/60))}:${pad(l%60)}`;
  $("t-ring").style.strokeDashoffset=(2*Math.PI*84)*(1-l/T.len);
  $("t-go").textContent=T.run?"Pause":"Start";
  $("t-label").textContent=`${T.mode} · sessions today: ${data.sessions[today()]||0}`;
  document.querySelectorAll(".presets button").forEach(b=>b.classList.toggle("on",+b.dataset.s===T.len&&b.dataset.k===T.mode));
}
setInterval(()=>{
  if(T.run&&Math.ceil((T.end-Date.now())/1000)<=0){
    T.run=false;T.left=T.len;if(T.mode==="Focus"){data.sessions[today()]=(data.sessions[today()]||0)+1;save()}
    ping(T.mode+" finished",T.mode==="Focus"?"Great work. Take a short break.":"Break over. Back to it.");
  }
  drawTimer();
},500);
const timerPanel=()=>`<div class="panel timer"><h2>Focus Timer</h2>
  <div class="presets">${[["Focus",1500,"25m Focus"],["Focus",3600,"1h Focus"],["Focus",7200,"2h Focus"],["Break",300,"5m Break"],["Break",900,"15m Break"]].map(p=>`<button data-k="${p[0]}" data-s="${p[1]}" onclick="setTimer('${p[0]}',${p[1]})">${p[2]}</button>`).join("")}</div>
  <div class="dial"><svg viewBox="0 0 190 190" width="190" height="190"><circle class="bg" cx="95" cy="95" r="84"/><circle id="t-ring" class="fg" cx="95" cy="95" r="84" stroke-dasharray="${2*Math.PI*84}" stroke-dashoffset="0"/></svg><div id="t-time">25:00</div></div>
  <div><button class="gold" id="t-go" onclick="toggleTimer()">Start</button> <button class="ghost" onclick="setTimer(T.mode,T.len)">Reset</button></div><small id="t-label" style="color:var(--mu)"></small></div>`;

/* ---------- pages ---------- */
function setDay(k,v){data.day[today()]={...data.day[today()],[k]:v};save()}
function dashboard(){
  const d=data.day[today()]||{};
  return `
  <div class="panel"><h2>🎯 Top priority today</h2><p class="sub">The one thing that makes today a win.</p><input style="margin-bottom:0" value="${esc(d.top)}" placeholder="What matters most today?" oninput="setDay('top',this.value)"></div>
  <div class="panel"><h2>How are you feeling?</h2><p class="sub">Pick a mood and get your focus for the next hour.</p>
    <div class="moods">${Object.entries(MOODS).map(([k,m])=>`<button data-m="${k}" style="--c:${m.c}" onclick="setMood('${k}')">${m.e} ${m.n}</button>`).join("")}</div>
    <p class="mood-msg" id="mood-msg"></p>
    <div class="stage" id="stage">${arrows}<div class="ring"><b>✦</b></div></div></div>
  ${listPanel("tasks","Tasks","Highest priority first. Tick to cross out, use ⋯ to edit or delete.",sortedTasks().slice(0,8),"Task")}
  ${timerPanel()}
  <div class="panel"><h2>Daily study note</h2><p class="sub">Saved automatically.</p><textarea maxlength="500" style="margin-bottom:4px" oninput="setDay('note',this.value);this.nextElementSibling.textContent=this.value.length+' / 500'">${esc(d.note)}</textarea><small style="color:var(--mu)">${(d.note||"").length} / 500</small></div>`;
}
const tasks=()=>listPanel("tasks","All tasks","Add a time and you get an alert every 10 minutes until it is done.",sortedTasks(),"Add task");
const skills=()=>listPanel("skills","Skill tracker","Skills you want to learn, with the date you want to learn them by.",data.skills.slice().sort((a,b)=>(a.by||"9").localeCompare(b.by||"9")),"Add skill");
function academics(){
  return `<div class="panel"><div class="bar"><h2>Subjects</h2><button class="gold" onclick="openForm('subjects')">＋ Add subject</button></div><p class="sub">Write what you completed, like Unit 1 and Unit 2, then press Save.</p>
  <div class="grid2">${data.subjects.map(s=>`<div class="card"><div class="bar"><h3>${esc(s.name)}</h3><button class="dots" onclick="menu(event,'subjects',${s.id})">⋯</button></div>${noteBox("s-"+s.id,s.note,"What did you complete?")}</div>`).join("")}</div></div>`;
}
const projects=()=>`<div class="panel"><div class="bar"><h2>Projects</h2><button class="gold" onclick="openForm('projects')">＋ Add project</button></div><p class="sub">Your ideas turned into real work.</p>
  ${data.projects.map(p=>`<div class="li"><span class="em">🚀</span><div class="tx"><b>${esc(p.name)}</b><small>${esc(p.description)}</small>${p.members?`<p class="note">Members: ${esc(p.members)}</p>`:""}</div><button class="dots" onclick="menu(event,'projects',${p.id})">⋯</button></div>`).join("")||"<p class='sub'>Add your first project.</p>"}</div>`;
const legacy=()=>`<div class="panel"><h2>My $1 Million Company</h2><p class="sub">Paste or write everything about it here: the idea, the plan, the steps. Press Save when done.</p>${noteBox("legacy",data.legacy,"Write your company plan here...")}</div>`;
const settings=()=>`<div class="panel"><h2>Settings & Data</h2><p class="sub">Everything is saved in this browser on this device. Phone and laptop each keep their own data, so use Export on one and Restore on the other to move it.</p>
  <h3>Alerts</h3><p class="sub">Allow notifications for task reminders.</p><button class="ghost" onclick="askNotify()">🔔 Turn on alerts</button><hr>
  <h3>Backup</h3><p class="sub">Download your data as a file.</p><button class="gold" onclick="exportData()">Export backup</button><hr>
  <h3>Restore</h3><input type="file" id="import-file" accept=".json"><button class="ghost" onclick="importData()">Restore data</button><hr>
  <h3>Reset</h3><button class="ghost" onclick="resetData()">Reset all data</button></div>`;

/* ---------- calendar: dates and weeks only; double-click a day to add ---------- */
function moveMonth(n){cal.m+=n;if(cal.m>11){cal.m=0;cal.y++}if(cal.m<0){cal.m=11;cal.y--}refresh()}
function dayClick(k){const n=Date.now();if(lastC[0]===k&&n-lastC[1]<400)openDay(k);lastC=[k,n]}
function calendar(){
  const first=new Date(cal.y,cal.m,1).getDay(),n=new Date(cal.y,cal.m+1,0).getDate();let c="";
  for(let i=0;i<first;i++)c+="<span></span>";
  for(let d=1;d<=n;d++){const k=`${cal.y}-${pad(cal.m+1)}-${pad(d)}`;c+=`<button class="day ${k===today()?"now":""}" onclick="dayClick('${k}')">${d}${data.events.some(e=>e.date===k)?"<u></u>":""}</button>`}
  return `<div class="panel"><div class="calhead"><button class="ghost" onclick="moveMonth(-1)">‹</button><h2>${new Date(cal.y,cal.m,1).toLocaleDateString(undefined,{month:"long",year:"numeric"})}</h2><button class="ghost" onclick="moveMonth(1)">›</button></div>
  <div class="cal">${["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(w=>`<span class="wd">${w}</span>`).join("")}${c}</div><p class="sub" style="margin:16px 0 0">Double-click a day to add an event, time and note.</p></div>`;
}
function openDay(k){
  editing=null;$("item-form").dataset.c="events";$("form-title").textContent=dateText(k);
  const ev=data.events.filter(e=>e.date===k).sort((a,b)=>(a.time||"").localeCompare(b.time||""));
  $("form-fields").innerHTML=ev.map(e=>`<div class="li"><span class="em">🗓</span><div class="tx"><b>${esc(e.title)}</b><small>${esc(e.time||"All day")}</small>${e.note?`<p class="note">${esc(e.note)}</p>`:""}</div><button type="button" class="dots" onclick="delEvent(${e.id},'${k}')">🗑</button></div>`).join("")
   +`<input type="hidden" name="date" value="${k}"><label>Event</label><input name="title" required placeholder="e.g. Hackathon"><label>Time</label><input name="time" type="time"><label>Note or memory</label><textarea name="note"></textarea>`;
  $("modal").classList.add("show");
}
function delEvent(id,k){data.events=data.events.filter(e=>e.id!==id);save();refresh();openDay(k)}

/* ---------- forms ---------- */
const F={
  tasks:["task",[["title","What needs doing?","text"],["priority","Priority","select","High,Normal,Low"],["due","Date","date"],["time","Alert time","time"],["repeat","Repeat (Every day builds a streak)","select","Once,Every day"],["note","Note","textarea"]]],
  skills:["skill",[["name","Skill","text"],["by","Learn it by","date"],["note","Note","textarea"]]],
  subjects:["subject",[["name","Subject","text"]]],
  projects:["project",[["name","Project","text"],["description","Description","textarea"],["members","Members","text"]]]
};
function openForm(c,id=null){
  editing=id;const old=id?data[c].find(x=>x.id===id):{};
  $("item-form").dataset.c=c;$("form-title").textContent=(id?"Edit ":"Add ")+F[c][0];
  $("form-fields").innerHTML=F[c][1].map(([n,l,k,o])=>{
    const v=old?.[n]??(n==="due"?today():n==="priority"?"Normal":"");
    return `<label>${l}</label>`+(k==="textarea"?`<textarea name="${n}">${esc(v)}</textarea>`
      :k==="select"?`<select name="${n}">${o.split(",").map(x=>`<option ${x===v?"selected":""}>${x}</option>`).join("")}</select>`
      :`<input name="${n}" type="${k}" value="${esc(v)}" ${n==="title"||n==="name"?"required":""}>`)}).join("");
  $("modal").classList.add("show");const f=$("form-fields").querySelector("input,textarea");if(f)f.focus();
}
function closeForm(){$("modal").classList.remove("show");editing=null}
$("modal").addEventListener("click",e=>{if(e.target.id==="modal")closeForm()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeForm()});
$("item-form").addEventListener("submit",e=>{
  e.preventDefault();const c=e.target.dataset.c,obj=Object.fromEntries(new FormData(e.target).entries());
  if(c==="events")data.events.push({id:uid(),...obj});
  else{
    const old=editing?data[c].find(x=>x.id===editing):{};
    if(c==="tasks"||c==="skills")obj.emoji=guess(obj.title||obj.name)||old.emoji||{tasks:"📌",skills:"🎯"}[c];
    if((c==="tasks"||c==="skills")&&!editing)obj.done=false;
    if(editing)data[c]=data[c].map(x=>x.id===editing?{...x,...obj}:x);else data[c].push({id:uid(),...obj});
  }
  normalize();save();closeForm();refresh();
});

/* ---------- data ---------- */
function exportData(){const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:"application/json"}));a.download="mindspace-backup.json";a.click();URL.revokeObjectURL(a.href)}
function importData(){
  const f=$("import-file").files[0];if(!f)return alert("Choose a backup file first.");
  const r=new FileReader();
  r.onload=()=>{try{const i=JSON.parse(r.result);if(!Array.isArray(i.tasks))throw Error();data={...starter(),...i};normalize();save();refresh();alert("Backup restored.")}catch{alert("Invalid MindSpace backup file.")}};
  r.readAsText(f);
}
function resetData(){if(!confirm("Erase all saved data in this browser?"))return;localStorage.removeItem(KEY);data=starter();save();showPage("dashboard")}

document.querySelectorAll("nav button").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.page)));
$("today").textContent=new Date().toLocaleDateString(undefined,{weekday:"long",day:"numeric",month:"long"});
updateBtn();checkDue();setInterval(checkDue,20000);showPage("dashboard");
/* ===== update: real arrows, more emojis, spaced leaves ===== */
const REAL='<svg class="ar" viewBox="0 0 140 20"><rect x="14" y="8.6" width="102" height="2.8" rx="1.4" fill="#c9a36a"/><rect x="14" y="8.6" width="102" height="1" fill="#e6c996"/><polygon points="0,1 24,8.3 24,10 9,10" fill="#d9534f"/><polygon points="0,19 24,11.7 24,10 9,10" fill="#d9534f"/><polygon points="9,10 24,8.8 24,11.2" fill="#f1f1f1"/><polygon points="114,3 140,10 114,17 119,10" fill="#c4cdd3"/><polygon points="119,10 114,3 140,10" fill="#eef3f6"/></svg>';
FXS.focused=()=>({h:REAL,k:"across",c:"lr",d:R(.9,1.7),s:R(20,34),w:R(0,2.2)});
FXS.calm=()=>({h:"🍃",k:"leaf",d:R(8,11),s:R(22,34),w:R(0,9)});
Object.assign(FXN,{focused:40,calm:36,tired:32,stressed:40});
function burst(k){
  const box=$("fx"),n=FXN[k],cols=[...Array(n).keys()].sort(()=>Math.random()-.5);
  clearTimeout(fxT);
  box.innerHTML=Array.from({length:n},(_,i)=>{const p=FXS[k](i);
    const x=k==="calm"?(cols[i]+R(.2,.8))/n*94:R(0,96);
    return `<span class="${p.c||""}" style="--x:${x}%;--y:${R(3,94)}%;--wy:${R(-90,90)}px;--s:${p.s}px;--d:${p.d}s;--w:${p.w}s;--k:${p.k};--sw:${R(-70,70)}px;${p.bg?`background:${p.bg};width:${p.s}px;height:${p.s*1.5}px;border-radius:2px;`:""}">${p.h}</span>`}).join("");
  fxT=setTimeout(()=>box.innerHTML="",22000);
}
/* ===== day / night mode ===== */
function applyTheme(t){
  document.documentElement.classList.toggle("day",t==="day");
  const b=$("theme-btn");if(b)b.textContent=t==="day"?"🌙 Night":"☀️ Day";
  const m=document.querySelector('meta[name="theme-color"]');if(m)m.content=t==="day"?"#eef3f6":"#060b12";
}
function toggleTheme(){
  const t=document.documentElement.classList.contains("day")?"night":"day";
  localStorage.setItem("mindspace_theme",t);applyTheme(t);
}
(()=>{
  const b=document.createElement("button");
  b.id="theme-btn";b.className="ghost";b.onclick=toggleTheme;
  document.querySelector(".top-actions").appendChild(b);
  applyTheme(localStorage.getItem("mindspace_theme")||"night");
})();
/* ===== safer saving ===== */
function save(){
  const s=JSON.stringify(data),st=$("save-status");
  try{
    localStorage.setItem(KEY,s);
    localStorage.setItem(KEY+"_bak",s);          // second copy
    st.textContent="● Saved";st.style.color="";
  }catch(e){
    st.textContent="⚠ NOT saved";st.style.color="#ff7a90";st.style.display="block";
    toast("Could not save. Use a normal (not private) Chrome tab, not WhatsApp or Instagram's built-in browser.");
  }
}
// save again whenever you leave or switch away from the page
addEventListener("pagehide",save);
document.addEventListener("visibilitychange",()=>{if(document.hidden)save()});
// if the main copy is missing but the backup copy exists, bring it back
(()=>{try{
  const main=localStorage.getItem(KEY),bak=localStorage.getItem(KEY+"_bak");
  if(!main&&bak){data={...starter(),...JSON.parse(bak)};normalize();refresh();toast("Your data was restored from the backup copy.")}
}catch{}})();
