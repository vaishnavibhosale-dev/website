(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,(()=>{"use strict";return[57313,73232,a=>{var b=a.i(43476);function c({wide:a,className:d="",children:e,...f}){return(0,b.jsx)("button",{className:`glass-item ${a?"wide":""} ${d}`,...f,children:e})}a.s(["f",0,function(a){return(0,b.jsx)("div",{className:"glass",children:(0,b.jsx)(c,{wide:!0,...a})})}],57313);var d=a.i(71645),e=a.i(42724),f=a.i(89970);function g({children:a,className:c="",...e}){let h=(0,d.useRef)(null),i=(0,d.useRef)(null),j=(0,d.useRef)(null);return(0,d.useEffect)(()=>{if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let a=[i.current,j.current].map(a=>({x:f.f.quickTo(a,"x",{duration:.45,ease:"power3.out"}),y:f.f.quickTo(a,"y",{duration:.45,ease:"power3.out"})})),b=b=>{[i.current,j.current].forEach((c,d)=>{let e=c?.parentElement;if(!c||!e)return;let f=e.getBoundingClientRect();if(!f.width)return;let g=(f.width-c.offsetWidth)/2*.9,h=b.clientX-(f.left+f.width/2),i=b.clientY-(f.top+f.height/2),j=Math.hypot(h,i);if(0===j)return a[d].x(0),a[d].y(0);let k=Math.min(j,g);a[d].x(h/j*k),a[d].y(i/j*k)})};return window.addEventListener("pointermove",b,{passive:!0}),window.addEventListener("pointerdown",b,{passive:!0}),()=>{window.removeEventListener("pointermove",b),window.removeEventListener("pointerdown",b)}},[]),(0,b.jsxs)("button",{className:`eye-button ${c}`,...e,children:[(0,b.jsx)("span",{className:"eye-button-label",children:a}),(0,b.jsxs)("span",{ref:h,className:"eye-pair","aria-hidden":!0,children:[(0,b.jsx)("span",{className:"eye",children:(0,b.jsx)("span",{ref:i,className:"pupil"})}),(0,b.jsx)("span",{className:"eye",children:(0,b.jsx)("span",{ref:j,className:"pupil"})})]})]})}let h=[{id:"cosplay",href:"/cosplay",title:"Lady Macbeth",line:"A narrative fashion collection: a noblewoman's ambition, from regal dominance to psychological decay.",img:"/figma/card-cosplay.webp",pos:"50% 30%"},{id:"casa",href:"/casa",title:"Casa Reimagined",line:"A high fashion collection on the details of Casa Batlló that people walk past.",img:"/figma/card-casa.webp",pos:"50% 30%"},{id:"wow",href:"/wow",title:"Puppet of Tech",line:"Wearable art for World of WearableArt: a bamboo cage and a halter of white cables, on strings.",img:"/wow-media/photo-front.webp?v=2",pos:"50% 50%"},{id:"blanco",href:"/blanco",title:"Blanco internship",line:"Two months at a bespoke menswear house, from the cutting table to the shop floor.",img:"/figma/card-blanco.webp",pos:"50% 50%"},{id:"jewellery",href:"/jewellery",title:"Casa Reimagined: Objects of Ornament",line:"An exploration of architecture translated into wearable accessories through 3D modelling.",img:"/jewellery-media/still-all.webp",pos:"50% 50%"}];a.s(["P",0,function({current:a}){let c=h.findIndex(b=>b.id===a),f=h[(c+1)%h.length],i=c>=0?h[(c+h.length-1)%h.length]:null,j=(0,d.useRef)(null);return(0,d.useEffect)(()=>{let a=j.current;if(!a)return;let b=document.documentElement,c=new IntersectionObserver(([a])=>b.toggleAttribute("data-np",a.isIntersecting),{rootMargin:"0px 0px -15% 0px"});return c.observe(a),()=>{c.disconnect(),b.removeAttribute("data-np")}},[]),(0,b.jsxs)("nav",{className:"next-project","aria-label":"More work",ref:j,children:[(0,b.jsxs)("a",{className:"np-door",href:f.href,children:[(0,b.jsx)("span",{className:"np-img",children:(0,b.jsx)("img",{src:f.img,alt:"",loading:"lazy",style:{objectPosition:f.pos}})}),(0,b.jsxs)("span",{className:"np-text",children:[(0,b.jsx)("span",{className:"np-kicker",children:c>=0?"Next project":"Start with"}),(0,b.jsx)("span",{className:"np-title",children:f.title}),(0,b.jsx)("span",{className:"np-line",children:f.line}),(0,b.jsxs)("span",{className:"np-go",children:["Open ",f.title]})]})]}),(0,b.jsxs)("div",{className:"np-row",children:[(0,b.jsxs)("div",{className:"np-links",children:[i&&(0,b.jsxs)("a",{href:i.href,"aria-label":`Previous project: ${i.title}`,children:[(0,b.jsx)("span",{"aria-hidden":!0,children:"←"})," Previous project"]}),(0,b.jsx)("button",{type:"button",onClick:()=>(0,e.goHome)("work"),children:"All work"})]}),(0,b.jsx)(g,{className:"in-card np-eye",onClick:()=>(0,e.goHome)("contact"),children:"Contact Vaishnavi"})]})]})},"a",0,function(a,b,c){if(b<a.length-1)return`Next: ${a[b+1]}`;if(c){let a=h.findIndex(a=>a.id===c);return`Next: ${h[(a+1)%h.length].title}`}return"Next"},"g",0,function({labels:a,current:c,onGo:e}){let[f,g]=(0,d.useState)(!1),i=(0,d.useRef)(null);(0,d.useEffect)(()=>{if(!f)return;let a=a=>{(a instanceof KeyboardEvent?"Escape"!==a.key:i.current?.contains(a.target))||g(!1)};return document.addEventListener("pointerdown",a),document.addEventListener("keydown",a),()=>{document.removeEventListener("pointerdown",a),document.removeEventListener("keydown",a)}},[f]);let j=a.length,[k,l]=(0,d.useState)("");(0,d.useEffect)(()=>{let a=h.find(a=>location.pathname.replace(/\.html$/,"").replace(/\/$/,"")===a.href);l(a?a.title:"")},[]);let m=a=>String(a).padStart(2,"0");return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsxs)("nav",{className:"chapter-progress","aria-label":`Chapter ${c+1} of ${j}: ${a[c]}`,children:[(0,b.jsxs)("div",{className:"cp-head",children:[(0,b.jsx)("span",{className:"cp-proj",children:k}),(0,b.jsxs)("span",{className:"cp-n",children:[m(c+1)," / ",m(j)]})]}),(0,b.jsx)("div",{className:"cp-bar",children:a.map((a,d)=>(0,b.jsx)("button",{type:"button",className:"cp-seg","data-done":d<=c||void 0,"aria-current":d===c?"step":void 0,"aria-label":`Go to chapter ${d+1}: ${a}`,title:a,onClick:()=>e(d),children:(0,b.jsx)("span",{})},a))}),(0,b.jsx)("p",{className:"cp-now",children:a[c]})]}),(0,b.jsxs)("div",{className:"chapter-menu",ref:i,"data-open":f||void 0,children:[f&&(0,b.jsx)("ol",{className:"cm-list glass","aria-label":"Chapters",children:a.map((a,d)=>(0,b.jsx)("li",{children:(0,b.jsx)("button",{type:"button","aria-current":d===c?"step":void 0,onClick:()=>{g(!1),e(d)},children:a})},a))}),(0,b.jsx)("div",{className:"glass cm-btn",children:(0,b.jsx)("button",{type:"button",className:"glass-item","aria-expanded":f,onClick:()=>g(a=>!a),children:f?"Close":(0,b.jsxs)(b.Fragment,{children:[(0,b.jsxs)("span",{className:"cm-count",children:[m(c+1)," / ",m(j)]}),(0,b.jsx)("span",{className:"cm-now",children:a[c]}),(0,b.jsx)("span",{className:"cm-bar","aria-hidden":"true",children:a.map((a,d)=>(0,b.jsx)("i",{"data-done":d<=c||void 0},a))})]})})})]})]})}],73232)},43325,a=>{var b=a.i(43476),c=a.i(71645),d=a.i(89970),e=a.i(47420);a.s(["f",0,function({shots:a,start:f,onClose:g}){let[h,i]=(0,c.useState)(f),[j,k]=(0,c.useState)(!1),l=(0,c.useRef)(null),m=(0,c.useRef)(null),n=(0,c.useRef)(null),o=(0,c.useRef)(null),p=a[h],q=a.length>1,r=b=>{k(!1),i(c=>(c+b+a.length)%a.length)};(0,c.useEffect)(()=>{(0,e.lockScroll)(!0);let a=document.activeElement;return l.current?.focus(),d.f.fromTo(l.current,{opacity:0},{opacity:1,duration:.3,ease:"power2.out"}),()=>{(0,e.lockScroll)(!1),a?.focus?.({preventScroll:!0})}},[]),(0,c.useEffect)(()=>{m.current&&d.f.fromTo(m.current,{opacity:0},{opacity:1,duration:.35,ease:"power2.out"})},[h]);let s=()=>d.f.to(l.current,{opacity:0,duration:.2,ease:"power2.out",onComplete:g});return(0,b.jsxs)("div",{ref:l,className:`lb ${p.paper?"paper":""} ${p.dark?"dark":""}`,role:"dialog","aria-modal":"true","aria-label":p.caption||p.alt,tabIndex:-1,onKeyDown:a=>{"Escape"===a.key?s():"ArrowRight"===a.key&&q?r(1):"ArrowLeft"===a.key&&q&&r(-1)},onTouchStart:a=>o.current={x:a.touches[0].clientX,y:a.touches[0].clientY},onTouchEnd:a=>{let b=o.current;if(o.current=null,!b||j||p.pan||!q)return;let c=a.changedTouches[0].clientX-b.x,d=a.changedTouches[0].clientY-b.y;Math.abs(c)>50&&Math.abs(c)>1.3*Math.abs(d)&&r(c<0?1:-1)},children:[(0,b.jsx)("div",{ref:n,className:`lb-stage ${j?"zoom":""} ${p.pan?"pan":""}`,onPointerMove:a=>{if(!j||"mouse"!==a.pointerType||!n.current)return;let b=n.current,c=b.getBoundingClientRect();b.scrollLeft=(a.clientX-c.left)/c.width*(b.scrollWidth-b.clientWidth),b.scrollTop=(a.clientY-c.top)/c.height*(b.scrollHeight-b.clientHeight)},onClick:a=>{a.target===a.currentTarget&&s()},children:p.body?(0,b.jsx)("div",{className:"lb-body","data-lenis-prevent":!0,tabIndex:0,children:p.body}):(0,b.jsx)("img",{ref:m,src:p.src,alt:p.alt,className:p.sheet?"zoomable":"",onClick:()=>p.sheet&&k(a=>!a),draggable:!1},p.src)}),(0,b.jsxs)("div",{className:"lb-bar",children:[(0,b.jsxs)("p",{children:[p.caption,p.sheet&&(0,b.jsx)("span",{className:"lb-tip",children:j?" · click to fit":" · click to zoom"})]}),q&&(0,b.jsxs)("span",{className:"lb-count",children:[String(h+1).padStart(2,"0")," / ",String(a.length).padStart(2,"0")]})]}),q&&(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("button",{className:"lb-arrow prev",onClick:()=>r(-1),"aria-label":"Previous",children:(0,b.jsx)("svg",{viewBox:"0 0 24 24","aria-hidden":!0,children:(0,b.jsx)("path",{d:"M15 5l-7 7 7 7"})})}),(0,b.jsx)("button",{className:"lb-arrow next",onClick:()=>r(1),"aria-label":"Next",children:(0,b.jsx)("svg",{viewBox:"0 0 24 24","aria-hidden":!0,children:(0,b.jsx)("path",{d:"M9 5l7 7-7 7"})})})]}),(0,b.jsx)("button",{className:"lb-close",onClick:s,"aria-label":"Close",children:(0,b.jsx)("svg",{viewBox:"0 0 24 24","aria-hidden":!0,children:(0,b.jsx)("path",{d:"M6 6l12 12M18 6L6 18"})})})]})}])},49668,a=>{var b=a.i(71645);let c=`(function(){
var d=document.documentElement,w=window.innerWidth,h=window.innerHeight;
var p=window.matchMedia('(max-aspect-ratio: 11/10)').matches;
var s=p?Math.min(w/450,h/920):Math.min(w/1795,h/1204);
var ns=p?Math.min(1,(w-24)/506):Math.min(1,Math.max(s,0.62));
d.style.setProperty('--s',String(s));d.style.setProperty('--cs',String(Math.min(w/1795,1.25)));d.style.setProperty('--ns',String(ns));
})()`;a.s(["default",0,function(){return(0,b.useEffect)(()=>{let a=0,b=0,d=()=>{let d=window.innerWidth,e=window.innerHeight;d===a&&150>Math.abs(e-b)||(a=d,b=e,Function(c)())};return d(),window.addEventListener("resize",d),()=>window.removeEventListener("resize",d)},[]),null}],49668)},38608,a=>{let b={Shirts:`White shirt|2XL|white
Light grey with grey pocket|2XL|silver
Grey ombre|2XL|silver,silver,silver|grey o
Houndstooth pattern|L|white|black p
Grey|2XL|grey
Grey with text|L|grey,grey,grey|white p
White with black text (Fashion Play)|M|white|black p
White with black text and emoji|L,XL|white|black p
White with blue flamingo|M|white|blue p
White to blue-grey ombre|L|white,white,white|steel o
White with dragon print|M,L|white|grey p
Seersucker, yellow and grey|M|butter|grey s
Seersucker, yellow and brown|M|butter|brown s
Black with green paisley||black|green p
White with blue paisley|M|white|blue p`,Knitwear:`White, round neck|L,XL,2XL|white
Creme with black buttoned collar|XL,2XL|creme,creme,black
White with sky blue neck|L,XL,2XL|white,white,sky
White with blue mouses|L,XL|white|blue p
Blue with dark blue emojis|L,XL,2XL|blue,blue,navy|navy p
Sky blue|L,2XL|sky
Blue and orange abstract|M,L,XL|blue,orange,blue|orange p
Blue with white neck|L,XL,2XL|blue,blue,white
Light blue with mint green V detail|XL,2XL,3XL|ice,ice,mint
Navy blue with white clouds|L,XL|navy|white p
Grey V neck hoodie|M,XL,2XL|grey
Black V neck hoodie|M,L,2XL|black
Black, round neck|L,XL,2XL|black
Black with white striped sleeves|M,L,XL|black,white,black
Black with grey V detail|2XL,3XL|black,black,grey
Warm vanilla with bears on it|L,XL,2XL|vanilla|brown p
Orange with cats|M,L,XL|orange|black p
Black and grey abstract|L,XL,2XL|black,grey,black|grey p
White, 3D textured|2XL,3XL|white
Camel V neck hoodie|L,XL|camel
Black with white collar details|L,XL,2XL|black,black,white`,Jackets:`White with denim pocket|3XL|white,white,denim
Black and white pattern|L,XL,2XL|black|white p
Blue with white sleeves|2XL|blue,white,blue
Grey with white geometrical patterns|M|grey|white p
White with Payne's grey and ochre abstract|4XL|white,ochre,steel|steel p
Black with white square details|XL|black|white p
Grey with white stripes, two layers|M,2XL|grey|white s
Black with creme sleeves|3XL|black,creme,black
Grey with white stripes|3XL|grey|white s
Black with white striped sleeves|3XL|black,white,black
Black with white text|L|black|white p
Black with F3NB text|XL,2XL|black|white p
Black with white weave pattern|XL|black|white s
Bomber jacket with white text|2XL|olive,olive,black|white p
Dark grey with white triangular patterns|L|coal|white p
Creme with brown sleeves|L,3XL,4XL|creme,brown,brown
Brown with creme pattern and creme sleeves|3XL|brown,creme,brown|creme p
Blue with creme sleeves and badges|2XL|blue,creme,blue
Blue with creme and blue sleeves|2XL,3XL,4XL|blue,creme,navy
Creme with green sleeves|3XL|creme,green,green
Sage green with denim sleeves|M,L|sage,denim,sage
Sage green with urban print|L|sage|black p
Brown with creme pattern and creme sleeves (M text)|2XL|brown,creme,creme|creme p
Dark grey with urban print|L|coal|white p
Military green hooded jacket|3XL|olive`,Sweatshirts:`Black with blue teddy print|XL,2XL|black|blue p
White textured with black details and zipper|2XL|white,white,black
Black with criss-cross pleats|2XL|black|coal s
White with black details, collar and zipper|2XL,3XL|white,white,black
Black with white details and zipper|4XL|black,black,white
White with black brush details|L|white|black p
White Jordan, bull print|L|white|red p
White with black buckle at pocket|M|white,white,black
White with black USMC print|2XL,3XL|white|black p
White textured, text|3XL|white|grey p
Counted on the sheet, style not noted||silver`,Trousers:`Taupe|L,XL|taupe
Navy blue|L,XL|navy
Empress teal|L,XL|teal
Black sports with mesh|M,XL|black
Black with denim look|L,XL|coal
White|L,XL|white
White textured|L,L|white`},c=Object.keys(b),d={white:"#efece4",silver:"#c9c8c4",grey:"#8d8f92",black:"#26262a",coal:"#44474c",creme:"#e8dcc0",vanilla:"#eedcae",butter:"#e6cf86",camel:"#b98d57",taupe:"#a08f7c",brown:"#6d4a34",ochre:"#c08a34",orange:"#d9822f",red:"#a83232",sky:"#8dbbe0",ice:"#b9d3e4",blue:"#3f6fb5",denim:"#4d678a",steel:"#6c7f93",navy:"#25345c",teal:"#1f5f66",mint:"#a8d3bd",sage:"#94a486",green:"#3f6b4c",olive:"#5d6143"},e=c.flatMap(a=>b[a].split("\n").flatMap(b=>{let[c,e,f,g=""]=b.split("|"),h=f.split(","),[i,j]=g.split(" "),k=e?e.split(","):[];return(k.length?k:[""]).map(b=>({name:c,kind:a,size:b,sizes:k,colours:[d[h[0]],d[h[1]??h[0]],d[h[2]??h[0]],d[i||h[0]]],pattern:j?"spo".indexOf(j)+1:0,hood:/hood/i.test(c)}))})),f=c.map(a=>e.filter((b,c)=>b.kind===a&&!b.name.startsWith("Counted")&&e.findIndex(c=>c.kind===a&&c.name===b.name)===c)),g=c.map(a=>e.filter(b=>b.kind===a).length);c.reduce((a,c)=>a+b[c].split("\n").length,0);let h=e.findIndex(a=>"White with sky blue neck"===a.name),i=["","M","L","XL","2XL","3XL","4XL"];a.s(["B",0,h,"W",0,g,"X",0,f,"k",0,c,"m",0,e,"p",0,a=>i.indexOf(a.size),"v",0,function(a){let b=parseInt(a.colours[0].slice(1),16),[c,d,e]=[(b>>16)/255,(b>>8&255)/255,(255&b)/255],f=Math.max(c,d,e),g=Math.min(c,d,e),h=(f+g)/2,i=f-g;if(i<.12)return h>.5?0+(1-h):9+(1-h);let j=f===c?((d-e)/i+6)%6:f===d?(e-c)/i+2:(c-d)/i+4;return j>5.5&&(j=0),1+j+(1-h)*.5}])}]})(),3997,a=>{a.v(b=>Promise.all(["static/chunks/298tfvxh9k1c4.js","static/chunks/05dx-gffr75sx.js"].map(b=>a.l(b))).then(()=>b(91692)))}]);