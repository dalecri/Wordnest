/* Miette screens: café table home, crumb cards, quiz, jars. Logic lives in app.js. */
const $=(q,el=document)=>el.querySelector(q);
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const plural=(n,one,many)=>n+" "+(n===1?one:many);
const STILL=matchMedia("(prefers-reduced-motion: reduce)").matches;
const icon=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const I={back:icon("M15 5l-7 7 7 7"),undo:icon("M9 7L4 12l5 5M4 12h10a6 6 0 0 1 0 12"),voice:icon("M4 9.5v5h4l5 4v-13l-5 4zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"),search:icon("M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM15.5 15.5L20 20"),close:icon("M6 6l12 12M18 6L6 18"),plus:icon("M12 5v14M5 12h14"),more:icon("M4 7h10M18 7h2M4 17h2M10 17h10M14 4.5v5M6 14.5v5"),shuffle:icon("M4 7h3l10 10h3M4 17h3l3-3M14 10l3-3h3M18 4.5L20.5 7 18 9.5M18 14.5l2.5 2.5-2.5 2.5")};
const S={screen:"",mode:"cards",coll:"today",prefs:loadPrefs(),prog:loadProgress(),nest:loadNest(),mine:loadMine(),grammar:PRACTICE.load(),queue:[],total:0,done:0,peeked:false,side:false,history:[],woven:[],missed:[],hatched:0,quiz:[],qi:0,picked:[],status:"",results:[],find:"",filter:"all",timer:null,busy:false};
const goal=()=>(S.prefs&&S.prefs.goal)||12;
const spanishOn=()=>!S.prefs||S.prefs.es!==false;
const everything=()=>ALL.concat(S.mine);
const cardsOf=id=>id==="mine"?S.mine:CARDS[id]||[];
const collName=id=>id==="today"?"Today's crumbs":id==="all"?"Shuffle":id==="review"?"Mistakes":id==="mine"?"My words":(COLLECTIONS.find(c=>c.id===id)||{}).name||"";
const state=c=>stateOf(c.id,S.prog,S.nest);
const knownWords=()=>everything().filter(c=>!c.ruleId&&S.prog.m[c.id]);
const keep=()=>{saveProgress(S.prog);saveNest(S.nest);};
const LIDS=["#b83a48","#7d9b76","#e09f3e","#5b8e7d","#bc6c25","#9d4edd","#457b9d","#d1495b"];
const lidOf=id=>{let h=0;for(const ch of id)h=(h*31+ch.charCodeAt(0))>>>0;return LIDS[h%LIDS.length];};

