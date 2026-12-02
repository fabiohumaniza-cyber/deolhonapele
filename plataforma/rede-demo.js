/* 01/12/2026 (Fabio): invented data shared by the doctor's station and the nursing station (same site, same browser).
   Nothing is sent to any server. Each service would have its own base, linked to its records and regulation. */
function st(t,e,q){ return {t:t,e:e||'pend',q:q||''}; }
function M(de,quem,t,dt,est,para){ return {de:de,quem:quem,t:t,dt:dt,est:est||'resp',para:para||(de==='med'&&/you/.test(quem)?'enf':(de==='pac'?'enf':'med'))}; }
var BASE=[
 {id:1,n:'José F.',i:64,l:'Spot · left forearm',mun:'Example municipality',cat:'ex_exames',it:'Blood count and coagulation arrived',d:9,s:'ver',ck:[st('Photo taken','ok','25 Nov'),st('Complementary exams in','ver','arrived, unchecked 9 days'),st('Treatment plan defined')],h:['25 Nov · You asked for a blood count and coagulation','22 Nov · Nursing sent the exams'],m:[M('enf','Nursing · Example health post','I asked for the exams as you requested.','24 Nov'),M('enf','Nursing · Example health post','Blood count and coagulation are attached; platelets normal.','22 Nov','aguarda')]},
 {id:2,n:'Antônio R.',i:61,l:'Pearly bump · chest',mun:'Second municipality',cat:'ex_exames',it:'Coagulation tests arrived',d:3,s:'ama',ck:[st('Photo taken','ok','20 Nov'),st('Complementary exams in','ama','arrived 3 days ago'),st('Treatment plan defined')],h:['24 Nov · You asked for exams','28 Nov · Exams arrived'],m:[M('lab','Laboratory','Coagulation tests: normal.','28 Nov','aguarda')]},
 {id:3,n:'Pedro L.',i:70,l:'Scaly lesion · ear',mun:'Example municipality',cat:'ex_exames',it:'Glucose arrived',d:1,s:'verd',ck:[st('Photo taken','ok','24 Nov'),st('Complementary exams in','ama','arrived yesterday'),st('Treatment plan defined')],h:['26 Nov · You asked for glucose before the biopsy'],m:[]},
 {id:4,n:'Helena F.',i:38,l:'Spot that grew · leg',mun:'Example municipality',cat:'ex_dermo',it:'Dermoscopy taken at the post',d:4,s:'ama',ck:[st('Photo taken','ok','20 Nov'),st('Dermoscopy taken','ok','27 Nov'),st('Treatment plan defined','ama','waiting for you 4 days')],h:['26 Nov · You asked for a dermoscopy','27 Nov · Nursing took the dermoscopy'],m:[M('enf','Nursing · Example health post','Dermoscopy done with the ball, two images.','27 Nov','aguarda')]},
 {id:5,n:'Clara V.',i:35,l:'Small regular mole · arm',mun:'Third municipality',cat:'ex_dermo',it:'Dermoscopy taken at the post',d:1,s:'verd',ck:[st('Photo taken','ok','10 Nov'),st('Dermoscopy taken','ok','30 Nov'),st('Treatment plan defined','pend','waiting for you')],h:['30 Nov · Nursing took the dermoscopy'],m:[]},
 {id:6,n:'Maria S.',i:49,l:'Lower lip',mun:'Example municipality',cat:'ex_fotos',it:'New photo: “it bled when I shaved”',d:4,s:'ama',ck:[st('Photo taken','ok','2 Sep'),st('New photo of the same lesion','ok','27 Nov'),st('Treatment plan defined','ama','waiting for you 4 days')],h:['2 Sep · You asked for a new photo in 3 months','27 Nov · The new photo arrived'],m:[M('pac','Patient','The spot bled when I shaved. I sent a new photo.','27 Nov','aguarda')]},
 {id:7,n:'Rita S.',i:41,l:'Dark mole, jagged edge · arm',mun:'Second municipality',cat:'mp_enviados',it:'Second photo with the ball',d:2,s:'verd',ck:[st('Photo taken','ok','27 Nov'),st('Second photo with the ball','pend','asked 2 days ago'),st('Treatment plan defined')],h:['29 Nov · You asked for a second photo with the ball'],m:[]},
 {id:8,n:'Carlos M.',i:72,l:'Raised lesion · scalp',mun:'Example municipality',cat:'mp_enviados',it:'Review the history with the patient',d:6,s:'ama',ck:[st('Photo taken','ok','24 Nov'),st('History reviewed with the patient','ama','asked 6 days ago'),st('Treatment plan defined')],h:['25 Nov · You asked nursing to review the lesion history'],m:[M('med','Dr. Paulo Matos','I hold another lesion of Carlos on the back; the scalp one is yours. Shall we look together?','29 Nov','aguarda')]},
 {id:9,n:'Lúcia B.',i:59,l:'Black mole, irregular · back',mun:'Example municipality',cat:'mp_devolvidos',it:'Consent signed; aspirin stopped',d:1,s:'verd',ck:[st('Photo taken','ok','18 Nov'),st('Biopsy indicated','ok','27 Nov'),st('Biopsy scheduled by the nursing team for Thu 10 Dec','ok','28 Nov'),st('Biopsy reported'),st('Treatment plan defined')],h:['27 Nov · You indicated biopsy','28 Nov · The nursing team scheduled the biopsy for Thu 10 Dec'],m:[M('enf','Nursing · Example health post','Consent signed. She stopped aspirin, with her doctor’s agreement.','30 Nov','aguarda'),M('med','Dr. Marina Alves','Please ask her to stop aspirin 7 days before, if her doctor agrees.','27 Nov')]},
 {id:10,n:'Teresa G.',i:52,l:'Regular mole · hand',mun:'Third municipality',cat:'mp_orient',it:'Advised sunscreen and self-exam',d:2,s:'verd',ck:[st('Photo taken','ok','15 Nov'),st('Guidance given','ok','29 Nov'),st('Patient confirmed','pend','2 days')],h:['29 Nov · You advised and waited for confirmation'],m:[]},
 {id:11,n:'Jorge N.',i:58,l:'Mole that grew · shoulder',mun:'Second municipality',cat:'mp_semresp',it:'Missed the biopsy session',d:10,s:'ver',ck:[st('Photo taken','ok','1 Nov'),st('Biopsy scheduled by the nursing team for 19 Nov','ok','8 Nov'),st('Came to the session','ver','missed · 10 days')],h:['19 Nov · Missed the biopsy session','24 Nov · Nursing called twice'],m:[M('enf','Nursing · Second post','We called twice. A community health agent will visit tomorrow.','29 Nov')]},
 {id:12,n:'Sônia T.',i:63,l:'Lesion that bleeds · cheek',mun:'Example municipality',cat:'bi_aguarda',it:'Punch · priority',d:3,s:'ama',ck:[st('Photo taken','ok','20 Nov'),st('Biopsy indicated','ok','28 Nov'),st('Biopsy waiting for confirmation by the nursing team','ama','3 days'),st('Biopsy reported'),st('Treatment plan defined')],h:['28 Nov · You indicated a punch biopsy, priority'],m:[]},
 {id:13,n:'Raul D.',i:66,l:'Raised mole · back',mun:'Third municipality',cat:'bi_agendada',it:'Thu 10 Dec · Dr. Paulo Matos does it',d:0,s:'verd',ck:[st('Photo taken','ok','15 Nov'),st('Biopsy indicated','ok','25 Nov'),st('Biopsy scheduled by the nursing team for Thu 10 Dec','ok','26 Nov'),st('Biopsy reported'),st('Treatment plan defined')],h:['26 Nov · The nursing team scheduled the biopsy'],m:[]},
 {id:14,n:'Sebastião N.',i:71,l:'Back of the right hand',mun:'Example municipality',cat:'bi_laudos',it:'Report signed 30 Nov · 60-day clock running',d:1,s:'ver',prazo:11,ck:[st('Photo taken','ok','2 Nov'),st('Biopsy scheduled by the nursing team for 18 Nov','ok','6 Nov'),st('Biopsy reported','ok','30 Nov'),st('Treatment plan defined','ver','60-day clock: 11 days left')],h:['18 Nov · Biopsy in the session (Dr. Paulo Matos)','30 Nov · Report signed'],m:[M('lab','Pathology','Report signed on 30 Nov. (Invented text.)','30 Nov','aguarda')]},
 {id:15,n:'Ana C.',i:47,l:'Dark spot · thigh',mun:'Second municipality',cat:'bi_laudos',it:'Report arrived 29 Nov',d:2,s:'ama',prazo:33,ck:[st('Photo taken','ok','1 Nov'),st('Biopsy reported','ok','29 Nov'),st('Treatment plan defined','ama','2 days')],h:['29 Nov · Report arrived'],m:[]},
 {id:16,n:'Bruno K.',i:29,l:'Small nodule · back',mun:'Example municipality',cat:'fu_presencial',it:'Curettage · not yet confirmed',d:6,s:'ama',ck:[st('Photo taken','ok','15 Nov'),st('In-person procedure confirmed','ama','pending 6 days')],h:['25 Nov · You asked for curettage at the session'],m:[]},
 {id:17,n:'Lia P.',i:44,l:'Regular mole · shoulder',mun:'Third municipality',cat:'fu_tempo',it:'New photo due in 12 days',d:0,s:'verd',ck:[st('Photo taken','ok','13 Sep'),st('New photo of the same lesion','pend','due in 12 days')],h:['13 Sep · You asked to watch over time: 3 months'],m:[]},
 {id:18,n:'Terezinha M.',i:68,l:'Melanoma · left leg',mun:'Example municipality',cat:'en_onco',it:'Not yet confirmed by oncology',d:26,s:'ver',prazo:26,conf:false,ck:[st('Biopsy reported','ok','2 Oct'),st('Referred to oncology','ok','5 Oct'),st('Other service confirmed','ver','not yet · 34 of 60 days used')],h:['5 Oct · Referred to oncology'],m:[]},
 {id:19,n:'Hugo E.',i:74,l:'Lesion after biopsy · nose',mun:'Second municipality',cat:'en_cir',it:'Surgery confirmed the slot',d:0,s:'verd',conf:true,ck:[st('Biopsy reported','ok','10 Nov'),st('Referred to surgery','ok','12 Nov'),st('Other service confirmed','ok','20 Nov')],h:['12 Nov · Referred to surgery','20 Nov · Surgery confirmed'],m:[]},
 {id:20,n:'Aparecida R.',i:57,l:'Lump · right collarbone',mun:'Example municipality',cat:'mp_devolvidos',it:'Your last patient: record the assessment',d:0,s:'ama',ultimo:true,ck:[st('Photos taken with the ball','ok','28 Nov'),st('Nursing check','ok','29 Nov'),st('Assessment recorded and destination given','ama','your last patient')],h:['28 Nov · Patient sent 3 photos with the ball','29 Nov · Nursing checked the case'],m:[M('med','Dr. Henrique Sales','The forearm spot has a regular border; I am asking for a new photo in 3 months. Anything on your side?','08:12','aguarda')]},
 {id:21,n:'Rosa A.',i:55,l:'Mole · neck',mun:'Example municipality',cat:'fechados',it:'Closed · reassured',d:8,s:'verd',ck:[st('Photo taken','ok','15 Nov'),st('Cycle closed','ok','23 Nov')],h:['23 Nov · Reassured and closed'],m:[]}
];

