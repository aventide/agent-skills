// Interactive tutorial features. Browser notes and self-reports stay separate
// from the assistant's verified Markdown. No project files are written here.
function createGuide({$, data, steps, pages, here, key, read, save, esc, title,
                      icon, complete, destination, indexOf, menu, mobile, refresh}) {
  const panel = $("guidePanel");
  const body = $("panelBody");
  const lessons = steps.filter(p => p.lesson);
  const byNumber = new Map(steps.map(p => [p.num,p]));
  const concepts = new Map();
  for (const p of lessons) {
    const name = p.lesson.concept.name;
    if (!concepts.has(name)) concepts.set(name,[]);
    concepts.get(name).push(p);
  }

  const storage = key + ":guide";
  let persistent = true;
  let state = {};
  try { state = JSON.parse(read(storage)) || {}; } catch { /* first visit */ }
  const notes = Array.isArray(state.notes) ? state.notes : [];
  const modes = ["Guided","Standard","Challenge"];
  const modesByStep = state.modes || {};
  const baseline = () => steps.filter(p=>p.done).map(p=>p.num);
  let checkpoint = state.checkpoint || null;
  let baselineSteps = Array.isArray(state.baseline) ? state.baseline : baseline();
  let working = state.working || null;
  function store() {
    persistent = save(storage, JSON.stringify({notes,checkpoint,working,
      modes:modesByStep,baseline:baselineSteps}));
  }
  const countText = (n,label) => n+" "+label+(n===1?"":"s");
  const allDone = () => steps.length>0 && steps.every(complete) &&
    !data.sections.some(s=>s.status==="outlined");
  const partName = p => p.lesson?.part.name || p.title;
  const at = id => pages[indexOf(id)];
  const openNotes = () => notes.filter(n=>!n.resolved);
  const explored = () => [...concepts.values()].filter(group=>group.some(complete)).length;
  function button(panelName, symbol, text, badge="") {
    return `<button class="tool" data-panel="${panelName}">${icon(symbol)}${text}<span>${badge}</span></button>`;
  }
  function tools() {
    return `<div class="toolbox">
      ${lessons.length ? button("assembly","layers","Build map") +
        button("concepts","book","Concepts",explored()+"/"+concepts.size) : ""}
      ${button("later","note","Explore later",openNotes().length||"")}
      </div>`;
  }

  // An illustrated parts list. Each plate represents one contribution.
  // Its callout identifies the part and links to the actual inputs it uses.
  function partRow(p,active) {
    const built = complete(p);
    const style = active ? "current-part" : built ? "installed" : "planned";
    return `<button class="part ${style}" data-part="${p.num}" aria-pressed="${active}">
      <svg viewBox="0 0 150 70" aria-hidden="true">
        <path class="guidewire" d="M26 0v70M108 0v70M67 0v70"/>
        <path class="edge" d="M16 30v9l51 25 51-25v-9l-51 25Z"/>
        <path class="face" d="m16 30 51-25 51 25-51 25Z"/>
        <path class="lead" d="M67 55v9M118 30h30"/>
        <circle cx="147" cy="30" r="2"/>
        <text transform="matrix(1 .49 -1 .49 67 34)" text-anchor="middle">${p.num}</text>
      </svg>
      <span><b>${title(partName(p))}</b><small>${built ? (p.done?"Verified":"Built") : active?"In focus":"Upcoming"}</small></span>
    </button>`;
  }
  function stepLink(p,label) {
    return `<a href="#${esc(p.id)}">${title(label||("Step "+p.num+" · "+p.title))}</a>`;
  }
  function diagram(selected) {
    const group = lessons.filter(p=>p.sec===selected.sec);
    const adjacent = lessons.filter(p=>p.lesson.uses.includes(selected.num));
    const inputs = selected.lesson.uses.map(n=>byNumber.get(n));
    const refs = (list,heading) => list.length ? `<p><strong>${heading}</strong> ${list.map(p=>
      stepLink(p,p.num+" "+partName(p))).join(", ")}</p>` : "";
    return `<div class="assembly" data-assembly="${selected.num}">
      <div class="plates">${group.map(p=>partRow(p,p===selected)).join("")}</div>
      <div class="callout"><div class="folio">Part ${selected.num}</div>
        <h3>${title(partName(selected))}</h3>
        <p>${title(selected.lesson.part.description)}</p>
        ${refs(inputs,"Uses")}${refs(adjacent,"Leads to")}
        ${stepLink(selected,"Open step "+selected.num+" →")}
      </div></div>`;
  }
  function sectionMap(s) {
    const list = lessons.filter(p=>p.sec===s);
    if (!list.length) return "";
    const selected = list.find(p=>!complete(p)) || list.at(-1);
    return `<h3>How it fits together</h3>${diagram(selected)}`;
  }
  function architecture() {
    return data.sections.filter(s=>lessons.some(p=>p.sec===s)).map(s=>{
      const selected = lessons.find(p=>p.sec===s && !complete(p)) || lessons.findLast(p=>p.sec===s);
      const current = here().sec===s && here().lesson ? here() : selected;
      return `<h3>${s.num}. ${title(s.title)}</h3>${diagram(current)}`;
    }).join("");
  }
  function glossary() {
    return `<p>${explored()} of ${concepts.size} concepts explored through completed steps.</p>
      <progress aria-label="Concepts explored" max="${concepts.size}" value="${explored()}"></progress>` +
      [...concepts].map(([name,group])=>`<div class="entry">
        <div class="folio">${group.some(complete)?"Explored":"Ahead"}</div>
        <h3>${title(name)}</h3>${group.map(p=>`<p>${title(p.lesson.concept.description)}</p>
        ${stepLink(p)}`).join("")}</div>`).join("");
  }

  function lesson(p) {
    const l = p.lesson;
    if (!l) return "";
    const mode = modesByStep[p.num] || "Standard";
    return `<div class="mode-line"><div class="modes" role="group" aria-label="Guidance for this step">
      ${modes.map(m=>`<button data-mode="${m}" aria-pressed="${mode===m}">${m}</button>`).join("")}
      </div>
      <button data-panel="assembly" class="part-link">${icon("layers")}${title(l.part.name)}</button></div>
      <div class="discovery">${title(l["try first"])}</div>
      <div class="guided"><div class="folio">Walkthrough</div>${title(l.guide)}</div>`;
  }
  function setMode(p,mode) {
    const page = $("page");
    page.dataset.mode = mode;
    for (const b of page.querySelectorAll("[data-mode]")) b.setAttribute("aria-pressed",b.dataset.mode===mode);
    // Challenge strips scaffolding, leaving the brief, outcome and optional help.
    for (const el of page.querySelectorAll(".task > *")) {
      el.hidden = mode==="Challenge" && !el.matches(".check, .acceptance");
    }
  }
  function updateTakeaway(p) {
    if (!p.lesson) return;
    const el = $("takeaway");
    el.hidden = !complete(p);
    el.innerHTML = complete(p) ? `<div class="folio">Concept explored · ${title(p.lesson.concept.name)}</div>
      ${title(p.lesson.concept.description)}` : "";
  }
  function afterRender(p) {
    delete $("page").dataset.mode;
    if (p.kind==="step") working = p.id;
    if (p.lesson) {
      const task = $("page").querySelector(".task");
      const check = task.querySelector(".check");
      // Preserve multi-block checks, plus the ability to request help.
      if (check) {
        for (let el=check.nextElementSibling;el;el=el.nextElementSibling) el.classList.add("acceptance");
      }
      setMode(p,modesByStep[p.num] || "Standard");
      updateTakeaway(p);
    }
    store();
  }
  const questionButton = () => `<button class="ask" data-panel="later">${icon("note")}Save a question</button>`;
  function milestone(s) {
    const list = steps.filter(p=>p.sec===s);
    if (!list.length) return "";
    const done = list.filter(complete);
    const outstanding = list.find(p=>!complete(p));
    const completeBook = allDone() && s===data.sections.at(-1);
    const names = [...new Set(done.filter(p=>p.lesson).map(p=>p.lesson.concept.name))];
    const heading = completeBook ? "Your finished build" : outstanding ? "Before the recap" : "What came together";
    const next = outstanding || pages.find(p=>p.kind==="section" && p.sec.num>s.num)
      || steps.find(p=>!complete(p));
    const showcase = pages.find(p=>p.kind==="coverpage" && p.title.toLowerCase()==="preview");
    return `<div class="milestone"><h3>${heading}</h3>
      ${completeBook ? `<p>${title(data.cover.title)} · ${countText(steps.length,"step")} across ${countText(data.sections.length,"section")}.</p>` : ""}
      ${completeBook && showcase ? `<div class="next-up"><div class="folio">One last test</div>
        Try the ${stepLink(showcase,"original preview")} with your own data. Show someone the whole interaction, from the first action to the result.</div>` : ""}
      ${done.length ? `<ul>${done.map(p=>`<li>${stepLink(p,partName(p))} · ${p.done?"Verified":"Marked by you"}</li>`).join("")}</ul>` : ""}
      ${names.length?`<p>Practiced ${names.map(title).join(" · ")}</p>`:""}
      ${!outstanding?sectionMap(s):""}
      ${next?`<p>${stepLink(next,(next.num?"Return to step "+next.num:"Next section")+" · "+next.title+" →")}</p>`:""}
      ${openNotes().length ? button("later","note","Revisit your questions",openNotes().length) : ""}
      </div>`;
  }

  function resumeTarget() {
    const p = at(working);
    if (p && !complete(p)) return p;
    return at(destination()) || pages.at(-1);
  }
  function resumeAction() {
    if (!checkpoint) return "";
    return `<button class="secondary" data-panel="session">Last session</button>`;
  }
  function questionList() {
    return notes.map((q,i)=>`<div class="entry note">
      <label><input type="checkbox" data-resolve="${i}" ${q.resolved?"checked":""}>
      <span>${esc(q.text)}</span></label>
      <div>${at(q.id)?stepLink(at(q.id),q.label):esc(q.label)}
      <button data-delete="${i}">Remove</button></div></div>`).join("");
  }
  function later() {
    return `<p>Keep the thought here and come back to it after the build.</p>
      <form id="question"><label for="thought">From ${esc(locationLabel(here()))}</label>
      <textarea id="thought" maxlength="1400" required placeholder="What do you want to explore?"></textarea>
      <button class="primary">Save and return</button></form>
      <div id="questions">${questionList()}</div>`;
  }
  function locationLabel(p) {
    return (p.num?"Step "+p.num+" · ":"")+p.title;
  }
  function snapshot() {
    const newly = steps.filter(p=>complete(p) && !baselineSteps.includes(p.num));
    const next = resumeTarget();
    return {date:new Date().toLocaleString(), next:next.id, label:locationLabel(next), total:steps.length,
      items:newly.map(p=>({label:locationLabel(p), concept:p.lesson?.concept.name})),
      marked:steps.filter(complete).length};
  }
  function summary(record) {
    const next = at(record.next);
    const names = [...new Set(record.items.map(x=>x.concept).filter(Boolean))];
    return `<p>${esc(record.date)} · ${record.marked} of ${record.total} steps complete</p>
      ${record.items.length?`<ul>${record.items.map(x=>`<li>${title(x.label)}</li>`).join("")}</ul>`:"<p>No new steps marked.</p>"}
      ${names.length?`<p><b>Practiced</b> ${names.map(title).join(" · ")}</p>`:""}
      ${next?`<div class="next-up"><div class="folio">Resume here</div>${stepLink(next,record.label)}</div>`:""}`;
  }
  function session(saved=false) {
    const r = saved ? checkpoint : snapshot();
    return `<h3>${saved ? (persistent?"Session saved":"Session in this tab") : "Since your last pause"}</h3>${summary(r)}
      ${openNotes().length?button("later","note","Open questions",openNotes().length):""}
      <div class="actions">${saved?"":'<button class="primary" id="pause">Save &amp; pause</button>'}
      <button class="secondary" id="download">Download notes</button></div>
      ${checkpoint && !saved?`<div class="entry"><h3>Last session</h3>${summary(checkpoint)}</div>`:""}`;
  }
  function download() {
    const out = ["# "+data.cover.title,""];
    const current = snapshot();
    const records = checkpoint ? [checkpoint] : [];
    if (!checkpoint || current.items.length || current.next!==checkpoint.next) records.push(current);
    for (const r of records) {
      out.push("## "+r.date, ...r.items.map(x=>"- "+x.label+(x.concept?" — "+x.concept:"")),
        "", "Resume at "+r.label+" (#"+r.next+")","");
    }
    out.push("## Questions",...notes.map(q=>`- [${q.resolved?"x":" "}] ${q.text} (${q.label})`));
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([out.join("\n")],{type:"text/markdown"}));
    a.download = "booklet-notes.md";
    a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),1000);
  }
  function openPanel(name,saved=false) {
    const [label,content] = {assembly:["Build map",architecture],concepts:["Concepts",glossary],
      later:["Explore later",later],session:["Session summary",()=>session(saved)]}[name];
    if (mobile.matches) menu(false);
    $("panelTitle").textContent = label;
    body.innerHTML = content() + `<p class="privacy">${persistent?"Notes and progress stay in this browser.":"Storage unavailable. Download your notes before closing this tab."}</p>`;
    if (!panel.open) panel.showModal();
    panel.scrollTop = 0;
    if (name==="later") $("thought").focus({preventScroll:true});
  }
  $("closePanel").onclick=()=>panel.close();
  panel.addEventListener("submit",e=>{
    e.preventDefault();
    const text = $("thought").value.trim();
    if (!text) return;
    const p = here();
    notes.push({text,id:p.id,label:locationLabel(p),resolved:false});
    store();
    panel.close();
    refresh();
  });
  panel.addEventListener("change",e=>{
    if (e.target.dataset.resolve===undefined) return;
    notes[e.target.dataset.resolve].resolved=e.target.checked;
    store();
    refresh();
  });
  document.addEventListener("click",e=>{
    if (e.target.closest("dialog a")) panel.close();
    const btn=e.target.closest("button");
    if (!btn) return;
    const d = btn.dataset;
    if (d.panel) openPanel(d.panel);
    if (d.part) {
      const parent=btn.closest(".assembly").parentElement;
      btn.closest(".assembly").outerHTML=diagram(byNumber.get(d.part));
      parent.querySelector(`[data-part="${d.part}"]`).focus({preventScroll:true});
    }
    if (d.mode) {
      modesByStep[here().num]=d.mode;
      setMode(here(),d.mode);
      store();
    }
    if (d.delete!==undefined) {
      notes.splice(Number(d.delete),1);
      store();
      $("questions").innerHTML=questionList();
      refresh();
    }
    if (btn.id==="pause") {
      checkpoint=snapshot();
      baselineSteps=steps.filter(complete).map(p=>p.num);
      store();
      openPanel("session",true);
    }
    if (btn.id==="download") download();
  });
  function resume() {
    const p = checkpoint && at(checkpoint.next);
    if (!p || p.kind!=="step" || complete(p)) return null;
    return p;
  }
  return {tools, lesson, afterRender, sectionMap, milestone, questionButton, resumeAction,
    resume, updateTakeaway};
}
