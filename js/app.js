"use strict";
const C=window.AcrylicCore;
const $=id=>document.getElementById(id);
const BN_DIGITS="০১২৩৪৫৬৭৮৯";
let lang=localStorage.getItem("acrylic-bd-lang")==="bn"?"bn":"en";
let favs=new Set(JSON.parse(localStorage.getItem("acrylic-bd-favs")||"[]"));
let log=[];try{log=JSON.parse(localStorage.getItem("acrylic-bd-log")||"[]");}catch(_){log=[];}
const T={
en:{tagline:"Offline bilingual guide to acrylic fibre & sweater yarn in Bangladesh — facts, forms, yarn planner, Nm converter, intake log and quiz. No network, your data stays on this device.",
tabs:{guide:"Guide",forms:"Forms",planner:"Yarn planner",converter:"Count converter",log:"Intake log",quiz:"Quiz"},
pieces:"Garments (pieces)",gramsPerPiece:"Yarn per garment (grams)",acrylicPct:"Acrylic share (%)",lossPct:"Knitting/waste loss (%)",coneKg:"Cone weight (kg)",
calculate:"Calculate yarn",countValue:"Count value",countFrom:"From",convert:"Convert",
date:"Date",kind:"Kind",kg:"Kg",note:"Note (optional)",add:"Add entry",export:"Export JSON",import:"Import JSON",erase:"Erase all",
searchPh:"Search forms…",noForms:"No forms match. Try another search.",notBadge:"NOT acrylic",
footer:"Estimates are labelled; trade figures are commercial-data summaries, not official statistics. Verify counts, loss and prices with your yarn supplier before ordering. Run #783, Muse Project Factory.",
planOut:r=>`Garment yarn total: <b>${fmt(r.garmentKg)} kg</b> · Acrylic in garments: <b>${fmt(r.inGarment)} kg</b> · Other fibre: <b>${fmt(r.otherKg)} kg</b><br>Acrylic yarn to buy (with loss): <b>${fmt(r.input)} kg</b> · Cones: <b>${fmt(r.cones)}</b> → order <b>${r.conesWhole}</b> whole cones.`,
convOut:r=>`Nm <b>${fmt(r.nm)}</b> · Ne <b>${fmt(r.ne)}</b> · tex <b>${fmt(r.tex)}</b> · Denier <b>${fmt(r.denier)}</b>`,
err:e=>"⚠ "+e.message,added:"Entry added.",erased:"Log erased. Type DELETE to confirm next time is not needed — it is already gone.",
confirmErase:"Erase the whole intake log?",imported:n=>`Imported ${n} entries.`,best:(s,n)=>s===null?"No quiz attempt yet.":`Best score: ${s}/${n}`,
score:(s,n)=>`Score: ${s}/${n}`,next:"Next",restart:"Restart quiz",question:(i,n)=>`Question ${i} of ${n}`,totalKg:kg=>`Total logged: ${fmt(kg)} kg`,del:"Delete"},
bn:{tagline:"বাংলাদেশে অ্যাক্রিলিক তন্তু ও সোয়েটারের সুতার অফলাইন দ্বিভাষিক গাইড — তথ্য, রূপ, সুতা পরিকল্পনা, Nm কনভার্টার, ইনটেক লগ ও কুইজ। নেটওয়ার্ক লাগে না, তথ্য এই ডিভাইসেই থাকে।",
tabs:{guide:"গাইড",forms:"রূপ",planner:"সুতা পরিকল্পনা",converter:"কাউন্ট কনভার্টার",log:"ইনটেক লগ",quiz:"কুইজ"},
pieces:"পোশাক (পিস)",gramsPerPiece:"প্রতি পোশাকে সুতা (গ্রাম)",acrylicPct:"অ্যাক্রিলিকের অংশ (%)",lossPct:"বুনন/অপচয় ক্ষতি (%)",coneKg:"কোনের ওজন (কেজি)",
calculate:"সুতা হিসাব করুন",countValue:"কাউন্টের মান",countFrom:"থেকে",convert:"রূপান্তর",
date:"তারিখ",kind:"ধরন",kg:"কেজি",note:"নোট (ঐচ্ছিক)",add:"যোগ করুন",export:"JSON রপ্তানি",import:"JSON আমদানি",erase:"সব মুছুন",
searchPh:"রূপ খুঁজুন…",noForms:"কোনো রূপ মেলেনি। অন্য কিছু খুঁজুন।",notBadge:"অ্যাক্রিলিক নয়",
footer:"হিসাবগুলো অনুমান হিসেবে চিহ্নিত; বাণিজ্যিক তথ্য সরকারি পরিসংখ্যান নয়। অর্ডারের আগে সরবরাহকারীর কাছে কাউন্ট, ক্ষতি ও দাম যাচাই করুন। রান #783, Muse Project Factory।",
planOut:r=>`মোট সুতার ওজন: <b>${fmt(r.garmentKg)} কেজি</b> · পোশাকে অ্যাক্রিলিক: <b>${fmt(r.inGarment)} কেজি</b> · অন্য তন্তু: <b>${fmt(r.otherKg)} কেজি</b><br>কিনতে হবে (ক্ষতিসহ): <b>${fmt(r.input)} কেজি</b> · কোন: <b>${fmt(r.cones)}</b> → অর্ডার <b>${r.conesWhole}</b>টি পূর্ণ কোন।`,
convOut:r=>`Nm <b>${fmt(r.nm)}</b> · Ne <b>${fmt(r.ne)}</b> · টেক্স <b>${fmt(r.tex)}</b> · ডেনিয়ার <b>${fmt(r.denier)}</b>`,
err:e=>"⚠ "+e.message,added:"যোগ হয়েছে।",erased:"লগ মুছে গেছে।",
confirmErase:"পুরো ইনটেক লগ মুছবেন?",imported:n=>`${n}টি এন্ট্রি আমদানি হয়েছে।`,best:(s,n)=>s===null?"এখনো কুইজ দেওয়া হয়নি।":`সেরা স্কোর: ${fmt(s)}/${fmt(n)}`,
score:(s,n)=>`স্কোর: ${fmt(s)}/${fmt(n)}`,next:"পরের",restart:"আবার শুরু",question:(i,n)=>`প্রশ্ন ${fmt(i)} / ${fmt(n)}`,totalKg:kg=>`মোট লগ: ${fmt(kg)} কেজি`,del:"মুছুন"}
};
function fmt(n){const s=Number(n).toLocaleString("en-US",{maximumFractionDigits:2});return lang==="bn"?s.replace(/[0-9]/g,d=>BN_DIGITS[d]):s;}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function renderTabs(){
  $("tabs").innerHTML=Object.keys(T[lang].tabs).map(k=>`<button type="button" role="tab" data-tab="${k}" aria-selected="${k==="guide"}">${T[lang].tabs[k]}</button>`).join("");
  document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{
    document.querySelectorAll("#tabs button").forEach(x=>x.setAttribute("aria-selected",x===b?"true":"false"));
    document.querySelectorAll(".panel").forEach(p=>p.hidden=p.id!=="panel-"+b.dataset.tab);
  });
}
function renderFacts(){
  $("facts").innerHTML=C.FACTS.map(f=>`<article class="card"><h3>${esc(f[lang].t)}</h3><p>${esc(f[lang].b)}</p><p class="src">${esc(f[lang].s)}</p></article>`).join("");
}
function renderForms(){
  const q=$("formSearch").value.trim().toLowerCase(),kind=$("formKind").value;
  const list=C.FORMS.filter(f=>(kind==="all"||f.kind===kind)&&(!q||(f.en.n+f.en.d+f.bn.n+f.bn.d).toLowerCase().includes(q)));
  $("forms").innerHTML=list.map(f=>`<article class="card"><button class="fav" type="button" data-fav="${f.id}" aria-label="favourite">${favs.has(f.id)?"★":"☆"}</button><span class="badge${f.kind==="not"?" not":""}">${f.kind==="not"?T[lang].notBadge:f.kind}</span><h3>${esc(f[lang].n)}</h3><p>${esc(f[lang].d)}</p></article>`).join("");
  $("formsEmpty").hidden=list.length>0;$("formsEmpty").textContent=T[lang].noForms;
  document.querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>{favs.has(b.dataset.fav)?favs.delete(b.dataset.fav):favs.add(b.dataset.fav);localStorage.setItem("acrylic-bd-favs",JSON.stringify([...favs]));renderForms();});
}
function renderLog(){
  const total=log.reduce((s,e)=>s+Number(e.kg),0);
  $("logList").innerHTML=(log.length?`<p class="msg">${T[lang].totalKg(total)}</p>`:"")+log.map((e,i)=>`<div class="logRow"><span>${esc(e.date)} · ${esc(e.kind)} · ${fmt(e.kg)} kg${e.note?" · "+esc(e.note):""}</span><button type="button" data-del="${i}">${T[lang].del}</button></div>`).join("");
  document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{log.splice(Number(b.dataset.del),1);saveLog();renderLog();});
}
function saveLog(){localStorage.setItem("acrylic-bd-log",JSON.stringify(log));}
let qi=0,qScore=0,qDone=false;
function renderQuiz(){
  const best=localStorage.getItem("acrylic-bd-quiz-best");
  $("quizBest").textContent=T[lang].best(best===null?null:Number(best),C.QUIZ.length);
  if(qDone){$("quizBox").innerHTML=`<div class="result"><b>${T[lang].score(qScore,C.QUIZ.length)}</b><br><button type="button" id="qRestart">${T[lang].restart}</button></div>`;
    $("qRestart").onclick=()=>{qi=0;qScore=0;qDone=false;renderQuiz();};return;}
  const q=C.QUIZ[qi];
  $("quizBox").innerHTML=`<p class="msg">${T[lang].question(qi+1,C.QUIZ.length)}</p><h3>${esc(q.q[lang])}</h3>`+
    q.o.map((o,i)=>`<button type="button" class="quizOpt" data-i="${i}">${esc(o[lang])}</button>`).join("");
  document.querySelectorAll(".quizOpt").forEach(b=>b.onclick=()=>{
    const i=Number(b.dataset.i),right=i===q.a;
    if(right)qScore++;
    document.querySelectorAll(".quizOpt").forEach((x,j)=>{x.disabled=true;if(j===q.a)x.classList.add("correct");else if(j===i)x.classList.add("wrong");});
    const nb=document.createElement("button");nb.type="button";nb.textContent=T[lang].next;
    nb.onclick=()=>{qi++;if(qi>=C.QUIZ.length){qDone=true;const prev=Number(localStorage.getItem("acrylic-bd-quiz-best")||-1);if(qScore>prev)localStorage.setItem("acrylic-bd-quiz-best",String(qScore));}renderQuiz();};
    $("quizBox").appendChild(nb);
  });
}
function applyLang(){
  document.documentElement.lang=lang==="bn"?"bn":"en";
  $("langToggle").textContent=lang==="bn"?"English":"বাংলা";
  $("tagline").textContent=T[lang].tagline;
  $("footer").textContent=T[lang].footer;
  $("formSearch").placeholder=T[lang].searchPh;
  document.querySelectorAll("[data-i18n]").forEach(el=>el.textContent=T[lang][el.dataset.i18n]||el.dataset.i18n);
  const active=document.querySelector('#tabs button[aria-selected="true"]')?.dataset.tab||"guide";
  renderTabs();
  document.querySelectorAll("#tabs button").forEach(x=>x.setAttribute("aria-selected",x.dataset.tab===active?"true":"false"));
  document.querySelectorAll(".panel").forEach(p=>p.hidden=p.id!=="panel-"+active);
  renderFacts();renderForms();renderLog();renderQuiz();
}
$("langToggle").onclick=()=>{lang=lang==="bn"?"en":"bn";localStorage.setItem("acrylic-bd-lang",lang);applyLang();};
$("formSearch").addEventListener("input",renderForms);
$("formKind").addEventListener("change",renderForms);
$("planForm").addEventListener("submit",e=>{e.preventDefault();
  try{const r=C.planYarn($("pieces").value,$("gramsPerPiece").value,$("acrylicPct").value,$("lossPct").value,$("coneKg").value);
  $("planOut").innerHTML=T[lang].planOut(r);}catch(err){$("planOut").textContent=T[lang].err(err);}});