/* extra patients that only the nursing team sees for now */
BASE.push(
 {id:31,n:'Maria A.',i:54,l:'Mole that changed colour · back',mun:'Example municipality',cat:'enf_conferir',it:'New from the app · check registration and consent',d:0,s:'verd',ck:[st('Photos sent from the app','ok','today'),st('Nursing check','pend','today')],h:['today · Sent by the patient from the app'],m:[]},
 {id:32,n:'João P.',i:67,l:'Sore that does not heal · nose',mun:'Second municipality',cat:'enf_conferir',it:'Photo taken at the post · check consent',d:1,s:'ama',ck:[st('Photo taken at the post','ok','yesterday'),st('Nursing check','ama','1 day')],h:['yesterday · Photo taken by the nursing team at the post'],m:[]},
 {id:33,n:'Célia R.',i:61,l:'Dark spot · arm',mun:'Third municipality',cat:'enf_parou',it:'Started the app and stopped before the photos',d:5,s:'ama',ck:[st('Interview started','ok','26 Nov'),st('Photos with the ball','ama','stopped 5 days ago')],h:['26 Nov · Started the interview in the app'],m:[]},
 {id:34,n:'Nelson V.',i:69,l:'Raised lesion · forehead',mun:'Example municipality',cat:'bi_espera',it:'Biopsy done 20 Nov · waiting for the report',d:11,s:'ama',ck:[st('Biopsy indicated','ok','5 Nov'),st('Biopsy scheduled by the nursing team for 20 Nov','ok','8 Nov'),st('Came to the session','ok','20 Nov'),st('Biopsy reported','ama','waiting 11 days')],h:['20 Nov · Biopsy in the session (Dr. Paulo Matos)'],m:[]}
);
(function(){ function ach(id){ return BASE.filter(function(p){return p.id===id;})[0]; }
 ach(8).m.unshift(M('med','Dr. Paulo Matos','Please review the history with Carlos: did it grow in the last months? Any bleeding?','30 Nov','aguarda','enf'));
 ach(13).m.unshift(M('pac','Raul D. (patient)','Can I bring my daughter to the biopsy?','yesterday','aguarda','enf'));
 ach(18).m.unshift(M('med','Dr. Marina Alves','Any news from oncology about Terezinha? The legal clock is running.','29 Nov','aguarda','enf'));
})();
var MEDICOS=[
 {n:'Dr. Marina Alves',crm:'000001',uf:'SP',rqe:'00001',esp:'Dermatology',mun:'Example, Second, Third',bio:'Tue',ativo:true,tel:'(00) 0000-0001',mail:'marina.alves@example.org',hor:'Mon–Fri, 8–12'},
 {n:'Dr. Paulo Matos',crm:'000002',uf:'SP',rqe:'00002',esp:'Dermatology',mun:'Example, Second',bio:'Thu',ativo:true,tel:'(00) 0000-0002',mail:'paulo.matos@example.org',hor:'Tue and Thu, 13–17'},
 {n:'Dr. Henrique Sales',crm:'000003',uf:'MG',rqe:'00003',esp:'Dermatology',mun:'Third',bio:'—',ativo:true,tel:'(00) 0000-0003',mail:'henrique.sales@example.org',hor:'Wed, 8–17'},
 {n:'Dr. Lia Santos',crm:'000004',uf:'SP',rqe:'',esp:'General practice with dermatology training',mun:'Second',bio:'Thu',ativo:false,tel:'(00) 0000-0004',mail:'lia.santos@example.org',hor:'—'}
];
var SESSOES=[{dia:'Thu 10 Dec',med:'Dr. Paulo Matos',vagas:8},{dia:'Tue 15 Dec',med:'Dr. Marina Alves',vagas:8},{dia:'Thu 7 Jan',med:'Dr. Paulo Matos',vagas:8}];
(function(){ var tel=1000; BASE.forEach(function(p,k){
  if(!p.med) p.med=(p.id===8?'Dr. Paulo Matos':'Dr. Marina Alves');
  if(p.id===31||p.id===32||p.id===33) p.med='';
  p.tel=p.tel||'(00) 9'+(tel+k*37)+'-'+(4000+k*11);
  p.end=p.end||('Example street, '+(10+k*7)+' · '+p.mun);
  p.posto=p.posto||(p.mun==='Example municipality'?'Example health post':(p.mun==='Second municipality'?'Second health post':'Third health post'));
  if(p.cat==='bi_agendada'&&!p.sessao) p.sessao='Thu 10 Dec';
  if(p.id===9) p.sessao='Thu 10 Dec';
 }); })();
