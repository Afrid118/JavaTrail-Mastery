const sampleInput=['4\n10 20 30 40','5\n8 3 0 7 2','2 3\n10 20 30\n40 50 60']
const userInput=sampleInput.slice()
let inMode=0,inLoop='for',inTrace,inPos=0
const inputModes=['Loops','1D array','2D array']
const inputLink=id=>({6:0,10:0,11:0,12:0,13:2,15:1,16:2,17:1})[id]
function scanModel(mode,raw,kind='for'){
const matrix=mode===2,array=mode!==0,loop=array?'for':kind
const lines=[],line={}
function put(key,s){lines.push(s);line[key]=lines.length}
put('import','import java.util.*;')
put('class','public class Main {')
put('main','  public static void main(String[] args) {')
put('start','    Scanner sc = new Scanner(System.in);')
put('size','    int '+(matrix?'rows':'n')+' = sc.nextInt();')
if(matrix)put('cols','    int cols = sc.nextInt();')
if(array)put('alloc',matrix?'    int[][] a = new int[rows][cols];':'    int[] a = new int[n];')
else put('sum','    long sum = 0;')
if(loop!=='for')put('init','    int i = 0;')
if(loop==='do-while')put('guard','    if (n > 0) {')
const pad=loop==='do-while'?'      ':'    '
put('outer',pad+(loop==='for'?'for (int i = 0; i < '+(matrix?'rows':'n')+'; i++) {':loop==='while'?'while (i < n) {':'do {'))
if(matrix)put('inner','      for (int j = 0; j < cols; j++) {')
put('read',pad+'  '+(matrix?'  a[i][j]':array?'a[i]':'int x')+' = sc.nextInt();')
if(!array)put('add',pad+'  sum += x;')
if(matrix)put('endinner','      }')
if(loop!=='for')put('inc',pad+'  i++;')
put('end',pad+(loop==='do-while'?'} while (i < n);':'}'))
if(loop==='do-while')put('endguard','    }')
put('print','    System.out.println('+(matrix?'Arrays.deepToString(a)':array?'Arrays.toString(a)':'sum')+');')
put('close','  }');put('finish','}')
let tokens=raw.trim()?raw.trim().split(/\s+/):[],frames=[],result={lines,tokens,frames}
let state={p:0,vars:{},cells:[],cols:0,rows:0,focus:-1}
function frame(key,note,more={}){frames.push({...state,vars:{...state.vars},cells:state.cells.slice(),ln:line[key],note,...more})}
function read(key,name,max){
let t=tokens[state.p],v=Number(t)
if(t===undefined){frame(key,'Waiting for '+name+'. Add one more integer in the input box. Scanner waits while the input stream stays open.',{stop:'Waiting for input'});return null}
if(!/^[+-]?\d+$/.test(t)||v< -2147483648||v>2147483647){frame(key,'Scanner cannot read token '+(state.p+1)+' as an int. Replace it with a whole number from −2147483648 to 2147483647.',{stop:'InputMismatchException'});return null}
if(max&&(v<0||v>max)){frame(key,'Choose '+name+' between 0 and '+max+' for this visualization. This display limit keeps each step readable.',{stop:'Check the size'});return null}
state.p++
if(max)state.vars[name]=v
else if(array)state.cells[state.focus]=v
else state.vars.x=v
frame(key,'Read token '+state.p+' and store '+v+' in '+name+'.',{consumed:state.p-1})
return v
}
frame('start','Scanner reads from System.in. Each nextInt() takes one whole number. Spaces and new lines both separate numbers.')
let n=read('size',matrix?'rows':'n',matrix?6:20)
if(n===null)return result
let cols=matrix?read('cols','cols',6):1
if(cols===null)return result
if(array){
state.cols=matrix?cols:n;state.rows=matrix?n:1
state.cells=Array(n*cols).fill(null)
frame('alloc','Java creates '+state.cells.length+' integer slots. Each starts at zero. Dotted borders show slots that have not received input yet.',{allocated:true})
}else{state.vars.sum=0;frame('sum','Start the running total at zero. The first number controls the loop and is excluded from the sum.')}
if(loop!=='for'){state.vars.i=0;frame('init','Start the counter at zero.')}
if(loop==='do-while')frame('guard',n?'The count is positive, so enter the do-while loop.':'Skip the do-while loop to avoid reading a value for an empty input.')
for(let i=0;i<n;i++){
state.vars.i=i;state.focus=matrix?-1:i
frame('outer',loop==='do-while'?'Enter the loop body with i = '+i+'.':i+' < '+n+' is true. '+(matrix?'Start row '+i+' and reset j to zero.':'Read the next value.'))
for(let j=0;j<cols;j++){
state.focus=i*cols+j
if(matrix){state.vars.j=j;frame('inner',j+' < '+cols+' is true. Select row '+i+', column '+j+'.')}
let x=read('read',matrix?'a['+i+']['+j+']':array?'a['+i+']':'x')
if(x===null)return result
if(!array){let prev=state.vars.sum;state.vars.sum+=x;frame('add',prev+' + ('+x+') = '+state.vars.sum+'. The next iteration uses this updated sum.')}
}
state.focus=-1
if(matrix){state.vars.j=cols;frame('inner',cols+' < '+cols+' is false. Row '+i+' is complete.');delete state.vars.j}
if(!array)delete state.vars.x
if(loop!=='for'){state.vars.i=i+1;frame('inc','Increase i by one. It is now '+(i+1)+'.')}
if(loop==='do-while')frame('end',(i+1)+' < '+n+' is '+(i+1<n)+'. '+(i+1<n?'Repeat the body.':'Exit the loop.'))
}
if(loop!=='do-while'){state.vars.i=n;frame('outer',n+' < '+n+' is false. Stop reading values.')}
if(loop==='for')delete state.vars.i
let output=matrix?'['+Array.from({length:n},(_,i)=>'['+state.cells.slice(i*cols,i*cols+cols).join(', ')+']').join(', ')+']':array?'['+state.cells.join(', ')+']':String(state.vars.sum)
frame('print','Print '+(array?'the completed array':'the final sum')+'. '+(tokens.length>state.p?(tokens.length-state.p)+' extra token(s) remain unread.':'All input has been consumed.'),{output})
return result
}
function inputHome(mode=0,kind=inLoop){
clearInterval(timer);timer=null;inMode=mode;inLoop=kind;page='Input lab';topbar();sidebar();document.body.classList.remove('drawer')
$('main').innerHTML=`<div class="crumb"><button onclick="roadmap()">Roadmap</button>${icon('right',15)} Java input</div>
<div class="row"><h1>How Java reads input</h1></div>
<p>Enter numbers as you would in a coding test. Watch each <code>nextInt()</code> move a number from the console into memory.</p>
<div class="tabs scannerTabs">${inputModes.map((t,i)=>`<button class="${i===mode?'chosen':''}" onclick="inputHome(${i})">${t}</button>`).join('')}</div>
<section class="panel block entry">
<div class="bar"><label for="stdin"><b>Console input</b></label>${mode===0?`<select aria-label="Loop type" onchange="inputHome(0,this.value)">${['for','while','do-while'].map(k=>'<option '+(k===kind?'selected':'')+'>'+k+'</option>').join('')}</select>`:'<small>Scanner.nextInt()</small>'}</div>
<div class="inrow"><textarea id="stdin" maxlength="640" spellcheck="false" aria-label="Console input" oninput="inputEdit()">${esc(userInput[mode])}</textarea><div><b>${['Count, then numbers','Length, then elements','Rows, columns, then elements'][mode]}</b><p>${['Enter n from 0 to 20, followed by n integers. Each loop adds one number to sum.','Enter n from 0 to 20, followed by n integers. The first element goes into a[0].','Enter rows and columns from 0 to 6, then fill each row from left to right. For a 2 × 3 matrix, enter six values.'][mode]}</p><button onclick="fillInput(true)">Load example</button> · <button onclick="fillInput(false)">Clear</button></div></div>
<form class="actions oneRead" onsubmit="event.preventDefault();sendInteger()"><input id="singleInt" placeholder="Type one integer" aria-label="Type one integer" required maxlength="12" autocomplete="off"><button class="outline" id="sendOne">Enter number</button><small>Clear the sample to enter numbers one at a time.</small></form>
<div class="tokenLine" id="tokens"></div><div id="inStatus"></div></section>
<div class="bar incontrol"><div class="actions"><button class="primary" id="playIn" onclick="autoInput()"></button><button class="outline" onclick="stepInput(0,true)" aria-label="Reset walkthrough">${icon('reset',16)}</button></div><small id="inCount"></small><div class="actions"><button class="outline" id="inBack" onclick="stepInput(-1)">Back</button><button class="primary" id="inNext" onclick="stepInput(1)">Next step ${icon('right',14)}</button></div></div>
<div class="grid advanced inputgrid"><section class="panel editor"><div class="cardhead">${icon('code')} Main.java<button onclick="copyCode(this)">${icon('copy',16)} Copy</button></div><div id="source" class="source"></div></section>
<section class="panel"><div class="cardhead">${icon('eye')} Memory & output</div><div id="mem" aria-live="polite"></div></section></div>
<div class="bar wrap"><button class="outline" onclick="go(6)">Scanner lesson</button><button class="primary" onclick="go(${mode===2?16:mode===1?15:kind==='for'?10:kind==='while'?11:12})">Open ${inputModes[mode]} lesson ${icon('arrow')}</button></div>`
inTrace=null;inputEdit();window.scrollTo(0,0)
}
function fillInput(sample){$('stdin').value=sample?sampleInput[inMode]:'';inTrace=null;inputEdit();$(sample?'stdin':'singleInt').focus()}
function sendInteger(){
const el=$('singleInt'),raw=$('stdin'),v=el.value.trim()
if(!/^[+-]?\d+$/.test(v)||Number(v)<-2147483648||Number(v)>2147483647){$('inStatus').textContent='Enter one valid 32-bit integer.';return}
const old=inTrace.frames.at(-1)
if(old.stop!=='Waiting for input')return
raw.value=(raw.value.trim()+' '+v).trim()
el.value=''
inputEdit()
let idx=inTrace.frames.findIndex(f=>f.consumed===old.p)
inPos=idx<0?inTrace.frames.length-1:idx
paintInput();el.focus()
}
function inputEdit(){
clearInterval(timer);timer=null
const old=inTrace?.frames[inPos]
userInput[inMode]=$('stdin').value
const next=scanModel(inMode,userInput[inMode],inLoop)
inPos=old?.stop&&next.tokens.slice(0,old.p).join(' ')===inTrace.tokens.slice(0,old.p).join(' ')?Math.max(0,inPos-1):0
inTrace=next;code=next.lines.join('\n');paintInput()
}
function stepInput(by,reset=false){
clearInterval(timer);timer=null
inPos=reset?0:Math.max(0,Math.min(inTrace.frames.length-1,inPos+by));paintInput()
}
function autoInput(){
const bar=document.querySelector('.incontrol')
if(bar && bar.getBoundingClientRect().top>window.innerHeight*0.45)window.scrollBy(0,bar.getBoundingClientRect().top-190)
if(timer){stepInput(0);return}
if(inPos===inTrace.frames.length-1)inPos=0
timer=setInterval(()=>{inPos++;if(inPos===inTrace.frames.length-1){clearInterval(timer);timer=null}paintInput()},1250)
paintInput()
}
function paintInput(){
const {frames,tokens,lines}=inTrace,f=frames[inPos],end=frames.at(-1),last=f===end
$('sendOne').disabled=end.stop!=='Waiting for input'
$('singleInt').disabled=$('sendOne').disabled
$('playIn').innerHTML=timer?'Pause':last?'Replay':icon('play',14,true)+' Run'
$('inBack').disabled=inPos===0;$('inNext').disabled=last
$('inCount').textContent=(inPos+1)+' / '+frames.length
$('tokens').innerHTML=tokens.map((t,i)=>`<span class="${f.consumed===i?'taken':i<f.p?'used':i===f.p&&!last?'nextToken':''}">${esc(t)}</span>`).join('')||'<small>No numbers yet</small>'
$('inStatus').textContent=end.stop?end.note:tokens.length>end.p?(tokens.length-end.p)+' extra number(s) will remain unread.':'Ready. '+end.p+' integers will be read, including the size input.'
$('inStatus').className=end.stop?'alert':''
$('source').innerHTML=lines.map((s,i)=>`<div class="line ${f.ln===i+1?'on':''}"><i>${i+1}</i><span>${highlight(s)}</span></div>`).join('')
let src=$('source'),current=src.querySelector('.on');if(current)src.scrollTop=Math.max(0,current.offsetTop-src.clientHeight/2)
let grid=''
if(f.cells.length){
grid='<div class="slotGrid" style="--col:'+Math.min(6,f.cols)+'">'+f.cells.map((v,k)=>`<div class="slot ${v===null?'emptySlot':''} ${k===f.focus?'chosenSlot':''}"><small>[${inMode===2?Math.floor(k/f.cols)+']['+k%f.cols:k}]</small><b>${v??0}</b></div>`).join('')+'</div>'
}
$('mem').innerHTML=`<div class="readline"><b>${f.stop||('Line '+f.ln)}</b><small>${f.p} of ${tokens.length} read</small></div><p>${esc(f.note)}</p><div class="vars">${Object.entries(f.vars).map(([k,v])=>'<code>'+k+' = '+v+'</code>').join('')}</div>${grid}${f.output!==undefined?'<small>Console output</small><pre>'+esc(f.output)+'</pre>':!inMode?'<div class="tokenLine">'+tokens.slice(1,f.p).map(t=>'<span>'+esc(t)+'</span>').join('')+'</div>':''}`
}
