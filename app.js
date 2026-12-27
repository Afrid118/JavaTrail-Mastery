const $=id=>document.getElementById(id),esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const paths={Learn:'M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20',Practice:'M9 5H5V21H19V5H15M9 3H15V7H9ZM8 14L11 17L16 11',Bookmarks:'M6 3H18V21L12 17L6 21Z',search:'M17 10A7 7 0 1 1 3 10A7 7 0 1 1 17 10M15 15L21 21',up:'M6 15L12 9L18 15',down:'M6 9L12 15L18 9',right:'M9 6L15 12L9 18',left:'M15 6L9 12L15 18',check:'M4 12L9 17L20 6',code:'M7 7L2 12L7 17M17 7L22 12L17 17M14 4L10 20',copy:'M9 9H20V21H9ZM15 6V3H4V15H6',play:'M6 4L19 12L6 20Z',reset:'M3 11A9 9 0 1 1 5 18M3 4V11H10',eye:'M2 12Q12 -4 22 12Q12 28 2 12ZM16 12A4 4 0 1 1 8 12A4 4 0 1 1 16 12',sliders:'M3 7H7M11 7H21M3 17H13M17 17H21M7 5H11V9H7ZM13 15H17V19H13Z',menu:'M3 5H21M3 12H21M3 19H21',bolt:'M14 2L4 14H11L10 22L20 9H13Z',arrow:'M3 12H21M14 5L21 12L14 19'}
function icon(k,size=18,fill=false){return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.85" fill="'+(fill?'currentColor':'none')+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'}
const robot=`<svg class="robot" viewBox="0 0 200 145" aria-label="JavaTrail robot waving" role="img"><defs><linearGradient id="mint" x2=".3" y2="1"><stop stop-color="#ebfff9"/><stop offset="1" stop-color="#60dbb9"/></linearGradient></defs><ellipse cx="98" cy="136" rx="62" ry="6" fill="#c8eae1"/><g stroke="#153b42" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" fill="url(#mint)"><path d="M94 27V12"/><circle cx="94" cy="9" r="6" fill="#14c79a"/><rect x="64" y="117" width="24" height="18" rx="7"/><rect x="103" y="117" width="24" height="18" rx="7"/><path d="M63 90Q40 92 42 116Q51 128 57 112L68 104Z"/><path d="M123 93Q147 100 154 78L166 83Q162 117 126 112Z"/><path d="M151 84Q140 74 145 70Q149 67 154 73L155 61Q158 55 162 61L163 71L170 64Q177 62 176 69L169 82Q162 90 151 84Z"/><rect x="60" y="74" width="70" height="50" rx="16"/><rect x="35" y="44" width="120" height="27" rx="10" fill="#1ebc96"/><rect x="44" y="22" width="102" height="66" rx="23"/><rect x="53" y="32" width="84" height="46" rx="16" fill="#142e3a"/><path stroke="#6cffe0" stroke-width="6" d="M75 49V56M115 49V56"/><path fill="none" stroke="#6cffe0" d="M88 59Q95 67 102 59"/><path d="M87 99L81 104L87 109M103 99L109 104L103 109M97 97L93 111"/><path stroke="#13b890" d="M19 41V55M12 48H26M171 22V32M166 27H176M181 101V111M176 106H186"/></g></svg>`
let data={id:0,done:[],saved:[],passed:[]},page='Learn',lesson,choice,step,steps,code,timer,answer,openGroups=new Set()
try{Object.assign(data,JSON.parse(localStorage.getItem('trail1')))}catch{}
function save(){try{localStorage.setItem('trail1',JSON.stringify(data))}catch{}}
function toggleMenu(){document.body.classList.toggle('drawer')}
$('menu').innerHTML=icon('menu',22);$('searchbox').insertAdjacentHTML('afterbegin',icon('search'));$('search').oninput=sidebar
function topbar(){
$('nav').innerHTML=['Roadmap','Learn','Input lab','Practice','Bookmarks'].map(k=>`<button class="${page===k?'active':''}" onclick="view('${k}')">${icon(k)}${k}</button>`).join('')
let n=Math.round(data.done.length/course.length*100)
$('progress').innerHTML=`<span class="ring" style="background:conic-gradient(#009d74 ${n}%,#e3ebe9 0)"></span>${n}% complete`
}
function sidebar(){
let q=$('search').value.toLowerCase().trim()
$('list').innerHTML=groups.map((g,i)=>{
let items=g.items.filter(l=>(l.title+' '+g.name+' '+l.info).toLowerCase().includes(q)),open=q||openGroups.has(i)
return !items.length?'':`<section class="group ${open?'open':''}"><button aria-expanded="${!!open}" onclick="fold(${i})"><span class="num">${String(i+1).padStart(2,'0')}</span>${g.name}${icon(open?'up':'down',16)}</button>${open?'<div class="topics">'+items.map(l=>`<button class="topic ${page==='Learn'&&lesson===l?'selected':''}" onclick="go(${l.id})">${data.done.includes(l.id)?icon('check',15):'<span class="dot"></span>'}${l.title}</button>`).join('')+'</div>':''}</section>`}).join('')||'<p>No matching lesson. Try “loops” or “arrays”.</p>'
}
function fold(i){$('search').value='';openGroups.has(i)?openGroups.delete(i):openGroups.add(i);sidebar()}
function go(id){
clearInterval(timer);lesson=course[id];data.id=id;save();choice=lesson.options[0];answer=null;page='Learn';document.body.classList.remove('drawer');$('search').value='';openGroups=new Set([groups.indexOf(lesson.group)]);sidebar();topbar()
let g=lesson.group
$('main').innerHTML=`<div class="crumb"><button onclick="roadmap()">Roadmap</button>${icon("right",14)}<b>${g.name}</b>${icon('right',14)}Lesson ${g.items.indexOf(lesson)+1} of ${g.items.length}</div>
<div class="row"><h1>${lesson.title}</h1><span class="pill">${g.level}</span><button id="mark" class="plain" aria-label="Bookmark lesson" onclick="bookmark()"></button></div><p>${esc(lesson.info)}</p>
${inputLink(id)!==undefined?'<button class="inlink" onclick="inputHome('+inputLink(id)+', \''+(id===11?'while':id===12?'do-while':'for')+'\')">'+icon('code')+' Try your own input step by step '+icon('arrow')+'</button>':''}
<div class="grid ${lesson.test?"advanced":""}"><section class="panel editor"><div class="cardhead">${icon('code',21)} Main.java<button onclick="copyCode(this)" aria-label="Copy code">${icon('copy',17)} Copy</button></div><div class="source" id="source"></div><div class="controls"><button class="primary" id="run" onclick="run()"></button><button class="reset" onclick="resetDemo()">${icon('reset',16)} Reset</button></div></section>
<section class="panel"><div class="cardhead">${icon('eye',21)}Visual walkthrough</div><div class="stage" id="stage" aria-live="polite"></div><div class="controls"><small id="counter"></small><div class="actions"><button id="prev" aria-label="Previous step" class="outline" onclick="move(-1)">${icon('left',16)} Back</button><button class="primary" id="next" onclick="move(1)"></button></div></div></section></div>
<section class="panel block"><div class="row"><span class="iconbg">${icon('sliders',20)}</span><h2>Try it yourself</h2><small>Interactive demo</small></div>
<div class="inputrow"><label for="pick">${lesson.label}</label>${id===0?'<input style="width:200px;border:1px solid #ccd9d7;padding:9px;border-radius:8px" id="pick" maxlength="32" value="Hello, World!" oninput="change(this.value)">':'<select id="pick" onchange="change(this.value)">'+lesson.options.map(o=>'<option>'+esc(o)+'</option>').join('')+'</select>'}<span>Change the ${lesson.label.toLowerCase()} and run the example.</span></div>
<details><summary>How to run this in Java</summary><p>${lesson.test?'Download the complete program in the implementation section below. Run java Main.java with JDK 21. The visual walkthrough is a guided simulation.':id===0?'Install a JDK, save the code as Main.java, then run javac Main.java followed by java Main in your terminal.':'This guided simulation illustrates a Java 21 snippet. For local practice, place statements inside main, methods inside a class, and imports above the class. Supply any example variables, libraries and resources described in the walkthrough.'}</p></details></section>
${lesson.test?labView(lesson):''}<section id="quiz" class="panel block"></section>${lesson.test?coding(lesson):'<section class="panel block"><h2>Practice challenge</h2><p>'+esc(lesson.task)+'</p></section>'}
<div class="foot"><button class="outline" onclick="go(${id-1})" ${id?'':'disabled'}>${icon('left',15)} Previous</button><button class="primary" onclick="complete()">${id===course.length-1?'View progress':data.done.includes(id)?'Next lesson':'Complete & continue'} ${icon('arrow')}</button></div>`
mark();resetDemo();quiz();window.scrollTo(0,0)
let selected=document.querySelector('.selected');if(selected) $('list').parentNode.scrollTop=Math.max(0,selected.offsetTop-310)
}
function mark(){let b=data.saved.includes(lesson.id);$('mark').innerHTML=icon('Bookmarks',20,b);$('mark').classList.toggle('saved',b);$('mark').setAttribute('aria-pressed',b)}
function bookmark(){let a=data.saved,i=a.indexOf(lesson.id);i<0?a.push(lesson.id):a.splice(i,1);save();mark()}
function complete(){if(!data.done.includes(lesson.id))data.done.push(lesson.id);save();lesson.id===course.length-1?view('Progress'):go(lesson.id+1)}
function highlight(s){return s.split(/(\/\/.*|"(?:\\.|[^"\\])*"|'[^']*'|\b(?:public|private|static|void|class|int|long|double|return|boolean|char|if|else|for|while|do|try|catch|finally|throw|new|var|record|enum|interface|extends|abstract|final|switch|case|default|true|false|null|break|continue|package|import)\b|\b\d+\b|\b\w+(?=\())/g).map((v,i)=>i%2?`<span class="${v.startsWith('//')?'cm':/["']/.test(v)?'st':/^\d/.test(v)?'nm':s.includes(v+'(')?'fn':'kw'}">${esc(v)}</span>`:esc(v)).join('')}
function change(x){choice=x;resetDemo()}
function resetDemo(){clearInterval(timer);timer=null;[code,steps]=lesson.build(lesson.id?choice:choice.replaceAll('\\','\\\\').replaceAll('"','\\"'));if(!lesson.id)steps[2][3]=[choice];step=-1;paint()}
function paint(){
let first=!lesson.id,preview=step<0,[ln,h,n,vs]=steps[preview?steps.length-1:step]
$('source').innerHTML=code.split('\n').map((v,i)=>`<div class="line ${!preview&&ln===i+1?'on':''}"><i>${i+1}</i><span>${highlight(v)}</span></div>`).join('')
if(lesson.test){let src=$('source'),on=src.querySelector('.on');src.scrollTop=on?Math.max(0,on.offsetTop-src.clientHeight/2):0}
$('run').innerHTML=icon('play',16,true)+(timer?'Pause':'Run demo')
$('counter').textContent=preview?'Preview · '+steps.length+' steps':'Step '+(step+1)+' of '+steps.length
$('prev').disabled=step<0;$('next').innerHTML=step===steps.length-1?'Replay '+icon('reset',15):'Next step '+icon('right',15)
$('stage').innerHTML=first&&(preview||step===2)?`<div class="bubble animate" style="max-width:100%;overflow-wrap:anywhere;white-space:pre-wrap">${esc(choice)||' '}</div>${robot}${preview?'':'<p>'+esc(n)+'</p>'}`:`<div class="stepname">${preview?'Result preview':esc(h)}</div>${diagram(lesson.id,preview?steps.length-1:step,vs)}<div class="values animate" style="display:${lesson.id===25||([56,57].includes(lesson.id)&&step>=0&&step<steps.length-1)?'none':'flex'}">${vs.map((v,i)=>`<span class="cell ${String(v).startsWith('[')?'focus':''}">${esc(v)}</span>${i===vs.length-1||vs.length>4?'':icon('arrow',16)}`).join('')}</div><p>${esc(n)}</p>`
}
function move(d){clearInterval(timer);timer=null;step=step+d>=steps.length?0:Math.max(-1,step+d);paint()}
function run(){if(timer){clearInterval(timer);timer=null;paint();return}if(step===steps.length-1||step<0)step=0;timer=setInterval(()=>{step++;if(step===steps.length-1){clearInterval(timer);timer=null}paint()},2100);paint()}
async function copyCode(btn){let copied=page==='Input lab'?code:lesson.test?program(lesson,true):code;try{await navigator.clipboard.writeText(copied);btn.textContent='Copied';setTimeout(()=>btn.innerHTML=icon('copy',17)+' Copy',1500)}catch{let r=document.createElement('textarea');r.value=copied;btn.parentNode.after(r);r.select();btn.textContent='Select & copy';r.onblur=()=>{r.remove();btn.textContent='Copy'}}}
function quiz(){let l=lesson,idx=l.answers.map((_,i)=>i),offset=(l.id*7+2)%idx.length;idx=idx.slice(offset).concat(idx.slice(0,offset))
$('quiz').innerHTML=`<div class="row"><span class="iconbg">${icon('bolt')}</span><h2>Quick check</h2><small>${data.passed.includes(l.id)?'Solved':'Choose one answer'}</small></div><strong>${esc(l.q)}</strong><div class="answers">${idx.map((v,i)=>`<button class="outline ${answer===v?v?'wrong':'correct':''}" onclick="pickAnswer(${v})"><b>${'ABC'[i]}</b>${esc(l.answers[v])}</button>`).join('')}</div>${answer==null?'':'<p role="status">'+(answer?'Try again. ':'Correct! ')+esc(l.why)+'</p>'}`}
function pickAnswer(v){answer=v;if(!v&&!data.passed.includes(lesson.id)){data.passed.push(lesson.id);save()}quiz()}
function view(k){if(k==='Input lab')return inputHome(inMode);if(k==='Roadmap')return roadmap();if(k==='Learn')return go(data.id);clearInterval(timer);page=k;topbar();sidebar();document.body.classList.remove('drawer');let a=k==='Bookmarks'?data.saved.map(id=>course[id]):[...course.slice(baseCount),...course.slice(0,baseCount)]
$('main').innerHTML='<div class="row"><h1>'+k+'</h1></div><p>'+(k==='Bookmarks'?'Select the bookmark icon in any lesson to save it here.':k==='Practice'?data.passed.length+' of '+course.length+' quick checks solved. Choose a challenge to open its question.':data.done.length+' of '+course.length+' lessons completed. Progress is saved in this browser.')+'</p>'+(k==='Progress'?groups.map(g=>{let left=g.items.filter(l=>!data.done.includes(l.id)),n=g.items.length-left.length;return `<button class="tile" onclick="go(${(left[0]||g.items[0]).id})"><div style="flex:1">${g.name} · ${n}/${g.items.length}<div class="track"><div style="width:${100*n/g.items.length}%"></div></div><small>${left.length?'Continue with '+left[0].title:'Completed · Review lessons'}</small></div>${icon('right')}</button>`}).join(''):a.map(l=>`<button class="tile" onclick="go(${l.id});${k==='Practice'?"$('quiz').scrollIntoView({block:'center'})":''}"><span class="num">${data.passed.includes(l.id)?'✓':l.id+1}</span><div>${l.title}<small>${esc(k==='Practice'?l.task:l.group.name)}</small></div>${icon('right')}</button>`).join(''));window.scrollTo(0,0)}
function diagram(id,idx,values){
const last=idx===steps.length-1
function slots(a,hot,dim=[]){return '<div class="slots">'+a.map((v,i)=>`<div><small>${i}</small><div class="cell ${hot.includes(i)?'focus':''}" style="opacity:${dim.includes(i)?.32:1}">${esc(v)}</div></div>`).join('')+'</div>'}
if(id===15)return slots([4,8,9],idx?[+choice]:[])
if(id===16)return '<div>'+[0,1].map(r=>'<div class="matrix"><small>Row '+r+'</small>'+slots(r?[5,7]:[2,3],idx&&r===+choice?last?[1]:[0,1]:[])+'</div>').join('')+'</div>'
if(id===18)return slots([... 'Java'],last?Array.from({length:+choice},(_,i)=>i):idx?[1]:[])
if(id===25)return '<div class="stack">'+values.map((v,i)=>'<div class="cell '+(i===values.length-1?'focus':'')+'">'+esc(v)+'</div>').join('')+'</div>'
if(id===56||id===57){let a=[2,4,6,8,10,13,15],vs=last?steps[idx-1][3]:values;return slots(a,[vs.findIndex(x=>String(x).includes('['))],vs.flatMap((v,i)=>v==='·'?[i]:[]))}
if(id===53||id===54){
let nodes=id===53?[5,choice,8]:['A',choice,choice==='B'?'C':'B'],active=id===53?[-1,1,0,2][idx]:[0,0,1,2][idx]
return `<svg width="212" height="105" viewBox="0 0 212 105"><path d="M38 82L106 24L174 82" stroke="#75bca9" stroke-width="3" fill="none"/>${nodes.map((v,i)=>`<g transform="translate(${[106,38,174][i]} ${i?82:24})"><circle r="21" fill="${active===i?'#007c5d':'#ddf7ef'}" stroke="#74c4af"/><text text-anchor="middle" y="6" font-weight="bold" fill="${active===i?'white':'#05694f'}">${v}</text></g>`).join('')}</svg>`
}
if(id===51)return '<div style="display:grid;grid-template-columns:repeat('+choice+',14px);gap:4px">'+Array.from({length:choice*choice},(_,i)=>'<div style="width:14px;height:14px;border-radius:3px;background:'+(idx===2||idx===1&&i%choice===0?'#008967':'#cde7e2')+'"></div>').join('')+'</div>'
if(id===55&&idx>0)return slots(idx===1?[0,1]:[0,1,1,2,3,5,8].slice(0,+choice+1),last?[+choice]:[])
if([10,11,12,13,17,21,41,47,66].includes(id)&&idx>0&&values.every(v=>/^(\d+|[ab] = \d+)$/.test(v))){
let nums=values.map(v=>+String(v).split(' ').pop());return '<div class="bars">'+nums.map((v,i)=>'<div style="height:'+Math.max(4,v/Math.max(...nums,1)*75)+'px"></div>').join('')+'</div>'}
return ''
}