var CHAVE_REDE='dop_rede_demo_v1';
function redeCarrega(){ try{ var r=JSON.parse(localStorage.getItem(CHAVE_REDE)||'null'); if(r&&r.P){ r.P.forEach(function(p){ if(!p.pdfs){ var b=BASE.filter(function(x){return x.id===p.id;})[0]; if(b&&b.pdfs) p.pdfs=JSON.parse(JSON.stringify(b.pdfs)); } }); redeFichasMigra(r); if(typeof redePainelMigra==="function") redePainelMigra(r); if(r.MED) r.MED.forEach(function(m){ if(m.crm===undefined){ var b=MEDICOS.filter(function(x){return x.n===m.n;})[0]; if(b){ ['crm','uf','rqe','mail','hor'].forEach(function(k){ m[k]=b[k]; }); } } }); return r; } }catch(e){} var n0={P:JSON.parse(JSON.stringify(BASE)),F:{feito:false},MED:JSON.parse(JSON.stringify(MEDICOS)),SES:JSON.parse(JSON.stringify(SESSOES))}; redeFichasMigra(n0); redePainelMigra(n0); return n0; }
function redeSalva(R){ try{ localStorage.setItem(CHAVE_REDE,JSON.stringify(R)); }catch(e){} }

/* 01/12/2026 (Fabio): what the patient answered in the phone app, for the doctor and the nursing team to check (invented, derived from the case). */
var OPC={
 sn:['Yes','I think so','I think not','No'],
 tempo:['A few weeks','A few months','More than a year','I don’t know'],
 metades:['Equal halves','I think they are equal','I think they are different','Different halves'],
 borda:['Smooth','I think it is smooth','I think it is jagged','Jagged, like a map'],
 cor:['One colour','I think one colour','I think two or more','Two or more colours'],
 sintomas:['No','Bleeds','Itches','Hurts','Sore that does not heal'],
 elevada:['No','Yes, soft','Yes, firm when pressed'],
 foto:['None: general path','“Dark mole, almost black, round”','“Brown spot with a jagged edge, like a map”','“Dark raised mole, with volume”','“Small spot, easy to miss”'],
 monk:['1 of 10','2 of 10','3 of 10','4 of 10','5 of 10','6 of 10','7 of 10','8 of 10','9 of 10','10 of 10'],
 txt:null
};
function pessoaDe(p){ var R0=(typeof R!=='undefined'&&R)?R:null; if(!R0) return {corr:{}}; if(!R0.PES) R0.PES={}; if(!R0.PES[p.pes]) R0.PES[p.pes]={corr:{}}; return R0.PES[p.pes]; }
function perguntasApp(p){
  var ele=/raised|bump|nodule|lump/i.test(p.l), abc=(p.id%4)+1, base=fichasDe(p,(typeof R!=='undefined'&&R)?R.P:undefined)[0]||p, rf=(base.id%3)+2, monk=(base.id%6)+2;
  var L=[
   ['les','onde','Where on the body',p.l.split(' · ').pop(),'txt'],
   ['les','tempo','How long has it been there?',abc>2?'More than a year':'A few months','tempo'],
   ['les','cresceu','Has it grown?',abc>2?'Yes':'I think so','sn'],
   ['les','mudoucor','Has it changed colour?',abc>3?'Yes':'No','sn'],
   ['les','mudouforma','Has it changed shape?',abc>2?'I think so':'No','sn'],
   ['les','metades','Halves (figure)',abc>1?'Different halves':'I think they are equal','metades'],
   ['les','borda','Border (figure)',abc>2?'Jagged, like a map':'Smooth','borda'],
   ['les','cor','Colour (figure)',abc>3?'Two or more colours':'One colour','cor'],
   ['les','sintomas','Bleeds, itches, hurts?',/bleed/i.test(p.l+p.it)?'Bleeds':'No','sintomas'],
   ['les','elevada','Is it raised?',ele?'Yes, firm when pressed':'No','elevada'],
   ['les','diferente','Different from the other moles?',abc>2?'Yes':'No','sn'],
   ['les','fotoref','Reference photo chosen',abc>3?'“Brown spot with a jagged edge, like a map”':'None: general path','foto'],
   ['pes','queima','Skin that burns easily in the sun',rf>3?'Yes':'No','sn'],
   ['pes','sol','Long time in the sun (work)',rf>2?'Yes':'No','sn'],
   ['pes','bolha','Strong sunburn with blisters',rf>4?'Yes':'No','sn'],
   ['pes','familia','Skin cancer in the family',rf>3?'Yes':'No','sn'],
   ['pes','pintas','Many moles',rf>4?'Yes':'No','sn'],
   ['pes','monk','Skin tone (Monk scale)',monk+' of 10','monk'],
   ['pes','antec','Background','Hypertension; uses aspirin','txt']
  ];
  var cl=p.corr||{}, cp=pessoaDe(p).corr||{};
  return L.map(function(x){ var o={sec:x[0],k:x[1],q:x[2],a:x[3],op:x[4]}, c=(x[0]==='pes'?cp:cl)[x[1]]; if(c){ o.antes=c.antes; o.a=c.a; o.quando=c.quando; } return o; });
}
function respSim(v){ return /^(Yes|I think so|Different halves|I think they are different|Jagged|I think it is jagged|Two or more|I think two)/.test(v||''); }
function termometros(p){
  var Q={}; perguntasApp(p).forEach(function(x){ Q[x.k]=x.a; });
  var A=respSim(Q.metades)?1:0, B=respSim(Q.borda)?1:0, C=respSim(Q.cor)?1:0, D=(p.id%3===0)?1:0, E=(respSim(Q.cresceu)||respSim(Q.mudoucor)||respSim(Q.mudouforma))?1:0;
  var ele=/^Yes/.test(Q.elevada||''), efg=ele?(1+(/firm/.test(Q.elevada)?1:0)+(respSim(Q.cresceu)?1:0)):null;
  var rf=['queima','sol','bolha','familia','pintas'].filter(function(k){return Q[k]==='Yes';}).length;
  var blk=/None/.test(Q.fotoref||'None')?null:Math.min(4,(respSim(Q.borda)?1:0)+(respSim(Q.cor)?1:0)+(respSim(Q.cresceu)?1:0)+(respSim(Q.metades)?1:0));
  return {abc:A+B+C+D+E,efg:efg,rf:rf,blk:blk};
}
function termBarra(v,max){ var w=Math.round(100*v/max); return '<span style="display:inline-block;vertical-align:middle;width:90px;height:8px;border-radius:5px;background:#e7e5df;margin-left:8px;overflow:hidden"><span style="display:block;height:100%;width:'+w+'%;background:'+(v/max>=0.6?'#B23B2E':(v/max>=0.4?'#C08A1B':'#2f7a5c'))+'"></span></span>'; }
function termometrosHtml(p){
  var t=termometros(p), r=function(q,a){ return '<tr><td>'+q+'</td><td>'+a+'</td></tr>'; };
  return r('ABCDE (lesion)','<b>'+t.abc+'</b> of 5'+termBarra(t.abc,5))+
   r('EFG (lesion)',t.efg!=null?'<b>'+t.efg+'</b> of 3'+termBarra(t.efg,3):'not asked (flat lesion)')+
   r('Reference-photo block (lesion)',t.blk!=null?'<b>'+t.blk+'</b> of 4'+termBarra(t.blk,4):'no reference photo chosen')+
   r('Risk factors (person)','<b>'+t.rf+'</b> of 5'+termBarra(t.rf,5));
}
function respCel(x){ return esc(x.a)+(x.antes!=null?'<br><span class="it">corrected '+esc(x.quando||'')+' · before: '+esc(x.antes)+'</span>':''); }
function respostasHtml(p){
  var Q=perguntasApp(p);
  var al=[]; if(/bleed/i.test(p.l+p.it)) al.push('Bleeding'); if(/not heal|sore/i.test(p.l)) al.push('Sore that does not heal'); if(/grew|changed/i.test(p.l)) al.push('New or changed lesion'); if(/back|shoulder|scalp/i.test(p.l)) al.push('Blind spot: the person cannot see it'); if(/nose|cheek|lip|ear|forehead/i.test(p.l)) al.push('H zone of the face'); if(/hand|foot|nail|palm|sole/i.test(p.l)) al.push('Hand, foot or nail'); if(!al.length) al.push('No alert');
  var rv=p.rev&&p.rev.estado==='aguarda'?'<tr><td colspan="2" style="background:#FFF6E0">⏳ The nursing team asked the patient to redo '+p.rev.itens.length+' answer(s)'+(p.rev.foto?' and a new photo':'')+' on '+esc(p.rev.data)+'.</td></tr>':'';
  function sec(t,k){ return '<tr><th colspan="2">'+t+'</th></tr>'+Q.filter(function(x){return x.sec===k;}).map(function(x){ return '<tr><td>'+x.q+'</td><td>'+respCel(x)+'</td></tr>'; }).join(''); }
  if(p.rev&&(p.rev.estado==='respondido'||p.rev.estado==='reaberto')) rv+='<tr><td colspan="2" style="background:#FFF6E0">⏳ The patient sent corrections on '+esc(p.rev.resp)+'; the nursing team is checking them point by point.</td></tr>';
  if(p.rev&&p.rev.estado==='fechado') rv+='<tr><td colspan="2" style="background:#EAF5EE">✓ Corrected answers from the patient, checked by the nursing team on '+esc(p.rev.fim||'')+', arrived on '+esc(p.rev.resp)+(p.rev.term?'. Attention thermometers changed: '+esc(p.rev.term):'')+'. Any assessment made before that date was based on the earlier answers, shown under each corrected one.</td></tr>';
  if(p.decBase){ var tNow=JSON.stringify(termometros(p)); rv+='<tr><td colspan="2" style="background:#F1F0EC">Last decision on '+esc(p.decBase.dt)+', based on the answers as of that day'+(p.decBase.term!==tNow?'. <b>The answers changed after it</b> (corrected answers are shown with the earlier ones); the attention thermometers changed too.':'.')+' The thermometers only point where to look. After the nursing team has checked the answers and released the record, a thermometer may move it up the doctor’s queue; the order rule between the three thermometers is not written yet.</td></tr>'; }
  return '<table class="tab">'+rv+sec('This record · the lesion (ABCDE · EFG)','les')+sec('The person (risk factors and background · same in every record, latest answers)','pes')+
   '<tr><th colspan="2">Attention thermometers (never added together)</th></tr>'+termometrosHtml(p)+
   '<tr><th colspan="2">Alerts</th></tr>'+al.map(function(a){return '<tr><td colspan="2">⚠ '+a+'</td></tr>';}).join('')+
   '</table><p class="nota">Invented answers. The attention thermometers point where to look; they do not diagnose, are never added together and the doctor may disagree. They are the author’s counts from published instruments, not validated.</p>';
}

