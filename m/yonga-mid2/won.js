/* 원문 탭: 목록(won) / 좌본문 우해석(jwa) / 문법 설명(gram) */
(function(){
var UN=document.body.getAttribute('data-unit')||'7',T=UN==='8'?window.TX8:window.TX,pg=document.body.getAttribute('data-page'),app=document.getElementById('app');app.classList.add('xp');
function el(tag,cls,h){var e=document.createElement(tag);if(cls)e.className=cls;if(h!=null)e.innerHTML=h;return e}
function esc(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function tabs(){
 var t=el('nav','tabs'),onAns=(pg==='ans');
 var S='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
 var a=el('a',onAns?null:'on',S+'<path d="M6 3h9l4 4v14H6z"></path><path d="M14 3v5h5"></path><path d="M9 13h7M9 17h7"></path></svg>원문');a.href='won.html';
 var b=el('a',onAns?'on':null,S+'<rect x="3" y="3" width="18" height="18" rx="3"></rect><path d="M8 12l3 3 5-6"></path></svg>답안지');b.href='ans.html';
 var c=el('a',null,S+'<rect x="3" y="5" width="18" height="16" rx="3"></rect><path d="M3 10h18M8 3v4M16 3v4"></path></svg>유형 풀코스');c.href='index.html';
 t.appendChild(a);t.appendChild(b);t.appendChild(c);document.body.appendChild(t)}
function lrow(href,t,sm){return href?'<a class="row" href="'+href+'"><span>'+t+(sm?'<small>'+sm+'</small>':'')+'</span><span class="go">열기</span></a>':'<div class="row soon"><span>'+t+'<small>준비 중</small></span></div>'}
function acc(title,open,inner){return '<details class="acc"'+(open?' open':'')+'><summary>'+title+'</summary><div class="in">'+inner+'</div></details>'}
function foot(){return el('div','foot','비타민 영어클리닉 · 용아중2')}
function back(href,label){var d=el('div','top');var a=el('a','pill','‹ '+(label||'목록'));a.href=href||'won.html';d.appendChild(a);return d}
function secRange(s){return s.sents[0].n+'~'+s.sents[s.sents.length-1].n+'번'}

function yuKeep(t){try{var ss=app.querySelectorAll('summary'),d=null;for(var i=0;i<ss.length;i++)if(ss[i].textContent===t)d=ss[i].parentNode;if(!d)return;
 d.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('a.row')){try{sessionStorage.setItem('yuOpen','1')}catch(x){}}});
 var on=location.hash==='#yu';try{if(sessionStorage.getItem('yuOpen')){on=true;sessionStorage.removeItem('yuOpen')}}catch(x){}
 if(on){d.open=true;setTimeout(function(){d.scrollIntoView({block:'start'})},0)}}catch(x){}}
