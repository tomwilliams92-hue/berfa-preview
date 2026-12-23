/* Design 5: photos fan out round the opening line; service cards open on hover. */
(function(){
  var B=window.Berfa,$=function(s){return [].slice.call(document.querySelectorAll(s))};
  var wide=matchMedia('(hover:hover) and (min-width:1100px)'),cards=$('.sv');
  function fold(){
    cards.forEach(function(c){c.classList.remove('fold')});
    if(!wide.matches||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
    cards.forEach(function(c){c.classList.add('fold');var m=c.querySelector('.sv-more');c.style.setProperty('--more',(m.offsetHeight-24)+'px')});
  }
  fold();wide.addEventListener('change',fold);
  if(document.fonts)document.fonts.ready.then(fold);
  var t;addEventListener('resize',function(){clearTimeout(t);t=setTimeout(fold,150)});
  if(!B||!B.film)return;
  var g=gsap,sc=document.querySelector('.scat'),tiles=$('.tile'),words=$('.say span');
  var h=B.hold(sc,function(){return innerHeight*.9});
  function mid(axis){return function(i,el){return axis==='x'?sc.offsetWidth/2-el.offsetLeft-el.offsetWidth/2:sc.offsetHeight/2-el.offsetTop-el.offsetHeight/2}}
  var turn=[-6,4,-3,7,-8,2];
  g.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:h.el,start:h.start,end:h.end,scrub:.4,invalidateOnRefresh:true}})
    .fromTo(tiles,{x:mid('x'),y:mid('y'),scale:function(i,el){return Math.min(440,innerWidth*.62)/el.offsetWidth},rotation:function(i){return turn[i]}},{x:0,y:0,scale:1,rotation:0,duration:.48,ease:'power2.inOut'},0)
    .to(words,{opacity:1,duration:.12,stagger:.28/words.length},.58)
    .to({},{duration:.06});
  ScrollTrigger.refresh();
})();