/* 01/12/2026 (Fabio): exam results as PDFs. The nursing team attaches them in the patient's record; the doctor opens each one and writes an observation beside it. */
(function(){ function ach(id){ return BASE.filter(function(p){return p.id===id;})[0]; }
 ach(1).pdfs=[{nome:'Complete blood count',tipo:'Laboratory exam',data:'22 Nov',por:'Nursing · Example health post',src:'../exemplos/blood_count_example.pdf',obs:[]},{nome:'Coagulation tests',tipo:'Laboratory exam',data:'22 Nov',por:'Nursing · Example health post',src:'../exemplos/coagulation_example.pdf',obs:[]}];
 ach(2).pdfs=[{nome:'Coagulation tests',tipo:'Laboratory exam',data:'28 Nov',por:'Nursing · Second health post',src:'../exemplos/coagulation_example.pdf',obs:[]}];
 ach(14).pdfs=[{nome:'Pathology report · skin biopsy',tipo:'Biopsy report',data:'30 Nov',por:'Nursing · Example health post',src:'../exemplos/biopsy_report_example.pdf',obs:[]}];
})();
function pdfsHtml(p,papel){
  var L=p.pdfs||[];
  if(!L.length) return '<p class="vazio">No exam results attached yet.'+(papel==='enf'?'':' The nursing team attaches the PDFs in the patient’s record.')+'</p>';
  return L.map(function(f,i){
    return '<div class="pdf-it"><div class="pdf-l"><span class="pdf-ic">PDF</span><div><b>'+esc(f.nome)+'</b><br><span class="it">'+esc(f.tipo)+' · '+esc(f.data)+' · attached by '+esc(f.por)+'</span><br><button class="lk" onclick="pdfAbre('+i+')">Open the PDF</button></div></div>'+
     '<div class="pdf-r">'+(f.obs||[]).map(function(o){ return '<div class="pdf-o"><b>'+esc(o.quem)+'</b> · '+esc(o.data)+'<br>'+esc(o.t)+'</div>'; }).join('')+
     (papel==='med'?'<div class="resp"><input id="po'+i+'" placeholder="Your observation on this exam"><button class="bt" onclick="pdfObs('+i+')">Save</button></div>':((f.obs||[]).length?'':'<p class="nota">The doctor’s observation appears here.</p>'))+'</div></div>';
  }).join('');
}
function pdfAbreSrc(f){ if(!f.src){ alert('Demonstration: only the file name was kept.'); return; }
  if(f.src.indexOf('data:')===0){ try{ var b=atob(f.src.split(',')[1]), u=new Uint8Array(b.length); for(var i=0;i<b.length;i++) u[i]=b.charCodeAt(i); window.open(URL.createObjectURL(new Blob([u],{type:'application/pdf'})),'_blank'); }catch(e){} }
  else window.open(f.src,'_blank','noopener'); }


