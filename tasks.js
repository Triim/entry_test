/* Paired original tasks; no submitted Python is executed. */
(function(root){
const sections=['Mathematics','Logic & Patterns','Programming without Syntax','Python Programming'];
const rows=[
['M1','Recipe scaling','Proportional reasoning','number','A recipe for 4 people uses 300 g of rice. How many grams are needed for 10 people?',750,'Scale by 10/4: 300 × 2.5 = 750.'],
['M2','Number filters','Divisibility','multi','Select every number divisible by 3. A number is divisible by 3 when its digit sum is divisible by 3.',['12','18','51'],'Digit sums are 3, 9 and 6; 7, 23 and 49 fail.', ['7','12','18','23','49','51']],
['M3','A straight line','Algebraic relationships','text','A line y = ax + b passes through (1, 5) and (3, 9). Enter a, b separated by a comma.','2,3','Subtract the equations: 2a = 4, so a = 2 and b = 3.'],
['M4','Two draws','Elementary probability','choice','A bag has 3 red and 2 blue counters. Draw two without replacement. What is the probability they have the same colour?','2/5','There are C(5,2)=10 pairs; C(3,2)+C(2,2)=4 have matching colours.',['1/5','2/5','1/2','3/5']],
['M5','Non-neighbouring choices','Combinatorial counting','number','Five seats in a row are numbered 1 to 5. How many ways can you choose a nonempty set of seats with no two chosen seats next to each other?',12,'By set size: 5 singletons, 6 pairs, and {1,3,5}; total 12.'],
['L1','A specified rule','Rule application','number','Start at 2. Repeatedly double the current number and add 1. What is the number after three repetitions?',23,'2 → 5 → 11 → 23.'],
['L2','Who is telling the truth?','Deduction','choice','Exactly one of Ada, Ben and Cy took a key. Ada says “Ben took it.” Ben says “I did not take it.” Cy says “Ada did not take it.” Exactly one statement is true. Who took the key?','Ada','If Ada took it: false, true, false. Ben gives two truths; Cy also gives two.',['Ada','Ben','Cy']],
['L3','Schedule constraints','Constraint satisfaction','text','Arrange A, B, C, D from first to last. A must precede C; B must immediately follow D; C cannot be last. Enter the four letters in order.','ACDB','The DB block cannot precede AC (C would be last) or split A and C; ACDB works.'],
['L4','One counterexample','Testing a universal claim','multi','Select every counterexample to: “Every odd integer greater than 1 is prime.”',['9','15','21'],'9 = 3×3, 15 = 3×5, 21 = 3×7.',['3','9','11','15','21']],
['L5','Toggle invariant','Parity and invariants','text','Five lamps start OFF. A move toggles exactly two distinct lamps. Can all five become ON? Enter yes or no.','no','Each move preserves the parity of the number of ON lamps; 0 is even and 5 is odd.'],
['C1','Follow the robot','Instruction simulation','text','A robot starts at (0,0), facing east. It moves forward 2, turns left 90°, moves forward 3, turns right 90°, then moves forward 1. North increases y; east increases x. Enter x,y.','3,3','The positions are (2,0), (2,3), then (3,3).'],
['C2','Conditional machine','Conditions and repetition','number','Start with 3. Repeat four times: if the number is odd, add 1; otherwise divide it by 2. What is the final number?',2,'3 → 4 → 2 → 1 → 2.'],
['C3','Shortest route','Graph optimization','text','Undirected roads have costs: A–B:2, A–C:5, B–C:1, B–D:6, C–D:2. Find a minimum-cost route from A to D. Enter its vertex letters in order.','ABCD','ABCD costs 2+1+2=5; ACD costs 7; ABD costs 8.'],
['C4','Build a machine','Algorithm construction','text','Start at 1. Allowed operations: A adds 1; D doubles. Reach 10 using exactly four operations. Enter the four operation letters.','ADAD','ADAD and DDAD both give 1 → 2 → 4 → 5 → 10. The validator simulates every submitted sequence.'],
['C5','Find the heavy token','Worst-case information reasoning','number','One of 9 tokens is heavier than the other 8, which all weigh the same. A balance scale compares two groups and reports left heavy, right heavy or equal. What is the minimum number of weighings that guarantees finding the heavy token?',2,'Compare groups of 3, then compare 1 against 1 within the identified group of 3. One weighing has only 3 outcomes, so cannot distinguish 9 tokens.'],
['P1','Division in Python','Python expressions','number','What does this Python 3 code print?',3,'// is floor division: 17 // 5 = 3.',null,'print(17 // 5)'],
['P2','String slice','Python slicing','text','What does this Python 3 code print? Enter the characters only.','bdf','Indices 1,3,5 select b,d,f.',null,'s = "abcdefg"\nprint(s[1:6:2])'],
['P3','Complete the loop','Python ranges','choice','Choose the replacement for ___ so the code prints 10.','range(1, 5)','1+2+3+4 = 10.',['range(4)','range(1, 4)','range(1, 5)','range(2, 5)'],'total = 0\nfor i in ___:\n    total += i\nprint(total)'],
['P4','Shared list','Python aliasing','text','What does this Python 3 code print? Enter the list.','[1,2,3]','b and a refer to the same list; append changes that list.',null,'a = [1, 2]\nb = a\nb.append(3)\nprint(a)'],
['P5','Trace a function','Python nested loops','number','What does this Python 3 code print?',6,'For i = 0,1,2,3,4 the contributions are 0,1,1,2,2; total 6.',null,'def count(n):\n    result = 0\n    for i in range(n):\n        for j in range(i):\n            if (i + j) % 2 == 1:\n                result += 1\n    return result\n\nprint(count(5))']
];
const tasks=rows.map((r,i)=>({id:r[0],title:r[1],skill:r[2],format:r[3],prompt:r[4],answer:r[5],solution:r[6],options:r[7],code:r[8],section:sections[Math.floor(i/5)],difficulty:['Easy','Easy','Intermediate','Intermediate','Challenging'][i%5]}));
const norm=v=>String(v??'').trim().toLowerCase().replace(/\s+/g,'');
function validate(t,a){
if(a===undefined||a===null||a==='' )return false;
if(['M3','C1'].includes(t.id)){const v=String(a).split(',').map(x=>x.trim());const expected=t.answer.split(',').map(Number);return v.length===2&&v.every((x,i)=>x!==''&&Number.isFinite(Number(x))&&Number(x)===expected[i]);}
if(t.id==='C4') {let s=norm(a).toUpperCase(),v=1;if(!/^[AD]{4}$/.test(s))return false;for(const c of s)v=c==='A'?v+1:v*2;return v===10;}
if(t.format==='multi')return Array.isArray(a)&&a.length===new Set(a).size&&a.length===t.answer.length&&a.every(x=>t.answer.includes(x));
if(t.format==='number')return typeof a!=='boolean'&&String(a).trim()!==''&&Number.isFinite(Number(a))&&Number(a)===t.answer;
return norm(a)===norm(t.answer);
}
const api={tasks,sections,validate,norm};if(typeof module!=='undefined')module.exports=api;else root.Assessment=api;
})(globalThis);
