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
 let toggles=0
 if(mode>=16){
   const rec=new E(mode===17?'Recents':'Недавние'),all=links.slice()
   rec.querySelector=()=>null
   rec.attr['aria-expanded']=String(mode===17)
   if(mode!==17)links.length=0
   rec.onclick=()=>{
     toggles++
     if(rec.attr['aria-expanded']==='true'){links.length=0;rec.attr['aria-expanded']='false'}
     else{rec.attr['aria-expanded']='true';setImmediate(()=>links.push(...all))}
   }
   const elements=doc[':is(nav,aside,[role=navigation],#stage-slideover-sidebar,#sidebar,[data-testid="sidebar"]) *']=[rec]
   if(mode>=18){
     delete rec.attr['aria-expanded']
     rec.matches=()=>false
     rec.tagName='DIV'
     const label=new E('Недавние')
     label.tagName='SPAN';label.parentElement=rec;label.contains=()=>false
     label.querySelector=()=>null;label.onclick=()=>rec.click()
     elements.push(label)
     if(mode===19)elements.length=0
     if(mode===20)rec.onclick=()=>{}
     if(mode===21)label.closest=rec.closest=()=>new E()
   }
 }
 eval(fs.readFileSync('extension/panel.js','utf8'))
 if(mode>=16){
   await map['#scan'].onclick()
   if(mode>=19){
     assert.match(map['#msg'].textContent,mode===20?/ссылки не появились/:/Заголовок не найден/)
     assert.equal(result.length,0);assert.equal(toggles,0);return
   }
   assert.equal(toggles,mode===17?0:2)
   assert.equal(links.length,mode===17?3:0)
   assert.equal(result.length,0)
 }
 root.querySelector('#files').checked=!!mode&&mode!==8;map['#normal'].click();map['#all'].click();console.log(map['#count'].textContent);map['#go'].click();
 if(mode===14||mode===15){
   assert(!map['#back'].hidden && !map['#files'].disabled)
   map['#files'].checked=false;map['#files'].onchange({isTrusted:true})
   assert.match(map['#go'].textContent,/keeping files|без удаления файлов/)
   if(mode===14)map['#back'].click();else listener({key:'Escape',preventDefault(){},stopPropagation(){}})
   assert(map['#back'].hidden);assert.equal(result.length,0);assert(!map['#files'].checked)
   assert.match(map['#count'].textContent,/Выбрано 2|Selected: 2/)
   map['#go'].click();map['#files'].checked=true;map['#files'].onchange({isTrusted:true})
   assert.match(map['#go'].textContent,/including files|с файлами/)
 }
 if(mode===10)map['#files'].checked=!map['#files'].checked;
 if(mode===11)map['#lock'].checked=!map['#lock'].checked;
 if(mode===12)links[0].pathname='/g/g-p-protected/c/0';
 if(mode===13)map['#go'].onclick({isTrusted:false});else map['#go'].click()
 for(let j=0;j<600;j++)await new Promise(r=>setImmediate(r))
 if(mode>=16)assert.equal(toggles,mode===17?0:4)
 console.log(mode,result,map['#msg'].textContent);assert.deepEqual(result,mode>=14?[true,true]:mode===12?[true]:mode>=10?[]:mode===8?[false,false]:mode===9?[]:mode===3?[true]:mode===2||mode===6?[]:[!!mode,!!mode])
}
(async()=>{for(let m=0;m<22;m++)await test(m)})()
