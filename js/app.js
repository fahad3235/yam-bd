"use strict";
const C=window.Core;
let lang=localStorage.getItem("yam-lang")||"en";
let tab="guide";
const T={
 en:{sub:"Mete alu (Dioscorea spp.) — Bangladesh's homestead vine, offline bilingual guide",
  tabs:{guide:"Guide",species:"Species",planner:"Planner",log:"Harvest log",quiz:"Quiz"},
  warn:"Cook yam fully before eating. Never eat an unidentified wild yam — bitter kinds can be toxic. This app is an educational guide, not medical or agronomic advice.",
  nutri:"Nutrition scaler (USDA raw, reference only)",grams:"Grams of yam",calc:"Calculate",
  names:"Local names across Bangladesh",search:"Search species or names…",all:"All",main:"Main crop",food:"Food",wild:"Wild / caution",
  plan:"Planting planner",area:"Area",unit:"Unit",row:"Row spacing (ft)",plant:"Plant spacing (ft)",plantDate:"Planting date",
  planNote:"Yield scenarios are labelled by source and must not be averaged: Banglapedia ~8 kg/plant, Chaugachha growers 3–10 kg/plant, Jashore study 44.98 t/ha. Seed at ~50 g/plant (851 kg/ha ÷ 17,023 plants/ha, Jashore).",
  log:"Harvest log",place:"Place",date:"Date",kg:"Kg harvested",use:"Use (home / sale / seed)",add:"Add entry",
  empty:"No harvest entries yet. Add your first one above.",exp:"Export JSON",imp:"Import JSON",erase:"Erase all",
  quiz:"Quiz — 8 questions from the verified facts",score:"Score",best:"Best",
  foot:"Yam BD · Factory run #741 · Sources labelled on every fact · Works fully offline, zero network requests.",
  err:"Please check the highlighted values and try again.",inSeason:"April–May planting matches the Bangladesh season.",
  offSeason:"Note: Bangladesh planting is April–May; this date is outside that window.",
  harvest:"Harvest window (Jashore pattern, sown Apr–May → lifted Dec–Mar)",six:"About six months underground (Chaugachha growers)"},
 bn:{sub:"মেটে আলু (Dioscorea spp.) — বাংলাদেশের বসতবাড়ির লতা, অফলাইন দ্বিভাষিক গাইড",
  tabs:{guide:"গাইড",species:"প্রজাতি",planner:"পরিকল্পনা",log:"ফসল খাতা",quiz:"কুইজ"},
  warn:"মেটে আলু ভালো করে রান্না করে খান। অচেনা বুনো মেটে আলু কখনো খাবেন না — তিতা জাত বিষাক্ত হতে পারে। এই অ্যাপ শিক্ষামূলক গাইড, চিকিৎসা বা কৃষি পরামর্শ নয়।",
  nutri:"পুষ্টি হিসাব (USDA কাঁচা, শুধু রেফারেন্স)",grams:"মেটে আলু (গ্রাম)",calc:"হিসাব করুন",
  names:"বাংলাদেশজুড়ে স্থানীয় নাম",search:"প্রজাতি বা নাম খুঁজুন…",all:"সব",main:"প্রধান ফসল",food:"খাবার",wild:"বুনো / সতর্কতা",
  plan:"রোপণ পরিকল্পনা",area:"জমি",unit:"একক",row:"সারির দূরত্ব (ফুট)",plant:"গাছের দূরত্ব (ফুট)",plantDate:"রোপণের তারিখ",
  planNote:"ফলনের হিসাব উৎস অনুযায়ী আলাদা — গড় করবেন না: বাংলাপিডিয়া ~৮ কেজি/গাছ, চৌগাছার কৃষক ৩–১০ কেজি/গাছ, যশোর গবেষণা ৪৪.৯৮ টন/হেক্টর। বীজ ~৫০ গ্রাম/গাছ (৮৫১ কেজি/হেক্টর ÷ ১৭,০২৩ গাছ/হেক্টর, যশোর)।",
  log:"ফসল খাতা",place:"জায়গা",date:"তারিখ",kg:"তোলা কেজি",use:"ব্যবহার (বাড়ি / বিক্রি / বীজ)",add:"যোগ করুন",
  empty:"এখনো কোনো এন্ট্রি নেই। উপরে প্রথমটি যোগ করুন।",exp:"JSON রপ্তানি",imp:"JSON আমদানি",erase:"সব মুছুন",
  quiz:"কুইজ — যাচাই করা তথ্য থেকে ৮টি প্রশ্ন",score:"স্কোর",best:"সেরা",
  foot:"Yam BD · ফ্যাক্টরি রান #741 · প্রতিটি তথ্যে উৎস দেওয়া · সম্পূর্ণ অফলাইন, কোনো নেটওয়ার্ক অনুরোধ নয়।",
  err:"মানগুলো যাচাই করে আবার চেষ্টা করুন।",inSeason:"এপ্রিল–মে রোপণ বাংলাদেশের মৌসুমের সঙ্গে মেলে।",
  offSeason:"খেয়াল করুন: বাংলাদেশে রোপণ এপ্রিল–মে; এই তারিখ সেই সময়ের বাইরে।",
  harvest:"তোলার সময় (যশোরের ধরন, এপ্রিল–মে বুনে ডিসেম্বর–মার্চে তোলা)",six:"মাটির নিচে প্রায় ছয় মাস (চৌগাছার কৃষক)"}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const $=id=>document.getElementById(id);
function render(){
  const t=T[lang];
  document.documentElement.lang=lang;
  $("subtitle").textContent=t.sub;
  $("langBtn").textContent=lang==="en"?"বাংলা":"English";
  $("foot").textContent=t.foot;
  $("tabs").innerHTML=Object.keys(t.tabs).map(k=>
    `<button type="button" role="tab" data-tab="${k}" aria-selected="${tab===k}">${t.tabs[k]}</button>`).join("");
  document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{tab=b.dataset.tab;render();});
  ({guide:renderGuide,species:renderSpecies,planner:renderPlanner,log:renderLog,quiz:renderQuiz})[tab]();
}
function renderGuide(){
  const t=T[lang];
  $("app").innerHTML=`<div class="card warn"><h2>⚠</h2><p>${esc(t.warn)}</p></div>
  <div class="grid">${C.FACTS.map(f=>`<article class="card"><h3>${esc(lang==="bn"?f.tBn:f.tEn)}</h3>
    <p>${esc(lang==="bn"?f.bBn:f.bEn)}</p><p class="src">${esc(f.src)}</p></article>`).join("")}</div>
  <div class="card"><h2>${esc(t.nutri)}</h2>
    <label for="grams">${esc(t.grams)}</label><input id="grams" type="number" value="150" min="1" max="5000">
    <button class="act" id="nutriBtn" type="button">${esc(t.calc)}</button><div id="nutriOut"></div></div>`;
  $("nutriBtn").onclick=()=>{
    const r=C.nutrition(Number($("grams").value));
    $("nutriOut").innerHTML=r.error?`<div class="error">${esc(t.err)}</div>`:
    `<div class="result">${C.fmt(r.kcal,lang)} kcal · ${C.fmt(r.carb,lang)} g carb · ${C.fmt(r.fiber,lang)} g fibre · ${C.fmt(r.protein,lang)} g protein\n${C.fmt(r.potassium,lang)} mg potassium · ${C.fmt(r.vitC,lang)} mg vitamin C · ≈${C.fmt(r.cups,lang)} cup(s) cubed</div>`;
  };
}
let spFilter="all",spQuery="";
function renderSpecies(){
  const t=T[lang];
  const list=C.SPECIES.filter(s=>(spFilter==="all"||s.tag===spFilter)&&
    (s.name+" "+s.sci+" "+s.bn).toLowerCase().includes(spQuery.toLowerCase()));
  const names=C.LOCAL_NAMES.filter(n=>n.toLowerCase().includes(spQuery.toLowerCase()));
  $("app").innerHTML=`<div class="card"><h2>${esc(t.tabs.species)}</h2>
   <label for="spQ">${esc(t.search)}</label><input id="spQ" type="search" value="${esc(spQuery)}">
   <div>${["all","main","food","wild"].map(k=>`<button class="act" type="button" data-f="${k}" ${spFilter===k?"":"style=\"opacity:.55\""}>${esc(t[k])}</button>`).join("")}</div></div>
   ${list.length?list.map(s=>`<article class="card"><h3>${esc(lang==="bn"?s.bn:s.name)} — <i>${esc(s.sci)}</i></h3><p>${esc(lang==="bn"?s.dBn:s.dEn)}</p></article>`).join(""):`<p class="empty">${esc(t.empty)}</p>`}
   <div class="card"><h3>${esc(t.names)}</h3><p>${names.map(esc).join(" · ")||"—"}</p></div>`;
  $("spQ").oninput=e=>{spQuery=e.target.value;const v=e.target.value;renderSpecies();const el=$("spQ");el.focus();el.setSelectionRange(v.length,v.length);};
  document.querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>{spFilter=b.dataset.f;renderSpecies();});
}
function renderPlanner(){
  const t=T[lang];
  $("app").innerHTML=`<div class="card"><h2>${esc(t.plan)}</h2><p class="src">${esc(t.planNote)}</p>
   <label for="pArea">${esc(t.area)}</label><input id="pArea" type="number" value="1" min="0" step="any">
   <label for="pUnit">${esc(t.unit)}</label><select id="pUnit">
     <option value="decimal">decimal শতক</option><option value="bigha" selected>bigha বিঘা</option>
     <option value="acre">acre একর</option><option value="hectare">hectare হেক্টর</option></select>
   <label for="pRow">${esc(t.row)}</label><input id="pRow" type="number" value="2.5" step="0.1" min="0.5" max="30">
   <label for="pPlant">${esc(t.plant)}</label><input id="pPlant" type="number" value="2" step="0.1" min="0.5" max="30">
   <label for="pDate">${esc(t.plantDate)}</label><input id="pDate" type="date" value="2026-04-15">
   <button class="act" id="planBtn" type="button">${esc(t.calc)}</button><div id="planOut"></div></div>`;
  $("planBtn").onclick=()=>{
    const r=C.planner(Number($("pArea").value),$("pUnit").value,Number($("pRow").value),Number($("pPlant").value));
    const w=C.harvestWindow($("pDate").value);
    if(r.error||w.error){$("planOut").innerHTML=`<div class="error">${esc(t.err)}</div>`;return;}
    $("planOut").innerHTML=`<div class="result">${C.fmt(r.ha,lang)} ha · ${C.fmt(r.plants,lang)} plants · seed ≈ ${C.fmt(r.seedKg,lang)} kg
Banglapedia (~8 kg/plant): ${C.fmt(r.banglapediaKg,lang)} kg
Chaugachha growers (3–10 kg/plant): ${C.fmt(r.farmerLowKg,lang)}–${C.fmt(r.farmerHighKg,lang)} kg
Jashore study (44.98 t/ha): ${C.fmt(r.jashoreKg,lang)} kg + ${C.fmt(r.jashoreSeedKg,lang)} kg seed yam
${esc(t.harvest)}: ${w.start} → ${w.end}
${esc(t.six)}: ${w.sixMonths}
${esc(w.inSeason?t.inSeason:t.offSeason)}</div>`;
  };
}
function getLog(){try{return JSON.parse(localStorage.getItem("yam-log"))||[];}catch(e){return[];}}
function renderLog(){
  const t=T[lang],list=getLog(),s=C.logSummary(list);
  $("app").innerHTML=`<div class="card"><h2>${esc(t.log)}</h2>
   <label for="lPlace">${esc(t.place)}</label><input id="lPlace" type="text" maxlength="80">
   <label for="lDate">${esc(t.date)}</label><input id="lDate" type="date">
   <label for="lKg">${esc(t.kg)}</label><input id="lKg" type="number" min="0" step="any">
   <label for="lUse">${esc(t.use)}</label><input id="lUse" type="text" maxlength="40">
   <button class="act" id="lAdd" type="button">${esc(t.add)}</button>
   <button class="act" id="lExp" type="button">${esc(t.exp)}</button>
   <button class="ghost" id="lErase" type="button">${esc(t.erase)}</button>
   <label for="lImp">${esc(t.imp)}</label><textarea id="lImp" rows="3"></textarea>
   <button class="act" id="lImpBtn" type="button">${esc(t.imp)}</button><div id="lOut"></div></div>
   ${list.length?`<div class="card"><p>${C.fmt(s.count,lang)} · ${C.fmt(s.totalKg,lang)} kg · ${C.fmt(s.places,lang)} place(s)</p>
     <table>${list.map((e,i)=>`<tr><td>${esc(e.place)}</td><td>${esc(e.date)}</td><td>${C.fmt(e.kg,lang)} kg</td><td>${esc(e.use||"")}</td>
     <td><button class="ghost" type="button" data-del="${i}">✕</button></td></tr>`).join("")}</table></div>`
     :`<p class="empty">${esc(t.empty)}</p>`}`;
  $("lAdd").onclick=()=>{
    const today=new Date().toISOString().slice(0,10);
    const v=C.validateLog({place:$("lPlace").value,date:$("lDate").value,kg:Number($("lKg").value),use:$("lUse").value},today);
    if(v.error){$("lOut").innerHTML=`<div class="error">${esc(t.err)} (${esc(v.error)})</div>`;return;}
    const l=getLog();l.push(v.entry);localStorage.setItem("yam-log",JSON.stringify(l));renderLog();
  };
  document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{
    const l=getLog();l.splice(Number(b.dataset.del),1);localStorage.setItem("yam-log",JSON.stringify(l));renderLog();});
  $("lExp").onclick=()=>{$("lImp").value=JSON.stringify(getLog());};
  $("lImpBtn").onclick=()=>{
    try{const arr=JSON.parse($("lImp").value);if(!Array.isArray(arr))throw 0;
      const today=new Date().toISOString().slice(0,10);
      const clean=arr.map(e=>C.validateLog(e,today));
      if(clean.some(v=>v.error))throw 0;
      localStorage.setItem("yam-log",JSON.stringify(clean.map(v=>v.entry)));renderLog();
    }catch(e){$("lOut").innerHTML=`<div class="error">${esc(t.err)}</div>`;}
  };
  $("lErase").onclick=()=>{
    if(prompt("Type DELETE to erase all entries")==="DELETE"){localStorage.removeItem("yam-log");renderLog();}
  };
}
let answers=[];
function renderQuiz(){
  const t=T[lang];answers=[];
  const best=Number(localStorage.getItem("yam-best")||0);
  $("app").innerHTML=`<div class="card"><h2>${esc(t.quiz)}</h2><p class="src">${esc(t.best)}: ${C.fmt(best,lang)}/${C.fmt(C.QUIZ.length,lang)}</p></div>
  ${C.QUIZ.map((q,i)=>`<div class="card"><h3>${C.fmt(i+1,lang)}. ${esc(lang==="bn"?q.qBn:q.qEn)}</h3>
    ${(lang==="bn"?q.oBn:q.oEn).map((o,j)=>`<button class="opt" type="button" data-q="${i}" data-o="${j}">${esc(o)}</button>`).join("")}
    <p class="src" id="exp${i}"></p></div>`).join("")}<div id="quizOut"></div>`;
  document.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>{
    const i=Number(b.dataset.q),j=Number(b.dataset.o);
    if(answers[i]!==undefined)return;
    answers[i]=j;
    document.querySelectorAll(`[data-q="${i}"]`).forEach(x=>{
      x.classList.toggle("right",Number(x.dataset.o)===C.QUIZ[i].a);
      x.classList.toggle("wrong",Number(x.dataset.o)===j&&j!==C.QUIZ[i].a);});
    $("exp"+i).textContent=lang==="bn"?C.QUIZ[i].eBn:C.QUIZ[i].eEn;
    if(answers.filter(a=>a!==undefined).length===C.QUIZ.length){
      const r=C.scoreQuiz(answers);
      if(r.score>best)localStorage.setItem("yam-best",String(r.score));
      $("quizOut").innerHTML=`<div class="card result">${esc(t.score)}: ${C.fmt(r.score,lang)}/${C.fmt(r.total,lang)}</div>`;
    }
  });
}
$("langBtn").onclick=()=>{lang=lang==="en"?"bn":"en";localStorage.setItem("yam-lang",lang);render();};
render();
