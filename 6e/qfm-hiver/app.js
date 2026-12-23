'use strict';
const $=id=>document.getElementById(id);
const symbols={
 snow:'M12 2v20M3.34 7l17.32 10M3.34 17 20.66 7M9 4l3 3 3-3M9 20l3-3 3 3M3 10l4-1-1-4M21 14l-4 1 1 4M3 14l4 1-1 4M21 10l-4-1 1-4',
 map:'M2 6l6-3 8 3 6-3v15l-6 3-8-3-6 3zM8 3v15M16 6v15',
 chart:'M3 3v18h18M8 16v-6m5 6V5m5 11V8',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 down:'M6 9l6 6 6-6',right:'M4 12h16m-7-7 7 7-7 7',left:'M20 12H4m7-7-7 7 7 7',close:'M6 6l12 12M18 6 6 18',
 bulb:'M9 17h6c0-3 4-4 4-9a7 7 0 0 0-14 0c0 5 4 6 4 9zM9.5 20h5M11 22h2M9 9l3 3 3-3m-3 3v5',
 save:'M6.2 18a5 5 0 0 1-.7-9.9 7 7 0 0 1 13.3 1.6 4.3 4.3 0 0 1-.3 8.5M8.5 15.5l2.8 2.8 5.2-6',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6M12 7v.3',check:'M4 12l5 5L20 6',
 numbers:'M2 9l3-3v12M9 9a2.75 2.75 0 1 1 5 1l-5 8h6M18 7q5-2 4 3l-2 2q3 0 2 4-1 3-5 2',
 calc:'M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM7 6h10v3H7zM8 13h.3m3.6 0h.3m3.6 0h.3M8 17h.3m3.6 0h.3m3.6 0h.3',
 divide:'M3 12h18M12 4.5a1.25 1.25 0 1 0 .05 0M12 17a1.25 1.25 0 1 0 .05 0',
 ruler:'M2 15 15 2l7 7-13 13zM6 11l3 3m0-6 2 2m1-5 3 3',
 pie:'M10 3a9 9 0 1 0 11 11H10zM14 2v8h8a9.5 9.5 0 0 0-8-8',
 triangle:'M4 19 14 3l7 16zM8 13a7 7 0 0 1 3 6',
 cup:'M6 3H18v6a6 6 0 1 1-12 0zM6 5H2v2a5 5 0 0 0 5 5m11-7h4v2a5 5 0 0 1-5 5m-5 3v4m-5 2h10m-7-2h4',
 mountain:'M2 20l7-14 4 8 3-6 6 12zM9 6V2h6l-2 2 2 2H9M6 12l3 2 2.5-2.5'
};
const icon=k=>'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+symbols[k]+'"/></svg>';
document.querySelectorAll('[data-icon]').forEach(node=>node.innerHTML=icon(node.dataset.icon));
const url='https://faicelmaths20.github.io/missaoui-maths/6e/qfm-hiver/';
const message='❄️ Voici le cahier d’hiver de mathématiques de 6e de M. Missaoui. Ce travail est facultatif et conseillé. Avance à ton rythme et relève les six défis ! ⭐\n'+url;
$('share').href='https://wa.me/?text='+encodeURIComponent(message);
const fmt=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
 .replace(/(\d) (?=\d{3}\b)/g,'$1\u202f').replace(/ ([?!])/g,'\u00a0$1')
 .replace(/\*([^*]+)\*/g,'<strong>$1</strong>')
 .replace(/\b(\d+)\/(\d+)\b/g,'<span class="frac" role="math" aria-label="$1 sur $2"><span>$1</span><span>$2</span></span>')
 .replace(/\^([A-Z]{3})/g,'<span class="angle" aria-label="angle $1">$1</span>');
