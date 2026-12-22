const assert=require('assert');let listener,opened=0,ran=0;
global.chrome={i18n:{getMessage:id=>id},action:{onClicked:{addListener:fn=>listener=fn},setBadgeText:async()=>{},setTitle:async()=>{}},tabs:{create:async opts=>{assert.equal(opts.url,'https://chatgpt.com/');opened++}},scripting:{executeScript:async opts=>{ran++;assert.deepEqual(opts.files,['panel.js']);return [{result:'open'}]}}}
require('../extension/worker.js');
(async()=>{for(const url of ['https://chatgpt.com/c/abc','https://chatgpt.com.example.org/','edge://settings','https://chatgpt.com/'])await listener({id:12,url});assert.equal(ran,2);assert.equal(opened,2);console.log('worker ok')})()
