/* Shared shell and keyboard-operable adaptations of the original token,
   coefficient, path and operation-sequence mechanics. */
const {tasks,sections,validate}=Assessment;
const fresh=()=>({current:0,answers:{},history:{},results:false});
let mode=typeof location!=='undefined'&&new URLSearchParams(location.search).get('mode')==='interactive'?'interactive':'classic', stores={classic:fresh(),interactive:fresh()};
try {const saved=JSON.parse(localStorage.getItem('ioai-prototype-v1'));if(saved?.classic&&saved?.interactive)stores=saved;}catch{}
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const current=()=>stores[mode];
function save(){try{localStorage.setItem('ioai-prototype-v1',JSON.stringify(stores));}catch{}}
function setAnswer(value){const s=current(),id=tasks[s.current].id;(s.history[id]??=[]).push(s.answers[id]);s.answers[id]=value;s.results=false;save();updateProgress();}
const answered=a=>Array.isArray(a)?a.length>0:a!=null&&a!=='';
function updateProgress(){document.querySelectorAll('[data-go]').forEach(b=>{const i=+b.dataset.go;if(!b.classList?.contains('question-btn'))return;const done=answered(current().answers[tasks[i].id]);b.classList.toggle('completed',done);b.setAttribute('aria-label',`Question ${i+1}, ${done?'answered':'unanswered'}`);});}
function go(i){current().current=i;current().results=false;save();render();document.querySelector('h1').focus();}
function switchMode(m){mode=m;render();}
function button(text,action,cls='btn btn-secondary'){return `<button class="${cls}" ${action}>${text}</button>`;}
function controls(t,a){
if(mode==='interactive'){
if(t.format==='multi')return `<div class="control-row">${t.options.map(o=>`<button class="token" data-pick="${o}" aria-pressed="${Array.isArray(a)&&a.includes(o)}">${o}</button>`).join('')}</div>`;

if(['L3','C3','C4'].includes(t.id)){
const tokens=t.id==='L3'?['A','B','C','D']:t.id==='C3'?['A','B','C','D']:['A','D'];
return `<div class="control-row">${tokens.map(x=>button(x,`data-token="${x}"`,'token')).join('')}</div><output class="answer-display">${esc(a||'No steps yet')}</output>`;
}
if(t.id==='M3') {const parts=String(a||',').split(',');return `${['a','b'].map((x,i)=>`<label class="field">Coefficient ${x}<input type="number" data-coeff="${i}" value="${esc(parts[i])}"></label>`).join('')}`;}
if(t.id==='L5')return `<div id="lamps" class="control-row">${[0,1,2,3,4].map(i=>`<button class="token" data-lamp="${i}" aria-pressed="false">${i+1}: ${current().lamps?.[i]?'ON':'OFF'}</button>`).join('')}</div>${button('Toggle selected pair','id="toggle"')}<p id="lamp-status" role="status"></p><label class="field">Can all five become ON?<select id="answer"><option value="">Choose…</option><option ${a==='yes'?'selected':''}>yes</option><option ${a==='no'?'selected':''}>no</option></select></label>`;
}
if(t.options)return `<fieldset aria-label="${t.format==='multi'?'Select all that apply':'Choose one answer'}">${t.options.map(o=>`<label class="option"><input type="${t.format==='multi'?'checkbox':'radio'}" name="choice" value="${esc(o)}" ${(Array.isArray(a)?a.includes(o):a===o)?'checked':''}> ${esc(o)}</label>`).join('')}</fieldset>`;
return `<div class="field"><input aria-label="Answer" id="answer" type="${t.format==='number'?'number':'text'}" ${t.format==='number'?'step="any"':''} value="${esc(a)}" autocomplete="off"></div>`;
}
function questionPrompt(t){
if(mode!=='interactive')return t.prompt;
if(t.id==='M3')return t.prompt.replace('Enter a, b separated by a comma.','Set the coefficients a and b below.');
if(['L3','C3','C4'].includes(t.id))return t.prompt.replace(/Enter the (four letters|vertex letters|four operation letters)[^.]*\./,'')+' Choose letters below to build your answer. Use Undo or Reset to revise.';
if(t.id==='L5')return t.prompt.replace('Enter yes or no.','Select two lamps and choose Toggle selected pair to explore, then choose yes or no.');
if(t.format==='multi')return t.prompt+' Choose a number to select it; choose it again to remove it.';
return t.prompt;
}
function render(){const active=document.activeElement;const focusSelector=active?.id?'#'+active.id:active?.dataset?.pick?'[data-pick="'+active.dataset.pick+'"]':active?.dataset?.token?'[data-token="'+active.dataset.token+'"]':active?.dataset?.mode?'[data-mode="'+active.dataset.mode+'"]':null;const s=current(),t=tasks[s.current];document.getElementById('app-header').innerHTML=`<a href="index.html">Home</a><div class="mode-switch" role="group" aria-label="Assessment mode">${['classic','interactive'].map(m=>`<button data-mode="${m}" aria-pressed="${mode===m}">${m==='classic'?'Classic':'Interactive'}</button>`).join('')}</div>`;
document.querySelector('.sidebar').innerHTML=`<div class="question-grid">${tasks.map((q,i)=>`<button class="question-btn ${!s.results&&s.current===i?'active':''} ${answered(s.answers[q.id])?'completed':''}" data-go="${i}" aria-label="Question ${i+1}, ${answered(s.answers[q.id])?'answered':'unanswered'}" ${!s.results&&s.current===i?'aria-current="step"':''}>${i+1}</button>`).join('')}</div><button class="finish-btn" id="finish">View results</button>`;
const content=document.getElementById('content');
if(s.results){const score=tasks.filter(q=>validate(q,s.answers[q.id])).length;content.innerHTML=`<h1 tabindex="-1">${mode==='classic'?'Classic':'Interactive'} results</h1><p class="score">${score} <small>/ 20</small></p><p>Unanswered questions receive 0 points.</p>${tasks.map((q,i)=>`<article class="result"><h2>${i+1} / 20 · ${validate(q,s.answers[q.id])?'Correct':!answered(s.answers[q.id])?'Unanswered':'Incorrect'}</h2><p>${esc(q.prompt)}</p>${q.code?`<pre class="code-block"><code>${esc(q.code)}</code></pre>`:''}<p>Your answer: ${esc(Array.isArray(s.answers[q.id])?s.answers[q.id].join(', '):s.answers[q.id]??'—')}</p><p>${esc(q.solution)}</p>${button('Return to question',`data-go="${i}"`)}</article>`).join('')}`;
}else{const manipulation=mode==='interactive'&&['L3','C3','C4','L5'].includes(t.id);content.innerHTML=`<p class="progress">${s.current+1} / 20</p><h1 class="question-description" tabindex="-1">${esc(questionPrompt(t))}</h1>${t.code?`<pre class="code-block"><code>${esc(t.code)}</code></pre>`:''}<div class="interactive-area">${controls(t,s.answers[t.id])}${manipulation?`<div class="control-row">${t.id!=='L5'?button('Undo','id="undo"'):''}${button('Reset','id="reset"')}</div>`:''}</div><div class="navigation">${button('Previous',`id="previous" ${s.current===0?'disabled':''}`)}${s.current<19?button('Next','id="next"','btn btn-primary'):button('View results','id="submit"','btn btn-primary')}</div>`;}
updateProgress();bind();if(focusSelector)document.querySelector(focusSelector)?.focus();}
function bind(){document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>switchMode(b.dataset.mode));document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(+b.dataset.go));const on=(id,fn)=>{const el=document.getElementById(id);if(el)el.onclick=fn;};const finish=()=>{current().results=true;save();render();document.querySelector('h1').focus();};on('finish',finish);on('submit',finish);on('previous',()=>go(current().current-1));on('next',()=>go(current().current+1));
on('undo',()=>{const s=current(),id=tasks[s.current].id;if(s.history[id]?.length){s.answers[id]=s.history[id].pop();save();render();}});on('reset',()=>{setAnswer('');if(tasks[current().current].id==='L5')current().lamps=[false,false,false,false,false];save();render();});
const input=document.getElementById('answer');if(input)input.oninput=()=>setAnswer(input.value);
document.querySelectorAll('[name="choice"]').forEach(el=>el.onchange=()=>setAnswer(el.type==='checkbox'?[...document.querySelectorAll('[name="choice"]:checked')].map(e=>e.value):el.value));
document.querySelectorAll('[data-pick]').forEach(el=>el.onclick=()=>{const a=current().answers[tasks[current().current].id]||[];setAnswer(a.includes(el.dataset.pick)?a.filter(x=>x!==el.dataset.pick):[...a,el.dataset.pick]);render();});
document.querySelectorAll('[data-token]').forEach(el=>el.onclick=()=>{const s=current(),id=tasks[s.current].id;setAnswer((s.answers[id]||'')+el.dataset.token);render();});
document.querySelectorAll('[data-coeff]').forEach(el=>el.oninput=()=>{const parts=String(current().answers.M3||',').split(',');parts[+el.dataset.coeff]=el.value;setAnswer(parts.join(','));});
const lamps=[...document.querySelectorAll('[data-lamp]')];lamps.forEach(el=>el.onclick=()=>el.setAttribute('aria-pressed',el.getAttribute('aria-pressed')!=='true'));on('toggle',()=>{const selected=lamps.filter(e=>e.getAttribute('aria-pressed')==='true');document.getElementById('lamp-status').textContent=selected.length===2?'Two lamps toggled.':'Select exactly two lamps first.';if(selected.length===2)selected.forEach(e=>{const state=current();state.lamps??=[false,false,false,false,false];const i=+e.dataset.lamp;state.lamps[i]=!state.lamps[i];save();e.textContent=`${i+1}: ${state.lamps[i]?'ON':'OFF'}`;e.setAttribute('aria-pressed','false');});});}
render();
