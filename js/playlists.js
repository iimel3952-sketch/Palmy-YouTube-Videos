// Playlist helpers
window.PalmyPlaylists={groupByFolder(items){return items.reduce((a,v)=>{(a[v.folder]=a[v.folder]||[]).push(v);return a;},{});}};
