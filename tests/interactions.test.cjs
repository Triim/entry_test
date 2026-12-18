// Exercise actual bound action/config handlers, Undo/Reset, Run and probe persistence.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const elements=new Map();let actions=[],configs=[],stored;
const el=id=>{if(!elements.has(id))elements.set(id,{innerHTML:'',textContent:'',value:'',focus(){}});return elements.get(id);};
const context=vm.createContext({Assessment:require('../tasks.js'),document:{getElementById:el,querySelector:el,querySelectorAll:s=>s==='[data-action]'?actions:s==='[data-config]'?configs:[]},localStorage:{getItem:()=>null,setItem:(k,v)=>stored=v}});
for(const file of ['interactive-ui.js','script.js'])vm.runInContext(fs.readFileSync(file,'utf8'),context);
const run=s=>vm.runInContext(s,context);run("switchMode('interactive')");
for(const [i,t] of context.Assessment.banks.interactive.entries()){
 actions=[];configs=[];run(`go(${i});setAnswer([])`);
 if(['config','circuit'].includes(t.format)){
  configs=t.answer.map((v,j)=>({dataset:{config:String(j)},value:String(v)}));run('bindInteractive(tasks[current().current])');configs.forEach(n=>n.onchange());
 }else{
  actions=[...new Set(t.answer)].map(v=>({dataset:{action:String(v)}}));run('bindInteractive(tasks[current().current])');
  for(const v of t.answer)actions.find(n=>n.dataset.action===String(v)).onclick();
 }
 assert.equal(run('JSON.stringify(current().answers[tasks[current().current].id])'),JSON.stringify(t.answer),`Bound controls ${t.id}`);
 assert(run('validate(tasks[current().current],current().answers[tasks[current().current].id])'));
 el('undo').onclick();assert(!run('validate(tasks[current().current],current().answers[tasks[current().current].id])'));
 el('reset').onclick();assert.equal(run('current().answers[tasks[current().current].id]'),'');
}
run('go(12)');el('sample').value='2';el('probe').onclick();assert(el('simulation').textContent.includes('f(2) = 25'));
run("setAnswer(['×2','+1','square']);render()");el('sample').value='2';el('run').onclick();assert.equal(el('simulation').textContent,'25');
assert.equal(JSON.parse(stored).interactive.experiments.C3,'25');
run("go(3);setAnswer([])");actions=[{dataset:{action:'0'}}];run('bindInteractive(tasks[current().current])');actions[0].onclick();assert.equal(run('current().answers.M4.length'),1);actions[0].onclick();assert.equal(run('current().answers.M4.length'),0);
console.log('PASS: bound construction controls for all 20 tasks, Undo, Reset, selection removal, pipeline Run and hidden probes with persistence.');
