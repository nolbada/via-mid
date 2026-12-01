(function(){
var W=window.YYW,CG=window.YYCF||{},app=document.getElementById('app');
function esc(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
var T=[['k','뜻'],['n','영영풀이 해석'],['x','예문 해석']];
var st={};
function item(i,t,label,html,cls){
 var on=st[i+t];
 if(!on)return '<div class="zph" data-i="'+i+'" data-t="'+t+'">'+label+'</div>';
 return '<div class="'+cls+'" data-i="'+i+'" data-t="'+t+'">'+html+'</div>'}
function card(i){
 var w=W[i],h='<div class="wt" data-i="'+i+'" data-t="w"><b lang="en" translate="no">'+esc(w.w)+'</b><small lang="en" translate="no">'+esc(w.pos)+'</small></div>';
 h+=item(i,'k','뜻',esc(w.ko),'zwk');
 h+='<div class="we"><span lang="en" translate="no">'+esc(w.en)+'</span></div>';
 h+=item(i,'n','영영풀이 해석',esc(w.enko),'zko zk2');
 h+='<div class="wx"><span lang="en" translate="no">'+esc(w.ex)+'</span></div>';
 h+=item(i,'x','예문 해석',esc(w.exko),'zko zk2');
 return h}
function setAll(v){W.forEach(function(w,i){T.forEach(function(t){st[i+t[0]]=v})})}
function redraw(i){var c=document.getElementById('wc'+i);c.innerHTML=card(i)}
var b=el('div','bar');var a=el('a','pill','‹ 원문');a.href='won.html#yu';b.appendChild(a);app.appendChild(b);
app.appendChild(el('div','hh','<b>'+esc(CG.title||'8과 영영 뜻풀이')+'</b><small>'+W.length+'단어</small>'));
var ch=el('div','xch');
[['전체 보기',true],['전체 가리기',false]].forEach(function(m){
 var x=el('button','',m[0]);x.type='button';
 x.onclick=function(){setAll(m[1]);W.forEach(function(w,i){redraw(i)})};ch.appendChild(x)});
app.appendChild(ch);
W.forEach(function(w,i){var c=el('div','wc',card(i));c.id='wc'+i;app.appendChild(c)});
app.addEventListener('click',function(e){
 var p=e.target.closest&&e.target.closest('[data-t]');if(!p)return;
 var i=+p.getAttribute('data-i'),t=p.getAttribute('data-t');
 if(t==='w'){var all=T.every(function(x){return st[i+x[0]]});T.forEach(function(x){st[i+x[0]]=!all})}
 else st[i+t]=!st[i+t];
 redraw(i)});
var l=el('a','zlk','목록으로');l.href=CG.back||'yy.html';app.appendChild(l);
app.appendChild(el('div','foot','비타민 영어클리닉 · '+esc(CG.school||'운동중2')));
})();
