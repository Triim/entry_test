const fs=require('node:fs'),assert=require('node:assert/strict');
for(const f of ['index.html','classic.html','interactive.html','assessment.html','data-collection.html','participant-selection.html']){const html=fs.readFileSync(f,'utf8');for(const [,link] of html.matchAll(/(?:href|src)="([^"]+)"/g)){const url=new URL(link,'https://example.test/entry_test/'+f);assert(url.pathname.startsWith('/entry_test/'));assert(fs.existsSync(url.pathname.slice('/entry_test/'.length)),link);}if(['classic.html','interactive.html'].includes(f)){assert(!html.includes('<script'));assert(html.includes('assessment.html?mode='+f.split('.')[0]));}}
assert(fs.readFileSync('assessment.html','utf8').includes('python-runtime.js'));
console.log('PASS: preserved public routes, separate instructions, relative assets and repository-subpath links.');

const home=fs.readFileSync('index.html','utf8'),data=fs.readFileSync('data-collection.html','utf8');
assert(home.indexOf('About this prototype')<home.indexOf('<nav'));
assert.equal((home.match(/<nav[\s\S]*?<a /g)||[]).length,1);
assert.equal((home.match(/<a href=/g)||[]).length,4);
assert.deepEqual([...data.matchAll(/<h1>(.*?)<\/h1>/g)].map(m=>m[1]),['Data Collection Requirements','Internal AI Assistance Indicator']);