/* pixel café objects, drawn as SVG rects */
const px=(rows,pal)=>{let r="";rows.forEach((row,y)=>{[...row].forEach((ch,x)=>{if(pal[ch])r+=`<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${pal[ch]}"/>`;});});return `<svg viewBox="0 0 ${rows[0].length} ${rows.length}" shape-rendering="crispEdges" aria-hidden="true">${r}</svg>`;};
const CROISSANT=px(["....oooo....","..ooOOOOoo..",".oOOooooOOo.","oOOo....oOOo",".oo......oo."],{o:"#c98f4e",O:"#e8b15c"});
const CUP=px(["..s...s...",".s...s....","..s...s...","cccccccc..","cCCCCCCc.h","cCCCCCCc.h",".cccccc...","..dddd...."],{s:"#cbb59a",c:"#fffaf0",C:"#6f4a2f",h:"#e8d3ac",d:"#b83a48"});
const BAG=px([".bbbbbb.","bbbbbbbb","bBbbbbBb","bB.jj.Bb","bBjjjjBb","bB.jj.Bb","bbbbbbbb",".bbbbbb."],{b:"#e5c184",B:"#d9a86c",j:"#b83a48"});
const JAR=px([".gggggg.","gggggggg",".j....j.",".j.ww.j.",".jwwwwj.",".j.ww.j.",".j....j.","..jjjj.."],{g:"#b83a48",j:"rgba(255,255,255,.75)",w:"#f2c14e"});
function tableScene(n){
  let crumbs="";const spots=[[70,150],[105,162],[150,148],[205,164],[255,150],[300,162],[340,148],[180,172],[90,176],[320,176]];
  spots.slice(0,Math.max(3,Math.min(10,n))).forEach(([x,y],i)=>{crumbs+=`<rect x="${x}" y="${y}" width="${7-(i%3)}" height="${5-(i%2)}" fill="${i%3?"#c98f4e":"#b83a48"}"/>`;});
  return `<svg class="scene" viewBox="0 0 420 210" shape-rendering="crispEdges" role="img" aria-label="A café table with a paper bakery bag, a coffee cup and ${n} crumbs">
  <rect x="0" y="122" width="420" height="88" fill="#d9a86c"/><rect x="0" y="122" width="420" height="8" fill="#c98f4e"/>
  <rect x="36" y="34" width="92" height="92" fill="#e5c184"/><rect x="36" y="34" width="92" height="16" fill="#d9a86c"/>
  <rect x="66" y="66" width="32" height="10" fill="#b83a48"/><rect x="74" y="58" width="16" height="26" fill="#b83a48"/><rect x="78" y="62" width="8" height="18" fill="#fff6e3"/>
  <g><rect x="292" y="72" width="72" height="44" fill="#fffaf0"/><rect x="300" y="80" width="56" height="28" fill="#6f4a2f"/><rect x="364" y="82" width="16" height="24" fill="none" stroke="#fffaf0" stroke-width="7"/><rect x="284" y="116" width="92" height="8" fill="#b83a48"/>
  <rect x="312" y="44" width="6" height="18" fill="#cbb59a"/><rect x="336" y="38" width="6" height="18" fill="#cbb59a"/></g>
  <g><ellipse cx="205" cy="112" rx="58" ry="14" fill="#fffaf0"/><path d="M162 104 Q205 66 248 104 Q226 92 205 104 Q184 92 162 104" fill="#e8b15c"/><path d="M176 100 Q205 78 234 100" stroke="#c98f4e" stroke-width="7" fill="none"/></g>
  ${crumbs}</svg>`;
}

/* voice, same approach as before: pick a proper French voice, close it after */
let tts,talkTimer,hush;
const ROBOTS=/\b(eddy|flo|grandma|grandpa|jacques|reed|rocko|sandy|shelley|espeak)\b/i;
const NICE=/natural|neural|premium|enhanced|amélie|amelie|chantal|thomas|audrey|aurélie|aurelie|marie|google/i;
function frenchVoice(fr){const code=v=>(v.lang||"").replace("_","-").toLowerCase(),score=v=>(code(v)===fr.toLowerCase()?4:0)+(ROBOTS.test(v.name+" "+v.voiceURI)?-6:0)+(NICE.test(v.name)?1:0);return speechSynthesis.getVoices().filter(v=>/^fr\b/.test(code(v))).sort((a,b)=>score(b)-score(a))[0];}
function say(word){
  const fr=S.prefs&&S.prefs.accent==="fr"?"fr-FR":"fr-CA",cap=window.Capacitor;
  let text=word.replace(/…/g,"").replace(/\s*[→+·/]\s*/g,", ").trim();if(!/[.!?]$/.test(text))text+=".";
  if(cap&&cap.isNativePlatform&&cap.isNativePlatform()&&cap.registerPlugin){if(!tts)tts=cap.registerPlugin("TextToSpeech");const other=fr==="fr-CA"?"fr-FR":"fr-CA";tts.isLanguageSupported({lang:fr}).then(r=>tts.speak({text,lang:r&&r.supported===false?other:fr,rate:VOICE_SPEED})).catch(e=>console.warn("Miette voice:",e));return;}
  if(!("speechSynthesis" in window))return toast("This browser can't speak. Try Safari or Chrome.");
  clearTimeout(hush);if(speechSynthesis.speaking||speechSynthesis.pending)speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(text),v=frenchVoice(fr);u.lang=v?v.lang.replace("_","-"):fr;u.rate=VOICE_SPEED;if(v)u.voice=v;
  const quiet=a=>{clearTimeout(hush);hush=setTimeout(()=>speechSynthesis.cancel(),a);};
  u.onend=()=>{if(say.now===u)quiet(250);};u.onerror=e=>{if(say.now!==u)return;quiet(250);};
  say.now=u;speechSynthesis.speak(u);quiet(6000+text.length*160);
}
addEventListener("pagehide",()=>{if("speechSynthesis" in window)speechSynthesis.cancel();});
function toast(t){const el=$("#toast");el.textContent=t;el.classList.add("on");clearTimeout(talkTimer);talkTimer=setTimeout(()=>el.classList.remove("on"),3200);}

