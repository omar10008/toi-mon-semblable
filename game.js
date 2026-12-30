const worlds = [
  {id:0, title:"Le racisme", subtitle:"Déconstruire les préjugés", emoji:"🌍", badge:"Briseur de préjugés", badgeIcon:"🛡️", intro:"Comprendre le racisme, c'est apprendre à reconnaître les injustices et à ne pas laisser les préjugés décider à notre place.", missions:[
    {title:"Une nouvelle arrivée",emoji:"🏫",story:"Dans ta classe, Lina vient d'arriver. Quelques élèves se moquent de son accent et de ses origines. Elle semble mal à l'aise. Tu es témoin de la scène.",choices:[
      {text:"Je ris avec le groupe pour ne pas être mis à l'écart.",points:0,good:false,feedback:"Rire avec le groupe peut renforcer l'humiliation. La pression des autres n'oblige pas à participer à une injustice."},
      {text:"Je refuse les moqueries et je propose à Lina de rejoindre notre groupe.",points:20,good:true,feedback:"Belle réaction ! Tu montres que les origines ne définissent pas la valeur d'une personne. Un geste d'accueil peut changer une journée."},
      {text:"Je lui demande calmement si elle souhaite de l'aide et j'en parle à un adulte si cela continue.",points:18,good:true,feedback:"C'est une réponse attentive. Écouter la personne concernée et chercher un soutien adapté peut aider à faire cesser les moqueries."}]},
    {title:"Un préjugé entendu",emoji:"💬",story:"Un ami affirme qu'on ne peut pas faire confiance aux personnes d'un certain pays. Il n'a rencontré qu'une seule personne de ce pays et généralise son expérience.",choices:[
      {text:"Je lui demande sur quoi il fonde cette généralisation et je rappelle que chacun est différent.",points:20,good:true,feedback:"Exactement. Un préjugé transforme une idée non vérifiée en jugement sur tout un groupe. Il faut regarder les personnes comme des individus."},
      {text:"Je répète cette affirmation à d'autres amis.",points:0,good:false,feedback:"Répéter une généralisation contribue à la diffuser. Une expérience isolée ne permet pas de juger toute une population."},
      {text:"Je change de sujet sans rien dire.",points:5,good:false,feedback:"Changer de sujet peut éviter un conflit immédiat, mais expliquer calmement pourquoi cette idée est injuste peut faire évoluer la discussion."}]},
    {title:"Être témoin",emoji:"🤝",story:"Dans un espace public, tu entends une personne être insultée à cause de sa couleur de peau. La situation devient tendue.",choices:[
      {text:"Je filme et je publie la scène pour faire le buzz.",points:0,good:false,feedback:"Publier une vidéo sans le consentement de la victime peut l'exposer davantage. Sa sécurité et sa dignité passent avant les vues."},
      {text:"J'évalue la sécurité, je soutiens la personne et je sollicite de l'aide si nécessaire.",points:20,good:true,feedback:"Très bon réflexe. Ne te mets pas en danger : soutenir la victime, chercher des témoins et demander de l'aide sont des actions utiles."},
      {text:"Je réponds par des insultes encore plus fortes.",points:3,good:false,feedback:"La colère est compréhensible, mais l'escalade verbale peut aggraver le danger. Une réponse ferme et sûre est préférable."}]}
  ]},
  {id:1,title:"La différence",subtitle:"Découvrir sans juger",emoji:"🎨",badge:"Curieux des cultures",badgeIcon:"🌈",intro:"Nos langues, nos habitudes et nos traditions peuvent être différentes. La curiosité respectueuse nous permet de mieux nous comprendre.",missions:[
    {title:"Une tradition inconnue",emoji:"🎉",story:"Un camarade raconte une fête traditionnelle que tu ne connais pas. Certains élèves trouvent cette coutume bizarre et se mettent à rire.",choices:[
      {text:"Je lui pose des questions avec respect pour mieux comprendre.",points:20,good:true,feedback:"Bravo ! Poser des questions sans se moquer permet de découvrir une autre culture et de créer un dialogue."},
      {text:"Je dis que ma culture est meilleure.",points:0,good:false,feedback:"Aucune culture ne rend une personne supérieure à une autre. La diversité mérite le respect."},
      {text:"Je l'écoute sans l'interrompre, même si je ne connais pas cette tradition.",points:16,good:true,feedback:"Écouter est déjà une belle preuve de respect. Tu peux ensuite poser des questions si la personne souhaite en parler."}]},
    {title:"La barrière de la langue",emoji:"🗣️",story:"Une nouvelle personne dans ton club parle encore difficilement la langue du groupe. Elle hésite à participer à une activité.",choices:[
      {text:"Je parle plus lentement et je vérifie qu'elle se sent incluse.",points:20,good:true,feedback:"Très bonne idée. Adapter sa communication sans infantiliser l'autre aide tout le monde à participer."},
      {text:"Je décide qu'elle ne pourra pas participer.",points:0,good:false,feedback:"Une difficulté linguistique ne doit pas devenir un motif d'exclusion. Cherchons des moyens de rendre l'activité accessible."},
      {text:"Je demande à quelqu'un de traduire si elle le souhaite.",points:18,good:true,feedback:"Bonne initiative : proposer de l'aide en respectant le choix de la personne favorise une participation réelle."}]},
    {title:"Des goûts différents",emoji:"🎧",story:"Ton groupe doit choisir une musique pour un événement. Une personne propose un style que tu n'aimes pas et que tu connais peu.",choices:[
      {text:"Je refuse immédiatement et je me moque de son choix.",points:0,good:false,feedback:"On peut ne pas aimer un style sans rabaisser la personne qui l'apprécie."},
      {text:"Je propose d'écouter un extrait et de chercher un compromis.",points:20,good:true,feedback:"Excellent ! Le compromis permet à chacun d'être entendu. La différence peut enrichir une décision collective."},
      {text:"Je laisse les autres décider sans écouter sa proposition.",points:5,good:false,feedback:"Laisser de côté une voix peut créer de l'exclusion. Une discussion équitable donne à chacun une chance de s'exprimer."}]}
  ]},
  {id:2,title:"L'acceptation",subtitle:"Faire une place à chacun",emoji:"💜",badge:"Allié de l'inclusion",badgeIcon:"🫶",intro:"Accepter l'autre, c'est reconnaître sa dignité et lui permettre de participer sans devoir cacher qui il est.",missions:[
    {title:"Le travail en équipe",emoji:"📚",story:"Pour un projet, un élève est souvent laissé de côté. Le groupe pense qu'il ne pourra pas contribuer, sans même lui demander son avis.",choices:[
      {text:"Je lui propose un rôle et je lui demande ce qu'il aimerait apporter.",points:20,good:true,feedback:"Bravo ! Inclure, ce n'est pas décider à la place de l'autre : c'est lui donner la possibilité de participer et de choisir."},
      {text:"Je le laisse travailler seul.",points:0,good:false,feedback:"L'exclusion peut renforcer l'isolement. Un projet d'équipe doit permettre à chacun de contribuer."},
      {text:"Je demande au groupe de répartir les tâches de façon équitable.",points:18,good:true,feedback:"Bonne démarche. Une répartition claire et équitable aide chacun à trouver sa place."}]},
    {title:"Une différence visible",emoji:"🧩",story:"Une personne a un style vestimentaire différent de celui de la majorité. Tu remarques que plusieurs personnes la dévisagent.",choices:[
      {text:"Je la traite normalement et je l'invite dans la conversation.",points:20,good:true,feedback:"Oui ! Une personne n'a pas à correspondre à une norme pour être accueillie et respectée."},
      {text:"Je lui demande de changer pour mieux s'intégrer.",points:0,good:false,feedback:"L'inclusion ne devrait pas exiger que quelqu'un efface sa personnalité pour être accepté."},
      {text:"Je lui fais un compliment sincère si elle semble à l'aise avec cela.",points:15,good:true,feedback:"Un compliment respectueux peut créer un lien. Pense toujours à respecter le confort de l'autre."}]},
    {title:"Écouter avant de juger",emoji:"👂",story:"Un ami te confie qu'il se sent rejeté par le groupe. Tu ne comprends pas entièrement ce qu'il vit, mais tu veux l'aider.",choices:[
      {text:"Je lui dis qu'il exagère.",points:0,good:false,feedback:"Minimiser son ressenti risque de le faire taire. Écouter sans juger est un premier soutien."},
      {text:"Je l'écoute, je lui demande ce dont il a besoin et je respecte sa réponse.",points:20,good:true,feedback:"Très belle réaction. L'empathie commence par l'écoute et le respect de ce que l'autre souhaite."},
      {text:"Je raconte immédiatement son histoire à tout le monde.",points:0,good:false,feedback:"Une confidence doit rester privée, sauf situation de danger nécessitant l'aide d'une personne de confiance."}]}
  ]},
  {id:3,title:"La solidarité",subtitle:"Agir face à la haine",emoji:"✊",badge:"Gardien du respect",badgeIcon:"🕊️",intro:"La solidarité transforme les valeurs en actions. Chacun peut contribuer à un environnement plus sûr et plus respectueux.",missions:[
    {title:"La haine en ligne",emoji:"📱",story:"Dans un groupe de discussion, une personne reçoit des commentaires haineux liés à ses origines. Plusieurs membres ajoutent des emojis moqueurs.",choices:[
      {text:"Je partage les commentaires pour les rendre viraux.",points:0,good:false,feedback:"Partager amplifie le contenu haineux et peut prolonger le préjudice."},
      {text:"Je soutiens la personne, signale les contenus et garde des preuves si c'est nécessaire.",points:20,good:true,feedback:"Très bon choix. Soutenir la cible, utiliser les outils de signalement et demander de l'aide sont des actions constructives."},
      {text:"Je réponds par des menaces.",points:2,good:false,feedback:"Les menaces peuvent aggraver la situation. Une réponse ferme, un signalement et un soutien à la victime sont plus sûrs."}]},
    {title:"Un message qui rassemble",emoji:"📣",story:"Ton établissement prépare une journée contre les discriminations. On te demande de proposer une idée pour faire participer le plus de personnes possible.",choices:[
      {text:"Organiser un mur de messages positifs et de témoignages volontaires.",points:20,good:true,feedback:"Excellente idée ! Un espace volontaire et respectueux permet de faire entendre plusieurs voix."},
      {text:"Obliger chaque personne à raconter une expérience personnelle.",points:0,good:false,feedback:"Personne ne doit être forcé à partager une expérience intime. La participation doit rester libre."},
      {text:"Créer une activité où les équipes découvrent des cultures et des histoires différentes.",points:20,good:true,feedback:"Très bonne proposition. Apprendre ensemble peut faire reculer les stéréotypes et favoriser les échanges."}]},
    {title:"Le courage au quotidien",emoji:"🌟",story:"Un proche fait une remarque discriminatoire pendant une conversation. Tu sais que le sujet est sensible et tu veux réagir sans humilier personne.",choices:[
      {text:"Je l'insulte devant tout le monde.",points:2,good:false,feedback:"L'humiliation peut fermer le dialogue. Tu peux désapprouver clairement les propos sans attaquer la personne."},
      {text:"J'explique calmement pourquoi la remarque peut blesser et j'ouvre la discussion.",points:20,good:true,feedback:"Bravo ! Une parole claire et respectueuse peut remettre en question un préjugé et encourager le changement."},
      {text:"Je fais comme si je n'avais rien entendu.",points:4,good:false,feedback:"Le silence peut laisser croire que la remarque est acceptable. Quand c'est possible et sûr, une réaction mesurée compte."}]}
  ]}
];

