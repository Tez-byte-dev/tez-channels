/* FESTIVE (23 Dec 2026): short Merry Christmas / Happy New Year screen when a buyer opens a product. Remove with the festive CSS after the season. */
(function(){
var o=document.createElement('div');o.id='festgo';o.setAttribute('role','status');
o.innerHTML='<div class="lt"></div><div class="ic">🔔🎄🔔</div><h3>Merry Christmas</h3><h4>&amp; Happy New Year</h4><p>Taking you to <b id="fgname">your product</b>…</p>';
document.body.appendChild(o);
document.addEventListener('click',function(e){
 var a=e.target.closest&&e.target.closest('a.pc');
 if(!a||a.classList.contains('soon')||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 var h=a.getAttribute('href');if(!h||h.charAt(0)=='#')return;
 e.preventDefault();var t=a.querySelector('h3,b,.t,strong');document.getElementById('fgname').textContent=t?t.textContent.trim().slice(0,60):'your product';
 o.classList.add('on');setTimeout(function(){location.href=a.href},1400);
},true);
window.addEventListener('pageshow',function(){o.classList.remove('on')});
})();
