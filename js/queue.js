// Watch queue on device
window.PalmyQueue={list(){return JSON.parse(localStorage.getItem('palmy-queue')||'[]');},add(id){const q=this.list();q.push(id);localStorage.setItem('palmy-queue',JSON.stringify(q));}};
