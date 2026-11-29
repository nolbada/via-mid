(function(){
var W=window.YYW,app=document.getElementById('app');
function esc(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function en(h){return '<span lang="en" translate="no">'+esc(h)+'</span>'}
var mode='all',open={},shown={};
function render(){
 app.innerHTML='';
 var b=el('div','bar');var a=el('a','pill','‹ 원문');a.href='won.html';b.appendChild(a);app.appendChild(b);
 app.appendChild(el('div','hh','<b>8과 영영 뜻풀이</b><small>'+W.length+'단어</small>'));
 var ch=el('div','xch');
 [['all','전체 보기'],['hk','뜻 가리기'],['he','영영풀이 가리기']].forEach(function(m){
  var x=el('button',mode===m[0]?'on':'',m[1]);x.type='button';x.onclick=function(){mode=m[0];shown={};render()};ch.appendChild(x)});
 app.appendChild(ch);
 W.forEach(function(w,i){
  var hideK=mode==='hk'&&!shown[i+'k'],hideE=mode==='he'&&!shown[i+'e'];
  var h='<div class="wt"><b lang="en" translate="no">'+esc(w.w)+'</b><small lang="en" translate="no">'+esc(w.pos)+'</small></div>';
  h+=hideK?'<div class="zph" data-k="'+i+'k">뜻</div>':'<div class="zwk">'+esc(w.ko)+'</div>';
  h+=hideE?'<div class="zph" data-k="'+i+'e">영영풀이</div>':'<div class="we">'+en(w.en)+'<div class="zko">'+esc(w.enko)+'</div></div>';
  h+='<div class="wx">'+en(w.ex)+'<div class="zko">'+esc(w.exko)+'</div></div>';
  var c=el('div','wc',h);app.appendChild(c)});
 app.onclick=function(e){var p=e.target.closest&&e.target.closest('.zph');if(!p)return;shown[p.getAttribute('data-k')]=1;var y=window.scrollY;render();window.scrollTo(0,y)};
 var l=el('a','zlk','목록으로');l.href='yy.html';app.appendChild(l);
 app.appendChild(el('div','foot','비타민 영어클리닉 · 운동중'+'2'))}
render();
})();
