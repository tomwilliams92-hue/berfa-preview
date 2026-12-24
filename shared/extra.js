/* Pause button for the moving reviews strip. */
(function(){document.querySelectorAll('.strip-b').forEach(function(b){var s=document.getElementById(b.getAttribute('aria-controls'));
b.addEventListener('click',function(){var off=s.classList.toggle('off');b.textContent=document.documentElement.lang==='cy'?(off?'Ailgychwyn yr adolygiadau':'Oedi’r adolygiadau'):(off?'Play the reviews':'Pause the reviews');});});})();
