const fs=require('fs'),vm=require('vm'),assert=require('assert')
const script=fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]
function client(protocol,storage={}){
let nodes={},ctx={console,localStorage:storage,location:{protocol},setInterval(){},setTimeout,fetch:(u,o)=>fetch('http://localhost:8080'+u,o),document:{getElementById(id){return nodes[id]??={value:'',getContext(){return new Proxy({},{get:()=>()=>{}})}}}}}
return s=>vm.runInNewContext(s,ctx)
}
;(async()=>{
for(let proto of ['file:','http:']){
let a=client(proto),b=proto==='file:'?a:client(proto),code='T'+Date.now()
await a(script+';code="'+code+'";name0="A";sync()')
if(b!==a)await b(script+';code="'+code+'";name0="B";sync()')
for(let i=0;i<4;i++)await (i%2?b:a)('room='+i+';sync({kind:"find"})')
await a('room=4;sync({kind:"say",msg:"hello"})')
assert.equal(a('Object.keys(w.facts).length'),4)
for(let i=0;i<3;i++)await a('sync({kind:"trial",plan:'+i+',rev:revision,msg:"forecast"})')
await b('sync()')
assert.equal(b('w.log[0][2]'),'hello')
assert.equal(b('JSON.stringify(w.rounds.map(out))'),'[[4,40,12,4,0],[12,60,0,4,8],[4,60,12,0,4]]')
console.log(proto,code,'passed')
}
})()
