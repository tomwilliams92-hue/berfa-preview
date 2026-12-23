/* Saves the choice on this device only, and copies it as plain text. */
(function(){var d=document,KEY='berfa-direction-choice-v1',N={1:'Full screen',2:'Printed page',3:'Big and bold',4:'Clean and quick',5:'Gardenify style',6:'Full-length hero'},s={},t;
var $=function(i){return d.getElementById(i)};
try{s=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){}
s.st=s.st||{};s.note=s.note||{};
if(N[s.pick]){Object.keys(s.st).forEach(function(k){if(s.st[k]==='choose'&&k!==String(s.pick))delete s.st[k]});s.st[s.pick]='choose'}
function save(){try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}}
function draw(){[5,6,1,2,3,4].forEach(function(n){[].forEach.call(d.getElementsByName('s'+n),function(r){r.checked=s.st[n]===r.value})});
$('sum').textContent=N[s.pick]?'Design '+s.pick+': '+N[s.pick]:'Nothing chosen yet'}
[5,6,1,2,3,4].forEach(function(n){$('n'+n).value=s.note[n]||'';
$('n'+n).addEventListener('input',function(){s.note[n]=this.value;save()});
[].forEach.call(d.getElementsByName('s'+n),function(r){r.addEventListener('change',function(){
if(r.value==='choose'){[5,6,1,2,3,4].forEach(function(k){if(s.st[k]==='choose')delete s.st[k]});s.pick=String(n)}else if(String(s.pick)===String(n))delete s.pick;
s.st[n]=r.value;save();draw()})})});
function toast(m){$('toast').textContent=m;$('toast').classList.add('on');clearTimeout(t);t=setTimeout(function(){$('toast').classList.remove('on')},3200)}
function text(){var o=['Berfa homepage designs'],L={choose:'Chosen',hold:'On hold',no:'Not this one'};
[5,6,1,2,3,4].forEach(function(n){var x=(s.note[n]||'').trim();if(s.st[n]||x)o.push('Design '+n+' ('+N[n]+'): '+(L[s.st[n]]||'No decision')+(x?'. Notes: '+x:''))});return o.join('\n')}
function old(v){var a=d.createElement('textarea');a.value=v;a.setAttribute('readonly','');a.style.position='fixed';a.style.opacity='0';d.body.appendChild(a);a.select();var ok=false;try{ok=d.execCommand('copy')}catch(e){}a.remove();$('copy').focus();return ok}
$('copy').addEventListener('click',function(){var v=text();if(v.indexOf('\n')<0){toast('Choose a design or write a note first.');return}
var bad=function(){toast(old(v)?'Copied. Now paste it into your reply.':'Copying didn’t work. Please take a screenshot instead.')};
if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(v).then(function(){toast('Copied. Now paste it into your reply.')},bad);else bad()});
save();draw()})();