const starts=[0,12,30,47,58,70,82,90,100],units=['Entiers et décimaux','Repérage et calculs','Divisibilité et division','Géométrie','Fractions','Angles et triangles','Défis avancés','Défis très avancés'];
const glyphs=['numbers','calc','divide','ruler','pie','triangle','cup','mountain'];
const chapter=i=>starts.findIndex(n=>n>i)-1;
const sequence=(a,b)=>Array.from({length:b-a},(_,i)=>a+i);
const slice=k=>sequence(starts[k],starts[k+1]);
const all=sequence(0,items.length);
const key='fm.hiver.6e.v1';
let pos=0,earned=new Set(),difficult=new Set(),revealed=new Set();
let showHint=false,wrong=-1,practice=false,justWon=false,solution=false;
let cards=[],moves=0,chosen=-1,cardCaption='';
function save(){
 try{localStorage.setItem(key,JSON.stringify({pos,earned:[...earned],difficult:[...difficult],revealed:[...revealed]}))}
 catch{$('storageWarn').hidden=false;$('saved').hidden=true}
}
function restore(){
 try{
   const r=JSON.parse(localStorage.getItem(key));if(!r)return;
   if(all.includes(r.pos))pos=r.pos;
   const asSet=a=>new Set(Array.isArray(a)?a.filter(i=>all.includes(i)):[]);
   earned=asSet(r.earned);difficult=asSet(r.difficult);revealed=asSet(r.revealed);
 }catch{}
}
const won=()=>earned.has(pos)&&!practice;
const locked=()=>won()||solution;
const quiet=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const speak=msg=>{$('srLive').textContent=msg};
const scrollToEnd=()=>{if($('next').getBoundingClientRect().bottom>window.innerHeight-8)$('next').scrollIntoView({block:'nearest',behavior:quiet()?'instant':'smooth'})};
const badge=n=>n+' étoile'+(n>1?'s':'');
function catalog(){
 return units.map((name,k)=>{
   const group=slice(k),done=group.filter(i=>earned.has(i)).length;
   return '<button class="unit'+(chapter(pos)===k?' active':'')+(done===group.length?' done':'')+'" data-stage="'+k+'" '+(chapter(pos)===k?'aria-current="step"':'')+'><span class="symbol">'+icon(glyphs[k])+'</span><span>'+name+'</span><small>'+(done===group.length?icon('check')+' ':'')+done+' / '+group.length+'</small></button>'
 }).join('')
}
function updateProgress(){
 $('chapters').innerHTML=catalog();
 $('starCount').textContent=badge(earned.size);$('fill').style.width=earned.size+'%';
 $('track').setAttribute('aria-valuenow',earned.size);
 $('starCount').parentElement.setAttribute('aria-label',badge(earned.size)+' · Voir mon bilan');
 $('nextLabel').textContent=pos===99||earned.size===100&&justWon?'Mon bilan':'Suivante';
}
function display(start=false){
 const q=items[pos],k=chapter(pos);
 $('num').textContent='Question '+(pos+1)+' sur 100';
 $('num').parentElement.setAttribute('aria-label','Question '+(pos+1)+' sur 100. Choisir une question.');
 $('meta').className='meta'+(k>=6?' advanced':'');
 $('meta').innerHTML='<span>'+units[k]+'</span><span>'+(q.ex>24?'Défi '+(q.ex-24):'Exercice '+q.ex)+'</span>';
 $('prompt').className=q.title.length>100?'long':q.title.length>60?'medium':'';
 $('prompt').innerHTML=fmt(q.title);
 $('extra').hidden=!q.extra&&k!==4;
 $('extra').className=q.extra.startsWith('«')?'quoted':'';
 $('extra').innerHTML=fmt(q.extra)+(k===4?'<div class="discovery">Avant-goût du 2ᵉ trimestre · Les fractions seront étudiées en classe.</div>':'');
 $('prev').disabled=pos===0;
 $('choices').className=Math.max(...q.values.map(v=>v.length))>29?'text tight':q.values.some(v=>v.length>11||/[a-zàéèê]/i.test(v)&&v.length>7)?'text':'';
 $('choices').innerHTML=q.values.map((v,i)=>'<button class="answer" data-answer="'+i+'"><span class="letter">'+'ABCD'[i]+'</span><span class="aval">'+fmt(v)+'</span></button>').join('');
 refresh();updateProgress();save();
 if(!start){
   $('prompt').focus({preventScroll:true});
   const at=$('quiz').getBoundingClientRect().top;
   if(at<0||$('next').getBoundingClientRect().bottom>window.innerHeight-9)$('quiz').scrollIntoView({block:'start'});
   speak('Question '+(pos+1)+' sur 100.')
 }
}
function redraw(){
 const q=items[pos];
 $('figure').hidden=!q.figure;if(q.figure.startsWith('stars')){board(q.figure==='starsRing');return}
 $('figure').innerHTML=diagram(q.figure,locked())
}
function refresh(){
 const q=items[pos],good=won();
 $('reviewBar').hidden=!practice;
 $('reviewBar').innerHTML=practice?'Entraînement · Étoile conservée<button data-do="stop">Terminer</button>':'';
 $('choices').querySelectorAll('.answer').forEach((btn,i)=>{
   const yes=locked()&&q.right===i,no=wrong===i&&!locked();
   btn.className='answer'+(yes?' good':no?' bad':locked()?' faded':'');
   btn.disabled=locked();
   btn.querySelector('.letter').innerHTML=yes?icon('check'):no?icon('close'):'ABCD'[i];
   btn.setAttribute('aria-label','ABCD'[i]+'. '+q.values[i].replaceAll('/',' sur ').replaceAll('^','angle ')+(yes?', bonne réponse':no?', à revoir':''))
 });
 $('hint').setAttribute('aria-expanded',String(showHint));
 $('tip').hidden=!showHint;
 $('tip').innerHTML='<h3>'+icon('bulb')+' Coup de pouce</h3>'+fmt(q.hint)+(showHint&&!locked()&&wrong===-1?'<div><button class="smallbtn" data-do="reveal">Voir la correction</button></div>':'');
 const box=$('feedback');
 box.hidden=!locked()&&wrong===-1;
 box.className='notice'+(good?'':solution?' solution':' unsure');
 let title='';
 if(good){
   const messages=['🌟 Félicitations !','🎯 Bravo, bien joué !','✨ Excellente réponse !','👏 Bravo, continue !','🚀 Quelle réussite !','🏅 Magnifique !'];
   title=justWon?(earned.size===100?'🏆 Bravo, les 100 étoiles sont à toi !':messages[(earned.size-1)%messages.length]):'⭐ Question réussie';
 }else if(solution)title='📖 Correction expliquée';
 else if(wrong!==-1)title='💪 Encore un essai !';
 const detail=locked()?(solution?'<div class="correct-line">Réponse '+'ABCD'[q.right]+' · '+fmt(q.values[q.right])+'</div>':'')+fmt(q.why):showHint?'Relis l’indice et choisis une autre réponse.':'Tu peux réessayer ou demander un coup de pouce.';
 box.innerHTML='<h3'+(justWon?' class="bright"':'')+'>'+title+'</h3>'+detail+'<div><button class="smallbtn" data-do="'+(locked()?'again':'reveal')+'">'+(locked()?'Refaire cette question':'Voir la correction')+'</button></div>';
 redraw();
 return title
}
function go(i,again=false){
 if(!all.includes(i))return;
 if($('modal').open)$('modal').close();
 pos=i;practice=again&&earned.has(i);justWon=false;solution=false;showHint=false;wrong=-1;
 cards=Array(7).fill(false);moves=0;chosen=-1;cardCaption='';display()
}
function answer(i){
 if(locked())return;
 if(items[pos].right===i){
   justWon=true;solution=false;practice=false;wrong=-1;earned.add(pos);
   showHint=false;revealed.delete(pos);updateProgress();celebrate();
 }else{
   wrong=i;if(!practice)difficult.add(pos);justWon=false;
 }
 const title=refresh();
 speak(title+(won()?' '+items[pos].why+' '+badge(earned.size):' Essaie une autre réponse.'));
 save();scrollToEnd()
}
function celebrate(){
 const el=$('effects');
 if(quiet())return;
 el.innerHTML='<div class="comet"><img src="etoile.svg" alt=""></div>'+Array.from({length:15},(_,i)=>'<b style="--xx:'+(4+Math.random()*92)+'vw;--yy:'+(10+Math.random()*66)+'vh;--delay:'+(i*43)+'ms;--size:'+(15+Math.random()*24)+'px">✦</b>').join('');
 clearTimeout(celebrate.timer);celebrate.timer=setTimeout(()=>el.innerHTML='',1900)
}
// All seven cards start gold. The only allowed move flips an adjacent pair.
function board(ring){
 const selected=chosen>=0;
 const note=cardCaption||(selected?'Choisis une voisine de la carte '+(chosen+1)+'.':'Sélectionne deux cartes voisines pour les retourner.');
 const n=cards.filter(Boolean).length;
 $('figure').innerHTML='<div class="playbox"><div class="cardrow'+(ring?' ring':'')+'">'+cards.map((v,i)=>{
   const angle=(i+.5)*2*Math.PI/7;
   const p=ring?' style="left:'+(50+39*Math.sin(angle))+'%;top:'+(50-39*Math.cos(angle))+'%"':'';
   return '<button data-card="'+i+'"'+p+' class="token'+(v?' blue':'')+'" aria-pressed="'+(chosen===i)+'" aria-label="Carte '+(i+1)+(v?' bleue':' dorée')+'"><img src="etoile.svg" alt="">'+(i+1)+'</button>'
 }).join('')+(ring?'<span class="centerLabel">1 et 7<br>sont voisines</span>':'')+'</div><div class="minitools"><span>'+moves+' coup'+(moves>1?'s':'')+' · '+n+' bleue'+(n>1?'s':'')+'</span><button data-do="restart">Recommencer</button></div><p role="status">'+note+'</p></div>'
}
function play(i){
 const ring=items[pos].figure==='starsRing';
 cardCaption='';
 if(chosen===-1)chosen=i;
 else if(i===chosen)chosen=-1;
 else if(Math.abs(i-chosen)===1||ring&&Math.abs(i-chosen)===6){
   cards[i]=!cards[i];cards[chosen]=!cards[chosen];moves++;chosen=-1;
   if(pos>=98&&cards.every((v,j)=>v===(j!==3)))cardCaption='🎉 Seule la carte 4 est dorée. Est-ce le minimum de coups ?'
 }else cardCaption='Ces deux cartes ne sont pas voisines. Choisis une voisine de la carte '+(chosen+1)+'.';
 board(ring);$('figure').querySelector('[data-card="'+i+'"]').focus({preventScroll:true});
 speak(cardCaption||(chosen<0?moves+' coups. '+cards.filter(Boolean).length+' étoiles bleues.':'Choisis une voisine de la carte '+(chosen+1)))
}
const modal=$('modal');
function popup(title,html){
 $('modalTitle').textContent=title;$('modalBody').innerHTML=html;
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;$('modalBody').scrollTop=0;modal.querySelector('[data-do="close"]').focus({preventScroll:true})
}
function tiles(group,redo=false){
 return '<div class="tiles">'+group.map(i=>{
 const correct=earned.has(i),seen=difficult.has(i)||revealed.has(i);
 return '<button data-jump="'+i+'"'+(redo?' data-repeat="1"':'')+' class="tile'+(correct?' ok':seen?' todo':'')+(pos===i?' current':'')+'" aria-label="Question '+(i+1)+(correct?', réussie':seen?', à revoir':'')+'">'+(i+1)+'</button>'
 }).join('')+'</div>'
}
function jump(){
 popup('Choisir une question','<div class="legend"><span>Réussie</span><span>À revoir</span><span>À découvrir</span></div>'+units.map((name,k)=>'<h3 class="jumpHead">'+(k+1)+' · '+name+'</h3>'+tiles(slice(k))).join(''));
 const here=modal.querySelector('.current');if(here)here.scrollIntoView({block:'nearest'})
}
function report(){
 const mistakes=all.filter(i=>difficult.has(i)||revealed.has(i)),missing=all.filter(i=>!earned.has(i));
 const first=all.filter(i=>earned.has(i)&&!difficult.has(i)).length;
 const status=!missing.length?'Félicitations, tu as terminé le cahier !':earned.size===0?'Commence par la question de ton choix.':'Chaque étoile correspond à une question réussie.';
 popup('Mon bilan','<div class="award"><img src="etoile.svg" width="38" alt=""><b>'+badge(earned.size)+' sur 100</b></div><p>'+status+'</p><div class="statLine"><span>Réussites au premier essai</span><b>'+first+'</b></div><div class="statLine"><span>Défis terminés</span><b>'+[25,26,27,28,29,30].filter(x=>all.every(i=>items[i].ex!==x||earned.has(i))).length+' / 6</b></div><div class="reportButtons">'+(missing.length?'<button class="primary" data-do="continue">Continuer '+icon('right')+'</button>':'')+'<button class="secondary" data-do="jump">Toutes les questions</button></div>'+(mistakes.length?'<h3 class="jumpHead">Pour t’entraîner encore</h3><p>Tu as hésité ou consulté la correction sur ces questions. Rejoue-les en gardant tes étoiles.</p>'+tiles(mistakes,true):'')+'<button class="reset" data-do="clear">Effacer ma progression</button>')
}
function guide(){
 popup('Mode d’emploi','<div class="guidetext"><p>Ce cahier de vacances est facultatif. Prends un crayon, une feuille et tes instruments de géométrie. Avance à ton rythme.</p><h3>Choisis ton parcours</h3><p>Utilise « Mon parcours » pour choisir une étape, ou le numéro de la question pour aller directement à un exercice. Les fractions sont un avant-goût du deuxième trimestre.</p><h3>Gagne des étoiles</h3><p>Il y a une seule bonne réponse par question. Tu peux demander un indice et réessayer sans perdre d’étoile. Si tu lis la correction, refais la question pour gagner son étoile.</p><h3>Retrouve ton travail</h3><p>Ta progression reste dans ce navigateur, sur cet appareil. « Mon bilan » te permet de retrouver les questions à revoir. Le bouton WhatsApp partage seulement le lien du cahier.</p><h3>Au clavier</h3><p>Appuie sur A, B, C ou D pour répondre, sur les flèches pour naviguer et sur Échap pour fermer une fenêtre.</p><p class="signature">Bonnes vacances et bon courage !<br>Faicel Missaoui</p></div>')
}
const actions={
 close:()=>modal.close(),jump,report,guide,
 chapters:()=>popup('Mon parcours','<div class="menu">'+catalog()+'</div><button class="secondary full" data-do="jump">'+icon('grid')+' Choisir une question</button>'),
 hint:()=>{showHint=!showHint;refresh();speak(showHint?items[pos].hint:'Indice masqué.');if(showHint)$('tip').scrollIntoView({block:'nearest',behavior:quiet()?'instant':'smooth'})},
 prev:()=>go(pos-1),next:()=>pos===99||earned.size===100&&justWon?report():go(pos+1),
 again:()=>go(pos,true),stop:()=>go(pos),
 reveal:()=>{if(locked())return;solution=true;showHint=false;justWon=false;wrong=-1;revealed.add(pos);if(!practice)difficult.add(pos);refresh();save();speak('Réponse '+items[pos].values[items[pos].right]+'. '+items[pos].why);scrollToEnd()},
 continue:()=>{const next=all.find(i=>i>=pos&&!earned.has(i))??all.find(i=>!earned.has(i));if(next!==undefined)go(next)},
 restart:()=>{chosen=-1;cards.fill(false);moves=0;cardCaption='';redraw();speak('Les sept cartes sont dorées.')},
 clear:()=>popup('Recommencer le cahier ?','<p>Les étoiles et la progression enregistrées dans ce navigateur seront effacées. Cette action est définitive.</p><div class="reportButtons"><button class="secondary" data-do="report">Annuler</button><button class="primary danger" data-do="confirm">Tout effacer</button></div>'),
 confirm:()=>{earned.clear();difficult.clear();revealed.clear();go(0)}
};
document.addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(!b||b.disabled)return;
 const d=b.dataset;
 if(d.do&&Object.hasOwn(actions,d.do))actions[d.do]();
 else if(d.stage!==undefined){const u=slice(Number(d.stage));go(u.find(i=>!earned.has(i))??u[0])}
 else if(d.answer!==undefined)answer(Number(d.answer));
 else if(d.jump!==undefined)go(Number(d.jump),d.repeat==='1');
 else if(d.card!==undefined)play(Number(d.card))
});
modal.addEventListener('click',e=>{
 if(e.target!==modal)return;
 const box=modal.getBoundingClientRect();
 if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)modal.close()
});
document.addEventListener('keydown',e=>{
 if(e.repeat||e.altKey||e.metaKey||e.ctrlKey||modal.open)return;
 const k=e.key.toUpperCase();
 if(k==='ARROWRIGHT'||k==='ARROWLEFT'){e.preventDefault();k==='ARROWRIGHT'?actions.next():actions.prev()}
 else if(/^[A-D1-4]$/.test(k)){e.preventDefault();answer('ABCD1234'.indexOf(k)%4)}
});
restore();cards=Array(7).fill(false);display(true);
