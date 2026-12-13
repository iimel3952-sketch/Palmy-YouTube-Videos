// Palmy YouTube Videos backend — zero dependencies, Node 18+.
// Run: node backend/server.js  then open http://localhost:8080
// Serves the static site + a small JSON API. GitHub Pages runs the static
// site only; this backend runs wherever you host Node.
const http=require("http"),fs=require("fs"),path=require("path");
const ROOT=path.join(__dirname,".."),DATA=path.join(ROOT,"data","videos.json");
const PORT=process.env.PORT||8080;
const MIME={".html":"text/html",".css":"text/css",".js":"text/javascript",".json":"application/json",".md":"text/plain",".png":"image/png",".jpg":"image/jpeg",".svg":"image/svg+xml"};
const readDB=()=>JSON.parse(fs.readFileSync(DATA,"utf8"));
const writeDB=db=>fs.writeFileSync(DATA,JSON.stringify(db,null,2)+"\n");
const json=(res,code,obj)=>{res.writeHead(code,{"Content-Type":"application/json","Access-Control-Allow-Origin":"*"});res.end(JSON.stringify(obj));};
function parseYouTube(input){
  const s=String(input||"").trim();
  if(/^[A-Za-z0-9_-]{11}$/.test(s))return{id:s,type:"video"};
  try{const u=new URL(s);
    if(u.hostname.includes("youtu.be"))return{id:u.pathname.slice(1,12),type:"video"};
    if(u.pathname.startsWith("/shorts/"))return{id:u.pathname.split("/")[2],type:"short"};
    if(u.pathname.startsWith("/embed/")||u.pathname.startsWith("/live/"))return{id:u.pathname.split("/")[2],type:"video"};
    return{id:u.searchParams.get("v")||"",type:"video"};
  }catch(e){return{id:"",type:"video"};}
}
function cleanItem(b){
  const p=parseYouTube(b.youtubeId||b.url||"");
  const item={youtubeId:p.id,title:String(b.title||"").trim(),
    type:(b.type==="short"||b.type==="video")?b.type:p.type,
    channel:String(b.channel||"").trim(),
    folder:String(b.folder||"").trim().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""),
    description:String(b.description||"").trim(),
    tags:Array.isArray(b.tags)?b.tags.map(String):String(b.tags||"").split(",").map(t=>t.trim()).filter(Boolean)};
  if(!/^[A-Za-z0-9_-]{11}$/.test(item.youtubeId))throw new Error("Need a valid YouTube link or 11-character video ID.");
  if(!item.title)throw new Error("Need a title.");
  return item;
}
const server=http.createServer((req,res)=>{
  const u=new URL(req.url,"http://localhost");
  if(req.method==="OPTIONS"){res.writeHead(204,{"Access-Control-Allow-Origin":"*","Access-Control-Allow-Methods":"GET,POST,OPTIONS","Access-Control-Allow-Headers":"Content-Type"});return res.end();}
  if(u.pathname.startsWith("/api/")){
    try{
      const db=readDB();
      if(req.method==="GET"&&u.pathname==="/api/health")return json(res,200,{ok:true,videos:db.items.filter(v=>v.type!=="short").length,shorts:db.items.filter(v=>v.type==="short").length,folders:db.folders.length});
      if(req.method==="GET"&&u.pathname==="/api/videos")return json(res,200,{items:db.items.filter(v=>v.type!=="short")});
      if(req.method==="GET"&&u.pathname==="/api/shorts")return json(res,200,{items:db.items.filter(v=>v.type==="short")});
      if(req.method==="GET"&&u.pathname==="/api/folders")return json(res,200,{folders:db.folders});
      if(req.method==="POST"&&(u.pathname==="/api/videos"||u.pathname==="/api/upload/prepare")){
        let body="";req.on("data",c=>body+=c);req.on("end",()=>{
          try{const item=cleanItem(JSON.parse(body||"{}"));
            if(u.pathname==="/api/upload/prepare")
              return json(res,200,{ready:true,item,checklist:["Title, description and tags set.","Shorts: vertical, 3 minutes or less.","Thumbnail ready.","Upload in YouTube Studio (signed in as the channel), then save the entry here."],studio:"https://studio.youtube.com/"});
            const i=db.items.findIndex(v=>v.youtubeId===item.youtubeId);
            if(i>=0)db.items[i]=item;else db.items.unshift(item);
            if(item.folder&&!db.folders.some(f=>f.slug===item.folder))db.folders.push({slug:item.folder,name:item.folder,description:""});
            writeDB(db);return json(res,201,{ok:true,item});
          }catch(e){return json(res,400,{error:e.message});}
        });return;
      }
      return json(res,404,{error:"Unknown API route."});
    }catch(e){return json(res,500,{error:e.message});}
  }
  let p=decodeURIComponent(u.pathname);if(p==="/")p="/index.html";
  const file=path.normalize(path.join(ROOT,p));
  if(!file.startsWith(ROOT)||!fs.existsSync(file)||fs.statSync(file).isDirectory()){
    res.writeHead(404,{"Content-Type":"text/html"});return res.end(fs.readFileSync(path.join(ROOT,"404.html")));
  }
  res.writeHead(200,{"Content-Type":MIME[path.extname(file)]||"application/octet-stream"});
  fs.createReadStream(file).pipe(res);
});
server.listen(PORT,()=>console.log("Palmy YouTube Videos: http://localhost:"+PORT));
