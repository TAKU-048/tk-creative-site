/* ヒーロー動画プレイリスト（今のサイトと同じ動き） */
(function(){
  var VIDEOS=['hero-bg/hero1.mp4','hero-bg/hero2.mp4','hero-bg/hero3.mp4','hero-bg/hero4.mp4','hero-bg/hero5.mp4'];
  var vid=document.getElementById('hero-vid'),idx=0,busy=false;
  function playAt(i){if(busy)return;busy=true;idx=i%VIDEOS.length;vid.src=VIDEOS[idx];vid.load();vid.play().then(function(){busy=false;}).catch(function(){busy=false;});}
  vid.addEventListener('ended',function(){playAt(idx+1);});
  vid.addEventListener('error',function(){setTimeout(function(){playAt(idx+1);},300);});
  document.addEventListener('click',function(){if(vid.paused)vid.play().catch(function(){});},{once:true});
  vid.addEventListener('pause',function(){setTimeout(function(){if(vid.paused&&!vid.ended)vid.play().catch(function(){});},300);});
  document.addEventListener('visibilitychange',function(){if(!document.hidden&&vid.paused)vid.play().catch(function(){});});
  playAt(0);
})();
(function(){
  /* 動きを減らす設定のときは、料金の一覧と止まった絵だけを見せる */
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  gsap.registerPlugin(ScrollTrigger);
  if(!reduce&&window.Lenis){var lenis=window.tkLenis=new Lenis();lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(function(t){lenis.raf(t*1000);});gsap.ticker.lagSmoothing(0);}

  /* 縞の海：下にいくほど太い縞（80年代の夕日の海） */
  var sea=document.querySelector('.sea'),bars=[];
  for(var i=0;i<11;i++){var b=document.createElement('i');sea.appendChild(b);bars.push(b);}
  function layout(k){var y=0;bars.forEach(function(b,i){var h=(2+i*i*.55)*(1+k*.6),g=i?6+i*.9:0;b.style.top=(y+g)+'%';b.style.height=h+'%';y+=g+h*.55;});}
  layout(reduce?.5:0);
  if(reduce)return;

  /* 料金の扉：進むと1枚ずつ開く。中身は HTML の .price-list を読む（文や金額はそこだけ直す） */
  var box=document.getElementById('doors'),cur=-1;
  function digits(s){return s.split('').map(function(c){if(c===',')return '<i class="c">,</i>';var t='';for(var k=0;k<10;k++)t+='<s>'+k+'</s>';return '<i class="d" style="--n:'+c+'"><b>'+t+'</b></i>';}).join('');}
  var doors=[].map.call(document.querySelectorAll('.price-list li'),function(li,i){
    var q=function(s){return li.querySelector(s);},yen=q('strong').textContent,p=li.querySelectorAll('div>p'),a=q('a'),src=li.dataset.src,d=document.createElement('article');
    d.className='door';
    d.innerHTML=(/\.webp$/.test(src)?'<img class="door__m" src="'+src+'" alt="">':'<video class="door__m" data-src="'+src+'" poster="'+li.dataset.poster+'" muted loop playsinline preload="none"></video>')+
      '<button class="door__t" type="button"><b></b><i></i></button><div class="door__c"><div class="door__n"><p class="roll wait"><span class="sr"></span><span aria-hidden="true"><i class="yen">¥</i>'+digits(yen.slice(1))+'</span></p><small></small></div><div class="door__b"><h3></h3><p></p><p></p><a class="btn"></a></div></div>';
    d.querySelector('.door__t b').textContent=q('h3').textContent;d.querySelector('.door__t i').textContent=yen;d.querySelector('.sr').textContent=yen.slice(1)+'円';
    d.querySelector('small').textContent=q('small').textContent;d.querySelector('h3').textContent=q('h3').textContent;
    var dp=d.querySelectorAll('.door__b p');dp[0].textContent=p[0].textContent;dp[1].textContent=p[1].textContent;
    var l=d.querySelector('a');l.href=a.getAttribute('href');l.textContent=a.textContent;
    d.querySelector('.door__t').addEventListener('click',function(){var y=tr.start+(tr.end-tr.start)*(i+.5)/doors.length;if(window.tkLenis)window.tkLenis.scrollTo(y);else scrollTo({top:y,behavior:'smooth'});});
    box.appendChild(d);if(window.tkPhrase)d.querySelectorAll('.door__b h3,.door__b p').forEach(tkPhrase);
    return d;
  });
  function open(i){if(i===cur)return;cur=i;doors.forEach(function(d,k){var on=k===i,v=d.querySelector('video');d.classList.toggle('on',on);d.querySelector('.door__t').tabIndex=on?-1:0;d.querySelector('.roll').classList.toggle('wait',!on);
      if(v){if(on&&near){if(!v.getAttribute('src'))v.src=v.dataset.src;var r=v.play();if(r)r.catch(function(){});}else v.pause();}});}
  var near=false,tr=ScrollTrigger.create({trigger:'.price',start:'top top',end:'bottom bottom',onUpdate:function(s){open(Math.min(doors.length-1,Math.floor(s.progress*doors.length*0.999)));}});
  open(0);
  new IntersectionObserver(function(e){near=e[0].isIntersecting;var k=cur;cur=-1;open(k);},{rootMargin:'200px 0px'}).observe(document.querySelector('.price'));

  /* 残像のある文字：一文字ずつ、ピンクと灰色の影を引きずって降りてくる */
  document.querySelectorAll('[data-echo]').forEach(function(el){
    var lines=el.innerHTML.split(/<br>/);el.setAttribute('aria-label',el.textContent);
    el.innerHTML='<span aria-hidden="true">'+lines.map(function(t){return '<span class="ln">'+t.split('').map(function(c){return '<span class="ch">'+c+'</span>';}).join('')+'</span>';}).join('')+'</span>';
    gsap.fromTo(el.querySelectorAll('.ch'),{yPercent:-60,opacity:0,'--e':1},{yPercent:0,opacity:1,'--e':0,duration:.9,stagger:.04,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 80%'}});
  });
  /* 名前が左右から額縁に寄ってくる */
  gsap.fromTo('.name__w--l',{xPercent:-60},{xPercent:0,ease:'none',scrollTrigger:{trigger:'.name',start:'top bottom',end:'center center',scrub:.5}});
  gsap.fromTo('.name__w--r',{xPercent:40},{xPercent:0,ease:'none',scrollTrigger:{trigger:'.name',start:'top bottom',end:'center center',scrub:.5}});
  gsap.fromTo('.name .frame',{rotate:-6,scale:.86},{rotate:0,scale:1,ease:'none',scrollTrigger:{trigger:'.name',start:'top bottom',end:'center center',scrub:.5}});
  /* 夕日がのぼり、縞が太り、図形がまわる */
  var st={k:0};
  var tl=gsap.timeline({scrollTrigger:{trigger:'.sunset',start:'top top',end:'bottom bottom',scrub:.5}});
  tl.fromTo('.sun',{yPercent:70,scale:.8},{yPercent:0,scale:1.08,ease:'none'},0)
    .to(st,{k:1,ease:'none',onUpdate:function(){layout(st.k);}},0)
    .fromTo('.sunset__drone',{x:'-30vw',y:innerWidth<=860?'10vh':'58vh',rotate:-18},{x:'105vw',y:innerWidth<=860?'-14vh':'-8vh',rotate:12,ease:'none'},0);
  document.querySelectorAll('.sunset .shape').forEach(function(s,i){tl.fromTo(s,{rotate:0,y:0},{rotate:+s.dataset.spin,y:s.closest('.sunset')?(i%2?-1:1)*(innerWidth<=860?14:40):0,ease:'none'},0);});
  document.querySelectorAll('[data-float]').forEach(function(s){gsap.fromTo(s,{y:80*s.dataset.float,rotate:-20*s.dataset.float},{y:-80*s.dataset.float,rotate:25*s.dataset.float,ease:'none',scrollTrigger:{trigger:s.parentNode,start:'top bottom',end:'bottom top',scrub:.6}});});
  /* 青い面の特大文字が横に流れる */
  gsap.fromTo('.insta__big',{xPercent:10},{xPercent:-30,ease:'none',scrollTrigger:{trigger:'.insta',start:'top bottom',end:'bottom top',scrub:.5}});
  addEventListener('load',function(){ScrollTrigger.refresh();});
})();

/* Instagram の埋め込み：投稿の並びに高さを合わせる */
(function(){
  var f=document.getElementById('ig');if(!f)return;
  addEventListener('message',function(e){
    if(e.origin!=='https://www.instagram.com'||e.source!==f.contentWindow)return;
    try{var d=typeof e.data==='string'?JSON.parse(e.data):e.data;if(d.type==='MEASURE'&&d.details.height>100)f.style.height=Math.min(d.details.height,900)+'px';}catch(x){}
  });
})();
