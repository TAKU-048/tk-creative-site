/* 全ページ共通：開くメニュー・よくある質問・近づいたら読み込む動画 */
/* 日本語を文節で改行する。対応していないブラウザー（Safari など）だけ、切れ目に <wbr> を入れる */
(function(){
  if(window.CSS&&CSS.supports('word-break','auto-phrase'))return;
  /* ひらがな・句読点のあとに漢字・カタカナ・英数字が来るところで切る。「お店」「ご相談」の お・ご のあとでは切らない */
  var cut=/((?![おご])[\u3041-\u3096、。！？」』）：＆／])(?=[\u4e00-\u9fff々\u30a0-\u30ffA-Za-z0-9「『（¥]|[おご][\u4e00-\u9fff])|(・)(?=.)/g;
  function phrase(el){
    if(el.closest('[data-echo],svg,.odo'))return;
    var w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),list=[],n;while(n=w.nextNode())if(!n.parentNode.closest('.phrased'))list.push(n);
    list.forEach(function(t){
      var parts=t.nodeValue.replace(cut,'$1$2\u0000').split('\u0000');if(parts.length<2)return;
      var f=document.createDocumentFragment();parts.forEach(function(s,i){if(i)f.appendChild(document.createElement('wbr'));f.appendChild(document.createTextNode(s));});
      t.parentNode.replaceChild(f,t);
    });
    el.classList.add('phrased');
  }
  window.tkPhrase=function(el){el.classList.remove('phrased');phrase(el);};
  document.querySelectorAll('h1,h2,h3,p,li,dt,dd,legend,label,summary,button,th,td,figcaption,.faq-a,.go strong,.go span,.demo-point,.demo-name,.sec-stat span').forEach(phrase);
})();
(function(){
  var btn=document.querySelector('.head__menu'),menu=document.getElementById('site-menu');
  if(btn&&menu){
    var close=menu.querySelector('.menu__close');
    var set=function(open){
      menu.hidden=!open;btn.setAttribute('aria-expanded',String(open));document.body.classList.toggle('menu-open',open);
      if(window.tkLenis)window.tkLenis[open?'stop':'start']();
      if(open)close.focus();
    };
    btn.addEventListener('click',function(){set(true);});
    close.addEventListener('click',function(){set(false);btn.focus();});
    menu.addEventListener('click',function(e){if(e.target.closest('a'))set(false);});
    document.addEventListener('keydown',function(e){
      if(menu.hidden)return;
      if(e.key==='Escape'){set(false);btn.focus();return;}
      if(e.key!=='Tab')return;
      var f=menu.querySelectorAll('a,button'),a=f[0],z=f[f.length-1];
      if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus();}
      else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus();}
    });
    window.addEventListener('pageshow',function(e){if(e.persisted)set(false);});
  }
  /* 黒い面・動画の上ではロゴを白にする */
  var head=document.querySelector('.head'),dark=document.querySelectorAll('[data-dark]'),tick=false;
  /* ロゴはページの先頭だけに出す（本文の文字と重ならないように） */
  function tone(){tick=false;head.classList.toggle('is-down',scrollY>60);var on=false;dark.forEach(function(s){var r=s.getBoundingClientRect();if(r.top<=40&&r.bottom>40)on=true;});head.classList.toggle('on-dark',on);}
  if(head){tone();['scroll','resize'].forEach(function(t){window.addEventListener(t,function(){if(!tick){tick=true;requestAnimationFrame(tone);}},{passive:true});});}
  /* よくある質問 */
  document.querySelectorAll('.faq-q').forEach(function(q){
    q.addEventListener('click',function(){q.setAttribute('aria-expanded',String(q.getAttribute('aria-expanded')!=='true'));});
  });
  /* 回る数字（.roll）：見えたら1回だけ回る */
  if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches)document.querySelectorAll('.roll').forEach(function(r){
    r.classList.add('wait');new IntersectionObserver(function(e,o){if(e[0].isIntersecting){r.classList.remove('wait');o.disconnect();}},{threshold:.6}).observe(r);
  });
  /* 動画は近づいてから読み込み、見えている間だけ再生する */
  var vids=document.querySelectorAll('video[data-src]');
  function play(v){var p=v.play();if(p&&p.catch)p.catch(function(){});}
  if(vids.length){
    if(!('IntersectionObserver' in window)){vids.forEach(function(v){v.src=v.dataset.src;play(v);});return;}
    var io=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;
      if(e.isIntersecting){if(!v.getAttribute('src'))v.src=v.dataset.src;play(v);}else if(v.getAttribute('src'))v.pause();});},{rootMargin:'300px 0px'});
    vids.forEach(function(v){v.muted=true;io.observe(v);});
    document.addEventListener('visibilitychange',function(){if(!document.hidden)vids.forEach(function(v){var r=v.getBoundingClientRect();if(v.getAttribute('src')&&r.bottom>0&&r.top<innerHeight)play(v);});});
  }
})();