function go(screen){closeSheet(true);clearTimeout(S.timer);S.screen=screen;document.body.dataset.screen=screen;({home:drawHome,study:drawStudy,quiz:drawQuiz,done:drawDone,words:drawWords})[screen]();if(screen!=="words")scrollTo(0,0);}
function put(html){const m=$("#screen");m.innerHTML=html;return m;}
const plan=()=>todaysEggs({prog:S.prog,nest:S.nest,prefs:S.prefs,mine:S.mine,size:goal()});

function drawHome(){
  const {list,due}=plan(),rested=S.nest.n===today(),known=knownWords(),streak=streakOf(S.prog.days),mistakes=PRACTICE.queue(S.grammar,ALL).length;
  const jar=c=>{const l=cardsOf(c.id),k=l.filter(x=>S.prog.m[x.id]).length,pct=l.length?Math.round(k/l.length*100):0;
    return `<button class="jar" data-open="${c.id}" style="--lid:${lidOf(c.id)}"><span class="lid"></span>${c.id.startsWith("rules-")?BAG:JAR}<b>${esc(c.name)}</b><span>${k}/${l.length}</span><span class="fillbar"><i style="width:${pct}%"></i></span></button>`;};
  const order=collectionOrder(S.prefs);
  put(`<header class="bar"><h1>Miette<small>little crumbs of French</small></h1>
    <button class="round" data-do="words" aria-label="Find a word">${I.search}</button>
    <button class="round" data-do="stats" aria-label="Streak and settings, ${plural(streak,"day","days")}">${streak?`<b>${streak}</b>`:I.more}</button></header>
  <section class="table">${tableScene(rested&&!due?0:list.length)}<div class="tin">Tin · <b>${known.length}</b> kept</div></section>
  <div class="gorow"><button class="go" data-do="start">${rested&&!due?"More crumbs":"Today's crumbs"}<span>${list.length}</span></button>
    <div class="switch" role="group" aria-label="How to practise"><button data-mode="cards" aria-pressed="${S.mode==="cards"}">Cards</button><button data-mode="quiz" aria-pressed="${S.mode==="quiz"}">Quiz</button></div></div>
  <div class="head"><h2>On the counter</h2><button class="text" data-open="all">${""}Shuffle</button></div>
  <div class="jars">${S.mine.length?jar({id:"mine",name:"My words"}):""}${order.filter(c=>!c.id.startsWith("rules-")).map(jar).join("")}
    <button class="jar add" data-do="add"><span class="plus">+</span><b>Add a word</b></button></div>
  <div class="head"><h2>Recipe cards</h2>${mistakes?`<button class="text" data-open="review">Mistakes <b>${mistakes}</b></button>`:""}</div>
  <div class="jars">${order.filter(c=>c.id.startsWith("rules-")).map(jar).join("")}</div>`);
}

