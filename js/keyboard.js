// Keyboard shortcuts: / focuses search
document.addEventListener('keydown',e=>{if(e.key==='/'){const s=document.querySelector('input[type=search],input');if(s){e.preventDefault();s.focus();}}});
