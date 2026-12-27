/* 全ページ共通：開くメニュー・よくある質問・近づいたら読み込む動画 */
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