function openColl(id){
  if(id==="review")return openReview();
  S.coll=id;const m=S.prog.m;let pool;
  if(id==="today")pool=plan().list;
  else if(id==="all")pool=shuffle(ALL.filter(c=>!m[c.id])).slice(0,20);
  else{const l=cardsOf(id),day=today(),rank=c=>{const s=state(c),w=S.nest.w[c.id];return w&&w[1]<=day?0:s==="new"?1:s==="warm"?2:3;};pool=shuffle(l).sort((a,b)=>rank(a)-rank(b)).slice(0,goal());}
  Object.assign(S,{history:[],woven:[],missed:[],hatched:0,results:[],done:0});
  if(!pool.length)return go("done");
  if(S.mode==="quiz"){const src=id==="today"||id==="all"||cardsOf(id).length<6?everything():cardsOf(id);S.quiz=makeQuiz(pool.slice(0,QUIZ),src);S.qi=0;return go("quiz");}
  S.queue=pool.map(card=>({card,slipped:0}));S.total=pool.length;go("study");
}
function openReview(){
  const cards=PRACTICE.queue(S.grammar,ALL).slice(0,QUIZ);if(!cards.length)return go("home");
  S.quiz=cards.map(c=>makeRuleQuestion(c,PRACTICE.nextVariant(S.grammar,c)));
  Object.assign(S,{coll:"review",qi:0,history:[],woven:[],missed:[],hatched:0,results:[],done:0});go("quiz");
}
function finishSitting(){
  const k=dayKey(new Date());if(!S.prog.days.includes(k))S.prog={...S.prog,days:S.prog.days.concat(k).slice(-400)};
  if(S.coll==="today")S.nest={...S.nest,n:today()};
  keep();go("done");
  if(navigator.storage&&navigator.storage.persist&&!/firefox/i.test(navigator.userAgent))navigator.storage.persist().catch(()=>{});
}
const back=d=>d===1?"tomorrow":d<45?d+" days":Math.round(d/30)+" months";
function grade(card,good,how){
  const had=S.prog.m[card.id],r=answer(card.id,good,S.prog,S.nest,how);S.prog=r.prog;S.nest=r.nest;keep();
  if(good&&!had&&!card.ruleId&&!S.woven.includes(card.id))S.woven.push(card.id);
  if(!good){S.woven=S.woven.filter(i=>i!==card.id);if(!S.missed.includes(card.id))S.missed.push(card.id);}
  if(r.hatched)S.hatched++;
  return r;
}
const topBar=(dots,extra="")=>`<header class="bar"><button class="round" data-do="home" aria-label="Back to the table">${I.back}</button><div class="where"><b>${esc(collName(S.coll))}</b><div class="dots" aria-hidden="true">${dots}</div></div>${extra}</header>`;
const modeButton=()=>S.coll==="review"?`<span class="round" style="visibility:hidden"></span>`:`<button class="text" data-do="flipmode">${S.mode==="cards"?"Quiz":"Cards"}</button>`;
const dots=()=>{let h="";for(let i=0;i<S.total;i++)h+=`<i class="${i<S.done?"on":""}"></i>`;return h;};

