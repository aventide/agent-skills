(function () {
  "use strict";
  const $ = id => document.getElementById(id);
  const data = JSON.parse($("booklet-data").textContent);
  const root = document.documentElement;
  const icon = id => `<svg class="icon" aria-hidden="true"><use href="#${id}"/></svg>`;
  const pageEl = $("page");
  const mapEl = $("map");
  const mobile = matchMedia("(max-width:860px)");
  function read(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  }
  function save(key, value) {
    try { localStorage.setItem(key, value); return true; } catch { return false; }
  }
  function theme(dark) {
    root.dataset.theme = dark ? "dark" : "light";
    $("themeBtn").innerHTML = icon(dark ? "sun" : "moon");
    $("themeBtn").title = dark ? "Use light theme" : "Use dark theme";
  }
  const stored = read("booklet-theme");
  theme(stored ? stored === "dark" : matchMedia("(prefers-color-scheme: dark)").matches);
  $("themeBtn").onclick = () => {
    theme(root.dataset.theme !== "dark");
    save("booklet-theme",root.dataset.theme);
    drawDiagrams();
  };

  // ---------- pages ----------
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  // Titles may contain `code`; render it instead of showing backticks.
  const title = s => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>");
  const slug = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "page";
  const typeLabel = s => ({ design: "Design section", prototype: "Prototype section" }[s.type] || "Section");
  const pages = [];
  pages.push({ id: "cover", kind: "cover", title: data.cover.title, md: data.cover.intro });
  data.cover.pages.forEach(p => pages.push({ id: "cover-" + slug(p.title), kind: "coverpage", title: p.title, md: p.md }));
  data.sections.forEach(sec => {
    pages.push({ id: "section-" + sec.num, kind: "section", sec, title: sec.title, md: sec.intro });
    sec.pages.forEach(p => {
      const id = p.kind === "step" ? "step-" + p.num : p.kind === "recap" ? "recap-" + sec.num : "section-" + sec.num + "-" + slug(p.title);
      pages.push(Object.assign({ id, sec }, p));
    });
  });
  // Duplicate headings and non-Latin titles still need distinct navigation targets.
  const seen = new Set();
  for (const p of pages) {
    const base = p.id;
    let n = 2;
    while (seen.has(p.id)) p.id = base+"-"+n++;
    seen.add(p.id);
  }
  const indexOf = id => pages.findIndex(p => p.id === id);

  const steps = pages.filter(p => p.kind === "step");
  document.getElementById("bookTitle").textContent = data.cover.title;
  document.title = data.cover.title + " · Build Booklet";

  // Keep old bookmarks and browser ticks usable. Verified Markdown always wins.
  const legacyKey = "booklet-ticks:" + data.cover.title;
  const key = legacyKey + ":" + location.pathname;
  let ticks = {};
  try { ticks = JSON.parse(read(key) || read(legacyKey) || "{}") || {}; } catch { /* ignore corrupt data */ }
  const self = p => !p.done && !!ticks[p.num];
  const complete = p => p.done || self(p);
  const count = s => s.pages.filter(p => p.kind === "step");
  let cur = 0;

  const guide = createGuide({$,data,steps,pages,here:()=>pages[cur],key,read,save,esc,title,
    icon,complete,destination,indexOf,menu,mobile,refresh:renderMap});

  function progress() {
    const done = steps.filter(p => p.done).length;
    const mine = steps.filter(self).length;
    const total = steps.length;
    $("barFill").style.width = 100 * done / (total || 1) + "%";
    $("barSelf").style.width = 100 * mine / (total || 1) + "%";
    $("progressText").textContent = total ? `${done+mine}/${total} steps` : "Outline";
    $("progressText").title = `${done} verified · ${mine} marked by you · ${total} written steps`;
  }

  function destination() {
    // A pending agent review must not strand an independent builder on a recap.
    for (const s of data.sections) {
      const list = count(s);
      if (!list.length) return "section-" + s.num;
      const remaining = list.find(p => !complete(p));
      if (remaining) return "step-" + remaining.num;

    }
    return null;
  }

  // Use an inert template and keep the small HTML vocabulary of the booklet format.
  function md(src) {
    const template = document.createElement("template");
    template.innerHTML = marked.parse(src || "", {gfm:true, breaks:true});
    const div = template.content;
    const tags = "p br a img em b strong i u del pre code ul ol li blockquote table thead tbody tr td th hr h1 h2 h3 h4 h5 h6 details summary kbd sub sup input".split(" ");
    for (const el of div.querySelectorAll("*")) {
      const tag = el.localName;
      if (!tags.includes(tag) || el.namespaceURI !== "http://www.w3.org/1999/xhtml") {
        el.replaceWith(document.createTextNode(el.textContent));
        continue;
      }
      for (const {name,value} of [...el.attributes]) {
        if ((tag==="a" && name==="href") || (tag==="img" && name==="src")) {
          try {
            if (["http:","https:","mailto:","file:"].includes(new URL(value, location.href).protocol)) continue;
          } catch { /* omit broken links */ }
        }
        if (tag==="img" && name==="alt" || tag==="code" && name==="class" && /^language-[\w+-]+$/.test(value)
          || tag==="ol" && name==="start" || tag==="input" && name==="checked") continue;
        el.removeAttribute(name);
      }
      if (tag==="input") { el.type="checkbox"; el.disabled=true; }
    }
    for (const code of div.querySelectorAll("pre > code")) {
      if (code.classList.contains("language-flow")) {
        const flow = document.createElement("ol");
        flow.className = "flow";
        flow.setAttribute("aria-label", "Process");
        for (const label of code.textContent.trim().split(/\s*(?:->|→)\s*/)) {
          const node = document.createElement("li");
          node.textContent = label.replace(/^\*/, "");
          if (label.startsWith("*")) node.className = "accent";
          flow.append(node);
        }
        code.parentElement.replaceWith(flow);
      } else if (code.classList.contains("language-mermaid")) {
        code.parentElement.dataset.diagram = code.textContent;
      } else if (/←\s*(new|changed)/i.test(code.textContent)) {
        code.innerHTML = esc(code.textContent).replace(/←\s*(new|changed)\b/gi,
          (_,type) => `<span class="brick-${type.toLowerCase()}">← ${type}</span>`);
      }
    }
    for (const label of div.querySelectorAll("p > strong:first-child")) {
      if (!/^(Build|Where|Check|Think about|Produce|Try it):$/i.test(label.textContent)) continue;
      label.parentElement.classList.add("labelled");
      if (/check|produce/i.test(label.textContent)) label.parentElement.classList.add("check");
      label.textContent = label.textContent.slice(0,-1);
    }
    const summaries = [...div.querySelectorAll("details > summary")];
    const isHint = s => /^hint/i.test(s.textContent.trim());
    summaries.filter(s => !isHint(s)).forEach(s => s.parentElement.classList.add("context"));
    const hint = summaries.find(isHint);
    if (hint) {
      const label = document.createElement("div");
      label.className = "hints-label";
      label.textContent = "Hints · open one at a time";
      hint.parentElement.before(label);
    }
    const result = document.createElement("div");
    result.append(div);
    return result.innerHTML;
  }

  // Keep the diagram source readable offline. No network request on other pages.
  let library, sequence = 0;
  async function drawDiagrams() {
    const nodes = [...pageEl.querySelectorAll("[data-diagram]")];
    if (!nodes.length) return;
    const token = ++sequence;
    library ||= new Promise(resolve => {
      const script = document.createElement("script");
      script.src = "https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.min.js";
      script.onload = () => resolve(window.mermaid);
      script.onerror = () => resolve(null);
      document.head.append(script);
    });
    const renderer = await library;
    if (!renderer || token !== sequence) return;
    renderer.initialize({startOnLoad:false, securityLevel:"strict", suppressErrorRendering:true,
      theme:root.dataset.theme==="dark" ? "dark" : "neutral"});
    for (const [i,node] of nodes.entries()) {
      try {
        const {svg} = await renderer.render("diagram-" + token + "-" + i, node.dataset.diagram);
        if (!node.isConnected || token !== sequence) return;
        const figure = document.createElement("div");
        figure.dataset.diagram = node.dataset.diagram;
        figure.className = "mermaid";
        figure.innerHTML = svg;
        node.replaceWith(figure);
      } catch { /* leave the source */ }
    }
  }

  const tell = (cmd,note) => `<div class="tell">
    <div class="tell-label">Tell your assistant</div>
    <div class="tell-row"><code>${esc(cmd)}</code><button class="copy" data-copy="${esc(cmd)}">${icon("copy")} Copy</button></div>
    <div class="tell-note">${note}</div></div>`;
  const jump = (id,text,cls="primary") =>
    `<button class="${cls}" data-go="${esc(id)}">${esc(text)} ${icon("right")}</button>`;
  const kicker = text => `<div class="kicker">${text}</div>`;
  function cover(p) {
    const intro = document.createElement("div");
    intro.innerHTML = md(p.md);
    const hook = intro.firstElementChild?.matches("blockquote") ? intro.firstElementChild : null;
    hook?.remove();
    const target = guide.resume() || pages[indexOf(destination())];
    const started = steps.some(complete) || !!guide.resume();
    const preview = pages.find(p => p.kind==="coverpage" && /preview/i.test(p.title));
    const sections = data.sections.length;
    const concepts = new Set(steps.filter(p=>p.lesson).map(p=>p.lesson.concept.name)).size;
    const lessonCount = concepts ? " · "+concepts+" concept"+(concepts===1?"":"s") : "";
    let action = "";
    if (target) {
      const label = target.num ? (started ? "Continue · Step " + target.num : "Start building")
        : "See outline";
      action = jump(!started && target.num ? "section-" + target.sec.num : target.id,label);
    } else if (steps.length) {
      action = jump(pages.at(-1).id,"View final recap");
    }
    return `<div class="hero"><div>
      ${kicker(`${sections} section${sections===1 ? "" : "s"} · ${steps.length} written step${steps.length===1?"":"s"}${lessonCount}`)}
      <h1>${title(p.title)}</h1>${hook?.outerHTML || ""}
      </div>${$("art").innerHTML}</div>
      ${intro.innerHTML}
      <div class="actions">${action}${preview ? jump(preview.id,"Preview","secondary") : ""}${guide.resumeAction()}</div>
      ${target ? tell("next","Paste into your coding assistant to pick up the build.") : ""}`;
  }
  function render(p) {
    const s = p.sec;
    pageEl.className = "page " + p.kind + (s && s.type!=="build" ? " blueprint" : "");
    if (p.kind==="cover") return cover(p);
    if (p.kind==="section") {
      const next = count(s).find(x=>!complete(x));
      const label = typeLabel(s) + " " + s.num;
      return kicker(label) + `<h1>${title(s.title)}</h1>` + md(p.md) + guide.sectionMap(s) +
        (next?.lesson ? `<div class="actions">${jump("step-"+next.num,"Step "+next.num+" · "+next.title.replaceAll("`",""))}</div>` : "") +
        (s.status==="outlined" ? '<p class="outlined-note">Steps will be written against your code when you reach this section.</p>' +
         (destination()===p.id ? tell("next","Ask your assistant to plan this section.") : "") : "");
    }
    if (p.kind==="step") {
      const last = count(s).at(-1).num===p.num;
      const tick = p.done ? `<span class="selftick confirmed">${icon("check")} Checked by your assistant</span>`
        : `<label class="selftick"><input type="checkbox" data-step="${p.num}" ${self(p) ? "checked" : ""}>I've done this</label>`;
      return `<div class="stephead">${kicker(`Step ${p.num} · ${title(s.title)}`)}
        <span class="folio">${esc(p.lesson?.time || ((count(s).findIndex(x=>x.num===p.num)+1)+" of "+count(s).length))}</span></div>
        <h1>${title(p.title)}</h1>${guide.lesson(p)}<div class="task">${md(p.md)}</div>
        <div class="step-actions">${tick}${guide.questionButton()}</div>
        <div id="takeaway" role="status" hidden></div>` +
        (last && !p.done ? tell("check section "+s.num,"When you finish, ask for a review and recap.") : "");
    }
    if (p.kind==="recap") {
      return kicker("Section "+s.num+" · Recap") + `<h1>${title(p.title)}</h1>` +
        (p.written ? md(p.md) : "") + guide.milestone(s) +
        (!p.written ? tell("check section "+s.num,"When you’re ready, ask your assistant to review the section and write the recap.") : "");
    }
    return kicker(title(s?.title || data.cover.title)) + `<h1>${title(p.title)}</h1>` + md(p.md);
  }

  function renderMap() {
    const active = pages[cur];
    const dest = destination();
    function link(id,cls,html) {
      const current = active.id===id;
      return `<a href="#${esc(id)}" class="${cls}${current?" active":""}" ${current?'aria-current="page"':""}>${html}</a>`;
    }
    const sub = p => {
      const state = p.done || p.written ? "done" : self(p) ? "self" : dest===p.id ? "next" : "";
      const marker = state==="done" ? icon("check") : state==="self" ? "✓" : p.num || "·";
      const name = p.kind==="recap" ? "Recap" : title(p.title);
      return link(p.id,"sub "+state,`<span class="index">${marker}</span><span>${name}</span>`);
    };
    const extras = pages.filter(p=>p.kind==="coverpage");
    const expanded = active.kind==="coverpage" || mapEl.querySelector("details")?.open;
    let html = '<h2>Booklet</h2>' + link("cover","item",`<span class="num">${icon("book")}</span><b>Overview</b>`);
    if (extras.length) html += `<details ${expanded?"open":""}><summary>Preview &amp; reference</summary>${extras.map(sub).join("")}</details>`;
    html += guide.tools() + "<h2>Sections</h2>";
    let phase;
    for (const s of data.sections) {
      if (s.phase && phase!==s.phase) html += `<h3>${esc(s.phase)}</h3>`;
      phase = s.phase;
      const list = count(s);
      const checked = list.filter(complete).length;
      const current = pages[indexOf(dest)]?.sec===s;
      const status = s.status==="done" ? "Done" : list.length && checked===list.length ? "Ready for review"
        : current && list.length ? "In progress" : "Upcoming";
      const label = (s.type==="build" ? "" : typeLabel(s)+" · ") + status + (list.length ? ` · ${checked}/${list.length}` : "");
      const cls = "item " + (s.status==="done" ? "done" : current ? "current" : "");
      html += link("section-"+s.num,cls,`<span class="num">${String(s.num).padStart(2,"0")}</span>
        <span><b>${title(s.title)}</b><small>${label}</small></span>`);
      if (s===active.sec || (!active.sec && current)) {
        html += pages.filter(p=>p.sec===s && p.kind!=="section").map(sub).join("");
      }
    }
    if (data.features.length) {
      html += "<h2>Features</h2>" + data.features.map(f =>
        `<a class="item" href="${f.split("/").map(encodeURIComponent).join("/")}/view.html">${esc(f.split("/").pop())}</a>`).join("");
    }
    html += `<div class="summary">${steps.filter(p=>p.done).length} verified · ${steps.filter(self).length} marked by you<br>Updated ${esc(data.rendered)}</div>`;
    mapEl.innerHTML = html;
    reveal();
  }

  function reveal() {
    const link = mapEl.querySelector("[aria-current]");
    if (!link) return;
    const r = link.getBoundingClientRect();
    const box = mapEl.getBoundingClientRect();
    if (r.top < box.top || r.bottom > box.bottom) mapEl.scrollTop += r.top - box.top - 80;
  }
  function menu(open) {
    mapEl.classList.toggle("open", mobile.matches && open);
    document.body.classList.toggle("focus", !mobile.matches && !open);
    document.querySelector("main").inert = mobile.matches && open;
    $("menuBtn").setAttribute("aria-expanded",String(open));
    $("menuBtn").title = (open?"Hide":"Show")+" contents";
    $("menuBtn").setAttribute("aria-label",$("menuBtn").title);
    if (open) reveal();
  }
  $("menuBtn").onclick = () => menu($("menuBtn").getAttribute("aria-expanded")!=="true");
  mobile.addEventListener("change",()=>menu(!mobile.matches));

  // Reading a reference page should not collapse a hint that was already opened.
  const opened = new Map();
  function show(i) {
    if (!pages[i]) return;
    if (pageEl.firstElementChild) {
      opened.set(cur,[...pageEl.querySelectorAll("details")].map(d=>d.open));
    }
    cur = i;
    const p = pages[i];
    pageEl.innerHTML = render(p);
    guide.afterRender(p);
    if (opened.has(i)) pageEl.querySelectorAll("details").forEach((d,n)=>d.open=opened.get(i)[n]);
    $("prevBtn").disabled = i===0;
    $("nextBtn").disabled = i===pages.length-1;
    $("where").textContent = `Page ${i+1} of ${pages.length}`;
    document.title = (i ? p.title+" · " : "")+data.cover.title+" · Build Booklet";
    if (mobile.matches) menu(false);
    renderMap();
    window.scrollTo(0,0);
    if (location.hash) pageEl.focus({preventScroll:true});
    drawDiagrams();
  }
  function go(i) {
    if (pages[i]) location.hash = pages[i].id;
  }
  $("prevBtn").onclick = () => go(cur-1);
  $("nextBtn").onclick = () => go(cur+1);
  window.addEventListener("hashchange",()=>{
    $("guidePanel").close();
    show(Math.max(0,indexOf(location.hash.slice(1))));
  });
  document.addEventListener("keydown",e=>{
    if ($("guidePanel").open) return;
    if (e.key==="Escape" && mapEl.classList.contains("open")) {
      menu(false);
      $("menuBtn").focus();
      return;
    }
    if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || mapEl.classList.contains("open")
      || e.target.closest("input,textarea,select,pre,[contenteditable]")) return;
    if (e.key==="ArrowRight" || e.key==="ArrowLeft") {
      e.preventDefault();
      go(cur+(e.key==="ArrowRight"?1:-1));
    }
  });
  document.addEventListener("change",e=>{
    const step = e.target.dataset.step;
    if (!step) return;
    if (e.target.checked) ticks[step]=true;
    else delete ticks[step];
    save(key,JSON.stringify(ticks));
    guide.updateTakeaway(pages[cur]);
    progress();
    renderMap();
  });
  document.addEventListener("click",async e=>{
    const link = e.target.closest("a");
    if (link && link.hash===location.hash && mobile.matches) {
      menu(false);
      pageEl.focus({preventScroll:true});
    }
    const btn = e.target.closest("button");
    if (!btn) return;
    if (btn.dataset.go) go(indexOf(btn.dataset.go));
    if (!btn.dataset.copy) return;
    const text = btn.dataset.copy;
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch {
      const range = document.createRange();
      range.selectNodeContents(btn.previousElementSibling);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      try { ok = document.execCommand("copy"); } catch { /* keep selection */ }
    }
    btn.textContent = ok ? "Copied" : "Select & copy";
    setTimeout(()=>btn.innerHTML = icon("copy")+" Copy",1500);
  });
  menu(!mobile.matches);
  progress();
  show(Math.max(0,indexOf(location.hash.slice(1))));
})();
