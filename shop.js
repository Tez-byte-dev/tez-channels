// TEZ Media Group storefront: renders products.json (shop, new designs, coming soon) and feed.json (latest episodes).
// To add or change a product, edit products.json only. Checkout happens on shop.tezmediahq.com (Fourthwall).
(function(){
var CH={
 hm:{name:'Hidden Machinery',tag:'The secret engineering inside everyday things, in 3D.',icon:'assets/hm-icon.jpg',url:'https://www.youtube.com/@HiddenMachinery3D',c:'#5BC0EB'},
 atb:{name:'After The Bite',tag:'What everyday food really does inside your body.',icon:'assets/atb-icon.jpg',url:'https://www.youtube.com/@AfterTheBiteTV',c:'#F2B84B'},
 crash:{name:'Crashwright',tag:'True money disasters, told as stories.',icon:'assets/crashwright-icon.jpg',url:'https://www.youtube.com/channel/UCf2dSAZsUjRLJn9uqyGRXmA',c:'#E0604F'},
 ai:{name:'Machine Meltdowns',tag:'True stories of AI going wrong, and why.',icon:'assets/mm-icon.jpg',url:'https://www.youtube.com/channel/UCY3WWnKsdK17WzRKSq7UhTg',c:'#9B8CFF'},
 studio:{name:'TEZ Media Group',tag:'Studio classics',icon:'assets/favicon.png',url:'#',c:'#F5C542'}
};
var TYPES=['all','Apparel','Accessories','Prints','Ebooks','Bundles','Books','Classroom','Services','Coming'];
var state={ch:'all',type:'all'},DATA={items:[],coming:[],drops:[]},$=function(i){return document.getElementById(i)};
function el(t,a,txt){var e=document.createElement(t);for(var k in a)e.setAttribute(k,a[k]);if(txt!=null)e.textContent=txt;return e}
function money(n){if(!Number(n))return 'Free';return '$'+Number(n).toFixed(2).replace('.00','')}
function kind(p){var t=p.title.toLowerCase();return p.kind||(/hoodie/.test(t)?'Hoodies':/tee/.test(t)?'Tees':/cap|hat/.test(t)?'Hats':/mug/.test(t)?'Mugs':/poster|print/.test(t)?'Prints':/sticker/.test(t)?'Stickers':p.type)}
function link(p,m){return p.link?p.link+'?utm_source=tezmediahq&utm_medium='+m:'#newsletter'}
function card(p,m,badge){var c=CH[p.channel]||CH.studio;var a=el('a',{class:'pc',href:link(p,m),rel:'noopener'});
 var f=el('div',{class:'ph'});f.appendChild(el('img',{src:p.image,alt:p.title,loading:'lazy',width:400,height:400}));
 var b=badge||p.badge;if(b)f.appendChild(el('span',{class:'badge'+(badge?' r':'')},b));a.appendChild(f);
 a.appendChild(el('small',null,c.name+' · '+kind(p)));a.appendChild(el('b',null,p.title));
 a.appendChild(el('div',{class:'pr'},p.link||!Number(p.price)?money(p.price):'From '+money(p.price)));return a}
function soon(p){var c=CH[p.channel]||CH.studio;var a=el('a',{class:'pc soon',href:'#newsletter'});
 var f=el('div',{class:'ph'});f.appendChild(el('img',{src:c.icon,alt:'',loading:'lazy'}));f.appendChild(el('span',{class:'badge'},'Coming soon'));a.appendChild(f);
 a.appendChild(el('small',null,c.name+' · '+p.type));a.appendChild(el('b',null,p.title));a.appendChild(el('div',{class:'pr'},'Notify me'));return a}
function draw(){var g=$('grid');g.textContent='';
 var okc=function(p){return state.ch==='all'||p.channel===state.ch};
 if(state.type!=='Coming'){DATA.items.filter(function(p){return okc(p)&&(state.type==='all'||p.type===state.type)}).forEach(function(p){g.appendChild(card(p,'hub'))});
  DATA.drops.filter(function(p){var ty=/Tees|Hoodies|Hats/.test(p.kind)?'Apparel':/Mugs|Home|Bottles|Journals/.test(p.kind)?'Accessories':p.kind;return okc(p)&&(state.type==='all'||ty===state.type)}).forEach(function(p){g.appendChild(card(p,'hub','New design'))})}
 DATA.coming.filter(function(p){return okc(p)&&(state.type==='all'||state.type==='Coming'||p.type===state.type)}).forEach(function(p){g.appendChild(soon(p))});
 if(!g.children.length)g.appendChild(el('p',{class:'count'},'Nothing here yet. New products are on the way.'));
 document.querySelectorAll('[data-ch]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.ch===state.ch)});
 document.querySelectorAll('[data-type]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.type===state.type)})}
function go(t,ch){state.type=TYPES.indexOf(t)>-1?t:'all';state.ch=ch||'all';draw()}
function chips(){TYPES.forEach(function(t){var b=el('button',{type:'button','data-type':t},t==='all'?'Everything':t==='Coming'?'Coming soon':t==='Accessories'?'Mugs & hats':t);b.onclick=function(){state.type=t;draw()};$('chty').appendChild(b)});
 [['all','All channels']].concat(Object.keys(CH).map(function(k){return[k,CH[k].name]})).forEach(function(x){var b=el('button',{type:'button','data-ch':x[0]},x[1]);b.onclick=function(){state.ch=x[0];draw()};$('chch').appendChild(b)})}
function chans(){Object.keys(CH).filter(function(k){return k!=='studio'}).forEach(function(k){var c=CH[k],d=el('div',{class:'ch',style:'--c:'+c.c});
 d.appendChild(el('img',{src:c.icon,alt:'',width:56,height:56}));d.appendChild(el('b',null,c.name));d.appendChild(el('p',null,c.tag));
 var l=el('div',{class:'lk'}),s=el('a',{href:'#shop'},'Shop');s.onclick=function(){go('all',k)};l.appendChild(s);l.appendChild(el('a',{href:c.url,rel:'noopener'},'Watch on YouTube'));d.appendChild(l);$('chans').appendChild(d)})}
function cats(){var img={'T-shirts':'fw-crashwright-seal-tee.png','Hoodies':'fw-machine-meltdowns-back-logo-hoodie.png','Hats':'fw-crashwright-seal-cap.png','Mugs':'fw-after-the-bite-grandads-kitchen-wraparound-mug.png','Prints':'fw-after-the-bite-journey-of-a-bite-kitchen-poster.png','Ebooks':'crash-ebook.jpg'};
 [['T-shirts','Apparel'],['Hoodies','Apparel'],['Hats','Accessories'],['Mugs','Accessories'],['Prints','Prints'],['Ebooks','Ebooks']].forEach(function(x){
  var a=el('a',{class:'cat',href:'#shop'}),d=el('div');d.appendChild(el('img',{src:'assets/drops/'+img[x[0]],alt:'',loading:'lazy'}));a.appendChild(d);a.appendChild(el('b',null,x[0]));a.onclick=function(){go(x[1])};$('cats').appendChild(a)})}
function videos(feed){var all=[];Object.keys(feed.channels||{}).forEach(function(k){(feed.channels[k]||[]).slice(0,2).forEach(function(v){all.push({k:k,v:v})})});
 all.sort(function(a,b){return String(b.v.published).localeCompare(String(a.v.published))});if(!all.length)return;$('vids').textContent='';
 var n=0;Object.keys(feed.channels).forEach(function(k){n+=feed.channels[k].length});$('epc').textContent=n;
 all.slice(0,8).forEach(function(x){var c=CH[x.k]||CH.studio;var a=el('a',{class:'vc',href:x.v.link,rel:'noopener',style:'--c:'+c.c});
  a.appendChild(el('img',{src:x.v.thumb||'https://i.ytimg.com/vi/'+x.v.id+'/mqdefault.jpg',alt:'',loading:'lazy',width:320,height:180}));
  a.appendChild(el('small',null,c.name));a.appendChild(el('b',null,x.v.title));$('vids').appendChild(a)})}
function start(d){DATA=d;DATA.drops=d.drops||[];
 var col=$('collage'),pics=[];['fw-hidden-machinery-cutaway-reactor-tee-white','fw-after-the-bite-lets-see-grandad-mug','fw-crashwright-anatomy-of-a-bubble-print'].forEach(function(n){DATA.drops.forEach(function(p){if(p.image.indexOf(n)>-1){if(pics.indexOf(p)<0)pics.push(p)}})});
 pics.forEach(function(p){col.appendChild(el('img',{src:p.image,alt:p.title}))});
 DATA.drops.slice(0,8).forEach(function(p){$('drops').appendChild(card(p,'drops','New'))});
 cats();$('count').textContent=(d.items.length+DATA.drops.length)+' products · '+d.coming.length+' coming soon';draw()}
document.querySelectorAll('[data-go]').forEach(function(a){a.addEventListener('click',function(){go(a.dataset.go);$('mn').classList.remove('open')})});
var mb=$('mb');mb.onclick=function(e){e.stopPropagation();var o=$('mn').classList.toggle('open');mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Close menu':'Open menu')};
document.addEventListener('click',function(e){if(!$('mn').contains(e.target)){$('mn').classList.remove('open');mb.setAttribute('aria-expanded',false)}});
$('mn').querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){$('mn').classList.remove('open');mb.setAttribute('aria-expanded',false)})});
chips();chans();
var P=window.TEZ_PRODUCTS,F=window.TEZ_FEED;
if(P)start(P);else fetch('products.json',{cache:'no-store'}).then(function(r){return r.json()}).then(start).catch(function(){});
if(F)videos(F);else fetch('feed.json',{cache:'no-store'}).then(function(r){return r.ok?r.json():{}}).then(videos).catch(function(){});
})();
