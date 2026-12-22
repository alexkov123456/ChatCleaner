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
 let a=new E('Test'+i);a.origin=location.origin;a.pathname=i===2?'/g/g-p-abcdef123456/c/3':'/c/'+i;links.push(a)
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
 eval(fs.readFileSync('extension/panel.js','utf8'))

 root.querySelector('#files').checked=true
 map['#both'].click();map['#all'].click();assert.match(map['#count'].textContent,/Выбрано 2 · из проектов 0/)
 map['#none'].click();map['#projects'].click()
 const box=()=>map.main.children[1].children[0]
 assert(box().disabled)
 const lock=map['#lock']
 function select(){lock.checked=false;lock.onchange();assert(!box().disabled);box().checked=true;box().onchange()}
 select();assert.match(map['#count'].textContent,/из проектов 1/)
 lock.checked=true;lock.onchange();assert(!box().checked)
 select();map['#go'].click()
 if(mode===1)links[2].pathname='/g/g-p-other/c/3'
 map['#go'].click()
 for(let j=0;j<600;j++)await new Promise(r=>setImmediate(r))
 assert.deepEqual(result,mode===1?[]:[2]);assert(lock.checked);console.log(result,map['#msg'].textContent)
}
(async()=>{await test(0);await test(1)})()
