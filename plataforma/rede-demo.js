/* 01/12/2026 (Fabio): invented data shared by the doctor's station and the nursing station (same site, same browser).
   Nothing is sent to any server. Each service would have its own base, linked to its records and regulation. */
function st(t,e,q){ return {t:t,e:e||'pend',q:q||''}; }
function M(de,quem,t,dt,est,para){ return {de:de,quem:quem,t:t,dt:dt,est:est||'resp',para:para||(de==='med'&&/you/.test(quem)?'enf':'med')}; }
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
function redeCarrega(){ try{ var r=JSON.parse(localStorage.getItem(CHAVE_REDE)||'null'); if(r&&r.P){ r.P.forEach(function(p){ if(!p.pdfs){ var b=BASE.filter(function(x){return x.id===p.id;})[0]; if(b&&b.pdfs) p.pdfs=JSON.parse(JSON.stringify(b.pdfs)); } }); if(r.MED) r.MED.forEach(function(m){ if(m.crm===undefined){ var b=MEDICOS.filter(function(x){return x.n===m.n;})[0]; if(b){ ['crm','uf','rqe','mail','hor'].forEach(function(k){ m[k]=b[k]; }); } } }); return r; } }catch(e){} return {P:JSON.parse(JSON.stringify(BASE)),F:{feito:false},MED:JSON.parse(JSON.stringify(MEDICOS)),SES:JSON.parse(JSON.stringify(SESSOES))}; }
function redeSalva(R){ try{ localStorage.setItem(CHAVE_REDE,JSON.stringify(R)); }catch(e){} }

/* 01/12/2026 (Fabio): what the patient answered in the phone app, for the doctor and the nursing team to check (invented, derived from the case). */
function respostasHtml(p){
  var ele=/raised|bump|nodule|lump/i.test(p.l), abc=(p.id%4)+1, efg=ele?2:null, rf=(p.id%3)+2, monk=(p.id%6)+2;
  var al=[]; if(/bleed/i.test(p.l+p.it)) al.push('Bleeding'); if(/not heal|sore/i.test(p.l)) al.push('Sore that does not heal'); if(/grew|changed/i.test(p.l)) al.push('New or changed lesion'); if(/back|shoulder|scalp/i.test(p.l)) al.push('Blind spot: the person cannot see it'); if(/nose|cheek|lip|ear|forehead/i.test(p.l)) al.push('H zone of the face'); if(/hand|foot|nail|palm/i.test(p.l)) al.push('Hand, foot or nail'); if(!al.length) al.push('No alert');
  function r(q,a){ return '<tr><td>'+q+'</td><td>'+a+'</td></tr>'; }
  return '<table class="tab"><tr><th colspan="2">The lesion (ABCDE · EFG)</th></tr>'+
   r('Where on the body',p.l.split(' · ').pop())+r('How long has it been there?',abc>2?'More than a year':'A few months')+
   r('Has it grown?',abc>2?'Yes':'I think so')+r('Has it changed colour?',abc>3?'Yes':'No')+r('Has it changed shape?',abc>2?'I think so':'No')+
   r('Halves (figure)',abc>1?'Different halves':'I think they are equal')+r('Border (figure)',abc>2?'Jagged, like a map':'Smooth')+r('Colour (figure)',abc>3?'Two or more colours':'One colour')+
   r('Bleeds, itches, hurts?',/bleed/i.test(p.l+p.it)?'Bleeds':'No')+r('Is it raised?',ele?'Yes, firm when pressed':'No')+r('Different from the other moles?',abc>2?'Yes':'No')+
   r('Reference photo chosen',abc>3?'“Brown spot with a jagged edge, like a map”':'None: general path')+
   '<tr><th colspan="2">The person (risk factors and background)</th></tr>'+
   r('Skin that burns easily in the sun',rf>3?'Yes':'No')+r('Long time in the sun (work)',rf>2?'Yes':'No')+r('Strong sunburn with blisters',rf>4?'Yes':'No')+r('Skin cancer in the family',rf>3?'Yes':'No')+r('Many moles',rf>4?'Yes':'No')+
   r('Skin tone (Monk scale)',monk+' of 10')+r('Background','Hypertension; uses aspirin')+
   '<tr><th colspan="2">Scores (never added together)</th></tr>'+
   r('ABCDE (lesion)','<b>'+abc+'</b> of 5')+r('EFG (lesion)',efg?'<b>'+efg+'</b> of 3':'not asked (flat lesion)')+r('Risk factors (person)','<b>'+rf+'</b> of 5')+
   '<tr><th colspan="2">Alerts</th></tr>'+al.map(function(a){return '<tr><td colspan="2">⚠ '+a+'</td></tr>';}).join('')+
   '</table><p class="nota">Invented answers. The scores are the author’s counts from published instruments, not validated.</p>';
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
