// Search box in the header (25 Dec 2026). Reads products.json, shows matches as you type, one press opens the product.
(function(){
var CH={hm:'Hidden Machinery',atb:'After The Bite',crash:'Crashwright',ai:'Machine Meltdowns',studio:'TEZ Media Group'};
// words people may type that are not in the product name (by the end of its link)
var EXTRA={'4Hhju':'parcel delivery text message sms fraud phishing scammer usps bank card money guide','ryDRk':'subscription subscriptions cancelling unsubscribe refund membership amazon prime netflix app bills printable money template letter','Ofp9q':'subscription subscriptions cancelling reminder app bills printable money'};
var SAME={shirt:'tee',shirts:'tee',tshirt:'tee',tshirts:'tee',clothes:'apparel',clothing:'apparel',hat:'cap',hats:'cap',beanie:'cap',cup:'mug',cups:'mug',book:'ebook',books:'ebook',guide:'ebook',guides:'ebook',read:'ebook',reads:'ebook',poster:'print',posters:'print',jumper:'hoodie',sweater:'hoodie',membership:'seat',enroll:'seat',enrol:'seat',join:'seat',scams:'scam',robot:'meltdowns'};
var STOP={the:1,a:1,an:1,and:1,of:1,for:1,to:1,my:1,your:1,you:1,i:1,want:1,on:1,in:1,with:1,about:1};
var box=document.getElementById('sbox'),inp=document.getElementById('sq'),out=document.getElementById('sres'),L=[],cur=-1,hits=[];
if(!inp)return;
function el(t,a,x){var e=document.createElement(t);for(var k in a)e.setAttribute(k,a[k]);if(x!=null)e.textContent=x;return e}
function norm(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/['\u2019]/g,'').replace(/t[- ]shirt/g,'tshirt').replace(/wi[- ]fi/g,'wifi').replace(/[^a-z0-9]+/g,' ').trim()}
function add(p){if(!p.link)return;var id=p.link.split('/').pop(),t=norm(p.title);
 L.push({p:p,t:t.split(' '),o:norm([CH[p.channel],p.type,p.kind,EXTRA[id],/tee/.test(t)?'shirt':'',/cap/.test(t)?'hat':''].join(' ')).split(' ')})}
function near(a,b){ // one wrong, missing or extra letter, or two letters swapped
 if(a.length<4||Math.abs(a.length-b.length)>1)return false;var i=0;while(i<a.length&&a[i]===b[i])i++;
 return a.slice(i+1)===b.slice(i+1)||a.slice(i)===b.slice(i+1)||a.slice(i+1)===b.slice(i)||(a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2))}
function score(w,ws){var s=0;ws.forEach(function(x){s=Math.max(s,x===w?4:x.indexOf(w)===0?3:w.length>2&&x.indexOf(w)>0?1.5:near(w,x)?1:0)});return s}
function find(q){var W=norm(q).split(' ').filter(Boolean),M=W.filter(function(w){return !STOP[w]});if(M.length)W=M;if(!W.length)return[];
 return L.map(function(r){var n=0,z0=false,ok=W.every(function(w){var v=[w].concat(SAME[w]||[]),b=Math.max.apply(0,v.map(function(z){return Math.max(score(z,r.t)*2,score(z,r.o))}));n+=b;if(b<=2&&!v.some(function(z){return score(z,r.t)>1||score(z,r.o)>1}))z0=true;return b>0});return{r:r,n:ok?n:0,z:z0}})
 .filter(function(x,i,A){return x.n&&(!x.z||!A.some(function(y){return y.n&&!y.z}))}).sort(function(a,b){return b.n-a.n}).map(function(x){return x.r.p})}
function price(p){return Number(p.price)?'$'+Number(p.price).toFixed(2).replace('.00',''):'Free'}
function url(p){return p.link+(p.link.indexOf('?')<0?'?':'&')+'utm_source=tezmediahq&utm_medium=search'}
function mark(n){cur=n;[].forEach.call(out.querySelectorAll('a'),function(a,i){a.setAttribute('aria-selected',i===n);if(i===n)a.scrollIntoView({block:'nearest'})});
 if(n>=0)inp.setAttribute('aria-activedescendant','sr'+n);else inp.removeAttribute('aria-activedescendant')}
function shut(){out.hidden=true;inp.setAttribute('aria-expanded',false);mark(-1)}
function show(){var q=inp.value.trim();document.getElementById('sx').hidden=!q;out.textContent='';hits=[];if(!q){shut();return}
 var all=find(q);hits=all.slice(0,8);
 hits.forEach(function(p,i){var a=el('a',{href:url(p),rel:'noopener',role:'option',id:'sr'+i,'aria-selected':false});a.appendChild(el('img',{src:p.image,alt:'',width:52,height:52}));
  var d=el('span',{class:'st'});d.appendChild(el('b',null,p.title));d.appendChild(el('small',null,CH[p.channel]+' \u00b7 '+(p.kind||p.type)));a.appendChild(d);a.appendChild(el('i',null,price(p)));out.appendChild(a)});
 if(!hits.length)out.appendChild(el('p',null,L.length?'Nothing found for \u201c'+q+'\u201d. Try scam, mug, hoodie or ebook.':'Loading products\u2026'));
 else if(all.length>8)out.appendChild(el('p',null,(all.length-8)+' more. Type another word to narrow it down.'));
 out.hidden=false;inp.setAttribute('aria-expanded',true);cur=-1}
inp.addEventListener('input',show);inp.addEventListener('focus',function(){if(inp.value.trim())show()});
inp.addEventListener('keydown',function(e){if(e.key==='Escape'){shut();return}if(out.hidden||!hits.length)return;
 if(e.key==='ArrowDown'){e.preventDefault();mark((cur+1)%hits.length)}else if(e.key==='ArrowUp'){e.preventDefault();mark((cur<=0?hits.length:cur)-1)}});
box.addEventListener('submit',function(e){e.preventDefault();if(!hits.length)show();if(hits.length)location.href=url(hits[cur<0?0:cur])});
document.getElementById('sx').onclick=function(){inp.value='';show();inp.focus()};
document.addEventListener('click',function(e){if(!box.contains(e.target))shut()});
function load(d){var seen={};(d.items||[]).concat(d.drops||[]).forEach(function(p){if(!seen[p.link]){seen[p.link]=1;add(p)}});
 add({title:'All-Access seat: every ebook, one year',channel:'studio',type:'Membership',price:'39.99',image:'assets/tmg-icon-512.png',link:'https://payhip.com/b/ByzaL'});if(inp.value.trim())show()}
if(window.TEZ_PRODUCTS)load(window.TEZ_PRODUCTS);else fetch('products.json',{cache:'no-store'}).then(function(r){return r.json()}).then(load).catch(function(){});
})();
