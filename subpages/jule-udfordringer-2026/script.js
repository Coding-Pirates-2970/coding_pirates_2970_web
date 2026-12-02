const tasks = [["🍎", "Fang de faldende ting", 1, "Få en figur til at falde fra toppen. Når den rammer bunden, skal den starte igen et tilfældigt sted i toppen.", "Brug x- og y-koordinater samt tilfældige tal.", "Giv point, når spilleren fanger figuren."], ["⏱️", "Kamp mod uret", 1, "Lav et spil, hvor man har 30 sekunder til at få så mange point som muligt. Stop spillet, når tiden er gået.", "Lav en variabel til den resterende tid.", "Afspil en lyd, når der er fem sekunder tilbage."], ["❤️", "Tre liv", 1, "Start med tre liv. Mist ét liv, når du rammer en fjende. Spillet slutter ved nul liv.", "Brug en variabel til liv. Undgå at miste alle liv ved én berøring.", "Vis livene som hjerter."], ["🚀", "Stigende sværhedsgrad", 1, "Få fjenderne til at bevæge sig hurtigere, jo flere point spilleren får.", "Lad hastigheden afhænge af pointene.", "Skift også baggrund ved bestemte pointtal."], ["🏆", "Highscore", 2, "Nulstil point ved en ny runde, men behold highscoren. Opdater kun highscoren, når rekorden slås.", "Sammenlign to variabler: point og highscore.", "Vis en animation ved ny rekord."], ["🎮", "Startmenu", 2, "Lav en menu med startknap og spilleregler. Efter game over skal man kunne starte igen uden det grønne flag.", "Undersøg blokke til at sende og modtage beskeder.", "Tilføj en knap til at slå lyd fra."], ["⚡", "Power-up", 2, "Lav en genstand, der giver spilleren en særlig evne i fem sekunder, fx ekstra fart.", "Brug en variabel til evnen, og husk at slå den fra igen.", "Vis, hvor lang tid evnen varer endnu."], ["👾", "En hær af fjender", 2, "Lav mindst 10 fjender ved hjælp af kun én fjende-sprite og kloner.", "Undersøg blokken opret klon af mig selv.", "Lad fjenderne dukke op med tilfældige mellemrum."], ["🤖", "Intelligent fjende", 3, "Lav en fjende, der kun følger efter spilleren, når spilleren kommer tæt på. Ellers står den stille eller patruljerer.", "Undersøg blokken afstand til.", "Lad fjenden patruljere, når spilleren er langt væk."], ["🕹️", "Multiplayer", 3, "Lav et spil til to spillere på samme tastatur. Spillet skal selv afgøre, hvem der vinder.", "Brug forskellige taster til de to spillere.", "Den første til fem sejre vinder kampen."], ["🌍", "Flere baner", 3, "Lav tre baner. Når en bane gennemføres, starter den næste automatisk. Point og liv følger med.", "Brug beskeder og forskellige baggrunde.", "Gør hver bane sværere end den forrige."]];

const key = "scratch-quest-v1";
let done = new Set();
try { const saved = JSON.parse(localStorage.getItem(key) || "[]"); if(Array.isArray(saved)) done = new Set(saved.filter(i => Number.isInteger(i) && i>=0 && i<tasks.length)); } catch {}
const grid = document.querySelector("#quests");
const levels = ["","Let","Mellem","Svær"];
function update(){
  document.querySelector("#stars").textContent = "⭐ " + [...done].reduce((s,i)=>s+tasks[i][2],0) + " / " + tasks.reduce((s,t)=>s+t[2],0);
  document.querySelector("#progress").value = done.size;
  document.querySelector("#count").textContent = done.size + " af " + tasks.length + " udfordringer gennemført";
  grid.querySelectorAll(".quest").forEach((card,i)=>{
    card.classList.toggle("complete",done.has(i));
    card.querySelector("input").checked=done.has(i);
    card.querySelector(".check span").textContent=done.has(i)?"Gennemført!":"Jeg har klaret den!";
  });
}
function save(){try{localStorage.setItem(key,JSON.stringify([...done]));}catch{document.querySelector("#storage-note").textContent="Browseren tillader ikke at gemme fremgang.";}}
tasks.forEach(([emoji,title,level,description,hint,bonus],i)=>{
  const card=document.createElement("article");
  card.className="quest level"+level;
  card.dataset.level=level;
  card.innerHTML=`<div class="line meta"><span>UDFORDRING ${String(i+1).padStart(2,"0")}</span><span class="difficulty">${levels[level].toUpperCase()}</span></div><div class="art"><div class="emoji" aria-hidden="true">${emoji}</div><div class="stars" aria-label="${level} stjerner">${"★".repeat(level)}</div></div><h2>${title}</h2><p class="description">${description}</p><p class="bonus"><strong>⭐ Bonus:</strong> ${bonus}</p><details><summary>💡 Vis hint</summary><p>${hint}</p></details><label class="check"><input type="checkbox"><span>Jeg har klaret den!</span></label>`;
  card.querySelector("input").addEventListener("change",e=>{if(e.target.checked)done.add(i);else done.delete(i);save();update();});
  grid.append(card);
});
document.querySelectorAll("[data-filter]").forEach(button=>button.addEventListener("click",()=>{
  document.querySelectorAll("[data-filter]").forEach(b=>b.setAttribute("aria-pressed",String(b===button)));
  grid.querySelectorAll(".quest").forEach(card=>card.hidden=button.dataset.filter!=="0"&&card.dataset.level!==button.dataset.filter);
}));
document.querySelector("#reset").addEventListener("click",()=>{if(confirm("Vil du nulstille alle dine gennemførte udfordringer?")){done.clear();save();update();}});
update();
