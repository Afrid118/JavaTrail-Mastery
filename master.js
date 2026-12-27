paths['Input lab']=paths.code
paths.Roadmap='M3 5L9 3L15 5L21 3V19L15 21L9 19L3 21ZM9 3V19M15 5V21'
paths.download='M12 3V16M6 10L12 16L18 10M3 16V21H21V16'
data.predicted??=[]
data.milestones??={}
data.drafts??={}
let filter='Mastery'
const summaries=[
'Compile a program and reason about types, expressions and user input.',
'Trace branching, nested loops and early exits.',
'Work with indices, matrices, strings and frequency tables.',
'Follow method calls, parameter scope and recursion.',
'Model objects and reason about inheritance and polymorphism.',
'Choose a list, set, map, heap or queue for a task.',
'Handle invalid input, files and resource lifetimes.',
'Build stream pipelines and group data with collectors.',
'Trace trees, graphs, binary search and dynamic programming.',
'Explore threads, futures and object lifetimes.',
'Practice with tests, JDBC and HTTP clients.',
'Predict overflow, Unicode length and method dispatch. Design immutable data with safe equality.',
'Use type bounds, build an LRU cache and diagnose subtle bugs in sorted sets and collectors.',
'Derive loop invariants. Trace sliding windows, heaps, graph algorithms and memory-efficient dynamic programming.',
'Coordinate workers, order locks, handle backpressure and recover from partial failures.',
'Model transactions, retries, version conflicts, cursors, decimal rounding and time zones.',
'Build a settlement engine, an accessible campus navigator and a concurrent ticket inventory.'
]
const heroArt=`<svg viewBox="0 0 320 220" class="heroart" aria-hidden="true">
<defs><pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.1" fill="#92e0d7" opacity=".24"/></pattern><linearGradient id="face" x2="1" y2="1"><stop stop-color="#7bf5cd"/><stop offset="1" stop-color="#16b99d"/></linearGradient><g id="plate"><path d="M60 95L164 43L268 95V108L164 160L60 108Z" fill="#09796e" stroke="#58dac1" stroke-width="1.4" stroke-linejoin="round"/><path d="M60 95L164 43L268 95L164 147Z" fill="#143f4b" stroke="#6eeaca" stroke-width="1.4"/><path d="M164 147V160" stroke="#66e4cf"/></g></defs>
<rect width="320" height="220" fill="url(#dots)"/><use href="#plate" y="44"/><use href="#plate" y="14"/><use href="#plate" y="-16"/><path d="M60 79L164 27L268 79L164 131Z" fill="url(#face)"/>
<g stroke="#103741" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" fill="none"><path d="M142 62L111 78L142 94M185 62L216 78L185 94M175 56L152 102"/></g>
<g fill="none" stroke="#6dedd4" stroke-width="2"><path d="M56 99L23 116V152M271 115L297 128V157M222 49L253 34V17"/><circle cx="23" cy="157" r="5"/><circle cx="297" cy="162" r="5"/><circle cx="253" cy="12" r="5"/></g></svg>`
function roadmap(mode=filter){
filter=mode;clearInterval(timer);page='Roadmap';document.body.classList.remove('drawer')
let active=course[data.id]||course[0],next=course.slice(baseCount).find(l=>!data.done.includes(l.id))||course[baseCount]
let start=active.test?active:next
openGroups=new Set([groups.indexOf(start.group)]);$('search').value='';sidebar();topbar()
let list=groups.filter((g,i)=>mode==='Mastery'?i>=11:mode==='Core Java'?i<11:mode==='Projects'?i===16:true)
$('main').innerHTML=`<section class="hero">${heroArt}<div><div class="eyebrow">JAVA 21 &nbsp; / &nbsp; LEARNING PATH</div><h1>Java mastery</h1><p>Go from reading code to building reliable Java applications. Trace each decision, predict the result and test your own implementation.</p><div class="actions"><button class="primary" onclick="go(${start.id})">${active.test?'Resume lab':'Start advanced labs'} ${icon('arrow')}</button><button class="outline" onclick="go(${active.test?0:active.id})">${!active.test&&data.id?'Resume basics':'Start from basics'}</button></div></div></section>
<section class="bar quickin"><div><b>Scanner input lab</b><p>Type numbers and follow each read.</p></div><div class="actions">${inputModes.map((v,i)=>'<button class="outline" onclick="inputHome('+i+')">'+v+'</button>').join('')}</div></section>
<section class="metrics panel">${[[course.length,'Lessons'],[course.length-baseCount,'Java coding labs'],[data.predicted.length+'/36','Predictions solved'],[data.passed.length+'/103','Quizzes solved']].map(([n,t])=>'<div><strong>'+n+'</strong><small>'+t+'</small></div>').join('')}</section>
<div class="bar pathbar"><h2>Course roadmap</h2><div class="tabs">${['Mastery','Core Java','Projects','All'].map(f=>`<button class="${mode===f?'chosen':''}" onclick="roadmap('${f}')">${f}</button>`).join('')}</div></div>
<div class="modulegrid">${list.map(g=>{
let i=groups.indexOf(g),left=g.items.filter(l=>!data.done.includes(l.id)),total=g.items.length
return `<article class="panel module"><div class="bar"><span class="iconbg">${icon(['code','sliders','Practice','bolt','eye','Roadmap'][i%6],22)}</span><small>${total} ${i===16?'projects':i>=11?'labs':'lessons'}</small></div><h2>${g.name}</h2><p>${summaries[i]}</p><div class="track"><div style="width:${100*(total-left.length)/total}%"></div></div><div class="bar"><button onclick="go(${(left[0]||g.items[0]).id})">${left.length===total?'Start':left.length?'Continue':'Review'} ${i===16?'project':'module'} ${icon('arrow',16)}</button><details><summary>Topics</summary></details></div><div class="contents">${g.items.map(l=>`<button onclick="go(${l.id})">${data.done.includes(l.id)?'✓ ':''}${esc(l.title)}</button>`).join('')}</div></article>`}).join('')}</div>
<p class="endnote">Completion tracks lessons you mark complete. Predictions and quiz scores are recorded separately on this device.</p>`
if(mode==='Projects')document.querySelector('.modulegrid').innerHTML=projects.map(l=>`<article class="panel module"><div class="bar"><span class="pill">Project ${l.id-99}</span><small>${l.milestones.filter((_,i)=>data.milestones[l.id+'-'+i]).length}/4 milestones</small></div><h2>${l.title}</h2><p>${esc(l.task)}</p><button onclick="go(${l.id})">Open project ${icon('arrow')}</button></article>`).join('')
$('list').parentNode.scrollTop=0;window.scrollTo(0,0)
}
function downloadJava(solution){
const file=new Blob([solution?program(lesson,true):$('draft').value],{type:'text/plain;charset=utf-8'}),a=document.createElement('a')
a.href=URL.createObjectURL(file);a.download='Main.java';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
function predict(){
let out=lesson.test[2].out,v=$('guess').value.trim(),ok=v===out
$('feedback').textContent=ok?'Correct. '+lesson.hint:v?'Try again. '+lesson.hint:'Enter your prediction first.'
if(ok&&!data.predicted.includes(lesson.id)){data.predicted.push(lesson.id);save()}
$('feedback').style.color=ok?'#007556':'#a34a24'
}
function labView(l){
let c=l.test[2]
return `<section class="panel block"><div class="row"><span class="iconbg">${icon('bolt')}</span><h2>Predict the next result</h2><small>${data.predicted.includes(l.id)?'Solved':'New input'}</small></div><pre>solve(${esc(c.arg)})</pre>
<p>Enter the returned value exactly as printed, without enclosing quotes.</p><form class="actions" onsubmit="event.preventDefault();predict()"><input id="guess" aria-label="Predicted result" autocomplete="off" required placeholder="Your prediction"><button class="primary">Check answer</button></form><div role="status" id="feedback"></div><details><summary>Reveal result</summary><pre>${esc(c.out)}</pre><p>${esc(l.hint)}</p></details></section>`
}
function coding(l){
return `<section class="panel block"><div class="row"><span class="iconbg">${icon('code')}</span><h2>${l.milestones?'Project brief':'Implementation lab'}</h2><small>JDK 21</small></div><p>${esc(l.task)}</p>
${l.milestones?'<h3>Project milestones</h3>'+l.milestones.map((v,i)=>`<label class="milestone"><input type="checkbox" ${data.milestones[l.id+'-'+i]?'checked':''} onchange="data.milestones['${l.id}-${i}']=this.checked;save()">${esc(v)}</label>`).join(''):''}
<details><summary>Approach and edge cases</summary><p>${esc(l.hint)}</p></details>
<details><summary>Show all three test cases</summary>${l.test.map(c=>'<pre>solve('+esc(c.arg)+') → '+esc(c.out)+'</pre>').join('')}</details>
<label for="draft"><b>Write your solution</b></label><p>Replace the TODO and throw statement. Download your draft as Main.java and run the three checks locally with JDK 21. The browser saves edits on this device.</p>
<textarea spellcheck="false" id="draft" oninput="data.drafts[lesson.id]=this.value;save()">${esc(data.drafts[l.id]??program(l,false))}</textarea>
<div class="actions wrap"><button class="primary" onclick="downloadJava(false)">${icon('download')} Download draft</button><button class="outline" onclick="downloadJava(true)">${icon('download')} Reference solution</button></div>
<pre>java Main.java</pre><p>Run the command from the folder containing the file. Each successful check prints Passed. On failure, compare the expected value with your output and trace the first step where they differ.</p>
<details><summary>Compare with the worked solution</summary><p>${esc(l.info)} ${esc(l.hint)}</p><pre>${esc(program(l,true))}</pre></details></section>`
}
roadmap()