const quiz = [
  {q:"Qu'est-ce qu'un préjugé ?",a:["Une opinion formée sans connaissance suffisante","Une preuve scientifique","Une règle de politesse"],correct:0,why:"Un préjugé est un jugement préalable, souvent fondé sur des idées reçues plutôt que sur la connaissance réelle d'une personne."},
  {q:"Que faire si tu es témoin de harcèlement discriminatoire ?",a:["Partager la scène pour rire","Soutenir la personne et chercher de l'aide de façon sûre","Faire comme si rien ne se passait"],correct:1,why:"La sécurité compte. Soutenir la personne, signaler les faits et solliciter une personne de confiance sont des démarches utiles."},
  {q:"L'égalité signifie-t-elle que tout le monde doit être identique ?",a:["Oui, absolument","Non, chacun garde ses particularités et mérite les mêmes droits","Seulement à l'école"],correct:1,why:"L'égalité concerne les droits et la dignité, pas l'obligation d'être tous semblables."},
  {q:"Comment réagir face à une culture que tu connais peu ?",a:["La juger immédiatement","L'éviter","Écouter et poser des questions avec respect"],correct:2,why:"La curiosité respectueuse aide à découvrir les autres sans réduire leur identité à des stéréotypes."},
  {q:"Quel est le meilleur moyen de combattre la haine ?",a:["Répondre par davantage de haine","Agir avec respect, solidarité et courage","Exclure ceux qui pensent différemment"],correct:1,why:"Le respect, le dialogue, la protection des personnes visées et les actions solidaires contribuent à un environnement plus juste."}
];

