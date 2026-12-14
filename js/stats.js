// Counts
window.PalmyStats={counts(items){return{videos:items.filter(v=>v.type==='video').length,shorts:items.filter(v=>v.type==='short').length};}};
