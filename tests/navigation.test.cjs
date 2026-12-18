// Check the public routes under a repository subpath and resume both saved modes.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const base='https://example.test/entry_test/';
const home=fs.readFileSync('index.html','utf8');
const destinations=['classic.html','interactive.html','data-collection.html','participant-selection.html'];
for(const target of destinations)assert(home.includes(`href="${target}"`));
for(const file of ['index.html','assessment.html',...destinations]){
  const html=fs.readFileSync(file,'utf8');
  if(file!=='index.html'&&file!=='assessment.html')assert(html.includes('href="index.html"'));
  for(const [,link] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
    const url=new URL(link,base+file);
    assert(url.pathname.startsWith('/entry_test/'));
    assert(fs.existsSync(url.pathname.slice('/entry_test/'.length)));
  }
}
const script=fs.readFileSync('script.js','utf8');
for(const mode of ['classic','interactive']){
  const instructions=fs.readFileSync(mode+'.html','utf8');
  assert(instructions.includes('Ready to start?'));
  assert(instructions.includes(`href="assessment.html?mode=${mode}"`));
  assert(!instructions.includes('<script')); // Visiting instructions cannot alter stored progress.
  const state={classic:{current:3,answers:{M1:750},history:{},results:false},interactive:{current:8,answers:{L3:['A','A','A','B','A']},history:{},results:false}};
  const saved=JSON.stringify(state),elements=new Map();
  const el=id=>{if(!elements.has(id))elements.set(id,{innerHTML:'',focus(){}});return elements.get(id);};
  const context=vm.createContext({Assessment:require('../tasks.js'),URLSearchParams,location:{search:`?mode=${mode}`},document:{getElementById:el,querySelector:el,querySelectorAll:()=>[]},localStorage:{getItem:key=>{assert.equal(key,'ioai-prototype-v2');return saved;},setItem(){assert.fail('Opening an assessment must not rewrite progress');}}});
  vm.runInContext(fs.readFileSync('interactive-ui.js','utf8'),context);
  vm.runInContext(script,context);
  assert.equal(vm.runInContext('mode',context),mode);
  assert.equal(vm.runInContext('JSON.stringify(current())',context),JSON.stringify(state[mode]));
  assert(el('app-header').innerHTML.includes('href="index.html"'));
  assert(el('content').innerHTML.includes(`${state[mode].current+1} / 20`));
}
console.log('PASS: homepage routes, instruction entry points, relative assets under repository subpath, Home links, mode initialization, saved progress.');
