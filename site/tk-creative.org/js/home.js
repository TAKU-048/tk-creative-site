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

  /* 料金の年表：数字が一桁ずつ回って切り替わる */
  /* 中身は HTML の .price-list を読む（文や金額はそこだけ直す） */
  var P=[].map.call(document.querySelectorAll('.price-list li'),function(li){
    var q=function(s){return li.querySelector(s).textContent;},p=li.querySelectorAll('div>p'),a=li.querySelector('a');
    return {n:+q('strong').replace(/[^0-9]/g,''),u:q('small'),t:q('h3'),d:p[0].textContent,m:p[1].textContent,v:li.dataset.src,po:li.dataset.poster,a:a.getAttribute('href'),al:a.textContent};
  });
  var digits=document.querySelector('.odo .digits'),cols=[];
  function fmt(n){return n.toLocaleString('ja-JP');}
  function buildCols(str){digits.innerHTML='';cols=[];str.split('').forEach(function(c){var d=document.createElement('span');d.className='d';
      if(/\d/.test(c)){var inner=document.createElement('span');inner.innerHTML='0<br>1<br>2<br>3<br>4<br>5<br>6<br>7<br>8<br>9';d.appendChild(inner);cols.push(inner);}
      else{d.textContent=c;cols.push(null);}digits.appendChild(d);});}
  var DW={};function measure(){var t=document.createElement('span');t.style.cssText='position:absolute;visibility:hidden;white-space:nowrap';digits.parentNode.appendChild(t);'0123456789'.split('').forEach(function(c){t.textContent=c;DW[c]=t.getBoundingClientRect().width/parseFloat(getComputedStyle(t).fontSize);});t.remove();}
  measure();document.fonts.load('400 100px Anton','0123456789').then(function(){measure();setNum(P[Math.max(cur,0)].n);});
  function setNum(n){var s=fmt(n);if(digits.children.length!==s.length)buildCols(s);
    s.split('').forEach(function(c,i){if(cols[i]){cols[i].style.transform='translateY(-'+(+c)+'em)';cols[i].parentNode.style.width=DW[c]+'em';}});}
  buildCols(fmt(P[0].n));requestAnimationFrame(function(){setNum(P[0].n);});
  var cur=0,$=function(id){return document.getElementById(id);};
  function show(i){if(i===cur)return;cur=i;var p=P[i];setNum(p.n);$('pr-n').textContent=fmt(p.n)+'円';$('pr-u').textContent=p.u;$('pr-s').textContent=(i+1)+' / '+P.length;$('pr-t').textContent=p.t;$('pr-d').textContent=p.d;$('pr-m').textContent=p.m;$('pr-a').textContent=p.al;$('pr-a').href=p.a;if(window.tkPhrase)['pr-t','pr-d','pr-m'].forEach(function(k){tkPhrase($(k));});
    var box=$('pr-v').parentNode,isImg=/\.webp$/.test(p.v);
    box.innerHTML=isImg?'<img id="pr-v" src="'+p.v+'" alt="ホームページを表示したノートパソコン">':'<video id="pr-v" src="'+p.v+'" poster="'+p.po+'" autoplay muted loop playsinline></video>';
    gsap.fromTo('.price__r h3,.price__r p,.price__r .frame',{y:16,opacity:0},{y:0,opacity:1,duration:.45,stagger:.05,ease:'power2.out'});}
  ScrollTrigger.create({trigger:'.price',start:'top top',end:'bottom bottom',onUpdate:function(s){show(Math.min(P.length-1,Math.floor(s.progress*P.length*0.999)));}});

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
  /* 年表の縦線が伸びる */
  gsap.fromTo('.price__line',{scaleY:0},{scaleY:1,ease:'none',scrollTrigger:{trigger:'.price',start:'top top',end:'bottom bottom',scrub:.5}});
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
