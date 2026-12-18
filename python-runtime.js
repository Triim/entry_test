/* Startup and execution have separate deadlines. Termination stops infinite loops. */
(function(root){
let worker,ready,pending,queue=Promise.resolve();
function unavailable(message){const error=new Error(message);error.runtimeUnavailable=true;return error;}
function stop(){worker?.terminate();worker=null;ready=null;}
function start(){if(ready)return ready;ready=new Promise((resolve,reject)=>{
 try{worker=new Worker('python-worker.js');}catch(e){reject(unavailable(e.message));return;}
 const timer=setTimeout(()=>{stop();reject(unavailable('Python loading timed out. Check your connection and retry.'));},45000);
 worker.onerror=()=>{clearTimeout(timer);const e=unavailable('Python worker failed to load.');if(pending){clearTimeout(pending.timer);pending.reject(e);pending=null;}stop();reject(e);};
 worker.onmessage=({data})=>{if(data.ready){clearTimeout(timer);resolve();}else if(pending){const p=pending;pending=null;clearTimeout(p.timer);data.error?p.reject(unavailable(data.error)):p.resolve(data.result);}else if(data.error){clearTimeout(timer);stop();reject(unavailable(data.error));}};
 }).catch(error=>{stop();throw error;});return ready;}
async function run(job){await start();return await new Promise((resolve,reject)=>{const timer=setTimeout(()=>{pending=null;stop();reject(new Error('Execution stopped after 3 seconds.'));},3000);pending={resolve,reject,timer};worker.postMessage(job);});}
function execute(job){const next=queue.then(()=>run(job));queue=next.catch(()=>{});return next;}
root.PythonRuntime={execute};
})(globalThis);
