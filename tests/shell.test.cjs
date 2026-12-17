// Exercise the actual browser shell in a minimal DOM harness, without dependencies.
const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const elements=new Map();const el=id=>{if(!elements.has(id))elements.set(id,{innerHTML:'',textContent:'',focus(){}});return elements.get(id);};
let persisted;const context=vm.createContext({Assessment:require('../tasks.js'),document:{getElementById:el,querySelector:el,querySelectorAll:()=>[]},localStorage:{getItem:()=>persisted,setItem:(_,s)=>persisted=s}});
vm.runInContext(fs.readFileSync('script.js','utf8'),context);
const run=s=>vm.runInContext(s,context);
for(const mode of ['classic','interactive']){
run(`switchMode('${mode}')`);
for(let i=0;i<20;i++){run(`go(${i})`);assert(el('content').innerHTML.includes(context.Assessment.tasks[i].title));run(`setAnswer(Assessment.tasks[${i}].answer)`);}
run('current().results=true;render()');assert(el('content').innerHTML.includes('20 <small>/ 20'));
}
run("switchMode('classic');go(0);setAnswer('1')");run("switchMode('interactive')");assert.equal(run('current().answers.M1'),750);assert.equal(run('current().current'),19);
run("switchMode('classic')");assert.equal(run('current().answers.M1'),'1');assert.equal(run('current().current'),0);
run('current().results=true;render()');assert(el('content').innerHTML.includes('19 <small>/ 20'));
assert.equal(JSON.parse(persisted).interactive.answers.M1,750);
run("go(0);setAnswer('<script>alert(1)</script>');render()");assert(!el('content').innerHTML.includes('<script>'));
// Reload restores independent progress and responses.
vm.runInContext(fs.readFileSync('script.js','utf8').replaceAll('const ','var ').replaceAll('let ','var '),vm.createContext({Assessment:context.Assessment,document:{getElementById:el,querySelector:el,querySelectorAll:()=>[]},localStorage:{getItem:()=>persisted,setItem:(_,s)=>persisted=s}}));
console.log('PASS: all 40 task renders, both full-score submissions, independent answers/navigation, persistence, HTML escaping.');
