/* Dedicated worker: no DOM, no app state, no automatic package imports. */
importScripts('python-harness.js','https://cdn.jsdelivr.net/pyodide/v0.29.2/full/pyodide.js');
(async()=>{
 try{
 const py=await loadPyodide({indexURL:'https://cdn.jsdelivr.net/pyodide/v0.29.2/full/'});
 // The runtime has loaded. Participant code cannot import JS or access network APIs.
 self.fetch=()=>Promise.reject(new Error('Network disabled during execution'));
 self.XMLHttpRequest=undefined;self.WebSocket=undefined;self.importScripts=()=>{throw new Error('Imports disabled');};
 self.onmessage=async e=>{let env;try{env=py.toPy({_payload:JSON.stringify(e.data)});const result=await py.runPythonAsync(PythonHarness.harness,{globals:env});self.postMessage({result:JSON.parse(result)});}catch(error){self.postMessage({error:String(error.message).slice(-1800)});}finally{env?.destroy();}};
 self.postMessage({ready:true});
 }catch(error){self.postMessage({error:'Python could not load. Check your connection and retry. '+error.message});}
})();
