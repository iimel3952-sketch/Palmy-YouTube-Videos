const ROOT = window.SITE_ROOT || "./";
let DB = {folders:[], items:[]};
const $ = s => document.querySelector(s);
const esc = s => String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
async function load(){
  try{ const r = await fetch(ROOT+"data/videos.json"); if(r.ok) DB = await r.json(); }
  catch(e){ /* file:// or offline: show empty state */ }
  return DB;
}
function card(v){
  const watch = v.file ? ROOT+"pages/watch.html?file="+encodeURIComponent(v.file)+"&type="+encodeURIComponent(v.type||"video") : ROOT+"pages/watch.html?id="+encodeURIComponent(v.youtubeId)+"&type="+encodeURIComponent(v.type||"video");
  const tags = (v.tags||[]).slice(0,3).map(t=>`<span class="tag">${esc(t)}</span>`).join("");
  const media = v.file ? `<video controls preload="metadata" src="${ROOT}${esc(v.file)}" style="width:100%;aspect-ratio:${v.type==="short"?"9/16":"16/9"};background:#000"></video>` : `<a class="thumb" href="${watch}"><img loading="lazy" alt="" src="https://i.ytimg.com/vi/${esc(v.youtubeId)}/hqdefault.jpg"><span class="badge">${v.type==="short"?"Short":"Video"}</span></a>`;
  const open = v.file ? `<p><a href="${watch}">Watch</a> · <a href="${ROOT}${esc(v.file)}">Open video file</a></p>` : `<p><a href="https://www.youtube.com/watch?v=${esc(v.youtubeId)}" target="_blank" rel="noopener">Watch on YouTube</a></p>`;
  return `<article class="card" data-id="${esc(v.youtubeId||v.file)}">${media}<div class="body"><button type="button" class="fav-btn" data-fav="${esc(v.youtubeId||v.file)}" aria-pressed="false" title="Add to favorites">☆</button><h3>${esc(v.title)}</h3><p class="muted">${esc(v.channel||"")}</p><span class="tag">${v.type==="short"?"Short":"Video"}</span>${v.folder?`<span class="tag">${esc(v.folder)}</span>`:""}${tags}${open}</div></article>`;
}
function render(el, items, emptyText){
  if(!el) return;
  el.innerHTML = items.length ? items.map(card).join("") : `<div class="empty">${esc(emptyText)}</div>`;
}
function filtered(type){
  const q = ($("#q")?.value||"").toLowerCase(), f = $("#folder")?.value||"";
  return DB.items.filter(v=>(!type||v.type===type)&&(!f||v.folder===f)&&
    (!q||(v.title+" "+(v.channel||"")+" "+(v.folder||"")+" "+(v.tags||[]).join(" ")).toLowerCase().includes(q)));
}
async function initList(type, gridId){
  await load();
  const sel=$("#folder");
  if(sel){sel.innerHTML='<option value="">All folders</option>'+DB.folders.map(f=>`<option value="${esc(f.slug)}">${esc(f.name)}</option>`).join("");
    sel.onchange=()=>render($(gridId),filtered(type),"Nothing here yet. Add one on the Upload page.");}
  const q=$("#q");if(q)q.oninput=()=>render($(gridId),filtered(type),"No matches. Try another search.");
  render($(gridId),filtered(type),type==="short"?"No Shorts yet. Add the first one on the Upload page.":"No videos yet.");
  const c=$("#counts");if(c)c.textContent=DB.items.filter(v=>v.type!=="short").length+" videos · "+DB.items.filter(v=>v.type==="short").length+" Shorts · "+DB.folders.length+" folders";
}
async function initHome(){
  await load();
  render($("#videos"), DB.items.filter(v=>v.type!=="short").slice(0,6), "No videos yet.");
  render($("#shorts"), DB.items.filter(v=>v.type==="short").slice(0,8), "No Shorts yet. Add the first one on the Upload page.");
  const c=$("#counts"); if(c) c.textContent = DB.items.filter(v=>v.type!=="short").length+" videos · "+DB.items.filter(v=>v.type==="short").length+" Shorts · "+DB.folders.length+" folders";
}
async function initFolders(){
  await load();
  $("#folders").innerHTML = DB.folders.map(f=>{
    const n=DB.items.filter(v=>v.folder===f.slug).length;
    return `<article class="card"><div class="body"><h3>${esc(f.name)}</h3><p class="muted">${esc(f.description||"")}</p><span class="tag">${n} item${n===1?"":"s"}</span><p><a href="videos.html">Videos</a> · <a href="shorts.html">Shorts</a></p></div></article>`;
  }).join("") || '<div class="empty">No folders yet.</div>';
}
async function initWatch(){
  await load();
  const p=new URLSearchParams(location.search), id=p.get("id")||"", file=p.get("file")||"", type=p.get("type")||"video";
  const v=file ? DB.items.find(x=>x.file===file) : DB.items.find(x=>x.youtubeId===id);
  document.title=(v?v.title:"Watch")+" · Palmy YouTube Videos";
  $("#title").textContent=v?v.title:"Watch";
  $("#meta").textContent=v?((v.channel||"")+" · "+(v.folder||"")):"";
  if(file){
    $("#player").innerHTML=`<video controls autoplay src="${ROOT}${esc(file)}" style="width:100%;height:100%;background:#000"></video>`;
    if(type==="short") $("#player").classList.add("short-frame");
    const yt=$("#ytlink"); if(yt){ yt.href=ROOT+file; yt.textContent="Open video file"; }
  } else if(/^[A-Za-z0-9_-]{11}$/.test(id)){
    $("#player").innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${id}" title="YouTube player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    if(type==="short") $("#player").classList.add("short-frame");
    $("#ytlink").href="https://www.youtube.com/watch?v="+id;
  } else $("#player").innerHTML='<div class="empty">No valid video in this link.</div>';
}
