/* Sociality — Het Skatepark, digital playtest V4.1 compact story.
 * Each choice, category assignment, and terminal state is based on the uploaded physical cards.
 * Original card text is shown by default; original card images remain available in a modal.
 */
(()=>{'use strict';
const GAME={
'1': {title:'HET SKATEPARK: DE START', cats:[],choices:[['Je richt je eerst op gesprekken met de jongeren.','1A'],['Je richt je op draagvlak en het verzet in de buurt.','1B']]},
'1A':{title:'BEGIN BIJ DE JONGEREN',cats:['inclusie','formeel','collectief'],choices:[['Nodig jongeren uit voor overleg op kantoor.','2A'],['Praat op straat met jongeren, zonder agenda.','2B']]},
'1B':{title:'BEGIN BIJ DE INWONERS',cats:['cohesie','formeel','collectief'],choices:[['Organiseer een open inwonersavond voor de hele wijk.','2C'],['Praat individueel met inwoners op straat.','2D']]},
'2A':{title:'EEN JONGERENOVERLEG',cats:['cohesie','formeel','collectief'],choices:[['Betrek jongeren actief bij het vervolg van het skateveldje.','3A'],['Verken de zorgen over drugs en zoek contact met het meisje.','3B']]},
'2B':{title:'GESPREK OP STRAAT',cats:['cohesie','informeel','collectief'],choices:[['Betrek jongeren actief bij het vervolg.','3A'],['Onderzoek de zorgen over drugs en zoek contact met het meisje.','3B'],['Regel met de gemeente een tijdelijke pop-up skateplek.','3C']]},
'2C':{title:'OPEN INWONERSAVOND',cats:['cohesie','formeel','collectief'],choices:[['Richt je op veiligheid en spanningen in de wijk.','5A'],['Betrek de jongeren bij de zorgen van de wijkbewoners.','3A'],['Verken eerst de zorgen over drugs en zoek contact met het meisje.','3B']]},
'2D':{title:'GESPREK OP STRAAT',cats:['cohesie','informeel','collectief'],choices:[['Richt je op de spanningen en veiligheid in de wijk.','5A'],['Vraag twee welwillende buurtbewoners om mee te denken.','3D']]},
'3A':{title:'JONGEREN BETREKKEN',cats:['empowerment','informeel','collectief'],choices:[['Leid twee jongeren op tot jeugdambassadeur.','4A'],['Laat jongeren een plan presenteren tijdens een buurtpicknick.','4B'],['Organiseer een picknick met jongeren en buurtbewoners.','4C']]},
'3B':{title:'GESPREK OVER DRUGS',cats:['zekerheid','informeel','individueel'],choices:[['Voer een vervolggesprek over middelengebruik en strafbaar gedrag.','4E'],['Organiseer met haar, jongeren en inwoners een buurtpicknick.','4C']]},
'3C':{title:'POP-UP SKATEPARK',cats:['zekerheid','informeel','collectief'],choices:[],end:'fail'},
'3D':{title:'PLAN VAN INWONERS',cats:['zekerheid','informeel','collectief'],choices:[['Organiseer samen met inwoners en jongeren een buurtpicknick.','4C'],['Vertaal het reglement naar jongerentaal.','4D']]},
'4A':{title:'JEUGDAMBASSADEURS',cats:['empowerment','formeel','individueel'],choices:[['Help de jongere om een stage te bemachtigen.','5D'],['Laat de jeugdambassadeur helpen bij vergunningen en voorzieningen.','5C']]},
'4B':{title:'JONGERENPLAN',cats:['empowerment','formeel','collectief'],choices:[['Richt je op de weerstand van wijkbewoners.','5A'],['Betrek lokale ondernemers.','5B'],['Werk samen plannen uit, met vergunningen en voorzieningen.','5C']]},
'4C':{title:'GESPREK OP STRAAT',cats:['cohesie','informeel','collectief'],choices:[['Richt je op het wantrouwen van wijkbewoners.','5A'],['Ondersteun de student bij het betrekken van lokale ondernemers.','5B'],['Regel samen vergunningen en voorzieningen.','5C']]},
'4D':{title:'JEUGDTAAL',cats:['zekerheid','formeel','collectief'],choices:[],end:'fail'},
'4E':{title:'INDIVIDUELE AANPAK',cats:['zekerheid','formeel','individueel'],choices:[],end:'fail'},
'5A':{title:'GAAN VOOR VEILIGHEID',cats:['cohesie','informeel','collectief'],choices:[],end:'fail'},
'5B':{title:'LOKALE ONDERNEMERS',cats:['empowerment','informeel','individueel'],choices:[['Pak kaart 6: ga naar de afronding.','6']]},
'5C':{title:'VOORZIENINGEN REGELEN',cats:['inclusie','formeel','collectief'],choices:[['Pak kaart 6: ga naar de afronding.','6']]},
'5D':{title:'BIJDRAGEN AAN KANSEN',cats:['empowerment','formeel','individueel'],choices:[],end:'fail'},
'6': {title:'HET SKATEPARK IS EEN SUCCES!',cats:[],choices:[],end:'finish'}
};
const SOURCE_STORIES={"1":{"pink":"Jongeren in een middelgroot dorp willen hun skatebaan uitbreiden met een overkapping en bankjes. De baan ligt aan de rand van de woonwijk, naast de sportvelden. Het is een populaire hangplek. Dat zorgt soms voor overlast door brommers, harde muziek en af en toe signalen van drugsgebruik of -dealen.","black":"Vroeger hielp de gepensioneerde meester van de basisschool als brug tussen jongeren en buurt, maar sinds zijn overlijden is dat contact verslechterd. Omwonenden durven de jongeren niet goed aan te spreken op hun gedrag. De gemeente neemt de wens van de jongeren serieus, maar wil eerst weten of er genoeg steun is vanuit de buurt."},"1A":{"pink":"Je richt je eerst op de jongeren. Je vindt dat er gesprekken moeten zijn om te horen wat er volgens hen nodig is in de wijk.","black":""},"1B":{"pink":"Jij gaat in op de weerstand in de buurt, je vindt dat er gesprekken moeten zijn met de inwoners. Niet om te overtuigen, maar om echt te luisteren.","black":""},"2A":{"pink":"Je nodigt een aantal jongeren uit voor een overleg en hoort dat zij zich jarenlang buitengesloten hebben gevoeld bij beslissingen over de wijk. Ze voelen zich niet erkend.","black":"Daarnaast blijkt de zorg van inwoners over drugs niet helemaal ongegrond; ook de jongeren hebben zorg over één meisje."},"2B":{"pink":"In de avond ben je te vinden op straat. Je praat met jongeren, zonder agenda. Daar hoor je het echte verhaal: “Er is niks te doen. We willen gewoon een plek waar we niet worden weggestuurd.”","black":"Je hoort ook dat er inderdaad wordt geblowd en dat de jongeren over het drugsgebruik van één meisje in de groep oprechte zorgen hebben."},"2C":{"pink":"De open bewonersavond loopt niet zo lekker. Sommige mensen zijn de hele tijd aan het woord en zijn eigenlijk overal tegen. Ze maken zich vooral zorgen over drugsgebruik en mogelijke waardevermindering van hun huizen.","black":"Een paar vinden het allemaal wel best, als de jongeren maar geen overlast veroorzaken. Dat drugsgebruik van dat ene meisje, dat vindt iedereen wel zorgelijk."},"2D":{"pink":"Je gaat de straat op en praat met inwoners, zonder agenda. Daar hoor je het echte verhaal: “Het gaat helemaal niet om dat skateparkje. Er is wantrouwen en een vijandige sfeer op straat. Dat loopt steeds hoger op.”","black":"Er zijn zoveel dingen aan de hand; onderlinge spanningen, drugsgebruik, angst voor overlast. Het klinkt behoorlijk onveilig."},"3A":{"pink":"Je besluit de jongeren actief te betrekken, hun talenten te benutten en hun positie te versterken. Je wil ook dat ze de zorgen van de inwoners begrijpen.","black":"Je kunt dat op verschillende manieren doen. Je kunt gaan werken met de sleutelfiguren die je al kent, je kunt de hele groep benaderen of meteen ook buurtbewoners betrekken."},"3B":{"pink":"Je gaat eerst de zorgen over drugs verkennen en zoekt contact met het meisje waar volgens anderen zorgen over zijn. Je doet dat eerst eens informeel, je moet het niet meteen te groot maken.","black":"Het meisje waardeert de zorgen van anderen. Ze wordt er emotioneel van en biecht dan op dat ze zó weinig geld heeft, dat ze zelfs weleens wiet heeft verkocht aan anderen."},"3C":{"pink":"Je regelt met de gemeente een tijdelijke “pop-up skateplek” met pallets, een container en verlichting.","black":"Je hebt goed je weg gevonden binnen de gemeente en dit kunnen realiseren. Je vergat alleen de jongeren én de buurt te betrekken. Daarmee mis je draagvlak en ga je voorbij aan de keuzes die jongeren en inwoners zelf willen maken over hun omgeving."},"3D":{"pink":"Je vraagt twee welwillende buurtbewoners om mee te denken over het skateparkje. Zij gaan direct van start. Ze zijn bang voor overlast.","black":"Ze stellen een reglement op en hebben ook een verzoek ingediend bij de gemeente voor verscherpt toezicht. Dat was niet helemaal de bedoeling! Je denkt dat ze wat stappen zijn vergeten. Je bedankt de actieve inwoners en legt je twijfel over deze oplossing uit."},"4A":{"pink":"Je leidt twee jongeren op tot jeugdambassadeur. Ze leren enorm veel en zijn een goede brug tussen de jongeren en de gemeente.","black":"Een van hen kan het werk voor het skatepark zelfs gebruiken als stage voor school. De contacten bij de gemeente zijn nu warm. Hij vraagt of je een goed woordje voor hem wil doen."},"4B":{"pink":"Je zorgt dat jongeren zelf een plan opstellen: openingstijden, geluidsmaatregelen, wie houdt toezicht. De jongeren geven een sterke presentatie tijdens een picknick.","black":"Sommige bewoners zijn onder de indruk, maar anderen blijven wantrouwig; het is volgens hen altijd gezeik in de wijk. Na de picknick melden zich een paar bewoners: Als het zó wordt aangepakt, willen zij ook wel meedenken. Je brengt alle belangstellenden snel bij elkaar om samen concrete plannen te gaan maken."},"4C":{"pink":"Iedereen, jong en oud, die je vroeg om mee te helpen, werkt mee aan de organisatie van een buurtpicknick. Tijdens de picknick ontstaan er nieuwe contacten én de mooiste plannen.","black":"Er is voor iedereen ruimte om een mening te geven. Een jonge, studerende inwoner opperde het idee om bij lokale ondernemers om sponsoring te gaan vragen. De student biedt aan dat als stage-opdracht te doen bij het plaatselijke transportbedrijf. Ondanks het enthousiasme blijven sommige inwoners wantrouwig; het is volgens hen altijd gezeik in de wijk."},"4D":{"pink":"Je hebt de bewoners een actieve rol gegeven en daarmee had je oog voor de waarde van de woningen en het belang van inspraak. Je gaf deze twee inwoners een stem; ze voelden zich echt gehoord.","black":"Je vergat echter de jongeren hierin een stem te geven en nu hebben de twee inwoners het gevoel dat hun inzet voor niets is geweest."},"4E":{"pink":"Je kiest voor de zorg over het meisje én het verkopen van wiet. Dat is belangrijk, dat gaat over veiligheid. Van een individu, maar ook van anderen in de wijk. Dat gaat over sociaaleconomische zekerheid.","black":"Via dit spoor kies je voor een individuele benadering, je miste de kans om de groep te betrekken. Zij zouden een belangrijke rol kunnen spelen in je aanpak."},"5A":{"pink":"Je richt je op de weerstand en het wantrouwen tussen de wijkbewoners.","black":"Het gevoel van gezamenlijkheid is heel erg belangrijk in wijken, dorpen en steden. Het is goed om daar aandacht aan te geven. Je bent alleen voorbij gegaan aan wat er al wél was en aan de wens van de jongeren. Een skatepark zit er voorlopig niet in."},"5B":{"pink":"De picknick was een gouden greep. Je brengt alle belangstellenden snel bij elkaar. Nú is er enthousiasme! Een van de bewoners ondersteunt een student, zodat deze leert hoe je sponsoring kan aanvragen bij lokale ondernemers.","black":"Het spontane idee van een jonge skater en een oudere buurtbewoner was ook mooi: leg om het skateparkje een geluidswal aan met veel groen. Samen komen de jongeren, de inwoners en andere belanghebbenden tot realistische plannen."},"5C":{"pink":"De picknick was een gouden greep. Je brengt alle belangstellenden snel bij elkaar. Nú is er enthousiasme! Samen komen de jongeren, de inwoners en andere belanghebbenden tot realistische plannen.","black":"De gemeente is onder de indruk van de initiatieven. Ze helpen jou en de jongeren om soepel een vergunning te kunnen krijgen en nemen deze ervaringen mee om toegang tot gemeentelijke voorzieningen in de toekomst toegankelijker te maken."},"5D":{"pink":"De twee leren enorm veel en zijn een goede brug tussen de jongeren en de gemeente.","black":"Toch heb je hiermee iets over het hoofd gezien: niet alle jongeren voelen zich vertegenwoordigd en de buurtbewoners ben je uit het oog verloren. Er is geen saamhorigheid."},"6":{"pink":"Het skateparkje kon snel worden gerealiseerd omdat de gemeente tegenwoordig met ‘slimme loketten’ werkt. De flinke sponsoring van het lokale transportbedrijf hielp mee bij het aanleggen van een groene geluidswal, dat hielp bij het wegnemen van weerstand en de angst voor waardevermindering van huizen.","black":"Door de inzet van de actieve jongeren en inwoners ontstaat een bredere dialoog in de wijk. Ook andere groepen – zoals ouderen – geven aan wat zij nodig hebben om fijn te leven in de wijk. Er is een commissie opgericht met jongeren en buurtbewoners. Ze hebben regelmatig afspraken om tijden, toezicht en onderhoud te bespreken én ze organiseren een jaarlijkse buurtpicknick in het skateparkje. Dankzij jouw keuzes is er wederzijds begrip ontstaan. De jongeren en de inwoners uit de buurt zijn serieus genomen én hebben geleerd hun stem te gebruiken. De buurt heeft invloed gehad en voelt zich betrokken. Het skatepark komt er – met afspraken over veiligheid, tijden, toezicht en beheer."}};
const SOURCE_ENDINGS={"3C":"Daarmee mis je Sociaal empowerment en Sociale cohesie.","4D":"Daarmee mis je Sociale cohesie en Sociale inclusie.","4E":"Daarmee mis je Sociale empowerment en Sociale cohesie.","5A":"Daarmee mis je Sociale empowerment. EINDE SKATEPARK.","5D":"Daarmee mis je Sociaaleconomische zekerheid, Sociale cohesie en Sociale inclusie."};
const CONCEPTS=[
['zekerheid','Meedoen','#4274b7','Sociaaleconomische zekerheid: mensen beschikken over de basisvoorwaarden om mee te doen.'],
['cohesie','Erbij horen','#efa21c','Sociale cohesie: verbondenheid, vertrouwen, solidariteit en het gevoel erbij te horen.'],
['inclusie','Ertoe doen','#cd1924','Sociale inclusie: gelijkwaardigheid, toegankelijkheid en volwaardig meedoen.'],
['empowerment','Jezelf zijn','#842282','Sociale empowerment: de ruimte om invloed uit te oefenen en eigen keuzes te maken.'],
['collectief','Collectief','#59abce','Gericht op groepen, gemeenschappen en maatschappelijke omstandigheden (meso- en macroniveau).'],
['individueel','Individueel','#59abce','Gericht op individuele mensen en hun directe netwerk (microniveau).'],
['formeel','Formeel','#59abce','Handelen vanuit methoden, afspraken, regels en procedures.'],
['informeel','Informeel','#59abce','Flexibel en nabij handelen, buiten de vaste procedures waar passend.']
];
// Marker coordinates align to the printed movable cards, rather than the coloured quadrants.
const POS={zekerheid:[34,34],cohesie:[66,34],inclusie:[34,67],empowerment:[66,67],collectief:[50,18],individueel:[50,81],formeel:[15.6,50],informeel:[84.8,50]};
const PAWN_X={0:11,1:16,2:31,3:44,4:56,5:69,6:85};
const $=s=>document.querySelector(s);
const asset=name=>(window.SG_EMBEDDED_ASSETS&&window.SG_EMBEDDED_ASSETS[name])||'assets/'+name;
const DEFAULT=()=>({current:'1',seen:['1'],trail:['1'],jokers:2,chosen:{},started:false});
let state=DEFAULT();
let lastEarned=[];
let cardBack=false;
try{const stored=JSON.parse(localStorage.getItem('sociality-skatepark-v1')||'null');if(stored&&GAME[stored.current]&&Array.isArray(stored.seen)&&Array.isArray(stored.trail)&&typeof stored.jokers==='number')state={...DEFAULT(),...stored}}catch(e){}

/* V4.3: optional, original Sociality music and reward/interaction sounds.
   Audio playback is browser-gesture activated; unavailable audio is handled gracefully.
   Concept sounds play ONLY for newly earned categories (no sound for duplicates).
   SFX and background music can be muted independently. */
const SG_AUDIO_PREF_KEY='sociality-audio-v43';
const audioPrefs={music:true,sfx:true};
try{const p=JSON.parse(localStorage.getItem(SG_AUDIO_PREF_KEY)||'null');if(p){if(typeof p.music==='boolean')audioPrefs.music=p.music;if(typeof p.sfx==='boolean')audioPrefs.sfx=p.sfx}}catch(e){}
const SG_AUDIO_VOLUME={music:.43,collect:.78,click:.34,joker:.60,win:.72};
const musicTrack=new Audio(asset('audio/music.mp3'));
musicTrack.loop=true;musicTrack.preload='auto';musicTrack.volume=SG_AUDIO_VOLUME.music;
const soundTracks={};
for(const type of ['collect-1','collect-2','collect-3','click','joker','win']){
 const sound=new Audio(asset('audio/'+type+'.wav'));
 sound.preload='auto';sound.volume=type.startsWith('collect')?SG_AUDIO_VOLUME.collect:SG_AUDIO_VOLUME[type];
 soundTracks[type]=sound;
}
let audioActivated=false;
function saveAudioPrefs(){try{localStorage.setItem(SG_AUDIO_PREF_KEY,JSON.stringify(audioPrefs))}catch(e){}}
function refreshAudioButtons(){
 const m=$('#sg-toggle-music'),s=$('#sg-toggle-sfx');
 m.setAttribute('aria-pressed',String(audioPrefs.music));
 s.setAttribute('aria-pressed',String(audioPrefs.sfx));
 m.querySelector('.sg-audio-label').textContent=audioPrefs.music?'Muziek aan':'Muziek uit';
 s.querySelector('.sg-audio-label').textContent=audioPrefs.sfx?'Geluid aan':'Geluid uit';
 s.querySelector('.sg-audio-icon').textContent=audioPrefs.sfx?'🔊':'🔇';
 m.title=audioPrefs.music?'Achtergrondmuziek uitzetten':'Achtergrondmuziek aanzetten';
 s.title=audioPrefs.sfx?'Geluidseffecten uitzetten':'Geluidseffecten aanzetten';
 m.setAttribute('aria-label',m.title);s.setAttribute('aria-label',s.title);
}
function startMusic(){
 if(!audioActivated||!audioPrefs.music)return;
 if(!musicTrack.paused)return;
 const p=musicTrack.play();if(p&&typeof p.catch==='function')p.catch(()=>{});
}
function activateAudio(){audioActivated=true;startMusic()}
function playEffect(key){
 if(!audioPrefs.sfx||!audioActivated||!soundTracks[key])return;
 const sound=soundTracks[key];
 try{sound.pause();sound.currentTime=0;const p=sound.play();if(p&&typeof p.catch==='function')p.catch(()=>{})}catch(e){}
}
function awardSound(count){
 if(count>0)playEffect('collect-'+Math.min(3,count));
}
$('#sg-toggle-music').addEventListener('click',()=>{
 audioActivated=true;audioPrefs.music=!audioPrefs.music;saveAudioPrefs();refreshAudioButtons();
 if(audioPrefs.music)startMusic();else musicTrack.pause();
});
$('#sg-toggle-sfx').addEventListener('click',()=>{
 audioActivated=true;audioPrefs.sfx=!audioPrefs.sfx;saveAudioPrefs();refreshAudioButtons();
 if(audioPrefs.sfx)playEffect('click');
});
// The first pointer/key interaction can unlock audio even for a resumed saved game.
document.addEventListener('pointerdown',activateAudio,{once:true});
document.addEventListener('keydown',activateAudio,{once:true});
refreshAudioButtons();

function save(){try{localStorage.setItem('sociality-skatepark-v1',JSON.stringify(state))}catch(e){}}
function uniqueConcepts(){return new Set(state.seen.flatMap(id=>GAME[id]?.cats||[]))}
function stage(){return state.current==='1'?0:Number(state.current[0])||0}
function node(){return GAME[state.current]}
function makeButton(text,className,click){const b=document.createElement('button');b.type='button';b.textContent=text;b.className=className;b.addEventListener('click',click);return b}
function render(){const n=node(),found=uniqueConcepts(),t=stage();
 $('#sg-board-img').src=asset('board.webp');$('#sg-pawn').style.left=PAWN_X[t]+'%';
 $('#sg-round').textContent=n.end==='finish'?'FINISH':t===0?'START':'VAKJE '+t+' / 6';
 $('#sg-progress-num').textContent=found.size+' / 8';$('#sg-barfill').style.width=(found.size/8*100)+'%';
 $('#sg-cardnumber').textContent='KAART '+state.current;$('#sg-cardtitle').textContent=n.title;
 const story=SOURCE_STORIES[state.current]||{};
 $('#sg-story-pink').textContent=story.pink||'';$('#sg-story-black').textContent=story.black||'';
 $('#sg-story-black').hidden=!story.black;
 const conclusion=$('#sg-story-conclusion'),endNote=SOURCE_ENDINGS[state.current];conclusion.hidden=!endNote;conclusion.textContent=endNote||'';
 $('#sg-story-scroll').scrollTop=0;
 const cardline=$('#sg-cardcats');cardline.replaceChildren();n.cats.forEach(k=>{const c=CONCEPTS.find(x=>x[0]===k);const e=document.createElement('span');e.className='sg-cat';e.style.setProperty('--cat-color',c[2]);e.textContent=c[1];cardline.append(e)});
 const marker=$('#sg-boardmarkers');marker.replaceChildren();found.forEach(k=>{
  const concept=CONCEPTS.find(c=>c[0]===k);
  const m=document.createElement('div');m.className='sg-conceptmark sg-award-'+k+(lastEarned.includes(k)?' sg-new-award':'');
  m.style.left=POS[k][0]+'%';m.style.top=POS[k][1]+'%';m.style.setProperty('--award-color',concept[2]);
  m.style.setProperty('--award-angle',({zekerheid:'43deg',cohesie:'-43deg',inclusie:'-43deg',empowerment:'43deg'}[k]||'0deg'));
  m.setAttribute('role','img');m.setAttribute('aria-label',concept[1]+' verzameld');
  const raised=document.createElement('span');raised.className='sg-award-card';
  const art=document.createElement('img');art.src=asset('concepts/'+k+'.webp');art.alt='';art.draggable=false;
  raised.append(art);
  const chip=document.createElement('span');chip.className='sg-award-check';chip.textContent='✓';
  m.append(raised,chip);marker.append(m);
});
 const tokens=$('#sg-tokens');tokens.replaceChildren();CONCEPTS.forEach(c=>{let e=makeButton((found.has(c[0])?'✓ ':'○ ')+c[1],'sg-token'+(found.has(c[0])?' active':''),()=>showConcept(c));e.style.setProperty('--token-color',c[2]);e.title=c[3];tokens.append(e)});
 $('#sg-joker-count').textContent=state.jokers+' over';$('#sg-use-joker').disabled=state.jokers===0||!n.end||(n.end==='finish'&&found.size===8);
 $('#sg-history').textContent=state.trail.join('  →  ');
 const options=$('#sg-choices');options.replaceChildren();$('#sg-ending').hidden=true;
 if(n.choices.length){$('#sg-choices-title').textContent='WAT DOE JE?';$('#sg-choice-note').textContent='Bespreek de opties en maak samen een keuze.';n.choices.forEach(([label,id])=>{const b=document.createElement('button');b.type='button';b.className='sg-choice'+((state.chosen[state.current]||[]).includes(id)?' chosen-before':'');const code=document.createElement('span');code.className='sg-choice-code';code.textContent=id;const content=document.createElement('span');content.textContent=label;if((state.chosen[state.current]||[]).includes(id)){const v=document.createElement('small');v.textContent='Eerder gekozen';content.append(v)}const arrow=document.createElement('span');arrow.className='sg-arrow';arrow.textContent='›';b.append(code,content,arrow);b.onclick=()=>choose(id);options.append(b)});
 }else{const end=$('#sg-ending');end.hidden=false;const win=n.end==='finish'&&found.size===8;end.className='sg-ending'+(win?' success':'');$('#sg-choices-title').textContent=win?'GEFELICITEERD!':n.end==='finish'?'FINISH BEREIKT':'EINDE VAN DIT SPOOR';$('#sg-choice-note').textContent=win?'Je hebt beide doelen gehaald!':n.end==='finish'?'De casus is geslaagd, maar je hebt nog niet alle acht begrippen.':'Deze keuze heeft het skatepark niet dichterbij gebracht.';
 end.textContent=win?'🏆 Gewonnen! Je bereikte de finish én legde alle 8 sociale kwaliteit-kaartjes op het bord.':n.end==='finish'?`Je verzamelde ${found.size} van 8 begrippen. Ga met een joker terug en probeer een andere aanpak.`:'Gebruik een joker om terug te gaan naar een eerdere speelkaart en een nieuwe keuze te maken.';
 if(state.jokers>0&&!win)end.append(makeButton('🃏 Kies een eerdere speelkaart','sg-actionbtn',useJoker));else if(!win)end.append(makeButton('↻ Begin opnieuw','sg-actionbtn',reset));else end.append(makeButton('↻ Nog eens spelen','sg-actionbtn',reset));}
 save();resizeParent();
}
/* When a small-screen user makes a choice farther down the page, bring the
   new card's story back into view. Avoid moving the viewport on large desktops. */
function revealUpdatedStory(){
 if(window.innerHeight>900&&window.innerWidth>820)return;
 window.requestAnimationFrame(()=>{
  const heading=$('.sg-cardheading');if(!heading)return;
  const bounds=heading.getBoundingClientRect();
  if(bounds.top<-8||bounds.top>window.innerHeight*.55){
   const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
   heading.scrollIntoView({behavior:reduced?'instant':'smooth',block:'start'});
  }
 });
}
function choose(id){const from=state.current,card=GAME[from];if(!card.choices.some(x=>x[1]===id)||!GAME[id])return;lastEarned=GAME[id].cats.filter(k=>!uniqueConcepts().has(k));playEffect('click');cardBack=false;state.chosen[from]=[...(state.chosen[from]||[]),id];state.current=id;state.trail.push(id);if(!state.seen.includes(id))state.seen.push(id);render();revealUpdatedStory();if(lastEarned.length){const count=lastEarned.length;window.setTimeout(()=>awardSound(count),135)};if(id==='6'&&uniqueConcepts().size===8)showEndModal()}
function reset(){state=DEFAULT();lastEarned=[];cardBack=false;state.started=true;render();closeModal()}
function closeModal(){$('#sg-overlay').hidden=true;$('#sg-modal-body').replaceChildren();resizeParent()}
function openModal(title,content){$('#sg-modal-title').textContent=title;const holder=$('#sg-modal-body');holder.replaceChildren();if(typeof content==='string')holder.innerHTML=content;else holder.append(content);$('#sg-overlay').hidden=false;resizeParent();$('#sg-modal-close').focus()}
function showConcept(c){openModal(c[1],`<p>${c[3]}</p><p>In het spel herken je deze theorie door na elke interventie de bijbehorende sociale-kwaliteitkaart te bekijken en op het bord te leggen.</p>`)}
function useJoker(){if(state.jokers<1)return;const list=state.seen.filter(id=>id!==state.current&&GAME[id]?.choices?.length);const wrap=document.createElement('div');const intro=document.createElement('p');intro.textContent='Kies een eerder gespeelde kaart en maak vanaf daar een andere keuze. De eerder verzamelde begrippen blijven op het spelbord staan. Je hebt nog '+state.jokers+' joker(s).';wrap.append(intro);
 list.forEach(id=>{const b=makeButton('KAART '+id+' — '+GAME[id].title,'sg-historybutton',()=>{state.jokers--;state.current=id;playEffect('joker');lastEarned=[];cardBack=false;state.trail.push('↶ '+id);closeModal();render()});wrap.append(b)});if(!list.length){const p=document.createElement('p');p.textContent='Er zijn nog geen eerdere keuzekaarten.';wrap.append(p)}openModal('🃏 JOKER INZETTEN',wrap)}
function showCard(){const el=document.createElement('div');const image=document.createElement('img');image.className='sg-dialog-card';image.alt='Volledige oorspronkelijke speelkaart '+state.current;image.src=asset('cards/'+state.current+(cardBack?'-back.webp':'-front.webp'));image.dataset.back=cardBack?'1':'0';el.append(image);const row=document.createElement('div');row.className='sg-dialog-actions';row.append(makeButton('Achterkant bekijken','sg-actionbtn secondary',()=>{const flipped=image.dataset.back==='1';image.dataset.back=flipped?'0':'1';image.src=asset('cards/'+state.current+(flipped?'-front.webp':'-back.webp'));row.firstChild.textContent=flipped?'Achterkant bekijken':'Voorkant bekijken'}));el.append(row);openModal('SPEELKAART '+state.current,el)}
function rules(){openModal('HOE WERKT SOCIALITY?',`<p><strong>Sociality is een samenwerkingsspel.</strong> Een groep bespreekt praktische casussen en kiest op basis van consensus een interventie.</p><ol><li>Lees kaart 1 en kies 1A of 1B.</li><li>Volg de instructies van de gekozen kaart. De bijbehorende drie begrippen worden op het spelbord verzameld.</li><li>De pion volgt het nummer van de kaart; bij iedere nieuwe kaart maak je opnieuw een keuze.</li><li>Je wint alleen als je kaart 6 bereikt <strong>én alle 8 sociale kwaliteit-kaartjes</strong> verzameld hebt.</li><li>Als een route eindigt of je bij de finish niet alle 8 begrippen hebt, kun je een van je <strong>twee jokers</strong> gebruiken om op een eerder gespeelde kaart opnieuw te beginnen.</li></ol><p>De game gebruikt geen dobbelsteen, geld of afzonderlijke winnaars: die horen niet bij het originele Sociality-spel.</p>`)}
function showEndModal(){playEffect('win');openModal('🎉 HET SKATEPARK IS EEN SUCCES!',`<div class="sg-modal-score">8 / 8 ♥</div><p><strong>Gefeliciteerd!</strong> Je hebt de finish bereikt en alle acht sociale kwaliteit-begrippen verzameld. Je hebt de praktische en theoretische doelen behaald.</p>`)}
function legacyStart(){openModal('WELKOM BIJ SOCIALITY',(()=>{const c=document.createElement('div');const title=document.createElement('h3');title.className='sg-intro-title';title.textContent='Eén buurt. Veel keuzes. Wat doe jij?';c.append(title);const desc=document.createElement('p');desc.textContent='Het skatepark is een oefencasus over samenwerking, inclusie en sociale kwaliteit. Speel alleen of bespreek de keuzes met anderen op één scherm. Het originele spelbord is gebruikt. Je kunt de oorspronkelijke speelkaart op elk moment bekijken.';c.append(desc);const p=document.createElement('p');p.innerHTML='<strong>Doel:</strong> bereik de finish en verzamel alle 8 sociale-kwaliteitbegrippen.';c.append(p);c.append(makeButton('▶ Begin het spel','sg-actionbtn',()=>{activateAudio();playEffect('click');state.started=true;closeModal();render()}));return c})())}
function resizeParent(){if(window.parent===window)return;try{window.parent.postMessage({type:'sociality:resize',height:Math.ceil(document.documentElement.scrollHeight)},'*')}catch(e){}}
$('#sg-view-original').onclick=()=>{cardBack=false;showCard()};$('#sg-rules').onclick=rules;$('#sg-use-joker').onclick=useJoker;
$('#sg-restart').onclick=()=>{const c=document.createElement('div');const p=document.createElement('p');p.textContent='Je huidige voortgang gaat verloren. Wil je opnieuw beginnen bij kaart 1?';c.append(p);c.append(makeButton('Ja, opnieuw beginnen','sg-actionbtn',reset));openModal('OPNIEUW BEGINNEN?',c)};
$('#sg-modal-close').onclick=closeModal;$('#sg-overlay').addEventListener('click',e=>{if(e.target===$('#sg-overlay'))closeModal()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#sg-overlay').hidden)closeModal()});
/* V4.5 — two-step, accessible welcome and instructions flow.
   Always show the welcome on a fresh page load, even if progress is saved.
   The browser can only start audible music after a user action. */
const welcome=$('#sg-welcome'),preludeRules=$('#sg-prelude-rules'),prelude=$('#sg-prelude'),app=$('#sg-app');
function gameHasProgress(){return state.current!=='1'||state.trail.length>1}
function showPrelude(view){
 prelude.hidden=false;app.hidden=true;
 welcome.hidden=view!=='welcome';preludeRules.hidden=view!=='rules';
 const resume=gameHasProgress();
 $('#sg-go-rules').innerHTML=resume?'▶ &nbsp; Verder spelen <span aria-hidden="true">↗</span>':'▶ &nbsp; Start het spel <span aria-hidden="true">↗</span>';
 $('#sg-enter-game').innerHTML=resume?'Ga verder <span aria-hidden="true">→</span>':'Ik snap het · Spelen <span aria-hidden="true">→</span>';
 $('#sg-welcome-new').hidden=!resume;
 window.scrollTo({top:0,behavior:'instant'});
 resizeParent();
}
function enterGame(){
 activateAudio();playEffect('click');state.started=true;
 prelude.hidden=true;app.hidden=false;
 render();window.scrollTo({top:0,behavior:'instant'});
 resizeParent();
}
function welcomeMusicLabel(){
 const b=$('#sg-welcome-music');
 b.textContent=(!musicTrack.paused&&audioPrefs.music)?'♫  Muziek pauzeren':'♫  Muziek beluisteren';
 b.setAttribute('aria-pressed',String(!musicTrack.paused&&audioPrefs.music));
}
$('#sg-go-rules').onclick=()=>{activateAudio();playEffect('click');showPrelude('rules')};
$('#sg-rules-back').onclick=()=>{playEffect('click');showPrelude('welcome')};
$('#sg-enter-game').onclick=enterGame;
$('#sg-welcome-new').onclick=()=>{
 state=DEFAULT();lastEarned=[];cardBack=false;render();showPrelude('welcome');
};
$('#sg-welcome-music').onclick=()=>{
 audioActivated=true;
 if(!audioPrefs.music)audioPrefs.music=true;
 if(musicTrack.paused){startMusic()}else{musicTrack.pause()}
 refreshAudioButtons();saveAudioPrefs();welcomeMusicLabel();
};
musicTrack.addEventListener('play',welcomeMusicLabel);
musicTrack.addEventListener('pause',welcomeMusicLabel);
render();showPrelude('welcome');welcomeMusicLabel();
if('ResizeObserver'in window){const observer=new ResizeObserver(resizeParent);observer.observe(document.body)}window.addEventListener('load',resizeParent);window.addEventListener('resize',resizeParent);
})();