/* ---------- 목록 ---------- */
function pageWon(){
 var h='';
 h+=acc('교과서 7과',false,lrow('jwa.html','좌본문 우해석')+lrow('gram.html','문법 설명')+lrow('https://nolbada.github.io/via/mid/dongah-yun/l7/basic/','문장 성분 연습','기본 · 핵심 문장 26개')+lrow('https://nolbada.github.io/via/mid/dongah-yun/l7/adv/','문장 성분 연습','심화 · 핵심 문장 26개'));
 h+=acc('교과서 8과',false,lrow('jwa8.html','좌본문 우해석')+lrow('gram8.html','문법 설명')+lrow('bc8.html','문장 성분 연습','문장 86개'));
 h+=acc('용아중 유인물',false,lrow('yy7.html?v=w','7과 영영 뜻풀이','7과 단어 19개')+lrow('yy7.html','7과 영영 함정 문제','60문제 · 6회')+lrow('gr7.html','7과 문법 연습','it ~ to부정사 · call + 목적어 + 명사 · 60문제 · 6회')+lrow('yy8.html?v=w','8과 영영 뜻풀이','8과 단어 31개')+lrow('yy8.html','8과 영영 함정 문제','60문제 · 6회')+lrow('gr8.html','8과 문법 연습','현재완료 · -thing + 형용사 · 60문제 · 6회'));
 h+=acc('수행평가 말하기',false,lrow('speak.html','말하기 수행평가','학습모드 · 실전모드'));
 if(window.TKU){h+=acc('7종 특훈 시리즈',false,window.TKU.map(function(u){return lrow('tk.html?u='+u+'&from=won','교과서 '+u+'과 특훈','7가지 유형 · 각 3회')}).join(''))}
 h+=acc('바꿔치기 감별',false,lrow('bf.html?u=7','교과서 7과 바꿔치기 감별','매번 다른 문제')+lrow('bf.html?u=8','교과서 8과 바꿔치기 감별','매번 다른 문제'));
 h+=acc('한 판 승부',false,[7,8].map(function(u){return lrow('hp.html?u='+u,u+'과 어법선택','양자택일 · 2판')+lrow('sd.html?u='+u+'&m=ko',u+'과 한글 순서배열','4지문')+lrow('sd.html?u='+u+'&m=en&l=1',u+'과 영어 순서배열 1단계','덩어리')+lrow('sd.html?u='+u+'&m=en&l=2',u+'과 영어 순서배열 2단계','문장')}).join(''));
 app.innerHTML=h;
 yuKeep('용아중 유인물');
 app.appendChild(foot());tabs()}

/* ---------- 답안지 목록 ---------- */
function pageAns(){
 var h='';
 [7,8].forEach(function(u,i){
  var inn='';
  [['hangeul','빈칸 우리말 정답'],['eobeop','어법 선택형'],['dongsa','동사형'],['check','Check 정답'],['yeongeo','빈칸 영어 정답'],['pre','예상문제 PRE-STEP 정답·해설'],['yesang1','예상문제 1회 정답·해설'],['yesang2','예상문제 2회 정답·해설']].forEach(function(x){inn+=lrow('L'+u+'/'+x[0]+'.html',x[1],'정답·해설')});
  h+=acc('교과서 '+u+'과',false,inn)});
 h+=acc('파이널 내용정리',false,lrow('final.html','7·8과 파이널 내용정리','정답·해설'));
 h+=acc('실전 문제지',false,lrow('exam/donga7_1.html','7과 실전 문제지 1회','정답·해설'));
 h+=acc('기출예상 모의고사',false,[1,2,3,4,5,6].map(function(n){return lrow('exam/gichul'+n+'.html','기출예상 모의고사 '+n+'회','정답·해설')}).join(''));
 app.innerHTML=h;
 app.appendChild(foot());tabs()}

/* ---------- 좌본문 우해석 ---------- */
function pageJwa(){
 var cur=0,hide=false;
 try{var q=new URLSearchParams(location.search).get('s');if(q>=1&&q<=T.secs.length)cur=q-1}catch(e){}
 app.appendChild(back('won.html'));
 app.appendChild(el('h1',null,UN+'과 좌본문 우해석'));
 var chips=el('div','xchips'),tog=el('div','xtog'),list=el('div','xlist');
 app.appendChild(chips);app.appendChild(el('div','sub',''));app.appendChild(tog);app.appendChild(list);
 app.appendChild(foot());tabs();
 function draw(){
  var s=T.secs[cur];
  chips.innerHTML=T.secs.map(function(x,i){return '<button type="button" data-s="'+i+'" class="'+(i===cur?'on':'')+'">본문 '+x.sym+'</button>'}).join('');
  app.querySelector('.sub').innerHTML=esc(s.ko)+' · '+secRange(s);
  tog.innerHTML='<button type="button" data-h="0" class="'+(hide?'':'on')+'">해석 보이기</button><button type="button" data-h="1" class="'+(hide?'on':'')+'">해석 가리기</button>';
  list.className='xlist'+(hide?' hide':'');
  list.innerHTML=s.sents.map(function(x){return '<div class="xc"><div class="xno">'+x.n+'</div>'+x.rows.map(function(r){return '<div class="xpair"><div class="xen">'+esc(r[0])+'</div><div class="xko">'+esc(r[1])+'</div></div>'}).join('')+'<div class="xnat">'+esc(x.nat)+'</div></div>'}).join('')}
 app.addEventListener('click',function(e){
  var b=e.target.closest('button');
  if(b&&b.dataset.s!=null){cur=+b.dataset.s;draw();window.scrollTo(0,0);return}
  if(b&&b.dataset.h!=null){hide=b.dataset.h==='1';draw();return}
  if(hide){
   var p=e.target.closest('.xpair');if(p){p.querySelector('.xko').classList.toggle('show');return}
   var n=e.target.closest('.xnat');if(n){n.classList.toggle('show');return}}
 });
 draw()}

