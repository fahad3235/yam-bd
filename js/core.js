"use strict";
/* Yam BD core: data + pure functions. No DOM, no network.
   Facts verified 2026-12-25 (Banglapedia yam/tuber-crops entries as reported,
   Islam et al. Bangladesh J. Agril. Res. 36(4) 2011, Hajong & Ghosh
   Int. J. Agril. Res. Innov. Tech. 13(1) 2023 Jashore study, USDA FDC yam raw).
   Yield figures from different sources are kept separate, never averaged. */
const FACTS=[
{tEn:"A vine, not a potato",tBn:"লতা, আলু নয়",
 bEn:"Yams are climbing vines of the genus Dioscorea (family Dioscoreaceae, about 600 species worldwide, 11–12 cultivated). The edible part is a starchy underground tuber; many kinds also hang small aerial tubers (bulbils) on the vine. In Bangladesh it is mete alu and many other local names.",
 bBn:"মেটে আলু Dioscorea গণের লতানো গাছ (Dioscoreaceae পরিবার, বিশ্বে প্রায় ৬০০ প্রজাতি, ১১–১২টি চাষ হয়)। খাওয়ার অংশ মাটির নিচের শ্বেতসার-সমৃদ্ধ কন্দ; অনেক জাতের লতায় ছোট আকাশ-কন্দও (পাতাশি) ঝোলে।",
 src:"Banglapedia, 'Yam' entry"},
{tEn:"Bangladesh's homestead crop",tBn:"বাংলাদেশের বসতবাড়ির ফসল",
 bEn:"Banglapedia describes yam in Bangladesh as mainly a homestead plant eaten as a vegetable, found all over the country but not grown commercially. BARI researchers note yams were a common vegetable here before the potato arrived and largely took their place.",
 bBn:"বাংলাপিডিয়া অনুযায়ী বাংলাদেশে মেটে আলু মূলত বসতবাড়ির গাছ, সবজি হিসেবে খাওয়া হয়; সারা দেশে পাওয়া গেলেও বাণিজ্যিকভাবে চাষ হয় না। বারি গবেষকদের মতে গোল আলু আসার আগে এটি ছিল সাধারণ সবজি।",
 src:"Banglapedia; Islam et al. 2011 (BARI PGRC)"},
{tEn:"Four species in Bangladesh",tBn:"বাংলাদেশে চার প্রজাতি",
 bEn:"Banglapedia lists D. alata, D. esculenta, D. bulbifera and D. dumetorum for Bangladesh. D. alata (greater yam) gives the largest yield, averaging about 8 kg per plant, with white/cream and sometimes pink or purple flesh; D. esculenta is smaller and tasty.",
 bBn:"বাংলাপিডিয়ায় বাংলাদেশের জন্য D. alata, D. esculenta, D. bulbifera ও D. dumetorum উল্লেখ আছে। D. alata (বড় মেটে আলু) সবচেয়ে বেশি ফলন দেয়, গড়ে গাছপ্রতি প্রায় ৮ কেজি; শাঁস সাদা/ক্রিম, কখনো গোলাপি বা বেগুনি। D. esculenta ছোট ও সুস্বাদু।",
 src:"Banglapedia, 'Tuber crops' / 'Yam' entries"},
{tEn:"BARI's 60-accession collection",tBn:"বারির ৬০টি নমুনার সংগ্রহ",
 bEn:"BARI's Plant Genetic Resources Centre characterised 60 yam accessions (59 D. alata, 1 D. bulbifera) from districts including Rangpur, Dinajpur, Bogra, Mymensingh, Dhaka, Sylhet and Chattogram. Yield per plant ranged 0.51–16.45 kg and main tuber length 5.4–66.4 cm — huge diversity in one country.",
 bBn:"বারির উদ্ভিদ জিনসম্পদ কেন্দ্র ৬০টি নমুনা (৫৯টি D. alata, ১টি D. bulbifera) বিশ্লেষণ করেছে — রংপুর, দিনাজপুর, বগুড়া, ময়মনসিংহ, ঢাকা, সিলেট, চট্টগ্রামসহ বিভিন্ন জেলা থেকে। গাছপ্রতি ফলন ০.৫১–১৬.৪৫ কেজি, প্রধান কন্দের দৈর্ঘ্য ৫.৪–৬৬.৪ সেমি।",
 src:"Islam et al., Bangladesh J. Agril. Res. 36(4):605–621, 2011"},
{tEn:"Plant in April–May, harvest in winter",tBn:"এপ্রিল–মে রোপণ, শীতে তোলা",
 bEn:"Planting is done in April or May (Baishakh) with a piece of tuber carrying one or two young buds, or with aerial bulbils. In the Jashore study, yam sown April–May was harvested December to March; Chaugachha farmers said the tuber grows about six months underground.",
 bBn:"এপ্রিল বা মে মাসে (বৈশাখে) এক-দুটি কুঁড়িসহ কন্দের টুকরো বা পাতাশি রোপণ করা হয়। যশোরের গবেষণায় এপ্রিল–মে বোনা মেটে আলু ডিসেম্বর–মার্চে তোলা হয়েছে; চৌগাছার কৃষকদের মতে কন্দ মাটির নিচে প্রায় ছয় মাস বাড়ে।",
 src:"Banglapedia; Hajong & Ghosh 2023; Amader Shomoy via Agro News Today 2021"},
{tEn:"Jashore economics (2021 fields)",tBn:"যশোরের হিসাব (২০২১-এর মাঠ)",
 bEn:"A BARI case study at Bagharpara, Jashore found average plot 0.12 ha, about 17,023 plants/ha, seed need 851 kg/ha, tuber yield 44.98 t/ha plus 2.05 t/ha seed yam, total cost Tk 123,060/ha and benefit–cost ratio 2.52. Local types included LalJhupi, KaloJhupi, Gorai, Lalteer, Altapat and Munshi; BARI yam-1 and BARI yam-2 exist but had not spread to farmers' fields.",
 bBn:"বাঘারপাড়া, যশোরে বারির কেস স্টাডিতে গড় জমি ০.১২ হেক্টর, হেক্টরে প্রায় ১৭,০২৩ গাছ, বীজ লাগে ৮৫১ কেজি/হেক্টর, ফলন ৪৪.৯৮ টন/হেক্টর ও বীজ-কন্দ ২.০৫ টন/হেক্টর, মোট খরচ ১,২৩,০৬০ টাকা/হেক্টর, লাভ-খরচ অনুপাত ২.৫২। স্থানীয় জাত: লালঝুপি, কালোঝুপি, গড়াই, লালতীর, আলতাপাত, মুন্সি; বারি মেটে আলু-১ ও -২ থাকলেও কৃষকের মাঠে ছড়ায়নি।",
 src:"Hajong & Ghosh, Int. J. Agril. Res. Innov. Tech. 13(1):72–76, 2023"},
{tEn:"Chaugachha goes commercial",tBn:"চৌগাছায় বাণিজ্যিক চাষ",
 bEn:"In Chaugachha, Jashore, farmers grew local mete alu on 85 hectares in 2021 (upazila agriculture office), training vines on trellises. Growers reported 3–10 kg per plant and Tk 45–60/kg when the market was good, with varieties Garal Lata, Machhranga (tastiest, pricier), Munshi and Dutsar — growers' own figures, not a measured budget study.",
 bBn:"চৌগাছা, যশোরে ২০২১ সালে কৃষকরা ৮৫ হেক্টরে স্থানীয় মেটে আলু চাষ করেন (উপজেলা কৃষি অফিস), মাচায় লতা তুলে। কৃষকদের মতে গাছপ্রতি ৩–১০ কেজি, ভালো বাজারে ৪৫–৬০ টাকা/কেজি; জাত গড়ল লতা, মাছরাঙা (সবচেয়ে সুস্বাদু, দাম বেশি), মুন্সি ও দুতসার — এগুলো কৃষকদের নিজের হিসাব, মাপা বাজেট গবেষণা নয়।",
 src:"Amader Shomoy field report 1 Oct 2021, via Agro News Today"},
{tEn:"Nutrition (USDA, raw)",tBn:"পুষ্টি (USDA, কাঁচা)",
 bEn:"USDA FoodData Central raw yam per 100 g: 118 kcal, 27.9 g carbohydrate, 4.1 g fibre, 1.5 g protein, 816 mg potassium and 17.1 mg vitamin C. Values vary by variety and cooking; cook yam fully before eating and treat these as reference numbers only.",
 bBn:"USDA FoodData Central অনুযায়ী কাঁচা মেটে আলু প্রতি ১০০ গ্রামে: ১১৮ কিলোক্যালরি, ২৭.৯ গ্রাম শর্করা, ৪.১ গ্রাম আঁশ, ১.৫ গ্রাম প্রোটিন, ৮১৬ মিগ্রা পটাশিয়াম ও ১৭.১ মিগ্রা ভিটামিন সি। জাত ও রান্নায় মান বদলায়; ভালো করে রান্না করে খান, এগুলো শুধু রেফারেন্স সংখ্যা।",
 src:"USDA FoodData Central, yam raw (SR Legacy 170071)"}];
