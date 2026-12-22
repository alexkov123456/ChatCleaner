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
 let a=new E('Test'+i);a.origin=location.origin;a.pathname=i===2?'/g/g-p/c/3':'/c/'+i;links.push(a)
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
let y=new E('Удалить чат');y.disabled=true;setImmediate(()=>setImmediate(()=>y.disabled=false));d.button=[y,cancel];if(mode===5&&i===0)setImmediate(()=>{y.closest=()=>y;listener({isTrusted:true,target:y});y.click()});y.onclick=()=>{result.push(c.checked);a.getClientRects=()=>[];doc[key]=[]}}
 }}

 const storage=new Map()
 global.localStorage={getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)}
 const start=()=>{root=new E();map={'#cc2026':false};eval(fs.readFileSync('extension/panel.js','utf8'))}
 const change=v=>{map['#lang'].value=v;map['#lang'].onchange()}
 start();assert.equal(map['#lang'].value,'auto')
 map['#normal'].click();map['#all'].click();map['#q'].value='Test0'
 change('en');assert.equal(map['#go'].textContent,'Review selection')
 assert.equal(map['#q'].value,'Test0');assert.match(map['#count'].textContent,/Selected: 2/)
 map['#go'].click();change('ru');assert.match(map['#go'].textContent,/Удалить безвозвратно/)
 change('en');assert.match(map['#go'].textContent,/Permanently delete/)
 start();assert.equal(map['#lang'].value,'en');assert.equal(map['#go'].textContent,'Review selection')
 change('auto');assert.equal(map['#go'].textContent,'Проверить список')
 doc.documentElement.lang='en-US';start();change('ru');assert.equal(map['#go'].textContent,'Проверить список')
 change('auto');assert.equal(map['#go'].textContent,'Review selection')
 assert.equal(result.length,0);console.log('Language switching OK')
}
test(0)
