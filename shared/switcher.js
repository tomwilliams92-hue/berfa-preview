/* Preview only: the strip that moves between the four designs. */
(function(){var d=document,KEY='berfa-direction-choice-v1',b=d.querySelectorAll('[data-pick]');
[].forEach.call(b,function(x){x.addEventListener('click',function(){var s={};try{s=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){}
s.pick=x.getAttribute('data-pick');try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}location.href='index.html#d'+s.pick;});});})();