/* crumb cards */
function drawStudy(){
  put(`${topBar(dots(),modeButton())}
  <div class="stage"><button class="crumb" data-do="turn" aria-label="Turn the card"></button></div>
  <div class="info" aria-live="polite"></div>
  <footer class="acts"><button class="round" data-do="undo" aria-label="Undo" style="align-self:center">${I.undo}</button>
  <button class="again" data-do="again">Again</button><button class="got" data-do="got">Got it<span></span></button></footer>`);
  showCard();
}
function showCard(){
  const q=S.queue[0],c=q.card;S.peeked=S.side=false;
  $(".crumb").classList.remove("flipped");
  $(".crumb").innerHTML=`
    <span class="face"><span class="kicker">${esc(kindLabel(c))}</span><span class="word">${esc(c.fr)}</span><span class="sub2">${esc(c.say||c.ipa||"")}</span><span class="crumbs"><i></i></span></span>
    <span class="face back"><span class="kicker">English</span><span class="word">${esc(c.en)}</span><span class="sub2">${esc(c.fr)}</span><span class="crumbs"><i></i></span></span>`;
  $(".crumb").setAttribute("aria-label",c.fr+". Turn the card.");
  drawInfo();$(".dots").innerHTML=dots();
}
function drawInfo(){
  const q=S.queue[0],c=q.card,h=highlight(c),rule=ruleFor(c),hint=spanishOn()?hintFor(c):"";
  const gender=c.g&&!c.ruleId?(c.g==="f"?"feminine":"masculine"):"",forms=[gender,c.un,c.pl,c.adj&&c.adj.join(", "),c.pp&&(c.aux+" "+c.pp),c.note].filter(Boolean).join(" · ");
  $(".info").innerHTML=`<div class="say"><button class="round" data-do="voice" aria-label="Hear it">${I.voice}</button><span>${esc(c.say||"")}</span>${isQuebec(c)?`<em title="Quebec word">QC</em>`:""}${rule?`<button class="text" data-do="rule">Recipe</button>`:""}</div>
  ${c.ex?`<p class="ex">${esc(h.pre)}<b>${esc(h.hit)}</b>${esc(h.post)}</p>`:""}
  <div class="turned">${S.side?`${c.exEn?`<p>${esc(c.exEn)}</p>`:""}${forms?`<p class="forms">${esc(forms)}</p>`:""}${hint?`<p class="hint">${esc(hint)}</p>`:""}`:""}</div>`;
  const r=answer(c.id,true,S.prog,S.nest,{peeked:S.peeked,slipped:q.slipped>0});
  $(".got span").textContent=r.hatched?"into the tin":back(r.days);
  $("[data-do=undo]").disabled=!S.history.length;
}
function turnCard(){S.side=!S.side;if(S.side)S.peeked=true;$(".crumb").classList.toggle("flipped",S.side);drawInfo();}
function rate(good){
  if(S.busy||!S.queue.length)return;const q=S.queue[0];
  S.history.unshift({prog:S.prog,nest:S.nest,queue:S.queue.map(x=>({...x})),done:S.done,woven:[...S.woven],missed:[...S.missed],hatched:S.hatched});
  S.history.length=Math.min(8,S.history.length);
  grade(q.card,good,{peeked:S.peeked,slipped:q.slipped>0});S.queue.shift();
  if(good)S.done++;else if(q.slipped<2)S.queue.splice(Math.min(3,S.queue.length),0,{card:q.card,slipped:q.slipped+1});else S.done++;
  if(S.queue.length)showCard();else finishSitting();
}
function undo(){const h=S.history.shift();if(!h)return;Object.assign(S,h);keep();showCard();}

