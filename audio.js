// Browsers may block sound until the first tap, click or key press
(()=>{const song=document.getElementById("song"),hint=document.getElementById("hint"),ev=["pointerup","touchend","click","keydown"];
const stop=()=>{hint.hidden=true;ev.forEach(e=>removeEventListener(e,go,true));};
const go=()=>song.play().then(stop,()=>{});
ev.forEach(e=>addEventListener(e,go,true));
song.play().then(stop,()=>{hint.hidden=false;});})();