/* 02/12/2026 (Fabio): one person, several records. The person's history (risk factors and background) is shared by all records
   and kept as last answered; each record (one per complaint or lesion) has its own answers, photos, cycle, queue and requests. */
var FICHAS_EXTRA=[
 {id:41,pes:5,l:'New mole · back',cat:'fu_tempo',it:'New photo due in 30 days',d:0,s:'verd',ck:[st('Photo taken','ok','10 Nov'),st('New photo of the same lesion','pend','due in 30 days')],h:['10 Nov · Second complaint sent from the app','12 Nov · Doctor: watch over time, new photo in 3 months']},
 {id:42,pes:13,l:'Rough spot · forehead',cat:'ex_fotos',it:'New photo from the app',d:2,s:'ama',ck:[st('Photo taken','ok','29 Nov'),st('Assessed by the doctor','pend','')],h:['29 Nov · Second complaint sent from the app']},
 {id:43,pes:9,l:'Dark spot · sole of the right foot',cat:'enf_conferir',it:'Second complaint from the app · check the photo',d:0,s:'ama',ck:[st('Photos sent from the app','ok','today'),st('Nursing check','pend','')],h:['Today · Second complaint sent from the app (alert: sole of the foot)']},
 {id:44,pes:2,l:'Scaly patch · back of the left hand',cat:'mp_orient',it:'Advised sunscreen; review in 6 months',d:3,s:'verd',ck:[st('Photo taken','ok','20 Nov'),st('Guidance given','ok','29 Nov')],h:['20 Nov · Second complaint sent from the app','29 Nov · Doctor: guidance and review in 6 months']}
];
function redeFichasMigra(r){
  r.P.forEach(function(p){ if(p.pes==null) p.pes=p.id; });
  FICHAS_EXTRA.forEach(function(x){
    if(r.P.some(function(p){return p.id===x.id;})) return;
    var irm=r.P.filter(function(p){return p.id===x.pes;})[0]; if(!irm) return;
    var f=JSON.parse(JSON.stringify(x));
    ['n','i','mun','tel','end','posto','med'].forEach(function(k){ if(irm[k]!==undefined) f[k]=irm[k]; });
    f.m=[]; r.P.push(f);
  });
  if(!r.PES) r.PES={};
}
function fichasDe(p,L){ L=L||(typeof P!=='undefined'?P:[]); return L.filter(function(x){return x.pes===p.pes;}).sort(function(a,b){return a.id-b.id;}); }
function fichaLetra(p,L){ var f=fichasDe(p,L), i=f.map(function(x){return x.id;}).indexOf(p.id); return String.fromCharCode(65+Math.max(i,0)); }
function fichaCod(p,L){ return 'DOP-'+(1000+p.pes)+'-'+fichaLetra(p,L); }
function fichaTag(p,L){ return fichasDe(p,L).length>1?' · Record '+fichaLetra(p,L):''; }
function fichasFaixa(p,abrirFn,L){
  var f=fichasDe(p,L); if(f.length<1) return '';
  return '<div class="fichas-faixa"><span class="ff-rot">Records of this person</span>'+f.map(function(x){
    return '<button class="ff-b'+(x.id===p.id?' on':'')+'" onclick="'+abrirFn+'('+x.id+')"><b>'+fichaLetra(x,L)+'</b> '+esc(x.l)+'<br><small>'+esc(fichaCod(x,L))+(typeof nomeCat==='function'?' · '+esc(nomeCat(x.cat)):'')+'</small></button>'; }).join('')+
   '</div><p class="nota" style="margin:2px 0 10px">The person’s history (risk factors and background) is the same in every record and shows the latest answers. Each record has its own complaint, answers, photos and cycle.</p>';
}
var FF_CSS='.fichas-faixa{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:4px 0 2px}.ff-rot{font-size:11px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:#6b6b66;margin-right:4px}.ff-b{border:1px solid #d8d6cf;background:#fff;border-radius:10px;padding:6px 10px;text-align:left;font:inherit;font-size:13px;cursor:pointer;line-height:1.25}.ff-b.on{border-color:#1f4d3a;background:#eaf3ee;box-shadow:inset 0 0 0 1px #1f4d3a}.ff-b small{color:#6b6b66}';
(function(){ try{ var st=document.createElement('style'); st.textContent=FF_CSS; document.head.appendChild(st); }catch(e){} })();