$("convForm").addEventListener("submit",e=>{e.preventDefault();
  try{const r=C.convertCount($("countValue").value,$("countFrom").value);
  $("convOut").innerHTML=T[lang].convOut(r);}catch(err){$("convOut").textContent=T[lang].err(err);}});
$("logForm").addEventListener("submit",e=>{e.preventDefault();
  const entry={date:$("logDate").value,kind:$("logKind").value,kg:Number($("logKg").value),note:$("logNote").value.trim()};
  const today=new Date().toISOString().slice(0,10);
  if(!C.validLogEntry(entry,today)){$("logMsg").textContent=T[lang].err(new Error("invalid entry (check date, kind, kg)"));return;}
  log.push(entry);saveLog();renderLog();$("logMsg").textContent=T[lang].added;e.target.reset();});
$("exportBtn").onclick=()=>{
  const blob=new Blob([JSON.stringify(log,null,2)],{type:"application/json"});
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="acrylic-bd-log.json";a.click();URL.revokeObjectURL(a.href);};
$("importFile").addEventListener("change",async e=>{
  const f=e.target.files[0];if(!f)return;
  try{log=C.parseImport(await f.text(),new Date().toISOString().slice(0,10));saveLog();renderLog();$("logMsg").textContent=T[lang].imported(log.length);}
  catch(err){$("logMsg").textContent=T[lang].err(err);}e.target.value="";});
$("eraseBtn").onclick=()=>{if(confirm(T[lang].confirmErase)){log=[];saveLog();renderLog();$("logMsg").textContent=T[lang].erased;}};
applyLang();
