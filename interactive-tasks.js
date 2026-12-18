/* Independent construction bank. Simulation uses bounded, explicit operations,
   never eval or execution of participant-supplied code. */
(function(root){
const sections=['Mathematics','Logic & Patterns','Programming without Syntax','Python Programming'];
const rows=[
['M1','Balanced arrangement','sequence','Place 1–6 once each in the two-row board, filling left to right. The top row must total 9, and every bottom number must exceed the number above it. Choose numbers to place them; Undo removes the last.',[1,3,5,2,4,6],'Top 1,3,5 and bottom 2,4,6 works: the top sums to 9 and each column increases. Other valid arrangements are accepted.'],
['M2','Lattice triangle','points','Choose three grid points to make a right-angled triangle of area 5 square units. Choose a point again to remove it. Each grid step is one unit.',[1,9,15],'Use (0,1), (1,4), (3,0). The vectors (1,3) and (3,−1) have dot product 0 and determinant −10, so the area is 5.'],
['M3','Curve construction','config','Adjust a, b and c in y = ax² + bx + c so the curve passes through (−1,4), (1,0) and (2,1). The plot shows your curve and the target points.',[1,-2,1],'The first two equations give b=−2 and a+c=2. The third gives 4a+c=5, hence a=1 and c=1.'],
['M4','Fraction construction','subset','Choose exactly three different fractions with sum 1. Choose a fraction again to remove it.',[0,1,3],'For example, 1/2 + 1/3 + 1/6 = 1. Also 1/2 + 1/8 + 3/8 = 1; both constructions are accepted.'],
['M5','Degree tree','edges','Choose edges to build a connected network on A–E with no cycles. The required numbers of edges touching A,B,C,D,E are 3,2,1,1,1. Choose an edge again to remove it.',[0,1,2,6],'Use AB, AC, AD and BE. This is connected, has four edges on five vertices, and has degrees 3,2,1,1,1. Other trees with those degrees work too.'],
['L1','Constrained order','sequence','Place A–E once each. A is before C; D is immediately before B; E is between A and C, but need not be next to either. C is not last. Choose letters to append them.',['A','E','C','D','B'],'AECDB works: A precedes E precedes C, DB is consecutive, and C is not last. Any order meeting the constraints is accepted.'],
['L2','Switch network','sequence','Four lamps start OFF. Buttons A, B and C toggle pairs 1–2, 2–3 and 3–4. Make lamps 1 and 3 ON and the others OFF using at most three presses. The display shows the current state.',['A','B'],'Press A then B (or B then A). Lamp 2 is toggled twice, leaving lamps 1 and 3 ON.'],
['L3','Unknown machine','sequence','A machine starts in state 0. Experiment with buttons A and B to discover its transitions. Reset returns to 0. Build a sequence of exactly five presses that visits all four states (0–3) and ends at 3.',['A','A','A','B','A'],'A adds 1 modulo 4; B doubles modulo 4. AAABA visits 0,1,2,3,2,3. Other successful sequences are accepted.'],
['L4','Latin square','config','Fill the blank cells with 1–4 so each row and each column contains every number once. Choose values in the grid; no box rule applies.',[2,3,3,2,1,3,4,2],'One completed square is 1234 / 3412 / 2143 / 4321. Every row and column has four distinct digits. Alternative completions are accepted.'],
['L5','Logic circuit','circuit','Build XOR: output 1 exactly when A and B differ. Set four gates and their inputs, then choose the output wire. NOT uses only its first input. You may test input pairs; tests show your circuit output, without judging it.',['OR','A','B','AND','A','B','NOT','G2','A','AND','G1','G3','G4'],'Use G1=OR(A,B), G2=AND(A,B), G3=NOT(G2), G4=AND(G1,G3); output G4. The four input pairs give 0,1,1,0.'],
['C1','Robot program','sequence','Build a program with F (forward one square), L and R (turn 90°). Start at (0,0), facing east. Reach (3,3) in at most nine commands without entering blocked squares or leaving the board. Run shows the route.',['F','F','F','L','F','F','F'],'FFF L FFF follows the bottom then right edge and reaches (3,3) in seven commands.'],
['C2','Sorting network','sequence','Add at most three compare-and-swap steps on wires 1–3. Each step puts the smaller value on the lower-numbered wire. Your network must sort every permutation of three distinct values. Run shows it on the chosen input.',['1↔2','2↔3','1↔2'],'Compare 1–2, 2–3, then 1–2. The largest reaches wire 3, and the final comparison sorts the remaining pair. The mirrored network also works.'],
['C3','Black-box pipeline','sequence','Probe the hidden number machine with integers from −5 to 5. Build a pipeline of at most four blocks that reproduces it for every integer in that range. Run shows your pipeline on the probe input.',['×2','+1','square'],'The rule is (2x+1)². Double, add one, then square. Validation checks all eleven allowed inputs.'],
['C4','List pipeline','sequence','Build a pipeline of at most four blocks that returns the three largest DISTINCT even values, largest first, from any list of integers (or all of them if fewer than three). Run shows a sample execution.',['evens','unique','descending','first 3'],'Filter evens, remove duplicates, sort descending, then take the first three. Some reorderings also work; first 3 must come after removing unwanted values and sorting.'],
['C5','Binary state machine','config','Build a machine that reads binary digits left to right. States 0,1,2 represent the remainder modulo 3 of the value read so far. Set each transition. Start at 0; finish at 0 exactly for multiples of 3. Run traces the chosen binary string.',[0,1,2,0,1,2],'Appending bit b changes remainder r to (2r+b) mod 3. The rows for r=0,1,2 are (0,1), (2,0), (1,2).'],
['P1','Paint order','sequence','Read the Python code, then choose grid cells in the exact order they are appended to painted. Coordinates are (row, column); choose each needed cell once.',[0,4,5,8,9,10],'The loops append (0,0), (1,0), (1,1), (2,0), (2,1), (2,2), in row-major order.'],
['P2','Repair unique','config','Repair this Python function for sorted integer lists, including an empty list. Choose the condition and where append belongs. Run traces your version on a chosen input.',[1,0],'Use if not out or x != out[-1], with append inside the if. Short-circuit or protects out[-1] when out is empty.'],
['P3','Separate the lists','sequence','The Python workspace starts with a = [1, 2] and b = a. Choose at most three Python statements so that a ends as [1, 2] and b as [1, 2, 3]. Run shows the lists and whether they share an object.',['b = a.copy()','b.append(3)'],'Copy before appending to b. Appending while aliased changes a too. Another valid solution is a = a.copy() followed by b.append(3).'],
['P4','Comprehension repair','config','Complete this Python list comprehension so it returns the squares of all positive odd integers strictly below n, in increasing order, for every integer n ≥ 0. Run shows your version on a chosen n.',[1,1,0],'Use x*x, range(1,n), and x % 2 == 1. The exclusive stop handles both odd and even n.'],
['P5','Frequency debugger','config','Repair the Python function so it counts every item in any list of strings, including an empty list. Choose the update and the return indentation. Run shows the dictionary built by your version.',[2,1],'Use counts[x] = counts.get(x, 0) + 1, and return after the loop. This initializes unseen keys, increments repeats and returns {} for an empty list.']
];
const tasks=rows.map((r,i)=>({id:r[0],title:r[1],format:r[2],prompt:r[3],answer:r[4],solution:r[5],section:sections[Math.floor(i/5)],difficulty:['Accessible','Intermediate','Intermediate','Challenging','Challenging'][i%5]}));
const byId=id=>tasks.find(t=>t.id===id);
byId('M1').tokens=[1,2,3,4,5,6];byId('L1').tokens=['A','B','C','D','E'];byId('L2').tokens=['A','B','C'];byId('L3').tokens=['A','B'];
byId('C1').tokens=['F','L','R'];byId('C2').tokens=['1↔2','1↔3','2↔3'];byId('C3').tokens=['+1','−3','×2','square'];byId('C4').tokens=['evens','unique','ascending','descending','first 3'];byId('P3').tokens=['b = a.copy()','a = a.copy()','b.append(3)','a.append(3)','b = a'];
byId('P1').tokens=Array.from({length:12},(_,i)=>i);
byId('P1').code='painted = []\nfor r in range(3):\n    for c in range(r + 1):\n        painted.append((r, c))';
byId('P2').code='def unique(xs):\n    out = []\n    for x in xs:\n        if CONDITION:\n            # append here (inside if)\n        # or append here (inside for)\n    return out';
byId('P4').code='[EXPRESSION for x in RANGE if CONDITION]';
byId('P5').code='def frequencies(xs):\n    counts = {}\n    for x in xs:\n        UPDATE\n        # return here (inside for)\n    # or return here (after for)';
const fractions=[1/2,1/3,1/4,1/6,1/8,3/8];
const edges=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)edges.push([i,j]);
const clues=[1,0,0,4,0,4,1,0,2,0,4,0,0,3,0,1];
const blanks=clues.flatMap((x,i)=>x?[]:[i]);
const permutations=a=>a.length?a.flatMap((x,i)=>permutations(a.filter((_,j)=>i!==j)).map(p=>[x,...p])):[[]];
function circuit(a,x,y){const values={A:x,B:y};for(let g=0;g<4;g++){const [op,u,v]=a.slice(g*3,g*3+3);if(!['AND','OR','NOT'].includes(op)||!(u in values)||(op!=='NOT'&&!(v in values)))return null;values['G'+(g+1)]=op==='NOT'?1-values[u]:op==='AND'?values[u]&values[v]:values[u]|values[v];}return values[a[12]]??null;}
function simulate(id,a,input){
if(!Array.isArray(a))a=[];
if(id==='L2'){const lamps=[0,0,0,0];for(const s of a){const i=['A','B','C'].indexOf(s);if(i<0)return null;lamps[i]^=1;lamps[i+1]^=1;}return lamps;}
if(id==='L3'){let s=0;const trace=[s];for(const x of a){if(!['A','B'].includes(x))return null;s=x==='A'?(s+1)%4:s*2%4;trace.push(s);}return trace;}
if(id==='C1'){let x=0,y=0,d=0,trace=['(0,0)'];for(const c of a){if(c==='L')d=(d+1)%4;else if(c==='R')d=(d+3)%4;else if(c==='F'){x+=[1,0,-1,0][d];y+=[0,1,0,-1][d];}else return null;trace.push(`(${x},${y})`);if(x<0||y<0||x>3||y>3||['1,1','2,2'].includes(`${x},${y}`))return {x,y,trace,blocked:true};}return {x,y,trace,blocked:false};}
if(id==='C2'){const xs=[...input],trace=[xs.slice()];for(const s of a){const pair={'1↔2':[0,1],'1↔3':[0,2],'2↔3':[1,2]}[s];if(!pair)return null;const [i,j]=pair;if(xs[i]>xs[j])[xs[i],xs[j]]=[xs[j],xs[i]];trace.push(xs.slice());}return trace;}
if(id==='C3'){let x=input;for(const s of a){if(s==='+1')x++;else if(s==='−3')x-=3;else if(s==='×2')x*=2;else if(s==='square')x*=x;else return null;}return x;}
if(id==='C4'){let xs=[...input];for(const s of a){if(s==='evens')xs=xs.filter(x=>x%2===0);else if(s==='unique')xs=[...new Set(xs)];else if(s==='ascending')xs.sort((a,b)=>a-b);else if(s==='descending')xs.sort((a,b)=>b-a);else if(s==='first 3')xs=xs.slice(0,3);else return null;}return xs;}
if(id==='C5'){let s=0,trace=[s];for(const c of input){s=a[s*2+Number(c)];if(![0,1,2].includes(s))return null;trace.push(s);}return trace;}
if(id==='P2'){let out=[],trace=[];for(const x of input){let cond;if(a[0]===0){if(!out.length)return 'IndexError';cond=x!==out.at(-1);}else if(a[0]===1)cond=!out.length||x!==out.at(-1);else if(a[0]===2)cond=out.length>0&&x!==out.at(-1);else return null;if(a[1]===1||cond)out.push(x);trace.push(out.slice());}return {out,trace};}
if(id==='P3'){let x=[1,2],y=x;for(const s of a){if(s==='b = a.copy()')y=[...x];else if(s==='a = a.copy()')x=[...x];else if(s==='b.append(3)')y.push(3);else if(s==='a.append(3)')x.push(3);else if(s==='b = a')y=x;else return null;}return {a:x,b:y,shared:x===y};}
if(id==='P4'){const out=[];for(let x=a[1]===0?0:1;x<input+(a[1]===2?1:0);x++)if(a[2]===0?x%2===1:x%2===0)out.push(a[0]===0?x:a[0]===1?x*x:x*2);return out;}
if(id==='P5'){const counts={};for(const x of input){if(a[0]===0){if(!(x in counts))return 'KeyError';counts[x]++;}else if(a[0]===1)counts[x]=1;else if(a[0]===2)counts[x]=(counts[x]||0)+1;else return null;if(a[1]===0)return counts;}return a[1]===0?null:counts;}
return null;
}
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function validate(t,a){try{
if(!Array.isArray(a))return false;
a=Array.from(a); // Densify partially completed controls so missing values are rejected.
const id=t.id;
if(id==='M1')return a.length===6&&new Set(a).size===6&&a.every(x=>Number.isInteger(x)&&x>=1&&x<=6)&&a.slice(0,3).reduce((s,x)=>s+x,0)===9&&a.slice(0,3).every((x,i)=>x<a[i+3]);
if(id==='M2'){if(a.length!==3||new Set(a).size!==3||!a.every(x=>Number.isInteger(x)&&x>=0&&x<25))return false;const p=a.map(i=>[Math.floor(i/5),i%5]);const u=[p[1][0]-p[0][0],p[1][1]-p[0][1]],v=[p[2][0]-p[0][0],p[2][1]-p[0][1]];return Math.abs(u[0]*v[1]-u[1]*v[0])===10&&p.some((o,i)=>{const [q,r]=p.filter((_,j)=>j!==i);return (q[0]-o[0])*(r[0]-o[0])+(q[1]-o[1])*(r[1]-o[1])===0;});}
if(id==='M3')return a.length===3&&a.every(Number.isFinite)&&[[-1,4],[1,0],[2,1]].every(([x,y])=>Math.abs(a[0]*x*x+a[1]*x+a[2]-y)<1e-8);
if(id==='M4')return a.length===3&&new Set(a).size===3&&a.every(x=>Number.isInteger(x)&&x>=0&&x<6)&&Math.abs(a.reduce((s,i)=>s+fractions[i],0)-1)<1e-8;
if(id==='M5'){if(a.length!==4||new Set(a).size!==4||!a.every(i=>Number.isInteger(i)&&i>=0&&i<10))return false;const deg=[0,0,0,0,0],seen=new Set([0]);a.forEach(i=>edges[i].forEach(v=>deg[v]++));for(let k=0;k<5;k++)for(const i of a){const [u,v]=edges[i];if(seen.has(u)||seen.has(v)){seen.add(u);seen.add(v);}}return seen.size===5&&eq(deg,[3,2,1,1,1]);}
if(id==='L1'){const s=a.join('');return a.length===5&&new Set(a).size===5&&a.every(x=>'ABCDE'.includes(x)&&x.length===1)&&s.indexOf('A')<s.indexOf('E')&&s.indexOf('E')<s.indexOf('C')&&s.includes('DB')&&!s.endsWith('C');}
if(id==='L2')return a.length>0&&a.length<=3&&eq(simulate(id,a),[1,0,1,0]);
if(id==='L3'){const trace=simulate(id,a);return a.length===5&&trace?.at(-1)===3&&new Set(trace).size===4;}
if(id==='L4'){if(a.length!==blanks.length||!a.every(x=>[1,2,3,4].includes(x)))return false;const cells=clues.slice();blanks.forEach((v,i)=>cells[v]=a[i]);return [0,1,2,3].every(i=>new Set(cells.slice(i*4,i*4+4)).size===4&&new Set([0,1,2,3].map(j=>cells[j*4+i])).size===4);}
if(id==='L5')return a.length===13&&[[0,0],[0,1],[1,0],[1,1]].every(([x,y])=>circuit(a,x,y)===(x^y));
if(id==='C1'){const r=simulate(id,a);return a.length<=9&&r&&!r.blocked&&r.x===3&&r.y===3;}
if(id==='C2')return a.length<=3&&permutations([1,2,3]).every(p=>eq(simulate(id,a,p)?.at(-1),[1,2,3]));
if(id==='C3')return a.length<=4&&Array.from({length:11},(_,i)=>i-5).every(x=>simulate(id,a,x)===(2*x+1)**2);
if(id==='C4'){if(a.length!==4||new Set(a).size!==4||!['evens','unique','descending','first 3'].every(x=>a.includes(x))||a.at(-1)!=='first 3')return false;const cases=[[],[1,3],[2,2,4,6,8],[9,8,7,6,4,2],[-8,-2,0,4,4,10],[2,2,2,8,6,4]];return cases.every(xs=>eq(simulate(id,a,xs),[...new Set(xs.filter(x=>x%2===0))].sort((a,b)=>b-a).slice(0,3)));}
if(id==='C5')return a.length===6&&a.every(x=>[0,1,2].includes(x))&&Array.from({length:128},(_,n)=>n.toString(2)).every(s=>simulate(id,a,s)?.at(-1)===parseInt(s,2)%3);
if(id==='P1')return eq(a,[0,4,5,8,9,10]);
if(id==='P2')return a.length===2&&[0,1,2].includes(a[0])&&[0,1].includes(a[1])&&[[],[0],[1,1],[-2,-2,0,1,1,3]].every(xs=>eq(simulate(id,a,xs)?.out,[...new Set(xs)]));
if(id==='P3'){const r=simulate(id,a);return a.length<=3&&r&&eq(r.a,[1,2])&&eq(r.b,[1,2,3]);}
if(id==='P4')return a.length===3&&[0,1,2].includes(a[0])&&[0,1,2].includes(a[1])&&[0,1].includes(a[2])&&Array.from({length:21},(_,n)=>n).every(n=>eq(simulate(id,a,n),Array.from({length:n},(_,i)=>i).filter(x=>x>0&&x%2).map(x=>x*x)));
if(id==='P5')return a.length===2&&[0,1,2].includes(a[0])&&[0,1].includes(a[1])&&[[],['a'],['a','b','a'],['b','b','a','c']].every(xs=>{const out={};xs.forEach(x=>out[x]=(out[x]||0)+1);return eq(simulate(id,a,xs),out);});
return false;
}catch{return false;}}
const api={tasks,sections,validate,simulate,circuit,edges,clues,blanks,permutations};if(typeof module!=='undefined')module.exports=api;else root.InteractiveAssessment=api;
})(globalThis);
