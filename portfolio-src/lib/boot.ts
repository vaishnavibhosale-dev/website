// Inline <head> scripts. Kept out of the "use client" modules so the server
// layout can read them as plain strings.

/**
 * Sets the scale variables for the two design canvases:
 *  --s  fits the active canvas (1795 x 1204 wide, 450 x 920 tall) to the screen
 *  --ns sizes the glass nav so it stays easy to tap on small screens
 *  --cs scales the wide contact page to the screen's width, so it fills it
 * The same code runs inline in <head> (see layout.tsx) so the first paint is right.
 */
/**
 * Runs once in <head> before first paint. A new visit starts at the top (no
 * #hash jump). A reload, or Back/Forward, goes back to the spot the visitor was
 * at: the browser's own restore is off because the pinned scenes are measured
 * only after load, so SmoothScroll restores the saved spot itself, and the page
 * stays hidden (data-restoring, 2.5s fail-safe) until it has jumped there.
 * Arriving from another page's "Back to all work" (or Work/Contact), the home page
 * stays hidden (data-goto, 5s fail-safe) until it has jumped there, so the landing
 * page never flashes first (see takeGoto in components/Nav.tsx).
 * The name and ID card stay hidden until their entry animation takes over (3s fail-safe).
 */
export const BOOT_SCRIPT = `(function(){
var d=document.documentElement;
try{if('scrollRestoration' in history)history.scrollRestoration='manual';var nv=performance.getEntriesByType&&performance.getEntriesByType('navigation')[0],nt=nv?nv.type:'';var back=nt==='reload'||nt==='back_forward'||/[?&]fresh=/.test(location.search);var hh=location.hash.slice(1),home=location.pathname==='/'||location.pathname==='/index.html';if(home&&!back&&(hh==='work'||hh==='contact'))sessionStorage.setItem('goto',hh);if((location.hash&&!(home&&(hh==='work'||hh==='contact')))||/[?&]fresh=/.test(location.search))history.replaceState(null,'',location.pathname+(home&&(hh==='work'||hh==='contact')&&!/[?&]fresh=/.test(location.search)?'#'+hh:''));window.scrollTo(0,0);var sv=back&&JSON.parse(sessionStorage.getItem('scroll:'+location.pathname)||'null');if(sv&&sv.y>2){window.__restoreScroll=sv;d.setAttribute('data-restoring','');setTimeout(function(){d.removeAttribute('data-restoring')},2500);}}catch(e){}
window.addEventListener('error',function(e){var t=e.target;if(t&&t.tagName==='SCRIPT'&&(t.src||'').indexOf('/_next/')>-1){try{if(!sessionStorage.getItem('chunk-reload')){sessionStorage.setItem('chunk-reload','1');location.replace(location.pathname+'?fresh='+Date.now());}}catch(x){}}},true);
window.addEventListener('load',function(){setTimeout(function(){
if(!d.hasAttribute('data-ready')){try{if(!sessionStorage.getItem('chunk-reload')){sessionStorage.setItem('chunk-reload','1');location.replace(location.pathname+'?fresh='+Date.now());return;}}catch(x){}}
setTimeout(function(){try{sessionStorage.removeItem('chunk-reload')}catch(x){}},10000);},4000)});
try{if((location.pathname==='/'||location.pathname==='/index.html')&&sessionStorage.getItem('goto')){d.setAttribute('data-goto','');setTimeout(function(){d.removeAttribute('data-goto')},5000);var st=document.createElement('style');st.textContent='html[data-goto] body>:not(#loader-root){opacity:0!important}';document.head.appendChild(st);}}catch(e){}
d.setAttribute('data-intro','');setTimeout(function(){d.removeAttribute('data-intro')},3000);
})()`;

export const SCALE_SCRIPT = `(function(){
var d=document.documentElement,w=window.innerWidth,h=window.innerHeight;
var p=window.matchMedia('(max-aspect-ratio: 11/10)').matches;
var s=p?Math.min(w/450,h/920):Math.min(w/1795,h/1204);
var ns=p?Math.min(1,(w-24)/506):Math.min(1,Math.max(s,0.62));
d.style.setProperty('--s',String(s));d.style.setProperty('--cs',String(Math.min(w/1795,1.25)));d.style.setProperty('--ns',String(ns));
})()`;
