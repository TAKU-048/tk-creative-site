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

/* 依頼の流れ：4つの場面をつなぐ飛行ルートを引き、画面の進みに合わせてドローンが線の上を飛ぶ */
(function(){
  var m=document.getElementById('route');if(!m)return;
  var svg=m.querySelector('svg'),dash=m.querySelector('.r-dash'),line=m.querySelector('.r-line'),d=m.querySelector('.route__d'),L=0,H=0,t=false;
  var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function draw(){
    var b=m.getBoundingClientRect(),w=b.width,phone=innerWidth<=760;H=b.height;
    var pts=[[phone?w*.5:w*.5,0]];
    m.querySelectorAll('.route__l>li').forEach(function(li,i){var r=li.querySelector('.spot').getBoundingClientRect(),q=li.getBoundingClientRect(),y=r.top-b.top+r.height/2;
      if(phone){var x=i%2?w+2:-2;pts.push([x,q.top-b.top+36],[x,q.bottom-b.top-30]);}   /* スマホ：文字に重ならないよう、画面の端を下りてから渡る */
      else{var right=r.left-b.left>w*.4;pts.push([right?Math.min(w+50,r.right-b.left+72):Math.max(-50,r.left-b.left-72),y]);}});
    pts.push([w*.5,H]);
    var p='M'+pts[0];for(var i=1;i<pts.length;i++){var a=pts[i-1],c=pts[i],k=(c[1]-a[1])*.55;p+=' C'+[a[0],a[1]+k]+' '+[c[0],c[1]-k]+' '+c;}
    svg.setAttribute('viewBox','0 0 '+w+' '+H);dash.setAttribute('d',p);line.setAttribute('d',p);L=line.getTotalLength();line.style.strokeDasharray=L;move();
  }
  /* 線の上で、いま見ている高さにあたる位置を探す */
  function at(y){var lo=0,hi=L;for(var i=0;i<16;i++){var c=(lo+hi)/2;if(line.getPointAtLength(c).y<y)lo=c;else hi=c;}return lo;}
  function move(){t=false;if(!L)return;
    var y=still?H:Math.max(0,Math.min(H,innerHeight*.52-m.getBoundingClientRect().top)),l=at(y),p=line.getPointAtLength(l),q=line.getPointAtLength(Math.min(L,l+30)),tilt=Math.max(-16,Math.min(16,(q.x-p.x)*.7));
    line.style.strokeDashoffset=L-l;d.style.transform='translate('+p.x+'px,'+p.y+'px) translate(-50%,-50%) rotate('+tilt+'deg)';
  }
  draw();addEventListener('load',draw);if(document.fonts)document.fonts.ready.then(draw);if(window.ResizeObserver)new ResizeObserver(draw).observe(m);
  if(!still)addEventListener('scroll',function(){if(!t){t=true;requestAnimationFrame(move);}},{passive:true});
})();