const badgeDefinitions = worlds.map(w=>({id:w.id,name:w.badge,icon:w.badgeIcon,description:w.subtitle}));
const defaultState = {name:"",avatar:"🧑🏽‍🚀",completed:[],points:0,quizDone:false,quizScore:0};
let state = loadState();
let activeWorld = 0, activeMission = 0, activeQuiz = 0, quizAnswers = 0, soundOn = false;

const $ = id => document.getElementById(id);
function loadState(){try{return {...defaultState,...JSON.parse(localStorage.getItem("tms-save")||"{}")}}catch(e){return {...defaultState}}}
function saveState(){try{localStorage.setItem("tms-save",JSON.stringify(state))}catch(e){};$("saveStatus").textContent="● Progression sauvegardée";setTimeout(()=>$("saveStatus").textContent="● Sauvegarde automatique",1400)}
function showScreen(id){document.querySelectorAll(".screen").forEach(s=>s.classList.remove("active"));$(id).classList.add("active");window.scrollTo({top:0,behavior:"smooth"})}
function toast(message){$("toast").textContent=message;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),2300)}
function pointsTotal(){return state.points+(state.quizDone?state.quizScore*5:0)}
function beep(){if(!soundOn)return;try{const C=window.AudioContext||window.webkitAudioContext;const c=new C();const o=c.createOscillator(),g=c.createGain();o.connect(g);g.connect(c.destination);o.frequency.value=620;g.gain.value=.035;o.start();o.stop(c.currentTime+.09)}catch(e){}}