/* 02/12/2026 (Fabio, 05h46–06h41): the patient's panel and the team flow.
   Person ("mother island"): registration and history answers, shared by every record (history valid for one month).
   Record ("small island", one per complaint): lesion answers, authorisation, requests, deadlines, queue, doctor, refusal, new photo,
   biopsy consent and preparation, exams. Everything goes through the nursing team; the only exception is an informal question the
   doctor may send, which the patient answers once and the nursing team does not see. Sensitive steps (biopsy, report, referral to
   oncology or surgery, the name of the lesion) reach the patient only after the nursing team records that it told the patient.
   The attention thermometers are never shown to the patient. */
var SENS_NOME={bio:'Biopsy indicated or scheduled',laudo:'Biopsy report',onco:'Referral to oncology',cir:'Referral to surgery'};
function sensDe(p){ var c=p.cat||'', k=[];
  if(/^bi_/.test(c)) k.push('bio'); if(c==='bi_laudos') k.push('laudo'); if(c==='en_onco'){ k.push('bio','laudo','onco'); } if(c==='en_cir'){ k.push('bio','laudo','cir'); }
  return k; }
function comunicado(p,k){ return (p.com||[]).some(function(c){return c.k===k;}); }
function sensPendentes(p){ return sensDe(p).filter(function(k){return !comunicado(p,k);}); }
function tituloPac(p){ if(p.lp) return p.lp; var l=String(p.l||'');
  if(/melanoma|carcinoma|keratosis|bcc|scc|lentigo/i.test(l)) return 'Spot · '+(l.split('·')[1]||'').trim();
  if(/after biopsy/i.test(l)) return 'Lesion · '+(l.split('·')[1]||'').trim();
  return l; }
