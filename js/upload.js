const $=s=>document.querySelector(s);
function parseYouTube(input){
  const s=(input||"").trim();
  if(/^[A-Za-z0-9_-]{11}$/.test(s)) return {id:s,type:"video"};
  try{ const u=new URL(s);
    if(u.hostname.includes("youtu.be")) return {id:u.pathname.slice(1,12),type:"video"};
    if(u.pathname.startsWith("/shorts/")) return {id:u.pathname.split("/")[2],type:"short"};
    if(u.pathname.startsWith("/embed/")||u.pathname.startsWith("/live/")) return {id:u.pathname.split("/")[2],type:"video"};
    return {id:u.searchParams.get("v")||"",type:"video"};
  }catch(e){ return {id:"",type:"video"}; }
}
function entry(){
  const p=parseYouTube($("#url").value);
  return {youtubeId:p.id,title:$("#title").value.trim(),type:$("#type").value,channel:$("#channel").value.trim(),
    folder:$("#folder").value.trim().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""),
    description:$("#description").value.trim(),tags:$("#tags").value.split(",").map(t=>t.trim()).filter(Boolean)};
}
function refresh(){
  const p=parseYouTube($("#url").value);
  if(p.id && $("#type").dataset.auto!=="0") $("#type").value=p.type;
  const e=entry(), ok=/^[A-Za-z0-9_-]{11}$/.test(e.youtubeId)&&e.title;
  $("#preview").innerHTML=/^[A-Za-z0-9_-]{11}$/.test(e.youtubeId)
    ? `<img alt="" style="width:100%;max-width:480px;border-radius:14px" src="https://i.ytimg.com/vi/${e.youtubeId}/hqdefault.jpg">` : "";
  $("#out").textContent=JSON.stringify(e,null,2);
  $("#status").textContent=ok?"Ready. Copy or download this entry and add it to data/videos.json — or save it through the backend below."
    :"Add a valid YouTube link or 11-character video ID, plus a title.";
  return e;
}
document.addEventListener("input",refresh);
$("#type").addEventListener("change",e=>{e.target.dataset.auto="0";refresh();});
$("#copy").onclick=async()=>{await navigator.clipboard.writeText(JSON.stringify(entry(),null,2));$("#status").textContent="Copied. Paste it into the items list in data/videos.json.";};
$("#download").onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(entry(),null,2)],{type:"application/json"}));a.download="videos-entry.json";a.click();};
$("#save").onclick=async()=>{
  $("#status").textContent="Trying the backend…";
  try{ const r=await fetch("/api/videos",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(entry())});
    const d=await r.json(); $("#status").textContent=r.ok?("Saved to backend: "+d.item.title):("Backend said: "+(d.error||r.status));
  }catch(e){ $("#status").textContent="No backend reachable here (GitHub Pages is static only). Run: node backend/server.js — then open this page from localhost:8080, or use Copy/Download."; }
};
refresh();
