const assert=require('node:assert/strict'),I=require('../interactive-tasks'),F=require('./fixtures.cjs').interactive,get=id=>I.tasks.find(t=>t.id===id),ok=(id,a)=>I.validate(get(id),a);
for(const t of I.tasks.filter(t=>!t.id.startsWith('P'))){assert(ok(t.id,F[t.id]),t.id);assert(!ok(t.id,I.initial[t.id]),'untouched '+t.id);assert(!ok(t.id,[]),'incomplete '+t.id);}
// SSE independently expressed as linear prediction, exhaustive allowed handle pairs.
let min=Infinity,accepted=0;for(let l=0;l<=56;l++)for(let r=0;r<=56;r++){let sum=0;for(const [x,y] of [[1,4],[2,3],[4,7],[6,7],[8,11],[9,10]])sum+=(y-((10-x)*l+x*r)/40)**2;min=Math.min(sum,min);}
assert(Math.abs(min-5.72)<1e-8);for(let l=0;l<=56;l++)for(let r=0;r<=56;r++){const a=[l/4,r/4],yes=I.sse(a)<=min+1.5+1e-9;assert.equal(ok('M1',a),yes);accepted+=yes;}assert.equal(accepted,44);
assert(ok('M1',[2,12]));assert(!ok('M1',[1,6]));assert(ok('M2',[4,5]));assert(!ok('M2',[4,4]));assert(!ok('L1',['triangle','triangle']));
// Infer the rule independently, across all complete rows and columns.
const tiles=I.patternTiles,combine=(a,b)=>['circle','square','triangle'].filter(x=>a.includes(x)!==b.includes(x));
for(const [a,b,c] of [[0,1,2],[3,4,5],[0,3,6],[1,4,7]])assert.deepEqual(combine(tiles[a],tiles[b]),tiles[c]);
assert.deepEqual(combine(tiles[6],tiles[7]),['circle','triangle']);
assert.deepEqual(combine(tiles[2],tiles[5]),['circle','triangle']);
assert(ok('L1',['triangle','circle']));
// Exhaust every ordered candidate up to length four, including duplicates and invalid tokens.
for(let length=0;length<=4;length++)for(let n=0;n<4**length;n++){
 const a=Array.from({length},(_,i)=>['circle','square','triangle','unknown'][Math.floor(n/4**i)%4]);
 assert.equal(ok('L1',a),length===2&&new Set(a).size===2&&a.includes('circle')&&a.includes('triangle'));
}
assert(!ok('L1',['triangle','triangle','triangle']));
assert(ok('A1',[...Array(4).fill('U'),...Array(7).fill('R')]));assert(!ok('A1',['U','R']));assert(!ok('A1',[...F.A1,'L']));assert(!I.robot(['L']).valid);
assert.deepEqual(I.swaps(F.A2).at(-1),[1,2,3,4,5]);assert(!ok('A2',[0,0,0,0,0]));assert(ok('M3',F.M3.slice().reverse()));assert(!ok('L3',[13,22,'']));assert(!ok('L2',['B','A','A','B','B']));
assert(ok('A3',{gates:[{op:'AND',u:'B',v:'A'},{op:'OR',u:'C',v:'G1'}],output:'G2'}));assert(!ok('A3',{gates:[{op:'OR',u:'G1',v:'C'}],output:'G1'}));assert(!ok('A3',{gates:[],output:'C'}));assert.equal(I.circuit({gates:[{op:'AND',u:'A',v:''}],output:'G1'},{A:1,B:0,C:0}),null);
assert(ok('M4',F.M4.map(n=>47-n)));assert(!ok('M4',Array.from({length:10},(_,i)=>i)));assert(!ok('M4',F.M4.slice(1)));assert(!ok('M4',[...F.M4.slice(0,9),47]));
assert(ok('L4',F.L4.slice().reverse()));assert(!ok('L4',[0,1,2,3]));assert(ok('A4',[0,'>=0','add']));assert(!ok('A4',[1,'>0','add']));
let weights=0;for(const x of [-4,-3,-2,-1,1,2,3,4])for(const y of [-4,-3,-2,-1,1,2,3,4])for(const z of [-4,-3,-2,-1,1,2,3,4])for(const w of [-4,-3,-2,-1,1,2,3,4]){const a=[x,y,z,w],yes=new Set(a).size===4&&2*x+3*y+5*z+7*w===0;assert.equal(ok('M5',a),yes);weights+=yes;}assert(weights>1);
let trees=0;for(const r of ['red','circle','small'])for(const x of ['red','circle','small'])for(const y of ['red','circle','small'])for(let n=0;n<256;n++){const leaves=Array.from({length:4},(_,i)=>'ABCD'[(n>>(2*i))&3]),a=[r,x,y,...leaves];if(ok('L5',a))trees++;}assert.equal(trees,12);
let machines=0;for(let n=0;n<729;n++){let code=n,a=[];for(let i=0;i<6;i++){a.push('ABC'[code%3]);code=Math.floor(code/3);}const expected=Array.from({length:511},(_,i)=>(i+1).toString(2).slice(1)).every(s=>(I.machine(a,s).at(-1)==='A')===(s.split('1').length%3===1));assert.equal(ok('A5',a),expected);machines+=expected;}assert.equal(machines,2);assert(ok('A5',['A','C','B','A','C','B']));
console.log(`PASS: 15 interactive validators; SSE optimum ${min}, ${accepted} accepted fits; ${weights} balances, ${trees} trees, ${machines} equivalent automata; alternatives, incomplete and untouched states.`);
