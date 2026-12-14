const fs=require('node:fs'),vm=require('node:vm'),a=require('node:assert/strict');
const els={}; const calls=[]; const grad={addColorStop(){}};
const canvasAPI=()=>new Proxy({createLinearGradient:()=>grad,getImageData:()=>({data:new Uint8ClampedArray([0,0,0,255])})},{get:(o,k)=>o[k]??((...args)=>{if(k==='drawImage')calls.push(args)})});
const values={layout:'panorama',zone:'half',fit:'contain',scene:'scene'};
function elem(id){return els[id]??=( {value:values[id],width:1440,height:720, getContext:canvasAPI,setAttribute(k,v){this[k]=v}})}
const src=fs.readFileSync('index.html','utf8').match(/<script>(.*?)<\/script>/s)[1];
const scope={document:{getElementById:elem,createElement:()=>elem('ink')},matchMedia:()=>({matches:true}),requestAnimationFrame(){},assert:a,Uint8ClampedArray,calls};
vm.runInNewContext(src+`
assert.equal(panels,3);assert.equal(dimensions(3).w/dimensions(3).h,1.912);
assert.deepEqual(projection(100,100,200,100,false),[50,0,100,100]);
assert.deepEqual(projection(100,100,200,100,true),[0,-50,200,200]);
assert.deepEqual([...removeBlack(new Uint8ClampedArray([0,0,0,255,64,0,0,255,255,255,255,255]))],[0,0,0,0,255,0,0,64,255,255,255,255]);
draw();assert.equal(calls.length,3);assert.ok(calls[2][1]>calls[1][1]);assert.equal(calls[0][8],dimensions(3).h/2);
get('layout').value='repeat';calls.length=0;draw();assert.equal(calls.length,3);assert.ok(calls.every(v=>v[1]===0));
get('one').onclick();assert.equal(panels,1);assert.equal(get('layout').disabled,true);
get('zone').value='full';calls.length=0;draw();assert.equal(calls[0][8],dimensions(1).h);
get('play').onclick();assert.equal(running,true);get('play').onclick();assert.equal(running,false);
get('demo').onclick();assert.equal(media,null);
`,scope);
console.log('OK: single/three panels, gap slices, repeated panels, half/full, fit, black, pause, reset');