function renderMap(){
  $("smallName").textContent=state.name||"Joueur";$("smallAvatar").textContent=state.avatar;$("welcomePlayer").textContent=`Bonjour ${state.name||"joueur"} ! Prêt·e à faire la différence ?`;
  $("totalPoints").innerHTML=`${pointsTotal()} <small>PTS</small>`;
  $("progressText").textContent=`${state.completed.length} / 4 mondes terminés`;
  $("worldProgress").style.width=(state.completed.length/4*100)+"%";
  $("worldGrid").innerHTML="";
  worlds.forEach((w,i)=>{
    const unlocked=i===0||state.completed.includes(i-1);
    const done=state.completed.includes(i);
    const card=document.createElement("button");card.className="world-card";card.disabled=!unlocked;
    card.innerHTML=`<span class="world-state">${done?"✓":unlocked?"↗":"🔒"}</span><div class="world-number">MONDE 0${i+1}</div><div class="world-emoji">${w.emoji}</div><h3>${w.title}</h3><p>${w.subtitle}</p><div class="world-bottom">${done?"TERMINÉ · REJOUER":unlocked?"3 MISSIONS · EXPLORER":"TERMINE LE MONDE PRÉCÉDENT"}</div>`;
    card.addEventListener("click",()=>startWorld(i));$("worldGrid").appendChild(card);
  });
  if(state.completed.length===4&&!state.quizDone){const q=document.createElement("button");q.className="world-card";q.innerHTML='<span class="world-state"></span><div class="world-number">ÉPREUVE FINALE</div><div class="world-emoji">🧠</div><h3>Le grand quiz</h3><p>Teste ce que tu as appris.</p><div class="world-bottom">5 QUESTIONS · DÉMARRER</div>';q.addEventListener("click",startQuiz);$("worldGrid").appendChild(q)}
  if(state.quizDone){const q=document.createElement("button");q.className="world-card";q.innerHTML='<span class="world-state">✓</span><div class="world-number">ÉPREUVE FINALE</div><div class="world-emoji">🏆</div><h3>Quiz terminé</h3><p>Ton résultat : '+state.quizScore+'/5</p><div class="world-bottom">VOIR MON BILAN</div>';q.addEventListener("click",showFinal);$("worldGrid").appendChild(q)}
}
function startWorld(index){activeWorld=index;activeMission=0;showScreen("missionScreen");renderMission()}
function renderMission(){
  const w=worlds[activeWorld],m=w.missions[activeMission];
  $("missionCounter").textContent=`MISSION ${activeMission+1} / ${w.missions.length}`;
  $("missionPoints").textContent=`${pointsTotal()} PTS`;
  $("missionProgressFill").style.width=((activeMission+1)/w.missions.length*100)+"%";
  $("missionEmoji").textContent=m.emoji;$("missionWorld").textContent=`MONDE 0${activeWorld+1} · ${w.title.toUpperCase()}`;
  $("missionTitle").textContent=m.title;$("missionStory").textContent=m.story;
  $("feedbackBox").classList.add("hidden");$("choiceList").innerHTML="";
  m.choices.forEach((c,i)=>{const b=document.createElement("button");b.className="choice-button";b.textContent=String.fromCharCode(65+i)+". "+c.text;b.addEventListener("click",()=>chooseAnswer(i));$("choiceList").appendChild(b)});
}
function chooseAnswer(index){
  const m=worlds[activeWorld].missions[activeMission],c=m.choices[index];
  [...$("choiceList").children].forEach((b,i)=>{b.disabled=true;if(i===index)b.classList.add(c.good?"correct":"chosen")});
  state.best=state.best||{};const key=activeWorld+"-"+activeMission;const gain=Math.max(0,c.points-(state.best[key]||0));state.points+=gain;state.best[key]=Math.max(c.points,state.best[key]||0);saveState();beep();
  $("missionPoints").textContent=`${pointsTotal()} PTS`;
  $("feedbackHeading").textContent=c.good?` Bonne décision · +${gain} points`:`💡 Une occasion de réfléchir · +${gain} points`;
  $("feedbackText").textContent=c.feedback;$("feedbackBox").classList.remove("hidden");
  $("nextMission").textContent=activeMission===2?"Terminer ce monde →":"Mission suivante →";
}
function nextMission(){
  if(activeMission<2){activeMission++;renderMission();return}
  const w=worlds[activeWorld];if(!state.completed.includes(activeWorld)){state.completed.push(activeWorld);state.completed.sort();saveState()}
  $("worldCompleteTitle").textContent=`Bravo ${state.name||""} !`;
  $("worldCompleteText").textContent=w.intro;
  $("earnedBadge").innerHTML=`<span>${w.badgeIcon}</span><b>${w.badge}</b><small>Badge du monde ${activeWorld+1} · ${w.subtitle}</small>`;
  showScreen("worldCompleteScreen");
}
function renderBadges(){
  $("badgeGallery").innerHTML="";
  badgeDefinitions.forEach(b=>{const unlocked=state.completed.includes(b.id);const d=document.createElement("div");d.className=`badge-item panel ${unlocked?"unlocked":""}`;d.innerHTML=`<div class="badge-icon">${b.icon}</div><b>${b.name}</b><small>${unlocked?"Badge débloqué": "À débloquer"}<br>${b.description}</small>`;$("badgeGallery").appendChild(d)});
  const q=document.createElement("div");q.className=`badge-item panel ${state.quizDone?"unlocked":""}`;q.innerHTML=`<div class="badge-icon">🏆</div><b>Esprit éclairé</b><small>${state.quizDone?"Quiz terminé · "+state.quizScore+"/5":"À débloquer avec le quiz final"}</small>`;$("badgeGallery").appendChild(q);
}
function startQuiz(){activeQuiz=0;quizAnswers=0;showScreen("quizScreen");renderQuiz()}
function renderQuiz(){
  const q=quiz[activeQuiz];$("quizCounter").textContent=`${activeQuiz+1} / ${quiz.length}`;$("quizProgressFill").style.width=((activeQuiz+1)/quiz.length*100)+"%";
  $("quizQuestion").textContent=q.q;$("quizChoices").innerHTML="";$("quizFeedback").classList.add("hidden");
  q.a.forEach((a,i)=>{const b=document.createElement("button");b.className="choice-button";b.textContent=String.fromCharCode(65+i)+". "+a;b.addEventListener("click",()=>answerQuiz(i));$("quizChoices").appendChild(b)});
}
function answerQuiz(index){
  const q=quiz[activeQuiz],correct=index===q.correct;if(correct)quizAnswers++;
  [...$("quizChoices").children].forEach((b,i)=>{b.disabled=true;if(i===q.correct)b.classList.add("correct");else if(i===index)b.classList.add("chosen")});
  $("quizFeedbackHeading").textContent=correct?"✓ Bonne réponse !":"💡 À retenir";
  $("quizFeedbackText").textContent=q.why;$("quizFeedback").classList.remove("hidden");
  $("quizNext").textContent=activeQuiz===quiz.length-1?"Voir mon résultat →":"Question suivante →";
}
function finishQuiz(){state.quizDone=true;state.quizScore=quizAnswers;saveState();showFinal()}
function showFinal(){
  const score=pointsTotal();$("finalPoints").textContent=score;
  $("finalTitle").textContent=quizAnswers>=4||state.quizScore>=4?"Tu es un ambassadeur du respect !":"Tu as fait un pas important !";
  $("finalDescription").textContent=`Bravo ${state.name||"à toi"} ! Tu as terminé les quatre mondes et obtenu ${state.quizScore}/5 au quiz final. Continue à faire vivre ces valeurs dans tes gestes du quotidien.`;
  showScreen("finalScreen");
}
function resetGame(){if(!twice("reset","Clique encore pour effacer ta progression."))return;try{localStorage.removeItem("tms-save")}catch(e){};state={...defaultState,completed:[]};$("playerName").value="";document.querySelectorAll(".avatar-option").forEach((b,i)=>b.classList.toggle("selected",i===0));renderMap();showScreen("homeScreen");toast("Progression réinitialisée.")}

