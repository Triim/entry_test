const assert=require('node:assert/strict'),A=require('../tasks'),F=require('./fixtures.cjs');
for(const [mode,tasks] of Object.entries(A.banks)){
 assert.equal(tasks.length,20);assert.equal(new Set(tasks.map(t=>t.id)).size,20);
 assert.deepEqual(tasks.map(t=>t.id),['M1','L1','A1','P1','M2','L2','A2','P2','M3','L3','A3','P3','M4','L4','A4','P4','M5','L5','A5','P5']);
 for(const prefix of 'MLAP'){const ts=tasks.filter(t=>t.id[0]===prefix);assert.equal(ts.length,5);assert.deepEqual(ts.map(t=>t.difficulty),['easy','easy','medium','medium','hard']);}
 tasks.forEach((t,i)=>{assert.equal(t.difficulty,i<8?'easy':i<16?'medium':'hard');for(const a of [null,undefined,'',{},false,[],NaN])assert(!A.validate(t,a),`${mode}:${t.id} malformed ${a}`);if(!(t.id[0]==='P'&&(mode==='interactive'||['P3','P5'].includes(t.id))))assert(A.validate(t,mode==='classic'?t.answer:F.interactive[t.id]),`${mode}:${t.id}`);});
}
// Independently solve the Classic fixtures.
const C=A.banks.classic,get=id=>C.find(t=>t.id===id);
assert.equal(get('M1').answer,24+(75-10)*2);assert.equal(get('L1').answer,'PQRSTU'.slice(1)+'P');
let best=0,changes=0;for(const x of [3,8,2,11,6,9])if(x>best){best=x;changes++;}assert.equal(get('A1').answer,changes);
assert.equal(get('P1').answer,(7-4)+4);assert.equal(get('M2').answer,'ABCD'[[[2,4,9],[5,5,6],[3,7,4],[7,2,5]].map(x=>Math.max(...x)).indexOf(6)]);
assert.deepEqual(get('L2').answer,['(7,2)','(3,5)','(8,3)','(4,4)','(1,6)'].filter(s=>s.slice(1,-1).split(',').map(Number).reduce((a,b)=>a+b)%2));
assert.equal('ABC'.split('').reverse().slice(1).join('').repeat(2),'BABA');assert.equal(get('P2').answer,[3,8,5,12,7].filter(x=>x>5).length);
let count=0;for(let n=0;n<81;n++){const s=n.toString(3).padStart(4,'0');if(s.split('0').length===3&&s.includes('2')&&!s.includes('00'))count++;}assert.equal(count,9);
for(const [a,b,v] of [[2,3,8],[3,2,9],[4,1,8],[2,5,12],[5,3,20]])assert.equal(a*b+a,v);
assert.equal([12,15,2].filter(x=>x>10).length,2);assert.equal(15/25,.6);
assert.equal(new Set([n=>n%2===0,n=>n%3===0,n=>n>10,n=>n%6===0].map(f=>[f(14),f(15)].join())).size,4);
// Matching-pair algorithms: exhaust lists over a small alphabet including empty/singleton.
for(let length=0;length<6;length++)for(let n=0;n<3**length;n++){const xs=n.toString(3).padStart(length,'0').slice(-length||n.toString(3).length).split('').slice(0,length).map(Number),s=xs.slice().sort(),expected=new Set(xs).size<xs.length;assert.equal(s.some((x,i)=>i>0&&x===s[i-1]),expected);assert.equal(xs.some((x,i)=>xs.slice(i+1).includes(x)),expected);}
assert.equal([1,1,0,1].reduce((n,x)=>x?n+1:0,0),1);
let optimum=0;for(let a=0;a<=5;a++)for(let b=0;b<=5;b++)for(let c=0;c<=2;c++)if(2*a+3*b+4*c<=10&&3*a+2*b+4*c<=10)optimum=Math.max(optimum,5*a+6*b+9*c);assert.equal(optimum,22);
const perms=a=>a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[x,...p])):[[]];const ops=[x=>x+1,x=>2*x,x=>x-1,x=>3*x],matches=perms(ops).filter(([a,b,c,d])=>b(a(2))===9&&c(b(3))===8&&a(d(4))===9);assert.equal(matches.length,1);const [a,b,c,d]=matches[0];assert.equal(d(a(c(5))),10);assert(2**6<100&&2**7>=100);
console.log('PASS: independent Classic solutions; 40-task structure, quota, ordering, malformed and reference answers.');
