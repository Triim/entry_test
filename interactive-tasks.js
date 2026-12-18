/* Independent Interactive bank and pure simulation models. */
(function(root){
const tasks=[
  {
    "id": "M1",
    "title": "Fit the relationship",
    "prompt": "The dots show measurements that do not fall exactly on a straight line. Move the two ends of the line to find the straight line that best fits the data. Try to keep the vertical gaps between the dots and the line small overall.",
    "code": null,
    "section": "Mathematics",
    "difficulty": "easy",
    "format": "workspace"
  },
  {
    "id": "L1",
    "title": "Complete the pattern",
    "prompt": "Each row and each column uses the same rule to combine the symbols in the first two tiles into the third tile. Infer the rule and build the missing bottom-right tile. Symbol order does not matter; use each symbol at most once.",
    "code": null,
    "section": "Logic & Patterns",
    "difficulty": "easy",
    "format": "workspace"
  },
  {
    "id": "A1",
    "title": "Program the robot",
    "prompt": "Build a program that moves the robot to the target without hitting walls. Use no more than 12 commands.",
    "code": null,
    "section": "Programming without Syntax",
    "difficulty": "easy",
    "format": "workspace"
  },
  {
    "id": "P1",
    "title": "Move the object",
    "prompt": "The object starts at position 2. Complete the expression so it reaches position 8 after three equal steps.",
    "code": "position = 2\nfor i in range(3):\n    position = position + ___",
    "section": "Python Programming",
    "difficulty": "easy",
    "format": "workspace"
  },
  {
    "id": "M2",
    "title": "Closest objects",
    "prompt": "Place the new object equally far from A and B, and exactly one grid unit from C (straight-line distance).",
    "code": null,
    "section": "Mathematics",
    "difficulty": "easy",
    "format": "workspace"
  },
  {
    "id": "L2",
    "title": "Sort the unknown",
    "prompt": "The objects in the two groups follow a hidden rule. Place each new object into the group where it belongs.",
    "code": null,
    "section": "Logic & Patterns",
    "difficulty": "easy",
    "format": "workspace"
  },
  {
    "id": "A2",
    "title": "Organize the data",
    "prompt": "Put the numbers in ascending order using no more than five swaps. You can only swap neighbouring numbers. Build a sequence of swaps.",
    "code": null,
    "section": "Programming without Syntax",
    "difficulty": "easy",
    "format": "workspace"
  },
  {
    "id": "P2",
    "title": "Sort the objects",
    "prompt": "Objects with size 5 or more belong in Large; all others in Small. Complete the condition.",
    "code": "def classify(size):\n    if ___:\n        return \"Large\"\n    else:\n        return \"Small\"",
    "section": "Python Programming",
    "difficulty": "easy",
    "format": "workspace"
  },
  {
    "id": "M3",
    "title": "Build the probability",
    "prompt": "Fill the box with exactly 12 balls. When one is picked at random, the probability of red must be 1/2, and the probability of blue must be twice the probability of yellow.",
    "code": null,
    "section": "Mathematics",
    "difficulty": "medium",
    "format": "workspace"
  },
  {
    "id": "L3",
    "title": "Black Box",
    "prompt": "This machine follows a hidden mathematical rule. You can perform up to five experiments using two integers between 1 and 5. Predict its output for the three new inputs below: (6,2), (3,7), (8,4).",
    "code": null,
    "section": "Logic & Patterns",
    "difficulty": "medium",
    "format": "workspace"
  },
  {
    "id": "A3",
    "title": "Build the logic circuit",
    "prompt": "A door opens when emergency button C is pressed, or when both access buttons A and B are pressed. Build a circuit. AND returns YES when both inputs are YES; OR returns YES when at least one input is YES; NOT reverses its input.",
    "code": null,
    "section": "Programming without Syntax",
    "difficulty": "medium",
    "format": "workspace"
  },
  {
    "id": "P3",
    "title": "Transform the measurements",
    "prompt": "Write a function that creates a new list: values greater than 5 become 5; other values stay unchanged. Example [2,7,4,9,3] → [2,5,4,5,3].",
    "code": "def transform(values):\n    result = []\n    # Your code here\n    return result",
    "section": "Python Programming",
    "difficulty": "medium",
    "format": "workspace"
  },
  {
    "id": "M4",
    "title": "Build the shape",
    "prompt": "Build a shape using exactly 10 unit squares. It must be connected through square sides, have perimeter exactly 18 units, and fit inside the grid.",
    "code": null,
    "section": "Mathematics",
    "difficulty": "medium",
    "format": "workspace"
  },
  {
    "id": "L4",
    "title": "Discover the system",
    "prompt": "Each button changes the state of several lights. Explore how the buttons work, then find a sequence of no more than four presses that switches all the lights off.",
    "code": null,
    "section": "Logic & Patterns",
    "difficulty": "medium",
    "format": "workspace"
  },
  {
    "id": "A4",
    "title": "Debug the algorithm",
    "prompt": "This program should add all positive numbers in a list, but it does not always work. Run it on different lists, find the problem and fix the program.",
    "code": null,
    "section": "Programming without Syntax",
    "difficulty": "medium",
    "format": "workspace"
  },
  {
    "id": "P4",
    "title": "Debug the robot",
    "prompt": "The robot starts at 0. R moves it one step right, L one step left. Fix the function so it works for any sequence of R and L commands.",
    "code": "def move(commands):\n    position = 1\n    for command in commands:\n        if command == \"R\":\n            position = position + 1\n        else:\n            position = position - 2\n    return position",
    "section": "Python Programming",
    "difficulty": "medium",
    "format": "workspace"
  },
  {
    "id": "M5",
    "title": "Balance the system",
    "prompt": "Place all four weights on the beam so that it balances. A weight's effect is its mass multiplied by its distance from the centre. Total effect on the left must equal total effect on the right. Use a different position for each weight; do not use the centre.",
    "code": null,
    "section": "Mathematics",
    "difficulty": "hard",
    "format": "workspace"
  },
  {
    "id": "L5",
    "title": "Build the decision tree",
    "prompt": "Build a system of YES/NO questions that identifies any of the four object types using no more than two questions.\n\n| Object | Colour | Shape | Size |\n|---|---|---|---|\n| A | Red | Circle | Small |\n| B | Red | Square | Large |\n| C | Blue | Circle | Large |\n| D | Blue | Square | Small |",
    "code": null,
    "section": "Logic & Patterns",
    "difficulty": "hard",
    "format": "workspace"
  },
  {
    "id": "A5",
    "title": "Build the automaton",
    "prompt": "Build a machine that accepts sequences containing an even number of ones. It starts in state A, reads one symbol at a time, follows the transition for that symbol, and accepts only if it finishes in A. Examples: 00 accepted, 101 accepted, 111 rejected. Choose where each transition leads.",
    "code": null,
    "section": "Programming without Syntax",
    "difficulty": "hard",
    "format": "workspace"
  },
  {
    "id": "P5",
    "title": "Choose the best candidate",
    "prompt": "Each candidate has a quality and cost. Score = 2 × quality − cost. Write a function returning the zero-based index of the highest-scoring candidate. If tied, return the first. Lists have equal length and at least one candidate. Example quality=[7,5,3,8], cost=[3,6,9,2] → 3.",
    "code": "def choose_candidate(quality, cost):\n    # Your code here",
    "section": "Python Programming",
    "difficulty": "hard",
    "format": "workspace"
  }
];
const byId=id=>tasks.find(t=>t.id===id);
byId('L3').prompt+=' The rule uses only addition and multiplication of the inputs and small integer constants. Use the simplest consistent rule.';
// Documented tuning: three states counting ones modulo three, rather than binary-value remainders.
byId('A5').prompt='Build a machine that accepts binary sequences whose number of ones is a multiple of three (including zero). It starts in A, reads each symbol, follows its transition, and accepts only when it finishes in A. Use A, B and C to remember the three possible counts before the next multiple of three. Examples: 00 accepted, 101 rejected, 111 accepted. Choose all six transitions. Run shows only your machine’s path and final state.';
const initial={M1:[1,6],L1:[],A1:[],P1:'',M2:[1,1],L2:['','','','',''],A2:[],P2:'',M3:[],L3:['','',''],A3:{gates:[],output:''},P3:'def transform(values):\n    result = []\n    # Your code here\n    return result',M4:[],L4:[],A4:[0,'>0','set'],P4:byId('P4').code,M5:['','','',''],L5:['','','','','','',''],A5:['','','','','',''],P5:'def choose_candidate(quality, cost):\n    # Your code here\n    pass'};
const clone=x=>JSON.parse(JSON.stringify(x));
// Each third tile contains symbols appearing in exactly one of the first two.
const patternTiles=[['circle','square'],['square'],['circle'],['circle','triangle'],['circle'],['triangle'],['square','triangle'],['circle','square']];
const points=[[1,4],[2,3],[4,7],[6,7],[8,11],[9,10]];
const sse=a=>points.reduce((s,[x,y])=>s+(y-a[0]-(a[1]-a[0])*x/10)**2,0);
let minSSE=Infinity;for(let l=0;l<=56;l++)for(let r=0;r<=56;r++)minSSE=Math.min(minSSE,sse([l/4,r/4]));
const walls=[9,10,11,17,19,25,26,27];
function robot(commands){let x=0,y=4;const path=[[x,y]];for(const c of commands){const d={U:[0,-1],D:[0,1],L:[-1,0],R:[1,0]}[c];if(!d)return {path,valid:false};const nx=x+d[0],ny=y+d[1];if(nx<0||nx>7||ny<0||ny>4||walls.includes(ny*8+nx))return {path,valid:false};x=nx;y=ny;path.push([x,y]);}return {path,valid:true};}
function swaps(a){const values=[4,1,5,2,3],trace=[values.slice()];for(const n of a){if(!Number.isInteger(n)||n<0||n>3)return null;[values[n],values[n+1]]=[values[n+1],values[n]];trace.push(values.slice());}return trace;}
function toggle(lights,i){if(!Number.isInteger(i)||i<0||i>8)return;const x=i%3,y=Math.floor(i/3);for(let n=0;n<9;n++)if(Math.abs(n%3-x)+Math.abs(Math.floor(n/3)-y)<=1)lights[n]^=1;}
const lightStart=Array(9).fill(0);[0,2,4,8].forEach(i=>toggle(lightStart,i));
function lights(a){const v=lightStart.slice();a.forEach(i=>toggle(v,i));return v;}
// Adapted original Q4 feed-forward wires: only inputs and earlier gates are legal.
function circuit(a,inputs){if(!a||!Array.isArray(a.gates)||a.gates.length>4)return null;const values={...inputs};for(let i=0;i<a.gates.length;i++){const g=a.gates[i];if(!g||!['AND','OR','NOT'].includes(g.op)||!Object.hasOwn(values,g.u)||(g.op!=='NOT'&&!Object.hasOwn(values,g.v)))return null;values['G'+(i+1)]=g.op==='NOT'?1-values[g.u]:g.op==='AND'?values[g.u]&values[g.v]:values[g.u]|values[g.v];}return Object.hasOwn(values,a.output)?values[a.output]:null;}
const objects=[{red:true,circle:true,small:true},{red:true,circle:false,small:false},{red:false,circle:true,small:false},{red:false,circle:false,small:true}];
function tree(a,o){if(!Array.isArray(a)||a.length!==7||a.slice(0,3).some(x=>!['red','circle','small'].includes(x)))return null;const side=o[a[0]]?0:1;return a[3+side*2+(o[a[1+side]]?0:1)];}
function machine(a,input){if(!Array.isArray(a)||a.length!==6||a.some(x=>!['A','B','C'].includes(x))||!/^[01]*$/.test(input))return null;let state='A',path=[state];for(const b of input){state=a['ABC'.indexOf(state)*2+Number(b)];path.push(state);}return path;}
function debug(a,values){let total=Number(a[0]),trace=[total];for(const n of values){if(a[1]==='>0'?n>0:a[1]==='>=0'?n>=0:n<0)total=a[2]==='add'?total+n:a[2]==='subtract'?total-n:n;trace.push(total);}return trace;}
function shape(a){const cells=new Set(a);if(cells.size!==10||a.length!==10||a.some(n=>!Number.isInteger(n)||n<0||n>=48))return false;let perimeter=0;const neighbours=n=>[n%8>0?n-1:-1,n%8<7?n+1:-1,n>=8?n-8:-1,n<40?n+8:-1];for(const n of cells)perimeter+=neighbours(n).filter(x=>!cells.has(x)).length;const seen=new Set([a[0]]),queue=[a[0]];for(const n of queue)for(const k of neighbours(n))if(cells.has(k)&&!seen.has(k)){seen.add(k);queue.push(k);}return seen.size===10&&perimeter===18;}
function validate(t,a){try{
 if(a==null||a==='')return false;
 switch(t.id){
 case 'M1':return Array.isArray(a)&&a.length===2&&a.every(x=>Number.isFinite(x)&&x>=0&&x<=14&&Number.isInteger(x*4))&&sse(a)<=minSSE+1.5+1e-9;
 case 'L1':return Array.isArray(a)&&a.length===2&&a.includes('circle')&&a.includes('triangle');
 case 'A1':{if(!Array.isArray(a)||!a.length||a.length>12)return false;const r=robot(a);return r.valid&&String(r.path.at(-1))==='7,0';}
 case 'M2':return Array.isArray(a)&&a.length===2&&a.every(Number.isInteger)&&a[0]===4&&[3,5].includes(a[1]);
 case 'L2':return JSON.stringify(a)===JSON.stringify(['B','A','A','B','A']);
 case 'A2':return Array.isArray(a)&&a.length>0&&a.length<=5&&String(swaps(a)?.at(-1))==='1,2,3,4,5';
 case 'M3':return Array.isArray(a)&&a.length===12&&a.filter(x=>x==='red').length===6&&a.filter(x=>x==='blue').length===4&&a.filter(x=>x==='yellow').length===2;
 case 'L3':return Array.isArray(a)&&a.length===3&&a.every((x,i)=>x!==''&&x!=null&&Number(x)===[13,22,33][i]);
 case 'A3':return Array.from({length:8},(_,n)=>({A:n&1,B:(n>>1)&1,C:(n>>2)&1})).every(v=>circuit(a,v)===((v.A&v.B)|v.C));
 case 'M4':return Array.isArray(a)&&shape(a);
 case 'L4':return Array.isArray(a)&&a.length>0&&a.length<=4&&a.every(n=>Number.isInteger(n)&&n>=0&&n<9)&&lights(a).every(x=>x===0);
 case 'A4':return Array.isArray(a)&&a.length===3&&[0,1].includes(a[0])&&['>0','>=0','<0'].includes(a[1])&&['set','add','subtract'].includes(a[2])&&[[],[0,-1],[2,-1,4,3],[1,2],[-3,5,0]].every(v=>debug(a,v).at(-1)===v.filter(x=>x>0).reduce((s,x)=>s+x,0));
 case 'M5':return Array.isArray(a)&&a.length===4&&a.every(x=>x!==''&&[-4,-3,-2,-1,1,2,3,4].includes(Number(x)))&&new Set(a.map(Number)).size===4&&a.reduce((s,x,i)=>s+Number(x)*[2,3,5,7][i],0)===0;
 case 'L5':return objects.every((o,i)=>tree(a,o)==='ABCD'[i]);
 case 'A5':{ // Product-machine equivalence, including all reachable states and arbitrary input lengths.
 if(!machine(a,''))return false;const seen=new Set(),q=[['A',0]];for(const [s,r] of q){const key=s+r;if(seen.has(key))continue;seen.add(key);if((s==='A')!==(r===0))return false;for(let b=0;b<=1;b++)q.push([a['ABC'.indexOf(s)*2+b],(r+b)%3]);}return true;}
 default:return false; // Python is graded by real execution asynchronously.
 }
 }catch{return false;}}
const api={tasks,validate,initial,clone,patternTiles,points,sse,minSSE,walls,robot,swaps,toggle,lightStart,lights,circuit,objects,tree,machine,debug,shape};if(typeof module!=='undefined')module.exports=api;else root.InteractiveAssessment=api;
})(globalThis);