$("startButton").addEventListener("click",()=>{if(state.name){renderMap();showScreen("mapScreen")}else showScreen("profileScreen")});
$("howButton").addEventListener("click",()=>$("helpModal").classList.remove("hidden"));
$("closeHelp").addEventListener("click",()=>$("helpModal").classList.add("hidden"));
$("helpOkay").addEventListener("click",()=>$("helpModal").classList.add("hidden"));
$("profileContinue").addEventListener("click",()=>{const name=$("playerName").value.trim();if(!name){toast("Entre un prénom ou un pseudo pour continuer.");$("playerName").focus();return}state.name=name;state.avatar=document.querySelector(".avatar-option.selected").dataset.avatar;saveState();renderMap();showScreen("mapScreen")});
$("avatarGrid").addEventListener("click",e=>{const b=e.target.closest(".avatar-option");if(!b)return;document.querySelectorAll(".avatar-option").forEach(x=>x.classList.remove("selected"));b.classList.add("selected")});
$("backToMap").addEventListener("click",()=>{renderMap();showScreen("mapScreen")});
$("nextMission").addEventListener("click",nextMission);
$("returnMap").addEventListener("click",()=>{renderMap();showScreen("mapScreen")});
$("badgesButton").addEventListener("click",()=>{renderBadges();showScreen("badgesScreen")});
$("badgesBack").addEventListener("click",()=>{renderMap();showScreen("mapScreen")});
$("resetButton").addEventListener("click",resetGame);
$("quizBack").addEventListener("click",()=>{if(twice("quit","Clique encore pour quitter : la tentative sera perdue.")){renderMap();showScreen("mapScreen")}});
$("quizNext").addEventListener("click",()=>{if(activeQuiz<quiz.length-1){activeQuiz++;renderQuiz()}else finishQuiz()});
$("playAgain").addEventListener("click",()=>{renderMap();showScreen("mapScreen")});
$("finalMap").addEventListener("click",()=>{renderMap();showScreen("mapScreen")});
$("soundToggle").addEventListener("click",()=>{soundOn=!soundOn;$("soundToggle").textContent=soundOn?"♫":"♪";toast(soundOn?"Effet sonore activé":"Effet sonore désactivé")});
$("playerName").value=state.name;
if(state.name){renderMap()}

