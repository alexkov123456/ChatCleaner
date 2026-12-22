(() => {
 if(location.origin!=='https://chatgpt.com'||window!==top||!document.body)return 'unsupported';
 const previous=document.querySelector('#cc2026');
 if(previous){
   const closeButton=previous.shadowRoot?.querySelector('#close');
   if(!closeButton||closeButton.disabled)return 'busy';
   closeButton.click();return 'closed';
 }
 const host=document.createElement('div'); host.id='cc2026';
 document.body.append(host);
 const hint=document.querySelector('nav button[aria-label^="Действия ч"],aside button[aria-label^="Действия ч"],nav button[aria-label^="Chat actions"],nav button[aria-label^="Open conversation options"]')?.getAttribute('aria-label');
 const language=typeof hint==='string'&&hint?(/^Действия/.test(hint)?'ru':'en'):(document.documentElement?.lang||globalThis.navigator?.language||'ru').toLowerCase();
 const languageKey='ChatCleaner.panelLanguage';
 let preference='auto';
 try{const saved=localStorage.getItem(languageKey);if(['ru','en'].includes(saved))preference=saved}catch{}
 const englishUI=()=>preference==='auto'?!/^ru(?:-|$)/.test(language):preference==='en';
 let english=englishUI();
 const tr=(ru,en)=>english?en:ru;
 const root=host.attachShadow({mode:'open'});
 root.innerHTML=`<style>
 :host{all:initial;color-scheme:light dark}
 section{--bg:#fff;--fg:#1b2326;--sub:#596466;--line:#dfe4e4;--soft:#f3f6f5;--accent:#07695e;--tint:#e5f5ef;--warn:#b12237;position:fixed;top:3vh;right:12px;width:min(430px,calc(100vw - 24px));max-height:94vh;overflow:auto;overscroll-behavior:contain;display:flex;flex-direction:column;gap:10px;padding:16px;box-sizing:border-box;z-index:2147483647;border:1px solid var(--line);border-radius:16px;box-shadow:0 12px 48px #06182822;font:14px/1.4 "Segoe UI",sans-serif;background:var(--bg);color:var(--fg)}
 @media(prefers-color-scheme:dark){section{--bg:#1b2022;--fg:#f0f3f4;--sub:#b6c1c3;--line:#394345;--soft:#292f31;--accent:#81dbca;--tint:#153c34;--warn:#ae2640}}
 header,nav,.tools,h4,label,footer{display:flex;align-items:center;gap:7px}
 header,footer{justify-content:space-between}b{font-size:18px;letter-spacing:-.4px}small,#count,#msg,summary{font-size:12px;color:var(--sub)}
 button,input{font:inherit;color:inherit;accent-color:#087568}button,summary,label{cursor:pointer}
 button{background:transparent;border:0;border-radius:8px;padding:6px 8px;font-size:13px;font-weight:500}
 button:disabled{opacity:.48;cursor:default}button:enabled:hover,main label:hover{background:var(--soft)}
 :focus-visible{outline:2px solid var(--accent);outline-offset:1px}
 nav{background:var(--soft);border-radius:11px;padding:3px;gap:2px}
 nav button{flex:1}nav button.active,nav button.active:hover{background:var(--bg);color:var(--accent);box-shadow:0 1px 4px #0001;font-weight:600}
 #close{font-size:22px;padding:0 8px}#q{width:100%;box-sizing:border-box;background:var(--bg);border:1px solid var(--line);border-radius:9px;padding:9px 11px}
 .tools{flex-wrap:wrap;gap:2px;color:var(--accent)}details small{display:block;margin:4px 0}
 input[type=checkbox]{width:16px;height:16px;flex-shrink:0;margin:0}
 label{font-size:13px;padding:3px 4px;overflow-wrap:anywhere}main label{padding:9px 6px;border-radius:7px}
 main label:has(:checked){background:var(--tint)}main{min-height:110px;overflow:auto;overscroll-behavior:contain;border-block:1px solid var(--line);padding-block:5px}
 h4{margin:4px 0;padding:4px;font-size:13px;overflow-wrap:anywhere}h4 button:first-child{flex:1;text-align:left;font-weight:600;overflow-wrap:anywhere}
 progress{width:100%;height:5px;accent-color:#087568}#msg{white-space:pre-line;max-height:88px;overflow:auto}#msg:empty{display:none}
 footer{flex-wrap:wrap;position:sticky;bottom:0;background:var(--bg);padding-block:4px}#back{border:1px solid var(--line);font-weight:600;padding:10px 12px}#back:not([hidden])+#go{flex:1;min-width:170px}footer:has(#back:not([hidden])) #count{flex-basis:100%}#go,#stop{background:#09695e;color:white;font-weight:600;padding:10px 14px}#go.ready,#stop{background:var(--warn)}#go:enabled:hover,#stop:hover{filter:brightness(1.13)}
 header{flex-wrap:wrap}#lang{margin-left:auto;background:var(--soft);border:1px solid var(--line);border-radius:8px;color:var(--fg);font:inherit;font-size:13px;padding:5px 7px;cursor:pointer}
 [hidden]{display:none!important}
 </style><section aria-label="ChatCleaner">
 <header><b>ChatCleaner <small>3.2.4</small></b><select id="lang" aria-label="${tr('Язык панели','Panel language')}"><option id="auto" value="auto">${tr('Авто','Auto')}</option><option lang="ru" value="ru">Русский</option><option lang="en" value="en">English</option></select><button id="close"  aria-label="${tr('Закрыть','Close')}">×</button></header>
 <nav><button id="normal">${tr('Обычные','Regular')}</button><button id="projects">${tr('Проекты','Projects')}</button><button id="both">${tr('Все чаты','All chats')}</button></nav>
 <input id="q" type="search" aria-label="${tr('Поиск','Search')}" placeholder="${tr('Поиск по чату или проекту','Search chats or projects')}">
 <div class="tools"><button id="scan">${tr('Обновить список','Refresh list')}</button><button id="all">${tr('Выбрать обычные','Select regular')}</button><button id="none">${tr('Снять все','Clear selection')}</button></div>
 <label><input id="lock" type="checkbox" checked><span id="lockLabel">${tr('Защищать чаты проектов','Protect project chats')}</span></label>
 <details><summary>${tr('Проекты и сведения о загрузке','Projects and loading details')}</summary><div class="tools"><button id="names">${tr('Обновить названия проектов','Refresh project names')}</button><button id="fold">${tr('Свернуть все','Collapse all')}</button><button id="expand">${tr('Раскрыть','Expand all')}</button></div><small id="info"></small><small id="stats"></small></details>
 <main aria-label="${tr('Переписки','Chats')}"></main>
 <label><input id="files" type="checkbox"><span id="filesLabel">${tr('Также удалять файлы этих чатов','Also delete files from these chats')}</span></label>
 <progress value="0" max="1" hidden></progress><div id="msg" role="status"></div>
 <footer><span id="count"></span><button type="button" id="back" hidden>← ${tr('Назад','Back')}</button><button id="go">${tr('Проверить список','Review selection')}</button><button id="stop" hidden>${tr('Стоп','Stop')}</button></footer></section>`;
 const $=s=>root.querySelector(s), els=(s,p=document)=>[...p.querySelectorAll(s)];
 const visible=e=>e.getClientRects().length&&getComputedStyle(e).visibility==='visible';
 const show=(s,p)=>els(s,p).filter(visible);
 const txt=e=>e.innerText.trim().replace(/\s+/g,' ');
 const say=s=>$('#msg').textContent=s;
 const ensure=(ok,s)=>{if(!ok)throw Error(s)};
 const links=()=>els('nav a[href],aside a[href]').filter(a=>a.origin===location.origin);
 const last=p=>p.split('/').filter(Boolean).pop();
 const path=a=>a.pathname.replace(/\/$/,'');
 const project=p=>p.match(/^\/g\/(g-p[\w-]+)\/c\/[\w-]+$/)?.[1];
 const id=a=>/^\/c\/[\w-]+$/.test(path(a))||project(path(a))?last(path(a)):null;
 const excluded=new Set(),items=new Map(),chosen=new Set(),known=new Map(),positions=new Map(),groups=new Map(),paths=new Map(),titles=new Map(),removed=new Set();
 let approved=null;
 let stage='',busy=false,halt=false,review=false,url,pane,view='normal';
 $('#lock').checked=true;
 const group=k=>groups.get(k);
 const allowed=k=>items.has(k)&&!excluded.has(k)&&(!group(k)||!$('#lock').checked);
 function blocked(){
   excluded.add(last(location.pathname));
   for(const a of links()){
     if(!a.pathname.includes('/c/'))continue;
     const k=last(a.pathname);
     if(!id(a)||paths.has(k)&&paths.get(k)!==path(a))excluded.add(k);
   }
 }
 // Сопоставление названий не меняет адреса и права выбора.
 const canonical=g=>g?.match(/^g-p-?([a-f0-9]{32})(?:-|$)/i)?.[1]?.toLowerCase()||g;
 const aliases=new Map(),folded=new Set();
 const keyFor=(g,type)=>'ChatCleaner.v19.'+type+'.'+canonical(g);
 function read(g,type){
   try{return localStorage.getItem(keyFor(g,type))||''}catch{return ''}
 }
 function save(g,type,v){
   try{if(v)localStorage.setItem(keyFor(g,type),v);else localStorage.removeItem(keyFor(g,type));return true}
   catch{return false}
 }
 function alias(g){
   const key=canonical(g);
   if(!aliases.has(key))aliases.set(key,read(g,'label'));
   return aliases.get(key);
 }
 function collapse(g,v){
   if(v)folded.add(g);else folded.delete(g);
   save(g,'fold',v?'1':'');
 }
 const week=7*24*60*60*1000;
 const stamp=new Map();let loads=0;
 function mark(g){
   const key=canonical(g),now=Date.now();
   stamp.set(key,now);save(key,'checkedAt',String(now));
 }
 function recent(g){
   const t=stamp.get(canonical(g)),age=Date.now()-t;
   return !!real(g)&&t>0&&age>=0&&age<week;
 }
 const initialized=new Set();
 function remember(g){
   if(!g||initialized.has(g))return;
   initialized.add(g);
   if(read(g,'fold'))folded.add(g);
   const name=read(g,'heading');
   if(name&&!titles.has(canonical(g)))titles.set(canonical(g),name);
   const date=read(g,'checkedAt');
   if(name&&!date)mark(g);
   else if(date)stamp.set(canonical(g),Number(date));
 }
 $('#fold').onclick=()=>{for(const g of new Set(groups.values()))if(g)collapse(g,true);$('#q').value='';draw()};
 $('#expand').onclick=()=>{for(const g of new Set(groups.values()))if(g)collapse(g,false);draw()};

 function findNames(){
   const found=new Map();
   const add=(g,n)=>{
     if(!g||!n||n.length>160||/[\r\n]/.test(n)||/^(проекты?|project|открыть|меню|ещё|new project)$/i.test(n))return;
     const key=canonical(g);
     if(!found.has(key))found.set(key,new Set());
     found.get(key).add(n);
   };
   const nodes=new Set([...links(),...els('a[href*="/g/g-p"],[data-project-id],[data-gizmo-id],[data-testid*="g-p-"],[data-href*="/g/g-p"]')]);
   for(const e of nodes){
     const attr=k=>e.getAttribute(k)||'';
     if(e.closest('[role=menuitem]')&&attr('aria-haspopup'))continue;
     const raw=attr('href')||attr('data-href');
     let p=e.pathname||'';
     if(raw){try{const u=new URL(raw,location.origin);if(u.origin!==location.origin)continue;p=u.pathname}catch{continue}}
     if(p.includes('/c/')||e.closest('a[href*="/c/"]'))continue;
     const folder=p.match(/^\/g\/(g-p[\w-]+)(?:\/project)?\/?$/);
     const data=attr('data-project-id')||attr('data-gizmo-id')||attr('data-testid').match(/g-p-?[a-f0-9]{32}/i)?.[0];
     const g=folder?.[1]||data;
     if(!g||(!folder&&els('a[href*="/c/"]',e).length))continue;
     const n=(attr('data-project-name')||e.innerText||attr('title')||attr('aria-label')).trim();
     add(g,n);
   }
   for(const btn of show('nav [aria-expanded=true][aria-controls],aside [aria-expanded=true][aria-controls]')){
     const list=document.getElementById(btn.getAttribute('aria-controls'));
     if(!list||list.contains(btn)||btn.closest('a[href*="/c/"]'))continue;
     const rows=els('a[href*="/c/"]',list);
     const ids=new Set(rows.map(a=>project(path(a))));
     const g=ids.size===1?[...ids][0]:null;
     const name=txt(btn);
     if(g&&name&&!/^(недавние|чаты|история|недавно|recent|projects|проекты)$/i.test(name))add(g,name);
   }
   const page=location.pathname.match(/^\/g\/(g-p[\w-]+)\/project\/?$/);
   const heads=page?show('main h1,main [role=heading][aria-level="1"]'):[];
   if(page&&heads.length===1){
     const n=txt(heads[0]);
     if(n&&!/^(ChatGPT|Новый проект|Новый чат|New chat|Projects?)$/i.test(n)){
       add(page[1],n);
       const set=found.get(canonical(page[1]));
       if(set?.size===1&&set.has(n))accept(canonical(page[1]),n);
     }
   }
   for(const [key,set] of found)if(set.size===1){const name=[...set][0];if(!fresh.has(key))accept(key,name)}
 }
 function collect(){
   findNames();
   for(const a of links()){
     const p=path(a);
     if(!p.includes('/c/')||!visible(a)||!txt(a))continue;
     const k=last(p),n=txt(a);
     if(removed.has(k))continue;
     if(known.has(k)&&(known.get(k)!==n||paths.get(k)!==p))excluded.add(k);
     known.set(k,n);paths.set(k,p);
     if(!id(a)){excluded.add(k);continue}
     groups.set(k,project(p)||'');remember(group(k));items.set(k,n);
     if(pane&&pane.contains(a))positions.set(k,pane.scrollTop+a.getBoundingClientRect().top-pane.getBoundingClientRect().top);
   }
   blocked();
   for(const k of excluded){items.delete(k);chosen.delete(k)}
 }
 const fresh=new Map(),tried=new Set();
 const gs=()=>[...new Set([...groups.values()].filter(Boolean))];
 const real=g=>fresh.get(canonical(g))||titles.get(canonical(g));
 const title=g=>!g?tr('Обычные чаты','Regular chats'):real(g)||(alias(g)?alias(g)+tr(' (метка)',' (label)'):((tried.has(g)&&!running?tr('Название недоступно · ','Name unavailable · '):tr('Загрузка проекта · ','Loading project · '))+(gs().indexOf(g)+1)));
 const bucket=k=>excluded.has(k)?'!':group(k);
 const valid=n=>typeof n==='string'&&n.trim()&&n.length<=160&&!/[\r\n]/.test(n)&&!/^(chatgpt|projects?|проекты?|ошибка|новый проект|not found|page not found|загрузка[.…]*|новый чат|new chat|404)$/i.test(n.trim());
 // Только пары ID и названия проектов из компонентов бокового меню.
 function sidebarNames(doc){
   const wanted=new Set(gs().map(canonical)),found=new Map(),seen=new Set();
   function record(obj){
     if(!obj||typeof obj!=='object'||seen.has(obj))return;
     seen.add(obj);
     const id=obj.id||obj.project_id||obj.gizmo_id||obj.projectId||obj.gizmoId;
     const name=obj.display?.name||obj.projectName||obj.name;
     if(typeof id!=='string'||!wanted.has(canonical(id))||!valid(name))return;
     const k=canonical(id);
     if(!found.has(k))found.set(k,new Set());
     found.get(k).add(name.trim());
   }
   for(const el of els('nav button,aside button,nav [role=button],aside [role=button],nav a,aside a,nav [data-testid],aside [data-testid]',doc)){
     try{
       const key=Object.keys(el).find(x=>x.startsWith('__reactFiber$'));
       if(!key)continue;
       let f=el[key];
       for(let i=0;f&&i<14;i++,f=f.return){
         const p=f.memoizedProps;
         if(!p||typeof p!=='object')continue;
         for(const obj of [p,p.project,p.gizmo,p.project?.gizmo,p.item?.project,p.item?.gizmo,p.item])record(obj);
         for(const list of [p.projects,p.gizmos,p.recentProjects]){
           if(!Array.isArray(list)||seen.has(list))continue;
           seen.add(list);
           for(const item of list){record(item);record(item?.gizmo)}
         }
       }
     }catch{}
   }
   for(const [k,v] of found)if(v.size===1)accept(k,[...v][0]);
 }
 function accept(k,name){
   if(!valid(name))return;
   if(!recent(k)||real(k)!==name.trim())mark(k);
   fresh.set(k,name.trim());titles.set(k,name.trim());
   if(read(k,'heading')!==name.trim())save(k,'heading',name.trim());
 }
 let frame=null,running=false,closed=false,pending=false;const retried=new Set();
 function status(){
   const list=gs();
   $('#info').textContent=tr('Названия проектов: ','Project names: ')+list.filter(real).length+tr(' из ',' of ')+list.length+tr(' · Фоновых загрузок: ',' · Background loads: ')+loads+(running?tr(' · проверка…',' · checking…'):'');
 }
 async function refresh(force=false){
   if(closed||busy||review||!gs().length)return;
   if(running){pending=true;return}
   pending=false;
   if(!force)sidebarNames(document);
   const todo=gs().filter(g=>(force||!recent(g))&&!tried.has(g)&&/^g-p-?[a-f0-9]{32}(?:-[\w-]+)?$/i.test(g));
   todo.sort((a,b)=>Number(!!real(a))-Number(!!real(b)));
   running=!!todo.length;
   draw();
   try{
     for(const g of todo){
       if(closed||busy||review)break;
       if(!force&&recent(g))continue;
       tried.add(g);
       const f=document.createElement('iframe');frame=f;
       f.style.cssText='position:fixed;left:-2000px;top:0;width:1024px;height:720px;pointer-events:none;visibility:hidden';
       f.tabIndex=-1;f.setAttribute('aria-hidden','true');
       f.src=location.origin+'/g/'+g+'/project';
       try{
         document.body.append(f);loads++;status();
         let previous='';
         for(let t=0;t<24;t++){
           await new Promise(r=>setTimeout(r,250));
           if(closed||busy||review||frame!==f){tried.delete(g);break}
           const doc=f.contentDocument;
           if(!doc)break;
           const m=doc.location.pathname.match(/^\/g\/(g-p[\w-]+)\/project\/?$/);
           if(!m||canonical(m[1])!==canonical(g))continue;
           const heads=els('main h1,main [role=heading][aria-level="1"]',doc);
           const name=heads.length===1?heads[0].textContent.trim():'';
           if(valid(name)&&previous===name){accept(canonical(g),name);break}
           previous=name;
           if(!force&&(t===5||t===15))sidebarNames(doc);
           if(!force&&recent(g))break;
         }
       }catch{}finally{f.remove();frame=null}
       if(!closed&&!busy&&!review&&!chosen.size)draw();
     }
   }finally{
     running=false;
     if(!closed&&!busy&&!review){
       const missing=gs().filter(g=>!real(g)&&tried.has(g)&&!retried.has(g));
       for(const g of missing){retried.add(g);tried.delete(g)}
       if(missing.length||pending){collect();refresh()}
       else draw();
     }
   }
 }
 $('#names').onclick=()=>{
   if(busy||review||running)return;
   tried.clear();retried.clear();collect();view='projects';$('#q').value='';draw();refresh(true);
 };
 const display=k=>excluded.has(k)?tr('Без выбора · текущий чат или неоднозначная ссылка','Unavailable · current chat or ambiguous link'):title(group(k));
 const filtered=k=>(view==='both'||(!excluded.has(k)&&(view==='projects')===!!group(k)))&&
   (known.get(k)+' '+display(k)).toLowerCase().includes($('#q').value.trim().toLowerCase());
 function count(){
   const p=[...chosen].filter(group).length;
   $('#count').textContent=tr('Выбрано ','Selected: ')+chosen.size+tr(' · из проектов ',' · in projects: ')+p+(busy?tr(' · Esc — стоп',' · Esc to stop'):'');
   $('#go').disabled=busy||!chosen.size||![...chosen].every(allowed);
 }
 function draw(){
   status();
   $('main').replaceChildren();
   const entries=[...known.keys()].filter(k=>review?chosen.has(k):filtered(k)).sort((a,b)=>display(a).localeCompare(display(b),'ru')||String(bucket(a)).localeCompare(String(bucket(b))));
   const totals=new Map();
   for(const k of entries)totals.set(bucket(k),(totals.get(bucket(k))||0)+1);
   const hidden=g=>!review&&!$('#q').value.trim()&&folded.has(g);
   let prev;
   for(const k of entries){
     if(prev!==bucket(k)){
       prev=bucket(k);const h=document.createElement('h4'),g=group(k);
       h.textContent=display(k);
       if(g&&!excluded.has(k)){
         h.title=(real(g)||'')+' '+g;
         const duplicate=[...new Set(groups.values())].some(x=>x&&x!==g&&title(x)===title(g));
         const summary=display(k)+(duplicate?' · '+g.slice(-8):'')+' ('+totals.get(g)+')';
         if(review||busy)h.textContent=summary;
         else{
           const toggle=document.createElement('button');
           toggle.textContent=(hidden(g)?'▸ ':'▾ ')+summary;
           toggle.disabled=!!$('#q').value.trim();
           toggle.onclick=()=>{const y=$('main').scrollTop;collapse(g,!folded.has(g));draw();$('main').scrollTop=y};
           h.textContent='';h.append(toggle);
           if(!real(g)){
           const edit=document.createElement('button');edit.textContent='✎';edit.title=tr('Запасная метка','Fallback label');
           edit.onclick=()=>{
             const v=prompt(tr('Метка в ChatCleaner. Оставь поле пустым для возврата к автоматическому названию.','ChatCleaner label. Leave blank to use the detected name.'),alias(g)||real(g)||'');
             if(v===null)return;
             const n=v.trim().slice(0,120);aliases.set(canonical(g),n);
             const ok=save(g,'label',n);draw();
             say(ok?(n?tr('Метка сохранена в браузере.','Label saved in this browser.'):tr('Метка удалена.','Label removed.')):tr('Хранилище недоступно. Изменение действует до перезагрузки.','Storage unavailable. Changes last until reload.'));
           };
           h.append(edit);
           }
         }
       }
       $('main').append(h);
     }
     if(hidden(bucket(k)))continue;
     const l=document.createElement('label'),c=document.createElement('input');
     c.type='checkbox';c.checked=chosen.has(k);c.disabled=review||busy||!allowed(k);
     c.onchange=()=>{if(!busy&&!review&&allowed(k)){c.checked?chosen.add(k):chosen.delete(k)}count()};
     l.title=k;
     const duplicateChat=entries.some(x=>x!==k&&known.get(x)===known.get(k)&&bucket(x)===bucket(k));
     l.append(c,known.get(k)+((review||duplicateChat)?' · '+k.slice(-6):''));$('main').append(l);
   }
   for(const e of els('button,input',root))if(!e.closest('main'))e.disabled=busy||(review&&!['go','back','files','close'].includes(e.id));
   for(const v of ['normal','projects','both'])$('#'+v).className=v===view?'active':'';
   $('#stats').textContent=tr('В списке ','Showing ')+entries.length+tr(' из ',' of ')+known.size+tr(' · Группы по ссылкам. Проверь названия.',' · Groups inferred from links. Check titles.');
   $('#all').disabled=busy||review||view==='projects';
   $('#names').disabled=running||busy||review;
   $('progress').hidden=!(busy&&review);
   $('#go').hidden=busy;
   $('#all').hidden=view==='projects'||review;
   $('#scan').hidden=review;
   $('#q').hidden=review;
   if(!entries.length){
     const empty=document.createElement('small');
     empty.textContent=$('#q').value?tr('Совпадений нет','No matches'):tr('Нет чатов для показа. Нажми «Обновить список» при видимой боковой панели.','No chats here. Open the sidebar and refresh the list.');
     $('main').append(empty);
   }
   $('#stop').hidden=!busy;$('#stop').disabled=false;
   $('#none').hidden=review;
   $('#back').hidden=!review||busy;
   $('#back').disabled=!review||busy;
   $('#files').disabled=busy;
   $('#lang').disabled=busy;
   $('#go').textContent=review?tr('Удалить безвозвратно (','Permanently delete (')+chosen.size+') '+($('#files').checked?tr('с файлами','including files'):tr('без удаления файлов','keeping files')):tr('Проверить список','Review selection');
   $('#go').className=review?'ready':'';
   count();
 }
 for(const v of ['normal','projects','both'])$('#'+v).onclick=()=>{if(busy||review)return;collect();view=v;$('#q').value='';draw();$('main').scrollTop=0};
 $('#lock').onchange=()=>{if($('#lock').checked)for(const k of chosen)if(group(k))chosen.delete(k);draw()};
 const reviewMessage=()=>tr('Проверь все выбранные чаты, включая скрытые поиском. Удаление необратимо. Связанные задачи могут приостановиться.','Review all selected chats, including filtered items. Deletion is permanent. Linked tasks may pause.');
 $('#lang').value=preference;
 $('section').lang=english?'en':'ru';
 $('#lang').onchange=()=>{
   const value=$('#lang').value;
   if(busy||!['auto','ru','en'].includes(value))return;
   const offset=$('main').scrollTop;
   preference=value;english=englishUI();
   let persisted=true;
   try{localStorage.setItem(languageKey,value)}catch{persisted=false}
   $('section').lang=english?'en':'ru';
   $('#lang').ariaLabel=tr('Язык панели','Panel language');
   $('#close').ariaLabel=tr('Закрыть','Close');
   $('#q').ariaLabel=tr('Поиск','Search');
   $('#q').placeholder=tr('Поиск по чату или проекту','Search chats or projects');
   $('main').ariaLabel=tr('Переписки','Chats');
   const captions={
     '#auto':tr('Авто','Auto'),'#normal':tr('Обычные','Regular'),
     '#projects':tr('Проекты','Projects'),'#both':tr('Все чаты','All chats'),
     '#scan':tr('Обновить список','Refresh list'),'#all':tr('Выбрать обычные','Select regular'),
     '#none':tr('Снять все','Clear selection'),'#lockLabel':tr('Защищать чаты проектов','Protect project chats'),
     'summary':tr('Проекты и сведения о загрузке','Projects and loading details'),
     '#names':tr('Обновить названия проектов','Refresh project names'),
     '#fold':tr('Свернуть все','Collapse all'),'#expand':tr('Раскрыть','Expand all'),
     '#filesLabel':tr('Также удалять файлы этих чатов','Also delete files from these chats'),
     '#back':'← '+tr('Назад','Back'),'#stop':tr('Стоп','Stop')
   };
   for(const [selector,text] of Object.entries(captions))$(selector).textContent=text;
   draw();$('main').scrollTop=offset;
   if(review)say(reviewMessage());
   else if(!persisted)say(tr('Язык изменён только до закрытия панели.','Language changed for this session only.'));
 };
 $('#q').oninput=draw;
 $('#all').onclick=()=>{for(const k of items.keys())if(!group(k)&&filtered(k)&&allowed(k))chosen.add(k);draw()};
 let listOffset=0;
 $('#none').onclick=()=>{if(review||busy)return;chosen.clear();say('');draw();refresh()};
 function back(){
   if(!review||busy)return;
   approved=null;review=false;say('');draw();
   $('main').scrollTop=listOffset;
 }
 $('#back').onclick=back;
 $('#files').onchange=event=>{
   if(!review||busy||!approved)return;
   if(!event?.isTrusted){$('#files').checked=approved.files;return}
   approved.files=$('#files').checked;
   const offset=$('main').scrollTop;
   draw();$('main').scrollTop=offset;
 };

 const stop=()=>{halt=true;say(tr('Остановка…','Stopping…'))};
 const key=e=>{if(e.key!=='Escape')return;if(busy)stop();else if(review){e.preventDefault();e.stopPropagation();back()}};
 window.addEventListener('keydown',key,true);
 $('#stop').onclick=stop;
 $('#close').onclick=()=>{closed=true;frame?.remove();window.removeEventListener('keydown',key,true);host.remove()};
 const guard=()=>ensure(!halt&&host.isConnected&&location.href===url&&!document.hidden,tr('Остановлено. Проверь открытое окно.','Stopped. Check the open dialog.'));
 const pause=async ms=>{await new Promise(r=>setTimeout(r,ms));guard()};
 async function wait(fn,msg){
   for(let i=0;i<150;i++){await pause(120);const v=fn();if(v)return v}
   throw Error(msg);
 }
 let recentStatus='';
 function recentControl(){
   const match=s=>/^(недавние(?: чаты)?|ваши чаты|recents?|recent chats|your chats)$/i.test((s||'').replace(/[\u200b-\u200f]/g,'').trim());
   const controls='button,[role=button],summary,[aria-expanded]';
   const candidates=[];
   // Start at the text itself: headings may contain a nested span and
   // separate chevron, with the click listener on an unmarked wrapper.
   for(const el of els(':is(nav,aside,[role=navigation],#stage-slideover-sidebar,#sidebar,[data-testid="sidebar"]) *')){
     if(typeof el.click!=='function'||typeof el.innerText!=='string'||el.disabled)continue;
     if(!match(el.getAttribute('aria-label'))&&!match(el.textContent??el.innerText)&&!match(txt(el)))continue;
     if(!visible(el)||el.closest('a,[role=link],[role=menuitem],[aria-haspopup=menu],form')||el.querySelector('a[href]'))continue;
     if(!match(txt(el))&&(txt(el)||!match(el.getAttribute('aria-label'))))continue;
     candidates.push(el);
   }
   const leaves=candidates.filter(e=>!candidates.some(x=>x!==e&&e.contains(x)));
   recentStatus=leaves.length>1?tr('Несколько заголовков','Multiple headings'):tr('Заголовок не найден','Heading not found');
   if(leaves.length!==1)return null;
   const label=leaves[0];
   let row=label;
   while(row.parentElement&&candidates.includes(row.parentElement))row=row.parentElement;
   const control=label.closest(controls)||row;
   if(control.disabled)return null;
   const arrows=els('button,[role=button]',row).filter(e=>visible(e)&&!e.disabled&&!txt(e)&&!e.hasAttribute('aria-haspopup')&&match(e.getAttribute('aria-label')||'Recents')&&e.querySelector('svg'));
   const target=control===row&&!row.matches(controls)&&arrows.length===1?arrows[0]:label;
   return {target,control:target.hasAttribute('aria-expanded')?target:control};
 }
 function expanded(b){
   if(b.tagName==='SUMMARY')return b.parentElement.open;
   const aria=b.getAttribute('aria-expanded'),state=b.getAttribute('data-state');
   if(['true','false'].includes(aria))return aria==='true';
   if(['open','closed'].includes(state))return state==='open';
   const target=b.getAttribute('aria-controls');
   if(target)return !!document.getElementById(target)?.getClientRects().length;
   return null;
 }
 const rendered=()=>links().filter(a=>id(a)&&visible(a));
 async function withRecents(fn){
   const hit=recentControl();
   if(!hit)return fn();
   const {target,control}=hit;
   const open=expanded(control),before=new Set(rendered().map(id));
   recentStatus=tr('Раздел уже открыт','Section already open');
   const follows=a=>target.compareDocumentPosition?!!(target.compareDocumentPosition(a)&4):true;
   if(open===true||(open===null&&rendered().some(follows)))return fn();
   const changed=()=>rendered().some(a=>!before.has(id(a)));
   say(tr('Загружаю недавние чаты…','Loading recent chats…'));
   recentStatus=tr('Нажатие выполнено, ссылки не появились','Clicked, no links appeared')+' ('+[target.tagName,control.tagName,open??'?'].join('/')+')';
   target.click();
   let loaded=false;
   try{
     for(let i=0;i<32;i++){await pause(250);if(changed()){loaded=true;break}}
     await pause(250);
     return await fn();
   }finally{
     if(host.isConnected&&location.href===url){
       const current=recentControl();
       if(current){
         const state=expanded(current.control);
         if(state===true||(current.target===target&&state===null&&loaded&&changed()))current.target.click();
       }
     }
   }
 }
 async function run(fn){
   if(busy)return;
   frame?.remove();frame=null;busy=true;halt=false;url=location.href;draw();
   try{guard();await withRecents(fn)}catch(e){say(tr('Стоп. ','Stopped. ')+stage+' · '+e.message+tr(' Повторной попытки не будет.',' No automatic retry.'))}
   finally{if(review){$('#lock').checked=true;for(const k of chosen)if(group(k))chosen.delete(k)}busy=review=false;stage="";draw();refresh()}
 }
 $('#scan').onclick=()=>run(async()=>{
   collect();let p=links().find(a=>a.pathname.includes('/c/')&&visible(a))?.parentElement;
   while(p&&p!==document.body&&!(p.scrollHeight>p.clientHeight&&/auto|scroll/.test(getComputedStyle(p).overflowY)))p=p.parentElement;
   if(!p||p===document.body){
     pane=null;
     say(rendered().length?tr('Загружены доступные чаты.','Available chats loaded.'):tr('Недавние · ','Recents · ')+recentStatus);
     return;
   }
   pane=p;const start=p.scrollTop;
   try{
     p.scrollTop=0;await pause(450);
     for(const dir of [1,-1]){
       let same=0;
       for(let i=0;i<350&&same<4;i++){
         collect();say((dir===1?tr('Вниз','Down'):tr('Вверх','Up'))+' · '+known.size+tr(' ссылок',' links'));
         const h=p.scrollHeight;
         p.scrollTop+=dir*Math.max(60,p.clientHeight*.7);
         await pause(dir===1?450:180);
         same=h===p.scrollHeight&&(dir===1?p.scrollTop+p.clientHeight>=h-3:p.scrollTop<=2)?same+1:0;
       }
     }
   }finally{p.scrollTop=start}
   collect();say(tr('Собраны доступные ссылки. Полнота истории не гарантирована.','Available links loaded. Some chats may be missing.'));
 });
 const dialogs=()=>show('[role=dialog],[role=alertdialog],dialog[open]');
 const menus=()=>show('[role=menu]');
 function target(k,n){
   blocked();const a=links().filter(a=>id(a)===k&&visible(a));
   ensure(allowed(k)&&a.length>0&&a.every(e=>path(e)===paths.get(k)&&txt(e)===n),tr('Чат недоступен или изменился «','Chat unavailable or changed: «')+n+'».');
   return a[0];
 }
 function one(arr,msg){ensure(arr.length===1,msg);return arr[0]}
 async function remove(k,n,files){
   ensure(!dialogs().length&&!menus().length,tr('Закрой постороннее меню.','Close any other menus.'));
   stage+=tr(' · поиск строки',' · locating chat');
   await wait(()=>links().some(e=>id(e)===k&&visible(e)),tr('Строка не загрузилась.','Chat row did not load.'));
   const a=target(k,n);a.scrollIntoView({block:'center'});await pause(300);
   let row=a;
   for(let j=0;j<=4;j++){
     ensure(row&&(row===a||els('a[href*="/c/"]',row).length===1),tr('Неоднозначная строка.','Ambiguous row.'));
     for(const t of ['pointerover','mouseover','mouseenter'])row.dispatchEvent(new MouseEvent(t,{bubbles:true,view:window}));
     if(j<4)row=row.parentElement;
   }
   await pause(450);
   const b=await wait(()=>{
     const candidates=els('button[aria-haspopup=menu]',row);
     ensure(candidates.length<=1,tr('Неоднозначное меню.','Ambiguous menu.'));
     return candidates[0];
   },tr('Меню не найдено.','Menu not found.'));
   ensure(target(k,n)===a&&row.contains(a)&&/^(?:Действия ч|Chat actions|Conversation actions|Open (?:chat|conversation) (?:menu|options)|More options)/i.test(b.getAttribute('aria-label')||''),tr('Не подтверждено меню чата.','Chat menu could not be verified.'));
   stage+=tr(' → меню',' → menu');
   b.click();
   const menu=await wait(()=>menus()[0],tr('Меню не открылось.','Menu did not open.'));
   await pause(300);
   const options=show('[role=menuitem]',menu);
   const has=re=>options.some(e=>re.test(txt(e)));
   ensure(menus().length===1&&b.getAttribute('aria-expanded')==='true'&&
     (!b.getAttribute('aria-controls')||b.getAttribute('aria-controls')===menu.id)&&
     has(/^(?:Закрепить|Pin(?: chat)?)( |$)/i)&&!has(/открепить|^unpin/i)&&(group(k)?!$('#lock').checked:has(/^(?:Переместить в проект|Move to project)( |$)/i)&&!has(/из проекта|remove from project/i))&&target(k,n)===a,
     tr('Не подтверждён статус чата или он закреплён.','Chat is pinned or its status is unclear.'));
   const del=one(options.filter(e=>/^(Удалить|Delete)$/i.test(txt(e))),tr('Нет однозначной команды удаления.','No unique delete action.'));
   ensure(!dialogs().length,tr('Открыт другой диалог.','Another dialog is open.'));
   stage+=tr(' → диалог',' → dialog');
   say(stage+tr(' · Подтверждение автоматическое. Не нажимай кнопки окна.',' · Automatic confirmation. Do not interact with the dialog.'));
   let manual=false,auto=false,other=false,d;
   const watch=e=>{
     if(!e.isTrusted)return;
     const button=e.target.closest?.('button,[role=button]');
     const open=dialogs();
     if(open.length===1&&(!d||d===open[0])&&button&&open[0].contains(button)&&
       /^(?:Удалить чат|Delete chat)\?/i.test(txt(open[0]))&&/^(Удалить чат|Delete chat)$/i.test(txt(button))){
       manual=true;
     }else other=true;
   };
   const already=Symbol();
   window.addEventListener('click',watch,true);
   try{
   del.click();
   d=await wait(()=>{
     if(manual)throw already;
     const ds=dialogs();
     ensure(ds.length<=1,tr('Открыто несколько окон.','Multiple dialogs are open.'));
     return !menus().length&&ds[0]&&/^(?:Удалить чат|Delete chat)\?/i.test(txt(ds[0]))&&ds[0];
   },tr('Не найдено окно удаления.','Delete dialog not found.'));
   const check=()=>{
     guard();
     if(manual)throw already;
     ensure(!other,tr('Обнаружен ручной клик. Удаление не подтверждено скриптом.','Manual interaction detected. Automatic confirmation stopped.'));
     ensure(dialogs().length===1&&dialogs()[0]===d,tr('Окно закрыто или заменено.','Dialog closed or replaced.'));
     ensure(/^(?:Удалить чат|Delete chat)\?/i.test(txt(d))&&!menus().length,tr('Изменилось содержание окна.','Dialog content changed.'));
     target(k,n);
   };
   check();
   const fileText=/также удалить файлы|also delete (?:all |any |the )?files/i;
   function readFiles(){
     const inputs=els('input[type=checkbox]',d);
     const custom=els('[role=checkbox],[role=switch],[aria-checked],[data-state=checked],[data-state=unchecked],[data-checked],[aria-pressed]',d)
       .filter(e=>!inputs.includes(e)&&!e.closest('svg')&&visible(e));
     const controls=[...inputs,...custom];
     const labels=els('label',d).filter(l=>fileText.test(txt(l)));
     const associated=e=>labels.some(l=>l.contains(e)||l.control===e)||
       fileText.test(e.getAttribute('aria-label')||'');
     const relevant=controls.some(associated)?controls.filter(associated):controls;
     const detail='input='+inputs.length+', UI='+custom.length+', label='+labels.length;
     const bad={detail};
     if(inputs.length===1&&labels.length===1){
       const input=inputs[0],label=labels[0];
       const widgets=custom.filter(e=>['checkbox','switch'].includes(e.getAttribute('role'))||e.hasAttribute('aria-checked'));
       const related=e=>associated(e)||label.htmlFor&&label.htmlFor===e.id||
         (e.getAttribute('aria-labelledby')||'').split(/\s+/).some(x=>x&&x===label.id);
       if(!fileText.test(txt(d))||input.indeterminate||widgets.length>1)return bad;
       if(!related(input)&&!widgets.some(related)&&!custom.some(related))
         return {detail:detail+tr(', нет связи с подписью',', label mismatch')};
       for(const e of [input,...custom]){
         for(const key of ['aria-checked','data-state','data-checked']){
           const v=e.getAttribute(key);
           if(v==null||v==='')continue;
           if(v==='mixed'||(['true','checked','on'].includes(v)&&!input.checked)||
             (['false','unchecked','off'].includes(v)&&input.checked))
             return {detail:detail+tr(', разные состояния',', conflicting states')};
         }
       }
       const clickable=widgets.find(e=>e.getAttribute('aria-disabled')!=='true'&&!e.disabled)||
         (label.control===input&&!input.disabled?label:!input.disabled?input:null);
       return {value:input.checked,clickable,detail};
     }
     if(!fileText.test(txt(d))||!relevant.length||inputs.length>1||relevant.length!==controls.length||custom.length>1)return bad;
     const values=[];
     for(const e of controls){
       if(inputs.includes(e)){
         if(e.indeterminate)return bad;
         values.push(e.checked);
       }
       for(const key of ['aria-checked','aria-pressed','data-state','data-checked']){
         const v=e.getAttribute(key);
         if(v==null)continue;
         if(['checked','true','on'].includes(v))values.push(true);
         else if(['unchecked','false','off'].includes(v))values.push(false);
         else if(v==='mixed')return bad;
       }
     }
     if(!values.length||new Set(values).size!==1)return bad;
     const clickable=relevant.find(e=>visible(e)&&!e.disabled&&e.getAttribute('aria-disabled')!=='true')
       ||labels.find(l=>l.control===inputs[0]&&inputs.length===1)
       ||inputs.find(e=>!e.disabled);
     return {value:values[0],clickable,detail};
   }
   say(stage+tr(' · Проверяю режим файлов автоматически',' · Checking file settings'));
   let f=readFiles();
   for(let j=0;j<20&&f.value===undefined;j++){await pause(150);check();f=readFiles()}
   if(f.value!==undefined&&f.value!==files&&f.clickable){
     f.clickable.click();
     await pause(450);check();
     f=readFiles();
     for(let j=0;j<8&&f.value!==files;j++){await pause(150);check();f=readFiles()}
   }
   if(f.value!==files){
     const cancel=one(show('button',d).filter(e=>/^(Отмена|Cancel)$/i.test(txt(e))),tr('Неясен режим файлов. ','File setting unclear. ')+f.detail);
     check();cancel.click();
     await wait(()=>!dialogs().length,tr('Закрой диалог отменой.','Close the dialog with Cancel.'));
     return tr('режим файлов не подтверждён (','file setting unverified (')+f.detail+')';
   }
   const yes=await wait(()=>{
     check();
     const buttons=show('button',d).filter(e=>/^(Удалить чат|Delete chat)$/i.test(txt(e)));
     ensure(buttons.length<=1,tr('Несколько кнопок удаления.','Multiple delete buttons.'));
     const y=buttons[0];
     return y&&!y.disabled&&y.getAttribute('aria-disabled')!=='true'&&y;
   },tr('Кнопка удаления не стала активной.','Delete button did not become available.'));
   check();
   ensure(readFiles().value===files,tr('Режим файлов изменился.','File setting changed.'));
   ensure(d.contains(yes)&&visible(yes)&&/^(Удалить чат|Delete chat)$/i.test(txt(yes))&&!yes.disabled,tr('Кнопка изменилась.','Button changed.'));
   auto=true;
   ensure($('#files').checked===files&&(!group(k)||!$('#lock').checked),tr('Изменились параметры удаления.','Deletion options changed.'));
   yes.click();
   }catch(e){if(e!==already)throw e}
   finally{window.removeEventListener('click',watch,true)}
   ensure(auto||manual,tr('Подтверждения не было.','No confirmation.'));
   stage+=manual?tr(' → ручной клик',' → manual click'):tr(' → автоматический клик',' → automatic click');
   say(stage+tr(' · Проверяю исчезновение выбранного чата',' · Checking whether the chat left the sidebar'));
   chosen.delete(k);items.delete(k);excluded.add(k);
   const gone=()=>!dialogs().length&&!menus().length&&links().some(visible)&&!links().some(e=>last(e.pathname)===k&&visible(e));
   await wait(gone,tr('Исчезновение чата не подтверждено.','Chat disappearance not confirmed.'));
   await pause(1250);
   ensure(gone(),tr('Список ещё обновляется.','List is still updating.'));removed.add(k);known.delete(k);
 }
 $('#go').onclick=event=>{
   if(!event?.isTrusted||busy||!chosen.size)return;
   if(!/^(ru|en)(-|$)/.test(language)){say('Use the English or Russian ChatGPT interface and reopen ChatCleaner.');return}
   if(!review){collect();if(!chosen.size){draw();return}approved={ids:[...chosen],files:$('#files').checked,lock:$('#lock').checked,url:location.href};
   listOffset=$('main').scrollTop;review=true;draw();$('main').scrollTop=0;say(reviewMessage());return}
   if(!approved||approved.url!==location.href||approved.files!==$('#files').checked||approved.lock!==$('#lock').checked||
     chosen.size!==approved.ids.length||!approved.ids.every(k=>chosen.has(k)&&allowed(k))){
     approved=null;review=false;chosen.clear();draw();say(tr('Настройки изменились. Выбери чаты заново.','Selection or settings changed. Select chats again.'));return;
   }
   const queue=approved.ids,files=approved.files,reviewLock=approved.lock;approved=null;
   run(async()=>{
     const bar=$('progress');bar.max=queue.length;bar.value=0;
     ensure(queue.length,tr('Нет выбранных чатов.','No chats selected.'));
     const names=new Map(queue.map(k=>[k,items.get(k)]));
     const skipped=[];
     let done=0;
     for(const [index,k] of queue.entries()){
       ensure($('#lock').checked===reviewLock&&$('#files').checked===files,tr('Параметры изменились.','Options changed.'));
       const n=names.get(k);
       stage=(index+1)+'/'+queue.length+' «'+n+'»';
       say(stage+tr(' · Esc для остановки',' · Esc to stop'));
       await pause(900);
       ensure(!dialogs().length&&!menus().length,tr('Закрой постороннее меню.','Close any other menus.'));
       if(pane?.isConnected&&positions.has(k)&&!links().some(a=>id(a)===k&&visible(a))){
         pane.scrollTop=Math.max(0,positions.get(k)-pane.clientHeight/2);await pause(550);
       }
       let reason='';
       for(let tick=0;tick<12;tick++){
         blocked();
         const found=links().filter(e=>id(e)===k&&visible(e));
         reason=excluded.has(k)?tr('защищён','protected'):!found.length?tr('нет в боковой панели','missing from sidebar'):
           found.some(e=>path(e)!==paths.get(k)||txt(e)!==n)?tr('изменилось название','title changed'):'';
         if(!reason||excluded.has(k))break;
         await pause(250);
       }
       if(reason){
         skipped.push(n+' — '+reason);
         chosen.delete(k);if(excluded.has(k))items.delete(k);
       }else{
         const skip=await remove(k,n,files);
         if(skip){skipped.push(n+' — '+skip);chosen.delete(k)}
         else done++;
       }
       bar.value=index+1;draw();
     }
     say(tr('Исчезло из списка: ','Removed from sidebar: ')+done+tr('. Пропущено: ','. Skipped: ')+skipped.length+'. '+skipped.slice(0,3).join(' · '));
   });
 };
 collect();view=gs().length?'projects':'normal';draw();refresh();
 if(typeof MutationObserver!=='undefined'){
   let timeout;
   const obs=new MutationObserver(()=>{
     if(closed){obs.disconnect();return}
     clearTimeout(timeout);
     timeout=setTimeout(()=>{if(!closed&&!busy&&!review&&!chosen.size){collect();draw();refresh()}},800);
   });
   for(const node of els('aside,nav'))obs.observe(node,{subtree:true,childList:true,characterData:true});
   const close=$('#close').onclick;
   $('#close').onclick=()=>{obs.disconnect();clearTimeout(timeout);close()};
 }
 return 'open';
})();
