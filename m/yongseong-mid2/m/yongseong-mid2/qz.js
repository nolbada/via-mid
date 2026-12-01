(function(){
var CF=window.QZ,app=document.getElementById('app');
if(!CF||!app)return;
var SCN=CF.school||'운동중2',PF=(CF.pf||'udm2:')+CF.id+':',PER=CF.per,N=Math.ceil(CF.q.length/PER),Q=CF.q;
var NO=['①','②','③','④','⑤'];
var QS=location.search;
function gp(k){var m=new RegExp('[?&]'+k+'=([^&]*)').exec(QS);return m?m[1]:''}
function esc(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function jg(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}}
function js(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function en(h){return '<span lang="en" translate="no">'+h+'</span>'}
function ld(n){var s=jg(PF+'r'+n,null);if(!s||!s.a)s={a:[]};return s}
function sv(n,s){s.t=Date.now();js(PF+'r'+n,s)}
function rq(n){var a=[],i=(n-1)*PER;for(;i<n*PER&&i<Q.length;i++)a.push(i);return a}
function done(n){var s=ld(n),c=0;rq(n).forEach(function(g,k){if(s.a[k]!=null)c++});return c}
function score(n){var s=ld(n),c=0;rq(n).forEach(function(g,k){if(s.a[k]!=null&&s.a[k]===Q[g].a)c++});return c}
function wrongList(){var w=[];for(var n=1;n<=N;n++){var s=ld(n);rq(n).forEach(function(g,k){if(s.a[k]!=null&&s.a[k]!==Q[g].a)w.push({g:g,p:s.a[k]})})}return w}
function bar(href,label,right){var d=el('div','bar');var a=el('a','pill','‹ '+label);a.href=href;d.appendChild(a);if(right)d.appendChild(el('span','pr',right));return d}
function foot(href,label){var a=el('a','zlk',label);a.href=href;app.appendChild(a);app.appendChild(el('div','foot','비타민 영어클리닉 · '+esc(SCN)))}
function top(){window.scrollTo(0,0)}

/* 문제 본문 */
function qhead(q,g){return '<div class="zqn"><span>No. '+(g+1)+'</span><small>'+esc(q.src)+'</small></div>'}
function qbody(q){
 var h='<div class="ins">'+q.ins+'</div>';
 if(q.box)h+='<div class="box" lang="en" translate="no">'+q.box+'</div>';
 if(q.stem)h+='<div class="stem" lang="en" translate="no">'+q.stem+'</div>';
 return h}
function optHtml(q,i,cls){
 var o=q.o[i];
 return '<button type="button" class="op'+(cls?' '+cls:'')+'" data-i="'+i+'"><span class="zno">'+NO[i]+'</span><span class="tx">'+en(o.h)+(o.ko?'<div class="zko opko">'+esc(o.ko)+'</div>':'')+'</span></button>'}

/* 해설 카드 */
function pits(q,p){
 var h='<div class="zpit"><div class="pl">이것만은 노트에 쓰자 1 · 정답의 근거</div>'+q.n1.map(function(l){return '<div class="pn" lang="en" translate="no">'+esc(l)+'</div>'}).join('')+'</div>';
 var w=q.n2[p]||[];
 if(w.length)h+='<div class="zpit"><div class="pl">이것만은 노트에 쓰자 2 · 내가 고른 답이 틀린 이유</div>'+w.map(function(l){return '<div class="pn" lang="en" translate="no">'+esc(l)+'</div>'}).join('')+'</div>';
 return h}
function card(q,p,full){
 var c=q.o[q.a],h='';
 if(p===q.a)h+='<div class="band o"><b>정답</b><span lang="en" translate="no">'+NO[q.a]+' '+c.h+'</span>'+(c.ko?'<small>'+esc(c.ko)+'</small>':'')+'</div>';
 else if(p==null)h+='<div class="band o"><b>정답</b><span lang="en" translate="no">'+NO[q.a]+' '+c.h+'</span>'+(c.ko?'<small>'+esc(c.ko)+'</small>':'')+'</div>';
 else h+='<div class="band"><b>오답</b><span lang="en" translate="no">정답 '+NO[q.a]+' '+c.h+'</span>'+(c.ko?'<small>'+esc(c.ko)+'</small>':'')+'</div>';
 if(q.stemko)h+='<div class="zko">'+esc(q.stemko)+'</div>';
 if(q.ln){h+='<div class="sh">문장 하나씩 확인</div>';q.ln.forEach(function(l,k){h+='<div class="lnx '+(l.ok?'o':'x')+'"><div class="en" lang="en" translate="no"><em>'+('ⓐⓑⓒⓓⓔⓕ'.charAt(k))+' '+(l.ok?'옳음':'틀림')+'</em>'+esc(l.h)+'</div><div class="zko">'+esc(l.ko)+'</div><div class="rs">'+esc(l.r)+'</div></div>'})}
 h+='<div class="sh">보기 풀이</div>';
 q.o.forEach(function(o,i){
  var cl=i===q.a?' zok':(i===p?' zpk':'');
  h+='<div class="oc'+cl+'"><div class="zt">'+'<span>'+NO[i]+'</span><span lang="en" translate="no">'+o.h+'</span>'+(i===q.a?'<i>정답'+(i===p?' · 내가 고름':'')+'</i>':(i===p?'<i>내가 고름</i>':''))+'</div>'+(o.ko?'<div class="zk">'+esc(o.ko)+'</div>':'')+'<div class="r">'+esc(o.r)+'</div></div>'});
 h+=pits(q,p);
 return h}

/* 목록 */
function viewHome(){
 app.innerHTML='';
 var b=bar('won.html#yu','원문');app.appendChild(b);
 app.appendChild(el('div','hh','<b>'+esc(CF.title)+'</b><small>'+esc(CF.sub)+'</small>'));
 var tot=0,ok=0,nxt=0;
 for(var n=1;n<=N;n++){var d=done(n);tot+=d;ok+=score(n);if(!nxt&&d<rq(n).length)nxt=n}
 app.appendChild(el('div','prog','<i style="width:'+Math.round(tot*100/Q.length)+'%"></i>'));
 if(CF.study){var s=el('a','hrow',"<span><b>"+esc(CF.study.t)+"</b><small>"+esc(CF.study.s)+"</small></span>");s.href=CF.study.href;app.appendChild(s)}
 if(nxt){var d=done(nxt),r=el('a','hrow go1','<span><b>'+(d?'이어 풀기':'풀기 시작')+'</b><small>'+nxt+'회 '+(d+1)+'번부터</small></span><em>'+nxt+'회</em>');r.href=location.pathname+'?r='+nxt;app.appendChild(r)}
 for(var n=1;n<=N;n++){(function(n){
  var d=done(n),len=rq(n).length,tx='',cl='';
  if(d>=len){tx=score(n)+' / '+len;cl=score(n)===len?'o':''}else if(d>0){tx=d+' / '+len+' 푸는 중'}
  var r=el('a','hrow','<span><b>'+n+'회</b><small>'+(rq(n)[0]+1)+'번 ~ '+(rq(n)[len-1]+1)+'번</small></span>'+(tx?'<em class="'+cl+'">'+tx+'</em>':''));
  r.href=location.pathname+'?r='+n;app.appendChild(r)})(n)}
 var wl=wrongList();
 if(wl.length){var w=el('a','hrow','<span><b>틀린 문제</b><small>처음 풀었을 때 틀린 문제</small></span><em class="x">'+wl.length+'문제</em>');w.href=location.pathname+'?w=1';app.appendChild(w)}
 app.appendChild(el('div','foot','비타민 영어클리닉 · '+esc(SCN)))}

/* 풀기: list=[{g,p?}] rec=기록 여부 */
function play(list,opt){
 var cur=opt.start||0,rec=opt.rec,n=opt.n,s=rec?ld(n):null,me=0;
 var ans=[];
 function show(){
  if(cur>=list.length){return opt.end(ans)}
  var g=list[cur],q=Q[g];
  app.innerHTML='';
  app.appendChild(bar(opt.back,'목록',(cur+1)+' / '+list.length));
  app.appendChild(el('div','prog','<i style="width:'+Math.round(cur*100/list.length)+'%"></i>'));
  var c=el('div','qc',qhead(q,g)+qbody(q)+'<div class="ops">'+q.o.map(function(o,i){return optHtml(q,i,'')}).join('')+'</div>');
  app.appendChild(c);
  var ops=c.querySelector('.ops'),slot=el('div');app.appendChild(slot);
  ops.onclick=function(e){
   var b=e.target.closest&&e.target.closest('.op');if(!b||ops.className.indexOf('lock')>=0)return;
   var i=+b.getAttribute('data-i');ops.className='ops lock';
   ans[cur]=i;
   if(rec){var k=g-(n-1)*PER;if(s.a[k]==null){s.a[k]=i;sv(n,s)}}
   if(i===q.a){b.className='op good'}else{b.className='op bad';ops.children[q.a].className='op good'}
   ops.className='ops lock rvv';
   slot.innerHTML=card(q,i);
   var nb=el('button','znx',cur+1>=list.length?'마치기':'다음 문제');nb.type='button';
   nb.onclick=function(){cur++;show();top()};slot.appendChild(nb);
   slot.scrollIntoView({behavior:'auto',block:'start'})};
  foot(opt.back,'목록으로')}
 show()}
function firstOpen(n){var s=ld(n),i=0,L=rq(n).length;while(i<L&&s.a[i]!=null)i++;return i}

/* 풀이 목록 + 해설 열람 */
function reviewList(items,holder){
 items.forEach(function(it){
  var q=Q[it.g],ok=it.p===q.a;
  var row=el('button','rl','<span class="m '+(ok?'o':'x')+'">'+(ok?'O':'X')+'</span><span class="s" lang="en" translate="no">No. '+(it.g+1)+' · '+esc((q.stem||q.box||q.ins).replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').slice(0,60))+'</span>');
  row.type='button';
  var box=null;
  row.onclick=function(){
   if(box){box.parentNode.removeChild(box);box=null;return}
   box=el('div','zrv','<div class="zqn"><span></span><small>'+esc(q.src)+'</small></div>'+qbody(q)+card(q,it.p));
   row.parentNode.insertBefore(box,row.nextSibling)};
  holder.appendChild(row)})}

function viewRound(n){
 var len=rq(n).length,d=done(n);
 if(d>=len)return viewResult(n);
 var list=rq(n),start=firstOpen(n);
 play(list,{rec:1,n:n,start:start,back:location.pathname,end:function(){viewResult(n);top()}})}

function viewResult(n){
 app.innerHTML='';
 app.appendChild(bar(location.pathname,'목록'));
 var s=ld(n),len=rq(n).length,sc=score(n);
 app.appendChild(el('div','hh','<b>'+n+'회 해설</b><small>처음 풀었을 때의 결과</small>'));
 app.appendChild(el('div','end','<div class="big">'+sc+' / '+len+'</div><p>처음 푸 기록이 남아요</p>'));
 var items=rq(n).map(function(g,k){return {g:g,p:s.a[k]}});
 var holder=el('div');app.appendChild(holder);
 var wr=items.filter(function(x){return x.p!==Q[x.g].a});
 if(wr.length){var b=el('button','znx','틀린 문제 다시 풀기 ('+wr.length+')');b.type='button';b.onclick=function(){play(wr.map(function(x){return x.g}),{rec:0,back:location.pathname,end:function(a){viewRetry(a,wr.map(function(x){return x.g}),n);top()}});top()};app.appendChild(b)}
 reviewList(items,holder);
 foot(location.pathname,'목록으로')}

function viewRetry(ans,gs,n){
 app.innerHTML='';
 app.appendChild(bar(location.pathname,'목록'));
 var c=0;gs.forEach(function(g,i){if(ans[i]===Q[g].a)c++});
 app.appendChild(el('div','end','<div class="big">'+c+' / '+gs.length+'</div><p>다시 푸 결과 · 점수 기록은 바뀌지 않아요</p>'));
 var b=el('a','znx','해설로 돌아가기');b.href=location.pathname+(n?'?r='+n:'?w=1');b.style.textAlign='center';b.style.textDecoration='none';app.appendChild(b);
 foot(location.pathname,'목록으로')}

function viewWrong(){
 app.innerHTML='';
 app.appendChild(bar(location.pathname,'목록'));
 var wl=wrongList();
 app.appendChild(el('div','hh','<b>틀린 문제</b><small>'+wl.length+'문제</small>'));
 if(!wl.length){app.appendChild(el('p','nopick','아직 틀린 문제가 없어요'));foot(location.pathname,'목록으로');return}
 var b=el('button','znx','틀린 문제 풀기');b.type='button';
 var gs=wl.map(function(x){return x.g});
 b.onclick=function(){play(gs,{rec:0,back:location.pathname+'?w=1',end:function(a){viewRetry(a,gs,0);top()}});top()};
 app.appendChild(b);
 var holder=el('div');app.appendChild(holder);reviewList(wl,holder);
 foot(location.pathname,'목록으로')}

var r=+gp('r');
if(gp('w'))viewWrong();else if(r>=1&&r<=N)viewRound(r);else viewHome();
})();
