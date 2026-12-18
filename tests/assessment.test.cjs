const assert=require('node:assert/strict');
const {banks,sections,validate,interactive:I}=require('../tasks.js');
const perms=xs=>xs.length?xs.flatMap((x,i)=>perms(xs.filter((_,j)=>i!==j)).map(p=>[x,...p])):[[]];
const words=(alphabet,n)=>n?words(alphabet,n-1).flatMap(s=>alphabet.map(x=>[...s,x])):[[]];
const get=(mode,id)=>banks[mode].find(t=>t.id===id);
for(const tasks of Object.values(banks)){
 assert.equal(tasks.length,20);assert.equal(new Set(tasks.map(t=>t.id)).size,20);
 for(const sec of sections)assert.equal(tasks.filter(t=>t.section===sec).length,5);
 for(const t of tasks){assert(validate(t,t.answer),`Reference ${t.id}`);for(const bad of [undefined,null,'',{},NaN,Infinity,['wrong'],new Array(8)])assert(!validate(t,bad),`Reject ${t.id} ${bad}`);}
}
assert(!banks.classic.some(t=>banks.interactive.some(q=>q.prompt===t.prompt)));
// Classic: independently compute all 20 responses.
const palindromeCount=Array.from({length:900},(_,i)=>i+100).filter(n=>String(n)===String(n).split('').reverse().join('')&&n%9===0).length;
const prime=n=>n>1&&!Array.from({length:Math.max(0,Math.floor(Math.sqrt(n))-1)},(_,i)=>i+2).some(d=>n%d===0);
let digit=1;for(let i=0;i<2026;i++)digit=digit*7%10;
const thief=['Ada','Ben','Cy'].find(x=>[x==='Ben',x!=='Ben',x!=='Ada'].filter(Boolean).length===1);
const stairs=[1,1];for(let n=2;n<=7;n++)stairs[n]=stairs[n-1]+stairs[n-2];
const graph={A:{B:2,C:5},B:{A:2,C:1,D:6},C:{A:5,B:1,D:2},D:{B:6,C:2}},routes=[];
function route(s,c){if(s.at(-1)==='D'){routes.push([s,c]);return;}for(const [v,w]of Object.entries(graph[s.at(-1)]))if(!s.includes(v))route(s+v,c+w);}route('A',0);routes.sort((a,b)=>a[1]-b[1]);
let count=0;for(let i=0;i<5;i++)for(let j=0;j<i;j++)if((i+j)%2)count++;
const classic=[digit,Math.max(...Array.from({length:14},(_,i)=>(i+1)*(14-i))),palindromeCount,'2/5',Array.from({length:31},(_,i)=>i+1).filter(m=>!(m&(m<<1))).length,
perms([1,2,3]).filter(p=>p.every((x,i)=>x!==i+1)).length,thief,['A','C'],[2,3,4,5,7,8].filter(n=>!prime(n*n+n+1)).map(String),'Black',
Math.ceil(Math.log2(101)),stairs[7],routes[0][0],'best = first entry',[0,1,2,3].find(k=>3**k>=9),`${Math.floor(-13/5)},${((-13%5)+5)%5}`,'abcdefg'.slice(1,6).split('').filter((_,i)=>i%2===0).join(''),'range(i + 1, n)','[1, 2, 3]',count];
banks.classic.forEach((t,i)=>assert(validate(t,classic[i]),`Independent classic ${t.id}`));
// Exhaust all counter replacement orders to confirm the final colour invariant.
const finalColours=new Set();function counters(w,b){if(w+b===1){finalColours.add(b?'Black':'White');return;}if(w>=2)counters(w-1,b);if(b>=2)counters(w+1,b-2);if(w&&b)counters(w-1,b);}counters(7,5);assert.deepEqual([...finalColours],['Black']);
// Interactive: independently derive witnesses and enumerate alternatives.
const check=(id,a)=>assert(validate(get('interactive',id),a),`Independent interactive ${id}`);
const arrangements=perms([1,2,3,4,5,6]);let arrangementsOK=0;
for(const a of arrangements){const good=a[0]+a[1]+a[2]===9&&a.slice(0,3).every((x,i)=>x<a[i+3]);assert.equal(validate(get('interactive','M1'),a),good);if(good)arrangementsOK++;}assert(arrangementsOK>1);
check('M2',[1,9,15]);check('M2',[15,1,9]);assert(!validate(get('interactive','M2'),[0,1,2]));
// Exhaust every grid triangle using Pythagoras and shoelace, separate from dot-product validator.
for(let i=0;i<25;i++)for(let j=i+1;j<25;j++)for(let k=j+1;k<25;k++){
const p=[i,j,k].map(n=>[Math.floor(n/5),n%5]);const d=[0,1,2].map((_,r)=>{const a=p[r],b=p[(r+1)%3];return (a[0]-b[0])**2+(a[1]-b[1])**2;}).sort((a,b)=>a-b);
const area=Math.abs(p.reduce((s,[x,y],r)=>s+x*p[(r+1)%3][1]-y*p[(r+1)%3][0],0));assert.equal(validate(get('interactive','M2'),[i,j,k]),d[0]+d[1]===d[2]&&area===10);}
check('M3',[1,-2,1]);assert(!validate(get('interactive','M3'),[1,-2,0]));
// Fractions in units of 24.
for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)for(let k=j+1;k<6;k++)assert.equal(validate(get('interactive','M4'),[i,j,k]),[12,8,6,4,3,9][i]+[12,8,6,4,3,9][j]+[12,8,6,4,3,9][k]===24);
check('M5',[0,1,2,6]);check('M5',[0,1,3,5]);assert(!validate(get('interactive','M5'),[0,1,2,3]));
check('L1',['A','E','C','D','B']);assert(!validate(get('interactive','L1'),['D','B','A','E','C']));
check('L2',['B','A']);check('L3',['A','A','A','B','A']);
for(const a of words(['A','B'],5)){let n=0,visited=new Set([0]);for(const x of a){n=x==='A'?(n+1)&3:(n*2)&3;visited.add(n);}assert.equal(validate(get('interactive','L3'),a),n===3&&visited.size===4);}
check('L4',[2,3,3,2,1,3,4,2]);const incomplete=[2,3,3,2,1,3,4,2];delete incomplete[0];assert(!validate(get('interactive','L4'),incomplete));assert(!validate(get('interactive','L4'),Array(8).fill(1)));
check('L5',['OR','A','B','AND','A','B','NOT','G2','A','AND','G1','G3','G4']);
assert(!validate(get('interactive','L5'),Array(13).fill('G4'))); // no forward or self wires
check('C1',['F','F','F','L','F','F','F']);check('C1',['L','F','F','F','R','F','F','F']);assert(!validate(get('interactive','C1'),['F','L','F']));
for(const a of words(['1↔2','1↔3','2↔3'],3)){
const good=perms([1,2,3]).every(p=>{for(const op of a){const i=+op[0]-1,j=+op[2]-1;[p[i],p[j]]=[Math.min(p[i],p[j]),Math.max(p[i],p[j])];}return p.join()==='1,2,3';});assert.equal(validate(get('interactive','C2'),a),good);}
check('C2',['2↔3','1↔2','2↔3']);check('C3',['×2','+1','square']);assert(!validate(get('interactive','C3'),['square','×2','+1']));
check('C4',['unique','descending','evens','first 3']);assert(!validate(get('interactive','C4'),['first 3','evens','unique','descending']));
check('C5',[0,1,2,0,1,2]);
for(let n=0;n<729;n++){let code=n,a=[];for(let k=0;k<6;k++){a.push(code%3);code=Math.floor(code/3);}assert.equal(validate(get('interactive','C5'),a),a.join()==='0,1,2,0,1,2');}
const paint=[];for(let r=0;r<3;r++)for(let c=0;c<=r;c++)paint.push(r*4+c);check('P1',paint);
check('P2',[1,0]);check('P3',['a = a.copy()','b.append(3)']);check('P4',[1,1,0]);check('P5',[2,1]);
for(const id of ['P2','P5'])for(let a=0;a<3;a++)for(let b=0;b<2;b++)assert.equal(validate(get('interactive',id),[a,b]),id==='P2'?a===1&&b===0:a===2&&b===1);
for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<2;c++)assert.equal(validate(get('interactive','P4'),[a,b,c]),a===1&&b<=1&&c===0);
console.log('PASS: independent solutions for 40 tasks; section counts, malformed answers, exhaustive triangles, arrangements, fractions, machines, networks and Python repair choices; alternative constructions.');
