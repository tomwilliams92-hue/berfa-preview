/* Saves the choices on this device only, and copies them as plain text. */
(function(){var d=document,KEY='berfa-compare-4-6-v1',S={areas:'Where we work',reviews:'What our customers say',ending:'Tell us about your garden'},K=Object.keys(S),
L={six:'Keep option 6',mix:'Use the mixed version',else:'Keep option 6, use option 4 on other pages',hold:'Not sure yet'},s={},t,$=function(i){return d.getElementById(i)};
try{s=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){}
s.st=s.st||{};s.note=s.note||{};
function each(n,f){[].forEach.call(d.getElementsByName(n),f)}
function save(){try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}}
function draw(){var n=K.filter(function(k){return L[s.st[k]]}).length;$('sum').textContent=n?n+' of 3 chosen':'Nothing chosen yet'}
K.forEach(function(k){each(k,function(r){r.checked=s.st[k]===r.value;r.addEventListener('change',function(){s.st[k]=r.value;save();draw()})});
var a=$('n-'+k);a.value=s.note[k]||'';a.addEventListener('input',function(){s.note[k]=a.value;save()})});
function size(v){d.documentElement.classList.toggle('is-phone',v==='phone')}
var narrow=matchMedia('(max-width:700px)').matches;
each('size',function(r){if(narrow)r.checked=r.value==='phone';if(r.checked)size(r.value);r.addEventListener('change',function(){size(r.value)})});
function toast(m){$('toast').textContent=m;$('toast').classList.add('on');clearTimeout(t);t=setTimeout(function(){$('toast').classList.remove('on')},3200)}
function text(){var o=['Berfa: option 4 and option 6'];K.forEach(function(k){var x=(s.note[k]||'').trim();if(s.st[k]||x)o.push(S[k]+': '+(L[s.st[k]]||'No decision')+(x?'. Notes: '+x:''))});return o.join('\n')}
function old(v){var a=d.createElement('textarea');a.value=v;a.setAttribute('readonly','');a.style.position='fixed';a.style.opacity='0';d.body.appendChild(a);a.select();var ok=false;try{ok=d.execCommand('copy')}catch(e){}a.remove();$('copy').focus();return ok}
$('copy').addEventListener('click',function(){var v=text(),yes='Copied. Now paste it into your reply.';if(v.indexOf('\n')<0){toast('Choose an option or write a note first.');return}
var bad=function(){toast(old(v)?yes:'Copying didn’t work. Please take a screenshot instead.')};
if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(v).then(function(){toast(yes)},bad);else bad()});
draw()})();
