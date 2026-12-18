// Execute only fixed, reviewed Python snippets to cross-check the JS semantic models.
const assert=require('node:assert/strict'),{execFileSync}=require('node:child_process');
const {banks,interactive:I}=require('../tasks.js');
const py=code=>JSON.parse(execFileSync('python3',['-c',code],{encoding:'utf8'}));
const classic=banks.classic.filter(t=>t.id.startsWith('P'));
assert.equal(py('import json\nprint(json.dumps([-13//5,-13%5]))').join(','),classic[0].answer);
assert.equal(py('import json\ns="abcdefg"\nprint(json.dumps(s[1:6:2]))'),classic[1].answer);
assert.deepEqual(py('import json\nn=5\nprint(json.dumps([(i,j) for i in range(n) for j in range(i+1,n)]))'),Array.from({length:5},(_,i)=>Array.from({length:4-i},(_,j)=>[i,i+j+1])).flat());
assert.deepEqual(py('import json\na=[1,2]\nb=a\nb.append(3)\nprint(json.dumps(a))'),[1,2,3]);
assert.equal(py('import json\n'+classic[4].code.replace('print(count(5))','print(json.dumps(count(5)))')),classic[4].answer);
assert.deepEqual(py('import json\n'+banks.interactive.find(t=>t.id==='P1').code+'\nprint(json.dumps(painted))').map(([r,c])=>r*4+c),banks.interactive.find(t=>t.id==='P1').answer);
const conds=['x != out[-1]','not out or x != out[-1]','out and x != out[-1]'];
for(let c=0;c<3;c++)for(let place=0;place<2;place++)for(const xs of [[],[1,1,2],[-2,-2,0,1,1,3]]){
const code=`import json\nxs=${JSON.stringify(xs)}\nout=[]\ntry:\n    for x in xs:\n        if ${conds[c]}:\n            ${place===0?'out.append(x)':'pass'}\n        ${place===1?'out.append(x)':'pass'}\n    result=out\nexcept IndexError:\n    result="IndexError"\nprint(json.dumps(result))`;
const result=I.simulate('P2',[c,place],xs);assert.deepEqual(typeof result==='string'?result:result.out,py(code));}
for(const statements of [['b = a.copy()','b.append(3)'],['a = a.copy()','b.append(3)'],['b.append(3)'],['a.append(3)','b = a.copy()']])assert.deepEqual(I.simulate('P3',statements),py('import json\na=[1,2]\nb=a\n'+statements.join('\n')+'\nprint(json.dumps({"a":a,"b":b,"shared":a is b}))'));
for(let e=0;e<3;e++)for(let r=0;r<3;r++)for(let c=0;c<2;c++)for(const n of [0,5,6])assert.deepEqual(I.simulate('P4',[e,r,c],n),py(`import json\nn=${n}\nprint(json.dumps([${['x','x*x','x*2'][e]} for x in ${['range(n)','range(1,n)','range(1,n+1)'][r]} if ${['x%2==1','x%2==0'][c]}]))`));
for(let u=0;u<3;u++)for(let pos=0;pos<2;pos++)for(const xs of [[],['a','b','a']]){
const code=`import json\ndef f(xs):\n    counts={}\n    for x in xs:\n        ${['counts[x] += 1','counts[x] = 1','counts[x] = counts.get(x,0)+1'][u]}\n        ${pos===0?'return counts':'pass'}\n    ${pos===1?'return counts':'pass'}\ntry:\n    result=f(${JSON.stringify(xs)})\nexcept KeyError:\n    result="KeyError"\nprint(json.dumps(result))`;
assert.deepEqual(I.simulate('P5',[u,pos],xs),py(code));}
console.log('PASS: Python interpreter cross-checks for all 10 Python tasks, repair alternatives, exceptions, aliasing and empty inputs.');
