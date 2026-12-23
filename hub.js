// TEZ Media Group hub: renders channels, latest videos and posts from feed.json.
// feed.json is rewritten by n8n (Flow 2 "Hub feed"); this file never needs editing for new content.
(function(){
var CH=[
 {key:'hm',name:'Hidden Machinery',tag:'The secret engineering inside everyday things, in 3D.',icon:'assets/hm-icon.jpg',url:'https://www.youtube.com/@HiddenMachinery3D',c:'#1b2a3a',a:'#5BC0EB'},
 {key:'atb',name:'After The Bite',tag:'What everyday foods really do inside your body.',icon:'assets/atb-icon.jpg',url:'https://www.youtube.com/@AfterTheBiteTV',c:'#3a2a10',a:'#F2B84B'},
 {key:'crash',name:'Crashwright',tag:'True money disasters, told as stories.',icon:'assets/crashwright-icon.jpg',url:'https://www.youtube.com/channel/UCf2dSAZsUjRLJn9uqyGRXmA',c:'#3a1414',a:'#E0604F'},
 {key:'ai',name:'TEZ AI Pulse',tag:'The AI news that actually matters for your work.',icon:'assets/ai-icon.jpg',url:'https://www.youtube.com/channel/UCY3WWnKsdK17WzRKSq7UhTg',c:'#16182a',a:'#F5C542'}
];
function el(t,a,txt){var e=document.createElement(t);for(var k in a)e.setAttribute(k,a[k]);if(txt!=null)e.textContent=txt;return e}
function day(d){var x=new Date(d);return isNaN(x)?'':x.toLocaleDateString(undefined,{day:'numeric',month:'short'})}
function render(feed){
 var box=document.getElementById('channels');box.textContent='';
 CH.forEach(function(c){
  var card=el('article',{class:'ch',style:'--c:'+c.c+';--a:'+c.a});
  var top=el('div',{class:'top'});top.appendChild(el('img',{class:'av',src:c.icon,alt:'',width:56,height:56}));
  var t=el('div');t.appendChild(el('b',null,c.name));t.appendChild(el('small',null,c.tag));top.appendChild(t);card.appendChild(top);
  var vids=((feed.channels||{})[c.key]||[]).slice(0,2);
  if(vids.length){var l=el('div',{class:'latest'});vids.forEach(function(v){var a=el('a',{href:v.link,rel:'noopener'});a.appendChild(el('img',{src:'https://i.ytimg.com/vi/'+v.id+'/mqdefault.jpg',alt:'',loading:'lazy'}));a.appendChild(el('span',null,v.title));l.appendChild(a)});card.appendChild(l)}
  card.appendChild(el('a',{class:'go',href:c.url,rel:'noopener'},'Watch on YouTube →'));
  box.appendChild(card)});
 var posts=(feed.posts||[]).slice(0,12);
 if(posts.length){var p=document.getElementById('posts');p.textContent='';
  posts.forEach(function(x){var a=el('a',{class:'post',href:x.link,rel:'noopener'});a.appendChild(el('span',{class:'tag'},x.platform));
   a.appendChild(el('span',null,(x.channel?x.channel+': ':'')+x.text));a.appendChild(el('time',{datetime:x.date},day(x.date)));p.appendChild(a)})}
 if(feed.updated)document.getElementById('upd').textContent='Updated '+new Date(feed.updated).toLocaleString();
}
render({});
fetch('feed.json',{cache:'no-store'}).then(function(r){return r.ok?r.json():{}}).then(render).catch(function(){});
var C=window.TEZ||{};
document.querySelectorAll('.tile[data-merch]').forEach(function(a){if(C.merch){a.href=C.merch;a.hidden=false}});
document.querySelectorAll('.tile[data-discord]').forEach(function(a){if(C.discord){a.href=C.discord;a.hidden=false}});
})();
