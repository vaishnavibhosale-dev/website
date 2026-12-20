// The loading screen: a tailor's tape measure that fills while the page gets
// ready, under the name of the page being opened. Plain HTML and an inline
// script, so it paints with the very first bytes, before React. React does not
// hydrate inside it (it is set with dangerouslySetInnerHTML), so the script can
// fill in the name and hide it freely.
//
// It only shows if the page is not ready within 350ms (a CSS animation delay),
// so quick loads never flash it. It waits for: fonts, the page's own scripts
// (data-ready), and on project pages the window load event (the first images).
// The home page has its own entrance, so there it only waits for the scripts.
// Fail-safe: gone after 6s whatever happens.
//
// Once the page is up, the images marked loading="lazy" are fetched in the
// background, four at a time, so they are there before the visitor scrolls to
// them. Nothing about the image files changes: same files, same quality.
export const LOADER_HTML = `<div class="loader" aria-hidden="false">
<p class="ld-name">Vaishnavi Bhosale</p>
<div class="ld-tape" role="progressbar" aria-label="Loading" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
<div class="ld-ticks"></div><div class="ld-ticks ld-fill"></div>
<span style="left:16.667%">10</span><span style="left:33.333%">20</span><span style="left:50%">30</span><span style="left:66.667%">40</span><span style="left:83.333%">50</span>
</div>
</div>
<script>(function(){
var R=document.getElementById('loader-root'),L=R&&R.firstElementChild,d=document.documentElement;if(!L)return;
var path=location.pathname.replace(/\\.html$/,'').replace(/\\/$/,'')||'/',home=path==='/'||path==='/index';
var N={'/casa':'Casa Reimagined','/cosplay':'Lady Macbeth','/showtime':'Showtime Secrets','/blanco':'Blanco internship','/about':'About'};
L.querySelector('.ld-name').textContent=N[path]||'Vaishnavi Bhosale';
var bar=L.querySelector('.ld-tape'),s={dom:0,fonts:0,ready:0,load:0},done=false;
function set(){var v=Math.round((s.dom*.15+s.fonts*.2+s.ready*.3+s.load*.35)*100);L.style.setProperty('--p',v+'%');bar.setAttribute('aria-valuenow',v);}
function check(){if(done)return;s.ready=d.hasAttribute('data-ready')?1:0;set();
if(s.ready&&s.fonts&&(home||s.load)&&!d.hasAttribute('data-restoring')&&!d.hasAttribute('data-goto'))finish();}
function finish(){if(done)return;done=true;s.dom=s.fonts=s.ready=s.load=1;set();bar.setAttribute('aria-label','Loaded');
if(parseFloat(getComputedStyle(L).opacity)<0.01){R.className='ld-gone';}else{setTimeout(function(){R.className='ld-out';setTimeout(function(){R.className='ld-gone'},520)},260);}
warm();}
function warm(){setTimeout(function(){var q=[].slice.call(document.querySelectorAll('img[loading="lazy"]'));
function next(){var b=q.splice(0,4),n=b.length;if(!n)return;function f(){if(--n===0)next();}
b.forEach(function(i){i.loading='eager';if(i.complete)f();else{i.addEventListener('load',f,{once:true});i.addEventListener('error',f,{once:true});}});}
(window.requestIdleCallback||setTimeout)(next);},900);}
new MutationObserver(check).observe(d,{attributes:true,attributeFilter:['data-ready','data-restoring','data-goto']});
document.addEventListener('DOMContentLoaded',function(){s.dom=1;check();});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){s.fonts=1;check();});else s.fonts=1;
window.addEventListener('load',function(){s.dom=s.load=1;check();});
setTimeout(finish,6000);
})()</script>`;