function pesCad(R0,pes){ R0.PES=R0.PES||{}; var o=R0.PES[pes]=R0.PES[pes]||{}; o.corr=o.corr||{};
  if(!o.cad){ var p=R0.P.filter(function(x){return x.pes===pes;}).sort(function(a,b){return a.id-b.id;})[0]||{};
    o.cad={n:p.n,i:p.i,tel:p.tel,end:p.end,posto:p.posto,mun:p.mun,wa:true,cel:true,falhou:false}; }
  if(!o.hist) o.hist='10 Nov';
  return o; }
function ecoSync(R0){ var eco={}; R0.P.forEach(function(p){ if(p.eco&&!eco[p.pes]) eco[p.pes]=p.eco; }); R0.P.forEach(function(p){ if(!p.eco&&eco[p.pes]) p.eco=JSON.parse(JSON.stringify(eco[p.pes])); }); }
function cadSync(R0){ ecoSync(R0); R0.P.forEach(function(p){ var c=pesCad(R0,p.pes).cad; ['n','i','tel','end','posto','mun'].forEach(function(k){ if(c[k]!==undefined) p[k]=c[k]; }); }); }
function redePainelMigra(r){
  if(!r.ecoDemo){ var t=r.P.filter(function(p){return p.id===18;})[0]; if(t&&!t.eco) t.eco={centro:{x:320,y:220},d:'2026-11-20T12:00:00',nos:[{nome:'Daughter (lives nearby)',tipo:'forte',dir:'para',x:320,y:60},{nome:'Church group',tipo:'moderado',dir:'para',x:560,y:150},{nome:'Health post',tipo:'forte',dir:'ambos',x:560,y:330},{nome:'Transport to the city',tipo:'estresse',dir:'de',x:80,y:330},{nome:'Neighbour',tipo:'fraco',dir:'nenhuma',x:80,y:150}]}; r.ecoDemo=1; }
  if(r.painelV===1) { cadSync(r); return; }
  r.P.forEach(function(p){ (p.m||[]).forEach(function(x){ if(x.de==='pac') x.para='enf'; }); pesCad(r,p.pes); if(!p.aut) p.aut={dt:(p.ck&&p.ck[0]&&p.ck[0].q)||'Nov',est:'ok'}; p.com=p.com||[]; p.ev=p.ev||[]; p.exPed=p.exPed||[]; p.qinf=p.qinf||[]; });
  var A=function(id){ return r.P.filter(function(p){return p.id===id;})[0]; };
  var com=function(id,ks,dt,como){ var p=A(id); if(p) ks.forEach(function(k){ p.com.push({k:k,como:como||'In person at the health post',dt:dt,quem:'Nurse Ana (example)'}); }); };
  com(18,['bio','laudo','onco'],'6 Oct'); com(12,['bio'],'28 Nov','By phone'); com(19,['bio','laudo','cir'],'20 Nov'); com(34,['bio'],'26 Nov'); com(14,['bio','laudo'],'29 Nov');
  var p;
  if((p=A(44))) p.aut={dt:'20 Nov',est:'ret',ret:'1 Dec'};
  if((p=A(12))) p.bio={termo:null,prep:null};
  if((p=A(5))){ p.rev={id:'R_demo5',data:'1 Dec',itens:[{k:'cor',sec:'les',q:'Does the mole have more than one colour?',op:'sn',antes:'No',obs:'In the photo there seems to be a darker part at the edge. Look again in good light.'}],foto:{obs:'Please take a new photo with the yellow dot beside the mole, without zoom.'},obs:'Thank you for sending everything. Only these two points.',estado:'aguarda',por:'enf'}; p.ev.push({dt:'1 Dec',t:'The nursing team asked you to check 1 answer and take a new photo'}); }
  if((p=A(6))){ p.qinf.push({dt:'1 Dec',t:'Hello, Maria. Does the spot on your lip bleed only when you shave, or also on its own?',resp:null}); }
  if((p=A(1))){ p.exPed.push({nome:'Blood count',por:'med',med:p.med,dt:'21 Nov',est:'conferido'},{nome:'Coagulation',por:'med',med:p.med,dt:'21 Nov',est:'conferido'}); }
  if((p=A(3))){ p.exPed.push({nome:'Fasting glucose',por:'enf',dt:'26 Nov',est:'pedido'}); }
  if((p=A(33))){ var c=pesCad(r,33).cad; c.wa=true; c.falhou=true; }
  r.painelV=1; cadSync(r);
}
var PAC_STATUS={enf_conferir:'With the nursing team: checking what you sent',enf_parou:'You started and did not finish',ex_exames:'Exams arrived; the team is looking at them',ex_dermo:'The team is looking at the closer photo taken at the health post',ex_fotos:'Your new photo arrived; the team is looking at it',
 mp_enviados:'The nursing team asked you for something',mp_devolvidos:'The nursing team is looking at what you sent',mp_orient:'Guidance given; follow what the nursing team told you',mp_semresp:'Waiting for you: the nursing team asked for something',
 fu_tempo:'Follow-up: a new photo later on',fu_presencial:'An appointment at the health post',fechados:'Closed',q_medico:'Being assessed',n_sumidos:'The nursing team is trying to reach you'};