/* quiz */
function drawQuiz(){
  const d=S.quiz.map((_,i)=>`<i class="${i<S.results.length?S.results[i]?"on":"off":""}"></i>`).join("");
  put(`${topBar(d,modeButton())}<div class="ask"></div>`);
  S.picked=[];S.status="";drawAsk();
}
function drawAsk(){
  const q=S.quiz[S.qi],done=!!S.status;let h="";
  if(q.big)h+=`<p class="prompt">${esc(q.prompt)}</p>`;
  else h+=`<p class="prompt">${esc(q.prompt).replace("____",'<span class="gap">&nbsp;</span>')}</p>`;
  h+=`<p class="sub">${esc(q.kind==="gender"||q.kind==="fill"||q.kind==="rule"?q.sub:q.ask)}${q.speak||q.kind==="gender"?` <button class="round" data-do="voice" aria-label="Hear it">${I.voice}</button>`:""}</p>`;
  if(q.bank)h+=`<div class="line" aria-label="Your sentence">${S.picked.map(i=>`<button class="strip" data-drop="${i}">${esc(q.bank.find(b=>b.i===i).t)}</button>`).join("")}</div><div class="bank">${q.bank.map(b=>`<button class="strip" data-pick="${b.i}" ${S.picked.includes(b.i)?"disabled":""}>${esc(b.t)}</button>`).join("")}</div>`;
  else h+=`<div class="opts ${q.options.length===2?"two":""}">${q.options.map((o,i)=>`<button data-choose="${i}" class="${done?o.ok?"right":S.picked.includes(i)?"wrong":"rest":""}" ${done?"disabled":""}>${esc(o.t)}${o.note?`<span style="display:block;font-size:13px;color:var(--soft);font-weight:500">${esc(o.note)}</span>`:""}</button>`).join("")}</div>`;
  if(done&&(S.status==="wrong"||q.kind==="rule"))h+=`<div class="told" role="status"><b>${S.status==="right"?"Right.":"Not quite."}</b> ${esc(q.reveal)}${q.explanation?`<p>${esc(q.explanation)}</p>`:""}</div><button class="go wide" data-do="next">Continue</button>`;
  else if(q.bank&&!done)h+=`<button class="go wide" data-do="check" ${S.picked.length?"":"disabled"}>Check</button>`;
  else if(done)h+=`<span class="sr" role="status">Right</span>`;
  $(".ask").innerHTML=h;
  const d=$(".dots");if(d)d.innerHTML=S.quiz.map((_,i)=>`<i class="${i<S.results.length?S.results[i]?"on":"off":""}"></i>`).join("");
}
function settle(ok,picked){
  const q=S.quiz[S.qi];S.status=ok?"right":"wrong";S.picked=picked;grade(q.card,ok,{peeked:true});
  if(q.kind==="rule"){S.grammar=PRACTICE.record(S.grammar,q.card.id,q.variant,ok,S.coll==="review");PRACTICE.save(S.grammar);}
  S.results.push(ok);drawAsk();
  if(ok&&q.kind!=="rule")S.timer=setTimeout(nextQuestion,950);
  else{const n=$("[data-do=next]");if(n)n.focus({preventScroll:true});}
}
function choose(i){const q=S.quiz[S.qi];if(!S.status&&q.options&&q.options[i])settle(!!q.options[i].ok,[i]);}
function checkLine(){const q=S.quiz[S.qi];if(S.status||!S.picked.length)return;settle(S.picked.map(i=>norm(q.bank.find(b=>b.i===i).t)).join(" ")===q.target.map(norm).join(" "),S.picked);}
function nextQuestion(){clearTimeout(S.timer);if(!S.status||S.screen!=="quiz")return;S.status="";S.picked=[];S.qi++;if(S.qi>=S.quiz.length)finishSitting();else drawAsk();}

function drawDone(){
  const quiz=S.results.length,right=S.results.filter(Boolean).length,n=S.woven.length,by=id=>everything().find(c=>c.id===id);
  const left=S.coll==="review"?PRACTICE.queue(S.grammar,ALL).length:1;
  const title=quiz?right+" / "+quiz:S.hatched?plural(S.hatched,"crumb","crumbs")+" in the tin":n?plural(n,"crumb","crumbs")+" kept":S.done||S.missed.length?"All done":"You know them all";
  put(`<header class="bar"><button class="round" data-do="home" aria-label="Back to the table">${I.back}</button></header>
  <section class="table">${tableScene(0)}<div class="tin">Tin · <b>${knownWords().length}</b> kept</div></section>
  <h2 class="big">${title}</h2>
  ${S.missed.length?`<p class="lead">Back tomorrow</p><div class="strips">${S.missed.map(by).filter(Boolean).map(c=>`<button class="strip" data-word="${esc(c.id)}">${esc(c.fr)}</button>`).join("")}</div>`:""}
  <div class="gorow"><button class="go" data-do="home">Done</button>${left?`<button class="again" data-do="more" style="flex:1">${S.coll==="review"?"Mistakes "+left:"More crumbs"}</button>`:""}</div>`);
}

