"use strict";
const C=require("../js/core.js");
let pass=0,fail=0;
const eq=(n,a,b)=>{const ok=JSON.stringify(a)===JSON.stringify(b);ok?pass++:fail++;console.log(ok?"ok":"FAIL",n,ok?"":`got ${JSON.stringify(a)} want ${JSON.stringify(b)}`);};
const ok=(n,v)=>eq(n,!!v,true);
// data integrity
eq("8 facts",C.FACTS.length,8);
ok("facts bilingual+sourced",C.FACTS.every(f=>f.tEn&&f.tBn&&f.bEn&&f.bBn&&f.src));
eq("4 species",C.SPECIES.length,4);
ok("species fields",C.SPECIES.every(s=>s.name&&s.bn&&s.sci&&s.dEn&&s.dBn));
eq("16 local names",C.LOCAL_NAMES.length,16);
eq("8 quiz",C.QUIZ.length,8);
ok("quiz answers in range",C.QUIZ.every(q=>q.a>=0&&q.a<3&&q.oEn.length===3&&q.oBn.length===3));
// nutrition hand-verified: 150g = 1.5x per-100g
const n=C.nutrition(150);
eq("150g kcal",n.kcal,177);eq("150g potassium",n.potassium,1224);
eq("150g vitC",n.vitC,25.7);eq("150g carb",n.carb,41.8);eq("150g cups",n.cups,1);
eq("100g kcal",C.nutrition(100).kcal,118);
eq("0g error",C.nutrition(0).error,"grams");
eq("neg error",C.nutrition(-5).error,"grams");
eq("huge error",C.nutrition(99999).error,"grams");
eq("NaN error",C.nutrition(NaN).error,"grams");
// planner hand-verified: 1 bigha=0.133546ha, 2.5x2ft -> floor(1335.46/0.464515)=2874
const p=C.planner(1,"bigha",2.5,2);
eq("1 bigha ha",p.ha,0.1335);eq("1 bigha plants",p.plants,2874);
eq("seed kg",p.seedKg,143.7);eq("banglapedia kg",p.banglapediaKg,22992);
eq("farmer range",[p.farmerLowKg,p.farmerHighKg],[8622,28740]);
eq("jashore kg",p.jashoreKg,6007);
const ph=C.planner(1,"hectare",2.5,2);
ok("hectare plants ~21537",ph.plants>21000&&ph.plants<22000);
eq("jashore 1ha",ph.jashoreKg,44980);
eq("bad area",C.planner(0,"acre",2,2).error,"area");
eq("bad unit",C.planner(1,"kantha",2,2).error,"unit");
eq("bad spacing",C.planner(1,"acre",0.1,2).error,"spacing");
// harvest window: 2026-04-15 +210d=2026-11-11, +335=2027-03-16, +180=2026-10-12
const w=C.harvestWindow("2026-04-15");
eq("window start",w.start,"2026-11-11");eq("window end",w.end,"2027-03-16");
eq("six months",w.sixMonths,"2026-10-12");eq("in season",w.inSeason,true);
eq("off season",C.harvestWindow("2026-11-15").inSeason,false);
eq("bad date",C.harvestWindow("15/04/2026").error,"date");
// log validation
eq("log ok",C.validateLog({place:" Chaugachha ",date:"2026-12-20",kg:120,use:"sale"},"2026-12-25").entry.place,"Chaugachha");
eq("log no place",C.validateLog({place:"",date:"2026-12-20",kg:5},"2026-12-25").error,"place");
eq("log future",C.validateLog({place:"X",date:"2999-01-01",kg:5},"2026-12-25").error,"future");
eq("log bad kg",C.validateLog({place:"X",date:"2026-12-20",kg:-1},"2026-12-25").error,"kg");
eq("summary",C.logSummary([{place:"A",kg:10},{place:"B",kg:5.5},{place:"A",kg:2}]),{count:3,totalKg:17.5,places:2});
eq("summary empty",C.logSummary([]),{count:0,totalKg:0,places:0});
// quiz + digits
eq("quiz perfect",C.scoreQuiz(C.QUIZ.map(q=>q.a)).score,8);
eq("quiz zero",C.scoreQuiz(C.QUIZ.map(q=>(q.a+1)%3)).score,0);
eq("bn digits",C.bnDigits("741"),"৭৪১");
eq("fmt bn",C.fmt(2874,"bn"),"২,৮৭৪");
eq("fmt en",C.fmt(2874,"en"),"2,874");
console.log(`UNIT ${pass}/${pass+fail}`);
process.exit(fail?1:0);
