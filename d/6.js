/* Design 6: drifting hero photos, stacking service panels, a photo that grows to fill the screen, sideways work. */
(function(){
  var B=window.Berfa,q=function(s){return document.querySelector(s)},all=function(s){return [].slice.call(document.querySelectorAll(s))};
  if(!B||B.still)return;

  /* hero photos */
  var fr=all('.fr'),reel=q('.reel'),b=q('.hold-b'),at=0,stopped=false;
  function load(f){var i=f.querySelector('img');f.querySelectorAll('source[data-srcset]').forEach(function(s){s.srcset=s.dataset.srcset;s.removeAttribute('data-srcset')});if(i.dataset.srcset){i.srcset=i.dataset.srcset;i.removeAttribute('data-srcset')}if(i.dataset.src){i.src=i.dataset.src;i.removeAttribute('data-src')}return i.decode?i.decode().catch(function(){}):Promise.resolve()}
  function next(){
    if(stopped||document.hidden||scrollY>innerHeight)return;
    var a=fr[at],n=(at+1)%fr.length,c=fr[n];
    load(c).then(function(){
      if(stopped||!c.querySelector('img').naturalWidth)return;
      fr.forEach(function(f){f.classList.remove('was')});
      a.classList.add('was');a.classList.remove('on');c.classList.add('on');at=n;
      setTimeout(function(){a.classList.remove('was');load(fr[(n+1)%fr.length])},1800);
    });
  }
  function start(){b.hidden=false;setTimeout(function(){load(fr[1])},1200);setInterval(next,7000)}
  if(document.readyState==='complete')start();else addEventListener('load',start);
  b.addEventListener('click',function(){stopped=!stopped;reel.classList.toggle('stop',stopped);b.classList.toggle('off',stopped);b.setAttribute('aria-label',document.documentElement.lang==='cy'?(stopped?'Ailgychwyn y lluniau':'Oedi’r lluniau'):(stopped?'Play photos':'Pause photos'))});

  if(!B.film)return;
  var g=gsap,vh=function(n){return function(){return innerHeight*n}};

  /* photo grows to the full screen while the line lights up */
  var h=B.hold(q('.grow'),function(){return innerHeight*(innerWidth<900?.2:.45)},function(){return innerWidth<900?innerHeight*.18:0});
  g.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:h.el,start:'top 70%',end:h.end,scrub:.3,invalidateOnRefresh:true}})
    .fromTo('.grow-p',{clipPath:'inset(16% 14% 16% 14% round 20px)'},{clipPath:'inset(0% 0% 0% 0% round 0px)',duration:.6},0)
    .fromTo('.grow-p img',{scale:1.24},{scale:1,duration:.9},0)
    .fromTo('.grow p span',{opacity:.22},{opacity:1,duration:.14,stagger:.11},.34)
    .to({},{duration:.06});

  g.matchMedia().add('(min-width:900px)',function(){
    var sec=q('.work'),tr=q('.track');sec.classList.add('side');
    var dist=function(){return Math.max(0,tr.scrollWidth-document.documentElement.clientWidth)};
    var w=B.hold(q('.work-s'),dist);
    g.to(tr,{x:function(){return -dist()},ease:'none',scrollTrigger:{trigger:w.el,start:w.start,end:w.end,scrub:true,invalidateOnRefresh:true}});
    return function(){sec.classList.remove('side');w.undo();g.set(tr,{clearProps:'transform'})};
  });
  g.matchMedia().add('(min-width:900px) and (min-height:680px)',function(){
    var box=q('.svs'),cards=all('.sv');
    cards.forEach(function(c,i){if(cards[i+1])g.to(c,{scale:.95,ease:'none',transformOrigin:'50% 0%',scrollTrigger:{trigger:cards[i+1],start:'top 85%',end:'top 10%',scrub:true}})});
    return B.onKey(box,function(t){var i=cards.indexOf(t.closest('.sv'));return i<0?scrollY:box.getBoundingClientRect().top+scrollY+i*(cards[0].offsetHeight+32)-96});
  });
  ScrollTrigger.refresh();
})();