let asked="";function twice(k,msg){if(asked===k){asked="";return true}asked=k;toast(msg);setTimeout(()=>asked="",2300);return false}

/* ===== Effets sonores ===== */
soundOn = true; $("soundToggle").textContent = "♫";
const sons = { clic:[440], good:[523,659,784], bad:[300,220], monde:[523,659,784,1047], badge:[784,988,1175] };
let audioCtx;
function sfx(nom, delai = 0) {
  if (!soundOn) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    audioCtx.resume();
    sons[nom].forEach((f, i) => {
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      const t = audioCtx.currentTime + delai + i * 0.11;
      o.type = nom === "bad" ? "triangle" : "sine"; o.frequency.value = f;
      g.gain.setValueAtTime(0.08, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
      o.connect(g); g.connect(audioCtx.destination); o.start(t); o.stop(t + 0.2);
    });
  } catch (e) {}
}
beep = function () {};

/* ===== Nouveaux badges ===== */
const notes = () => Object.values(state.best || {});
const extras = [
  { icon:"👣", nom:"Premier pas", regle:"Répondre à une mission", ok:() => notes().length >= 1 || state.completed.length > 0 },
  { icon:"💖", nom:"Grand cœur", regle:"5 réponses à 20 points", ok:() => notes().filter(p => p === 20).length >= 5 },
  { icon:"🌉", nom:"Bâtisseur de ponts", regle:"Atteindre 150 points", ok:() => pointsTotal() >= 150 },
  { icon:"🗺️", nom:"Grand explorateur", regle:"Terminer les 4 mondes", ok:() => state.completed.length === 4 },
  { icon:"🧠", nom:"Sans faute", regle:"5/5 au quiz", ok:() => state.quizDone && state.quizScore === 5 },
  { icon:"👑", nom:"Ambassadeur", regle:"12 bonnes réactions", ok:() => notes().filter(p => p >= 15).length === 12 }
];
const afficherBadges = renderBadges;
renderBadges = function () {
  afficherBadges();
  extras.forEach(b => {
    const ok = b.ok(), d = document.createElement("div");
    d.className = "badge-item panel" + (ok ? " unlocked" : "");
    d.innerHTML = `<div class="badge-icon">${b.icon}</div><b>${b.nom}</b><small>${ok ? "Badge débloqué" : "À débloquer"}<br>${b.regle}</small>`;
    $("badgeGallery").appendChild(d);
  });
};
let obtenus = new Set(extras.filter(b => b.ok()).map(b => b.nom));

/* Joue un son et annonce les badges après chaque clic */
document.addEventListener("click", e => {
  const bouton = e.target.closest("button");
  if (!bouton) return;
  if (bouton.classList.contains("choice-button")) sfx(bouton.classList.contains("correct") ? "good" : "bad");
  else if (bouton.id === "nextMission" && $("worldCompleteScreen").classList.contains("active")) sfx("monde");
  else sfx("clic");
  const actuels = extras.filter(b => b.ok());
  const nouveaux = actuels.filter(b => !obtenus.has(b.nom));
  obtenus = new Set(actuels.map(b => b.nom));
  if (nouveaux.length) { toast("Nouveau badge : " + nouveaux.map(b => b.icon + " " + b.nom).join(", ")); sfx("badge", 0.4); }
});
