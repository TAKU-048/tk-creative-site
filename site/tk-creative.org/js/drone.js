/* 撮影のページ：最初の動画を5本順番に流す／ページの進み具合に合わせてドローンが 0〜150m まで上がる */
(function(){
  var clips=['hero-bg/hero1.mp4','hero-bg/hero2.mp4','hero-bg/hero3.mp4','hero-bg/hero4.mp4','hero-bg/hero5.mp4'],i=0;
  var hv=document.getElementById('hero-vid');
  function play(){hv.play().catch(function(){});}
  function next(){i=(i+1)%clips.length;hv.src=clips[i];play();}
  hv.src=clips[0];hv.loop=false;
  hv.addEventListener('ended',next);
  hv.addEventListener('error',function(){setTimeout(next,300);});
  hv.addEventListener('pause',function(){setTimeout(function(){if(hv.paused&&!hv.ended)play();},300);});
  document.addEventListener('visibilitychange',function(){if(!document.hidden&&hv.paused)play();});
  play();
  var d=document.getElementById('alt-d'),val=document.getElementById('alt-val'),t=false;
  function alt(){var max=document.documentElement.scrollHeight-innerHeight,r=max>0?Math.min(1,scrollY/max):0;d.style.bottom=(r*88)+'%';val.textContent=Math.round(r*150)+'m';t=false;}
  addEventListener('scroll',function(){if(!t){t=true;requestAnimationFrame(alt);}},{passive:true});alt();
})();
