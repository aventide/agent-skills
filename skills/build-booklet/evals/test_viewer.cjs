// Optional dev test. Requires playwright-core and a Chromium-based browser.
// BROWSER=/path/to/browser node evals/test_viewer.cjs
const assert = require("node:assert/strict");
const {execFileSync} = require("node:child_process");
const fs = require("node:fs");
const {join} = require("node:path");
const {pathToFileURL} = require("node:url");
const {chromium} = require("playwright-core");

async function test(browser, dir) {
  const reader = join(dir,"view.html");
  const render = source => execFileSync("python3",
    [join(__dirname,"../scripts/render_booklet.py"), source, "--out",reader]);
  render(join(__dirname,"example"));
  const url = pathToFileURL(reader).href;
  const page = await browser.newPage({offline:true,reducedMotion:"reduce"});
  const errors = [];
  page.on("pageerror", e=>errors.push(e.message));
  page.setDefaultTimeout(3500);
  const click = s=>page.locator(s).first().click();
  const visible = s=>page.locator(s).first().isVisible();
  const show = async id=>{
    await page.goto(url+"#"+id);
    await page.waitForSelector(`#map [aria-current][href="#${id}"]`, {state:"attached"});
  };
  await show("cover");
  await click(".actions .primary");
  await page.waitForSelector("#page .assembly");
  await click('[data-part="1.2"]');
  assert.match(await page.innerText(".callout"),/Uses 1.1/);
  await click('.callout a[href="#step-1.2"]');
  await page.waitForSelector(".flow");
  await click("[data-mode=Challenge]");
  assert.equal(await visible(".task .labelled"),false);
  assert(await visible(".task .check"));
  assert(await visible(".discovery"));
  await click("[data-mode=Guided]");
  assert(await visible(".guided"));
  await click(".task summary");
  await click(".ask");
  await page.fill("#thought","What happens to <script> tags?");
  await click("#question button");
  assert(await visible(".task details[open]"));
  await page.reload();
  assert(await visible(".guided"));
  await click("[data-panel=later]");
  assert.match(await page.innerText("#questions"),/<script>/);
  assert.equal(await page.locator("#questions script").count(),0);
  await click("[data-resolve]");
  await page.keyboard.press("Escape");
  assert.equal(await page.locator(".task details.context").count(),0);
  await show("step-1.3");
  const questions = page.locator(".task details.context");
  assert.equal(await questions.count(),3);
  assert.equal(await page.locator(".task details[open]").count(),0);
  await questions.nth(1).locator("summary").click();
  await questions.nth(2).locator("summary").click();
  assert.equal(await page.locator(".task details.context[open]").count(),2);
  assert.equal(await page.locator(".task details:not(.context)[open]").count(),0);
  await show("step-1.1");
  assert.equal(await questions.count(),1);
  await click("[data-step]");
  assert(await visible("#takeaway"));
  await click("[data-panel=concepts]");
  assert.match(await page.innerText("#panelBody"),/1 of 6/);
  await click("#closePanel");
  await click("#pauseBtn");
  await click("#pause");
  assert.match(await page.innerText("#panelBody"),/Step 1.2/);
  const dl = page.waitForEvent("download");
  await click("#download");
  assert.match(fs.readFileSync(await (await dl).path(),"utf8"),/Form semantics/);
  await page.keyboard.press("Escape");
  await show("cover");
  await click(".actions .primary");
  await page.waitForSelector('[data-step="1.2"]');
  for (const n of ["1.2","1.3","2.1","2.2","2.3"]) {
    await show("step-"+n);
    await click("[data-step]");
  }
  await show("recap-2");
  assert.match(await page.innerText("#page"),/Your finished build/);
  assert.equal(await page.getAttribute(".copy","data-copy"),"check section 2");
  await click("#themeBtn");
  for (const width of [320,390,760,880,1280]) {
    await page.setViewportSize({width,height:860});
    for (const id of ["cover","section-1","step-1.1","step-1.2","recap-2"]) {
      await show(id);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth),id+" overflow at "+width);
    }
    if (width<=860) {
      await click("#menuBtn");
      await click("#map [data-panel=assembly]");
      assert(await visible("dialog .assembly"));
      await page.keyboard.press("Escape");
      assert.equal(await visible("#map"),false);
    }
  }
  fs.writeFileSync(join(dir,"cover.md"),"# Old tutorial");
  fs.writeFileSync(join(dir,"section-01-test.md"),
    "# Section 1: Old\n## Step 1.1: A legacy task\n- [x] Done\n\n**Check:** Yes");
  render(dir);
  await page.reload();
  await show("step-1.1");
  assert(await visible(".confirmed"));
  assert.equal(await visible(".modes"),false);
  assert.deepEqual(errors,[]);
}

(async()=>{
  const browser = await chromium.launch({executablePath:process.env.BROWSER,chromiumSandbox:true});
  const dir=fs.mkdtempSync(join(require("node:os").tmpdir(),"booklet-test-"));
  try {
    await test(browser,dir);
    console.log("Offline browser checks passed");
  } finally {
    await browser.close();
    fs.rmSync(dir,{recursive:true,force:true});
  }
})().catch(e=>{console.error(e);process.exitCode=1;});
