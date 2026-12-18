/* Optional real-browser suite: npm install --prefix /tmp/ioai-test-tools playwright
   PLAYWRIGHT_PATH=/tmp/ioai-test-tools/node_modules/playwright node tests/browser.test.cjs
   Serve on http://127.0.0.1:8000 first. Uses installed Chrome. */
const assert=require('node:assert/strict'),{chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright'),F=require('./fixtures.cjs'),H=require('../python-harness');
(async()=>{const browser=await chromium.launch({channel:'chrome',headless:true});try{
 const p=await browser.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));const base=process.env.ASSESSMENT_URL||'http://127.0.0.1:8000/';await p.goto(base);
 assert.equal(await p.locator('.home-links a').count(),4);
 assert(await p.getByRole('heading',{name:'About this prototype'}).isVisible());
 for(const mode of ['classic','interactive']){
 await p.goto(base);await p.locator(`.home-links a[href="${mode}.html"]`).click();
 await p.locator(`a[href="assessment.html?mode=${mode}"]`).click();
 assert.equal(await p.locator('.question-btn').count(),20);
 assert.equal(await p.evaluate(()=>mode),mode);
 }
 await p.goto(base+'data-collection.html');
 const headingStyles=await p.locator('h1').evaluateAll(els=>els.map(el=>{const s=getComputedStyle(el);return [el.tagName,s.fontSize,s.fontWeight,s.marginTop,s.marginBottom];}));
 assert.equal(headingStyles.length,2);assert.deepEqual(headingStyles[0],headingStyles[1]);
 await p.goto(base+'assessment.html?mode=interactive');
 // Actual mouse drag and keyboard alternative on noisy-fit graph.
 await p.locator('[data-height="0"]').focus();await p.keyboard.press('ArrowUp');assert.equal(await p.locator('#height-0').innerText(),'1.25');const h=await p.locator('[data-handle="1"]').boundingBox();await p.mouse.move(h.x+h.width/2,h.y+h.height/2);await p.mouse.down();await p.mouse.move(h.x+h.width/2,h.y+h.height/2-30);await p.mouse.up();assert(await p.evaluate(()=>current().answers.M1[1]>6));
 // Construct every answer through bound controls, rather than setting shell state.
 for(let i=0;i<20;i++){
 await p.locator(`[data-go="${i}"]`).first().click();const id=await p.evaluate(()=>tasks[current().current].id),a=F.interactive[id];await p.locator('#reset').click();assert.equal(await p.evaluate(()=>current().answers[tasks[current().current].id]),null);
 if(id==='M1'){for(let j=0;j<2;j++)await p.locator(`[data-height="${j}"]`).fill(String(a[j]));}
 else if(['L1','A1','A2','M3','L4'].includes(id)){for(const v of a)await p.locator(`[data-action="${v}"]`).click();}
 else if(id==='M2')await p.locator('[data-point="4,3"]').click();
 else if(id==='M4')for(const v of a)await p.locator(`[data-cell="${v}"]`).click();
 else if(id==='A3'){for(const g of a.gates)await p.locator(`[data-gate="${g.op}"]`).click();for(let j=0;j<a.gates.length;j++)for(const key of ['u','v'])await p.locator(`[data-path="gates.${j}.${key}"]`).selectOption(a.gates[j][key]);await p.locator('[data-path="output"]').selectOption(a.output);}
 else if(['P1','P2'].includes(id))await p.locator('[data-path=""]').fill(a);
 else if(id.startsWith('P'))await p.locator('#code').fill(a);
 else for(let j=0;j<a.length;j++){const el=p.locator(`[data-path="${j}"]`);if(await el.evaluate(n=>n.tagName==='SELECT'))await el.selectOption(String(a[j]));else await el.fill(String(a[j]));}
 if(!id.startsWith('P'))assert(await p.evaluate(()=>validate(tasks[current().current],current().answers[tasks[current().current].id])),id);
 if(id==='L1'){
 assert.equal(await p.locator('.pattern > div').count(),9);
 assert(await p.locator('[data-action="circle"]').isDisabled());
 await p.reload();assert.deepEqual(await p.evaluate(()=>current().answers.L1),a);
 await p.getByRole('button',{name:'Remove circle',exact:true}).click();
 assert.deepEqual(await p.evaluate(()=>current().answers.L1),['triangle']);
 await p.locator('#undo').click();assert.deepEqual(await p.evaluate(()=>current().answers.L1),a);
 await p.locator('#reset').click();assert.equal(await p.locator('.pattern button').count(),0);
 for(const v of a.slice().reverse())await p.locator(`[data-action="${v}"]`).click();
 assert(await p.evaluate(()=>validate(tasks[current().current],current().answers.L1)));
 }
 if(id==='L3'){for(let j=0;j<5;j++)await p.locator('#probe').click();assert(await p.locator('#probe').isDisabled());await p.locator('#reset').click();assert(await p.locator('#probe').isDisabled());await p.reload();assert(await p.locator('#probe').isDisabled());for(let j=0;j<3;j++)await p.locator(`[data-path="${j}"]`).fill(String(a[j]));}
 assert.equal(await p.getByRole('button',{name:/^(Check|Submit)$/}).count(),0);
 }
 // Pyodide loads and executes every reference and a deliberately wrong solution.
 for(const [key] of Object.entries(H.fixtures)){const [mode,id]=key.split(':'),a=F[mode][id];const result=await p.evaluate(async ({mode,id,a})=>PythonRuntime.execute(PythonHarness.job(mode,id,a,true)),{mode,id,a});assert(result.correct,key);}
 const wrong=await p.evaluate(()=>PythonRuntime.execute(PythonHarness.job('interactive','P2','size > 5',true)));assert(!wrong.correct);
 // Natural Python output is generated from code, including actual robot trace.
 await p.locator('[data-go="15"]').first().click();await p.locator('#sample').fill('RLLR');await p.locator('#run').click();await p.waitForFunction(()=>document.getElementById('simulation').textContent.includes('Returned:'));assert((await p.locator('#simulation').innerText()).includes('0 → 1 → 0 → -1 → 0'));
 // A runaway worker is terminated, then a new runtime can run again.
 const timeout=await p.evaluate(async()=>{try{await PythonRuntime.execute(PythonHarness.job('interactive','P4','def move(commands):\n    while True: pass',false,[['R']]));return '';}catch(e){return e.message;}});assert(timeout.includes('3 seconds'));assert((await p.evaluate(()=>PythonRuntime.execute(PythonHarness.job('interactive','P1','2',true)))).correct);
 await p.locator('#finish').click();await p.locator('#submit').click();await p.waitForFunction(()=>document.querySelector('.score'));assert((await p.locator('.score').innerText()).startsWith('20'));
 await p.locator('[data-mode="classic"]').click();assert.equal(await p.evaluate(()=>Object.keys(current().answers).length),0);
 await p.locator('[data-go="0"]').first().click();await p.locator('#answer').fill('154');await p.reload();assert.equal(await p.locator('#answer').inputValue(),'154');await p.locator('[data-mode="interactive"]').click();assert.equal(await p.evaluate(()=>Object.keys(current().answers).length),20);
 // Classic controls retain traditional format and grade only at final Submit.
 await p.locator('[data-mode="classic"]').click();
 for(let i=0;i<20;i++){
 await p.locator(`[data-go="${i}"]`).first().click();const t=await p.evaluate(()=>tasks[current().current]),a=F.classic[t.id]??t.answer;
 if(t.format==='python')await p.locator('#code').fill(a);
 else if(t.format==='average')for(let j=0;j<2;j++)await p.locator(`[data-path="${j}"]`).fill(a[j]);
 else if(t.format==='counter'||t.format==='streak'){await p.locator('[data-choice="0"]').nth(a[0]).check();if(t.format==='counter')await p.locator('[data-choice="1"]').nth(a[1]).check();else await p.locator('#second-answer').fill(String(a[1]));}
 else if(t.options)for(const choice of Array.isArray(a)?a:[a])await p.locator('[data-choice]').filter({}).evaluateAll((els,choice)=>{const el=els.find(e=>e.value===choice);el.click();},choice);
 else await p.locator('#answer').fill(String(a));
 assert.equal(await p.locator('#run').count(),0);
 }
 await p.locator('#finish').click();await p.locator('#submit').click();await p.waitForFunction(()=>document.querySelector('.score'));assert((await p.locator('.score').innerText()).startsWith('20'));
 // All 40 task pages fit mobile width, including diagrams and code workspaces.
 for(const width of [320,390]){await p.setViewportSize({width,height:844});for(const mode of ['classic','interactive']){await p.locator(`[data-mode="${mode}"]`).click();for(let i=0;i<20;i++){await p.locator(`[data-go="${i}"]`).first().click();assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`mobile overflow ${width} ${mode}:${i+1}`);}}}
 await p.screenshot({path:'/tmp/ioai-mobile.png',fullPage:true});assert.deepEqual(errors,[]);
 console.log('PASS: Chrome bound controls for 20 workspaces, dragging/keyboard, budget persistence, Pyodide reference grading, actual trace, timeout/recovery, final 20/20 submission, independent progress and all 40 mobile layouts.');
 }finally{await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1;});