const SPECIES=[
{name:"Greater yam",bn:"বড় মেটে আলু",sci:"Dioscorea alata",tag:"main",
 dEn:"Highest-yielding yam in Bangladesh, about 8 kg/plant on average (Banglapedia); BARI collection range 0.51–16.45 kg/plant. Flesh white/cream to pink/purple; anti-clockwise twining in all 59 BARI accessions.",
 dBn:"বাংলাদেশে সর্বোচ্চ ফলনশীল, গড়ে গাছপ্রতি প্রায় ৮ কেজি (বাংলাপিডিয়া); বারির সংগ্রহে ০.৫১–১৬.৪৫ কেজি/গাছ। শাঁস সাদা/ক্রিম থেকে গোলাপি/বেগুনি; বারির ৫৯টি নমুনাতেই লতা ঘড়ির কাঁটার বিপরীতে প্যাঁচায়।"},
{name:"Lesser yam",bn:"ছোট মেটে আলু",sci:"Dioscorea esculenta",tag:"food",
 dEn:"Smaller, palatable yam grown in some places in Bangladesh; listed by Banglapedia as a high yielder among tuber crops.",
 dBn:"ছোট, সুস্বাদু মেটে আলু, বাংলাদেশের কিছু জায়গায় চাষ হয়; বাংলাপিডিয়ায় কন্দ ফসলের মধ্যে বেশি ফলনশীল বলা হয়েছে।"},
{name:"Air potato",bn:"বুনো মেটে আলু",sci:"Dioscorea bulbifera",tag:"wild",
 dEn:"One of BARI's 60 accessions; clockwise twining and potato-like aerial tubers. Wild kinds can be bitter/toxic — never eat an unidentified wild yam.",
 dBn:"বারির ৬০টি নমুনার একটি; লতা ঘড়ির কাঁটার দিকে প্যাঁচায়, আকাশ-কন্দ আলুর মতো। বুনো জাত তিতা/বিষাক্ত হতে পারে — অচেনা বুনো মেটে আলু কখনো খাবেন না।"},
{name:"Bitter yam",bn:"তিতা মেটে আলু",sci:"Dioscorea dumetorum",tag:"wild",
 dEn:"Listed for Bangladesh by Banglapedia. The name says it: bitter types need expert identification and proper processing — this app does not certify any wild yam as food.",
 dBn:"বাংলাপিডিয়ায় বাংলাদেশের তালিকায় আছে। নামেই বোঝা যায়: তিতা জাত চিনতে ও প্রক্রিয়া করতে বিশেষজ্ঞ লাগে — এই অ্যাপ কোনো বুনো মেটে আলুকে খাবার বলে সার্টিফাই করে না।"}];
