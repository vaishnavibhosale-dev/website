(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,38608,a=>{let b={Shirts:`White shirt|2XL|white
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
White textured|L,L|white`},c=Object.keys(b),d={white:"#efece4",silver:"#c9c8c4",grey:"#8d8f92",black:"#26262a",coal:"#44474c",creme:"#e8dcc0",vanilla:"#eedcae",butter:"#e6cf86",camel:"#b98d57",taupe:"#a08f7c",brown:"#6d4a34",ochre:"#c08a34",orange:"#d9822f",red:"#a83232",sky:"#8dbbe0",ice:"#b9d3e4",blue:"#3f6fb5",denim:"#4d678a",steel:"#6c7f93",navy:"#25345c",teal:"#1f5f66",mint:"#a8d3bd",sage:"#94a486",green:"#3f6b4c",olive:"#5d6143"},e=c.flatMap(a=>b[a].split("\n").flatMap(b=>{let[c,e,f,g=""]=b.split("|"),h=f.split(","),[i,j]=g.split(" "),k=e?e.split(","):[];return(k.length?k:[""]).map(b=>({name:c,kind:a,size:b,sizes:k,colours:[d[h[0]],d[h[1]??h[0]],d[h[2]??h[0]],d[i||h[0]]],pattern:j?"spo".indexOf(j)+1:0,hood:/hood/i.test(c)}))})),f=c.map(a=>e.filter(b=>b.kind===a).length),g=c.reduce((a,c)=>a+b[c].split("\n").length,0)-1,h=e.findIndex(a=>"White with sky blue neck"===a.name),i=["","M","L","XL","2XL","3XL","4XL"];a.s(["COUNTS",0,f,"KINDS",0,c,"PIECES",0,e,"STAR",0,h,"STYLES",0,g,"sizeRank",0,a=>i.indexOf(a.size),"tone",0,function(a){let b=parseInt(a.colours[0].slice(1),16),[c,d,e]=[(b>>16)/255,(b>>8&255)/255,(255&b)/255],f=Math.max(c,d,e),g=Math.min(c,d,e),h=(f+g)/2,i=f-g;if(i<.12)return h>.5?0+(1-h):9+(1-h);let j=f===c?((d-e)/i+6)%6:f===d?(e-c)/i+2:(c-d)/i+4;return j>5.5&&(j=0),1+j+(1-h)*.5}])},91692,a=>{var b=a.i(90072),c=a.i(8560),d=a.i(38608);let e=d.PIECES.length,f=2*Math.PI,g=(a,b=0,c=1)=>Math.min(c,Math.max(b,a)),h=(a,b,c)=>a+(b-a)*c,i=a=>a<.5?4*a*a*a:1-(-2*a+2)**3/2,j=(a,b=0)=>{let c=43758.5453*Math.sin(127.1*a+311.7*b+7.3);return c-Math.floor(c)};class k{pos=[];part=[];idx=[];tube(a,b,c=2,d=0,e=!1){let g=this.pos.length/3;a.forEach((e,g)=>{let h=Math.cos(e.a??0),i=Math.sin(e.a??0);for(let j=0;j<=b;j++){let k=j/b*f,l=Math.cos(k),m=Math.sin(k),n=Math.sign(l)*Math.abs(l)**(2/c)*e.rx,o=1-g/a.length,p=Math.sign(m)*Math.abs(m)**(2/c)*e.rz*(1+d*o*Math.sin(7*k+.35*g));this.pos.push(e.c[0]+n*h,e.c[1]+n*i,e.c[2]+p),this.part.push(e.part??0)}});for(let c=0;c<a.length-1;c++)for(let a=0;a<b;a++){let d=g+c*(b+1)+a,f=d+b+1;this.idx.push(...e?[d,d+1,f,d+1,f+1,f]:[d,f,d+1,d+1,f,f+1])}}flap(a,b){let c=this.pos.length/3;a.forEach(a=>{this.pos.push(...a),this.part.push(b)});for(let b=1;b<a.length-1;b++)this.idx.push(c,c+b,c+b+1)}done(a){let c=new b.ld,d=a/2;for(let a=1;a<this.pos.length;a+=3)this.pos[a]-=d;return c.setAttribute("position",new b.ki(this.pos,3)),c.setAttribute("part",new b.ki(this.part,1)),c.setIndex(this.idx),c.computeVertexNormals(),c}}function l(a,b){let c=[],d=(a,b,c,d,e)=>.5*(2*b+(c-a)*e+(2*a-5*b+4*c-d)*e*e+(3*b-a-3*c+d)*e*e*e);for(let e=0;e<a.length-1;e++){let[f,g,i,j]=[a[Math.max(0,e-1)],a[e],a[e+1],a[Math.min(a.length-1,e+2)]],k=g.part!==i.part;for(let a=0;a<(k?1:b);a++){let e=a/b;c.push({c:[0,1,2].map(a=>d(f.c[a],g.c[a],i.c[a],j.c[a],e)),rx:d(f.rx,g.rx,i.rx,j.rx,e),rz:d(f.rz,g.rz,i.rz,j.rz,e),a:h(g.a??0,i.a??0,e),part:g.part})}}return c.push(a[a.length-1]),c}function m(a){let b=new k,c=a.wide,d=(a,b,d,e=0)=>({c:[0,a,0],rx:b*c,rz:d,part:e}),e=a.rib?[d(0,.41,.12,2),d(.085,.42,.13,2),d(.0851,.42,.13,0),d(.13,.475,.165,0)]:[d(-.02,.46,.13,0),d(.12,.455,.14,0)];for(let f of(b.tube(l([...e,d(.5,.47,.17),d(.8,.475,.165),d(.95,.44,.15),d(1.04,.335,.13),d(1.1,.215,.115),d(1.13,.165,.105)],4),a.seg,2.5,.16),[-1,1])){let d=a=>f*a,e=(a,b,e,g,h=1)=>({c:[d(a*c),b,0],rx:e,rz:.92*e,a:f>0?g:-g,part:h}),g=a.rib||"stand"===a.collar;b.tube(l([e(.33,.93,.13,1-Math.PI/2+.2),e(.45,.86,.135,.6-Math.PI/6),e(.545,.68,.118,.22),e(.59,.42,.1,.12),e(.605,.2,g?.095:.082,.06),e(.607,.135,.07,.03),e(.6071,.1349,.068,.03,2),e(.61,.05,.064,.03,2)],4),Math.round(.5*a.seg),2,.1,!0)}if("ring"===a.collar)b.tube([[1.115,.175,.11],[1.135,.185,.122],[1.16,.168,.11],[1.15,.145,.09]].map(([a,b,c])=>d(a,b,c,2)),a.seg,2.2);else{let e="stand"===a.collar?.09:.05;if(b.tube([[1.11,.17,.108],[1.13+.5*e,.165,.112],[1.13+e,.15,.1]].map(([a,b,c])=>d(a,b,c,2)),a.seg,2.2),"shirt"===a.collar)for(let a of[-1,1])b.flap([[.165*a*c,1.18,.02],[.02*a,1.13,.125],[.1*a*c,1.02,.16],[.225*a*c,1.07,.1]].map(a=>a),2)}return a.hood&&b.tube(l([{c:[0,1.06,-.1],rx:.2,rz:.1,part:0},{c:[0,1.12,-.13],rx:.25,rz:.13,part:0},{c:[0,1.2,-.13],rx:.21,rz:.11,part:0},{c:[0,1.25,-.1],rx:.09,rz:.05,part:0}],4),a.seg,2.2),b.done(1.16)}function n(a){let c=new b.aV({roughness:.92,metalness:0,side:b.Vs});return c.onBeforeCompile=b=>{b.uniforms.uKnit={value:a.knit},b.uniforms.uFront={value:a.front},b.uniforms.uScan={value:a.scan??0},b.vertexShader=b.vertexShader.replace("#include <common>",`#include <common>
attribute float part; attribute vec3 cBody; attribute vec3 cSleeve; attribute vec3 cTrim; attribute vec4 cPat;
varying vec3 vO; varying float vPart; varying vec3 vBody; varying vec3 vSleeve; varying vec3 vTrim; varying vec4 vPat;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO = position; vPart = part; vBody = cBody; vSleeve = cSleeve; vTrim = cTrim; vPat = cPat;`),b.fragmentShader=b.fragmentShader.replace("#include <common>",`#include <common>
uniform float uKnit; uniform float uFront; uniform float uScan;
varying vec3 vO; varying float vPart; varying vec3 vBody; varying vec3 vSleeve; varying vec3 vTrim; varying vec4 vPat;
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
// the scanned knit has no parts of its own, so neck, cuffs, hem and sleeves are found by place
float partOf(vec3 q){
  float x = abs(q.x);
  if (length(vec2(q.x / 0.292, (q.y - 0.95) / 0.268)) < 1.0) return 2.0;
  bool cuff = x > 0.47 && q.y < -0.765, hem = x <= 0.47 && q.y < -0.71;
  if (cuff || hem) return uScan > 1.5 ? 2.0 : (cuff ? 1.0 : 0.0);
  return x > 0.44 + max(0.0, q.y - 0.43) * 0.8 ? 1.0 : 0.0;
}
/* wool: ribs around the body and each sleeve, with a row of stitches on every rib */
float wool(vec3 q){
  float sl = step(0.44, abs(q.x));
  vec2 c = mix(vec2(q.x, q.z), vec2(abs(q.x) - 0.6, q.z * 1.1), sl);
  float edge = step(partOf(q), 2.5) * (length(vec2(q.x / 0.292, (q.y - 0.95) / 0.268)) < 1.0 || q.y < -0.71 ? 1.6 : 1.0);
  float u = atan(c.x, c.y) / 6.2832 * mix(44.0, 18.0, sl) * edge;
  float f = abs(fract(u) - 0.5) * 2.0;
  float wu = min(2.0 * fwidth(u), 2.0 * fwidth(fract(u + 0.5))), row = q.y * 40.0 + f * 1.1;
  float far = 1.0 - smoothstep(0.35, 0.95, wu);
  float near = 1.0 - smoothstep(0.15, 0.45, fwidth(q.y * 40.0));
  return mix(0.72, smoothstep(0.0, 0.75, f) + near * 0.3 * (abs(sin(row * 3.1416)) - 0.4) * smoothstep(0.1, 0.5, f), far);
}
float band(float v, float e){ float f = fwidth(v); return smoothstep(e - f, e + f, abs(fract(v) - 0.5) * 2.0); }`).replace("#include <color_fragment>",`#include <color_fragment>
{
  float part = uScan > 0.5 ? partOf(vO / 0.675) : vPart;
  vec3 c = part < 0.5 ? vBody : part < 1.5 ? vSleeve : vTrim;
  float side = vO.z >= 0.0 ? 1.0 : -1.0;
  if (part < 1.5) {
    if (vPat.w > 2.5) c = mix(vPat.rgb, c, smoothstep(-0.5, 0.35, vO.y));
    else if (vPat.w > 1.5) {
      // three hand-drawn prints: scattered dots, brush strokes, soft shapes
      float dots = step(vPat.w, 1.9), soft = step(2.1, vPat.w);
      vec2 q = vO.xy * mix(9.5, 7.0, soft) + vec2(side * 3.0, 0.0);
      q.x += 0.5 * mod(floor(q.y), 2.0);
      vec2 id = floor(q); vec2 f = fract(q) - 0.5;
      float a = h21(id) * 6.28; f += (vec2(h21(id + 3.1), h21(id + 7.7)) - 0.5) * 0.4;
      f = mat2(cos(a), -sin(a), sin(a), cos(a)) * f;
      if (dots < 0.5) f.x *= mix(0.42, 0.75, soft);
      float d = length(f) + soft * 0.07 * sin(atan(f.y, f.x) * 3.0 + a);
      float w = fwidth(d) + 0.01;
      float r = mix(mix(0.13, 0.22, soft), 0.15, dots) * mix(0.7, 1.15, h21(id + 1.7));
      c = mix(c, vPat.rgb, 1.0 - smoothstep(r - w, r + w, d));
    } else if (vPat.w > 0.5) c = mix(c, vPat.rgb, band(vO.x * 13.0, 0.52));
  }
  float px = fwidth(vO.x) * 60.0;
  if (uKnit > 0.5 && uScan > 0.5) c *= 0.76 + 0.28 * wool(vO / 0.675);
  else if (uKnit > 0.5) c *= 1.0 - 0.14 * (1.0 - clamp(px, 0.0, 1.0)) * band(vO.x * 34.0 + step(1.5, vPart) * 0.0, 0.5);
  if (uFront > 0.5 && vPart < 0.5 && vO.z > 0.02) {
    float l = abs(vO.x);
    vec3 ink = mix(vTrim, vec3(0.12), 0.45);
    c = mix(c, mix(c, ink, 0.8), 1.0 - smoothstep(0.006, 0.006 + fwidth(vO.x) + 0.004, uFront > 1.5 ? l : abs(l - 0.035)));
    if (uFront < 1.5) { vec2 b = vec2(vO.x, (fract(vO.y * 6.4) - 0.5) / 6.4); c = mix(c, ink, 1.0 - smoothstep(0.011, 0.018, length(b))); }
  }
  diffuseColor.rgb *= c;
}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
if (uKnit > 0.5 && uScan > 0.5) {
  float h = wool(vO / 0.675) * 0.035;
  vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition);
  vec3 r1 = cross(sy, normal), r2 = cross(normal, sx);
  float det = dot(sx, r1);
  vec3 g = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2);
  normal = normalize(abs(det) * normal - g);
}`)},c}a.s(["makeRail",0,function(a,o){let p;try{p=new c.T({canvas:a,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return null}let q=700>Math.min(innerWidth,innerHeight);p.setPixelRatio(Math.min(devicePixelRatio,q?1.75:2)),p.shadowMap.enabled=!0,p.shadowMap.type=b.up;let r=new b.P6,s=r.fog=new b.n5("#f5ede0",1,1e3),t=new b.zm(26,1,.5,200),u=Math.tan(13*Math.PI/180);r.add(new b.VF("#fff8ec","#b9a48c",1.7));let v=new b.ya("#fff3e0",2.3);v.castShadow=!0,v.shadow.mapSize.set(q?1024:2048,q?1024:2048),v.shadow.radius=5,v.shadow.bias=-6e-4,v.shadow.normalBias=.03,Object.assign(v.shadow.camera,{left:-13,right:13,top:11,bottom:-9,near:1,far:60}),r.add(v,v.target);let w=new b.r7({color:"#5a4634",opacity:.28}),x=new b.kE(new b.CQ(90,40),w);x.rotation.x=-Math.PI/2,x.receiveShadow=!0;let y=new b.r7({color:"#5a4634",opacity:0}),z=new b.kE(new b.CQ(120,40),y);z.receiveShadow=!0,r.add(x,z);let A=q?20:28,B=[m({rib:!1,wide:1,collar:"shirt",seg:A}),m({rib:!0,wide:1.02,collar:"ring",seg:A}),m({rib:!0,wide:1.02,collar:"ring",hood:!0,seg:A}),m({rib:!0,wide:1.06,collar:"stand",seg:A}),m({rib:!0,wide:1.06,collar:"stand",hood:!0,seg:A}),m({rib:!0,wide:1.03,collar:"ring",seg:A}),function(a){let b=new k;for(let c of[-1,1])b.tube(l([{c:[.2*c,0,0],rx:.105,rz:.085,part:0},{c:[.195*c,.4,0],rx:.125,rz:.1,part:0},{c:[.165*c,.8,0],rx:.165,rz:.13,part:0},{c:[.13*c,1,0],rx:.17,rz:.13,part:0}],4),Math.round(.7*a),2.1,.08);return b.tube(l([{c:[0,.86,0],rx:.3,rz:.135,part:0},{c:[0,1,0],rx:.298,rz:.14,part:0},{c:[0,1.14,0],rx:.268,rz:.12,part:0},{c:[0,1.1401,0],rx:.268,rz:.12,part:2},{c:[0,1.21,0],rx:.262,rz:.115,part:2}],3),a,2.4),b.done(1.16)}(A)],C=[n({knit:0,front:1}),n({knit:1,front:0}),n({knit:0,front:2}),n({knit:0,front:0})],D=[0,1,1,2,2,3,3],E=new b.Es,F=a=>E.set(a).toArray(),G=[],H=B.map((a,c)=>{let e=d.PIECES.map((a,b)=>b).filter(a=>{let b;return("Trousers"===(b=d.PIECES[a]).kind?6:"Shirts"===b.kind?0:"Knitwear"===b.kind?b.hood?2:1:"Jackets"===b.kind?b.hood?4:3:5)===c}),f=a=>new Float32Array(e.flatMap(b=>a(d.PIECES[b])));a.setAttribute("cBody",new b.VZ(f(a=>F(a.colours[0])),3)),a.setAttribute("cSleeve",new b.VZ(f(a=>F(a.colours[1])),3)),a.setAttribute("cTrim",new b.VZ(f(a=>F(a.colours[2])),3)),a.setAttribute("cPat",new b.VZ(f(a=>[...F(a.colours[3]),2===a.pattern?1.8+.2*(a.name.length%3):a.pattern]),4));let g=new b.YJ(a,C[D[c]],e.length);return g.castShadow=g.receiveShadow=!0,g.frustumCulled=!1,e.forEach((a,b)=>G[a]={mesh:g,k:b}),r.add(g),g}),I=null,J=!1;(async function(a){let c=await fetch(a);if(!c.ok)throw Error(String(c.status));let d=await c.arrayBuffer(),e=new DataView(d).getUint32(0,!0),f=JSON.parse(new TextDecoder().decode(new Uint8Array(d,4,e)));return(a,c,g=0)=>{let h=f[a];if(!h)return null;let i=4+e+h.at,j=i+6*h.v+(h.v%2?2:0),k=new Int16Array(d,i,3*h.v),l=new Float32Array(k.length);for(let a=0;a<k.length;a++)l[a]=k[a]/32e3*c+(a%3==1?g:0);let m=new b.ld;return m.setAttribute("position",new b.f5(l,3)),m.setAttribute("normal",new b.f5(new Int8Array(d,j,4*h.v),4,!0)),m.setIndex(new b.f5(new Uint16Array(d,j+4*h.v,h.t),1)),m}})("/blanco-media/shop.bin?v=1").then(a=>{if(!J){for(let[c,e,f]of[[1,1,1],[5,2,0]]){let g=a("knitLow",.675);if(!g)return;let h=H[c].geometry;for(let a of["cBody","cSleeve","cTrim","cPat"])g.setAttribute(a,h.getAttribute(a));let i=n({knit:f,front:0,scan:e});if(C.push(i),H[c].geometry=g,H[c].material=i,h.dispose(),1===c){let c=a("knit",.675),e=a=>new b.VZ(new Float32Array(a),a.length),f=d.PIECES[d.STAR];c.setAttribute("cBody",e(F(f.colours[0]))),c.setAttribute("cSleeve",e(F(f.colours[1]))),c.setAttribute("cTrim",e(F(f.colours[2]))),c.setAttribute("cPat",e([...F(f.colours[3]),0])),(I=new b.YJ(c,i,1)).castShadow=I.receiveShadow=!0,I.frustumCulled=!1,r.add(I)}}aF=!0}},()=>{});let K=new b.aV({color:"#7a4a2a",roughness:.55}),L=new b.YJ(function(){let a=new k,b=[];for(let a=0;a<=14;a++){let c=a/7-1,d=Math.abs(c)>.99?.3:1;b.push({c:[.4*c,1.115-c*c*.12,0],rx:.026*d,rz:.03*d,a:Math.PI/2-.5*c,part:0})}a.tube(b,8);let c=[];for(let a=0;a<=16;a++){let b=a/16,d=b<.3?0:(b-.3)/.7*4,e=b<.3?0:.055-.055*Math.cos(d),f=b<.3?1.12+.6*b:1.3+.055*Math.sin(d);c.push({c:[e,f,0],rx:.0085,rz:.0085,a:-d,part:1})}return a.tube(c,6),a.done(1.16)}(),K,e);L.castShadow=!0,L.frustumCulled=!1;let M=.34*e+5,N=new b.aV({color:"#3a2d25",roughness:.45,metalness:.4}),O=new b.C9,P=new b.kE(new b.o1(.055,.055,M,14),N);P.rotation.z=Math.PI/2,P.castShadow=!0,O.add(P);for(let a=0;a<=6;a++){let c=new b.kE(new b.o1(.035,.035,2.2,10),N);c.rotation.x=Math.PI/2,c.position.set((a/6-.5)*(M-.6),0,-1.1),O.add(c)}r.add(L,O);let Q=[2,7,4,2,2],R=.66*Q.reduce((a,b)=>a+b,0)+1.44,S=[],T=[],U=-R/2;Q.forEach(a=>{let b=U,c=U+.66*a;S.push((b+c)/2);for(let a=0;a<=9;a++)T.push(b,3.7+(4.5-a)*.78,0,c,3.7+(4.5-a)*.78,0);for(let c=0;c<=a;c++)T.push(b+.66*c,3.7-4.5*.78,0,b+.66*c,3.7+4.5*.78,0);U=c+.36});let V=new b.ld;V.setAttribute("position",new b.ki(T,3));let W=new b.NQ({color:"#2b2724",transparent:!0,opacity:0,fog:!1}),X=new b.a1(V,W);X.position.z=-.25,r.add(X);let Y=d.PIECES[d.STAR],Z=document.createElement("canvas");Z.width=400,Z.height=620;let $=()=>{let a=Z.getContext("2d");a.fillStyle="#fffdf8",a.fillRect(0,0,400,620),a.strokeStyle="#8e2226",a.lineWidth=4,a.strokeRect(20,20,360,580),a.beginPath(),a.arc(200,66,17,0,f),a.fillStyle="#cdbda6",a.fill(),a.textAlign="center",a.fillStyle="#2b2724",a.font=`46px ${o.serif}`,a.fillText(Y.kind,200,172),a.font=`400 34px ${o.serif}`,a.fillStyle="#5e5750",a.fillText("White with",200,244),a.fillText("sky blue neck",200,288),a.setLineDash([8,8]),a.lineWidth=2,a.strokeStyle="#2b272466",a.beginPath(),a.moveTo(56,336),a.lineTo(344,336),a.stroke(),a.setLineDash([]),Y.sizes.forEach((b,c)=>{let d=200+(c-1)*96;a.font=`700 50px ${o.hand}`,a.fillStyle=b===Y.size?"#8e2226":"#2b2724",a.fillText(b,d,422),b===Y.size&&(a.strokeStyle="#8e2226",a.lineWidth=4,a.beginPath(),a.ellipse(d,406,38,32,-.12,.2,f+.4),a.stroke())}),a.font=`700 34px ${o.hand}`,a.fillStyle="#5e5750",a.fillText("Blanco casualwear",200,540),_.needsUpdate=!0,aF=!0},_=new b.Nk(Z);_.colorSpace=b.nj,_.anisotropy=8;let aa=new b.C9,ab=new b.kE(new b.kG(1,1.55,.02),[0,0,0,0,1,0].map(a=>new b.aV(a?{map:_,roughness:.8,fog:!1}:{color:"#fffdf8",roughness:.9,fog:!1})));ab.position.y=-1.42,ab.castShadow=!0;let ac=new b.kE(new b.Dn(new b.$7([new b.cE(-.05,.02,-.06),new b.cE(-.07,-.4,.02),new b.cE(0,-.82,.03),new b.cE(.08,-.4,.04),new b.cE(.04,.02,-.06)]),30,.011,6),new b.aV({color:"#8e2226",roughness:.8,fog:!1}));aa.add(ab,ac),r.add(aa);let ad=new b.FS,ae=(a,c,d,e,f,g,h,i=1)=>({p:new b.cE(a,c,d),q:new b.as().setFromEuler(ad.set(e,f,g,"YXZ")),s:new b.cE(h,h,h*i)}),af=d.PIECES.map((a,b)=>{let c=1-Math.sqrt(1-61*b%e/e*.98),d=3.9*(1-c)**.8*Math.sqrt(j(b,1)),g=j(b,2)*f;return ae(Math.cos(g)*d,.22+3.3*c,Math.sin(g)*d*.62,-Math.PI/2+(j(b,3)-.5)*1.5,j(b,4)*f,(j(b,5)-.5)*1.1,1.55,.62)}),ag=Object.fromEntries(d.KINDS.map(a=>[a,d.PIECES.map((a,b)=>b).filter(b=>d.PIECES[b].kind===a)])),ah=[],ai=[],aj=[];d.KINDS.forEach((a,b)=>{[...ag[a]].sort((a,b)=>(0,d.tone)(d.PIECES[a])-(0,d.tone)(d.PIECES[b])).forEach((a,c)=>{ah[a]=ae((b-2)*2.05+(j(a,6)-.5)*.12,.08+.088*c,(j(a,7)-.5)*.14,-Math.PI/2,(j(a,8)-.5)*.14,0,1.5,.24)}),aj.push(.088*ag[a].length),ag[a].forEach((a,c)=>{let d=Q[b];ai[a]=ae(S[b]+(c%d-(d-1)/2)*.66,3.7+(4-Math.floor(c/d))*.78,0,0,0,0,.52)})});let ak=ai.map((a,b)=>b===d.STAR?ae(-.25,3.5,0,.13,-.2,0,4.4):{p:a.p.clone().setZ(-9-5*j(b,9)),q:a.q,s:a.s}),al={kind:[],colour:[],size:[]};{let a=d.PIECES.map((a,b)=>b),b=a=>d.KINDS.indexOf(d.PIECES[a].kind);al.kind=[...a].sort((a,c)=>b(a)-b(c)||(0,d.tone)(d.PIECES[a])-(0,d.tone)(d.PIECES[c])),al.colour=[...a].sort((a,c)=>(0,d.tone)(d.PIECES[a])-(0,d.tone)(d.PIECES[c])||b(a)-b(c)),al.size=[...a].sort((a,c)=>(0,d.sizeRank)(d.PIECES[a])-(0,d.sizeRank)(d.PIECES[c])||b(a)-b(c)||(0,d.tone)(d.PIECES[a])-(0,d.tone)(d.PIECES[c]))}let am="kind",an=a=>(a-(e-1)/2)*.34,ao=new Float32Array(e),ap=new Float32Array(e),aq=()=>al[am].forEach((a,b)=>ao[a]=an(b));aq(),ap.set(ao);let ar=new Float32Array(e),as=[{w:8.8,h:4.8,y:1.7,pitch:.3,box:[.38,.14,.97,.92],tall:[.02,.34,.98,.86]},{w:10.4,h:6.4,y:2.5,pitch:.16,box:[.38,.17,.97,.9],tall:[.04,.44,.96,.88]},{w:R+.2,h:9*.78+.4,y:3.7,pitch:0,box:[.37,.18,.94,.88],tall:[.03,.46,.97,.88]},{w:7,h:6.1,y:3.5,pitch:0,box:[.4,.13,.95,.93],tall:[.02,.42,.98,.9]},{w:6.2,h:4.5,y:3.55,pitch:.05,box:[0,.3,1,.86],tall:[0,.36,1,.84]}],at=1,au=1,av=-1,aw=-1,ax=-1,ay=-1,az=!0,aA=0,aB=0,aC=0,aD=0,aE=-1,aF=!0,aG=!1,aH=0,aI=0,aJ=0,aK=()=>at/au<1.1||at<=900,aL=new b.nd,aM=new b.cE,aN=new b.as,aO=new b.cE,aP={p:new b.cE,q:new b.as,s:new b.cE(2.75,2.75,2.75)},aQ=a=>{let b=Math.min(1,.5*Math.abs(ao[a]-ap[a])),c=ar[a],d=o.still?0:.006*Math.sin(1.1*aJ+.7*a)+g(.02*aD,-.12,.12);return aP.p.set(ap[a],5.3-.4-1.595,1.3*b+1.7*c),aP.q.setFromEuler(ad.set(0,h(-1.12+(j(a,11)-.5)*.12,-.1,c),d,"YXZ")),aP.s.setScalar(2.75),aP},aR=(a,b)=>(0===a?af:1===a?ah:2===a?ai:ak)[b],aS={d:20,y:0,pitch:0,cx:.5,cy:.5},aT=a=>{let b=as[a],c=aK()?b.tall:b.box,d=c[2]-c[0],e=c[3]-c[1],f=4!==a||aK()?b.w:1;return{d:Math.max(b.h/e/2/u,f/d/2/u/(at/au)),y:b.y,pitch:b.pitch,cx:(c[0]+c[2])/2,cy:(c[1]+c[3])/2}},aU=[0,1,2,3,4].map(()=>({x:0,y:0})),aV=null,aW=()=>Math.max(0,.34*e/2+1.2-aT(4).d*u*(at/au));function aX(a){aH=requestAnimationFrame(aX);let b=Math.min(.05,(a-aI)/1e3||.016);aI=a,aJ+=b;let c=aF;ay=az||o.still?ax:ay+(ax-ay)*(1-Math.exp(-(8*b))),az=!1;let f=Math.floor(ay);if(av=o.still?Math.max(0,Math.round(ax)):ay<0?ay:f+g((ay-f-.24)/.6),aE>=0&&av<3.9&&Math.abs(av-2)>.1&&aY(-1),Math.abs(av-aw)>4e-4&&(c=!0),aw=av,av>3){let a,d=g(h(-(a=aW()),a,aA)+aB,-a,a),f=aC;aC=o.still?d:h(aC,d,1-Math.exp(-(9*b))),aD=h(aD,(aC-f)/b,.2),Math.abs(aC-f)>4e-4&&(c=!0);for(let a=0;a<e;a++){let d=ao[a]-ap[a];Math.abs(d)>.002?(ap[a]=o.still?ao[a]:ap[a]+d*(1-Math.exp(-b*(3.4+2.4*j(a,20)))),c=!0):ap[a]=ao[a];let e=+(a===aE);Math.abs(e-ar[a])>.002?(ar[a]=o.still?e:h(ar[a],e,1-Math.exp(-(13*b))),c=!0):ar[a]=e}}!o.still&&av>2.6&&(c=!0),c&&(aF=!1,function(){let a=g(av,0,4),b=Math.min(3,Math.floor(a)),c=a-b,[f,k]=[aT(b),aT(b+1)],l=i(c);Object.keys(aS).forEach(a=>aS[a]=h(f[a],k[a],l));let m=3===b?c:0,n=i(g(1.4*m-.2)),q=aC*n;t.aspect=at/au,t.setViewOffset(at,au,(.5-aS.cx)*at,(.5-aS.cy)*au,at,au),t.position.set(q,aS.y+Math.sin(aS.pitch)*aS.d,Math.cos(aS.pitch)*aS.d),t.lookAt(q,aS.y,0),t.updateMatrixWorld();let u=2===b?c:3===b?1-g(2.4*c):0;s.near=aS.d+h(60,1,u),s.far=aS.d+h(160,13,u),v.position.set(q-7,aS.y+13,12),v.target.position.set(q,aS.y-1,0);let A=a<1?0:a<2?i(c):1;w.opacity=.3*(1-A),x.visible=A<1,z.position.set(q,4,-.6),y.opacity=a<1.5?0:a<2?(c-.5)*.4:a<3?.2*(1-g(3*c)):0,z.visible=y.opacity>.002,W.opacity=.2*(a<1.6?0:a<2?(c-.6)*2.5:a<3?1-g(3*c):0),X.visible=W.opacity>.002;let B=(1-i(g(2.4*m)))*7;O.visible=L.visible=m>0,O.position.set(0,5.3+B,0);for(let a=0;a<e;a++){let e=aR(b,a),f=3===b?aQ(a):aR(b+1,a),h=i(g(1.55*c-.55*(a===d.STAR&&3===b?.1:0===b?j(a,12):1===b?.12*d.KINDS.indexOf(d.PIECES[a].kind)+.5*j(a,13):3===b?j(a,14):.2)));aM.lerpVectors(e.p,f.p,h),aN.slerpQuaternions(e.q,f.q,h),aO.lerpVectors(e.s,f.s,h);let k=Math.sin(h*Math.PI);0===b?aM.y+=k*(1.2+1.6*j(a,15)):1===b?aM.z+=k*(1+j(a,15)):3===b&&(aM.z+=k*(1.5+2*j(a,15))),av<0&&(aM.y+=14*g(-(1.6*av)-(1-af[a].p.y/3.6)*.6)),3===b&&h>=1&&B>.01&&(aM.y+=B);let{mesh:l,k:n}=G[a];if(aL.compose(aM,aN,aO),a===d.STAR&&I&&(I.setMatrixAt(0,aL),I.instanceMatrix.needsUpdate=!0,aL.makeScale(0,0,0)),l.setMatrixAt(n,aL),m>0){let b=aQ(a);aM.copy(b.p).setY(b.p.y+B),L.setMatrixAt(a,aL.compose(aM,b.q,b.s))}}H.forEach(a=>a.instanceMatrix.needsUpdate=!0),L.instanceMatrix.needsUpdate=!0;let C=2===b?i(g((c-.55)/.45)):3===b?1-g(4*c):0;if(aa.visible=C>.001,aa.visible){let a=o.still?0:.035*Math.sin(1.3*aJ);aa.position.set(.46,5.62+(1-C)*6,1.25),aa.rotation.set(0,-.1,a+(1-C)*.7),aa.scale.setScalar(1.45)}let D=.16>Math.abs(a-1)?"piles":.12>Math.abs(a-2)?"sheet":null;D&&aU.forEach((a,b)=>{"piles"===D?aM.set((b-2)*2.05,aj[b]+.42,0):aM.set(S[b],3.7+4.5*.78,0),aM.project(t),a.x=(aM.x+1)/2*at,a.y=(1-aM.y)/2*au}),(D||aV)&&o.onMarks(aU,D),aV=D,p.render(r,t)}())}let aY=a=>{a!==aE&&(aE=a,aF=!0,o.onPick(a<0?null:d.PIECES[a]))},aZ=(b,c)=>{let d=a.getBoundingClientRect(),f=b-d.left,g=c-d.top;if(av>3.92){aM.set(0,3.3,0).setX(aC).project(t);let a=(aM.x+1)/2*at;aM.set(aC+1,3.3,0).project(t);let b=(aM.x+1)/2*at-a;aM.set(aC,5.6,0).project(t);let c=(1-aM.y)/2*au;aM.set(aC,5.3-4,0).project(t);let d=(1-aM.y)/2*au;if(g<c||g>d)return -1;let h=Math.round((aC+(f-a)/b)/.34+(e-1)/2);return h<0||h>=e?-1:al[am][h]}if(.1>Math.abs(av-2)){let a=-1,b=1e9;for(let c=0;c<e;c++){aM.copy(ai[c].p).project(t);let d=Math.hypot((aM.x+1)/2*at-f,(1-aM.y)/2*au-g);d<b&&([b,a]=[d,c])}return b<.75*(.66/(2*aS.d*u)*au)?a:-1}return -1},a$=null,a_=a=>{if(a$&&a$.id===a.pointerId){let b=a.clientX-a$.x;if(a$.far=Math.max(a$.far,Math.abs(b)),a$.far>5){let a=aW(),c=h(-a,a,aA);aB=g(a$.drag-b*(2*aS.d*u/au),-a-c,a-c),aY(-1),aF=!0}return}"mouse"===a.pointerType&&aY(aZ(a.clientX,a.clientY))},a0=b=>{av<=3.9||a$||(a$={x:b.clientX,drag:aB,id:b.pointerId,far:0},a.setPointerCapture(b.pointerId))},a1=a=>{let b=a$;a$=null,"pointercancel"!==a.type&&(!b||b.far<=5)&&"mouse"!==a.pointerType&&aY(aZ(a.clientX,a.clientY))},a2=a=>"mouse"===a.pointerType&&!a$&&aY(-1);a.addEventListener("pointermove",a_),a.addEventListener("pointerdown",a0),a.addEventListener("pointerup",a1),a.addEventListener("pointercancel",a1),a.addEventListener("pointerleave",a2);let a3=()=>{let b=a.parentElement.getBoundingClientRect();at=b.width||1,au=b.height||1,p.setSize(at,au,!1),aF=!0},a4=new ResizeObserver(a3);a4.observe(a.parentElement),a3();let a5=new IntersectionObserver(([a])=>{a.isIntersecting&&!aG?(aG=!0,aF=!0,aI=performance.now(),aH=requestAnimationFrame(aX)):!a.isIntersecting&&aG&&(aG=!1,cancelAnimationFrame(aH))},{rootMargin:"20% 0px"});return a5.observe(a),document.fonts.ready.then($),Promise.all([document.fonts.load(`46px ${o.serif}`),document.fonts.load(`700 50px ${o.hand}`)]).then($,()=>{}),{at:a=>{ax=a},walk:a=>{aA=a},sort:a=>{am=a,aq(),aY(-1),aF=!0},step:a=>{if(av<3.9)return;let b=al[am],c=g(aE>=0?b.indexOf(aE)+a:Math.round(aC/.34+(e-1)/2),0,e-1),d=aW();aB=g(an(c),-d,d)-h(-d,d,aA),aY(b[c])},destroy:()=>{J=!0,cancelAnimationFrame(aH),a4.disconnect(),a5.disconnect(),a.removeEventListener("pointermove",a_),a.removeEventListener("pointerdown",a0),a.removeEventListener("pointerup",a1),a.removeEventListener("pointercancel",a1),a.removeEventListener("pointerleave",a2),r.traverse(a=>{a.geometry?.dispose(),[].concat(a.material??[]).forEach(a=>a.dispose())}),_.dispose(),p.dispose()}}}])}]);})()