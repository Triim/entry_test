/* Shared shell and keyboard-operable adaptations of the original token,
   coefficient, path and operation-sequence mechanics. */
const {banks,sections,validate}=Assessment;
const fresh=()=>({current:0,answers:{},history:{},results:false});
let mode=typeof location!=='undefined'&&new URLSearchParams(location.search).get('mode')==='interactive'?'interactive':'classic', stores={classic:fresh(),interactive:fresh()};
let tasks=banks[mode];
try {const saved=JSON.parse(localStorage.getItem('ioai-prototype-v2'));if(saved?.classic&&saved?.interactive)stores=saved;}catch{}
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const current=()=>stores[mode];
function save(){try{localStorage.setItem('ioai-prototype-v2',JSON.stringify(stores));}catch{}}
function setAnswer(value){const s=current(),id=tasks[s.current].id;(s.history[id]??=[]).push(s.answers[id]);s.answers[id]=value;s.results=false;save();updateProgress();}
const answered=a=>Array.isArray(a)?a.length>0:a!=null&&a!=='';
function updateProgress(){document.querySelectorAll('[data-go]').forEach(b=>{const i=+b.dataset.go;if(!b.classList?.contains('question-btn'))return;const done=answered(current().answers[tasks[i].id]);b.classList.toggle('completed',done);b.setAttribute('aria-label',`Question ${i+1}, ${done?'answered':'unanswered'}`);});}
function go(i){current().current=i;current().results=false;save();render();document.querySelector('h1').focus();}
function switchMode(m){mode=m;tasks=banks[mode];render();}
function button(text,action,cls='btn btn-secondary'){return `<button class="${cls}" ${action}>${text}</button>`;}
function controls(t,a){
if(mode==='interactive')return interactiveControls(t,a);
if(t.options)return `<fieldset aria-label="${t.format==='multi'?'Select all that apply':'Choose one answer'}">${t.options.map(o=>`<label class="option"><input type="${t.format==='multi'?'checkbox':'radio'}" name="choice" value="${esc(o)}" ${(Array.isArray(a)?a.includes(o):a===o)?'checked':''}> ${esc(o)}</label>`).join('')}</fieldset>`;
return `<div class="field"><input aria-label="Answer" id="answer" type="${t.format==='number'?'number':'text'}" ${t.format==='number'?'step="any"':''} value="${esc(a)}" autocomplete="off"></div>`;
}
function questionPrompt(t){return t.prompt;}
function render(){const active=document.activeElement;const focusSelector=active?.id?'#'+active.id:active?.dataset?.action?'[data-action="'+active.dataset.action+'"]':active?.dataset?.config!=null?'[data-config="'+active.dataset.config+'"]':active?.dataset?.mode?'[data-mode="'+active.dataset.mode+'"]':null;const s=current(),t=tasks[s.current];document.getElementById('app-header').innerHTML=`<a href="index.html">Home</a><div class="mode-switch" role="group" aria-label="Assessment mode">${['classic','interactive'].map(m=>`<button data-mode="${m}" aria-pressed="${mode===m}">${m==='classic'?'Classic':'Interactive'}</button>`).join('')}</div>`;
document.querySelector('.sidebar').innerHTML=`<div class="question-grid">${tasks.map((q,i)=>`<button class="question-btn ${!s.results&&s.current===i?'active':''} ${answered(s.answers[q.id])?'completed':''}" data-go="${i}" aria-label="Question ${i+1}, ${answered(s.answers[q.id])?'answered':'unanswered'}" ${!s.results&&s.current===i?'aria-current="step"':''}>${i+1}</button>`).join('')}</div><button class="finish-btn" id="finish">View results</button>`;
const content=document.getElementById('content');
if(s.results){const score=tasks.filter(q=>validate(q,s.answers[q.id])).length;content.innerHTML=`<h1 tabindex="-1">${mode==='classic'?'Classic':'Interactive'} results</h1><p class="score">${score} <small>/ 20</small></p><p>Unanswered questions receive 0 points.</p>${tasks.map((q,i)=>`<article class="result"><h2>${i+1} / 20 · ${validate(q,s.answers[q.id])?'Correct':!answered(s.answers[q.id])?'Unanswered':'Incorrect'}</h2><p>${esc(q.prompt)}</p>${q.code?`<pre class="code-block"><code>${esc(q.code)}</code></pre>`:''}<p>Your answer: ${esc(mode==='interactive'?interactiveAnswer(q,s.answers[q.id]):Array.isArray(s.answers[q.id])?s.answers[q.id].join(', '):s.answers[q.id]??'—')}</p><p>${esc(q.solution)}</p>${button('Return to question',`data-go="${i}"`)}</article>`).join('')}`;
}else{const manipulation=mode==='interactive';content.innerHTML=`<p class="progress">${s.current+1} / 20</p><h1 class="question-description" tabindex="-1">${esc(questionPrompt(t))}</h1>${t.code?`<pre class="code-block"><code>${esc(t.code)}</code></pre>`:''}<div class="interactive-area">${controls(t,s.answers[t.id])}${manipulation?`<div class="control-row">${button('Undo','id="undo"')}${button('Reset','id="reset"')}</div>`:''}</div><div class="navigation">${button('Previous',`id="previous" ${s.current===0?'disabled':''}`)}${s.current<19?button('Next','id="next"','btn btn-primary'):button('View results','id="submit"','btn btn-primary')}</div>`;}
updateProgress();bind();if(focusSelector)document.querySelector(focusSelector)?.focus();}
function bind(){document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>switchMode(b.dataset.mode));document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(+b.dataset.go));const on=(id,fn)=>{const el=document.getElementById(id);if(el)el.onclick=fn;};const finish=()=>{current().results=true;save();render();document.querySelector('h1').focus();};on('finish',finish);on('submit',finish);on('previous',()=>go(current().current-1));on('next',()=>go(current().current+1));
on('undo',()=>{const s=current(),id=tasks[s.current].id;if(s.history[id]?.length){s.answers[id]=s.history[id].pop();save();render();}});on('reset',()=>{setAnswer('');save();render();});
const input=document.getElementById('answer');if(input)input.oninput=()=>setAnswer(input.value);
document.querySelectorAll('[name="choice"]').forEach(el=>el.onchange=()=>setAnswer(el.type==='checkbox'?[...document.querySelectorAll('[name="choice"]:checked')].map(e=>e.value):el.value));
if(mode==='interactive')bindInteractive(tasks[current().current]);}
render();