/* all words */
const FILTERS=[["all","All"],["warm","On the way"],["known","In the tin"],["new","New"]];
function drawWords(){
  put(`<header class="bar"><button class="round" data-do="home" aria-label="Back to the table">${I.back}</button>
  <input id="find" type="search" placeholder="Français or English" autocomplete="off" autocapitalize="none" spellcheck="false" value="${esc(S.find)}" aria-label="Find a word">
  <button class="round" data-do="add" aria-label="Add a word">${I.plus}</button></header>
  <div class="filters" role="group">${FILTERS.map(([id,t])=>`<button data-filter="${id}" aria-pressed="${S.filter===id}">${t}</button>`).join("")}</div><div class="list"></div>`);
  $("#find").oninput=e=>{S.find=e.target.value;drawList();};drawList();
}
function drawList(){
  const f=norm(S.find.trim()),hit=c=>(S.filter==="all"||state(c)===S.filter)&&(!f||norm(c.fr+" "+c.en).includes(f));
  const order=[{id:"mine",name:"My words"}].concat(collectionOrder(S.prefs));let h="",n=0;
  for(const c of order){const l=cardsOf(c.id).filter(hit);if(!l.length)continue;n+=l.length;
    h+=`<div class="group"><h2>${esc(c.name)}</h2><span style="color:var(--soft)">${l.length}</span></div>${l.map(x=>`<button class="row" data-word="${esc(x.id)}"><b>${esc(x.fr)}</b><span>${esc(x.en)}</span><i class="${state(x)}"></i></button>`).join("")}`;}
  $(".list").innerHTML=n?h:`<p class="none">${f?`Nothing for “${esc(S.find)}”.`:"Nothing here yet."}</p>`;
}

/* sheets */
let sheetBack=null;
function openSheet(html){const s=$("#sheet");sheetBack=document.activeElement;s.innerHTML=`<div class="sheetcard"><button class="round x" data-do="closesheet" aria-label="Close">${I.close}</button>${html}</div>`;s.hidden=false;}
function closeSheet(quiet){const s=$("#sheet");if(!s||s.hidden)return;s.hidden=true;s.innerHTML="";if(!quiet&&sheetBack&&sheetBack.isConnected)sheetBack.focus({preventScroll:true});}
function wordSheet(c){
  const hint=spanishOn()?hintFor(c):"";
  openSheet(`<h2>${esc(c.fr)}</h2><p><b>${esc(c.en)}</b>${c.say?` · ${esc(c.say)}`:""}</p>
  ${c.ex?`<p class="ex">${esc(c.ex)}</p><p>${esc(c.exEn||"")}</p>`:""}${hint?`<p>${esc(hint)}</p>`:""}
  <div class="gorow"><button class="go" data-say="${esc(c.fr)}">Hear it</button></div>`);
}
function ruleSheet(c){const r=ruleFor(c);if(!r)return;
  openSheet(`<h2>${esc(r.title)}</h2><p>${esc(r.intro)}</p><dl class="rows">${r.rows.map(([a,b,e])=>`<div><dt>${esc(a)}</dt><dd><b>${esc(b)}</b><span>${esc(e)}</span></dd></div>`).join("")}</dl><p>${esc(r.note)}</p>`);}
function addSheet(){
  openSheet(`<h2>Add a word</h2>
  <label class="field"><span>French</span><input id="addfr" autocomplete="off" placeholder="la miette"></label>
  <label class="field"><span>English</span><input id="adden" autocomplete="off" placeholder="the crumb"></label>
  <label class="field"><span>Example, if you like</span><input id="addex" autocomplete="off"></label>
  <button class="go wide" data-do="saveword">Keep it</button>`);
  setTimeout(()=>{const el=$("#addfr");if(el)el.focus();},60);
}
function statsSheet(){
  const streak=streakOf(S.prog.days),best=bestOf(S.prog.days),known=knownWords().length;
  const p=S.prefs||{goal:12,accent:"qc",es:true};
  openSheet(`<h2>Your table</h2>
  <p>${plural(streak,"day","days")} in a row · best ${best} · ${known} crumbs in the tin</p>
  <p><b>Crumbs a day</b></p><div class="pickrow">${GOALS.map(g=>`<button data-goal="${g.id}" aria-pressed="${goal()===g.id}">${g.id}</button>`).join("")}</div>
  <p><b>Voice</b></p><div class="pickrow">${ACCENTS.map(a=>`<button data-accent="${a.id}" aria-pressed="${(p.accent||"qc")===a.id}">${esc(a.title)}</button>`).join("")}</div>
  <p><b>Spanish hints</b></p><div class="pickrow"><button data-es="1" aria-pressed="${spanishOn()}">On</button><button data-es="0" aria-pressed="${!spanishOn()}">Off</button></div>`);
}
function setPref(k,v){S.prefs={done:true,why:"curious",level:"new",goal:12,accent:"qc",...(S.prefs||{}),[k]:v};savePrefs(S.prefs);}

