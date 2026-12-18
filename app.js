const $ = (selector, root=document) => root.querySelector(selector);
const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
const workspace = $("#workspace");
const workspaceTitle = $("#workspaceTitle");
const workspaceIntro = $("#workspaceIntro");
const toast = $("#toast");
let toastTimer;

function notify(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
}
function setWorkspace(title, intro, html) {
  workspaceTitle.textContent = title;
  workspaceIntro.textContent = intro;
  workspace.innerHTML = `<div class="tool-panel">${html}</div>`;
  $("#toolWorkspace").scrollIntoView({behavior:"smooth",block:"start"});
}
function textToolMarkup(label="Enter or paste your text below") {
  return `<label class="field-label" for="toolText">${label}</label>
    <textarea class="text-area" id="toolText" placeholder="Start typing or paste your text here..."></textarea>
    <div id="liveStats" class="stats-row"></div><div class="action-row" id="toolActions"></div>`;
}
function updateTextStats() {
  const text = $("#toolText")?.value ?? "";
  const words = text.trim() ? text.trim().split(/\s+/u).length : 0;
  const chars = [...text].length;
  const sentences = (text.match(/[.!?]+(?=\s|$)/g) || []).length;
  const stats = $("#liveStats");
  if (stats) stats.innerHTML = `<div class="stat"><strong>${words}</strong><span>Words</span></div><div class="stat"><strong>${chars}</strong><span>Characters</span></div><div class="stat"><strong>${sentences}</strong><span>Sentences</span></div>`;
}
function addButtonActions(buttons) {
  $("#toolActions").innerHTML = buttons.map(b => `<button class="${b.primary?"primary-btn":"secondary-btn"}" data-action="${b.action}">${b.label}</button>`).join("");
}
function openTool(id) {
  const definitions = {
    "word-counter": ["Word Counter","Count words, characters and sentences in your text.", "words"],
    "character-counter": ["Character Counter","Count every character, including spaces and line breaks.", "characters"],
    "case-converter": ["Case Converter","Change the letter case of your text instantly.", "case"],
    "remove-spaces": ["Remove Extra Spaces","Remove repeated spaces and tidy up blank lines.", "spaces"]
  };
  if (definitions[id]) {
    const [title, intro, type] = definitions[id];
    setWorkspace(title,intro,textToolMarkup(),);
    updateTextStats();
    $("#toolText").addEventListener("input", updateTextStats);
    if(type==="words") addButtonActions([{label:"Copy text",action:"copy",primary:true},{label:"Clear",action:"clear"}]);
    if(type==="characters") addButtonActions([{label:"Copy text",action:"copy",primary:true},{label:"Clear",action:"clear"}]);
    if(type==="case") addButtonActions([{label:"UPPERCASE",action:"upper"},{label:"lowercase",action:"lower"},{label:"Title Case",action:"title"},{label:"Copy result",action:"copy",primary:true},{label:"Clear",action:"clear"}]);
    if(type==="spaces") addButtonActions([{label:"Clean text",action:"clean",primary:true},{label:"Copy result",action:"copy"},{label:"Clear",action:"clear"}]);
    return;
  }
  if(id==="percentage-calculator") {
    setWorkspace("Percentage Calculator","Calculate a percentage of a number, or find what percentage one number is of another.",`
      <h3>Find X% of a number</h3><div class="calc-grid"><div><label class="field-label" for="percent">Percentage (%)</label><input class="number-input" id="percent" type="number" placeholder="e.g. 15"></div><div><label class="field-label" for="baseNumber">Number</label><input class="number-input" id="baseNumber" type="number" placeholder="e.g. 200"></div></div>
      <button class="primary-btn" id="calculatePercent" style="margin-top:14px">Calculate</button><div class="result-box" id="percentResult" aria-live="polite">Your result will appear here.</div>
      <hr style="border:0;border-top:1px solid var(--line);margin:25px 0">
      <h3>What percentage is A of B?</h3><div class="calc-grid"><div><label class="field-label" for="partNumber">Part (A)</label><input class="number-input" id="partNumber" type="number" placeholder="e.g. 25"></div><div><label class="field-label" for="wholeNumber">Whole (B)</label><input class="number-input" id="wholeNumber" type="number" placeholder="e.g. 100"></div></div>
      <button class="secondary-btn" id="calculateShare" style="margin-top:14px">Calculate percentage</button><div class="result-box" id="shareResult" aria-live="polite">Your result will appear here.</div>`);
    $("#calculatePercent").onclick=()=>{const p=Number($("#percent").value),n=Number($("#baseNumber").value);$("#percentResult").textContent=$("#percent").value===""||$("#baseNumber").value===""?"Please enter both numbers.":`${p}% of ${n} = ${formatNumber(p/100*n)}`;};
    $("#calculateShare").onclick=()=>{const a=Number($("#partNumber").value),b=Number($("#wholeNumber").value);$("#shareResult").textContent=$("#partNumber").value===""||$("#wholeNumber").value===""?"Please enter both numbers.":b===0?"The whole number cannot be zero.":`${a} is ${formatNumber(a/b*100)}% of ${b}.`;};
    return;
  }
  if(id==="gpa-calculator") {
    setWorkspace("GPA Calculator","Enter each course's credit hours and grade points. GPA = total (credits × grade points) ÷ total credits.",`
      <p class="small-muted">Use the grade-point values from your own institution. This calculator does not assume a universal grading scale.</p>
      <div id="gradeRows"><div class="grade-row"><input class="number-input credit" type="number" min="0.1" step="0.1" placeholder="Credit hours" aria-label="Credit hours"><input class="number-input point" type="number" min="0" max="4" step="0.01" placeholder="Grade points" aria-label="Grade points"><button class="secondary-btn remove-row" aria-label="Remove course">×</button></div></div>
      <div class="action-row"><button class="secondary-btn" id="addCourse">+ Add course</button><button class="primary-btn" id="calculateGpa">Calculate GPA</button></div>
      <div class="result-box" id="gpaResult" aria-live="polite">Your GPA will appear here.</div>`);
    $("#addCourse").onclick=()=>{const row=document.createElement("div");row.className="grade-row";row.innerHTML='<input class="number-input credit" type="number" min="0.1" step="0.1" placeholder="Credit hours" aria-label="Credit hours"><input class="number-input point" type="number" min="0" max="4" step="0.01" placeholder="Grade points" aria-label="Grade points"><button class="secondary-btn remove-row" aria-label="Remove course">×</button>';$("#gradeRows").append(row);};
    $("#gradeRows").addEventListener("click",e=>{if(e.target.classList.contains("remove-row")){const rows=$$(".grade-row",$("#gradeRows"));if(rows.length>1)e.target.closest(".grade-row").remove();else notify("Keep at least one course row.");}});
    $("#calculateGpa").onclick=()=>{const rows=$$(".grade-row",$("#gradeRows"));let credits=0,weighted=0,valid=true;for(const row of rows){const c=Number($(".credit",row).value),p=Number($(".point",row).value);if($(".credit",row).value===""||$(".point",row).value===""||c<=0||p<0||p>4){valid=false;break;}credits+=c;weighted+=c*p;}$("#gpaResult").textContent=!valid?"Enter valid credit hours and grade points (0 to 4) for every course.":`Estimated GPA: ${formatNumber(weighted/credits,2)} / 4.00`;};
    return;
  }
}
function formatNumber(n, decimals=4){return Number(n.toFixed(decimals)).toString();}
async function copyText(value){try{await navigator.clipboard.writeText(value);notify("Copied to clipboard.");}catch{const t=document.createElement("textarea");t.value=value;document.body.append(t);t.select();document.execCommand("copy");t.remove();notify("Copied to clipboard.");}}
workspace.addEventListener("click",e=>{
  const button=e.target.closest("[data-action]");if(!button)return;
  const action=button.dataset.action, input=$("#toolText");if(!input)return;
  if(action==="clear"){input.value="";updateTextStats();notify("Text cleared.");}
  if(action==="copy")copyText(input.value);
  if(action==="upper")input.value=input.value.toLocaleUpperCase();
  if(action==="lower")input.value=input.value.toLocaleLowerCase();
  if(action==="title")input.value=input.value.toLocaleLowerCase().replace(/(^|[\s([{])\p{L}/gu,m=>m.toLocaleUpperCase());
  if(action==="clean")input.value=input.value.replace(/[ \t]{2,}/g," ").replace(/\n[ \t]*\n(?:[ \t]*\n)+/g,"\n\n").trim();
  if(["upper","lower","title","clean"].includes(action)){updateTextStats();notify("Text updated.");}
});
function applySearch(){
  const query=$("#toolSearch").value.trim().toLowerCase();let visible=0;
  $$(".tool-card").forEach(card=>{const match=!query||card.dataset.name.includes(query)||card.textContent.toLowerCase().includes(query);card.hidden=!match;if(match)visible++;});
  $("#emptyState").hidden=visible!==0;$("#toolCount").textContent=`${visible} ${visible===1?"tool":"tools"}`;
  $("#tools").scrollIntoView({behavior:"smooth"});
}
$("#searchForm").addEventListener("submit",e=>{e.preventDefault();applySearch();});
$("#toolSearch").addEventListener("input",applySearch);
$$(".category-chip").forEach(chip=>chip.addEventListener("click",()=>{$$(".category-chip").forEach(c=>c.classList.toggle("active",c===chip));const cat=chip.dataset.category;let visible=0;$$(".tool-card").forEach(card=>{const match=cat==="all"||card.dataset.category===cat;card.hidden=!match;if(match)visible++;});$("#toolCount").textContent=`${visible} tools`;$("#emptyState").hidden=true;$("#toolSearch").value="";}));
$("#toolGrid").addEventListener("click",e=>{const card=e.target.closest(".tool-card");if(card){e.preventDefault();const id=card.getAttribute("href").slice(1);location.hash=id;openTool(id);}});
function routeHash(){const id=location.hash.slice(1);if(["word-counter","character-counter","case-converter","remove-spaces","percentage-calculator","gpa-calculator"].includes(id))openTool(id);}
$("#menuToggle").addEventListener("click",()=>{const nav=$("#mainNav");const open=nav.classList.toggle("open");$("#menuToggle").setAttribute("aria-expanded",String(open));});
$("#mainNav").addEventListener("click",e=>{if(e.target.tagName==="A"){$("#mainNav").classList.remove("open");$("#menuToggle").setAttribute("aria-expanded","false");}});
$("#year").textContent=new Date().getFullYear();
window.addEventListener("hashchange",routeHash);
routeHash();
