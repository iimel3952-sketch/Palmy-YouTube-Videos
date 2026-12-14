// Watch history on device
window.PalmyHistory={add(id){const h=JSON.parse(localStorage.getItem('palmy-history')||'[]');h.unshift(id);localStorage.setItem('palmy-history',JSON.stringify([...new Set(h)].slice(0,50)));}};