function pacStatus(p){
  if(p.aut&&p.aut.est==='ret') return 'Authorisation withdrawn: this record was taken out of the queues';
  if(sensPendentes(p).length) return 'Your record is with the team. The nursing team will talk to you.';
  var c=p.cat||'';
  if(c==='bi_aguarda'||c==='bi_agendada') return 'Biopsy'+(p.sessao?' scheduled for '+p.sessao:' being scheduled')+(p.recusa?' · you decided not to do it':'');
  if(c==='bi_espera') return 'Biopsy done; waiting for the result';
  if(c==='bi_laudos') return 'The biopsy result arrived; the nursing team is following it';
  if(c==='en_onco') return 'Referred to oncology; the nursing team is following it';
  if(c==='en_cir') return 'Referred to surgery; the nursing team is following it';
  return PAC_STATUS[c]||'With the team';
}
var PAC_CK={'Photo taken':'You sent the photos','Photos sent from the app':'You sent the photos','Nursing check':'The nursing team checked what you sent','Complementary exams in':'The exams arrived','Dermoscopy taken':'Closer photo taken at the health post','New photo of the same lesion':'New photo of the same lesion','Second photo with the ball':'Second photo with the yellow dot','Treatment plan defined':'The team defined what to do','Assessed by the doctor':'The doctor assessed','Guidance given':'The nursing team gave you guidance'};
function pacLinha(p){
  var ev=[], sp=sensPendentes(p);
  (p.ck||[]).forEach(function(c){ if(c.e!=='ok') return; var s=/biops|report|oncolog|surg|referr/i.test(c.t); if(s&&sp.length) return; ev.push({dt:c.q,t:PAC_CK[c.t]||c.t}); });
  (p.com||[]).forEach(function(c){ ev.push({dt:c.dt,t:SENS_NOME[c.k]+': talked with you ('+c.como.toLowerCase()+') by '+c.quem}); });
  (p.ev||[]).forEach(function(e){ ev.push(e); });
  (p.qinf||[]).forEach(function(q){ ev.push({dt:q.dt,t:'The doctor sent you a question'}); if(q.resp) ev.push({dt:q.rdt,t:'You answered the doctor'}); });
  if(p.aut&&p.aut.est==='ret') ev.push({dt:p.aut.ret,t:'You withdrew the authorisation for this record'});
  return ev;
}