/* ---------- 문법 설명 ---------- */
function cc(sec,i){return T.cat[sec.items[i-1].c]}
function mark(t,sec,only,sn){
 var out='',pos=0,re=/\[(\d+)\|([^\]]*)\]/g,m;
 while((m=re.exec(t))){out+=esc(t.slice(pos,m.index));var c=cc(sec,m[1]),k=sec.items[m[1]-1].c;
  if(only){ if(k==only)out+='<span style="background:'+c.l+';border-bottom:2px solid '+c.d+';border-radius:3px;padding:0 2px;color:#17202e">'+esc(m[2])+'</span>';else out+=esc(m[2]) }
  else out+='<span class="hlk" data-i="'+m[1]+'" data-n="'+sn+'" style="background:'+c.l+';border-bottom:2px solid '+c.d+';border-radius:3px;padding:0 2px;color:#17202e;cursor:pointer">'+esc(m[2])+'</span>';
  pos=re.lastIndex}
 return out+esc(t.slice(pos))}
function noteBox(n){return '<div class="xnote"><div class="nl">노트에 이렇게 적어요</div>'+n.map(function(l){return '<div class="ln">'+esc(l)+'</div>'}).join('')+'</div>'}
function drillBar(cur){return '<div class="xdr">'+['g','b','k','o'].map(function(k){var c=T.cat[k];return '<button type="button" data-dr="'+k+'" style="border-color:'+c.d+';background:'+(cur==k?c.d:c.l)+';color:'+(cur==k?'#fff':'#17202e')+'">'+esc(c.s)+'</button>'}).join('')+'</div>'}

