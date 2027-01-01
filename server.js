if(process.env.DATA_DIR)process.chdir(process.env.DATA_DIR)
const fs=require('node:fs'),http=require('node:http'),worlds=fs.existsSync('worlds.json')?JSON.parse(fs.readFileSync('worlds.json')):{},live=new Map()
http.createServer((req,res)=>{
res.setHeader('Cache-Control','no-store')
if(req.url==="/health"){res.end("ok");return}
if(process.env.HOST==="0.0.0.0"||process.env.PLAY_PASSWORD){
 const pass=process.env.PLAY_PASSWORD; if(!pass||pass.length<16){res.writeHead(503);return res.end("Playtest closed")}
 const expected="Basic "+Buffer.from("player:"+pass).toString("base64"); if(req.headers.authorization!==expected){res.writeHead(401,{"WWW-Authenticate":"Basic realm=Bellwether"});return res.end()}
}
if(req.url==='/'&&req.method==='GET'){res.setHeader('Content-Type','text/html; charset=utf-8');return res.end(fs.readFileSync(__dirname+'/index.html'))}
if(req.url!='/play'||req.method!='POST'||req.headers['content-type']!='application/json'){res.writeHead(404);return res.end()}
let body='';req.on('data',c=>{body+=c;if(body.length>4096)req.destroy()});req.on('end',()=>{
try{
let {code,name,room,action:a}=JSON.parse(body)
if(!/^[A-Z0-9]{4,16}$/.test(code)||typeof name!='string'||!name.trim()||name.length>24||![0,1,2,3,4].includes(room))throw Error()
let w=worlds[code]??={facts:{},log:[],rounds:[]}
let p=live.get(code)||new Map();live.set(code,p);p.set(name,{room,time:Date.now()})
for(let [k,v] of p)if(Date.now()-v.time>9000)p.delete(k)
if(a){
if(a.kind=='find'&&room<4&&!w.facts[room])w.facts[room]=name
else if(a.kind=='say'&&typeof a.msg=='string')w.log=[...w.log,[name,room,a.msg.slice(0,360)]].slice(-60)
else if(a.kind=='trial'&&room===4&&Object.keys(w.facts).length===4&&a.rev===w.rounds.length&&[0,1,2].includes(a.plan)&&typeof a.msg=='string'&&a.msg.trim())w.rounds.push({...a,name,msg:a.msg.slice(0,360)})
fs.writeFileSync('next.tmp',JSON.stringify(worlds));fs.renameSync('next.tmp','worlds.json')
}
res.end(JSON.stringify({...w,people:[...p]}))
}catch{res.writeHead(400);res.end()}})
}).listen(8080,process.env.HOST||'127.0.0.1',()=>console.log('Open http://localhost:8080'))
