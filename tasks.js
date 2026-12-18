/* Bank registry only; each assessment owns its content and grading. */
(function(root){
const classic=typeof module!=='undefined'?require('./classic-tasks.js'):root.ClassicAssessment;
const interactive=typeof module!=='undefined'?require('./interactive-tasks.js'):root.InteractiveAssessment;
const banks={classic:classic.tasks,interactive:interactive.tasks};
const validate=(t,a)=>interactive.tasks.includes(t)?interactive.validate(t,a):classic.validate(t,a);
const api={banks,sections:classic.sections,validate,interactive};
if(typeof module!=='undefined')module.exports=api;else root.Assessment=api;
})(globalThis);