function pageGram(){
 var cur=0,drill=null,backN=null,backI=null;
 try{var q=new URLSearchParams(location.search).get('s');if(q>=1&&q<=T.secs.length)cur=q-1}catch(e){}
 app.appendChild(back('won.html'));
 var box=el('div');app.appendChild(box);app.appendChild(foot());tabs();
 function firstSent(i){var s=T.secs[cur];for(var k=0;k<s.sents.length;k++){if(new RegExp('\\['+i+'\\|').test(s.sents[k].mk))return s.sents[k].n}return s.sents[0].n}
 function goTo(e){if(!e)return;e.scrollIntoView({behavior:'smooth',block:'center'});e.classList.remove('flash');void e.offsetWidth;e.classList.add('flash')}
 function vMain(){
  var s=T.secs[cur],h='<h1>'+UN+'과 문법 설명</h1>';
  h+='<div class="xchips">'+T.secs.map(function(x,i){return '<button type="button" data-s="'+i+'" class="'+(i===cur?'on':'')+'">본문 '+x.sym+'</button>'}).join('')+'</div>';
  h+='<div class="sub">'+esc(s.ko)+' · '+secRange(s)+'</div>';
  h+='<div class="xlab">형광펜별 모아보기</div>'+drillBar('');
  h+='<div class="xc">'+s.sents.map(function(x){return '<div class="xps" id="ps-'+x.n+'"><i>'+x.n+'</i><span>'+mark(x.mk,s,null,x.n)+'</span></div>'}).join('')+'</div>';
  h+=s.items.map(function(it,i){var c=T.cat[it.c];return '<div class="xit" id="it-'+(i+1)+'" style="background:'+c.l+'88;border:1.5px solid '+c.d+'"><h4><span class="xph" style="background:'+c.l+';border-bottom:2px solid '+c.d+'">'+esc(it.p)+'</span><span class="xtg" style="background:'+c.d+'">'+esc(c.s)+'</span></h4><div class="xans" style="color:'+c.d+'">'+esc(it.a)+'</div>'+noteBox(it.n)+'<p>'+esc(it.x)+'</p><button type="button" class="xbk" data-back="'+(i+1)+'" style="border-color:'+c.d+';color:'+c.d+'">↑ 본문으로 돌아가기</button></div>'}).join('');
  return h}
 function vDrill(){
  var k=drill,c=T.cat[k];
  var h='<div class="top"><button type="button" class="pill" data-dr="'+k+'">‹ 문법 설명</button></div><h1>'+esc(c.s)+' 모아보기</h1>'+drillBar(k)+'<div class="xrow"><button type="button" class="xbtn" id="dclose">설명 다시 가리기</button></div>';
  T.secs.forEach(function(s){
   var cards=s.sents.filter(function(x){var re=/\[(\d+)\|/g,m,f=false;while((m=re.exec(x.mk)))if(s.items[m[1]-1].c==k)f=true;return f});
   if(!cards.length)return;
   h+='<div class="xlab">본문 '+s.sym+'</div>';
   cards.forEach(function(x){
    var seen={},rows='',re=/\[(\d+)\|/g,m;
    while((m=re.exec(x.mk))){var ix=+m[1];if(s.items[ix-1].c==k&&!seen[ix]){seen[ix]=1;var it=s.items[ix-1];
     rows+='<div class="rv"><div class="xq" style="border-color:'+c.d+'"><span style="background:'+c.l+';border-bottom:2px solid '+c.d+';border-radius:3px;padding:0 3px;font-weight:700;color:#17202e">'+esc(it.p)+'</span><div class="xqq">'+esc(it.q)+'</div></div><div class="xa" style="background:'+c.l+'88;border-color:'+c.d+'"><div class="xans" style="color:'+c.d+'">'+esc(it.a)+'</div>'+noteBox(it.n)+'<div class="xex">'+esc(it.x)+'</div></div></div>'}}
    h+='<div class="xc"><div class="xno">'+x.n+'</div><div class="xps" style="border:0;padding:0"><span>'+mark(x.mk,s,k)+'</span></div><div class="sub" style="margin:4px 0 6px">'+esc(x.nat)+'</div>'+rows+'</div>'});
  });
  return h}
 function draw(){box.innerHTML=drill?vDrill():vMain();window.scrollTo(0,0)}
 app.addEventListener('click',function(e){
  var hk=e.target.closest('.hlk');if(hk){backN=hk.dataset.n;backI=hk.dataset.i;goTo(document.getElementById('it-'+hk.dataset.i));return}
  var bk=e.target.closest('.xbk');if(bk){var i=bk.dataset.back,n=(backI==i&&backN)?backN:firstSent(i);goTo(document.getElementById('ps-'+n));return}
  var rv=e.target.closest('.rv');if(rv){rv.classList.toggle('open');return}
  var b=e.target.closest('button');if(!b)return;
  if(b.id==='dclose'){var o=document.querySelectorAll('.rv.open');for(var j=0;j<o.length;j++)o[j].classList.remove('open');return}
  if(b.dataset.dr){drill=drill===b.dataset.dr?null:b.dataset.dr;draw();return}
  if(b.dataset.s!=null){cur=+b.dataset.s;draw()}
 });
 draw()}

({won:pageWon,ans:pageAns,jwa:pageJwa,gram:pageGram})[pg]();
})();
