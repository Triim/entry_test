/* Shared accessible controls for the independent construction tasks. */
function configFields(t){
const nums=[-3,-2,-1,0,1,2,3];
const fields={M3:['a','b','c'].map(x=>[x,nums]),C5:[0,1,2].flatMap(s=>[0,1].map(b=>[`State ${s}, read ${b}`,[0,1,2]])),
P2:[['Condition',['x != out[-1]','not out or x != out[-1]','out and x != out[-1]']],['Append position',['Inside if','Inside for, after if']]],
P4:[['Expression',['x','x*x','x*2']],['Range',['range(n)','range(1, n)','range(1, n + 1)']],['Condition',['x % 2 == 1','x % 2 == 0']]],
P5:[['Update',['counts[x] += 1','counts[x] = 1','counts[x] = counts.get(x, 0) + 1']],['Return position',['Inside for','After for']]]};
return fields[t.id];
}
function choiceField(label,values,value,index,raw=false){return `<label class="field">${esc(label)}<select data-config="${index}"><option value="">Choose…</option>${values.map((v,i)=>`<option value="${esc(raw?v:i)}" ${value===(raw?v:i)?'selected':''}>${esc(v)}</option>`).join('')}</select></label>`;}
function interactiveControls(t,a){
a=Array.isArray(a)?a:[];const I=Assessment.interactive;
const chip=(label,value,selected=false)=>`<button class="token" data-action="${esc(value)}" aria-pressed="${selected}">${esc(label)}</button>`;
let html='';
if(t.id==='M2')html=`<div class="point-grid" role="group" aria-label="Grid points">${Array.from({length:25},(_,j)=>{const x=j%5,y=4-Math.floor(j/5),i=x*5+y;return chip(`(${x},${y})`,i,a.includes(i));}).join('')}</div>`;
else if(t.id==='M4')html=`<div class="control-row">${['1/2','1/3','1/4','1/6','1/8','3/8'].map((v,i)=>chip(v,i,a.includes(i))).join('')}</div><output>Current sum: ${a.reduce((s,i)=>s+[1/2,1/3,1/4,1/6,1/8,3/8][i],0).toFixed(3)}</output>`;
else if(t.id==='M5'){
const points=[[170,30],[300,120],[250,270],[90,270],[40,120]];
html=`<svg viewBox="0 0 340 310" class="graph" role="img" aria-label="Your network on vertices A to E">${a.map(i=>{const [u,v]=I.edges[i];return `<line x1="${points[u][0]}" y1="${points[u][1]}" x2="${points[v][0]}" y2="${points[v][1]}"/>`;}).join('')}${points.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="22"/><text x="${x}" y="${y+6}" text-anchor="middle">${'ABCDE'[i]}</text>`).join('')}</svg><div class="control-row">${I.edges.map(([u,v],i)=>chip('ABCDE'[u]+'—'+'ABCDE'[v],i,a.includes(i))).join('')}</div>`;
}else if(t.id==='L4'){
html=`<div class="latin-grid">${I.clues.map((v,i)=>v?`<span class="given">${v}</span>`:choiceField(`Row ${Math.floor(i/4)+1}, column ${i%4+1}`,[1,2,3,4],a[I.blanks.indexOf(i)],I.blanks.indexOf(i),true)).join('')}</div>`;
}else if(t.format==='circuit'){
html=Array.from({length:4},(_,g)=>{const sources=['A','B',...Array.from({length:g},(_,i)=>'G'+(i+1))];return `<div class="gate-row"><span>G${g+1}</span>${choiceField('Gate',['AND','OR','NOT'],a[g*3],g*3,true)}${choiceField('First input',sources,a[g*3+1],g*3+1,true)}${choiceField('Second input (unused for NOT)',sources,a[g*3+2],g*3+2,true)}</div>`;}).join('')+choiceField('Output wire',['A','B','G1','G2','G3','G4'],a[12],12,true);
}else if(t.format==='config'){
html=`<div class="config-fields">${configFields(t).map(([label,values],i)=>choiceField(label,values,a[i],i,['M3','C5'].includes(t.id))).join('')}</div>`;
if(t.id==='M3')html=curvePlot(a)+html;
}else if(t.tokens){
if(t.id==='P1')html=`<div class="paint-grid">${t.tokens.map(i=>chip(`(${Math.floor(i/4)},${i%4})`,i,a.includes(i))).join('')}</div>`;
else html=(t.id==='C1'?`<div class="robot-grid" aria-label="Robot board">${Array.from({length:16},(_,i)=>{const x=i%4,y=3-Math.floor(i/4);return `<span>${x===y&&(x===1||x===2)?'Blocked':`(${x},${y})`}</span>`;}).join('')}</div>`:'')+`<div class="control-row">${t.tokens.map(v=>chip(v,v,['M1','L1'].includes(t.id)&&a.includes(v))).join('')}</div>`;
if(t.id==='M1')html+=`<div class="arrangement">${Array.from({length:6},(_,i)=>`<span>${esc(a[i]??'—')}</span>`).join('')}</div>`;
else html+=`<output class="answer-display">${esc(a.map(v=>t.id==='P1'?`(${Math.floor(v/4)},${v%4})`:v).join(' → ')||'No steps yet')}</output>`;
if(['L2','L3'].includes(t.id))html+=`<output>${esc(t.id==='L2'?I.simulate(t.id,a).map((v,i)=>`${i+1}: ${v?'ON':'OFF'}`).join(' · '):'States: '+I.simulate(t.id,a).join(' → '))}</output>`;
}
if(['L5','C1','C2','C3','C4','C5','P2','P3','P4','P5'].includes(t.id)){
const samples={L5:['0,0','0,1','1,0','1,1'],C1:['Route'],C2:['3,1,2','2,3,1','1,2,3','3,2,1'],C3:Array.from({length:11},(_,i)=>String(i-5)),C4:['9,8,7,6,4,2','2,2,2,8,6,4','-8,-2,0,4,4,10','empty'],C5:['101','1001','111','0','11010'],P2:['empty','1,1,2','-2,-2,0,1,1,3'],P3:['Lists'],P4:['0','1','5','6','11'],P5:['empty','a,b,a','b,b,a,c']};
html+=`<div class="control-row"><label>Test input <select id="sample">${samples[t.id].map(x=>`<option>${x}</option>`).join('')}</select></label>${button('Run','id="run"')}${t.id==='C3'?button('Probe hidden machine','id="probe"'):''}</div><output id="simulation" role="status">${esc(current().experiments?.[t.id]||'')}</output>`;
}
return html;
}
function curvePlot(a){
const [aa,b,c]=[0,1,2].map(i=>a[i]).map(x=>typeof x==='number'?x:0),sx=x=>160+x*40,sy=y=>220-y*20;
const path=Array.from({length:81},(_,i)=>{const x=-3+i/10;return `${i?'L':'M'}${sx(x)},${sy(aa*x*x+b*x+c)}`;}).join(' ');
return `<svg class="curve" viewBox="0 0 360 320" role="img" aria-label="Curve plot: horizontal x axis, vertical y axis; target points at minus 1 comma 4, 1 comma 0, and 2 comma 1"><line x1="20" y1="220" x2="340" y2="220"/><line x1="160" y1="20" x2="160" y2="300"/><text x="335" y="245">x</text><text x="175" y="30">y</text><path d="${path}"/>${[[-1,4],[1,0],[2,1]].map(([x,y])=>`<circle cx="${sx(x)}" cy="${sy(y)}" r="7"/>`).join('')}</svg>`;
}
function interact(t,a,value){
a=Array.isArray(a)?a:[];
if(['points','subset','edges'].includes(t.format)){value=Number(value);return a.includes(value)?a.filter(x=>x!==value):[...a,value];}
if(['M1','P1'].includes(t.id))value=Number(value);
if(['M1','L1','P1'].includes(t.id)&&a.includes(value))return a;
const limit={M1:6,L1:5,L2:3,L3:5,C1:9,C2:3,C3:4,C4:4,P1:12,P3:3}[t.id]||20;
return a.length<limit?[...a,value]:a;
}
function bindInteractive(t){
document.querySelectorAll('[data-action]').forEach(el=>el.onclick=()=>{setAnswer(interact(t,current().answers[t.id],el.dataset.action));render();});
document.querySelectorAll('[data-config]').forEach(el=>el.onchange=()=>{const a=[...(current().answers[t.id]||[])];a[+el.dataset.config]=el.value===''?null:(t.format==='circuit'?el.value:Number(el.value));setAnswer(a);render();});
const run=document.getElementById('run');
const experiment=text=>{current().experiments??={};current().experiments[t.id]=text;save();document.getElementById('simulation').textContent=text;};
if(run)run.onclick=()=>{if(t.format==='config'){const a=current().answers[t.id]||[];if(a.length!==configFields(t).length||!Array.from(a).every(Number.isInteger)){experiment('Complete the controls before running.');return;}}const raw=document.getElementById('sample').value,a=current().answers[t.id]||[];let input;
if(['C2','C4','P2'].includes(t.id))input=raw==='empty'?[]:raw.split(',').map(Number);
else if(t.id==='P5')input=raw==='empty'?[]:raw.split(',');
else if(['C3','P4'].includes(t.id))input=Number(raw);else input=raw;
const result=t.id==='L5'?Assessment.interactive.circuit(a,...raw.split(',').map(Number)):Assessment.interactive.simulate(t.id,a,input);
experiment(formatRun(t.id,result));};
const probe=document.getElementById('probe');if(probe)probe.onclick=()=>{const x=Number(document.getElementById('sample').value);experiment((current().experiments?.[t.id]||'')+`\nf(${x}) = ${(2*x+1)**2}`);};
}

function formatRun(id,r){
if(r===null)return 'Complete the controls before running.';
if(id==='C1')return 'Route: '+r.trace.join(' → ')+(r.blocked?' · Stopped at a blocked square or board edge.':'');
if(id==='C2')return r.map(xs=>'['+xs.join(', ')+']').join(' → ');
if(id==='C5')return 'States: '+r.join(' → ');
if(id==='P2'&&typeof r!=='string')return 'out: ['+r.out.join(', ')+']\nTrace: '+r.trace.map(xs=>'['+xs.join(', ')+']').join(' → ');
if(id==='P3')return `a = [${r.a.join(', ')}]\nb = [${r.b.join(', ')}]\n${r.shared?'a and b share the same list.':'a and b are separate lists.'}`;
return typeof r==='string'?r:JSON.stringify(r);
}
function interactiveAnswer(t,a){
if(!Array.isArray(a))return String(a??'—');
if(t.id==='M2')return a.map(i=>`(${Math.floor(i/5)},${i%5})`).join(', ');
if(t.id==='P1')return a.map(i=>`(${Math.floor(i/4)},${i%4})`).join(' → ');
if(t.id==='M4')return a.map(i=>['1/2','1/3','1/4','1/6','1/8','3/8'][i]).join(' + ');
if(t.id==='M5')return a.map(i=>Assessment.interactive.edges[i].map(v=>'ABCDE'[v]).join('—')).join(', ');
if(t.id==='L4')return a.map((v,i)=>{const cell=Assessment.interactive.blanks[i];return `(${Math.floor(cell/4)+1},${cell%4+1}) = ${v??'—'}`;}).join('; ');
if(t.format==='config')return configFields(t).map(([label,options],i)=>`${label}: ${a[i]==null?'—':['M3','C5'].includes(t.id)?a[i]:options[a[i]]}`).join('; ');
if(t.format==='circuit')return Array.from({length:4},(_,g)=>`G${g+1} = ${a[g*3]??'—'}(${a[g*3+1]??'—'}${a[g*3]==='NOT'?'':', '+(a[g*3+2]??'—')})`).join('; ')+`; output ${a[12]??'—'}`;
return a.join(' → ');
}
