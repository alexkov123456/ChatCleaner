const assert=require('assert'),fs=require('fs');
global.window=global.top=global;global.location={origin:'https://chatgpt.com',pathname:'/'};global.getComputedStyle=()=>({visibility:'visible'});let listener;global.addEventListener=(type,fn)=>listener=fn;global.removeEventListener=()=>{};global.MouseEvent=class{};global.setTimeout=fn=>setImmediate(fn)
class E{
 constructor(t=''){this.value='';this.isConnected=true;this.innerText=t;this.getClientRects=()=>[1];this.attr={};this.children=[]}
 append(...c){this.children.push(...c)}replaceChildren(){this.children=[]}
 remove(){}attachShadow(){return root}getClientRects(){return [1]}hasAttribute(s){return s in this.attr}getAttribute(s){return this.attr[s]}
 querySelector(s){return map[s]??=new E()}
 querySelectorAll(s){return this[s]||[]}
 matches(){return true}closest(){return false}contains(){return true}scrollIntoView(){}dispatchEvent(){}click(){this.onclick({isTrusted:true})}
}
let root,map;
async function test(mode){
 root=new E();map={'#cc2026':false}
 let doc=global.document=new E(),result=[];doc.documentElement={lang:'ru-RU'};doc.body=new E();doc.createElement=()=>new E()
 let links=doc['nav a[href],aside a[href]']=[]
 for(let i=0;i<3;i++){
 let a=new E('Test'+i);a.origin=location.origin;a.pathname=i===2?'/g/g-p-abcdef1234567890abcdef1234567890/c/3':'/c/'+i;links.push(a)
 let row=a;for(let j=0;j<4;j++){row=row.parentElement=new E();row['a[href*="/c/"]']=[a]}
 let b=new E();row['button[aria-haspopup=menu]']=mode===2?[]:[b];b.attr['aria-label']='Действия чата'
 b.onclick=()=>{b.attr['aria-expanded']='true';let m=new E();doc['[role=menu]']=[m];let del=new E('Удалить');m['[role=menuitem]']=[new E('Закрепить'),new E('Переместить в проект'),del]
 del.onclick=()=>{doc['[role=menu]']=[];let d=new E('Удалить чат? Также удалить файлы');let key='[role=dialog],[role=alertdialog],dialog[open]';doc[key]=[d];if(mode===4||mode===6){let orig=a;a=new E(mode===6?'Other':orig.innerText);a.origin=orig.origin;a.pathname=orig.pathname;links[links.indexOf(orig)]=a;}let c=new E();c.checked=true;c.onclick=()=>c.checked=!c.checked;c.getClientRects=()=>[];d['input[type=checkbox]']=mode===3&&i===0?[]:[c];
let cancel=new E('Отмена');cancel.onclick=()=>doc[key]=[];
let ui=new E();Object.defineProperty(ui.attr,'aria-checked',{get:()=>String(c.checked)});ui.onclick=c.onclick;
if(i===1){d['[role=checkbox],[role=switch],[aria-checked],[data-state=checked],[data-state=unchecked],[data-checked],[aria-pressed]']=[ui];if(mode===1)d['input[type=checkbox]']=[]}
if(mode>=7){
let label=new E('Также удалить файлы');label.control=ui;d.label=[label];
let icon=new E();Object.defineProperty(icon.attr,'data-state',{get:()=>mode===9?'unchecked':c.checked?'checked':'unchecked'});
d['[role=checkbox],[role=switch],[aria-checked],[data-state=checked],[data-state=unchecked],[data-checked],[aria-pressed]']=[ui,icon];}
let y=new E('Удалить чат');y.disabled=true;setImmediate(()=>setImmediate(()=>y.disabled=false));d.button=[y,cancel];if(mode===5&&i===0)setImmediate(()=>{y.closest=()=>y;listener({isTrusted:true,target:y});y.click()});y.onclick=()=>{result.push(i);a.getClientRects=()=>[];doc[key]=[]}}
 }}


const mem=new Map()
global.localStorage={getItem:k=>mem.get(k),setItem:(k,v)=>mem.set(k,v),removeItem:k=>mem.delete(k)}

const g='g-p-abcdef1234567890abcdef1234567890';
mem.set('ChatCleaner.v19.label.'+g.slice(4),'Устаревшая метка')
let button=new E('Проект')
button.__reactFiber$demo={memoizedProps:{projects:[{id:g,name:'Пример'}]}}
let sel='nav button,aside button,nav [role=button],aside [role=button],nav a,aside a,nav [data-testid],aside [data-testid]'
doc[sel]=[button]
const boot=()=>{root=new E();map={'#cc2026':false};eval(fs.readFileSync('extension/panel.js','utf8'))}
const heading=()=>map.main.children[0].children[0].textContent

doc[sel]=[];links.length=0;let attempts=0,now=Date.now();Date.now=()=>now
function add(i,old){
 const id=String(i).padStart(32,'0'),a=new E('Чат '+i)
 a.origin=location.origin;a.pathname='/g/g-p-'+id+'/c/'+i;links.push(a)
 if(old)mem.set('ChatCleaner.v19.heading.'+id,'Проект '+i)
}
for(let i=1;i<=10;i++)add(i,true)
doc.createElement=t=>{let e=new E();if(t==='iframe'){attempts++;e.style={};e.setAttribute=()=>{};Object.defineProperty(e,'contentDocument',{get:()=>{const d=new E();d.location=new URL(e.src);d['main h1,main [role=heading][aria-level="1"]']=[{textContent:'Новое '+e.src.slice(-10,-8)}];return d}})}return e}
const flush=async()=>{for(let j=0;j<90;j++)await new Promise(r=>setImmediate(r));console.log(map['#info'].textContent)}
boot();await flush();assert.equal(attempts,0)
now+=6*86400000;boot();await flush();assert.equal(attempts,0)
add(11,false);boot();await flush();assert.equal(attempts,1)
now+=86400000;boot();await flush();assert.equal(attempts,11)
map['#names'].click();await flush();assert.equal(attempts,22)
boot();await flush();assert.equal(attempts,22)
}
test(0)
