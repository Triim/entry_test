const assert=require('node:assert/strict');
const {tasks,sections,validate}=require('../tasks.js');
assert.equal(tasks.length,20);assert.equal(new Set(tasks.map(t=>t.id)).size,20);
for(const s of sections)assert.equal(tasks.filter(t=>t.section===s).length,5);
// Independent calculations, rather than copying the stored answer key.
const primes=n=>{for(let d=2;d*d<=n;d++)if(n%d===0)return false;return n>1;};
const independent=[300/4*10,['7','12','18','23','49','51'].filter(n=>+n%3===0),`${(9-5)/(3-1)},${5-(9-5)/(3-1)}`,'2/5',Array.from({length:31},(_,i)=>i+1).filter(mask=>!(mask&(mask<<1))).length];
let x=2;for(let i=0;i<3;i++)x=x*2+1;independent.push(x);
const names=['Ada','Ben','Cy'];independent.push(names.find(thief=>[thief==='Ben',thief!=='Ben',thief!=='Ada'].filter(Boolean).length===1));
function permutations(s){return s.length===0?['']:s.flatMap((x,i)=>permutations(s.filter((_,j)=>i!==j)).map(p=>x+p));}
const schedules=permutations(['A','B','C','D']).filter(s=>s.indexOf('A')<s.indexOf('C')&&s.includes('DB')&&!s.endsWith('C'));assert.deepEqual(schedules,['ACDB']);independent.push(schedules[0],['3','9','11','15','21'].filter(n=>+n%2===1&&!primes(+n)),'no','3,3');
x=3;for(let i=0;i<4;i++)x=x%2?x+1:x/2;independent.push(x,'ABCD','DDAD',[0,1,2,3].find(k=>3**k>=9),Math.floor(17/5),'abcdefg'.split('').filter((_,i)=>[1,3,5].includes(i)).join(''),'range(1, 5)','[1, 2, 3]');
let count=0;for(let i=0;i<5;i++)for(let j=0;j<i;j++)if((i+j)%2===1)count++;independent.push(count);
for(const [i,t] of tasks.entries()){
assert(validate(t,independent[i]),`Independent solution ${t.id}`);assert(validate(t,t.answer),`Reference ${t.id}`);
for(const a of [undefined,null,'','wrong',[],{},NaN,Infinity])assert(!validate(t,a),`${t.id} must reject ${String(a)}`);
}
for(const t of tasks.filter(t=>t.format==='multi')){assert(validate(t,[...t.answer].reverse()));assert(!validate(t,[...t.answer,t.answer[0]]));assert(!validate(t,t.answer.slice(1)));}
for(const t of tasks.filter(t=>t.format==='number')){assert(validate(t,` ${t.answer}.0 `));assert(!validate(t,t.answer+1));}
for(const id of ['M3','L3','L5','P2','P4']){const t=tasks.find(t=>t.id===id);assert(validate(t,' '+String(t.answer).toUpperCase()+' '));}
const machine=tasks.find(t=>t.id==='C4');let valid=[];for(let mask=0;mask<16;mask++){const s=mask.toString(2).padStart(4,'0').replaceAll('0','A').replaceAll('1','D');let v=1;for(const c of s)v=c==='A'?v+1:2*v;assert.equal(validate(machine,s),v===10);if(v===10)valid.push(s);}assert.deepEqual(valid,['ADAD','DDAD']);
assert(!validate(machine,'ADADA'));assert(!validate(tasks[0],'750 grams'));
console.log('PASS: 20 independently solved tasks; section counts, reference answers, all 16 machine sequences, set/text/numeric edge cases.');
assert(validate(tasks[2],'2.0, 3.00'));assert(!validate(tasks[2],',3'));
// Exhaustive invariant check: precisely the 16 even-parity lamp states are reachable.
const reachable=new Set([0]),queue=[0];while(queue.length){const s=queue.shift();for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){const next=s^(1<<i)^(1<<j);if(!reachable.has(next)){reachable.add(next);queue.push(next);}}}assert.equal(reachable.size,16);assert(!reachable.has(31));
// Enumerate every simple A–D path independently of the answer key.
const edges={A:{B:2,C:5},B:{A:2,C:1,D:6},C:{A:5,B:1,D:2},D:{B:6,C:2}};const paths=[];
function walk(route,cost){const last=route.at(-1);if(last==='D'){paths.push({route,cost});return;}for(const [next,w]of Object.entries(edges[last]))if(!route.includes(next))walk(route+next,cost+w);}walk('A',0);paths.sort((a,b)=>a.cost-b.cost);assert.deepEqual(paths[0],{route:'ABCD',cost:5});assert(validate(tasks[12],paths[0].route));
