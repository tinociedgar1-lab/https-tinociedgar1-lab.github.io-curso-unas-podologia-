// Año dinámico
document.addEventListener('DOMContentLoaded', function(){
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});

// Cuenta regresiva (24h desde la primera visita)
(function(){
  const key = 'promo_expira';
  const cd = document.getElementById('cd');
  let end = localStorage.getItem(key);
  if(!end){
    end = Date.now() + 24*60*60*1000;
    localStorage.setItem(key, end);
  } else {
    end = parseInt(end,10);
  }
  function tick(){
    const now = Date.now();
    const rem = Math.max(0, end - now);
    const h = String(Math.floor(rem/3.6e6)).padStart(2,'0');
    const m = String(Math.floor((rem%3.6e6)/6e4)).padStart(2,'0');
    const s = String(Math.floor((rem%6e4)/1000)).padStart(2,'0');
    if (cd) cd.textContent = h+':'+m+':'+s;
    if(rem <= 0){ localStorage.removeItem(key); }
    requestAnimationFrame(tick);
  }
  tick();
})();