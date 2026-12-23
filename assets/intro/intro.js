// TMG logo intro (John, 23 Dec 2026): plays the logo reveal once per visit, with Skip. Not shown to reduced-motion visitors.
(function(){
  try{ if(sessionStorage.getItem('tmgIntro')) return; }catch(e){}
  if(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var base=(document.currentScript&&document.currentScript.src)||'';base=base.replace(/intro\.js.*$/,'');
  var portrait=window.innerHeight>window.innerWidth;
  var o=document.createElement('div');o.id='tmgIntro';
  o.setAttribute('style','position:fixed;inset:0;z-index:9999;background:#141210;display:flex;align-items:center;justify-content:center;transition:opacity .6s ease');
  var v=document.createElement('video');
  v.muted=true;v.playsInline=true;v.autoplay=true;v.setAttribute('playsinline','');v.setAttribute('muted','');
  v.poster=base+'poster.jpg';v.src=base+(portrait?'tmg-intro-v.mp4':'tmg-intro-sq.mp4');
  v.setAttribute('style',portrait?'width:100%;height:100%;object-fit:cover':'height:100%;max-width:100%;object-fit:contain');
  var b=document.createElement('button');b.type='button';b.textContent='Skip';b.setAttribute('aria-label','Skip intro');
  b.setAttribute('style','position:absolute;right:20px;bottom:20px;padding:8px 18px;border-radius:999px;border:1px solid rgba(240,207,114,.6);background:rgba(0,0,0,.35);color:#F0CF72;font:600 14px/1 system-ui,sans-serif;cursor:pointer');
  o.appendChild(v);o.appendChild(b);
  var done=false;
  function close(){ if(done) return; done=true; try{sessionStorage.setItem('tmgIntro','1');}catch(e){}
    document.documentElement.style.overflow=''; o.style.opacity='0'; setTimeout(function(){o.remove();},650); }
  b.onclick=close; v.onended=function(){setTimeout(close,300);}; v.onerror=close;
  setTimeout(close,9500);
  document.documentElement.style.overflow='hidden';
  (document.body||document.documentElement).appendChild(o);
  var p=v.play(); if(p&&p.catch) p.catch(close);
})();