/* events */
document.addEventListener("click",e=>{
  const t=e.target.closest("[data-do],[data-open],[data-mode],[data-choose],[data-pick],[data-drop],[data-word],[data-filter],[data-say],[data-goal],[data-accent],[data-es]");
  if(e.target.id==="sheet")return closeSheet();
  if(!t)return;
  const d=t.dataset;
  if(d.open)return openColl(d.open);
  if(d.mode){S.mode=d.mode;return drawHome();}
  if(d.choose!==undefined)return choose(+d.choose);
  if(d.pick!==undefined){S.picked.push(+d.pick);return drawAsk();}
  if(d.drop!==undefined){S.picked=S.picked.filter(i=>i!==+d.drop);return drawAsk();}
  if(d.word){const c=everything().find(x=>x.id===d.word);if(c)wordSheet(c);return;}
  if(d.filter){S.filter=d.filter;return drawWords();}
  if(d.say)return say(d.say);
  if(d.goal){setPref("goal",+d.goal);return statsSheet();}
  if(d.accent){setPref("accent",d.accent);return statsSheet();}
  if(d.es!==undefined&&d.do===undefined){setPref("es",d.es==="1");return statsSheet();}
  switch(d.do){
    case "home":go("home");break;
    case "start":openColl("today");break;
    case "more":openColl(S.coll);break;
    case "words":go("words");break;
    case "stats":statsSheet();break;
    case "add":addSheet();break;
    case "closesheet":closeSheet();break;
    case "turn":turnCard();break;
    case "again":rate(false);break;
    case "got":rate(true);break;
    case "undo":undo();break;
    case "voice":{const c=S.screen==="quiz"?S.quiz[S.qi].card:S.queue[0]&&S.queue[0].card;if(c)say(c.fr);break;}
    case "rule":{const c=S.queue[0]&&S.queue[0].card;if(c)ruleSheet(c);break;}
    case "flipmode":S.mode=S.mode==="cards"?"quiz":"cards";openColl(S.coll);break;
    case "check":checkLine();break;
    case "next":nextQuestion();break;
    case "saveword":{
      const fr=$("#addfr").value.trim(),en=$("#adden").value.trim(),ex=$("#addex").value.trim();
      if(!fr||!en)return toast("French and English, then it keeps.");
      S.mine=S.mine.concat(mineCard({id:"mine"+Date.now(),fr,en,ex}));saveMine(S.mine);closeSheet();toast("Kept in My words.");if(S.screen==="home")drawHome();break;}
  }
});
document.addEventListener("keydown",e=>{
  if(!$("#sheet").hidden){if(e.key==="Escape")closeSheet();return;}
  if(S.screen==="study"){if(e.key===" "||e.key==="Enter"){e.preventDefault();turnCard();}if(e.key==="ArrowRight")rate(true);if(e.key==="ArrowLeft")rate(false);}
});
function start(){
  if("speechSynthesis" in window)speechSynthesis.getVoices();
  if(!S.prefs){S.prefs={done:true,why:"curious",level:"new",goal:12,accent:"qc"};savePrefs(S.prefs);}
  go("home");
}
start();