const LOCAL_NAMES=["mete alu মেটে আলু","gachh alu গাছ আলু","machh alu মাছ আলু","pesta alu পেস্তা আলু","mom alu মোম আলু","goichha alu গোইচ্ছা আলু","boroi alu বরই আলু","bel alu বেল আলু","chupri alu চুপড়ি আলু","maitta alu মাইত্তা আলু","macha alu মাচা আলু","pyachra alu প্যাঁচড়া আলু","gor alu গড় আলু","lema alu লেমা আলু","hatipaya হাতিপায়া","mou alu মৌ আলু"];
const NUTRI={kcal:118,carb:27.9,fiber:4.1,protein:1.5,potassium:816,vitC:17.1};
const AREA_HA={decimal:0.00404686,bigha:0.133546,acre:0.404686,hectare:1};
function isNum(x){return typeof x==="number"&&isFinite(x);}
function nutrition(grams){
  if(!isNum(grams)||grams<1||grams>5000)return{error:"grams"};
  const f=grams/100,r={grams};
  for(const k in NUTRI)r[k]=Math.round(NUTRI[k]*f*10)/10;
  r.kcal=Math.round(NUTRI.kcal*f);
  r.cups=Math.round(grams/150*10)/10;
  return r;
}
function planner(area,unit,rowFt,plantFt){
  if(!isNum(area)||area<=0||area>100000)return{error:"area"};
  if(!(unit in AREA_HA))return{error:"unit"};
  if(!isNum(rowFt)||rowFt<0.5||rowFt>30)return{error:"spacing"};
  if(!isNum(plantFt)||plantFt<0.5||plantFt>30)return{error:"spacing"};
  const ha=area*AREA_HA[unit];
  const plants=Math.floor(ha*10000/(rowFt*plantFt*0.092903));
  if(plants<1)return{error:"spacing"};
  return{ha:Math.round(ha*10000)/10000,plants,
    seedKg:Math.round(plants*0.05*10)/10,
    banglapediaKg:plants*8,
    farmerLowKg:plants*3,farmerHighKg:plants*10,
    jashoreKg:Math.round(ha*44980),
    jashoreSeedKg:Math.round(ha*2050)};
}
function addDays(iso,days){
  const d=new Date(iso+"T00:00:00Z");
  if(isNaN(d))return null;
  d.setUTCDate(d.getUTCDate()+days);
  return d.toISOString().slice(0,10);
}
function harvestWindow(plantISO){
  if(typeof plantISO!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(plantISO))return{error:"date"};
  const start=addDays(plantISO,210),end=addDays(plantISO,335),six=addDays(plantISO,180);
  if(!start)return{error:"date"};
  const month=Number(plantISO.slice(5,7));
  return{start,end,sixMonths:six,inSeason:month===4||month===5};
}
function validateLog(e,todayISO){
  if(!e||typeof e.place!=="string"||!e.place.trim()||e.place.trim().length>80)return{error:"place"};
  if(typeof e.date!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(e.date)||isNaN(new Date(e.date)))return{error:"date"};
  if(todayISO&&e.date>todayISO)return{error:"future"};
  if(!isNum(e.kg)||e.kg<=0||e.kg>100000)return{error:"kg"};
  if(e.use&&String(e.use).length>40)return{error:"use"};
  return{ok:true,entry:{place:e.place.trim(),date:e.date,kg:e.kg,use:(e.use||"").trim()}};
}
function logSummary(list){
  if(!Array.isArray(list)||!list.length)return{count:0,totalKg:0,places:0};
  const total=list.reduce((s,e)=>s+(isNum(e.kg)?e.kg:0),0);
  return{count:list.length,totalKg:Math.round(total*10)/10,
    places:new Set(list.map(e=>e.place)).size};
}
const QUIZ=[
{qEn:"Yam belongs to which genus?",qBn:"মেটে আলু কোন গণের গাছ?",oEn:["Dioscorea","Solanum","Manihot"],oBn:["Dioscorea","Solanum","Manihot"],a:0,
 eEn:"Dioscorea, family Dioscoreaceae, about 600 species.",eBn:"Dioscorea, Dioscoreaceae পরিবার, প্রায় ৬০০ প্রজাতি।"},
{qEn:"Which species yields most in Bangladesh?",qBn:"বাংলাদেশে কোন প্রজাতির ফলন সবচেয়ে বেশি?",oEn:["D. bulbifera","D. alata","D. dumetorum"],oBn:["D. bulbifera","D. alata","D. dumetorum"],a:1,
 eEn:"D. alata, about 8 kg per plant on average (Banglapedia).",eBn:"D. alata, গড়ে গাছপ্রতি প্রায় ৮ কেজি (বাংলাপিডিয়া)।"},
{qEn:"When is yam planted in Bangladesh?",qBn:"বাংলাদেশে মেটে আলু কখন রোপণ হয়?",oEn:["November–December","April–May","January"],oBn:["নভেম্বর–ডিসেম্বর","এপ্রিল–মে","জানুয়ারি"],a:1,
 eEn:"April–May (Baishakh), with a tuber piece carrying 1–2 buds.",eBn:"এপ্রিল–মে (বৈশাখ), ১–২টি কুঁড়িসহ কন্দের টুকরো দিয়ে।"},
{qEn:"How many accessions did BARI characterise?",qBn:"বারি কতটি নমুনা বিশ্লেষণ করেছে?",oEn:["12","60","300"],oBn:["১২","৬০","৩০০"],a:1,
 eEn:"60 accessions: 59 D. alata and 1 D. bulbifera.",eBn:"৬০টি: ৫৯টি D. alata ও ১টি D. bulbifera।"},
{qEn:"Jashore study tuber yield per hectare?",qBn:"যশোর গবেষণায় হেক্টরে ফলন কত?",oEn:["4.5 t","44.98 t","12 t"],oBn:["৪.৫ টন","৪৪.৯৮ টন","১২ টন"],a:1,
 eEn:"44.98 t/ha plus 2.05 t/ha seed yam (Hajong & Ghosh 2023).",eBn:"৪৪.৯৮ টন/হেক্টর ও বীজ-কন্দ ২.০৫ টন/হেক্টর (Hajong & Ghosh 2023)।"},
{qEn:"Which Chaugachha variety is tastiest and pricier?",qBn:"চৌগাছার কোন জাত সবচেয়ে সুস্বাদু ও দামি?",oEn:["Machhranga","Dutsar","Garal Lata"],oBn:["মাছরাঙা","দুতসার","গড়ল লতা"],a:0,
 eEn:"Growers said Machhranga is tastiest and fetches a higher price.",eBn:"কৃষকদের মতে মাছরাঙা সবচেয়ে সুস্বাদু ও দাম বেশি।"},
{qEn:"USDA raw yam potassium per 100 g?",qBn:"USDA অনুযায়ী কাঁচা মেটে আলুতে প্রতি ১০০ গ্রামে পটাশিয়াম?",oEn:["116 mg","816 mg","17.1 mg"],oBn:["১১৬ মিগ্রা","৮১৬ মিগ্রা","১৭.১ মিগ্রা"],a:1,
 eEn:"816 mg potassium; 17.1 mg is the vitamin C figure.",eBn:"৮১৬ মিগ্রা পটাশিয়াম; ১৭.১ মিগ্রা হলো ভিটামিন সি।"},
{qEn:"What did yam largely replace / get replaced by?",qBn:"মেটে আলুর জায়গা মূলত কোনটি নিয়েছে?",oEn:["Rice","Potato","Wheat"],oBn:["ধান","গোল আলু","গম"],a:1,
 eEn:"BARI: yam was a common vegetable before potato arrived and took its place.",eBn:"বারি: গোল আলু আসার আগে মেটে আলু ছিল সাধারণ সবজি, পরে গোল আলু তার জায়গা নেয়।"}];
function scoreQuiz(answers){
  if(!Array.isArray(answers))return{error:"answers"};
  let score=0;
  QUIZ.forEach((q,i)=>{if(answers[i]===q.a)score++;});
  return{score,total:QUIZ.length};
}
function bnDigits(s){return String(s).replace(/[0-9]/g,d=>"০১২৩৪৫৬৭৮৯"[d]);}
function fmt(n,lang){
  const s=Number(n).toLocaleString("en-IN",{maximumFractionDigits:1});
  return lang==="bn"?bnDigits(s):s;
}
const Core={FACTS,SPECIES,LOCAL_NAMES,NUTRI,AREA_HA,QUIZ,nutrition,planner,
  harvestWindow,validateLog,logSummary,scoreQuiz,bnDigits,fmt};
if(typeof module!=="undefined"&&module.exports)module.exports=Core;
if(typeof window!=="undefined")window.Core=Core;
